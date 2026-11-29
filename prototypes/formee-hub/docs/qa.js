// Local QA helper for tool and industry pages (2026-11-28). In the browser console: await import('./docs/qa.js?' + Date.now()); __check()
// Reports illustration cards that spill out of their stage, clipped one-line text, and cards that cover each other heavily.
window.__check = () => {
  const issues = [];
  document.querySelectorAll('.tp-row__stage, .tp-frame__body, .tool-row__visual').forEach((st, si) => {
    const R = st.getBoundingClientRect();
    st.querySelectorAll('.bx, .ui-card').forEach(el => {
      const r = el.getBoundingClientRect(); if (r.width === 0) return;
      const out = [r.left < R.left - 1 ? 'L' : '', r.right > R.right + 1 ? 'R' : '', r.top < R.top - 1 ? 'T' : '', r.bottom > R.bottom + 1 ? 'B' : ''].join('');
      if (out) issues.push(`stage${si} ${el.className.split(' ').slice(0, 2).join('.')} out:${out} (${Math.round(r.right - R.right)},${Math.round(r.bottom - R.bottom)})`);
    });
    st.querySelectorAll('*').forEach(el => {
      if (el.children.length === 0 && el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible') issues.push(`stage${si} clipped: ${el.textContent.slice(0, 40)}`);
    });
    const b = [...st.querySelectorAll('.scene > .bx, .scene > .ui-card')];
    for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) {
      const a = b[i].getBoundingClientRect(), c = b[j].getBoundingClientRect();
      const ox = Math.min(a.right, c.right) - Math.max(a.left, c.left), oy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
      if (ox > 0 && oy > 0) { const share = (ox * oy) / Math.min(a.width * a.height, c.width * c.height); if (share > 0.45) issues.push(`stage${si} heavy overlap ${Math.round(share * 100)}%`); }
    }
  });
  const txt = document.body.innerText;
  if (/In design/.test(txt)) issues.push('page shows "In design"');
  if (/[–—]/.test(txt)) issues.push('page has an en or em dash');
  return issues;
};
