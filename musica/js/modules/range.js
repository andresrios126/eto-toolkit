// Test de tesitura: nota más grave y más aguda sostenidas → tipo de voz orientativo.

import { h, render, setHeader, toast, micError } from '../ui.js';
import { startPitch, noteName, noteBoth } from '../audio.js';
import { getState, update, addXP } from '../store.js';
import { VOICES, guessVoice, findVoice } from '../data/voices.js';

export function rangeRoute(root) {
  setHeader('Tesitura y tipo de voz', '#/');
  const st = getState();
  let low = st.range?.low ?? null;
  let high = st.range?.high ?? null;
  let stop = null;
  let stable = { m: null, since: 0 };

  const lowEl = h('strong', {}, low != null ? noteName(low) : '—');
  const highEl = h('strong', {}, high != null ? noteName(high) : '—');
  const live = h('div', { class: 'tuner-note small-note' }, '—');
  const kb = h('div', { class: 'keyboard' });
  const result = h('div', {});
  const btn = h('button', { class: 'btn primary big', onclick: toggle }, '🎤 Medir mi extensión');

  function onPitch(p) {
    if (p.midi == null) { live.textContent = '—'; stable.m = null; return; }
    const m = Math.round(p.midi);
    live.textContent = noteName(m);
    if (stable.m !== m) { stable = { m, since: p.t }; return; }
    // Solo cuenta si la nota se sostiene 0,5 s (evita ruidos y quiebres).
    if (p.t - stable.since >= 0.5) {
      if (low == null || m < low) { low = m; lowEl.textContent = noteName(m); drawKb(); }
      if (high == null || m > high) { high = m; highEl.textContent = noteName(m); drawKb(); }
    }
  }

  async function toggle() {
    if (stop) return finish();
    low = null; high = null;
    lowEl.textContent = '—'; highEl.textContent = '—';
    try {
      stop = await startPitch(onPitch);
      btn.textContent = '✔ Terminar';
      render(result, h('p', { class: 'muted' }, 'Canta un glissando desde tu nota más grave cómoda hasta la más aguda cómoda (en "u" o "a"). Sostén unos instantes los extremos.'));
    } catch (err) { toast(micError(err)); }
  }

  function finish() {
    stop?.(); stop = null;
    btn.textContent = '🎤 Medir de nuevo';
    if (low == null || high == null || high - low < 7) {
      render(result, h('p', { class: 'tone-warn' }, 'No se detectó suficiente extensión. Inténtalo de nuevo más cerca del micrófono.'));
      return;
    }
    const v = guessVoice(low, high);
    update((s) => { s.range = { low, high, at: Date.now() }; s.voice = v.id; });
    addXP(10);
    showResult();
  }

  function showResult() {
    const s = getState();
    if (!s.range) return;
    const v = findVoice(s.voice);
    const span = s.range.high - s.range.low;
    render(result,
      h('section', { class: 'card' },
        h('p', {}, `Extensión: ${noteBoth(s.range.low)} → ${noteBoth(s.range.high)} · ${span} semitonos (${(span / 12).toFixed(1)} octavas).`),
        h('p', {}, 'Tipo de voz orientativo: ', h('strong', {}, v.name), `. Passaggi aproximados: ${noteName(v.pass[0])} y ${noteName(v.pass[1])}.`),
        h('p', { class: 'muted small' }, 'La clasificación real depende del timbre, la tesitura cómoda y los passaggi, no solo de la extensión. Confírmala con tu profesor.'),
        h('p', { class: 'small' }, 'Las vocalizaciones usarán esta extensión. Puedes elegir otro tipo de voz:'),
        h('div', { class: 'seg wrap' }, ...VOICES.map((vv) => h('button', {
          class: vv.id === s.voice ? 'on' : '',
          onclick: () => { update((x) => { x.voice = vv.id; }); showResult(); toast(`Tipo de voz: ${vv.name}`); },
        }, vv.name))),
      ),
    );
  }

  function drawKb() {
    const from = 36, to = 88;
    const black = [1, 3, 6, 8, 10];
    const s = getState();
    const v = findVoice(s.voice);
    render(kb, ...Array.from({ length: to - from + 1 }, (_, i) => {
      const m = from + i;
      const inRange = low != null && high != null && m >= low && m <= high;
      const typical = v && m >= v.low && m <= v.high;
      return h('span', {
        class: `key ${black.includes(m % 12) ? 'black' : 'white'} ${inRange ? 'in' : ''} ${typical ? 'typ' : ''}`,
        title: noteName(m),
      }, m % 12 === 0 ? noteName(m) : '');
    }));
  }

  render(root,
    h('section', { class: 'card center' },
      live,
      h('div', { class: 'range-row' }, h('div', {}, h('small', { class: 'muted' }, 'Más grave'), lowEl), h('div', {}, h('small', { class: 'muted' }, 'Más aguda'), highEl)),
    ),
    kb,
    h('p', { class: 'muted small' }, 'En el teclado: verde = tu extensión medida · subrayado = extensión típica del tipo de voz elegido.'),
    btn,
    result,
  );
  drawKb();
  showResult();
  return () => { stop?.(); };
}
