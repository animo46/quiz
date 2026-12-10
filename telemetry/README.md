# Telemetry: anonymous play counts and the admin dashboard

The site is static, so play counts go to two small Cloudflare Workers that share one D1 database
(`kg-telemetry`). Both are free at this scale.

```
js/shared/telemetry.js   In the site: sends 'visit', 'start' and 'finish' events (ENDPOINT at the top)
privacy.html             What's counted, and a switch to stop it in this browser
telemetry/schema.js      The events table (created on first use)
telemetry/ingest/        kg-ingest: public, write-only. POST /e from the site's origin, rate limited,
                         strictly validated. Deletes events older than 13 months every night.
telemetry/admin/         kg-admin: the dashboard. Read-only, behind Cloudflare Access, and only for ADMIN_EMAIL.
```

## What is stored

One row per event: time, a random id from the player's browser (`localStorage` `kg:uid`, no cookie), a random
id for the tab session, the quiz and game, the score and time for a finished round, phone/tablet/desktop,
whether it was opened from the home-screen app, and the country Cloudflare reports. No IP address, no user
agent. Nothing is sent when the browser sends Global Privacy Control or Do Not Track, or the player turns
counting off on the privacy page.

## Security

- No secrets in this repo. The admin email is a Worker secret set in the Cloudflare dashboard.
- kg-admin is protected by Cloudflare Access (sign-in at Cloudflare's edge, before the Worker runs). The
  Worker also checks for itself: no Access identity, or an email that isn't `ADMIN_EMAIL`, gets a 403. It
  only answers GET, sends a strict Content-Security-Policy, `no-store` and `noindex`, and puts all text in
  the page with `textContent`.
- kg-ingest can only add rows. It accepts only the site's origin (`ALLOWED_ORIGINS`), bodies up to 1 KB
  matching the expected shape, and 30 events a minute per IP address (Workers rate limiting; the IP is
  never stored). Anyone can still send made-up events with a script, so treat the numbers as a guide.

## Set up (once)

1. Create a free Cloudflare account at dash.cloudflare.com.
2. **Storage and databases > D1 > Create database**, named `kg-telemetry`. Put its Database ID in
   `database_id` in both `ingest/wrangler.toml` and `admin/wrangler.toml`.
3. **Workers and Pages > Create > Import a repository**, connect GitHub and pick this repository.
   Name it `kg-ingest` and set the root directory to `telemetry/ingest`. Deploy.
   Do the same again for `kg-admin`, with root directory `telemetry/admin`.
   (Optional: in each Worker's **Settings > Build > Build watch paths**, set `telemetry/*` so other site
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
