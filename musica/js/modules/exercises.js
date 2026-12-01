// Vocalizaciones con piano y corrección de afinación por micrófono.

import { h, render, setHeader, toast, sharpCanvas, cssVar, micError } from '../ui.js';
import { EXERCISES, findExercise, patternInfo, targetAt, noteStartAt } from '../data/exercises.js';
import { VOICES, findVoice } from '../data/voices.js';
import { audioCtx, playNote, playChord, click, startPitch, noteName, analyzeVibrato, vibratoVerdict, perceivedPitch } from '../audio.js';
import { getState, update, addXP, getSetting, setSetting } from '../store.js';

export function exercisesRoute(root, parts) {
  if (parts[1]) return exerciseView(root, parts[1]);
  setHeader('Vocalizaciones', '#/');
  const st = getState();
  render(root,
    h('p', { class: 'muted' }, 'El piano toca el patrón y tú lo repites. La app escucha por el micrófono y marca cada nota en verde si estás afinado. Se transpone medio tono en cada repetición.'),
    h('div', { class: 'list' },
      ...EXERCISES.map((ex) => {
        const runs = st.exercises.filter((r) => r.id === ex.id);
        const best = runs.length ? Math.max(...runs.map((r) => r.score)) : null;
        return h('a', { class: 'row', href: `#/vocalizar/${ex.id}` },
          h('span', { class: 'row-icon' }, ex.icon),
          h('span', { class: 'row-text' }, h('strong', {}, ex.name), h('small', {}, ex.desc)),
          best != null ? h('span', { class: `pill ${best >= 80 ? 'ok' : best >= 60 ? 'warn' : ''}` }, `${best}%`) : null,
        );
      }),
    ),
  );
}

function defaultRange(ex) {
  const st = getState();
  const v = findVoice(st.voice || getSetting('voice', 'tenor')) || VOICES[3];
  const low = st.range?.low ?? v.low;
  const high = st.range?.high ?? v.high;
  const { min, max } = patternInfo(ex);
  const start = Math.max(low + 2 - min, low - min);
  const end = Math.max(start, high - 2 - max);
  return { start, end };
}

function exerciseView(root, id) {
  const ex = findExercise(id);
  if (!ex) { location.hash = '#/vocalizar'; return; }
  setHeader(ex.name, '#/vocalizar');
  const info = patternInfo(ex);
  const saved = getSetting(`ex-${id}`, null);
  const cfg = {
    ...defaultRange(ex),
    bpm: ex.bpm,
    tol: getSetting('tolerance', 25),
    mode: getSetting('exMode', 'call'),
    updown: false,
    ...(saved || {}),
  };

  let session = null;
  const persist = () => setSetting(`ex-${id}`, { start: cfg.start, end: cfg.end, bpm: cfg.bpm, updown: cfg.updown });

  const stepper = (label, get, set, fmt, min, max, step = 1) => {
    const val = h('strong', {}, fmt(get()));
    const change = (d) => { const n = Math.min(max(), Math.max(min(), get() + d * step)); set(n); val.textContent = fmt(n); persist(); };
    return h('div', { class: 'stepper' },
      h('span', { class: 'stepper-label' }, label),
      h('button', { class: 'step-btn', onclick: () => change(-1), 'aria-label': `Bajar ${label}` }, '−'),
      val,
      h('button', { class: 'step-btn', onclick: () => change(1), 'aria-label': `Subir ${label}` }, '+'),
    );
  };
  const seg = (options, get, set) => h('div', { class: 'seg' },
    ...options.map(([v, label]) => {
      const b = h('button', { class: get() === v ? 'on' : '', onclick: () => { set(v); [...b.parentNode.children].forEach((x) => x.classList.remove('on')); b.classList.add('on'); } }, label);
      return b;
    }),
  );

  const preview = h('canvas', { class: 'pitch-canvas' });
  const status = h('div', { class: 'ex-status' }, h('span', { class: 'muted' }, 'Listo para empezar'));
  const results = h('div', { class: 'ex-results' });
  const startBtn = h('button', { class: 'btn primary big', onclick: () => (session ? stopSession() : startSession()) }, '▶ Empezar');

  const setup = h('section', { class: 'card' },
    h('p', { class: 'small' }, h('strong', {}, 'Vocal: '), ex.vowel),
    h('p', { class: 'muted small' }, ex.desc),
    stepper('Tónica inicial', () => cfg.start, (v) => { cfg.start = v; if (cfg.end < v) cfg.end = v; }, (v) => noteName(v), () => 36, () => 84),
    stepper('Tónica final', () => cfg.end, (v) => { cfg.end = v; }, (v) => noteName(v), () => cfg.start, () => 88),
    stepper('Tempo', () => cfg.bpm, (v) => { cfg.bpm = v; }, (v) => `${v} BPM`, () => 40, () => 200, 4),
    h('div', { class: 'field' }, h('span', { class: 'stepper-label' }, 'Tolerancia'),
      seg([[15, '±15¢'], [25, '±25¢'], [35, '±35¢']], () => cfg.tol, (v) => { cfg.tol = v; setSetting('tolerance', v); })),
    h('div', { class: 'field' }, h('span', { class: 'stepper-label' }, 'Modo'),
      seg([['call', 'Escucha y repite'], ['along', 'Con piano 🎧']], () => cfg.mode, (v) => { cfg.mode = v; setSetting('exMode', v); })),
    h('div', { class: 'field' }, h('span', { class: 'stepper-label' }, 'Dirección'),
      seg([[false, 'Subir'], [true, 'Subir y bajar']], () => cfg.updown, (v) => { cfg.updown = v; persist(); })),
    h('p', { class: 'muted small' }, 'En "Con piano" el piano suena mientras cantas: usa auriculares para que el micrófono no lo confunda con tu voz.'),
  );

  render(root, setup, h('div', { class: 'stage' }, status, preview), startBtn, results);
  requestAnimationFrame(() => draw(preview, ex, cfg.start, null, [], cfg.tol));

  async function startSession() {
    const ac = audioCtx();
    const keys = [];
    for (let k = cfg.start; k <= cfg.end; k++) keys.push(k);
    if (cfg.updown) for (let k = cfg.end - 1; k >= cfg.start; k--) keys.push(k);
    session = { keys, idx: 0, samples: [], scores: [], stopMic: null, timer: null, raf: 0, vib: [] };
    try {
      session.stopMic = await startPitch((p) => session?.samples.push(p));
    } catch (err) {
      session = null;
      toast(micError(err));
      return;
    }
    setup.classList.add('collapsed');
    startBtn.textContent = '■ Detener';
    startBtn.classList.remove('primary');
    render(results);
    runRep(ac);
  }

  function runRep(ac) {
    const s = session;
    if (!s) return;
    if (s.idx >= s.keys.length) return finish();
    const root = s.keys[s.idx];
    const spb = 60 / cfg.bpm;
    const t0 = ac.currentTime + 0.15;
    // Acorde de la tonalidad (1 tiempo y medio) y luego un tiempo de clics.
    playChord([root - 12, root, root + 4, root + 7], t0, spb * 1.5);
    let t = t0 + spb * 2;
    const along = cfg.mode === 'along';
    const playPattern = (start, vol) => {
      let tt = start;
      for (const [sem, d, o] of ex.notes) {
        if (sem != null) {
          if (o?.to != null) {
            // Glissando: notas cromáticas rápidas como guía.
            const steps = Math.abs(o.to - sem);
            for (let i = 0; i <= steps; i++) playNote(root + sem + Math.sign(o.to - sem) * i, tt + (d * spb * i) / (steps + 1), (d * spb) / (steps + 1), vol * 0.7);
          } else playNote(root + sem, tt, o?.stacc ? Math.min(0.18, d * spb) : d * spb * 0.95, vol);
        }
        tt += d * spb;
      }
      return tt;
    };
    let listenStart = null;
    if (!along) {
      listenStart = t;
      t = playPattern(t, 0.35);
      t += spb; // un tiempo de respiro
    }
    // Clics de cuenta antes de cantar (2 tiempos).
    click(t, true); click(t + spb);
    const singStart = t + spb * 2;
    if (along) playPattern(singStart, 0.28);
    for (let b = 0; b < info.beats; b++) click(singStart + b * spb, b === 0);
    const singEnd = singStart + info.beats * spb;
    s.samples = [];
    s.cur = { root, singStart, singEnd, listenStart, spb };

    const tick = () => {
      if (session !== s) return;
      const now = ac.currentTime;
      const c = s.cur;
      let phase, cursor = null;
      if (c.listenStart != null && now < c.singStart - spb * 2) { phase = '👂 Escucha'; cursor = (now - c.listenStart) / spb; }
      else if (now < c.singStart) phase = '🫁 Respira…';
      else if (now < c.singEnd) { phase = '🎤 ¡Canta!'; cursor = (now - c.singStart) / spb; }
      else phase = '…';
      render(status,
        h('span', { class: 'ex-key' }, `Tónica ${noteName(c.root)}`),
        h('span', { class: 'ex-phase' }, phase),
        h('span', { class: 'muted small' }, `${s.idx + 1} / ${s.keys.length}`),
      );
      const win = s.samples.filter((p) => p.t >= c.singStart && p.t <= c.singEnd);
      const pp = perceivedPitch(win);
      const sung = win.map((p, i) => ({ b: (p.t - c.singStart) / spb, midi: pp[i] }));
      draw(preview, ex, c.root, cursor, sung, cfg.tol);
      if (now >= c.singEnd + 0.15) return scoreRep();
      s.raf = requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
  }

  function scoreRep() {
    const s = session;
    const c = s.cur;
    const attack = Math.min(0.15 / c.spb, 0.4);
    let total = 0, ok = 0, devSum = 0, devN = 0, octLow = 0, octHigh = 0;
    // Se puntúa la altura percibida (centro del vibrato), no cada oscilación.
    const pp = perceivedPitch(s.samples);
    for (let i = 0; i < s.samples.length; i++) {
      const p = { t: s.samples[i].t, midi: pp[i] };
      if (p.t < c.singStart || p.t > c.singEnd) continue;
      const b = (p.t - c.singStart) / c.spb;
      const tgt = targetAt(ex, b);
      if (tgt == null || b - noteStartAt(ex, b) < attack) continue;
      total++;
      if (p.midi == null) continue;
      const cents = (p.midi - (c.root + tgt)) * 100;
      if (Math.abs(cents) <= cfg.tol) ok++;
      if (Math.abs(cents) <= 100) { devSum += cents; devN++; }
      if (Math.abs(cents + 1200) < 100) octLow++;
      if (Math.abs(cents - 1200) < 100) octHigh++;
    }
    const score = total ? Math.round((ok / total) * 100) : 0;
    const dev = devN ? Math.round(devSum / devN) : null;
    s.scores.push({ root: c.root, score, dev });
    if (ex.analyze) {
      const pts = s.samples.filter((p) => p.t > c.singStart + 0.5 && p.t < c.singEnd).map((p) => ({ t: p.t, midi: p.midi, raw: p.raw }));
      s.vib.push(analyzeVibrato(pts));
    }
    if (octLow > total * 0.3) toast('Estás cantando una octava más grave: baja la tónica o cambia tu tipo de voz.');
    else if (octHigh > total * 0.3) toast('Estás cantando una octava más aguda: sube la tónica o cambia tu tipo de voz.');
    results.prepend(h('div', { class: 'rep' },
      h('span', {}, noteName(c.root)),
      h('div', { class: 'bar' }, h('i', { style: `width:${score}%`, class: score >= 80 ? 'ok' : score >= 60 ? 'warn' : 'bad' })),
      h('strong', {}, `${score}%`),
      h('small', { class: 'muted' }, dev == null ? '—' : `${dev > 0 ? '+' : ''}${dev}¢`),
    ));
    s.idx++;
    s.timer = setTimeout(() => runRep(audioCtx()), 350);
  }

  function cleanupSession() {
    if (!session) return;
    cancelAnimationFrame(session.raf);
    clearTimeout(session.timer);
    session.stopMic?.();
  }

  function stopSession() {
    const s = session;
    cleanupSession();
    session = null;
    startBtn.textContent = '▶ Empezar';
    startBtn.classList.add('primary');
    setup.classList.remove('collapsed');
    if (s?.scores.length) summarize(s);
    else render(status, h('span', { class: 'muted' }, 'Detenido'));
  }

  function finish() {
    stopSession();
  }

  function summarize(s) {
    const avg = Math.round(s.scores.reduce((a, r) => a + r.score, 0) / s.scores.length);
    const devs = s.scores.map((r) => r.dev).filter((d) => d != null);
    const dev = devs.length ? Math.round(devs.reduce((a, b) => a + b, 0) / devs.length) : null;
    const xp = Math.min(40, Math.round((avg / 100) * 4 * s.scores.length));
    addXP(xp);
    update((st) => {
      st.exercises.push({ id: ex.id, score: avg, dev, reps: s.scores.length, at: Date.now() });
      if (st.exercises.length > 200) st.exercises.splice(0, st.exercises.length - 200);
    });
    const tendency = dev == null ? 'Sin datos suficientes de afinación.'
      : Math.abs(dev) <= 8 ? 'Tu afinación media está centrada. 👌'
      : dev < 0 ? `Tiendes a quedar bajo (${dev}¢ de media): más energía de aire y piensa la nota "desde arriba".`
      : `Tiendes a quedar alto (+${dev}¢ de media): libera presión y no empujes las notas agudas.`;
    const vibs = s.vib.filter(Boolean);
    const vib = vibs.length ? {
      rate: vibs.reduce((a, v) => a + v.rate, 0) / vibs.length,
      extent: vibs.reduce((a, v) => a + v.extent, 0) / vibs.length,
      drift: vibs.reduce((a, v) => a + v.drift, 0) / vibs.length,
    } : null;
    const verdict = vibratoVerdict(vib);
    render(status,
      h('div', { class: 'summary' },
        h('div', { class: 'big-score' }, `${avg}%`),
        h('p', {}, avg >= 85 ? '¡Excelente afinación!' : avg >= 70 ? 'Buen trabajo. Sigue puliendo.' : 'Repite más lento o con más tolerancia.'),
        h('p', { class: 'small' }, tendency),
        vib ? h('p', { class: 'small' }, h('strong', {}, `Vibrato: ${vib.rate.toFixed(1)} Hz · ±${Math.round(vib.extent)}¢`), ` · deriva ${vib.drift > 0 ? '+' : ''}${Math.round(vib.drift)}¢. `, verdict?.text) : null,
        h('p', { class: 'muted small' }, `+${xp} XP`),
      ),
    );
  }

  return () => { cleanupSession(); session = null; };
}

// Dibuja el patrón (barras) y lo cantado (puntos) en el lienzo.
function draw(canvas, ex, root, cursor, sung, tol) {
  const { c, w, h: hh } = sharpCanvas(canvas);
  const { beats, min, max } = patternInfo(ex);
  const lo = root + min - 2, hi = root + max + 2;
  const padL = 44;
  const x = (b) => padL + (b / beats) * (w - padL - 8);
  const y = (m) => hh - 8 - ((m - lo) / (hi - lo)) * (hh - 16);
  const col = { grid: cssVar('--line'), text: cssVar('--muted'), target: cssVar('--target'), ok: cssVar('--ok'), warn: cssVar('--warn'), cursor: cssVar('--primary') };
  c.clearRect(0, 0, w, hh);
  c.font = '11px system-ui, sans-serif';
  c.textBaseline = 'middle';
  // Líneas de las notas del patrón.
  const used = new Set();
  ex.notes.forEach(([s]) => { if (s != null) used.add(s); });
  for (let m = Math.ceil(lo); m <= hi; m++) {
    const isUsed = used.has(m - root);
    c.strokeStyle = col.grid;
    c.globalAlpha = isUsed ? 0.9 : 0.3;
    c.beginPath(); c.moveTo(padL, y(m)); c.lineTo(w - 4, y(m)); c.stroke();
    if (isUsed) { c.globalAlpha = 1; c.fillStyle = col.text; c.fillText(noteName(m), 4, y(m)); }
  }
  c.globalAlpha = 1;
  // Barras objetivo (ancho = tolerancia).
  const band = Math.max(4, (tol / 100) * ((hh - 16) / (hi - lo)) * 2);
  let t = 0;
  c.strokeStyle = col.target;
  c.fillStyle = col.target;
  for (const [s, d, o] of ex.notes) {
    if (s != null) {
      const dd = o?.stacc ? d * 0.8 : d;
      if (o?.to != null) {
        c.lineWidth = band; c.lineCap = 'round'; c.globalAlpha = 0.35;
        c.beginPath(); c.moveTo(x(t), y(root + s)); c.lineTo(x(t + d), y(root + o.to)); c.stroke();
      } else {
        c.globalAlpha = 0.35;
        roundRect(c, x(t) + 1, y(root + s) - band / 2, x(t + dd) - x(t) - 2, band, band / 2);
        c.fill();
      }
    }
    t += d;
  }
  c.globalAlpha = 1; c.lineWidth = 1;
  // Voz.
  for (const p of sung) {
    if (p.midi == null || p.midi < lo - 0.5 || p.midi > hi + 0.5) continue;
    const tgt = targetAt(ex, p.b);
    const good = tgt != null && Math.abs((p.midi - root - tgt) * 100) <= tol;
    c.fillStyle = good ? col.ok : col.warn;
    c.beginPath(); c.arc(x(p.b), y(p.midi), 2.6, 0, Math.PI * 2); c.fill();
  }
  if (cursor != null && cursor >= 0 && cursor <= beats) {
    c.strokeStyle = col.cursor; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x(cursor), 4); c.lineTo(x(cursor), hh - 4); c.stroke();
  }
}

function roundRect(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
