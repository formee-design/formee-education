// Page check for v4 tool pages (12/09). Serve formee-hub-v4 on :8763, then:
//   node docs/pagecheck.js <slug> [outDir]
// 1440x900, reveals .r, screenshots every <main> section separately (outDir/<slug>-NN.png, 1x),
// and reports: console errors, en/em dash, horizontal scroll, stage overflow / clipped text,
// graphics bunched to one side of the stage, and banned words.
const { chromium } = require('playwright');
const slug = process.argv[2]; const out = process.argv[3] || '.';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto(`http://localhost:8763/tool.html?id=${slug}&v=${Date.now()}`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.querySelectorAll('.r').forEach(e => e.classList.add('in')));
  await p.waitForTimeout(600);
  const rep = await p.evaluate(() => {
    const W = document.documentElement.clientWidth, issues = [];
    if (document.documentElement.scrollWidth > W + 1) issues.push('horizontal scroll ' + document.documentElement.scrollWidth);
    const txt = document.body.innerText;
    if (/[–—]/.test(txt)) issues.push('dash in text');
    const ban = txt.match(/\b(compliant|compliance|certified|accredited|guarantee[sd]?|Shopify|Stripe|HubSpot|Xero|MYOB|Salesforce|Zapier|Sample data|Not built)\b/gi);
    if (ban) issues.push('words: ' + [...new Set(ban)].join(', '));
    document.querySelectorAll('.tp-row__stage').forEach((st, si) => {
      const R = st.getBoundingClientRect(); let t = 1e9, bt = -1e9, l = 1e9, rt = -1e9;
      st.querySelectorAll('.scene *').forEach(el => {
        const r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
        const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) return;
        if (r.right > R.right + 1 || r.left < R.left - 1 || r.bottom > R.bottom + 1 || r.top < R.top - 1) {
          if (el.children.length === 0 || el.matches('.ed-card,.ui-card,.bx')) issues.push(`stage${si} out of stage: ${String(el.className || el.tagName).slice(0, 40)} "${el.textContent.trim().slice(0, 30)}"`);
        }
        if (el.children.length === 0 && el.scrollWidth > el.clientWidth + 2 && cs.overflow !== 'visible') issues.push(`stage${si} clipped text "${el.textContent.trim().slice(0, 40)}"`);
        t = Math.min(t, r.top); bt = Math.max(bt, r.bottom); l = Math.min(l, r.left); rt = Math.max(rt, r.right);
      });
      if (bt > 0) {
        const top = t - R.top, bot = R.bottom - bt, lf = l - R.left, rg = R.right - rt;
        if (bot > R.height * 0.22 && bot > top * 2.2) issues.push(`stage${si} bunched at top (top ${Math.round(top)}, bottom ${Math.round(bot)})`);
        if (top > R.height * 0.22 && top > bot * 2.2) issues.push(`stage${si} bunched at bottom (top ${Math.round(top)}, bottom ${Math.round(bot)})`);
        if (Math.abs(lf - rg) > R.width * 0.2) issues.push(`stage${si} off-centre (left ${Math.round(lf)}, right ${Math.round(rg)})`);
      }
    });
    return { issues: [...new Set(issues)], h: document.body.scrollHeight };
  });
  await p.evaluate(() => document.querySelectorAll('body *').forEach(e => { const ps = getComputedStyle(e).position; if (ps === 'fixed' || ps === 'sticky') e.style.visibility = 'hidden'; }));
  const secs = await p.$$('main > section, main > div > section');
  let i = 0;
  for (const s of secs) {
    const bb = await s.boundingBox(); if (!bb || bb.height < 20) continue;
    await s.screenshot({ path: `${out}/${slug}-${String(i++).padStart(2, '0')}.png` });
  }
  console.log(JSON.stringify({ slug, height: rep.h, sections: i, errors: errs, issues: rep.issues }, null, 1));
  await b.close();
})();
