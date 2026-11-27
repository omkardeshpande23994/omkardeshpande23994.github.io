/* ============================================================
   CURSOR — a chart crosshair with a live x/y readout.
   It appears only over the charts; everywhere else the normal
   pointer is kept. Pointer (non-touch) devices only.
   ============================================================ */

(function () {
  'use strict';

  if (!window.matchMedia('(pointer: fine)').matches) return;

  const cross = document.getElementById('cursor');
  const ring = document.getElementById('cursor-follower');
  const readout = document.getElementById('cursor-readout');
  if (!cross || !ring) return;

  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const zones = '.donut, .gantt__body, .heatmap-wrap, .lollipop, .impact__bars, .viz__spark';
  const interactive = 'a, button, .donut__seg, .heatmap td, .gantt__row, .lollipop__point';

  root.classList.add('has-crosshair');
  cross.style.display = 'block';
  ring.style.display = 'block';
  if (readout) readout.style.display = 'block';

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;
  let zone = null;
  let frame = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    const z = e.target.closest ? e.target.closest(zones) : null;
    if (z !== zone) {
      if (!zone && z) { ringX = mouseX; ringY = mouseY; }   // start the ring under the pointer
      zone = z;
      root.classList.toggle('in-chart', !!z);
    }
    if (!zone) return;

    ring.classList.toggle('cursor-follower--hover', !!e.target.closest(interactive));
    cross.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    if (readout) {
      // Position inside the chart, in pixels from its top-left corner, like a chart's x/y readout
      const r = zone.getBoundingClientRect();
      readout.textContent = 'x ' + Math.round(mouseX - r.left) + '  y ' + Math.round(r.bottom - mouseY);
      readout.style.transform = `translate(${mouseX + 16}px, ${mouseY + 14}px)`;
    }
    if (!frame) frame = requestAnimationFrame(animateRing);
  }, { passive: true });

  // Ring eases toward the pointer; stops when it has caught up
  function animateRing() {
    const lerp = reduce ? 1 : 0.3;
    ringX += (mouseX - ringX) * lerp;
    ringY += (mouseY - ringY) * lerp;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    if (Math.abs(mouseX - ringX) > 0.3 || Math.abs(mouseY - ringY) > 0.3) {
      frame = requestAnimationFrame(animateRing);
    } else {
      frame = 0;
    }
  }

  document.addEventListener('mouseleave', () => {
    zone = null;
    root.classList.remove('in-chart');
  });
})();
