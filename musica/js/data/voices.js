// Tipos de voz con extensión típica (MIDI). Do4 = 60. Valores orientativos.
export const VOICES = [
  { id: 'soprano', name: 'Soprano', low: 60, high: 84, pass: [63, 78] },
  { id: 'mezzo', name: 'Mezzosoprano', low: 57, high: 81, pass: [64, 76] },
  { id: 'contralto', name: 'Contralto', low: 53, high: 77, pass: [67, 74] },
  { id: 'tenor', name: 'Tenor', low: 48, high: 72, pass: [62, 67] },
  { id: 'baritono', name: 'Barítono', low: 45, high: 69, pass: [59, 64] },
  { id: 'bajo', name: 'Bajo', low: 40, high: 64, pass: [57, 62] },
];
export const findVoice = (id) => VOICES.find((v) => v.id === id);

// Tipo de voz cuya extensión típica coincide mejor con la medida.
export function guessVoice(low, high) {
  let best = null;
  let bestScore = -Infinity;
  for (const v of VOICES) {
    const overlap = Math.min(high, v.high) - Math.max(low, v.low);
    const centerDiff = Math.abs((low + high) / 2 - (v.low + v.high) / 2);
    const score = overlap - centerDiff * 0.8;
    if (score > bestScore) { bestScore = score; best = v; }
  }
  return best;
}
