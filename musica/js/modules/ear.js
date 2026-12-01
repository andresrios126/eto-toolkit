// Entrenamiento de oído: intervalos, acordes y cantar intervalos (con micrófono).

import { h, render, setHeader, toast, shuffle, pick, micError } from '../ui.js';
import { audioCtx, playNote, playChord, startPitch, noteName } from '../audio.js';
import { getState, update, addXP } from '../store.js';
import { findVoice } from '../data/voices.js';

export const INTERVALS = [
  { s: 1, name: '2ª menor', short: 'm2' },
  { s: 2, name: '2ª mayor', short: 'M2' },
  { s: 3, name: '3ª menor', short: 'm3' },
  { s: 4, name: '3ª mayor', short: 'M3' },
  { s: 5, name: '4ª justa', short: 'P4' },
  { s: 6, name: 'Tritono', short: 'TT' },
  { s: 7, name: '5ª justa', short: 'P5' },
  { s: 8, name: '6ª menor', short: 'm6' },
  { s: 9, name: '6ª mayor', short: 'M6' },
  { s: 10, name: '7ª menor', short: 'm7' },
  { s: 11, name: '7ª mayor', short: 'M7' },
  { s: 12, name: 'Octava', short: 'P8' },
  { s: 13, name: '9ª menor', short: 'm9' },
  { s: 14, name: '9ª mayor', short: 'M9' },
];

export const CHORDS = [
  { id: 'M', name: 'Mayor', s: [0, 4, 7] },
  { id: 'm', name: 'Menor', s: [0, 3, 7] },
  { id: 'dim', name: 'Disminuido', s: [0, 3, 6] },
  { id: 'aug', name: 'Aumentado', s: [0, 4, 8] },
  { id: 'sus4', name: 'Sus4', s: [0, 5, 7] },
  { id: 'maj7', name: 'Maj7', s: [0, 4, 7, 11] },
  { id: '7', name: 'Dominante 7', s: [0, 4, 7, 10] },
  { id: 'm7', name: 'Menor 7', s: [0, 3, 7, 10] },
  { id: 'm7b5', name: 'Semidisminuido (m7♭5)', s: [0, 3, 6, 10] },
  { id: 'dim7', name: 'Disminuido 7', s: [0, 3, 6, 9] },
];

const MODES = [
  { id: 'intervalos', icon: '↕️', title: 'Reconocer intervalos', desc: 'Ascendentes, descendentes y armónicos, hasta la 9ª' },
  { id: 'acordes', icon: '🎹', title: 'Reconocer acordes', desc: 'Tríadas y cuatriadas: maj7, 7, m7, m7♭5, dim7…' },
  { id: 'cantar', icon: '🎤', title: 'Cantar intervalos', desc: 'La app toca una nota y tú cantas el intervalo pedido' },
];

const stat = (mode) => getState().ear[mode] || { ok: 0, total: 0 };
function record(mode, good) {
  update((s) => {
    const r = s.ear[mode] || { ok: 0, total: 0 };
    r.total++; if (good) r.ok++;
    s.ear[mode] = r;
  });
  if (good) addXP(2);
}

export function earRoute(root, parts) {
  const mode = parts[1];
  if (mode === 'intervalos') return quizView(root, mode, intervalQuestion, INTERVALS.map((i) => i.name));
  if (mode === 'acordes') return quizView(root, mode, chordQuestion, CHORDS.map((c) => c.name));
  if (mode === 'cantar') return singView(root);
  setHeader('Oído', '#/');
  render(root,
    h('div', { class: 'list' },
      ...MODES.map((m) => {
        const r = stat(m.id);
        return h('a', { class: 'row', href: `#/oido/${m.id}` },
          h('span', { class: 'row-icon' }, m.icon),
          h('span', { class: 'row-text' }, h('strong', {}, m.title), h('small', {}, m.desc)),
          r.total ? h('span', { class: 'pill' }, `${Math.round((r.ok / r.total) * 100)}%`) : null,
        );
      }),
    ),
  );
}

const randRoot = () => 52 + Math.floor(Math.random() * 14);

function intervalQuestion() {
  const iv = pick(INTERVALS);
  const kind = pick(['asc', 'desc', 'harm']);
  const r = randRoot();
  const play = () => {
    const t = audioCtx().currentTime + 0.05;
    if (kind === 'harm') playChord([r, r + iv.s], t, 1.4);
    else if (kind === 'asc') { playNote(r, t, 0.8); playNote(r + iv.s, t + 0.85, 1); }
    else { playNote(r + iv.s, t, 0.8); playNote(r, t + 0.85, 1); }
  };
  const label = { asc: 'ascendente', desc: 'descendente', harm: 'armónico' }[kind];
  return { prompt: `Intervalo ${label}`, answer: iv.name, play };
}

function chordQuestion() {
  const ch = pick(CHORDS);
  const r = randRoot() - 5;
  const play = () => {
    const t = audioCtx().currentTime + 0.05;
    playChord(ch.s.map((s) => r + s), t, 1.6);
    ch.s.forEach((s, i) => playNote(r + s, t + 1.8 + i * 0.35, 0.5, 0.25));
  };
  return { prompt: 'Acorde (bloque y luego arpegiado)', answer: ch.name, play };
}

function quizView(root, mode, make, options) {
  setHeader(MODES.find((m) => m.id === mode).title, '#/oido');
  let q = null;
  let answered = false;
  let streak = 0;
  const prompt = h('p', { class: 'center' });
  const score = h('p', { class: 'center muted small' });
  const grid = h('div', { class: 'answer-grid' });
  const next = h('button', { class: 'btn primary', hidden: true, onclick: newQ }, 'Siguiente ▶');

  const showScore = () => {
    const r = stat(mode);
    score.textContent = `Racha ${streak} · Total ${r.ok}/${r.total}${r.total ? ` (${Math.round((r.ok / r.total) * 100)}%)` : ''}`;
  };

  function newQ() {
    q = make();
    answered = false;
    next.hidden = true;
    prompt.textContent = q.prompt;
    render(grid, ...options.map((o) => h('button', { class: 'answer', onclick: (e) => answer(o, e.currentTarget) }, o)));
    q.play();
  }
  function answer(o, btn) {
    if (answered) return;
    answered = true;
    const good = o === q.answer;
    streak = good ? streak + 1 : 0;
    record(mode, good);
    btn.classList.add(good ? 'good' : 'bad');
    if (!good) [...grid.children].find((b) => b.textContent === q.answer)?.classList.add('good');
    next.hidden = false;
    showScore();
  }

  render(root,
    h('section', { class: 'card center' },
      prompt,
      h('button', { class: 'btn big', onclick: () => q?.play() }, '🔊 Volver a escuchar'),
    ),
    grid, next, score,
  );
  showScore();
  newQ();
}

// ---------- Cantar intervalos ----------
function singView(root) {
  setHeader('Cantar intervalos', '#/oido');
  const v = findVoice(getState().voice) || findVoice('tenor');
  const st = getState();
  const lo = (st.range?.low ?? v.low) + 2;
  const hi = (st.range?.high ?? v.high) - 2;
  const pool = INTERVALS.filter((i) => i.s <= 12);

  const prompt = h('h2', { class: 'center' }, '');
  const sub = h('p', { class: 'center muted' }, '');
  const live = h('div', { class: 'tuner-note small-note' }, '—');
  const feedback = h('p', { class: 'center' }, '');
  const holdBar = h('i', {});
  const btn = h('button', { class: 'btn primary big', onclick: toggle }, '🎤 Empezar');
  let stop = null;
  let q = null;
  let hold = 0;
  let lastT = 0;
  let done = false;

  function newQ() {
    const iv = pick(pool);
    const dir = Math.random() < 0.7 ? 1 : -1;
    let r = lo + Math.floor(Math.random() * Math.max(1, hi - lo - iv.s));
    if (dir < 0) r += iv.s;
    q = { iv, dir, root: r, target: r + dir * iv.s };
    hold = 0; done = false;
    holdBar.style.width = '0%';
    prompt.textContent = `${iv.name} ${dir > 0 ? 'ascendente ⬆' : 'descendente ⬇'}`;
    sub.textContent = `Desde ${noteName(r)}. Canta la nota y sostenla.`;
    feedback.textContent = '';
    playNote(r, audioCtx().currentTime + 0.05, 1.2);
  }

  function onPitch(p) {
    if (!q || done) return;
    const dt = lastT ? p.t - lastT : 0;
    lastT = p.t;
    if (p.midi == null) { live.textContent = '—'; hold = Math.max(0, hold - dt); return; }
    live.textContent = noteName(p.midi);
    // Ignora el piano mientras suena la nota de referencia (primer segundo).
    const cents = (p.midi - q.target) * 100;
    if (Math.abs(cents) <= 40) hold += dt; else hold = Math.max(0, hold - dt * 2);
    holdBar.style.width = `${Math.min(100, (hold / 0.8) * 100)}%`;
    if (hold >= 0.8) {
      done = true;
      record('cantar', true);
      feedback.className = 'center tone-ok';
      feedback.textContent = `✅ ¡Correcto! ${noteName(q.target)} (${cents > 0 ? '+' : ''}${Math.round(cents)}¢)`;
      setTimeout(() => stop && newQ(), 1400);
    }
  }

  async function toggle() {
    if (stop) { stop(); stop = null; btn.textContent = '🎤 Empezar'; btn.classList.add('primary'); return; }
    try {
      stop = await startPitch(onPitch);
      btn.textContent = '■ Detener';
      btn.classList.remove('primary');
      newQ();
    } catch (err) { toast(micError(err)); }
  }

  render(root,
    h('section', { class: 'card center' }, prompt, sub, live, h('div', { class: 'bar hold' }, holdBar), feedback),
    h('div', { class: 'btn-row' },
      h('button', { class: 'btn', onclick: () => q && playNote(q.root, audioCtx().currentTime + 0.05, 1.2) }, '🔊 Nota de inicio'),
      h('button', { class: 'btn', onclick: () => { if (q && !done) { record('cantar', false); feedback.className = 'center tone-warn'; feedback.textContent = `Era ${noteName(q.target)}`; playNote(q.target, audioCtx().currentTime + 0.05, 1.2); done = true; setTimeout(() => stop && newQ(), 1800); } } }, '🙈 Me rindo'),
    ),
    btn,
    h('p', { class: 'muted small center' }, 'Se acepta dentro de ±40 cents sostenido 0,8 s. Si se detecta el piano, espera a que termine antes de cantar.'),
  );
  return () => { stop?.(); };
}
