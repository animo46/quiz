# Telemetry: anonymous play counts and the admin dashboard

The site is static, so play counts go to two small Cloudflare Workers that share one D1 database
(`kg-telemetry`). Both are free at this scale.

```
js/shared/telemetry.js   In the site: sends 'visit', 'start' and 'finish' events (ENDPOINT at the top)
privacy.html             What's counted, and a switch to stop it in this browser
telemetry/schema.js      The events table (created on first use)
telemetry/ingest/        kg-ingest: public. POST /e from the site's origin (write-only), rate limited,
                         strictly validated. Deletes events older than 13 months every night.
                         Also the Quiz of the Year leaderboard at /lb (leaderboard.js).
                         Also visit counts from Le Tour 2027 at /tour (tour.js).
                         Also changes to The Daily Five's daily games at /five-clues (five-clues.js), up to today's.
                         Also messages from the feedback form at /feedback (feedback.js).
telemetry/admin/         kg-admin: the dashboard, The Daily Five's upcoming games, and feedback. Behind Cloudflare Access, and only for ADMIN_EMAIL.
```

## What is stored

One row per event (and, for a finished round, how each question went: see below): time, a random id from the player's browser (`localStorage` `kg:uid`, no cookie), a random
id for the tab session, the quiz and game, the score and time for a finished round, phone/tablet/desktop,
whether it was opened from the home-screen app, and the country Cloudflare reports. No IP address, no user
agent. Nothing is sent when the browser sends Global Privacy Control or Do Not Track, or the player turns
counting off on the privacy page.

## Where visits come from

A visit that begins on another site (not one that moves between our own pages, reloads or goes back) also gets a row
in `arrivals`: the page landed on, and `ref`, the other site's host name only (`reddit.com`), `app` for the home-screen
app, or `direct` when the browser doesn't say, which includes most messaging apps. Phone, app and link-checking
addresses are filed under the main site (`cleanHost` in `ingest/worker.js`).

To track a link you post, add a label: `https://triv-ia.app/quizzes/flags/?from=webgames` (letters, numbers, dots,
dashes and underscores, up to 40; `utm_source` works too). It's stored as `tag` and shown as "Link: webgames" instead
of the site. The page takes the label off its address, so it isn't passed on when a player shares it. Keep the slash
before the `?`.

On the dashboard, **New** is people never seen before that visit, and **Played** is those who started a game in the
same tab. Deleted after 13 months with the events. Visits from before this was added have no source.

## Questions in each round

A finished round also sends how each question went, as `[name, outcome, typed]` in the quiz's order: `r` right,
`c` close enough, `w` wrong, `s` skipped, `t` out of time, `m` not answered (the round ended first). The name is
the answer's own name (a flag, a monarch, a Wikipedia page title). `typed` is what the player typed for that
question that wasn't exactly right: wrong guesses and accepted near-miss spellings (up to 5, 40 characters each),
so near misses can be seen. In list quizzes a wrong guess isn't tied to one question, so those go in `misses`
for the round (up to 100). These go in the `rounds` table, one row per finish event (`event_id` = `events.id`),
and are deleted with the events after 13 months. A finish event may be up to 32 KB when it carries this list (500 questions at most); every other event
is still held to 1 KB.

The results screens compare a score with everyone's (`GET /compare`, `ingest/compare.js`): totals for one game, with
nothing about any one player, once 20 players have finished it 50 times between them. The request carries only the
quiz and game, and each answer is kept for an hour in the `comparisons` table.

**Move your scores** (`/move`, `ingest/move.js`) keeps a copy of a player's scores in the `moves` table for 24 hours, under a
random 8-character code, so another browser can fetch them. It has no player id. Expired copies are deleted whenever a
new one is made, and once a day.

**Count it?** on a results screen sends a `claim` event: the quiz and game, the right answer and what the player
typed. These go in the `claims` table, once per player for the same answer, and the dashboard lists them under
**Count it?**. They don't change any score, and are deleted after 13 months too.

On the dashboard, **Questions** on a game shows each question's share of right, close, wrong, skipped, out of
time and not answered, with the most common things typed for it, sortable by quiz order, most missed, most
right, most skipped or most typed; list quizzes also show their wrong guesses. **Details** on a
finished round in Latest plays lists how each question went and what was typed. Rounds finished before this was added have no
question details. Two answers with the same name in one game (Grover Cleveland in US Presidents) share a line.

## Leaderboard

`GET /lb?board=year-2026&uid=…` returns the top 50 and the player's own place; `POST /lb` adds a score, once per
browser id (`kg:lb-id`, separate from the play-count id) per board. A row holds the board, that id, the name the
player typed, the score in half points, the time taken and when it was sent. It's created on first use, like the
events table, and kept until the board is deleted.

What a name has to pass (`cleanName` in `ingest/leaderboard.js`):

- 1 to 20 letters, numbers, spaces and a little punctuation, after folding fullwidth and "fancy" Unicode letters
  to plain ones (NFKC). No invisible or right-to-left characters, no accents stacked on accents.
- One alphabet: Latin mixed with Cyrillic or Greek is refused (lookalike letters are the usual way round a filter).
- No links (`site.com`, `www`, `http`).
- A list of rude words, checked with spaces and punctuation removed, lookalike letters and digits-for-letters
  (`sh1t`) folded; short words that sit inside ordinary names (dick, cock, tit) only count as whole words.
- Names that would look like the site speaking (admin, Triv-ia, official) are refused.

Names are shown with `textContent` everywhere (the quiz pages and the admin dashboard), never as HTML.

Scores come from the player's browser, so the board is for fun: someone could send a made-up score with a
script, and clearing the browser's storage allows another go. The Worker refuses scores that couldn't happen in
the real quiz: the wrong number of questions, not a whole or half point, more than 30 seconds a question, or under
a second per point. Month boards only exist from November 2026 up to the current month. Adding a score is limited
to 5 a minute per IP address (on top of 30 requests a minute), the IP held in memory only.

To take an entry off the board, run `UPDATE leaderboard SET hidden = 1 WHERE board = 'year-2026' AND name = '…'`
in the D1 console (`hidden = 0` puts it back).

## The Daily Five

`/five-clues` on kg-admin lists every daily game, with the ones to come first, and each opens into a form: the clues, the
answer, what else to accept and the Wikipedia article. Saving puts a row in the `five_clues` table for that day, which wins
over the game written in `quizzes/five-clues/data.js`; **Put back the original** takes it away again. **Add a game** fills
the first day without one. A change to today's game or an earlier one reaches players within a minute or so. The rules
are in `quizzes/five-clues/rules.js`. `GET /five-clues` on kg-ingest gives the site the changed games up to today and never
a later one. (The written ones can be found in the site's own files by anyone who looks.)

kg-admin has its own copy of the written games, taken when it's deployed: if its build watch paths are set, include
`quizzes/five-clues/*` as well as `telemetry/*`.

## Feedback

feedback.html sends `POST /feedback` with a message (up to 2,000 characters) and, if the player wants a reply, their email
address. They go in the `feedback` table with the time and nothing else: no player id, country or IP address. One IP
address can send 5 a minute, and 200 are taken a day in all. It works when play counts are turned off, as the player
chose to send it. `/feedback` on kg-admin lists the messages, newest first, with a link to reply and a button to delete;
the dashboard shows how many there are. Any left are deleted after 13 months. Nothing tells you a message has arrived.

## Le Tour 2027

tour.triv-ia.app (the `animo46/le-tour` repo) sends its visits here too: `POST /tour`, accepted only from that site
(`TOUR_ORIGINS` in `ingest/wrangler.toml`), which in turn can't use `/e` or `/lb`. One row per event in its own table,
`tour_events`: time, a random id from that site's own storage, the tab session, `visit`, `reach` (a part of the story
read) or `use` (something tried), the stage, the part's name, phone/tablet/desktop and the country. Deleted after 13
months, like the quiz events. The dashboard shows them under Le Tour 2027, apart from the quiz numbers. What's sent, and
the switch to stop it, are described in that repo's README.

## Security

- No secrets in this repo. The admin email is a Worker secret set in the Cloudflare dashboard.
- kg-admin is protected by Cloudflare Access (sign-in at Cloudflare's edge, before the Worker runs). The
  Worker also checks for itself: no Access identity, or an email that isn't `ADMIN_EMAIL`, gets a 403. It
  only answers GET, except for saving a Daily Five game or deleting a feedback message, which has to be JSON sent from its own page. It sends a strict Content-Security-Policy, `no-store` and `noindex`, and puts all text in
  the page with `textContent`.
- kg-ingest can only add rows. It accepts only the site's origins (`ALLOWED_ORIGINS` in `ingest/wrangler.toml`:
  triv-ia.app, www.triv-ia.app and the old animo46.github.io address), bodies up to 1 KB
  matching the expected shape, and 30 events a minute per IP address (Workers rate limiting; the IP is
  never stored). Anyone can still send made-up events with a script, so treat the numbers as a guide.

## Set up (once)

1. Create a free Cloudflare account at dash.cloudflare.com.
2. **Storage and databases > D1 > Create database**, named `kg-telemetry`. Put its Database ID in
   `database_id` in both `ingest/wrangler.toml` and `admin/wrangler.toml`.
3. **Workers and Pages > Create > Import a repository**, connect GitHub and pick this repository.
   Name it `kg-ingest` and set the root directory to `telemetry/ingest`. Deploy.
   Do the same again for `kg-admin`, with root directory `telemetry/admin`.
   (Optional: in each Worker's **Settings > Build > Build watch paths**, set `telemetry/*` and `quizzes/five-clues/*` so other site
   changes don't redeploy them.)
4. In **kg-admin > Settings > Variables and secrets**, add a **Secret** called `ADMIN_EMAIL` with the email
   you sign in to Cloudflare with.
5. In **kg-admin > Access**, choose **Protect this Worker behind Access**, **All traffic**, policy
   **Cloudflare account**, then **Apply Access**. (Cloudflare may ask you to turn on Zero Trust first: the
   free plan is enough.)
6. Put kg-ingest's address plus `/e` in `ENDPOINT` in `js/shared/telemetry.js`, bump `VERSION` in `sw.js`,
   and merge. Counting starts once the new version is live.
7. Open kg-admin's `workers.dev` address and sign in. Anyone else gets Cloudflare's sign-in page, and the
   Worker refuses them even if they get past it.

## Local testing

`npx wrangler dev` in either folder runs a Worker against a local database. For ingest, add
`--var ALLOWED_ORIGINS:http://localhost:8000`. The admin Worker refuses every request locally, because
there's no Access sign-in.
