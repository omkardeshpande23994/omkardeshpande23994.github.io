/* ============================================================
   CV — the "Download CV" links start hidden and appear only once
   the PDF actually exists on the server (checked with a HEAD request).
   Opened straight from disk (file://) the check can't run, so they stay hidden.
   ============================================================ */

(function () {
  'use strict';

  const links = document.querySelectorAll('[data-cv]');
  if (!links.length || !window.fetch) return;

  const anchor = links[0].matches('a') ? links[0] : links[0].querySelector('a');
  if (!anchor) return;

  fetch(anchor.getAttribute('href'), { method: 'HEAD', cache: 'no-cache' })
    .then(function (res) {
      if (res.ok) links.forEach(function (el) { el.hidden = false; });
    })
    .catch(function () { /* missing or offline: keep them hidden */ });
})();
