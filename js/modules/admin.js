// 💡 Recomendaciones para mejorar la app: sección privada, solo visible para la cuenta del dueño.
// El estado de cada idea y tus notas se guardan en tu progreso (users/{uid}), que solo tú puedes leer.

import { ADMIN_USERS_SHA256 } from '../cloud-config.js';
import { getSession } from '../cloud.js';
import { getSetting, setSetting } from '../db.js';
import { h, toast, setHeader } from '../ui.js';

const RECS = [
  { id: 'feedback', area: 'Usuarios', effort: 'Media', title: 'Buzón de sugerencias de los usuarios', why: 'Que cualquier persona con cuenta pueda enviar una idea o reportar un error desde ⚙️, y que te llegue aquí. Necesita una colección nueva en Firebase que solo tú puedas leer.' },
  { id: 'reset', area: 'Cuentas', effort: 'Media', title: 'Recuperar la cuenta si se olvida la contraseña', why: 'Hoy las cuentas son usuario + contraseña sin correo: si alguien la olvida, pierde su progreso en la nube. Opción: agregar un correo opcional para restablecerla.' },
  { id: 'remind', area: 'Hábito', effort: 'Media', title: 'Recordatorio diario para no perder la racha', why: 'Una notificación a la hora que elija cada persona. En Android funciona bien; en iPhone solo con la app instalada en la pantalla de inicio (iOS 16.4 o superior).' },
  { id: 'gram-m', area: 'Inglés', effort: 'Alta', title: 'Gramática con ejemplos marítimos', why: 'Los tiempos verbales, verbos y exámenes son iguales en las dos modalidades. Se podrían añadir ejercicios con frases de a bordo cuando se elige ⚓ marítimo.' },
  { id: 'more', area: 'Inglés', effort: 'Media', title: 'Más contenido por nivel', why: 'Pasar de 2 a 4 lecturas por nivel y de 12 a 20 frases de dictado, para que las rondas se repitan menos.' },
  { id: 'stats', area: 'Progreso', effort: 'Media', title: 'Gráfica de progreso semanal', why: 'Ver XP, tiempo de uso y resultados por habilidad (listening, speaking, reading, escritura) semana a semana, para saber qué practicar.' },
  { id: 'badges', area: 'Motivación', effort: 'Baja', title: 'Logros e insignias', why: 'Insignias por rachas, primer C1, 100 palabras aprendidas, 10 ensayos… Dan motivación extra y se pueden mostrar en el ranking.' },
  { id: 'weekly', area: 'Ranking', effort: 'Media', title: 'Ranking semanal', why: 'Además del total, un top 10 de la semana: así los usuarios nuevos también pueden llegar arriba.' },
  { id: 'ai-essay', area: 'Inglés', effort: 'Alta', title: 'Corrección de ensayos con IA', why: 'La corrección actual es automática y sin internet. Con IA sería más completa, pero necesita un servidor y tiene costo por uso; se podría limitar a unos ensayos al mes.' },
  { id: 'pdf', area: 'Carrera', effort: 'Baja', title: 'Certificado de progreso en PDF', why: 'Un resumen descargable con nivel de inglés, exámenes aprobados y horas de práctica, útil para entrevistas.' },
  { id: 'tests', area: 'Calidad', effort: 'Media', title: 'Pruebas automáticas antes de publicar', why: 'Que GitHub pruebe la app en un teléfono simulado antes de cada publicación, para que ningún cambio rompa algo sin que se note.' },
  { id: 'share', area: 'Usuarios', effort: 'Baja', title: 'Botón para compartir la app', why: 'Un botón que comparta el enlace por WhatsApp con un mensaje listo, para que crezca el número de usuarios.' },
];

const STATUS = [
  ['pending', '⏳ Pendiente'],
  ['doing', '🔨 En progreso'],
  ['done', '✅ Hecha'],
  ['no', '❌ Descartada'],
];

let adminCache = { user: null, ok: false };

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// ¿La cuenta iniciada es la del dueño de la app?
export async function isAdmin() {
  const s = getSession();
  if (!s?.username || !ADMIN_USERS_SHA256.length || !crypto?.subtle) return false;
  const user = s.username.trim().toLowerCase();
  if (adminCache.user !== user) adminCache = { user, ok: ADMIN_USERS_SHA256.includes(await sha256(user)) };
  return adminCache.ok;
}

async function getRecs() {
  return { status: {}, notes: {}, custom: [], ...(await getSetting('adminRecs', {})) };
}

export async function pendingCount() {
  const r = await getRecs();
  const all = [...RECS, ...r.custom];
  return all.filter((x) => !['done', 'no'].includes(r.status[x.id] || 'pending')).length;
}

// Enlace al final del inicio (solo lo ve el dueño).
export function adminHomeLink() {
  const slot = h('div', {});
  isAdmin().then(async (ok) => {
    if (!ok) return;
    const n = await pendingCount();
    slot.replaceChildren(h('section', { class: 'card admin-card' },
      h('p', { class: 'muted small' }, '🔒 Solo tú ves esta sección'),
      h('a', { class: 'term-row', href: '#/mejoras' },
        h('span', { class: 'term-main' }, h('strong', {}, '💡 Recomendaciones para mejorar la app'), h('span', { class: 'muted' }, `${n} pendiente${n === 1 ? '' : 's'}`)),
        h('span', {}, '›'))));
  }).catch(() => {});
  return slot;
}

export async function adminRoute(root) {
  if (!(await isAdmin())) { location.hash = '#/'; return; }
  setHeader('Recomendaciones', '#/', '🔒 Solo tú');
  const r = await getRecs();
  const save = () => setSetting('adminRecs', r);
  let filter = 'open';

  const list = h('div', {});
  const itemCard = (rec) => {
    const st = r.status[rec.id] || 'pending';
    const note = h('textarea', { class: 'input admin-note', rows: 2, placeholder: 'Tus notas…' }, r.notes[rec.id] || '');
    note.value = r.notes[rec.id] || '';
    note.onchange = () => { if (note.value.trim()) r.notes[rec.id] = note.value.trim(); else delete r.notes[rec.id]; save(); toast('Nota guardada'); };
    return h('section', { class: `card admin-rec st-${st}` },
      h('div', { class: 'admin-rec-head' },
        h('strong', {}, rec.title),
        rec.area ? h('span', { class: 'tag' }, rec.area) : null,
        rec.effort ? h('span', { class: 'tag' }, `Esfuerzo: ${rec.effort}`) : null),
      rec.why ? h('p', { class: 'small' }, rec.why) : null,
      h('div', { class: 'chips wrap' }, ...STATUS.map(([k, label]) => h('button', {
        class: `chip ${st === k ? 'active' : ''}`,
        onclick: () => { r.status[rec.id] = k; save(); render(); },
      }, label))),
      note,
      rec.custom ? h('button', { class: 'link danger-link', onclick: () => {
        if (!confirm('¿Borrar esta idea?')) return;
        r.custom = r.custom.filter((c) => c.id !== rec.id); delete r.status[rec.id]; delete r.notes[rec.id]; save(); render();
      } }, '🗑 Borrar idea') : null);
  };
  const render = () => {
    const all = [...r.custom.map((c) => ({ ...c, custom: true, area: 'Tu idea' })), ...RECS];
    const open = (x) => !['done', 'no'].includes(r.status[x.id] || 'pending');
    const shown = all.filter((x) => (filter === 'open' ? open(x) : !open(x)));
    list.replaceChildren(
      h('div', { class: 'segmented admin-filter' },
        h('button', { class: filter === 'open' ? 'active' : '', onclick: () => { filter = 'open'; render(); } }, `Por hacer (${all.filter(open).length})`),
        h('button', { class: filter === 'closed' ? 'active' : '', onclick: () => { filter = 'closed'; render(); } }, `Cerradas (${all.filter((x) => !open(x)).length})`)),
      ...(shown.length ? shown.map(itemCard) : [h('p', { class: 'muted center' }, filter === 'open' ? '¡Todo hecho!' : 'Aún no has cerrado ninguna.')]),
    );
  };

  const newIdea = h('input', { class: 'input', type: 'text', placeholder: 'Escribe una idea nueva…', maxlength: 120 });
  const add = () => {
    const title = newIdea.value.trim();
    if (!title) return;
    r.custom.unshift({ id: `c${Date.now()}`, title, at: Date.now() });
    newIdea.value = ''; save(); filter = 'open'; render(); toast('Idea agregada');
  };
  newIdea.onkeydown = (e) => { if (e.key === 'Enter') add(); };

  root.replaceChildren(
    h('section', { class: 'card' },
      h('p', {}, 'Ideas para mejorar ETO Toolkit. Marca cada una como pendiente, en progreso, hecha o descartada, y escribe tus notas. Para hacer una, pídemela por su nombre.'),
      h('p', { class: 'muted small' }, 'Esta sección no aparece en la app de los demás usuarios. Tus estados y notas se guardan en tu cuenta.')),
    h('div', { class: 'admin-add' }, newIdea, h('button', { class: 'btn btn-primary', onclick: add }, '＋')),
    list,
  );
  render();
}
