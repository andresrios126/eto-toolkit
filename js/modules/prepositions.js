// AT · ON · IN: explicación visual, ejemplos con audio y práctica.

import { PREP_TIME, PREP_PLACE, PREP_NONE, PREP_MISTAKES, PREP_EX } from '../data/prepositions.js';
import { speak } from '../speech.js';
import { h, setHeader } from '../ui.js';
import { rateControl } from '../components.js';
import { runLesson, mc, shuffle } from './game.js';
import { getTrack } from './eng-track.js';

const BASE = '#/ingles/preposiciones';
const NONE = '— (sin preposición)';
const label = (a) => (a === '—' ? NONE : a);

const TIME_SVG = `<svg class="dg" viewBox="0 0 320 150" role="img" aria-label="AT punto, ON día, IN periodo">
  <text x="160" y="16" text-anchor="middle" class="sm muted">de lo más pequeño a lo más grande</text>
  <circle cx="50" cy="70" r="30" class="box"/><path d="M50 70 V50 M50 70 L64 78" class="wire"/><circle cx="50" cy="70" r="4" class="dot"/>
  <text x="50" y="125" text-anchor="middle" class="acc">AT</text><text x="50" y="142" text-anchor="middle" class="sm">8:00 · night</text>
  <rect x="125" y="40" width="70" height="60" rx="8" class="box hl"/><rect x="125" y="40" width="70" height="16" rx="4" class="lvl-hv"/>
  <text x="160" y="85" text-anchor="middle">MON</text>
  <text x="160" y="125" text-anchor="middle" class="acc">ON</text><text x="160" y="142" text-anchor="middle" class="sm">Monday · 24 May</text>
  <rect x="225" y="36" width="80" height="68" rx="8" class="box pw"/>
  ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => `<rect x="${233 + c * 14}" y="${44 + r * 14}" width="10" height="10" rx="2" class="lvl-lv"/>`).join('')).join('')}
  <text x="265" y="125" text-anchor="middle" class="acc">IN</text><text x="265" y="142" text-anchor="middle" class="sm">May · 2020 · winter</text>
</svg>`;

const PLACE_SVG = `<svg class="dg" viewBox="0 0 320 150" role="img" aria-label="AT punto, ON superficie, IN dentro">
  <path d="M15 95 H85" class="wire"/><circle cx="50" cy="95" r="7" class="dot"/><path d="M50 88 V55" class="sig"/><text x="50" y="48" text-anchor="middle" class="sm">aquí</text>
  <text x="50" y="125" text-anchor="middle" class="acc">AT</text><text x="50" y="142" text-anchor="middle" class="sm">at the door</text>
  <rect x="120" y="85" width="80" height="12" rx="3" class="box hl"/><rect x="148" y="61" width="24" height="24" rx="4" class="lvl-lv"/>
  <text x="160" y="125" text-anchor="middle" class="acc">ON</text><text x="160" y="142" text-anchor="middle" class="sm">on the table · on deck</text>
  <path d="M230 45 V100 H300 V45" class="wire" style="fill:rgba(63,169,255,.08)"/><rect x="253" y="68" width="24" height="24" rx="4" class="lvl-lv"/>
  <text x="265" y="125" text-anchor="middle" class="acc">IN</text><text x="265" y="142" text-anchor="middle" class="sm">in the box · in Panama</text>
</svg>`;

const exRow = ([en, es]) => h('div', { class: 'example-row' },
  h('button', { class: 'say-btn small', 'aria-label': 'Escuchar', onclick: () => speak(en) }, '🔊'),
  h('div', {}, h('p', { class: 'ex-en' }, en), h('p', { class: 'muted small ex-es' }, es)));

function ruleCard(r, maritime) {
  const ex = maritime ? [...r.exM, ...r.ex.slice(0, 1)] : [...r.ex, ...r.exM.slice(0, 1)];
  return h('section', { class: `card prep-card prep-${r.p}` },
    h('h3', {}, h('span', { class: 'prep-word' }, r.p.toUpperCase()), ` ${r.icon} ${r.title.split('=')[1].trim()}`),
    h('p', { class: 'muted small' }, r.es),
    h('ul', { class: 'steps' }, ...r.rules.map((x) => h('li', {}, x))),
    ...ex.map(exRow));
}

function viewHome(root, stars) {
  setHeader('AT · ON · IN', '#/ingles', 'Preposiciones de tiempo y lugar');
  const maritime = getTrack() === 'maritime';
  let tab = 'time';
  const body = h('div');
  const draw = () => {
    const rules = tab === 'time' ? PREP_TIME : PREP_PLACE;
    body.replaceChildren(
      h('section', { class: 'card' },
        h('h3', {}, tab === 'time' ? '⏰ ¿Cuándo?' : '📍 ¿Dónde?'),
        h('div', { class: 'diagram-body', html: tab === 'time' ? TIME_SVG : PLACE_SVG }),
        h('p', { class: 'note' }, tab === 'time'
          ? '💡 Truco: AT es un punto en el reloj, ON es un día del calendario, IN es algo más largo que un día (mes, año, estación) o una parte del día.'
          : '💡 Truco: AT es un punto en el mapa, ON es encima de una superficie, IN es dentro de un espacio.')),
      ...rules.map((r) => ruleCard(r, maritime)),
      tab === 'time' ? h('section', { class: 'card' },
        h('h3', {}, '🚫 Sin preposición'),
        ...PREP_NONE.map(([k, v]) => h('p', {}, h('b', {}, k), h('br'), h('span', { class: 'small' }, v)))) : null);
  };
  const tabs = h('div', { class: 'segmented full' });
  const drawTabs = () => tabs.replaceChildren(...[['time', '⏰ Tiempo'], ['place', '📍 Lugar']].map(([k, l]) =>
    h('button', { type: 'button', class: tab === k ? 'active' : '', onclick: () => { tab = k; drawTabs(); draw(); } }, l)));
  drawTabs();
  draw();
  root.replaceChildren(
    h('section', { class: 'card' },
      h('p', {}, 'En español las tres se traducen como "en" o "a", por eso se confunden. En inglés depende de ', h('b', {}, 'qué tan grande'), ' es el momento o el lugar.'),
      h('p', { class: 'small muted' }, '🎙️ Si usas el dictado del teléfono, a veces escribe "add" o "and" en lugar de "at". Pronuncia "at" corto, con la t al final.')),
    tabs, body,
    h('section', { class: 'card' },
      h('h3', {}, '⚠️ Errores comunes'),
      ...PREP_MISTAKES.map(([bad, good]) => h('p', { class: 'mistake' }, h('span', { class: 'bad' }, `✖ ${bad}`), h('span', { class: 'good' }, `✔ ${good}`)))),
    rateControl(),
    h('a', { class: 'btn btn-primary btn-xl', href: `${BASE}/practica` }, `▶ Practicar (12 ejercicios) ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}`),
  );
}

export function prepQuestions(n = 12) {
  const maritime = getTrack() === 'maritime';
  const pool = PREP_EX.filter((e) => (maritime ? true : !e[3]));
  const mar = shuffle(pool.filter((e) => e[3]));
  const gen = shuffle(pool.filter((e) => !e[3]));
  const picked = maritime ? [...mar.slice(0, Math.ceil(n * 0.6)), ...gen].slice(0, n) : gen.slice(0, n);
  return shuffle(picked).map(([s, a, why]) => {
    const full = s.replace('___ ', a === '—' ? '' : `${a} `);
    return mc('Elige la preposición correcta', label(a), ['at', 'on', 'in', '—'].filter((x) => x !== a).map(label), {
      big: s, bigLang: 'en', kind: '📍 AT · ON · IN', optLang: 'en', say: full, sayAfter: true,
      learn: { en: full, def: `💡 ${why}` },
    });
  });
}

export function prepRoute(root, parts, { stars, record }) {
  if (parts[0] === 'practica') {
    setHeader('AT · ON · IN', BASE);
    return runLesson(root, {
      title: 'AT · ON · IN', backHash: BASE, backLabel: '← Volver a AT · ON · IN', flavor: 'eng',
      build: async () => prepQuestions(12),
      record,
    });
  }
  return viewHome(root, stars);
}
