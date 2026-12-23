// The markup of a learning page, so that its index.html can stay a stub: the top bar, the bigger picture, the details,
// previous and next, and the "See all" list. (The rivers and monarchs pages carry the same markup by hand.)
// js/shared/learn.js runs it.

import { ICONS } from './icons.js';

/**
 * Builds the page and returns the section for the bigger picture.
 *   title         the heading
 *   back          the quiz's address, and backLabel its name for a screen reader
 *   pictureLabel  what the bigger picture shows, for a screen reader
 */
export function buildLearnPage({ title, back, backLabel, pictureLabel }) {
  const template = document.createElement('template');
  template.innerHTML = `
<header class="learn-top">
  <a class="icon-btn" href="${back}" aria-label="${backLabel}">${ICONS.back}</a>
  <h1>${title}</h1>
  <button class="link-btn" type="button" id="see-all">See all</button>
</header>
<section class="picture" id="picture" aria-label="${pictureLabel}"></section>
<main class="details" id="details" tabindex="-1"></main>
<nav class="learn-nav" aria-label="Move between pages">
  <button type="button" id="prev"><span class="chev" aria-hidden="true">${ICONS.back}</span><span></span></button>
  <p id="count"></p>
  <button type="button" id="next"><span></span><span class="chev" aria-hidden="true">${ICONS.next}</span></button>
</nav>
<p class="sr-only" id="said" aria-live="polite"></p>
<dialog class="all" id="all" aria-labelledby="all-title">
  <header>
    <h2 id="all-title">${title}</h2>
    <button class="icon-btn" type="button" id="all-close" aria-label="Close">${ICONS.close}</button>
  </header>
  <div class="all-list" id="all-list"></div>
</dialog>`;
  document.body.prepend(template.content);
  return document.getElementById('picture');
}
