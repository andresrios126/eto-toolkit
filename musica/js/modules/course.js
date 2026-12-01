// Curso: unidades → lección (teoría, puntos clave, práctica) → cuestionario. Examen final.

import { h, render, setHeader, shuffle } from '../ui.js';
import { UNITS, ALL_LESSONS, findLesson } from '../data/course.js';
import { findExercise } from '../data/exercises.js';
import { getState, update, addXP } from '../store.js';

export function nextLesson() {
  const done = getState().lessons;
  return ALL_LESSONS.find((l) => !done[l.id]?.done) || null;
}

export function courseRoute(root, parts) {
  if (parts[1] === 'examen') return examView(root);
  if (parts[1] && parts[2] === 'quiz') return quizView(root, parts[1]);
  if (parts[1]) return lessonView(root, parts[1]);
  setHeader('Curso', '#/');
  const st = getState();
  const doneCount = ALL_LESSONS.filter((l) => st.lessons[l.id]?.done).length;
  render(root,
    h('div', { class: 'progress-line' },
      h('span', {}, `${doneCount} / ${ALL_LESSONS.length} lecciones`),
      h('div', { class: 'bar' }, h('i', { class: 'ok', style: `width:${(doneCount / ALL_LESSONS.length) * 100}%` })),
    ),
    ...UNITS.map((u, ui) => h('section', { class: 'unit' },
      h('h2', {}, h('span', { class: 'unit-icon' }, u.icon), `Unidad ${ui + 1} · ${u.title}`),
      h('div', { class: 'list' }, ...u.lessons.map((l) => {
        const r = st.lessons[l.id];
        return h('a', { class: 'row', href: `#/curso/${l.id}` },
          h('span', { class: `check ${r?.done ? 'on' : ''}` }, r?.done ? '✓' : ''),
          h('span', { class: 'row-text' }, h('strong', {}, l.title), r ? h('small', {}, `Mejor: ${r.best}/${l.quiz.length}`) : h('small', {}, `${l.quiz.length} preguntas`)),
          h('span', { class: 'chev' }, '›'),
        );
      })),
    )),
    h('a', { class: `hero ${doneCount < 12 ? 'locked' : ''}`, href: doneCount >= 12 ? '#/curso/examen' : null },
      h('span', { class: 'hero-icon' }, '🎓'),
      h('span', { class: 'hero-text' },
        h('small', {}, doneCount >= 12 ? (st.exam?.passed ? `Aprobado · mejor ${st.exam.best}%` : 'Examen final') : 'Completa 12 lecciones para desbloquear'),
        h('strong', {}, 'Examen de canto avanzado'),
      ),
      h('span', { class: 'hero-go' }, doneCount >= 12 ? '▶' : '🔒'),
    ),
  );
}

function lessonView(root, id) {
  const l = findLesson(id);
  if (!l) { location.hash = '#/curso'; return; }
  setHeader(l.title, '#/curso');
  const ex = l.practice && findExercise(l.practice.ex);
  render(root,
    h('p', { class: 'muted small' }, `${l.unit.icon} ${l.unit.title}`),
    h('article', { class: 'card lesson' }, ...l.body.map((p) => h('p', {}, p))),
    h('section', { class: 'card keys' },
      h('h3', {}, '🔑 Puntos clave'),
      h('ul', {}, ...l.keys.map((k) => h('li', {}, k))),
    ),
    ex ? h('a', { class: 'row practice', href: `#/vocalizar/${ex.id}` },
      h('span', { class: 'row-icon' }, ex.icon),
      h('span', { class: 'row-text' }, h('strong', {}, `Practica: ${ex.name}`), h('small', {}, l.practice.text)),
      h('span', { class: 'chev' }, '›'),
    ) : null,
    h('a', { class: 'btn primary big', href: `#/curso/${l.id}/quiz` }, '✏️ Hacer el cuestionario'),
  );
}

// Cuestionario genérico. onDone(correctas, total, errores).
function runQuiz(root, questions, { title, back, onDone, showFeedback = true }) {
  let i = 0;
  let correct = 0;
  const wrong = [];
  const step = () => {
    if (i >= questions.length) return onDone(correct, questions.length, wrong);
    const q = questions[i];
    const order = shuffle(q.o.map((text, idx) => ({ text, idx })));
    let answered = false;
    const next = h('button', { class: 'btn primary', hidden: true, onclick: () => { i++; step(); } }, i + 1 < questions.length ? 'Siguiente ▶' : 'Ver resultado');
    const opts = order.map((o) => h('button', {
      class: 'answer wide',
      onclick: (e) => {
        if (answered) return;
        answered = true;
        const good = o.idx === q.a;
        if (good) correct++; else wrong.push(q);
        if (showFeedback) {
          e.currentTarget.classList.add(good ? 'good' : 'bad');
          if (!good) opts[order.findIndex((x) => x.idx === q.a)].classList.add('good');
          next.hidden = false;
        } else { i++; step(); }
      },
    }, o.text));
    setHeader(title, back);
    render(root,
      h('div', { class: 'quiz-top' }, h('span', { class: 'muted small' }, `${i + 1} / ${questions.length}`), h('div', { class: 'bar' }, h('i', { class: 'ok', style: `width:${(i / questions.length) * 100}%` }))),
      h('h2', { class: 'question' }, q.q),
      h('div', { class: 'answers' }, ...opts),
      next,
    );
  };
  step();
}

function quizView(root, id) {
  const l = findLesson(id);
  if (!l) { location.hash = '#/curso'; return; }
  runQuiz(root, shuffle(l.quiz), {
    title: l.title,
    back: `#/curso/${l.id}`,
    onDone: (ok, total, wrong) => {
      const prev = getState().lessons[l.id];
      const passed = ok >= Math.ceil(total * 0.75);
      let xp = 0;
      if (passed && !prev?.done) xp = 20 + (ok === total ? 10 : 0);
      else if (passed) xp = 5;
      addXP(xp);
      update((s) => {
        s.lessons[l.id] = { best: Math.max(prev?.best || 0, ok), done: Boolean(prev?.done || passed), at: Date.now() };
      });
      const next = ALL_LESSONS[ALL_LESSONS.findIndex((x) => x.id === l.id) + 1];
      render(root,
        h('section', { class: 'card center' },
          h('div', { class: 'big-score' }, `${ok}/${total}`),
          h('p', {}, passed ? (ok === total ? '¡Perfecto! 🌟' : '¡Lección superada! ✅') : 'Necesitas 3 de 4 para superarla. Repasa la teoría.'),
          xp ? h('p', { class: 'muted' }, `+${xp} XP`) : null,
        ),
        wrong.length ? h('section', { class: 'card' }, h('h3', {}, 'Repasa'), ...wrong.map((q) => h('p', { class: 'small' }, h('strong', {}, q.q), h('br'), `✔ ${q.o[q.a]}`))) : null,
        h('div', { class: 'btn-row' },
          h('a', { class: 'btn', href: `#/curso/${l.id}/quiz` }, '↻ Repetir'),
          passed && next ? h('a', { class: 'btn primary', href: `#/curso/${next.id}` }, 'Siguiente lección ▶') : h('a', { class: 'btn primary', href: `#/curso/${l.id}` }, 'Ver teoría'),
        ),
      );
    },
  });
}

function examView(root) {
  const pool = ALL_LESSONS.flatMap((l) => l.quiz.map((q) => ({ ...q, lesson: l })));
  const questions = shuffle(pool).slice(0, 20);
  runQuiz(root, questions, {
    title: 'Examen final',
    back: '#/curso',
    showFeedback: false,
    onDone: (ok, total, wrong) => {
      const pct = Math.round((ok / total) * 100);
      const passed = pct >= 80;
      const prev = getState().exam;
      if (passed && !prev?.passed) addXP(100);
      update((s) => { s.exam = { best: Math.max(prev?.best || 0, pct), passed: Boolean(prev?.passed || passed), at: Date.now() }; });
      const toReview = [...new Map(wrong.map((q) => [q.lesson.id, q.lesson])).values()];
      render(root,
        h('section', { class: 'card center' },
          h('div', { class: 'big-score' }, `${pct}%`),
          h('p', {}, passed ? '🎓 ¡Examen aprobado!' : 'Se aprueba con 80 %. ¡Sigue estudiando!'),
          passed && !prev?.passed ? h('p', { class: 'muted' }, '+100 XP') : null,
        ),
        toReview.length ? h('section', { class: 'card' }, h('h3', {}, 'Lecciones para repasar'),
          h('div', { class: 'list' }, ...toReview.map((l) => h('a', { class: 'row', href: `#/curso/${l.id}` }, h('span', { class: 'row-icon' }, l.unit.icon), h('span', { class: 'row-text' }, h('strong', {}, l.title)), h('span', { class: 'chev' }, '›'))))) : null,
        wrong.length ? h('section', { class: 'card' }, h('h3', {}, 'Tus errores'), ...wrong.map((q) => h('p', { class: 'small' }, h('strong', {}, q.q), h('br'), `✔ ${q.o[q.a]}`))) : null,
        h('a', { class: 'btn primary big', href: '#/curso/examen' }, '↻ Volver a tomarlo'),
      );
    },
  });
}
