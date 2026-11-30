# gulraiz. — portfolio (Astro)

Astro build of the "Portfolio Site Desktop" and "Portfolio Site Mobile" designs from Claude Design
(the original handoff is in `project/`, `chats/` and `HANDOFF.md`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## How it's put together

- `src/pages/index.astro` renders both designs. Below **900px** wide the 390px mobile design is used,
  above it the 1440px desktop design; each scales down to fit narrower windows, as in the prototype.
  The breakpoint is `MOBILE_BREAKPOINT` in `src/scripts/site.js` (and the media queries in
  `src/styles/global.css`).
- `src/components/desktop/*` and `src/components/mobile/*` are the page sections (Nav, Hero, Experience,
  SelectedWork, About, Pricing, Faq, Footer). Their markup and inline styles are taken verbatim from the
  design so the result matches it pixel for pixel.
- `src/styles/pseudo.css` holds the hover / pressed / focus states from the design.
- `src/scripts/site.js` is the client runtime: the ASCII canvases (hero, seams, About building, footer),
  the pixel-dissolve preloader, Lenis smooth scrolling, scroll reveals, nav join, roaming agents,
  testimonials, pronunciation, pricing tabs and FAQ. `src/scripts/vals.js` maps UI state to the values
  the markup binds to (`data-bs` style, `data-bt` text, `data-bc` class, `data-on` events).
- Fonts (Geist, Geist Mono, Geist Pixel), Phosphor icons and the AI brand icons are self-hosted.

## Regenerating from the design

If the `.dc.html` files in `project/` are updated, `npm run convert` rebuilds the section components
and `pseudo.css` from them. That overwrites `src/components/desktop|mobile/*`, so make content edits in
the design files, or stop using the converter once you start editing the components by hand.
