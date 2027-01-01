# Triv-ia

Mobile-first quiz games. Static site: no build step, no dependencies.

## Run locally

ES modules need http, not `file://`:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Deploys as-is to GitHub Pages.

## Structure

```
index.html                 Landing screen (renders the list in js/registry.js); ?c=<id> shows a category
sw.js                      Service worker (offline cache)
css/base.css               Design tokens and shared components
css/quiz.css               Shared quiz screens: setup, full-screen quiz, answer box, results
fonts/                     Figtree (self-hosted, see LICENCES.txt)
css/home.css               Landing screen
js/registry.js             List of quizzes and categories (History, Sport, Religion and Mythology, Science and Nature, Entertainment, Arts and Culture, Words and Ideas, Music) and top-level games (Flags, World Geography, Overland, The Daily Five, Quiz of the Year, Wiki Guesser)
css/timeline.css           Shared by the timeline quizzes (kings and queens, prime ministers)
js/shared/                 Code shared by quizzes (answer matching, saved results, PWA)
js/shared/timeline.js      The timeline quiz engine: name everyone in a chronology, page by page. Also runs
                           clue quizzes (gods) and any-order lists (teams in a division, `mode: 'list'`)
js/shared/shell.js         Builds the screens for engine quizzes whose index.html is just a stub
js/shared/names.js         Answer matching for names: little words optional, numbers exact, small slips OK
js/shared/theme.js         Category colours: home card bars, shades for each category's quizzes, the strip on quiz pages
js/shared/icons.js         The SVG icons (arrows, back, previous/next, close); static pages paste the same markup
js/shared/keyboard.js      Every quiz: fits it to the screen above the phone keyboard and holds the page still
js/shared/teams.js         Builders for the team lists; js/shared/clues.js for the clue quizzes
js/shared/rounds.js        Quizzes played one question at a time, with one guess or several stages, in rounds (Famous Artworks, Great Discoveries, First Lines, and the photo quizzes below) or endlessly (js/shared/five-clues.js); css/rounds.css
js/shared/photo-rounds.js  Name the Bird, Name the Fish and Name the Plant: a photo, close up first; css/photos.css. photo-list.js is what's in an entry
js/shared/share.js         "Share your score" on every results screen: share sheet on phones, copy elsewhere
js/shared/advert.js        One advert on the results screens; off until the ad unit's number is filled in (see "Adverts")
quizzes/<id>/              One folder per quiz (page, styles, data, logic)
learn/<id>/                Learning pages: one item at a time, with where it sits in the bigger picture (see Learning pages)
js/shared/learn.js         Runs them: moving between items, the "See all" list, swiping, addresses; css/learn.css is their look.
                           learn-page.js is their markup, learn-map.js the map and learn-line.js the line of dates;
                           learn-topic.js runs the pages made from a quiz's own list, with a picture from learn-pictures.js
images/flags/<code>.svg    Flag images (fr.svg for countries, us-california.svg for regions)
images/art/                Famous Artworks: each picture whole, the detail it's shown as, and a small one for its learning page (made by tools/build-art.mjs)
audio/tunes/<id>.mp3       Name the Tune: each 30-second clip (made by tools/build-tunes.mjs); the service worker leaves these to the browser
images/birds/, fish/, plants/  Name the Bird, Fish and Plant: each photo whole, and the close-up it's shown as (made by tools/build-photos.mjs)
images/portraits/          Kings and Queens learning pages: each monarch, and Henry VIII's wives (made by tools/build-portraits.mjs)
images/wordmark.svg        The Triv-ia wordmark (inlined in index.html so it follows dark mode)
images/icons/              App icon: icon.svg and icon-maskable.svg are the sources (favicon.svg, the "ia" mark, for browser tabs and favicon-32), the PNGs are made
                           from them at 180, 32, 192 and 512px (rsvg-convert -w 180 icon.svg -o apple-touch-icon.png, or a headless browser)
images/cards/<id>.png      Link previews: the picture shown when a page's link is shared (made by tools/build-cards.mjs)
manifest.webmanifest       App name and icons for "Add to Home Screen"
tools/build-cards.mjs      Draws the link preview cards and writes the description and preview tags into every page's head
tools/descriptions.mjs     Every page's description, for search results and shared links
tools/build-pages.mjs      Writes sitemap.xml, the list of scripts in every page's head, and what's shown without scripts; check-pages
                           also checks every page has its own title, its own description and one h1
robots.txt, sitemap.xml    For search engines. js/shared/describe.js gives ?c=, ?s=, ?g= and ?of= addresses their own title, description and canonical address (build-pages adds each page's canonical link)
tools/check-achievements.mjs  Checks that every achievement leads to a real game and has a drawing
tools/check-flags.mjs      Verifies every flag in the data has an image
tools/fetch-flags.mjs      Fetches the flags that come from Wikimedia Commons (runs in GitHub Actions)
tools/hide-flag-text.mjs   Covers the writing on flags that name themselves, for the quiz
tools/check-titles.mjs     Looks up the Wikipedia articles for flags, countries, capitals and regions, and every quiz’s answers (needs en.wikipedia.org)
tools/check-monarchs.mjs   Checks the monarch data and that no answer is accepted for the wrong monarch
tools/check-pms.mjs        The same for the prime ministers
tools/check-quizzes.mjs    The same for every other engine quiz (presidents, teams, gods...), plus list sizes
tools/check-overland.mjs   Checks Overland's borders against the maps, and that there are plenty of routes
tools/check-rounds.mjs     Checks the quizzes played in rounds: answers, titles, pictures and clips
tools/build-art.mjs        Fetches the Famous Artworks pictures from Wikimedia Commons and cuts the details (runs in GitHub Actions; delete a picture to have it cut again)
tools/build-photos.mjs     Fetches the photos for Name the Bird, Name the Fish and Name the Plant from Wikimedia Commons, cuts the close-ups and lists who took each (runs in GitHub Actions)
tools/build-tunes.mjs      Fetches the recordings for Name the Tune from Wikimedia Commons, cuts the clips with ffmpeg and lists who made each (runs in GitHub Actions)
tools/build-portraits.mjs  Fetches the portraits for the Kings and Queens learning pages from Wikimedia Commons (runs in GitHub Actions)
tools/check-learn.mjs      Checks the learning pages: nobody and nothing missing, places on their rivers, links and pictures
tools/build-map.mjs        Builds the World Geography map files from Natural Earth and UK boundary data
tools/check-map.mjs        Checks the World Geography and Famous Battles data against the maps (shapes, dots, answers)
tools/build-wiki.mjs       Builds the Wiki Guesser lists from Wikipedia (runs in GitHub Actions)
tools/check-wiki.mjs       Checks the Wiki Guesser data
tools/check-year.mjs       Checks the Quiz of the Year questions (no clue gives its answer away)
tools/build-month.mjs      Gathers a month's news from Wikipedia for Quiz of the Month (runs in GitHub Actions)
tools/month-guide.md       How each Quiz of the Month is written: the style, the steps and the file's format
tools/check-month.mjs      Checks every Quiz of the Month; tools/news-check.mjs has the checks both news quizzes share
js/shared/news-quiz.js     The news quizzes (Quiz of the Year, Quiz of the Month): one clue at a time, a minute each
CONTRIBUTING.md            The rules for every change: answer boxes, copy, design, checks
about.html                 About: what the site is and its sources (linked from the home screen)
privacy.html               What's counted, with a switch to stop it (linked from the home screen)
feedback.html              Contact Us: a message, and an email address for a reply, read on the admin page
settings.html              Settings: the clock, vibration, appearance, text size, play counts, clearing scores
js/shared/apply-settings.js  Puts the settings on the page; in the head of every page, before anything is drawn
js/shared/settings.js      Reads and changes them, and buzz() for vibration (use it, not navigator.vibrate)
achievements.html          Achievements: a wall of badges, opened from the account menu
js/shared/achievements.js  What each achievement takes, worked out from the saved scores. To add one, add it to the list there
                           and its drawing to BADGES in icons.js, then run check-achievements
js/shared/account.js       The top bar's buttons on the home and category pages and every quiz's start screen, and the account menu
js/shared/search.js        The search button beside it: suggests quizzes as you type. search-index.js is what it finds, with the
                           other words people might type for each quiz
your-scores.html           Your Scores: the best score in every game finished in this browser
move-scores.html           Move Your Scores: takes them to another browser with a code (js/shared/move.js)
js/shared/home-screen.js   Offers the Home Screen app, once, after a second finished game; and from Settings
js/shared/all-games.js     Every game on the site, with the id its results are saved under
js/shared/compare.js       "You beat 71% of players" on the results screens, from the play counts
js/shared/carry-on.js      Unfinished games, kept after every answer so players can carry on later
js/shared/scores.js        Every quiz's saved results together
js/shared/telemetry.js     Anonymous play counts: 'visit', 'start', 'finish' and 'claim' events
telemetry/                 The Cloudflare Workers that store those counts and show the admin dashboard
                           (see telemetry/README.md)
```

## Adverts

`js/shared/advert.js` puts one small Google AdSense advert on every results screen, under the buttons and above the
answers. It is off while `SLOT` is empty: nothing shows and nothing loads from Google. To switch it on:

1. Get the site approved in AdSense. `ads.txt` in the top folder and the `google-adsense-account` tag in
   `index.html` prove to Google that the site is ours, so no Google code is needed before then.
2. In AdSense, publish a European regulations message for the site (Privacy & messaging), with a "Do not consent"
   button beside "Consent". It must be live before the adverts are.
3. Leave Auto ads off, or Google can add adverts anywhere its script is loaded.
4. Create one display ad unit, then fill in `SLOT`, and bump `VERSION` in `sw.js`. The privacy page changes
   its wording by itself. Any other page that says there are no adverts needs changing by hand (check the About page).
5. On a phone, check the consent message, Google's own link for changing that choice, and a second game after the
   first: nothing from Google may cover a quiz.

Never click the adverts on our own site: Google closes accounts for it.

## Add a quiz

1. Create `quizzes/<id>/` with an `index.html` that loads `css/base.css` and `css/quiz.css` (copy `quizzes/flags/` as a starting point).
   For a timeline, clue or list quiz, copy one of the engine quizzes instead (say `quizzes/nfl/`): a stub
   `index.html`, `data.js` with the pages, a short `app.js` with the wording, and `wiki.js` with the
   Wikipedia article for each answer (missed answers on the results screen link to it).
2. Add an entry to `js/registry.js`, inside its category.
3. Add the new files to `SHELL` in `sw.js` and bump `VERSION`.
4. For an engine quiz, add it to `tools/check-quizzes.mjs` and run `npm run check-quizzes`.
5. Add its one-line challenge to `CHALLENGES` in `tools/build-cards.mjs` and run `npm run build-cards` (needs Playwright, see
   the script), which draws its link preview card and writes the tags. `npm run check-cards` checks every page has them.
6. Give each new page a description in `tools/descriptions.mjs` (before step 5), then run `npm run build-pages`, and again
   whenever a page's scripts import something new. `npm run check-pages` says if it's out of date.

## Great Discoveries

"How Did They Find It?", ten a round out of the list in `quizzes/discoveries/data.js`. Each has three clues, worth 3, 2 and 1:
how it was found, why it mattered, and who and when. The first comes with a drawing of the experiment, in
`quizzes/discoveries/drawings.js` under the same id, drawn in code from a few shapes so it works in light and dark. To add one,
write both, check the facts, and run `npm run check-rounds`, which also makes sure no clue or label gives the answer away.

## History, Sport, Religion and Mythology, Science and Nature

All built on the timeline engine, in three styles:

- **Timelines**: US presidents, kings and queens of Scotland, kings of France, Roman emperors, Chinese
  dynasties, World Cup winners, books of the Bible. A box per entry in order, with dates
  (or a place in the order) as the clue.
- **Clue quizzes** (`clue: 'wide'`): Greek, Roman, Norse and Egyptian gods, Greek mythology, planets and
  moons, space missions, units. A phrase as the clue, which never contains an accepted answer (checked).
- **Lists** (`mode: 'list'`): NFL, NBA, NHL and MLB teams by division, Premier League clubs by region. Blank boxes
  filled in any order; a wrong guess doesn't use up a box but is counted. In the full game, a team typed on the
  wrong page is filled in on its own. Pages with a `group` (AFC, NFC) are listed under one heading per group,
  with a game for the whole group.

Every engine quiz is played as one scrolling list with a sticky heading per page (house, era, division,
section), not page by page, and pages aren't games of their own:

- `layout: 'continuous'`: one list and just the full game (History, Premier League, World Cup, the mythology quizzes).
- `layout: 'tabs'`: where a quiz splits naturally in two (Books of the Bible), one tab per
  `group` at the top of the quiz, each its own list, and only the full game.
  `tabLabel` shortens a long group name for its tab.
- `layout: 'board'` (NFL, NBA, NHL, MLB; list mode): one answer box at the bottom and every division on one screen, a column per
  group (AFC, NFC). A right team drops into its division as soon as it's typed. Only the full game.
  The Periodic Table is one of these with a board of its own (`drawBoard` in its `app.js`). Its results show the table
  again with the missed elements in red (`drawResults`).

`hard: { title, detail }` adds a choice of Normal or Hard above the main button: Hard is the same list with only the dates, saved as a game of
its own (`hard`). The kings and queens of England and Scotland, prime ministers, presidents, kings of France and Roman
emperors have one. `veryHard` adds a third choice, Very Hard, for a game with a page of its own (Kings and Queens of England, below).
Where two entries have the same dates (Otho and Vitellius, both 69), they go in order.

The Science and Nature quizzes, Great Composers and the Words and Ideas quizzes (Word Origins, Latin Phrases, Collective Nouns,
Ologies, Great Philosophers, Political Thinkers, Great Economists, Isms) are clue quizzes too.

Answers are matched by `js/shared/names.js`. A form written with a leading `=` must be typed exactly, for names
a slip away from another answer (Freyr and Freyja). When a league changes (a team renamed or moved, a club's
first Premier League season), edit its `data.js`, give any new answer a Wikipedia title in `wiki.js` (the exact
article title, not a disambiguation page; the prime ministers and presidents are keyed by person), and run
`npm run check-quizzes`.

## Famous Battles

World Geography's page with games of its own: `quizzes/battles/app.js` hands the `games.js` beside it to
`quizzes/map/map-quiz.js`, as `quizzes/map/app.js` does with its own. Each battle is a dot with a year, a clue and its Wikipedia article. After changing
them, run `npm run check-map`.

## Bones of the Body

World Geography's page again, with four drawings in place of maps: the skeleton, the skull, a hand and a foot
(`quizzes/bones/games.js` for the bones, `quizzes/bones/maps/` for the drawings). `tools/build-bones.py` draws them from a
3D scan and says what it needs. After changing them, run `npm run check-map`.

## Overland

Get from one country to another by naming the ones on the way. `quizzes/overland/borders.js` says which countries share a
land border on the Europe, Africa and Asia maps (World Geography's), and `routes.js` finds the shortest way and the
journeys worth setting (at least three countries between the ends). Each route is saved as 1 out of 1 if it was the
shortest, so the totals count them. After changing the borders, run `npm run check-overland`.

## The Daily Five

Called Five Clues until December 2026, so its folder, saved scores and links still say `five-clues`. A daily game: one question a day, with five clues, the hardest first, changing at midnight UK time. The page has today's game and
a calendar of the ones before, each at `?d=2026-12-26`. The questions are in `quizzes/five-clues/data.js`, and
`schedule.js` says which day each one is. To add more, put them in `data.js` and their ids at the **end** of `ORDER`
(moving the others would change games people have played). What a player scored is kept in their browser, by day.

Games to come can be seen, changed and added on the admin page (`/five-clues` on kg-admin). Changes are kept in the
database by day and win over `data.js`; the page gets them from kg-ingest (`games.js`), and plays the written game if it
can't. `rules.js` says what a game needs, for the admin page, the quiz and `npm run check-rounds`.

Shakespeare's Plays, Best Picture Winners and Classic Novels have the same clues (`js/shared/five-clues.js`), but one random
question after another: the ones a player has done are kept in their browser and don't come up again until all are done, or
they start again. Their clues are in each quiz's `data.js`. After each Oscars ceremony, add the new Best Picture winner to `quizzes/best-pictures/data.js` and
`wiki.js`, and raise its size in `tools/check-rounds.mjs`.

Check facts before adding one, then run `npm run check-rounds`.

## First Lines

"Name the novel or poem", ten a round out of the list in `quizzes/first-lines/data.js`. Each has three clues, worth 3, 2 and 1:
the first line, what it's about, and who wrote it and when (`js/shared/three-clues.js` draws them, `css/three-clues.css` styles
them). Only works that are out of copyright: published before 1930 by a writer who died more than 70 years ago, and in an old
translation that's out of copyright too. Check the line against the text, then run `npm run check-rounds`, which also makes sure
no clue gives the answer away.

## Famous Artworks

Ten a round out of the list in `quizzes/artworks/data.js`, shown as a detail first. To add one (the artist must have
died at least 70 years ago), add an `art(…)` line with its `crop`, the detail's left, top, width and height as shares of
the picture, and push it to a branch: the "Fetch Famous Artworks pictures" action fetches the picture, checks that
Wikimedia Commons lists it as public domain, cuts the detail and commits both. Then run `npm run check-rounds`.

## Name the Bird, Name the Fish and Name the Plant

Ten a round out of the list in each one's `data.js`, shown as a close-up first. To add one, add a line to the list with `null`
for its `crop` and push it to a branch: the "Fetch quiz photos" action fetches the main photo of its Wikipedia article (or `file`),
checks that its licence allows it to be used, and lists the photographer in `photos.js`. Look at the photo, set
`crop` (the close-up's left, top, width and height as shares of the photo) and push again. Then run `npm run check-rounds`.
Another quiz like these needs its own folder, with an `app.js` like theirs, and a line in `LISTS` in `tools/build-photos.mjs`.

## Flags

Flags are defined in `quizzes/flags/data.js`; each `code` is the file name in `images/flags/`.
Check the two stay in sync:

```
node tools/check-flags.mjs
```

Flags that flag-icons doesn't have (the international organisations) come from Wikimedia Commons: add the file's name to
`FILES` in `tools/fetch-flags.mjs` and push, and a GitHub Action (`fetch-flags.yml`) fetches what's missing onto the
branch. Add each one's source and licence to `LICENCES.txt`. A flag whose writing gives the answer away goes in `HIDDEN`
(`quizzes/flags/data.js`) and `HIDE` (`tools/hide-flag-text.mjs`), which covers the writing for the quiz.

Missed flags, and missed countries, capitals and regions on the maps, link to Wikipedia from the results. The article
is the place's name unless `js/shared/place-titles.js` says otherwise. After adding a place, run `npm run check-titles`.

In the results, a wrong answer has a **Count it?** button (`js/shared/count-it.js`) that sends what was typed to the
play counts, where the admin page lists it. It never changes the score.

See `LICENCES.txt` for flag image licences.

## Kings and queens of England

Monarchs are defined in `quizzes/monarchs/data.js`, one page per royal house. Each monarch lists the
answers it accepts; regnal numbers can be typed as Roman or ordinary numerals and must match exactly.
After changing the data, check it:

```
node tools/check-monarchs.mjs
```

Very Hard Mode (`quizzes/monarchs/very-hard/`) is played in rounds of ten with `js/shared/rounds.js`. Each question is a
random year: name a monarch who reigned in it, then pick what they're known for out of four, a point each. No year or
monarch comes up twice in a round. `years.js` works the years out from the reigns in `data.js`, leaving out a few that are
disputed, and `facts.js` has what each monarch is known for. The wrong options are facts about the monarchs nearest in
time, so a new fact has to be false of them (or put the pair in `APART`). The same check covers both.

## Learning pages

A page to learn a quiz's answers from, opened by the Learn link at the foot of the block where the quiz is started: outlined, with a book, under Play. (What starts the quiz is solid black and says Play: see .mode-main and .learn-link in css/quiz.css.) One item is shown at a time,
with the bigger picture fixed above it:

| Page | The bigger picture | Opened from |
| --- | --- | --- |
| `learn/uk-rivers/` | the river on a map of the UK | Rivers of the UK |
| `learn/countries/` | the country and its neighbours on a map of its continent, or of the world (`?of=africa`, `?of=world`) | every Countries and Capitals quiz, and Overland |
| `learn/places/` | the river, mountain range, lake, sea, site, state or county on the quiz's map (`?of=` is the quiz: `?of=europe-rivers`) | the rest of World Geography |
| `learn/flags/` | the flag, over a strip of its whole set (`?of=` is the set: `?of=us`; the sovereign states if it doesn’t say) | Flags |
| `learn/battles/` | the battle on the quiz's map, and a line of dates | Famous Battles (Europe, then the rest of the world) |
| `learn/monarchs/`, `learn/pms/` | the reign or term on a line from the first to today | Kings and Queens, Prime Ministers |
| `learn/us-presidents/`, `learn/scottish-monarchs/`, `learn/french-monarchs/`, `learn/roman-emperors/`, `learn/chinese-dynasties/` | the same line | the quizzes of the same names |
| `learn/nfl/`, `learn/nba/`, `learn/nhl/`, `learn/mlb/`, `learn/premier-league/` | the team's ground on a map | the same |
| `learn/world-cup/` | a row of every tournament | World Cup Winners |
| `learn/roman-gods/`, `learn/norse-gods/`, `learn/egyptian-gods/`, `learn/greek-myths/` | everyone on one board, with those linked to each other tinted | the same |
| `learn/bible-books/`, `learn/units/` | everything on one board, in the quiz's groups | Books of the Bible, Units of Measurement |
| `learn/space-missions/`, `learn/discoveries/`, `learn/best-pictures/`, `learn/novels/`, `learn/composers/` | a row in order, to slide along | the same |
| `learn/bones/` | the bone on the quiz's drawing (`?of=skeleton`, `skull`, `hand` or `foot`) | Bones of the Body |
| `learn/planets-and-moons/` | the planet in order from the Sun, and its moons | Planets and Moons |
| `learn/periodic-table/` | the element in the table | Periodic Table |
| `learn/greek-gods/` | the god in the family tree | Greek Gods |
| `learn/shakespeare/` | the play on a chart of when they were written | Shakespeare's Plays |
| `learn/artworks/` | the picture in a strip of all of them, oldest first | Famous Artworks |

Previous and next, a sideways swipe, the arrow keys and "See all" move between
items, and each has its own address (`learn/uk-rivers/#severn`).

The items and their order come from the quiz's data, so a new one needs an entry in the page's own
`data.js` too, which starts with what each part is for (Henry VIII's wives are in `learn/monarchs/wives.js`, and who was
king or president in each prime minister's time in `learn/pms/rulers.js`; the countries have a file for each continent). Every page
tells each story under its own title (`stories`), and then where it comes in the wider story (`fits`): name
people and say who they are each time, as pages are read one at a time. Write for somebody who knows nothing about the subject:
say what happened and why in plain words, one step at a time, rather than hinting at it ("a place of its own", "went its own way").
Each part has to make sense without the picture or the other parts, so don't write "that's the mountain on the shield" or "the other
flag with a woman": say which mountain, and whose flag. The territories' flags (`learn/flags/terr.js`) are the model. Summaries are in our own
words, with facts from the Wikipedia article each page links to. Portraits are fetched by GitHub Actions when
`tools/build-portraits.mjs` or the wives change on a branch, along with the credit shown under them.

Numbers that change (how many live in each country, how many moons each planet has) are from Wikipedia in December 2026.
Titles won, grounds and the like are right up to December 2026: look over the sport pages after each season.

The number of moons goes up every so often, when more are found: it's `moons` in `learn/planets-and-moons/data.js`.

To add a page for a quiz with a list of answers: a stub `index.html`, a `data.js` keyed by the quiz's ids, an `app.js` that calls
`startTopic` (js/shared/learn-topic.js) with one of the pictures from js/shared/learn-pictures.js, and its parts in `TOPICS` in
tools/check-learn.mjs. Anything else calls `buildLearnPage` (js/shared/learn-page.js), draws the bigger
picture and calls `startLearn`, and a `learn` link on the quiz. js/shared/learn-map.js and js/shared/learn-line.js have the
map and the line of dates.

```
npm run check-learn
```

## Prime ministers of Great Britain

A timeline quiz like the kings and queens, using the same engine (`js/shared/timeline.js`). Defined in
`quizzes/pms/data.js`: each prime minister once in `PEOPLE`, then their terms in order, split into eras.
There's a box per term, so Gladstone is named four times. Titles are optional when typing ("Lord Liverpool",
"Liverpool"). When the prime minister changes, add a person and a term and run:

```
node tools/check-pms.mjs
```

## World Geography

The page is laid out as the History category is. It is a card for each section (`SECTIONS` in `games.js`), and each card
opens that section's list of games, as cards, the same page at `?s=<id>`: Countries and Capitals, States and Counties,
Rivers, Lakes and Seas, Mountain Ranges, and World Heritage Sites. Countries and Capitals lists the regions (World,
Europe…) instead (`byRegion`), and a region's page has a Countries, Capitals or Outlines picker above Play. Rivers,
Lakes and Seas has a switch above its list. Each game has its own page at `?g=<id>`: a coloured block with "Name the
Country" (from the game's `noun`), Play and its Learn link. Famous Battles and Bones of the Body are the same page with
one section, so they open on their list of games. Flags works the same way: a card for each set of flags, and each
set's page at `?g=<id>`, where Sovereign States has a Full or Quick 30 picker.

Every game page has the same parts: a heading over Play ("Name the Monarch"), a line with the count, a picker if there's
a choice of how to play (Normal, Hard, Very Hard; Full, Quick 30; a map; a list: `js/shared/mode-picker.js`), the Play
button, which then names the choice and says what it means ("Play Hard", "No hints. Just dates of reign"), and the Learn link at the foot of the block. Clearing saved
scores is only on the Settings page.

Most lists have the whole world first, then the six regions (Europe, Asia, Africa, North America, South America,
Oceania). The world's games have every country and capital, the oceans and seas, and every mountain range, river and
lake in the regions' games (`topics/world-list.js` puts them together), on a world map (Equal Earth projection). World
Heritage Sites has the regions only. States and Counties has a game for each UK nation, and German, US, Canadian and
Australian states. Every game works the same way: tap a place on the map (or its dot), type its name. Country Outlines
is the exception: it shows one country's outline at a time, as Flags does, and the map comes back for the results.
Countries under 2,500 km² are left out. (Its game ids end in `-shapes`, from its old name, so saved scores still count.)

```
quizzes/map/data.js               Regions and their countries (names, accepted answers, capital coordinates)
quizzes/map/topics/*.js           Rivers, ranges, lakes, heritage sites, states and counties, per region
quizzes/map/games.js              The sections, and every game in the order it's listed
quizzes/map/maps/<region>.js      Country outlines for a region, or world.js for the whole world (generated)
quizzes/map/maps/outlines.js      Each country on its own, for Country Outlines (generated)
quizzes/map/maps/<region>-features.js   That region's rivers, lakes and ranges (generated, same projection)
quizzes/map/maps/<uk|us|...>.js   County, state and province outlines (generated)
quizzes/map/maps/uk-nations.js    The UK's four nations, for Rivers of the UK; uk-features.js has its rivers (generated)
tools/mapkit.mjs                  Projection, clipping, simplification and SVG paths, used by build-map
```

How each list was chosen is at the top of its file in `topics/`: rivers by drainage basin, ranges by Natural
Earth's prominence rank, lakes by surface area, heritage sites by fame and visitor numbers. The UK games
are England's ceremonial counties, Scotland's council areas, Wales's preserved counties and Northern
Ireland's counties. All four use one map (`maps/uk.js`); a game with `frame` opens zoomed to its own places
and greys out the rest.

Rivers of the UK (`UK_RIVERS` in `topics/rivers.js`) has a map of its own. Its rivers come from
OpenStreetMap, as Natural Earth has only a few: `tools/fetch-uk-rivers.py` downloads them into `uk/rivers.geojson`
(run it after cloning `uk` below), and `build-map.mjs uk-features` picks out each one's main course. Several rivers
share a name (three Avons, two Dees), so each of those needs a `detail`.

The heritage sites are dots placed from coordinates in `topics/heritage.js`. Everything else is drawn
from map files built from open data. Get the sources (Natural Earth, public domain; UK boundaries from ONS
wards, OGL, and townlands.ie, ODbL):

```
git clone --depth 1 --filter=blob:none --sparse https://github.com/nvkelso/natural-earth-vector ne-repo
git -C ne-repo sparse-checkout set --no-cone /geojson/ne_10m_admin_0_countries.geojson \
  /geojson/ne_10m_admin_0_countries_gbr.geojson \
  /geojson/ne_10m_admin_1_states_provinces.geojson /geojson/ne_10m_rivers_lake_centerlines.geojson \
  /geojson/ne_10m_lakes.geojson /geojson/ne_10m_geography_regions_polys.geojson \
  /geojson/ne_10m_geography_marine_polys.geojson
git clone --depth 1 https://github.com/evansd/uk-ceremonial-counties uk
pip install pyarrow requests shapely && python3 tools/fetch-uk-rivers.py
node tools/build-map.mjs --ne ne-repo/geojson --uk uk all     # or one map: world, europe, europe-features, uk…
node tools/check-map.mjs
```

`ne-repo/` and `uk/` are ignored by git. After changing a list in `topics/`, rebuild that region's
`-features` map and `world-features` (or the state/county map) and run the check: it makes sure every place has a shape, every
dot lands on its own place, and no answer is accepted for two places in the same game. Every results screen
shows the game's map with the places you missed in red and named (the map moves from the quiz to the results
screen; see `showResultsMap` in `map-quiz.js`). The results screen of
every game but countries and states lists every answer with a link to Wikipedia: give each new place its article in
`topics/wiki.js` (the check fails until it has one).

To add a region (say Antarctica): add it to `REGIONS` in `quizzes/map/data.js` with its countries (or none),
add its frame and projection centre to `FRAMES` in `tools/build-map.mjs`, add its lists to the files in
`topics/`, build `<region>` and `<region>-features`, and add the map files to `SHELL` in `sw.js`. Add its
id to `AREAS` in `games.js`, and it appears in every list. A region whose smallest countries are specks at full size (Caribbean and Pacific islands) can set `maxZoom`
to allow closer zooming.

## Wiki Guesser

Ten Wikipedia pages a round, drawn at random. Each page shows the categories it's in, and the player has one
guess before the answer is shown with the page's opening sentences and a link to it. If a guess is marked
wrong but the player thinks they had it, Close Enough on the answer screen gives half a point.

There are four lists, each a game with its own best score:

- **Science** and **Sport**: the better-known vital articles on each topic, people included. Science takes the
  Level 4 sections Biology and health sciences, Physical sciences and Mathematics, plus the scientists in People;
  Sport takes every Level 4 and [Level 5](https://en.wikipedia.org/wiki/Wikipedia:Vital_articles/Level/5) article
  under a sports heading. Each candidate is ranked by its page views over the last 12 months and the best known
  kept (700 before the guessability check), with at most a set number from any one heading, so one field or sport
  (American football, say) can't take over. The settings are in `LISTS` in `tools/build-wiki.mjs`; the build log
  shows the headings, the counts kept from each and the pages around the cut.
- **In the News**: distinct topics (not people, elections, disasters or other dated events) in the news over the
  last 12 months, from two sources. First, the articles in bold in the Main Page's
  [In the news](https://en.wikipedia.org/wiki/Template:In_the_news) box, read as the box stood twice a day, less
  people (Wikidata "human") and dated events (a year or ordinal in the title, a Wikidata point in time, or an
  event word such as election, earthquake or ceremony); each keeps its headline from the box. Then trending
  topics: Level 4 vital articles, less people and countries, whose monthly page views jumped at least 2.5 times
  above usual (thresholds at the top of `tools/build-wiki.mjs`). The answer screen shows the month, with the
  headline, or "Trending on Wikipedia" and why, from the first of: its own row in
  that month's weekly [Top 25 Report](https://en.wikipedia.org/wiki/Wikipedia:Top_25_Report); a line linking it
  in that month's daily [Current events](https://en.wikipedia.org/wiki/Portal:Current_events) pages; a Top 25 note
  that links it; or a sentence in the article itself naming that month (each also tries the month before). With no
  reason found it shows just the month (`TREND_NEEDS_REASON` would leave those out). The build log lists what was left out and the trending scores.
- **Hard**: the [Vital Articles (Level 4)](https://en.wikipedia.org/wiki/Wikipedia:Vital_articles/Level/4),
  about 10,000 articles, of which about 7,200 have enough categories to be guessable. Its game id is still
  `round-10`, so best scores from before the lists were added stay with it.

```
quizzes/wiki-guesser/categories.js          Which categories are similar enough to group ("+ 2 similar categories"),
                                            and which pages are guessable. Every visible category is kept except one
                                            that names the page or one of its answers ("History of Antioch" on Antioch)
quizzes/wiki-guesser/answers.js             Short forms also accepted: "Relativity" for General relativity, "Dreyfus"
                                            for Dreyfus affair, "Myanmar earthquake" for 2025 Myanmar earthquake (only
                                            where no other page in the list has them)
quizzes/wiki-guesser/data/<list>/index.js   Every title in the list (for near-miss checks); <n>.js holds ten pages
                                            each, so a round downloads only the pages it uses
quizzes/wiki-guesser/data/<list>/build.log  The last build's report: counts, skipped pages, samples
```

Each page accepts its title, its Wikipedia redirects, its English label and aliases on Wikidata ("UK",
"Britain", "WW2", "Koran") and the short forms in `answers.js`, with a slip or two in the spelling, but never another page's name.

The data is generated: don't edit it by hand. Building needs internet access to Wikipedia, so it runs in
GitHub Actions (`.github/workflows/build-wiki.yml`) whenever `tools/build-wiki.mjs`, `categories.js` or
`answers.js` changes, and commits the result to the branch. On the 1st of each month it rebuilds In the News
on `main`, so that list stays a rolling 12 months. To refresh any list from Wikipedia, run the workflow from the
Actions tab ("Run workflow") and name the lists. Locally, with internet access: `npm run build-wiki` (or
`node tools/build-wiki.mjs --list news`), then `npm run check-wiki`.

## Quiz of the Year

`quizzes/quiz-of-the-year/`: forty clues on the year's news, month by month, one at a time with one guess each
(Enter, as in Wiki Guesser, whose styles it shares, with `css/rounds.css`) and a minute for each: when time runs out, whatever is typed
is sent. The play is kept in localStorage from the first question, so a reload carries on (the question that
was showing counts as out of time); a finished quiz offers Try again and the last go's answers. There's no leaderboard. Close spellings, little words and other names count
(`match.js`, on `js/shared/names.js`), and a wrong guess can be marked "Close enough" for half a point.
Its share text is its own (`js/shared/news-quiz.js`, shared with Quiz of the Month), with Copy and a share icon beside it instead of a Share button: the score, then a square per question, ten to a row (green right,
yellow close enough, red a wrong guess, white skipped or out of time).

The quiz itself is `js/shared/news-quiz.js`, shared with Quiz of the Month; `app.js` only names the questions.
The questions are written by hand in `data.js`, from stories in the Wiki Guesser In the News list (Wikipedia's
news box and pages that trended). Each has its month, the clue, the answer and any other names to accept, and
the Wikipedia page linked after the guess with its opening. The list isn't rebuilt with In the News: it's a fixed
quiz for the year. After changing it, run:

```
npm run check-year
```

It fails if a clue contains one of its own answers, or if an answer would be accepted for two questions.

## Quiz of the Month

`quizzes/quiz-of-the-month/`: fifteen clues on a month's news, played like Quiz of the Year (`js/shared/news-quiz.js`:
a minute each, Try again, Close enough, the same share grid). The home page shows
its banner, "Quiz of the Month: November", for the last 3 days of each month and the first 3 days of the next, in UK
time (`when.js`). The quiz goes live at midnight as the banner comes up; December has none, as Quiz of the Year covers
it. The page plays the month whose banner is showing, else the latest month that has gone live; `?m=2026-11` plays a
given month, and `?m=2026-11&preview` one that hasn't gone live yet.

The questions are written two days before they go live, so there's time to review them, following
`tools/month-guide.md`. Nothing here needs an API key:

1. `.github/workflows/build-month.yml` runs every morning, and from two days before a month's quiz goes live (the
   5th-last day of the month) it runs `tools/build-month.mjs`, which reads the month's news from Wikipedia: every
   day's [Current events](https://en.wikipedia.org/wiki/Portal:Current_events) page, the Main Page's In the news box
   and the weekly Top 25 Report. The stories go in `<month>.txt` on the `quiz-sources` branch, off the live site.
2. The quiz is written from those and from news sites around the world, on a branch named
   `quiz-of-the-month-<month>`, as `data/<month>.js` with the month added to `data/index.json`.
3. `.github/workflows/fill-month.yml` runs on that branch: it looks up each answer's Wikipedia page and adds the
   opening shown after the guess. A page that doesn't exist is left without one, and the check then fails.
4. A pull request has the questions to review. Merging early is fine, as the page hides a quiz until it goes live.

To gather a month's news by hand, run "Gather news for Quiz of the Month" from the Actions tab with the month, or
locally `node tools/build-month.mjs --out news.txt --month 2026-11`.

A written quiz is plain data: edit it by hand if a question is wrong. `.github/workflows/check-news.yml` checks every
edit (and GitHub emails if a line is broken), or run `npm run check-month` locally. The questions come from the
network first (`FRESH` in `sw.js`), so a new month needs no `VERSION` bump.

