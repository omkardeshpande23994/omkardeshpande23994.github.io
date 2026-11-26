/* ============================================================
   REVEAL — scroll-reveal, chart triggers and number count-ups.
   Content is visible by default; html.js turns the start states on.
   Anything already scrolled past is revealed at once, so a fast
   scroll or a jump link never lands on an empty section.
   ============================================================ */

(function () {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  const blocks = document.querySelectorAll('[data-animate]');
  const counters = document.querySelectorAll('[data-count]');

  // Stagger indexes for unit marks and heatmap cells
  document.querySelectorAll('.unit').forEach(u => {
    u.querySelectorAll('i').forEach((el, n) => el.style.setProperty('--n', n));
  });
  document.querySelectorAll('.heatmap td.on').forEach((el, n) => el.style.setProperty('--n', n));

  function show(el) {
    el.classList.add('is-visible');
  }

  function animateBlock(el) {
    el.classList.add('in-view');
  }

  function count(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const target = parseFloat(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    if (reduce) { el.textContent = prefix + target + suffix; return; }
    const duration = 1400;
    const start = performance.now();
    (function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }

  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(show);
    blocks.forEach(animateBlock);
    counters.forEach(count);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Reveal when entering, or when it is already above the viewport
      if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
        const el = entry.target;
        if (el.classList.contains('reveal')) show(el);
        if (el.hasAttribute('data-animate')) animateBlock(el);
        if (el.hasAttribute('data-count')) count(el);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });

  reveals.forEach(el => observer.observe(el));
  blocks.forEach(el => observer.observe(el));
  counters.forEach(el => observer.observe(el));

  // Safety net: after a hash jump, reveal everything above the landing point
  window.addEventListener('hashchange', () => {
    requestAnimationFrame(() => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight) show(el);
      });
    });
  });
})();
