// "Share your score" on a results screen: a preview of the text, and a Share button beside Play again.
// The button opens the phone's share sheet (Web Share API) where there is one, and otherwise copies the text.
//
// addShare()                    the plain text, read from the results screen as it stands:
//                                 Triv-ia: Kings and Queens of England
//                                 I scored 47/63 in 14:52
//                                 Can you beat me?
//                                 triv-ia.app/quizzes/monarchs
// addShare({ text: () => '…' })  a quiz's own text (Quiz of the Year's emoji grid)
//   inline: true                 Copy and a share icon beside the text, instead of a button by Play again
// It returns { refresh }: call it when the text changes while the results are showing.

import { ICONS } from './icons.js';

export const SITE = 'triv-ia.app';

// The styles travel with the script, not in css/quiz.css: a phone that kept an older stylesheet beside this
// script (the offline cache refreshes files one by one) showed the box unstyled.
const STYLES = `
.share { display: flex; flex-direction: column; gap: 10px; }
.share-label { margin: 0; font-size: 0.8125rem; font-weight: 900; letter-spacing: 0.05em; text-transform: uppercase; }
.share-box { display: flex; align-items: flex-start; gap: 10px; padding: 14px 12px 14px 16px; background: var(--panel); border: 2px dashed var(--ink); }
.share-box .share-preview { flex: 1; min-width: 0; padding: 0; border: 0; font-size: 0.8125rem; }
.share-whole { white-space: nowrap; }
.share-preview {
  margin: 0;
  padding: 14px 16px;
  font: inherit;
  font-size: 0.875rem;
  line-height: 1.35;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  background: var(--panel);
  border: 2px dashed var(--ink);
}
.share-row { display: flex; gap: 10px; }
.share-row > .btn { flex: 1; width: auto; }
.share-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; }
.share-btn .icon { width: 1.15em; height: 1.15em; }
.share-controls { display: flex; gap: 6px; flex: none; }
.share-copy { min-width: 96px; } /* room for "Copied", so nothing moves */
.share-mini {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 44px;
  height: 44px;
  padding: 0 8px;
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 900;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text);
  background: var(--bg);
  border: 2px solid var(--ink);
  border-radius: var(--radius);
  cursor: pointer;
}
.share-mini .icon { width: 1.25em; height: 1.25em; }
.share-mini[hidden] { display: none; }
.share-mini.is-done,
.share-btn.is-done { color: #000; background: var(--green); border-color: #000; }
`;
function addStyles() {
  if (document.getElementById('share-styles')) return;
  const style = Object.assign(document.createElement('style'), { id: 'share-styles', textContent: STYLES });
  // First in <head>, so a page's own stylesheets can still adjust it
  document.head.prepend(style);
}

const $ = id => document.getElementById(id);
const read = id => $(id)?.textContent.trim() || '';

/** This quiz's address on the site, without https:// (messaging apps still make it a link). */
export function quizLink() {
  const m = location.pathname.match(/\/quizzes\/([^/]+)/);
  // One game's page (?g=us in Flags, ?g=europe-countries in World Geography) or one of World Geography's sections (?s=)
  const params = new URLSearchParams(location.search);
  const key = ['g', 's'].find(k => params.get(k));
  return m ? `${SITE}/quizzes/${m[1]}${key ? `/?${key}=${encodeURIComponent(params.get(key))}` : ''}` : SITE;
}

/** The plain share text, from the quiz's title and what the results screen shows. */
export function plainText() {
  const h1 = document.querySelector('#setup h1');
  const title = h1?.dataset.share || h1?.textContent.trim() || 'Triv-ia';
  const game = read('game-name');
  // The main game needs no name ("Kings and Queens of England", not "Kings and Queens of England · Every monarch")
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

export function addShare({ text = plainText, inline = false } = {}) {
  const results = $('results');
  if (!results) return { refresh() {} };
  addStyles();

  const section = document.createElement('section');
  section.className = 'share';
  section.setAttribute('aria-labelledby', 'share-title');
  section.innerHTML = '<h2 class="share-label" id="share-title">Share your score</h2>' +
    '<div class="share-box"><pre class="share-preview"></pre></div>';
  const preview = section.querySelector('pre');
  const anchor = $('record') || $('final-note') || results.querySelector('.stats');
  anchor.after(section);

  const button = (className, label) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = className;
    b.setAttribute('aria-label', label);
    return b;
  };

  let timer = 0;
  const flash = (b, rest) => {
    clearTimeout(timer);
    b.classList.add('is-done');
    b.innerHTML = `${ICONS.check} Copied`;
    timer = setTimeout(rest, 2500);
  };
  const share = async t => {
    try { await navigator.share({ text: t }); return true; }
    catch (err) { return err?.name === 'AbortError'; } // closed the share sheet; anything else falls back to copying
  };

  let refreshControls;
  const hideable = [section];

  if (inline) {
    // Quiz of the Year: "Copy" and a share icon to the right of the text
    const controls = document.createElement('div');
    controls.className = 'share-controls';
    const copyBtn = button('share-mini share-copy', 'Copy your score');
    const shareBtn = button('share-mini share-icon', 'Share your score');
    shareBtn.innerHTML = ICONS.share;
    controls.append(copyBtn, shareBtn);
    section.querySelector('.share-box').append(controls);
    refreshControls = () => {
      clearTimeout(timer);
      copyBtn.classList.remove('is-done');
      copyBtn.innerHTML = `${ICONS.copy} Copy`;
      shareBtn.hidden = !canShare(preview.textContent);
    };
    copyBtn.onclick = async () => { if (await copy(text())) flash(copyBtn, refreshControls); };
    shareBtn.onclick = async () => {
      const t = text();
      if (!(await share(t)) && await copy(t)) flash(copyBtn, refreshControls);
    };
  } else {
    // Everywhere else: a Share button beside Play again (Copy where there's no share sheet)
    const btn = button('btn share-btn', 'Share your score');
    const again = $('again');
    if (again) {
      const row = document.createElement('div');
      row.className = 'share-row';
      again.replaceWith(row);
      row.append(again, btn);
    } else {
      btn.classList.add('btn-primary', 'btn-block');
      results.querySelector('.startbar').prepend(btn);
    }
    hideable.push(btn);
    refreshControls = () => {
      clearTimeout(timer);
      btn.classList.remove('is-done');
      const word = canShare(preview.textContent) ? 'Share' : 'Copy';
      btn.innerHTML = `${ICONS.share} ${word}`;
      btn.setAttribute('aria-label', `${word} your score`);
    };
    btn.onclick = async () => {
      const t = text();
      if (canShare(t) && await share(t)) return;
      if (await copy(t)) flash(btn, refreshControls);
    };
  }

  const refresh = () => {
    // Practice rounds (flags, maps) aren't a score to share
    const practice = read('game-name').endsWith('· practice');
    for (const node of hideable) node.hidden = practice;
    const t = text();
    if (inline) {
      // Lines with no spaces (the rows of squares) stay whole beside the buttons
      preview.replaceChildren(...t.split('\n').flatMap((line, i) => {
        const span = Object.assign(document.createElement('span'), { textContent: line, className: line.includes(' ') ? '' : 'share-whole' });
        return i ? ['\n', span] : [span];
      }));
    } else {
      preview.textContent = t;
    }
    refreshControls();
  };

  // Each time the results screen opens, after its numbers are filled in
  new MutationObserver(() => { if (!results.hidden) refresh(); })
    .observe(results, { attributes: true, attributeFilter: ['hidden'] });
  if (!results.hidden) refresh();
  return { refresh };
}
