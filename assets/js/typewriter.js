/* ============================================================
   TYPEWRITER — now a SQL console.
   Types the query, "runs" it, then returns the roles row by row.
   The finished state is already in the HTML, so no-JS and
   reduced-motion visitors see the full result straight away.
   ============================================================ */

(function () {
  'use strict';

  const code = document.getElementById('sql-query');
  const result = document.getElementById('sql-result');
  const foot = document.getElementById('sql-foot');
  if (!code || !result || !foot) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const highlighted = code.innerHTML;
  const plain = code.textContent;
  const rows = Array.from(result.querySelectorAll('.console__row'));
  const query = code.parentElement;

  // Start state: empty query, hidden rows
  code.textContent = '';
  query.classList.add('console__caret');
  rows.forEach(r => { r.style.visibility = 'hidden'; });
  result.style.visibility = 'hidden';
  foot.textContent = '';

  let i = 0;
  const startDelay = 900;   // let the hero entrance land first

  function typeQuery() {
    i++;
    code.textContent = plain.slice(0, i);
    if (i < plain.length) {
      // Slightly uneven rhythm reads as a person typing
      setTimeout(typeQuery, 34 + Math.random() * 40);
    } else {
      code.innerHTML = highlighted;           // syntax colours once complete
      query.classList.remove('console__caret');
      foot.textContent = 'Running…';
      setTimeout(showRows, 520);
    }
  }

  function showRows() {
    result.style.visibility = '';
    let n = 0;
    const t0 = performance.now();
    (function next() {
      if (n < rows.length) {
        rows[n].style.visibility = '';
        n++;
        setTimeout(next, 110);
      } else {
        const ms = Math.max(1, Math.round(performance.now() - t0)) / 1000;
        foot.textContent = rows.length + ' rows returned in ' + ms.toFixed(2) + 's';
      }
    })();
  }

  setTimeout(typeQuery, startDelay);
})();
