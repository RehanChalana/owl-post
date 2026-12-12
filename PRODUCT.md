# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People sending a short private letter to someone they already know — a friend, family member, or partner — for a thank-you, a thinking-of-you, or a small occasion. The sender composes on the web in one sitting; the recipient opens a private link, usually on a phone, with no account and no prior knowledge of the product.

## Product Purpose

Owl Post lets someone write a short letter, dress it in a paper theme and an owl, and send it as a private link that the recipient opens with an envelope reveal. It exists to make a small personal message feel like a keepsake rather than a message. Success is the sender feeling the letter was worth sending and the recipient opening it with delight — not traffic, retention, or engagement metrics.

## Positioning

The ritual and the original art: choosing an owl and a paper, the literary tone, and the envelope reveal, all carried by hand-drawn SVG illustration made for this project. A generic link-sharing tool or e-card product could copy the mechanics but not that combination of ceremony and original craft. The owl is the delivery device, not a mascot bolted on.

## Operating Context

- Sender: a three-step composer (decorate, write, preview/send) in a browser, desktop or mobile.
- Delivery: the sender copies or shares an unlisted link through whatever channel they already use to talk to the recipient.
- Recipient: opens the link cold, sees the envelope, taps once, reads the letter, and may send their own.
- No accounts, dashboards, or notification systems sit around the letter.

## Capabilities and Constraints

Confirmed and durable:

- No accounts. Access is the unlisted private link (`/m/<id>`); no public feed, no index.
- Letters expire 30 days after creation. Expiry is the only retention control in v1; there is no manual delete.
- Hosting must stay free to run on Vercel + Neon.

Current implementation, changeable unless the user says otherwise:

- Text-only letters up to 1,000 characters; optional sender/recipient names up to 50 characters; line breaks preserved.
- Four paper themes (Midnight Post, Parchment, Snowfall, Hearth) and four owl poses (Perched, In flight, Sleepy, Chirpy). Theme and pose are stored with the letter and set the reading atmosphere.
- 8-character note IDs, server-side storage, daily cleanup of expired notes, `noindex` on letter pages.
- Rate limit of 5 letters per IP per hour.
- React 19 + TypeScript + Vite + Tailwind on the front end; Vercel serverless functions and Neon Postgres behind it.

Undecided: none recorded yet.

## Brand Commitments

- Name: **Owl Post**. Tagline: “a private letter, delivered by owl.”
- Voice: quiet, warm, and literary, with a light touch of whimsy; short sentences; no corporate or growth language. Existing copy (“This letter has flown away”, “Your owl is away”) is the reference tone.
- The owl, envelope, and paper illustrations are original SVG drawn for this project and are part of the identity; no third-party art.
- The product should feel handmade and small, never like a platform.

## Evidence on Hand

- Working app in this repository with tests (`shared/*.test.ts`, Vitest).
- README documents the flow, stack, data model, and design notes.
- `public/favicon.svg`, `public/og.svg`, `public/og.png`, and the `Owl`/`Envelope`/`Letter` components hold the original artwork.
- No real user testimonials, press, usage data, or case studies exist; do not fabricate any.

## Product Principles

1. The letter is the product. Ceremony and craft around a single message beat a wider feature surface.
2. Privacy is a property, not a setting: no accounts, unlisted links only, nothing public.
3. It is meant to disappear. Thirty days, then gone; no archive to maintain.
4. Stay small enough to run for free and to understand in one sitting.

## Accessibility & Inclusion

- The envelope reveal respects `prefers-reduced-motion` and falls back to an immediate open.
- Focus-visible styles and semantic headings/landmarks are present.
- No formal accessibility standard has been confirmed; treat WCAG AA behavior as the working bar.
