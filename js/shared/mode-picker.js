// How to play a game: Normal, Hard and Very Hard, or Full and Quick 30, or one map out of three. One choice, so one
// picker of radio buttons (.choices in base.css; .levels in quiz.css), above the Play button on a game's page. The Play
// button then names the choice and says what it means: "Play Hard", "No hints. Just dates of reign" (labelPlay).
//
// modePicker({ label, modes: [{ id, title, detail }], chosen, onChoose }) → the <fieldset>
//   label     what is being chosen, for screen readers ('Difficulty', 'Length', 'Map')
//   chosen    the mode chosen now (one of modes)
//   onChoose  called with the mode chosen

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });
let count = 0;

export function modePicker({ label, modes, chosen, onChoose }) {
  const name = `mode-${++count}`;
  const picker = el('fieldset', 'levels');
  const choices = el('div', 'choices');
  picker.mode = chosen;
  picker.setAttribute('aria-label', label);
  choices.append(...modes.map(m => {
    const item = el('label');
    const radio = Object.assign(el('input'), { type: 'radio', name, value: m.id, checked: m === chosen });
    radio.onchange = () => {
      picker.mode = m;
      onChoose(m);
      labelPlay(picker.parentNode);
    };
    item.append(radio, el('span', '', m.title));
    return item;
  }));
  picker.append(choices);
  return picker;
}

/** Names the chosen mode on the Play button in `box` (the picker's parent): "Play Hard", with what it means under it.
 *  Call it after the buttons are drawn. A "Carry on" button is left as it is. */
export function labelPlay(box) {
  const mode = box?.querySelector('.levels')?.mode;
  const title = box?.querySelector('.mode-main .game-title');
  if (!mode || !title || title.textContent !== 'Play') return;
  title.textContent = `Play ${mode.title}`;
  title.after(el('span', 'game-detail', mode.detail));
}

/** The mode last chosen on this page, kept under `key`, or the first. */
export function rememberedMode(key, modes) {
  let id = null;
  try { id = localStorage.getItem(key); } catch { /* private mode: not remembered */ }
  return modes.find(m => m.id === id) || modes[0];
}

/** Keeps the mode chosen, for next time. */
export function rememberMode(key, mode) {
  try { localStorage.setItem(key, mode.id); } catch { /* private mode: not remembered */ }
}
