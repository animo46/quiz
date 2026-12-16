// "Share your score" on a results screen: a preview of the text, and a Share button beside Play again.
// The button opens the phone's share sheet (Web Share API) where there is one, and otherwise copies the text.
//
// addShare()                    the plain text, read from the results screen as it stands:
//                                 Triv-ia: Kings and Queens
//                                 I scored 47/63 in 14:52
//                                 Can you beat me?
//                                 triv-ia.app/quizzes/monarchs
// addShare({ text: () => '…' })  a quiz's own text (Quiz of the Year's emoji grid)
// It returns { refresh }: call it when the text changes while the results are showing.

import { ICONS } from './icons.js';

export const SITE = 'triv-ia.app';

const $ = id => document.getElementById(id);
const read = id => $(id)?.textContent.trim() || '';

/** This quiz's address on the site, without https:// (messaging apps still make it a link). */
export function quizLink() {
  const m = location.pathname.match(/\/quizzes\/([^/]+)/);
  return m ? `${SITE}/quizzes/${m[1]}` : SITE;
}

/** The plain share text, from the quiz's title and what the results screen shows. */
export function plainText() {
  const title = document.querySelector('#setup h1')?.textContent.trim() || 'Triv-ia';
  const game = read('game-name');
  // The main game needs no name ("Kings and Queens", not "Kings and Queens · The full line")
  const main = $('game-name')?.dataset.main === 'true' || game === read('feature-title');
  const name = game && !main ? `${title} · ${game}` : title;
  const time = read('time');
  return [
    `Triv-ia: ${name}`,
    `I scored ${read('score')}${time ? ` in ${time}` : ''}`,
    'Can you beat me?',
    quizLink(),
  ].join('\n');
}

const canShare = text => typeof navigator.share === 'function' && (navigator.canShare?.({ text }) ?? true);

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers, or the clipboard blocked: copy from a hidden text box
    const box = Object.assign(document.createElement('textarea'), { value: text, readOnly: true });
    box.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
    document.body.append(box);
    box.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { /* nothing more to try */ }
    box.remove();
    return ok;
  }
}

export function addShare({ text = plainText } = {}) {
  const results = $('results');
  if (!results) return { refresh() {} };

  const section = document.createElement('section');
  section.className = 'share';
  section.setAttribute('aria-labelledby', 'share-title');
  section.innerHTML = '<h2 class="share-label" id="share-title">Share your score</h2><pre class="share-preview"></pre>';
  const preview = section.querySelector('pre');
  const anchor = $('record') || $('final-note') || results.querySelector('.stats');
  anchor.after(section);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn share-btn';
  const again = $('again');
  if (again) {
    // Side by side with Play again
    const row = document.createElement('div');
    row.className = 'share-row';
    again.replaceWith(row);
    row.append(again, btn);
  } else {
    btn.classList.add('btn-primary', 'btn-block');
    results.querySelector('.startbar').prepend(btn);
  }

  let timer = 0;
  const label = done => {
    clearTimeout(timer);
    btn.classList.toggle('is-done', done);
    const word = done ? 'Copied' : canShare(preview.textContent) ? 'Share' : 'Copy';
    btn.innerHTML = `${done ? ICONS.check : ICONS.share} ${word}${again ? '' : ' score'}`;
    btn.setAttribute('aria-label', done ? 'Copied your score' : `${word} your score`);
  };
  const refresh = () => {
    // Practice rounds (flags, maps) aren't a score to share
    const practice = read('game-name').endsWith('· practice');
    section.hidden = btn.hidden = practice;
    preview.textContent = text();
    label(false);
  };

  btn.onclick = async () => {
    const t = text();
    if (canShare(t)) {
      try { await navigator.share({ text: t }); return; }
      catch (err) { if (err?.name === 'AbortError') return; } // closed the share sheet; anything else falls back to copying
    }
    if (await copy(t)) {
      label(true);
      timer = setTimeout(() => label(false), 2500);
    }
  };

  // Each time the results screen opens, after its numbers are filled in
  new MutationObserver(() => { if (!results.hidden) refresh(); })
    .observe(results, { attributes: true, attributeFilter: ['hidden'] });
  if (!results.hidden) refresh();
  return { refresh };
}
