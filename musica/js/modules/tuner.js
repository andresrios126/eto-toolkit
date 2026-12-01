// Monitor de afinación en tiempo real con historial y análisis de vibrato.

import { h, render, setHeader, toast, sharpCanvas, cssVar, micError } from '../ui.js';
import { startPitch, noteName, analyzeVibrato, vibratoVerdict, drone } from '../audio.js';
import { getSetting, setSetting, addXP } from '../store.js';

const WINDOW = 8; // segundos visibles

export function tunerRoute(root) {
  setHeader('Monitor de afinación', '#/');
  const note = h('div', { class: 'tuner-note' }, '—');
  const alt = h('div', { class: 'tuner-alt muted' }, 'Toca "Escuchar" y canta una nota');
  const needle = h('i', { class: 'needle' });
  const cents = h('div', { class: 'tuner-cents' }, '');
  const meter = h('div', { class: 'meter' }, h('span', { class: 'meter-zone' }), needle, h('b', { class: 'm-l' }, '−50'), h('b', { class: 'm-c' }, '0'), h('b', { class: 'm-r' }, '+50'));
  const canvas = h('canvas', { class: 'pitch-canvas tall' });
  const vib = h('div', { class: 'vib-box' }, h('span', { class: 'muted small' }, 'Sostén una nota 2 segundos o más para analizar el vibrato.'));
  const btn = h('button', { class: 'btn primary big', onclick: toggle }, '🎤 Escuchar');

  let droneStop = null;
  let droneNote = getSetting('droneNote', 57);
  const droneLabel = h('strong', {}, noteName(droneNote));
  const droneBtn = h('button', { class: 'btn small', onclick: toggleDrone }, '▶ Bordón');
  const droneRow = h('div', { class: 'drone-row' },
    h('span', { class: 'muted small' }, 'Nota de referencia'),
    h('button', { class: 'step-btn', onclick: () => setDrone(-1) }, '−'), droneLabel,
    h('button', { class: 'step-btn', onclick: () => setDrone(1) }, '+'), droneBtn);

  render(root,
    h('section', { class: 'card tuner' }, note, alt, meter, cents),
    canvas,
    vib,
    btn,
    droneRow,
    h('p', { class: 'muted small' }, 'Consejo: sin auriculares, el bordón también entra al micrófono. Úsalo para tomar la nota y luego apágalo, o usa auriculares.'),
  );

  let stop = null;
  let hist = [];
  let raf = 0;
  let lastVib = 0;
  let listenStart = 0;
  drawHist();

  async function toggle() {
    if (stop) return halt();
    try {
      stop = await startPitch(onPitch);
      btn.textContent = '■ Detener';
      btn.classList.remove('primary');
      listenStart = performance.now();
      loop();
    } catch (err) {
      toast(micError(err));
    }
  }
  function halt() {
    stop?.(); stop = null;
    cancelAnimationFrame(raf);
    btn.textContent = '🎤 Escuchar';
    btn.classList.add('primary');
    // Un poco de XP por práctica (1 por cada minuto, máx. 10).
    const min = Math.floor((performance.now() - listenStart) / 60000);
    if (min > 0) addXP(Math.min(10, min));
  }
  function onPitch(p) {
    hist.push(p);
    const cut = p.t - WINDOW;
    while (hist.length && hist[0].t < cut) hist.shift();
    if (p.midi == null) return;
    const r = Math.round(p.midi);
    const c = Math.round((p.midi - r) * 100);
    note.textContent = noteName(r);
    alt.textContent = `${noteName(r, getSetting('notation', 'latin') === 'en' ? 'latin' : 'en')} · ${p.freq.toFixed(1)} Hz`;
    cents.textContent = `${c > 0 ? '+' : ''}${c} cents`;
    needle.style.left = `${50 + Math.max(-50, Math.min(50, c))}%`;
    needle.className = `needle ${Math.abs(c) <= 10 ? 'ok' : Math.abs(c) <= 25 ? 'warn' : 'bad'}`;
  }
  function loop() {
    raf = requestAnimationFrame(loop);
    drawHist();
    const now = performance.now();
    if (now - lastVib > 500) { lastVib = now; updateVibrato(); }
  }

  // Busca la nota sostenida más reciente (sin saltos > 0,8 semitonos) y la analiza.
  function updateVibrato() {
    const seg = [];
    for (let i = hist.length - 1; i >= 0; i--) {
      const p = hist[i];
      if (p.midi == null) { if (seg.length) break; continue; }
      if (seg.length && Math.abs(p.midi - seg[0].midi) > 0.8) break;
      seg.unshift(p);
    }
    const v = analyzeVibrato(seg);
    if (!v) return;
    const verdict = vibratoVerdict(v);
    render(vib,
      h('div', { class: 'vib-stats' },
        h('div', {}, h('small', { class: 'muted' }, 'Velocidad'), h('strong', {}, v.extent < 12 ? '—' : `${v.rate.toFixed(1)} Hz`)),
        h('div', {}, h('small', { class: 'muted' }, 'Extensión'), h('strong', {}, `±${Math.round(v.extent)}¢`)),
        h('div', {}, h('small', { class: 'muted' }, 'Centro'), h('strong', {}, `${noteName(v.center)} ${fmtC((v.center - Math.round(v.center)) * 100)}`)),
        h('div', {}, h('small', { class: 'muted' }, 'Deriva'), h('strong', {}, fmtC(v.drift))),
      ),
      h('p', { class: `small tone-${verdict.tone}` }, verdict.text),
    );
  }

  function drawHist() {
    const { c, w, h: hh } = sharpCanvas(canvas);
    c.clearRect(0, 0, w, hh);
    const voiced = hist.filter((p) => p.midi != null);
    const center = voiced.length ? voiced[voiced.length - 1].midi : 60;
    const lo = Math.round(center) - 6, hi = Math.round(center) + 6;
    const now = hist.length ? hist[hist.length - 1].t : 0;
    const x = (t) => w - ((now - t) / WINDOW) * (w - 40);
    const y = (m) => hh - ((m - lo) / (hi - lo)) * hh;
    c.font = '11px system-ui, sans-serif';
    c.textBaseline = 'middle';
    for (let m = lo; m <= hi; m++) {
      c.strokeStyle = cssVar('--line');
      c.globalAlpha = m === Math.round(center) ? 0.9 : 0.35;
      c.beginPath(); c.moveTo(36, y(m)); c.lineTo(w, y(m)); c.stroke();
      c.globalAlpha = 1;
      c.fillStyle = cssVar('--muted');
      c.fillText(noteName(m), 2, y(m));
    }
    c.lineWidth = 2.5; c.lineJoin = 'round';
    let prev = null;
    for (const p of hist) {
      if (p.midi == null) { prev = null; continue; }
      const dc = Math.abs(p.midi - Math.round(p.midi)) * 100;
      c.strokeStyle = dc <= 15 ? cssVar('--ok') : dc <= 30 ? cssVar('--warn') : cssVar('--danger');
      if (prev) { c.beginPath(); c.moveTo(x(prev.t), y(prev.midi)); c.lineTo(x(p.t), y(p.midi)); c.stroke(); }
      prev = p;
    }
  }

  function setDrone(d) {
    droneNote = Math.max(36, Math.min(84, droneNote + d));
    droneLabel.textContent = noteName(droneNote);
    setSetting('droneNote', droneNote);
    if (droneStop) { droneStop(); droneStop = drone(droneNote); }
  }
  function toggleDrone() {
    if (droneStop) { droneStop(); droneStop = null; droneBtn.textContent = '▶ Bordón'; return; }
    droneStop = drone(droneNote);
    droneBtn.textContent = '■ Bordón';
  }

  return () => { stop?.(); cancelAnimationFrame(raf); droneStop?.(); };
}

const fmtC = (c) => `${c > 0 ? '+' : ''}${Math.round(c)}¢`;
