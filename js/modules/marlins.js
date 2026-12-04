// ⚓ Preparación Marlins: 21 unidades (gramática, vocabulario, juegos y ejercicios), repaso por parte,
// ensayos con tema y número de palabras, y un examen final de todo el curso por secciones.

import { MARLINS_PARTS, MARLINS_UNITS, MARLINS_READINGS, MARLINS_ESSAYS, MARLINS_FINAL } from '../data/marlins.js';
import { TENSES } from '../data/english.js';
import { getSetting, setSetting } from '../db.js';
import { speak, stop } from '../speech.js';
import { h, toast, setHeader, formatTime } from '../ui.js';
import { rateControl } from '../components.js';
import { runLesson, mc, makeMask, shuffle, pick } from './game.js';

const LEVELS = [[0, 'A1'], [150, 'A2'], [400, 'B1'], [800, 'B2'], [1400, 'C1'], [2200, 'C2']];
const levelName = (xp) => LEVELS.filter(([n]) => xp >= n).pop()[1];
const BASE = '#/ingles/marlins';
const unitOf = (n) => MARLINS_UNITS.find((u) => u.n === Number(n));
const starStr = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
const pct = (x) => `${Math.round(x * 100)}%`;
const scoreCls = (x) => (x >= 0.7 ? 'ok' : x >= 0.5 ? 'mid' : 'low');

async function getProgress() {
  const p = { xp: 0, lessons: {}, ...(await getSetting('english', {})) };
  p.marlins = { units: {}, reviews: {}, final: {}, ...(p.marlins || {}) };
  return p;
}

function starsFor(correct, total, completed) {
  const acc = total ? correct / total : 0;
  return !completed ? 0 : acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
}

async function recordUnit(n, kind, { xp, correct, total, completed }) {
  const p = await getProgress();
  p.xp += xp;
  const stars = starsFor(correct, total, completed);
  const u = { g: 0, e: 0, ...(p.marlins.units[n] || {}) };
  u[kind] = Math.max(u[kind] || 0, stars);
  p.marlins.units[n] = u;
  await setSetting('english', p);
  return { stars, third: [levelName(p.xp), 'nivel'] };
}

const unitStars = (p, n) => {
  const u = p.marlins.units[n] || {};
  return Math.min(u.g || 0, u.e || 0);
};

// ---------- Preguntas ----------

const fill = (s, w) => s.replace('___', w);
const altsOf = (en) => en.split(' / ').map((x) => x.trim());

function exQuestion(unit, [sentence, correct, wrong, why]) {
  const full = fill(sentence, correct);
  return mc('Elige la opción correcta', correct, wrong, {
    text: sentence, textLang: 'en', optLang: 'en', say: full, sayAfter: true, kind: `📘 Unit ${unit.n} · ${unit.title}`,
    learn: { en: full, def: `💡 ${why}` }, unit: unit.n,
  });
}

function vocabQuestions(words, unitLabel, n = 10) {
  const pool = MARLINS_UNITS.flatMap((u) => u.vocab);
  const others = (w, idx) => shuffle(pool.filter((x) => x !== w)).slice(0, 2).map((x) => x[idx]);
  return shuffle(words.slice()).slice(0, n).map((w, i) => {
    const [en, es, ex] = w;
    const learn = { en, es, ex };
    const kind = `🔑 ${unitLabel}`;
    switch (i % 4) {
      case 0: return mc('¿Qué significa?', es, others(w, 1), { big: en, say: en, kind, learn });
      case 1: return mc('¿Cómo se dice en inglés?', en, others(w, 0), { big: es, say: en, sayAfter: true, kind, optLang: 'en', learn });
      case 2: {
        const word = altsOf(en)[0];
        return { mode: 'type', lang: 'en', word, answers: altsOf(en), correctText: en, reveal: makeMask(word),
          prompt: 'Escribe en inglés', big: es, say: en, sayAfter: true, kind, learn };
      }
      default: return mc('Escucha y elige la palabra', en, others(w, 0), { listen: true, say: en, autoSay: true, kind: '🎧 Listening', optLang: 'en', learn });
    }
  });
}

// ---------- Vistas ----------

async function viewHome(root) {
  setHeader('Preparación Marlins', '#/ingles', '⚓ English for Seafarers');
  const p = await getProgress();
  const done = MARLINS_UNITS.filter((u) => unitStars(p, u.n)).length;
  const next = MARLINS_UNITS.find((u) => !unitStars(p, u.n));
  const fin = p.marlins.final;

  root.replaceChildren(
    h('section', { class: 'card' },
      h('h2', {}, '⚓ Test Marlins'),
      h('p', {}, 'El test Marlins evalúa el inglés de los marinos: gramática, vocabulario, comprensión auditiva, lectura y tiempo y números. Este curso sigue el temario de un curso elemental de inglés marítimo en 21 unidades y 3 partes.'),
      h('p', { class: 'muted small' }, 'Cada unidad: explicación de gramática, vocabulario con audio, juego de vocabulario y ejercicios con explicación. Al final de cada parte hay un repaso, ensayos con tema y número de palabras, y al final del curso un examen completo.'),
      h('div', { class: 'progress' }, h('div', { class: 'progress-bar eng-bar', style: `width:${(done / MARLINS_UNITS.length) * 100}%` })),
      h('p', { class: 'small' }, `${done} de ${MARLINS_UNITS.length} unidades completadas${fin.best != null ? ` · Mejor examen final: ${fin.best}%` : ''}`)),
    next ? h('a', { class: 'hero eng-hero', href: `${BASE}/u/${next.n}` },
      h('span', { class: 'hero-bolt', 'aria-hidden': 'true' }, '⚓'),
      h('span', { class: 'hero-text' }, h('small', {}, `Siguiente · Unit ${next.n}`), h('strong', {}, next.title)),
      h('span', { class: 'hero-go' }, '▶')) : null,
    ...MARLINS_PARTS.flatMap((part) => {
      const units = MARLINS_UNITS.filter((u) => u.part === part.n);
      const essays = MARLINS_ESSAYS.filter((e) => e.part === part.n);
      const rev = p.marlins.reviews[part.n];
      return [
        h('h2', { class: 'label' }, part.title),
        h('p', { class: 'muted small' }, part.es),
        h('div', { class: 'list' },
          ...units.map((u) => h('a', { class: 'term-row', href: `${BASE}/u/${u.n}` },
            h('span', { class: 'term-main' }, h('strong', {}, `${u.n}. ${u.title}`), h('span', { class: 'muted' }, `${u.es} · ${u.grammar.title}`)),
            h('span', { class: 'stars' }, starStr(unitStars(p, u.n))))),
          h('a', { class: 'term-row', href: `${BASE}/repaso/${part.n}` },
            h('span', { class: 'term-main' }, h('strong', {}, `📝 Repaso de la parte ${part.n}`), h('span', { class: 'muted' }, `25 preguntas de las unidades ${units[0].n}–${units[units.length - 1].n}`)),
            rev != null ? h('span', { class: `essay-badge ${scoreCls(rev / 100)}` }, `${rev}%`) : h('span', {}, '›')),
          ...essays.map((e) => h('a', { class: 'term-row', href: `#/ingles/ensayo/${e.id}` },
            h('span', { class: 'term-main' }, h('strong', {}, `✍️ ${e.title}`), h('span', { class: 'muted' }, `Ensayo ${e.level} · ${essayWords(e.level)}`)),
            p.essayBest?.[e.id] != null ? h('span', { class: `essay-badge ${scoreCls(p.essayBest[e.id] / 100)}` }, p.essayBest[e.id]) : h('span', {}, '›'))),
        ),
      ];
    }),
    h('h2', { class: 'label' }, '🏁 Examen final'),
    h('a', { class: 'btn btn-primary btn-xl', href: `${BASE}/final` }, '🏁 Examen final de todo el curso'),
    h('p', { class: 'muted small center' }, `${MARLINS_FINAL.grammar + MARLINS_FINAL.vocab + MARLINS_FINAL.listening + MARLINS_FINAL.numbers + MARLINS_FINAL.readingTexts * 3} preguntas · ${MARLINS_FINAL.minutes} min · aprueba con ${MARLINS_FINAL.pass}%${fin.attempts ? ` · ${fin.attempts} intento${fin.attempts === 1 ? '' : 's'}` : ''}`),
    h('p', { class: 'muted small center' }, 'El contenido de este curso es original de la app y sigue un temario estándar de inglés para marinos.'),
  );
}

const ESSAY_WORDS = { A1: '40–70 palabras', A2: '70–110 palabras', B1: '120–170 palabras', B2: '180–250 palabras', C1: '250–350 palabras' };
const essayWords = (level) => ESSAY_WORDS[level] || '';

async function viewUnit(root, n) {
  const u = unitOf(n);
  if (!u) { location.hash = BASE; return; }
  setHeader(`Unit ${u.n} · ${u.title}`, BASE, `Parte ${u.part} · ${u.es}`);
  const p = await getProgress();
  const st = p.marlins.units[u.n] || {};
  const prev = unitOf(u.n - 1);
  const next = unitOf(u.n + 1);
  const essays = MARLINS_ESSAYS.filter((e) => e.part === u.part);
  const tenseLinks = (u.use || []).map((k) => TENSES.find((t) => t.id === k)).filter(Boolean);

  root.replaceChildren(
    h('section', { class: 'card' },
      h('p', { class: 'q-kind' }, `🎯 ${u.goal}`),
      h('h2', { class: 'label' }, `📘 ${u.grammar.title}`),
      h('ul', { class: 'steps' }, ...u.grammar.points.map((x) => h('li', {}, x))),
      tenseLinks.length ? h('div', { class: 'chips wrap' }, ...tenseLinks.map((t) => h('a', { class: 'chip', href: `#/ingles/t/${t.id}` }, `📖 ${t.name}`))) : null),
    h('section', { class: 'card' },
      h('h2', { class: 'label' }, '💬 Ejemplos (toca 🔊)'),
      ...u.grammar.examples.map(([en, es]) => h('div', { class: 'example-row' },
        h('button', { class: 'say-btn small', 'aria-label': 'Escuchar', onclick: () => speak(en) }, '🔊'),
        h('div', {}, h('p', { class: 'ex-en' }, en), h('p', { class: 'muted small ex-es' }, es))))),
    h('section', { class: 'card' },
      h('h2', { class: 'label' }, `🔑 Vocabulario (${u.vocab.length})`),
      ...u.vocab.map(([en, es, ex]) => h('div', { class: 'example-row' },
        h('button', { class: 'say-btn small', 'aria-label': `Escuchar ${en}`, onclick: () => speak([en, ex]) }, '🔊'),
        h('div', {}, h('p', { class: 'ex-en' }, h('b', {}, en), ` = ${es}`), h('p', { class: 'muted small example' }, ex))))),
    rateControl(),
    h('div', { class: 'grid2' },
      h('a', { class: 'btn btn-secondary', href: `${BASE}/u/${u.n}/juego` }, `🎮 Juego ${starStr(st.g || 0)}`),
      h('a', { class: 'btn btn-primary', href: `${BASE}/u/${u.n}/ejercicios` }, `✏️ Ejercicios ${starStr(st.e || 0)}`)),
    h('p', { class: 'muted small center' }, 'La unidad se completa con al menos 1 estrella en el juego y en los ejercicios.'),
    essays.length && u.n === Math.max(...MARLINS_UNITS.filter((x) => x.part === u.part).map((x) => x.n))
      ? h('a', { class: 'btn btn-ghost', href: `${BASE}/repaso/${u.part}` }, `📝 Repaso de la parte ${u.part}`) : null,
    h('div', { class: 'btn-row' },
      prev ? h('a', { class: 'btn btn-ghost', href: `${BASE}/u/${prev.n}` }, '← Anterior') : h('span'),
      next ? h('a', { class: 'btn btn-ghost', href: `${BASE}/u/${next.n}` }, 'Siguiente →') : h('a', { class: 'btn btn-ghost', href: `${BASE}/final` }, '🏁 Examen final')),
  );
}

function runUnit(root, n, kind) {
  const u = unitOf(n);
  if (!u) { location.hash = BASE; return null; }
  const back = `${BASE}/u/${u.n}`;
  const title = kind === 'g' ? `🎮 Unit ${u.n} · vocabulario` : `✏️ Unit ${u.n} · ejercicios`;
  setHeader(title, back);
  return runLesson(root, {
    title, backHash: back, backLabel: '← Volver a la unidad', flavor: 'eng',
    build: async () => (kind === 'g' ? vocabQuestions(u.vocab, `Unit ${u.n}`, 10) : shuffle(u.ex.map((e) => exQuestion(u, e)))),
    record: (r) => recordUnit(u.n, kind, r),
  });
}

function runReview(root, partN) {
  const part = MARLINS_PARTS.find((x) => x.n === Number(partN));
  if (!part) { location.hash = BASE; return null; }
  const units = MARLINS_UNITS.filter((u) => u.part === part.n);
  setHeader(`Repaso parte ${part.n}`, BASE);
  return runLesson(root, {
    title: `Repaso parte ${part.n}`, backHash: BASE, backLabel: '← Volver a Marlins', flavor: 'eng', noLives: true,
    build: async () => {
      const ex = shuffle(units.flatMap((u) => u.ex.map((e) => exQuestion(u, e)))).slice(0, 17);
      const voc = vocabQuestions(units.flatMap((u) => u.vocab), `Parte ${part.n}`, 8);
      return shuffle([...ex, ...voc]);
    },
    record: async ({ xp, correct, total, completed }) => {
      const p = await getProgress();
      p.xp += xp;
      const score = Math.round((correct / total) * 100);
      p.marlins.reviews[part.n] = Math.max(p.marlins.reviews[part.n] || 0, score);
      await setSetting('english', p);
      return { stars: starsFor(correct, total, completed), third: [`${score}%`, 'resultado'] };
    },
  });
}

// ---------- Tiempo y números (generados) ----------

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty'];
const word = (n) => (n < 20 ? ONES[n] : `${TENS[Math.floor(n / 10)]}${n % 10 ? `-${ONES[n % 10]}` : ''}`);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pad = (n) => String(n).padStart(2, '0');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ORD = (n) => `${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'}`;

function numberQuestion(kind) {
  const uniq = (correct, list) => [...new Set(list.filter((x) => x !== correct))].slice(0, 2);
  if (kind === 'time') {
    const hh = rnd(1, 23); const mm = pick([0, 5, 15, 20, 30, 40, 45, 50]);
    const say = `${hh < 10 ? `oh ${word(hh)}` : word(hh)} ${mm === 0 ? 'hundred' : mm < 10 ? `oh ${word(mm)}` : word(mm)}`;
    const c = `${pad(hh)}${pad(mm)}`;
    return mc('Escucha la hora (reloj de 24 h)', c, uniq(c, [`${pad((hh + 12) % 24)}${pad(mm)}`, `${pad(hh)}${pad((mm + 15) % 60)}`, `${pad((hh + 1) % 24)}${pad(mm)}`]),
      { listen: true, say, autoSay: true, kind: '🕐 Time', optLang: 'en', learn: { en: `${c} = "${say}"`, def: '💡 A bordo la hora se dice en 24 h: 0800 = "oh eight hundred", 1430 = "fourteen thirty".' } });
  }
  if (kind === 'teen') {
    const t = rnd(3, 9); const unit = pick(['knots', 'metres', 'tonnes', 'degrees', 'miles']);
    const c = pick([`${t + 10} ${unit}`, `${t * 10} ${unit}`]);
    const other = c.startsWith(String(t + 10)) ? `${t * 10} ${unit}` : `${t + 10} ${unit}`;
    return mc('Escucha y elige el número', c, uniq(c, [other, `${t} ${unit}`, `${t + 100} ${unit}`]),
      { listen: true, say: c, autoSay: true, kind: '🔢 Numbers', optLang: 'en', learn: { en: c, def: '💡 Fifteen (15) acentúa el final: fif-TEEN. Fifty (50) acentúa el inicio: FIF-ty.' } });
  }
  if (kind === 'course') {
    const d = rnd(1, 359); const s = String(d).padStart(3, '0');
    const say = `course ${[...s].map((x) => ONES[x]).join(' ')} degrees`;
    const swap = s[1] + s[0] + s[2];
    return mc('Escucha el rumbo', `${s}°`, uniq(`${s}°`, [`${swap}°`, `${String((d + 90) % 360).padStart(3, '0')}°`, `${String((d + 10) % 360).padStart(3, '0')}°`]),
      { listen: true, say, autoSay: true, kind: '🧭 Course', optLang: 'en', learn: { en: `${s}° = "${say}"`, def: '💡 Rumbos y marcaciones se dicen dígito por dígito: 045 = "zero four five".' } });
  }
  if (kind === 'date') {
    const d = rnd(1, 28); const m = rnd(0, 11);
    const say = `the ${ORD(d)} of ${MONTHS[m]}`;
    const c = `${d} ${MONTHS[m]}`;
    return mc('Escucha la fecha', c, uniq(c, [`${d + 1 > 28 ? d - 1 : d + 1} ${MONTHS[m]}`, `${d} ${MONTHS[(m + 1) % 12]}`, `${d > 12 ? d - 10 : d + 10} ${MONTHS[m]}`]),
      { listen: true, say, autoSay: true, kind: '📅 Date', optLang: 'en', learn: { en: c, def: '💡 Las fechas se dicen con ordinales: the 21st of May = "the twenty-first of May".' } });
  }
  const n = rnd(1, 9) * 1000 + rnd(1, 9) * 100 + pick([0, 10, 20, 50]);
  const f = (x) => x.toLocaleString('en-US');
  const s = String(n); const swap = Number(s[0] + s[2] + s[1] + s[3]);
  return mc('Escucha la cantidad', f(n), uniq(f(n), [f(swap), f(n + 1000), f(n * 10)]),
    { listen: true, say: f(n), autoSay: true, kind: '🔢 Numbers', optLang: 'en', learn: { en: f(n), def: '💡 1,350 = "one thousand three hundred and fifty". En inglés la coma separa los miles.' } });
}

// ---------- Examen final por secciones ----------

const SECTIONS = { grammar: '📘 Gramática', vocab: '🔑 Vocabulario', listening: '🎧 Comprensión auditiva', numbers: '🔢 Tiempo y números', reading: '📖 Lectura' };

function buildFinal() {
  const F = MARLINS_FINAL;
  const tag = (sec) => (q) => ({ ...q, sec });
  const grammar = shuffle(MARLINS_UNITS.flatMap((u) => u.ex.map((e) => exQuestion(u, e)))).slice(0, F.grammar).map(tag('grammar'));
  const allVocab = MARLINS_UNITS.flatMap((u) => u.vocab.map((v) => ({ v, n: u.n })));
  const vocab = shuffle(allVocab).slice(0, F.vocab).map(({ v, n }, i) => {
    const [en, es, ex] = v;
    const others = (idx) => shuffle(allVocab.filter((x) => x.v !== v)).slice(0, 2).map((x) => x.v[idx]);
    const gap = ex.replace(new RegExp(`\\b${altsOf(en)[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'), '___');
    return i % 2 || gap === ex
      ? { ...mc('¿Qué significa?', es, others(1), { big: en, say: en, learn: { en, es, ex } }), sec: 'vocab', unit: n }
      : { ...mc('Completa la frase', en, others(0), { text: gap, textLang: 'en', optLang: 'en', learn: { en, es, ex } }), sec: 'vocab', unit: n };
  });
  const examples = MARLINS_UNITS.flatMap((u) => u.grammar.examples.map((x) => ({ x, n: u.n })));
  const listening = shuffle(examples).slice(0, F.listening).map(({ x: [en, es], n }) => {
    const wrong = shuffle(examples.filter((e) => e.x[1] !== es)).slice(0, 2).map((e) => e.x[1]);
    return { ...mc('Escucha y elige lo que significa', es, wrong, { listen: true, say: en, autoSay: true, learn: { en, es } }), sec: 'listening', unit: n };
  });
  const kinds = ['time', 'time', 'teen', 'teen', 'course', 'course', 'date', 'date', 'big', 'big'];
  const numbers = kinds.slice(0, F.numbers).map((k) => ({ ...numberQuestion(k), sec: 'numbers' }));
  const reading = MARLINS_READINGS.slice(0, F.readingTexts).flatMap((r) => r.questions.map(([q, a, w, why]) => ({
    ...mc(q, a, w, { optLang: 'en', learn: { en: a, def: `💡 ${why}` } }), passage: r, sec: 'reading',
  })));
  return [...grammar, ...vocab, ...listening, ...numbers, ...reading];
}

async function viewFinalIntro(root) {
  setHeader('Examen final Marlins', BASE);
  const p = await getProgress();
  const F = MARLINS_FINAL;
  const last = p.marlins.final.last;
  root.replaceChildren(
    h('section', { class: 'card' },
      h('h2', {}, '🏁 Examen final de todo el curso'),
      h('p', {}, 'Como el test Marlins, está dividido por secciones. No verás si aciertas hasta el final; luego tendrás tu nota por sección y qué unidades repasar.'),
      h('ul', { class: 'steps' },
        h('li', {}, `${SECTIONS.grammar}: ${F.grammar} preguntas`),
        h('li', {}, `${SECTIONS.vocab}: ${F.vocab} preguntas`),
        h('li', {}, `${SECTIONS.listening}: ${F.listening} frases (necesitas audio)`),
        h('li', {}, `${SECTIONS.numbers}: ${F.numbers} preguntas (horas, rumbos, fechas y cantidades)`),
        h('li', {}, `${SECTIONS.reading}: ${F.readingTexts} textos con 3 preguntas cada uno`)),
      h('p', { class: 'muted small' }, `Tiempo: ${F.minutes} minutos. Aprueba con ${F.pass}%. Cada pregunta de audio se puede repetir.`)),
    last ? h('section', { class: 'card' },
      h('p', {}, `Último intento: `, h('b', {}, `${last.score}%`), ` · mejor: ${p.marlins.final.best}%`),
      ...Object.entries(last.sections || {}).map(([k, v]) => h('p', { class: 'small' }, `${SECTIONS[k]}: ${v}%`))) : null,
    rateControl(),
    h('button', { class: 'btn btn-primary btn-xl', onclick: () => runFinal(root) }, '▶ Empezar examen'),
  );
}

function runFinal(root) {
  const qs = buildFinal();
  const answers = new Array(qs.length).fill(null);
  const deadline = Date.now() + MARLINS_FINAL.minutes * 60000;
  let i = 0;
  let timer = null;
  const clock = h('span', { class: 'muted small' });
  const tick = () => {
    const left = Math.max(0, Math.round((deadline - Date.now()) / 1000));
    clock.textContent = `⏱ ${formatTime(left)}`;
    if (!left) { clearInterval(timer); toast('⏱ Se acabó el tiempo'); finish(); }
  };
  timer = setInterval(tick, 1000);
  let left = false;
  const onLeave = () => { left = true; clearInterval(timer); stop(); };
  window.addEventListener('hashchange', onLeave, { once: true });

  const show = () => {
    const q = qs[i];
    setHeader('Examen final', BASE, `${SECTIONS[q.sec]} · ${i + 1} de ${qs.length}`);
    tick();
    const opts = q.options.map((o, k) => h('button', { class: `opt ${q.optLang === 'en' ? 'en' : ''}`, onclick: () => {
      answers[i] = k;
      stop();
      if (i + 1 < qs.length) { i++; show(); } else finish();
    } }, o));
    root.replaceChildren(
      h('div', { class: 'lesson-top' }, h('div', { class: 'progress grow' }, h('div', { class: 'progress-bar volt', style: `width:${(i / qs.length) * 100}%` })), clock),
      q.passage ? h('section', { class: 'card reading' }, h('p', { class: 'q-kind' }, `📖 ${q.passage.title}`), h('p', { class: 'read-para' }, q.passage.text)) : null,
      h('section', { class: 'card' },
        h('div', { class: 'q-kind' }, SECTIONS[q.sec]),
        h('h2', { class: 'q-prompt' }, q.prompt),
        q.listen ? h('button', { class: 'listen-big', onclick: () => speak(q.say) }, '🔊', h('span', {}, 'Escuchar otra vez')) : null,
        q.big ? h('p', { class: 'q-big' }, q.big) : null,
        q.text ? h('p', { class: 'q-text' }, q.text) : null),
      h('div', { class: 'options' }, ...opts),
    );
    if (q.autoSay) setTimeout(() => speak(q.say), 250);
  };

  const finish = async () => {
    clearInterval(timer);
    stop();
    if (left) return;
    window.removeEventListener('hashchange', onLeave);
    const ok = qs.map((q, k) => answers[k] === q.answer);
    const total = ok.filter(Boolean).length;
    const score = Math.round((total / qs.length) * 100);
    const sections = {};
    for (const s of Object.keys(SECTIONS)) {
      const idx = qs.map((q, k) => (q.sec === s ? k : -1)).filter((k) => k >= 0);
      if (idx.length) sections[s] = Math.round((idx.filter((k) => ok[k]).length / idx.length) * 100);
    }
    const weakUnits = [...new Set(qs.filter((q, k) => !ok[k] && q.unit).map((q) => q.unit))].sort((a, b) => a - b);
    const gain = total * 3;
    const p = await getProgress();
    p.xp += gain;
    const f = p.marlins.final;
    p.marlins.final = { best: Math.max(f.best || 0, score), attempts: (f.attempts || 0) + 1, last: { score, sections, at: Date.now() } };
    await setSetting('english', p);
    const passed = score >= MARLINS_FINAL.pass;
    setHeader('Resultado del examen', BASE);
    root.replaceChildren(
      h('section', { class: 'card center' },
        h('div', { class: `skill-ring ${scoreCls(score / 100)}` }, `${score}%`),
        h('h2', {}, passed ? '✅ ¡Aprobado!' : '❌ Todavía no'),
        h('p', {}, `${total} de ${qs.length} correctas · +${gain} XP de inglés`),
        h('p', { class: 'muted small' }, passed ? 'Buen nivel para el test Marlins. Repasa las secciones con menos puntaje.' : `Necesitas ${MARLINS_FINAL.pass}%. Repasa las unidades recomendadas y vuelve a intentarlo.`)),
      h('section', { class: 'card' },
        h('h2', { class: 'label' }, '📊 Por sección'),
        ...Object.entries(sections).map(([k, v]) => h('div', { class: 'part-row' },
          h('div', { class: 'row-between' }, h('span', {}, SECTIONS[k]), h('b', {}, `${v}%`)),
          h('div', { class: 'progress' }, h('div', { class: `progress-bar ${v < 60 ? 'bar-bad' : ''}`, style: `width:${v}%` }))))),
      weakUnits.length ? h('section', { class: 'card' },
        h('h2', { class: 'label' }, '📚 Qué repasar'),
        h('div', { class: 'list' }, ...weakUnits.map((n) => {
          const u = unitOf(n);
          return h('a', { class: 'term-row', href: `${BASE}/u/${n}` }, h('span', { class: 'term-main' }, h('strong', {}, `Unit ${n} · ${u.title}`), h('span', { class: 'muted' }, u.grammar.title)), h('span', {}, '›'));
        })),
        sections.numbers != null && sections.numbers < 70 ? h('p', { class: 'small' }, '🔢 Tiempo y números: practica horas en 24 h, rumbos dígito por dígito y la diferencia entre fifteen / fifty.') : null,
        sections.listening != null && sections.listening < 70 ? h('p', { class: 'small' }, '🎧 Comprensión auditiva: practica el dictado en ⚓ Inglés marítimo → Listening.') : null) : null,
      h('section', { class: 'card' },
        h('h2', { class: 'label' }, `✖ Errores (${qs.length - total})`),
        ...qs.map((q, k) => (ok[k] ? null : h('div', { class: 'review-item' },
          h('p', { class: 'small muted' }, SECTIONS[q.sec]),
          h('p', {}, h('b', {}, q.prompt), q.text ? ` ${q.text}` : q.big ? ` ${q.big}` : q.listen ? ` (🔊 ${q.say})` : ''),
          h('p', { class: 'mistake' }, h('span', { class: 'bad' }, `Tu respuesta: ${answers[k] == null ? '—' : q.options[answers[k]]}`), h('span', { class: 'good' }, `✔ ${q.correctText}`)),
          q.learn?.def ? h('p', { class: 'small' }, q.learn.def) : null))).filter(Boolean)),
      h('button', { class: 'btn btn-primary btn-xl', onclick: () => viewFinalIntro(root) }, '🔁 Intentar de nuevo'),
      h('a', { class: 'btn btn-ghost', href: BASE }, '← Volver a Marlins'),
    );
  };
  show();
  return () => { clearInterval(timer); stop(); };
}

// ---------- Rutas: #/ingles/marlins/... ----------

export function marlinsRoute(root, parts) {
  const [sec, a, b] = parts;
  if (sec === 'u' && a && b === 'juego') return runUnit(root, a, 'g');
  if (sec === 'u' && a && b === 'ejercicios') return runUnit(root, a, 'e');
  if (sec === 'u' && a) return viewUnit(root, a);
  if (sec === 'repaso' && a) return runReview(root, a);
  if (sec === 'final') return viewFinalIntro(root);
  return viewHome(root);
}

export async function marlinsSummary() {
  const p = await getProgress();
  const done = MARLINS_UNITS.filter((u) => unitStars(p, u.n)).length;
  const best = p.marlins.final.best;
  return `${done}/${MARLINS_UNITS.length} unidades${best != null ? ` · examen final ${best}%` : ' · repasos y examen final'}`;
}
