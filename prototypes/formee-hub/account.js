/* Formee store v3: Buy flow pages (2026-12-01). Log in, Create account, Cart (plan, account, payment, confirmation).
   UI only: payment is meant to run on Stripe Checkout (hosted), which is not connected yet. The Payment step shows what
   the customer will see before they are sent to Stripe, and "Continue to Stripe" simulates a successful payment.
   Kept in its own file (with account.css) so it merges cleanly with other formee-hub work. pages.js calls FAccount[page]. */
window.FAccount = (() => {
  'use strict';
  const { BUSINESSES, PRICING } = window.FD;
  const S = window.FSite;
  const { $, $$, I, money, appIcon } = S;
  const q = new URLSearchParams(location.search);

  /* ---------- Prototype state (localStorage) ---------- */
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const cart = load('formeeCart', { items: [], tier: 'standard', period: 'monthly', region: '' });
  const user = () => load('formeeUser', null);

  /* ---------- What can be bought here ---------- */
  // Tools on the shared Basic / Standard / Premium plans. Contact-only tools, tools with their own plans and external products are left out.
  const TOOLS = BUSINESSES.flatMap(b => b.products.filter(p => !p.external && !p.status && p.pricing !== 'contact' && !(p.page && (p.page.pricing === 'contact' || p.page.plans))).map(p => ({ p, b })));
  const OTHER = BUSINESSES.flatMap(b => b.products.filter(p => !TOOLS.some(t => t.p === p) && !p.external).map(p => ({ p, b })));
  const BUNDLES = PRICING.bundles.map(bd => ({ bd, b: BUSINESSES.find(x => x.id === bd.industry), tools: bd.tools.map(s => TOOLS.find(t => t.p.slug === s)).filter(Boolean) })).filter(x => x.b && x.tools.length);
  const TIERS = PRICING.tiers.filter(t => !t.contact_sales);
  const REGIONS = ['Southeast Asia (Singapore)', 'Australia East (Sydney)', 'West Europe (Netherlands)', 'East US (Virginia)'];

  const tier = () => TIERS.find(t => t.id === cart.tier) || TIERS[1];
  const key = () => cart.period === 'annual' ? 'annual_monthly' : 'monthly';
  const toolPrice = p => { const o = p.prices && p.prices[tier().id]; return o && o[key()] != null ? o[key()] : tier()[key()]; };
  const findItem = id => { const bu = BUNDLES.find(x => x.bd.id === id); if (bu) return { kind: 'bundle', ...bu }; const t = TOOLS.find(x => x.p.slug === id); return t ? { kind: 'tool', ...t } : null; };
  const lines = () => cart.items.map(findItem).filter(Boolean).map(it => {
    if (it.kind === 'tool') return { ...it, id: it.p.slug, name: it.p.name, price: toolPrice(it.p) };
    const full = it.tools.reduce((n, t) => n + toolPrice(t.p), 0);
    return { ...it, id: it.bd.id, name: it.bd.name, full, price: +(full * (1 - PRICING.bundleDiscount / 100)).toFixed(2) };
  });
  const totals = () => {
    const ls = lines();
    const month = ls.reduce((n, l) => n + l.price, 0);
    const bundleSave = ls.filter(l => l.kind === 'bundle').reduce((n, l) => n + (l.full - l.price), 0);
    const monthlyEquiv = cart.period === 'annual' ? ls.reduce((n, l) => n + (l.kind === 'bundle' ? l.tools.reduce((m, t) => m + ((t.p.prices && t.p.prices[tier().id]) || tier()).monthly, 0) * (1 - PRICING.bundleDiscount / 100) : ((l.p.prices && l.p.prices[tier().id]) || tier()).monthly), 0) : month;
    return { ls, month: +month.toFixed(2), bundleSave: +bundleSave.toFixed(2), annualSave: +(monthlyEquiv - month).toFixed(2), year: +(month * 12).toFixed(2) };
  };
  const usd = n => { n = +(+n).toFixed(2); return 'US$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }); };
  const addItem = id => {
    const bu = BUNDLES.find(x => x.bd.id === id);
    if (bu) cart.items = cart.items.filter(i => !bu.bd.tools.includes(i)); // a bundle replaces its own tools
    else if (BUNDLES.some(x => cart.items.includes(x.bd.id) && x.bd.tools.includes(id))) return 'inBundle';
    if (!cart.items.includes(id)) cart.items.push(id);
    save('formeeCart', cart);
  };
  // Links from the Pricing and tool pages: cart.html?tier=standard&add=hr-module
  if (q.get('tier') && TIERS.some(t => t.id === q.get('tier'))) cart.tier = q.get('tier');
  if (q.get('add')) addItem(q.get('add'));
  if (q.get('period') === 'annual' || q.get('period') === 'monthly') cart.period = q.get('period');
  save('formeeCart', cart);

  /* ---------- Shared bits ---------- */
  const STEPS = ['Choose plan', 'Account', 'Payment', 'Confirmation'];
  const stepsHTML = at => `
    <ol class="buy-steps" aria-label="Checkout steps">${STEPS.map((s, i) => `
      <li class="${i < at ? 'is-done' : i === at ? 'is-on' : ''}"${i === at ? ' aria-current="step"' : ''}><span class="buy-steps__n">${i < at ? I('check', 14) : i + 1}</span><span>${s}</span></li>`).join('')}
    </ol>`;
  const pw = (id, label, extra = '') => `
    <div class="field"><label for="${id}">${label}</label>
      <div class="pw"><input id="${id}" name="password" type="password" autocomplete="${id === 'su-pass' ? 'new-password' : 'current-password'}" placeholder="${id === 'su-pass' ? 'At least 10 characters' : 'Your password'}" required${id === 'su-pass' ? ' minlength="10"' : ''}><button class="pw__toggle" type="button" aria-label="Show password">Show</button></div>
      ${extra}
    </div>`;
  const next = q.get('next') === 'checkout' ? '&next=checkout' : '';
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
      <ul>${t.ls.map(l => `<li><span>${l.name}</span><b>${usd(l.price)}<small>/mo</small></b></li>`).join('')}</ul>
      <p class="auth__recap-plan">${tier().name} plan, billed ${cart.period === 'annual' ? 'yearly' : 'monthly'}</p>
      <p class="auth__recap-trial">${I('check', 16)}${PRICING.trialDays}-day free trial${tier().trial_card_required ? ', card required' : ', no card needed'}</p>
      <a class="auth__recap-edit" href="cart.html">Edit cart</a></aside>`;
  };

  /* ---------- Log in ---------- */
  const login = () => authShell(`
    <form class="auth__form" id="loginForm" novalidate>
      <h1>Log in to Formee</h1>
      <p class="auth__sub">One account for every Formee tool, including Pulse.</p>
      ${ssoHTML('Continue')}
      <div class="field"><label for="li-email">Email</label><input id="li-email" name="email" type="email" autocomplete="email" placeholder="you@company.com" required></div>
      ${pw('li-pass', 'Password')}
      <div class="auth__row"><label class="check"><input type="checkbox" name="remember" checked><span class="check__box">${I('check', 14)}</span><span>Keep me logged in</span></label><a class="auth__link" href="#" data-placeholder="Reset password">Forgot your password?</a></div>
      <p class="auth__error" role="alert" hidden>Enter your email and password.</p>
      <button class="btn btn--md auth__submit" type="submit"><span>Log in</span></button>
      <p class="auth__alt">New to Formee? <a href="signup.html${next ? '?' + next.slice(1) : ''}">Create an account</a></p>
      ${pulseNote()}
    </form>`, next ? recapHTML() : '');

  /* ---------- Create account ---------- */
  const signup = () => authShell(`
    <form class="auth__form" id="signupForm" novalidate>
      <h1>Create your Formee account</h1>
      <p class="auth__sub">One account for every Formee tool, including Pulse.</p>
      ${ssoHTML('Sign up')}
      <div class="field"><label for="su-name">Full name</label><input id="su-name" name="name" type="text" autocomplete="name" placeholder="Your full name" required></div>
      <div class="field"><label for="su-email">Work email</label><input id="su-email" name="email" type="email" autocomplete="email" placeholder="you@company.com" required></div>
      <div class="field"><label for="su-org">Organisation <span class="field__opt">optional</span></label><input id="su-org" name="company" type="text" autocomplete="organization" placeholder="Company or organisation"></div>
      ${pw('su-pass', 'Password', '<span class="field__hint">At least 10 characters.</span>')}
      <label class="check auth__terms"><input type="checkbox" name="terms" required><span class="check__box">${I('check', 14)}</span><span>I agree to the <a href="${S.URL.terms}" target="_blank" rel="noopener">Terms of use</a> and the <a href="${S.URL.privacy}" target="_blank" rel="noopener">privacy notice</a>.</span></label>
      <p class="auth__error" role="alert" hidden>Fill in the required fields and agree to the terms.</p>
      <button class="btn btn--md auth__submit" type="submit"><span>Create account</span></button>
      <p class="auth__alt">Already have an account? <a href="login.html${next ? '?' + next.slice(1) : ''}">Log in</a></p>
      ${pulseNote()}
    </form>
    <div class="auth__done" id="signupDone" hidden>
      <span class="auth__done-icon">${I('mail', 26)}</span>
      <h1>Check your email</h1>
      <p class="auth__sub">We sent a link to <b id="signupEmail"></b>. Open it to verify your address, then continue.</p>
      <a class="btn btn--md auth__submit" href="${next ? 'cart.html?step=payment' : S.URL.account()}"><span>${next ? 'Continue to payment' : 'Go to your account'}</span></a>
      <p class="auth__alt">Didn't get it? <a href="#" data-placeholder="Resend email">Send it again</a></p>
    </div>`, next ? recapHTML() : !SIGNUP_PERKS ? '' : `
    <aside class="auth__perks fade-in">
      <h3>With one Formee account</h3>
      <ul>
        <li>${I('check', 18)}<span><b>Every tool, one login</b>Add tools from any industry to the same account.</span></li>
        <li>${I('check', 18)}<span><b>Works with Pulse</b>Use the same login for Pulse and every Formee tool.</span></li>
        <li>${I('check', 18)}<span><b>Demos and plans in one place</b>Request demos, compare plans and manage billing.</span></li>
        <li>${I('check', 18)}<span><b>Your data region</b>Choose where your data is kept on Microsoft Azure.</span></li>
      </ul>
    </aside>`);

  /* ---------- Cart ---------- */
  const optionHTML = () => `
    <option value="" selected disabled>Choose a tool or bundle</option>
    <optgroup label="Bundles (save ${PRICING.bundleDiscount}%)">${BUNDLES.map(x => `<option value="${x.bd.id}">${x.bd.name}: ${x.tools.map(t => t.p.short || t.p.name).join(', ')}</option>`).join('')}</optgroup>
    ${BUSINESSES.map(b => { const ts = TOOLS.filter(t => t.b === b); return ts.length ? `<optgroup label="${b.name}">${ts.map(t => `<option value="${t.p.slug}">${t.p.name}</option>`).join('')}</optgroup>` : ''; }).join('')}`;
  const cartPage = () => {
    const step = q.get('step');
    if (step === 'done') return doneHTML();
    if (step === 'payment') return paymentHTML();
    return `
    <section class="buy">
      <div class="container">
        ${stepsHTML(0)}
        <div class="buy__head fade-in"><h1>Choose your plan</h1><p>Pick tools or bundles, a plan, how you want to be billed, and where your data is kept.</p>
          <p class="buy-soon">${I('info', 16)}<span>Online checkout is coming soon. You can build a cart and see prices, but orders can't be placed yet. To get started now, <a href="${S.URL.contact()}">talk to our team</a>.</span></p></div>
        <div class="buy__grid">
          <div class="buy__main">
            <section class="buy-card fade-in">
              <div class="buy-card__head"><h2>Tools and bundles</h2><span class="buy-card__meta" id="cartCount"></span></div>
              <div class="buy-add">
                <div class="field"><label for="addSel" class="sr-only">Add a tool or bundle</label><select id="addSel">${optionHTML()}</select></div>
                <button class="btn btn--md btn--outline" type="button" id="addBtn"><span>Add to cart</span></button>
              </div>
              <p class="buy-add__msg" id="addMsg" role="status"></p>
              <div id="cartList"></div>
              <p class="buy-card__foot">${OTHER.length} tools have their own plans or are sold through the Formee team: ${OTHER.map(o => `<a href="${S.URL.tool(o.p)}">${o.p.name}</a>`).join(', ')}.</p>
            </section>
            <section class="buy-card fade-in">
              <div class="buy-card__head"><h2>Plan</h2>${S.billingToggleHTML('cartBilling').replace(' r up', '')}</div>
              <div class="buy-tiers" role="radiogroup" aria-label="Plan">${TIERS.map(t => `
                <label class="buy-tier"><input type="radio" name="tier" value="${t.id}"${t.id === tier().id ? ' checked' : ''}>
                  <span class="buy-tier__box">
                    <span class="buy-tier__top"><b>${t.name}</b>${t.id === 'standard' ? '<span class="buy-tier__rec">Recommended</span>' : ''}<span class="buy-tier__radio"></span></span>
                    <span class="buy-tier__price"><b>US$<span data-m="${t.monthly}" data-a="${t.annual_monthly}">${t[key()]}</span></b><small>/tool/month</small></span>
                    <span class="buy-tier__note">${PRICING.trialDays}-day trial, ${t.trial_card_required ? 'card required' : 'no card'}</span>
                  </span>
                </label>`).join('')}
              </div>
              <p class="buy-card__foot">Need Enterprise? <a href="${S.URL.contact()}">Talk to Our Team</a>. ${PRICING.pending}.</p>
            </section>
            <section class="buy-card fade-in">
              <div class="buy-card__head"><h2>Data region</h2></div>
              <div class="field"><label for="regionSel">Where should your data be kept?</label><select id="regionSel"><option value=""${cart.region ? '' : ' selected'} disabled>Choose a region</option>${REGIONS.map(r => `<option${r === cart.region ? ' selected' : ''}>${r}</option>`).join('')}</select></div>
              <p class="buy-card__foot">Hosted on Microsoft Azure. You can ask to move regions later.</p>
            </section>
          </div>
          <aside class="buy__side">
            <div class="buy-summary fade-in" id="summary"></div>
          </aside>
        </div>
      </div>
    </section>`;
  };
  const listHTML = () => {
    const t = totals();
    if (!t.ls.length) return `<div class="buy-empty">${I('shopping-cart', 28)}<b>Your cart is empty</b><span>Add a tool or a bundle to see your price.</span></div>`;
    const by = BUSINESSES.map(b => ({ b, ls: t.ls.filter(l => l.b === b) })).filter(g => g.ls.length);
    return by.map(g => `
      <div class="buy-group"><h3>${g.b.name}</h3>${g.ls.map(l => `
        <div class="buy-item">
          ${appIcon(l.kind === 'tool' ? l.p : l.tools[0].p, g.b, 20)}
          <span class="buy-item__text"><b>${l.name}${l.kind === 'bundle' ? `<span class="save-pill">Save ${PRICING.bundleDiscount}%</span>` : ''}</b><small>${l.kind === 'bundle' ? l.tools.map(x => x.p.name).join(', ') : l.p.summary}</small></span>
          <span class="buy-item__price">${l.kind === 'bundle' ? `<s>${usd(l.full)}</s>` : ''}<b>${usd(l.price)}</b><small>/month</small></span>
          <button class="buy-item__rm" type="button" data-rm="${l.id}" aria-label="Remove ${l.name}">${I('x', 18)}</button>
        </div>`).join('')}
      </div>`).join('');
  };
  const summaryHTML = () => {
    const t = totals(), annual = cart.period === 'annual', ok = t.ls.length && cart.region;
    return `
      <h2>Order summary</h2>
      ${t.ls.length ? `
      <ul class="buy-summary__lines">${t.ls.map(l => `<li><span>${l.name}</span><b>${usd(l.price)}</b></li>`).join('')}</ul>
      <dl class="buy-summary__rows">
        <div><dt>Plan</dt><dd>${tier().name}, billed ${annual ? 'yearly' : 'monthly'}</dd></div>
        ${t.bundleSave ? `<div class="is-save"><dt>Bundle saving</dt><dd>−${usd(t.bundleSave)}/mo</dd></div>` : ''}
        ${annual && t.annualSave ? `<div class="is-save"><dt>Annual saving</dt><dd>−${usd(t.annualSave)}/mo</dd></div>` : ''}
        <div><dt>Data region</dt><dd>${cart.region || '<em>Not chosen yet</em>'}</dd></div>
      </dl>
      <div class="buy-summary__total"><span>Due today</span><b>US$0</b></div>
      <p class="buy-summary__then">Then ${annual ? `${usd(t.year)} a year (${usd(t.month)}/mo)` : `${usd(t.month)} a month`} after your ${PRICING.trialDays}-day free trial. Prices before tax.</p>` : `<p class="buy-summary__empty">Add a tool or bundle to see your price.</p>`}
      <span class="btn btn--md btn--inactive buy-summary__cta" aria-disabled="true"><span>Checkout coming soon</span></span>
      <ul class="buy-summary__trust">
        <li>${I('check', 16)}${PRICING.trialDays}-day free trial${tier().trial_card_required ? ', card required' : ', no card'}</li>
        <li>${I('check', 16)}${PRICING.moneyBackDays}-day money-back guarantee</li>
        <li>${I('lock', 16)}Secure payment by Stripe</li>
      </ul>`;
  };

  // Payment: the screen right before Stripe Checkout. In production "Continue to Stripe" creates a Checkout Session and redirects.
  const paymentHTML = () => {
    const t = totals(), u = user(), annual = cart.period === 'annual';
    if (!t.ls.length) return `<section class="buy"><div class="container">${stepsHTML(2)}<div class="buy-card buy-card--center fade-in"><h1>Your cart is empty</h1><p>Choose tools or a bundle first.</p><a class="btn btn--md" href="cart.html"><span>Go to cart</span></a></div></div></section>`;
    return `
    <section class="buy">
      <div class="container">
        ${stepsHTML(2)}
        <div class="buy__head fade-in"><h1>Payment</h1><p>Check your order, then continue to Stripe to ${tier().trial_card_required ? 'add your card and start your trial' : 'start your free trial'}.</p></div>
        <div class="buy__grid">
          <div class="buy__main">
            <section class="buy-card fade-in">
              <div class="buy-card__head"><h2>Account</h2>${u ? '<a class="auth__link" href="login.html?next=checkout">Not you?</a>' : ''}</div>
              ${u ? `<div class="buy-account"><span class="buy-account__avatar">${(u.name || u.email || '?').trim().charAt(0).toUpperCase()}</span><span><b>${u.name || 'Formee customer'}</b><small>${u.email}</small></span></div>` : `<p>Log in or create an account to continue.</p><div class="buy-account__btns"><a class="btn btn--md" href="signup.html?next=checkout"><span>Create account</span></a><a class="btn btn--md btn--outline" href="login.html?next=checkout"><span>Log in</span></a></div>`}
            </section>
            <section class="buy-card fade-in">
              <div class="buy-card__head"><h2>Your order</h2><a class="auth__link" href="cart.html">Edit</a></div>
              ${listHTML().replace(/<button class="buy-item__rm"[^>]*>.*?<\/button>/gs, '')}
            </section>
            <section class="buy-card buy-stripe fade-in">
              <div class="buy-card__head"><h2>How payment works</h2></div>
              <ol class="buy-stripe__steps">
                <li><b>Secure checkout on Stripe</b><span>You continue to a Stripe page to ${tier().trial_card_required ? 'add your card' : 'confirm your trial'}. Formee never sees your full card number.</span></li>
                <li><b>Nothing charged today</b><span>Your ${PRICING.trialDays}-day free trial starts now. ${tier().trial_card_required ? 'Your card is charged when the trial ends.' : 'Add a card before the trial ends to keep your tools.'}</span></li>
                <li><b>Cancel any time</b><span>Change or cancel your plan from your account. ${PRICING.moneyBackDays}-day money-back guarantee.</span></li>
              </ol>
            </section>
          </div>
          <aside class="buy__side">
            <div class="buy-summary fade-in">
              <h2>Order summary</h2>
              <ul class="buy-summary__lines">${t.ls.map(l => `<li><span>${l.name}</span><b>${usd(l.price)}</b></li>`).join('')}</ul>
              <dl class="buy-summary__rows">
                <div><dt>Plan</dt><dd>${tier().name}, billed ${annual ? 'yearly' : 'monthly'}</dd></div>
                <div><dt>Data region</dt><dd>${cart.region || '<em>Not chosen yet</em>'}</dd></div>
              </dl>
              <div class="buy-summary__total"><span>Due today</span><b>US$0</b></div>
              <p class="buy-summary__then">Then ${annual ? `${usd(t.year)} a year` : `${usd(t.month)} a month`} after your free trial. Tax is calculated by Stripe.</p>
              <button class="btn btn--md buy-summary__cta buy-summary__cta--stripe" type="button" id="toStripe"${u ? '' : ' disabled'}><span>Continue to Stripe</span>${I('lock', 16)}</button>
              ${u ? '' : '<p class="buy-summary__hint">Log in or create an account first.</p>'}
              <p class="buy-proto">Prototype: Stripe is not connected yet. Continue to Stripe shows the confirmation screen.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>`;
  };

  const doneHTML = () => {
    const t = totals(), u = user();
    const end = new Date(Date.now() + PRICING.trialDays * 864e5).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });
    return `
    <section class="buy">
      <div class="container">
        ${stepsHTML(3)}
        <div class="buy-card buy-done fade-in">
          <span class="buy-done__icon">${I('check', 30)}</span>
          <h1>You're all set${u && u.name ? `, ${u.name.split(' ')[0]}` : ''}.</h1>
          <p>Your free trial has started. We emailed the details${u ? ` to <b>${u.email}</b>` : ''}.</p>
          <dl class="buy-done__rows">
            <div><dt>Tools</dt><dd>${t.ls.map(l => l.name).join(', ') || 'None'}</dd></div>
            <div><dt>Plan</dt><dd>${tier().name}, billed ${cart.period === 'annual' ? 'yearly' : 'monthly'}</dd></div>
            <div><dt>Trial ends</dt><dd>${end}</dd></div>
            <div><dt>Data region</dt><dd>${cart.region || 'Not chosen'}</dd></div>
          </dl>
          <div class="buy-done__btns"><a class="btn btn--md" href="${S.URL.account()}"><span>Go to your account</span></a><a class="btn btn--md btn--outline" href="#" data-placeholder="Open your tools"><span>Open your tools</span></a></div>
        </div>
      </div>
    </section>`;
  };


  /* ---------- Account (2026-12-01) ----------
     Follows the CEO's account page (Subscriptions / Billing / Profile). Shows status only: plan changes, cancelling,
     cards and invoices are meant to open the Stripe Customer Portal. The state (no plan, trial, active, payment failed,
     cancelled) can be switched with the Account chip at the bottom left or ?state=. */
  const ACCT_STATES = [['none', 'No plan'], ['trial', 'Trial'], ['active', 'Active'], ['failed', 'Payment failed'], ['cancelled', 'Cancelled']];
  const order = () => load('formeeOrder', null);
  const acctState = () => {
    const s = q.get('state') || localStorage.getItem('formeeAcctState');
    if (ACCT_STATES.some(x => x[0] === s)) return s;
    return order() ? 'trial' : 'none';
  };
  // A sample subscription when nothing was bought in this browser yet
  const sampleOrder = () => ({ items: ['education-bundle', 'hr-module'], tier: 'standard', period: 'monthly', region: REGIONS[1], started: Date.now() - 3 * 864e5 });
  const withOrder = (o, fn) => { const bak = { ...cart, items: cart.items.slice() }; Object.assign(cart, o); const r = fn(); Object.assign(cart, bak); return r; };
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
    const started = st === 'trial' ? o.started : now - 74 * DAY;
    const trialEnd = started + PRICING.trialDays * DAY;
    const periodEnd = st === 'trial' ? trialEnd : now + 18 * DAY;
    const t = withOrder(o, totals), tr = withOrder(o, tier);
    const amount = o.period === 'annual' ? t.year : t.month;
    return { st, o, t, tr, started, trialEnd, periodEnd, amount, card: st !== 'trial' || tr.trial_card_required };
  };

  const acctNav = [['tools', 'Tools', 'layout-grid'], ['subscriptions', 'Subscriptions', 'layers'], ['billing', 'Billing', 'credit-card'], ['profile', 'Profile', 'circle-user-round']];

  const bannerHTML = d => {
    if (d.st === 'trial') return `<div class="acct-banner acct-banner--blue">${I('calendar-clock', 20)}<span><b>Your free trial ends on ${fmt(d.trialEnd, true)}.</b> ${d.card ? `Your card is charged ${usd(d.amount)} on that day.` : 'Add a card before then to keep your tools.'}</span>${d.card ? '' : '<a class="btn btn--md" href="#" data-placeholder="Add a card (Stripe)"><span>Add a card</span></a>'}</div>`;
    if (d.st === 'failed') return `<div class="acct-banner acct-banner--red">${I('triangle-alert', 20)}<span><b>We couldn't take your last payment.</b> Update your card by ${fmt(Date.now() + 5 * DAY, true)} to keep your tools. We'll try again in 3 days.</span><a class="btn btn--md" href="#" data-placeholder="Update card (Stripe)"><span>Update card</span></a></div>`;
    if (d.st === 'cancelled') return `<div class="acct-banner acct-banner--gray">${I('calendar', 20)}<span><b>Your plan is cancelled.</b> You can keep using your tools until ${fmt(d.periodEnd, true)}. Nothing more will be charged.</span><a class="btn btn--md btn--outline" href="#" data-placeholder="Resume plan (Stripe)"><span>Resume plan</span></a></div>`;
    return '';
  };

  const subsHTML = d => {
    if (d.st === 'none') return `
      <section class="buy-card"><div class="buy-empty acct-empty">${I('layers', 28)}<b>You don't have any tools yet</b><span>Start a ${PRICING.trialDays}-day free trial of any Formee tool or bundle.</span><a class="btn btn--md" href="${S.URL.pricing}"><span>See pricing</span></a></div></section>`;
    const { o, t, tr } = d, annual = o.period === 'annual';
    const nextLabel = { trial: 'Trial ends', active: 'Next payment', failed: 'Payment due', cancelled: 'Access until' }[d.st];
    const nextVal = { trial: fmt(d.trialEnd), active: `${fmt(d.periodEnd)} · ${usd(d.amount)}`, failed: `Overdue · ${usd(d.amount)}`, cancelled: fmt(d.periodEnd) }[d.st];
    const count = t.ls.reduce((n, l) => n + (l.kind === 'bundle' ? l.tools.length : 1), 0);
    return `
      ${bannerHTML(d)}
      <section class="buy-card">
        <div class="buy-card__head"><h2>${tr.name} plan</h2>${badge(d.st)}</div>
        <dl class="acct-facts">
          <div><dt>Billing</dt><dd>${annual ? 'Yearly' : 'Monthly'}, ${usd(t.month)}/mo</dd></div>
          <div><dt>${nextLabel}</dt><dd${d.st === 'failed' ? ' class="is-bad"' : ''}>${nextVal}</dd></div>
          <div><dt>Data region</dt><dd>${o.region || 'Not chosen'}</dd></div>
          <div><dt>Started</dt><dd>${fmt(d.started)}</dd></div>
        </dl>
        <div class="acct-actions">
          <a class="btn btn--md btn--outline" href="cart.html"><span>Change plan</span></a>
          <a class="btn btn--md btn--outline" href="${S.URL.pricing}"><span>Add tools</span></a>
          ${d.st === 'cancelled' ? '' : '<a class="acct-link acct-link--muted" href="#" data-placeholder="Cancel plan (Stripe)">Cancel plan</a>'}
        </div>
      </section>
      <section class="buy-card">
        <div class="buy-card__head"><h2>Your tools</h2><span class="buy-card__meta">${count} tool${count > 1 ? 's' : ''}</span></div>
        ${t.ls.map(l => `
          <div class="acct-tool">
            ${appIcon(l.kind === 'tool' ? l.p : l.tools[0].p, l.b, 20)}
            <span class="buy-item__text"><b>${l.name}${l.kind === 'bundle' ? `<span class="save-pill">Save ${PRICING.bundleDiscount}%</span>` : ''}</b><small>${l.kind === 'bundle' ? l.tools.map(x => x.p.name).join(', ') : l.p.summary}</small></span>
            <span class="buy-item__price"><b>${usd(l.price)}</b><small>/month</small></span>
            <a class="btn btn--md btn--outline acct-tool__open" href="#" data-placeholder="Open ${l.name}"><span>Open</span>${I('arrow-up-right', 16)}</a>
          </div>`).join('')}
      </section>`;
  };

  // Tools tab (2026-12-04 v3, user): "Your tools" only appears once the account has a tool, paid or trial on the Formee plan,
  // or Pulse when the person has a Pulse plan (Pulse accounts link to Formee accounts). No tools = no section, Explore comes first.
  // Prototype: the account-state chip drives it; every state except No plan has the sample plan plus a linked Pulse plan.
  // Explore lists every tool not already yours, with industry chips (Pulse is a normal row, Try free on its site).
  const toolsHTML = d => {
    const subs = d.st === 'none' ? [] : d.t.ls.flatMap(l => l.kind === 'bundle' ? l.tools : [{ p: l.p, b: l.b }]);
    const mine = d.st !== 'none' && PULSE ? [{ ...PULSE, pulse: true }].concat(subs) : subs;
    const row = x => `
          <div class="acct-tool">
            ${appIcon(x.p, x.b, 20)}
            <span class="buy-item__text"><b>${x.p.name}${x.pulse ? '<span class="acct-badge acct-badge--green">Pulse plan</span>' : badge(d.st)}</b><small>${x.p.summary}</small></span>
            ${x.pulse ? `<a class="btn btn--md btn--outline acct-tool__open" href="${x.p.href}" target="_blank" rel="noopener"><span>Open</span>${I('arrow-up-right', 16)}</a>`
              : `<a class="btn btn--md btn--outline acct-tool__open" href="#" data-placeholder="Open ${x.p.name}"><span>Open</span>${I('arrow-up-right', 16)}</a>`}
          </div>`;
    const inds = S.IND_ORDER.map(id => BUSINESSES.find(b => b.id === id)).filter(Boolean);
    const owned = new Set(mine.map(x => x.p.slug));
    const all = inds.flatMap(b => b.products.filter(p => !p.status && !owned.has(p.slug)).map(p => ({ p, b })));
    return `${mine.length ? `
      <section class="buy-card">
        <div class="buy-card__head"><h2>Your tools</h2><span class="buy-card__meta">${mine.length} tool${mine.length > 1 ? 's' : ''}</span></div>
        ${mine.map(row).join('')}
      </section>` : ''}
      <section class="buy-card">
        <div class="buy-card__head"><h2>${mine.length ? 'Explore more tools' : 'Explore tools'}</h2></div>
        <div class="tool-filter acct-filter" role="toolbar" aria-label="Filter by industry">
          <button class="tool-chip is-on" type="button" data-f="all" aria-pressed="true">All industries<span>${all.length}</span></button>${inds.map(b => [b, all.filter(x => x.b === b).length]).filter(([, n]) => n).map(([b, n]) => `
          <button class="tool-chip" type="button" data-f="${b.id}" aria-pressed="false">${b.name}<span>${n}</span></button>`).join('')}
        </div>
        <div class="acct-all">${all.map(({ p, b }) => `
          <a class="acct-tool acct-tool--explore" data-ind="${b.id}" href="${S.URL.tool(p)}"${p.external ? ' target="_blank" rel="noopener"' : ''}>
            ${appIcon(p, b, 20)}
            <span class="buy-item__text"><b>${p.name}</b><small>${b.name} · ${p.summary}</small></span>
            <span class="btn btn--md btn--outline acct-tool__open">${p.external ? `<span>Try free</span>${I('arrow-up-right', 16)}` : `<span>View tool</span>${S.ARROW}`}</span>
          </a>`).join('')}
        </div>
      </section>`;
  };

  const invoices = d => {
    if (d.st === 'none') return [];
    const trialRow = { t: d.started, what: `Free trial started (${d.tr.name})`, amt: 0, st: 'Trial' };
    if (d.st === 'trial') return [trialRow];
    const last = d.st === 'failed' ? Date.now() - 2 * DAY : d.periodEnd - 30 * DAY; // same day as Declined on the card
    const rows = [0, 1].map(i => ({ t: last - i * 30 * DAY, what: `${d.tr.name} plan, ${d.o.period === 'annual' ? 'yearly' : 'monthly'}`, amt: d.amount, st: 'Paid' }));
    if (d.st === 'failed') rows[0].st = 'Failed';
    return rows.concat(trialRow);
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
        </dl>
      </section>
      <section class="buy-card">
        <div class="buy-card__head"><h2>Billing history</h2></div>
        ${inv.length ? `
        <div class="acct-table" role="table" aria-label="Billing history">
          <div class="acct-table__row acct-table__row--head" role="row"><span role="columnheader">Date</span><span role="columnheader">Description</span><span role="columnheader">Amount</span><span role="columnheader">Status</span><span role="columnheader"><span class="sr-only">Invoice</span></span></div>
          ${inv.map(r => `<div class="acct-table__row" role="row"><span role="cell">${fmt(r.t)}</span><span role="cell">${r.what}</span><span role="cell">${usd(r.amt)}</span><span role="cell"><span class="acct-badge acct-badge--${stClass[r.st]}">${r.st}</span></span><span role="cell">${r.amt ? `<a class="acct-pdf" href="#" data-placeholder="Download invoice">${I('download', 16)}PDF</a>` : ''}</span></div>`).join('')}
        </div>` : '<p class="acct-muted">No invoices yet.</p>'}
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
          <div class="field"><label for="pf-email">Email</label><input id="pf-email" type="email" value="${u.email || ''}" readonly><span class="field__hint">To change your email, <a href="${S.URL.contact()}">contact us</a>.</span></div>
          <div class="field"><label for="pf-org">Organisation <span class="field__opt">optional</span></label><input id="pf-org" name="company" type="text" autocomplete="organization" value="${u.company || ''}" placeholder="Company or organisation"></div>
          <p class="auth__error" role="alert" hidden>Enter your full name.</p>
          <div class="acct-form__foot"><button class="btn btn--md" type="submit"><span>Save profile</span></button></div>
        </form>
      </section>
      <section class="buy-card">
        <div class="buy-card__head"><h2>Change password</h2></div>
        <form class="acct-form" id="passForm" novalidate>
          ${pw('pf-cur', 'Current password')}
          <div class="field"><label for="pf-new">New password</label>
            <div class="pw"><input id="pf-new" name="newpass" type="password" autocomplete="new-password" placeholder="At least 10 characters" required minlength="10"><button class="pw__toggle" type="button" aria-label="Show password">Show</button></div>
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
          <div class="acct__who"><h1>Your account</h1><p>${u.name ? `${u.name} · ` : ''}${u.email}</p></div>
          <div class="acct__head-btns"><a class="btn btn--md" href="${S.URL.pricing}"><span>Add tools</span></a><button class="btn btn--md btn--outline" type="button" data-logout><span>Log out</span></button></div>
        </div>
        <div class="acct__grid">
          <nav class="acct-nav fade-in" aria-label="Account">${acctNav.map(([k, l, ic]) => `<a href="#${k}" data-tab="${k}">${I(ic, 18)}<span>${l}</span>${k === 'billing' && d.st === 'failed' ? '<i class="acct-nav__dot" aria-label="Needs attention"></i>' : ''}</a>`).join('')}</nav>
          <div class="acct__main fade-in">
            <div class="acct-pane" data-pane="tools">${toolsHTML(d)}</div>
            <div class="acct-pane" data-pane="subscriptions" hidden>${subsHTML(d)}</div>
            <div class="acct-pane" data-pane="billing" hidden>${billingHTML(d)}</div>
            <div class="acct-pane" data-pane="profile" hidden>${profileHTML()}</div>
            ${/* Prototype note removed from the account page (2026-12-04, user): "Stripe is not connected yet. Buttons that change your plan, card or invoices will open the Stripe customer portal." */ ''}
          </div>
        </div>
      </div>
    </section>`;
  };

  const toast = t => { const el = $('#toast'); if (!el) return; el.textContent = t; el.classList.add('is-on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('is-on'), 2200); };
  const initAccount = () => {
    if (!user()) return;
    // Explore: industry chips filter the tool list
    { const bar = $('.acct-filter'); if (bar) bar.addEventListener('click', e => {
      const c = e.target.closest('.tool-chip'); if (!c) return;
      $$('.tool-chip', bar).forEach(x => { const on = x === c; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
      $$('.acct-tool--explore').forEach(r => { r.hidden = c.dataset.f !== 'all' && r.dataset.ind !== c.dataset.f; });
    }); }
    const tabs = $$('.acct-nav [data-tab]');
    const show = () => {
      const k = (location.hash || '#tools').slice(1), key = acctNav.some(x => x[0] === k) ? k : 'tools';
      tabs.forEach(t => t.toggleAttribute('aria-current', t.dataset.tab === key));
      $$('.acct-pane').forEach(p => { p.hidden = p.dataset.pane !== key; });
    };
    addEventListener('hashchange', () => { show(); scrollTo({ top: 0 }); });
    show();
    const pf = $('#profileForm');
    pf.addEventListener('submit', e => { e.preventDefault(); if (!validate(pf, $('.auth__error', pf))) return;
      save('formeeUser', { ...user(), name: pf.name.value.trim(), company: pf.company.value.trim() }); toast('Profile saved'); });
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
      localStorage.setItem('formeeAcctState', b.dataset.st); location.href = 'account.html' + location.hash; });
  };

  /* ---------- Behaviours ---------- */
  const initPw = () => $$('.pw__toggle').forEach(b => b.addEventListener('click', () => {
    const inp = b.previousElementSibling, show = inp.type === 'password';
    inp.type = show ? 'text' : 'password'; b.textContent = show ? 'Hide' : 'Show'; b.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  }));
  const validate = (form, err) => {
    const bad = [...form.querySelectorAll('input[required]')].filter(i => i.type === 'checkbox' ? !i.checked : !i.value.trim() || (i.minLength > 0 && i.value.length < i.minLength) || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
    form.querySelectorAll('.field').forEach(f => f.classList.toggle('is-error', bad.some(i => f.contains(i))));
    err.hidden = !bad.length;
    if (bad.length) bad[0].focus();
    return !bad.length;
  };
  const init = page => {
    initPw();
    if (page === 'account') initAccount();
    if (page === 'login') {
      const f = $('#loginForm');
      f.addEventListener('submit', e => { e.preventDefault(); if (!validate(f, $('.auth__error', f))) return;
        const email = f.email.value.trim(); const old = user();
        save('formeeUser', { name: old && old.email === email ? old.name : '', email });
        location.href = next ? 'cart.html?step=payment' : S.URL.account(); }); // ?next=account and plain log in land on the account page
    }
    if (page === 'signup') {
      const f = $('#signupForm');
      f.addEventListener('submit', e => { e.preventDefault(); if (!validate(f, $('.auth__error', f))) return;
        save('formeeUser', { name: f.name.value.trim(), email: f.email.value.trim(), company: f.company.value.trim() });
        $('#signupEmail').textContent = f.email.value.trim(); f.hidden = true; $('#signupDone').hidden = false; });
    }
    if (page === 'cart') {
      if ($('#toStripe')) $('#toStripe').addEventListener('click', () => {
        // The account page reads this as the new subscription (in production it comes from the Stripe webhook)
        save('formeeOrder', { items: cart.items.slice(), tier: cart.tier, period: cart.period, region: cart.region, started: Date.now() });
        localStorage.removeItem('formeeAcctState');
        location.href = 'cart.html?step=done';
      });
      if (!$('#summary')) return;
      const paint = () => {
        $('#cartList').innerHTML = listHTML();
        $('#summary').innerHTML = summaryHTML();
        const n = totals().ls.length; $('#cartCount').textContent = n ? `${n} item${n > 1 ? 's' : ''}` : '';
        // Checkout is off until online orders open (2026-12-02); the summary shows an inactive "Checkout coming soon" button.
      };
      const msg = t => { $('#addMsg').textContent = t; clearTimeout(msg.t); msg.t = setTimeout(() => { $('#addMsg').textContent = ''; }, 3500); };
      $('#addBtn').addEventListener('click', () => {
        const v = $('#addSel').value; if (!v) return msg('Choose a tool or bundle first.');
        const r = addItem(v); msg(r === 'inBundle' ? 'That tool is already in a bundle in your cart.' : `${findItem(v).kind === 'bundle' ? findItem(v).bd.name : findItem(v).p.name} added.`);
        $('#addSel').selectedIndex = 0; paint();
      });
      $('#cartList').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (!b) return; cart.items = cart.items.filter(i => i !== b.dataset.rm); save('formeeCart', cart); paint(); });
      $$('input[name="tier"]').forEach(r => r.addEventListener('change', () => { cart.tier = r.value; save('formeeCart', cart); paint(); }));
      $('#regionSel').addEventListener('change', e => { cart.region = e.target.value; save('formeeCart', cart); paint(); });
      const bill = $('#cartBilling');
      if (cart.period === 'annual') $$('.segment__btn', bill).forEach(b => b.setAttribute('aria-selected', String(b.dataset.period === 'annual')));
      S.initBilling(bill);
      bill.addEventListener('click', e => { const t = e.target.closest('.segment__btn'); if (!t) return; cart.period = t.dataset.period; save('formeeCart', cart); paint(); });
      paint();
    }
  };

  return { login, signup, cart: cartPage, account, init };
})();
