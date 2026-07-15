---
name: making-stuffs-design
description: Use this skill to generate well-branded interfaces and assets for Making Stuffs, a UK custom software & consultancy agency, either for production or throwaway prototypes/mocks. Contains essential design guidelines, colours, type, fonts, assets, and a marketing-site UI kit for prototyping.
user-invocable: true
---

Read `README.md` within this skill, then explore the other files:

- `colors_and_type.css` — design tokens (colours, Lato typography, radii, shadows, spacing). Import this first on any page.
- `assets/` — the logo mark. Copy from here; never redraw.
- `preview/` — single-concept cards (colours, type, buttons, forms, cards, nav, footer, animated bg, iconography, voice).
- `ui_kits/website/` — full hi-fi recreation of the marketing site. Reusable `Nav`, `Hero`, `Services`, `Work`, `Process`, `Testimonial`, `ContactForm`, `Footer` components.

If creating visual artefacts (slides, mocks, throwaway prototypes), copy assets out and create static HTML that imports `colors_and_type.css`. If working on production code, lift the tokens and component patterns; the brand is Lato + green-and-white + soft corners + calm motion.

Voice is direct, human, confident, calm. Sentence case only. UK English. No emoji. Lucide outlined icons at 24px.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask a few focused questions (audience, surface, fidelity, variations), then act as an expert designer who outputs HTML artefacts _or_ production code, depending on the need.
