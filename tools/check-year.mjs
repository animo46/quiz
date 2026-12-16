// Checks the Quiz of the Year questions (quizzes/quiz-of-the-year/data.js): see tools/news-check.mjs.
// Run: npm run check-year

import { QUESTIONS } from '../quizzes/quiz-of-the-year/data.js';
import { quizProblems } from './news-check.mjs';

const problems = quizProblems(QUESTIONS, { min: 30, max: 40 });
if (QUESTIONS.some(q => q.d.length !== 7)) problems.push('Quiz of the Year dates are months: YYYY-MM');
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Quiz of the Year: ${QUESTIONS.length} questions OK`);
