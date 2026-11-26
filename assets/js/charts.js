/* ============================================================
   CHARTS — hero donut, Gantt "now", linked highlights, footer date.
   All values come from the dates already on the page.
   ============================================================ */

(function () {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const d = new Date();
  const now = d.getFullYear() + d.getMonth() / 12;

  /* ---------- Career data (from the experience and education dates) ---------- */
  const career = [
    { key: 'zensar',     name: 'Zensar',        start: 2016,    end: 2019,   cls: 1 },
    { key: 'msc',        name: 'MSc, Cork',     start: 2019,    end: 2020,   cls: 2, study: true },
    { key: 'zs',         name: 'ZS Associates', start: 2020,    end: 2021.33, cls: 3 },
    { key: 'dataaxle',   name: 'Data Axle',     start: 2021.33, end: 2024.5, cls: 4 },
    { key: 'wellsfargo', name: 'Wells Fargo',   start: 2024.5,  end: 2025.5, cls: 5 },
    { key: 'alliander',  name: 'Alliander',     start: 2025.75, end: now,    cls: 6 }
  ];
  const yrs = c => Math.max(0, c.end - c.start);

  /* ---------- Hero donut ---------- */
  const segsG = document.getElementById('donut-segs');
  const donut = document.getElementById('donut');
  const valueEl = document.getElementById('donut-value');
  const labelEl = document.getElementById('donut-label');
  const legend = document.getElementById('donut-legend');

  if (segsG && donut) {
    const NS = 'http://www.w3.org/2000/svg';
    const r = 160;
    const C = 2 * Math.PI * r;
    const gap = 6;                                  // px gap between slices
    const total = career.reduce((s, c) => s + yrs(c), 0);
    let offset = 0;
    const segs = {};

    career.forEach((c, n) => {
      const len = (yrs(c) / total) * C;
      const draw = Math.max(len - gap, 2);
      const el = document.createElementNS(NS, 'circle');
      el.setAttribute('cx', 200);
      el.setAttribute('cy', 200);
      el.setAttribute('r', r);
      el.setAttribute('stroke-width', 58);
      el.setAttribute('class', 'donut__seg donut__seg--' + c.cls);
      el.style.strokeDashoffset = String(-offset);
      if (c.study) {
        el.style.strokeDasharray = '4 4';
      } else if (reduce) {
        el.style.strokeDasharray = draw + ' ' + C;
      } else {
        el.style.strokeDasharray = '0 ' + C;
        el.style.transition = 'stroke-dasharray 1200ms cubic-bezier(0.16, 1, 0.3, 1) ' + (500 + n * 120) + 'ms, opacity 250ms';
        requestAnimationFrame(() => requestAnimationFrame(() => {
          el.style.strokeDasharray = draw + ' ' + C;
        }));
      }
      // Clip the dashed study slice to its own arc
      if (c.study) {
        el.style.strokeDasharray = dashed(draw, C);
      }
      el.dataset.key = c.key;
      segsG.appendChild(el);
      segs[c.key] = el;
      offset += len;
    });

    // A dashed pattern that only covers `len`, then leaves the rest of the ring empty
    function dashed(len, circ) {
      const parts = [];
      let used = 0;
      while (used + 8 <= len) { parts.push(4, 4); used += 8; }
      parts.push(0, circ);
      return parts.join(' ');
    }

    const yearsText = c => yrs(c).toFixed(1);

    // Keep the current role's figure up to date in the legend
    const live = legend && legend.querySelector('[data-years="alliander"]');
    if (live) live.textContent = yearsText(career[5]) + ' yrs';

    function focus(key) {
      const c = career.find(x => x.key === key);
      if (!c) return;
      donut.classList.add('has-focus');
      Object.values(segs).forEach(s => s.classList.toggle('is-focus', s.dataset.key === key));
      if (legend) legend.querySelectorAll('li').forEach(li => li.classList.toggle('is-focus', li.dataset.seg === key));
      valueEl.textContent = yearsText(c);
      labelEl.textContent = (c.study ? 'Years of study, ' : 'Years at ') + c.name;
    }

    function blur() {
      donut.classList.remove('has-focus');
      Object.values(segs).forEach(s => s.classList.remove('is-focus'));
      if (legend) legend.querySelectorAll('li').forEach(li => li.classList.remove('is-focus'));
      valueEl.textContent = '10+';
      labelEl.textContent = 'Years in data';
    }

    Object.values(segs).forEach(s => {
      s.addEventListener('mouseenter', () => focus(s.dataset.key));
      s.addEventListener('mouseleave', blur);
    });
    if (legend) {
      legend.querySelectorAll('li').forEach(li => {
        li.addEventListener('mouseenter', () => focus(li.dataset.seg));
        li.addEventListener('mouseleave', blur);
      });
    }
  }

  /* ---------- Gantt: keep "now" current ---------- */
  const from = 2016;
  const to = Math.max(2027, Math.ceil(now + 0.15));
  const pct = y => ((y - from) / (to - from) * 100).toFixed(2) + '%';
  document.querySelectorAll('.gantt__bar').forEach(bar => {
    const s = parseFloat(bar.dataset.start);
    const e = bar.dataset.end === 'now' ? now : parseFloat(bar.dataset.end);
    bar.style.setProperty('--s', pct(s));
    bar.style.setProperty('--e', pct(e));
  });

  /* ---------- Linked highlight: Gantt row <-> role card ---------- */
  function link(selectorA, selectorB, attr) {
    const a = document.querySelectorAll(selectorA);
    const b = document.querySelectorAll(selectorB);
    function set(key, on) {
      a.forEach(el => el.classList.toggle('is-linked', on && el.getAttribute(attr) === key));
      b.forEach(el => el.classList.toggle('is-linked', on && el.getAttribute(attr) === key));
    }
    [...a, ...b].forEach(el => {
      el.addEventListener('mouseenter', () => set(el.getAttribute(attr), true));
      el.addEventListener('mouseleave', () => set(null, false));
    });
  }
  link('.gantt__row', '.timeline__item', 'data-role');
  link('.lollipop__point', '.achievement-item', 'data-ach');

  /* ---------- Pipeline: tell the packet how far to travel ---------- */
  const pipe = document.querySelector('.pipeline__pipe');
  if (pipe) {
    const setW = () => pipe.style.setProperty('--pipe-w', pipe.offsetWidth + 'px');
    setW();
    window.addEventListener('resize', setW, { passive: true });
  }

  /* ---------- Footer: "Last refreshed" like a dashboard ---------- */
  const refreshed = document.getElementById('last-refreshed');
  if (refreshed) {
    const m = new Date(document.lastModified);
    if (!isNaN(m)) {
      refreshed.textContent = m.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    }
  }
})();
