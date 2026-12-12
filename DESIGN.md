---
name: Owl Post
description: A private letter, delivered by owl.
colors:
  seal-gold: "#c9a227"
  envelope-blue: "#1e2a52"
  envelope-blue-deep: "#2f3f73"
  owl-buff: "#caa27a"
  owl-belly: "#f3e6d0"
  owl-line: "#2a2118"
  night-ink: "#0b1026"
  night-raised: "#141c3a"
  cream-ink: "#f6ecd8"
  straw-muted: "#a9a28f"
  paper-cream: "#f6ecd8"
  paper-line: "#d8c9a6"
  letter-ink: "#2a2118"
  letter-muted: "#6b5c48"
  error-rust: "#e05252"
  error-text: "#ffd7d7"
typography:
  display:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "2.4rem"
    fontSizeMin: "1.7rem"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  section:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "0.82rem"
    fontWeight: 650
    letterSpacing: "0.12em"
  body:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  letter:
    fontFamily: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif'
    fontSize: "1.24rem"
    fontSizeMin: "1.05rem"
    fontWeight: 400
    lineHeight: 1.78
  hint:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.55
  micro:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "0.72rem"
    fontWeight: 400
    letterSpacing: "0.08em"
rounded:
  xs: "4px"
  sm: "10px"
  md: "12px"
  soft: "14px"
  lg: "16px"
  xl: "18px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
  xxxl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.seal-gold}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.pill}"
    padding: "12.5px 21.6px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.pill}"
    padding: "12.5px 21.6px"
  field:
    backgroundColor: "rgba(246, 236, 216, 0.06)"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.md}"
    padding: "12px 14.4px"
  panel:
    backgroundColor: "rgba(20, 28, 58, 0.72)"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.xl}"
  theme-card:
    backgroundColor: "transparent"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.lg}"
    padding: "12.8px"
  letter:
    backgroundColor: "{colors.paper-cream}"
    textColor: "{colors.letter-ink}"
    rounded: "{rounded.soft}"
    padding: "clamp(1.4rem, 4.5vw, 2.7rem)"
---

# Design System: Owl Post

## Overview

**Creative North Star: "The Night Desk"**

Owl Post is a writing desk after dark. The room is ink-blue and mostly still; a warm lamp picks out cream paper, a gold wax seal, and one small owl waiting at the edge. Everything on screen exists to make that desk feel real enough that a short message becomes something worth keeping.

The materials are paper, ink, wax, and feathers. Original SVG line work supplies the owl, the folded envelope, and the paper swatches, and no third-party art enters the scene. Chrome stays quiet and translucent so the letter itself is the brightest, plainest object in the room.

The system rejects the platform look: no dashboard grids, no glossy card carousel, no chat bubbles, no growth banners. Ornament is limited to the four-point star (✦) that appears on the letter and the seal. Motion is small and physical — a hover lift, a flap opening, an owl hopping once — and it stops entirely under `prefers-reduced-motion`.

**Key Characteristics:**
- Ink-blue night chrome, cream paper, one gold accent.
- Two type voices: system sans for the interface, literary serif for the letter.
- Hand-drawn owls and folded-paper geometry as the only illustration.
- Layered paper depth: translucent panels below, the letter above.
- Soft pill actions, rounded cards, restrained 150–650ms motion.

## Colors

Ink night, amber seal. Dark blue surfaces hold cream paper and a single gold accent, warmed by buff owl feathers.

### Primary

- **Seal Gold** (#c9a227): primary buttons, the current step, the selected card ring, the letter ornament, and the envelope seal. The only saturated accent in the system.

### Secondary

- **Envelope Blue** (#1e2a52): envelope body fill.
- **Envelope Blue Deep** (#2f3f73): the flap and body border, one step deeper so the fold reads.

### Tertiary

- **Owl Buff** (#caa27a): the owl's feather fill.
- **Owl Belly** (#f3e6d0): the owl's belly patch.
- **Owl Line** (#2a2118): the owl's ink outline.

These three live inside the illustration only; never use them for interface fills or text.

### Neutral

- **Night Ink** (#0b1026): page background and the text color on gold buttons.
- **Night Raised** (#141c3a): the translucent panel fill (72% opacity).
- **Cream Ink** (#f6ecd8): primary text on dark chrome, and the letter paper base.
- **Straw Muted** (#a9a28f): secondary text, labels, hints, and footer copy.
- **Paper Line** (#d8c9a6): letter inset border and the paper's top shading.
- **Letter Ink** (#2a2118): body text on paper.
- **Letter Muted** (#6b5c48): the letter signature and secondary text on paper.
- **Error Rust** (#e05252): error border, mixed to 55% for the stroke and 12% for the fill.
- **Error Text** (#ffd7d7): error message copy on dark chrome.

**Theme contract.** All four themes — Midnight Post, Parchment, Snowfall, Hearth — set the same custom-property slots on `.app-shell`: `--bg`, `--bg-2`, `--bg-ink`, `--bg-muted`, `--paper`, `--paper-line`, `--ink`, `--muted`, `--accent`, `--envelope`, `--envelope-dark`, `--owl`, `--owl-dark`, `--owl-belly`, `--owl-shadow`, `--font-letter`, `--font-ui`. The values above are Midnight Post, the default. A theme changes the atmosphere, not the structure.

### Named Rules

**The One Gold Rule.** Gold is for action and selection only: primary buttons, the current step, the selected card ring, the letter ornament, the envelope seal, the owl's beak, and the focus outline. Non-Midnight themes carry their own accent in the same slots. It never colors body copy or a large fill.

**The Paper Wins Rule.** The letter is always the brightest, least textured surface on screen. Chrome may carry gradients, glow, and a masked starfield; paper carries only a soft top shading, a 1px inset line, and ink.

## Typography

**Display / Body / Letter Fonts:** Interface copy uses the system sans stack (`ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`). Letters use a literary serif — `"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif` in Midnight Post, Georgia in Parchment, Optima/Candara in Snowfall, Baskerville in Hearth. The sans is quiet and neutral; the serif carries the hand-written occasion.

### Hierarchy

- **Display** (650, `clamp(1.7rem, 4.5vw, 2.4rem)`, line-height 1.15, tracking -0.01em): one per page as the `h1`; sentence case, never uppercase.
- **Section** (650, 0.82rem, uppercase, tracking 0.12em, Straw Muted): step headings, "Pick a pose", panel headers. Sits at least 2rem above its content.
- **Body** (400, 1rem, line-height 1.6): subtitles and interface prose. Subtitles cap at 38rem for a comfortable measure.
- **Letter** (400, `clamp(1.05rem, 2.4vw, 1.24rem)`, line-height 1.78): letter body on paper, with preserved line breaks and `overflow-wrap: anywhere`. The paper caps at 42rem.
- **Hint** (400, 0.8rem, line-height 1.55, Straw Muted): helper copy, expiry notes, loading and error support text.
- **Micro** (0.7–0.72rem, uppercase, tracking 0.08–0.1em): the expiry pill, step labels, and footer.

### Named Rules

**The Two Voices Rule.** The interface never speaks in the letter serif, and a letter never speaks in the interface sans. The type switch is the moment the product becomes a keepsake.

**The One H1 Rule.** Each screen has exactly one Display heading; section labels are uppercase Section style, never a second Display.

## Layout

The composer is a single column capped at 64rem (`max-w-5xl`) with 20px side padding and 32px vertical padding (48px at `sm`). The reader caps at 48rem (`max-w-3xl`) and centers a reveal stage with a 390px minimum height. Letter paper caps at 42rem inside either.

- **Decorate:** theme cards in one column below 640px, two columns above (`sm:grid-cols-2`); owl poses in two columns, four at `sm`. Cards use 12–16px gaps.
- **Write:** a single panel with the message textarea at a 12rem minimum height, then recipient and sender fields side by side at `sm`.
- **Send:** letter and sidebar stack below 1024px; above, a `1.15fr 0.85fr` grid with the letter on the left.
- **Rhythm:** 48px page lead-in (32px on small screens), 32px between major blocks, 24px inside panels (28px at `sm`), 16px between paired fields, 12px between stacked actions, and 32px above the wizard navigation.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48px. Tailwind's default `sm` (640px) and `lg` (1024px) are the only breakpoints in use.
- **Footer:** separated by a 1px translucent rule, 48px below the content, 0.72rem in Straw Muted.

The layout is mobile-first and never scrolls horizontally; the shell clips overflow-x and fills at least `100dvh`.

## Elevation & Depth

The system is layered paper on a desk, not flat ink and not glowing glass. The shell paints two radial lamp glows — gold from the upper left, owl-buff from the upper right — over Night Ink, then a 1px dot starfield masked to fade out by 72% height. Panels sit one layer above that with a blur and a hairline border. The letter sits highest, lifted by the largest shadow.

**Shadow Vocabulary:**
- **Letter lift** (`0 30px 60px -22px rgba(0, 0, 0, 0.55)` plus `inset 0 0 0 1px #d8c9a6`): the letter article only.
- **Envelope float** (`filter: drop-shadow(0 24px 30px rgba(0, 0, 0, 0.32))`): the closed and opening envelope.
- **Paper swatch** (`0 10px 24px rgba(0, 0, 0, 0.28)`): the tilted paper inside theme cards.
- **Owl lift** (`filter: drop-shadow(0 8px 12px rgba(0, 0, 0, 0.25))`): the owl inside theme cards.
- **Selection ring** (`0 0 0 2px rgba(201, 162, 39, 0.55)`): the active theme card and owl choice.

Panels use `backdrop-filter: blur(6px)` over `rgba(20, 28, 58, 0.72)` and a 1px border at 14% Cream Ink. Buttons and choice cards lift 1–2px on hover; nothing scales.

### Named Rules

**The Lifted Paper Rule.** Only the letter and the envelope earn a large ambient shadow. Chrome gets a hairline border and, when selected, a 2px gold ring — never a heavy drop shadow.

**The Lamp Rule.** Glow comes from the room, not the components: the two radial washes on the shell are the only large light sources. Do not add halos to buttons, cards, or text.

## Shapes

Chrome is soft and rounded: pill actions (`999px`), 18px panels, 16px theme cards, 14px owl choices and letter paper, 12px fields and envelope bodies, 10px envelope flap shoulders, and 4px paper swatches. Borders are always 1px and translucent; selected states double the border with a 2px gold ring rather than thickening the stroke.

The illustration language is folded and hand-drawn: the envelope is a CSS fold (a clipped triangle flap and a circular seal), the paper swatch is rotated -4deg, and the owls are rounded SVG forms with a 2–3px ink outline. The four-point star (✦) is the only ornament and appears at most once per letter or seal.

### Named Rules

**The Hand-Cut Rule.** Shapes may look folded, tilted, or drawn, but never torn, grungy, or skeuomorphic to the point of texture. Paper is a plane with a line, not a photograph.

**The One Star Rule.** ✦ marks the letter and the seal. It is not a bullet, a divider, or a background pattern.

## Components

- **Brand header:** 2.6rem owl mark, "Owl Post" at 1.05rem, tagline at 0.72rem in Straw Muted, optional expiry pill in Micro caps with a 999px border. Left-aligned, wraps below 640px.
- **Buttons:** pill, 650 weight, 12.5px by 21.6px padding. Primary is Seal Gold on Night Ink; ghost is transparent with a 24% Cream Ink border and Cream Ink text. Hover lifts 1px; active keeps the lift; disabled drops to 45% opacity and removes the lift. No background color change on hover.
- **Fields:** 12px radius, 6% Cream Ink fill, 18% Cream Ink border, 12px by 14.4px padding. Labels are 0.78rem, 600 weight, Straw Muted, with the character counter floated right in tabular numerals. Focus turns the border Seal Gold and raises the fill to 9%. Placeholders are 42% Cream Ink. Errors sit in a 10px Rust panel with 0.82rem Error Text.
- **Panels:** 18px radius, blurred Night Raised fill, 14% Cream Ink border, 20px padding (28px at `sm`). Used for the writing form, the send sidebar, and empty/error states.
- **Theme cards:** 16px radius, transparent fill, 16% Cream Ink border, 12.8px padding. The swatch is a 7.5rem-tall miniature scene: radial accent wash, tilted cream paper with three ink rules, and the currently chosen owl at 38% width. Selected state is a Seal Gold border plus a 2px ring.
- **Owl choices:** 14px radius tiles, centered owl at 4.4rem, 0.76rem label. Same selected treatment as theme cards; hover lifts 2px.
- **Step dots:** an ordered list of three items, 1.1rem apart. Numbers are 1.55rem circles with a 22% Cream Ink border; the current number fills Seal Gold with Night Ink text and its label brightens to Cream Ink. Labels are Micro caps.
- **Letter:** 14px radius paper with a radial top shading, 1px inset Paper Line, Display-scale serif body, a centered gold ✦, and an italic right-aligned signature in Letter Muted. Padding is `clamp(1.4rem, 4.5vw, 2.7rem)`; no header, footer, or border chrome inside.
- **Envelope reveal:** a 3:2 envelope, `clamp(230px, 62vw, 340px)` wide, with a floating owl at the top right. Closed: flap down, seal visible, letter hidden. Opening (900ms): the owl hops, the flap rotates 180deg over 650ms, the seal fades over 300ms, the letter rises over 600ms, and the phase switches to open at 1150ms. Reduced motion opens immediately with no hop or float.
- **Empty and error states:** centered panel, a 7rem sleepy owl, a Display heading, one Hint line, and a primary action. Copy stays in the product's quiet voice ("This letter has flown away", "The owl got lost").
- **Footer:** one line of Micro copy in Straw Muted after a hairline rule; it states privacy and expiry, never navigation or marketing.

### Named Rules

**The No Chrome Inside Rule.** The letter contains paper, ink, and one star. No badges, buttons, metadata, or sender avatars are printed on the page itself.

**The One Motion Rule.** A component may move for feedback (hover lift, flap, hop, fade-up) but never loops except the idle owl float. Everything collapses to 0.01ms under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:

- **Do** keep the shell on Night Ink (#0b1026) with the gold and buff radial washes; the reader should feel the same desk in every theme.
- **Do** reserve Seal Gold (#c9a227) for primary actions, selection rings, the current step, the letter star, and the envelope seal.
- **Do** set letter copy in the theme's serif and all interface copy in the system sans.
- **Do** keep paper at #f6ecd8 or the theme equivalent, with Letter Ink (#2a2118) text and a 1px Paper Line (#d8c9a6) inset.
- **Do** use 999px pills for actions and 12–18px radii for surfaces.
- **Do** give the letter and envelope the large ambient shadows and leave panels to hairlines and blur.
- **Do** honor `prefers-reduced-motion` by opening the letter immediately and removing the float and hop.
- **Do** keep illustration strokes at 2–3px in Owl Line (#2a2118) and fills in Owl Buff (#caa27a) and Owl Belly (#f3e6d0).

### Don't:

- **Don't** introduce a second accent color, gradient button, or glowing text; gold is the only accent.
- **Don't** put the interface sans on letter paper or the letter serif in buttons, labels, or navigation.
- **Don't** add dashboard furniture: stat cards, badges, avatars, sidebars, or public navigation.
- **Don't** use a heavier shadow on panels, cards, or buttons than the selection ring and 1–2px lift.
- **Don't** place the star ✦ anywhere except the letter ornament and the envelope seal.
- **Don't** use sharp corners, 2px+ borders, or photographic/grunge paper textures.
- **Don't** write in corporate or growth language; follow the existing voice ("Your owl is away", "This letter has flown away").
- **Don't** quote the letter contents in link previews, page titles, or metadata.
