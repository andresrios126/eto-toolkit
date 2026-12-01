// Vocalizaciones. Cada nota: [semitonos sobre la tónica (null = silencio), tiempos, opciones].
// opciones: { to: semitono final (glissando), stacc: true (nota corta) }.

const seq = (arr, beat, lastBeats) => arr.map((s, i) => [s, i === arr.length - 1 ? lastBeats : beat]);

export const EXERCISES = [
  {
    id: 'escala5', icon: '🪜', name: 'Escala de 5 notas', vowel: 'Labios vibrantes, "i" o "a"',
    desc: 'Calentamiento básico de 1 a 5 y vuelta. Ideal para trabajar vocales y resonancia.',
    bpm: 100, notes: seq([0, 2, 4, 5, 7, 5, 4, 2, 0], 1, 2),
  },
  {
    id: 'arpegio', icon: '🔺', name: 'Arpegio 1-3-5-8', vowel: '"a" con aggiustamento arriba',
    desc: 'Arpegio mayor de octava. Cruza el passaggio: trabaja la modificación de vocal.',
    bpm: 90, notes: seq([0, 4, 7, 12, 7, 4, 0], 1, 2),
  },
  {
    id: 'arpegio-menor', icon: '🔻', name: 'Arpegio menor 1-♭3-5-8-10', vowel: '"o" / "u"',
    desc: 'Arpegio menor que llega a la décima. Extensión y homogeneidad.',
    bpm: 84, notes: seq([0, 3, 7, 12, 15, 12, 7, 3, 0], 1, 2),
  },
  {
    id: 'escala9', icon: '🎼', name: 'Escala de novena (legato)', vowel: '"a" en chiaroscuro',
    desc: 'Escala mayor de 1 a 9 y vuelta en corcheas. Legato y paso por el passaggio.',
    bpm: 84, notes: seq([0, 2, 4, 5, 7, 9, 11, 12, 14, 12, 11, 9, 7, 5, 4, 2, 0], 0.5, 2),
  },
  {
    id: 'rossini', icon: '⚡', name: 'Escala rossiniana (agilidad)', vowel: '"a" ligera',
    desc: 'Arpegio + escala descendente de novena en semicorcheas. Coloratura y precisión.',
    bpm: 72, notes: [...seq([0, 4, 7, 12], 0.5, 0.5), ...seq([14, 12, 11, 9, 7, 5, 4, 2, 0], 0.25, 2)],
  },
  {
    id: 'octavas', icon: '🏓', name: 'Octavas en staccato', vowel: '"a" o "i" con ataque coordinado',
    desc: 'Saltos de octava cortos y separados. Ataque limpio y apoyo activo.',
    bpm: 96, notes: [[0, 0.5, { stacc: true }], [null, 0.5], [12, 0.5, { stacc: true }], [null, 0.5], [0, 0.5, { stacc: true }], [null, 0.5], [12, 0.5, { stacc: true }], [null, 0.5], [7, 0.5, { stacc: true }], [null, 0.5], [4, 0.5, { stacc: true }], [null, 0.5], [0, 1.5]],
  },
  {
    id: 'messa', icon: '🌊', name: 'Messa di voce', vowel: '"a" u "o"', analyze: true,
    desc: 'Nota larga pp → ff → pp. La app mide estabilidad y analiza tu vibrato.',
    bpm: 60, notes: [[0, 8]],
  },
  {
    id: 'trino', icon: '〰️', name: 'Preparación de trino', vowel: '"a"',
    desc: 'Alternancia de tono que acelera: corcheas → tresillos → semicorcheas.',
    bpm: 72, notes: [...seq([0, 2, 0, 2], 0.5, 0.5), ...seq([0, 2, 0, 2, 0, 2], 1 / 3, 1 / 3), ...seq([0, 2, 0, 2, 0, 2, 0, 2], 0.25, 0.25), [0, 2]],
  },
  {
    id: 'sirena', icon: '🚨', name: 'Sirena de octava', vowel: 'Pajita, labios o "u"',
    desc: 'Glissando continuo de octava ida y vuelta. Une los registros sin quiebres.',
    bpm: 60, notes: [[0, 3, { to: 12 }], [12, 1], [12, 3, { to: 0 }], [0, 1]],
  },
  {
    id: 'intervalos', icon: '🎯', name: 'Saltos de intervalos', vowel: '"la"',
    desc: 'Tónica → 3ª, 5ª, 6ª y 8ª. Afinación precisa de cada salto en legato.',
    bpm: 80, notes: seq([0, 4, 0, 7, 0, 9, 0, 12, 0], 1, 2),
  },
  {
    id: 'pentatonica', icon: '🎷', name: 'Run pentatónico (pop/R&B)', vowel: '"ah" / "yeah"',
    desc: 'Pentatónica menor ida y vuelta en corcheas: base de riffs y runs.',
    bpm: 80, notes: seq([0, 3, 5, 7, 10, 12, 10, 7, 5, 3, 0], 0.5, 2),
  },
];

export const findExercise = (id) => EXERCISES.find((e) => e.id === id);

// Datos derivados: duración total en tiempos, semitono mínimo y máximo.
export function patternInfo(ex) {
  let beats = 0, min = Infinity, max = -Infinity;
  for (const [s, d, o] of ex.notes) {
    beats += d;
    if (s == null) continue;
    min = Math.min(min, s, o?.to ?? s);
    max = Math.max(max, s, o?.to ?? s);
  }
  return { beats, min, max };
}

// Semitono objetivo en el tiempo b (en tiempos desde el inicio) o null.
export function targetAt(ex, b) {
  let t = 0;
  for (const [s, d, o] of ex.notes) {
    if (b < t + d) {
      if (s == null) return null;
      if (o?.stacc && b - t > d * 0.8) return null;
      if (o?.to != null) return s + ((o.to - s) * (b - t)) / d;
      return s;
    }
    t += d;
  }
  return null;
}

// Inicio (en tiempos) de la nota que suena en b, para ignorar el ataque.
export function noteStartAt(ex, b) {
  let t = 0;
  for (const [, d] of ex.notes) {
    if (b < t + d) return t;
    t += d;
  }
  return t;
}
