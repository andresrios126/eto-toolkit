// Progreso guardado en este dispositivo (localStorage). Todo envuelto en try/catch:
// en modo privado o con datos bloqueados la app sigue funcionando, sin guardar.

const KEY = 'canto-pro-v1';

const DEFAULT = {
  xp: 0,
  streak: 0,
  lastDay: null,
  days: {},          // 'AAAA-MM-DD' → XP de ese día
  lessons: {},       // id → { best, done, at }
  exercises: [],     // [{ id, score, dev, at }] (últimos 200)
  ear: {},           // modo → { ok, total }
  range: null,       // { low, high, at }
  voice: null,       // 'soprano' | 'mezzo' | ...
  exam: null,        // { best, passed, at }
  settings: {},
};

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...structuredClone(DEFAULT), ...JSON.parse(raw) };
  } catch (e) { /* sin almacenamiento */ }
  return structuredClone(DEFAULT);
}

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* sin almacenamiento */ }
}

export const getState = () => state;

export function update(fn) {
  fn(state);
  save();
}

export function getSetting(k, def) {
  const v = state.settings?.[k];
  return v === undefined ? def : v;
}
export function setSetting(k, v) {
  update((s) => { s.settings[k] = v; });
}

export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function addXP(n) {
  if (!n) return;
  update((s) => {
    const t = today();
    if (s.lastDay !== t) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      const yd = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
      s.streak = s.lastDay === yd ? s.streak + 1 : 1;
      s.lastDay = t;
    }
    s.xp += n;
    s.days[t] = (s.days[t] || 0) + n;
  });
}

export const DAILY_GOAL = 60;

export const LEVELS = [
  { xp: 0, name: 'Calentando' },
  { xp: 150, name: 'Afinado' },
  { xp: 400, name: 'Corista' },
  { xp: 800, name: 'Solista' },
  { xp: 1400, name: 'Protagonista' },
  { xp: 2200, name: 'Estelar' },
  { xp: 3500, name: 'Maestría' },
];

export function levelInfo(xp) {
  let i = 0;
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].xp) i++;
  const cur = LEVELS[i];
  const next = LEVELS[i + 1];
  return {
    index: i + 1,
    name: cur.name,
    next: next?.name,
    pct: next ? (xp - cur.xp) / (next.xp - cur.xp) : 1,
    toNext: next ? next.xp - xp : 0,
  };
}

export function resetAll() {
  state = structuredClone(DEFAULT);
  save();
}
