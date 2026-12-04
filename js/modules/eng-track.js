// Modalidad de la app de inglés: 🌎 general o ⚓ marítimo (mismos niveles A1–C1, contenido distinto).
// Se guarda en este dispositivo y la comparten las habilidades y los ensayos.

const KEY = 'eto-essay-track';

export const TRACK_INFO = {
  general: { icon: '🌎', label: 'Inglés general', short: 'General' },
  maritime: { icon: '⚓', label: 'Inglés marítimo', short: 'Marítimo' },
};

export function getTrack() {
  try { return localStorage.getItem(KEY) === 'maritime' ? 'maritime' : 'general'; } catch (_) { return 'general'; }
}
export function setTrack(t) {
  try { localStorage.setItem(KEY, t === 'maritime' ? 'maritime' : 'general'); } catch (_) { /* sin almacenamiento */ }
}
export function trackChosen() {
  try { return localStorage.getItem(KEY) != null; } catch (_) { return true; }
}
export const trackTag = () => `${TRACK_INFO[getTrack()].icon} ${TRACK_INFO[getTrack()].short}`;
