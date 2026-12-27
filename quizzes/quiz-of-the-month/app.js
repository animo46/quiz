// Quiz of the Month: fifteen clues on a month's news, written each month (tools/month-guide.md)
// into data/<month>.js, listed in data/index.json. The quiz itself is shared with Quiz of the Year:
// js/shared/news-quiz.js.
//
// The page plays the month whose banner is showing on the home page (when.js), or else the latest month that has
// gone live. ?m=2026-11 plays a given month. A quiz is written two days before it goes live, for review: until
// then only ?m=<month>&preview shows it.

import { runNewsQuiz } from '../../js/shared/news-quiz.js';
import { applyTheme } from '../../js/shared/theme.js';
import { addTopBar } from '../../js/shared/account.js';
import { registerServiceWorker } from '../../js/shared/pwa.js';
import { bannerMonth, isLive, monthLabel } from './when.js';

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

applyTheme('quiz-of-the-month'); // before the wait for the list, so the page doesn't jump
addTopBar();

const params = new URLSearchParams(location.search);
const list = (await months()).filter(m => isLive(m) || (params.has('preview') && params.get('m') === m));
const asked = params.get('m');
const month = [asked, bannerMonth()].find(m => m && list.includes(m)) || list.at(-1);

if (!month) {
  $('intro').textContent = 'The first quiz is out on 29 January.';
  document.querySelector('.feature').hidden = true;
  registerServiceWorker();
} else {
  const { QUESTIONS } = await import(`./data/${month}.js`);
  const name = monthLabel(month);
  document.title = `Quiz of the Month: ${name} – Triv-ia`;
  $('setup').querySelector('h1').textContent = `Quiz of the Month: ${name}`;
  $('feature-title').textContent = `${monthLabel(month, { short: true })} in the News`;
  $('intro').textContent = `${COUNT[QUESTIONS.length] || QUESTIONS.length} questions on the biggest stories of ${name}. You have one minute for each question. Press Enter to submit each answer.`;
  runNewsQuiz({
    questions: QUESTIONS,
    id: 'quiz-of-the-month',
    seconds: 60,
    game: `month-${month}`,
    playKey: `quiz:quiz-of-the-month:${month}:play`,
    shareTitle: `Quiz of the Month: ${name}`,
  });
}
