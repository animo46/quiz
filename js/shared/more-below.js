// Results screens keep their buttons stuck to the bottom of the screen, and the list of answers carries on
// underneath them. On a phone the first screenful can look like the whole page, especially when a row happens
// to end exactly where the buttons start. So while there's more of the list to scroll to, the list fades out
// just above the buttons (.startbar.has-more in quiz.css). The fade goes once the end of the list is in view.

export function hintMoreBelow(screen) {
  const bar = screen?.querySelector('.startbar');
  if (!bar) return;

  // More to see while the end of what's above the buttons is still hidden behind them.
  const update = () => {
    const content = bar.previousElementSibling;
    const more = !screen.hidden && !!content &&
      content.getBoundingClientRect().bottom > bar.getBoundingClientRect().top + 8;
    bar.classList.toggle('has-more', more);
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  new ResizeObserver(update).observe(screen); // the list being filled in, the screen being shown
  new MutationObserver(update).observe(screen, { attributes: true, attributeFilter: ['hidden'] });
}
