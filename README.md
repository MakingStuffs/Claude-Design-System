# Making Stuffs — Design System

> A transparent web development agency led by humans.
> _"No fluff, just honest technical advice and reliable delivery."_

Making Stuffs is a UK-based custom software development and technical consultancy. The brand is built around a running-dog mark traced from the founder's own dog — honest, loyal, energetic, approachable. The visual language follows suit: green-and-white palette, generous whitespace, soft corners, warm typography, subtle motion.

---

## What's in this design system

This repo is the single source of truth for designing Making Stuffs interfaces — marketing pages, client proposals, decks, app screens, prototypes.

### Root files
| File | Purpose |
| --- | --- |
| `colors_and_type.css` | Design tokens — colours, type, radii, shadow, spacing. Import on any page. |
| `SKILL.md` | Claude Skill front-matter — lets Claude Code load this system as a skill. |
| `README.md` | This file — brand narrative, content/visual/iconography fundamentals, index. |

### Folders
| Folder | Purpose |
| --- | --- |
| `assets/` | Logos, imagery, icons — copy _from_ here, never redraw. |
| `preview/` | Single-concept HTML cards surfaced in the Design System tab. |
| `ui_kits/website/` | Marketing website UI kit — real components, real interactions. |

---

## Sources consulted

- **Brand guidelines document** — supplied in the project composer (see chat history). Covers the full palette, typography scale, logo usage, tone, component patterns.
- **Logo mark** — `uploads/Logo Square dark.png` (756×756 PNG, running-dog silhouette in brand green on forest green background). Copied into `assets/logo-square-dark.png`.
- **Additional logo variants referenced but not supplied**: horizontal-dark / horizontal-light lockups, SVG icon, `public/assets/logos/*` paths from the source codebase. Not bundled here — ask for them if you need them.

---

## 1. Brand story & values

**The dog.** Our logo is an SVG silhouette traced from a photograph of our founder's dog. It's a statement of intent, not decoration: pure and honest, loyal, energetic, approachable. Our software _runs_.

**Core values.**
- **Honesty** — transparent communication. We tell you what you need to hear, not what's easiest to say.
- **Quality** — we take pride in our craft. Reliable, tested, maintainable code.
- **Calm confidence** — we don't panic. We diagnose, plan, execute.
- **Approachability** — technology shouldn't be intimidating. We make it accessible.

---

## 2. Content fundamentals

### Voice
We sound like a knowledgeable friend who happens to be a brilliant developer. Confident without being arrogant, technical without being exclusionary. We are _calm_ — no urgency theatre, no exclamation parades.

### Principles
| Principle | In practice |
| --- | --- |
| **Direct** | Say what you mean. Lead with the point. No corporate waffle. |
| **Human** | Write like a person, not a company. "We" and "you." It's a conversation. |
| **Confident** | State things clearly without hedging or excessive caveats. |
| **Helpful** | Every piece of communication serves the reader. What do they need to know or do? |
| **Calm** | Professional composure. Exclamation marks used sparingly. |

### Casing and style
- **Sentence case** for _all_ headings. Not Title Case. Not ALL CAPS.
- **Short sentences.** Vary length for rhythm but lean short.
- **Active voice.** "We build software" — not "Software is built by us."
- **Contractions** are fine and preferred. "We're" not "We are" unless emphasising.
- **UK English** — _colour_, _organisation_, _centre_, _optimise_, _prioritise_.
- **Emoji** — not used in the brand. Skip them in UI copy, navigation, docs.
- **Numbers** — write as digits for counts, spell small ones in prose ("three reasons") when it reads better.

### First / second person
"We" for Making Stuffs. "You" for the reader/client. Avoid "our team" or "the company" — it sounds distant.

### Examples

**Do**
> We build custom software that solves real problems.
>
> Let's talk about what you need.
>
> Here's what we found and how we fixed it.

**Don't**
> Leveraging cutting-edge synergies to deliver best-in-class solutions…
>
> We're the BEST developers EVER!!!
>
> It depends… _(without follow-up guidance)_
>
> As per our previous correspondence…

### Micro-copy rules of thumb
- Buttons: verb-first, short. "Start a project", "See our work", "Get in touch".
- Form labels: sentence case, no colons. Placeholder text is _not_ a label.
- Error messages: plain and specific. "That email doesn't look right" beats "Invalid input."
- Empty states: explain what goes here and how to fill it. Never just "No data."

---

## 3. Visual foundations

### Colour
The system is **green-and-white** dominant — brand green (`#4DCF7D`) for action, forest green (`#14532D`) for heading text and the logo background, an extended Tailwind-aligned green scale for surfaces, borders, and accents. White is the page. Grays are supporting, never dominant. Red is reserved for destructive actions — it's the only non-green hue with semantic meaning.

The _feeling_ of the palette is fresh, a little spring-like, and grounded — never neon, never corporate-teal, never earthy-sage. Greens are _true_ greens, not blue-greens.

### Typography
**Lato** — humanist sans-serif. Weights 100 / 300 / 400 / 700 / 900. It's the only typeface across all touchpoints. Headings run semibold to extrabold; body is 400; bold is used for emphasis and link weight. Line-height is generous (`leading-7` = 1.75rem for body). Headings get `tracking-tight` for a confident, settled feel.

### Spacing
Generous. Let the design breathe. Content caps at **1280px** (`max-w-screen-xl`) centred, with 7rem top padding on mobile and 10rem on desktop to clear the fixed nav. Sections get breathing room; never cram to fit more in.

### Backgrounds
- Default page: pure white.
- Subtle section tints: `green-50` / `green-100`.
- Signature **animated background**: slow-drifting floating green squares (`bg-green-200`, rounded corners, 20–25s cycles) — organic, never distracting. Reinforces the "runs" brand concept.
- Card thumbnail overlay: the signature gradient — `emerald-200 → green-200 → teal-200`. Used _only_ as a gradient, never as standalone swatches.
- No hand-drawn illustrations. No repeating patterns or textures. No photo-collage backgrounds.

### Corners & shape
Generous, soft, consistent. `1rem` (16px) base radius on cards and containers; `14px` on buttons and inputs; `12px` on tags/badges; full-round on avatars and pill buttons. Sharp corners only where functionally required (e.g. code blocks on mobile).

### Shadows
Light and airy. Cards use `shadow` or `shadow-sm`. Elevated / interactive elements can go to `shadow-md`–`shadow-xl`. Interactive brand elements get a **green-tinted shadow** (`0 8px 20px -6px rgba(34,197,94,0.50)`) — never heavy black drop-shadows. The whole shadow system should feel like morning light, not stage spotlights.

### Hover & press states
- **Hover** — slight darken of the fill, or subtle lift (shadow steps up one), or underline appearing on links. Never a hue shift.
- **Focus** — brand focus-green ring (`#16A349`), 2px, 2px offset.
- **Press** — brief shrink (scale 0.98) or a one-step-darker fill. Keep it quick.
- **Disabled** — reduced opacity (~0.5), cursor not-allowed.

### Borders
1px, `#E5E7EB` on light surfaces. Border never carries meaning on its own — pair with fill or icon.

### Transparency & blur
Used sparingly and intentionally:
- Fixed nav: `bg-green-50/70` with `backdrop-blur` (frosted glass).
- Modals/overlays may use a low-opacity dark-green scrim.
- Don't scatter blur across the UI.

### Imagery
- All photography gets `rounded-lg` corners.
- Prefer **natural, warm** photography over cold/corporate stock — authentic and human.
- Card thumbnails don't need specific image styles; the green gradient overlay unifies them.

### Motion
- Slow, organic movement. Default easing: `ease-out` on enters, `ease-in-out` on movements.
- Durations: 150ms for micro-interactions, 200–300ms for common transitions, 20–25s for the ambient background-square drift.
- Bounces are rare. Fades and gentle translates are the default.
- No page-enter animations by default — let the design stand still.

### Layout rules
- Max content width 1280px, centred.
- Fixed top nav. Clear space below (pt-28 / pt-40).
- Cards sit on white or `green-50`; never on busy backgrounds.
- Fixed elements (nav, floating CTAs) always respect the frosted-glass treatment and don't cast heavy shadows.

### Card anatomy
- White background, `rounded-xl` corners, `shadow` or `shadow-sm`.
- Optional thumbnail at top with the emerald→green→teal gradient overlay.
- Title in `text-green-800/80`, body in foreground, tags in `bg-green-400` white text or `bg-green-200` green-800 text.

---

## 4. Iconography

**Icon set: [Lucide](https://lucide.dev)**, via [`lucide` on a CDN](https://unpkg.com/lucide-static@latest/).
- Style: **outlined, 24px default, 1.5–2px stroke, rounded line caps**. Matches the soft-corner brand language.
- Colour: inherits from context — usually foreground (forest green on light) or brand green for action indicators.
- Sizes: 16 / 20 / 24 / 32. Stick to the scale.

### What we don't do
- **No emoji.** Anywhere. Not in headings, not in UI, not in docs.
- **No unicode symbol hacks.** No `✓` in place of a check icon, no `→` in place of an arrow icon. Use Lucide's `check` / `arrow-right`.
- **No hand-drawn / custom SVG icons** except the logo mark itself.
- **No icon fonts.** Inline SVG (via Lucide) only — sharper, accessible, themable.

### Logo
The dog. Used as-is, never redrawn. Variants documented in `assets/` and the brand guidelines; clear space = 25% of the logo height on every side; minimum icon size 32px digital / 10mm print; minimum horizontal lockup 120px wide.

### Iconography substitution note
The source codebase uses Lucide via ShadCN UI. We reference Lucide here via CDN (`lucide-static`). **If you need specific SVG assets that live in the codebase's `public/assets/`, ask for them** — we don't have them bundled in this project.

---

## 5. Quick reference

```
Brand Green:       #4DCF7D   hsl(142  58%   56%)
Forest Green:      #14532D   green-950 / logo bg / headings
Focus Green:       #16A349   hsl(142.1 76.2% 36.3%) — rings
White:             #FFFFFF   backgrounds
Destructive:       #E94B4B   errors only
Font:              Lato (100, 300, 400, 700, 900)
Border radius:     1rem (16px) base · 14px buttons · 12px tags
Content max:       1280px
Thumbnail grad:    emerald-200 → green-200 → teal-200
```

---

## 6. Index

- [`colors_and_type.css`](./colors_and_type.css) — tokens. Import first.
- [`assets/`](./assets/) — logo, imagery.
- [`preview/`](./preview/) — single-concept HTML cards shown in the Design System tab.
- [`ui_kits/website/`](./ui_kits/website/) — marketing website UI kit (index.html + components).
- [`SKILL.md`](./SKILL.md) — Claude Skill front-matter.
