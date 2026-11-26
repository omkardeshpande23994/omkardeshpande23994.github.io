---
name: portfolio-design
description: House rules for any visual change to Omkar's portfolio. The owner's taste sets the look (near-black, crimson, Plus Jakarta Sans + Inter, bold editorial layout with data-flavoured elements); the installed design skills (unslop, impeccable, hallmark, apple-design, apple-hig) are used for craft only. Read before editing the site.
---

# Portfolio design rules

## The look is fixed by the owner

- Colours: near-black `#0d0d0d`, surfaces `#131313` / `#1c1c1c`, border `#242424`, text `#ebebeb`,
  muted `#888`, crimson accent `#c0392b`. All of them live in `assets/css/tokens.css`. No colour
  literals anywhere else.
- Fonts: Plus Jakarta Sans for headings (600 to 800), Inter for body (300 to 600). Code in the SQL
  console uses the system monospace stack. Nothing else, no italics (Inter italic is not loaded).
- Layout language, taken from the owner's reference portfolios: big uppercase display headings
  with the last word in crimson, a rotated side rail per section (number, label, line, dot),
  numbered items, stat strips, a rotating circular badge, and a crimson contact panel.
- The owner rejected a navy, serif, "quiet report" redesign. Do not drift back toward it.

## The twist: show it, as a data person would

Every visual element is a chart built from facts already on the page: the career donut and the
Gantt (from role dates), unit charts in the KPI tiles, before/after bars (from the % figures in
the bullets), the tools-by-employer heatmap (from each role's tags), and the achievements
lollipop (from the years). Never invent a number, month, level or client. If a chart needs data
the page does not have, leave it out or ask.

## Where the installed skills disagree with this taste, the taste wins

unslop, impeccable and hallmark ban eyebrows, tracked caps, stat strips, rotating badges and
section numbers. Here those are part of the brief (impeccable itself says "the brief wins").
Use the skills for craft only:

| Concern | Use |
| --- | --- |
| Spacing rhythm, alignment, nested radius | unslop passes 1 and 7 |
| Contrast, focus rings, selection, scrollbars | impeccable `craft-floor.md` |
| Mechanical lint (tokens, `transition: all`, overflow) | hallmark `sloplint.mjs`, ignoring its taste gates |
| Motion: one curve, transform/opacity only, reduced motion | apple-design (Emil Kowalski) |
| Accessibility numbers: 4.5:1 text, 44px targets | apple-hig Lens 1 |

## Motion rules

- One easing curve, `--ease` in tokens. Animate transform and opacity only (SVG dash for the donut).
- Content is visible without JavaScript: hidden start states only apply under `html.js`.
- Anything scrolled past is revealed at once (no blank sections after a fast scroll).
- Every animation has a `prefers-reduced-motion` final state.
- Looping motion is limited to the grain, the scroll hint, the badge spin, the pipeline packet
  and the console caret.

## Checks before committing

- No horizontal scroll at 375px (`html` and `body` use `overflow-x: clip`).
- Desktop 1440 and phone 375 both look right after animations finish.
- `grep -nE "#[0-9a-f]{6}|rgba\(" assets/css/*.css` only hits `tokens.css`.
