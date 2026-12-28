/* Formee store: shared site chrome for every page (header, Industries / Products mega menus, footer, contact form,
   reveal, FAQ accordion, billing toggle, toast for pages that don't exist yet).
   Each page renders its own content first, then calls FSite.init(). */
window.FSite = (() => {
  'use strict';
  const { BUSINESSES, TOOLS, PRICING } = window.FD;

  /* ---------- Page scale (2026-12-01): same rule as the Pulse site (ai.formeeholdings.com, pulse-landing/main.js) ----------
     About 1730 to 1920 wide: real size (zoom 1). Narrower: the whole page scales down so it keeps the 1920 Figma proportions.
     Wider: scales up. Below 768 there is no zoom and the mobile CSS takes over. Desktop-only breakpoints (900 to 1240) were
     moved to 767 for this, because a zoomed page always lays out wider than 1700 CSS px. */
  const fitZoom = () => {
    const cw = window.innerWidth;
    let z = 1;
    if (cw >= 768) { const col = Math.min(1459, cw - 2 * (48 + 0.055 * cw)); z = cw > 1920 ? cw / 1920 : Math.min(1, col / 1440); }
    document.documentElement.style.zoom = z === 1 ? '' : String(z);
    // vh / vw units ignore zoom, so the CSS divides them by --zv; scroll maths uses getBoundingClientRect (already zoomed)
    document.documentElement.style.setProperty('--zv', z);
    // Pinned Products scroll needs about 780 CSS px of height (was a max-height: 760px media query, which ignores zoom)
    document.documentElement.classList.toggle('is-short-view', innerHeight / z < 780);
    return z;
  };
  let ZOOM = fitZoom();
  addEventListener('resize', () => { ZOOM = fitZoom(); });

  /* ---------- Helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const pad = n => String(n).padStart(2, '0');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const vars = b => `--c1:${b.c1};--c2:${b.c2}`;
  const I = window.FI.icon;
  const ARROW = I('arrow-right', 16, 'arrow');
  const EXT = I('arrow-up-right', 16);
  const CHEV = I('chevron-down', 16, 'hub-nav__chev');
  // Prototype sign-in (2026-12-01): account.js saves formeeUser in localStorage. Logged in, the header shows the account menu.
  // Login was hidden for the first launch (2026-12-02) and is back on 2026-12-04 (CEO: follow his formee.com, with Log in and
  // Request a demo in the header). Set AUTH to false to hide Log in, the account menu and the login chip again.
  const AUTH = true;
  const USER = AUTH ? (() => { try { return JSON.parse(localStorage.getItem('formeeV4User')); } catch (e) { return null; } })() : null;
  const initial = u => (u.name || u.email || '?').trim().charAt(0).toUpperCase();
  // BUY_ON (2026-12-07, user: subscriptions and payment should work in the prototype, the CEO is likely to ask for them):
  // Start free trial buttons are live again and lead to the cart, account, payment (Stripe, simulated) and confirmation.
  // false = the 12/02 state, Start free buttons shown as inactive.
  const BUY_ON = true;
  // TRIAL_ON = false (2026-12-07, user): Start free trial buttons stay inactive (grey) for now, so nobody tries a trial that
  // doesn't exist yet. Cart, Add to cart and checkout pages stay on. true = Start free trial goes to the cart.
  const TRIAL_ON = false;
  // Cart (2026-12-07, user: the CEO wants companies to buy several tools at once). Same storage as account.js (formeeCart).
  // Only tools on the shared Basic / Standard / Premium plans can be added; team-priced tools, tools with their own plans and
  // external products are sold another way. Bundles replace their own tools.
  // Cart lines are { id, plan, period } since 2026-12-07 (each line has its own plan); old string lines are converted
  const cartLoad = () => { let c; try { c = JSON.parse(localStorage.getItem('formeeV4Cart')); } catch (e) { c = null; } c = c || { items: [], tier: 'standard', period: 'monthly', region: '' };
    c.items = (c.items || []).map(i => typeof i === 'string' ? { id: i, plan: c.tier || 'standard', period: c.period === 'annual' ? 'year' : 'month' } : i); return c; };
  const cartSave = c => { try { localStorage.setItem('formeeV4Cart', JSON.stringify(c)); } catch (e) { /* storage unavailable */ } };
  const buyable = p => BUY_ON && !p.external && !p.status && p.pricing !== 'contact' && !(p.page && (p.page.pricing === 'contact' || (p.page.plans && !p.page.plans.buy)));
  const cartCount = () => cartLoad().items.length;
  // plan = the card's plan (basic / standard / premium, or an own-plan key such as 'family'); period = 'month' or 'year'.
  // Adding a tool that is already in the cart updates its plan.
  const addToCart = (id, plan, period, addon) => {
    const c = cartLoad(), bd = PRICING.bundles.find(x => x.id === id);
    if (bd) c.items = c.items.filter(i => !bd.tools.includes(i.id));
    else if (PRICING.bundles.some(x => c.items.some(i => i.id === x.id) && x.tools.includes(id))) return 'inBundle';
    const ex = c.items.find(i => i.id === id);
    // addon (12/10): an add-on card (ClinicOS Practice) puts its base plan in with one of the add-on
    if (ex) { const same = ex.plan === plan && !(addon && !(ex.add || {})[addon]); if (plan) ex.plan = plan; if (period) ex.period = period; if (addon) ex.add = { ...(ex.add || {}), [addon]: Math.max(1, (ex.add || {})[addon] || 0) }; cartSave(c); return same ? 'already' : 'changed'; }
    c.items.push({ id, plan: plan || 'standard', period: period || 'month', ...(addon ? { add: { [addon]: 1 } } : {}) }); cartSave(c); return 'added';
  };
  const addCartBtn = p => buyable(p) ? `<button class="btn btn--md btn--outline" type="button" data-add-cart="${p.slug}" data-name="${p.name}">${I('shopping-cart', 18)}<span>Add to cart</span></button>` : '';
  const firstName = u => (u.name || '').trim().split(' ')[0] || 'Account';
  const tag = p => p.status ? `<span class="tag tag--soon">${p.status}</span>` : '';
  // Thousands separator (12/10: MarketPulse A$1,590 showed as A$1590)
  const money = n => Number(n).toLocaleString('en-US', Number.isInteger(n) ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // Page addresses (all pages sit in this folder)
  const URL_ = {
    home: 'v4.html',
    login: 'login.html',
    signup: 'signup.html',
    account: (tab) => `account.html${tab ? '#' + tab : ''}`,
    cart: (tier, add) => `cart.html${tier || add ? '?' + [tier && `tier=${tier}`, add && `add=${add}`].filter(Boolean).join('&') : ''}`,
    industries: 'industries.html',
    industry: id => `industry.html?id=${id}`,
    products: 'products.html',
    tool: p => p.external ? p.href : `tool.html?id=${p.slug}`,
    pricing: 'pricing.html',
    privacy: 'privacy.html',
    terms: 'terms.html',
    about: 'about.html', // About page is hidden for now (no links point here); about.html is kept for later
    contact: (ind, tool, topic) => {
      const qs = [topic && `topic=${topic}`, ind && `industry=${ind}`, ind && tool && `tool=${encodeURIComponent(tool)}`].filter(Boolean).join('&');
      return `contact.html${qs ? '?' + qs : ''}`;
    },
    // Request a demo (2026-12-04): the same contact form, opened on "Request a demo"
    demo: (ind, tool) => URL_.contact(ind, tool, 'demo')
  };

  /* ---------- Shared markup ---------- */
  // Formee wordmark (Figma 1063:113465); fill follows currentColor
  const SYMBOL = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="formee-wordmark" viewBox="0 0 117 21" fill="currentColor"><path d="M10.726 5.00599H5.44521V8.76564H12.4315V10.4897C12.4315 12.006 11.363 12.9823 10.0685 12.9823H5.54795V20.5431H2.91781C1.19178 20.5431 0 19.6707 0 17.8012V4.11282C0 1.62024 1.35616 0.457031 4.00685 0.457031H13.6233V2.40955C13.6233 3.57276 12.6781 5.00599 10.7466 5.00599H10.726Z"/><path d="M24.4513 21C19.0472 21 14.8965 17.0534 14.8965 10.7596C14.8965 4.46588 18.6773 0 25.0677 0C29.9376 0 34.602 3.65579 34.602 10.2196C34.602 16.7834 30.9239 21.0208 24.4719 21.0208L24.4513 21ZM24.513 4.46588C21.8006 4.46588 20.3623 6.81306 20.3623 10.1988C20.3623 14.4362 21.965 16.4926 24.965 16.4926C27.4513 16.4926 29.1157 14.3947 29.1157 10.6973C29.1157 6.29377 27.5541 4.46588 24.513 4.46588Z"/><path d="M51.4521 20.6885C49.6028 20.6885 48.4521 19.8784 47.8768 18.5698L46.4179 15.3087C45.6371 13.5846 45.1028 13.2523 43.7878 13.1069L42.9247 13.0238V20.5639H40.8289C38.6919 20.5639 37.459 19.2553 37.459 17.3858V1.03866C38.8357 0.540147 41.8973 0.16626 43.4179 0.16626H45.6371C49.8905 0.16626 52.911 2.51344 52.911 6.16923C52.911 8.84875 51.185 11.1128 49.2946 11.549C50.2398 11.9852 50.733 12.7122 51.4727 14.3116L52.9932 17.5728C53.5686 18.7567 54.0823 19.6707 54.3699 20.0238V20.1692C53.7124 20.5223 52.6234 20.6885 51.4316 20.6885H51.4521ZM44.0343 4.54905C43.8083 4.54905 43.3357 4.61136 42.9453 4.67368V9.09801C43.6028 9.18109 44.3014 9.18109 45.1234 9.18109C46.685 9.18109 47.4453 7.99712 47.4453 6.85469C47.4453 5.40068 46.7261 4.54905 45.1439 4.54905H44.0138H44.0343Z"/><path d="M79.0896 20.5431C77.1992 20.5431 75.8019 19.5045 75.8019 17.4066C75.8019 15.5994 75.6375 10.4481 75.3087 7.47778L72.5759 15.911C72.1649 17.1365 71.343 19.276 70.5827 20.5431H69.0622C67.1923 20.5431 65.7334 19.1098 64.48 15.0386L63.4731 11.6944C62.98 10.0327 62.3841 8.2671 62.0553 7.41547C61.706 10.8428 61.4594 17.2196 61.4594 20.5431H59.4252C57.7608 20.5431 56.2402 19.3799 56.2402 17.4066C56.2402 11.6529 57.0211 4.6944 57.9663 0.477783H59.8567C63.0211 0.477783 64.6444 1.9941 65.3635 3.75968L66.9252 7.66473C67.5827 9.34722 68.4252 11.6529 68.8567 13.3354C69.2882 11.8606 69.8841 10.0742 70.5005 8.62022L72.3909 4.02971C73.1101 2.30568 74.0553 1.08016 74.7745 0.477783H75.7813C78.6581 0.477783 80.0348 2.07719 80.4252 4.96443C80.9389 8.89025 81.432 15.0594 81.432 20.5638H79.1101L79.0896 20.5431Z"/><path d="M94.9119 20.8131H92.6721C87.4529 20.8131 84.5762 18.1336 84.5762 12.5876V9.22259C84.5762 7.3947 84.6995 5.35909 84.9256 3.80123C85.2954 1.24633 86.816 0.477783 88.7475 0.477783H99.5762V1.76562C99.5762 3.6766 98.5694 4.96443 96.268 4.96443H90.2269C90.1036 5.96146 90.0214 7.41547 90.0214 8.37096H97.7064V10.3858C97.7064 11.8398 96.6379 12.6499 94.7064 12.6499H90.0214V13.3769C90.0214 15.5371 90.7201 16.2849 93.4735 16.2849H94.9119C96.5557 16.2849 97.9324 16.1395 99.5557 15.7241V17.8428C99.5557 19.6707 98.4256 20.7716 94.9119 20.7716V20.8131Z"/><path d="M112.336 20.8131H110.096C104.877 20.8131 102 18.1336 102 12.5876V9.22259C102 7.3947 102.123 5.35909 102.349 3.80123C102.719 1.24633 104.24 0.477783 106.171 0.477783H117V1.76562C117 3.6766 115.993 4.96443 113.692 4.96443H107.651C107.527 5.96146 107.445 7.41547 107.445 8.37096H115.13V10.3858C115.13 11.8398 114.062 12.6499 112.13 12.6499H107.445V13.3769C107.445 15.5371 108.144 16.2849 110.897 16.2849H112.336C113.979 16.2849 115.356 16.1395 116.979 15.7241V17.8428C116.979 19.6707 115.849 20.7716 112.336 20.7716V20.8131Z"/></symbol></svg>`;
  const WORDMARK = '<svg class="hub-logo__word" viewBox="0 0 117 21" role="img" aria-label="Formee"><use href="#formee-wordmark"/></svg>';
  // Temporary logo (2026-11-27): the user's new mark + wordmark as PNGs until the final vector arrives.
  // Header shows the white-text version over the dark home hero, the navy one everywhere else.
  const LOGO = '<img class="hub-logo__img hub-logo__img--dark" src="assets/logo-formee.png" alt="Formee" width="110" height="28"><img class="hub-logo__img hub-logo__img--light" src="assets/logo-formee-white.png" alt="" aria-hidden="true" width="110" height="28">';
  const LOGO_FOOT = '<img class="hub-logo__img" src="assets/logo-formee.png" alt="Formee" width="110" height="28">';

  // Products for every industry (2026-12-09): kept out of the eight industry blocks, shown as one "Across industries" row in both mega menus
  const ACROSS = ['ai-crm', 'reception-24-7', 'zira']; // 12/17: Zira (summary 2-44) added // 12/10: Pulse Ledger moved into the AI CRM editions
  const acrossTools = () => ACROSS.map(s => BUSINESSES.flatMap(b => b.products).find(p => p.slug === s)).filter(Boolean);
  const acrossHTML = () => `
          <div class="mega-across mega-col" style="--i:8">
            <span class="mega-across__label">Across industries</span>
            <ul class="mega-across__list">${acrossTools().map(p => `<li><a href="${URL_.tool(p)}"${p.external ? ' target="_blank" rel="noopener"' : ''}>${p.name}${p.editions ? `<small class="mega-sub">${p.editions} editions</small>` : ''}</a></li>`).join('')}</ul>
          </div>`;

  function headerHTML(active) {
    const on = k => active === k ? ' is-current' : '';
    return `
    <header class="hub-header" id="header">
      <div class="container hub-header__inner">
        <a class="hub-logo" href="${URL_.home}" aria-label="Formee home">${LOGO}</a>
        <nav class="hub-nav" id="hubNav" aria-label="Main">
          <span class="hub-nav__pill" aria-hidden="true"></span>
          <button class="hub-nav__item${on('industries')}" data-mega="industries" aria-expanded="false">Industries ${CHEV}</button>
          <button class="hub-nav__item${on('products')}" data-mega="products" aria-expanded="false">Products ${CHEV}</button>
          <a class="hub-nav__item${on('pricing')}" href="${URL_.pricing}">Pricing</a>
          <a class="hub-nav__item${on('contact')}" href="${URL_.contact()}">Contact</a>
        </nav>
        <div class="hub-header__right store-actions">
          <button class="store-search" type="button" id="searchBtn" aria-label="Search tools" aria-haspopup="dialog">${I('search', 20)}</button>
          ${USER ? `<div class="acct-menu" id="acctMenu">
            <button class="acct-menu__btn" type="button" aria-haspopup="true" aria-expanded="false"><span class="acct-menu__avatar">${initial(USER)}</span><span class="acct-menu__name">${firstName(USER)}</span>${I('chevron-down', 16, 'acct-menu__chev')}</button>
            <div class="acct-menu__pop" role="menu">
              <div class="acct-menu__who"><b>${USER.name || 'Formee customer'}</b><small>${USER.email || ''}</small></div>
              <a role="menuitem" href="${URL_.account('tools')}">${I('layout-grid', 18)}Tools</a>
              <a role="menuitem" href="${URL_.account('subscriptions')}">${I('layers', 18)}Subscriptions</a>
              <a role="menuitem" href="${URL_.account('billing')}">${I('credit-card', 18)}Billing</a>
              <a role="menuitem" href="${URL_.account('profile')}">${I('circle-user-round', 18)}Profile</a>
              <button role="menuitem" type="button" data-logout>${I('log-out', 18)}Log out</button>
            </div>
          </div>` : AUTH ? `<a class="store-login" href="${URL_.login}">Log in</a>` : ''}
          ${BUY_ON ? `<a class="store-cart" href="cart.html" aria-label="Cart">${I('shopping-cart', 20)}<span class="store-cart__n" id="cartBadge" hidden></span></a>` : ''}
          <a class="btn btn--md store-start" href="${URL_.demo()}"><span>Request a demo</span></a>
          <button class="hub-burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
        </div>
      </div>

      <div class="mega-menu mega-menu--rows" id="mega-industries">
        <div class="container">
          <div class="mega-rows">${byOrder().map((b, i) => `
            <a class="mega-row mega-col" href="${URL_.industry(b.id)}" style="--i:${i}">
              <span class="mega-row__icon">${I(b.icon, 22)}</span>
              <span class="mega-row__text"><b>${b.name}</b><small>${b.tagline}</small></span>
            </a>`).join('')}
          </div>${acrossHTML()}
          <div class="mega-menu__foot">
            <a class="link-arrow mega-foot__all" href="${URL_.industries}">All eight industries ${ARROW}</a>
            <span>Not sure where to start? <a class="mega-foot__link" href="${URL_.contact()}">Contact us</a></span>
          </div>
        </div>
      </div>

      <div class="mega-menu" id="mega-products">
        <div class="container">
          <div class="mega-menu__grid">${byOrder().map((b, i) => `
            <div class="mega-col" style="--i:${i}">
              <span class="mega-cat mega-cat--label">${b.name}</span>
              <ul class="mega-list">${b.products.filter(p => !ACROSS.includes(p.slug)).map(p => `<li><a href="${URL_.tool(p)}"${p.external ? ' target="_blank" rel="noopener"' : ''}>${p.name}${tag(p)}${p.editions ? `<small class="mega-sub">${p.editions} editions</small>` : ''}</a></li>`).join('')}</ul>
            </div>`).join('')}
          </div>${acrossHTML()}
          <div class="mega-menu__foot">
            <a class="link-arrow mega-foot__all" href="${URL_.products}">All ${TOOLS} tools ${ARROW}</a>
          </div>
        </div>
      </div>

      <div class="mobile-menu" id="mobileMenu">
        <div class="container">
          <details class="mobile-menu__acc">
            <summary class="mobile-menu__page">Industries ${CHEV}</summary>
            <div class="mobile-menu__panel">${byOrder().map(b => `
              <a class="mobile-menu__row mobile-menu__row--icon" href="${URL_.industry(b.id)}"><span class="mega-row__icon">${I(b.icon, 20)}</span><span class="mobile-menu__text"><b>${b.name}</b><small>${b.tagline}</small></span></a>`).join('')}
              <span class="mobile-menu__cat">Across industries</span>${acrossTools().map(p => `
              <a class="mobile-menu__row" href="${URL_.tool(p)}"${p.external ? ' target="_blank" rel="noopener"' : ''}><b>${p.name}${p.editions ? `<small class="mega-sub">${p.editions} editions</small>` : ''}</b></a>`).join('')}
              <a class="link-arrow mobile-menu__all" href="${URL_.industries}">All eight industries ${ARROW}</a>
              <span class="mobile-menu__note">Not sure where to start? <a href="${URL_.contact()}">Contact us</a></span>
            </div>
          </details>
          <details class="mobile-menu__acc">
            <summary class="mobile-menu__page">Products ${CHEV}</summary>
            <div class="mobile-menu__panel">${byOrder().map(b => `
              <span class="mobile-menu__cat">${b.name}</span>${b.products.filter(p => !ACROSS.includes(p.slug)).map(p => `
              <a class="mobile-menu__row" href="${URL_.tool(p)}"${p.external ? ' target="_blank" rel="noopener"' : ''}><b>${p.name}${tag(p)}${p.editions ? `<small class="mega-sub">${p.editions} editions</small>` : ''}</b></a>`).join('')}`).join('')}
              <span class="mobile-menu__cat">Across industries</span>${acrossTools().map(p => `
              <a class="mobile-menu__row" href="${URL_.tool(p)}"${p.external ? ' target="_blank" rel="noopener"' : ''}><b>${p.name}${p.editions ? `<small class="mega-sub">${p.editions} editions</small>` : ''}</b></a>`).join('')}
              <a class="link-arrow mobile-menu__all" href="${URL_.products}">All ${TOOLS} tools ${ARROW}</a>
            </div>
          </details>
          <a class="mobile-menu__page" href="${URL_.pricing}">Pricing</a>
          <a class="mobile-menu__page" href="${URL_.contact()}">Contact</a>
          ${USER ? `<a class="mobile-menu__page" href="${URL_.account()}">Account</a>` : AUTH ? `<a class="mobile-menu__page" href="${URL_.login}">Log in</a>` : ''}
          <a class="btn btn--md" href="${URL_.demo()}">Request a demo</a>
        </div>
      </div>
    </header>
    <div class="mega-scrim" id="megaScrim"></div>`;
  }

  const footerHTML = () => `
    <footer class="footer">
      <div class="container footer__grid footer__grid--store">
        <div class="footer__brand">
          <a class="hub-logo" href="${URL_.home}" aria-label="Formee home">${LOGO_FOOT}</a>
          <p>AI tools for every industry. Practical AI, private by design.</p>
          <a class="footer__email" href="mailto:contact@formeeeducation.com">contact@formeeeducation.com</a>
        </div>
        <div class="footer__col"><h5>Industries</h5>${byOrder().map(b => `<a href="${URL_.industry(b.id)}">${b.name}</a>`).join('')}</div>
        <div class="footer__col"><h5>Explore</h5><a href="${URL_.products}">All products</a><a href="${URL_.pricing}">Pricing</a>${USER ? `<a href="${URL_.account()}">Account</a><a href="#" data-logout>Log out</a>` : AUTH ? `<a href="${URL_.login}">Log in</a>` : ''}</div>
        <div class="footer__col"><h5>Company</h5><a href="${URL_.home}#faq">FAQ</a><a href="${URL_.contact()}">Contact</a><a href="${URL_.terms}">Terms of Use</a><a href="${URL_.privacy}">Privacy</a></div>
        <div class="footer__bottom"><small>© 2026 Formee Holdings</small></div>
      </div>
    </footer>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  // Gradient band used as the closing call to action on every page
  // { contact: true } (2026-11-28, demo removed 2026-12-02): for tools sold through the Formee team (pricing: 'contact'), the only button is Contact us.
  // Closing CTA is Contact us only while trials and checkout are not open (2026-12-02).
  // Closing banner (2026-12-04): Request a demo (main, white) + Contact us (glass outline), both prefilled with the industry and tool
  const ctaBand = (title, sub, ind, tool, { full = false } = {}) => `
    <section class="cta-band${full ? ' cta-band--full' : ''}">
      <div class="container">
        <div class="cta-band__box r up">
          <div class="hero__bg" aria-hidden="true"><div class="hero__wash"></div><div class="hero__glow hero__glow--blue"></div><div class="hero__glow hero__glow--pink"></div></div>
          <h2>${title}</h2>
          <p>${sub}</p>
          <div class="cta-band__btns">
            <a class="btn btn--md btn--white" href="${URL_.demo(ind, tool)}"><span>Request a demo</span></a>
            <a class="btn btn--md btn--ghost-white" href="${URL_.contact(ind, tool)}"><span>Contact us</span></a>
          </div>
        </div>
      </div>
    </section>`;

  // Short gradient hero for inner pages
  // Page eyebrow chips were removed (the breadcrumb already names the page)
  const pageHero = ({ title, sub, crumbs, actions = '', extra = '' }) => `
    <section class="hero page-hero">
      <div class="hero__bg" aria-hidden="true"><div class="hero__wash"></div><div class="hero__glow hero__glow--blue"></div><div class="hero__glow hero__glow--pink"></div><div class="hero__glow hero__glow--violet"></div><div class="hero__fade"></div></div>
      <div class="container page-hero__inner">
        ${crumbs ? `<nav class="crumbs fade-in" aria-label="Breadcrumb">${crumbs.map(([t, h]) => h ? `<a href="${h}">${t}</a>` : `<span>${t}</span>`).join('<i>›</i>')}</nav>` : ''}
        <h1 class="page-hero__title fade-in">${title}</h1>
        ${sub ? `<p class="page-hero__sub fade-in">${sub}</p>` : ''}
        ${actions ? `<div class="page-hero__actions fade-in">${actions}</div>` : ''}
        ${extra}
      </div>
    </section>`;

  const heroActions = (ind, tool) => `
    <a class="btn btn--md btn--white" href="${URL_.pricing}"><span>Start free</span></a>
    <a class="btn btn--md btn--glass-light" href="${URL_.contact(ind, tool)}"><span>Contact us</span></a>`;

  const contactFormHTML = ({ title, sub } = {}) => `
    <form class="contact-form fade-in" id="contactForm" novalidate>
      <div class="contact-form__body">${title ? `
        <div class="field--full contact-form__head"><h2 id="cfTitle">${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>` : ''}
        <input type="hidden" name="topic" id="cf-topic" value="question">
        <div class="field"><label for="cf-name">Name</label><input id="cf-name" name="name" type="text" autocomplete="name" placeholder="Your full name" required></div>
        <div class="field"><label for="cf-email">Work email</label><input id="cf-email" name="email" type="email" autocomplete="email" placeholder="you@company.com" required></div>
        <div class="field"><label for="cf-company">Company</label><input id="cf-company" name="company" type="text" autocomplete="organization" placeholder="Company or organisation" required></div>
        <div class="field"><label for="cf-industry">Industry</label><select id="cf-industry" name="industry" required><option value="" selected disabled>Choose your industry</option>${BUSINESSES.map(b => `<option value="${b.id}">${b.name}</option>`).join('')}</select></div>
        <div class="field field--full"><label for="cf-tool">Tool <span class="field__opt">optional</span></label><select id="cf-tool" name="tool"><option value="">Any tool in this industry</option></select></div>
        <div class="field field--full"><label for="cf-enquiry">Message</label><textarea id="cf-enquiry" name="message" rows="4" placeholder="Tell us a little about your team and what you need"></textarea></div>
        <div class="field field--full field--check">
          <label class="check"><input id="cf-consent" name="consent" type="checkbox" required><span class="check__box">${I('check', 14)}</span><span>I agree that Formee may use these details to respond to me, as described in the <a href="${URL_.privacy}" target="_blank" rel="noopener">privacy notice</a>.</span></label>
        </div>
        <div class="field--full contact-form__foot"><span class="contact-form__note">We only use your details to reply to your message.</span><button class="btn btn--md" type="submit"><span id="cfSubmit">Send message</span></button></div>
        <p class="field--full cf-switch"><a id="cfSwitch" href="${URL_.contact()}"></a></p>
      </div>
      <div class="contact-form__done" aria-live="polite">
        <span class="contact-form__check">${I('check', 28)}</span>
        <h3 id="cfDoneTitle">Thanks, we got it.</h3>
        <p id="cfDoneText">The Formee team will get back to you by email.</p>
        <button class="btn btn--md btn--outline" type="button" id="contactReset"><span>Send another</span></button>
      </div>
    </form>`;

  // Safe AI by design: three cards shared by home, industry and about pages
  const TRUST = [
    ['Privacy by design', 'Every Formee tool is designed with privacy in mind from the start.', 'shield-check'],
    ['Multi-country hosting', 'Hosting options across multiple countries, on Microsoft Azure.', 'globe'],
    ['Modern secure cloud', 'Every tool runs on a modern, secure cloud foundation.', 'cloud']
  ];
  const trustHTML = () => TRUST.map(([t, d, icon], i) => `
    <article class="trust-card r up" style="--rd:${i * .08}s">
      <span class="trust-card__icon">${I(icon, 22)}</span>
      <h3>${t}</h3>
      <p>${d}</p>
    </article>`).join('');

  // Phones (12/23, user): every answer starts closed; PC keeps the first one open
  const faqFirst = matchMedia('(max-width: 767px)').matches ? -1 : 0;
  const faqHTML = list => list.map(([q, a], i) => `
    <div class="faq-q${i === faqFirst ? ' open' : ''}">
      <button type="button" aria-expanded="${i === faqFirst}"><span>${q}</span>${I('chevron-down', 24, 'faq-q__chev')}</button>
      <div class="faq-a"><div><p>${a.replace('{tools}', TOOLS)}</p></div></div>
    </div>`).join('');

  // Tier cards; prices switch with the billing toggle (data-m / data-a)
  const tiersHTML = ({ recommended = 'standard', unit = 'per tool per month' } = {}) => PRICING.tiers.map((t, i) => t.contact_sales ? `
    <article class="plan plan--ent r up" style="--rd:${i * .06}s">
      <h3>${t.name}</h3>
      <p class="plan__lead">Custom terms for larger organisations.</p>
      <div class="plan__price"><b>Custom</b><small>talk to the Formee team</small></div>
      <ul class="plan__list plan__list--check"><li>Every tool, bundles by arrangement</li><li>Hosted on Microsoft Azure</li><li>Trial by arrangement</li></ul>
      <a class="btn btn--md btn--outline" href="${URL_.contact()}"><span>Talk to Our Team</span></a>
    </article>` : `
    <article class="plan${t.id === recommended ? ' plan--rec' : ''} r up" style="--rd:${i * .06}s">
      ${t.id === recommended ? '<span class="plan__badge">Recommended</span>' : ''}
      <h3>${t.name}</h3>
      <p class="plan__lead">${{ basic: 'For trying one tool with a small team.', standard: 'For teams using Formee every day.', premium: 'For larger teams and heavier use.' }[t.id]}</p>
      <div class="plan__price"><small>from</small><b>$<span data-m="${t.monthly}" data-a="${t.annual_monthly}">${t.monthly}</span></b><small>${unit}</small></div>
      <ul class="plan__list plan__list--check"><li>${t.trial_card_required ? '14-day free trial, card required' : '14-day free trial, no card'}</li><li>30-day money-back guarantee</li><li>Credits and usage: to be set by Formee</li></ul>
      <a class="btn btn--md${t.id === recommended ? '' : ' btn--outline'}" href="${URL_.cart(t.id)}"><span>Start free</span></a>
    </article>`).join('');

  // save: label on the Annual pill (default Save 20%; Primeform's own plans are two months free, 2026-12-03)
  const billingToggleHTML = (id, save = 'Save 20%') => `
    <div class="segment pricing__toggle r up" id="${id}" role="tablist" aria-label="Billing period" style="--rd:.18s">
      <span class="segment__ind"></span>
      <button class="segment__btn" role="tab" aria-selected="true" data-period="monthly">Monthly</button>
      <button class="segment__btn" role="tab" aria-selected="false" data-period="annual">Annual <span class="save-pill">${save}</span></button>
    </div>`;

  /* ---------- Behaviours ---------- */
  function initHeader() {
    const body = document.body, header = $('#header'), nav = $('#hubNav'), pill = $('.hub-nav__pill'), burger = $('#burger');
    const triggers = $$('[data-mega]', nav);
    let closeTimer, openKey = null;
    const movePill = el => {
      if (!el) { pill.style.opacity = 0; return; }
      pill.style.opacity = 1;
      pill.style.left = el.offsetLeft - 14 + 'px';
      pill.style.width = el.offsetWidth + 28 + 'px';
    };
    const update = () => header.classList.toggle('is-solid', scrollY > 8 || !!openKey || body.classList.contains('is-mobile-open') || body.classList.contains('page-solid'));
    const open = key => {
      clearTimeout(closeTimer);
      openKey = key;
      body.classList.add('is-mega');
      $$('.mega-menu', header).forEach(m => m.classList.toggle('is-open', m.id === 'mega-' + key));
      triggers.forEach(t => t.setAttribute('aria-expanded', String(t.dataset.mega === key)));
      movePill(triggers.find(t => t.dataset.mega === key));
      update();
    };
    const close = () => {
      openKey = null;
      body.classList.remove('is-mega');
      $$('.mega-menu', header).forEach(m => m.classList.remove('is-open'));
      triggers.forEach(t => t.setAttribute('aria-expanded', 'false'));
      movePill(null);
      update();
    };
    $$('.hub-nav__item', nav).forEach(a => a.addEventListener('pointerenter', () => movePill(a)));
    nav.addEventListener('pointerleave', () => movePill(openKey ? triggers.find(t => t.dataset.mega === openKey) : null));
    triggers.forEach(t => {
      t.addEventListener('click', () => openKey === t.dataset.mega ? close() : open(t.dataset.mega));
      if (finePointer) t.addEventListener('mouseenter', () => open(t.dataset.mega));
    });
    if (finePointer) {
      $$('.mega-menu', header).forEach(m => m.addEventListener('mouseenter', () => clearTimeout(closeTimer)));
      header.addEventListener('mouseleave', () => { closeTimer = setTimeout(close, 200); });
      $$('a.hub-nav__item', nav).forEach(a => a.addEventListener('mouseenter', () => { if (openKey) close(); movePill(a); }));
    }
    $('#megaScrim').addEventListener('click', close);
    burger.addEventListener('click', () => {
      const o = body.classList.toggle('is-mobile-open');
      burger.setAttribute('aria-expanded', String(o));
      update();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    addEventListener('scroll', update, { passive: true });
    update();
  }

  function initReveal() {
    const countUp = el => {
      const to = +el.dataset.count;
      if (reduce) { el.textContent = pad(to); return; }
      const t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / 1400); el.textContent = pad(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      if (en.target.dataset.count) countUp(en.target);
      io.unobserve(en.target);
    }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    $$('.r, [data-count]').forEach(el => io.observe(el));
  }

  function initFaq() {
    $$('.faq-q button').forEach(btn => btn.addEventListener('click', () => {
      const q = btn.parentElement, list = q.parentElement, o = !q.classList.contains('open');
      $$('.faq-q', list).forEach(x => { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); });
      q.classList.toggle('open', o);
      btn.setAttribute('aria-expanded', String(o));
    }));
  }

  // Monthly / annual toggle; onChange receives 'm' or 'a'
  function initBilling(el, onChange) {
    if (!el) return;
    const ind = $('.segment__ind', el);
    const move = () => { const on = $('[aria-selected="true"]', el); ind.style.width = on.offsetWidth + 'px'; ind.style.transform = `translateX(${on.offsetLeft}px)`; };
    el.addEventListener('click', e => {
      const t = e.target.closest('.segment__btn');
      if (!t) return;
      $$('.segment__btn', el).forEach(b => b.setAttribute('aria-selected', String(b === t)));
      move();
      const key = t.dataset.period === 'annual' ? 'a' : 'm';
      $$('[data-m]').forEach(n => {
        const from = parseFloat(n.textContent.replace(/,/g, '')), to = parseFloat(n.dataset[key]);
        if (reduce) { n.textContent = money(to); return; }
        // Each count-up gets a token; a newer change (another period click or a plan switch) cancels the old one
        const run = n._countRun = (n._countRun || 0) + 1;
        const t0 = performance.now();
        const step = now => { if (n._countRun !== run) return; const k = Math.min(1, (now - t0) / 500); const v = from + (to - from) * (1 - Math.pow(1 - k, 3)); n.textContent = k < 1 ? Math.round(v) : money(to); if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      });
      onChange && onChange(key);
    });
    addEventListener('resize', move);
    document.fonts && document.fonts.ready.then(move);
    move();
  }

  function initContactForm() {
    const form = $('#contactForm');
    if (!form) return;
    const indSel = $('#cf-industry'), toolSel = $('#cf-tool');
    const fill = id => {
      const b = BUSINESSES.find(x => x.id === id);
      toolSel.innerHTML = '<option value="">Any tool in this industry</option>' + (b ? b.products.filter(p => !p.external).map(p => `<option>${p.name}</option>`).join('') : '');
    };
    indSel.addEventListener('change', () => fill(indSel.value));
    const prefill = (id, tool) => { if (!id) return; indSel.value = id; fill(id); toolSel.value = tool || ''; };
    const q = new URLSearchParams(location.search);
    prefill(q.get('industry'), q.get('tool'));
    // Topic (2026-12-04): set by how the visitor came in (Request a demo = ?topic=demo, Contact = a question), sent as a hidden field.
    // No choice inside the form; a small link under it switches to the other page for anyone who changes their mind.
    const syncTopic = () => {
      const demo = $('#cf-topic').value === 'demo';
      const sw = $('#cfSwitch');
      if (sw) {
        const ind = q.get('industry'), tool = q.get('tool');
        sw.href = demo ? URL_.contact(ind, tool) : URL_.demo(ind, tool);
        sw.innerHTML = demo ? `Just have a question? Send a message instead ${ARROW}` : `Want to see a tool? Request a demo instead ${ARROW}`;
      }
      $('#cfSubmit').textContent = demo ? 'Request a demo' : 'Send message';
      if ($('#cfTitle')) $('#cfTitle').textContent = demo ? 'Request a demo' : 'Send a message';
      $('#cfDoneTitle').textContent = demo ? 'Thanks, your demo request is in.' : 'Thanks, we got it.';
      $('#cfDoneText').textContent = demo ? 'The Formee team will email you to find a time for the walkthrough.' : 'The Formee team will get back to you by email.';
      const msg = $('#cf-enquiry'); if (msg) msg.placeholder = demo ? 'Which tools would you like to see, and how many people would join?' : 'Tell us a little about your team and what you need';
    };
    if (q.get('topic') === 'demo') $('#cf-topic').value = 'demo';
    syncTopic();
    if (q.has('sent')) form.classList.add('is-sent'); // handoff deep link: the sent state
    // Email typed in the home hero card is handed over through sessionStorage (never the URL)
    try { const em = sessionStorage.getItem('formeeV4ContactEmail'); if (em) { $('#cf-email').value = em; sessionStorage.removeItem('formeeV4ContactEmail'); } } catch (e) { /* storage unavailable */ }
    // On the home page, Contact us links with data-contact prefill the form in place
    document.addEventListener('click', e => { const a = e.target.closest('[data-contact]'); if (a) { const [id, tool] = a.dataset.contact.split('|'); prefill(id, tool); } });
    const required = $$('[required]', form);
    const setError = (input, msg) => {
      const field = input.closest('.field');
      field.classList.toggle('is-error', !!msg);
      let err = $('.field__error', field);
      if (msg && !err) { err = document.createElement('span'); err.className = 'field__error'; field.appendChild(err); }
      if (err) err.textContent = msg || '';
      if (!msg && err) err.remove();
    };
    const check = i => i.type === 'checkbox' ? (i.checked ? '' : 'Please agree so we can reply to you.') : !i.value.trim() ? 'Please fill this in.' : (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value) ? 'Please enter a valid email.' : '');
    required.forEach(i => i.addEventListener(i.type === 'checkbox' ? 'change' : 'input', () => { if (i.closest('.is-error')) setError(i, check(i)); }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      let bad = null;
      required.forEach(i => { const m = check(i); setError(i, m); if (m && !bad) bad = i; });
      if (bad) { bad.focus(); return; }
      form.classList.add('is-sent');
    });
    $('#contactReset').addEventListener('click', () => { form.reset(); fill(''); form.classList.remove('is-sent'); });
  }

  // Account menu in the header (logged in) and Log out links anywhere on the page
  function initAccountMenu() {
    const m = $('#acctMenu');
    if (m) {
      const btn = $('.acct-menu__btn', m);
      const set = open => { m.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); };
      btn.addEventListener('click', e => { e.stopPropagation(); set(!m.classList.contains('is-open')); });
      document.addEventListener('click', e => { if (!m.contains(e.target)) set(false); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    }
    document.addEventListener('click', e => {
      if (!e.target.closest('[data-logout]')) return;
      e.preventDefault();
      localStorage.removeItem('formeeV4User');
      location.href = document.body.dataset.page === 'account' ? URL_.home : location.href.split('#')[0];
    });
  }

  // Prototype only: chip at the bottom left to see every page logged out or logged in
  const DEMO_USER = { name: 'Alex Morgan', email: 'alex.morgan@northside.edu.au', company: 'Northside College' };
  function initAuthSwitch() {
    const sw = document.createElement('div');
    sw.className = 'hero-switch auth-switch';
    sw.setAttribute('role', 'group');
    sw.setAttribute('aria-label', 'Prototype: login state');
    sw.innerHTML = '<span class="hero-switch__label">Screen</span>' + [['out', 'Logged out'], ['in', 'Logged in']]
      .map(([k, l]) => `<button type="button" data-auth="${k}" aria-pressed="${(k === 'in') === !!USER}">${l}</button>`).join('');
    document.body.appendChild(sw);
    sw.addEventListener('click', e => {
      const b = e.target.closest('[data-auth]');
      if (!b || (b.dataset.auth === 'in') === !!USER) return;
      if (b.dataset.auth === 'in') localStorage.setItem('formeeV4User', JSON.stringify(DEMO_USER));
      else localStorage.removeItem('formeeV4User');
      const pg = document.body.dataset.page, nx = new URLSearchParams(location.search).get('next');
      // Logging in from the Log in / Create account pages goes where the form would have gone
      if (b.dataset.auth === 'in' && (pg === 'login' || pg === 'signup')) location.href = nx === 'checkout' ? 'cart.html?step=payment' : nx === 'account' || !nx ? URL_.account() : URL_.home;
      else location.reload();
    });
  }

  /* Tool search (12/15, user: "small version"). Products only: name, short name, one-line summary and industry, matched in the
     browser from data.js, so no server or index is needed. Header icon, Cmd/Ctrl+K or "/" opens it; arrows + Enter pick a result.
     Empty: the three lead products and the industries. No match: Talk to Our Team. Text only, no app icons (12/15, user). */
  function initSearch() {
    const btn = $('#searchBtn'); if (!btn) return;
    const sm = BUSINESSES.find(b => b.id === 'sales-marketing') || BUSINESSES[0];
    const items = byOrder().flatMap(b => b.products.map(p => ({ p, b, g: b.name })))
      .concat((window.FD.CRM_EDITIONS || []).filter(e => e.page).map(p => ({ p, b: sm, g: 'AI CRM' })));
    items.forEach(x => { x.name = x.p.name.toLowerCase(); x.hay = [x.p.name, x.p.short, x.p.summary, x.p.ind, x.g, x.b.name].filter(Boolean).join(' ').toLowerCase(); });
    const groups = byOrder().map(b => b.name).concat('AI CRM');
    const LEAD = ['hr-module', 'pulse', 'bluegen'];
    const row = x => `<li><a class="site-search__item" href="${URL_.tool(x.p)}"${x.p.external ? ' target="_blank" rel="noopener"' : ''}>
        <span class="site-search__txt"><b>${x.p.name}</b><small>${x.p.summary || ''}</small></span><span class="site-search__go">${x.p.external ? EXT : ARROW}</span></a></li>`;
    document.body.insertAdjacentHTML('beforeend', `
    <dialog class="site-search" id="siteSearch" aria-label="Search tools">
      <div class="site-search__bar">${I('search', 20)}<input id="searchInput" type="search" placeholder="Search tools or industries" autocomplete="off" spellcheck="false" aria-controls="searchList"><kbd>Esc</kbd></div>
      <div class="site-search__body" id="searchList"></div>
    </dialog>`);
    const dlg = $('#siteSearch'), inp = $('#searchInput'), list = $('#searchList');
    let active = -1;
    const links = () => $$('.site-search__item, .site-search__chip', list);
    const mark = i => { const ls = links(); active = ls.length ? (i + ls.length) % ls.length : -1; ls.forEach((a, k) => a.classList.toggle('is-active', k === active)); if (active >= 0) ls[active].scrollIntoView({ block: 'nearest' }); };
    const paint = () => {
      const q = inp.value.trim().toLowerCase(), words = q.split(/\s+/).filter(Boolean);
      if (!words.length) {
        list.innerHTML = `<p class="site-search__h">Popular</p><ul class="site-search__list">${LEAD.map(id => items.find(x => x.p.slug === id)).filter(Boolean).map(row).join('')}</ul>
          <p class="site-search__h">Industries</p><div class="site-search__chips">${byOrder().map(b => `<a class="site-search__chip" href="${URL_.industry(b.id)}">${b.name}</a>`).join('')}</div>`;
      } else {
        const hits = items.filter(x => words.every(w => x.hay.includes(w)))
          .map(x => ({ ...x, r: x.name.startsWith(q) ? 0 : x.name.includes(q) ? 1 : 2 }));
        list.innerHTML = hits.length ? groups.map(g => { const gs = hits.filter(x => x.g === g).sort((a, b) => a.r - b.r); return gs.length ? `<p class="site-search__h">${g}</p><ul class="site-search__list">${gs.map(row).join('')}</ul>` : ''; }).join('')
          : `<div class="site-search__none"><b>No tools match “${inp.value.trim().replace(/[<>&"]/g, '')}”</b><p>Tell us what you need and we will point you to the right tool.</p><a class="btn btn--md btn--outline" href="${URL_.contact()}"><span>Talk to Our Team</span></a></div>`;
      }
      mark(words.length ? 0 : -1);
    };
    const open = () => { if (dlg.open) return; inp.value = ''; paint(); dlg.showModal(); inp.focus(); };
    btn.addEventListener('click', open);
    inp.addEventListener('input', paint);
    inp.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark(active + (e.key === 'ArrowDown' ? 1 : -1)); }
      else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); links()[active].click(); }
    });
    list.addEventListener('mousemove', e => { const a = e.target.closest('.site-search__item, .site-search__chip'); if (a) mark(links().indexOf(a)); });
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    document.addEventListener('keydown', e => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); open(); }
    });
  }

  function initToast() {
    const toast = $('#toast');
    let t;
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-placeholder]');
      if (!a) return;
      e.preventDefault();
      toast.textContent = `${a.dataset.placeholder}: coming soon in this prototype`;
      toast.classList.add('is-on');
      clearTimeout(t);
      t = setTimeout(() => toast.classList.remove('is-on'), 2200);
    });
  }

  // Mount header and footer, then wire everything up. Call after the page has rendered its content.
  function init({ active } = {}) {
    // Static markup can ask for a Lucide icon with data-icon="name" (data-size, data-cls optional)
    $$('[data-icon]').forEach(el => el.insertAdjacentHTML(el.dataset.after ? 'beforeend' : 'afterbegin', I(el.dataset.icon, +el.dataset.size || 20, el.dataset.cls || '')));
    document.body.insertAdjacentHTML('afterbegin', SYMBOL + headerHTML(active));
    document.body.insertAdjacentHTML('beforeend', footerHTML());
    initHeader();
    initSearch();
    initAccountMenu();
    if (AUTH) initAuthSwitch();
    // Cart: count on the header icon, and Add to cart buttons anywhere on the page (toast with a View cart link)
    const badge = () => { const b = $('#cartBadge'); if (!b) return; const n = cartCount(); b.hidden = !n; b.textContent = n; };
    badge();
    // Tools you already have (12/07, user): their Add to cart buttons turn into a grey 'In your account' everywhere, bundles too
    // when you have every tool in them. Same rule as the cart: only the logged-in account's order counts.
    const ownedSet = () => {
      if (!USER) return new Set();
      let o; try { o = JSON.parse(localStorage.getItem('formeeV4Order')); } catch (e) { o = null; }
      if (!o || (o.email && o.email !== USER.email)) return new Set();
      const own = new Set();
      (o.items || []).forEach(i => { own.add(i.id); const bd = PRICING.bundles.find(x => x.id === i.id); if (bd) bd.tools.forEach(t => own.add(t)); });
      return own;
    };
    const markOwned = () => {
      const own = ownedSet(); if (!own.size) return;
      document.querySelectorAll('[data-add-cart]').forEach(b => {
        const id = b.dataset.addCart, bd = PRICING.bundles.find(x => x.id === id);
        if (!own.has(id) && !(bd && bd.tools.every(t => own.has(t)))) return;
        b.removeAttribute('data-add-cart'); b.disabled = true; b.setAttribute('aria-disabled', 'true'); b.classList.add('btn--inactive');
        b.innerHTML = `${I('check', 18)}<span>In your account</span>`;
      });
    };
    markOwned();
    if (USER) { let raf = 0; new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; markOwned(); }); }).observe(document.body, { childList: true, subtree: true }); }
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-add-cart]'); if (!b) return;
      e.preventDefault();
      const r = addToCart(b.dataset.addCart, b.dataset.tier, b.dataset.period, b.dataset.addon), name = b.dataset.name, toast = $('#toast');
      badge();
      if (!toast) return;
      toast.innerHTML = r === 'inBundle' ? `${name} is already in a bundle in your cart. <a href="cart.html">View cart</a>`
        : r === 'already' ? `${name} is already in your cart. <a href="cart.html">View cart</a>`
        : r === 'changed' ? `Your cart now has ${name}. <a href="cart.html">View cart</a>` : `${name} added to your cart. <a href="cart.html">View cart</a>`;
      toast.classList.add('is-on', 'is-action'); clearTimeout(toast._t); toast._t = setTimeout(() => toast.classList.remove('is-on', 'is-action'), 4000);
    });
    initToast();
    initFaq();
    initContactForm();
    initReveal();
  }

  // Safe AI cards with the Figma illustrations (node 1121:13450): used on the home page and the industry pages
  const TRUST_ART = [['security', 75.4], ['global', 83.5], ['cloud', 71.8]];
  const trustArtHTML = () => TRUST.map(([t, d], i) => `
    <article class="trust-art r up" style="--rd:${i * .08}s">
      <span class="trust-art__panel"><img src="assets/safe-ai/${TRUST_ART[i][0]}.svg" alt="" style="width:${TRUST_ART[i][1]}%" loading="lazy"></span>
      <h3>${t}</h3>
      <p>${d}</p>
    </article>`).join('');

  // Shared by the home explorer and the Industries page (2026-11-26): each tool's own Lucide icon on its industry gradient,
  // and the industry order used across the site (same as the home tiles).
  const TOOL_ICON = {
    'hr-module': 'id-card', 'crew-os': 'network',
    lms: 'book-open', sms: 'school', 'lumina-for-kids': 'lightbulb', grading: 'clipboard-check', 'course-design': 'pencil-ruler',
    bigbrother: 'cctv', 'security-watchdog': 'radar', aegis: 'shield-check',
    'childcare-humanoid-robotics': 'bot',
    'aged-care-platform': 'hand-heart', 'ai-human-rights-stack': 'scale',
    plotara: 'building-2', primeform: 'activity',
    bluegen: 'list-checks', pulse: 'megaphone', 'reception-24-7': 'headset', picker: 'shopping-cart', solopilot: 'send', closebird: 'bird', posthub: 'clapperboard', homereel: 'film', 'pulse-ledger': 'book-open-check', clinicos: 'stethoscope', iceman: 'traffic-cone', 'ai-crm': 'layers', zira: 'audio-lines'
  };
  const appIcon = (p, b, size = 24, cls = '') => `<span class="app-icon${cls ? ' ' + cls : ''}" style="--c1:${b.c1};--c2:${b.c2}">${I(TOOL_ICON[p.slug] || (p.parent && p.icon) || b.icon, size)}</span>`;
  const IND_ORDER = ['hr', 'sales-marketing', 'security', 'education', 'health', 'childcare', 'real-estate', 'sports'];
  // Industries in the site order (2026-11-30): mega menus and footer follow the same order as the home explorer and the Industries page.
  function byOrder() { return IND_ORDER.map(id => BUSINESSES.find(b => b.id === id)).filter(Boolean).concat(BUSINESSES.filter(b => !IND_ORDER.includes(b.id))); }

  // Home 'Every tool, by industry' explorer, also the Products page (moved here from store.js on 2026-11-30)
  function initToolExplore() {
    if (!$('#toolExplore')) return;
    // 12/10 (user): AI CRM gets its own row under the eight industries; 12/15: editions in the same 2-column cards as the others, with each summary;
    // its card leaves the Sales and Marketing panel. Entries: { b (colours), id, name, icon, art, headline, desc, tools, crm }.
    const sm = BUSINESSES.find(b => b.id === 'sales-marketing') || BUSINESSES[0];
    const crmTool = BUSINESSES.flatMap(b => b.products).find(p => p.slug === 'ai-crm');
    const eds = (window.FD.CRM_EDITIONS || []).filter(e => e.page);
    const crmOn = !!(crmTool && eds.length);
    const entries = byOrder().map(b => ({ b, id: b.id, name: b.name, icon: b.icon, art: b.artIcon || b.icon, headline: b.headline, desc: b.desc,
      tools: crmOn ? b.products.filter(p => p.slug !== 'ai-crm') : b.products }));
    if (crmOn) entries.push({ b: sm, id: 'ai-crm', crm: true, name: 'AI CRM', icon: TOOL_ICON['ai-crm'], art: TOOL_ICON['ai-crm'],
      headline: 'AI CRM, an edition for each industry.', desc: 'One AI-first CRM core, with an edition built for the way each industry sells and serves.', tools: eds });
    const toolAttrs = p => `href="${URL_.tool(p)}"${p.external ? ' target="_blank" rel="noopener"' : ''}`;
    $('#toolExplore').innerHTML = `
      <div class="tool-explore__nav" role="tablist" aria-label="Industries">${entries.map((e, i) => `
        <button class="tool-explore__ind${i ? '' : ' is-on'}${e.crm ? ' tool-explore__ind--crm' : ''}" type="button" role="tab" aria-selected="${!i}" data-i="${i}" data-ind="${e.id}" style="--c1:${e.b.c1};--c2:${e.b.c2}">
          <span class="tool-explore__ind-icon">${I(e.icon, 18)}</span>
          <span class="tool-explore__ind-name">${e.name}</span>
          <span class="tool-explore__ind-count">${e.tools.length}</span>
          <span class="tool-explore__bar"><i></i></span>
        </button>`).join('')}
      </div>
      <div class="tool-explore__stage">${entries.map((e, i) => `
        <div class="tool-explore__panel${i ? '' : ' is-on'}${e.crm ? ' tool-explore__panel--crm' : ''}" role="tabpanel" data-ind="${e.id}" style="--c1:${e.b.c1};--c2:${e.b.c2}"${i ? ' hidden' : ''}>
          <span class="tool-explore__art" aria-hidden="true">${I(e.art, 220)}</span>
          <div class="tool-explore__head">
            <h3>${e.headline}</h3>
            <p>${e.desc}</p>
          </div>
          <div class="tool-explore__list${e.tools.length > 2 ? ' tool-explore__list--many' : ''}">${e.tools.map((p, k) => `
            <a class="tool-explore__tool" ${toolAttrs(p)} style="--k:${k}">
              ${appIcon(p, e.b, 22)}
              <span class="tool-explore__tool-text"><b>${e.crm ? p.short || p.name : p.name}${e.crm ? '' : tag(p)}</b><small>${p.summary}</small></span>
              <span class="tool-explore__go">${p.external ? EXT : ARROW}</span>
            </a>`).join('')}
          </div>
        </div>`).join('')}
      </div>`;
    if ($('#toolExploreScroll')) $('#toolExploreScroll').style.setProperty('--steps', entries.length);
    const inds = $$('#toolExplore .tool-explore__ind'), panels = $$('#toolExplore .tool-explore__panel');
    let cur = 0;
    const show = i => {
      if (i === cur) return;
      inds[cur].classList.remove('is-on'); inds[cur].setAttribute('aria-selected', false);
      panels[cur].classList.remove('is-on'); panels[cur].hidden = true;
      cur = i;
      inds[cur].classList.add('is-on'); inds[cur].setAttribute('aria-selected', true);
      panels[cur].hidden = false;
      void panels[cur].offsetWidth;
      panels[cur].classList.add('is-on');
    };
    // Scroll-driven: the pinned block steps through the industries as the page scrolls;
    // the bar under the active industry fills with the scroll progress of that step.
    // Clicking an industry scrolls to its step. Without room to pin (small screens) it falls back to click to switch.
    const scroller = $('#toolExploreScroll');
    const N = inds.length;
    const pinned = () => getComputedStyle(scroller).getPropertyValue('--pinned').trim() === '1';
    const span = () => scroller.getBoundingClientRect().height - innerHeight; // both in zoomed screen px
    const update = () => {
      if (!pinned()) return;
      const top = scroller.getBoundingClientRect().top;
      const p = clamp(-top / Math.max(1, span()), 0, .9999);
      const f = p * N, i = Math.floor(f);
      show(i);
      inds.forEach((b, k) => b.style.setProperty('--fill', k < i ? 1 : k === i ? (f - i).toFixed(3) : 0));
    };
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
    // A list taller than its panel scrolls inside it (12/15): fade the bottom edge while more is below
    const lists = $$('#toolExplore .tool-explore__list');
    const more = l => l.classList.toggle('has-more', l.scrollTop + l.clientHeight < l.scrollHeight - 2);
    lists.forEach(l => l.addEventListener('scroll', () => more(l), { passive: true }));
    const moreAll = () => lists.forEach(more);
    new MutationObserver(moreAll).observe($('#toolExplore'), { subtree: true, attributeFilter: ['hidden'] });
    addEventListener('resize', moreAll);
    moreAll();
    // Phones (12/23, user): no pinning, the industries are a row of chips; the tapped chip scrolls into view
    const toggle = i => { show(i); inds[i].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); };
    inds.forEach((b, i) => b.addEventListener('click', () => {
      if (!pinned()) return toggle(i);
      const y = scroller.getBoundingClientRect().top + scrollY + span() * (i + .5) / N;
      scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    }));
  }


  return { ACROSS, zoom: () => ZOOM, AUTH, USER, BUY_ON, TRIAL_ON, buyable, addToCart, addCartBtn, cartCount, initToolExplore, TOOL_ICON, appIcon, IND_ORDER, trustArtHTML, init, initBilling, URL: URL_, ARROW, EXT, tag, vars, pad, clamp, reduce, finePointer, money, $, $$,
    ctaBand, pageHero, heroActions, contactFormHTML, faqHTML, tiersHTML, billingToggleHTML, trustHTML, I };
})();
