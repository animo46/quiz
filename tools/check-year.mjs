// Checks the Quiz of the Year questions (quizzes/quiz-of-the-year/data.js):
//   - every question has a month, a clue, an answer, a Wikipedia page and its opening
//   - no clue gives its answer away (none of its accepted forms appears in the clue)
//   - no answer is accepted for two questions, and each answer is accepted for its own
// Run: npm run check-year

import { QUESTIONS } from '../quizzes/quiz-of-the-year/data.js';
import { isRight, prepareAll } from '../quizzes/quiz-of-the-year/match.js';
import { simplify } from '../js/shared/names.js';
import { normalise } from '../js/shared/text.js';

const problems = [];
const prepared = prepareAll(QUESTIONS);
const words = s => ` ${normalise(s)} `;

QUESTIONS.forEach((q, i) => {
  const name = `${i + 1} (${q.answer})`;
  if (!/^\d{4}-\d{2}$/.test(q.d)) problems.push(`${name}: month should be YYYY-MM`);
  for (const key of ['q', 'answer', 'page', 's']) if (!q[key]?.trim()) problems.push(`${name}: no ${key}`);
  for (const form of [q.answer, ...q.also]) {
    const f = normalise(form);
    if (f.length >= 3 && words(q.q).includes(` ${f} `)) problems.push(`${name}: the clue gives away "${form}"`);
    if (!isRight(prepared, i, form)) problems.push(`${name}: "${form}" isn't accepted`);
    QUESTIONS.forEach((_, j) => { if (j !== i && isRight(prepared, j, form)) problems.push(`${name}: "${form}" is also accepted for ${j + 1} (${QUESTIONS[j].answer})`); });
  }
});
const months = QUESTIONS.map(q => q.d);
if (months.some((m, i) => i && m < months[i - 1])) problems.push('Questions should run in month order');
if (QUESTIONS.length < 30 || QUESTIONS.length > 40) problems.push(`${QUESTIONS.length} questions, expected 30 to 40`);
if (new Set(QUESTIONS.map(q => simplify(q.answer))).size !== QUESTIONS.length) problems.push('Two questions have the same answer');

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Quiz of the Year: ${QUESTIONS.length} questions OK`);
