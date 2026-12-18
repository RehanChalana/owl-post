# Owl Post

<p align="center">
  <img src="public/readme-hero.png" alt="Owl Post hero: write a private letter, sealed in wax and carried by owl, with an owl perched on a sealed envelope" width="100%" />
</p>

<p align="center">
  <em>A private letter, delivered by owl.</em><br />
  <a href="https://theowlpost.vercel.app">Try it live</a> ·
  <a href="docs/owl-post-release.mp4">Release video</a> ·
  <a href="#contributing">Contributing</a> ·
  <a href="LICENSE">MIT License</a>
</p>

Owl Post is a small, private letter-writing app with a little ceremony. Pick an owl courier, paper, envelope, wax seal, handwriting, and soundtrack, write a short letter, then share one unlisted link. No accounts, no feed — and the letter vanishes after 30 days.

## Features

- **Guided composer** — one choice at a time: owl → atmosphere & paper → envelope → wax seal → handwriting → letter → soundtrack → seal & dispatch.
- **Plenty of character** — 6 paper atmospheres, 8 envelopes, 9 wax seals, 8 quill hands, and 6 original soundtracks (plus silence).
- **A proper arrival** — recipients get a theme-aware owl arrival, a wax-seal reveal, and their opened envelope kept as a keepsake above the letter.
- **Private by default** — unlisted links only, no accounts, no public feed, noindex on letter pages, 30-day expiry with daily cleanup.
- **Made for any screen** — mobile-friendly composer, downloadable PDF letter, keyboard-friendly controls, and reduced-motion support.
- **Original art** — all owls, envelopes, wax seals, ornaments, and paper designs are hand-made SVG and CSS for this project.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS · Neon Postgres · Vercel

## Run Locally

Requires Node.js 22 or newer and a [Neon](https://neon.tech) Postgres database.

```bash
git clone https://github.com/RehanChalana/owl-post.git
cd owl-post
npm install
cp .env.example .env.local
```

1. Create a Neon project and run [`schema.sql`](./schema.sql) in its SQL editor.
2. Put your connection string in `.env.local` as `DATABASE_URL`, and set a long random `IP_HASH_SALT`.
3. Optionally set `CRON_SECRET` in production to protect the daily cleanup endpoint.

For the full app with API routes:

```bash
npx vercel dev
```

`npm run dev` starts the UI only. Other handy commands: `npm run build`, `npm test`, `npm run lint`.

## Contributing

Contributions are welcome — bug fixes, polish, new ideas, and better copy alike.

1. Open an issue first for anything larger than a small fix, so we can agree on the direction.
2. Fork the repo and branch from `master`: `git checkout -b feat/your-idea`.
3. Keep changes focused and in the existing style. New illustration should stay original SVG/CSS art.
4. Check your work: `npm test`, `npm run lint`, and `npm run build`.
5. Open a pull request explaining the what and why. For visual changes, a before/after screenshot or clip helps a lot.

For bugs, please mention what you expected, what happened, your browser/device, and steps to reproduce. Be kind and constructive — this is a small project made for the joy of it.

## License

The code and original illustrations are released under the [MIT License](./LICENSE) © 2026 Rehan Chalana. Bundled fonts are provided through Fontsource under their respective open-source licenses.

Owl Post is a fan-made project made with affection; it is not affiliated with or endorsed by Warner Bros. or the Harry Potter franchise.

---

Made with mischief, magic & love by [Rehan](https://github.com/RehanChalana).
