// Quiz of the Year: forty clues on the year's news, month by month (data.js). The quiz itself is shared with
// Quiz of the Month: js/shared/news-quiz.js.

import { QUESTIONS, YEAR } from './data.js';
import { runNewsQuiz } from '../../js/shared/news-quiz.js';

runNewsQuiz({
  questions: QUESTIONS,
  id: 'quiz-of-the-year',
  seconds: 60,
  game: `year-${YEAR}`,
  playKey: `quiz:quiz-of-the-year:${YEAR}:play`,
  shareTitle: `Quiz of the Year ${YEAR}`,
});
