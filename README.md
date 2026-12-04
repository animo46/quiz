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
css/timeline.css           Shared by the timeline quizzes (kings and queens, prime ministers)
js/shared/                 Code shared by quizzes (answer matching, saved results, PWA)
js/shared/timeline.js      The timeline quiz engine: name everyone in a chronology, page by page
quizzes/<id>/              One folder per quiz (page, styles, data, logic)
images/flags/<code>.svg    Flag images (fr.svg for countries, us-california.svg for regions)
tools/check-flags.mjs      Verifies every flag in the data has an image
tools/check-monarchs.mjs   Checks the monarch data and that no answer is accepted for the wrong monarch
tools/check-pms.mjs        The same for the prime ministers
tools/build-map.mjs        Builds a map file for the map quiz from Natural Earth
tools/check-map.mjs        Checks the map quiz data against the maps (outlines, capitals in the right country)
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

## Prime ministers

A timeline quiz like the kings and queens, using the same engine (`js/shared/timeline.js`). Defined in
`quizzes/pms/data.js`: each prime minister once in `PEOPLE`, then their terms in order, split into eras.
There's a box per term, so Gladstone is named four times. Titles are optional when typing ("Lord Liverpool",
"Liverpool"). When the prime minister changes, add a person and a term and run:

```
node tools/check-pms.mjs
```

## Maps

Countries and their capitals for Europe, North America, South America, Asia and Oceania, defined per region in `quizzes/map/data.js` (names, accepted answers,
capital coordinates). Outlines come from a generated file per region, `quizzes/map/maps/<region>.js`,
built from Natural Earth's 1:10m admin-0 countries (public domain):

```
git clone --depth 1 --filter=blob:none --sparse https://github.com/nvkelso/natural-earth-vector ne
git -C ne sparse-checkout set --no-cone /geojson/ne_10m_admin_0_countries.geojson
node tools/build-map.mjs europe ne/geojson/ne_10m_admin_0_countries.geojson   # or north-america, south-america, asia, oceania
node tools/check-map.mjs
```

To add a region (say Africa): add it to `REGIONS` in `quizzes/map/data.js`, add its frame and projection
centre to `FRAMES` in `tools/build-map.mjs`, build it, and add the map file to `SHELL` in `sw.js`.
The setup screen shows a block for each region automatically. A region whose smallest countries are specks
at full size (Caribbean and Pacific islands) can set `maxZoom` to allow closer zooming.
