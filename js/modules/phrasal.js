// Phrasal verbs: explicación, lista por temas con audio y buscador, y práctica.

import { PV_TYPES, PV_PARTICLES, PV_CATS, PV_ALL } from '../data/phrasal.js';
import { speak } from '../speech.js';
import { h, setHeader } from '../ui.js';
import { rateControl } from '../components.js';
import { runLesson, mc, shuffle } from './game.js';
import { getTrack } from './eng-track.js';

const BASE = '#/ingles/phrasal';
const PARTS = new Set(['up', 'down', 'on', 'off', 'out', 'in', 'back', 'over', 'away', 'into', 'through', 'after', 'for', 'with', 'to', 'forward', 'apart', 'together', 'ahead', 'by', 'across', 'aside', 'behind', 'around', 'of']);
const clean = (pv) => pv.replace(/\s*\(.*?\)/g, '').trim();

// Partícula(s) de un phrasal verb: "put up with" → "up with"
export function particlesOf(pv) {
  const w = clean(pv).split(' ').slice(1);
  const out = [];
  for (const x of w) { if (PARTS.has(x)) out.push(x); else break; }
  return out.join(' ');
}

// Frase de ejemplo con la partícula en blanco (o null si no se puede).
export function gapSentence(item) {
  const part = particlesOf(item.pv);
  if (!part) return null;
  const sentence = item.ex.split(' · ')[0];
  const re = new RegExp(`\\b${part.replace(/ /g, '\\s+')}\\b`, 'i');
  if (!re.test(sentence)) return null;
  return { gap: sentence.replace(re, '___'), part, sentence };
}

const typeTag = (t) => h('span', { class: `tag pv-tag pv-${t}`, title: PV_TYPES[t].label }, PV_TYPES[t].short);

function row(item) {
  return h('div', { class: 'pv-row' },
    h('div', { class: 'pv-head' },
      h('button', { class: 'say-btn small', 'aria-label': 'Escuchar', onclick: () => speak([item.pv, item.ex.split(' · ')[0]]) }, '🔊'),
      h('div', { class: 'pv-main' }, h('strong', {}, item.pv), ' ', typeTag(item.t), h('div', { class: 'muted small' }, item.es))),
    h('p', { class: 'pv-ex' }, item.ex, h('span', { class: 'muted small' }, ` — ${item.exEs}`)));
}

function viewHome(root, stars) {
  setHeader('Phrasal verbs', '#/ingles', `${PV_ALL.length} verbos con ejemplos`);
  let cat = getTrack() === 'maritime' ? 'ship' : 'daily';
  let q = '';
  const list = h('div', { class: 'pv-list' });
  const chips = h('div', { class: 'chips wrap' });
  const search = h('input', { class: 'input', type: 'search', placeholder: '🔎 Buscar (ej. turn, apagar, off)…' });
  const practiceBtn = h('a', { class: 'btn btn-primary' });

  const draw = () => {
    const term = q.trim().toLowerCase();
    const items = term
      ? PV_ALL.filter((x) => `${x.pv} ${x.es}`.toLowerCase().includes(term))
      : PV_ALL.filter((x) => cat === 'all' || x.cat === cat);
    chips.replaceChildren(...[['all', '📋 Todos'], ...PV_CATS.map((c) => [c.id, `${c.icon} ${c.title}`])].map(([id, l]) =>
      h('button', { type: 'button', class: `chip${!term && cat === id ? ' active' : ''}`, onclick: () => { cat = id; q = ''; search.value = ''; draw(); } }, l)));
    list.replaceChildren(
      h('p', { class: 'small muted' }, `${items.length} phrasal verbs`),
      ...items.map(row));
    const c = PV_CATS.find((x) => x.id === cat);
    practiceBtn.href = `${BASE}/practica/${term ? 'all' : cat}`;
    practiceBtn.textContent = `▶ Practicar: ${!term && c ? `${c.icon} ${c.title}` : '📋 todos'}`;
  };
  search.addEventListener('input', () => { q = search.value; draw(); });

  root.replaceChildren(
    h('section', { class: 'card' },
      h('h3', {}, '🧩 ¿Qué es un phrasal verb?'),
      h('p', {}, 'Un verbo + una partícula (up, down, on, off, out…) que juntos tienen un significado nuevo, muchas veces distinto del verbo solo.'),
      h('div', { class: 'pv-formula' },
        h('span', {}, 'turn'), h('b', {}, '+'), h('span', { class: 'pv-part' }, 'off'), h('b', {}, '='), h('span', { class: 'pv-res' }, 'apagar')),
      h('p', { class: 'small muted' }, 'Ejemplo: "give" = dar, pero "give up" = rendirse. Se aprenden como palabras nuevas, con un ejemplo.')),
    h('section', { class: 'card' },
      h('h3', {}, '📐 Los 3 tipos y dónde va el objeto'),
      ...Object.entries(PV_TYPES).map(([k, v]) => h('p', {}, typeTag(k), ' ', h('b', {}, v.label), h('br'), h('span', { class: 'small' }, v.tip))),
      h('p', { class: 'mistake' }, h('span', { class: 'bad' }, '✖ Turn off it.'), h('span', { class: 'good' }, '✔ Turn it off.'))),
    h('section', { class: 'card' },
      h('h3', {}, '🔤 Qué suele significar cada partícula'),
      h('table', { class: 'dtable' }, h('tbody', {}, ...PV_PARTICLES.map(([p, m, ex]) =>
        h('tr', {}, h('th', {}, p.toUpperCase()), h('td', {}, m, h('div', { class: 'small muted' }, ex))))))),
    h('section', { class: 'card' },
      h('h3', {}, '💡 Cómo usarlos'),
      h('ul', { class: 'steps' },
        h('li', {}, 'Se conjugan normal; solo cambia el verbo: I get up · he gets up · I got up · I am getting up.'),
        h('li', {}, 'La partícula no cambia nunca: broke down, picked up, set off.'),
        h('li', {}, 'Son muy habituales al hablar. En textos formales a veces se usa un verbo de una palabra: put off = postpone, find out = discover, carry out = perform.'),
        h('li', {}, 'Muchos tienen varios significados: take off = quitarse (ropa) y despegar (avión). Fíjate en el contexto.'))),
    rateControl(),
    h('h2', { class: 'label' }, '📋 Lista por temas'),
    search, chips, practiceBtn,
    h('p', { class: 'small muted center' }, `Mejor resultado: ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}`),
    list,
  );
  draw();
}

export function phrasalQuestions(catId, n = 12) {
  const pool = catId === 'all' ? PV_ALL : PV_ALL.filter((x) => x.cat === catId);
  const items = shuffle(pool).slice(0, n);
  const allEs = PV_ALL.map((x) => x.es);
  const allPv = PV_ALL.map((x) => x.pv);
  const partPool = [...new Set(PV_ALL.map((x) => particlesOf(x.pv)).filter(Boolean))];
  const wrongFrom = (correct, same, all, k = 3) => {
    const out = shuffle(same.filter((x) => x !== correct));
    for (const x of shuffle(all)) if (!out.includes(x) && x !== correct) out.push(x);
    return [...new Set(out)].slice(0, k);
  };
  return items.map((x, i) => {
    const sameCat = PV_ALL.filter((y) => y.cat === x.cat);
    const learn = { en: x.pv, es: x.es, ex: x.ex };
    const kind = i % 3;
    const g = gapSentence(x);
    const verb = clean(x.pv).split(' ')[0];
    // Partículas que con este verbo forman otro phrasal verb real: no sirven como opción incorrecta.
    const valid = new Set(PV_ALL.filter((y) => clean(y.pv).split(' ')[0] === verb).map((y) => particlesOf(y.pv)));
    const sameEs = new Set(PV_ALL.filter((y) => y.pv === x.pv).map((y) => y.es));
    if (kind === 1 && g) {
      const simple = ['up', 'down', 'on', 'off', 'out', 'in', 'back', 'over', 'away'].filter((p) => !valid.has(p));
      const wrong = wrongFrom(g.part, g.part.includes(' ') ? partPool.filter((p) => p.includes(' ') && !valid.has(p)) : simple, partPool.filter((p) => !valid.has(p)));
      return mc('Completa con la partícula correcta', g.part, wrong, {
        big: g.gap, bigLang: 'en', kind: '🧩 Phrasal verbs', optLang: 'en', say: g.sentence, sayAfter: true, sub: x.exEs, learn,
      });
    }
    if (kind === 2) {
      return mc('¿Cómo se dice en inglés?', x.pv, wrongFrom(x.pv, sameCat.map((y) => y.pv), allPv), {
        big: x.es, kind: '🧩 Phrasal verbs', optLang: 'en', say: x.pv, sayAfter: true, learn,
      });
    }
    return mc('¿Qué significa?', x.es, wrongFrom(x.es, sameCat.map((y) => y.es).filter((e) => !sameEs.has(e)), allEs.filter((e) => !sameEs.has(e))), {
      big: x.pv, bigLang: 'en', kind: '🧩 Phrasal verbs', say: x.pv, text: x.ex, textLang: 'en', learn,
    });
  });
}

export function phrasalRoute(root, parts, { stars, record }) {
  if (parts[0] === 'practica') {
    const catId = parts[1] && (parts[1] === 'all' || PV_CATS.some((c) => c.id === parts[1])) ? parts[1] : 'all';
    const c = PV_CATS.find((x) => x.id === catId);
    const title = `Phrasal verbs · ${c ? c.title : 'todos'}`;
    setHeader(title, BASE);
    return runLesson(root, {
      title, backHash: BASE, backLabel: '← Volver a phrasal verbs', flavor: 'eng',
      build: async () => phrasalQuestions(catId, 12),
      record,
    });
  }
  return viewHome(root, stars);
}

