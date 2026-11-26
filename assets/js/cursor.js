/* ============================================================
   CURSOR — a chart crosshair with a live x/y readout,
   for pointer (non-touch) devices only.
   ============================================================ */

(function () {
  'use strict';

  if (!window.matchMedia('(pointer: fine)').matches) return;

  const cross = document.getElementById('cursor');
  const ring = document.getElementById('cursor-follower');
  const readout = document.getElementById('cursor-readout');
  if (!cross || !ring) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  cross.style.display = 'block';
  ring.style.display = 'block';
  if (readout) readout.style.display = 'block';

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let isHovering = false;
  let frame = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cross.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    if (readout) {
      readout.style.transform = `translate(${mouseX + 16}px, ${mouseY + 14}px)`;
    }
    if (!frame) frame = requestAnimationFrame(animateRing);
  }, { passive: true });

  // Ring eases toward the pointer; stops when it has caught up
  function animateRing() {
    const lerp = reduce ? 1 : (isHovering ? 0.38 : 0.28);
    ringX += (mouseX - ringX) * lerp;
    ringY += (mouseY - ringY) * lerp;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    if (readout) {
      // Page coordinates, like a chart's x/y readout
      readout.textContent = 'x ' + Math.round(mouseX + window.scrollX) + '  y ' + Math.round(mouseY + window.scrollY);
    }
    if (Math.abs(mouseX - ringX) > 0.3 || Math.abs(mouseY - ringY) > 0.3) {
      frame = requestAnimationFrame(animateRing);
    } else {
      frame = 0;
    }
  }

  const interactive = 'a, button, .btn, [role="button"], .kpi, .impact__card, .donut__seg, .donut__legend li, .heatmap td, .step, .gantt__row, .lollipop__point';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactive)) {
      isHovering = true;
      ring.classList.add('cursor-follower--hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactive)) {
      isHovering = false;
      ring.classList.remove('cursor-follower--hover');
    }
  });

  document.addEventListener('mouseleave', () => {
    cross.style.opacity = '0';
    ring.style.opacity = '0';
    if (readout) readout.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    cross.style.opacity = '1';
    ring.style.opacity = '1';
    if (readout) readout.style.opacity = '1';
  });
})();
