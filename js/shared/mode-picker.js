// How to play a game: Normal, Hard and Very Hard, or Full and Quick 30, or one map out of three. One choice, so one
// picker of radio buttons (.choices in base.css), with a line on what the chosen one means joined underneath it and a
// notch pointing up at the choice (.levels in quiz.css). Used above the Play button on a game's page.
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
  const detail = el('p', 'levels-detail', chosen.detail);
  detail.setAttribute('aria-live', 'polite');
  picker.setAttribute('aria-label', label);
  picker.style.setProperty('--n', modes.length);
  picker.style.setProperty('--sel', modes.indexOf(chosen));
  choices.append(...modes.map((m, i) => {
    const item = el('label');
    const radio = Object.assign(el('input'), { type: 'radio', name, value: m.id, checked: m === chosen });
    radio.onchange = () => {
      detail.textContent = m.detail;
      picker.style.setProperty('--sel', i);
      onChoose(m);
    };
    item.append(radio, el('span', '', m.title));
    return item;
  }));
  picker.append(choices, detail);
  return picker;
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
