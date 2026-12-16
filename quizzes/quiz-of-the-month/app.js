// Quiz of the Month: fifteen clues on a month's news, written each month by tools/build-month.mjs (in GitHub
// Actions) into data/<month>.js, listed in data/index.json. The quiz itself is shared with Quiz of the Year:
// js/shared/news-quiz.js.
//
// The page plays the month whose banner is showing on the home page (when.js), or else the latest month there is.
// ?m=2026-11 plays a given month.

import { runNewsQuiz } from '../../js/shared/news-quiz.js';
import { applyTheme } from '../../js/shared/theme.js';
import { registerServiceWorker } from '../../js/shared/pwa.js';
import { bannerMonth, monthLabel } from './when.js';

const $ = id => document.getElementById(id);
const COUNT = { 10: 'Ten', 12: 'Twelve', 15: 'Fifteen', 20: 'Twenty' };

async function months() {
  try {
    const res = await fetch('data/index.json', { cache: 'no-cache' });
    return (await res.json()).months || [];
  } catch {
    return [];
  }
}

const list = await months();
const asked = new URLSearchParams(location.search).get('m');
const month = [asked, bannerMonth()].find(m => m && list.includes(m)) || list.at(-1);

if (!month) {
  applyTheme('quiz-of-the-month');
  $('intro').textContent = 'The first quiz arrives at the end of the month. Come back then.';
  $('feature-title').hidden = true;
  registerServiceWorker();
} else {
  const { QUESTIONS } = await import(`./data/${month}.js`);
  const name = monthLabel(month);
  document.title = `Quiz of the Month: ${name} – Triv-ia`;
  $('setup').querySelector('h1').textContent = `Quiz of the Month: ${name}`;
  $('feature-title').textContent = `${monthLabel(month, { short: true })} in the News`;
  $('intro').textContent = `${COUNT[QUESTIONS.length] || QUESTIONS.length} questions on the stories of ${name}. You have 30 seconds for each, and one go on this device. Close spellings and other names count. At the end, add your score to the leaderboard.`;
  runNewsQuiz({
    questions: QUESTIONS,
    id: 'quiz-of-the-month',
    game: `month-${month}`,
    playKey: `quiz:quiz-of-the-month:${month}:play`,
    shareTitle: `Quiz of the Month: ${name}`,
  });
}
