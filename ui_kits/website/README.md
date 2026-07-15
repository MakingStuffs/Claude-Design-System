# Making Stuffs — Website UI kit

A hi-fi recreation of the Making Stuffs marketing site, built from the brand guidelines (no codebase was supplied to mirror exactly — see root `README.md` for the source list).

## Files

| File | What it is |
| --- | --- |
| `index.html` | Full interactive marketing home. Smooth-scroll nav, hover states, a working contact form. |
| `kit.css` | Scoped styles under `.ms-site`. All colours/radii/shadows pull from root `colors_and_type.css`. |
| `Nav.jsx` | Sticky top nav with frosted backdrop blur. |
| `Hero.jsx` | Hero + drifting-square animated background. |
| `Services.jsx` | Two-up service cards (Web development / AI code repair & optimisation). |
| `Work.jsx` | Compact case-study cards — tags, title, blurb, stat. No thumbnails. |
| `Sections.jsx` | `Process`, `Testimonial`, `ContactForm`, `Footer`, `Check` icon. |

## Screens demonstrated

- **Home / hero** — the signature dog-on-forest-green moment, with the ambient animated squares.
- **Services** — hover-lift cards, Lucide-style outlined icons.
- **Work** — tight case-study cards: tags, title, blurb, headline stat.
- **Process** — three-step "Discover · Decide · Deliver" list.
- **Testimonial** — large, low-weight pull quote.
- **Contact** — real form with focus ring and "thanks" success state.
- **Footer** — two-tier green.

## Known gaps
- No real case-study detail pages (just the grid + click-through into the contact form).
- No photography bundled — work cards use stat-led composition instead.
- Icons are hand-authored SVGs in Lucide's visual style; swap for the real Lucide CDN import if you need the full set.
