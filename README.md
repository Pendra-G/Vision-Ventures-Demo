# Vision Ventures Enterprise — demo website

A three-page demo site built to pitch **Vision Ventures Enterprise** (Suva, Fiji):
premium kitchen and bathroom tapware, water filters, and heavy-vehicle parts.

**Pages:** Home · About us · Contact us

## The idea

A fixture is bought for the room it will live in, not from a product grid. So the home
page is a walk through five lit rooms — Kitchen, Bathroom, Café, Water, Workshop — each
holding one fixture at counter scale with its real price on a brass spec plate. The
Workshop is where the Hino Profia air bag lives, which turns the business's odd
two-catalogue shape into structure instead of an apology.

Colours are the client's own: deep navy and metallic gold from their logo, with the navy
pushed past its logo value to become a ground so the gold reads as the light source.

## Running it locally

```bash
node serve.mjs
```

Then open <http://localhost:4321>. `serve.mjs` is a local preview helper and is excluded
from the deploy.

## Structure

```
index.html          Home — the five rooms, ordering steps, conversion band
about.html          About — the standards, the two aisles
contact.html        Contact — channel grid + WhatsApp message composer
assets/css/vv.css   Design tokens and every component
assets/js/vv.js     Masthead, mobile nav, scroll reveals, WhatsApp composer
assets/fonts/       Archivo + Cinzel, self-hosted (61KB)
assets/img/         Favicon
PRODUCT.md          Verified product truth and what is still unknown
HANDOFF.md          What the client must supply before this goes live
DESIGN.md           The design system, recorded from the built result
```

## Stack

Static HTML, CSS and one script. No framework, no build step, no dependencies, no
tracking. Deployed as static files.

## Important

Read [HANDOFF.md](HANDOFF.md) before showing this to anyone. It lists every gap, every
assumption, and the brand inconsistencies the build uncovered. Nothing on the site is
invented — unknown facts are shown as "ask us" rather than filled in.
