// The checks shared by Quiz of the Year and Quiz of the Month (check-year, check-month, build-month):
//   - every question has a date, a clue, an answer, a Wikipedia page and its opening
//   - no clue gives its answer away (none of its accepted forms appears in the clue)
//   - no answer is accepted for two questions, and each answer is accepted for its own
//   - the questions run in date order, and no two have the same answer

import { isRight, prepareAll } from '../js/shared/news-match.js';
import { simplify } from '../js/shared/names.js';
import { normalise } from '../js/shared/text.js';

const words = s => ` ${normalise(s)} `;

/** The problems with one question on its own: what's missing, and forms its clue gives away. */
export function questionProblems(q, name = q.answer) {
  const problems = [];
  if (!/^\d{4}-\d{2}(-\d{2})?$/.test(q.d || '')) problems.push(`${name}: date should be YYYY-MM or YYYY-MM-DD`);
  for (const key of ['q', 'answer', 'page', 's']) if (!q[key]?.trim()) problems.push(`${name}: no ${key}`);
  if (!Array.isArray(q.also)) problems.push(`${name}: also should be a list`);
  for (const form of [q.answer, ...(q.also || [])]) {
    const f = normalise(form || '');
    if (f.length >= 3 && words(q.q || '').includes(` ${f} `)) problems.push(`${name}: the clue gives away "${form}"`);
  }
  return problems;
}

/** Every problem with a quiz's questions, as lines to print (none when it's fine). */
export function quizProblems(questions, { min, max } = {}) {
  const problems = [];
  const prepared = prepareAll(questions);
  questions.forEach((q, i) => {
    const name = `${i + 1} (${q.answer})`;
    problems.push(...questionProblems(q, name));
    for (const form of [q.answer, ...(q.also || [])]) {
      if (!isRight(prepared, i, form)) problems.push(`${name}: "${form}" isn't accepted`);
      questions.forEach((_, j) => { if (j !== i && isRight(prepared, j, form)) problems.push(`${name}: "${form}" is also accepted for ${j + 1} (${questions[j].answer})`); });
    }
  });
  const dates = questions.map(q => q.d);
  if (dates.some((d, i) => i && d < dates[i - 1])) problems.push('Questions should run in date order');
  if (min && questions.length < min) problems.push(`${questions.length} questions, expected at least ${min}`);
  if (max && questions.length > max) problems.push(`${questions.length} questions, expected at most ${max}`);
  if (new Set(questions.map(q => simplify(q.answer))).size !== questions.length) problems.push('Two questions have the same answer');
  return problems;
}
