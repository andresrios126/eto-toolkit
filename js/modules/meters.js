// 📏 Mediciones eléctricas y herramientas: instrumentos, multímetro interactivo, cómo medir,
// código de colores de resistencias, conexiones (serie/paralelo, estrella/triángulo),
// potencia con pinza amperimétrica, ley de Ohm y quiz.

import { RES_COLORS, INSTRUMENTS, DIAL, METER_MODES, GUIDES, METER_QUIZ } from '../data/meters.js';
import { h, setHeader, toast } from '../ui.js';
import { runLesson, mc, shuffle, dailyGoal } from './game.js';
import { recordLesson } from '../game-state.js';

const BASE = '#/mediciones';
const SQ3 = Math.sqrt(3);

const SECTIONS = [
  { key: 'multimetro', icon: '🔢', title: 'Multímetro interactivo', desc: 'Selector, bornes y pasos para cada medida' },
  { key: 'instrumentos', icon: '🛠️', title: 'Instrumentos', desc: 'Multímetro, pinza, megger, detector, secuencímetro…' },
  { key: 'medir', icon: '📏', title: 'Cómo medir', desc: 'Tensión, corriente, resistencia, aislamiento, tierra' },
  { key: 'colores', icon: '🎨', title: 'Código de colores', desc: 'Editor de bandas y valor → colores' },
  { key: 'conexiones', icon: '🔗', title: 'Conexiones', desc: 'Serie, paralelo, estrella y triángulo' },
  { key: 'potencia', icon: '⚡', title: 'Potencia con pinza', desc: 'Amperaje → kW, kVA, HP y % de carga' },
  { key: 'ohm', icon: 'Ω', title: 'Ley de Ohm', desc: 'Calcula V, I, R y P con dos datos' },
  { key: 'quiz', icon: '🎯', title: 'Quiz de mediciones', desc: `${METER_QUIZ.length} preguntas con explicación` },
];

// ---------- utilidades ----------

const nf = (v, d = 2) => (Number.isFinite(v) ? Number(v.toFixed(d)).toLocaleString('es', { maximumFractionDigits: d }) : '—');
const num = (s) => {
  const v = parseFloat(String(s ?? '').replace(',', '.'));
  return Number.isFinite(v) ? v : NaN;
};

// Formatea con prefijo SI: 4700 → "4,7 k"
export function si(v, unit = '', d = 3) {
  if (!Number.isFinite(v)) return '—';
  if (v === 0) return `0 ${unit}`;
  const pre = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ']];
  const a = Math.abs(v);
  const [f, p] = pre.find(([f]) => a >= f) || pre[pre.length - 1];
  return `${Number((v / f).toPrecision(d)).toLocaleString('es')} ${p}${unit}`;
}

// "4k7", "4.7k", "220", "1M", "0R47" → ohmios
export function parseOhms(str) {
  let s = String(str || '').trim().replace(',', '.').replace(/\s|Ω|ohms?/gi, '');
  if (!s) return NaN;
  const m = s.match(/^(\d*)([rkmg])(\d+)$/i);
  if (m) s = `${m[1] || '0'}.${m[3]}${m[2]}`;
  const k = s.match(/^(\d*\.?\d+)([rkmg]?)$/i);
  if (!k) return NaN;
  const mult = { '': 1, r: 1, k: 1e3, m: 1e6, g: 1e9 }[k[2].toLowerCase()];
  return parseFloat(k[1]) * mult;
}

const seg = (opts, active, onPick) => {
  const wrap = h('div', { class: 'segmented full' });
  const draw = (cur) => wrap.replaceChildren(...opts.map(([k, label]) =>
    h('button', { type: 'button', class: k === cur ? 'active' : '', onclick: () => { draw(k); onPick(k); } }, label)));
  draw(active);
  return wrap;
};

// ---------- SVGs ----------

const svg = (vb, inner, cls = '') => `<svg class="dg ${cls}" viewBox="${vb}" role="img">${inner}</svg>`;

function meterSvg(mode) {
  const cx = 150, cy = 205, n = DIAL.length;
  const ang = (i) => (-135 + (270 / (n - 1)) * i) * (Math.PI / 180);
  const labels = DIAL.map((t, i) => {
    const a = ang(i), x = cx + Math.sin(a) * 74, y = cy - Math.cos(a) * 74 + 4;
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" class="${i === mode.dial ? 'acc' : 'sm'}">${t}</text>`;
  }).join('');
  const a = ang(mode.dial);
  const px = cx + Math.sin(a) * 44, py = cy - Math.cos(a) * 44;
  const jacks = [['A', 75], ['COM', 150], ['VΩ', 225]].map(([t, x]) => {
    const on = t === 'COM' ? 'blk' : (t === 'A' ? mode.red === 'A' : mode.red === 'V') ? 'red' : '';
    return `<circle cx="${x}" cy="330" r="13" class="jack ${on}"/><text x="${x}" y="360" text-anchor="middle" class="${on ? '' : 'muted'}">${t === 'A' ? '10A' : t}</text>`;
  }).join('');
  return svg('0 0 300 380', `
    <rect x="20" y="8" width="260" height="364" rx="26" class="meter-body"/>
    <rect x="45" y="28" width="210" height="78" rx="8" class="lcd"/>
    <text x="235" y="80" text-anchor="end" class="lcd-txt">${mode.read}</text>
    <text x="235" y="98" text-anchor="end" class="lcd-unit">${mode.unit}</text>
    <text x="58" y="46" class="lcd-unit">AUTO</text>
    <circle cx="${cx}" cy="${cy}" r="56" class="dial"/>
    <circle cx="${cx}" cy="${cy}" r="18" class="dial-hub"/>
    <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" class="needle"/>
    ${labels}
    ${jacks}`, 'meter-svg');
}

function circuitSvg(kind) {
  const lamp = (x, y) => `<circle cx="${x}" cy="${y}" r="14" class="box"/><path d="M${x - 9} ${y - 9} L${x + 9} ${y + 9} M${x + 9} ${y - 9} L${x - 9} ${y + 9}" class="wire" style="stroke-width:1.6"/>`;
  const src = `<rect x="18" y="58" width="44" height="44" rx="8" class="box pw"/><text x="40" y="85" text-anchor="middle">~</text><text x="40" y="118" text-anchor="middle" class="sm muted">fuente</text>`;
  const probe = (x1, y1, x2, y2, c) => `<path d="M${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}" class="lead ${c}"/><circle cx="${x1}" cy="${y1}" r="4" class="tip ${c}"/>`;
  const meter = (x, y, t) => `<rect x="${x - 22}" y="${y - 18}" width="44" height="36" rx="7" class="box hl"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="acc">${t}</text>`;
  if (kind === 'parallel') {
    return svg('0 0 300 170', `${src}
      <path d="M62 66 H230 M62 94 H230" class="wire"/>
      ${lamp(230, 80)}
      ${probe(205, 66, 150, 140, 'red')}${probe(205, 94, 150, 140, 'blk')}
      ${meter(150, 145, 'V')}
      <text x="270" y="40" text-anchor="end" class="sm">EN PARALELO con la carga</text>`);
  }
  if (kind === 'series') {
    return svg('0 0 300 170', `${src}
      <path d="M62 66 H120 M180 66 H230 M62 94 H230" class="wire"/>
      ${lamp(230, 80)}
      ${probe(120, 66, 132, 120, 'red')}${probe(180, 66, 168, 120, 'blk')}
      ${meter(150, 135, 'A')}
      <text x="150" y="52" text-anchor="middle" class="sm">circuito ABIERTO aquí</text>
      <text x="150" y="168" text-anchor="middle" class="sm muted">la corriente pasa por el medidor (EN SERIE)</text>`);
  }
  // isolated: componente sin tensión
  return svg('0 0 300 170', `
    <path d="M60 60 H110 l6 -10 l10 20 l10 -20 l10 20 l10 -20 l10 20 l6 -10 H240" class="wire"/>
    <text x="150" y="35" text-anchor="middle" class="sm">componente desconectado</text>
    ${probe(70, 60, 135, 130, 'red')}${probe(230, 60, 165, 130, 'blk')}
    ${meter(150, 140, 'Ω')}
    <text x="270" y="105" text-anchor="end" class="sm" style="fill:var(--danger)">⚠ SIN TENSIÓN</text>`);
}

function clampSvg() {
  const jaw = (cx, cy, r) => {
    const dx = (r * 0.42).toFixed(1), dy = (r * 0.9).toFixed(1);
    return `<path d="M${cx - dx} ${cy + +dy} A ${r} ${r} 0 1 1 ${cx + +dx} ${cy + +dy}" class="jaw"/><rect x="${cx - 16}" y="${cy + r - 2}" width="32" height="46" rx="8" class="box hl"/>`;
  };
  return svg('0 0 320 190', `
    <text x="80" y="18" text-anchor="middle" style="fill:var(--ok-ink)">✔ Correcto</text>
    <path d="M30 90 H130" class="wire"/><path d="M30 120 H130" class="wire" style="opacity:.35"/><path d="M30 150 H130" class="wire" style="opacity:.35"/>
    ${jaw(80, 90, 26)}
    <text x="80" y="185" text-anchor="middle" class="sm">1 conductor (L1) → lee I</text>
    <text x="240" y="18" text-anchor="middle" style="fill:var(--danger)">✘ Incorrecto</text>
    <rect x="190" y="78" width="100" height="26" rx="13" class="cable"/>
    <path d="M190 85 H290 M190 91 H290 M190 97 H290" class="wire" style="stroke-width:1.4"/>
    ${jaw(240, 91, 30)}
    <text x="240" y="185" text-anchor="middle" class="sm">cable completo → ≈ 0 A</text>`);
}

function resistorSvg(colors) {
  const n = colors.length;
  const xs = n === 4 ? [92, 116, 140, 196] : n === 5 ? [86, 106, 126, 146, 196] : [82, 100, 118, 136, 186, 206];
  const bands = colors.map((c, i) => {
    const col = RES_COLORS.find((r) => r[0] === c)?.[6] || '#000';
    return `<rect x="${xs[i]}" y="${i === 0 ? 34 : 40}" width="12" height="${i === 0 ? 72 : 60}" fill="${col}" stroke="rgba(0,0,0,.35)" stroke-width=".8"/>`;
  }).join('');
  return svg('0 0 300 140', `
    <path d="M10 70 H62 M238 70 H290" class="leg"/>
    <path d="M62 44 Q62 30 78 30 H100 Q108 30 112 40 H188 Q192 30 200 30 H222 Q238 30 238 44 V96 Q238 110 222 110 H200 Q192 110 188 100 H112 Q108 110 100 110 H78 Q62 110 62 96 Z" class="res-body"/>
    ${bands}`, 'res-svg');
}

function starDeltaSvg() {
  return svg('0 0 320 200', `
    <text x="80" y="18" text-anchor="middle" class="acc">Estrella (Y)</text>
    <circle cx="80" cy="105" r="4" class="dot"/>
    <path d="M80 105 V45 M80 105 L28 150 M80 105 L132 150" class="coil"/>
    <text x="80" y="38" text-anchor="middle" class="sm">L1</text><text x="20" y="165" class="sm">L2</text><text x="128" y="165" class="sm">L3</text>
    <text x="90" y="112" class="sm muted">N</text>
    <text x="80" y="192" text-anchor="middle" class="sm">VL = √3·Vf · IL = If</text>
    <text x="240" y="18" text-anchor="middle" class="acc">Triángulo (Δ)</text>
    <path d="M240 42 L190 140 H290 Z" class="coil"/>
    <circle cx="240" cy="42" r="4" class="dot"/><circle cx="190" cy="140" r="4" class="dot"/><circle cx="290" cy="140" r="4" class="dot"/>
    <text x="240" y="34" text-anchor="middle" class="sm">L1</text><text x="180" y="158" class="sm">L2</text><text x="286" y="158" class="sm">L3</text>
    <text x="240" y="192" text-anchor="middle" class="sm">VL = Vf · IL = √3·If</text>`);
}

function terminalSvg(kind) {
  const top = ['W2', 'U2', 'V2'], bot = ['U1', 'V1', 'W1'];
  const xs = [70, 150, 230];
  const term = (x, y, t) => `<circle cx="${x}" cy="${y}" r="13" class="box"/><text x="${x}" y="${y + 4}" text-anchor="middle" class="sm">${t}</text>`;
  const bridges = kind === 'star'
    ? '<rect x="62" y="44" width="176" height="12" rx="6" class="bridge"/>'
    : xs.map((x) => `<rect x="${x - 6}" y="50" width="12" height="70" rx="6" class="bridge"/>`).join('');
  return svg('0 0 300 175', `
    <rect x="30" y="20" width="240" height="130" rx="12" class="box"/>
    ${bridges}
    ${xs.map((x, i) => term(x, 50, top[i])).join('')}
    ${xs.map((x, i) => term(x, 120, bot[i])).join('')}
    ${xs.map((x, i) => `<path d="M${x} 133 V165" class="wire"/><text x="${x + 6}" y="170" class="sm">L${i + 1}</text>`).join('')}
    <text x="150" y="14" text-anchor="middle" class="sm muted">caja de bornes · ${kind === 'star' ? 'puente horizontal = estrella' : '3 puentes verticales = triángulo'}</text>`);
}

function seriesParSvg(mode, vals) {
  const n = Math.max(1, Math.min(vals.length, 5));
  const zz = (x, y) => `<path d="M${x} ${y} l5 -8 l8 16 l8 -16 l8 16 l8 -16 l5 8" class="wire"/>`;
  if (mode === 'serie') {
    const w = 46, gap = 14, total = n * w + (n - 1) * gap, x0 = (300 - total) / 2;
    const parts = vals.slice(0, n).map((v, i) => {
      const x = x0 + i * (w + gap);
      return `${zz(x, 60)}<text x="${x + 21}" y="92" text-anchor="middle" class="sm">${si(v, 'Ω')}</text>${i < n - 1 ? `<path d="M${x + 42} 60 H${x + w + gap}" class="wire"/>` : ''}`;
    }).join('');
    return svg('0 0 300 110', `<path d="M10 60 H${x0}" class="wire"/>${parts}<path d="M${x0 + total - 4} 60 H290" class="wire"/><circle cx="10" cy="60" r="4" class="dot"/><circle cx="290" cy="60" r="4" class="dot"/><text x="10" y="45" class="sm">A</text><text x="282" y="45" class="sm">B</text>`);
  }
  const H = 30 + n * 34;
  const rows = vals.slice(0, n).map((v, i) => {
    const y = 28 + i * 34;
    return `<path d="M60 ${y} H129 M171 ${y} H240" class="wire"/>${zz(129, y)}<text x="150" y="${y - 12}" text-anchor="middle" class="sm">${si(v, 'Ω')}</text>`;
  }).join('');
  const yl = 28 + (n - 1) * 34;
  return svg(`0 0 300 ${H}`, `<path d="M60 28 V${yl} M240 28 V${yl} M10 ${(28 + yl) / 2} H60 M240 ${(28 + yl) / 2} H290" class="wire"/>${rows}<text x="10" y="${(28 + yl) / 2 - 8}" class="sm">A</text><text x="282" y="${(28 + yl) / 2 - 8}" class="sm">B</text>`);
}

// ---------- vistas ----------

function viewHome(root) {
  setHeader('Mediciones', '#/', 'Instrumentos y cálculos eléctricos');
  root.replaceChildren(
    h('section', { class: 'hero meas-hero' },
      h('div', { class: 'meas-hero-ic', html: meterSvg(METER_MODES[0]) }),
      h('div', {},
        h('h2', {}, 'Mediciones eléctricas y herramientas'),
        h('p', { class: 'muted' }, 'Aprende a usar el multímetro, la pinza y el megger, a leer resistencias y a calcular la potencia de un equipo a partir del amperaje.'))),
    h('div', { class: 'list' }, ...SECTIONS.map((s) =>
      h('a', { class: 'term-row meas-row', href: `${BASE}/${s.key}` },
        h('span', { class: 'meas-ic' }, s.icon),
        h('div', { class: 'term-main' }, h('strong', {}, s.title), h('span', { class: 'muted' }, s.desc)),
        h('span', { class: 'muted' }, '›')))),
    h('p', { class: 'note' }, '⚠️ Seguridad primero: trabaja sin tensión siempre que puedas, con bloqueo y etiquetado (LOTO), EPP adecuado e instrumentos con la categoría CAT correcta. Sigue siempre los procedimientos de tu buque y del fabricante.'),
  );
}

function viewMultimeter(root) {
  setHeader('Multímetro interactivo', BASE, 'Toca una función');
  const meterBox = h('div', { class: 'meter-wrap' });
  const info = h('div');
  const show = (id) => {
    const m = METER_MODES.find((x) => x.id === id);
    meterBox.innerHTML = meterSvg(m);
    info.replaceChildren(
      h('section', { class: 'card' },
        h('h3', {}, `${m.label} · selector en ${DIAL[m.dial]}`),
        h('p', { class: 'small' }, h('span', { class: 'probe-dot blk' }), ' Negra en COM   ', h('span', { class: 'probe-dot red' }), ` Roja en ${m.red === 'A' ? '10A / mA' : 'VΩ'}`),
        h('div', { class: 'diagram-body', html: circuitSvg(m.circuit) }),
        h('ol', { class: 'steps' }, ...m.steps.map((s) => h('li', {}, s))),
        h('p', { class: 'note' }, `💡 ${m.tip}`)));
  };
  const chips = h('div', { class: 'chips wrap' });
  const drawChips = (cur) => chips.replaceChildren(...METER_MODES.map((m) =>
    h('button', { type: 'button', class: `chip${m.id === cur ? ' active' : ''}`, onclick: () => { drawChips(m.id); show(m.id); } }, m.label)));
  drawChips('vac');
  show('vac');
  root.replaceChildren(chips, h('section', { class: 'card meter-card' }, meterBox), info,
    h('p', { class: 'small muted center' }, 'Lecturas de ejemplo. El borne resaltado en rojo es donde va la punta roja.'));
}

function viewInstruments(root, id) {
  const inst = INSTRUMENTS.find((x) => x.id === id);
  if (inst) {
    setHeader(inst.name, `${BASE}/instrumentos`, inst.en);
    root.replaceChildren(
      h('section', { class: 'card' }, h('div', { class: 'meas-big-ic' }, inst.icon), h('p', {}, inst.what)),
      inst.id === 'pinza' ? h('section', { class: 'card' }, h('h3', {}, 'Dónde abrazar'), h('div', { class: 'diagram-body', html: clampSvg() })) : null,
      inst.id === 'multimetro' ? h('a', { class: 'btn btn-secondary', href: `${BASE}/multimetro` }, '🔢 Abrir el multímetro interactivo') : null,
      h('section', { class: 'card' }, h('h3', {}, '🧰 Cómo se usa'), h('ol', { class: 'steps' }, ...inst.how.map((s) => h('li', {}, s)))),
      h('section', { class: 'card' }, h('h3', {}, '⚠️ Precauciones'), h('ul', {}, ...inst.care.map((s) => h('li', {}, s)))),
      inst.id === 'pinza' ? h('a', { class: 'btn btn-primary', href: `${BASE}/potencia` }, '⚡ Calcular potencia con la pinza') : null,
    );
    return;
  }
  setHeader('Instrumentos', BASE);
  root.replaceChildren(
    h('div', { class: 'list' }, ...INSTRUMENTS.map((i) =>
      h('a', { class: 'term-row meas-row', href: `${BASE}/instrumentos/${i.id}` },
        h('span', { class: 'meas-ic' }, i.icon),
        h('div', { class: 'term-main' }, h('strong', {}, i.name), h('span', { class: 'muted' }, i.en)),
        h('span', { class: 'muted' }, '›')))),
    h('section', { class: 'card' },
      h('h3', {}, '🏷️ Categorías CAT (IEC 61010)'),
      h('table', { class: 'dtable' },
        h('thead', {}, h('tr', {}, h('th', {}, 'CAT'), h('th', {}, 'Dónde'))),
        h('tbody', {},
          h('tr', {}, h('th', {}, 'CAT II'), h('td', {}, 'Enchufes y aparatos conectados a ellos')),
          h('tr', {}, h('th', {}, 'CAT III'), h('td', {}, 'Tableros de distribución, motores, barras, cableado fijo')),
          h('tr', {}, h('th', {}, 'CAT IV'), h('td', {}, 'Origen de la instalación: generador, cuadro principal, acometida')))),
      h('p', { class: 'small muted' }, 'Elige un instrumento con categoría y tensión iguales o mayores que el punto donde mides (p. ej. CAT III 1000 V / CAT IV 600 V para el cuadro principal).')),
  );
}

function viewGuides(root) {
  setHeader('Cómo medir', BASE);
  root.replaceChildren(
    h('section', { class: 'card' }, h('h3', {}, '⚡ Tensión → en paralelo'), h('div', { class: 'diagram-body', html: circuitSvg('parallel') })),
    h('section', { class: 'card' }, h('h3', {}, '🔁 Corriente con multímetro → en serie'), h('div', { class: 'diagram-body', html: circuitSvg('series') })),
    h('section', { class: 'card' }, h('h3', {}, '🧲 Corriente con pinza → un solo conductor'), h('div', { class: 'diagram-body', html: clampSvg() })),
    h('section', { class: 'card' }, h('h3', {}, 'Ω Resistencia → sin tensión'), h('div', { class: 'diagram-body', html: circuitSvg('isolated') })),
    ...GUIDES.map((g) => h('section', { class: 'card' },
      h('h3', {}, `${g.icon} ${g.title}`),
      h('p', { class: 'small muted' }, `Instrumento: ${g.instrument}`),
      h('ol', { class: 'steps' }, ...g.steps.map((s) => h('li', {}, s))),
      h('table', { class: 'dtable' }, h('tbody', {}, ...g.values.map(([k, v]) => h('tr', {}, h('th', {}, k), h('td', {}, v))))))),
  );
}

// ----- código de colores -----

const DIGITS = RES_COLORS.filter((c) => c[2] != null).map((c) => c[0]);
const MULTS = RES_COLORS.filter((c) => c[3] != null).map((c) => c[0]);
const TOLS = RES_COLORS.filter((c) => c[4] != null).map((c) => c[0]);
const TEMPS = RES_COLORS.filter((c) => c[5] != null).map((c) => c[0]);
const col = (id) => RES_COLORS.find((c) => c[0] === id);

function bandRoles(n) {
  const d = n === 4 ? 2 : 3;
  const roles = [];
  for (let i = 0; i < d; i++) roles.push(['digit', `Banda ${i + 1} · ${i + 1}.ª cifra`, DIGITS]);
  roles.push(['mult', `Banda ${d + 1} · multiplicador`, MULTS]);
  roles.push(['tol', `Banda ${d + 2} · tolerancia`, TOLS]);
  if (n === 6) roles.push(['temp', 'Banda 6 · coef. temperatura', TEMPS]);
  return roles;
}

export function decodeBands(bands) {
  const roles = bandRoles(bands.length);
  let digits = '';
  let mult = 1, tol = null, temp = null;
  roles.forEach(([r], i) => {
    const c = col(bands[i]);
    if (r === 'digit') digits += c[2];
    if (r === 'mult') mult = c[3];
    if (r === 'tol') tol = c[4];
    if (r === 'temp') temp = c[5];
  });
  const value = Math.round(parseInt(digits, 10) * mult * 1000) / 1000;
  return { value, tol, temp };
}

// Valor → colores (4 o 5 bandas). Devuelve { bands, exact, shown }.
export function encodeValue(ohms, n = 4, tolColor = 'gold') {
  const d = n === 4 ? 2 : 3;
  if (!(ohms > 0)) return null;
  let exp = Math.floor(Math.log10(ohms)) - (d - 1);
  exp = Math.max(-2, Math.min(9, exp));
  let mant = Math.round(ohms / 10 ** exp);
  if (mant >= 10 ** d) { exp += 1; mant = Math.round(ohms / 10 ** exp); }
  if (exp > 9 || mant < 1) return null;
  const digits = String(mant).padStart(d, '0').split('').map(Number);
  const shown = mant * 10 ** exp;
  const multColor = RES_COLORS.find((c) => Math.abs(Math.log10(c[3]) - exp) < 1e-9)[0];
  const bands = [...digits.map((x) => DIGITS[x]), multColor, tolColor];
  if (n === 6) bands.push('brown');
  return { bands, exact: Math.abs(shown - ohms) / ohms < 1e-6, shown: Math.round(shown * 1000) / 1000 };
}

function viewColors(root) {
  setHeader('Código de colores', BASE, 'Resistencias de 4, 5 y 6 bandas');
  let bands = ['yellow', 'violet', 'red', 'gold'];
  const pic = h('div', { class: 'res-wrap' });
  const out = h('div', { class: 'res-out' });
  const editor = h('div', { class: 'res-editor' });

  const render = () => {
    pic.innerHTML = resistorSvg(bands);
    const { value, tol, temp } = decodeBands(bands);
    const lo = tol != null ? value * (1 - tol / 100) : null;
    const hi = tol != null ? value * (1 + tol / 100) : null;
    out.replaceChildren(
      h('div', { class: 'res-value' }, si(value, 'Ω')),
      h('div', { class: 'small' }, `${value.toLocaleString('es')} Ω`, tol != null ? ` · ±${tol.toLocaleString('es')}%` : '', temp != null ? ` · ${temp} ppm/K` : ''),
      tol != null ? h('div', { class: 'small muted' }, `Rango aceptable: ${si(lo, 'Ω')} – ${si(hi, 'Ω')}`) : null,
      h('div', { class: 'small muted' }, bands.map((b) => col(b)[1]).join(' · ')),
    );
    editor.replaceChildren(...bandRoles(bands.length).map(([, label, allowed], i) =>
      h('div', { class: 'band-row' },
        h('div', { class: 'small band-label' }, label),
        h('div', { class: 'swatches' }, ...allowed.map((c) => {
          const [id, name, , , , , hex] = col(c);
          return h('button', {
            type: 'button', class: `swatch${bands[i] === id ? ' active' : ''}`, title: name, 'aria-label': name,
            style: `background:${hex}`, onclick: () => { bands[i] = id; render(); },
          });
        })))));
  };

  const setCount = (n) => {
    const n0 = bands.length;
    if (n === n0) return;
    const { value } = decodeBands(bands);
    const tolC = bands[bandRoles(n0).findIndex((r) => r[0] === 'tol')];
    const enc = encodeValue(value, n === 6 ? 5 : n, n === 4 && !['gold', 'silver', 'brown', 'red'].includes(tolC) ? 'gold' : tolC);
    bands = enc ? enc.bands : (n === 4 ? ['brown', 'black', 'red', 'gold'] : ['brown', 'black', 'black', 'brown', 'brown']);
    if (n === 6 && bands.length === 5) bands.push('brown');
    render();
  };

  // Valor → colores
  const inVal = h('input', { class: 'input', placeholder: 'p. ej. 4k7, 220, 1M, 0.47' });
  const revOut = h('div', { class: 'small' });
  const reverse = () => {
    const v = parseOhms(inVal.value);
    if (!(v > 0)) { revOut.textContent = 'Escribe un valor válido (ej. 330, 4.7k, 2M2).'; return; }
    const n = bands.length;
    const tolC = bands[bandRoles(n).findIndex((r) => r[0] === 'tol')];
    const enc = encodeValue(v, n === 6 ? 5 : n, tolC);
    if (!enc) { revOut.textContent = 'Ese valor está fuera del rango del código de colores.'; return; }
    bands = enc.bands;
    if (n === 6 && bands.length === 5) bands.push('brown');
    render();
    revOut.textContent = enc.exact ? `✔ ${si(v, 'Ω')} → ${bands.map((b) => col(b)[1]).join(', ')}`
      : `≈ Con ${n === 4 ? 2 : 3} cifras se aproxima a ${si(enc.shown, 'Ω')}.`;
  };

  root.replaceChildren(
    seg([[4, '4 bandas'], [5, '5 bandas'], [6, '6 bandas']], 4, setCount),
    h('section', { class: 'card res-card' }, pic, out),
    h('section', { class: 'card' }, h('h3', {}, '🎨 Editor: toca un color en cada banda'), editor),
    h('section', { class: 'card' },
      h('h3', {}, '🔁 Valor → colores'),
      h('div', { class: 'row-between meas-inline' }, inVal, h('button', { class: 'btn btn-primary', type: 'button', onclick: reverse }, 'Ver colores')),
      revOut),
    h('section', { class: 'card' },
      h('h3', {}, '📋 Tabla'),
      h('table', { class: 'dtable res-table' },
        h('thead', {}, h('tr', {}, h('th', {}, 'Color'), h('th', {}, 'Cifra'), h('th', {}, '×'), h('th', {}, '±%'))),
        h('tbody', {}, ...RES_COLORS.map(([, name, d, m, t, , hex]) => h('tr', {},
          h('td', {}, h('span', { class: 'sw-mini', style: `background:${hex}` }), ' ', name),
          h('td', {}, d ?? ''), h('td', {}, m < 1 ? `×${m.toLocaleString('es')}` : `×${si(m, '').trim()}`), h('td', {}, t != null ? t.toLocaleString('es') : ''))))),
      h('p', { class: 'small muted' }, 'Truco: la banda de tolerancia (dorada o plateada) suele estar separada y va a la derecha. Lee de izquierda a derecha. Nemotecnia de 0 a 9: "Ni Mi Ro Na Am Ve Az Vi Gr Bl".')),
  );
  inVal.addEventListener('keydown', (e) => { if (e.key === 'Enter') reverse(); });
  render();
}

// ----- conexiones -----

function viewConnections(root) {
  setHeader('Conexiones', BASE, 'Serie, paralelo, estrella y triángulo');
  let mode = 'serie';
  let vals = [100, 220, 470];
  const pic = h('div', { class: 'diagram-body' });
  const list = h('div', { class: 'res-list' });
  const vIn = h('input', { class: 'input', inputmode: 'decimal', placeholder: 'opcional', value: '24' });
  const out = h('div');

  const calc = () => {
    const rs = vals.filter((v) => v > 0);
    pic.innerHTML = seriesParSvg(mode, rs.length ? rs : [0]);
    if (!rs.length) { out.replaceChildren(h('p', { class: 'muted' }, 'Agrega al menos una resistencia.')); return; }
    const rt = mode === 'serie' ? rs.reduce((a, b) => a + b, 0) : 1 / rs.reduce((a, b) => a + 1 / b, 0);
    const v = num(vIn.value);
    const rows = [];
    if (v > 0) {
      const it = v / rt;
      rows.push(h('p', {}, `Corriente total: `, h('b', {}, si(it, 'A')), ` · Potencia total: `, h('b', {}, si(v * it, 'W'))));
      rows.push(h('table', { class: 'dtable' },
        h('thead', {}, h('tr', {}, h('th', {}, 'R'), h('th', {}, 'V'), h('th', {}, 'I'), h('th', {}, 'P'))),
        h('tbody', {}, ...rs.map((r) => {
          const vi = mode === 'serie' ? it * r : v;
          const ii = mode === 'serie' ? it : v / r;
          return h('tr', {}, h('th', {}, si(r, 'Ω')), h('td', {}, si(vi, 'V')), h('td', {}, si(ii, 'A')), h('td', {}, si(vi * ii, 'W')));
        }))));
      rows.push(h('p', { class: 'small muted' }, mode === 'serie'
        ? 'En serie la corriente es la MISMA en todas y la tensión se reparte.'
        : 'En paralelo la tensión es la MISMA en todas y la corriente se reparte.'));
    }
    out.replaceChildren(h('div', { class: 'res-value' }, `Rt = ${si(rt, 'Ω')}`),
      h('p', { class: 'small muted' }, mode === 'serie' ? 'Rt = R1 + R2 + R3 + …' : '1/Rt = 1/R1 + 1/R2 + 1/R3 + …'), ...rows);
  };

  const drawList = () => {
    list.replaceChildren(...vals.map((v, i) => h('div', { class: 'res-item' },
      h('span', { class: 'small muted' }, `R${i + 1}`),
      h('input', { class: 'input', value: si(v, '').replace(/\s/g, '').replace(',', '.'), oninput: (e) => { vals[i] = parseOhms(e.target.value); calc(); } }),
      h('button', { type: 'button', class: 'btn btn-ghost', 'aria-label': 'Quitar', onclick: () => { vals.splice(i, 1); drawList(); calc(); } }, '✕'))),
    vals.length < 5 ? h('button', { type: 'button', class: 'btn btn-secondary', onclick: () => { vals.push(100); drawList(); calc(); } }, '+ Agregar resistencia') : null);
  };
  vIn.addEventListener('input', calc);

  // Estrella / triángulo
  const vl = h('input', { class: 'input', inputmode: 'decimal', value: '440' });
  const il = h('input', { class: 'input', inputmode: 'decimal', value: '20' });
  const ydOut = h('div');
  const tb = h('div', { class: 'diagram-body' });
  let conn = 'star';
  const yd = () => {
    const V = num(vl.value), I = num(il.value);
    tb.innerHTML = terminalSvg(conn);
    const vf = conn === 'star' ? V / SQ3 : V;
    const If = conn === 'star' ? I : I / SQ3;
    ydOut.replaceChildren(h('table', { class: 'dtable' }, h('tbody', {},
      h('tr', {}, h('th', {}, 'Tensión de línea (entre fases)'), h('td', {}, `${nf(V, 1)} V`)),
      h('tr', {}, h('th', {}, 'Tensión en cada devanado (fase)'), h('td', {}, h('b', {}, `${nf(vf, 1)} V`))),
      h('tr', {}, h('th', {}, 'Corriente de línea (pinza)'), h('td', {}, `${nf(I, 2)} A`)),
      h('tr', {}, h('th', {}, 'Corriente en cada devanado'), h('td', {}, h('b', {}, `${nf(If, 2)} A`))))));
  };
  vl.addEventListener('input', yd);
  il.addEventListener('input', yd);

  root.replaceChildren(
    h('section', { class: 'card' },
      h('h3', {}, '🔗 Resistencias en serie y paralelo'),
      seg([['serie', 'Serie'], ['paralelo', 'Paralelo']], mode, (k) => { mode = k; calc(); }),
      pic, list,
      h('label', { class: 'meas-field' }, h('span', {}, 'Tensión aplicada (V, opcional)'), vIn),
      out,
      h('p', { class: 'small muted' }, 'Cómo medirlo: sin tensión, mide entre A y B con el multímetro en Ω. Para la corriente usa la pinza en un conductor o el multímetro en serie.')),
    h('section', { class: 'card' },
      h('h3', {}, '⭐ Estrella (Y) y triángulo (Δ)'),
      h('div', { class: 'diagram-body', html: starDeltaSvg() }),
      seg([['star', 'Estrella (Y)'], ['delta', 'Triángulo (Δ)']], conn, (k) => { conn = k; yd(); }),
      tb,
      h('div', { class: 'meas-grid' },
        h('label', { class: 'meas-field' }, h('span', {}, 'V línea (V)'), vl),
        h('label', { class: 'meas-field' }, h('span', {}, 'I línea (A)'), il)),
      ydOut),
    h('section', { class: 'card' },
      h('h3', {}, '📏 Cómo medir un motor trifásico'),
      h('ol', { class: 'steps' },
        h('li', {}, 'Con tensión: mide L1-L2, L2-L3, L1-L3 (deben ser iguales) y cada fase contra tierra.'),
        h('li', {}, 'Con la pinza: mide L1, L2 y L3 en marcha y compara con la placa. Desequilibrio > 10% = problema.'),
        h('li', {}, 'Sin tensión y sin puentes: resistencia de cada devanado U1-U2, V1-V2, W1-W2. Diferencia < 5%.'),
        h('li', {}, 'Sin tensión: megger a 500 V DC de cada devanado a tierra (carcasa) y entre devanados.'),
        h('li', {}, 'Arranque estrella-triángulo: arranca en Y (corriente y par ≈ 1/3) y pasa a Δ a velocidad nominal.'))),
  );
  drawList();
  calc();
  yd();
}

// ----- potencia con pinza -----

function viewPower(root) {
  setHeader('Potencia con pinza', BASE, 'Del amperaje a kW, kVA y HP');
  let sys = '3f';
  const V = h('input', { class: 'input', inputmode: 'decimal', value: '440' });
  const I1 = h('input', { class: 'input', inputmode: 'decimal', value: '18.5' });
  const I2 = h('input', { class: 'input', inputmode: 'decimal', value: '19.2' });
  const I3 = h('input', { class: 'input', inputmode: 'decimal', value: '18.8' });
  const PF = h('input', { class: 'input', inputmode: 'decimal', value: '0.85' });
  const EFF = h('input', { class: 'input', inputmode: 'decimal', value: '90' });
  const IN = h('input', { class: 'input', inputmode: 'decimal', value: '22', placeholder: 'opcional' });
  const presets = h('div', { class: 'chips wrap' });
  const phaseInputs = h('div', { class: 'meas-grid' });
  const out = h('div');

  const drawInputs = () => {
    const fld = (l, el) => h('label', { class: 'meas-field' }, h('span', {}, l), el);
    phaseInputs.replaceChildren(...(sys === '3f'
      ? [fld('I L1 (A)', I1), fld('I L2 (A)', I2), fld('I L3 (A)', I3)]
      : [fld('Corriente (A)', I1)]));
    const vs = sys === '3f' ? [690, 440, 400, 380] : sys === '1f' ? [230, 220, 110] : [24, 12, 48];
    presets.replaceChildren(...vs.map((v) => h('button', { type: 'button', class: `chip${num(V.value) === v ? ' active' : ''}`, onclick: () => { V.value = v; drawInputs(); calc(); } }, `${v} V`)));
  };

  const calc = () => {
    const v = num(V.value), pf = sys === 'dc' ? 1 : Math.min(1, num(PF.value)), eff = num(EFF.value) / 100, inom = num(IN.value);
    const cur = sys === '3f' ? [num(I1.value), num(I2.value), num(I3.value)].filter((x) => x >= 0) : [num(I1.value)].filter((x) => x >= 0);
    if (!(v > 0) || !cur.length || !(pf > 0)) { out.replaceChildren(h('p', { class: 'muted' }, 'Completa tensión, corriente y factor de potencia.')); return; }
    const iavg = cur.reduce((a, b) => a + b, 0) / cur.length;
    const imb = cur.length === 3 && iavg > 0 ? Math.max(...cur.map((x) => Math.abs(x - iavg))) / iavg * 100 : 0;
    const k = sys === '3f' ? SQ3 : 1;
    const S = k * v * iavg;
    const P = S * pf;
    const Q = Math.sqrt(Math.max(0, S * S - P * P));
    const shaft = eff > 0 ? P * eff : NaN;
    const load = inom > 0 ? (iavg / inom) * 100 : NaN;
    const formula = sys === '3f' ? `P = √3 × ${nf(v, 0)} V × ${nf(iavg, 2)} A × ${nf(pf, 2)}` : sys === '1f' ? `P = ${nf(v, 0)} V × ${nf(iavg, 2)} A × ${nf(pf, 2)}` : `P = ${nf(v, 1)} V × ${nf(iavg, 2)} A`;
    const lvl = (x, a, b) => (x <= a ? 'ok' : x <= b ? 'mid' : 'low');
    out.replaceChildren(
      h('div', { class: 'power-big' },
        h('div', {}, h('span', { class: 'muted small' }, 'Potencia activa'), h('b', {}, `${nf(P / 1000, 2)} kW`)),
        sys !== 'dc' ? h('div', {}, h('span', { class: 'muted small' }, 'Aparente'), h('b', {}, `${nf(S / 1000, 2)} kVA`)) : null,
        sys !== 'dc' ? h('div', {}, h('span', { class: 'muted small' }, 'Reactiva'), h('b', {}, `${nf(Q / 1000, 2)} kVAR`)) : null),
      h('p', { class: 'formula' }, `${formula} = ${nf(P, 0)} W`),
      h('table', { class: 'dtable' }, h('tbody', {},
        cur.length === 3 ? h('tr', {}, h('th', {}, 'Corriente promedio'), h('td', {}, `${nf(iavg, 2)} A`)) : null,
        cur.length === 3 ? h('tr', {}, h('th', {}, 'Desequilibrio'), h('td', {}, h('span', { class: `essay-badge ${lvl(imb, 5, 10)}` }, `${nf(imb, 1)} %`), imb > 10 ? ' revisar conexiones / devanados' : imb > 5 ? ' vigilar' : ' normal')) : null,
        Number.isFinite(shaft) && sys !== 'dc' ? h('tr', {}, h('th', {}, `Potencia en el eje (η ${nf(eff * 100, 0)}%)`), h('td', {}, `${nf(shaft / 1000, 2)} kW · ${nf(shaft / 745.7, 1)} HP`)) : null,
        h('tr', {}, h('th', {}, 'Energía por hora'), h('td', {}, `${nf(P / 1000, 2)} kWh`)),
        Number.isFinite(load) ? h('tr', {}, h('th', {}, 'Carga vs. corriente nominal'), h('td', {}, `${nf(load, 0)} %`)) : null)),
      Number.isFinite(load) ? h('div', { class: 'progress meas-load' }, h('div', { class: `progress-bar${load > 100 ? ' bar-bad' : ''}`, style: `width:${Math.min(100, load)}%` })) : null,
      Number.isFinite(load) ? h('p', { class: 'small muted' }, load > 100 ? '⚠️ Sobrecarga: la corriente supera la nominal de placa.' : load < 40 ? 'Carga baja: el motor trabaja poco cargado (bajo cos φ).' : 'Dentro de lo normal.') : null,
    );
  };

  // Inverso: corriente esperada de un equipo
  const rP = h('input', { class: 'input', inputmode: 'decimal', value: '15' });
  const rOut = h('div', { class: 'small' });
  const rev = () => {
    const kw = num(rP.value), v = num(V.value), pf = sys === 'dc' ? 1 : num(PF.value), eff = num(EFF.value) / 100 || 1;
    const k = sys === '3f' ? SQ3 : 1;
    if (!(kw > 0 && v > 0 && pf > 0)) { rOut.textContent = '—'; return; }
    const iel = (kw * 1000) / (k * v * pf);
    const imot = iel / eff;
    rOut.replaceChildren(
      h('p', {}, 'Carga eléctrica de ', h('b', {}, `${nf(kw, 1)} kW`), ': ', h('b', {}, `${nf(iel, 1)} A`)),
      sys !== 'dc' ? h('p', {}, 'Si son kW de un motor (en el eje, η ', `${nf(eff * 100, 0)}%`, '): ', h('b', {}, `${nf(imot, 1)} A`)) : null,
      h('p', { class: 'muted' }, `Al arrancar en directo puede llegar a ≈ ${nf(imot * 6, 0)} A durante unos segundos.`));
  };

  [V, I1, I2, I3, PF, EFF, IN].forEach((el) => el.addEventListener('input', () => { calc(); rev(); }));
  rP.addEventListener('input', rev);

  root.replaceChildren(
    seg([['3f', 'Trifásico'], ['1f', 'Monofásico'], ['dc', 'DC']], sys, (k) => {
      sys = k;
      V.value = k === '3f' ? 440 : k === '1f' ? 230 : 24;
      pfField.hidden = k === 'dc';
      effField.hidden = k === 'dc';
      drawInputs(); calc(); rev();
    }),
    h('section', { class: 'card' },
      h('h3', {}, '1️⃣ Mide con la pinza'),
      h('div', { class: 'diagram-body', html: clampSvg() }),
      h('p', { class: 'small muted' }, 'Mide cada fase por separado con el equipo funcionando a su carga normal. Si tu pinza mide W o cos φ directamente, úsala para comparar.')),
    h('section', { class: 'card' },
      h('h3', {}, '2️⃣ Introduce los datos'),
      h('label', { class: 'meas-field' }, h('span', {}, 'Tensión (V)'), V), presets,
      phaseInputs,
      h('div', { class: 'meas-grid' },
        h('label', { class: 'meas-field', id: 'pf-field' }, h('span', {}, 'Factor de potencia (cos φ)'), PF),
        h('label', { class: 'meas-field', id: 'eff-field' }, h('span', {}, 'Rendimiento motor (%)'), EFF),
        h('label', { class: 'meas-field' }, h('span', {}, 'I nominal de placa (A)'), IN)),
      h('p', { class: 'small muted' }, 'cos φ típico: motor a plena carga 0,8–0,9; a media carga 0,7; resistencias/calefacción 1,0. Si no lo conoces, usa 0,85 (el resultado es una estimación).')),
    h('section', { class: 'card' }, h('h3', {}, '3️⃣ Resultado'), out),
    h('section', { class: 'card' },
      h('h3', {}, '🔁 ¿Cuánta corriente debería consumir?'),
      h('label', { class: 'meas-field' }, h('span', {}, 'Potencia nominal (kW)'), rP),
      rOut,
      h('p', { class: 'small muted' }, 'Usa la misma tensión, cos φ y rendimiento de arriba. 1 HP = 0,746 kW.')),
    h('section', { class: 'card' },
      h('h3', {}, '📐 Fórmulas'),
      h('table', { class: 'dtable' }, h('tbody', {},
        h('tr', {}, h('th', {}, 'Trifásico'), h('td', {}, 'P = √3 · V · I · cos φ  ·  S = √3 · V · I')),
        h('tr', {}, h('th', {}, 'Monofásico'), h('td', {}, 'P = V · I · cos φ  ·  S = V · I')),
        h('tr', {}, h('th', {}, 'DC'), h('td', {}, 'P = V · I')),
        h('tr', {}, h('th', {}, 'Reactiva'), h('td', {}, 'Q = √(S² − P²)')),
        h('tr', {}, h('th', {}, 'Corriente'), h('td', {}, 'I = P / (√3 · V · cos φ)')))),
      h('p', { class: 'small muted' }, 'Para la potencia total de varios equipos, mide en el cable de alimentación común (cada fase) o suma la potencia de cada uno.')),
  );
  const pfField = root.querySelector('#pf-field');
  const effField = root.querySelector('#eff-field');
  drawInputs(); calc(); rev();
}

// ----- ley de Ohm -----

export function solveOhm({ V, I, R, P }) {
  const has = (x) => Number.isFinite(x) && x > 0;
  if (has(V) && has(I)) return { V, I, R: V / I, P: V * I };
  if (has(V) && has(R)) return { V, R, I: V / R, P: (V * V) / R };
  if (has(V) && has(P)) return { V, P, I: P / V, R: (V * V) / P };
  if (has(I) && has(R)) return { I, R, V: I * R, P: I * I * R };
  if (has(I) && has(P)) return { I, P, V: P / I, R: P / (I * I) };
  if (has(R) && has(P)) return { R, P, V: Math.sqrt(P * R), I: Math.sqrt(P / R) };
  return null;
}

function viewOhm(root) {
  setHeader('Ley de Ohm', BASE, 'Rellena dos valores');
  const mk = (ph) => h('input', { class: 'input', inputmode: 'decimal', placeholder: ph });
  const ins = { V: mk('voltios'), I: mk('amperios'), R: mk('ohmios'), P: mk('vatios') };
  const out = h('div');
  const calc = () => {
    const vals = Object.fromEntries(Object.entries(ins).map(([k, el]) => [k, k === 'R' ? parseOhms(el.value) : num(el.value)]));
    const filled = Object.values(vals).filter((x) => Number.isFinite(x) && x > 0).length;
    if (filled < 2) { out.replaceChildren(h('p', { class: 'muted' }, 'Escribe dos de los cuatro valores.')); return; }
    if (filled > 2) { out.replaceChildren(h('p', { class: 'muted' }, 'Deja solo dos valores (borra los demás).')); return; }
    const r = solveOhm(vals);
    out.replaceChildren(h('div', { class: 'ohm-out' },
      ...[['V', 'Tensión', 'V'], ['I', 'Corriente', 'A'], ['R', 'Resistencia', 'Ω'], ['P', 'Potencia', 'W']].map(([k, l, u]) =>
        h('div', {}, h('span', { class: 'small muted' }, l), h('b', {}, si(r[k], u))))));
  };
  Object.values(ins).forEach((el) => el.addEventListener('input', calc));
  root.replaceChildren(
    h('section', { class: 'card' },
      h('div', { class: 'meas-grid' }, ...[['V', 'Tensión V (V)'], ['I', 'Corriente I (A)'], ['R', 'Resistencia R (Ω)'], ['P', 'Potencia P (W)']].map(([k, l]) =>
        h('label', { class: 'meas-field' }, h('span', {}, l), ins[k]))),
      h('button', { type: 'button', class: 'btn btn-ghost', onclick: () => { Object.values(ins).forEach((el) => { el.value = ''; }); calc(); } }, 'Borrar'),
      out),
    h('section', { class: 'card' },
      h('h3', {}, '🔵 Rueda de fórmulas'),
      h('div', { class: 'diagram-body', html: svg('0 0 300 300', `
        <circle cx="150" cy="150" r="140" class="box"/>
        <circle cx="150" cy="150" r="52" class="box hl"/>
        <path d="M150 10 V290 M10 150 H290" class="sig"/>
        <text x="150" y="140" text-anchor="middle" class="acc">V  I</text><text x="150" y="166" text-anchor="middle" class="acc">R  P</text>
        <text x="80" y="60" text-anchor="middle" class="sm">V = I·R</text><text x="80" y="78" text-anchor="middle" class="sm">V = P/I</text><text x="80" y="96" text-anchor="middle" class="sm">V = √(P·R)</text>
        <text x="220" y="60" text-anchor="middle" class="sm">I = V/R</text><text x="220" y="78" text-anchor="middle" class="sm">I = P/V</text><text x="220" y="96" text-anchor="middle" class="sm">I = √(P/R)</text>
        <text x="80" y="210" text-anchor="middle" class="sm">R = V/I</text><text x="80" y="228" text-anchor="middle" class="sm">R = V²/P</text><text x="80" y="246" text-anchor="middle" class="sm">R = P/I²</text>
        <text x="220" y="210" text-anchor="middle" class="sm">P = V·I</text><text x="220" y="228" text-anchor="middle" class="sm">P = I²·R</text><text x="220" y="246" text-anchor="middle" class="sm">P = V²/R</text>`) }),
      h('p', { class: 'small muted' }, 'En AC con motores la potencia real incluye el cos φ: usa la calculadora de potencia con pinza.')),
  );
  calc();
}

// ----- quiz -----

function runQuiz(root) {
  setHeader('Quiz de mediciones', BASE);
  return runLesson(root, {
    title: 'Quiz de mediciones', backHash: BASE, backLabel: '← Volver a Mediciones', flavor: 'eto',
    build: async () => shuffle(METER_QUIZ).slice(0, 12).map(([q, a, w, why]) => mc(q, a, w, { kind: '📏 Mediciones', learn: { en: a, def: `💡 ${why}` } })),
    record: async (r) => {
      const { game, stars } = await recordLesson('mediciones', r);
      return { stars, third: [`🔥 ${game.streak}`, 'racha'], after: dailyGoal(game) };
    },
  });
}

export async function metersRoute(root, parts = []) {
  const [sub, id] = parts;
  if (!sub) return viewHome(root);
  if (sub === 'multimetro') return viewMultimeter(root);
  if (sub === 'instrumentos') return viewInstruments(root, id);
  if (sub === 'medir') return viewGuides(root);
  if (sub === 'colores') return viewColors(root);
  if (sub === 'conexiones') return viewConnections(root);
  if (sub === 'potencia') return viewPower(root);
  if (sub === 'ohm') return viewOhm(root);
  if (sub === 'quiz') return runQuiz(root);
  toast('Sección no encontrada');
  location.hash = BASE;
  return null;
}
