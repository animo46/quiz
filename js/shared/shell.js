// Page markup for the timeline and list quizzes, built from a few lines of wording so that each quiz's
// index.html stays a stub. The kings and queens and prime ministers pages carry the same markup by hand;
// the engine only builds it when a page doesn't already have it.
//
// shell: { title, intro, back, backLabel, featureTitle, moreTitle, pageWord, learn }
//   moreTitle heading over the games for single pages ('One era at a time'); leave it out when there are none
//   back      where the back button goes, e.g. '../../?c=history'; backLabel names it ('History quizzes')
//   learn     { href, text } for a link to the quiz's learning page, under the main block
//   pageWord  'era', 'division'... used in the previous/next button labels

import { ICONS } from './icons.js';
import { wayBackHtml, coveredByWayBack } from './way-back.js';

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ESC[c]);

/** The link to a quiz's learning page, or nothing when it hasn't got one. */
export const learnLink = learn => (learn
  ? `  <a class="learn-link" href="${esc(learn.href)}">${esc(learn.text)}</a>` : '');

export function buildShell(shell) {
  const back = esc(shell.back || '../../');
  const word = esc(shell.pageWord || 'page');
  document.body.dataset.screen = 'setup';
  document.body.insertAdjacentHTML('afterbegin', `
<main class="screen" id="setup">
  <header class="top">
    <a class="icon-btn" href="${back}" aria-label="${esc(shell.backLabel || 'Back')}">${ICONS.back}</a>
    <h1>${esc(shell.title)}</h1>
  </header>
  <p class="intro">${esc(shell.intro)}</p>
  <section class="feature" aria-labelledby="feature-title">
    <h2 id="feature-title">${esc(shell.featureTitle)}</h2>
    <p id="feature-count"></p>
    <div class="feature-modes" id="feature-modes"></div>
  </section>
${learnLink(shell.learn)}
${shell.moreTitle ? `  <section class="group" id="more" aria-labelledby="more-title">
    <h2 id="more-title">${esc(shell.moreTitle)}</h2>
    <div class="games" id="games"></div>
  </section>` : ''}
  <div class="group-sections" id="group-sections"></div>
  <p class="center-row"><button class="link-btn muted-link" type="button" id="clear-results" hidden>Clear saved results</button></p>
</main>

<main class="quiz" id="quiz" hidden>
  <header class="qbar">
    <button class="giveup" type="button" id="giveup">${ICONS.close} Give up</button>
    <span class="clock" id="clock" role="timer" aria-label="Elapsed time">0:00</span>
    <span class="left" id="remaining"></span>
  </header>
  <nav class="house-nav" id="house-nav" aria-label="Pages">
    <button class="navbtn" type="button" id="prev" aria-label="Previous ${word}">${ICONS.back}</button>
    <div class="house-name">
      <h2 id="house-title"></h2>
      <span id="house-detail"></span>
      <p class="house-about" id="house-about" hidden></p>
    </div>
    <button class="navbtn" type="button" id="next" aria-label="Next ${word}">${ICONS.next}</button>
  </nav>
  <div class="strip" id="strip" aria-hidden="true"></div>
  <ol class="slots" id="slots"></ol>
  <p class="sr-only" id="feedback" aria-live="polite"></p>
  <input class="keep-keyboard" id="keep-keyboard" type="text" tabindex="-1" aria-hidden="true"
         autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false"
         data-lpignore="true" data-1p-ignore data-form-type="other">
</main>

<main class="screen" id="results" hidden>
  <header class="top"><h2 class="page-title">Quiz complete</h2></header>
  <p class="game-name" id="game-name"></p>
  <div class="stats">
    <div class="stat">
      <span class="stat-label muted">Time</span>
      <span class="stat-value" id="time"></span>
    </div>
    <div class="stat">
      <span class="stat-label muted">Score</span>
      <span class="stat-value" id="score"></span>
      <span class="stat-detail muted" id="score-detail"></span>
    </div>
  </div>
  <p class="record" id="record" aria-live="polite"></p>
  <div class="startbar stack">
    <button class="btn btn-primary btn-block" type="button" id="again">Play again</button>
    <button class="btn btn-block" type="button" id="choose">Choose another game</button>
    ${coveredByWayBack(shell.back) ? '' : `<a class="btn btn-block" href="${back}">${esc(shell.backLabel)}</a>`}
    ${wayBackHtml()}
  </div>
  <p class="muted" id="note"></p>
  <ul class="missed" id="missed"></ul>
</main>

<dialog id="quit-dialog" aria-labelledby="dialog-title">
  <form method="dialog">
    <h2 id="dialog-title">Quit this quiz?</h2>
    <p class="muted" id="dialog-text">Your progress will be lost.</p>
    <div class="dialog-actions">
      <button class="btn btn-primary" value="keep">Keep going</button>
      <button class="btn btn-danger" value="confirm" id="dialog-confirm">Quit</button>
    </div>
  </form>
</dialog>`);
}
