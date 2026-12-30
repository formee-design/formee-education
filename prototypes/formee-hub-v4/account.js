/* Formee store v3: Buy flow pages (2026-12-01). Log in, Create account, Cart (plan, account, payment, confirmation).
   UI only: payment is meant to run on Stripe Checkout (hosted), which is not connected yet. The Payment step shows what
   the customer will see before they are sent to Stripe, and "Continue to Stripe" simulates a successful payment.
   Kept in its own file (with account.css) so it merges cleanly with other formee-hub work. pages.js calls FAccount[page]. */
window.FAccount = (() => {
  'use strict';
  const { BUSINESSES, PRICING, CRM_EDITIONS = [] } = window.FD;
  const S = window.FSite;
  const { $, $$, I, money, appIcon } = S;
  const q = new URLSearchParams(location.search);

  /* ---------- Prototype state (localStorage) ---------- */
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const cart = load('formeeV4Cart', { items: [], tier: 'standard', period: 'monthly', region: '' });
  const user = () => load('formeeV4User', null);
  // The order belongs to the account that placed it (flow audit 12/07): another email on this browser starts with no tools
  // Logging back in after a log out: the name and organisation come back from that account's order (stand-in for the server)
  const knownName = email => { const o = load('formeeV4Order', null); return (o && o.email === email && o.name) || ''; };
  const myOrder = () => { const o = load('formeeV4Order', null), u = user(); return o && u && (!o.email || o.email === u.email) ? o : null; };

  /* ---------- What can be bought here (2026-12-07 v2: every line has its own plan and billing period) ----------
     Cart line = { id, plan, period }. id is a tool slug or a bundle id; period is 'month' or 'year'.
     - Shared-plan tools and bundles: plan basic / standard / premium, monthly or yearly (yearly = annual price x 12),
       free trial PRICING.trialDays (14) from the CEO's pricing.json.
     - Tools with their own plans (Lumina, Primeform, Plotara): plans, prices and trial from page.plans.buy in data.js,
       taken from each product's own documents (Lumina: no trial, paid today; Primeform 14 days; Plotara 30 days).
     - Team-priced tools and external products (Pulse) are not sold here. */
  // AI CRM editions (12/10): the seven on the CEO's 12/07 launch prices have page.plans.buy, so they are sold here like Lumina or Plotara
  const CRM_B = BUSINESSES.find(b => b.products.some(p => p.slug === 'ai-crm'));
  const ALL = BUSINESSES.flatMap(b => b.products.map(p => ({ p, b }))).concat(CRM_B ? CRM_EDITIONS.map(p => ({ p, b: CRM_B })) : []);
  const shared = p => !p.external && !p.status && p.pricing !== 'contact' && !(p.page && (p.page.pricing === 'contact' || p.page.plans));
  const ownBuy = p => !p.external && !p.status && p.page && p.page.plans && p.page.plans.buy;
  const TOOLS = ALL.filter(x => shared(x.p));
  const OWN = ALL.filter(x => ownBuy(x.p));
  const OTHER = ALL.filter(x => !shared(x.p) && !ownBuy(x.p) && !x.p.external && !x.p.status);
  const BUNDLES = PRICING.bundles.map(bd => ({ bd, b: BUSINESSES.find(x => x.id === bd.industry), tools: bd.tools.map(s => TOOLS.find(t => t.p.slug === s)).filter(Boolean) })).filter(x => x.b && x.tools.length);
  const TIERS = PRICING.tiers.filter(t => !t.contact_sales);
  const REGIONS = ['Southeast Asia (Singapore)', 'Australia East (Sydney)', 'West Europe (Netherlands)', 'East US (Virginia)'];
  // First purchase (12/08): the region is picked for the customer from the browser time zone (stand-in for the server's
  // IP country) and can be changed; after that the account's region is fixed and the card is hidden. Assumes all four
  // Azure regions are offered (to confirm with the CEO).
  const guessRegion = () => { let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* no Intl */ }
    return /^(Australia|Pacific)\//.test(tz) ? REGIONS[1] : /^(Europe|Africa)\//.test(tz) ? REGIONS[2] : /^America\//.test(tz) ? REGIONS[3] : /^Asia\//.test(tz) ? REGIONS[0] : REGIONS[1]; };
  // Lumina keeps children's data in the family's own country (Lumina Pitch Deck: "Data stays in-country"), so it needs no region choice
  const NO_REGION = ['lumina-for-kids'];
  // Data region choice hidden (12/08, user): every tool would have to run in all four Azure regions, which is not realistic
  // for 30 to 50 tools. Set true to bring back the region card, the summary row and the region rules above.
  const REGION_ON = false;

  const tierOf = k => TIERS.find(t => t.id === k) || TIERS[1];
  const tier = () => tierOf(cart.tier); // kept for the account page sample and old carts
  const tp = (p, t, k) => { const o = p.prices && p.prices[t.id]; return o && o[k] != null ? o[k] : t[k]; };
  // Old carts kept tool ids as strings with one plan for everything; turn them into lines
  const normalise = c => { c.items = (c.items || []).map(i => typeof i === 'string' ? { id: i, plan: c.tier || 'standard', period: c.period === 'annual' ? 'year' : 'month' } : i); return c; };
  normalise(cart);
  // Plans a line can switch between: { key, name, month?, year? } (prices per month / per year)
  const plansFor = id => {
    const bu = BUNDLES.find(x => x.bd.id === id);
    if (bu) return TIERS.map(t => { const m = bu.tools.reduce((n, x) => n + tp(x.p, t, 'monthly'), 0), a = bu.tools.reduce((n, x) => n + tp(x.p, t, 'annual_monthly'), 0), k = 1 - PRICING.bundleDiscount / 100;
      return { key: t.id, name: t.name, month: +(m * k).toFixed(2), year: +(a * 12 * k).toFixed(2), fullMonth: m, fullYear: a * 12 }; });
    const tl = TOOLS.find(x => x.p.slug === id);
    if (tl) return TIERS.map(t => ({ key: t.id, name: t.name, month: tp(tl.p, t, 'monthly'), year: +(tp(tl.p, t, 'annual_monthly') * 12).toFixed(2) }));
    const ow = OWN.find(x => x.p.slug === id);
    return ow ? ow.p.page.plans.buy.items : [];
  };
  const findItem = id => { const bu = BUNDLES.find(x => x.bd.id === id); if (bu) return { kind: 'bundle', ...bu }; const t = TOOLS.find(x => x.p.slug === id); if (t) return { kind: 'tool', ...t }; const o = OWN.find(x => x.p.slug === id); return o ? { kind: 'own', ...o } : null; };
  const trialOf = it => it.kind === 'own' ? it.p.page.plans.buy.trialDays : PRICING.trialDays;
  const lines = () => cart.items.map(i => {
    const it = findItem(i.id); if (!it) return null;
    const ps = plansFor(i.id), pl = ps.find(x => x.key === i.plan) || ps[Math.min(1, ps.length - 1)];
    const period = pl[i.period] != null ? i.period : (pl.month != null ? 'month' : 'year');
    const name = it.kind === 'bundle' ? it.bd.name : it.p.name;
    // 12/10 (user: every price can be bought): per-unit plans (users, sites, locations) with a minimum, add-ons with their own
    // count, a fixed fee per company, and the plan's currency (MarketPulse A$). Totals are kept per currency.
    const qd = pl.qty, qty = qd ? Math.max(qd.min || 1, Math.round(+i.qty || qd.min || 1)) : 1;
    const unitTotal = qd && qd.extraPct ? pl[period] * (1 + (qty - 1) * (1 - qd.extraPct / 100)) : pl[period] * qty;
    const adds = (pl.addons || []).map(a => ({ ...a, n: Math.max(0, Math.round(+((i.add || {})[a.key]) || 0)) }));
    const price = +(unitTotal + (pl.fee ? pl.fee[period] || 0 : 0) + adds.reduce((n, a) => n + (a[period] || 0) * a.n, 0)).toFixed(2);
    const detail = [qd ? `${qty} ${qty === 1 ? qd.one : qd.many}` : '', ...adds.filter(a => a.n).map(a => `${a.n} ${a.n === 1 ? a.one : a.many}`), pl.fee ? `${pl.fee.label.toLowerCase()} included` : ''].filter(Boolean).join(', ');
    const cur = (it.kind === 'own' && it.p.page.plans.buy.cur) || '$';
    return { ...it, id: i.id, name, plan: pl.key, planName: pl.name + (detail ? ` · ${detail}` : ''), plans: ps, period, price, cur, qty, qd, adds, fee: pl.fee, per: period === 'year' ? '/year' : '/month',
      full: it.kind === 'bundle' ? (period === 'year' ? pl.fullYear : pl.fullMonth) : null, trial: trialOf(it), region: !NO_REGION.includes(i.id) };
  }).filter(Boolean);
  // Cart line order (12/15, user): the same order as the add menu: industries in the site order, bundle first, tools in the
  // data.js order, then the AI CRM editions A to Z as their own group at the end. Summary, payment and confirmation follow.
  const isEd = l => !!(l.p && l.p.parent === 'ai-crm');
  const lineGroup = l => isEd(l) ? S.IND_ORDER.length : Math.max(0, S.IND_ORDER.indexOf(l.b.id));
  const lineRank = l => l.kind === 'bundle' ? -1 : isEd(l) ? 0 : l.b.products.indexOf(l.p);
  const ordered = ls => ls.slice().sort((x, y) => lineGroup(x) - lineGroup(y) || (isEd(x) && isEd(y) ? x.p.name.localeCompare(y.p.name, 'en', { sensitivity: 'base' }) : lineRank(x) - lineRank(y)));
  const totals = () => {
    const ls = ordered(lines());
    const sum = f => { const m = {}; ls.filter(f).forEach(l => { m[l.cur] = +((m[l.cur] || 0) + l.price).toFixed(2); }); return m; };
    const month = sum(l => l.period === 'month'), year = sum(l => l.period === 'year');
    const today = sum(l => !l.trial);
    const bundleSave = +ls.filter(l => l.kind === 'bundle').reduce((n, l) => n + (l.full - l.price), 0).toFixed(2);
    return { ls, month, year, today, bundleSave, needsRegion: REGION_ON && ls.some(l => l.region), trials: [...new Set(ls.filter(l => l.trial).map(l => l.trial))].sort((a, b) => a - b) };
  };
  const usd = (n, cur = '$') => { n = +(+n).toFixed(2); return cur + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }); };
  // Per-currency sums (12/10): { '$': 79, 'A$': 286 } reads "$79 + A$286"; an empty sum reads "$0"
  const amt = m => typeof m === 'number' ? usd(m) : Object.keys(m).filter(c => m[c]).sort((a, b) => (a !== '$') - (b !== '$')).map(c => usd(m[c], c)).join(' + ') || usd(0);
  const any = m => typeof m === 'number' ? m > 0 : Object.values(m).some(v => v > 0);
  // "$79/month and $129/year" for whatever periods are in the cart
  const recurring = t => [any(t.month) ? `${amt(t.month)}/month` : '', any(t.year) ? `${amt(t.year)}/year` : ''].filter(Boolean).join(' and ');
  const trialText = l => !l.price ? 'Free plan, nothing to pay' : l.trial ? `${l.trial}-day free trial` : 'Paid today, no trial';
  const dueLine = t => `<div class="buy-summary__total"><span>Due today</span><b>${amt(t.today)}</b></div>
      <p class="buy-summary__then">${t.trials.length ? `Tools with a free trial are charged when it ends (${t.trials.join(' or ')} days). ` : ''}Then ${recurring(t)} in total. Prices before tax.</p>`;
  // Stripe charges tools with the same billing period and trial together (formee.com, 12/30)
  const payStepsLine = t => {
    const g = {}; t.ls.filter(l => l.price).forEach(l => { const k = [l.period, l.trial || 0, l.cur || '$'].join(); (g[k] = g[k] || { n: 0, l }).n += l.price; });
    const s = Object.values(g); return s.length > 1 ? `<p class="buy-summary__then">You'll pay in ${s.length} steps: ${s.map(v => `${usd(v.n, v.l.cur)}/${v.l.period === 'year' ? 'year' : 'month'}`).join(', ')}.</p>` : '';
  };
  const addItem = (id, plan, period) => {
    const bu = BUNDLES.find(x => x.bd.id === id);
    if (bu) cart.items = cart.items.filter(i => !bu.bd.tools.includes(i.id)); // a bundle replaces its own tools
    else if (BUNDLES.some(x => cart.items.some(i => i.id === x.bd.id) && x.bd.tools.includes(id))) return 'inBundle';
    const ex = cart.items.find(i => i.id === id);
    if (ex) { if (plan) ex.plan = plan; if (period) ex.period = period; }
    else cart.items.push({ id, plan: plan || 'standard', period: period || 'month' });
    save('formeeV4Cart', cart);
  };
  // Links from the Pricing and tool pages: cart.html?tier=standard&add=hr-module (&period=annual)
  if (q.get('add')) addItem(q.get('add'), q.get('plan') || q.get('tier'), q.get('period') === 'annual' || q.get('period') === 'year' ? 'year' : undefined);
  save('formeeV4Cart', cart);

  /* ---------- Shared bits ---------- */
  // Log in is a gate before Payment, not its own step (12/07): the login / sign-up page during checkout shows Payment as the current step
  const STEPS = ['Cart', 'Payment', 'Confirmation'];
  // The done Cart step links back while checking out (not after the order is placed)
  const STEP_HREF = ['cart.html'];
  const stepsHTML = at => `
    <ol class="buy-steps" aria-label="Checkout steps">${STEPS.map((s, i) => {
      const inner = `<span class="buy-steps__n">${i < at ? I('check', 14) : i + 1}</span><span>${s}</span>`;
      const back = i < at && at < STEPS.length - 1 && STEP_HREF[i];
      return `
      <li class="${i < at ? 'is-done' : i === at ? 'is-on' : ''}"${i === at ? ' aria-current="step"' : ''}>${back ? `<a class="buy-steps__link" href="${back}">${inner}</a>` : inner}</li>`; }).join('')}
    </ol>`;
  const NEW_PW = ['su-pass', 'np-pass'];
  const pw = (id, label, extra = '') => `
    <div class="field"><label for="${id}">${label}</label>
      <div class="pw"><input id="${id}" name="password" type="password" autocomplete="${NEW_PW.includes(id) ? 'new-password' : 'current-password'}" placeholder="${NEW_PW.includes(id) ? 'At least 10 characters' : 'Your password'}" required${NEW_PW.includes(id) ? ' minlength="10"' : ''}><button class="pw__toggle" type="button" aria-label="Show password">${I('eye', 20)}</button></div>
      ${extra}
    </div>`;
  const next = q.get('next') === 'checkout' ? '&next=checkout' : '';
  // Email check after sign-up (12/07): a 6-digit code like the Pulse sign-up, email only (no WhatsApp). Any 6 digits pass in the prototype.
  // 12/30 (Figma PC): the resend row sits above the button everywhere; the countdown runs inside the link, as on formee.com
  const codeHTML = (id, H, label) => `
    <form class="auth__done auth-code" id="${id}" novalidate hidden>
      <button class="auth-code__back" type="button" data-code-back>${I('arrow-left', 16)}<span>Back</span></button>
      <${H}>Check your email</${H}>
      <p class="auth__sub">Enter the 6-digit code we sent to <b data-code-email></b>.</p>
      <div class="auth-code__boxes" role="group" aria-label="6-digit code">${[1, 2, 3, 4, 5, 6].map(n => `<input type="text" inputmode="numeric" maxlength="1" autocomplete="${n === 1 ? 'one-time-code' : 'off'}" aria-label="Digit ${n}">`).join('')}</div>
      <p class="auth__error" role="alert" hidden>Enter the 6-digit code from the email.</p>
      <div class="auth-code__again"><p class="auth__alt">Didn't get it?<button class="auth-code__resend" type="button" data-code-resend disabled>Resend in 30s</button></p></div>
      <button class="btn btn--md auth__submit" type="submit"><span>${label}</span></button>
    </form>`;
  // Wires one code form: typing moves on, paste fills all, Backspace goes back; done() runs once 6 digits are in
  const initCode = (f, onBack, done) => {
    const boxes = [...f.querySelectorAll('.auth-code__boxes input')], err = $('.auth__error', f), rs = $('[data-code-resend]', f);
    let tm;
    const countdown = () => { let n = 30; const say = () => { rs.textContent = `Resend in ${n}s`; }; rs.disabled = true; say(); clearInterval(tm);
      tm = setInterval(() => { n -= 1; if (n > 0) say(); else { clearInterval(tm); rs.disabled = false; rs.textContent = 'Send it again'; } }, 1000); };
    const fill = (from, txt) => { [...txt.replace(/\D/g, '')].slice(0, 6 - from).forEach((d, k) => { boxes[from + k].value = d; }); const i = boxes.findIndex(b => !b.value); (boxes[i] || boxes[5]).focus(); if (i < 0) f.requestSubmit(); };
    boxes.forEach((b, i) => {
      b.addEventListener('input', () => { const v = b.value; b.value = ''; fill(i, v); err.hidden = true; f.classList.remove('is-error'); });
      b.addEventListener('keydown', e => { if (e.key === 'Backspace' && !b.value && i) { boxes[i - 1].value = ''; boxes[i - 1].focus(); e.preventDefault(); } });
      b.addEventListener('paste', e => { e.preventDefault(); fill(i, e.clipboardData.getData('text')); });
    });
    rs.addEventListener('click', () => { boxes.forEach(b => { b.value = ''; }); boxes[0].focus(); countdown(); S.toast && S.toast('We sent a new code.'); });
    $('[data-code-back]', f).addEventListener('click', () => { clearInterval(tm); onBack(); });
    f.addEventListener('submit', e => { e.preventDefault(); const ok = boxes.every(b => /\d/.test(b.value));
      err.hidden = ok; f.classList.toggle('is-error', !ok); if (!ok) return (boxes.find(b => !b.value) || boxes[0]).focus(); clearInterval(tm); done(); });
    return email => { $('[data-code-email]', f).textContent = email; boxes.forEach(b => { b.value = ''; }); err.hidden = true; f.classList.remove('is-error'); f.hidden = false; boxes[0].focus(); countdown(); };
  };
  // Google / Microsoft sign-in (2026-12-04): hidden for now, Pulse has no social login either (user). Set SSO to true to show it.
  const SSO = false;
  // Sign-up side list "With one Formee account" (2026-12-04): hidden, the card sits alone in the centre like Log in (user). true to show.
  const SIGNUP_PERKS = false;
  const ssoHTML = verb => !SSO ? '' : `
      <div class="auth__sso">
        <button class="btn btn--md btn--outline auth__sso-btn" type="button" data-placeholder="${verb} with Google"><img src="assets/brand/google.svg" alt="" width="20" height="20"><span>${verb} with Google</span></button>
        <button class="btn btn--md btn--outline auth__sso-btn" type="button" data-placeholder="${verb} with Microsoft"><img src="assets/brand/microsoft.svg" alt="" width="18" height="18"><span>${verb} with Microsoft</span></button>
      </div>
      <p class="auth__or"><span>or use your email</span></p>`;
  // Pulse is shown as part of the Formee account (2026-12-04, user: Pulse accounts link to Formee accounts; no "coming soon" note).
  // The note below is kept but not shown: set PULSE_NOTE to true to bring it back.
  const PULSE = BUSINESSES.flatMap(b => b.products.map(p => ({ p, b }))).find(x => x.p.slug === 'pulse');
  const PULSE_NOTE = false;
  const pulseNote = () => PULSE && PULSE_NOTE ? `
      <div class="auth__note">${I('info', 18)}<span><b>Already use Pulse?</b> Keep logging in on the Pulse site for now. Your Pulse login will move to your Formee account soon.</span></div>` : '';
  const authShell = (inner, side) => `
    <section class="auth">
      <div class="auth__bg" aria-hidden="true"></div>
      <div class="container auth__wrap">
        ${q.get('next') === 'checkout' ? stepsHTML(1) : ''}
        <div class="auth__grid${side ? '' : ' auth__grid--single'}">
          <div class="auth__card fade-in">${inner}</div>
          ${side || ''}
        </div>
      </div>
    </section>`;
  // Small cart recap beside the account forms when the visitor came from checkout
  const recapHTML = () => {
    const t = totals();
    if (!t.ls.length) return '';
    return `<aside class="auth__recap fade-in"><h3>Your order</h3>
      <ul>${t.ls.map(l => `<li><span>${l.name}<small>${l.planName} · ${trialText(l)}</small></span><b>${l.price ? `${usd(l.price, l.cur)}<small>${l.per}</small>` : 'Free'}</b></li>`).join('')}</ul>
      <p class="auth__recap-trial">${I('check', 16)}Due today ${amt(t.today)}</p>
      <a class="auth__recap-edit" href="cart.html">Edit cart</a></aside>`;
  };

  /* ---------- Forgot password (2026-12-07): login.html?step=reset, then a check-your-email state ---------- */
  const resetHTML = () => authShell(`
    <form class="auth__form" id="resetForm" novalidate>
      <h1>Reset your password</h1>
      <p class="auth__sub">Enter your email and we will send you a link to choose a new password.</p>
      <div class="field"><label for="rs-email">Email</label><input id="rs-email" name="email" type="email" autocomplete="email" placeholder="email@address.com" required></div>
      <p class="auth__error" role="alert" hidden>Check the highlighted fields and try again.</p>
      <button class="btn btn--md auth__submit" type="submit"><span>Send reset link</span></button>
      <p class="auth__alt auth__alt--plain"><a href="login.html">Back to log in</a></p>
    </form>
    <div class="auth__done" id="resetDone" hidden>
      <span class="auth__done-icon">${I('mail', 26)}</span>
      <h1>Check your email</h1>
      <p class="auth__sub">If <b id="resetEmail"></b> has a Formee account, we sent a link to reset your password. The link works for 30 minutes.</p>
      <a class="btn btn--md auth__submit" href="login.html"><span>Back to log in</span></a>
      <p class="auth__alt">Didn't get it? <a href="#" data-placeholder="Resend reset link">Send it again</a></p>
    </div>`);

  /* ---------- New password (12/30, as on formee.com): login.html?step=new, opened from the link in the reset email; &done shows the end state ---------- */
  const newPassHTML = () => authShell(`
    <form class="auth__form" id="newPassForm" novalidate>
      <h1>Choose a new password</h1>
      <p class="auth__sub">Pick a new password for your Formee account.</p>
      ${pw('np-pass', 'New password', '<span class="field__hint">At least 10 characters.</span>')}
      <p class="auth__error" role="alert" hidden>Check the highlighted fields and try again.</p>
      <button class="btn btn--md auth__submit" type="submit"><span>Save new password</span></button>
      <p class="auth__alt auth__alt--plain"><a href="login.html">Back to log in</a></p>
    </form>
    <div class="auth__done" id="newPassDone" hidden>
      <span class="auth__done-icon auth__done-icon--ok">${I('check', 26)}</span>
      <h1>Password changed.</h1>
      <a class="btn btn--md auth__submit" href="login.html"><span>Log in</span></a>
    </div>`);

  /* ---------- Log in ---------- */
  const login = () => q.get('step') === 'reset' ? resetHTML() : q.get('step') === 'new' ? newPassHTML() : authShell(`
    <form class="auth__form" id="loginForm" novalidate>
      <h1>Log in to Formee</h1>
      <p class="auth__sub">One account for every Formee tool.</p>
      ${ssoHTML('Continue')}
      <div class="field"><label for="li-email">Email</label><input id="li-email" name="email" type="email" autocomplete="email" placeholder="email@address.com" required></div>
      ${pw('li-pass', 'Password')}
      <div class="auth__row"><label class="check"><input type="checkbox" name="remember" checked><span class="check__box">${I('check', 14)}</span><span>Keep me logged in</span></label><a class="auth__link" href="login.html?step=reset">Forgot your password?</a></div>
      <p class="auth__error" role="alert" hidden>Check the highlighted fields and try again.</p>
      <button class="btn btn--md auth__submit" type="submit"><span>Log in</span></button>
      <p class="auth__alt">New to Formee? <a href="signup.html${next ? '?' + next.slice(1) : ''}">Create an account</a></p>
      ${pulseNote()}
    </form>`, next ? recapHTML() : '');

  /* ---------- Create account ---------- */
  const signup = () => authShell(`
    <form class="auth__form" id="signupForm" novalidate>
      <h1>Create your Formee account</h1>
      <p class="auth__sub">One account for every Formee tool.</p>
      ${ssoHTML('Sign up')}
      <div class="field"><label for="su-name">Full name</label><input id="su-name" name="name" type="text" autocomplete="name" placeholder="Your full name" required></div>
      <div class="field"><label for="su-email">Work email</label><input id="su-email" name="email" type="email" autocomplete="email" placeholder="email@address.com" required></div>
      <div class="field"><label for="su-org">Organisation <span class="field__opt">optional</span></label><input id="su-org" name="company" type="text" autocomplete="organization" placeholder="Company or organisation"></div>
      ${pw('su-pass', 'Password', '<span class="field__hint">At least 10 characters.</span>')}
      <label class="check auth__terms"><input type="checkbox" name="terms" required><span class="check__box">${I('check', 14)}</span><span>I agree to the <a href="${S.URL.terms}" target="_blank" rel="noopener">Terms of use</a> and the <a href="${S.URL.privacy}" target="_blank" rel="noopener">privacy notice</a>.</span></label>
      <p class="auth__error" role="alert" hidden>Fill in the required fields and agree to the terms.</p>
      <button class="btn btn--md auth__submit" type="submit"><span>Create account</span></button>
      <p class="auth__alt">Already have an account? <a href="login.html${next ? '?' + next.slice(1) : ''}">Log in</a></p>
      ${pulseNote()}
    </form>
    ${codeHTML('signupCode', 'h1', next ? 'Verify and continue to payment' : 'Verify email')}`, next ? recapHTML() : !SIGNUP_PERKS ? '' : `
    <aside class="auth__perks fade-in">
      <h3>With one Formee account</h3>
      <ul>
        <li>${I('check', 18)}<span><b>Every tool, one login</b>Add tools from any industry to the same account.</span></li>
        <li>${I('check', 18)}<span><b>Works with Pulse</b>Use the same login for Pulse and every Formee tool.</span></li>
        <li>${I('check', 18)}<span><b>Demos and plans in one place</b>Request demos, compare plans and manage billing.</span></li>
        <li>${I('check', 18)}<span><b>Your data region</b>Choose where your data is kept on Microsoft Azure.</span></li>
      </ul>
    </aside>`);

  /* ---------- Log in modal at checkout (12/07) ----------
     Logged out + Continue to checkout opens Log in in a modal over the cart; "Create an account" swaps to sign-up in the same modal.
     Log in goes straight to Payment; sign-up shows the same 6-digit email code step as signup.html, then Payment. */
  // t (12/15): the tool page Try button reuses this modal. Log in copy matches the Figma log in page (124:27449) everywhere: Log in to Formee, email@address.com, eye toggle
  const authModalHTML = (t = {}) => `
    <dialog class="auth-modal" id="authModal" aria-labelledby="amTitle">
      <button class="auth-modal__close" type="button" aria-label="Close" data-am-close>${I('x', 20)}</button>
      <form class="auth__form" id="amLogin" novalidate>
        <h2 id="amTitle">Log in to Formee</h2>
        <p class="auth__sub">One account for every Formee tool.</p>
        <div class="field"><label for="li-email">Email</label><input id="li-email" name="email" type="email" autocomplete="email" placeholder="email@address.com" required></div>
        ${pw('li-pass', 'Password')}
        <div class="auth__row"><label class="check"><input type="checkbox" name="remember" checked><span class="check__box">${I('check', 14)}</span><span>Keep me logged in</span></label><a class="auth__link" href="login.html?step=reset">Forgot your password?</a></div>
        <p class="auth__error" role="alert" hidden>Enter your email and password.</p>
        <button class="btn btn--md auth__submit" type="submit"><span>${t.submit || 'Log in and continue'}</span></button>
        <p class="auth__alt">New to Formee?<a href="#" data-am-view="signup">Create an account</a></p>
      </form>
      <form class="auth__form" id="amSignup" novalidate hidden>
        <h2>Create your Formee account</h2>
        <p class="auth__sub">One account for every Formee tool.</p>
        <div class="field"><label for="su-name">Full name</label><input id="su-name" name="name" type="text" autocomplete="name" placeholder="Your full name" required></div>
        <div class="field"><label for="su-email">Work email</label><input id="su-email" name="email" type="email" autocomplete="email" placeholder="email@address.com" required></div>
        <div class="field"><label for="su-org">Organisation <span class="field__opt">optional</span></label><input id="su-org" name="company" type="text" autocomplete="organization" placeholder="Company or organisation"></div>
        ${pw('su-pass', 'Password', '<span class="field__hint">At least 10 characters.</span>')}
        <label class="check auth__terms"><input type="checkbox" name="terms" required><span class="check__box">${I('check', 14)}</span><span>I agree to the <a href="${S.URL.terms}" target="_blank" rel="noopener">Terms of use</a> and the <a href="${S.URL.privacy}" target="_blank" rel="noopener">privacy notice</a>.</span></label>
        <p class="auth__error" role="alert" hidden>Fill in the required fields and agree to the terms.</p>
        <button class="btn btn--md auth__submit" type="submit"><span>Create account</span></button>
        <p class="auth__alt">Already have an account?<a href="#" data-am-view="login">Log in</a></p>
      </form>
      ${codeHTML('amCode', 'h2', t.code || 'Verify and continue to payment')}
    </dialog>`;

  /* ---------- Cart ---------- */
  // Add picker (12/08, Figma 223:45542 "Sort menu (Tool)"): a checkbox menu grouped by industry (bundle first), so several tools
  // can be added at once. Team-priced tools and Pulse are listed for the full picture but cannot be ticked; lines already in
  // the cart show "In cart".
  const pickName = x => x.kind === 'bundle' ? `${x.bd.name} (save ${PRICING.bundleDiscount}%): ${x.tools.map(t => t.p.short || t.p.name).join(', ')}` : x.p.name;
  // 12/15 (user): tools in the data.js order (main products first, then A to Z), bundle first; AI CRM editions A to Z in their own group at the end
  const pickTool = p => ({ kind: 'tool', id: p.slug, p,
    off: p.external ? `On the ${p.name} site` : TOOLS.concat(OWN).some(x => x.p === p) ? '' : 'Talk to Our Team' }); // 12/15: editions too (was Request a demo)
  const byName = (a, b) => a.p.name.localeCompare(b.p.name, 'en', { sensitivity: 'base' });
  const pickGroups = () => {
    const bs = S.IND_ORDER.map(id => BUSINESSES.find(b => b.id === id)).filter(Boolean);
    const groups = bs.map(b => ({ name: b.name, items: [
      ...BUNDLES.filter(x => x.b === b).map(x => ({ kind: 'bundle', id: x.bd.id, ...x })),
      ...b.products.filter(p => !p.status && p.slug !== 'ai-crm').map(pickTool)
    ] }));
    // AI CRM spans industries: its editions come last, after Sports (12/15, user), like the home explorer and the menus
    if (bs.some(b => b.products.some(p => p.slug === 'ai-crm' && !p.status))) groups.push({ name: 'AI CRM', items: CRM_EDITIONS.map(pickTool).sort(byName) });
    return groups.filter(g => g.items.length);
  };
  const pickMenuHTML = picked => { const own = ownedIds(); return pickGroups().map(g => `
    <div class="buy-pick__group" role="presentation">${g.name}</div>
    ${g.items.map(x => { const inCart = cart.items.some(i => i.id === x.id), inBd = x.kind === 'tool' && BUNDLES.find(bu => cart.items.some(i => i.id === bu.bd.id) && bu.tools.some(t => t.p === x.p)),
        has = x.kind === 'bundle' ? x.tools.every(t => own.has(t.p.slug)) : own.has(x.id),
        off = x.off || (has ? 'Already purchased' : inCart ? 'In cart' : inBd ? `In ${inBd.bd.name}` : ''), on = !off && picked.includes(x.id);
      return `<label class="buy-pick__item${on ? ' is-on' : ''}${off ? ' is-off' : ''}"><span class="check"><input type="checkbox" value="${x.id}"${on ? ' checked' : ''}${off ? ' disabled' : ''}><span class="check__box">${I('check', 12)}</span></span><span class="buy-pick__name">${pickName(x)}</span>${off ? `<small>${off}</small>` : ''}</label>`; }).join('')}`).join(''); };
  const cartPage = () => {
    const step = q.get('step');
    if (acctRegion() && cart.region !== acctRegion()) { cart.region = acctRegion(); save('formeeV4Cart', cart); } // one region per account
    else if (REGION_ON && !acctRegion() && !cart.region) { cart.region = guessRegion(); save('formeeV4Cart', cart); } // first purchase: picked for them
    if (step === 'done') {
      // The order is placed, so the cart empties here (flow audit 12/07). The lines are kept for this tab so a reload still shows them.
      if (cart.items.length) { try { sessionStorage.setItem('formeeV4Done', JSON.stringify(cart.items)); } catch (e) { /* storage unavailable */ } }
      else { try { cart.items = JSON.parse(sessionStorage.getItem('formeeV4Done')) || []; } catch (e) { cart.items = []; } }
      const html = doneHTML(), shown = cart.items;
      cart.items = []; save('formeeV4Cart', cart); cart.items = shown;
      setTimeout(() => { const b = document.getElementById('cartBadge'); if (b) { b.hidden = true; b.textContent = '0'; } }, 0);
      return html;
    }
    if (step === 'payment') return paymentHTML();
    return `
    <section class="buy">
      <div class="container">
        ${stepsHTML(0)}
        <div class="buy__head fade-in"><h1>Your cart</h1><p>Choose a plan and billing for each tool, then where your data is kept.</p>
          ${S.BUY_ON ? '' : `<p class="buy-soon">${I('info', 16)}<span>Online checkout is coming soon. You can build a cart and see prices, but orders can't be placed yet. To get started now, <a href="${S.URL.contact()}">talk to our team</a>.</span></p>`}</div>
        <div class="buy__grid">
          <div class="buy__main">
            <section class="buy-card fade-in">
              <div class="buy-card__head"><h2>Tools and bundles</h2><span class="buy-card__meta" id="cartCount"></span></div>
              <div class="buy-add">
                <div class="field buy-pick" id="addPick"><button class="buy-pick__btn" type="button" id="addSel" aria-haspopup="listbox" aria-expanded="false"><span>Choose a tool or bundle</span></button><div class="buy-pick__menu" role="listbox" aria-multiselectable="true" aria-label="Tools and bundles" hidden></div></div>
                <button class="btn btn--md btn--outline" type="button" id="addBtn"><span>Add to cart</span></button>
              </div>
              <p class="buy-add__msg" id="addMsg" role="status"></p>
              <div id="cartList"></div>
              <!-- The list of team-priced tools was removed (12/07, user): the cart only talks about what is in it -->
            </section>
            <section class="buy-card fade-in" id="regionCard"${REGION_ON ? '' : ' hidden'}>
              <div class="buy-card__head"><h2>Data region</h2></div>
              ${acctRegion() ? `<p class="buy-region-fixed">${I('map-pin', 18)}<span>New tools use your account's region: <b>${acctRegion()}</b></span></p>
              <p class="buy-card__foot">Every tool on one account keeps its data in the same region. To move regions, <a href="${S.URL.contact()}">contact us</a>.</p>` : `
              <div class="field"><label for="regionSel">Where should your data be kept?</label><select id="regionSel"><option value=""${cart.region ? '' : ' selected'} disabled>Choose a region</option>${REGIONS.map(r => `<option${r === cart.region ? ' selected' : ''}>${r}</option>`).join('')}</select></div>
              <p class="buy-card__foot">Picked from your location. Every Formee tool on your account keeps its data in this region on Microsoft Azure. Lumina for Kids keeps children's data in your own country, so it needs no region.</p>`}
            </section>
          </div>
          <aside class="buy__side">
            <div class="buy-summary fade-in" id="summary"></div>
          </aside>
        </div>
      </div>
    </section>`;
  };
  // Second purchase (12/07): tools the logged-in account already has (bundle tools count) and the region it already uses
  const ownedIds = () => { const o = myOrder(); if (!o) return new Set();
    const ids = normalise({ items: (o.items || []).slice() }).items.map(i => i.id);
    return new Set(ids.concat(ids.flatMap(id => (BUNDLES.find(x => x.bd.id === id) || { bd: { tools: [] } }).bd.tools))); };
  const acctRegion = () => { const o = myOrder(); return (o && o.region) || ''; };
  const isOwned = (l, own = ownedIds()) => own.has(l.id) || (l.kind === 'bundle' && l.tools.every(x => own.has(x.p.slug)));
  const listHTML = (edit = true) => {
    const own = ownedIds();
    const t = totals();
    if (!t.ls.length) return `<div class="buy-empty">${I('shopping-cart', 28)}<b>Your cart is empty</b><span>Add a tool or a bundle to see your price.</span></div>`;
    // groups follow the line order above; AI CRM editions get their own heading (colours from their Sales and Marketing home)
    const by = []; t.ls.forEach(l => { const name = isEd(l) ? 'AI CRM' : l.b.name, g = by.find(x => x.name === name); if (g) g.ls.push(l); else by.push({ name, b: l.b, ls: [l] }); });
    // Yearly saving per line (2026-12-07, user): shared plans 20%, Primeform and Plotara about two months free; shown on the
    // Yearly option and, when yearly is chosen, as "You save $X a year" under the line
    // Shared plans and bundles always say the published annual discount (20%), own-plan tools show their own (12/07)
    const saveOf = (pl, l) => pl.month != null && pl.year != null ? { pct: l && l.kind !== 'own' ? PRICING.annualDiscount : Math.round((1 - pl.year / (pl.month * 12)) * 100), amt: +(pl.month * 12 - pl.year).toFixed(2) } : null;
    const pick = l => {
      const pl = l.plans.find(x => x.key === l.plan), both = pl.month != null && pl.year != null, sv = saveOf(pl, l);
      return `<span class="buy-item__opts">
              <select class="buy-item__sel" data-line="${l.id}" data-f="plan" aria-label="Plan for ${l.name}">${l.plans.map(x => `<option value="${x.key}"${x.key === l.plan ? ' selected' : ''}>${x.name}</option>`).join('')}</select>
              ${both ? `<select class="buy-item__sel" data-line="${l.id}" data-f="period" aria-label="Billing for ${l.name}"><option value="month"${l.period === 'month' ? ' selected' : ''}>Monthly</option><option value="year"${l.period === 'year' ? ' selected' : ''}>Yearly${sv && sv.pct > 0 ? ` (save ${sv.pct}%)` : ''}</option></select>${sv && sv.pct > 0 ? (l.period === 'year' ? `<span class="buy-item__save">You save ${usd(sv.amt, l.cur)} a year</span>` : `<span class="buy-item__save is-hint">Save ${sv.pct}% with yearly</span>`) : ''}` : (l.price ? `<span class="buy-item__fixed">${l.period === 'year' ? 'Billed yearly' : 'Billed monthly'}</span>` : '')}
            </span>${S.BUY_ON && (l.qd || l.adds.length) ? `
            <span class="buy-item__qty">${l.qd ? `<label>${l.qd.many[0].toUpperCase() + l.qd.many.slice(1)}<input type="number" min="${l.qd.min || 1}" step="1" value="${l.qty}" data-line="${l.id}" data-f="qty"></label>` : ''}${l.adds.map(a => `<label>${a.name.toLowerCase() === a.many.toLowerCase() ? a.name : `${a.name} (${a.many})`}<input type="number" min="0" step="1" value="${a.n}" data-line="${l.id}" data-f="add:${a.key}"></label>`).join('')}</span>
            ${l.qd && l.qd.min > 1 ? `<small class="buy-item__min">Minimum ${l.qd.min} ${l.qd.many}.</small>` : ''}${l.qd && l.qd.extraPct ? `<small class="buy-item__min">Each extra ${l.qd.one} saves ${l.qd.extraPct}%.</small>` : ''}` : ''}`;
    };
    return by.map(g => `
      <div class="buy-group"><h3>${g.name}</h3>${g.ls.map(l => `
        <div class="buy-item">
          ${appIcon(l.kind === 'bundle' ? l.tools[0].p : l.p, g.b, 20)}
          <span class="buy-item__text"><b>${l.name}${l.kind === 'bundle' ? `<span class="save-pill">Save ${PRICING.bundleDiscount}%</span>` : ''}</b>
            ${edit ? pick(l) : `<small>${l.planName} · ${l.period === 'year' ? 'billed yearly' : 'billed monthly'}</small>`}
            <small class="buy-item__trial${l.trial ? '' : ' is-paid'}">${trialText(l)}${l.region ? '' : ' · Data stays in your country'}</small>
            ${edit && isOwned(l, own) ? `<small class="buy-item__owned">${I('info', 14)}You already have this. Remove it here, or change its plan in <a href="${S.URL.account('subscriptions')}">Subscriptions</a>.</small>` : ''}</span>
          <span class="buy-item__price">${l.full ? `<s>${usd(l.full)}</s>` : ''}${l.price ? `<b>${usd(l.price, l.cur)}</b><small>${l.per}</small>` : '<b>Free</b>'}</span>
          ${edit ? `<button class="buy-item__rm" type="button" data-rm="${l.id}" aria-label="Remove ${l.name}">${I('x', 18)}</button>` : ''}
        </div>`).join('')}
      </div>`).join('');
  };
  const summaryHTML = () => {
    const t = totals(), own = ownedIds(), dup = t.ls.some(l => isOwned(l, own)), ok = t.ls.length && (!t.needsRegion || cart.region) && !dup;
    return `
      <h2>Order summary</h2>
      ${t.ls.length ? `
      <ul class="buy-summary__lines">${t.ls.map(l => `<li><span>${l.name}<small>${l.planName}</small></span><b>${l.price ? `${usd(l.price, l.cur)}<small>${l.per}</small>` : 'Free'}</b></li>`).join('')}</ul>
      <dl class="buy-summary__rows">
        ${t.bundleSave ? `<div class="is-save"><dt>Bundle saving</dt><dd>−${usd(t.bundleSave)}</dd></div>` : ''}
        ${t.needsRegion ? `<div><dt>Data region</dt><dd>${cart.region || '<em>Not chosen yet</em>'}</dd></div>` : ''}
      </dl>
      ${dueLine(t)}` : `<p class="buy-summary__empty">Add a tool or bundle to see your price.</p>`}
      ${S.BUY_ON ? `<button class="btn btn--md buy-summary__cta" type="button" id="toCheckout"${ok ? '' : ' disabled'}><span>Continue to checkout</span></button>
      ${dup ? '<p class="buy-summary__hint">Remove the tools you already have to continue.</p>' : t.ls.length && t.needsRegion && !cart.region ? '<p class="buy-summary__hint">Choose a data region to continue.</p>' : ''}`
      : '<span class="btn btn--md btn--inactive buy-summary__cta" aria-disabled="true"><span>Checkout coming soon</span></span>'}
      <ul class="buy-summary__trust">
        <li>${I('check', 16)}${PRICING.moneyBackDays}-day money-back guarantee</li>
        <li>${I('lock', 16)}Secure payment by Stripe</li>
      </ul>`;
  };

  // Payment: the screen right before Stripe Checkout. In production "Check out" (2026-12-07, was "Continue to Stripe") creates a
  // Stripe Checkout Session and redirects to Stripe's payment page; Stripe sends the customer back to cart.html?step=done.
  const paymentHTML = () => {
    const t = totals(), u = user();
    if (!t.ls.length) return `<section class="buy"><div class="container">${stepsHTML(1)}<div class="buy-card buy-card--center fade-in"><h1>Your cart is empty</h1><p>Choose tools or a bundle first.</p><a class="btn btn--md" href="cart.html"><span>Go to cart</span></a></div></div></section>`;
    return `
    <section class="buy">
      <div class="container">
        ${stepsHTML(1)}
        <div class="buy__head fade-in"><h1>Payment</h1><p>Check your order, then check out to add your card${t.trials.length ? ' and start your free trials' : ''}.</p></div>
        <div class="buy__grid">
          <div class="buy__main">
            <section class="buy-card fade-in">
              <div class="buy-card__head"><h2>Account</h2>${u ? '<button class="auth__link" type="button" data-am-open="login">Not you?</button>' : ''}</div>
              ${u ? `<div class="buy-account"><span class="buy-account__avatar">${(u.name || u.email || '?').trim().charAt(0).toUpperCase()}</span><span><b>${u.name || 'Formee customer'}</b><small>${u.email}</small></span></div>` : `<p>Log in or create an account to continue.</p><div class="buy-account__btns"><button class="btn btn--md" type="button" data-am-open="login"><span>Log in</span></button><button class="btn btn--md btn--outline" type="button" data-am-open="signup"><span>Create account</span></button></div>`}
            </section>
            <section class="buy-card fade-in">
              <div class="buy-card__head"><h2>Your order</h2><a class="auth__link" href="cart.html">Edit</a></div>
              ${listHTML(false)}
            </section>
            <section class="buy-card buy-stripe fade-in">
              <div class="buy-card__head"><h2>How payment works</h2></div>
              <ol class="buy-stripe__steps">
                <li><b>Secure checkout on Stripe</b><span>You continue to a Stripe page to add your card. Formee never sees your full card number.</span></li>
                <li><b>${any(t.today) ? `${amt(t.today)} charged today` : 'Nothing charged today'}</b><span>${t.trials.length ? `Tools with a free trial are charged when their trial ends. ` : ''}${any(t.today) ? 'Tools without a trial are charged today.' : ''}</span></li>
                <li><b>Cancel any time</b><span>Change or cancel your plan from your account. ${PRICING.moneyBackDays}-day money-back guarantee.</span></li>
              </ol>
            </section>
          </div>
          <aside class="buy__side">
            <div class="buy-summary fade-in">
              <h2>Order summary</h2>
              <ul class="buy-summary__lines">${t.ls.map(l => `<li><span>${l.name}<small>${l.planName}</small></span><b>${l.price ? `${usd(l.price, l.cur)}<small>${l.per}</small>` : 'Free'}</b></li>`).join('')}</ul>
              <dl class="buy-summary__rows">${t.needsRegion ? `<div><dt>Data region</dt><dd>${cart.region || '<em>Not chosen yet</em>'}</dd></div>` : ''}</dl>
              ${dueLine(t).replace('Prices before tax.', 'Tax is calculated by Stripe.')}${payStepsLine(t)}
              <button class="btn btn--md buy-summary__cta buy-summary__cta--stripe" type="button" id="toStripe"${u ? '' : ' disabled'}><span>Check out</span>${I('lock', 16)}</button>
              ${u ? '' : '<p class="buy-summary__hint">Log in or create an account first.</p>'}
              ${/* Prototype note hidden 2026-12-07: "Stripe is not connected yet. Continue to Stripe shows the confirmation screen." */ ''}
            </div>
          </aside>
        </div>
      </div>
    </section>`;
  };

  const doneHTML = () => {
    const t = totals(), u = user();
    const endOf = d => new Date(Date.now() + d * 864e5).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });
    return `
    <section class="buy">
      <div class="container">
        ${/* No step bar on Confirmation (12/08, user): the order is done and the cart is emptied, so there is nothing to step back to */ ''}
        <div class="buy-card buy-done fade-in">
          <span class="buy-done__icon">${I('check', 30)}</span>
          <h1>You're all set${u && u.name ? `, ${u.name.split(' ')[0]}` : ''}.</h1>
          <p>${t.trials.length > 1 ? 'Your free trials have started.' : t.trials.length ? 'Your free trial has started.' : 'Your payment went through.'} We emailed the details${u ? ` to <b>${u.email}</b>` : ''}.</p>
          <dl class="buy-done__rows">
            ${t.ls.map(l => `<div><dt>${l.name}</dt><dd>${l.planName}, ${l.period === 'year' ? 'yearly' : 'monthly'} · ${!l.price ? 'free plan' : l.trial ? `trial ends ${endOf(l.trial)}` : 'paid today'}</dd></div>`).join('') || '<div><dt>Tools</dt><dd>None</dd></div>'}
            ${t.needsRegion ? `<div><dt>Data region</dt><dd>${cart.region || 'Not chosen'}</dd></div>` : ''}
          </dl>
          <div class="buy-done__btns"><a class="btn btn--md" href="${S.URL.account()}"><span>Go to your account</span></a><a class="btn btn--md btn--outline" href="${S.URL.account('tools')}"><span>Open your tools</span></a></div>
        </div>
      </div>
    </section>`;
  };


  /* ---------- Account (2026-12-01) ----------
     Follows the CEO's account page (Subscriptions / Billing / Profile). Shows status only: plan changes, cancelling,
     cards and invoices are meant to open the Stripe Customer Portal. The state (no plan, trial, active, payment failed,
     cancelled) can be switched with the Account chip at the bottom left or ?state=. */
  const ACCT_STATES = [['none', 'No plan'], ['trial', 'Trial'], ['active', 'Active'], ['failed', 'Payment failed'], ['cancelled', 'Cancelled']];
  // ?sample shows the sample account (tools started on different days) even when this browser has a real order (12/07)
  const order = () => q.has('sample') ? null : myOrder();
  const acctState = () => {
    const s = q.get('state') || localStorage.getItem('formeeV4AcctState');
    if (ACCT_STATES.some(x => x[0] === s)) return s;
    return order() || q.has('sample') ? 'trial' : 'none';
  };
  // A sample subscription when nothing was bought in this browser yet
  // Tools added on different days (12/07): each tool has its own start, trial and billing date (Stripe: one subscription per tool)
  const sampleOrder = () => ({ items: [{ id: 'education-bundle', plan: 'standard', period: 'month', started: Date.now() - 3 * 864e5 }, { id: 'hr-module', plan: 'standard', period: 'month', started: Date.now() - 40 * 864e5 }], region: REGIONS[1], started: Date.now() - 40 * 864e5 });
  const withOrder = (o, fn) => { const bak = { ...cart, items: cart.items.slice() }; Object.assign(cart, o); normalise(cart); const r = fn(); Object.assign(cart, bak); return r; };
  const DAY = 864e5;
  const fmt = (t, long) => new Date(t).toLocaleDateString('en-AU', long ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'short', year: 'numeric' });
  const STATUS = { trial: ['blue', 'Free trial'], active: ['green', 'Active'], failed: ['red', 'Payment failed'], cancelled: ['gray', 'Cancelled'] };
  const badge = st => `<span class="acct-badge acct-badge--${STATUS[st][0]}">${STATUS[st][1]}</span>`;

  const acctData = () => {
    const st = acctState();
    if (st === 'none') return { st };
    const o = order() || sampleOrder();
    const now = Date.now();
    // Dates per state, so each screen reads like a real account
    const t = withOrder(o, totals), tr = withOrder(o, tier);
    // Per tool (12/07, option A): its own start, trial end and next payment. The Active / Failed / Cancelled sample states move
    // every start 74 days back so the trials are over.
    const startOf = id => { const i = (o.items || []).find(x => typeof x === 'object' && x.id === id); return (i && i.started) || o.started || now; };
    t.ls.forEach(l => {
      l.started = startOf(l.id) - (st === 'trial' ? 0 : 74 * DAY);
      const anchor = l.started + l.trial * DAY, step = (l.period === 'year' ? 365 : 30) * DAY;
      l.onTrial = now < anchor;
      l.next = l.onTrial ? anchor : anchor + Math.ceil((now - anchor) / step) * step;
      l.anchor = anchor; l.step = step;
    });
    const soon = t.ls.slice().sort((a, b) => a.next - b.next)[0];
    const trials = t.ls.filter(l => l.onTrial).sort((a, b) => a.next - b.next);
    const started = Math.min(...t.ls.map(l => l.started));
    return { st, o, t, tr, started, soon, trials, trialEnd: trials.length ? trials[0].next : soon.next, periodEnd: soon.next, amount: soon.price, card: true }; // every trial starts with a card (12/07)
  };

  // Tool icons in the account lists (Tools tab, Your subscriptions) are off (12/07, user): with 50 tools they read as noise. true to bring back.
  const ACCT_ICONS = false;
  const acctIcon = (p, b) => ACCT_ICONS ? appIcon(p, b, 20) : '';
  const acctNav = [['tools', 'Tools', 'layout-grid'], ['subscriptions', 'Subscriptions', 'layers'], ['billing', 'Billing', 'credit-card'], ['profile', 'Profile', 'circle-user-round']];

  const bannerHTML = d => {
    // Trial banner: the next trial to end, by tool (each tool is charged on its own date)
    if (d.st === 'trial' && d.trials.length) { const n = d.trials[0];
      return `<div class="acct-banner acct-banner--blue">${I('calendar-clock', 20)}<span><b>Your ${n.name} free trial ends on ${fmt(n.next, true)}.</b> ${d.card ? `Your card is charged ${usd(n.price, n.cur)} for ${n.name} on that day.` : 'Add a card before then to keep your tools.'}${d.trials.length > 1 ? ' Each tool is charged when its own trial ends.' : ''}</span>${d.card ? '' : '<a class="btn btn--md" href="#" data-placeholder="Add a card (Stripe)"><span>Add a card</span></a>'}</div>`; }
    if (d.st === 'failed') return `<div class="acct-banner acct-banner--red">${I('triangle-alert', 20)}<span><b>We couldn't take your last payment.</b> Update your card by ${fmt(Date.now() + 5 * DAY, true)} to keep your tools. We'll try again in 3 days.</span><a class="btn btn--md" href="#" data-placeholder="Update card (Stripe)"><span>Update card</span></a></div>`;
    if (d.st === 'cancelled') return `<div class="acct-banner acct-banner--gray">${I('calendar', 20)}<span><b>Your subscriptions are cancelled.</b> You can keep using your tools until ${fmt(d.periodEnd, true)}. Nothing more will be charged.</span><a class="btn btn--md btn--outline" href="#" data-placeholder="Resume subscriptions (Stripe)"><span>Resume</span></a></div>`;
    return '';
  };

  const subsHTML = d => {
    if (d.st === 'none') return `
      <section class="buy-card"><div class="buy-empty acct-empty">${I('layers', 28)}<b>You don't have any tools yet</b><span>Browse Formee tools and add the ones you need to your cart.</span><a class="btn btn--md" href="${S.URL.pricing}"><span>See pricing</span></a></div></section>`;
    const { o, t } = d;
    const count = t.ls.reduce((n, l) => n + (l.kind === 'bundle' ? l.tools.length : 1), 0);
    // 12/07 v3 (user, after the Pulse Billing screen): one card per tool. Head = name, status, Change plan; panel = plan and price
    // on the left, dates on the right. Cancel is one quiet link at the bottom (Stripe portal lists every subscription).
    const card = l => {
      const lb = d.st !== 'trial' ? badge(d.st) : badge(l.onTrial ? 'trial' : 'active');
      const whenLabel = d.st === 'cancelled' ? 'Access until' : l.onTrial ? 'Trial ends' : d.st === 'failed' ? 'Payment due' : 'Renews on';
      return `
      <section class="buy-card acct-plan">
        <div class="buy-card__head"><h2>${l.name}${lb}</h2>${d.st === 'cancelled' ? '' : `<a class="btn btn--md btn--outline" href="#" data-placeholder="Change ${l.name} plan (Stripe)"><span>Change plan</span></a>`}</div>
        <div class="acct-plan__box">
          <div class="acct-plan__price"><b>${l.planName}</b><span>${l.price ? `<strong>${usd(l.price, l.cur)}</strong>${l.per}` : '<strong>Free</strong>'}</span></div>
          <dl class="acct-plan__rows">
            <div><dt>Billing</dt><dd>${l.period === 'year' ? 'Yearly' : 'Monthly'}</dd></div>
            <div><dt>${whenLabel}</dt><dd${d.st === 'failed' ? ' class="is-bad"' : ''}>${d.st === 'failed' ? 'Overdue' : fmt(l.next)}</dd></div>
            ${l.kind === 'bundle' ? `<div><dt>Includes</dt><dd>${l.tools.map(x => x.p.short || x.p.name).join(', ')}</dd></div>` : ''}
          </dl>
        </div>
      </section>`; };
    return `
      ${bannerHTML(d)}
      ${t.ls.map(card).join('')}
      <div class="acct-plan__foot">
        <span>Total <b>${recurring(t)}</b> for ${count} tool${count > 1 ? 's' : ''}</span>
        <a class="btn btn--md" href="${S.URL.pricing}">${I('plus', 16)}<span>Add tools</span></a>
      </div>
      ${d.st === 'cancelled' ? '' : '<a class="acct-link acct-plan__cancel" href="#" data-placeholder="Cancel a subscription (Stripe)">Cancel a subscription</a>'}`;
  };

  // Tools tab (2026-12-04 v3, user): "Your tools" only appears once the account has a tool, paid or trial on the Formee plan,
  // or Pulse when the person has a Pulse plan (Pulse accounts link to Formee accounts). No tools = no section, Explore comes first.
  // Prototype: the account-state chip drives it; every state except No plan has the sample plan plus a linked Pulse plan.
  // Explore lists every tool not already yours, with industry chips (Pulse is a normal row, Try free on its site).
  const toolsHTML = d => {
    const subs = d.st === 'none' ? [] : d.t.ls.flatMap(l => (l.kind === 'bundle' ? l.tools : [{ p: l.p, b: l.b }]).map(x => ({ ...x, onTrial: l.onTrial })));
    // Pulse only in the sample states (account chip, no real order in this browser); a real checkout shows just what was bought
    const mine = d.st !== 'none' && PULSE && !order() ? [{ ...PULSE, pulse: true }].concat(subs) : subs;
    const inds = S.IND_ORDER.map(id => BUSINESSES.find(b => b.id === id)).filter(Boolean);
    const owned = new Set(mine.map(x => x.p.slug));
    // 12/07 (user): one list of every tool; the ones you pay for or trial always sit on top with a status badge and Open
    const all = mine.map(x => ({ ...x, mine: true })).concat(inds.flatMap(b => b.products.filter(p => !p.status && !owned.has(p.slug)).map(p => ({ p, b }))));
    const viewBtn = p => `<a class="btn btn--md btn--outline acct-tool__open" href="${S.URL.tool(p)}"${p.external ? ' target="_blank" rel="noopener"' : ''}>${p.external ? `<span>Try free</span>${I('arrow-up-right', 16)}` : `<span>View tool</span>${S.ARROW}`}</a>`;
    const mineActs = x => x.pulse || x.p.app
      ? `<a class="btn btn--md acct-tool__open" href="${x.pulse ? x.p.href : x.p.app}" target="_blank" rel="noopener"${x.pulse ? '' : ` data-app-open data-name="${x.p.name}"`}><span>Open</span></a>`
      : `<span class="btn btn--md btn--inactive acct-tool__open" aria-disabled="true" title="${x.p.name} opens here when it launches"><span>Opens at launch</span></span>`; // no app to open yet (12/07): Pulse keeps its real Open link // Open only (12/07): plans are managed in Subscriptions
    const exploreRow = (x, extra = '') => { const { p, b } = x; return `
          <div class="acct-tool acct-tool--explore${x.mine ? ' acct-tool--mine' : ''}"${extra} data-ind="${b.id}" data-href="${S.URL.tool(p)}"${p.external ? ' data-ext' : ''}>
            ${acctIcon(p, b)}
            <span class="buy-item__text"><b>${p.name}${x.mine ? (x.pulse ? '<span class="acct-badge acct-badge--green">Pulse plan</span>' : badge(d.st === 'trial' ? (x.onTrial ? 'trial' : 'active') : d.st)) : ''}</b><small>${b.name} · ${p.summary.replace(/ (\S+)$/, '\u00a0$1')}</small></span>
            ${x.mine ? mineActs(x) : viewBtn(p)}
          </div>`; };
    return `
      <section class="buy-card">
        <div class="buy-card__head"><h2>Formee tools</h2>${mine.length ? `<span class="buy-card__meta">${mine.length} in use</span>` : ''}</div>
        <div class="tool-filter acct-filter" role="toolbar" aria-label="Filter by industry">
          <button class="tool-chip is-on" type="button" data-f="all" aria-pressed="true">All industries<span>${all.length}</span></button>${inds.map(b => [b, all.filter(x => x.b === b).length]).filter(([, n]) => n).map(([b, n]) => `
          <button class="tool-chip" type="button" data-f="${b.id}" aria-pressed="false">${b.name}<span>${n}</span></button>`).join('')}
        </div>
        <div class="acct-all">${mine.length ? `
          <div class="acct-group acct-group--mine"><p class="acct-group__label">Your tools</p>${all.filter(x => x.mine).map(x => exploreRow(x)).join('')}</div>
          <div class="acct-group"><p class="acct-group__label">More tools</p>${all.filter(x => !x.mine).map(x => exploreRow(x)).join('')}</div>` : all.map(x => exploreRow(x)).join('')}
        </div>
        ${/* Phones (12/29): only your tools here; every other tool is on All products (mobile.css hides the chips and More tools) */ ''}
        ${mine.length ? '' : `<div class="buy-empty acct-empty acct-tools__none">${I('layers', 28)}<b>You don't have any tools yet</b><span>Browse Formee tools and add the ones you need to your cart.</span></div>`}
        <a class="btn btn--md btn--outline acct-tools__all" href="${S.URL.products || 'products.html'}"><span>All products</span></a>
      </section>`;
  };

  // Billing history per tool (12/07, option A): trial start, then a charge on each billing date, newest first
  const invoices = d => {
    if (d.st === 'none') return [];
    const now = Date.now(), rows = [];
    d.t.ls.forEach(l => {
      if (l.trial) rows.push({ t: l.started, what: `${l.name} · free trial started`, amt: 0, st: 'Trial' });
      for (let c = l.anchor; c <= now; c += l.step) rows.push({ t: c, what: l.name, amt: l.price, cur: l.cur, st: 'Paid' });
    });
    rows.sort((a, b) => b.t - a.t);
    if (d.st === 'failed') { const r = rows.find(x => x.amt); if (r) r.st = 'Failed'; }
    return rows.slice(0, 8);
  };
  const billingHTML = d => {
    const inv = invoices(d), u = user() || {};
    const stClass = { Paid: 'green', Failed: 'red', Trial: 'gray' };
    return `
      ${d.st === 'failed' ? bannerHTML(d) : ''}
      <section class="buy-card">
        <div class="buy-card__head"><h2>Payment method</h2>${d.st !== 'none' ? '<a class="acct-link" href="#" data-placeholder="Manage billing (Stripe)">Manage in Stripe</a>' : ''}</div>
        ${d.st === 'none' ? '<p class="acct-muted">No payment method yet. You add one when you start a plan.</p>' : d.card ? `
        <div class="acct-card${d.st === 'failed' ? ' is-bad' : ''}">
          <span class="acct-card__brand">VISA</span>
          <span class="acct-card__text"><b>Visa ending 4242</b><small>${d.st === 'failed' ? 'Declined on ' + fmt(Date.now() - 2 * DAY) : 'Expires 08/2028'}</small></span>
          <a class="btn btn--md btn--outline" href="#" data-placeholder="Update card (Stripe)"><span>Update card</span></a>
        </div>` : `
        <div class="acct-card acct-card--empty">
          <span class="acct-card__brand">${I('credit-card', 20)}</span>
          <span class="acct-card__text"><b>No card added</b><small>Add one before ${fmt(d.trialEnd)} to keep your tools.</small></span>
          <a class="btn btn--md" href="#" data-placeholder="Add a card (Stripe)"><span>Add a card</span></a>
        </div>`}
        <dl class="acct-facts acct-facts--2">
          <div><dt>Billing email</dt><dd>${u.email || 'Not set'}</dd></div>
          <div><dt>Organisation</dt><dd>${u.company || 'Not set'}</dd></div>
          ${d.st !== 'none' && d.t.needsRegion ? `<div><dt>Data region</dt><dd>${d.o.region || 'Not chosen'}</dd></div>` : ''}
        </dl>
      </section>
      <section class="buy-card">
        <div class="buy-card__head"><h2>Billing history</h2></div>
        ${inv.length ? `
        <div class="acct-table" role="table" aria-label="Billing history">
          <div class="acct-table__row acct-table__row--head" role="row"><span role="columnheader">Date</span><span role="columnheader">Description</span><span role="columnheader">Amount</span><span role="columnheader">Status</span></div>
          ${inv.map((r, i) => `<div class="acct-table__row${i > 2 ? ' acct-table__row--fold' : ''}" role="row"><span role="cell">${fmt(r.t)}</span><span role="cell">${r.what}</span><span role="cell">${usd(r.amt, r.cur)}</span><span role="cell"><span class="acct-badge acct-badge--${stClass[r.st]}">${r.st}</span></span></div>`).join('')}
        </div>${inv.length > 3 ? `
        <button class="btn btn--md btn--outline acct-table__more" type="button" aria-expanded="false">Show all ${inv.length}</button>` : ''}` : '<p class="acct-muted">No invoices yet.</p>'}
        <p class="buy-card__foot acct-foot">${I('lock', 14)}<span>Payments and invoices are handled by Stripe. Tax is shown on each invoice.</span></p>
      </section>`;
  };

  const profileHTML = () => {
    const u = user() || {};
    return `
      <section class="buy-card">
        <div class="buy-card__head"><h2>Profile</h2></div>
        <form class="acct-form" id="profileForm" novalidate>
          <div class="field"><label for="pf-name">Full name</label><input id="pf-name" name="name" type="text" autocomplete="name" value="${u.name || ''}" placeholder="Your full name" required></div>
          <div class="field"><label for="pf-org">Organisation <span class="field__opt">optional</span></label><input id="pf-org" name="company" type="text" autocomplete="organization" value="${u.company || ''}" placeholder="Company or organisation"></div>
          <div class="field"><label for="pf-email">Email</label><input id="pf-email" type="email" value="${u.email || ''}" readonly><span class="field__hint">To change your email, <a href="${S.URL.contact()}">contact us</a>.</span></div>
          <p class="auth__error" role="alert" hidden>Enter your full name.</p>
          <div class="acct-form__foot"><button class="btn btn--md" type="submit"><span>Save profile</span></button></div>
        </form>
      </section>
      <section class="buy-card">
        <div class="buy-card__head"><h2>Change password</h2></div>
        <form class="acct-form" id="passForm" novalidate>
          ${pw('pf-cur', 'Current password')}
          <div class="field"><label for="pf-new">New password</label>
            <div class="pw"><input id="pf-new" name="newpass" type="password" autocomplete="new-password" placeholder="At least 10 characters" required minlength="10"><button class="pw__toggle" type="button" aria-label="Show password">${I('eye', 20)}</button></div>
            <span class="field__hint">At least 10 characters.</span></div>
          <p class="auth__error" role="alert" hidden>Enter your current password and a new one of at least 10 characters.</p>
          <div class="acct-form__foot"><button class="btn btn--md btn--outline" type="submit"><span>Update password</span></button></div>
        </form>
      </section>
      <section class="buy-card acct-out">
        <div><h2>Log out</h2><p class="acct-muted">Log out of Formee on this device.</p></div>
        <button class="btn btn--md btn--outline" type="button" data-logout><span>Log out</span></button>
      </section>`;
  };

  const account = () => {
    const u = user();
    if (!u) return `
      <section class="buy"><div class="container">
        <div class="buy-card buy-card--center fade-in">
          <span class="auth__done-icon">${I('lock', 26)}</span>
          <h1>Log in to see your account</h1>
          <p>Your tools, plan, billing and profile are here once you log in.</p>
          <div class="buy-done__btns"><a class="btn btn--md" href="login.html?next=account"><span>Log in</span></a><a class="btn btn--md btn--outline" href="signup.html"><span>Create account</span></a></div>
        </div>
      </div></section>`;
    const d = acctData();
    return `
    <section class="buy acct">
      <div class="container">
        <div class="acct__head fade-in">
          <span class="acct__avatar">${(u.name || u.email || '?').trim().charAt(0).toUpperCase()}</span>
          <div class="acct__who"><h1>Your account</h1><p>${u.name ? `${u.name} · ` : ''}${u.email}</p>${/* Phones (12/29, user): the title sits over the avatar, name and email beside it */ ''}<b class="acct__name">${u.name || u.email}</b>${u.name ? `<span class="acct__email">${u.email}</span>` : ''}</div>
          ${/* Add tools + Log out buttons removed 12/07 (user): Log out stays in the Profile tab and the header menu */ ''}
        </div>
        <div class="acct__grid">
          <nav class="acct-nav fade-in" aria-label="Account">${acctNav.map(([k, l, ic]) => `<a href="#${k}" data-tab="${k}">${I(ic, 18)}<span>${l}</span>${k === 'billing' && d.st === 'failed' ? '<i class="acct-nav__dot" aria-label="Needs attention"></i>' : ''}</a>`).join('')}</nav>
          <div class="acct__main fade-in">
            ${/* Phones (12/29, user): the same nav is a tab row on top (mobile.css), it replaced the accordion */ ''}
            ${acctNav.map(([k]) => `<div class="acct-pane" data-pane="${k}"${k === 'tools' ? '' : ' hidden'}>${k === 'tools' ? toolsHTML(d) : k === 'subscriptions' ? subsHTML(d) : k === 'billing' ? billingHTML(d) : profileHTML()}</div>`).join('')}
            ${/* Prototype note removed from the account page (2026-12-04, user): "Stripe is not connected yet. Buttons that change your plan, card or invoices will open the Stripe customer portal." */ ''}
          </div>
        </div>
      </div>
    </section>`;
  };

  const toast = t => { const el = $('#toast'); if (!el) return; el.textContent = t; el.classList.add('is-on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('is-on'), 2200); };
  const initAccount = () => {
    if (!user()) return;
    // Tools tab: industry chips filter Explore, a row click opens the tool (delegated)
    const pane = $('[data-pane="tools"]');
    let filter = 'all';
    const applyFilter = () => {
      $$('.acct-filter .tool-chip', pane).forEach(x => { const on = x.dataset.f === filter; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
      $$('.acct-all .acct-tool--explore', pane).forEach(r => { r.hidden = filter !== 'all' && r.dataset.ind !== filter; });
      $$('.acct-group', pane).forEach(g => { g.hidden = !$$('.acct-tool--explore', g).some(r => !r.hidden); }); // no label over an empty group
    };
    if (pane) pane.addEventListener('click', e => {
      const c = e.target.closest('.acct-filter .tool-chip'); if (c) { filter = c.dataset.f; applyFilter(); const row = c.parentElement; if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: c.offsetLeft - row.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft), behavior: 'smooth' }); return; }
      if (e.target.closest('a, button')) return;
      const r = e.target.closest('.acct-tool--explore'); if (!r) return;
      if (r.hasAttribute('data-ext')) open(r.dataset.href, '_blank', 'noopener'); else location.href = r.dataset.href;
    });
    const tabs = $$('.acct-nav [data-tab]');
    const mq = matchMedia('(max-width: 767px)'), mobile = () => mq.matches;
    const show = () => {
      const k = location.hash.slice(1), key = acctNav.some(x => x[0] === k) ? k : 'tools';
      tabs.forEach(t => t.toggleAttribute('aria-current', t.dataset.tab === key));
      $$('.acct-pane').forEach(p => { p.hidden = p.dataset.pane !== key; });
      if (mobile() && filter !== 'all') { filter = 'all'; applyFilter(); } // the chips are hidden on phones
    };
    // Phones: the tab you tap stays where it is; from the header menu (tabs scrolled away) go back to the top
    addEventListener('hashchange', () => { show(); if (!mobile() || $('.acct-nav').getBoundingClientRect().top < 64) scrollTo({ top: 0 }); });
    // Phones: the latest three invoices first, Show all opens the rest and turns into Show less
    const more = $('.acct-table__more');
    if (more) more.addEventListener('click', () => {
      const open = more.getAttribute('aria-expanded') !== 'true', y = more.getBoundingClientRect().top, all = more.dataset.all || (more.dataset.all = more.textContent);
      $('.acct-table').classList.toggle('is-open', open);
      more.setAttribute('aria-expanded', String(open)); more.textContent = open ? 'Show less' : all;
      if (!open) scrollBy({ top: more.getBoundingClientRect().top - y, behavior: 'instant' });
    });
    mq.addEventListener('change', show);
    show();
    const pf = $('#profileForm');
    pf.addEventListener('submit', e => { e.preventDefault(); if (!validate(pf, $('.auth__error', pf))) return;
      save('formeeV4User', { ...user(), name: pf.name.value.trim(), company: pf.company.value.trim() }); toast('Profile saved'); });
    const ps = $('#passForm');
    ps.addEventListener('submit', e => { e.preventDefault(); if (!validate(ps, $('.auth__error', ps))) return; ps.reset(); toast('Password updated'); });
    // Prototype chip: account states, above the login chip
    const sw = document.createElement('div');
    sw.className = 'hero-switch acct-switch';
    sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Prototype: account state');
    const cur = acctState();
    sw.innerHTML = '<span class="hero-switch__label">Account</span>' + ACCT_STATES.map(([k, l]) => `<button type="button" data-st="${k}" aria-pressed="${k === cur}">${l}</button>`).join('');
    document.body.appendChild(sw);
    sw.addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (!b) return;
      localStorage.setItem('formeeV4AcctState', b.dataset.st); history.replaceState(null, '', 'account.html' + (q.has('sample') ? '?sample' : '') + location.hash); location.reload(); }); // reload: with ?sample the URL can stay the same
  };

  /* ---------- Behaviours ---------- */
  const initPw = () => $$('.pw__toggle').forEach(b => b.addEventListener('click', () => {
    const inp = b.previousElementSibling, show = inp.type === 'password';
    inp.type = show ? 'text' : 'password'; b.innerHTML = I(show ? 'eye-off' : 'eye', 20); b.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  }));
  const validate = (form, err) => {
    const bad = [...form.querySelectorAll('input[required]')].filter(i => i.type === 'checkbox' ? !i.checked : !i.value.trim() || (i.minLength > 0 && i.value.length < i.minLength) || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
    form.querySelectorAll('.field').forEach(f => f.classList.toggle('is-error', bad.some(i => f.contains(i))));
    // One line under each field that needs fixing on the log in, reset and account forms; sign-up and the modal have the form message only (formee.com, 12/30)
    const lines = ['loginForm', 'resetForm', 'newPassForm'].includes(form.id) || !!form.closest('.acct');
    form.querySelectorAll('.field').forEach(f => {
      const i = bad.find(b => f.contains(b)); let m = $('.field__error', f);
      if (!i || !lines) { if (m) m.remove(); return; }
      if (!m) { m = document.createElement('span'); m.className = 'field__error'; (i.closest('.pw') || i).after(m); }
      m.textContent = i.type === 'email' ? 'Enter a valid email address, like name@company.com.'
        : i.minLength > 0 && (i.value || form.closest('.acct')) ? 'Use at least 10 characters.' : i.closest('.pw') || i.type === 'password' ? (form.closest('.acct') ? 'Enter your current password.' : 'Enter a password.') : 'Enter your full name.';
    });
    err.hidden = !bad.length;
    if (bad.length) bad[0].focus();
    return !bad.length;
  };
  let openAuth = () => {};
  // Log in / Create account modal (cart first; 12/15 also the tool page Try button). go runs after log in or the email code.
  const mountAuth = (t, go) => {
    document.body.insertAdjacentHTML('beforeend', authModalHTML(t));
    const dlg = $('#authModal');
    const view = v => { $('#amLogin').hidden = v !== 'login'; $('#amSignup').hidden = v !== 'signup'; $('#amCode').hidden = true; const f = v === 'login' ? $('#amLogin') : $('#amSignup'); f.querySelector('input').focus(); };
    openAuth = v => { dlg.showModal(); view(v || 'login'); };
    $$('.pw__toggle', dlg).forEach(b => b.addEventListener('click', () => {
      const inp = b.previousElementSibling, show = inp.type === 'password';
      inp.type = show ? 'text' : 'password'; b.innerHTML = I(show ? 'eye-off' : 'eye', 20); b.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); }));
    dlg.addEventListener('click', e => {
      if (e.target === dlg || e.target.closest('[data-am-close]')) return dlg.close(); // backdrop or X
      const v = e.target.closest('[data-am-view]'); if (v) { e.preventDefault(); view(v.dataset.amView); }
    });
    $('#amLogin').addEventListener('submit', e => { const f = e.target; e.preventDefault(); if (!validate(f, $('.auth__error', f))) return;
      const email = f.email.value.trim(); const old = user();
      save('formeeV4User', { name: old && old.email === email ? old.name : knownName(email), email }); go(); });
    $('#amSignup').addEventListener('submit', e => { const f = e.target; e.preventDefault(); if (!validate(f, $('.auth__error', f))) return;
      save('formeeV4User', { name: f.name.value.trim(), email: f.email.value.trim(), company: f.company.value.trim() });
      f.hidden = true; amCode(f.email.value.trim()); }); // same email code step as signup.html
    const amCode = initCode($('#amCode'), () => view('signup'), go);
    return amCode;
  };
  /* ---------- Product app links (12/15, user) ----------
     One Formee log in opens every product. A tool with p.app shows Try (look around without a card, paid features
     need a plan) or Open once the account has it. Logged out, Try opens the log in modal first (Create an account inside). */
  const owns = slug => { const o = myOrder(); if (!o) return false;
    return (o.items || []).some(i => i.id === slug || (BUNDLES.find(x => x.bd.id === i.id) || { tools: [] }).tools.some(x => x.p.slug === slug)); };
  const openApp = (href, name) => { if (href && href !== '#') return void open(href, '_blank', 'noopener');
    const t = $('#toast'); if (t) { t.textContent = `${name} opens in a new tab (real link to come)`; t.classList.add('is-on'); setTimeout(() => t.classList.remove('is-on'), 2400); } };
  document.addEventListener('click', e => { const l = e.target.closest('[data-app-open]'); if (l && l.getAttribute('href') === '#') { e.preventDefault(); e.stopPropagation(); openApp('#', l.dataset.name); } }, true);
  const appTry = () => {
    const btn = $('[data-app-try]'); if (!btn) return;
    const { app, name } = btn.dataset;
    let mounted = false;
    btn.addEventListener('click', e => {
      e.preventDefault();
      if (user()) return openApp(app, name);
      if (!mounted) { mountAuth({ code: `Verify and try ${name}` }, () => { openApp(app, name); setTimeout(() => location.reload(), 600); }); mounted = true; }
      openAuth('login'); // log in first (12/15, user); Create an account is one link away
    });
  };
  const init = page => {
    initPw();
    if (page === 'account') initAccount();
    if (page === 'login' && $('#newPassForm')) {
      const f = $('#newPassForm'), done = () => { f.hidden = true; $('#newPassDone').hidden = false; };
      f.addEventListener('submit', e => { e.preventDefault(); if (validate(f, $('.auth__error', f))) done(); });
      if (q.has('done')) done(); // handoff deep link
    }
    if (page === 'login' && $('#resetForm')) {
      const f = $('#resetForm');
      f.addEventListener('submit', e => { e.preventDefault(); if (!validate(f, $('.auth__error', f))) return;
        $('#resetEmail').textContent = f.email.value.trim(); f.hidden = true; $('#resetDone').hidden = false; });
      if (q.has('sent')) { $('#resetEmail').textContent = 'sam@company.com'; f.hidden = true; $('#resetDone').hidden = false; } // handoff deep link
    }
    if (page === 'login' && $('#loginForm')) {
      const f = $('#loginForm');
      f.addEventListener('submit', e => { e.preventDefault(); if (!validate(f, $('.auth__error', f))) return;
        const email = f.email.value.trim(); const old = user();
        save('formeeV4User', { name: old && old.email === email ? old.name : knownName(email), email });
        location.href = next ? 'cart.html?step=payment' : S.URL.account(); }); // ?next=account and plain log in land on the account page
    }
    if (page === 'signup') {
      const f = $('#signupForm');
      f.addEventListener('submit', e => { e.preventDefault(); if (!validate(f, $('.auth__error', f))) return;
        save('formeeV4User', { name: f.name.value.trim(), email: f.email.value.trim(), company: f.company.value.trim() });
        f.hidden = true; showCode(f.email.value.trim()); });
      const showCode = initCode($('#signupCode'), () => { $('#signupCode').hidden = true; f.hidden = false; f.email.focus(); },
        () => { location.href = next ? 'cart.html?step=payment' : S.URL.account(); });
      if (q.get('step') === 'code') { f.hidden = true; showCode('sam@company.com'); } // handoff deep link: the code step
    }
    if (page === 'cart') {
      const go = () => { location.href = 'cart.html?step=payment'; };
      const amCode = mountAuth({}, go);
      document.addEventListener('click', e => { const b = e.target.closest('[data-am-open]'); if (b) openAuth(b.dataset.amOpen); });
      // Handoff deep links: cart.html?auth=login | signup | code opens the modal at that view
      const au = q.get('auth');
      if (au) setTimeout(() => { if (au === 'code') { openAuth('signup'); $('#amSignup').hidden = true; amCode('sam@company.com'); } else openAuth(au); }, 0);
      if ($('#toStripe')) $('#toStripe').addEventListener('click', () => {
        // The account page reads this as the new subscription (in production it comes from the Stripe webhook)
        // Adds to what the account already has (12/07): each new tool gets its own start date; a new bundle replaces its own tools
        const now = Date.now(), prev = normalise({ ...(order() || {}), items: (order() || {}).items || [] });
        const drop = new Set(cart.items.flatMap(i => [i.id].concat((BUNDLES.find(x => x.bd.id === i.id) || { bd: { tools: [] } }).bd.tools)));
        const kept = prev.items.map(i => ({ started: prev.started || now, ...i })).filter(i => !drop.has(i.id));
        save('formeeV4Order', { email: (user() || {}).email, name: (user() || {}).name || '', items: kept.concat(cart.items.map(i => ({ ...i, started: now }))), region: cart.region || prev.region, started: prev.started || now });
        localStorage.removeItem('formeeV4AcctState');
        location.href = 'cart.html?step=done';
      });
      if (!$('#summary')) return;
      const paint = () => {
        $('#cartList').innerHTML = listHTML();
        $('#summary').innerHTML = summaryHTML();
        const tt = totals(), n = tt.ls.length; $('#cartCount').textContent = n ? `${n} item${n > 1 ? 's' : ''}` : '';
        $('#regionCard').hidden = !tt.needsRegion || !!acctRegion(); // only Lumina in the cart, or the account already has its region (12/08): no card
        // Checkout (2026-12-07, BUY_ON): Continue to checkout goes to payment, or opens the Log in modal first when logged out.
        // With BUY_ON false it is the 12/02 inactive "Checkout coming soon" button.
        if ($('#toCheckout')) $('#toCheckout').addEventListener('click', () => { if (user()) location.href = 'cart.html?step=payment'; else openAuth('login'); });
      };
      const msg = t => { $('#addMsg').textContent = t; clearTimeout(msg.t); msg.t = setTimeout(() => { $('#addMsg').textContent = ''; }, 3500); };
      let picked = [];
      const pick = $('#addPick'), pickBtn = $('#addSel'), pickMenu = $('.buy-pick__menu', pick);
      const pickLabel = () => { const names = picked.map(id => { const x = findItem(id); return x.kind === 'bundle' ? x.bd.name : x.p.name; });
        pickBtn.classList.toggle('has-value', !!names.length); pickBtn.firstElementChild.textContent = names.length ? names.join(', ') : 'Choose a tool or bundle'; };
      // 12/15 (user): the menu stops at 440 and scrolls; the bottom edge fades while more is below
      const pickMore = () => pickMenu.classList.toggle('has-more', pickMenu.scrollTop + pickMenu.clientHeight < pickMenu.scrollHeight - 2);
      const pickOpen = open => { pickMenu.hidden = !open; pickBtn.setAttribute('aria-expanded', open); if (open) { pickMenu.innerHTML = pickMenuHTML(picked); pickMenu.scrollTop = 0; pickMore(); } };
      pickMenu.addEventListener('scroll', pickMore, { passive: true });
      pickBtn.addEventListener('click', () => pickOpen(pickMenu.hidden));
      pickMenu.addEventListener('change', e => { const c = e.target; picked = c.checked ? picked.concat(c.value) : picked.filter(v => v !== c.value);
        c.closest('.buy-pick__item').classList.toggle('is-on', c.checked); pickLabel(); });
      document.addEventListener('click', e => { if (!pick.contains(e.target)) pickOpen(false); });
      pick.addEventListener('keydown', e => { if (e.key === 'Escape') { pickOpen(false); pickBtn.focus(); } });
      $('#addBtn').addEventListener('click', () => {
        if (!picked.length) return msg('Choose a tool or bundle first.');
        const done = [], skipped = [];
        picked.forEach(v => { const it = findItem(v), first = plansFor(v)[it && it.kind === 'own' ? 0 : 1], name = it.kind === 'bundle' ? it.bd.name : it.p.name;
          (addItem(v, first && first.key, first && first.month == null ? 'year' : 'month') === 'inBundle' ? skipped : done).push(name); });
        const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0];
        msg([done.length ? `${list(done)} added.` : '', skipped.length ? `${list(skipped)} ${skipped.length > 1 ? 'are' : 'is'} already in a bundle in your cart.` : ''].filter(Boolean).join(' '));
        picked = []; pickLabel(); pickOpen(false); paint();
      });
      $('#cartList').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (!b) return; cart.items = cart.items.filter(i => i.id !== b.dataset.rm); save('formeeV4Cart', cart); paint(); });
      // Each line has its own plan and billing (2026-12-07)
      $('#cartList').addEventListener('change', e => {
        const s = e.target.closest('[data-line]'); if (!s) return;
        const it = cart.items.find(i => i.id === s.dataset.line); if (!it) return;
        if (s.dataset.f.startsWith('add:')) { it.add = { ...(it.add || {}), [s.dataset.f.slice(4)]: Math.max(0, Math.round(+s.value) || 0) }; }
        else it[s.dataset.f] = s.dataset.f === 'qty' ? Math.round(+s.value) || 1 : s.value;
        if (s.dataset.f === 'plan') { const pl = plansFor(it.id).find(x => x.key === s.value); if (pl && pl[it.period] == null) it.period = pl.month != null ? 'month' : 'year'; }
        save('formeeV4Cart', cart); paint();
      });
      if ($('#regionSel')) $('#regionSel').addEventListener('change', e => { cart.region = e.target.value; save('formeeV4Cart', cart); paint(); });
      paint();
    }
  };

  return { login, signup, cart: cartPage, account, init, user, owns, appTry };
})();
