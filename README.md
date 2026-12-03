# Quiz

Mobile-first quiz games. Static site: no build step, no dependencies.

## Run locally

ES modules need http, not `file://`:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Deploys as-is to GitHub Pages.

## Structure

```
index.html                 Landing screen (renders the list in js/registry.js)
sw.js                      Service worker (offline cache)
css/base.css               Design tokens and shared components
css/quiz.css               Shared quiz screens: setup, full-screen quiz, answer box, results
fonts/                     Figtree (self-hosted, see LICENCES.txt)
css/home.css               Landing screen
js/registry.js             List of quizzes
js/shared/                 Code shared by quizzes (answer matching, shuffle, PWA)
quizzes/<id>/              One folder per quiz (page, styles, data, logic)
images/flags/<code>.svg    Flag images (fr.svg for countries, us-california.svg for regions)
tools/check-flags.mjs      Verifies every flag in the data has an image
tools/check-monarchs.mjs   Checks the monarch data and that no answer is accepted for the wrong monarch
```

## Add a quiz

1. Create `quizzes/<id>/` with an `index.html` that loads `css/base.css` and `css/quiz.css` (copy `quizzes/flags/` as a starting point).
2. Add an entry to `js/registry.js`.
3. Add the new files to `SHELL` in `sw.js` and bump `VERSION`.

## Flags

Flags are defined in `quizzes/flags/data.js`; each `code` is the file name in `images/flags/`.
Check the two stay in sync:

```
node tools/check-flags.mjs
```

See `LICENCES.txt` for flag image licences.

## Kings & queens

Monarchs are defined in `quizzes/monarchs/data.js`, one page per royal house. Each monarch lists the
answers it accepts; regnal numbers can be typed as Roman or ordinary numerals and must match exactly.
After changing the data, check it:

```
node tools/check-monarchs.mjs
```
