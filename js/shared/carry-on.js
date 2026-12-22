// Unfinished games: kept in this browser after every answer, so a player can leave (or lose the page) and carry on
// later from the same place, with the clock where it stopped. One for each game, under quiz:<quiz id>:playing:
// { [gameId]: { at, ms, done, total, state } }. `state` is whatever the quiz needs to put the game back.
// The news quizzes keep their own (js/shared/news-quiz.js).

import { formatDuration } from './time.js';

const KEEP_MS = 60 * 86400000; // forgotten after two months

export function createCarryOn(quizId) {
  const key = `quiz:${quizId}:playing`;
  const load = () => {
    try {
      const all = JSON.parse(localStorage.getItem(key)) || {};
      return Object.fromEntries(Object.entries(all).filter(([, g]) => g?.state && Date.now() - g.at < KEEP_MS));
    } catch { return {}; }
  };
  const write = all => {
    try {
      if (Object.keys(all).length) localStorage.setItem(key, JSON.stringify(all));
      else localStorage.removeItem(key);
    } catch { /* private mode or full: this game can't be kept */ }
  };
  return {
    /** The unfinished game, or null. */
    get: gameId => load()[gameId] || null,
    save(gameId, { ms, done, total, state }) {
      write({ ...load(), [gameId]: { at: Date.now(), ms: Math.round(ms), done, total, state } });
    },
    clear(gameId) {
      const all = load();
      delete all[gameId];
      write(all);
    },
  };
}

/** "34 of 59 answered · 9:12" */
export const progressText = ({ done, total, ms }) => `${done} of ${total} answered · ${formatDuration(ms)}`;

/** The dialog for leaving a game that's being kept. "Save and leave" closes it with the value 'save'. */
export const LEAVE = {
  title: 'Leave this quiz?', text: 'You can pick it up again from where you are.', save: 'Save and leave', confirm: 'Give up and see answers',
};

/** The dialog for a game in a list that has been started: carry on ('keep') or start again ('confirm'). */
export const resumeDialog = (title, saved) => ({
  title, text: progressText(saved), keep: 'Carry on', confirm: 'Start again', safe: true,
});

/** Puts the wording in a quiz's dialog, with a button between the usual two if there's a `save`. */
export function fillDialog(dialog, { title, text, keep = 'Keep going', save, confirm, safe = false }) {
  dialog.querySelector('#dialog-title').textContent = title;
  dialog.querySelector('#dialog-text').textContent = text;
  const last = dialog.querySelector('#dialog-confirm');
  last.textContent = confirm;
  last.classList.toggle('btn-danger', !safe);
  dialog.querySelector('[value="keep"]').textContent = keep;
  dialog.querySelector('[value="save"]')?.remove();
  if (save) last.before(Object.assign(document.createElement('button'), { className: 'btn', value: 'save', textContent: save }));
}
