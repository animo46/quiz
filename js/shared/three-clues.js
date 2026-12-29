// The clue list for First Lines and Who Said It?: a quotation, then two more clues, each worth a point less. The ones
// not shown yet say only what they'll be about.

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });

/** Draws e.clues into box, showing up to `shown` (0 to 2); `labels` say what each hidden one will be. */
export function drawClues(box, e, shown, labels) {
  const list = el('ol', 'three');
  list.append(...e.clues.map((clue, i) => {
    const li = el('li', `${i === 0 ? 'quote' : ''} ${i === shown ? 'is-latest' : i < shown ? '' : 'is-hidden'}`.trim());
    li.append(el('b', '', 3 - i), el('span', '', i <= shown ? clue : labels[i]));
    if (i > shown) li.setAttribute('aria-hidden', 'true');
    return li;
  }));
  box.replaceChildren(list);
}
