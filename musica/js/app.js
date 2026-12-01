// Canto Pro: router por hash, inicio, progreso y ajustes.

import { h, render, setHeader, toast } from './ui.js';
import { getState, levelInfo, DAILY_GOAL, today, getSetting, setSetting, resetAll } from './store.js';
import { courseRoute, nextLesson } from './modules/course.js';
import { exercisesRoute } from './modules/exercises.js';
import { tunerRoute } from './modules/tuner.js';
import { earRoute } from './modules/ear.js';
import { rangeRoute } from './modules/range.js';
import { ALL_LESSONS } from './data/course.js';
import { EXERCISES } from './data/exercises.js';
import { findVoice } from './data/voices.js';
import { noteName } from './audio.js';

const APP_VERSION = '1.0.0';

const MODULES = [
  { key: 'curso', icon: '📚', title: 'Curso', desc: `${ALL_LESSONS.length} lecciones avanzadas` },
  { key: 'vocalizar', icon: '🎹', title: 'Vocalizaciones', desc: `${EXERCISES.length} ejercicios con corrección` },
  { key: 'monitor', icon: '🎯', title: 'Monitor', desc: 'Afinación y vibrato en vivo' },
  { key: 'oido', icon: '👂', title: 'Oído', desc: 'Intervalos y acordes' },
  { key: 'tesitura', icon: '📏', title: 'Tesitura', desc: 'Extensión y tipo de voz' },
  { key: 'progreso', icon: '📈', title: 'Progreso', desc: 'Estadísticas y ajustes' },
];

const root = document.getElementById('app');
let cleanup = null;

function statsBar() {
  const st = getState();
  const lv = levelInfo(st.xp);
  return h('div', { class: 'stats' },
    h('div', { class: 'stat' }, h('span', {}, '🔥'), h('strong', {}, st.streak), h('small', {}, 'racha')),
    h('div', { class: 'stat' }, h('span', {}, '⭐'), h('strong', {}, st.xp), h('small', {}, 'XP')),
    h('div', { class: 'stat grow' },
      h('small', {}, `Nivel ${lv.index} · ${lv.name}`),
      h('div', { class: 'bar' }, h('i', { class: 'ok', style: `width:${Math.round(lv.pct * 100)}%` })),
      h('small', { class: 'muted' }, lv.next ? `${lv.toNext} XP para ${lv.next}` : 'Nivel máximo'),
    ),
  );
}

function dailyGoal() {
  const xp = getState().days[today()] || 0;
  const pct = Math.min(100, Math.round((xp / DAILY_GOAL) * 100));
  return h('div', { class: 'goal' },
    h('span', {}, pct >= 100 ? '✅ Meta diaria cumplida' : `🎯 Meta diaria: ${xp}/${DAILY_GOAL} XP`),
    h('div', { class: 'bar' }, h('i', { class: pct >= 100 ? 'ok' : 'warn', style: `width:${pct}%` })),
  );
}

function viewHome() {
  setHeader('Canto Pro', null);
  const next = nextLesson();
  const st = getState();
  render(root,
    statsBar(),
    h('a', { class: 'hero', href: next ? `#/curso/${next.id}` : '#/curso' },
      h('span', { class: 'hero-icon' }, '🎙️'),
      h('span', { class: 'hero-text' },
        h('small', {}, next ? `Siguiente lección · ${next.unit.title}` : 'Curso completado'),
        h('strong', {}, next ? next.title : '¡Repasa o haz el examen final!'),
      ),
      h('span', { class: 'hero-go' }, '▶'),
    ),
    dailyGoal(),
    !st.range ? h('a', { class: 'tip', href: '#/tesitura' }, '📏 Empieza midiendo tu tesitura: las vocalizaciones se ajustarán a tu voz.') : null,
    h('nav', { class: 'tiles' },
      ...MODULES.map((m) => h('a', { class: `tile tile-${m.key}`, href: `#/${m.key}` },
        h('span', { class: 'tile-icon' }, m.icon),
        h('strong', {}, m.title),
        h('small', {}, m.desc),
      )),
    ),
    h('p', { class: 'muted small center' }, `Canto Pro v${APP_VERSION} · funciona sin internet`),
  );
}

function viewProgress() {
  setHeader('Progreso y ajustes', '#/');
  const st = getState();
  const lv = levelInfo(st.xp);
  const done = ALL_LESSONS.filter((l) => st.lessons[l.id]?.done).length;
  const v = findVoice(st.voice);
  // Últimos 14 días.
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (13 - i));
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { k, xp: st.days[k] || 0, label: d.getDate() };
  });
  const maxXp = Math.max(DAILY_GOAL, ...days.map((d) => d.xp));
  const byEx = EXERCISES.map((e) => {
    const runs = st.exercises.filter((r) => r.id === e.id);
    return { e, runs, last: runs[runs.length - 1], best: runs.length ? Math.max(...runs.map((r) => r.score)) : null };
  }).filter((x) => x.runs.length);
  const ear = Object.entries(st.ear);
  const earNames = { intervalos: 'Intervalos', acordes: 'Acordes', cantar: 'Cantar intervalos' };

  const seg = (opts, cur, onPick) => h('div', { class: 'seg' }, ...opts.map(([val, label]) => h('button', {
    class: cur === val ? 'on' : '',
    onclick: (e) => { onPick(val); [...e.currentTarget.parentNode.children].forEach((b) => b.classList.remove('on')); e.currentTarget.classList.add('on'); },
  }, label)));

  render(root,
    statsBar(),
    h('section', { class: 'card' },
      h('h3', {}, 'Últimos 14 días'),
      h('div', { class: 'chart' }, ...days.map((d) => h('div', { class: 'col', title: `${d.k}: ${d.xp} XP` },
        h('i', { style: `height:${Math.round((d.xp / maxXp) * 100)}%`, class: d.xp >= DAILY_GOAL ? 'ok' : '' }),
        h('small', {}, d.label),
      ))),
    ),
    h('section', { class: 'card' },
      h('h3', {}, 'Resumen'),
      h('p', {}, `📚 Lecciones: ${done}/${ALL_LESSONS.length}`),
      h('p', {}, `🎓 Examen final: ${st.exam ? `${st.exam.passed ? 'aprobado' : 'no aprobado'} · mejor ${st.exam.best}%` : 'sin intentar'}`),
      h('p', {}, `📏 Tesitura: ${st.range ? `${noteName(st.range.low)} – ${noteName(st.range.high)}` : 'sin medir'}${v ? ` · ${v.name}` : ''}`),
      h('p', {}, `⭐ Nivel ${lv.index} · ${lv.name}`),
    ),
    byEx.length ? h('section', { class: 'card' },
      h('h3', {}, 'Vocalizaciones'),
      ...byEx.map(({ e, runs, last, best }) => h('div', { class: 'rep' },
        h('span', {}, e.icon),
        h('span', { class: 'grow small' }, `${e.name} · ${runs.length}×`),
        h('small', { class: 'muted' }, `último ${last.score}%`),
        h('strong', {}, `${best}%`),
      )),
    ) : null,
    ear.length ? h('section', { class: 'card' },
      h('h3', {}, 'Oído'),
      ...ear.map(([k, r]) => h('p', {}, `${earNames[k] || k}: ${r.ok}/${r.total} (${Math.round((r.ok / r.total) * 100)}%)`)),
    ) : null,
    h('section', { class: 'card' },
      h('h3', {}, '⚙️ Ajustes'),
      h('div', { class: 'field' }, h('span', { class: 'stepper-label' }, 'Nombres de notas'),
        seg([['latin', 'Do Re Mi'], ['en', 'C D E']], getSetting('notation', 'latin'), (val) => setSetting('notation', val))),
      h('div', { class: 'field' }, h('span', { class: 'stepper-label' }, 'Sensibilidad del micrófono'),
        seg([[0.025, 'Baja'], [0.012, 'Normal'], [0.005, 'Alta']], getSetting('micGate', 0.012), (val) => setSetting('micGate', val))),
      h('p', { class: 'muted small' }, 'Sube la sensibilidad si cantas suave o lejos del teléfono; bájala en lugares con ruido.'),
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn', onclick: exportData }, '⬇ Exportar progreso'),
        h('label', { class: 'btn' }, '⬆ Importar', h('input', { type: 'file', accept: 'application/json', hidden: true, onchange: importData })),
      ),
      h('button', { class: 'btn danger', onclick: () => { if (confirm('¿Borrar todo tu progreso en este dispositivo?')) { resetAll(); toast('Progreso borrado'); viewProgress(); } } }, '🗑 Borrar progreso'),
    ),
    h('p', { class: 'muted small center' }, h('a', { href: '../' }, '← Volver a ETO Toolkit')),
  );
}

function exportData() {
  const blob = new Blob([JSON.stringify(getState(), null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `canto-pro-${today()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function importData(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (typeof data.xp !== 'number') throw new Error('formato');
    localStorage.setItem('canto-pro-v1', JSON.stringify(data));
    toast('Progreso importado');
    setTimeout(() => location.reload(), 600);
  } catch {
    toast('Archivo no válido');
  }
}

const ROUTES = {
  '': viewHome,
  curso: courseRoute,
  vocalizar: exercisesRoute,
  monitor: tunerRoute,
  oido: earRoute,
  tesitura: rangeRoute,
  progreso: viewProgress,
};

function route() {
  if (typeof cleanup === 'function') { try { cleanup(); } catch (e) { /* nada */ } }
  cleanup = null;
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const fn = ROUTES[parts[0] || ''] || viewHome;
  window.scrollTo(0, 0);
  cleanup = fn(root, parts) || null;
}

window.addEventListener('hashchange', route);
// Un enlace al mismo hash (p. ej. "Repetir") vuelve a cargar la vista.
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href^="#"]');
  if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
});
route();

if ('serviceWorker' in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    reloading = true;
    location.reload();
  });
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
