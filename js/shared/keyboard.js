// Keeping a full-screen quiz above the phone keyboard, and the page behind it still. Every quiz uses this.
//
// The quiz is sized to exactly the visible area (the visual viewport), growing and shrinking with it.
// Don't reserve room for the iPhone's word-suggestion bar, or only ever shrink while the keyboard is open:
// the answer boxes turn autocorrect off, so that bar never comes, and the reserved space showed as an empty
// band above the keyboard. Worse, a brief small reading while the keyboard slid in stuck for good, and
// touches in the empty band dragged the page behind the quiz around. (This has come up more than once.)

const viewport = window.visualViewport;

// Size `quiz` to the visible area now. Returns whether a keyboard is open, or null if nothing was done.
// Each quiz calls this from its own fitToVisibleArea(), on showing the quiz and from watchViewport().
export function fitAboveKeyboard(quiz) {
  if (!viewport || viewport.scale > 1) return null; // pinch-zoomed: leave the layout alone
  if (quiz.hidden) return null; // only the full-screen quiz needs fitting; leave other screens' scrolling alone
  // iOS scrolls the page to "reveal" a focused field. The quiz fills the screen, so put it back.
  if (window.scrollY) window.scrollTo(0, 0);
  const keyboard = window.innerHeight - viewport.height > 120;
  quiz.style.height = `${viewport.height}px`;
  quiz.style.top = `${viewport.offsetTop}px`;
  quiz.classList.toggle('keyboard', keyboard);
  return keyboard;
}

// Call `fit` whenever the visible area changes (a keyboard or the browser's toolbar coming and going).
export function watchViewport(fit) {
  viewport?.addEventListener('resize', fit);
  viewport?.addEventListener('scroll', fit);
  fit();
}

// The page behind the quiz must never move. On iPhone a drag on the bars, or past the end of a list, would
// otherwise scroll the page behind the keyboard (the quiz drifts), and a drag down could pull-to-refresh
// and lose the game. Only the lists matching `scrollers` scroll, and only when they're longer than their
// space. Taps, swipes (pointer events), and dragging the caret in an answer box all still work.
export function holdPageStill(quiz, { scrollers = '', active = () => !quiz.hidden } = {}) {
  const scrollerOf = target => (scrollers ? target.closest?.(scrollers) : null);
  let touchY = 0;
  quiz.addEventListener('touchstart', e => {
    touchY = e.touches[0].clientY;
    // Keep a scrollable list just off its ends, so a drag there scrolls the list rather than the page
    const box = scrollerOf(e.target);
    if (box && box.scrollHeight > box.clientHeight) {
      if (box.scrollTop <= 0) box.scrollTop = 1;
      else if (box.scrollTop + box.clientHeight >= box.scrollHeight) box.scrollTop = box.scrollHeight - box.clientHeight - 1;
    }
  }, { passive: true });
  quiz.addEventListener('touchmove', e => {
    if (!e.cancelable || !active()) return;
    if (e.touches.length > 1) return e.preventDefault(); // no pinch-zoom of the page while playing
    if (e.target.closest?.('input, textarea')) return; // moving the caret
    const box = scrollerOf(e.target);
    if (!box || box.scrollHeight <= box.clientHeight) return e.preventDefault();
    const dy = e.touches[0].clientY - touchY;
    const atTop = box.scrollTop <= 0 && dy > 0;
    const atEnd = box.scrollTop + box.clientHeight >= box.scrollHeight && dy < 0;
    if (atTop || atEnd) e.preventDefault();
  }, { passive: false });
  // Safari's own pinch gesture
  document.addEventListener('gesturestart', e => { if (active()) e.preventDefault(); });
}
