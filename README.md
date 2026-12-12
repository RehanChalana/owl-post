# Owl Post

A private letter, delivered by owl. Write a short message, choose a paper and an owl,
share the link. The letter stays unlisted, and it flies away after 30 days.

Built with React 19, TypeScript, Vite, Tailwind CSS, and Neon Postgres, deployed on Vercel.

## What it does

- Three-step composer: decorate, write, preview and send
- Four themes and four owl poses, all original SVG
- Private link (`/m/<8-char-id>`), no accounts and no public feed
- Click-to-open envelope reveal, silent, with a reduced-motion fallback
- Server-side storage, 30-day expiry, daily cleanup
- Text-only, rate limited to 5 letters per IP per hour

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript + Vite |
| Styling | Tailwind CSS 3.4 + a small CSS theme layer |
| API | Vercel serverless functions (`api/`) |
| Database | Neon Postgres via `@neondatabase/serverless` |
| Tests | Vitest |

## Local setup

```bash
npm install
cp .env.example .env.local
```

Create a Neon project, open its SQL editor, and run [`schema.sql`](./schema.sql).
Then put the pooled connection string in `.env.local`:

```env
DATABASE_URL=postgresql://...-pooler.../neondb?sslmode=require
IP_HASH_SALT=a-long-random-string
```

For the full flow (UI + API), use the Vercel CLI:

```bash
npx vercel dev
```

`npm run dev` starts Vite only; the composer will render, but `/api` calls need
`vercel dev`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server (UI only) |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm test` | Run the Vitest suite |
| `npm run lint` | Run oxlint |

## API

| Route | Purpose |
| --- | --- |
| `POST /api/notes` | Validate, rate limit, store, return `{ url }` |
| `GET /api/notes/:id` | Return an unexpired note, or 404 |
| `GET /api/cron/cleanup` | Delete expired notes and old rate-limit rows |

Set `CRON_SECRET` in production to require `Authorization: Bearer <secret>` on the
cleanup endpoint. `vercel.json` schedules it daily.

## Data

```sql
notes(id, message, sender_name, recipient_name, theme, owl, created_at, expires_at)
rate_limits(key, window_start, count)
```

`expires_at` is set to `created_at + 30 days`. Reads filter on `expires_at > now()`,
so an expired letter is never served even before the cleanup job runs.

## Deploying

1. Import the repository into Vercel.
2. Add `DATABASE_URL`, `IP_HASH_SALT`, and optionally `CRON_SECRET`.
3. Run `schema.sql` against the Neon database if you have not already.
4. Deploy.

`vercel.json` handles the SPA fallback, API routing, and the daily cleanup cron.

## Design notes

- Message pages send `noindex` and the API sends `X-Robots-Tag: noindex`.
- Link previews are deliberately generic: they never quote the letter.
- The reveal animation is capped at ~3 seconds and respects `prefers-reduced-motion`.
- No deletion in v1. The 30-day expiry is the only retention control.

## License

MIT for the code. The owl and envelope illustrations are original SVG, drawn for this
project.
