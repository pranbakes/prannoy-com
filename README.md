# prannoy.com

Personal site: poems, essays, drawings, projects, and a shelf of books, mentors and music. Next.js (App Router) + Tailwind + Keystatic.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the site, [http://localhost:3000/admin](http://localhost:3000/admin) for the Keystatic editor (redirects to `/keystatic`, where the app actually lives — see note in `keystatic.config.ts`).

Content lives as markdown/YAML files under `content/`, edited either directly or through `/admin`.

## Where things live in `/admin`

- Home: the headline and the line under it, which poem and stanza opens the page, the portrait, the intro and the statement.
- Projects: the rows under "Work" and "Play". Set the column, the order and the small note.
- Drawings: the wall, newest year first. Drag to reorder within a year. The first drawing in the list also hangs in the frame in the room.
- Shelf: the current book and its date, the receipt poem, the lists of books and mentors, and the Spotify playlist under "Now playing". Books can carry a link.
- Editor bio: the third-person bio at the bottom of the Poems page. The footer's "bio" link goes there, and the Home portrait is the download beside it.
- Essays: the ones marked "Featured on homepage" show in the Essays list there. The share image is drawn from the title; upload one only to override it. To give an essay a subtitle, start the body with one italic line and a divider.

The design comes from the poem "The Rocking Chair". `src/styles/globals.css` says where each color is from, and `src/components/room.tsx` draws the room.

## Testing

Pure logic (tag aggregation, essay anchor matching, image sizes, dates) has unit tests, run with Node's built-in test runner:

```bash
npm test
```

## Voice check

Site copy gets linted for AI-writing markers (banned words, stock phrases, em dashes, "not just X, but Y" templates). Rules live in `scripts/voice/rules.ts`; exceptions go in `scripts/voice/allowlist.json`. Poems are skipped.

```bash
npm run voice                         # whole site
npm run voice -- content/about        # one folder or file
npm run voice -- --strict             # warnings fail too
```

It also runs in two places on its own. A Claude Code hook (`.claude/settings.json`) checks every file Claude edits and sends it back to fix errors before moving on. A GitHub Action (`.github/workflows/voice.yml`) checks whatever copy changed on each push to `main`, including Keystatic commits from `/admin`, and annotates the commit.

## Keystatic: local vs. GitHub storage

`keystatic.config.ts` switches storage automatically based on environment — no code change needed to move between them:

- **Local dev** (`npm run dev` or a local `npm run build`): writes directly to the filesystem in `content/`.
- **Deployed with GitHub mode configured** (`NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` is set): reads/writes through the GitHub API instead, via a GitHub App, since Vercel's filesystem isn't writable/persistent.

`keystatic.config.ts` is imported by both server code and the browser-side Keystatic app, so every value the switch depends on has to be `NEXT_PUBLIC_`-prefixed — anything else silently becomes `undefined` in the browser bundle even though it's set correctly on the server. Two real bugs came from missing this (a mode switch on plain `VERCEL`, and a repo name on plain `KEYSTATIC_GITHUB_REPO`) — worth remembering if this ever gets refactored.

Setting up the GitHub App for production editing is a one-time, mostly-manual process — see the walkthrough the assistant provided, or Keystatic's own docs at https://keystatic.com/docs/github-model. Required environment variables (set in Vercel Project Settings → Environment Variables, and in `.env.local` for anything you want to test locally in GitHub mode):

| Variable | Where it comes from | What it's for |
|---|---|---|
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO` | You choose it — `owner/repo` | Which repo Keystatic commits to. Public — the browser builds GitHub API queries from it directly |
| `KEYSTATIC_GITHUB_CLIENT_ID` | GitHub App settings page | OAuth client ID for the app |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | GitHub App settings page | OAuth client secret |
| `KEYSTATIC_SECRET` | Generate: `openssl rand -hex 32` | Signs Keystatic's session cookies |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | The `/apps/<slug>` part of your app's URL | Public — browser needs it to build install/auth links |
| `NEXT_PUBLIC_SITE_URL` | Your production domain | RSS links, sitemap URLs, OG image resolution |
| `BUTTONDOWN_API_KEY` | https://buttondown.com/settings/api | Server-side only, powers `/api/subscribe` |

See `.env.example` for a copyable template.
