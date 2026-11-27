# omkardeshpande23994.github.io

Portfolio of **Omkar Deshpande**, Senior BI & Analytics Specialist in the Amsterdam Area, Netherlands.

Live site: <https://omkardeshpande23994.github.io/>

## What's on the page

A single page laid out like an analytics report: each section has a small chart built from the facts in the text.

- **Hero**: name, title, a SQL console that lists the roles, and a donut of years by employer
- **About**: KPI tiles drawn as unit charts
- **Experience**: a Gantt chart of the career, linked to the role cards below it
- **Impact**: before and after bars for each measured result
- **Skills**: a heatmap of tools by employer, plus skill groups
- **Dashboards**: public Tableau dashboards
- **Education, Achievements** (lollipop timeline), **Writing**, **Contact**

## Stack

Plain HTML, CSS and JavaScript, with no framework, build step or jQuery. It's hosted on GitHub Pages from `main`.

```
index.html            the page, including the SEO meta tags and JSON-LD structured data
404.html              not-found page
assets/css/           tokens.css (colours, type, spacing), base, nav, sections, animations, responsive
assets/js/            charts.js (donut, Gantt, linked highlights), typewriter.js (SQL console),
                      reveal.js (scroll reveals), nav.js, cursor.js (chart crosshair), cv.js
images/               favicon, app icons, og-image.png (link preview), blog covers
assets/brand/         the OD logo: SVG masters, HD PNGs, lockups and usage notes (see its README)
sitemap.xml, robots.txt, site.webmanifest
```

## Notes

- **Fonts**: Plus Jakarta Sans for headings and Inter for body text. Accent colour: crimson `#c0392b` on near-black `#0d0d0d`.
- **Motion**: all motion respects `prefers-reduced-motion`, and the content stays visible without JavaScript.
- **CV**: to show the "Download CV" buttons, add `assets/Omkar-Deshpande-CV.pdf`. `cv.js` reveals the buttons once the file exists.
- **Link preview**: `images/og-image.png` (1200×630) is the image LinkedIn and other apps show when the link is shared.
