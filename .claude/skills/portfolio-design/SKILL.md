---
name: portfolio-design
description: House rules for designing, redesigning or polishing Omkar's portfolio site. Says which installed design skill (unslop, impeccable, hallmark, apple-design, apple-hig) leads each step and settles the points where they disagree. Use before any visual change to this repo.
---

# Portfolio design rules

The installed design skills agree on almost every rule: no gradient text, glows, emoji icons,
eyebrows or tracked-caps labels, no `transition: all`, transform and opacity only, one accent,
one entrance, real focus states, reduced-motion fallbacks, and never an invented number.
Where they disagree, or where each one wants to run the whole job, this file decides.

## Who leads what

| Step | Lead | Why |
| --- | --- | --- |
| Audit and direction | unslop (signs.md, five-line direction) | Lightest process, keeps content and section order |
| Pass order | unslop's nine passes | One clear order: spacing, color, icons, copy, type, layout, details, visuals, motion |
| Quality floor before shipping | impeccable `craft-floor.md` | Includes the browser surfaces the others skip: selection, scrollbars, caret, focus |
| Lint | hallmark `scripts/sloplint.mjs` (static, Node built-ins only) | Mechanical second opinion. Its stamp, theme deal and `.hallmark/` log are not used here |
| Motion, glass, type tracking | apple-design (Emil Kowalski) | Springs, press feedback, materials, reduced transparency |
| Accessibility numbers | apple-hig (dickwu) Lens 1 | 4.5:1 text, 44px targets, color never carries meaning alone |

Do not run impeccable's launcher (it downloads a binary) or hallmark's full Flow. Read their
reference files directly.

## Settled conflicts

- **Glass.** unslop and impeccable refuse decorative glass; apple-design uses it for floating
  chrome. Rule: `backdrop-filter` only on the sticky nav and the mobile menu, with a solid
  fallback under `prefers-reduced-transparency`. Never on cards.
- **Heading weight.** unslop caps at 500 to 600; Apple leans on weight. Rule: display serif at
  500, interface at 400 and 500, 600 only for small emphasis.
- **Mono.** unslop likes mono for meta; hallmark and impeccable call it a costume. Rule: no mono.
  Figures use tabular lining numerals in the existing faces.
- **System font.** apple-design defaults to system-ui; impeccable bans a system face as display.
  Rule: Newsreader for display, Inter for the interface, both self-chosen.
- **Word budget.** hallmark wants about 80 words a screen; a resume is a document. Rule: the
  owner's words stay (hallmark's own redesign rules treat them as material). Cut only filler.
- **Status dots and middots.** hallmark bans both. Rule: no decorative dots, no `·`-joined meta.
  Meta goes on separate lines or in separate columns.
- **Stat cards.** impeccable refuses the hero-metric template. Rule: figures live in sentences
  and in the role they came from, never as a row of big numbers.

## Fixed facts about this site

- Palette: deep navy accent `#003D82` (light), `#7DB0EC` ink and `#0C53A6` fill (dark). No
  background glows. See the tokens at the top of `assets/css/site.css`.
- Light and dark both follow the system setting.
- Signature: the year axis. The hero career chart and every date column share it.
- Never invent a fact, number, employer, month or link. Missing material gets a visible TODO.
