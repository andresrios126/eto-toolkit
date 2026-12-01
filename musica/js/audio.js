// Audio: notas, sintetizador tipo piano (Web Audio), micrófono y detección de tono (YIN).

import { getSetting } from './store.js';

const NAMES_LATIN = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
const NAMES_EN = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];

export const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);
export const freqToMidi = (f) => 69 + 12 * Math.log2(f / 440);

// Nombre de la nota con octava científica (Do4 = C4 = Do central).
export function noteName(midi, system) {
  const m = Math.round(midi);
  const sys = system || getSetting('notation', 'latin');
  const names = sys === 'en' ? NAMES_EN : NAMES_LATIN;
  return names[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
}
export const noteBoth = (midi) => `${noteName(midi, 'latin')} (${noteName(midi, 'en')})`;

// ---------- Contexto de audio ----------
let ctx = null;
let master = null;
export function audioCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.7;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// Nota de "piano": varios armónicos con caída exponencial. when = tiempo del AudioContext.
export function playNote(midi, when = 0, dur = 0.6, vol = 0.35) {
  const ac = audioCtx();
  const t0 = Math.max(when || ac.currentTime, ac.currentTime);
  const f = midiToFreq(midi);
  const out = ac.createGain();
  out.gain.setValueAtTime(0, t0);
  out.gain.linearRampToValueAtTime(vol, t0 + 0.008);
  out.gain.exponentialRampToValueAtTime(vol * 0.35, t0 + Math.min(0.4, dur));
  out.gain.setValueAtTime(vol * 0.35, t0 + dur);
  out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.25);
  const lp = ac.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = Math.min(9000, f * 8);
  out.connect(lp).connect(master);
  [[1, 1, 'triangle'], [2, 0.35, 'sine'], [3, 0.12, 'sine'], [4, 0.06, 'sine']].forEach(([mult, g, type]) => {
    const o = ac.createOscillator();
    const og = ac.createGain();
    o.type = type;
    o.frequency.value = f * mult;
    og.gain.value = g;
    o.connect(og).connect(out);
    o.start(t0);
    o.stop(t0 + dur + 0.3);
  });
  return t0 + dur;
}

export function playChord(midis, when = 0, dur = 1.2) {
  midis.forEach((m) => playNote(m, when, dur, 0.22));
}

// Clic de metrónomo (ruido corto; el detector lo ignora porque no tiene tono claro).
export function click(when = 0, accent = false) {
  const ac = audioCtx();
  const t0 = Math.max(when || ac.currentTime, ac.currentTime);
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = 'square';
  o.frequency.value = accent ? 1800 : 1200;
  g.gain.setValueAtTime(0.12, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.04);
  o.connect(g).connect(master);
  o.start(t0);
  o.stop(t0 + 0.05);
}

// Nota sostenida (bordón) que se detiene con la función devuelta.
export function drone(midi, vol = 0.12) {
  const ac = audioCtx();
  const g = ac.createGain();
  g.gain.setValueAtTime(0, ac.currentTime);
  g.gain.linearRampToValueAtTime(vol, ac.currentTime + 0.3);
  g.connect(master);
  const oscs = [[1, 1, 'sawtooth'], [0.5, 0.4, 'sine']].map(([mult, gv, type]) => {
    const o = ac.createOscillator();
    const og = ac.createGain();
    const lp = ac.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1200;
    o.type = type;
    o.frequency.value = midiToFreq(midi) * mult;
    og.gain.value = gv;
    o.connect(lp).connect(og).connect(g);
    o.start();
    return o;
  });
  return () => {
    const t = ac.currentTime;
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(g.gain.value, t);
    g.gain.linearRampToValueAtTime(0, t + 0.2);
    oscs.forEach((o) => o.stop(t + 0.25));
  };
}

// ---------- Detección de tono: algoritmo YIN ----------
// Devuelve { freq, clarity } o null si no hay un tono claro.
export function yin(buf, sr, threshold = 0.15) {
  const half = buf.length >> 1;
  const tauMin = Math.max(2, Math.floor(sr / 1400)); // ~1400 Hz (por encima de un Fa6)
  const tauMax = Math.min(half - 2, Math.floor(sr / 60)); // ~60 Hz (debajo de un Si1)
  const d = new Float32Array(tauMax + 2);
  for (let tau = 1; tau <= tauMax + 1; tau++) {
    let s = 0;
    for (let i = 0; i < half; i++) {
      const x = buf[i] - buf[i + tau];
      s += x * x;
    }
    d[tau] = s;
  }
  // Diferencia normalizada acumulada.
  d[0] = 1;
  let run = 0;
  for (let tau = 1; tau <= tauMax + 1; tau++) {
    run += d[tau];
    d[tau] = run ? (d[tau] * tau) / run : 1;
  }
  let tau = -1;
  for (let t = tauMin; t <= tauMax; t++) {
    if (d[t] < threshold) {
      while (t + 1 <= tauMax && d[t + 1] < d[t]) t++;
      tau = t;
      break;
    }
  }
  if (tau < 0) return null;
  const x0 = d[tau - 1], x1 = d[tau], x2 = d[tau + 1];
  const den = x0 + x2 - 2 * x1;
  const better = den ? tau + (x0 - x2) / (2 * den) : tau;
  return { freq: sr / better, clarity: 1 - x1 };
}

// ---------- Micrófono ----------
// startPitch(cb) llama cb({ midi, raw, freq, rms, t }) en cada fotograma (midi = null si no hay voz).
// midi está ligeramente suavizado (para mostrar); raw es la lectura directa (para analizar vibrato).
// Devuelve una función para detenerlo.
export async function startPitch(cb) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('Este navegador no permite usar el micrófono.');
  const ac = audioCtx();
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
  });
  const src = ac.createMediaStreamSource(stream);
  const hp = ac.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 55;
  const an = ac.createAnalyser();
  an.fftSize = 2048;
  src.connect(hp).connect(an);
  const buf = new Float32Array(an.fftSize);
  const gate = Number(getSetting('micGate', 0.012));
  let stopped = false;
  let last = 0;
  let smooth = null;

  const loop = (now) => {
    if (stopped) return;
    requestAnimationFrame(loop);
    if (now - last < 12) return;
    last = now;
    an.getFloatTimeDomainData(buf);
    let sum = 0;
    for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
    const rms = Math.sqrt(sum / buf.length);
    let midi = null;
    let raw = null;
    let freq = null;
    if (rms > gate) {
      const r = yin(buf, ac.sampleRate);
      if (r && r.clarity > 0.8) {
        freq = r.freq;
        const m = freqToMidi(freq);
        raw = m;
        // Suavizado ligero; si salta más de un semitono, se reinicia (cambio de nota).
        smooth = smooth == null || Math.abs(m - smooth) > 1 ? m : smooth * 0.5 + m * 0.5;
        midi = smooth;
      } else smooth = null;
    } else smooth = null;
    cb({ midi, raw, freq, rms, t: ac.currentTime });
  };
  requestAnimationFrame(loop);

  return () => {
    stopped = true;
    stream.getTracks().forEach((tr) => tr.stop());
    src.disconnect();
  };
}

// ---------- Análisis de vibrato ----------
// samples: [{ t, midi }] de una nota sostenida (en segundos y semitonos).
// Devuelve { rate (Hz), extent (± cents), center (midi), drift (cents) } o null.
export function analyzeVibrato(samples) {
  const s = samples.filter((p) => p.midi != null).map((p) => ({ t: p.t, midi: p.raw ?? p.midi }));
  if (s.length < 30) return null;
  const dur = s[s.length - 1].t - s[0].t;
  if (dur < 1.2) return null;
  // Quitamos la tendencia lineal (la nota puede subir o bajar poco a poco).
  const n = s.length;
  const mt = s.reduce((a, p) => a + p.t, 0) / n;
  const mm = s.reduce((a, p) => a + p.midi, 0) / n;
  let num = 0, den = 0;
  s.forEach((p) => { num += (p.t - mt) * (p.midi - mm); den += (p.t - mt) ** 2; });
  const slope = den ? num / den : 0;
  const cents = s.map((p) => (p.midi - (mm + slope * (p.t - mt))) * 100);
  // Extensión: para una oscilación senoidal, amplitud = √2 · valor eficaz.
  const extent = Math.SQRT2 * Math.sqrt(cents.reduce((a, c) => a + c * c, 0) / n);
  // Velocidad: cruces por cero ascendentes de la señal con un suavizado mínimo (quita ruido).
  const sm = cents.map((_, i) => (cents[Math.max(0, i - 1)] + cents[i] + cents[Math.min(n - 1, i + 1)]) / 3);
  const ups = [];
  let armed = false;
  for (let i = 1; i < n; i++) {
    if (sm[i] < -extent * 0.3) armed = true; // histéresis: evita cruces falsos por ruido
    if (armed && sm[i - 1] < 0 && sm[i] >= 0) { ups.push(s[i].t); armed = false; }
  }
  const rate = ups.length >= 3 ? (ups.length - 1) / (ups[ups.length - 1] - ups[0]) : 0;
  return { rate, extent, center: mm, drift: slope * dur * 100 };
}

// Altura percibida: media de las lecturas en ±winSec (≈ un ciclo de vibrato) alrededor de cada muestra.
// samples: [{ t, midi, raw }] ordenadas por t. Devuelve un array paralelo (null si no hay voz).
export function perceivedPitch(samples, winSec = 0.09) {
  const out = new Array(samples.length).fill(null);
  let lo = 0, hi = 0, sum = 0, cnt = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = samples[i].t;
    while (hi < samples.length && samples[hi].t <= t + winSec) { const v = samples[hi].raw ?? samples[hi].midi; if (v != null) { sum += v; cnt++; } hi++; }
    while (samples[lo].t < t - winSec) { const v = samples[lo].raw ?? samples[lo].midi; if (v != null) { sum -= v; cnt--; } lo++; }
    const cur = samples[i].raw ?? samples[i].midi;
    if (cur == null || !cnt) continue;
    const mean = sum / cnt;
    // Si la ventana mezcla dos notas (salto), usamos la lectura directa.
    out[i] = Math.abs(mean - cur) > 1 ? cur : mean;
  }
  return out;
}

export function vibratoVerdict(v) {
  if (!v) return null;
  if (v.extent < 12 || v.rate === 0) return { tone: 'muted', text: 'Tono recto (casi sin vibrato).' };
  if (v.rate < 4.5) return { tone: 'warn', text: 'Vibrato lento y ancho ("wobble"): suele indicar falta de apoyo o exceso de peso. Busca más energía de aire y menos presión de garganta.' };
  if (v.rate > 7.5) return { tone: 'warn', text: 'Vibrato muy rápido (trémolo / "bleat"): suele venir de tensión laríngea o de mandíbula. Libera y baja la presión subglótica.' };
  if (v.extent > 100) return { tone: 'warn', text: 'Velocidad sana pero demasiado ancho (más de un semitono): afecta la afinación percibida.' };
  return { tone: 'ok', text: 'Vibrato sano: velocidad entre 4,5 y 7,5 Hz y extensión moderada.' };
}
