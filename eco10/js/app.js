import { SHIP } from './data/ship.js';
import { POWER } from './data/sys-power.js';
import { PROP } from './data/sys-prop.js';
import { OTHER } from './data/sys-other.js';
import { DIAGRAMS as BASE_DIAGRAMS, renderSvg, legendHtml } from './data/diagrams.js';
import { WIRING_DIAGRAMS, MOTOR_SECTIONS, PROTECTIONS } from './data/wiring.js';
import { TESTS, TEST_CATS } from './data/tests.js';
import { SENSORS } from './data/sensors.js';
import { SYMBOL_GROUPS, DESIGNATIONS, NUMBERING, ANSI, READING } from './data/symbols.js';
const DIAGRAMS = [...BASE_DIAGRAMS, ...WIRING_DIAGRAMS];
const TEST = Object.fromEntries(TESTS.map((t) => [t.id, t]));
import {
  CATS, FREQ, FREQ_ORDER, FREQ_DAYS, SRC, VOLTAGES, CURRENTS, COLORS, IP, IP_NOTE, FORMULAS,
  CLASS_NOTATIONS, SURVEYS, CHECKLISTS, STUDY, PHRASES,
} from './data/reference.js';

const SYSTEMS = [...POWER, ...PROP, ...OTHER];
const SYS = Object.fromEntries(SYSTEMS.map((s) => [s.id, s]));
const DIA = Object.fromEntries(DIAGRAMS.map((d) => [d.id, d]));
const $app = document.getElementById('app');
const $back = document.getElementById('back');

// ---------- Utilidades ----------
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const P = 'eco10:';
const store = {
  get(k, d) { try { const v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch { toast('No se pudo guardar'); } },
};
let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 1800);
}
const today = () => new Date().toISOString().slice(0, 10);
const fmtDate = (iso) => { if (!iso) return ''; const [y, m, d] = iso.slice(0, 10).split('-'); return `${d}/${m}/${y}`; };
const voltCls = (v) => (/690/.test(v) ? 't690' : /DC alto|DC link|DC \(|DC baterías/.test(v) ? 'tdc' : /400|440/.test(v) ? 't400' : /230|220/.test(v) ? 't230' : /24 V/.test(v) ? 't24' : '');
const tags = (arr) => arr.map((v) => `<span class="tag ${voltCls(v)}">${esc(v)}</span>`).join('');
const srcTag = (k) => { const s = SRC[k] || SRC.t; return `<span class="tag ${s[1]}" title="${esc(s[2])}">${s[0]}</span>`; };
const row = (href, ic, title, sub = '') => `<a class="row" href="${href}"><span class="ic">${ic}</span><span class="tx"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span><span class="chev">›</span></a>`;
const tile = (href, ic, title, sub = '') => `<a class="tile" href="${href}"><span class="ic">${ic}</span><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</a>`;
const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

function setTitle(t) {
  document.getElementById('title').innerHTML = t ? `<b>ECO 10</b><small>${esc(t)}</small>` : '<b>ECO 10</b><small>Guía ETO</small>';
  document.title = t ? `${t} · ECO 10` : 'ECO 10 · Guía ETO';
}

// ---------- Diagramas ----------
function diagramCard(id, full = false) {
  const d = DIA[id]; if (!d) return '';
  return `<div class="diagram ${full ? 'full' : ''}" data-dia="${id}">
    <div class="dh"><b>${esc(d.title)}</b>
      <div class="zoom"><button data-z="-1" aria-label="Alejar">−</button><button data-z="1" aria-label="Acercar">+</button>${full ? '' : `<a class="iconbtn" style="width:34px;height:34px;font-size:1rem" href="#/d/${id}" aria-label="Pantalla completa">⤢</a>`}</div></div>
    <div class="dv">${renderSvg(d)}</div>${legendHtml(d)}<div class="cap">${esc(d.cap)}</div></div>`;
}
function bindZoom(root) {
  root.querySelectorAll('.diagram').forEach((el) => {
    let z = 1;
    const svg = el.querySelector('svg');
    const base = el.classList.contains('full') ? 860 : 560;
    el.querySelectorAll('[data-z]').forEach((b) => b.addEventListener('click', () => {
      z = Math.min(4, Math.max(1, z + Number(b.dataset.z) * 0.5));
      svg.style.width = `${z * 100}%`;
      svg.style.minWidth = `${Math.max(base, 300) * z}px`;
    }));
  });
}

// ---------- Vistas ----------
function home() {
  setTitle('');
  const conf = confirmStats();
  const due = pmDueCount();
  return `
  <section class="card hero">
    <h2>${esc(SHIP.name)}</h2>
    <div class="muted small">${esc(SHIP.type)} · ABS · DPS-2 · Híbrido</div>
    <div class="kpis">${SHIP.kpis.map(([b, s]) => `<div class="kpi"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div>
  </section>
  <div class="grid">
    ${tile('#/ficha', '🚢', 'Ficha del barco', 'Todos los datos de la especificación')}
    ${tile('#/diagramas', '📐', 'Diagramas', `${DIAGRAMS.length} diagramas`)}
    ${tile('#/voltajes', '⚡', 'Tensiones', '690 V, DC, 400, 230, 24 V y corrientes')}
    ${tile('#/colores', '🎨', 'Colores y códigos', 'Cables, lámparas, tuberías, botellas')}
    ${tile('#/pm', '🗓️', 'Mantenimiento preventivo', due ? `${due} tareas pendientes` : 'Por frecuencia')}
    ${tile('#/fallas', '🛠️', 'Fallas y correctivo', 'Síntoma → causa → qué revisar')}
    ${tile('#/insp', '🔍', 'Inspecciones', 'Clase, DP trials, PSC')}
    ${tile('#/check', '✅', 'Checklists', 'Llegada, pre-DP, pruebas')}
    ${tile('#/confirmar', '❓', 'Datos a confirmar', `${conf.done}/${conf.total} completados`)}
    ${tile('#/registro', '📓', 'Mi registro de fallas', `${store.get('log', []).length} entradas`)}
    ${tile('#/calc', '🧮', 'Calculadora y fórmulas', 'Corriente, kVA, aislamiento, batería')}
    ${tile('#/vocab', '🗣️', 'Vocabulario y frases', 'Inglés técnico del barco')}
    ${tile('#/seguridad', '🦺', 'Seguridad eléctrica', 'LOTO, arco, DC')}
    ${tile('#/estudio', '📅', 'Plan de estudio', '4 semanas')}
  </div>
  <div class="sec-title">Taller: medir, probar y conectar</div>
  <div class="grid">
    ${tile('#/pruebas', '🧪', 'Pruebas y mediciones', `${TESTS.length} instructivos paso a paso`)}
    ${tile('#/sensores', '🎛️', 'Sensores e instrumentación', `${SENSORS.length} tipos: señal, conexión, prueba`)}
    ${tile('#/simbolos', '🔣', 'Simbología eléctrica', 'Símbolos, códigos, cómo leer planos')}
    ${tile('#/motores', '⚙️', 'Motores y conexiones', 'Estrella/triángulo, DOL, inversión, VFD')}
    ${tile('#/protecciones', '🛡️', 'Protecciones y seguridades', 'Fusibles, breakers, L-S-I, enclavamientos')}
  </div>
  <div class="sec-title">Sistemas del barco</div>
  <div class="list">${CATS.map((c) => {
    const n = SYSTEMS.filter((s) => s.cat === c.id);
    return row(`#/cat/${c.id}`, c.icon, c.name, n.map((s) => s.name.split(' (')[0]).join(' · '));
  }).join('')}</div>
  <div class="note warn small" style="margin-top:16px"><b>Fuente de los datos.</b> <span class="tag tspec">Spec</span> = especificación HEA ECO 10 Rev. 01 (20/01/2026). <span class="tag tspec">Guía</span> = calculado o de tu guía de estudio. <span class="tag ttyp">Confirmar</span> = valor típico que debes verificar a bordo con los planos y manuales.</div>`;
}

function ficha() {
  setTitle('Ficha del barco');
  return `<h2>🚢 ${esc(SHIP.name)}</h2>
  <div class="note ok">${list(SHIP.keyFacts)}</div>
  ${SHIP.groups.map((g) => `<div class="card"><h3 style="margin-top:0">${esc(g.title)}</h3><div class="scroll-x"><table class="tbl">${g.rows.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table></div></div>`).join('')}`;
}

function cat(id) {
  const c = CATS.find((x) => x.id === id); if (!c) return notFound();
  setTitle(c.name);
  return `<h2>${c.icon} ${esc(c.name)}</h2><div class="list">${SYSTEMS.filter((s) => s.cat === id).map((s) => row(`#/s/${s.id}`, s.icon, s.name, s.volt.join(' · '))).join('')}</div>`;
}

const TABS = [
  ['res', 'Resumen'], ['dia', 'Diagramas'], ['comp', 'Componentes'], ['pm', 'Preventivo'], ['fal', 'Fallas'],
  ['insp', 'Inspección'], ['seg', 'Seguridad'], ['conf', 'Confirmar'], ['notas', 'Mis notas'], ['voc', 'Vocabulario'], ['prue', 'Pruebas'],
];
function system(id, tab) {
  const s = SYS[id]; if (!s) return notFound();
  setTitle(s.name.split(' (')[0]);
  const has = { res: 1, dia: s.diagrams.length, comp: s.parts.length, pm: s.pm.length, fal: s.faults.length, insp: s.insp.length, seg: s.safety.length, conf: s.confirm.length, notas: 1, voc: s.vocab.length, prue: TESTS.filter((x) => x.sys.includes(s.id)).length };
  const t = has[tab] ? tab : 'res';
  let body = '';
  if (t === 'res') {
    body = `<p>${esc(s.sum)}</p>
      <h3>Datos</h3><div class="scroll-x"><table class="tbl">${s.data.map(([k, v, src]) => `<tr><td>${esc(k)}</td><td>${esc(v)} ${srcTag(src)}</td></tr>`).join('')}</table></div>
      <h3>Cómo funciona</h3>${list(s.how)}`;
  } else if (t === 'dia') {
    body = s.diagrams.map((d) => diagramCard(d)).join('');
  } else if (t === 'comp') {
    body = `<div class="scroll-x"><table class="tbl plain">${s.parts.map(([n, d]) => `<tr><td><b>${esc(n)}</b></td><td>${esc(d)}</td></tr>`).join('')}</table></div>`;
  } else if (t === 'pm') {
    body = `<p class="muted small">Marca lo que ya hiciste: queda guardado con la fecha y vuelve a pendiente cuando le toca otra vez. Intervalos típicos: ajústalos al PMS del barco y a los manuales.</p>` + pmList(s.pm.map(([f, task]) => ({ f, task, sys: s })));
  } else if (t === 'fal') {
    body = s.faults.map((f) => faultHtml(f)).join('') + `<div class="btns"><a class="btn" href="#/registro/nuevo?sys=${s.id}">📓 Registrar una falla de este sistema</a></div>`;
  } else if (t === 'insp') {
    body = `<h3>Qué revisa el inspector</h3>${list(s.insp)}`;
  } else if (t === 'seg') {
    body = `<div class="note danger">${list(s.safety)}</div><a class="btn" href="#/seguridad">🦺 Seguridad eléctrica general</a>`;
  } else if (t === 'conf') {
    body = `<p class="muted small">Escribe aquí lo que confirmes a bordo. Se guarda en tu teléfono.</p>${confirmList(s)}`;
  } else if (t === 'notas') {
    const notes = store.get('notes', {});
    body = `<textarea id="note" placeholder="Tus notas, valores medidos, ubicaciones, trucos…">${esc(notes[s.id] || '')}</textarea><p class="muted small">Se guarda automáticamente.</p>`;
  } else if (t === 'prue') {
    body = `<p class="muted small">Instructivos de medición y prueba aplicables a este sistema.</p><div class="list">${TESTS.filter((x) => x.sys.includes(s.id)).map((x) => row(`#/prueba/${x.id}`, x.icon, x.t, x.when)).join('')}</div>`;
  } else if (t === 'voc') {
    body = `<table class="tbl plain">${s.vocab.map(([en, es]) => `<tr><td><b>${esc(en)}</b></td><td>${esc(es)}</td></tr>`).join('')}</table>`;
  }
  return `<h2>${s.icon} ${esc(s.name)}</h2><div class="muted small">${esc(s.en)}</div><div style="margin:6px 0">${tags(s.volt)}</div>
    <div class="tabs">${TABS.filter(([k]) => has[k]).map(([k, n]) => `<button class="${k === t ? 'on' : ''}" data-tab="${k}">${n}</button>`).join('')}</div>
    <div id="tabbody">${body}</div>`;
}

function faultHtml(f, sys) {
  return `<details class="fault"><summary>${esc(f.s)}${sys ? `<span class="sys">${esc(sys.name.split(' (')[0])}</span>` : ''}</summary><div class="body">
    <h4>Causas posibles</h4>${list(f.c)}<h4>Qué revisar / hacer</h4>${list(f.r)}</div></details>`;
}

// ---------- Mantenimiento ----------
const pmKey = (it) => `${it.sys.id}::${it.task}`;
function pmState(it) {
  const done = store.get('pm', {})[pmKey(it)];
  if (!done) return { done: null, due: true };
  const days = (Date.now() - new Date(done).getTime()) / 86400000;
  return { done, due: days >= FREQ_DAYS[it.f] };
}
function pmList(items, showSys = false) {
  return items.map((it) => {
    const st = pmState(it);
    const k = esc(pmKey(it));
    return `<label class="pm-item"><input type="checkbox" data-pm="${k}" ${st.done && !st.due ? 'checked' : ''}>
      <span class="tx"><span class="freq">${FREQ[it.f]}</span>${esc(it.task)}
      ${showSys ? `<br><a class="small" href="#/s/${it.sys.id}?t=pm">${it.sys.icon} ${esc(it.sys.name.split(' (')[0])}</a>` : ''}
      ${st.done ? `<br><span class="when">${st.due ? '⏰ Toca otra vez · ' : '✔ '}Hecho el ${fmtDate(st.done)}</span>` : ''}</span></label>`;
  }).join('');
}
function allPm() { return SYSTEMS.flatMap((s) => s.pm.map(([f, task]) => ({ f, task, sys: s }))); }
function pmDueCount() { return allPm().filter((it) => it.f === 'D' || it.f === 'W').filter((it) => pmState(it).due).length; }
function pmView(f) {
  setTitle('Mantenimiento preventivo');
  const sel = FREQ[f] ? f : 'D';
  const items = allPm().filter((it) => it.f === sel);
  const pend = items.filter((it) => pmState(it).due).length;
  return `<h2>🗓️ Mantenimiento preventivo</h2>
    <div class="tabs">${FREQ_ORDER.map((k) => `<button class="${k === sel ? 'on' : ''}" data-go="#/pm/${k}">${FREQ[k]}</button>`).join('')}</div>
    <p class="muted small">${items.length} tareas · ${pend} pendientes. Basado en prácticas típicas para el ETO: el PMS oficial del barco y los manuales de fabricante mandan.</p>
    <div class="card">${pmList(items, true)}</div>
    <div class="btns"><button class="btn danger" id="pmreset">Desmarcar todo en ${FREQ[sel]}</button></div>`;
}

// ---------- Fallas ----------
function faultsView() {
  setTitle('Fallas y correctivo');
  return `<h2>🛠️ Fallas y mantenimiento correctivo</h2>
    <input type="search" id="ffilter" placeholder="Filtrar: aislamiento, VFD, paso, DGPS…">
    <div class="note small">Método: <b>1)</b> Seguridad primero (LOTO) · <b>2)</b> Leer alarmas y registro de eventos · <b>3)</b> ¿Qué cambió? · <b>4)</b> De lo simple a lo complejo: alimentación → señal → comunicación → equipo · <b>5)</b> Registra causa y solución.</div>
    <div id="flist">${SYSTEMS.map((s) => s.faults.map((f) => `<div data-ft="${esc((f.s + ' ' + f.c.join(' ') + ' ' + f.r.join(' ') + ' ' + s.name).toLowerCase())}">${faultHtml(f, s)}</div>`).join('')).join('')}</div>`;
}

// ---------- Confirmar ----------
const confKey = (s, q) => `${s.id}::${q}`;
function confirmList(s) {
  const c = store.get('confirm', {});
  return s.confirm.map((q) => `<div class="confirm-item"><p>${c[confKey(s, q)] ? '✅' : '❓'} ${esc(q)}</p><input type="text" data-conf="${esc(confKey(s, q))}" value="${esc(c[confKey(s, q)] || '')}" placeholder="Escribe lo confirmado…"></div>`).join('');
}
function confirmStats() {
  const c = store.get('confirm', {});
  const all = SYSTEMS.flatMap((s) => s.confirm.map((q) => confKey(s, q)));
  return { total: all.length, done: all.filter((k) => (c[k] || '').trim()).length };
}
function confirmView() {
  setTitle('Datos a confirmar');
  const st = confirmStats();
  return `<h2>❓ Datos a confirmar a bordo</h2><p class="muted">${st.done} de ${st.total} completados. Todo lo que escribas se guarda en el teléfono y aparece también en cada sistema.</p>
    ${SYSTEMS.filter((s) => s.confirm.length).map((s) => `<div class="card"><h3 style="margin-top:0"><a href="#/s/${s.id}">${s.icon} ${esc(s.name)}</a></h3>${confirmList(s)}</div>`).join('')}`;
}

// ---------- Diagramas ----------
function diagramsView() {
  setTitle('Diagramas');
  return `<h2>📐 Diagramas</h2><p class="muted small">Toca un diagrama para verlo en grande. Usa + / −, pellizca o gira el teléfono; desliza para recorrerlo. Son diagramas típicos: confirma con los planos as-built.</p>
  <div class="list">${DIAGRAMS.map((d) => row(`#/d/${d.id}`, '📐', d.title, d.cap.slice(0, 90) + (d.cap.length > 90 ? '…' : ''))).join('')}</div>`;
}
function diagramView(id) {
  const d = DIA[id]; if (!d) return notFound();
  setTitle('Diagrama');
  const used = SYSTEMS.filter((s) => s.diagrams.includes(id));
  return diagramCard(id, true) + (used.length ? `<div class="sec-title">Sistemas relacionados</div><div class="list">${used.map((s) => row(`#/s/${s.id}`, s.icon, s.name)).join('')}</div>` : '');
}

// ---------- Tensiones ----------
function amps(kw, pf, v = 690) { return (kw * 1000) / (Math.sqrt(3) * v * pf); }
function voltView() {
  setTitle('Tensiones');
  return `<h2>⚡ Niveles de tensión</h2>
    ${diagramCard('voltages')}
    ${VOLTAGES.map((v) => `<div class="card"><span class="tag ${v.cls}" style="font-size:.95rem">${esc(v.v)}</span><p>${esc(v.use)}</p><div class="note danger small">${esc(v.risk)}</div><div class="muted small">Fuente: ${esc(v.src)}</div></div>`).join('')}
    <h3>Corrientes nominales a 690 V</h3>
    <div class="card scroll-x"><table class="tbl"><tr><th>Equipo</th><th>kW</th><th>cos φ</th><th>A</th><th>kVA</th></tr>
    ${CURRENTS.map(([n, kw, pf]) => `<tr><td>${esc(n)}</td><td>${kw}</td><td>${pf}</td><td><b>${Math.round(amps(+kw, +pf))}</b></td><td>${Math.round(+kw / +pf)}</td></tr>`).join('')}</table>
    <p class="muted small">I = P / (√3 × V × cos φ). Los cos φ son estimados: usa el valor de placa.</p></div>
    <h3>Grados de protección IP</h3><div class="card"><table class="tbl">${IP.map(([a, b]) => `<tr><td><b>${a}</b></td><td>${esc(b)}</td></tr>`).join('')}</table><p class="muted small">${esc(IP_NOTE)}</p></div>`;
}

// ---------- Colores ----------
const chip = (c) => (c === 'gy' ? '<span class="chip gy"></span>' : `<span class="chip" style="background:${c}"></span>`);
function swList(items) { return `<div class="swatches">${items.map(([c, n, d]) => `<div class="sw">${chip(c)}<span><b>${esc(n)}</b><small>${esc(d)}</small></span></div>`).join('')}</div>`; }
function colorsView() {
  setTitle('Colores y códigos');
  return `<h2>🎨 Colores y códigos</h2>
    <h3>Conductores de corriente alterna</h3>
    ${COLORS.cablesAC.map((g) => `<div class="card"><b>${esc(g.name)}</b><div class="swatches" style="margin-top:8px">${g.items.map(([l, c, n]) => `<div class="sw">${chip(c)}<span><b>${esc(l)}</b><small>${esc(n)}</small></span></div>`).join('')}</div></div>`).join('')}
    <div class="note warn">${esc(COLORS.cablesNote)}</div>
    <h3>Corriente continua y cables especiales</h3>${swList(COLORS.cablesDC.map(([l, c, n]) => [c, l, n]))}
    <h3>Lámparas de señalización (IEC 60073)</h3>${swList(COLORS.lamps)}
    <h3>Pulsadores</h3>${swList(COLORS.buttons)}
    <h3>Tuberías (ISO 14726)</h3>${swList(COLORS.pipes)}<p class="muted small">${esc(COLORS.pipesNote)}</p>
    <h3>Señales de seguridad (ISO 7010)</h3>${swList(COLORS.signs)}
    <h3>Extintores</h3>${swList(COLORS.extinguishers)}<p class="muted small">${esc(COLORS.extNote)}</p>
    <h3>Botellas de gas</h3>${swList(COLORS.cylinders)}<p class="muted small">${esc(COLORS.cylindersNote)}</p>
    <h3>Alarmas</h3><div class="card"><table class="tbl">${COLORS.alarms.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join('')}</table><p class="muted small">${esc(COLORS.alarmsNote)}</p></div>`;
}

// ---------- Inspecciones ----------
function inspView() {
  setTitle('Inspecciones');
  return `<h2>🔍 Inspecciones y clase</h2>
    <h3>Notaciones de clase ABS</h3><div class="card scroll-x"><table class="tbl"><tr><th>Notación</th><th>Significado</th><th>ETO</th></tr>${CLASS_NOTATIONS.map(([a, b, c]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join('')}</table></div>
    <div class="note warn small">Confirma a bordo qué significan exactamente <b>LEE</b> y <b>PMT</b> (manual del sistema híbrido o certificado de clase). Guías públicas útiles: ABS Requirements for Hybrid Electric Power Systems y ABS Requirements for Use of Lithium-ion Batteries.</div>
    <h3>Tipos de inspección y qué preparar</h3>
    ${SURVEYS.map((v) => `<div class="card"><b>${esc(v.t)}</b><div class="muted small">${esc(v.w)}</div>${list(v.eto)}</div>`).join('')}
    <div class="btns"><a class="btn primary" href="#/check/psc">🧾 Checklist PSC eléctrico</a><a class="btn" href="#/check/docs">📚 Documentos a pedir</a></div>
    <h3>Por sistema</h3><div class="list">${SYSTEMS.map((s) => row(`#/s/${s.id}?t=insp`, s.icon, s.name, `${s.insp.length} puntos`)).join('')}</div>`;
}

// ---------- Checklists ----------
function checkIndex() {
  setTitle('Checklists');
  const st = store.get('checks', {});
  return `<h2>✅ Checklists</h2><div class="list">${CHECKLISTS.map((c) => { const n = Object.values(st[c.id] || {}).filter(Boolean).length; return row(`#/check/${c.id}`, c.icon, c.t, `${n}/${c.items.length} completados`); }).join('')}</div>`;
}
function checkView(id) {
  const c = CHECKLISTS.find((x) => x.id === id); if (!c) return notFound();
  setTitle('Checklist');
  const st = (store.get('checks', {})[id]) || {};
  return `<h2>${c.icon} ${esc(c.t)}</h2><div class="card">${c.items.map((it, i) => `<label class="pm-item"><input type="checkbox" data-chk="${id}:${i}" ${st[i] ? 'checked' : ''}><span class="tx">${esc(it)}</span></label>`).join('')}</div>
    <div class="btns"><button class="btn danger" data-chkreset="${id}">Reiniciar checklist</button></div>`;
}

// ---------- Calculadora ----------
function calcView() {
  setTitle('Calculadora');
  return `<h2>🧮 Calculadora</h2>
  <div class="card"><h3 style="margin-top:0">Corriente trifásica desde potencia</h3>
    <div class="two"><div><label class="f">Potencia (kW)</label><input type="number" id="c1p" value="1350" inputmode="decimal"></div>
    <div><label class="f">Tensión (V)</label><select id="c1v"><option>690</option><option>440</option><option>400</option><option>230</option></select></div></div>
    <label class="f">cos φ</label><input type="number" id="c1f" value="0.8" step="0.01" inputmode="decimal">
    <div class="calc-out" id="c1o"></div></div>
  <div class="card"><h3 style="margin-top:0">Potencia desde corriente medida</h3>
    <div class="two"><div><label class="f">Corriente (A)</label><input type="number" id="c2i" value="1000" inputmode="decimal"></div>
    <div><label class="f">Tensión (V)</label><select id="c2v"><option>690</option><option>440</option><option>400</option><option>230</option></select></div></div>
    <label class="f">cos φ</label><input type="number" id="c2f" value="0.85" step="0.01" inputmode="decimal">
    <div class="calc-out" id="c2o"></div></div>
  <div class="card"><h3 style="margin-top:0">Potencia disponible en la planta</h3>
    <div class="two"><div><label class="f">Gensets en línea</label><input type="number" id="c3n" value="3" min="0" max="4"></div>
    <div><label class="f">Carga actual (kW)</label><input type="number" id="c3l" value="2500"></div></div>
    <div class="calc-out" id="c3o"></div></div>
  <div class="card"><h3 style="margin-top:0">Autonomía de la batería</h3>
    <div class="two"><div><label class="f">SOC actual (%)</label><input type="number" id="c4s" value="80"></div>
    <div><label class="f">SOC mínimo (%)</label><input type="number" id="c4m" value="30"></div></div>
    <div class="two"><div><label class="f">Capacidad (kWh)</label><input type="number" id="c4c" value="516.6"></div>
    <div><label class="f">Carga (kW)</label><input type="number" id="c4l" value="1000"></div></div>
    <div class="calc-out" id="c4o"></div></div>
  <div class="card"><h3 style="margin-top:0">Aislamiento corregido a 40 °C</h3>
    <div class="two"><div><label class="f">Medido (MΩ)</label><input type="number" id="c5r" value="50"></div>
    <div><label class="f">Temperatura del devanado (°C)</label><input type="number" id="c5t" value="25"></div></div>
    <label class="f">Tensión nominal del equipo (V)</label><input type="number" id="c5v" value="690">
    <div class="calc-out" id="c5o"></div></div>
  <div class="card"><h3 style="margin-top:0">Señal 4–20 mA</h3>
    <div class="two"><div><label class="f">Corriente (mA)</label><input type="number" id="c6i" value="12" step="0.01"></div>
    <div><label class="f">Rango: mín / máx</label><div class="two"><input type="number" id="c6a" value="0"><input type="number" id="c6b" value="10"></div></div></div>
    <div class="calc-out" id="c6o"></div></div>
  <div class="card"><h3 style="margin-top:0">PT100 ↔ temperatura</h3>
    <div class="two"><div><label class="f">Resistencia (Ω)</label><input type="number" id="c7r" value="119.4" step="0.1"></div><div><label class="f">o Temperatura (°C)</label><input type="number" id="c7t" value=""></div></div>
    <div class="calc-out" id="c7o"></div></div>
  <h3>Fórmulas</h3>
  <div class="card scroll-x"><table class="tbl plain">${FORMULAS.map(([a, b, c]) => `<tr><td><b>${esc(a)}</b><br><code>${esc(b)}</code>${c ? `<br><span class="muted small">${esc(c)}</span>` : ''}</td></tr>`).join('')}</table></div>`;
}
function bindCalc() {
  const v = (id) => parseFloat(document.getElementById(id)?.value);
  const out = (id, h) => { document.getElementById(id).innerHTML = h; };
  const run = () => {
    const i1 = amps(v('c1p'), v('c1f'), v('c1v'));
    out('c1o', isFinite(i1) ? `${i1.toFixed(0)} A · ${(v('c1p') / v('c1f')).toFixed(0)} kVA` : '—');
    const p2 = Math.sqrt(3) * v('c2v') * v('c2i') * v('c2f') / 1000;
    out('c2o', isFinite(p2) ? `${p2.toFixed(0)} kW · ${(p2 / v('c2f')).toFixed(0)} kVA` : '—');
    const cap = v('c3n') * 1350, pct = (v('c3l') / cap) * 100, after = (v('c3n') - 1) * 1350;
    out('c3o', cap > 0 ? `Capacidad ${cap} kW · disponible ${(cap - v('c3l')).toFixed(0)} kW · carga ${pct.toFixed(0)} %<br><span class="small" style="color:${v('c3l') > after ? 'var(--red)' : 'var(--accent)'}">Si cae 1 genset: ${after} kW → ${v('c3l') > after ? '⚠ sobrecarga: phase-back / load shedding / batería' : 'OK'}</span>` : '—');
    const kwh = v('c4c') * Math.max(0, v('c4s') - v('c4m')) / 100, h = kwh / v('c4l');
    out('c4o', isFinite(h) ? `${kwh.toFixed(0)} kWh útiles · ${(h * 60).toFixed(0)} min` : '—');
    const r40 = v('c5r') * Math.pow(0.5, (40 - v('c5t')) / 10), min = v('c5v') / 1000 + 1;
    out('c5o', isFinite(r40) ? `${r40.toFixed(1)} MΩ a 40 °C · mínimo ${min.toFixed(1)} MΩ → ${r40 >= min ? '✅ OK' : '❌ BAJO'}` : '—');
    const ma = v('c6i'), val = v('c6a') + ((ma - 4) / 16) * (v('c6b') - v('c6a'));
    out('c6o', isFinite(val) ? (ma < 3.6 ? '❌ < 3.6 mA: lazo abierto / falla' : ma > 21 ? '❌ > 21 mA: corto / falla' : `${val.toFixed(2)} · ${(((ma - 4) / 16) * 100).toFixed(0)} %`) : '—');
    const tIn = document.getElementById('c7t').value;
    if (tIn !== '') out('c7o', `${(100 * (1 + 0.00385 * parseFloat(tIn))).toFixed(1)} Ω`);
    else out('c7o', `${((v('c7r') / 100 - 1) / 0.00385).toFixed(1)} °C`);
  };
  $app.querySelectorAll('input,select').forEach((el) => el.addEventListener('input', run));
  run();
}

// ---------- Registro de fallas ----------
function logView() {
  setTitle('Mi registro');
  const log = store.get('log', []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  return `<h2>📓 Mi registro de fallas</h2><p class="muted small">Cada falla con su causa y solución. Útil para garantías, informes y entrevistas. Se guarda solo en este teléfono: haz respaldo en Ajustes.</p>
    <div class="btns"><a class="btn primary" href="#/registro/nuevo">＋ Nueva entrada</a></div>
    <div class="list">${log.length ? log.map((e) => `<a class="row log-item ${e.status === 'cerrada' ? 'ok' : ''}" href="#/registro/${e.id}"><span class="ic">${e.status === 'cerrada' ? '✅' : '🔧'}</span><span class="tx"><b>${esc(e.title || 'Sin título')}</b><small>${fmtDate(e.date)} · ${esc(SYS[e.sys]?.name.split(' (')[0] || e.sys || 'General')}${e.warranty ? ' · Garantía' : ''}</small></span><span class="chev">›</span></a>`).join('') : '<p class="muted">Aún no hay entradas.</p>'}</div>`;
}
function logEdit(id, q) {
  setTitle('Registro');
  const log = store.get('log', []);
  const e = log.find((x) => x.id === id) || { id: 'nuevo', date: today(), sys: q.get('sys') || '', status: 'abierta' };
  return `<h2>${id === 'nuevo' ? 'Nueva entrada' : 'Editar entrada'}</h2>
    <form id="logform" class="card">
      <label class="f">Fecha</label><input type="date" name="date" value="${esc(e.date)}">
      <label class="f">Sistema</label><select name="sys"><option value="">General</option>${SYSTEMS.map((s) => `<option value="${s.id}" ${s.id === e.sys ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>
      <label class="f">Falla / síntoma</label><input type="text" name="title" value="${esc(e.title || '')}" required>
      <label class="f">Equipo / ubicación / tag</label><input type="text" name="equip" value="${esc(e.equip || '')}">
      <label class="f">Diagnóstico y causa</label><textarea name="cause">${esc(e.cause || '')}</textarea>
      <label class="f">Solución / acción tomada</label><textarea name="action">${esc(e.action || '')}</textarea>
      <label class="f">Repuestos usados</label><input type="text" name="parts" value="${esc(e.parts || '')}">
      <label class="f">Estado</label><select name="status"><option value="abierta" ${e.status !== 'cerrada' ? 'selected' : ''}>Abierta</option><option value="cerrada" ${e.status === 'cerrada' ? 'selected' : ''}>Cerrada</option></select>
      <label class="pm-item" style="border:0"><input type="checkbox" name="warranty" ${e.warranty ? 'checked' : ''}><span class="tx">Reclamo de garantía al astillero</span></label>
      <div class="btns"><button class="btn primary" type="submit">Guardar</button>${id !== 'nuevo' ? '<button class="btn danger" type="button" id="logdel">Borrar</button>' : ''}</div>
    </form>`;
}

// ---------- Vocabulario, seguridad, estudio ----------
function vocabView() {
  setTitle('Vocabulario');
  const seen = new Set();
  const words = SYSTEMS.flatMap((s) => s.vocab).filter(([en]) => (seen.has(en) ? false : seen.add(en))).sort((a, b) => a[0].localeCompare(b[0]));
  return `<h2>🗣️ Vocabulario y frases</h2>
    <h3>Frases útiles a bordo</h3><div class="card"><table class="tbl plain">${PHRASES.map(([en, es]) => `<tr><td><b>${esc(en)}</b><br><span class="muted">${esc(es)}</span></td><td style="width:44px"><button class="iconbtn" data-say="${esc(en)}" aria-label="Escuchar">🔊</button></td></tr>`).join('')}</table></div>
    <h3>Vocabulario técnico (${words.length})</h3><input type="search" id="vfilter" placeholder="Filtrar…">
    <div class="card"><table class="tbl plain" id="vtable">${words.map(([en, es]) => `<tr data-v="${esc((en + ' ' + es).toLowerCase())}"><td><b>${esc(en)}</b></td><td>${esc(es)}</td><td style="width:44px"><button class="iconbtn" data-say="${esc(en)}" aria-label="Escuchar">🔊</button></td></tr>`).join('')}</table></div>`;
}
function safetyView() {
  setTitle('Seguridad eléctrica');
  return `<h2>🦺 Seguridad eléctrica</h2>
    <div class="note danger"><b>Regla de oro:</b> nada está muerto hasta que TÚ lo verificas con un detector probado antes y después de medir.</div>
    ${diagramCard('loto')}
    <h3>Puntos clave en este barco</h3>
    ${list([
      '690 V AC: alta energía de arco. EPP de arco según la etiqueta del cuadro.',
      'DC de baterías: un rack aislado sigue con tensión en sus bornes. No se puede "apagar".',
      'DC link de VFD: esperar el tiempo de descarga y medir DC+/DC− y cada polo a tierra.',
      'Motores de thrusters pueden generar tensión si la hélice gira con la corriente.',
      'Generadores y bombas en standby arrancan solos: ponerlos en manual/bloqueado.',
      'UPS y ESB mantienen tensión aunque el cuadro principal esté abierto.',
      'Sistema IT: una fase a tierra no dispara; tocar una fase puede no dar choque… hasta que hay otra falla. Nunca confíes en eso.',
      'Thermal runaway: conoce el procedimiento del cuarto de baterías antes de entrar.',
      'Trabajos en el mástil: permiso de altura, radar en standby y bloqueado.',
      'Trabajos con buzos: thrusters bloqueados en el puente y en el VFD.',
    ])}
    <div class="btns"><a class="btn primary" href="#/check/antes">✅ Checklist antes de trabajar</a></div>
    <h3>Herramienta y EPP</h3>
    ${list(['Multímetro CAT III 1000 V / CAT IV 600 V con puntas protegidas', 'Detector de tensión y su probador', 'Megger 500/1000 V', 'Pinza amperimétrica AC/DC', 'Guantes dieléctricos clase 0 (1000 V AC / 1500 V DC) con sobreguantes de cuero', 'Careta y ropa para arco (cal/cm² según etiqueta)', 'Candados personales y tarjetas LOTO', 'Herramienta aislada 1000 V (IEC 60900)', 'Cámara termográfica'])}`;
}
function studyView() {
  setTitle('Plan de estudio');
  return `<h2>📅 Plan de estudio (4 semanas)</h2><p class="muted">60–90 minutos diarios. Si embarcas antes, junta las semanas 3 y 4. Cada día, 15 minutos explicando en voz alta y en inglés lo que estudiaste.</p>
    ${STUDY.map(([w, t, g, ids]) => `<div class="card"><b>${esc(w)}: ${esc(t)}</b><div class="note ok small">Meta: ${esc(g)}</div><div class="list">${ids.map((i) => row(`#/s/${i}`, SYS[i].icon, SYS[i].name)).join('')}</div></div>`).join('')}`;
}

// ---------- Búsqueda ----------
let INDEX;
function buildIndex() {
  const idx = [];
  SYSTEMS.forEach((s) => {
    const txt = [s.name, s.en, s.sum, ...s.volt, ...s.data.flat(), ...s.how, ...s.parts.flat(), ...s.pm.map((p) => p[1]), ...s.insp, ...s.safety, ...s.confirm, ...s.vocab.flat()].join(' · ');
    idx.push({ t: s.name, ic: s.icon, h: `#/s/${s.id}`, x: txt });
    s.faults.forEach((f) => idx.push({ t: f.s, ic: '⚠️', h: `#/s/${s.id}?t=fal`, x: [f.s, ...f.c, ...f.r, s.name].join(' · ') }));
  });
  DIAGRAMS.forEach((d) => idx.push({ t: d.title, ic: '📐', h: `#/d/${d.id}`, x: d.title + ' · ' + d.cap }));
  CHECKLISTS.forEach((c) => idx.push({ t: c.t, ic: c.icon, h: `#/check/${c.id}`, x: c.items.join(' · ') }));
  SURVEYS.forEach((v) => idx.push({ t: v.t, ic: '🔍', h: '#/insp', x: v.eto.join(' · ') }));
  FORMULAS.forEach(([a, b, c]) => idx.push({ t: a, ic: '🧮', h: '#/calc', x: `${a} ${b} ${c}` }));
  VOLTAGES.forEach((v) => idx.push({ t: v.v, ic: '⚡', h: '#/voltajes', x: `${v.v} ${v.use} ${v.risk}` }));
  idx.push({ t: 'Colores de cables, lámparas, tuberías', ic: '🎨', h: '#/colores', x: JSON.stringify(COLORS) });
  CLASS_NOTATIONS.forEach(([a, b]) => idx.push({ t: a, ic: '🏷️', h: '#/insp', x: `${a} ${b}` }));
  PHRASES.forEach(([en, es]) => idx.push({ t: en, ic: '🗣️', h: '#/vocab', x: `${en} ${es}` }));
  TESTS.forEach((x) => idx.push({ t: x.t, ic: '🧪', h: `#/prueba/${x.id}`, x: [x.t, x.when, ...x.tools, ...x.steps, ...x.accept.flat(), ...x.tips].join(' · ') }));
  SENSORS.forEach((x) => idx.push({ t: x.t, ic: '🎛️', h: `#/sensores#${x.id}`.replace('#/sensores#', '#/sensores?s='), x: [x.t, x.signal, x.wiring, x.where, x.principle, ...x.faults].join(' · ') }));
  SYMBOL_GROUPS.forEach((g) => g.items.forEach(([n, , d]) => idx.push({ t: `Símbolo: ${n}`, ic: '🔣', h: '#/simbolos', x: `${n} ${d}` })));
  [...DESIGNATIONS, ...NUMBERING, ...ANSI].forEach(([a, b]) => idx.push({ t: `${a}: ${b}`, ic: '🔣', h: '#/simbolos', x: `${a} ${b}` }));
  MOTOR_SECTIONS.forEach((m) => idx.push({ t: m.t, ic: '⚙️', h: '#/motores', x: [...(m.txt || []), ...(m.table || []).flat()].join(' ') }));
  PROTECTIONS.forEach((m) => idx.push({ t: m.t, ic: '🛡️', h: '#/protecciones', x: [...(m.txt || []), ...(m.table || []).flat()].join(' ') }));
  SHIP.groups.forEach((g) => g.rows.forEach(([k, v]) => idx.push({ t: `${k}: ${v}`, ic: '🚢', h: '#/ficha', x: `${g.title} ${k} ${v}` })));
  const notes = store.get('notes', {});
  Object.entries(notes).forEach(([id, n]) => n && SYS[id] && idx.push({ t: `Mis notas: ${SYS[id].name}`, ic: '📝', h: `#/s/${id}?t=notas`, x: n }));
  store.get('log', []).forEach((e) => idx.push({ t: `Registro: ${e.title}`, ic: '📓', h: `#/registro/${e.id}`, x: [e.title, e.equip, e.cause, e.action, e.parts].join(' ') }));
  return idx;
}
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function searchView(q) {
  setTitle('Buscar');
  return `<h2>🔎 Buscar</h2><input type="search" id="q" value="${esc(q)}" placeholder="Ej.: bus-tie, SOC, pitch, 45 s, aislamiento…" autofocus><div id="results" class="list" style="margin-top:10px"></div>`;
}
function runSearch(q) {
  const box = document.getElementById('results'); if (!box) return;
  const terms = norm(q).split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) { box.innerHTML = '<p class="muted">Escribe al menos 2 letras.</p>'; return; }
  INDEX = buildIndex();
  const hits = INDEX.map((e) => {
    const nx = norm(e.t + ' ' + e.x);
    if (!terms.every((t) => nx.includes(t))) return null;
    const score = terms.reduce((a, t) => a + (norm(e.t).includes(t) ? 5 : 1), 0);
    const pos = nx.indexOf(terms[0]); const full = e.t + ' ' + e.x;
    let snip = full.slice(Math.max(0, pos - 50), pos + 110);
    return { e, score, snip };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 60);
  const hl = (s) => { let h = esc(s); terms.forEach((t) => { h = h.replace(new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'), '<mark>$1</mark>'); }); return h; };
  box.innerHTML = hits.length ? hits.map(({ e, snip }) => `<a class="row" href="${e.h}"><span class="ic">${e.ic}</span><span class="tx"><b>${hl(e.t)}</b><small>${hl(snip)}…</small></span></a>`).join('') : '<p class="muted">Sin resultados.</p>';
}

// ---------- Ajustes ----------
function settingsView() {
  setTitle('Ajustes');
  const light = document.documentElement.classList.contains('light');
  return `<h2>⚙️ Ajustes</h2>
    <div class="card"><b>Tema</b><div class="btns"><button class="btn ${!light ? 'primary' : ''}" data-theme="dark">🌙 Oscuro</button><button class="btn ${light ? 'primary' : ''}" data-theme="light">☀️ Claro</button></div></div>
    <div class="card"><b>Respaldo de tus datos</b><p class="muted small">Notas, datos confirmados, checklists, mantenimiento y registro de fallas se guardan solo en este teléfono. Exporta un archivo de respaldo de vez en cuando (y antes de cambiar de teléfono).</p>
      <div class="btns"><button class="btn primary" id="exp">⬇️ Exportar respaldo</button><label class="btn">⬆️ Importar respaldo<input type="file" id="imp" accept="application/json,.json" hidden></label></div></div>
    <div class="card"><b>Imprimir / PDF</b><p class="muted small">En cualquier pantalla usa Compartir → Imprimir del navegador para guardar un PDF.</p></div>
    <div class="card"><b>Sin internet</b><p class="muted small">Después de abrirla una vez con internet, la app funciona totalmente offline. En iPhone: Safari → Compartir → "Agregar a pantalla de inicio".</p><p class="small" id="swstate"></p></div>
    <div class="card"><b>Borrar mis datos</b><div class="btns"><button class="btn danger" id="wipe">Borrar todo</button></div></div>
    <p class="muted small">ECO 10 · Guía ETO · v1.1 · Datos de la especificación HEA ECO 10 Rev. 01 (20/01/2026) y de la guía de estudio del 06/12/2026.</p>`;
}

// ---------- Pruebas y mediciones ----------
function bindFilter(inputId, sel) {
  const f = document.getElementById(inputId);
  if (f) f.addEventListener('input', () => { const t = norm(f.value); document.querySelectorAll(sel).forEach((d) => { d.hidden = t && !norm(d.dataset.ft).includes(t); }); });
}
function testsIndex() {
  setTitle('Pruebas y mediciones');
  return `<h2>🧪 Pruebas y mediciones</h2>
    <p class="muted small">Instructivos paso a paso: herramientas, seguridad, procedimiento, valores de aceptación y registro de tus lecturas. Los valores son típicos: el manual del fabricante y el PMS del barco mandan.</p>
    <div class="note danger small">Antes de cualquier medición sin tensión: <a href="#/prueba/vat">verificar ausencia de tensión (VAT)</a> y <a href="#/check/antes">checklist antes de trabajar</a>.</div>
    <input type="search" id="tfilter" placeholder="Filtrar: megger, PT100, 4–20, diodos, batería…">
    <div id="tlist">${TEST_CATS.map((c) => `<div data-ft="${esc(norm(c.name + ' ' + TESTS.filter((x) => x.cat === c.id).map((x) => x.t + ' ' + x.when).join(' ')))}"><div class="sec-title">${c.icon} ${esc(c.name)}</div><div class="list">${TESTS.filter((x) => x.cat === c.id).map((x) => `<div data-ft="${esc(norm(x.t + ' ' + x.when + ' ' + x.steps.join(' ')))}">${row(`#/prueba/${x.id}`, x.icon, x.t, x.when)}</div>`).join('')}</div></div>`).join('')}</div>`;
}
function testView(id) {
  const x = TEST[id]; if (!x) return notFound();
  setTitle('Prueba');
  const recs = (store.get('meas', {})[id] || []).slice().reverse();
  const cat = TEST_CATS.find((c) => c.id === x.cat);
  return `<h2>${x.icon} ${esc(x.t)}</h2><div class="muted small">${cat ? cat.icon + ' ' + esc(cat.name) : ''}</div>
    <div class="note"><b>Cuándo:</b> ${esc(x.when)}</div>
    ${x.sys.length ? `<div style="margin:6px 0">${x.sys.filter((s) => SYS[s]).map((s) => `<a class="tag" href="#/s/${s}">${SYS[s].icon} ${esc(SYS[s].name.split(' (')[0])}</a>`).join('')}</div>` : ''}
    <h3>🧰 Herramientas</h3>${list(x.tools)}
    ${x.safety.length ? `<h3>🦺 Seguridad</h3><div class="note danger">${list(x.safety)}</div>` : ''}
    <h3>📋 Procedimiento</h3><ol>${x.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
    <h3>✅ Valores de aceptación</h3><div class="card scroll-x"><table class="tbl">${x.accept.map(([a, b]) => `<tr><td>${esc(a)}</td><td><b>${esc(b)}</b></td></tr>`).join('')}</table></div>
    ${x.tips.length ? `<h3>💡 Consejos</h3>${list(x.tips)}` : ''}
    ${(x.dia || []).map((d) => diagramCard(d)).join('')}
    ${x.record.length ? `<h3>📝 Registrar lectura</h3>
      <form id="measform" class="card">
        <div class="two"><div><label class="f">Fecha</label><input type="date" name="date" value="${today()}"></div><div><label class="f">Equipo / tag</label><input type="text" name="equip" placeholder="Ej. DG2, bomba FW 1"></div></div>
        <div class="two">${x.record.map((f, i) => `<div><label class="f">${esc(f)}</label><input type="text" name="v${i}" inputmode="decimal"></div>`).join('')}</div>
        <label class="f">Observaciones</label><input type="text" name="note">
        <div class="btns"><button class="btn primary" type="submit">Guardar lectura</button></div>
      </form>
      ${recs.length ? `<h3>Historial (${recs.length})</h3><div class="card scroll-x"><table class="tbl plain"><tr><th>Fecha</th><th>Equipo</th>${x.record.map((f) => `<th>${esc(f)}</th>`).join('')}<th></th></tr>
        ${recs.map((r) => `<tr><td>${fmtDate(r.date)}</td><td>${esc(r.equip)}</td>${x.record.map((_, i) => `<td>${esc(r.v[i] || '')}</td>`).join('')}<td><button class="iconbtn" style="width:30px;height:30px;font-size:.9rem" data-measdel="${r.id}" aria-label="Borrar">🗑️</button></td></tr>${r.note ? `<tr><td></td><td colspan="${x.record.length + 2}" class="muted small">${esc(r.note)}</td></tr>` : ''}`).join('')}</table></div>` : ''}` : ''}`;
}
function bindTest(id) {
  const form = document.getElementById('measform');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form); const all = store.get('meas', {});
    const rec = { id: Date.now().toString(36), date: fd.get('date'), equip: fd.get('equip').trim(), note: fd.get('note').trim(), v: TEST[id].record.map((_, i) => fd.get('v' + i).trim()) };
    (all[id] = all[id] || []).push(rec); store.set('meas', all); toast('Lectura guardada'); route();
  });
  $app.querySelectorAll('[data-measdel]').forEach((b) => b.addEventListener('click', () => {
    if (!confirm('¿Borrar esta lectura?')) return;
    const all = store.get('meas', {}); all[id] = (all[id] || []).filter((r) => r.id !== b.dataset.measdel); store.set('meas', all); route();
  }));
}

// ---------- Sensores ----------
function sensorsView() {
  setTitle('Sensores');
  return `<h2>🎛️ Sensores e instrumentación</h2>
    <p class="muted small">Qué mide cada sensor, su señal, cómo se conecta, dónde está en el barco, cómo probarlo y sus fallas típicas.</p>
    <div class="btns"><a class="btn" href="#/d/loop420">Lazo 4–20 mA</a><a class="btn" href="#/d/pnpnpn">PNP / NPN</a><a class="btn" href="#/d/pt100w">PT100 2/3/4 hilos</a></div>
    ${SENSORS.map((x) => `<details class="fault" id="sen-${x.id}"><summary class="plain">${x.icon} ${esc(x.t)}</summary><div class="body">
      <table class="tbl"><tr><td>Señal</td><td>${esc(x.signal)}</td></tr><tr><td>Conexión</td><td>${esc(x.wiring)}</td></tr><tr><td>Dónde</td><td>${esc(x.where)}</td></tr><tr><td>Principio</td><td>${esc(x.principle)}</td></tr></table>
      <h4>Fallas típicas</h4>${list(x.faults)}
      <div class="btns">${x.test && TEST[x.test] ? `<a class="btn primary" href="#/prueba/${x.test}">🧪 ${esc(TEST[x.test].t)}</a>` : ''}${x.dia ? `<a class="btn" href="#/d/${x.dia}">📐 Diagrama</a>` : ''}</div>
    </div></details>`).join('')}`;
}

// ---------- Simbología ----------
function symbolsView() {
  setTitle('Simbología');
  const tbl = (rows) => `<div class="card scroll-x"><table class="tbl">${rows.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join('')}</table></div>`;
  return `<h2>🔣 Simbología eléctrica</h2>
    <p class="muted small">Símbolos estilo IEC 60617, los más usados en planos europeos y asiáticos. Cada fabricante tiene su hoja de leyenda al inicio del plano: compárala.</p>
    <div class="tabs">${SYMBOL_GROUPS.map((g, i) => `<button data-jump="sg${i}">${esc(g.t)}</button>`).join('')}<button data-jump="sg-des">Designaciones</button><button data-jump="sg-num">Numeración</button><button data-jump="sg-ansi">Códigos ANSI</button><button data-jump="sg-read">Leer planos</button></div>
    ${SYMBOL_GROUPS.map((g, i) => `<h3 id="sg${i}">${esc(g.t)}</h3><div class="symgrid">${g.items.map(([n, svg, d]) => `<div class="sym">${svg}<b>${esc(n)}</b><small>${esc(d)}</small></div>`).join('')}</div>`).join('')}
    <h3 id="sg-des">Letras de designación (IEC 81346)</h3><p class="muted small">Ej.: -Q1 interruptor, -K3 contactor, -F2 térmico, -M1 motor, -X1:5 borne 5 de la regleta X1.</p>${tbl(DESIGNATIONS)}
    <h3 id="sg-num">Numeración de contactos y bornes</h3>${tbl(NUMBERING)}
    <h3 id="sg-ansi">Códigos de protección ANSI (relés)</h3>${tbl(ANSI)}
    <h3 id="sg-read">Cómo leer un plano eléctrico</h3>${tbl(READING)}
    <div class="btns"><a class="btn" href="#/d/dol">📐 Ejemplo: arranque directo con mando</a></div>`;
}

// ---------- Secciones (motores, protecciones) ----------
function sectionsView(title, icon, secs) {
  setTitle(title);
  return `<h2>${icon} ${esc(title)}</h2>
    ${secs.map((m) => `<div class="card"><h3 style="margin-top:0">${m.icon} ${esc(m.t)}</h3>
      ${m.txt ? list(m.txt) : ''}
      ${m.table ? `<div class="scroll-x"><table class="tbl">${m.table.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join('')}</table></div>` : ''}
      ${m.dia ? diagramCard(m.dia) : ''}</div>`).join('')}
    <div class="btns"><a class="btn" href="#/pruebas">🧪 Pruebas y mediciones</a><a class="btn" href="#/simbolos">🔣 Simbología</a></div>`;
}

function notFound() { setTitle(''); return '<p>No encontrado.</p><a class="btn" href="#/">Inicio</a>'; }

// ---------- Router ----------
function route() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, qs] = raw.split('?');
  const q = new URLSearchParams(qs || '');
  const [a, b] = path.split('/');
  let html;
  switch (a) {
    case '': html = home(); break;
    case 'ficha': html = ficha(); break;
    case 'cat': html = cat(b); break;
    case 's': html = system(b, q.get('t')); break;
    case 'diagramas': html = diagramsView(); break;
    case 'd': html = diagramView(b); break;
    case 'pm': html = pmView(b); break;
    case 'fallas': html = faultsView(); break;
    case 'confirmar': html = confirmView(); break;
    case 'voltajes': html = voltView(); break;
    case 'colores': html = colorsView(); break;
    case 'insp': html = inspView(); break;
    case 'check': html = b ? checkView(b) : checkIndex(); break;
    case 'calc': html = calcView(); break;
    case 'registro': html = b ? logEdit(b, q) : logView(); break;
    case 'vocab': html = vocabView(); break;
    case 'seguridad': html = safetyView(); break;
    case 'estudio': html = studyView(); break;
    case 'pruebas': html = testsIndex(); break;
    case 'prueba': html = testView(b); break;
    case 'sensores': html = sensorsView(q.get('s')); break;
    case 'simbolos': html = symbolsView(); break;
    case 'motores': html = sectionsView('Motores y conexiones', '⚙️', MOTOR_SECTIONS); break;
    case 'protecciones': html = sectionsView('Protecciones y seguridades', '🛡️', PROTECTIONS); break;
    case 'buscar': html = searchView(q.get('q') || ''); break;
    case 'ajustes': html = settingsView(); break;
    default: html = notFound();
  }
  $app.innerHTML = html;
  $back.hidden = a === '';
  bind(a, b, q);
  if (!location.hash.includes('?t=') || a !== 's') window.scrollTo(0, 0);
}

function bind(a, b, q) {
  bindZoom($app);
  $app.querySelectorAll('[data-tab]').forEach((el) => el.addEventListener('click', () => {
    history.replaceState(null, '', `#/s/${b}?t=${el.dataset.tab}`); route();
    const tabs = $app.querySelector('.tabs'); tabs?.querySelector('.on')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }));
  $app.querySelectorAll('[data-jump]').forEach((el) => el.addEventListener('click', () => { const t = document.getElementById(el.dataset.jump); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' }); }));
  $app.querySelectorAll('[data-go]').forEach((el) => el.addEventListener('click', () => { history.replaceState(null, '', el.dataset.go); route(); }));
  $app.querySelectorAll('[data-pm]').forEach((el) => el.addEventListener('change', () => {
    const pm = store.get('pm', {});
    if (el.checked) pm[el.dataset.pm] = today(); else delete pm[el.dataset.pm];
    store.set('pm', pm); toast(el.checked ? 'Marcado como hecho' : 'Desmarcado');
    const y = window.scrollY; route(); window.scrollTo(0, y);
  }));
  const pmr = document.getElementById('pmreset');
  if (pmr) pmr.addEventListener('click', () => {
    if (!confirm('¿Desmarcar todas las tareas de esta frecuencia?')) return;
    const f = FREQ[b] ? b : 'D'; const pm = store.get('pm', {});
    allPm().filter((it) => it.f === f).forEach((it) => delete pm[pmKey(it)]); store.set('pm', pm); route();
  });
  $app.querySelectorAll('[data-conf]').forEach((el) => el.addEventListener('change', () => {
    const c = store.get('confirm', {}); const v = el.value.trim();
    if (v) c[el.dataset.conf] = v; else delete c[el.dataset.conf];
    store.set('confirm', c); toast('Guardado');
    el.previousElementSibling.textContent = el.previousElementSibling.textContent.replace(/^(✅|❓)/, v ? '✅' : '❓');
  }));
  const note = document.getElementById('note');
  if (note) { let t; note.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { const n = store.get('notes', {}); n[b] = note.value; store.set('notes', n); toast('Nota guardada'); }, 600); }); }
  $app.querySelectorAll('[data-chk]').forEach((el) => el.addEventListener('change', () => {
    const [id, i] = el.dataset.chk.split(':'); const st = store.get('checks', {}); st[id] = st[id] || {}; st[id][i] = el.checked; store.set('checks', st);
  }));
  $app.querySelectorAll('[data-chkreset]').forEach((el) => el.addEventListener('click', () => {
    if (!confirm('¿Reiniciar este checklist?')) return; const st = store.get('checks', {}); delete st[el.dataset.chkreset]; store.set('checks', st); route();
  }));
  const ff = document.getElementById('ffilter');
  if (ff) ff.addEventListener('input', () => { const t = norm(ff.value); document.querySelectorAll('#flist [data-ft]').forEach((d) => { d.hidden = t && !norm(d.dataset.ft).includes(t); }); });
  const vf = document.getElementById('vfilter');
  if (vf) vf.addEventListener('input', () => { const t = norm(vf.value); document.querySelectorAll('#vtable [data-v]').forEach((d) => { d.hidden = t && !norm(d.dataset.v).includes(t); }); });
  $app.querySelectorAll('[data-say]').forEach((el) => el.addEventListener('click', (e) => {
    e.preventDefault(); if (!('speechSynthesis' in window)) return toast('Voz no disponible');
    const u = new SpeechSynthesisUtterance(el.dataset.say); u.lang = 'en-GB'; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u);
  }));
  if (a === 'calc') bindCalc();
  if (a === 'prueba') bindTest(b);
  if (a === 'pruebas') bindFilter('tfilter', '#tlist [data-ft]');
  if (a === 'sensores' && q.get('s')) document.getElementById('sen-' + q.get('s'))?.setAttribute('open', '');
  if (a === 'buscar') {
    const qi = document.getElementById('q'); let t;
    qi.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { history.replaceState(null, '', `#/buscar?q=${encodeURIComponent(qi.value)}`); runSearch(qi.value); }, 150); });
    runSearch(qi.value); qi.focus();
  }
  const form = document.getElementById('logform');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form); const log = store.get('log', []);
      const entry = { id: b === 'nuevo' ? Date.now().toString(36) : b, date: fd.get('date'), sys: fd.get('sys'), title: fd.get('title').trim(), equip: fd.get('equip'), cause: fd.get('cause'), action: fd.get('action'), parts: fd.get('parts'), status: fd.get('status'), warranty: fd.get('warranty') === 'on' };
      const i = log.findIndex((x) => x.id === entry.id); if (i >= 0) log[i] = entry; else log.push(entry);
      store.set('log', log); toast('Guardado'); location.hash = '#/registro';
    });
    document.getElementById('logdel')?.addEventListener('click', () => {
      if (!confirm('¿Borrar esta entrada?')) return; store.set('log', store.get('log', []).filter((x) => x.id !== b)); location.hash = '#/registro';
    });
  }
  if (a === 'ajustes') bindSettings();
}

function bindSettings() {
  $app.querySelectorAll('[data-theme]').forEach((el) => el.addEventListener('click', () => {
    const light = el.dataset.theme === 'light';
    document.documentElement.classList.toggle('light', light);
    localStorage.setItem(P + 'theme', light ? 'light' : 'dark');
    document.querySelector('meta[name=theme-color]').content = light ? '#f2f5fa' : '#0a1626';
    route();
  }));
  document.getElementById('exp').addEventListener('click', () => {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(P)) data[k] = localStorage.getItem(k); }
    const blob = new Blob([JSON.stringify({ app: 'eco10-guia-eto', date: new Date().toISOString(), data }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `eco10-respaldo-${today()}.json`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('Respaldo exportado');
  });
  document.getElementById('imp').addEventListener('change', async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text()); if (j.app !== 'eco10-guia-eto' || typeof j.data !== 'object') throw new Error();
      if (!confirm('Esto reemplaza tus datos actuales con los del respaldo. ¿Continuar?')) return;
      Object.entries(j.data).forEach(([k, v]) => { if (k.startsWith(P) && typeof v === 'string') localStorage.setItem(k, v); });
      toast('Respaldo importado'); route();
    } catch { toast('Archivo no válido'); }
  });
  document.getElementById('wipe').addEventListener('click', () => {
    if (!confirm('¿Borrar TODAS tus notas, checklists, registro y datos confirmados?')) return;
    Object.keys(localStorage).filter((k) => k.startsWith(P) && k !== P + 'theme').forEach((k) => localStorage.removeItem(k));
    toast('Datos borrados'); route();
  });
  const sws = document.getElementById('swstate');
  if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistration().then((r) => { sws.textContent = r?.active ? '✅ Lista para usar sin internet.' : '⏳ Preparando modo sin internet…'; });
}

$back.addEventListener('click', () => { if (history.length > 1) history.back(); else location.hash = '#/'; });
window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
