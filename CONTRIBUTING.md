# Triv-ia: working notes

Mobile-first quiz games, a static site on GitHub Pages: plain HTML, CSS and ES modules, with no build step and no
dependencies. Don't add a framework, bundler or npm package. `README.md` describes the structure, how to add a
quiz, and the data tools. Read it before larger changes, and keep it up to date when the structure changes.

## Every change

- Run the site with `npm run serve` (http://localhost:8000). ES modules don't load over `file://`.
- Run the check for any data you touched: `check-achievements`, `check-flags`, `check-monarchs`, `check-pms`, `check-quizzes`,
  `check-map`, `check-overland`, `check-rounds`, `check-search`, `check-wiki`, `check-year`, `check-month` (`npm run <name>`).
  After adding a page or an import, run `build-pages`; `check-pages` says if it's needed. The Wiki Guesser data is built in GitHub Actions (see README). A new engine quiz goes into `tools/check-quizzes.mjs`.
- When you add or change a cached file, update `SHELL` in `sw.js` (for new files) and bump `VERSION`.
  Otherwise installed copies keep the old files.
- A new quiz needs an entry in `js/registry.js`, inside its category, and a few words people might search for in `WORDS`
  (`js/shared/search-index.js`).
- One feature or fix per branch and pull request, with a plain-English summary of what changed for the player.

## Answer boxes (this has come up more than once)

Every answer input must:

- never set off iPhone contact or address autofill. Keep `autocomplete="off"`, `autocorrect="off"`,
  `spellcheck="false"`, `aria-autocomplete="none"`, the password-manager opt-outs (`data-lpignore`,
  `data-1p-ignore`, `data-form-type="other"`), and `autocomplete="off"` on the form. Don't put words like
  "country", "city", "name", "address", "state" or "county" in the input's label, placeholder, id or name,
  or right beside it. iOS reads these as autofill hints. Placeholders are "Type your answer" (flags, map)
  or `?` (timeline boxes).
- capitalise only the first word (`autocapitalize="sentences"`, not `words`).
- work like the existing quizzes: the answer goes in a selected box, it submits automatically when correct, and
  the feedback is the same. Players choose their own order: nothing is selected when a game starts or after an
  answer, so they tap the box they want next. Flags (one flag at a time) and Wiki Guesser (one page at a time)
  move on by themselves, and so do the World Geography map games: after a right answer they select the nearest
  place still to answer and keep the keyboard open (a tap on the map picks another place). (Wiki Guesser, Famous Artworks and The Daily Five are the exceptions: a guess can't be taken back, so they wait for Enter or the
  Enter button instead of submitting automatically. Players used to the other quizzes expect their answer to go in by itself, so these say so: "Press Enter to submit your answer" above the box (Quiz of the Year and Quiz of the Month say it once, in the intro, instead), Skip and Enter in words, and Enter turns green once something is typed. The styles are in `css/rounds.css`, which any page with an `entry-bar` must link.) Use the shared code (`js/shared/timeline.js`, `shell.js`, `names.js`) instead of
  writing new input logic.

- sit right on top of the keyboard. Every quiz sizes itself with `js/shared/keyboard.js`
  (`fitAboveKeyboard`, `watchViewport`, `holdPageStill`). Don't write a quiz's own keyboard fitting, and don't
  reserve room for the iPhone suggestion bar or latch the smallest height: that left an empty band above the
  keyboard that dragged the page about.
- bring the keyboard back. On iPhone a box can keep the focus with no keyboard, and focusing it again does nothing.
  A quiz with one answer box uses `focusWithKeyboard` and `reopenOnTap` from `js/shared/keyboard.js`.

## Answers

- Answers must be technically correct, even where most people would name a part instead (for example,
  the Cambrian Mountains shape is the Cambrian Mountains, not the Brecon Beacons).
- Match answers with `js/shared/names.js`. The checks make sure no answer is accepted for two entries in one game.
- Single game modes, not mixed sets, so scores stay comparable.
- Engine quizzes are one scrolling list with section headings (`layout: 'continuous'`), or two tabs where there's a
  natural split (`layout: 'tabs'`, as in the Bible). Team lists (NFL, NBA, NHL, MLB) use `layout: 'board'`: one answer
  box, all divisions on one screen. Only the full game: no games for single sections or halves.

## Copy

- The app is called Triv-ia. Under the wordmark on the home page: "General knowledge trivia games and challenges".
- Title case for game names. Write "and", never "&". Ongoing date ranges end "to present day".
- Don't repeat on a start screen: the line under the title says how to play, not what the title already says, and the heading over
  the Play button is neither the title again nor a count ("Ten Birds", "All 32 teams"). The number is on the button or the line below.
- No descriptions on home-page cards, and no quiz-count labels on them.
- Wrong-answer message: "Not quite. Keep trying or skip."
- Category pages have no extra subheadings, and selection screens should need as little scrolling as possible.

## Opening a page

- A page must be complete the first time it's drawn: no bare page that jumps as the top bar, colours or lists go in. Its script
  tag has `blocking="render"` (`npm run build-pages` adds it), which keeps the screen before up until the script has run. So build
  the page straight away in that script, with no top-level `await` or `fetch` before it.

## Design

- The wordmark (`images/wordmark.svg`, inlined in `index.html`) is lowercase "triv-ia" in outlined Figtree Black, with
  square blue and red dots on the i's and a short hyphen. Keep it clear of other brands' logos: an earlier one,
  plain text beside a coloured block, looked like an adult site's.
- Bold contrast but clean (c40.org is the reference). Use the tokens in `css/base.css` (black ink, 3px borders,
  square corners, Figtree), and check dark mode.
- Each category has a colour (`js/shared/theme.js`). It appears as a left-aligned vertical bar on the home card,
  and as small accents on that category's page and quizzes. Its quizzes use shades of that colour, not patterns,
  shown as bars, not boxes. Home cards have colour bars, not icons.
- The quiz itself is full screen with nothing distracting: big tap targets, and arrows, swipes and keys where
  they help.
- Results are saved in the browser with `js/shared/results.js`.

## Before opening a pull request

- For a new quiz or a new screen, offer wireframe options before opening a pull request.
- Check on a phone-sized viewport. Most play happens on an iPhone.
