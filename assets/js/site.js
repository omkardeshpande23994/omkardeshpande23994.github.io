/* Portfolio: menu, active section, career chart. No dependencies. */
(function () {
  'use strict';

  var nav = document.getElementById('site-nav');
  var toggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('nav-menu');

  /* ---------- Scroll edge: hairline under the nav once content passes under it ---------- */
  function onScroll() {
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !nav.contains(e.target)) setOpen(false);
  });

  window.matchMedia('(min-width: 901px)').addEventListener('change', function (mq) {
    if (mq.matches) setOpen(false);
  });

  /* ---------- Active section in the nav ---------- */
  var links = document.querySelectorAll('.nav__link[href^="#"]');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        links.forEach(function (link) {
          if (link.getAttribute('href') === id) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    document.querySelectorAll('main section[id]').forEach(function (s) { observer.observe(s); });
  }

  /* ---------- Career chart: keep "now" current ----------
     Bars carry decimal years in data-start / data-end ("now" for the current role).
     The HTML already holds static positions for Nov 2026, so this only refines them. */
  var body = document.querySelector('.chart__body');
  if (body) {
    var d = new Date();
    var now = d.getFullYear() + d.getMonth() / 12;
    var from = 2016;
    var to = Math.max(2027, Math.ceil(now + 0.15));
    var span = to - from;
    var pct = function (y) { return ((y - from) / span * 100).toFixed(2) + '%'; };

    body.querySelectorAll('.chart__bar').forEach(function (bar) {
      var s = parseFloat(bar.dataset.start);
      var e = bar.dataset.end === 'now' ? now : parseFloat(bar.dataset.end);
      bar.style.setProperty('--s', pct(s));
      bar.style.setProperty('--e', pct(e));
    });

    if (to !== 2027) {
      var ticks = [];
      for (var y = from; y < to; y += 2) ticks.push(y);
      var grid = body.querySelector('.chart__grid');
      var axis = document.querySelector('.chart__axis');
      grid.innerHTML = ticks.map(function (t) { return '<span style="--x:' + pct(t) + '"></span>'; }).join('');
      axis.innerHTML = ticks.map(function (t) { return '<span style="--x:' + pct(t) + '">' + t + '</span>'; }).join('');
    }
  }
})();
