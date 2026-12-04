// Habilidades de inglés general: 🎧 Listening (dictado), 🎤 Speaking (pronunciación),
// 📖 Reading (comprensión) y 🃏 Vocabulario con tarjetas (repetición espaciada).
// Todo suma XP al progreso de inglés y se guarda en el ajuste "english" (se sincroniza con la cuenta).

import { SKILL_LEVELS, SENTENCES as S_GEN, READINGS as R_GEN, DECKS as D_GEN } from '../data/skills.js';
import { SENTENCES_M, READINGS_M, DECKS_M } from '../data/skills-maritime.js';
import { getTrack, trackTag } from './eng-track.js';
import { getSetting, setSetting } from '../db.js';
import { speak, stop } from '../speech.js';
import { h, toast, setHeader } from '../ui.js';
import { rateControl } from '../components.js';
import { shuffle } from './game.js';

// Contenido según la modalidad elegida (general o marítimo).
const mar = () => getTrack() === 'maritime';
const sentences = () => (mar() ? SENTENCES_M : S_GEN);
const readings = () => (mar() ? READINGS_M : R_GEN);
const decks = () => (mar() ? DECKS_M : D_GEN);
const ALL_READINGS = [...R_GEN, ...READINGS_M];
const ALL_DECKS = [...D_GEN, ...DECKS_M];
const lk = (level) => (mar() ? `m-${level}` : level); // clave del mejor resultado por nivel y modalidad

const ROUND = 8;            // frases por ronda de dictado / pronunciación
const VOCAB_SESSION = 12;   // tarjetas por sesión
const BOXES = [0, 1, 3, 7, 16, 35]; // días hasta el siguiente repaso según la caja (Leitner)
const LEARNED_BOX = 3;      // desde esta caja, la palabra cuenta como aprendida

async function getProgress() {
  const p = { xp: 0, lessons: {}, ...(await getSetting('english', {})) };
  p.skills = { dict: {}, speak: {}, read: {}, ...(p.skills || {}) };
  p.vocab = p.vocab || {};
  return p;
}
async function addXp(gain, mutate) {
  const p = await getProgress();
  p.xp += gain;
  if (mutate) mutate(p);
  await setSetting('english', p);
  return p;
}

const pct = (x) => `${Math.round(x * 100)}%`;
const scoreCls = (x) => (x >= 0.85 ? 'ok' : x >= 0.6 ? 'mid' : 'low');
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);

// ---------- Comparación palabra por palabra ----------

const CONTRACTIONS = {
  "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is', "she's": 'she is', "it's": 'it is',
  "that's": 'that is', "there's": 'there is', "what's": 'what is', "where's": 'where is', "let's": 'let us',
  "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
  "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "they'll": 'they will', "he'll": 'he will', "she'll": 'she will', "it'll": 'it will',
  "i'd": 'i would', "you'd": 'you would', "we'd": 'we would', "they'd": 'they would', "he'd": 'he would', "she'd": 'she would',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
  "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not', "won't": 'will not', "wouldn't": 'would not', "can't": 'can not', cannot: 'can not',
  "couldn't": 'could not', "shouldn't": 'should not', "mustn't": 'must not',
};
const NUMBERS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
// Ortografía británica ↔ americana: ambas valen.
const SPELL = { colour: 'color', favourite: 'favorite', centre: 'center', realised: 'realized', realise: 'realize', practise: 'practice',
  criticised: 'criticized', organisations: 'organizations', organisation: 'organization', travelling: 'traveling', cancelled: 'canceled',
  neighbour: 'neighbor', ok: 'okay', tv: 'tv', "o'clock": 'oclock' };

function canon(text) {
  const out = [];
  const raw = text.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9'\s-]/g, ' ').replace(/-/g, ' ').split(/\s+/).filter(Boolean);
  for (let w of raw) {
    w = w.replace(/^'+|'+$/g, '');
    if (!w) continue;
    if (/^\d+$/.test(w) && NUMBERS[+w]) w = NUMBERS[+w];
    if (CONTRACTIONS[w]) { out.push(...CONTRACTIONS[w].split(' ')); continue; }
    out.push(SPELL[w] || w);
  }
  return out;
}

// Palabras de la frase original con su forma canónica (para pintar cada una en verde o rojo).
function targetTokens(sentence) {
  const out = [];
  for (const word of sentence.split(/\s+/)) {
    const c = canon(word);
    c.forEach((k, i) => out.push({ k, show: i === 0 ? word : null, word }));
  }
  return out;
}

function lcs(a, b) {
  const m = a.length; const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const okA = new Array(m).fill(false); const okB = new Array(n).fill(false);
  let i = 0; let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) { okA[i] = true; okB[j] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  return { okA, okB, n: dp[0][0] };
}

// Devuelve { score 0–1, view (frase con aciertos y fallos), extra (palabras de más) }.
function compare(sentence, given) {
  const T = targetTokens(sentence);
  const G = canon(given);
  const { okA, okB, n } = lcs(T.map((t) => t.k), G);
  const score = T.length + G.length ? (2 * n) / (T.length + G.length) : 0;
  // Una palabra original (p. ej. "I'm") está bien si todas sus partes están bien.
  const words = []; let cur = null;
  T.forEach((t, i) => {
    if (t.show != null) { cur = { word: t.word, ok: okA[i] }; words.push(cur); } else cur.ok = cur.ok && okA[i];
  });
  const view = h('p', { class: 'diff' }, ...words.flatMap((w, i) => [i ? ' ' : '', h('span', { class: w.ok ? 'd-ok' : 'd-miss' }, w.word)]));
  const extra = G.filter((_, i) => !okB[i]);
  return { score, view, extra, missed: words.filter((w) => !w.ok).length };
}

// ---------- Inicio de habilidades (lo usa english.js) ----------

export async function skillsSummary() {
  const p = await getProgress();
  const due = vocabDue(p).length;
  const words = allWords();
  const learned = words.filter((w) => p.vocab[w.en]?.b >= LEARNED_BOX).length;
  const read = readings().filter((r) => p.skills.read[r.id] != null).length;
  return {
    dict: bestLine(p.skills.dict, 'Escucha y escribe lo que oyes'),
    speak: bestLine(p.skills.speak, 'Lee en voz alta y el micrófono te corrige'),
    read: read ? `${read} de ${readings().length} lecturas hechas` : `${readings().length} textos por nivel con preguntas`,
    vocab: due ? `${due} palabra${due === 1 ? '' : 's'} para repasar hoy · ${learned} aprendidas` : `${learned} de ${words.length} palabras aprendidas`,
  };
}
function bestLine(map, fallback) {
  const lv = SKILL_LEVELS.filter((l) => map[lk(l)] != null);
  return lv.length ? `Mejor: ${lv.map((l) => `${l} ${Math.round(map[lk(l)])}%`).join(' · ')}` : fallback;
}

function levelPicker(base, map, active) {
  return h('div', { class: 'chips wrap level-chips' }, ...SKILL_LEVELS.map((l) => h('a', {
    class: `chip ${l === active ? 'active' : ''}`, href: `${base}/${l}`,
  }, map?.[lk(l)] != null ? `${l} · ${Math.round(map[lk(l)])}%` : l)));
}

// ---------- 🎧 Listening: dictado ----------

async function viewDictation(root, level) {
  const p = await getProgress();
  if (!sentences()[level]) {
    setHeader('Listening', '#/ingles', trackTag());
    root.replaceChildren(
      h('section', { class: 'card' },
        h('h2', {}, '🎧 Dictado'),
        h('p', {}, 'Escucha una frase y escríbela tal como la oyes. Al comprobar verás en verde las palabras correctas y en rojo las que faltan o están mal, con la traducción.'),
        h('p', { class: 'muted small' }, `${ROUND} frases por ronda. Puedes escuchar cada frase las veces que quieras, también en lento 🐢. Funciona sin internet.`)),
      h('h2', { class: 'label' }, 'Elige tu nivel'),
      levelPicker('#/ingles/dictado', p.skills.dict),
    );
    return;
  }
  const items = shuffle(sentences()[level].slice()).slice(0, ROUND);
  const results = [];
  let i = 0;

  const step = () => {
    const [en, es] = items[i];
    setHeader(`Dictado ${level}`, `#/ingles/dictado`, `${i + 1} de ${items.length}`);
    let plays = 0;
    const play = (slow) => { plays++; speak(en, 'en-US', slow ? 0.6 : null); };
    const input = h('textarea', { class: 'input dict-input', rows: 3, placeholder: 'Escribe aquí lo que escuchas…', autocapitalize: 'sentences', spellcheck: 'false', autocorrect: 'off' });
    const out = h('div', {});
    const check = h('button', { class: 'btn btn-primary btn-xl', onclick: () => {
      if (!input.value.trim()) { toast('Escribe lo que escuchaste'); input.focus(); return; }
      const r = compare(en, input.value);
      results.push({ en, es, given: input.value.trim(), score: r.score });
      input.disabled = true; check.remove();
      out.replaceChildren(
        h('section', { class: `card result-${scoreCls(r.score)}` },
          h('p', { class: 'dict-score' }, h('b', {}, pct(r.score)), r.score >= 0.999 ? ' ¡Perfecto!' : r.score >= 0.85 ? ' ¡Muy bien!' : r.score >= 0.6 ? ' Casi' : ' Sigue practicando'),
          r.view,
          r.extra.length ? h('p', { class: 'small muted' }, 'Palabras que sobran o están mal escritas: ', h('span', { class: 'd-extra' }, r.extra.join(', '))) : null,
          h('p', { class: 'small' }, '🇪🇸 ', es),
          h('button', { class: 'btn btn-ghost', onclick: () => speak(en) }, '🔊 Escuchar otra vez')),
        h('button', { class: 'btn btn-primary btn-xl', onclick: () => { i++; if (i < items.length) step(); else finish(); } }, i + 1 < items.length ? 'Siguiente →' : 'Ver resultado'),
      );
    } }, 'Comprobar');
    root.replaceChildren(
      h('div', { class: 'progress' }, h('div', { class: 'progress-bar eng-bar', style: `width:${(i / items.length) * 100}%` })),
      h('section', { class: 'card center' },
        h('div', { class: 'grid2' },
          h('button', { class: 'listen-big', onclick: () => play(false) }, '🔊', h('span', {}, 'Escuchar')),
          h('button', { class: 'listen-big slow', onclick: () => play(true) }, '🐢', h('span', {}, 'Lento'))),
        h('p', { class: 'muted small' }, 'Escribe la frase completa con su puntuación. Las mayúsculas y los puntos no restan.')),
      input, check, out,
    );
    setTimeout(() => play(false), 300);
  };

  const finish = async () => {
    stop();
    const avg = results.reduce((s, r) => s + r.score, 0) / results.length;
    const gain = results.reduce((s, r) => s + (r.score >= 0.95 ? 10 : r.score >= 0.7 ? 5 : 0), 0);
    await addXp(gain, (q) => { q.skills.dict[lk(level)] = Math.max(q.skills.dict[lk(level)] || 0, Math.round(avg * 100)); });
    summary(root, { title: `Dictado ${level}`, avg, gain, results, again: `#/ingles/dictado/${level}`, back: '#/ingles/dictado',
      tip: avg < 0.6 ? 'Escucha primero en lento 🐢 y escribe por partes. Si el nivel es muy difícil, baja uno.' : avg < 0.85 ? 'Fíjate en las palabras cortas (a, the, to, of): son las que más se escapan al escuchar.' : 'Excelente oído. Prueba el siguiente nivel.' });
  };
  step();
}

// Resumen al final de dictado o pronunciación.
function summary(root, { title, avg, gain, results, again, back, tip }) {
  setHeader(title, back);
  root.replaceChildren(
    h('section', { class: 'card center' },
      h('div', { class: `skill-ring ${scoreCls(avg)}` }, pct(avg)),
      h('h2', {}, avg >= 0.85 ? '¡Muy bien!' : avg >= 0.6 ? 'Buen trabajo' : 'Sigue practicando'),
      h('p', {}, `+${gain} XP de inglés`),
      h('p', { class: 'muted small' }, tip)),
    h('h2', { class: 'label' }, '📋 Repaso'),
    ...results.map((r) => h('section', { class: 'card' },
      h('div', { class: 'example-row' },
        h('button', { class: 'say-btn small', 'aria-label': 'Escuchar', onclick: () => speak(r.en) }, '🔊'),
        h('div', {},
          compare(r.en, r.given || '').view,
          r.score < 0.999 ? h('p', { class: 'small muted' }, `Tú: ${r.given || '—'}`) : null,
          h('p', { class: 'small muted' }, r.es)),
        h('span', { class: `essay-badge ${scoreCls(r.score)}` }, pct(r.score))))),
    h('a', { class: 'btn btn-primary btn-xl', href: again, onclick: (e) => { if (location.hash === again) { e.preventDefault(); window.dispatchEvent(new HashChangeEvent('hashchange')); } } }, '🔁 Otra ronda'),
    h('a', { class: 'btn btn-ghost', href: '#/ingles' }, '← Volver a Inglés'),
  );
}

// ---------- 🎤 Speaking: pronunciación con el micrófono ----------

const Recognition = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;

function listen() {
  return new Promise((resolve, reject) => {
    const rec = new Recognition();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 5;
    let done = false;
    rec.onresult = (e) => { done = true; resolve([...e.results[0]].map((a) => a.transcript)); };
    rec.onerror = (e) => { done = true; reject(e.error || 'error'); };
    rec.onend = () => { if (!done) reject('no-speech'); };
    rec.start();
  });
}
const MIC_ERRORS = {
  'not-allowed': 'Permite el uso del micrófono para esta app en los ajustes del navegador.',
  'service-not-allowed': 'El reconocimiento de voz está desactivado en este teléfono (en iPhone, activa Siri y Dictado).',
  network: 'El reconocimiento de voz necesita internet en este teléfono.',
  'no-speech': 'No te escuché. Toca 🎤 y habla cerca del teléfono.',
  'audio-capture': 'No se encontró micrófono.',
};

async function viewSpeaking(root, level) {
  const p = await getProgress();
  if (!sentences()[level]) {
    setHeader('Speaking', '#/ingles', trackTag());
    root.replaceChildren(
      h('section', { class: 'card' },
        h('h2', {}, '🎤 Pronunciación'),
        h('p', {}, 'Lee la frase en voz alta. El micrófono escucha lo que dices y te muestra en verde las palabras que se entendieron y en rojo las que hay que mejorar.'),
        Recognition
          ? h('p', { class: 'muted small' }, 'Necesita permiso de micrófono. En muchos teléfonos también necesita internet.')
          : h('p', { class: 'note' }, '⚠️ Este navegador no tiene reconocimiento de voz. Puedes practicar igual: escucha, repite en voz alta y califícate tú. Funciona mejor en Chrome (Android) o Safari (iPhone).')),
      h('h2', { class: 'label' }, 'Elige tu nivel'),
      levelPicker('#/ingles/hablar', p.skills.speak),
    );
    return;
  }
  const items = shuffle(sentences()[level].slice()).slice(0, ROUND);
  const results = [];
  let i = 0;

  const step = () => {
    const [en, es] = items[i];
    setHeader(`Speaking ${level}`, '#/ingles/hablar', `${i + 1} de ${items.length}`);
    let best = null;
    let tries = 0;
    const out = h('div', {});
    const next = h('button', { class: 'btn btn-primary btn-xl', hidden: true, onclick: () => {
      results.push({ en, es, given: best?.text || '', score: best?.score || 0 });
      i++; if (i < items.length) step(); else finish();
    } }, i + 1 < items.length ? 'Siguiente →' : 'Ver resultado');
    const showResult = (text, score, r) => {
      tries++;
      if (!best || score > best.score) best = { text, score };
      out.replaceChildren(h('section', { class: `card result-${scoreCls(score)}` },
        h('p', { class: 'dict-score' }, h('b', {}, pct(score)), score >= 0.95 ? ' ¡Se entendió perfecto!' : score >= 0.75 ? ' ¡Muy bien!' : ' Inténtalo otra vez'),
        r ? r.view : null,
        text ? h('p', { class: 'small muted' }, `Se escuchó: “${text}”`) : null,
        r && r.missed ? h('p', { class: 'small' }, '💡 Escucha la frase 🔊 y fíjate en las palabras en rojo. Habla un poco más despacio y marca el final de cada palabra.') : null));
      next.hidden = false;
      mic.textContent = tries >= 1 ? '🎤 Intentar otra vez' : '🎤 Hablar';
    };
    const mic = h('button', { class: 'btn btn-primary btn-xl mic-btn' }, '🎤 Hablar');
    mic.onclick = async () => {
      if (!Recognition) return;
      stop();
      mic.disabled = true; mic.classList.add('listening'); mic.textContent = '🔴 Escuchando…';
      try {
        const alts = await listen();
        const scored = alts.map((t) => ({ t, r: compare(en, t) })).sort((a, b) => b.r.score - a.r.score)[0];
        showResult(scored.t, scored.r.score, scored.r);
      } catch (err) {
        toast(MIC_ERRORS[err] || 'No se pudo usar el micrófono.');
        mic.textContent = '🎤 Hablar';
      } finally { mic.disabled = false; mic.classList.remove('listening'); }
    };
    const selfRate = h('div', { class: 'grid2' },
      h('button', { class: 'btn btn-secondary', onclick: () => showResult('', 0.5, null) }, '😕 Me costó'),
      h('button', { class: 'btn btn-primary', onclick: () => showResult('', 1, null) }, '😀 Lo dije bien'));

    root.replaceChildren(
      h('div', { class: 'progress' }, h('div', { class: 'progress-bar eng-bar', style: `width:${(i / items.length) * 100}%` })),
      h('section', { class: 'card center' },
        h('p', { class: 'speak-text' }, en),
        h('p', { class: 'muted small' }, es),
        h('div', { class: 'grid2' },
          h('button', { class: 'btn btn-secondary', onclick: () => speak(en) }, '🔊 Escuchar'),
          h('button', { class: 'btn btn-secondary', onclick: () => speak(en, 'en-US', 0.6) }, '🐢 Lento'))),
      Recognition ? mic : selfRate,
      out, next,
    );
  };

  const finish = async () => {
    const avg = results.reduce((s, r) => s + r.score, 0) / results.length;
    const gain = results.reduce((s, r) => s + (r.score >= 0.9 ? 10 : r.score >= 0.6 ? 5 : 0), 0);
    await addXp(gain, (q) => { q.skills.speak[lk(level)] = Math.max(q.skills.speak[lk(level)] || 0, Math.round(avg * 100)); });
    summary(root, { title: `Speaking ${level}`, avg, gain, results, again: `#/ingles/hablar/${level}`, back: '#/ingles/hablar',
      tip: avg < 0.6 ? 'Escucha cada frase en lento 🐢 y repítela por partes antes de grabar.' : avg < 0.85 ? 'Cuida los finales de palabra (-s, -ed, -t) y las palabras cortas: suelen perderse.' : 'Muy buena pronunciación. Prueba el siguiente nivel.' });
  };
  step();
}

// ---------- 📖 Reading: comprensión lectora ----------

async function viewReadingList(root) {
  setHeader('Reading', '#/ingles', trackTag());
  const p = await getProgress();
  root.replaceChildren(
    h('section', { class: 'card' },
      h('h2', {}, '📖 Lectura'),
      h('p', {}, 'Lee el texto (puedes escucharlo 🔊 y ver la traducción) y después responde las preguntas. Cada respuesta tiene su explicación.')),
    ...SKILL_LEVELS.flatMap((l) => {
      const list = readings().filter((r) => r.level === l);
      if (!list.length) return [];
      return [h('h2', { class: 'label' }, `Nivel ${l}`), h('div', { class: 'list' }, ...list.map((r) => {
        const best = p.skills.read[r.id];
        return h('a', { class: 'term-row', href: `#/ingles/lectura/${r.id}` },
          h('span', { class: 'term-main' }, h('strong', {}, r.title), h('span', { class: 'muted' }, `${r.questions.length} preguntas · ${r.text.join(' ').split(/\s+/).length} palabras`)),
          best != null ? h('span', { class: `essay-badge ${scoreCls(best / r.questions.length)}` }, `${best}/${r.questions.length}`) : h('span', {}, '›'));
      }))];
    }),
  );
}

async function viewReading(root, id) {
  const r = ALL_READINGS.find((x) => x.id === id);
  if (!r) { location.hash = '#/ingles/lectura'; return; }
  setHeader(r.title, '#/ingles/lectura', `Reading ${r.level}`);
  const es = h('p', { class: 'es', hidden: true }, r.es);
  const answers = new Array(r.questions.length).fill(null);
  const result = h('div', {});
  const qs = r.questions.map((q, qi) => {
    const opts = shuffle([q.a, ...q.w]);
    const why = h('p', { class: 'small why', hidden: true }, '💡 ', q.why);
    const btns = opts.map((o) => h('button', { class: 'opt en', onclick: () => {
      if (answers[qi] != null) return;
      answers[qi] = o === q.a;
      btns.forEach((b, k) => { b.disabled = true; if (opts[k] === q.a) b.classList.add('right'); else if (b === btns[opts.indexOf(o)]) b.classList.add('wrong'); });
      why.hidden = false;
      if (answers.every((a) => a != null)) done();
    } }, o));
    return h('section', { class: 'card' }, h('p', { class: 'q-read' }, h('b', {}, `${qi + 1}. `), q.q), h('div', { class: 'options' }, ...btns), why);
  });
  const done = async () => {
    const ok = answers.filter(Boolean).length;
    const gain = ok * 10;
    await addXp(gain, (p) => { p.skills.read[r.id] = Math.max(p.skills.read[r.id] || 0, ok); });
    const same = r.id.startsWith('m-') ? READINGS_M : R_GEN;
    const next = same[same.indexOf(r) + 1];
    result.replaceChildren(
      h('section', { class: 'card center' },
        h('div', { class: `skill-ring ${scoreCls(ok / answers.length)}` }, `${ok}/${answers.length}`),
        h('p', {}, `+${gain} XP de inglés`),
        h('p', { class: 'muted small' }, ok === answers.length ? '¡Comprensión perfecta!' : 'Vuelve a leer las partes del texto que explican tus errores.')),
      next ? h('a', { class: 'btn btn-primary btn-xl', href: `#/ingles/lectura/${next.id}` }, `Siguiente: ${next.title} (${next.level}) →`) : null,
      h('a', { class: 'btn btn-ghost', href: '#/ingles/lectura' }, '← Todas las lecturas'),
    );
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  root.replaceChildren(
    h('section', { class: 'card reading' },
      ...r.text.map((para) => h('div', { class: 'example-row' },
        h('button', { class: 'say-btn small', 'aria-label': 'Escuchar párrafo', onclick: () => speak(para) }, '🔊'),
        h('p', { class: 'read-para' }, para))),
      h('button', { class: 'link', onclick: () => { es.hidden = !es.hidden; } }, '🇪🇸 Ver / ocultar traducción'),
      es),
    h('section', { class: 'card' },
      h('h2', { class: 'label' }, '🔑 Vocabulario'),
      h('div', { class: 'chips wrap' }, ...r.words.map(([en, tr]) => h('button', { class: 'chip', onclick: () => speak(en) }, `${en} = ${tr}`)))),
    rateControl(),
    h('h2', { class: 'label' }, '❓ Preguntas'),
    ...qs, result,
  );
}

// ---------- 🃏 Vocabulario con repetición espaciada ----------

const allWords = (list = decks()) => list.flatMap((d) => d.words.map(([en, es, ex]) => ({ en, es, ex, deck: d.id, level: d.level })));
function vocabDue(p, deckId) {
  const t = today();
  return allWords(deckId ? ALL_DECKS : decks()).filter((w) => (!deckId || w.deck === deckId) && p.vocab[w.en] && p.vocab[w.en].due <= t);
}

async function viewVocabHome(root) {
  setHeader('Vocabulario', '#/ingles', trackTag());
  const p = await getProgress();
  const due = vocabDue(p);
  root.replaceChildren(
    h('section', { class: 'card' },
      h('h2', {}, '🃏 Tarjetas de vocabulario'),
      h('p', {}, 'Mira la palabra, intenta recordar qué significa y voltea la tarjeta. Si la sabías, volverá en unos días; si no, volverá pronto. Así se memoriza sin esfuerzo.'),
      h('p', { class: 'muted small' }, 'Una palabra cuenta como aprendida cuando la aciertas 3 veces en días distintos.')),
    due.length ? h('a', { class: 'btn btn-primary btn-xl', href: '#/ingles/vocab/repaso' }, `🔁 Repasar pendientes (${due.length})`) : null,
    ...SKILL_LEVELS.flatMap((l) => {
      const lvDecks = decks().filter((d) => d.level === l);
      if (!lvDecks.length) return [];
      return [h('h2', { class: 'label' }, `Nivel ${l}`), h('div', { class: 'list' }, ...lvDecks.map((d) => {
        const learned = d.words.filter(([en]) => p.vocab[en]?.b >= LEARNED_BOX).length;
        const seen = d.words.filter(([en]) => p.vocab[en]).length;
        const dd = vocabDue(p, d.id).length;
        return h('a', { class: 'term-row', href: `#/ingles/vocab/${d.id}` },
          h('span', { class: 'term-main' }, h('strong', {}, `${d.icon} ${d.title}`),
            h('span', { class: 'muted' }, `${learned}/${d.words.length} aprendidas${seen < d.words.length ? ` · ${d.words.length - seen} nuevas` : ''}${dd ? ` · ${dd} para hoy` : ''}`)),
          h('span', {}, '›'));
      }))];
    }),
  );
}

async function viewVocabSession(root, deckId) {
  const deck = ALL_DECKS.find((d) => d.id === deckId);
  if (deckId !== 'repaso' && !deck) { location.hash = '#/ingles/vocab'; return; }
  const p = await getProgress();
  const due = shuffle(vocabDue(p, deck?.id));
  const fresh = deck ? deck.words.filter(([en]) => !p.vocab[en]).map(([en, es, ex]) => ({ en, es, ex })) : [];
  let queue = [...due, ...fresh].slice(0, VOCAB_SESSION);
  if (!queue.length && deck) queue = shuffle(deck.words.map(([en, es, ex]) => ({ en, es, ex }))).slice(0, VOCAB_SESSION); // todo al día: práctica libre
  const free = !due.length && !fresh.length;
  const title = deck ? `${deck.icon} ${deck.title}` : '🔁 Repaso';
  if (!queue.length) { toast('No tienes palabras pendientes hoy'); location.hash = '#/ingles/vocab'; return; }

  const total = queue.length;
  const known = new Set(); const failed = new Set();
  let reverse = false;
  const updates = {};

  const card = () => {
    if (!queue.length) return finish();
    const w = queue[0];
    const done = known.size + failed.size;
    setHeader(title, '#/ingles/vocab', done < total ? `${done + 1} de ${total}${free ? ' · práctica libre' : ''}` : `🔁 Repaso de las falladas (${queue.length})`);
    const back = h('div', { class: 'flash-back', hidden: true },
      h('p', { class: 'flash-answer' }, reverse ? w.en : w.es),
      h('div', { class: 'example-row' },
        h('button', { class: 'say-btn small', 'aria-label': 'Escuchar ejemplo', onclick: () => speak(w.ex) }, '🔊'),
        h('p', { class: 'small example' }, `“${w.ex}”`)));
    const actions = h('div', { class: 'grid2', hidden: true },
      h('button', { class: 'btn btn-secondary', onclick: () => answer(false) }, '✖ No la sabía'),
      h('button', { class: 'btn btn-primary', onclick: () => answer(true) }, '✔ La sabía'));
    const flip = h('button', { class: 'btn btn-primary btn-xl', onclick: () => {
      back.hidden = false; actions.hidden = false; flip.remove(); speak(w.en);
    } }, 'Mostrar respuesta');
    const answer = (ok) => {
      queue.shift();
      if (!free) {
        const cur = p.vocab[w.en] || { b: 0 };
        if (ok && !failed.has(w.en)) {
          known.add(w.en);
          const b = Math.min((cur.b || 0) + 1, BOXES.length - 1);
          updates[w.en] = { b, due: today() + BOXES[b], at: Date.now() };
        } else if (!ok) {
          failed.add(w.en);
          updates[w.en] = { b: 0, due: today(), at: Date.now() };
          queue.push(w); // vuelve al final de la sesión
        }
      } else if (ok) known.add(w.en);
      else failed.add(w.en);
      card();
    };
    root.replaceChildren(
      h('div', { class: 'progress' }, h('div', { class: 'progress-bar eng-bar', style: `width:${(Math.min(done, total) / total) * 100}%` })),
      h('div', { class: 'segmented flash-dir' },
        h('button', { class: reverse ? '' : 'active', onclick: () => { reverse = false; card(); } }, '🇬🇧 → 🇪🇸'),
        h('button', { class: reverse ? 'active' : '', onclick: () => { reverse = true; card(); } }, '🇪🇸 → 🇬🇧')),
      h('section', { class: 'card center flash' },
        !p.vocab[w.en] && !free ? h('span', { class: 'tag' }, 'Nueva') : null,
        h('p', { class: 'flash-front' }, reverse ? w.es : w.en),
        reverse ? null : h('button', { class: 'say-btn', 'aria-label': 'Escuchar', onclick: () => speak(w.en) }, '🔊'),
        back),
      flip, actions,
    );
    if (!reverse) speak(w.en);
  };

  const finish = async () => {
    const gain = known.size * 3;
    await addXp(gain, (q) => { q.vocab = { ...q.vocab, ...updates }; });
    const fresh2 = await getProgress();
    setHeader(title, '#/ingles/vocab');
    root.replaceChildren(
      h('section', { class: 'card center' },
        h('div', { class: 'rank-trophy' }, '🃏'),
        h('h2', {}, 'Sesión terminada'),
        h('p', {}, `${known.size} a la primera · ${failed.size} para reforzar`),
        h('p', {}, `+${gain} XP de inglés`),
        h('p', { class: 'muted small' }, free ? 'Este tema está al día: esto fue práctica libre y no cambia tus repasos.' : 'Las palabras que fallaste volverán mañana; las que sabías, en unos días.')),
      failed.size ? h('section', { class: 'card' }, h('h2', { class: 'label' }, '🔁 Para reforzar'),
        ...allWords(ALL_DECKS).filter((w) => failed.has(w.en)).map((w) => h('p', {}, h('b', {}, w.en), ` = ${w.es}`))) : null,
      vocabDue(fresh2).length ? h('a', { class: 'btn btn-primary btn-xl', href: '#/ingles/vocab/repaso' }, `🔁 Repasar pendientes (${vocabDue(fresh2).length})`) : null,
      h('a', { class: 'btn btn-ghost', href: '#/ingles/vocab' }, '← Todos los temas'),
    );
  };
  card();
}

// ---------- Rutas ----------

export function skillsRoute(root, parts) {
  const [sec, arg] = parts;
  if (sec === 'dictado') return viewDictation(root, arg);
  if (sec === 'hablar') return viewSpeaking(root, arg);
  if (sec === 'lectura') return arg ? viewReading(root, arg) : viewReadingList(root);
  if (sec === 'vocab') return arg ? viewVocabSession(root, arg) : viewVocabHome(root);
  return null;
}
export const SKILL_ROUTES = ['dictado', 'hablar', 'lectura', 'vocab'];
