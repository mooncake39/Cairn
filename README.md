# Cairn

A self-hosted grade viewer and calculator for StudentVUE. Log in with your district account to see your grades for every class, how each assignment moved them, and what you'd need on the next test.

Source: https://github.com/mooncake39/gradecompassAPP

## Features

- **Grades list** for each grading period: letter grade, percentage, period, room and teacher per class.
- **Class pages** with a grade-history chart, assignment cards showing how each one moved your grade, category weights and a category breakdown.
- **Hypothetical mode**: edit scores or add made-up assignments and see your grade change, plus a target-grade calculator ("what do I need on the next test?").
- **Auto-refresh** every 5 minutes while the tab is open, a "Last updated" indicator and a refresh button.
- **0–4 rubric classes** shown as a letter and value (e.g. "A 3.8") instead of a percentage.
- **Stays logged in** until you log out: the login is saved in your browser, and the app reconnects by itself when its server session ends.
- **Light and dark mode**, light by default.
- **Demo mode** with made-up grades, no account needed.

## Quick start

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173 and log in with your district (whatever comes before `.edupoint.com` in your StudentVUE address), username and password. Or choose **Try the demo**.

## Hosting

### With Docker

```bash
docker compose up -d --build
```

Cairn then listens on port 3000. `docker-compose.yml` lists the optional settings. Without Compose:

```bash
docker build -t cairn .
docker run -d -p 3000:3000 --restart unless-stopped cairn
```

### Without Docker

```bash
npm ci
npm run build
PORT=3000 node build
```

### Before putting it on a domain

- **Use HTTPS.** Passwords pass through the server, and the session cookie is marked Secure, so logins only stick over HTTPS (or at `http://localhost`). Put Cairn behind a reverse proxy such as Caddy, nginx or Traefik. With Caddy, this is the whole config:

  ```
  grades.example.com {
  	reverse_proxy localhost:3000
  }
  ```

- **Pass the visitor's address through.** Login attempts are limited per visitor address. Behind a proxy every visitor looks like the proxy unless you set `ADDRESS_HEADER=X-Forwarded-For` (Caddy, nginx and Traefik all send it). Set `XFF_DEPTH` if there is more than one proxy.
- **Limit who can use it.** By default anyone who finds the site can use it to log in to any StudentVUE district. To allow only your district, set `ALLOWED_DISTRICT_HOSTS`, e.g. `xx-district-psv.edupoint.com`.
- **Whoever runs a copy can see what passes through it**, including passwords at login. It's meant for personal, family or small-group use.

### What the server does on its own

- Sends security headers on every response: no framing, no MIME sniffing, no referrer, and HSTS over HTTPS.
- Allows one login attempt per account every 3 seconds, and 30 per visitor address every 10 minutes. Extra attempts get HTTP 429 and never reach the district portal.
- Keeps everything in memory, with at most 1000 sessions (the least recently used one is dropped first). Restarting ends all sessions, and browsers then log in again on their own.
- Reports its health at `/healthz`.

## Configuration

Runtime environment variables, all optional:

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3000` | Port the server listens on |
| `DEFAULT_DISTRICT` | (none) | District to use when the login form's district field is left blank |
| `ALLOWED_DISTRICT_HOSTS` | (any) | Comma-separated portal hosts to allow, e.g. `xx-district-psv.edupoint.com` |
| `ADDRESS_HEADER` | (none) | Header holding the visitor's address behind a proxy, usually `X-Forwarded-For` |
| `XFF_DEPTH` | `1` | Number of trusted proxies in front of Cairn, used with `X-Forwarded-For` |
| `LOGIN_ATTEMPTS_PER_IP` | `30` | Login attempts allowed per visitor address every 10 minutes |
| `MAX_SESSIONS` | `1000` | Sessions kept in memory at once |
| `SESSION_TTL_MINUTES` | `30` | Ends server sessions idle for this long (the browser then logs in again by itself) |
| `PORTAL_TIMEOUT_MS` | `20000` | Timeout for each request to the district portal |
| `SECURE_COOKIE` | (automatic) | Set to `false` only when serving over plain HTTP on a trusted home network |

`ORIGIN` can also be set at build time to the public URL; the app has no HTML form posts, so it isn't required.

## Privacy

Cairn has no database, analytics or tracking, and loads nothing from other websites. The server uses your login to fetch grades from your district's portal and keeps them in memory only while your session is active. Your browser saves your login (including the password, in plain text) and your latest grades so the app can reopen instantly and reconnect; **Log out** removes them. The full explanation is on the app's `/privacy` page.

## Development

```bash
npm test           # unit tests (Vitest)
npm run check      # type check (svelte-check)
npm run build      # production build into build/
npm run capture    # dev-only: save your real portal data to capture/output/ (add -- --all for every grading period)
npm run convert    # dev-only: convert capture/output/ and check every class grade against the portal's
```

- `capture/` holds the capture scripts and your real grades. It is git-ignored, and a local pre-commit hook refuses to commit it.
- `npm install` reads `.npmrc` (`legacy-peer-deps=true`), which works around an npm 10 resolver crash on Vitest 5's optional peer dependencies.
- Imports use `#lib/...ts` (Node subpath imports, set in `package.json`), because SvelteKit 3 removed `$lib`.

## Project layout

- `src/lib/server/portal/`: the StudentVUE portal client
  - `login.ts`: form login (a redirect means success)
  - `gradebook.ts`: grading periods, class list, then each class's scores and assignment list, one class at a time
  - `schedule.ts`: period, room and teacher email from the class schedule
  - `map.ts`: converts a refresh into GradeCompass's `Gradebook` format
- `src/lib/server/sessions.ts`: in-memory sessions, a 30-second cache per grading period, one portal refresh at a time per session
- `src/lib/server/throttle.ts`: login limits per account and per visitor address
- `src/lib/server/demo.ts`: the made-up demo gradebook
- `src/hooks.server.ts`: session lookup and security headers
- `src/lib/grades/`: the grade calculation engine (`assignments.ts`, from GradeCompass), the browser's grade cache and auto-refresh (`catalog*.ts`) and a self-check against the portal's grades (`check.ts`)
- `src/routes/(authed)/grades/`: the grades list and class pages
- `src/routes/login`, `src/routes/privacy`, `src/routes/api/`: login page, privacy page and the JSON endpoints (`/api/login`, `/api/gradebook`, `/api/demo/gradebook`)
- `src/routes/healthz`: health check used by Docker
- `Dockerfile`, `docker-compose.yml`: container build and setup

## Credits and license

Cairn is MIT-licensed (see `LICENSE`).

It builds on [GradeCompass](https://github.com/PurelyAnecdotal/gradecompass) by The GradeCompass Authors (MIT). Its grade calculation engine, grades pages, theme and several components are reused or adapted here. It also includes UI components from [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) (MIT). See `THIRD_PARTY_NOTICES.md` for details, and `LICENSE-gradecompass.txt` and `LICENSE-shadcn-svelte.txt` for their licenses.

Cairn is an independent, unofficial tool. It is not affiliated with or endorsed by GradeCompass or Edupoint Educational Systems LLC. StudentVUE and Synergy are trademarks of Edupoint.
