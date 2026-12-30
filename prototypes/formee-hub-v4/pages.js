/* Formee store v3: inner pages. Each HTML page sets <body data-page="..."> and this file renders it into <main id="page">.
   Copy follows the CEO's site (by Zubair/formee-ai-site 2); layout follows the v3 store home. Prices are illustrative, not final. */
(() => {
  'use strict';
  const { BUSINESSES, PRICING, PRICING_FAQ, PRICING_FAQ_LAUNCH, TOOLS, findTool, CRM_EDITIONS } = window.FD;
  const { SCENES } = window.FS;
  const S = window.FSite;
  const { $, $$, pad, vars, tag, ARROW, EXT, money, URL: U } = S;
  const page = document.body.dataset.page;
  const main = $('#page');
  const q = new URLSearchParams(location.search);

  const head = (eyebrow, title, sub, center) => `
    <div class="section-head${center ? ' section-head--center' : ''}">
      ${eyebrow ? `<span class="eyebrow r up">${eyebrow}</span>` : ''}
      <h2 class="r up" style="--rd:.06s">${title}</h2>
      ${sub ? `<p class="r up" style="--rd:.12s">${sub}</p>` : ''}
    </div>`;
  const scene = p => `<div class="scene is-active" aria-hidden="true">${SCENES[p.scene] ? SCENES[p.scene]() : ''}</div>`;
  const shortPill = p => p.name.startsWith(p.short) ? '' : `<span class="short-pill">${p.short}</span>`;
  const toolBtns = (b, p, { view = true } = {}) => p.external
    ? `<a class="btn btn--md" href="${p.href}" target="_blank" rel="noopener"><span>Visit ${p.name}</span>${EXT}</a>`
    : p.status
      ? `<a class="btn btn--md btn--outline" href="${U.contact(b.id, p.name)}"><span>Talk to Our Team</span></a>`
      : `<a class="btn btn--md" href="${U.pricing}"><span>Start free</span></a><a class="btn btn--md btn--outline" href="${U.contact(b.id, p.name)}"><span>Contact us</span></a>${view ? `<a class="link-arrow" href="${U.tool(p)}">View tool ${ARROW}</a>` : ''}`;
  const bundleFor = id => PRICING.bundles.find(x => x.industry === id);
  const isContact = p => p.pricing === 'contact';
  // p.contactNote (12/14): software sold through the team (CloseBird, PostHub) says so instead of the on-site line used by the hardware tools
  const paid = PRICING.tiers.filter(t => !t.contact_sales);
  // Per-tool prices (data.js "prices"), falling back to the shared tiers; bundles add up the tools' own prices
  const toolPrice = (p, t, key) => { const o = p.prices && p.prices[t.id]; const k = key === 'a' ? 'annual_monthly' : 'monthly'; return o && o[k] != null ? o[k] : t[k]; };
  const sumPrice = (tools, t, key) => tools.reduce((n, p) => n + toolPrice(p, t, key), 0);
  const bundlePrice = (tools, t, key) => +(sumPrice(tools, t, key) * (1 - PRICING.bundleDiscount / 100)).toFixed(2);
  const priceSpan = (m, a, cur = '$') => `${cur}<span data-m="${m}" data-a="${a}">${money(m)}</span>`;
  const otherIndustries = id => `
    <div class="chip-row r up">${BUSINESSES.filter(b => b.id !== id).map(b => `<a class="ind-chip" href="${U.industry(b.id)}">${b.name}</a>`).join('')}</div>`;
  // Industry pricing (2026-11-26): each tool's own price and the bundle price side by side, per plan.
  // Prices come from data.js, so only the numbers there need changing later.
  // Plan cards with Add to cart instead of Start free trial (2026-12-07, tried on BlueGen, then every shared-plan tool and bundle).
  // The card's plan goes into the cart; "$0 today, free for 14 days, then $X/month" under the price; checks: Stripe + money-back.
  // The free trial starts at checkout (Due today US$0). With BUY_ON false the cards go back to Start free trial.
  const cartBtn = (id, name, tier, rec, period = 'month', addon = '') => `<button class="btn btn--md${rec ? '' : ' btn--outline'}" type="button" data-add-cart="${id}" data-tier="${tier}" data-period="${period}"${addon ? ` data-addon="${addon}"` : ''} data-name="${name}">${S.I('shopping-cart', 18)}<span>Add to cart</span></button>`;
  const todayLine = (m, a) => `<p class="pr-card__today"><b>$0 today</b><span>Free for ${PRICING.trialDays} days, then $${priceSpan(m, a, '')}/month</span></p>`;
  const cartChecks = () => `<li>${S.I('check', 16)}Secure payment by Stripe</li>`; // the money-back line follows in every card
  const bundleTable = (b, focus, { bundleCard = false } = {}) => {
    // Pricing as plan cards (2026-11-26): only the monthly / annual switch on top, Basic / Standard / Premium side by side.
    // 2026-11-27, Figma 1177:472: centred header, card order title, lead, prices, button, then checks; bundle label 24px; "$" in the headline.
    // Industry page: each tool's price as a line, the bundle price as the headline. Tool page: that tool's price as the headline, the bundle as one line.
    const bd = bundleFor(b.id);
    const tools = bd ? b.products.filter(p => bd.tools.includes(p.slug)) : [focus].filter(Boolean);
    if (!tools.length) return '';
    const others = focus ? tools.filter(p => p !== focus) : [];
    const lead = { basic: 'For trying it with a small team.', standard: 'For teams using it every day.', premium: 'For larger teams and heavier use.' };
    const line = (label, m, a) => `<li><span>${label}</span><b>${priceSpan(m, a, '$')}</b></li>`;
    const title = focus ? `${focus.name} pricing` : `${b.name} pricing`;
    const sub = bd ? `Buy ${focus ? focus.name : 'each tool'} on its own, or get every ${b.name} tool together in the ${bd.name} for ${PRICING.bundleDiscount}% less.` : `Software tools start with a ${PRICING.trialDays}-day free trial. Robot and on-site services are planned with the Formee team.`;
    const card = t => {
      const rec = t.id === 'standard';
      const head = focus
        ? `<div class="pr-card__price"><b>${priceSpan(toolPrice(focus, t, 'm'), toolPrice(focus, t, 'a'), '$')}</b><small>/month</small></div>
            ${S.BUY_ON ? todayLine(toolPrice(focus, t, 'm'), toolPrice(focus, t, 'a')) : ''}
            ${bd ? `<div class="pr-card__bundle"><span>${bd.name} <span class="save-pill">Save ${PRICING.bundleDiscount}%</span></span><small>With ${others.map(p => p.name).join(', ')}</small><b>${priceSpan(bundlePrice(tools, t, 'm'), bundlePrice(tools, t, 'a'), '$')}/mo</b></div>` : ''}`
        : bundleCard
          // Pricing page with one industry chosen (user 12/03): plan cards show the tools only, the bundle gets its own card on the right
          ? `<ul class="pr-card__lines">${tools.map(p => line(p.name, toolPrice(p, t, 'm'), toolPrice(p, t, 'a'))).join('')}</ul>`
          : `<ul class="pr-card__lines">${tools.map(p => line(p.name, toolPrice(p, t, 'm'), toolPrice(p, t, 'a'))).join('')}</ul>
            <i class="pr-card__divider"></i>
            <div class="pr-card__label"><b>${bd.name}</b><span class="save-pill">Save ${PRICING.bundleDiscount}%</span></div>
            <div class="pr-card__price pr-card__price--bundle"><b>${priceSpan(bundlePrice(tools, t, 'm'), bundlePrice(tools, t, 'a'), '$')}</b><small>/month</small><s>${priceSpan(sumPrice(tools, t, 'm'), sumPrice(tools, t, 'a'))}</s></div>
            ${S.BUY_ON ? todayLine(bundlePrice(tools, t, 'm'), bundlePrice(tools, t, 'a')) : ''}`;
      return `
          <article class="pr-card${rec ? ' is-rec' : ''}">
            <h3>${t.name}${rec ? '<span class="pr-card__badge">Recommended</span>' : ''}</h3><p>${lead[t.id]}</p>
            ${head}
            ${S.BUY_ON ? cartBtn(focus ? focus.slug : bd.id, `${focus ? focus.name : bd.name} (${t.name})`, t.id, rec)
              : `<a class="btn btn--md${rec ? '' : ' btn--outline'}" href="${U.cart(t.id, focus ? focus.slug : bd && bd.id)}"><span>Start free trial</span></a>`}
            <ul class="pr-card__checks">${S.BUY_ON ? cartChecks() /* trial already in the "$0 today" line; no cancel wording (user 12/07) */ : `<li>${S.I('check', 16)}${PRICING.trialDays}-day free trial${t.trial_card_required ? ', card required' : ', no card'}</li>`}<li>${S.I('check', 16)}${PRICING.moneyBackDays}-day money-back guarantee</li></ul>
          </article>`;
    };
    return `
    <section class="section ind-pricing tp-sec--band" id="pricing">
      <div class="container">
        <div class="pr-head r up"><h2 class="tp-title">${title}</h2><p class="tp-sub">${sub}</p></div>
        <div class="pr-controls r up"></div>
        <div class="pr-cards pr-cards--plans${bundleCard && bd && !focus ? ' pr-cards--4' : ''} r up">${paid.map(card).join('')}${bundleCard && bd && !focus ? `
          <article class="pr-card pr-card--bundle">
            <h3>${bd.name}<span class="save-pill">Save ${PRICING.bundleDiscount}%</span></h3><p>${(n => n.length > 1 ? `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}` : n[0])(tools.map(p => p.short))} together, ${PRICING.bundleDiscount}% less.</p>
            <ul class="pr-card__lines">${paid.map(t => `<li><span>${t.name}</span><b>${priceSpan(bundlePrice(tools, t, 'm'), bundlePrice(tools, t, 'a'), '$')}</b><s>${priceSpan(sumPrice(tools, t, 'm'), sumPrice(tools, t, 'a'), '$')}</s></li>`).join('')}</ul>
            ${S.BUY_ON ? cartBtn(bd.id, `${bd.name} (Standard)`, 'standard', false) : `<a class="btn btn--md btn--outline" href="${U.cart('standard', bd.id)}"><span>Start free trial</span></a>`}
            <ul class="pr-card__checks"><li>${S.I('check', 16)}Every ${b.name} tool on one subscription</li><li>${S.I('check', 16)}${S.BUY_ON ? 'Secure payment by Stripe' : `${PRICING.trialDays}-day free trial`}</li><li>${S.I('check', 16)}${PRICING.moneyBackDays}-day money-back guarantee</li></ul>
          </article>` : ''}
        </div>
        <div class="pr-foot r up"><span>Prices in US dollars per month, before tax. ${PRICING.pending}.</span><a class="btn btn--lg btn--outline" href="${U.pricing}?industry=${b.id}"><span>See all pricing</span></a></div>
      </div>
    </section>`;
  };

  // A tool's own plans from its product docs (2026-11-28: Plotara, Primeform, Lumina), in place of the shared tiers.
  // data.js page.plans = { sub, foot, toggle, items: [{ name, lead, m, a | price, unit, note, rec, cta, checks }] }.
  // With toggle, m / a are monthly and annual-per-month numbers wired to the billing switch; otherwise price is plain text.
  const planTable = (p, b) => {
    const pl = p.page.plans;
    // cta 'visit' (2026-12-04): external tools with their own plans (Pulse) link to their site
    const cta = (it) => it.cta === 'visit' ? `<a class="btn btn--md${it.rec ? '' : ' btn--outline'}" href="${p.href}" target="_blank" rel="noopener"><span>Visit ${p.name}</span>${EXT}</a>`
      // cta 'demo' (v4 12/09): tools not sold online yet (Reception 24/7) show Request a demo on each plan card
      : it.cta === 'demo' ? `<a class="btn btn--md${it.rec ? '' : ' btn--outline'}" href="${U.demo(b.id, p.name)}"><span>Request a demo</span></a>`
      : it.cta === 'contact' ? `<a class="btn btn--md${it.rec ? '' : ' btn--outline'}" href="${U.contact(b.id, p.name)}"><span>Talk to Our Team</span></a>`
      : `<a class="btn btn--md${it.rec ? '' : ' btn--outline'}" href="${U.pricing}"><span>${it.ctaLabel || 'Start free trial'}</span></a>`;
    // it.pre (12/16): a word before a price that still follows the billing switch ("From" on Tessera and AgriCore Enterprise)
    const price = it => it.m != null ? `<b>${it.pre ? `${it.pre} ` : ''}${priceSpan(it.m, it.a ?? it.m, it.cur || '$')}</b><small>${it.unit || '/month'}</small>` : `<b>${it.price}</b>${it.unit ? `<small>${it.unit}</small>` : ''}`;
    // Own plans in the cart (2026-12-07): cards with a "buy" key get Add to cart with that plan (page.plans.buy, from the product's
    // documents). The trial line follows that tool's own trial (Plotara 30 days, Primeform 14, Lumina none: paid today).
    const buyOf = it => S.BUY_ON && pl.buy && it.buy ? pl.buy.items.find(x => x.key === it.buy) : null;
    const cur = pl.buy && pl.buy.cur || '$', per = bi => bi.qty ? ` per ${bi.qty.one}` : '';
    const buyLine = (it, bi) => !pl.buy.trialDays ? '' : `<p class="pr-card__today"><b>${cur}0 today</b><span>Free for ${pl.buy.trialDays} days, then ${cur}${bi.month != null ? `${it.m != null ? priceSpan(it.m, it.a ?? it.m, '') : money(bi.month)}/month` : `${money(bi.year)}/year`}${per(bi)}</span></p>`;
    // Add-on cards (12/10: ClinicOS Practice and Growth, Logistics field users): Add to cart puts the base plan in the cart with one of the add-on, set the count there
    const addonOf = it => S.BUY_ON && pl.buy && it.cta === 'addon' && it.addon ? pl.buy.items.find(x => (x.addons || []).some(a => a.key === it.addon)) : null;
    return `
    <section class="section ind-pricing tp-sec--band" id="pricing">
      <div class="container">
        <div class="pr-head r up"><h2 class="tp-title">${p.name} pricing</h2><p class="tp-sub">${pl.sub}</p></div>
        ${pl.toggle ? `<div class="pr-controls r up"${pl.saveLabel ? ` data-save="${pl.saveLabel}"` : ''}></div>` : ''}
        <div class="pr-cards pr-cards--plans${pl.items.length === 4 ? ' pr-cards--4' : ''} r up">${pl.items.map(it => `
          <article class="pr-card${it.rec ? ' is-rec' : ''}">
            <h3>${it.name}${it.rec ? '<span class="pr-card__badge">Recommended</span>' : ''}</h3><p>${it.lead}</p>
            <div class="pr-card__price">${price(it)}</div>
            ${buyOf(it) ? buyLine(it, buyOf(it)) : ''}
            ${it.note ? `<p class="pr-card__note">${it.note}</p>` : ''}
            ${buyOf(it) ? cartBtn(p.slug, `${p.name} (${buyOf(it).name})`, it.buy, it.rec, buyOf(it).month != null ? 'month' : 'year') : addonOf(it) ? cartBtn(p.slug, `${p.name} (${addonOf(it).name} with ${it.name})`, addonOf(it).key, false, addonOf(it).month != null ? 'month' : 'year', it.addon) : cta(it)}
            ${it.checks && it.checks.length ? `<ul class="pr-card__checks">${it.checks.map(c => `<li>${S.I('check', 16)}${c}</li>`).join('')}</ul>` : ''}
          </article>`).join('')}
        </div>
        <div class="pr-foot r up"><span>${pl.foot}</span>${pl.toggle ? '' : `<a class="btn btn--lg btn--outline" href="${U.contact(b.id, p.name)}"><span>Ask about plans</span></a>`}</div>
      </div>
    </section>`;
  };

  // Contact-priced tools (pricing: 'contact'): a note and Talk to Our Team, no price cards
  const contactPricing = (p, b) => `
    <section class="section ind-pricing tp-sec--band" id="pricing">
      <div class="container">
        <div class="pr-head">
          <h2 class="tp-title r up">${p.name} pricing</h2>
          <p class="tp-sub r up">${p.contactNote ? `${p.contactNote}. ` : ''}${(p.page && p.page.salesNote) || `${p.name} is set up for each site, so the Formee team prices it with you.`}</p>
        </div>
        <div class="pr-sales-btns r up"><a class="btn btn--md" href="${U.contact(b.id, p.name)}"><span>Talk to Our Team</span></a></div>
      </div>
    </section>`;

  // Pricing page "Your industry" (2026-12-03, after the Zubair site's industry picker, but with the real prices worked out so far):
  // the industry bundle (same table as the industry page), then every tool that is not in the bundle with its own pricing:
  // contact tools get the sales note, tools with their own plans get those plans, the rest get the shared tiers. External tools link out.
  const industryPricing = b => {
    const bd = bundleFor(b.id);
    const blocks = [];
    if (bd) blocks.push(bundleTable(b, null, { bundleCard: true }));
    b.products.forEach(p => {
      if (bd && bd.tools.includes(p.slug)) return;
      if (p.external) blocks.push(`
    <section class="section ind-pricing tp-sec--band" id="pricing">
      <div class="container">
        <div class="pr-head"><h2 class="tp-title r up">${p.name} pricing</h2><p class="tp-sub r up">${p.name} has its own plans on the ${p.name} site.</p></div>
        <div class="pr-sales-btns r up"><a class="btn btn--md" href="${p.href}" target="_blank" rel="noopener"><span>Visit ${p.name}</span>${EXT}</a></div>
      </div>
    </section>`);
      else if (p.status) return;
      else if (isContact(p)) blocks.push(contactPricing(p, b));
      else if (p.page && p.page.plans) blocks.push(planTable(p, b));
      else blocks.push(bundleTable(b, p));
    });
    // The page's own Monthly / Annual switch drives every block, so the blocks' own switch slots are dropped
    // On the pricing page itself the blocks drop their "Compare all plans" button: the compare table is right below (user 12/03)
    return blocks.join('').replace(/<div class="pr-controls r up"[^>]*><\/div>/g, '').replace(/<a class="btn btn--lg btn--outline" href="[^"]*"><span>Compare all plans<\/span><\/a>/g, '');
  };

  // Pricing page "All industries" (2026-12-03, user): every industry and every tool in one price list, grouped by industry.
  // Shared-tier tools show Basic / Standard / Premium per month (the page switch flips monthly / annual), tools with their own
  // plans list those plans, contact tools say they are priced with the Formee team, and each industry bundle gets its own row.
  // Price list rows, shared by "All industries" and one chosen industry (pricing page, 2026-12-03)
  const apCell = (m, a) => `<td class="ap-price"><b>${priceSpan(m, a, '$')}</b><small>/mo</small></td>`;
  const apPlanList = pl => pl.items.map(it => `<span class="ap-plan"><b>${it.name}</b> ${it.m != null ? `${priceSpan(it.m, it.a ?? it.m, it.cur || '$')}${it.unit || '/mo'}` : `${it.price}${it.unit ? (it.unit[0] === '/' ? '' : ' ') + it.unit : ''}`}</span>`).join(''); // 12/10: space before word units (Picker "6% of the order"); the plan's own currency (Pulse Ledger A$)
  // AI CRM on the price list (12/14, user: every edition's price on the pricing page, not only on the AI CRM page):
  // one row for the launch plans with the ten editions on them (PRICING.launchPricing.crm.tools, the CEO email list) linked by name,
  // then one row per edition with its own plans (A to Z), each with See plans to its edition page.
  const crmLaunch = () => CRM_EDITIONS.filter(e => e.page && e.page.plans && PRICING.launchPricing.crm.tools.includes(e.name)).sort((x, y) => x.name.localeCompare(y.name));
  const crmOwn = () => CRM_EDITIONS.filter(e => !e.status && e.page && e.page.plans && !PRICING.launchPricing.crm.tools.includes(e.name)).sort((x, y) => x.name.localeCompare(y.name));
  const edRow = (e, act, label = 'AI CRM edition') => `<tr class="ap-ed"><th scope="row"><a class="ap-tool ap-ed__name" href="${U.tool(e)}"><span>${e.name}</span></a><small>${label}</small></th><td class="ap-wide" colspan="${paid.length}"><span class="ap-plans">${apPlanList(e.page.plans)}</span></td>${act ? `<td class="ap-act"><a class="btn btn--md btn--outline" href="${U.tool(e)}#pricing"><span>See plans</span></a></td>` : ''}</tr>`;
  const crmRows = (b, p, { act = false } = {}) => {
    const launch = crmLaunch(), lp = launch[0] && launch[0].page.plans;
    if (!lp) return [];
    const names = launch.map(e => `<a href="${U.tool(e)}">${e.name}</a>`);
    const list = `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
    const head = `<tr class="ap-crm"><th scope="row"><a class="ap-tool" href="${U.tool(p)}">${p.name}</a><small>Launch plans</small></th><td class="ap-wide" colspan="${paid.length}"><span class="ap-plans">${apPlanList({ items: lp.items.filter(it => it.m != null) })}</span><span class="ap-note ap-crm__eds">For ${launch.length} editions: ${list}. Enterprise is planned with the Formee team.</span></td>${act ? `<td class="ap-act"><a class="btn btn--md btn--outline" href="${U.tool(p)}#pricing"><span>See editions</span></a></td>` : ''}</tr>`;
    return [head, ...crmOwn().map(e => edRow(e, act))];
  };
  // act: add a last column with each tool's own button (one industry chosen), so a single tool can be bought on its own
  const apRow = (b, p, { act = false, plans = true } = {}) => {
    if (p.status) return '';
    if (!plans && p.page && p.page.plans) return '';
    const wide = html => `<td class="ap-wide" colspan="${paid.length}">${html}</td>`;
    const name = `<th scope="row"><a class="ap-tool" href="${p.external ? p.href : U.tool(p)}"${p.external ? ' target="_blank" rel="noopener"' : ''}>${p.name}</a></th>`;
    const btn = html => act ? `<td class="ap-act">${html}</td>` : '';
    if (p.external) return `<tr>${name}${wide(`<span class="ap-note">Own plans on the ${p.name} site</span>`)}${btn(`<a class="btn btn--md btn--outline" href="${p.href}" target="_blank" rel="noopener"><span>Visit ${p.name}</span>${EXT}</a>`)}</tr>`;
    if (p.slug === 'ai-crm') return crmRows(b, p, { act }).join(''); // 12/14: a group of rows, see crmRows (callers use apRows so the bundle rowspan counts them)
    if (isContact(p)) return `<tr>${name}${wide(`<div class="ap-contact"><span class="ap-note">${p.contactNote || 'Priced with the Formee team for your site'}</span>${act ? '' : `<a class="btn btn--md btn--outline" href="${U.contact(b.id, p.name)}"><span>Talk to Our Team</span></a>`}</div>`)}${btn(`<a class="btn btn--md btn--outline" href="${U.contact(b.id, p.name)}"><span>Talk to Our Team</span></a>`)}</tr>`;
    if (p.page && p.page.plans) return `<tr>${name}${wide(`<span class="ap-plans">${apPlanList(p.page.plans)}</span>`)}${btn(`<a class="btn btn--md btn--outline" href="${U.tool(p)}#pricing"><span>See plans</span></a>`)}</tr>`;
    return `<tr>${name}${paid.map(t => apCell(toolPrice(p, t, 'm'), toolPrice(p, t, 'a'))).join('')}${btn(S.BUY_ON ? cartBtn(p.slug, `${p.name} (Standard)`, 'standard', false) : `<a class="btn btn--md btn--outline" href="${U.cart('standard', p.slug)}"><span>Start free trial</span></a>`)}</tr>`;
  };
  // Rows of one industry: AI CRM spreads into its edition rows (12/14)
  const apRows = (b, opts) => pricedFirst(b.products).flatMap(p => p.slug === 'ai-crm' && !p.status ? crmRows(b, p, opts) : [apRow(b, p, opts)]).filter(Boolean);
  // One industry chosen (12/14): its AI CRM editions (IND_EDITIONS, as on the industry pages) close the list
  const indEdRows = b => b.products.some(p => p.slug === 'ai-crm') ? [] : indEditions(b).map(e => edRow(e, true));
  // Plan headers only when the industry has a tool on the shared plans (Childcare, Health: contact tools only, so no Basic / Standard / Premium)
  const apHasTiers = b => b.products.some(p => !p.status && !p.external && !isContact(p) && !(p.page && p.page.plans));
  const apHead = b => apHasTiers(b) ? paid.map(t => `<th>${t.name}</th>`).join('') : `<th colspan="${paid.length}"></th>`;
  const apBundleCell = (b, rows) => {
    const bd = bundleFor(b.id), tools = b.products.filter(p => bd.tools.includes(p.slug));
    return `<td class="ap-bcell" rowspan="${rows}"><div class="ap-bname"><b>${bd.name}</b><span class="save-pill">Save ${PRICING.bundleDiscount}%</span></div>
                <ul>${paid.map(t => `<li><span>${t.name}</span><b>${priceSpan(bundlePrice(tools, t, 'm'), bundlePrice(tools, t, 'a'), '$')}</b><small>/mo</small></li>`).join('')}</ul></td>`;
  };

  // "All industries": every industry as a group like the Products page (icon, name, tools line, overview link), its tools on the right.
  // The Industry bundle column only shows for industries that have a bundle (user 12/03).
  // Price list order (Figma 1611:673, 12/03): industries in the site order (S.IND_ORDER), and inside each table the tools
  // priced with the Formee team go last so the priced tools lead (Security: Watchdog first)
  const indOrdered = () => S.IND_ORDER.map(id => BUSINESSES.find(b => b.id === id)).filter(Boolean).concat(BUSINESSES.filter(b => !S.IND_ORDER.includes(b.id)));
  const pricedFirst = list => list.filter(p => !isContact(p)).concat(list.filter(p => isContact(p)));
  const allPrices = () => `
        <div class="ap-groups">${indOrdered().map(b => {
          const bd = bundleFor(b.id);
          const rows = apRows(b, { act: S.BUY_ON }); // Add to cart on the All industries list too (12/07)
          return `
          <article class="pl-group ap-group r up" data-ind="${b.id}">
            <div class="pl-group__head">
              <span class="ind-big__icon" data-ind="${b.id}">${S.I(b.icon, 20)}</span>
              <h2 class="pl-group__name"><a href="${U.industry(b.id)}">${b.name}</a></h2>
              <p class="pl-group__desc">${b.products.length} ${b.products.length > 1 ? 'tools' : 'tool'}. ${b.tagline}</p>
              <a class="pl-group__more" href="${U.industry(b.id)}"><span>${b.name} overview</span>${ARROW}</a>
            </div>
            <table class="ap-table${bd ? '' : ' ap-table--nob'}">
              <thead><tr><th>Tool</th>${apHead(b)}${S.BUY_ON ? '<th></th>' : ''}${bd ? '<th class="ap-bcol">Industry bundle</th>' : ''}</tr></thead>
              <tbody style="${vars(b)}">${rows.map((r, i) => i || !bd ? r : r.replace(/<\/tr>$/, `${apBundleCell(b, rows.length)}</tr>`)).join('')}</tbody>
            </table>
          </article>`;
        }).join('')}
        </div>`;

  // Pricing page v2 (12/15, user: 40+ products made the list hard to read). The pricing page since 12/15; the old list is pricing.html?v=1.
  // The prices most tools share go once into three cards on top; below, every tool is one row of the same shape
  // (name, how it is priced, starting price), still grouped by industry; a row opens in place to show all its prices.
  const V2 = q.get('v') !== '1'; // 12/15 (user): v2 is now the pricing page; the old list stays at pricing.html?v=1
  const v2Kind = p => p.external ? 'site' : p.slug === 'ai-crm' ? 'own' : isContact(p) ? 'team' : p.page && p.page.plans ? 'own' : 'std';
  const V2_KIND = { std: 'Standard plans', own: 'Own plans', team: 'Talk to Our Team', site: 'Own site' };
  const v2Unit = it => it.unit ? `<small>${it.unit[0] === '/' ? '' : ' '}${it.unit}</small>` : '';
  const v2From = pl => { const it = pl.items.find(x => x.m != null); if (it) return `From ${priceSpan(it.m, it.a ?? it.m, it.cur || '$')}<small>${it.unit || '/mo'}</small>`; const f = pl.items[0]; return `${/^[A-Z]*\$/.test(f.price) && pl.items.length > 1 ? 'From ' : ''}${f.price}${v2Unit(f)}`; }; // no From on Free, Custom or a share of the order (Picker)
  const v2Lines = list => `<ul class="v2-lines">${list.map(([k, v]) => `<li><span>${k}</span><b>${v}</b></li>`).join('')}</ul>`;
  const v2Plan = it => it.m != null ? `${it.pre ? `${it.pre} ` : ''}${priceSpan(it.m, it.a ?? it.m, it.cur || '$')}<small>${it.unit || '/mo'}</small>` : `${it.price}${v2Unit(it)}`;
  // Own plans in the row (12/15, user: no trip to the tool page to buy): each plan line gets the same action as its card on the tool page,
  // Add to cart with that plan (an add-on line puts its base plan in with one of the add-on), Talk to Our Team or Request a demo
  const v2Act = (b, p, it) => {
    const pl = p.page.plans, bi = S.BUY_ON && pl.buy && it.buy ? pl.buy.items.find(x => x.key === it.buy) : null;
    const ad = !bi && S.BUY_ON && pl.buy && it.cta === 'addon' && it.addon ? pl.buy.items.find(x => (x.addons || []).some(a => a.key === it.addon)) : null;
    return bi ? cartBtn(p.slug, `${p.name} (${bi.name})`, it.buy, false, bi.month != null ? 'month' : 'year')
      : ad ? cartBtn(p.slug, `${p.name} (${ad.name} with ${it.name})`, ad.key, false, ad.month != null ? 'month' : 'year', it.addon)
      : it.cta === 'contact' ? `<a class="btn btn--md btn--outline" href="${U.contact(b.id, p.name)}"><span>Talk to Our Team</span></a>`
      : it.cta === 'demo' ? `<a class="btn btn--md btn--outline" href="${U.demo(b.id, p.name)}"><span>Request a demo</span></a>` : '<span></span>';
  };
  const v2BuyLines = (b, p, attrs = '') => `<ul class="v2-lines v2-lines--buy"${attrs}>${p.page.plans.items.map(it => `<li><span>${it.name}</span><b>${v2Plan(it)}</b>${v2Act(b, p, it)}</li>`).join('')}</ul>`;
  const v2Buy = (b, p) => `${v2BuyLines(b, p)}<a class="v2-row__more" href="${U.tool(p)}#pricing"><span>See plans</span>${ARROW}</a>`;
  // AI CRM row (12/15, user): pick an edition, its plan lines show with the same actions as on its edition page (Add to cart in place).
  // One list A to Z (user: no launch / own plans groups); every edition's lines are in the page, the select shows one.
  const v2Crm = (b, p) => {
    const eds = [...crmLaunch(), ...crmOwn()].sort((x, y) => x.name.localeCompare(y.name)), first = eds[0];
    const pick = `<label class="ind-select v2-ed-pick"><span>Tool</span><select data-ed-pick>${eds.map(e => `<option value="${e.slug}">${e.name}</option>`).join('')}</select>${S.I('chevron-down', 20)}</label>`;
    // 12/15 (user): View <tool> follows the select. 12/16 (user, Figma 940:188728): View all removed
    return `<div class="v2-ed">${pick}<div class="v2-ed__links"><a class="v2-row__more" href="${U.tool(first)}" data-ed-link><span>View ${first.name}</span>${ARROW}</a></div></div>${eds.map(e => v2BuyLines(b, e, ` data-ed="${e.slug}" data-ed-href="${U.tool(e)}"${e === first ? '' : ' hidden'}`)).join('')}`;
  };
  const v2Head = (id, name, tag, tagCls, from) => `
              <button class="v2-row__head" type="button" aria-expanded="false" aria-controls="${id}">
                <span class="v2-row__name">${name}</span>
                <span class="v2-tag v2-tag--${tagCls}">${tag}</span>
                <span class="v2-row__from">${from}</span>
                <span class="v2-row__chev">${S.I('chevron-down', 20)}</span>
              </button>`;
  const v2Row = (b, p) => {
    const k = v2Kind(p), id = `v2-${b.id}-${p.slug}`;
    let from, body;
    if (k === 'site') {
      from = `<span class="v2-muted">On the ${p.name} site</span>`;
      body = `<p>${p.name} has its own plans and free trial on the ${p.name} site.</p><a class="btn btn--md btn--outline" href="${p.href}" target="_blank" rel="noopener"><span>Visit ${p.name}</span>${EXT}</a>`;
    } else if (k === 'team') {
      from = `<span class="v2-muted">${p.contactNote || 'Priced for your site'}</span>`;
      body = `<p>${p.contactNote ? `${p.contactNote}. ` : ''}${(p.page && p.page.salesNote) || `${p.name} is set up for each site, so the Formee team prices it with you.`}</p><a class="btn btn--md btn--outline" href="${U.contact(b.id, p.name)}"><span>Talk to Our Team</span></a>`;
    } else if (p.slug === 'ai-crm') {
      from = `${v2From(crmLaunch()[0].page.plans)}<small>on launch plans</small>`; // other editions start lower or higher (Sports CRM free, Tessera $23 a user), so not a plain From
      body = v2Crm(b, p);
    } else if (k === 'own') {
      from = v2From(p.page.plans);
      body = v2Buy(b, p);
    } else {
      from = `From ${priceSpan(toolPrice(p, paid[0], 'm'), toolPrice(p, paid[0], 'a'))}<small>/mo</small>`;
      body = `${v2Lines(paid.map(t => [t.name, `${priceSpan(toolPrice(p, t, 'm'), toolPrice(p, t, 'a'))}<small>/mo</small>`]))}${S.BUY_ON ? cartBtn(p.slug, `${p.name} (Standard)`, 'standard', false) : `<a class="btn btn--md btn--outline" href="${U.cart('standard', p.slug)}"><span>Start free trial</span></a>`}`;
    }
    const name = `${p.name}${p.slug === 'ai-crm' ? `<small>${CRM_EDITIONS.length} editions</small>` : ''}`;
    return `
            <li class="v2-row" data-kind="${k === 'site' ? 'own' : k}">${v2Head(id, name, V2_KIND[k], k, from)}
              <div class="v2-row__body" id="${id}" hidden><div class="v2-row__inner${/^<(ul class="v2-lines|div class="v2-ed")/.test(body) ? ' v2-row__inner--plans' : ''}">${body}</div></div>
            </li>`;
  };
  // One industry chosen (12/15, as on the old list since 12/14): its AI CRM editions (IND_EDITIONS) show under its tools; hidden on All industries
  const v2EdRow = (b, e) => {
    const id = `v2-${b.id}-ed-${e.slug}`;
    const body = v2Buy(b, e);
    return `
            <li class="v2-row v2-row--ed" data-kind="own" hidden>${v2Head(id, `${e.name}<small>AI CRM edition</small>`, 'Own plans', 'own', v2From(e.page.plans))}
              <div class="v2-row__body" id="${id}" hidden><div class="v2-row__inner${/^<(ul class="v2-lines|div class="v2-ed")/.test(body) ? ' v2-row__inner--plans' : ''}">${body}</div></div>
            </li>`;
  };
  const v2Bundle = b => {
    const bd = bundleFor(b.id); if (!bd) return '';
    const tools = b.products.filter(p => bd.tools.includes(p.slug)), id = `v2-${b.id}-bundle`;
    const from = `From ${priceSpan(bundlePrice(tools, paid[0], 'm'), bundlePrice(tools, paid[0], 'a'))}<small>/mo</small>`;
    const body = `${v2Lines(paid.map(t => [t.name, `${priceSpan(bundlePrice(tools, t, 'm'), bundlePrice(tools, t, 'a'))}<small>/mo</small> <s>${priceSpan(sumPrice(tools, t, 'm'), sumPrice(tools, t, 'a'))}</s>`]))}${S.BUY_ON ? cartBtn(bd.id, `${bd.name} (Standard)`, 'standard', false) : `<a class="btn btn--md btn--outline" href="${U.cart('standard', bd.id)}"><span>Start free trial</span></a>`}`;
    return `
            <li class="v2-row v2-row--bundle" data-kind="std">${v2Head(id, `${bd.name}<small>Every ${b.name} tool</small>`, `Save ${PRICING.bundleDiscount}%`, 'bundle', from)}
              <div class="v2-row__body" id="${id}" hidden><div class="v2-row__inner${/^<(ul class="v2-lines|div class="v2-ed")/.test(body) ? ' v2-row__inner--plans' : ''}">${body}</div></div>
            </li>`;
  };
  const v2Page = () => {
    // 12/15 (user): the three summary cards on top were removed; every price is in the rows below (the cards CSS .v2-card* is kept)
    const live = b => b.products.filter(p => !p.status).length;
    // 12/15 (user): one line for the Standard plans so the plan word in the rows has its prices (See these tools removed 12/15; the thin line became a three-column panel 12/15, user: too low, it looked unsure)
    const nStd = BUSINESSES.flatMap(b => b.products.filter(p => !p.status)).filter(p => v2Kind(p) === 'std').length;
    return `
        <div class="v2-std2 r up"><div class="v2-std2__head"><h2>Standard plans</h2><p>The same three plans for ${nStd} software tools, with a free trial.</p></div>${paid.map(t => `<div class="v2-std2__plan"><span class="v2-std2__name">${t.name}</span><p class="v2-std2__price"><b>${priceSpan(t.monthly, t.annual_monthly)}</b><small>/month</small></p></div>`).join('')}</div>
        <div class="v2-filter r up" role="group" aria-label="How it is priced">${[['all', 'All'], ['std', 'Standard plans'], ['own', 'Own plans'], ['team', 'Talk to Our Team']].map(([k, t], i) => `<button class="v2-chip${i ? '' : ' is-on'}" type="button" data-kind="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div>
        <div class="v2-list">${indOrdered().map(b => `
          <section class="v2-group r up" data-ind="${b.id}">
            <header class="v2-group__head"><span class="ind-big__icon" data-ind="${b.id}">${S.I(b.icon, 20)}</span><h2>${b.name}</h2><span class="v2-group__n">${live(b)} ${live(b) > 1 ? 'tools' : 'tool'}</span><a class="v2-group__more" href="${U.industry(b.id)}"><span>Overview</span>${ARROW}</a></header>
            <ul class="v2-rows">${pricedFirst(b.products.filter(p => !p.status)).map(p => v2Row(b, p)).join('')}${b.products.some(p => p.slug === 'ai-crm') ? '' : indEditions(b).map(e => v2EdRow(b, e)).join('')}${v2Bundle(b)}</ul>
          </section>`).join('')}
        </div>`;
  };

  // One industry chosen (user 12/03, recommended option): the same price list for that industry only, every tool with its own
  // button so one tool can be bought on its own, and the bundle as a card on the right. Tools with their own plans stay in the list
  // with their plan names and a See plans button to the tool page (12/03: a separate Lumina block stood out).
  const industryList = b => {
    const bd = bundleFor(b.id);
    const rows = apRows(b, { act: true }).concat(indEdRows(b));
    const tools = bd ? b.products.filter(p => bd.tools.includes(p.slug)) : [];
    const short = n => n.length > 1 ? `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}` : n[0];
    const card = bd ? `
          <article class="pr-card pr-card--bundle ap-bundle-card">
            <h3>${bd.name}<span class="save-pill">Save ${PRICING.bundleDiscount}%</span></h3><p>${short(tools.map(p => p.short))} together, ${PRICING.bundleDiscount}% less.</p>
            <ul class="pr-card__lines">${paid.map(t => `<li><span>${t.name}</span><b>${priceSpan(bundlePrice(tools, t, 'm'), bundlePrice(tools, t, 'a'), '$')}</b><s>${priceSpan(sumPrice(tools, t, 'm'), sumPrice(tools, t, 'a'), '$')}</s></li>`).join('')}</ul>
            ${S.BUY_ON ? cartBtn(bd.id, `${bd.name} (Standard)`, 'standard', true) : `<a class="btn btn--md" href="${U.cart('standard', bd.id)}"><span>Start free trial</span></a>`}
            <ul class="pr-card__checks"><li>${S.I('check', 16)}Every ${b.name} tool on one subscription</li><li>${S.I('check', 16)}${S.BUY_ON ? 'Secure payment by Stripe' : `${PRICING.trialDays}-day free trial`}</li><li>${S.I('check', 16)}${PRICING.moneyBackDays}-day money-back guarantee</li></ul>
          </article>` : '';
    return `
    ${rows.length ? `<div class="ind-list">
        <div class="ind-list__head"><span class="ind-big__icon" data-ind="${b.id}">${S.I(b.icon, 20)}</span><div><h2>${b.name} pricing</h2><p>${b.products.length} ${b.products.length > 1 ? 'tools' : 'tool'}. ${bd ? `Buy any tool on its own, or all of them in the ${bd.name} for ${PRICING.bundleDiscount}% less.` : b.tagline}</p></div></div>
        <div class="ind-list__body${bd ? '' : ' ind-list__body--solo'}">
          <table class="ap-table ap-table--act">
            <thead><tr><th>Tool</th>${apHead(b)}<th></th></tr></thead>
            <tbody style="${vars(b)}">${rows.join('')}</tbody>
          </table>${card}
        </div>
        ${b.products.some(p => !p.status && !isContact(p)) || indEdRows(b).length ? `<p class="pricing__note">Prices in US dollars per month, before tax${b.products.some(p => p.slug === 'ai-crm') ? ', except prices marked A$, which are in Australian dollars' : ''}. ${PRICING.pending}.</p>` : '' /* no price note when every tool is priced with the team (Health, Childcare), 12/03 */}
    </div>` : ''}`;
  };

  // Industry page pricing for industries without a bundle (2026-12-04 v2, user: the table was hard to read):
  // left-aligned title, Monthly / Annual on the left and a tool dropdown on the right, then that tool's pricing as cards
  // (shared tiers = Basic / Standard / Premium cards, own plans = its plan cards, Formee team = one note card, external = link card).
  // The v1 table (industryList) is kept in indPriceTable.
  const indPriceTable = b => `
    <section class="section ind-pricing ind-pricing--list tp-sec--band" id="pricing">
      <div class="container">
        <div class="pr-head r up"><h2 class="tp-title">${b.name} pricing</h2></div>
        ${apHasTiers(b) ? '<div class="pr-controls r up"></div>' : ''}
        ${industryList(b)}
      </div>
    </section>`;
  // Industry pages end every pricing block with the same See all pricing button (2026-12-04, user: one button everywhere).
  // Replaces Ask about plans and adds the button where a block had none (Formee team cards, Pulse, plans with a switch).
  const seeAllFoot = (html, b) => {
    const wrap = document.createElement('div'); wrap.innerHTML = html;
    const root = wrap.querySelector('.container') || wrap;
    const btn = `<a class="btn btn--lg btn--outline" href="${U.pricing}?industry=${b.id}"><span>See all pricing</span></a>`;
    let foot = root.querySelector('.pr-foot');
    if (!foot) { root.insertAdjacentHTML('beforeend', '<div class="pr-foot r up"></div>'); foot = root.querySelector('.pr-foot'); }
    foot.querySelectorAll('a.btn').forEach(a => a.remove());
    foot.insertAdjacentHTML('beforeend', btn);
    return wrap.innerHTML;
  };
  const blockInner = html => {
    const tp = document.createElement('template'); tp.innerHTML = html;
    const c = tp.content.querySelector('.container'); if (!c) return '';
    c.querySelectorAll('.pr-head, .pr-controls').forEach(e => e.remove());
    return c.innerHTML;
  };
  const noteCard = (p, text, btn, checks) => `
        <div class="pr-note-card r up">
          <div><h3>${p.name}</h3><p>${text}</p>${checks.length ? `<ul class="pr-card__checks">${checks.map(c => `<li>${S.I('check', 16)}${c}</li>`).join('')}</ul>` : ''}</div>
          ${btn}
        </div>`;
  // AI CRM editions with a clear industry (12/14, user): also on that industry page, as a strip under its tools and in its pricing
  // dropdown under "AI CRM edition". Not counted as tools and not in the bundle. Education first; planned next: childcare kinderpulse,
  // health carepulse, real-estate estatepulse, sports sports-crm + fitness-crm + kinetic (Defence CRM stays off Security).
  const IND_EDITIONS = { education: ['edupulse'], childcare: ['kinderpulse'], health: ['carepulse'], 'real-estate': ['estatepulse'], sports: ['sports-crm', 'fitness-crm', 'kinetic'] };
  const IND_ED_STYLE = 'card';
  const edList = eds => (n => n.length > 1 ? `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}` : n[0])(eds.map(e => e.name));
  const indEditions = b => (IND_EDITIONS[b.id] || []).map(s => CRM_EDITIONS.find(e => e.slug === s)).filter(e => e && e.page && e.page.plans);
  const crmStrip = b => { const eds = IND_ED_STYLE === 'strip' ? indEditions(b) : []; return eds.length ? `
        <div class="ind-crm r up">
          <p class="ind-crm__label">AI CRM edition for ${b.name}</p>${eds.map(e => `
          <a class="ind-pr-ed ind-crm__ed" href="${U.tool(e)}"><span class="ind-pr-ed__ic">${S.I(e.icon, 18)}</span><span class="ind-pr-ed__txt"><b>${e.name}</b><span>${e.summary}</span></span><span class="link-arrow ind-pr-ed__go">View edition ${ARROW}</span></a>`).join('')}
        </div>` : ''; };
  const indPriceList = b => {
    // 12/18 (user): an industry can fix the dropdown order (b.priceOrder, from the Figma sort menu); otherwise priced tools first
    const byOrder = list => list.slice().sort((x, y) => { const o = b.priceOrder, i = o.indexOf(x.slug), j = o.indexOf(y.slug); return (i < 0 ? 999 : i) - (j < 0 ? 999 : j); });
    const tools = b.priceOrder ? byOrder(b.products.filter(p => !p.status)) : pricedFirst(b.products.filter(p => !p.status));
    const own = p => !p.external && p.page && p.page.plans;
    // AI CRM (12/16, user): the editions are priced per industry, so the pane points to the AI CRM pricing instead of a sales note
    const crmPane = p => noteCard(p, `${CRM_EDITIONS.filter(e => e.page && e.page.plans).length} editions, each priced for its industry. Most start from $${PRICING.launchPricing.crm.plans[0][1]} a month.`, `<a class="btn btn--md" href="${U.tool(p)}#pricing"><span>See AI CRM pricing</span>${ARROW}</a>`, []);
    const pane = p => p.slug === 'ai-crm' ? crmPane(p) : p.external && p.page && p.page.plans ? blockInner(planTable(p, b)) : p.external ? noteCard(p, `${p.name} has its own plans and free trial on the ${p.name} site.`, `<a class="btn btn--md" href="${p.href}" target="_blank" rel="noopener"><span>Visit ${p.name}</span>${EXT}</a>`, [])
      : isContact(p) ? noteCard(p, `${p.contactNote ? `${p.contactNote}. ` : ''}${(p.page && p.page.salesNote) || `${p.name} is set up for each site, so the Formee team prices it with you.`}`, `<a class="btn btn--md" href="${U.contact(b.id, p.name)}"><span>Talk to Our Team</span></a>`, p.contactNote ? ['Planned with the Formee team'] : ['Set up for your site', 'Priced with the Formee team'])
      : own(p) ? blockInner(planTable(p, b)) : blockInner(bundleTable(b, p));
    const bd = bundleFor(b.id);
    // Industries with a bundle (HR, Education): the bundle is the first choice and shows the bundle cards
    const eds = indEditions(b);
    const opts = (bd ? [{ slug: bd.id, name: bd.name, bundle: true }] : []).concat(tools, eds.map(e => ({ slug: e.slug, name: e.name, edition: e })));
    const opt = p => `<option value="${p.slug}">${p.name}</option>`;
    const anyPrice = eds.length > 0 || tools.some(p => (!p.external || (p.page && p.page.plans)) && !isContact(p));
    const controls = anyPrice || opts.length > 1 ? `
        <div class="pricing-controls pricing-controls--split ind-pr-controls r up">
          <span class="ind-pr-bill"${anyPrice ? '' : ' hidden'}>${S.billingToggleHTML('billingPick')}</span>
          ${opts.length > 1 ? `<label class="ind-select"><span>${bd ? 'Show' : 'Tool'}</span><select id="indTool">${eds.length ? `<optgroup label="Tools">${opts.filter(p => !p.edition).map(opt).join('')}</optgroup><optgroup label="AI CRM edition">${opts.filter(p => p.edition).map(opt).join('')}</optgroup>` : opts.map(opt).join('')}</select>${S.I('chevron-down', 24)}</label>` : ''}
        </div>` : '';
    return `
    <section class="section ind-pricing ind-pricing--pick tp-sec--band" id="pricing">
      <div class="container">
        <div class="ind-pr-head r up"><h2 class="tp-title">${b.name} pricing</h2><p class="tp-sub">${bd ? `Buy any tool on its own, or every ${b.name} tool in the ${bd.name} for ${PRICING.bundleDiscount}% less.${eds.length ? ` ${edList(eds)}, ${eds.length > 1 ? 'AI CRM editions, have their own plans' : 'an AI CRM edition, has its own plans'}.` : ''}` : tools.length > 1 || eds.length ? `Choose a tool to see its plans.${eds.length ? ` ${edList(eds)}, ${eds.length > 1 ? 'AI CRM editions, have their own plans' : 'an AI CRM edition, has its own plans'}.` : ''}` : isContact(tools[0]) ? 'Set up for your site and priced with the Formee team.' : `Plans for ${tools[0].name}.`}</p></div>
        ${controls}
        ${opts.map((p, i) => `<div class="ind-pr-pane" data-tool="${p.slug}" data-save="${p.edition ? p.edition.page.plans.saveLabel || '' : (!p.bundle && p.page && p.page.plans && p.page.plans.saveLabel) || ''}"${i ? ' hidden' : ''}>${p.edition ? edPricePane(p.edition, b, { line: false }) /* 12/14 (user): no edition line on industry pages */ : seeAllFoot(p.bundle ? blockInner(bundleTable(b)) : pane(p), b)}</div>`).join('')}
      </div>
    </section>`;
  };

  // AI CRM pricing (12/10, user: like the industry pages): an Edition dropdown, each edition's own plan cards (page.plans, same as
  // its page), the Monthly / Annual switch only where the edition has monthly prices, and a link to that edition's page below.
  // One edition's plan cards with its edition line on top and the See all pricing foot (AI CRM pricing, and industry pricing since 12/14)
  const edPricePane = (e, b, { line = true } = {}) => {
    const tp = document.createElement('template'); tp.innerHTML = `<div>${blockInner(planTable(e, b))}</div>`;
    const root = tp.content.firstElementChild;
    let foot = root.querySelector('.pr-foot');
    if (!foot) { root.insertAdjacentHTML('beforeend', '<div class="pr-foot r up"></div>'); foot = root.querySelector('.pr-foot'); }
    foot.querySelectorAll('a.btn').forEach(a => a.remove());
    foot.insertAdjacentHTML('beforeend', `<a class="btn btn--lg btn--outline" href="${U.pricing}?industry=${b.id}"><span>See all pricing</span></a>`); // 12/10: same foot as every industry
    // Edition line above the cards (12/10, user picked this over a button by the dropdown or a footnote link): names the edition and links to its page
    if (line) root.insertAdjacentHTML('afterbegin', `<div class="ind-pr-ed r up"><span class="ind-pr-ed__ic">${S.I(e.icon, 18)}</span><span class="ind-pr-ed__txt"><b>${e.name}</b><span>${e.summary}</span></span><a class="link-arrow ind-pr-ed__go" href="${U.tool(e)}">About ${e.name} ${ARROW}</a></div>`);
    return root.innerHTML;
  };
  const crmPriceList = (p, b) => {
    const eds = CRM_EDITIONS.filter(e => e.page && e.page.plans).sort((x, y) => x.name.localeCompare(y.name)); // A to Z (user 12/16)
    const pane = e => edPricePane(e, b);
    return `
    <section class="section ind-pricing ind-pricing--pick tp-sec--band" id="pricing">
      <div class="container">
        <div class="ind-pr-head r up"><h2 class="tp-title">${p.name} pricing</h2><p class="tp-sub">Ten editions share the launch plans from $49 a month. The others have their own plans, in their own currency and unit.</p></div>
        <div class="pricing-controls pricing-controls--split ind-pr-controls r up">
          <span class="ind-pr-bill">${S.billingToggleHTML('billingPick')}</span>
          <span class="ind-pr-pick"><label class="ind-select"><span>Tool</span><select id="indTool">${eds.map(e => `<option value="${e.slug}">${e.name}</option>`).join('')}</select>${S.I('chevron-down', 24)}</label></span>
        </div>
        ${eds.map((e, i) => `<div class="ind-pr-pane" data-tool="${e.slug}" data-save="${e.page.plans.saveLabel || ''}"${i ? ' hidden' : ''}>${pane(e)}</div>`).join('')}
      </div>
    </section>`;
  };

  const R = {};

  /* ---------- Industries ---------- */
  // Industries page photo crops, as set in Figma (Industries grid 1168:236, 2026-11-26): vertical position of the 5:2 window.
  // Figma CROP offset ty (share of image height) -> object-position y = ty / (1 - 0.5787), 0.5787 = visible share of a 612x423 photo at 5:2.
  const IND_PHOTO_Y = { hr: 0, 'sales-marketing': 10.7, security: 32.5, education: 27.8, health: 12.1, childcare: 50, 'real-estate': 38.2, sports: 50 };
  // Phones only (12/23, user): a card with more than `over` tools
  // shows the first `show`, then "Show all N tools". PC shows every tool.
  // Tool pages with the finished phone layout (12/23, user: HR first, then industry by industry)
  const M_TOOLS = ['hr-module', 'crew-os', 'sms', 'lms', 'lumina-for-kids', 'course-design', 'grading',
    'aegis', 'bigbrother', 'iceman', 'security-watchdog', 'childcare-humanoid-robotics', 'ai-human-rights-stack', 'clinicos', 'plotara',
    'primeform', 'sportsman', 'bluegen', 'picker', 'reception-24-7', 'solopilot',
    'closebird', 'homereel', 'posthub', 'zira', 'ai-crm',
    'marketpulse', 'hospitalitypulse', 'retailpulse', 'carepulse', 'edupulse', 'kinderpulse', 'estatepulse', 'buildpulse', 'logistics-crm', 'defence-crm',
    'kinetic', 'fitness-crm', 'agricore', 'autopulse', 'tessera', 'legalcrm', 'marine-crm', 'sports-crm', 'pulse-ledger', 'pulse'];
  const IND_FOLD = { over: 6, show: 4 };
  R.industries = () => {
    // Refined 2026-11-26 to match the home page: no breadcrumb (top-level page, the nav already says where you are),
    // industry photos from the home tiles, each industry's tools listed with their app icons, pastel industry chip.
    const list = S.IND_ORDER.map(id => BUSINESSES.find(b => b.id === id)).filter(Boolean).concat(BUSINESSES.filter(b => !S.IND_ORDER.includes(b.id)));
    return `
    ${S.pageHero({ title: 'Start with your industry.', sub: `Eight industries, ${TOOLS} AI tools. Each industry has its own tools, built for the way it works.` })}
    <section class="inds-sec">
      <div class="container">
        <div class="ind-big-grid">${list.map((b, i) => `
          <article class="ind-big r up" style="--rd:${(i % 2) * .06}s">
            <a class="ind-big__photo" href="${U.industry(b.id)}" tabindex="-1" aria-hidden="true"><img src="assets/industries/${b.id}.jpg" alt="" loading="lazy" width="612" height="423" style="object-position: 50% ${IND_PHOTO_Y[b.id] ?? 50}%"></a>
            <div class="ind-big__body">
              <div class="ind-big__head">
                <span class="ind-big__icon" data-ind="${b.id}">${S.I(b.icon, 20)}</span>
                <h2 class="ind-big__name"><a href="${U.industry(b.id)}">${b.name}</a></h2>
              </div>
              <p class="ind-big__desc">${b.desc}</p>
              <ul class="ind-big__tools">${b.products.map((p, n) => `
                <li${b.products.length > IND_FOLD.over && n >= IND_FOLD.show ? ' class="is-extra"' : ''}><a class="ind-big__tool" href="${U.tool(p)}"${p.external ? ' target="_blank" rel="noopener"' : ''}>
                  <span class="ind-big__tool-text"><b>${p.name}${tag(p)}</b><small>${p.summary}</small></span>
                  <span class="ind-big__tool-go${p.external ? ' is-ext' : ''}">${p.external ? EXT : ARROW}</span>
                </a></li>`).join('')}
              </ul>${b.products.length > IND_FOLD.over ? `
              <button class="ind-big__all" type="button">Show all ${b.products.length} tools ${S.I('chevron-down', 18)}</button>` : ''}
              <a class="ind-big__more" href="${U.industry(b.id)}">Explore ${b.name}</a>
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>
    ${S.ctaBand('Interested in a tool?', 'Book a walkthrough with the Formee team, or send us a question.')}`;
  };

  // Industry page tool list (2026-12-04, user): compact cards so prices are a short scroll away (Education pricing was ~3,800px down).
  // Card = app icon, name, summary, the three highlight titles with a small check (descriptions and icon tiles dropped 12/04, user: less text, bigger type, fewer icons), View button. No scene picture (the tool page has them).
  // 1 tool = one wide card (copy left, highlights right), 2 tools = two columns, 3+ = three columns.
  // Old layout (big alternating rows with a still scene, 2026-11-25 ~ 12-04) is kept in toolRowsLegacy: set IND_LAYOUT = 'rows' to restore.
  const IND_LAYOUT = 'cards';
  // Thumbnail trial (2026-12-04, user: "Education only first"): the tool's row scene, scaled down, on top of each card.
  // Add an industry id to show thumbnails there too; empty the list to turn them off.
  const IND_THUMBS = ['education', 'hr', 'security', 'sales-marketing', 'sports', 'health', 'childcare', 'real-estate'];
  // Simple card drawings (scenes.js *Mini). Tools without one fall back to their row scene, scaled down.
  // One-tool industries that keep their original row visual at full size (2026-12-04, user: the simple drawing was too plain;
  // Figma 46:72391): Childcare and Plotara. The others use the small drawings below.
  const IND_THUMB_ROW = ['childcare-humanoid-robotics', 'plotara', 'ai-human-rights-stack']; // + Health 12/07 (user: too simple)
  const IND_THUMB = { lms: 'edLmsMini', sms: 'edSmsMini', 'lumina-for-kids': 'edLuminaMini', 'course-design': 'edCourseMini', grading: 'edGradeMini', 'hr-module': 'hrModuleMini', 'crew-os': 'crewOsMini',
    'security-watchdog': 'wdMini', bigbrother: 'bbMini', aegis: 'agMini', bluegen: 'bgMini', pulse: 'pulseMini', closebird: 'cbMini', posthub: 'phbMini', homereel: 'hrlMini', 'pulse-ledger': 'pldMini', primeform: 'pfMini', sportsman: 'spMini',
    'ai-human-rights-stack': 'hrsMini', 'childcare-humanoid-robotics': 'ccMini', plotara: 'plMini', edupulse: 'epMini', kinderpulse: 'kpMini', carepulse: 'cpMini', clinicos: 'ciMini', estatepulse: 'esMini', 'sports-crm': 'scMini', 'fitness-crm': 'gyMini', kinetic: 'krMini', 'reception-24-7': 'rcMini', zira: 'zrMini', picker: 'pkMini', solopilot: 'soMini', 'ai-crm': 'crmMini', iceman: 'icMini' };
  const ED_IN_ORDER = ['health'];
  const toolCards = (b, { noThumbs = false } = {}) => {
    // 12/14 (user: the strip was hard to see): IND_ED_STYLE 'card' puts the industry's AI CRM editions in the tool grid with an
    // "AI CRM edition" tag; 'strip' = the slim edition line under the grid (crmStrip)
    const eds = IND_ED_STYLE === 'card' ? indEditions(b) : [];
    // 12/15 (user, Figma 46:72221): in Health the edition card sits in A to Z order among the tools (AI Human Rights Stack, CarePulse, ClinicOS);
    // elsewhere edition cards follow the tools
    const list = ED_IN_ORDER.includes(b.id) ? b.products.concat(eds).sort((x, y) => x.name.localeCompare(y.name, 'en', { sensitivity: 'base' })) : b.products.concat(eds);
    const n = list.length;
    const thumbs = !noThumbs && IND_THUMBS.includes(b.id);
    return `<div class="ind-tools ind-tools--${n === 1 ? 'one' : n === 2 ? 'two' : 'many'}">${list.map((p, i) => `
          <article class="ind-tool${thumbs ? ' ind-tool--thumb' : ''}${n > IND_FOLD.over && i >= IND_FOLD.show ? ' is-extra' : ''} r up" data-ind="${b.id}" style="${vars(b)};--rd:${(i % 3) * .06}s">
            ${!thumbs ? '' : IND_THUMB_ROW.includes(p.slug) && p.rowScene ? `<div class="ind-tool__thumb ind-tool__thumb--row" aria-hidden="true"><div class="scene is-active scene--still scene--free">${SCENES[p.rowScene]()}</div></div>`
              : IND_THUMB[p.slug] ? `<div class="ind-tool__thumb" aria-hidden="true">${SCENES[IND_THUMB[p.slug]]()}</div>`
              : p.rowScene ? `<div class="ind-tool__thumb" aria-hidden="true"><div class="ind-tool__stage"><div class="scene is-active scene--still scene--free">${SCENES[p.rowScene]()}</div></div></div>` : ''}
            <div class="ind-tool__copy">
              <h3 class="ind-tool__name">${p.name}${tag(p)}${eds.includes(p) ? '<span class="tag tag--crm">AI CRM edition</span>' : ''}</h3>
              <p class="ind-tool__sum">${p.summary}</p>
            </div>
            <ul class="ind-tool__list">${p.highlights.map(([t]) => `<li>${S.I('check', 16)}<b>${t}</b></li>`).join('')}</ul>
            <div class="ind-tool__btns">${p.external || p.status ? toolBtns(b, p) : `<a class="btn btn--md btn--outline" href="${U.tool(p)}"><span>View ${p.short}</span>${ARROW}</a>`}</div>
          </article>`).join('')}
        </div>${n > IND_FOLD.over ? `
        <button class="ind-tools__all" type="button">Show all ${n} tools ${S.I('chevron-down', 18)}</button>` : ''}`;
  };
  const toolRowsLegacy = b => `
        <div class="tool-rows">${b.products.map((p, i) => `
          <article class="tool-row r up${i % 2 ? ' tool-row--flip' : ''}" data-ind="${b.id}" style="${vars(b)}">
            <div class="tool-row__copy">
              <h3>${p.name}${tag(p)}</h3>
              <p>${p.desc}</p>
              <ul class="tool-row__list">${p.highlights.map(([t, d, ic]) => `<li><span class="tool-row__ico">${S.I(ic || 'sparkles', 18)}</span><b>${t}</b><span>${d}</span></li>`).join('')}</ul>
              <div class="tool-row__btns">${p.external ? toolBtns(b, p) : p.status ? toolBtns(b, p) : `<a class="btn btn--md tool-row__go" href="${U.tool(p)}"><span>View ${p.short}</span>${ARROW}</a>`}</div>
            </div>
            <div class="tool-row__visual">${p.rowScene ? `<div class="scene is-active scene--still scene--free" aria-hidden="true">${SCENES[p.rowScene]()}</div>` : scene(p)}</div>
          </article>`).join('')}
        </div>`;

  /* ---------- Industry (industry.html?id=hr) ---------- */
  R.industry = () => {
    const b = BUSINESSES.find(x => x.id === q.get('id')) || BUSINESSES[0];
    document.title = `AI tools for ${b.name} · Formee`;
    document.body.dataset.industry = b.id; // lets the CSS style one industry on its own
    const n = b.products.length;
    // Prototype only (2026-12-04, for design review): Education and HR compare three tool-list designs with a chip at the bottom right.
    // ?v=rows = original big rows, ?v=icons = cards with icons only (like Security and the other industries), ?v=thumbs (default) = cards with drawings.
    const VERS = [['rows', 'Original'], ['icons', 'Icons only'], ['thumbs', 'Icons + graphics']];
    // Switcher hidden 2026-12-04 (user chose Icons + graphics for every industry). Add ids to VER_ON to show it (and ?v=) again.
    const VER_ON = [];
    const ver = VER_ON.includes(b.id) ? (VERS.some(([k]) => k === q.get('v')) ? q.get('v') : 'thumbs') : null;
    const verSwitch = ver ? `<div class="hero-switch ind-ver" role="group" aria-label="Prototype: tool list design"><span class="hero-switch__label">Tool list</span>${VERS.map(([k, l]) => `<a href="${U.industry(b.id)}&v=${k}" aria-pressed="${k === ver}">${l}</a>`).join('')}</div>` : '';
    // Trial line (2026-12-04, after the product docs): only shared-tier tools get the 14-day trial; tools with their own plans
    // name their own trial (page.plans.trialDays: Plotara 30, Primeform 14, Lumina none), external tools (Pulse) point to their site,
    // and tools sold through the Formee team (pricing: 'contact') have no trial.
    const ownPlans = p => !p.external && p.page && p.page.plans;
    const shared = b.products.filter(p => !isContact(p) && !p.external && !ownPlans(p));
    const nContact = b.products.filter(isContact).length;
    const edsHere = IND_ED_STYLE === 'card' ? indEditions(b) : [];
    const trialLine = nContact === n && !edsHere.length ? 'Each one is planned with the Formee team for your site.' : [
      shared.length === n ? 'Each tool here is software and starts with a 14-day free trial.'
        : shared.length === 1 ? `${shared[0].name} starts with a 14-day free trial.` : shared.length ? 'Software tools start with a 14-day free trial.' : '',
      ...b.products.filter(ownPlans).map(p => `${p.name} has its own plans${p.page.plans.trialDays ? `, with a ${p.page.plans.trialDays}-day free trial` : ''}.`),
      ...b.products.filter(p => p.external).map(p => `${p.name} has its own plans on the ${p.name} site.`),
      nContact ? 'Robot and on-site services are planned with the Formee team.' : '',
      edsHere.length ? `${edList(edsHere)} ${edsHere.length > 1 ? 'have their' : 'has its'} own plans.` : ''
    ].filter(Boolean).join(' ');
    return `
    ${/* Hero buttons (2026-12-04, like the CEO's formee.com): Request a demo for this industry + See pricing (jumps to this page's pricing) */ ''}${S.pageHero({ title: b.headline, sub: b.desc, crumbs: [['Industries', U.industries], [b.name]],
      actions: `<a class="btn btn--md" href="${U.demo(b.id)}"><span>Request a demo</span></a><a class="btn btn--md btn--outline" href="#pricing"><span>See pricing</span></a>`,
      extra: `<div class="ind-hero-photo fade-in"><img src="${b.banner || `assets/industries/${b.id}.jpg`}" alt="" width="2560" height="800"></div>` })}
    <section class="section">
      <div class="container">
        ${head('', `${b.name} tools`, `${n} ${n > 1 ? 'tools' : 'tool'}${b.comingSoon ? ' today, with more on the way' : ''}${(e => e ? ` and ${e} AI CRM edition${e > 1 ? 's' : ''}` : '')(IND_ED_STYLE === 'card' ? indEditions(b).length : 0)}. ${trialLine}`)}
        ${(ver ? ver === 'rows' : IND_LAYOUT === 'rows') ? toolRowsLegacy(b) : toolCards(b, { noThumbs: ver === 'icons' })}${crmStrip(b)}
      </div>
    </section>
    ${/* Pricing on every industry page (2026-12-04, CEO likes the structure):
         - industry with a bundle (HR, Education): the bundle table above, plus own-plan tools (Lumina) as plan cards
         - every tool has its own plans (Real Estate): those plan cards
         - the rest (Security, Sales and Marketing, Health, Childcare, Sports): the pricing page's price list for this industry,
           one row per tool with its own button (shared tiers, own plans, Formee team pricing, external site) */ ''}${/* 2026-12-04: HR and Education use the dropdown too: the bundle first, then each tool (tool price + bundle line, Lumina's own plans).
         Only Real Estate (every tool on its own plans) keeps plain plan cards. */ ''}${b.products.every(ownPlans) && !indEditions(b).length
      ? b.products.filter(p => ownPlans(p) && !p.status).map(p => seeAllFoot(planTable(p, b), b)).join('')
      : indPriceList(b)}
    <section class="section ind-other">
      <div class="container">
        <div class="ind-carousel__head r up"><h2 class="tp-title">Explore other industries</h2>
          <div class="ind-carousel__nav"><button type="button" class="ind-carousel__btn" data-dir="-1" aria-label="Previous">${S.I('arrow-left', 18)}</button><button type="button" class="ind-carousel__btn" data-dir="1" aria-label="Next">${S.I('arrow-right', 18)}</button></div>
        </div>
        <div class="ind-carousel r up" id="indCarousel">${S.IND_ORDER.map(id => BUSINESSES.find(x => x.id === id)).filter(x => x && x.id !== b.id).map(x => `
          <a class="ind-slide" href="${U.industry(x.id)}">
            <span class="ind-slide__photo"><img src="assets/industries/${x.id}.jpg" alt="" loading="lazy" width="612" height="423"></span>
            <span class="ind-slide__body">
              <span class="ind-slide__head"><span class="ind-slide__icon" data-ind="${x.id}">${S.I(x.icon, 20)}</span><b>${x.name}</b></span>
              <small>${x.tagline}</small>
            </span>
          </a>`).join('')}
        </div>
      </div>
    </section>
    ${S.ctaBand(`Interested in the ${b.name} tools?`, 'Book a walkthrough with the Formee team, or send us a question.', b.id)}
    ${verSwitch}`;
  };

  /* ---------- Products ---------- */
  // Products page (2026-11-30 v2): a plain list. Industry chips filter the list; each industry is a row with its name on the left and its tools as cards.
  R.products = () => {
    // 12/10 (user): like the home explorer, AI CRM leaves the Sales and Marketing group and gets its own group with its 12 editions
    const crmTool = BUSINESSES.flatMap(b => b.products).find(p => p.slug === 'ai-crm');
    const eds = (CRM_EDITIONS || []).filter(e => e.page);
    const crmOn = !!(crmTool && eds.length);
    const sm = BUSINESSES.find(b => b.id === 'sales-marketing');
    const list = S.IND_ORDER.map(id => BUSINESSES.find(b => b.id === id)).filter(Boolean).concat(BUSINESSES.filter(b => !S.IND_ORDER.includes(b.id)))
      .map(b => crmOn ? Object.assign({}, b, { products: b.products.filter(p => p.slug !== 'ai-crm') }) : b);
    if (crmOn) list.push(Object.assign({}, sm, { id: 'ai-crm', crm: true, icon: S.TOOL_ICON['ai-crm'], name: 'AI CRM', comingSoon: false,
      tagline: 'One AI-first CRM core, with an edition for each industry.', products: eds, href: U.tool(crmTool), more: 'About AI CRM' }));
    const attrs = p => `href="${U.tool(p)}"${p.external ? ' target="_blank" rel="noopener"' : ''}`;
    return `
    ${S.pageHero({ title: 'Every tool, <br class="m-br">by industry.', sub: `${TOOLS} AI tools, grouped by the industry they are built for. Pick your industry, or open any tool to see how it works.` })}
    <section class="pl-sec">
      <div class="container">
        <div class="tool-filter pl-filter r up" id="plFilter" role="toolbar" aria-label="Filter by industry">
          <button class="tool-chip is-on" type="button" data-f="all" aria-pressed="true">All industries<span>${TOOLS}</span></button>${list.map(b => `
          <button class="tool-chip" type="button" data-f="${b.id}" aria-pressed="false">${b.name}<span>${b.products.length}</span></button>`).join('')}
        </div>
        <div class="pl-groups">${list.map(b => `
          <article class="pl-group r up" data-ind="${b.id}">
            <div class="pl-group__head">
              <span class="ind-big__icon" data-ind="${b.crm ? 'sales-marketing' : b.id}">${S.I(b.icon, 20)}</span>
              <h2 class="pl-group__name"><a href="${b.href || U.industry(b.id)}">${b.name}</a></h2>
              <p class="pl-group__desc">${b.products.length} ${b.crm ? 'editions' : b.products.length > 1 ? 'tools' : 'tool'}. ${b.tagline}</p>
              <a class="pl-group__more" href="${b.href || U.industry(b.id)}"><span>${b.more || b.name + ' overview'}</span>${ARROW}</a>
            </div>
            <div class="pl-group__tools">${b.products.map(p => `
              <a class="tool-card" ${attrs(p)} data-ind="${b.id}" style="--c1:${b.c1};--c2:${b.c2}">
                <span class="tool-card__top">${S.appIcon(p, b)}${b.crm ? `<span class="tool-card__ind">${p.ind}</span>` : ''}</span>
                <b class="tool-card__name">${p.name}${tag(p)}</b>
                <span class="tool-card__desc">${p.summary}</span>
                <span class="tool-card__go">${p.external ? 'Visit site' : b.crm ? 'View edition' : 'View tool'} ${p.external ? EXT : ARROW}</span>
              </a>`).join('')}${b.comingSoon ? `
              <a class="tool-card pl-soon" href="${U.contact(b.id)}">
                <span class="tool-card__top"><span class="pl-soon__icon">${S.I('plus', 22)}</span></span>
                <b class="tool-card__name">More tools on the way</b>
                <span class="tool-card__desc">New ${b.name} tools are coming. Tell us what your team needs.</span>
                <span class="tool-card__go">Tell us what you need ${ARROW}</span>
              </a>` : ''}
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>
    ${S.ctaBand('Not sure where to start?', 'Tell us about your organisation and the Formee team will suggest the right tools.')}`;
  };

  /* ---------- Tool (tool.html?id=hr-module) ---------- */
  // Launch updates (2026-12-02): no login yet, so a tool page can collect an email for its launch instead of Start free.
  // Now on every self-serve tool page (2026-12-02), in place of Start free. A "Get notified" button opens the email field in place. Prototype only: nothing is sent or stored.
  const NOTIFY = ['grading'];
  // Tool page hero (2026-12-04, CEO: Request a demo like his formee.com): Request a demo + See pricing for every tool.
  // The Get notified email box (notifyHTML) is no longer shown; it stays below to bring back if needed.
  // Tool page hero (2026-12-07, user): Request a demo + See pricing for every tool, same pair as the home and industry pages.
  // Add to cart sits on the plan cards instead (a plan has to be chosen anyway).
  // p.app (12/15, user, BuildPulse first): the product's own link, one Formee log in for every product. Such a tool leads with
  // Request a demo, then Try (look around without a card) or Open once the account has it as the outline button.
  // No See pricing here (12/15, user): the pricing section is just below.
  // "#" until the real link comes in. Logged out, Try opens the log in / sign up modal (account.js appTry).
  const appCta = p => { const FA = window.FAccount, nm = p.appName || p.short || p.name; // appName: when the short name alone reads wrong after Try (LegalCRM, short Legal)
    return FA && FA.owns(p.slug) ? `<a class="btn btn--md btn--outline" href="${p.app}" target="_blank" rel="noopener" data-app-try data-app="${p.app}" data-name="${nm}"><span>Open ${nm}</span>${S.I('arrow-up-right', 16)}</a>`
      : `<button class="btn btn--md btn--outline" type="button" data-app-try data-app="${p.app}" data-name="${nm}"><span>Try ${nm}</span></button>`; };
  const demoActions = (p, b) => p.app ? `
          <div class="page-hero__actions fade-in">
            <a class="btn btn--md" href="${U.demo(b.id, p.name)}"><span>Request a demo</span></a>
            ${appCta(p)}
          </div>` : `
          <div class="page-hero__actions fade-in">
            <a class="btn btn--md" href="${U.demo(b.id, p.name)}"><span>Request a demo</span></a>
            <a class="btn btn--md btn--outline" href="#pricing"><span>See pricing</span></a>
          </div>`;
  const notifyHTML = p => `
          <div class="page-hero__actions" id="notifyStart">
            <button class="btn btn--md" type="button" id="notifyOpen">${S.I('bell', 18)}<span>Get notified</span></button>
            <span class="btn btn--md notify-on" id="notifyOn" hidden>${S.I('circle-check', 18)}<span>You will be notified</span></span>
          </div>
          <form class="notify" id="notifyForm" novalidate hidden>
            <div class="notify__row">
              <label class="sr-only" for="notifyEmail">Work email</label>
              <span class="notify__field"><input id="notifyEmail" type="email" autocomplete="email" placeholder="Enter your work email"><span class="notify__check" aria-hidden="true">${S.I('check', 16)}</span></span>
              <button class="btn btn--md notify__btn" type="submit"><span>Notify me</span></button>
            </div>
            <p class="notify__error" id="notifyError" aria-live="polite"></p>
          </form>
          <p class="notify__hint" id="notifyHint" data-name="${p.name}">We will email you when ${p.name} launches.</p>`;

  // AI CRM edition -> industry whose colours its page uses (user 12/11, so the 19 edition pages are not all blue)
  const EDITION_LOOK = {
    marketpulse: 'sales-marketing', edupulse: 'education', 'marine-crm': 'sales-marketing', retailpulse: 'sales-marketing',
    carepulse: 'health', agricore: 'sales-marketing',
    kinderpulse: 'childcare', buildpulse: 'real-estate',
    estatepulse: 'real-estate', hospitalitypulse: 'real-estate',
    'sports-crm': 'sports', 'fitness-crm': 'sports', kinetic: 'sports',
    'defence-crm': 'security', autopulse: 'sales-marketing',
    legalcrm: 'hr', tessera: 'hr', 'pulse-ledger': 'hr', 'logistics-crm': 'hr'
  };

  // AI CRM "Pick your edition" (12/13): ED_LAYOUT 'list' = group chips + a two column list; 'cards' = the 12/10 card grid with the industry select.
  // Groups are by kind of business, not the hub's eight industries (that split left nine editions under "Other").
  const ED_LAYOUT = 'list';
  // Short "who it is for" line under the name when ED_DESC is false (12/13, taken from each edition's summary; falls back to e.ind)
  const ED_FOR = {
    agricore: 'Farms and agribusinesses', autopulse: 'Car sales, service and parts', buildpulse: 'Builders and trades',
    carepulse: 'Hospitals, clinics and allied health', 'defence-crm': 'Defence contractors', edupulse: 'Student recruitment for colleges',
    estatepulse: 'Australian real estate agencies', hospitalitypulse: 'Hotels, restaurants, venues and tours', kinderpulse: 'Childcare centres',
    kinetic: 'Courts, trails, parks and activities', legalcrm: 'Malaysian law firms', 'logistics-crm': 'Forwarders, carriers and 3PLs',
    'marine-crm': 'Marinas, charters and dive centres', marketpulse: 'Small marketing and sales teams', 'pulse-ledger': 'Accounting with a built-in CRM',
    retailpulse: 'Retailers, in store and online', 'sports-crm': 'Clubs, academies and leagues', tessera: 'IT service providers (MSPs)',
    'fitness-crm': 'Gyms, trainers and studios'
  };
  const ED_DESC = false; // 12/13: list without the one-line descriptions (name + industry only, three columns); true = two columns with descriptions
  const ED_GROUPS = [
    ['Health and care', ['carepulse', 'kinderpulse', 'fitness-crm']],
    ['Education', ['edupulse']],
    ['Property', ['estatepulse', 'buildpulse']],
    ['Hospitality and retail', ['hospitalitypulse', 'retailpulse']],
    ['Sport and leisure', ['sports-crm', 'kinetic', 'marine-crm']],
    ['Services', ['legalcrm', 'pulse-ledger', 'tessera', 'marketpulse']],
    ['Industry', ['logistics-crm', 'agricore', 'autopulse', 'defence-crm']]
  ];
  const edGroup = slug => (ED_GROUPS.find(g => g[1].includes(slug)) || ['Other'])[0];

  // One edition as a row: icon, name, who it is for. fold = waits behind "Show all"
  const edItem = (e, fold) => `<li data-g="${edGroup(e.slug)}"${fold ? ' data-fold hidden' : ''}><a class="ed-row" href="${e.page ? U.tool(e) : U.demo('sales-marketing', e.name)}">
            <span class="ed-row__ico">${S.I(e.icon, 24)}</span>
            <span class="ed-row__txt"><b>${e.name}</b><small>${ED_DESC ? e.ind : (ED_FOR[e.slug] || e.ind)}</small>${ED_DESC ? `<span>${e.summary}</span>` : ''}</span>
            <span class="ed-row__go" aria-hidden="true">${ARROW}</span>
          </a></li>`;

  R.tool = () => {
    /* Tool page template (2026-11-26). Every tool page follows the same frame; content comes from p.page in data.js.
       Sections, in order (each only if the tool has content for it):
       hero · journey (type 'flow' = ordered steps on a line with product-menu chips, type 'modules' = what's inside, unordered, steps are [title, text]) · feature rows (text + visual) · AI · extra (audience-specific) ·
       pricing summary · FAQ · more tools in the industry · closing call to action.
       Visuals that are not designed yet are grey placeholders labelled with what goes there.
       Tools without p.page fall back to their highlights. Generic filler (how-it-works steps, generic FAQ) was removed. */
    let [b, p] = findTool(q.get('id'));
    if (!p) [b, p] = [BUSINESSES[0], BUSINESSES[0].products[0]];
    document.title = `${p.name} · Formee`;
    if (M_TOOLS.includes(p.slug)) document.body.dataset.mtool = ''; // phone layout done for this tool (mobile.css)
    document.body.dataset.tool = p.slug; // per-tool CSS hooks (12/09: 17px text on the new tool pages)
    const pg = p.page || {};
    const bd = bundleFor(b.id);
    const inBundle = bd && bd.tools.includes(p.slug);
    const crmParent = p.parent ? b.products.find(x => x.slug === p.parent) : null; // AI CRM edition pages (12/09)
    // Edition colours (user 12/11): every edition page used the Sales and Marketing blue, so each edition now borrows the colour
    // pair and data-ind hooks of one of the eight industries (closest match; editions with no industry of their own are grouped).
    // Only the accent changes (--c1/--c2, icon and film colours); links, links in the crumbs and the More list still use b.
    const lookOf = slug => BUSINESSES.find(x => x.id === EDITION_LOOK[slug]) || b;
    const cb = crmParent ? lookOf(p.slug) : b;
    const others = crmParent ? CRM_EDITIONS.filter(x => x !== p && x.page).sort((x, y) => x.name.localeCompare(y.name)) : b.products.filter(x => x !== p); // 12/10: editions in A to Z order
    // Phones (12/29, user: pages too long): over 6 tools shows 4, editions of the same kind first. PC shows every one.
    const near = crmParent ? [...others].sort((x, y) => (edGroup(y.slug) === edGroup(p.slug)) - (edGroup(x.slug) === edGroup(p.slug))) : others;
    const shown = others.length > IND_FOLD.over ? near.slice(0, crmParent ? 6 : IND_FOLD.show) : others;
    const ph = (label, cls = '') => `<div class="ph-visual ${cls}" role="img" aria-label="${label} (placeholder)">${S.I('image', 20)}<span>${label}</span></div>`;
    const iconItems = items => items.map(([ic, t, d], i) => `
          <article class="tp-item r up" style="--rd:${i * .06}s"><span class="tool-row__ico">${S.I(ic, 18)}</span><h3>${t}</h3><p>${d}</p></article>`).join('');
    const features = pg.features || (p.brings || p.highlights).map(([t, d, ic]) => ({ title: t, text: d, points: [], icon: p.brings && ic }));
    const isScene = v => !!(v && v.startsWith('scene:') && SCENES[v.slice(6)]);
    // Real product screens (2026-11-28): visual "shot:<path>" shows a capture from the product's own build, peeking out of the stage.
    const isShot = v => !!(v && v.startsWith('shot:'));
    // f.fit: app screens (tablet, phone) are shown whole and centred instead of peeking out.
    const shot = (src, alt, fit) => `<div class="tp-row__stage tp-row__stage--shot${fit ? ' tp-row__stage--fit' : ''}" style="${vars(cb)}"><img src="${src}" alt="${alt}" loading="lazy"></div>`;
    const minPrice = Math.min(...paid.map(t => toolPrice(p, t, 'm')));
    // Sections are built first, then placed in pg.order (2026-11-28): tool pages may order them differently per product.
    // Default order = the HR Module page. Unknown or empty keys are skipped; hero, More for <industry> and the CTA stay fixed.
    // Semester timeline (LMS, 2026-11-30): rows are the parts of the tool, columns are the weeks; bars show when each part is in use.
    // steps: { t, d, who, bars: [[firstCol, lastCol, label?]], live: true for a bar that runs all semester }
    const semester = j => {
      const n = j.cols.length;
      const wk = c => /^\d+$/.test(c) ? `Week ${c}` : c, weeks = (a, z) => a === z ? wk(j.cols[a]) : /^\d+$/.test(j.cols[a]) && /^\d+$/.test(j.cols[z]) ? `Weeks ${j.cols[a]} to ${j.cols[z]}` : `${wk(j.cols[a])} to ${wk(j.cols[z]).toLowerCase()}`; // phones: mobile.css shows data-t
      return `
        <div class="sem r up m-hide" style="--tpl:minmax(0, 1.8fr) repeat(${n - 2}, minmax(0, 1fr)) minmax(0, 1.8fr);${vars(cb)}">
          <div class="sem__row sem__row--head"><span></span><div class="sem__track">${j.cols.map((c, i) => `<span class="sem__col${j.teach && i >= j.teach[0] && i <= j.teach[1] ? ' is-teach' : ' is-edge'}">${c}</span>`).join('')}</div></div>
          ${j.teach ? `<div class="sem__row sem__row--band"><span></span><div class="sem__track"><span class="sem__band" style="grid-column:${j.teach[0] + 1} / ${j.teach[1] + 2}">Teaching weeks</span></div></div>` : ''}
          ${j.steps.map(st => `
          <div class="sem__row">
            <div class="sem__label"><h3>${st.t}</h3><p>${st.d}</p><span class="sem__who">${S.I('users', 14)}${st.who}</span></div>
            <div class="sem__track">${j.cols.map((_, i) => `<i class="sem__grid${i === 0 || i === n - 1 ? ' is-edge' : ''}" style="grid-column:${i + 1}"></i>`).join('')}${st.bars.map(([a, z, l]) => `<span class="sem__bar${st.live ? ' sem__bar--live' : ''}" data-t="${weeks(a, z)}" style="grid-column:${a + 1} / ${z + 2}">${l ? `<span>${l}</span>` : ''}</span>`).join('')}</div>
          </div>`).join('')}
        </div>`;
    };
    // Product films (12/15, user): real films replace the 'coming soon' placeholder; files in assets/films/<slug>.mp4 + -poster.jpg
    const FILMS = { hospitalitypulse: 'assets/films/hospitalitypulse', zira: 'assets/films/zira', closebird: 'assets/films/closebird', posthub: 'assets/films/posthub', homereel: 'assets/films/homereel', retailpulse: 'assets/films/retailpulse', autopulse: 'assets/films/autopulse', buildpulse: 'assets/films/buildpulse', carepulse: 'assets/films/carepulse', 'defence-crm': 'assets/films/defence-crm', edupulse: 'assets/films/edupulse', estatepulse: 'assets/films/estatepulse', kinderpulse: 'assets/films/kinderpulse', kinetic: 'assets/films/kinetic', 'hr-module': 'assets/films/hr-module', 'crew-os': 'assets/films/crew-os', lms: 'assets/films/lms', sms: 'assets/films/sms', 'lumina-for-kids': 'assets/films/lumina-for-kids', aegis: 'assets/films/aegis', bigbrother: 'assets/films/bigbrother', iceman: 'assets/films/iceman', 'security-watchdog': 'assets/films/security-watchdog', 'ai-human-rights-stack': 'assets/films/ai-human-rights-stack', primeform: 'assets/films/primeform', bluegen: 'assets/films/bluegen', agricore: 'assets/films/agricore', legalcrm: 'assets/films/legalcrm', 'logistics-crm': 'assets/films/logistics-crm', 'marine-crm': 'assets/films/marine-crm', marketpulse: 'assets/films/marketpulse', 'pulse-ledger': 'assets/films/pulse-ledger', 'sports-crm': 'assets/films/sports-crm', tessera: 'assets/films/tessera', 'fitness-crm': 'assets/films/fitness-crm' };
    // Hero frame (2026-11-30): every tool shows a 'Product film coming soon' placeholder until real product films exist.
    // A dimmed dashboard sketch in the industry colour sits behind the badge. The old hero scene/shot data stays in data.js for later.
    const filmSoon = `
          <div class="tp-film" aria-hidden="true">
            <div class="tp-film__side"><i class="is-accent"></i><i></i><i></i><i></i><i></i></div>
            <div class="tp-film__main"><div class="tp-film__cards"><i></i><i></i><i></i></div><div class="tp-film__chart"><i></i><i></i><i></i><i></i><i></i></div></div>
          </div>
          <span class="tp-film__badge"><span class="tp-film__play">${S.I('play', 22)}</span>Product film coming soon</span>`;
    // One record (SMS, 2026-11-30 v2): a single student record whose sections are filled stage by stage, each by its own team.
    // j.base = record title, j.sub = record subtitle; steps: { t, d, who, fields: [[label, value], ...] }
    const record = j => `
        <div class="rec r up m-hide" style="--n:${j.steps.length};${vars(cb)}">
          <div class="rec__top"><b>${j.base}</b>${j.sub ? `<small>${j.sub}</small>` : ''}</div>
          <ol class="rec__cols">${j.steps.map(st => `
            <li class="rec__col">
              <span class="rec__dot" aria-hidden="true"></span>
              <h3>${st.t}</h3>
              <span class="sem__who">${S.I('users', 14)}${st.who}</span>
              <p>${st.d}</p>
              <dl class="rec__fields">${st.fields.map(([l, v]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>
            </li>`).join('')}
          </ol>
        </div>`;
    // Automation log (AI section type 'feed'): what runs on its own, as dated log lines instead of icon cards.
    const feed = a => `
        <div class="feed r up" style="${vars(cb)}">${a.items.map(([when, t, d, tagTxt, ic]) => `
          <div class="feed__row"><span class="feed__when"><span class="feed__ico">${S.I(ic || 'clock', 20)}</span>${when}</span><div class="feed__body"><b>${t}</b><p>${d}</p></div><span class="feed__tag">${tagTxt}</span></div>`).join('')}
        </div>`;
    // Two lanes (Lumina, 2026-11-30): who does each step. lanes: [[name, sub, icon]]; steps: { t, d, lane }
    const lanes = j => `
        <div class="lanes r up m-hide" style="--n:${j.steps.length};${vars(cb)}">${j.lanes.map(([nm, sub, ic], li) => `
          <div class="lanes__row lanes__row--${li}">
            <div class="lanes__name"><span class="lanes__ico">${S.I(ic, 20)}</span><span><b>${nm}</b><small>${sub}</small></span></div>
            <div class="lanes__track">${j.steps.map((st, i) => st.lane === li ? `
              <div class="lanes__step" style="grid-column:${i + 1}"><b>${st.t}</b><p>${st.d}</p></div>` : '').join('')}
            </div>
          </div>`).join('')}
        </div>`;
    // Answer anatomy (AI section type 'specimen'): one real-looking question and answer, with what keeps it safe pinned around it.
    // Optional (12/10, PostHub): label, icon, check, checkIcon, ai, bookIcon; defaults keep the Lumina wording.
    const specimen = a => `
        <div class="spec r up" style="${vars(cb)}">
          <ul class="spec__notes spec__notes--l">${a.notes.slice(0, 3).map(([ic, t, d]) => `<li><span class="spec__ico">${S.I(ic, 18)}</span><span><b>${t}</b><small>${d}</small></span></li>`).join('')}</ul>
          <div class="spec__chat">
            <div class="spec__head"><span class="spec__lumi">${S.I(a.icon || 'sparkles', 16)}</span><span><b>${a.label || 'Ask Lumi'}</b><small>${a.who}</small></span></div>
            <p class="spec__q">${a.q}</p>
            <span class="spec__check">${S.I(a.checkIcon || 'shield-check', 14)}${a.check || 'Checked'}</span>
            <p class="spec__a"><span class="spec__ai">${a.ai || 'AI'}</span>${a.a}</p>
            ${a.book ? `<span class="spec__book">${S.I(a.bookIcon || 'book-open', 14)}${a.book}</span>` : ''}
          </div>
          <ul class="spec__notes spec__notes--r">${a.notes.slice(3).map(([ic, t, d]) => `<li><span class="spec__ico">${S.I(ic, 18)}</span><span><b>${t}</b><small>${d}</small></span></li>`).join('')}</ul>
        </div>`;
    // Zones (BigBrother, 2026-11-30): where each step happens, with what crosses between zones written on the arrow.
    // zones: [{ t, sub, icon, steps: [[t, d]] }], links: [label between zone 1 and 2, label between 2 and 3]
    // Phones (12/29, Picker, BigBrother): the three places on one line, with what passes between them. j.split: the last line splits in three (one order per supplier).
    // Tap a place to read its steps in the card below.
    const zonesRoute = j => `
        <div class="mrt m-only r up" style="${vars(cb)};--at:0;--names:${j.zones.some(z => z.t.length > 9) ? 2 : 1}">
          <div class="mrt__line">${j.zones.map((z, i) => `${i ? `
            <span class="mrt__link"><small>${j.links[i - 1]}</small><svg viewBox="0 0 96 24" preserveAspectRatio="none" aria-hidden="true"><path d="${j.split && i === j.zones.length - 1 ? 'M4 12H92M4 12H40C56 12 52 3 68 3H92M40 12C56 12 52 21 68 21H92' : 'M4 12H92'}"/></svg></span>` : ''}
            <button class="${i ? '' : 'is-on'}" type="button" data-stop="${i}" aria-pressed="${!i}"><i>${S.I(z.icon, 22)}</i><span>${z.t}</span></button>`).join('')}
          </div>
          <div class="mrt__card">${j.zones.map((z, i) => `
            <div class="${i ? '' : 'is-on'}" data-steps="${i}"><p>${z.sub}</p><dl>${z.steps.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>`).join('')}
          </div>
        </div>`;
    // Logistics CRM (12/29, user: too long): the three places on one line, and what is handed over between them in blue
    const zonesLine = j => mBox('mlane mlane--stay mlane--hand', `<ol>${j.zones.map((z, i) => `${i ? `<li class="is-link"><i>${S.I('check', 14)}</i><div><em>${j.links[i - 1]}</em></div></li>` : ''}<li><i>${S.I(z.icon, 20)}</i><div><b>${z.t}</b><p>${z.steps.map(s => s[0]).join(', ')}</p></div></li>`).join('')}</ol>`);
    const zones = j => `
        <div class="zones${j.phone ? ' m-hide' : ''} r up" style="${vars(cb)}">${j.zones.map((z, i) => `
          ${i ? `<div class="zones__link"><span>${S.I('arrow-right', 18)}</span><small>${j.links[i - 1]}</small></div>` : ''}
          <div class="zones__zone zones__zone--${i}">
            <div class="zones__head"><span class="zones__ico">${S.I(z.icon, 20)}</span><span><b>${z.t}</b><small>${z.sub}</small></span></div>
            <ol class="zones__steps">${z.steps.map(([t, d]) => `<li><b>${t}</b><p>${d}</p></li>`).join('')}</ol>
          </div>`).join('')}
        </div>${j.phone === 'route' ? zonesRoute(j) : j.phone === 'line' ? zonesLine(j) : ''}`;
    // 12/10 (CarePulse): rules beside a site settings panel; the rows the rules lock carry the rule number. panel.rows: [label, sub, 'on' | 'off' | 'sign' | 'lock', rule number or 0]
    const locks = pr => `
        <div class="lk r up" style="${vars(cb)}">
          <ol class="lk__rules">${pr.items.map(([ic, t, d], i) => `<li><span class="lk__n">${i + 1}</span><span><b>${t}</b><p>${d}</p></span></li>`).join('')}</ol>
          <div class="lk__panel">
            <div class="lk__head"><b>${pr.panel.title}</b><small>${pr.panel.sub}</small></div>
            ${pr.panel.rows.map(([t, sub, st, n]) => `<div class="lk__row is-${st}">${n ? `<span class="lk__n lk__n--sm">${n}</span>` : '<i></i>'}<span><b>${t}</b><small>${sub}</small></span><span class="lk__ctl">${st === 'lock' ? `${S.I('lock', 14)}Locked on` : st === 'sign' ? `${S.I(pr.panel.signIcon || 'stethoscope', 14)}${pr.panel.signLabel || 'Sign-off'}` : ''}<span class="lk__sw"></span></span></div>`).join('')}
          </div>
        </div>`;
    // 12/10 (CarePulse): which features each kind of service starts with. cols: [[icon, name]]; rows: [label, [0 | 1 per col]]
    const presets = ex => `
        <div class="pz r up" style="--n:${ex.cols.length};${vars(cb)}">
          <div class="pz__row pz__row--head"><span>Preset</span>${ex.cols.map(([ic, t]) => `<span><span class="pz__ico">${S.I(ic, 20)}</span>${t}</span>`).join('')}</div>
          ${ex.rows.map(([t, on]) => `<div class="pz__row"><span>${t}</span>${on.map(v => `<span class="pz__cell is-${v ? 'on' : 'off'}">${v ? S.I('circle-check', 20) : '<i></i>'}</span>`).join('')}</div>`).join('')}
          ${ex.foot ? `<p class="pz__foot">${S.I('lock', 14)}${ex.foot}</p>` : ''}
        </div>`;
    // 12/10 (HospitalityPulse): one guest chat; replies that a rule shapes carry its number, the rules are listed beside it. msgs: [who 'guest' | 'ai' | 'sys', text, rule, chip]
    const chatRules = pr => `
        <div class="gc r up" style="${vars(cb)}">
          <div class="gc__chat">
            <div class="gc__head"><span class="gc__av">${S.I('sparkles', 16)}</span><span><b>${pr.head[0]}</b><small>${pr.head[1]}</small></span></div>
            ${pr.msgs.map(([w, t, n, chip]) => `<div class="gc__msg gc__msg--${w}">${n ? `<span class="lk__n lk__n--sm">${n}</span>` : ''}<p>${w === 'sys' ? S.I('mail', 14) : ''}${t}${chip ? `<span class="gc__chip">${chip === 'Pay deposit' ? S.I('credit-card', 14) : S.I('lock', 12)}${chip}</span>` : ''}</p></div>`).join('')}
          </div>
          <ol class="lk__rules gc__rules">${pr.items.map(([ic, t, d], i) => `<li><span class="lk__n">${i + 1}</span><span><b>${t}</b><p>${d}</p></span></li>`).join('')}</ol>
        </div>`;
    // 12/10 (HospitalityPulse): each team's first screen. items: [icon, title, text, [[icon, line, status]]]
    const teams = ex => `
        <div class="tm" style="${vars(cb)}">${ex.items.map(([ic, t, d, rows], i) => `
          <article class="tm__card r up" style="--rd:${i * .06}s">
            <div class="tm__screen"><span class="tm__label">${S.I(ic, 14)}Today</span>${rows.map(([ri, l, st]) => `<div class="tm__line"><span class="tm__ico">${S.I(ri, 16)}</span><span>${l}</span><em>${st}</em></div>`).join('')}</div>
            <h3>${t}</h3><p>${d}</p>
          </article>`).join('')}
        </div>`;
    // Mini visuals (AI section type 'minis'): bento cards whose top is a small drawing instead of an icon. items: [title, text, scene]
    const minis = a => `
        <div class="minis" style="${vars(cb)}">${a.items.map(([t, d, sc], i) => `
          <article class="mini r up" style="--rd:${i * .06}s">
            <div class="mini__art"><div class="scene is-active scene--still scene--free" aria-hidden="true">${SCENES[sc] ? SCENES[sc]() : ''}</div></div>
            <h3>${t}</h3><p>${d}</p>
          </article>`).join('')}
        </div>`;
    // Gates (AI Human Rights Stack, 2026-12-01 v2): the same four checks as columns, and two real requests as rows; one passes every check and reaches staff, the other stops at the first failed check.
    // j.cols: [[icon, label]]; j.cases: [{ ask, sub, checks: [[state 'ok' | 'no' | 'skip', text]], out: [tone 'ok' | 'no', title, text] }]; j.foot
    const gates = j => `
        <div class="gates r up" style="--n:${j.cols.length};${vars(cb)}">
          <div class="gates__head"><span>${j.askLabel || 'AI wants to'}</span>${j.cols.map(([ic, t]) => `<span>${S.I(ic, 16)}${t}</span>`).join('')}<span>Result</span></div>
          <div class="gates__rail">${j.cases.map(c => `<div class="gates__case gates__case--${c.out[0]}">
            <div class="gates__ask" data-l="${j.askLabel || 'AI wants to'}">${S.I(p.slug === 'ai-human-rights-stack' ? 'bot' : 'sparkles', 16)}<span><b>${c.ask}</b><small>${c.sub}</small></span></div>
            ${c.checks.map(([st, t], ci) => `<div class="gates__chk is-${st}" data-l="${j.cols[ci][1]}">${st === 'ok' ? S.I('circle-check', 18) : st === 'no' ? S.I('circle-x', 18) : '<i></i>'}<span>${t}</span></div>`).join('')}
            <div class="gates__out" data-l="Result">${S.I(c.out[0] === 'ok' ? 'arrow-right' : 'octagon-x', 18)}<span><b>${c.out[1]}</b><small>${c.out[2]}</small></span></div>
          </div>`).join('')}</div>
          ${j.foot ? `<p class="gates__foot">${S.I('file-check', 16)}${j.foot}</p>` : ''}
        </div>`;
    // Sign-off steps (Childcare robotics, 2026-12-01): each rollout step is a short checklist, with who signs it off. steps: { t, d, checks: [], who }
    // baton (AutoPulse, 12/10): one sale, two lanes. Agents draft each step (dashed), a named person approves it (solid). One short line each.
    const baton = j => `
        <div class="bat r up m-hide" style="--n:${j.steps.length}">
          <span class="bat__lane bat__lane--top">${S.I('sparkles', 16)}${j.lanes[0]}</span>
          ${j.steps.map((st, i) => `<div class="bat__stage" style="grid-column:${i + 2};--i:${i}"><span class="bat__ico">${S.I(st.icon, 20)}</span><b>${st.t}</b></div>`).join('')}
          ${j.steps.map((st, i) => `<div class="bat__draft" data-l="${j.lanes[0]}" style="grid-column:${i + 2};--i:${i}">${S.I('pen-line', 14)}<span>${st.draft}</span></div>`).join('')}
          <span class="bat__lane bat__lane--bot">${S.I('user-check', 16)}${j.lanes[1]}</span>
          ${j.steps.map((st, i) => `<div class="bat__ok" data-l="${j.lanes[1]}" style="grid-column:${i + 2};--i:${i}"><span class="bat__who"><i>${st.who.split(' ').map(w => w[0].toUpperCase()).join('')}</i>${st.who}</span><span class="bat__check">${S.I('circle-check', 16)}${st.ok}</span></div>`).join('')}
        </div>`;
    // baton v2 (AutoPulse 12/16, user: graphic looked thin next to other tools): one column per step with the industry gradient
    // icon, the agent's draft as a small card with a preview (st.prev: [[icon, text]]), an arrow down, then who approves it.
    // Used when j.look === 'cards'; LegalCRM keeps the two-lane baton above.
    const ini = w => w.split(' ').map(x => x[0].toUpperCase()).join('').slice(0, 2);
    const baton2 = j => `
        <ol class="bt2 r up m-hide" style="--n:${j.steps.length};${vars(cb)}">${j.steps.map((st, i) => `
          <li class="bt2__col">
            <div class="bt2__head"><span class="bt2__ico">${S.I(st.icon, 22)}</span><span class="bt2__num">Step ${i + 1}</span></div>
            <h3>${st.t}</h3>
            <div class="bt2__draft">
              <span class="bt2__tag">${S.I('sparkles', 14)}${j.lanes[0]}</span>
              <b>${st.draft}</b>
              ${st.prev ? `<ul class="bt2__prev">${st.prev.map(([ic, t]) => `<li>${S.I(ic, 14)}<span>${t}</span></li>`).join('')}</ul>` : ''}
            </div>
            <span class="bt2__down" aria-hidden="true">${S.I('arrow-down', 14)}</span>
            <div class="bt2__ok">
              <span class="bt2__who"><i>${ini(st.who)}</i><span><small>${j.lanes[1]}</small><b>${st.who}</b></span></span>
              <span class="bt2__check">${S.I('circle-check', 16)}${st.ok}</span>
            </div>
            ${i < j.steps.length - 1 ? `<span class="bt2__next" aria-hidden="true">${S.I('arrow-right', 16)}</span>` : ''}
          </li>`).join('')}
        </ol>`;
    // rail (Defence 12/13): big numbered step heads joined by a line, then a card with the AI draft, one line and who signs off
    const signoffRail = j => `
        <ol class="signoff signoff--rail r up" style="--n:${j.steps.length};${vars(cb)}">${j.steps.map((st, i) => `
          <li class="signoff__step">
            <div class="signoff__head"><span class="signoff__no">${i + 1}</span><h3>${st.t}</h3></div>
            <div class="signoff__card">${st.mini && SCENES[st.mini] ? `<div class="signoff__art" aria-hidden="true">${SCENES[st.mini]()}</div>` : ''}<p>${st.d}</p>
              <span class="signoff__who signoff__who--rail"><i>${st.who.split(' ').map(w => w[0].toUpperCase()).join('').slice(0, 2)}</i><span><b>${st.who}</b> signs off</span>${S.I('circle-check', 16)}</span></div></li>`).join('')}
        </ol>`;
    const signoff = j => j.rail ? signoffRail(j) : `
        <ol class="signoff r up m-hide" style="--n:${j.steps.length};${vars(cb)}">${j.steps.map((st, i) => `
          <li class="signoff__step${st.mini ? ' has-art' : ''}">${st.mini && SCENES[st.mini] ? `<div class="signoff__art" aria-hidden="true">${SCENES[st.mini]()}</div>` : ''}<span class="signoff__num">Step ${i + 1}</span><h3>${st.t}</h3><p>${st.d}</p>
            <ul class="signoff__list">${st.checks.map(c => `<li>${S.I('circle-check', 16)}${c}</li>`).join('')}</ul>
            ${st.mini ? `<span class="signoff__who signoff__who--sig"><i>${st.who.split(' ').map(w => w[0].toUpperCase()).join('').slice(0, 2)}</i><span><small>Signed off by</small><b>${st.who}</b></span><em>${S.I('check', 12)}Signed</em></span>` : `<span class="signoff__who">Signed off by <b>${st.who}</b></span>`}</li>`).join('')}
        </ol>`;
    // Day timeline (AI section type 'day', Childcare robotics): one day on a shared clock. tracks: { name, sub, icon, items: [[from, to, label, sub, kind]] }, notes: [[icon, title, text]]
    const day = a => {
      const clock = x => { const h = Math.round(x * 2) / 2, m = h % 1 * 60, H = Math.floor(h); return `${H > 12 ? H - 12 : H}${m ? ':' + String(m).padStart(2, '0') : ''} ${H >= 12 ? 'pm' : 'am'}`; }; // phones: mobile.css shows data-t; to the half hour, since bar ends are only drawn positions
      const span = a.end - a.start; const pos = h => `${((h - a.start) / span * 100).toFixed(2)}%`;
      const hrs = []; for (let h = a.start; h <= a.end; h += 2) hrs.push(h);
      return `
        ${a.phone === 'sync' ? mDay(a) : a.phone === 'agents' ? mAgents(a) : a.phone === 'moments' ? mMoments(a) : ''}<div class="day r up${a.phone ? ' m-hide' : ''}" style="${vars(cb)}">
          <div class="day__hours"><i></i><div>${hrs.map(h => `<span style="left:${pos(h)}">${h > 12 ? h - 12 : h} ${h >= 12 ? 'pm' : 'am'}</span>`).join('')}</div></div>
          ${a.tracks.map(t => `<div class="day__track"><div class="day__name"><span class="day__ico">${S.I(t.icon, 18)}</span><span><b>${t.name}</b><small>${t.sub}</small></span></div>
            <div class="day__lane">${t.items.map(([f, to, l, sub, k]) => `<span class="day__item is-${k}" data-t="${clock(f)} to ${clock(to)}" style="left:${pos(f)};width:calc(${pos(to)} - ${pos(f)} - 4px)">${l}${sub ? `<small>${sub}</small>` : ''}</span>`).join('')}</div></div>`).join('')}
        </div>
        ${a.notes ? `<div class="day__notes r up" style="--n:${a.notes.length}">${a.notes.map(([ic, t, d]) => `<p class="day__note">${S.I(ic, 18)}<span><b>${t}</b>${d}</span></p>`).join('')}</div>` : ''}`;
    };
    // Stages (Plotara, 2026-12-01): one address through each stage, with what you get at each step. steps: { t, d, out, outSub }
    const stages = j => `
        <ol class="stages r up" style="--n:${j.steps.length};${vars(cb)}">${j.steps.map((st, i) => `
          <li class="stages__step${st.mini ? ' has-art' : ''}">${st.mini && SCENES[st.mini] ? `<div class="stages__art" aria-hidden="true">${SCENES[st.mini]()}</div>` : ''}<span class="stages__num">${String(i + 1).padStart(2, '0')}</span><h3>${st.t}</h3><p>${st.d}</p>
            <span class="stages__out"><b>${st.out}</b><small>${st.outSub}</small></span></li>`).join('')}
        </ol>`;
    // Ask (AI section type, Primeform 2026-12-01): one real coach question with a sourced answer, and the other AI helpers listed beside it.
    // a.who, a.q, a.a, a.sources: [], a.side: [[icon, title, text]]; optional a.dropped: [citation, label] = an unverified citation shown struck out (LegalCRM 12/10)
    const ask = a => `
        <div class="ask r up" style="${vars(cb)}">
          <div class="ask__chat">
            <div class="ask__head"><span class="ask__ico">${S.I('sparkles', 18)}</span><span><b>${a.label}</b><small>${a.who}</small></span></div>
            <p class="ask__q">${a.q}</p>
            <p class="ask__a">${a.a}</p>
            <div class="ask__src">${a.sources.map(x => `<span>${S.I('file-text', 12)}${x}</span>`).join('')}${a.dropped ? `<span class="ask__drop">${S.I('circle-x', 12)}<s>${a.dropped[0]}</s><em>${a.dropped[1]}</em></span>` : ''}</div>
          </div>
          <ul class="ask__side">${a.side.map(([ic, t, d]) => `<li><span class="ask__ico">${S.I(ic, 18)}</span><span><b>${t}</b><p>${d}</p></span></li>`).join('')}</ul>
        </div>`;
    // Modes (Watchdog, 2026-11-30): set-up, then shadow mode, then enforce mode, with the switch between the two drawn on the track.
    // segments: [{ t, sub, tone: 'base' | 'shadow' | 'live', steps: [[t, d]] }], switchAt: index of the segment the switch sits before, switchLabel
    const modes = j => `
        <div class="modes r up m-hide" style="${vars(cb)}">${j.segments.map((sg, i) => `
          ${i === j.switchAt ? `<div class="modes__switch"><span class="modes__toggle"><i></i></span><small>${j.switchLabel}</small></div>` : ''}
          <div class="modes__seg modes__seg--${sg.tone}" style="--k:${sg.steps.length}">
            <div class="modes__band"><b>${sg.t}</b><small>${sg.sub}</small></div>
            <ol class="modes__steps">${sg.steps.map(([t, d]) => `<li><b>${t}</b><p>${d}</p></li>`).join('')}</ol>
          </div>`).join('')}
        </div>`;
    // Gated phases (Course Design, 2026-12-02 v3): four short cards in a row, with an approval lock sitting between each pair.
    // Each card: icon, phase number, name, one line, and how many documents AI drafts there. steps: { t, d, icon, items: [] }
    const phases = j => `
        <ol class="phz${j.numbered ? ' phz--numbered' : ''} r up" style="--n:${j.steps.length};${vars(cb)}">${j.steps.map((st, i) => `
          <li class="phz__card">
            <div class="phz__top">${j.numbered ? `<span class="phz__big">${String(i + 1).padStart(2, '0')}</span><span class="phz__ico">${S.I(st.icon || 'file-text', 22)}</span>` : `<span class="phz__ico">${S.I(st.icon || 'file-text', 22)}</span><span class="phz__num">Phase ${i + 1}</span>`}</div>
            <h3>${st.t}</h3>
            <p>${st.d}</p>
            <span class="phz__count">${S.I('sparkles', 14)}${st.items.length} drafts</span>
            ${i < j.steps.length - 1 && !j.numbered ? `<span class="phz__gate" aria-label="Approval opens the next phase">${S.I('lock-open', 16)}</span>` : ''}
          </li>`).join('')}
        </ol>`;
    // Org chart (Crew OS, 2026-12-02): the owner's one-line description on the left, the AI team it becomes on the right.
    // j.prompt, j.lead: [title, sub], j.roles: [[icon, title, status, tone]], j.note
    const orgchart = j => `
        <div class="oc r up" style="${vars(cb)}">
          <div class="oc__prompt"><span class="oc__label">${S.I('pencil', 14)}Your description</span><p>${j.prompt}</p></div>
          <span class="oc__arrow">${S.I('arrow-right', 20)}</span>
          <div class="oc__tree">
            <div class="oc__you"><span class="ui-avatar ui-avatar--blue">You</span><span><b>Owner</b><small>Gets the daily summary and every exception</small></span></div>
            <div class="oc__lead"><span class="oc__ico">${S.I('layers', 18)}</span><span><b>${j.lead[0]}</b><small>${j.lead[1]}</small></span></div>
            <div class="oc__roles">${j.roles.map(([ic, t, st, k]) => `
              <div class="oc__role"><span class="oc__ico oc__ico--sm">${S.I(ic, 16)}</span><b>${t}</b><span class="ui-chip ui-chip--${k}">${st}</span></div>`).join('')}
            </div>
            ${j.note ? `<small class="oc__note">${j.note}</small>` : ''}
          </div>
        </div>`;
    // Close (Pulse Ledger, 12/10): one month-end close on a strip of days. Each step is a row; its bar lands on the days it happens
    // (AI-prepared bars tinted with a sparkle, steps a person does alone in dark), and the last column says who approves it.
    // A dashed line marks the end of the period. j.days: [labels]; j.months: [[label, first column]]; j.periodEnd: last column of
    // the period; j.steps: [{ t, d, icon, from, to, bar, ai, who: [initials, role, action] }] (columns from 1)
    const close = j => {
      // Phones: the steps are a list, so each bar carries its dates (data-t) and "Period ends" is a line between the steps (--i)
      const mon = k => j.months.filter(m => m[1] <= k).pop()[0], day = k => `${j.days[k - 1]} ${mon(k)}`;
      const when = st => st.from === st.to ? day(st.from) : mon(st.from) === mon(st.to) ? `${j.days[st.from - 1]} to ${day(st.to)}` : `${day(st.from)} to ${day(st.to)}`;
      const endAt = j.steps.filter(st => st.from <= j.periodEnd).length;
      const n = j.days.length, c = k => k + 1; // grid column of day k (column 1 is the step name)
      return `
        <div class="cls r up m-hide" style="--d:${n};${vars(cb)}">
          ${j.months.map(([m, at], i) => `<span class="cls__month" style="grid-column:${c(at)} / ${i < j.months.length - 1 ? c(j.months[i + 1][1]) : c(n) + 1}">${m}</span>`).join('')}
          ${j.days.map((d, i) => `<span class="cls__day" style="grid-column:${c(i + 1)}">${d}</span>`).join('')}
          <span class="cls__whohead">Who approves</span>
          <span class="cls__end" style="--i:${endAt - .5};grid-column:${c(j.periodEnd + 1)};grid-row:1 / ${j.steps.length + 3}"><small>${j.endLabel || 'Period ends'}</small></span>
          ${j.steps.map((st, i) => { const r = i + 3, one = st.to === st.from; return `
          <div class="cls__step${i === endAt ? ' is-after' : ''}" style="--i:${i};grid-row:${r}"><span class="cls__ico">${S.I(st.icon, 18)}</span><span><b>${st.t}</b><small>${st.d}</small></span></div>
          <span class="cls__lane" style="grid-row:${r};grid-column:2 / ${c(n) + 1}"></span>
          <span class="cls__bar ${st.ai ? 'is-ai' : st.who ? 'is-person' : 'is-auto'}${one ? ' is-one' : ''}" data-t="${when(st)}" style="--i:${i};grid-row:${r};grid-column:${c(st.from)} / ${c(st.to) + 1}">${st.ai ? S.I('sparkles', 14) : st.who ? S.I(st.icon, 14) : ''}${!one && st.bar ? `<span>${st.bar}</span>` : ''}</span>
          <div class="cls__who" style="--i:${i};grid-row:${r}">${st.who ? `<span class="ui-avatar ui-avatar--${st.who[3] || 'amber'}">${st.who[0]}</span><span><b>${st.who[1]}</b><small>${st.who[2]}</small></span>` : '<small>Automatic</small>'}</div>`; }).join('')}
        </div>`;
    };
    // Season (Sports CRM, 12/10): one club season on a month ruler. Each phase is a bar on the ruler with a numbered card below it;
    // runs are the jobs that carry on through the season. j.months: [labels]; j.phases: [{ t, from, to, icon, d, agent }] (months from 1);
    // j.runs: [[icon, label, from, to]]
    const season = j => {
      const span = (f, t) => `grid-column:${f} / ${t + 1}`;
      return `
        <div class="ssn r up" style="--m:${j.months.length};${vars(cb)}">
          <div class="ssn__track">
            ${j.months.map((m, i) => `<span class="ssn__month" style="grid-column:${i + 1}">${m}</span>`).join('')}
            ${j.phases.map((ph, i) => `<span class="ssn__phase${ph.to === ph.from ? ' ssn__phase--short' : ''}" style="${span(ph.from, ph.to)}" title="${ph.t}"><b>${i + 1}</b>${ph.to > ph.from ? ph.t : ''}</span>`).join('')}
            ${j.runs ? `<span class="ssn__label">All season</span>${j.runs.map(([ic, t, f, to], i) => `<span class="ssn__run" data-t="${j.months[f - 1]} to ${j.months[to - 1]}" style="${span(f, to)};grid-row:${4 + i}">${S.I(ic, 16)}${t}</span>`).join('')}` : ''}
          </div>
          <ol class="ssn__cards" style="--n:${j.phases.length}">${j.phases.map((ph, i) => `
            <li class="ssn__card">
              <div class="ssn__top"><span class="ssn__num">${i + 1}</span><span class="ssn__ico">${S.I(ph.icon || 'calendar', 18)}</span><span class="ssn__when">${j.months[ph.from - 1]}${ph.to > ph.from ? ` to ${j.months[ph.to - 1]}` : ''}</span></div>
              <h3>${ph.t}</h3><p>${ph.d}</p>
              ${ph.agent ? `<span class="ssn__agent">${S.I('sparkles', 14)}${ph.agent}</span>` : ''}
            </li>`).join('')}
          </ol>
        </div>`;
    };
    // AI CRM core diagram (12/10): a few editions on top, the shared core below with five modules, each with a small still example.
    const coreUI = {
      switches: () => `<div class="cx-sw"><span><b>AI replies</b><small>Sydney site</small><i class="cx-tg is-on"></i></span><span><b>Campaigns</b><small>Front desk role</small><i class="cx-tg"></i></span></div>`,
      queue: () => `<div class="cx-q"><span class="cx-q__tag">Needs approval</span><b>Refund for booking 1042</b><small>Drafted by an agent</small><span class="cx-q__acts"><em>Approve</em><em>Decline</em></span></div>`,
      cap: () => `<div class="cx-cap"><span><b>AI use this month</b><small>62%</small></span><i><s style="width:62%"></s></i><small>Pauses at the cap you set</small></div>`,
      fallback: () => `<div class="cx-fb"><span class="cx-fb__off">${S.I('pause', 12)}AI paused</span><span>${S.I('check', 12)}Booking replies</span><span>${S.I('check', 12)}Reminders</span></div>`,
      log: () => `<ol class="cx-log"><li><time>09:42</time>Agent drafted a reply</li><li><time>09:44</time>Sam approved</li><li><time>09:45</time>Reply sent</li></ol>`,
    };
    const CB_UI = {
      rec: () => `<div class="cb-rec"><span class="cb-rec__who"><i>SL</i><b>Sarah Lee</b><small>Customer</small></span>
        <div class="cb-msg"><span class="cb-tag">${S.I('message-square', 12)}Website chat · 9:41</span><p>Can we move Saturday's booking for 6 to Sunday?</p></div>
        <dl><dt>Booking 1042</dt><dd>Sat 7 pm · 6 people</dd><dt>Visits</dt><dd>3 before</dd></dl></div>`,
      draft: () => `<div class="cb-draft"><span class="cb-tag cb-tag--ai">${S.I('sparkles', 12)}Drafted by an agent</span><p>Hi Sarah, Sunday 7 pm is free. I can move your table for 6 there.</p><span class="cb-chg">Booking 1042 · Sat → Sun 7 pm</span></div>`,
      ok: () => `<div class="cb-ok"><span class="cb-tag cb-tag--wait">Needs approval</span><b>Reply to Sarah Lee</b><span class="cb-ok__acts"><em>Approve</em><em>Edit</em></span><small>${S.I('check', 12)}Sam approved · sent 9:44</small></div>`,
      eds: () => `<ul class="cb-eds">${['hospitalitypulse', 'carepulse', 'marine-crm', 'edupulse'].map(sl => CRM_EDITIONS.find(e => e.slug === sl)).filter(Boolean).map(e => `<li>${S.I(e.icon, 16)}<b>${e.name}</b><small>${ED_FOR[e.slug] || e.ind}</small></li>`).join('')}</ul>`,
    };
    // AI CRM tour (12/13 v4): one large product screen with numbered areas; hovering a point on the left lights up its area (CSS :has).
    // 12/14 (Figma 648:53816): title and line centred above, the numbered points and the screen side by side under them.
    const CB_PIN = n => `<span class="cbt-pin">${n}</span>`;
    const cbTour = (st, b) => `
    <section class="tp-sec crm-basics crm-basics--tour" style="${vars(cb)}">
      <div class="container cbt-head">
        <h2 class="tp-statement__title r up">${st.title}</h2>
        ${st.text ? `<p class="tp-sub r up">${st.text}</p>` : ''}
      </div>
      <div class="container cbt">
        <div class="cbt-copy">
          <ol class="cbt-leg r up">${st.items.map(([a, t, d], i) => `<li data-a="${a}" tabindex="0">${CB_PIN(i + 1)}<span><b>${t}</b><p>${d}</p></span></li>`).join('')}</ol>
        </div>
        <figure class="cbt-fig r up">
          <div class="cbt-win">
            <div class="cbt-bar"><span class="cbt-dots"><i></i><i></i><i></i></span><b>HospitalityPulse</b><span class="cbt-cap" data-a="ok">AI use this month<i><s></s></i>62%</span></div>
            <div class="cbt-body">
              <div class="cbt-pane cbt-inbox" data-a="inbox">${CB_PIN(1)}
                <span class="cbt-h">Inbox</span>
                <span class="cbt-chips"><em class="on">All</em><em>Email</em><em>Chat</em></span>
                <ul>
                  <li class="on"><b>Sarah Lee</b><time>9:41</time><small>Can we move Saturday's booking…</small><span class="cbt-st cbt-st--ai">Draft ready</span></li>
                  <li><b>Tom Reid</b><time>9:30</time><small>Could you resend the March invoice?</small><span class="cbt-st">Email</span></li>
                  <li><b>Priya Nair</b><time>9:12</time><small>Table for 2 tonight?</small><span class="cbt-st cbt-st--done">Sent</span></li>
                </ul>
              </div>
              <div class="cbt-pane cbt-convo">
                <span class="cbt-h">Sarah Lee <small>Website chat</small></span>
                <div class="cbt-bub">Hi, can we move Saturday's booking for 6 people to Sunday?<time>9:41</time></div>
                <div class="cbt-draft" data-a="draft">${CB_PIN(3)}
                  <span class="cbt-tag">${S.I('sparkles', 12)}Drafted by an agent</span>
                  <p>Hi Sarah, Sunday at 7 pm is free. I can move your table for 6 there. Shall I confirm?</p>
                  <span class="cbt-chg">${S.I('calendar-check', 14)}Booking 1042 · Sat 7 pm → Sun 7 pm</span>
                </div>
                <div class="cbt-ok" data-a="ok">${CB_PIN(4)}
                  <span class="cbt-wait">Booking change · needs approval</span>
                  <span class="cbt-acts"><em>Approve and send</em><em>Edit</em></span>
                </div>
              </div>
              <div class="cbt-pane cbt-rec" data-a="record">${CB_PIN(2)}
                <span class="cbt-who"><i>SL</i><b>Sarah Lee</b><small>Guest since 2024</small></span>
                <dl>
                  <dt>Upcoming</dt><dd>Booking 1042<small>Sat 7 pm · 6 people</small></dd>
                  <dt>Visits</dt><dd>3 before</dd>
                  <dt>Note</dt><dd>Prefers a window table</dd>
                  <dt>Billing</dt><dd>Deposit paid</dd>
                </dl>
              </div>
            </div>
          </div>
          ${st.foot ? `<figcaption>${st.foot}</figcaption>` : ''}
        </figure>
      </div>
    </section>`;
    const coreSec = (st, b) => {
      const eds = (st.editions || []).map(sl => CRM_EDITIONS.find(e => e.slug === sl)).filter(Boolean);
            return `
  <section class="tp-sec tp-statement tp-statement--core" style="${vars(cb)}">
    <div class="container">
      <h2 class="tp-statement__title r up">${st.title}</h2>
      ${st.text ? `<p class="tp-sub r up">${st.text}</p>` : ''}
      <div class="cx r up">
        <div class="cx__tier">
          <a class="cx-hub" href="#editions"><span><b>Formee AI CRM editions</b></span></a>
        </div>
        <div class="cx__stem" aria-hidden="true"></div>
        <div class="cx__wire" aria-hidden="true">${st.items.map(() => '<i></i>').join('')}</div>
        <div class="cx__core">
          <span class="cx__label">Shared core</span>
          <ul class="cx-mods">${st.items.map(([ic, t, d, ui]) => `<li>
            <span class="cx-mods__ico">${S.I(ic, 18)}</span><b>${t}</b><p>${d}</p>
            <div class="cx-mods__ui">${coreUI[ui] ? coreUI[ui]() : ''}</div>
          </li>`).join('')}</ul>
        </div>
      </div>
    </div>
  </section>`;
    };
    // Statement pictures instead of the pill row (12/10, user: CloseBird and PostHub opened the same way and the pills hid the point).
    // relay (CloseBird): the stages from a new prospect to a booked meeting on one line, a rail of rules in code under every
    // stage that sends something, and the two places a person decides. local (PostHub): the edge of your computer, what
    // happens inside it, and the only two things that leave.
    // relay v2 (12/18, user: match Figma 1096:519894): lane labels You / Agent / Code, the flags in their own lane with an
    // arrow down, stages as white cards (icon circle, number, title) with chevrons between, a line from New prospect to
    // Meeting booked. v1 kept as relaySecV1.
    const relaySec = (st, b) => { const L = st.lanes || ['You', 'Agent', 'Code']; return `
  <section class="tp-sec tp-statement tp-statement--relay" style="${vars(cb)}">
    <div class="container">
      <h2 class="tp-statement__title r up">${st.title}</h2>
      ${st.text ? `<p class="tp-sub r up">${st.text}</p>` : ''}
      <div class="rly2 r up" style="--n:${st.stages.length}">
        <div class="rly2__ends"><span>${S.I('user-check', 14)}${st.from}</span><i aria-hidden="true"></i>${S.I('arrow-right', 16)}<span class="is-end">${S.I('calendar-check', 14)}${st.to}</span></div>
        <div class="rly2__lane"><b class="rly2__lab">${L[0]}</b><ol class="rly2__grid" aria-hidden="true">${st.stages.map(([, , flag]) => `<li>${flag ? `<span class="rly2__flag">${S.I('user-check', 13)}${flag}</span>${S.I('arrow-down', 16)}` : ''}</li>`).join('')}</ol></div>
        <div class="rly2__lane"><b class="rly2__lab">${L[1]}</b><ol class="rly2__grid rly2__steps">${st.stages.map(([ic, t], i) => `<li>${st.stages[i][2] ? `<span class="m-only rly2__you"><small>${L[0]}</small><span class="rly2__flag">${S.I('user-check', 13)}${st.stages[i][2]}</span></span>` : ''}
          <span class="rly2__top"><span class="rly2__node">${S.I(ic, 20)}</span><small>${String(i + 1).padStart(2, '0')}</small></span>
          <b>${t}</b>${i < st.stages.length - 1 ? S.I('chevron-right', 16) : ''}
        </li>`).join('')}</ol></div>
        <div class="rly2__lane"><b class="rly2__lab">${L[2]}</b><div class="rly2__rail"><span>${S.I('shield-check', 16)}<b>${st.rail}</b></span><span>${st.checks.map(c => `<em>${c}</em>`).join('')}</span></div></div>
      </div>
    </div>
  </section>`; };
    const relaySecV1 = (st, b) => `
  <section class="tp-sec tp-statement tp-statement--relay" style="${vars(cb)}">
    <div class="container">
      <h2 class="tp-statement__title r up">${st.title}</h2>
      ${st.text ? `<p class="tp-sub r up">${st.text}</p>` : ''}
      <div class="rly r up" style="--n:${st.stages.length}">
        <div class="rly__ends"><span>${S.I('user-check', 14)}${st.from}</span><span class="is-end">${S.I('calendar-check', 14)}${st.to}</span></div>
        <ol class="rly__track">${st.stages.map(([ic, t, flag, sends]) => `<li class="${sends ? 'is-send' : ''}">
          <span class="rly__flag">${flag ? `${S.I('user-check', 13)}${flag}` : ''}</span>
          <span class="rly__node">${S.I(ic, 20)}</span>
          <b>${t}</b>
          <i class="rly__drop" aria-hidden="true"></i>
        </li>`).join('')}</ol>
        <div class="rly__rail">${S.I('shield-check', 16)}<b>${st.rail}</b><span>${st.checks.map(c => `<em>${c}</em>`).join('')}</span></div>
      </div>
    </div>
  </section>`;
    const localSec = (st, b) => `
  <section class="tp-sec tp-statement tp-statement--local" style="${vars(cb)}">
    <div class="container">
      <h2 class="tp-statement__title r up">${st.title}</h2>
      ${st.text ? `<p class="tp-sub r up">${st.text}</p>` : ''}
      <div class="lcl r up">
        <div class="lcl__box">
          <span class="lcl__label">${S.I('monitor', 16)}<b>${st.box}</b>${st.os ? `<small>${st.os}</small>` : ''}</span>
          <div class="lcl__flow">
            <span class="lcl__file">${S.I('film', 22)}<b>${st.file}</b><small>${st.fileSub}</small></span>
            ${S.I('arrow-right', 18)}
            <ul class="lcl__steps">${st.steps.map(([ic, t, tags]) => `<li>${S.I(ic, 16)}<b>${t}</b>${tags ? `<span>${tags.map(x => `<em>${x}</em>`).join('')}</span>` : ''}</li>`).join('')}</ul>
            ${S.I('arrow-right', 18)}
            <span class="lcl__gate">${S.I('shield-check', 20)}<b>${st.gate}</b><small>${st.gateSub}</small></span>
          </div>
          <span class="lcl__stay">${S.I('lock', 14)}${st.stays}</span>
        </div>
        <ul class="lcl__out">${st.out.map(([ic, t, sub, ratios]) => `<li>
          <i class="lcl__wire" aria-hidden="true"></i>
          <span class="lcl__card">${S.I(ic, 16)}<b>${t}</b><small>${sub}</small>${ratios ? `<span class="lcl__ratios">${ratios.map(r => `<em data-r="${r}"><i>${st.ratioImg && st.ratioImg[r] ? `<img src="${st.ratioImg[r]}" alt="" decoding="async">` : ''}</i><span>${r}</span></em>`).join('')}</span>` : ''}</span>
        </li>`).join('')}</ul>
      </div>
    </div>
  </section>`;
    // route (Zira, 12/17): one spoken request, the agent it goes to, the cost ladder (free and local first) with the tier
    // that was picked, then the approval gate before anything is sent. st.tiers: [icon, title, price, picked]
    const routeSec = (st, b) => `
  <section class="tp-sec tp-statement tp-statement--route" style="${vars(cb)}">
    <div class="container">
      <h2 class="tp-statement__title r up">${st.title}</h2>
      ${st.text ? `<p class="tp-sub r up">${st.text}</p>` : ''}
      <div class="zrt r up">
        <div class="zrt__ask">
          <span class="zrt__mic">${S.I('mic', 22)}</span>
          <p>“${st.say}”</p>
          <span class="zrt__agent">${S.I(st.agent[0], 14)}${st.agent[1]}</span>
        </div>
        ${S.I('arrow-right', 18)}
        <div class="zrt__ladder">
          <span class="zrt__label">Where it runs, cheapest first</span>
          <ol>${st.tiers.map(([ic, t, v, on], i) => `<li class="${on ? 'is-on' : ''}"><small>${i + 1}</small>${S.I(ic, 16)}<b>${t}</b><em>${v}</em>${on ? S.I('circle-check', 16) : ''}</li>`).join('')}</ol>
          <span class="zrt__cost">${S.I('receipt', 14)}${st.cost}</span>
        </div>
        ${S.I('arrow-right', 18)}
        <div class="zrt__end">
          <span class="zrt__gate">${S.I('shield-check', 20)}<b>${st.gate}</b><small>${st.gateSub}</small></span>
          <span class="zrt__out">${S.I('send', 14)}${st.out}</span>
        </div>
      </div>
    </div>
  </section>`;
    // reel (HomeReel, 12/17): the clips from the phone, the edit plan with a check at every join, the finished video with its caption languages, then approval.
    // st.clips: [[file, length]]; st.plan: {title, sub, rows: [[time, title, sub, img]], check}; st.video: [img, sub]; st.langs; st.gate, st.gateSub
    const reelSec = (st, b) => `
  <section class="tp-sec tp-statement tp-statement--reel" style="${vars(cb)}">
    <div class="container">
      <h2 class="tp-statement__title r up">${st.title}</h2>
      ${st.text ? `<p class="tp-sub r up">${st.text}</p>` : ''}
      <div class="hrt r up">
        <div class="hrt__clips">
          <span class="hrt__label">Your clips</span>
          ${st.clips.map(([f, l]) => `<span class="hrt__clip"><i>${S.I('check', 12)}</i><b>${f}</b><small>from phone</small><em>${l}</em></span>`).join('')}
        </div>
        ${S.I('arrow-right', 18)}
        <div class="hrt__plan">
          <div class="hrt__head">${S.I('film', 16)}<span><b>${st.plan.title}</b><small>${st.plan.sub}</small></span></div>
          ${st.plan.rows.map(([t, n, sub, img]) => `<div class="hrt__row"><em>${t}</em><img src="${img}" alt="" loading="lazy"><span><b>${n}</b><small>${sub}</small></span><i>${S.I('check', 12)}${st.plan.check}</i></div>`).join('')}
        </div>
        ${S.I('arrow-right', 18)}
        <div class="hrt__end">
          <div class="hrt__video"><img src="${st.video[0]}" alt="" loading="lazy">${st.video[1] ? `<small>${st.video[1]}</small>` : ''}</div>
          <span class="hrt__langs">${st.langs.map((l, i) => `<em class="${i ? '' : 'is-on'}">${l}</em>`).join('')}</span>
          <span class="hrt__gate">${S.I('shield-check', 16)}<b>${st.gate}</b><small>${st.gateSub}</small></span>
        </div>
      </div>
    </div>
  </section>`;
    // joins (HomeReel, 12/17): the clips as one strip with a marker at each join; one join opened to show its checks.
    // j.clips: [[img, label, sub]]; j.open: index of the opened join; j.checks: [text]; j.foot
    // Phone card: a small line icon for each check
    const JOIN_ICON = { 'Length': 'timer', 'Sound': 'volume-2', 'Black frames': 'film', 'Freezes': 'snowflake', 'Sync': 'captions' };
    const joins = j => `
        <div class="hjn m-hide r up" style="${vars(cb)}">
          <div class="hjn__strip">${j.clips.map(([img, l, sub], i) => `${i ? `<span class="hjn__join${i === j.open ? ' is-open' : ''}"><i>${S.I('check', 12)}</i></span>` : ''}<span class="hjn__clip"><img src="${img}" alt="" loading="lazy"><b>${l}</b><small>${sub}</small></span>`).join('')}</div>
          <div class="hjn__card"><span class="hjn__card-h"><i>${S.I('check', 12)}</i><b>Join ${j.open}</b><small>${j.clips[j.open - 1][1]} → ${j.clips[j.open][1]}</small></span>
            ${j.checks.map(c => `<em>${S.I('circle-check', 16)}${c}<u>Passed</u></em>`).join('')}
            ${j.foot ? `<p class="hjn__foot">${S.I('refresh-cw', 14)}${j.foot}</p>` : ''}
          </div>
        </div>
        <div class="mjn m-only r up" style="--at:${j.open}">
          <div class="mjn__strip">${j.clips.map(([img], i) => `<img class="${i === j.open || i === j.open - 1 ? 'is-on' : ''}" src="${img}" alt="" loading="lazy">`).join('')}${j.clips.slice(1).map((c, i) => `<button class="${i + 1 === j.open ? 'is-on' : ''}" type="button" style="--n:${i + 1}" data-join="${i + 1}" aria-pressed="${i + 1 === j.open}" aria-label="Join ${i + 1}: ${j.clips[i][1]} to ${c[1]}"><i>${S.I('check', 14)}</i></button>`).join('')}</div>
          <div class="mjn__card">${j.clips.slice(1).map((c, i) => `
            <div class="mjn__pair" data-pair="${i + 1}"${i + 1 === j.open ? '' : ' hidden'}>
              <p class="mjn__head"><b>Join ${i + 1}</b><span>${S.I('circle-check', 16)}Passed</span></p>
              <p class="mjn__clips">${j.clips[i][1]}${S.I('arrow-right', 14)}${c[1]}</p>
            </div>`).join('')}
            <ul class="mjn__checks">${j.checks.map(c => `<li>${S.I(JOIN_ICON[c] || 'check', 20)}${c}</li>`).join('')}</ul>
          </div>
          ${j.foot ? `<p class="mjn__foot">${S.I('refresh-cw', 16)}<span>${j.foot}</span></p>` : ''}
        </div>`;
    // stays (HomeReel, 12/17): the numbered rules beside a picture of the computer: what stays inside, the only two things that leave, and what never comes in.
    // pr.box: {title, items: [[icon, label]], n}; pr.outs: [[n, icon, label, sub, tags]]; pr.no: [n, icon, label, sub]
    const stays = pr => `
        <div class="hst r up" style="${vars(cb)}">
          <ol class="lk__rules">${pr.items.map(([ic, t, d], i) => `<li><span class="lk__n">${i + 1}</span><span><b>${t}</b><p>${d}</p></span></li>`).join('')}</ol>
          <div class="hst__map m-hide">
            <div class="hst__box"><span class="hst__title"><span class="lk__n lk__n--sm">${pr.box.n}</span>${pr.box.title}</span>
              <span class="hst__items">${pr.box.items.map(([ic, t]) => `<em>${S.I(ic, 14)}${t}</em>`).join('')}</span>
              <span class="hst__lock">${pr.box.lock}</span>
            </div>
            <div class="hst__outs">${pr.outs.map(([n, ic, t, sub, tags]) => `<div class="hst__out">${S.I('arrow-right', 16)}<span class="hst__card">${n ? `<span class="lk__n lk__n--sm">${n}</span>` : ''}<span><b>${S.I(ic, 14)}${t}</b><small>${sub}</small>${tags ? `<span class="hst__tags">${tags.map(x => `<em>${x}</em>`).join('')}</span>` : ''}</span></span></div>`).join('')}
              <div class="hst__out is-no">${S.I('x', 16)}<span class="hst__card"><span class="lk__n lk__n--sm">${pr.no[0]}</span><span><b>${S.I(pr.no[1], 14)}${pr.no[2]}</b><small>${pr.no[3]}</small></span></span></div>
            </div>
          </div>
          <div class="mst m-only">
            <div class="mst__no">${S.I(pr.no[1], 18)}<p><b>${pr.no[2]}</b><small>${pr.no[3]}</small></p></div>
            <div class="mst__stop"><i>${S.I('x', 14)}</i></div>
            <div class="mst__pc">
              <p class="mst__name">${pr.box.title}</p>
              <ul>${pr.box.items.map(([ic, t]) => `<li><i>${S.I(ic, 20)}</i>${t}</li>`).join('')}</ul>
              <p class="mst__lock">${pr.box.lock}</p>
            </div>
            <ul class="mst__outs">${pr.outs.map(([n, ic, t, sub, tags]) => `<li><i>${S.I(ic, 18)}</i><div><b>${t}</b><small>${sub}</small>${tags ? `<span>${tags.map(x => `<em>${x}</em>`).join('')}</span>` : ''}</div></li>`).join('')}</ul>
          </div>
        </div>`;
    // hub (AgriCore, 12/10): one spoken note becomes one record, and the places that record updates fan out from it.
    // st.say: [icon, quote]; st.center: [icon, title, sub]; st.outs: [[icon, title, value]]; st.foot: small line under the picture
    // mosaic (Tessera, 12/10): one client record in the middle, the modules around it as tiles (tessera = a mosaic tile).
    const mosaicSec = (st, b) => `
  <section class="tp-sec tp-statement tp-statement--mosaic" style="${vars(cb)}">
    <div class="container">
      <h2 class="tp-statement__title r up">${st.title}</h2>
      ${st.text ? `<p class="tp-sub r up">${st.text}</p>` : ''}
      <div class="mos r up">
        <div class="mos__core"><span class="mos__logo">${st.center[0]}</span><b>${st.center[1]}</b><small>${st.center[2]}</small>
          <ul>${st.center[3].map(t => `<li>${S.I('check', 14)}${t}</li>`).join('')}</ul></div>
        ${st.tiles.map(([ic, t, v, m], ti) => `<div class="mos__tile"><span class="mos__ico${st.tones ? ` mos__ico--${st.tones[ti]}` : ''}">${S.I(ic, 18)}</span><small>${t}</small><b>${v.replace(/ · (.*)$/, '<span class="mos__dot"> · </span><span class="mos__more">$1</span>')}</b>${m != null ? `<span class="mos__meter"><i style="--w:${m}%"></i></span>` : ''}</div>`).join('')}
      </div>
      ${st.foot ? `<p class="hub__foot r up">${st.foot}</p>` : ''}
    </div>
  </section>`;
    // desk (LegalCRM, 12/10): one matter, five people. Each card is what that person sees, in their own language.
    // st.matter: [icon, title, sub]; st.desks: [{who, role, av, ini, lang, head, items: [[icon, text, action]]}]; st.foot
    const deskSec = (st, b) => `
  <section class="tp-sec tp-statement tp-statement--desk" style="${vars(cb)}">
    <div class="container">
      <h2 class="tp-statement__title r up">${st.title}</h2>
      ${st.text ? `<p class="tp-sub r up">${st.text}</p>` : ''}
      ${mDesk(st)}
      <div class="dsk r up${st.phone === 'slide' ? '' : ' m-hide'}">
        <div class="dsk__matter">${S.I(st.matter[0], 18)}<b>${st.matter[1]}</b><small>${st.matter[2]}</small></div>
        <ul class="dsk__row">${st.desks.map(d => `
          <li class="dsk__card"><div class="dsk__who"><span class="ui-avatar ui-avatar--${d.av}">${d.ini}</span><span><b>${d.who}</b><small>${d.role}</small></span><em class="dsk__lang">${d.lang}</em></div>
            <div class="dsk__screen"><small>${d.head}</small>
              <ul>${d.items.map(([ic, t, act]) => `<li><span class="dsk__ico">${S.I(ic, 14)}</span><span>${t}</span>${act ? `<em>${act}</em>` : ''}</li>`).join('')}</ul></div></li>`).join('')}
        </ul>
      </div>
      ${st.foot ? `<p class="hub__foot r up">${st.foot}</p>` : ''}
    </div>
  </section>`;
    // preset (Marine, 12/10): pick the preset for your kind of business, see which modules it switches on, change any switch.
    const presetSec = (st, b) => `
  <section class="tp-sec tp-statement tp-statement--preset" style="${vars(cb)}">
    <div class="container">
      <h2 class="tp-statement__title r up">${st.title}</h2>
      ${st.text ? `<p class="tp-sub r up">${st.text}</p>` : ''}
      <div class="pst r up">
        <div class="pst__pick"><small>${st.pickLabel}</small>
          <ul>${st.presets.map(([ic, t], i) => `<li class="${i === st.sel ? 'is-on' : ''}"><span class="pst__radio"></span>${S.I(ic, 18)}<span>${t}</span></li>`).join('')}</ul></div>
        <div class="pst__mods"><div class="pst__head"><b>${st.presets[st.sel][1]}</b><small>${st.modsLabel}</small></div>
          <ul>${st.mods.map(([ic, t, on]) => `<li class="${on ? 'is-on' : ''}"><span class="pst__ico">${S.I(ic, 16)}</span><span>${t}</span><span class="pst__tog"></span></li>`).join('')}</ul></div>
      </div>
      ${st.foot ? `<p class="hub__foot r up">${st.foot}</p>` : ''}
    </div>
  </section>`;
    const hubSec = (st, b) => `
  <section class="tp-sec tp-statement tp-statement--hub" style="${vars(cb)}">
    <div class="container">
      <h2 class="tp-statement__title r up">${st.title}</h2>
      ${st.text ? `<p class="tp-sub r up">${st.text}</p>` : ''}
      <div class="hub r up">
        <span class="hub__say">${S.I(st.say[0], 16)}<span>${st.say[1]}</span></span>
        <i class="hub__line" aria-hidden="true"></i>
        <span class="hub__rec">${S.I(st.center[0], 22)}<b>${st.center[1]}</b><small>${st.center[2]}</small></span>
        <ul class="hub__outs">${st.outs.map(([ic, t, v]) => `<li><span class="hub__ico">${S.I(ic, 16)}</span><b>${t}</b><small>${v}</small></li>`).join('')}</ul>
      </div>
      ${st.foot ? `<p class="hub__foot r up">${st.foot}</p>` : ''}
    </div>
  </section>`;
    // twin (Pulse Ledger, 12/10): the same ledger set up for two countries, side by side, row by row.
    // st.cols: [[code, name]]; st.rows: [[icon, label, [left, right]]]; st.foot
    const twinSec = (st, b) => `
  <section class="tp-sec tp-statement tp-statement--twin" style="${vars(cb)}">
    <div class="container">
      <h2 class="tp-statement__title r up">${st.title}</h2>
      ${st.text ? `<p class="tp-sub r up">${st.text}</p>` : ''}
      <div class="twin r up">
        <div class="twin__head"><span></span>${st.cols.map(([c, n]) => `<span><em>${c}</em>${n}</span>`).join('')}</div>
        ${st.rows.map(([ic, l, v]) => `<div class="twin__row"><span class="twin__l">${S.I(ic, 16)}${l}</span>${v.map(x => `<b>${x}</b>`).join('')}</div>`).join('')}
        <div class="twin__spine">${S.I('book-open-check', 16)}${st.spine}</div>
      </div>
      ${st.foot ? `<p class="hub__foot r up">${st.foot}</p>` : ''}
    </div>
  </section>`;
    // Phones (12/29, user): PC pictures that are too wide get their own phone picture; PC keeps its own (.m-hide on phones).
    // Each keeps the one thing its title promises: who signs (mflow), the dates (mclose), when in the term (mterm), what is on
    // the record (mrec), whose turn it is (mturn), what each person sees (mdesk). Words come from the same data as PC.
    const mBox = (cls, html) => `<div class="m-only ${cls} r up" style="${vars(cb)}">${html}</div>`;
    const mIni = w => w.split(' ').filter(x => /^[a-z]/i.test(x)).map(x => x[0].toUpperCase()).join('').slice(0, 2);
    const mAv = ['amber', 'blue', 'mint', 'rose', 'teal'];
    // steps on one line, each closed by the person who signs it
    // Childcare robotics (12/29, user): one day as a calendar, the children's day and the robot's jobs side by side, a row per half hour
    const mDay = a => {
      const row = h => Math.round((h - a.start) * 2) + 1, hrs = [], tracks = a.phoneTracks || a.tracks;
      for (let h = a.start; h < a.end; h += 2) hrs.push(h);
      return mBox(`mday${tracks.length > 2 ? ' mday--three' : ''}${a.end - a.start > 12 ? ' mday--long' : ''}`, `
          <div class="mday__head"><span></span>${tracks.map(t => `<b>${S.I(t.icon, 20)}${t.name}</b>`).join('')}</div>
          <div class="mday__grid" style="--rows:${(a.end - a.start) * 2}">${hrs.map(h => `<small style="grid-row:${row(h)} / span 4">${h > 12 ? h - 12 : h} ${h >= 12 ? 'pm' : 'am'}</small>`).join('')}
            ${tracks.map((t, c) => t.items.map(([f, to, l, , k]) => `<span class="mday__item is-${k}" style="grid-area:${row(f)} / ${c + 2} / ${row(to)}">${k === 'park' ? S.I('pause', 16) : ''}${l.replace(/(\w+-(?:ups|ins))\b/, '<span style="white-space:nowrap">$1</span>')}</span>`).join('')).join('')}
          </div>${a.phoneKey ? `<p class="mday__key">${a.phoneKey}</p>` : ''}`);
    };
    // Sportsman (12/29, user): seven moments in four teams' hands, so one line in time order. The live signals are the blue ones
    const mMoments = a => {
      const at = x => { const h = Math.round(x * 2) / 2, H = Math.floor(h); return `${H > 12 ? H - 12 : H}${h % 1 ? ':30' : ''} ${H >= 12 ? 'pm' : 'am'}`; };
      const rows = a.tracks.flatMap(t => t.items.map(([f, , l, , k]) => ({ f, l, k, t }))).sort((x, y) => x.f - y.f);
      return mBox('mlane mlane--stay', `<ol>${rows.map(({ f, l, k, t }) => { const [nm, more] = l.split(' · '), on = k === 'bot' ? ' class="is-you"' : ''; return `<li${on}><i${on}>${S.I(t.icon, 16)}</i><div><div class="mlane__at"><b>${nm}</b><span>${at(f)}</span></div><p>${t.name}${more ? `, ${more}` : ''}</p></div></li>`; }).join('')}</ol>`);
    };
    // AutoPulse (12/29, user): the agents' day against a clock. Hours on top, lines down through every bar; the parts that wait for a person carry their time, and the same time tag opens the list below
    const mAgents = a => {
      const at = h => `${h > 12 ? h - 12 : h} ${h >= 12 ? 'pm' : 'am'}`, len = a.end - a.start, hrs = [];
      for (let h = a.start; h <= a.end; h += 4) hrs.push(h);
      const wait = a.tracks.flatMap(t => t.items.filter(x => x[4] === 'bot')).sort((p, q) => p[0] - q[0]);
      return mBox('magt', `
          <div class="magt__day">
            ${hrs.map(h => `<span class="magt__hour" style="--x:${(h - a.start) / len}">${at(h)}</span>`).join('')}
            ${a.tracks.map(t => `<div class="magt__row"><p><b>${S.I(t.icon, 20)}${t.name}</b><span>${(t.items.find(x => x[4] === 'kids' && /^\d/.test(x[2])) || t.items[0])[2]}</span></p>
              <div class="magt__bar" style="--n:${len}">${t.items.filter(x => x[4] === 'bot').map(([f, to]) => `<i style="grid-column:${f - a.start + 1} / ${to - a.start + 1}">${at(f)}</i>`).join('')}</div></div>`).join('')}
          </div>
          <div class="magt__wait"><h3>${wait[0][3]}</h3>${wait.map(x => `<p><i>${at(x[0])}</i><b>${x[2]}</b></p>`).join('')}</div>`);
    };
    // Sign-off steps (12/29, user): only the step and who signs it, so the people and the green checks carry the picture. Two people = two avatars
    const mGate = steps => mBox('mflow mgate', `<ol>${steps.map((x, i) => `
          <li><span class="mflow__node">${i + 1}</span>
            <div><b>${x.t}</b>
              <div class="mflow__sign"><span class="mgate__who">${x.who.split(' and ').map((w, k) => `<span class="ui-avatar ui-avatar--${mAv[(i + k * 2) % 5]}">${mIni(w)}</span>`).join('')}</span><span>${x.who}</span>${S.I('circle-check', 20)}</div></div></li>`).join('')}</ol>`);
    const mFlow = steps => mBox('mflow', `<ol>${steps.map((x, i) => `
          <li><span class="mflow__node">${x.ic ? S.I(x.ic, 20) : i + 1}</span>
            <div><b>${x.t}</b><p><span>${x.d}</span></p>
              <div class="mflow__sign"><span class="ui-avatar ui-avatar--${mAv[i % 5]}">${mIni(x.who)}</span><span><b>${x.who}</b><small>${x.ok}</small></span>${S.I('circle-check', 20)}</div></div></li>`).join('')}</ol>`);
    const mClose = j => {
      const mon = k => j.months.filter(m => m[1] <= k).pop()[0].slice(0, 3), end = j.steps.filter(st => st.from <= j.periodEnd).length;
      return mBox('mclose', `<ol>${j.steps.map((st, i) => `${i === end ? `<li class="mclose__end"><span>${j.endLabel || 'Period ends'}</span></li>` : ''}
          <li><span class="mclose__day ${st.ai ? 'is-ai' : st.who ? 'is-person' : ''}"><b>${j.days[st.from - 1]}</b><small>${mon(st.from)}</small></span>
            <div><b>${st.t}</b>${st.to > st.from ? `<em>to ${j.days[st.to - 1]} ${mon(st.to)}</em>` : ''}
              <span class="mclose__who">${st.who ? `<span class="ui-avatar ui-avatar--${st.who[3] || 'amber'}">${st.who[0]}</span><span>${st.who[1]} ${st.who[2]}</span>` : `<span>${st.d}</span>`}</span></div></li>`).join('')}</ol>`);
    };
    const mWhen = (j, a, z) => { // "Weeks 4 to 5", "Joins to week 4", "Trial onwards", "After week 13"
      const num = c => /^\d+$/.test(c), rng = c => c.match(/^Weeks (\d+) to (\d+)$/), A = j.cols[a], Z = j.cols[z], prev = j.cols[z - 1];
      const from = num(A) ? `Week ${A}` : rng(A) ? `Week ${rng(A)[1]}` : A;
      if (a === 0 && z === j.cols.length - 1) return 'The whole way';
      if (a === z) return A === 'After' && num(prev) ? `After week ${prev}` : from;
      if (Z === 'After' || /^From /.test(Z)) return `${from} onwards`;
      return num(A) && num(Z) ? `Weeks ${A} to ${Z}` : `${from} to ${num(Z) ? `week ${Z}` : rng(Z) ? `week ${rng(Z)[2]}` : Z.toLowerCase()}`;
    };
    // LMS (12/29, user): the semester as one picture. Before, the 13 teaching weeks with the marking weeks filled in and support under all of them, after
    const mSem = j => {
      const last = j.cols.length - 1, live = j.steps.find(s => s.live), mid = j.steps.find(s => s.bars.length > 1);
      const row = s => `<p class="msem__row"><b>${s.t}</b><span>${s.bars[0][2]}</span></p>`;
      const due = i => mid.bars.some(([a, z]) => i >= a && i <= z);
      return mBox('msem', `<ol>
            <li><h3>${j.cols[0]}</h3>${j.steps.filter(s => s.bars[0][0] === 0).map(row).join('')}</li>
            <li class="is-term"><h3>Teaching weeks</h3>
              <div class="msem__term">
                <div class="msem__weeks" aria-hidden="true">${j.cols.slice(1, last).map((c, i) => `<i class="${due(i + 1) ? `is-due${due(i) && i ? ' is-next' : ''}${due(i + 2) && i + 2 < last ? ' is-first' : ''}` : ''}">${c}</i>`).join('')}</div>
                <div class="msem__band" aria-hidden="true"></div>
                <p class="msem__row msem__key"><b>${mid.t}</b></p>
                ${mid.bars.map(([a, z, l]) => `<p class="msem__row msem__sub"><span>${l}</span><span>${mWhen(j, a, z)}</span></p>`).join('')}
                <p class="msem__row msem__key msem__key--live"><b>${live.t}</b><span>${live.bars[0][2]}</span></p>
              </div></li>
            <li><h3>${j.cols[last]}</h3>${j.steps.filter(s => s.bars.length === 1 && s.bars[0][0] === last).map(row).join('')}</li>
          </ol>`);
    };
    // HospitalityPulse (12/29, user): the guest's stay as one line. The inbox opens it and runs through, then each part joins at its moment
    const mStay = j => {
      const rows = j.steps.map((s, i) => ({ s, ic: j.phoneIcons[i] })).sort((x, y) => !!y.s.live - !!x.s.live || x.s.bars[0][0] - y.s.bars[0][0]);
      return mBox('mlane mlane--stay', `<ol>${rows.map(({ s, ic }) => `<li class="${s.live ? 'is-you' : ''}"><i class="${s.live ? 'is-you' : ''}">${S.I(ic, 16)}</i><div>
              ${s.live ? `<b>${s.t}</b>` : `<div class="mlane__at"><b>${s.t}</b><span>${j.cols[s.bars[0][0]]}</span></div>`}<p>${s.bars.map((b, k) => k ? b[2][0].toLowerCase() + b[2].slice(1) : b[2]).join(', ')}</p>${s.live ? `<em>${mWhen(j, ...s.bars[0])}</em>` : ''}</div></li>`).join('')}</ol>`);
    };
    // HospitalityPulse, Fitness CRM (12/29, user): same look as the LMS. Each stage lists what starts there; the wide rail is the step that keeps running
    const mTerm = j => {
      if (j.phone === 'term') return mSem(j);
      if (j.phone === 'stay') return mStay(j);
      const last = j.cols.length - 1, live = j.steps.find(s => s.live), at = j.cols.map(() => []);
      j.steps.forEach(s => s.bars.forEach(([a, z, l]) => { const own = j.cols.indexOf(s.t); at[own < 0 ? a : own].push({ s, a, z, l, own: own >= 0 }); }));
      const stages = at.map((rows, c) => ({ c, rows: rows.sort((x, y) => !!y.s.live - !!x.s.live) })).filter(g => g.rows.length);
      return mBox('msem', `<ol>${stages.map(({ c, rows }, n) => {
        const on = c >= live.bars[0][0], end = n === stages.length - 1, r = rows[0];
        return `
            <li class="${on ? `is-on${rows.some(x => x.s.live) ? ' is-start' : ''}` : ''}"><h3>${end && !r.own && r.z === last ? mWhen(j, r.a, r.z) : j.cols[c]}</h3>
              ${rows.map(x => x.own ? `<p class="msem__item"><b>${x.l}</b></p>` : `<p class="msem__item${x.s.live ? ' msem__item--live' : ''}"><b>${x.s.t}</b><span>${x.l}</span>${x.s.live ? `<em>${mWhen(j, x.a, x.z)}</em>` : ''}</p>`).join('')}</li>`;
      }).join('')}
          </ol>`);
    };
    // KinderPulse (12/29, user: far too long): one line per step instead of three fields, ticked as the record fills up
    const mRecShort = j => mBox('mrec mrec--short', `<div class="mrec__top"><span>${S.I('user', 20)}</span><span><b>${j.base}</b><small>${j.sub}</small></span></div>
          <ol>${j.steps.map((st, i) => `<li>${S.I('circle-check', 20)}<div><div class="mrec__head"><b>${st.t}</b><small>${st.who}</small></div><p>${j.phone[i]}</p></div></li>`).join('')}</ol>`);
    // RetailPulse (12/29, user): the HospitalityPulse line. The shopper's record opens it, each place adds to it, who serves is on the right
    const mRecLine = j => mBox('mlane mlane--stay', `<ol><li class="is-you"><i class="is-you">${S.I('user', 16)}</i><div><b>${j.base}</b><p>${j.sub}</p></div></li>${j.steps.map((st, i) => `<li><i>${S.I(j.phoneIcons[i], 16)}</i><div><div class="mlane__at"><b>${st.t}</b><span>${st.who}</span></div><p>${j.phone[i]}</p></div></li>`).join('')}</ol>`);
    const mRec = j => j.phoneIcons ? mRecLine(j) : j.phone ? mRecShort(j) : mBox('mrec', `<div class="mrec__top"><span>${S.I('user', 20)}</span><span><b>${j.base}</b>${j.sub ? `<small>${j.sub}</small>` : ''}</span></div>
          <ol>${j.steps.map(st => `<li><div class="mrec__head"><b>${st.t}</b><small>${st.who}</small></div>
            <dl>${st.fields.map(([l, v]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl></li>`).join('')}</ol>`);
    // steps in their real order, joined into one card while the same side holds them
    // Lumina (12/29, user): the children's part is the picture, a book read aloud. Grown-ups sit before and after it as short rows
    const mKids = j => {
      const g = j.steps.filter(s => s.lane === 0), [read, ask] = j.steps.filter(s => s.lane === 1);
      const head = l => `<h3>${S.I(j.lanes[l][2], 20)}${j.lanes[l][0]}</h3>`;
      const row = (s, on) => `<p class="mkid__row"><b>${s.t}</b><span>${s.m}${on ? '<i class="mkid__on" aria-hidden="true"></i>' : ''}</span></p>`;
      return mBox('mkid', `
          <div class="mkid__band">${head(0)}${row(g[0])}${row(g[1], true)}</div>
          <div class="mkid__band mkid__band--play">${head(1)}
            <div class="mkid__book" aria-hidden="true">
              <svg viewBox="0 0 140 112" preserveAspectRatio="xMidYMid slice"><rect class="k-sky" width="140" height="112"/><circle class="k-sun" cx="112" cy="26" r="11"/><path class="k-hill" d="M0 88Q40 66 84 84T140 78V112H0Z"/><path class="k-trunk" d="M55 94V58h8v36z"/><circle class="k-leaf" cx="59" cy="42" r="22"/><circle class="k-leaf2" cx="43" cy="52" r="13"/><circle class="k-leaf3" cx="75" cy="51" r="14"/><path class="k-leaf2" d="M92 74q6-6 10 0-6 6-10 0ZM22 84q6-6 10 0-6 6-10 0Z"/><path class="k-leaf" d="M82 95q6-6 10 0-6 6-10 0Z"/></svg>
              <div class="mkid__page"><i></i><i class="is-read"></i><i></i><i></i><span>${S.I('volume-2', 14)}Read to me</span></div>
            </div>
            <b>${read.t}</b><p>${read.d}</p>
            <b>${ask.t}</b><p>${ask.d}</p></div>
          <div class="mkid__band">${head(0)}${g.slice(2).map(s => row(s)).join('')}</div>`);
    };
    const mTurn = j => {
      if (j.phone === 'kids') return mKids(j);
      const groups = [];
      j.steps.forEach(st => { const g = groups[groups.length - 1]; if (g && g.lane === st.lane) g.steps.push(st); else groups.push({ lane: st.lane, steps: [st] }); });
      // EduPulse (12/29, user: the black cards shouted): one panel, one line. The team's turns are white cards with a blue mark, the agents' turns sit on the panel
      if (j.phone === 'rail') {
        const ico = l => `<i class="${l === j.you ? 'is-you' : ''}">${S.I(j.lanes[l][2] === 'sparkles' && !j.phoneSparkles ? 'bot' : j.lanes[l][2], 16)}</i>`;
        return mBox('mlane', `<p class="mlane__key">${j.lanes.map((l, n) => `<span>${ico(n)}${l[0]}</span>`).join('')}</p>
          <ol>${groups.map(g => `<li class="${g.lane === j.you ? 'is-you' : ''}">${ico(g.lane)}<div>${g.steps.map(st => `<b>${st.t}</b><p>${st.d}</p>`).join('')}</div></li>`).join('')}</ol>`);
      }
      return mBox('mturn', groups.map(g => { const [nm, , ic] = j.lanes[g.lane]; return `
          <div class="mturn__card${j.you === g.lane ? ' is-you' : j.play === g.lane ? ' is-play' : ''}" data-lane="${g.lane}"><span class="mturn__ico">${S.I(ic === 'sparkles' ? 'bot' : ic, 20)}</span>
            <div>${g.steps[0].t.startsWith(nm + ' ') ? '' : `<small>${nm}</small>`}${g.steps.map(st => `<b>${st.t}</b><p>${st.d}</p>`).join('')}</div></div>`; }).join(''));
    };
    // Watchdog (12/29, user): the switch works. The same three actions of one agent are only recorded, or the risky ones are held
    const mSwitch = j => {
      const [set, off, on] = j.segments, steps = sg => `<ul>${sg.steps.map(([t, d]) => `<li><b>${t}</b><p>${d}</p></li>`).join('')}</ul>`;
      const pane = (sg, live) => `<div class="mwd__pane${live ? '' : ' is-on'}" data-mode="${live ? 1 : 0}">
              <div class="mwd__log"><header>${S.I('bot', 20)}<b>${j.demo.who}</b><small>${sg.sub}</small></header>
                ${j.demo.rows.map(([t, risky]) => `<p><span>${t}</span><em class="${live && risky ? 'is-held' : ''}">${S.I(live && risky ? 'pause' : 'check', 16)}${live ? (risky ? 'Held' : 'Allowed') : 'Recorded'}</em></p>`).join('')}</div>
              ${steps(sg)}</div>`;
      return mBox('mwd', `<div class="mwd__set"><header><b>${set.t}</b><small>${set.sub}</small></header>${steps(set)}</div>
          <div class="mwd__card">
            <button class="mwd__switch" type="button" role="switch" aria-checked="false" aria-label="${on.t}"><b>${off.t}</b><i></i><b>${on.t}</b><small>${j.switchLabel}</small></button>
            <div class="mwd__stack">${pane(off, 0)}${pane(on, 1)}</div>
          </div>`);
    };
    // CarePulse (12/29, user): the same switch as Watchdog. Front desk on one side, clinical team on the other, one list at a time
    const mHandover = j => {
      const [off, on] = j.segments;
      return mBox('mwd', `<div class="mwd__card">
            <button class="mwd__switch" type="button" role="switch" aria-checked="false" aria-label="${on.t}"><b>${off.t}</b><i></i><b>${on.t}</b><small>${j.switchLabel}</small></button>
            <div class="mwd__stack">${[off, on].map((sg, i) => `<div class="mwd__pane${i ? '' : ' is-on'}" data-mode="${i}">
              <div class="mwd__log mwd__log--steps"><header>${S.I(i ? 'users' : 'bot', 20)}<b>${sg.sub}</b></header>
                <ul>${sg.steps.map(([t, d]) => `<li><b>${t}</b><p>${d}</p></li>`).join('')}</ul></div></div>`).join('')}</div>
          </div>`);
    };
    const mModes = j => j.demo ? mSwitch(j) : j.phone === 'switch' ? mHandover(j) : mBox('mmode', j.segments.map((sg, i) => `
          ${i === j.switchAt ? `<div class="mmode__switch"><span class="modes__toggle"><i></i></span><b>${j.switchLabel}</b></div>` : ''}
          <div class="mmode__card is-${sg.tone}"><header><b>${sg.t}</b><small>${sg.sub}</small></header>
            <ul>${sg.steps.map(([t, d]) => `<li><b>${t}</b><p>${d}</p></li>`).join('')}</ul></div>`).join(''));
    const M_FLOW = {
      baton: j => mFlow(j.steps.map(st => ({ ic: st.icon, t: st.t, d: st.draft, draft: true, who: st.who, ok: st.ok }))),
      signoff: j => j.rail ? '' : mGate(j.steps), // the rail (Defence) keeps its cards and slides
      close: mClose, semester: mTerm, record: mRec, lanes: mTurn, modes: mModes
    };
    // LegalCRM: one matter, tap a person to see their screen
    const mDesk = st => st.phone === 'slide' ? '' : mBox('mdesk', `<div class="mdesk__matter">${S.I(st.matter[0], 20)}<span><b>${st.matter[1].replace(' · ', '<br>')}</b><small>${st.matter[2]}</small></span></div>
          <div class="mdesk__tabs" role="tablist" aria-label="People on this matter">${st.desks.map((d, i) => `<button type="button" role="tab" id="mdesk-t${i}" aria-controls="mdesk-p${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}" aria-label="${d.who}, ${d.role}"><span class="ui-avatar ui-avatar--${d.av}">${d.ini}</span></button>`).join('')}</div>
          <div class="mdesk__stage">${st.desks.map((d, i) => `<div class="mdesk__screen${i ? '' : ' is-on'}" role="tabpanel" id="mdesk-p${i}" aria-labelledby="mdesk-t${i}">
            <div class="mdesk__who"><span><b>${d.who}</b><small>${d.role}</small></span><em>${d.lang}</em></div>
            <p>${d.head}</p>
            <ul>${d.items.map(([ic, t, act]) => `<li>${S.I(ic, 18)}<span>${t}</span>${act ? `<em>${act}</em>` : ''}</li>`).join('')}</ul></div>`).join('')}</div>`);
    const SEC = {
      // Film section under the photo hero (AI CRM, 12/30, as on formee.com)
      film: pg.film ? `
    <section class="tp-sec tp-hubfilm">
      <div class="container">
        <h2 class="tp-title r up">${pg.film.title}</h2>
        <p class="tp-sub r up">${pg.film.text}</p>
        <video class="tp-hubfilm__vid" src="${pg.film.src}.mp4" poster="${pg.film.src}-poster.jpg" autoplay muted loop playsinline preload="metadata" aria-label="${p.name} product film"></video>
      </div>
    </section>` : '',
      journey: pg.journey ? `
    <section class="tp-sec">
      <div class="container">
        <h2 class="tp-title r up">${pg.journey.title}</h2>
        ${pg.journey.text ? `<p class="tp-sub r up${pg.journey.textM ? ' m-hide' : ''}">${pg.journey.text}</p>${pg.journey.textM ? `<p class="tp-sub r up m-only">${pg.journey.textM}</p>` : ''}` : ''}
        ${pg.journey.type === 'joins' ? joins(pg.journey) : pg.journey.type === 'close' ? close(pg.journey) : pg.journey.type === 'season' ? season(pg.journey) : pg.journey.type === 'orgchart' ? orgchart(pg.journey) : pg.journey.type === 'phases' ? phases(pg.journey) : pg.journey.type === 'day' ? day(pg.journey) : pg.journey.type === 'stages' ? stages(pg.journey) : pg.journey.type === 'signoff' ? signoff(pg.journey) : pg.journey.type === 'baton' ? (pg.journey.look === 'cards' ? baton2(pg.journey) : baton(pg.journey)) : pg.journey.type === 'gates' ? gates(pg.journey) : pg.journey.type === 'modes' ? modes(pg.journey) : pg.journey.type === 'zones' ? zones(pg.journey) : pg.journey.type === 'lanes' ? lanes(pg.journey) : pg.journey.type === 'record' ? record(pg.journey) : pg.journey.type === 'semester' ? semester(pg.journey) : pg.journey.type === 'flow' ? `
        <ol class="tp-flow r up" style="--n:${pg.journey.steps.length};${vars(cb)}">${pg.journey.steps.map(([t, d], i) => `
          <li style="--i:${i}"><span class="tp-flow__num">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
        </ol>` : `
        <div class="tp-inside">${pg.journey.steps.map(([t, d], i) => `
          <article class="tp-inside__card r up" style="--rd:${i * .06}s"><h3>${t}</h3><p>${d}</p></article>`).join('')}
        </div>`}
        ${M_FLOW[pg.journey.type] ? M_FLOW[pg.journey.type](pg.journey) : ''}
      </div>
    </section>` : '',
      features: `
    <section class="tp-sec">
      <div class="container">
        ${pg.features ? '' : `<h2 class="tp-title r up">What ${p.name} brings</h2>`}
        ${features.some(f => isScene(f.visual) || isShot(f.visual)) ? `<div class="tp-rows">${features.map((f, i) => `
          <article class="tp-row r up${i % 2 ? ' tp-row--flip' : ''}${features.length > 5 && i >= IND_FOLD.show ? ' is-extra' : ''}">
            <div class="tp-row__copy">
              <h2>${f.title}</h2>
              <p>${f.text}</p>
              ${f.points && f.points.length ? `<ul class="tp-points">${f.points.map(x => `<li>${S.I('check', 16)}<span>${x}</span></li>`).join('')}</ul>` : ''}
            </div>
            ${isScene(f.visual) ? `<div class="tp-row__stage${f.photo || f.photoBrief ? ' tp-row__stage--photo' : ''}" style="${vars(cb)}">${f.photo ? `<img class="tp-row__photo" src="${f.photo}" alt="" loading="lazy">` : f.photoBrief ? ph(f.photoBrief, 'ph-visual--photo') : ''}<div class="scene is-active scene--still${f.still ? ' scene--free' : ''}" aria-hidden="true">${SCENES[f.visual.slice(6)]()}</div></div>` : isShot(f.visual) ? shot(f.visual.slice(5), f.alt || `${p.name}: ${f.title}`, f.fit) : ph(f.visual || f.title)}
          </article>`).join('')}
        </div>${features.length > 5 ? `
        <button class="ind-tools__all tp-rows__all" type="button">Show all ${features.length} features ${S.I('chevron-down', 18)}</button>` : ''}` : `<div class="tp-cards">${features.map((f, i) => `
          <article class="tp-card r up" style="--rd:${i * .06}s">${f.icon ? `
            <span class="tp-card__ico">${S.I(f.icon, 22)}</span>` : ''}
            <h2>${f.title}</h2>
            <p>${f.text}</p>
            ${f.points && f.points.length ? `<ul class="tp-points">${f.points.map(x => `<li>${S.I('check', 16)}<span>${x}</span></li>`).join('')}</ul>` : ''}
          </article>`).join('')}
        </div>`}
      </div>
    </section>`,
      ai: pg.ai ? `
    <section class="tp-sec tp-sec--band">
      <div class="container">
        <h2 class="tp-title r up">${pg.ai.title}</h2>
        ${pg.ai.text ? `<p class="tp-sub r up">${pg.ai.text}</p>` : ''}
        ${pg.ai.type === 'ask' ? ask(pg.ai) : pg.ai.type === 'day' ? day(pg.ai) : pg.ai.type === 'minis' ? minis(pg.ai) : pg.ai.type === 'specimen' ? specimen(pg.ai) : pg.ai.type === 'feed' ? feed(pg.ai) : `<div class="tp-bento tp-bento--type" data-tool="${p.slug}" style="${vars(cb)}">${pg.ai.items.map(([ic, t, d], i) => `
          <article class="tp-type r up${i === 0 || i === 3 ? ' is-wide' : ''}" style="--rd:${i * .06}s">
            <span class="tool-row__ico tp-type__ico">${S.I(ic, 20)}</span>
            <div><h3>${t}</h3><p>${d}</p></div>
          </article>`).join('')}
        </div>`}
      </div>
    </section>` : '',
      extra: pg.extra ? `
    <section class="tp-sec">
      <div class="container">
        <h2 class="tp-title r up">${pg.extra.title}</h2>
        ${pg.extra.text ? `<p class="tp-sub r up">${pg.extra.text}</p>` : ''}
        ${pg.extra.type === 'presets' ? presets(pg.extra) : pg.extra.type === 'teams' ? teams(pg.extra) : pg.extra.type === 'minis' ? minis(pg.extra) /* 12/17 Zira: picture cards for the audiences */ : pg.extra.type === 'views' ? `
        <div class="tp-views">${pg.extra.items.map(([t, d, sc, chip, img], i) => `
          <article class="tp-view r up" style="--rd:${i * .06}s">
            ${SCENES[sc] ? `<div class="tp-view__stage" style="${vars(cb)}"><div class="scene is-active scene--still scene--free" aria-hidden="true">${SCENES[sc]()}</div></div>` : `<div class="tp-view__stage tp-view__stage--photo">${img ? `<img src="${img}" alt="${sc.replace(/^Photo: /, '')}" loading="lazy" width="1024" height="853">` : ph(sc, 'ph-visual--photo')}${chip ? `<span class="tp-view__chip">${chip}</span>` : ''}</div>`}
            <h3>${t}</h3><p>${d}</p>
          </article>`).join('')}
        </div>` : pg.extra.type === 'handoff' ? `
        <div class="hand r up m-hide">
          <div class="hand__row hand__row--head"><span>${pg.extra.cols[0]}</span><span>${S.I(['crew-os', 'lms', 'course-design'].includes(p.slug) ? 'wand-sparkles' : 'sparkles', 14)}${pg.extra.cols[1]}</span><span>${S.I('circle-check', 14)}${pg.extra.cols[2]}</span></div>${pg.extra.items.map(([t, ai, ok]) => `
          <div class="hand__row">
            <h3 class="hand__team">${t}</h3>
            <p class="hand__draft"><span class="hand__tag">${S.I('sparkles', 12)}${pg.extra.cols[1]}</span>${ai}</p>
            <span class="hand__arrow" aria-hidden="true">${S.I('arrow-right', 18)}</span>
            <p class="hand__ok"><span class="hand__tag">${S.I('check', 12)}${pg.extra.cols[2]}</span>${ok}</p>
          </div>`).join('')}
        </div>
        <ul class="mhand m-only r up">${pg.extra.items.map(([t, ai, ok], i) => `
          <li class="mhand__item${i ? '' : ' is-open'}">
            <h3><button type="button" aria-expanded="${!i}" aria-controls="mhand-${i}">${t}${S.I('chevron-down', 20)}</button></h3>
            <div class="mhand__body" id="mhand-${i}"><div>
              <p class="mhand__draft">${S.I(['crew-os', 'lms', 'course-design'].includes(p.slug) ? 'wand-sparkles' : 'file-text', 16)}<span><small>${pg.extra.cols[1]}</small>${ai}</span></p>
              <p class="mhand__ok">${S.I('check', 16)}<span><small>${pg.extra.cols[2]}</small>${ok}</span></p>
            </div></div>
          </li>`).join('')}
        </ul>` : pg.extra.type === 'roles' ? `<div class="tp-roles">${pg.extra.items.map(([ic, t, d], i) => `
          <article class="tp-role r up" style="--rd:${(i % 3) * .06}s"><span class="tp-role__ico">${S.I(ic, 22)}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}
        </div>` : `<div class="tp-photos">${pg.extra.items.map(([ic, t, d, v, img], i) => `
          <article class="tp-photo r up" style="--rd:${i * .06}s">
            <div class="tp-photo__media">${img ? `<img src="${img}" alt="${(v || t).replace(/^Photo: /, '')}" loading="lazy" width="822" height="616">` : ph(v || t, 'ph-visual--photo')}<span class="tp-photo__badge">${S.I(ic, 22)}</span></div>
            <h3>${t}</h3><p>${d}</p>
          </article>`).join('')}
        </div>`}
      </div>
    </section>` : '',
      pricing: p.external || p.status ? '' : p.slug === 'ai-crm' ? crmPriceList(p, b) : isContact(p) ? seeAllFoot(contactPricing(p, b), b) : pg.plans ? seeAllFoot(planTable(p, b), b) : bundleTable(b, p), // 12/10: See all pricing under every tool's pricing, like the industry pages
      faq: pg.faq ? `
    <section class="faq">
      <div class="container faq__grid">
        <div class="faq__head"><h2 class="r up">${p.faqName || p.short} questions</h2></div>
        <div class="faq__list r up" style="--rd:.1s">${S.faqHTML(pg.faq)}</div>
      </div>
    </section>` : '',
      // Optional sections (2026-11-28): a one-line promise with pills, and plain principle cards.
      // AI CRM basics (12/13 v3): what a buyer gets, four benefit cards, each with a small screen showing it (one example customer).
      // v1 (four abstract features) was too vague for the user. Names, times and the booking are examples.
      basics: pg.basics && pg.basics.type === 'tour' ? cbTour(pg.basics, b) : pg.basics ? `
    <section class="tp-sec crm-basics" style="${vars(cb)}">
      <div class="container">
        <h2 class="tp-statement__title r up">${pg.basics.title}</h2>
        ${pg.basics.text ? `<p class="tp-sub r up">${pg.basics.text}</p>` : ''}
        <ul class="cb-grid r up">${pg.basics.steps.map(([t, d, ui]) => `<li>
          <div class="cb-ui">${CB_UI[ui] ? CB_UI[ui]() : ''}</div>
          <b>${t}</b><p>${d}</p>
        </li>`).join('')}</ul>
        ${pg.basics.foot ? `<p class="cb-foot r up">${pg.basics.foot}</p>` : ''}
      </div>
    </section>` : '',
      // AI CRM editions directory (v4, 12/09): one card per edition; editions with a page link to it, the rest to a demo request; e.from = where that edition's own plans start (same as its page)
      editions: pg.editions ? `
    <section class="tp-sec" id="editions">
      <div class="container">
        <div class="tp-more-head crm-eds-head r up"><div><h2 class="tp-title">${pg.editions.title}</h2>
        ${pg.editions.text ? `<p class="tp-sub">${pg.editions.text}</p>` : ''}</div>
        ${ED_LAYOUT === 'cards' ? `<label class="ind-select"><span class="sr-only">Industry</span><select id="edInd"><option value="">All industries</option>${[...new Set(CRM_EDITIONS.map(e => e.ind))].sort((x, y) => x.localeCompare(y)).map(ind => `<option>${ind}</option>`).join('')}</select>${S.I('chevron-down', 24)}</label>` : ''}</div>
        ${ED_LAYOUT === 'cards' ? `<ul class="crm-eds r up" data-ind="${b.id}" style="${vars(b)}">${CRM_EDITIONS.slice().sort((x, y) => x.name.localeCompare(y.name)).map(e => `
          <li data-ed-ind="${e.ind}"><a class="crm-ed" href="${e.page ? U.tool(e) : U.demo(b.id, e.name)}">
            <span class="crm-ed__top"><span class="app-icon app-icon--sm" data-ind="${lookOf(e.slug).id}" style="${vars(lookOf(e.slug))}">${S.I(e.icon, 18)}</span><small>${e.ind}</small></span>
            <b>${e.name}</b><span class="crm-ed__sum">${e.summary}</span>
            <span class="crm-ed__go">${e.page ? 'View edition' : 'Request a demo'} ${ARROW}</span>
          </a></li>`).join('')}
        </ul>` : `
        <div class="ed-chips r up" role="group" aria-label="Filter editions">
          <button class="tool-chip is-on" type="button" data-g="" aria-pressed="true">All<span>${CRM_EDITIONS.length}</span></button>${ED_GROUPS.map(([g, list]) => `
          <button class="tool-chip" type="button" data-g="${g}" aria-pressed="false">${g}<span>${list.length}</span></button>`).join('')}
        </div>
        <ul class="ed-list${ED_DESC ? '' : ' ed-list--short'} r up">${CRM_EDITIONS.slice().sort((x, y) => x.name.localeCompare(y.name)).map(e => `
          ${edItem(e)}`).join('')}
        </ul>`}
      </div>
    </section>` : '',
      statement: pg.statement && pg.statement.type === 'core' ? coreSec(pg.statement, b) : pg.statement && pg.statement.type === 'relay' ? relaySec(pg.statement, b) : pg.statement && pg.statement.type === 'local' ? localSec(pg.statement, b) : pg.statement && pg.statement.type === 'route' ? routeSec(pg.statement, b) : pg.statement && pg.statement.type === 'reel' ? reelSec(pg.statement, b) : pg.statement && pg.statement.type === 'hub' ? hubSec(pg.statement, b) : pg.statement && pg.statement.type === 'twin' ? twinSec(pg.statement, b) : pg.statement && pg.statement.type === 'mosaic' ? mosaicSec(pg.statement, b) : pg.statement && pg.statement.type === 'preset' ? presetSec(pg.statement, b) : pg.statement && pg.statement.type === 'desk' ? deskSec(pg.statement, b) : pg.statement ? `
    <section class="tp-sec tp-statement" style="${vars(cb)}">
      <div class="container">
        <h2 class="tp-statement__title r up">${pg.statement.title}</h2>
        ${pg.statement.text ? `<p class="tp-sub r up">${pg.statement.text}</p>` : ''}
        ${pg.statement.items ? `<ul class="tp-statement__pills r up">${pg.statement.items.map(([ic, t]) => `<li>${S.I(ic, 18)}<span>${t}</span></li>`).join('')}</ul>` : ''}
      </div>
    </section>` : '',
      principles: pg.principles ? `
    <section class="tp-sec${(pg.order || [])[(pg.order || []).indexOf('principles') - 1] === 'ai' ? ' tp-sec--after-ai' : ''}">
      <div class="container">
        <h2 class="tp-title r up">${pg.principles.title}</h2>
        ${pg.principles.text ? `<p class="tp-sub r up">${pg.principles.text}</p>` : ''}
        ${pg.principles.type === 'stays' ? stays(pg.principles) : pg.principles.type === 'locks' ? locks(pg.principles) : pg.principles.type === 'chat' ? chatRules(pg.principles) : pg.principles.type === 'rules' ? `<ol class="rules r up">${pg.principles.items.map(([ic, t, d]) => `<li><b>${t}</b><p>${d}</p></li>`).join('')}</ol>` : `<div class="tp-cards tp-cards--3">${pg.principles.items.map(([ic, t, d], i) => `
          <article class="tp-card r up" style="--rd:${i * .06}s"><span class="tool-row__ico">${S.I(ic, 18)}</span><h2>${t}</h2><p>${d}</p></article>`).join('')}
        </div>`}
      </div>
    </section>` : '',
      // places (12/10): where the product is used, as photos. Placeholders show the photo brief until item.src is set.
      // pg.places: { title, text, items: [{ chip, src, brief }] } (first item is the large photo)
      places: pg.places ? `
    <section class="tp-sec">
      <div class="container">
        <h2 class="tp-title r up">${pg.places.title}</h2>
        ${pg.places.text ? `<p class="tp-sub r up">${pg.places.text}</p>` : ''}
        <div class="plc r up">${pg.places.items.map((it, i) => `
          <figure class="plc__item${i === 0 ? ' plc__item--lead' : ''}">${it.src ? `<img src="${it.src}" alt="" loading="lazy">` : `<div class="plc__ph">${S.I('image', 20)}<b>Photo ${i + 1}</b><span>${it.brief}</span></div>`}<figcaption>${it.chip}</figcaption></figure>`).join('')}
        </div>
      </div>
    </section>` : '',
    };
    const ORDER = pg.order || ['journey', 'features', 'ai', 'extra', 'pricing', 'faq'];
    // Photo hero (AI CRM, 12/10): a page that lists editions opens like an industry page, with a wide photo instead of the product film.
    // heroPhoto: the AI CRM banner (12/13, exported from Figma 344:41534 with its crop and brightness).
    if (p.heroPhoto) return `
    ${S.pageHero({ title: p.name, sub: p.desc, crumbs: [['Industries', U.industries], [b.name, U.industry(b.id)], [p.short]],
      actions: `<a class="btn btn--md" href="${U.demo(b.id, p.name)}"><span>Request a demo</span></a><a class="btn btn--md btn--outline" href="#pricing"><span>See pricing</span></a>`,
      extra: `<div class="ind-hero-photo fade-in"><img src="${p.heroPhoto}" alt="" width="2560" height="800"></div>` })}
    ${ORDER.map(k => SEC[k] || '').join('')}`;
    return `
    <section class="hero page-hero tool-hero">
      <div class="container tool-hero__grid${FILMS[p.slug] ? ' tool-hero__grid--film' : ''}">
        <div class="page-hero__inner">
          <nav class="crumbs fade-in" aria-label="Breadcrumb"><a href="${U.industries}">Industries</a><i>›</i>${S.ACROSS.includes(p.slug) ? `<span class="crumbs__group">Across industries</span>` : `<a href="${U.industry(b.id)}">${b.name}</a>`}<i>›</i>${crmParent ? `<a href="${U.tool(crmParent)}">${crmParent.short}</a><i>›</i>` : ''}<span>${p.short}</span></nav>
          <h1 class="page-hero__title fade-in">${p.name}</h1>
          <p class="page-hero__sub fade-in">${p.desc}</p>
          ${pg.builtWith ? `<p class="tp-built fade-in">${S.I('building-2', 16)}<span>${pg.builtWith}</span></p>` : ''}
          ${!p.external ? demoActions(p, b) : (NOTIFY.includes(p.slug) || !p.status) ? notifyHTML(p) : `<div class="page-hero__actions fade-in">${p.status ? `<a class="btn btn--md btn--outline" href="${U.contact(b.id, p.name)}"><span>Talk to Our Team</span></a>` : isContact(p) ? `<a class="btn btn--md" href="${U.contact(b.id, p.name)}"><span>Talk to Our Team</span></a>` : (p.external ? `<a class="btn btn--md" href="${p.href}" target="_blank" rel="noopener"><span>Visit ${p.name}</span>${EXT}</a>` : `<a class="btn btn--md" href="${U.pricing}"><span>Start free</span></a>`)}</div>`}
          ${p.status ? `<div class="page-hero__tags fade-in">${tag(p)}</div>` : ''}
        </div>
        ${FILMS[p.slug] ? `<video class="tp-filmvid fade-in" src="${FILMS[p.slug]}.mp4" poster="${FILMS[p.slug]}-poster.jpg" autoplay muted loop playsinline preload="metadata" aria-label="${p.name} product film"></video>` : `
        <div class="tp-frame tp-frame--light fade-in" data-ind="${cb.id}" style="${vars(cb)}">
          <div class="tp-frame__bar"><i></i><i></i><i></i><span>${pg.filmLabel || p.short}</span></div>
          <div class="tp-frame__body tp-frame__body--film">${filmSoon}</div>
        </div>`}
      </div>
    </section>
    ${ORDER.map(k => SEC[k] || '').join('')}
    ${others.length ? `
    <section class="tp-sec tp-sec--more">
      <div class="container">
        ${crmParent ? `<div class="tp-more-head r up"><h2 class="tp-title">Other AI CRM editions</h2><a class="btn btn--md btn--outline" href="${U.tool(crmParent)}"><span>See all editions</span>${ARROW}</a></div>` : `<h2 class="tp-title r up">More for ${b.name}</h2>`}
        <ul class="tp-more r up${crmParent ? ' m-hide' : ''}">${others.map(o => `
          <li${shown.includes(o) ? '' : ' class="m-hide"'}><a class="ind-big__tool" href="${U.tool(o)}"${o.external ? ' target="_blank" rel="noopener"' : ''}>
            <span class="ind-big__tool-text"><b>${o.name}${tag(o)}</b><small>${o.summary}</small></span>
            <span class="ind-big__tool-go${o.external ? ' is-ext' : ''}">${o.external ? EXT : ARROW}</span>
          </a></li>`).join('')}
        </ul>${crmParent ? `
        <div class="ed-more m-only">
          <div class="ed-chips r up" role="group" aria-label="Filter editions">
            <button class="tool-chip is-on" type="button" data-g="" aria-pressed="true">All<span>${others.length}</span></button>${ED_GROUPS.map(([g, list]) => [g, others.filter(o => list.includes(o.slug)).length]).filter(x => x[1]).map(([g, n]) => `
            <button class="tool-chip" type="button" data-g="${g}" aria-pressed="false">${g}<span>${n}</span></button>`).join('')}
          </div>
          <ul class="ed-list ed-list--short r up">${others.map(o => edItem(o, !shown.includes(o))).join('')}</ul>
          <button class="ind-tools__all ed-more__all" type="button">Show all ${others.length} editions ${S.I('chevron-down', 18)}</button>
        </div>` : shown.length < others.length ? `
        <a class="btn btn--md btn--outline tp-more__all m-only" href="${U.industry(b.id)}"><span>See all ${b.name} tools</span>${ARROW}</a>` : ''}
      </div>
    </section>` : ''}
    ${S.ctaBand(`Interested in ${p.name}?`, 'Book a walkthrough with the Formee team, or send us a question.', b.id, p.name)}`;
  };

  /* ---------- Pricing ---------- */
  R.pricing = () => {
    // Compare table (2026-12-01, after the Pulse "Compare plans" Figma): plan header row with price and button, grouped rows, recommended column tinted.
    const REC = 'standard';
    const cmpRow = id => PRICING.comparison.find(r => r.label === id);
    const annualRow = { label: `Annual billing, ${PRICING.annualDiscount}% off`, values: Object.fromEntries(PRICING.tiers.map(t => [t.id, t.contact_sales ? 'By arrangement' : true])) };
    const CMP_GROUPS = [
      ['Trial and billing', [cmpRow('Free trial'), cmpRow('30-day money-back guarantee'), annualRow, cmpRow('Industry bundles at 25% off')]],
      ['Account and data', [cmpRow('One Formee account for every tool'), cmpRow('Hosted on Microsoft Azure')]],
      ['Usage and support', [cmpRow('Credits and usage'), cmpRow('Features included'), cmpRow('Support')]]
    ];
    const cmpCell = v => v === true ? `<span class="cmp2-yes" aria-label="Included">${S.I('check', 18)}</span>` : v === false ? '<span class="cmp2-no">-</span>' : /^To be set/.test(v) ? '<span class="cmp2-tbd">To be set</span>' : `<b>${v}</b>`;
    const cmpTable = () => `
        <div class="cmp2 r up">
          <table class="cmp2-table">
            <thead><tr><th class="cmp2-note">All prices in US dollars, per tool per month. Rows marked To be set are still being decided by Formee.</th>${PRICING.tiers.map(t => `
              <th class="${t.id === REC ? 'is-rec' : ''}"><span class="cmp2-name">${t.name}</span>
                <span class="cmp2-price">${t.contact_sales ? '<b>Custom</b>' : `<b>${priceSpan(t.monthly, t.annual_monthly)}</b><small>/month</small>`}</span>
                <a class="btn btn--md${t.id === REC ? '' : ' btn--outline'}" href="${t.contact_sales ? U.contact() : U.cart(t.id)}"><span>${t.contact_sales ? 'Talk to Our Team' : 'Start free'}</span></a>
              </th>`).join('')}</tr></thead>
            ${CMP_GROUPS.map(([g, rows]) => `<tbody>
              <tr class="cmp2-group"><th>${g}</th>${PRICING.tiers.map(t => `<td class="${t.id === REC ? 'is-rec' : ''}"></td>`).join('')}</tr>
              ${rows.filter(Boolean).map(r => `<tr><th>${r.label}</th>${PRICING.tiers.map(t => `<td class="${t.id === REC ? 'is-rec' : ''}">${cmpCell(r.values[t.id])}</td>`).join('')}</tr>`).join('')}
            </tbody>`).join('')}
          </table>
        </div>`;
    const cell = v => v === true ? `<span class="cmp-yes" aria-label="Included">${S.I('check', 18)}</span>` : v === false ? '<span class="cmp-no">-</span>' : v;
    return `
    ${S.pageHero({ title: 'Simple pricing, per tool.', sub: `Most software tools start with a free trial, and robot and on-site services are planned with the Formee team. Save up to ${PRICING.annualDiscount}% with annual billing, and ${PRICING.bundleDiscount}% with an industry bundle.` })}
    <section class="section">
      <div class="container">
        <div class="pricing-controls pricing-controls--split r up">
          ${S.billingToggleHTML('billingPage')}
          <label class="ind-select"><span>Your industry</span><select id="${V2 ? 'priceIndustry2' : 'priceIndustry'}"><option value="">All industries</option>${indOrdered().map(b => `<option value="${b.id}">${b.name}</option>`).join('')}</select>${S.I('chevron-down', 24)}</label>
        </div>
        <div class="price-pane" data-pane="tools">${V2 ? v2Page() : allPrices()}</div>
        <div id="industryPricing" hidden></div>
        <div class="plan-foot r up">
          <div class="plan-foot__inc">
            <h3>Every plan includes</h3>
            <ul>${['Free trial on most tools', `${PRICING.moneyBackDays}-day money-back guarantee`, `Save up to ${PRICING.annualDiscount}% with annual billing`, 'One account for every tool', 'Hosted on Microsoft Azure'].map(t => `<li>${S.I('check', 16)}${t}</li>`).join('')}</ul>
          </div>
          <div class="plan-foot__ent">
            <div><h3>Enterprise</h3><p>Custom terms, billing and onboarding for larger organisations.</p></div>
            <a class="btn btn--md btn--outline" href="${U.contact()}"><span>Talk to Our Team</span></a>
          </div>
        </div>
        <p class="pricing__note r up" id="pricingPending">${PRICING.pending}.</p>
      </div>
    </section>
    <!-- Industry bundles section removed 2026-12-03 (user): bundles show in the price list and on the chosen industry -->
    <!-- Compare plans removed 2026-12-03 (user): plan rows were mostly "To be set"; what every plan includes and Enterprise sit under the price list. Bring it back when plan features are set. -->
    <!-- Payment, tax and trust removed 2026-12-03 (user): checkout is not live yet. paySection() below keeps it; call it here again at launch. -->
    <section class="faq">
      <div class="container faq__grid">
        <div class="faq__head"><span class="eyebrow r up">FAQ</span><h2 class="r up" style="--rd:.06s">Pricing questions</h2></div>
        <div class="faq__list r up" style="--rd:.1s">${S.faqHTML(S.BUY_ON ? PRICING_FAQ_LAUNCH : PRICING_FAQ)}</div>
      </div>
    </section>
    ${S.ctaBand('Questions about pricing?', 'The Formee team will walk you through the plans, or answer your question.')}`;
  };

  // Payment, tax and trust (pricing page), off until checkout opens at launch (2026-12-03). Put ${paySection()} back after the price list.
  const paySection = () => `
    <section class="section section--tint">
      <div class="container">
        ${head('Payment, tax and trust', 'Everything you need to know before checkout.')}
        <div class="pay-grid">
          <article class="pay-card r up"><span class="pay-card__icon">${S.I('credit-card', 20)}</span><h3>Payment methods</h3><p>Pay by card, Apple Pay or Google Pay, all through Stripe.</p><div class="chip-row">${PRICING.paymentMethods.map(m => `<span class="ui-chip">${m}</span>`).join('')}</div></article>
          <article class="pay-card r up" style="--rd:.06s"><span class="pay-card__icon">${S.I('receipt', 20)}</span><h3>Tax and currency</h3><p>Prices are in US dollars. Tax, GST or VAT is calculated from your billing address and shown before you submit payment. One invoice for your whole stack.</p></article>
          <article class="pay-card r up" style="--rd:.12s"><span class="pay-card__icon">${S.I('rotate-ccw', 20)}</span><h3>Free trial and refunds</h3><p>Most tools start with a free trial (14 days, Plotara 30): add a card to start, nothing is charged until the trial ends. ${PRICING.moneyBackDays}-day money-back guarantee on your first payment.</p></article>
          <article class="pay-card r up"><span class="pay-card__icon">${S.I('lock', 20)}</span><h3>Secure payments</h3><p>Payments are handled by Stripe. Formee never sees or stores your card details. Hosted on Microsoft Azure.</p></article>
          <article class="pay-card r up" style="--rd:.06s"><span class="pay-card__icon">${S.I('map-pin', 20)}</span><h3>Where your data is kept</h3><p>Formee tools are hosted on Microsoft Azure. If your organisation needs its data kept in a particular country, talk to the Formee team before you buy.</p></article>
          <article class="pay-card r up" style="--rd:.12s"><span class="pay-card__icon">${S.I('coins', 20)}</span><h3>Credits and usage</h3><p>What a credit or usage unit covers is set per tool. Amounts per plan are still to be set by Formee.</p></article>
        </div>
      </div>
    </section>
`;

  /* ---------- About ---------- */
  R.about = () => `
    ${S.pageHero({ title: 'Practical AI, private by design.', sub: 'Formee builds AI tools for 8 industries and brings them together on one secure platform.', crumbs: [['Home', U.home], ['About']] })}
    <section class="section">
      <div class="container about-split">
        <div><span class="eyebrow r up">Why Formee exists</span><h2 class="r up" style="--rd:.06s">AI that fits your industry, and keeps data safe.</h2></div>
        <div class="about-split__text r up" style="--rd:.1s">
          <p>Teams need AI that fits their industry and keeps data safe. Too often, safe AI adoption is held back by privacy and compliance questions, work is spread across separate apps with no shared view, and information lives in many separate places.</p>
          <p class="about-split__strong">Formee brings it together: AI tools for eight industries, on one secure platform.</p>
        </div>
      </div>
    </section>
    <section class="section section--tint">
      <div class="container">
        ${head('What we offer', `${TOOLS} AI tools, each built for the way its industry works.`)}
        <div class="offer-list">${BUSINESSES.map((b, i) => `
          <a class="offer-row r up" href="${U.industry(b.id)}" style="${vars(b)}">
            <span class="offer-row__num">${pad(i + 1)}</span>
            <span class="offer-row__name"><span class="ind-icon">${S.I(b.icon, 18)}</span>${b.name}</span>
            <span class="offer-row__tools">${b.products.map(p => p.name).join(', ')}</span>
            ${ARROW}
          </a>`).join('')}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        ${head('How we build', 'Every Formee tool sits on the same secure foundation.', 'Every Formee tool is designed with privacy in mind from the start. Every tool runs on a modern, secure cloud, with hosting options across multiple countries on Microsoft Azure.')}
        <div class="trust__grid">${S.trustHTML()}</div>
      </div>
    </section>
    ${S.ctaBand('Interested in a tool?', 'Book a walkthrough with the Formee team, or send us a question.')}`;

  /* ---------- Contact ---------- */
  // Phone numbers by country (from the team, 2026-11-26). Empty = placeholder until the number arrives.
  const OFFICES = [
    ['Australia (Melbourne)', '+61 430 156 150'],
    ['USA', '+1 (847) 650-7505'],
    ['Japan', '+1 786-591-1494'],
    ['China', '+86 186 1862 6141'],
    ['India', '+91 81479 99137']
  ];
  R.contact = () => `
    <section class="hero page-hero contact-hero">
      <div class="hero__bg" aria-hidden="true"><div class="hero__wash"></div><div class="hero__glow hero__glow--blue"></div><div class="hero__glow hero__glow--pink"></div><div class="hero__glow hero__glow--violet"></div><div class="hero__fade"></div></div>
      <div class="container contact-split">
        <div class="contact-split__intro">
          <h1 class="page-hero__title fade-in">${q.get('topic') === 'demo' ? 'Request a demo.' : 'Contact Formee.'}</h1>
          <p class="page-hero__sub fade-in">${q.get('topic') === 'demo' ? 'Tell us which tools you would like to see. The Formee team will walk you through them with your own use in mind.' : 'Questions about a tool, pricing or your industry? Send us a message and we will get back to you by email.'}</p>
          <div class="contact-info fade-in">
            <div class="contact-info__row"><h3>Email</h3>${(m => `<a href="mailto:${m}">${m}</a>`)(q.get('topic') === 'demo' ? 'sales@formee.com' : 'info@formee.com')}</div>
            <div class="contact-info__row"><h3>Phone</h3><ul class="contact-phones">${OFFICES.map(([c, n]) => `<li><span>${c}</span>${n ? `<a href="tel:${n.replace(/[^+\d]/g, '')}">${n}</a>` : '<em>Number coming soon</em>'}</li>`).join('')}</ul></div>
          </div>
        </div>
        ${S.contactFormHTML({ title: 'Send a message', sub: 'Fields marked optional can be left blank.' })}
      </div>
    </section>`;

  /* ---------- Legal pages (2026-12-02): title and "On this page" list on the left, sections with dividers on the right.
     Same structure as the Pulse Terms of Use frame; plain background. Text from the CEO site, draft for legal review. ---------- */
  const legalPage = (title, sections, date = '3 December 2026', draft = '') => `
    <section class="legal2">
      <div class="container legal2__grid">
        <aside class="legal2__side">
          <div class="legal2__head"><h1 class="legal2__title">${title}</h1>
          <p class="legal2__meta">Last updated: ${date}</p></div>
          <nav class="legal2__toc" aria-label="On this page"><button class="legal2__toggle m-only" type="button" aria-expanded="false">On this page${S.I('chevron-down', 24)}</button><b>On this page</b>${sections.map(([id, h], i) => `<a href="#${id}"${i ? '' : ' class="is-on"'}>${h}</a>`).join('')}</nav>
          <p class="legal2__note">${draft}Text in [square brackets] must be completed by Formee, and the whole document should be reviewed by a qualified lawyer before launch.</p>
        </aside>
        <div class="legal2__sections">${sections.map(([id, h, body]) => `
          <section class="legal2__sec" id="${id}"><h2>${h}</h2>${body}</section>`).join('')}
        </div>
      </div>
    </section>`;

  R.privacy = () => {
    const contactLink = `<a href="${U.contact()}">contact form</a>`;
    return legalPage('Privacy notice', [
      ['who-we-are', 'Who we are', `
          <p>This website is operated by [legal company name], [registered address] (“Formee”, “we”, “us”). You can reach us through the ${contactLink}.</p>`],
      ['what-we-collect', 'What we collect', `
          <ul>
          <li><b>Demo requests and enquiries:</b> your name, email address, organisation, job title, country, industry, the tool you are interested in, your message, and your agreement to this notice.</li>
          <li><b>Your Formee account:</b> your name, email address, organisation and a securely hashed version of your password. We never store your password itself.</li>
          <li><b>Orders and billing:</b> the tools, plan, billing period and Azure data region you choose; your company name, billing address and tax ID; your subscriptions, invoices and refunds.</li>
          <li><b>Payments:</b> card and wallet payments are handled by Stripe, and PayPal payments by PayPal. We never receive or store your card details. We keep the references Stripe and PayPal give us so we can match payments to your account.</li>
          </ul>`],
      ['how-we-use-it', 'How we use it', `
          <ul>
          <li>To respond to your demo request or enquiry.</li>
          <li>To create and secure your account, verify your email address and let you reset your password.</li>
          <li>To provide the tools you buy, bill you, send invoices, and handle trials, cancellations and refunds.</li>
          <li>To keep the website secure, for example by limiting repeated sign-in attempts and form submissions.</li>
          </ul>
          <p>We do not sell your details. [Describe any marketing use, and the opt-in that applies, if Formee intends to send marketing emails.]</p>`],
      ['who-we-share-it-with', 'Who we share it with', `
          <p>Stripe and PayPal, to take payments and calculate tax; Microsoft Azure, which hosts this website and its database; and our email provider, to send account and billing emails. [List any other processors.]</p>`],
      ['where-it-is-stored', 'Where it is stored', `
          <p>formee.com is hosted on Microsoft Azure. Account and billing records are stored in Azure Database for PostgreSQL in [Azure region]. Data from the tools you buy is kept in the Azure data region you choose at checkout. Data is encrypted in transit and at rest.</p>`],
      ['how-long-we-keep-it', 'How long we keep it', `
          <p>Enquiry and demo request records: [retention period]. Account data: while your account is open, then [retention period]. Invoices and billing records: as long as tax law requires, [period].</p>`],
      ['cookies', 'Cookies', `
          <p>When you log in we set two strictly necessary cookies: one keeps you signed in securely, and one tells the page to show “Account” instead of “Log in”. Your cart is kept in your browser’s storage. We do not use analytics or advertising cookies. If that changes, we will ask for your consent before any non-essential cookies load, and update this notice.</p>`],
      ['your-rights', 'Your rights', `
          <p>Depending on where you live, data protection laws such as Malaysia’s Personal Data Protection Act 2010 and the EU General Data Protection Regulation give you rights to access, correct and request deletion of your personal data, and to withdraw consent. To use these rights, contact us through the ${contactLink}. [Add the name or role of the data protection officer, if required.]</p>`],
      ['changes', 'Changes', `
          <p>We will post any changes to this notice on this page and update the date above.</p>`]
    ], '[date of publication]', 'Draft for legal review. ');
  };

  R.terms = () => legalPage('Terms of Use', [
      ['about-these-terms', 'About these terms', `
          <p>These terms apply to your use of the formee.com website and to subscriptions bought on it, sold by [legal company name], [registered address]. [Add or link the service terms that govern use of the Formee tools themselves.]</p>`],
      ['using-this-website', 'Using this website', `
          <ul>
          <li>You may browse the website and use its forms for genuine enquiries.</li>
          <li>You must not misuse the website, attempt to break its security, or send automated or bulk submissions.</li>
          <li>Information you submit must be accurate and must not infringe anyone else’s rights.</li>
          </ul>`],
      ['your-account', 'Your account', `
          <p>You need a Formee account to buy a subscription. Keep your password secret; you are responsible for activity in your account. You must verify your email address before checkout.</p>`],
      ['subscriptions', 'Subscriptions, prices and billing', `
          <ul>
          <li>Prices are shown on the <a href="${U.pricing}">pricing page</a> in US dollars, per tool, and exclude tax. Tax, GST or VAT is calculated from your billing address and shown before you pay.</li>
          <li>You can pay monthly, or annually at 20% off. Industry bundles cost 25% less than the same tools bought separately.</li>
          <li>Each tool, or industry bundle, is its own subscription with its own start date, renewal date and invoice, so you can change or cancel one without affecting the others. Subscriptions renew automatically at the end of each billing period until cancelled.</li>
          <li>Payments are processed securely by Stripe (cards, Apple Pay, Google Pay). Formee does not see or store card details.</li>
          <li>We may change prices for future billing periods with [notice period] notice by email.</li>
          </ul>`],
      ['trial', 'Free trial', `
          <ul>
          <li>Software tools start with a free trial, once per tool per account: 14 days on most tools, 30 days on Plotara and Well-being & Fitness CRM. Some tools, such as Lumina for Kids, start on a paid plan straight away. The pricing page shows the trial for each tool. Robot and on-site services are planned and priced with the Formee team.</li>
          <li>Every trial starts with a card on file. Each tool is charged when its own trial ends, unless you cancel that subscription before then.</li>
          <li>If you cancel during the free trial, you are not charged.</li>
          </ul>`],
      ['money-back', '30-day money-back guarantee', `
          <ul>
          <li>If you are not satisfied, you can ask for a full refund of your first payment on a subscription within 30 days of that payment.</li>
          <li>To ask for a refund, <a href="${U.contact()}">contact us</a> from the email address on your account and tell us which tool it is for. It is paid back to the card you paid with, and that subscription ends when the refund is issued.</li>
          <li>The guarantee applies to the first payment only, once per subscription. Later payments are not refundable except where the law requires.</li>
          </ul>`],
      ['changing-or-cancelling', 'Changing or cancelling', `
          <ul>
          <li>Moving a tool to a higher plan takes effect at once, with the difference charged pro rata. Adding another tool starts a new subscription for that tool.</li>
          <li>Moving a tool to a lower plan takes effect at the end of its current billing period.</li>
          <li>You can cancel any tool from your account at any time. You keep access to it until the end of the period you have paid for; we do not refund partial periods, apart from the money-back guarantee above.</li>
          <li>If a payment fails, we retry it and email you. If it still cannot be collected, access may be suspended until it is paid.</li>
          </ul>`],
      ['content', 'Content', `
          <p>The text, design and logos on this website belong to Formee or its licensors. Product descriptions are for general information and may change as tools develop.</p>`],
      ['links', 'Links', `
          <p>This website may link to other websites. We are not responsible for their content.</p>`],
      ['liability', 'Liability', `
          <p>[Liability wording to be provided by Formee’s legal adviser.]</p>`],
      ['governing-law', 'Governing law', `
          <p>These terms are governed by the laws of [jurisdiction].</p>`],
      ['contact', 'Contact', `
          <p>Questions about these terms? Use the <a href="${U.contact()}">contact form</a>.</p>`]
    ]);

  // Inner pages use a light top area (no dark gradient); the header switches to dark text to match
  document.body.classList.add('page-light');
  const FA = window.FAccount; // Buy flow pages (login, signup, cart) live in account.js
  main.innerHTML = (R[page] || (FA && FA[page]) || R.industries)();
  // Start free buttons are inactive for now (2026-12-02): no self-serve trial yet. Same look as the Figma Actions / Button Style=Inactive.
  const inactivate = root => root.querySelectorAll('a.btn').forEach(a => {
    if (!/^Start (free|free trial|\d+-day free trial)$/.test(a.textContent.trim())) return;
    const s = document.createElement('span');
    s.className = a.className.replace(/\bbtn--(outline|white|glass-light)\b/g, '').trim() + ' btn--inactive';
    s.setAttribute('aria-disabled', 'true'); s.innerHTML = a.innerHTML; a.replaceWith(s);
  });
  if (!S.BUY_ON || !S.TRIAL_ON) inactivate(main);
  // AI CRM page (12/10): industry filter on the "Pick your edition" grid
  const edInd = $('#edInd', main);
  if (edInd) edInd.addEventListener('change', () => $$('.crm-eds > li', main).forEach(li => { li.hidden = !!edInd.value && li.dataset.edInd !== edInd.value; }));
  // Phones: "Show all N ..." opens the rest of a list and turns into "Show less". set(open) shows or hides the extra items and returns the first of them.
  const foldList = (bt, set) => {
    const label = bt.firstChild, all = label.textContent;
    bt.setAttribute('aria-expanded', 'false');
    bt.addEventListener('click', () => {
      const open = bt.getAttribute('aria-expanded') !== 'true', y = bt.getBoundingClientRect().top;
      const first = set(open);
      bt.setAttribute('aria-expanded', String(open)); label.textContent = open ? 'Show less ' : all;
      if (open) { const a = first && $('a', first); if (a) a.focus({ preventScroll: true }); }
      // Folding: the button stays under the finger, with the short list right above it
      else scrollBy({ top: bt.getBoundingClientRect().top - y, behavior: 'instant' });
    });
  };
  const edChips = $('.ed-chips', main), edAll = $('.ed-more__all', main);
  if (edChips) edChips.addEventListener('click', ev => {
    const c = ev.target.closest('.tool-chip'); if (!c) return;
    $$('.tool-chip', edChips).forEach(x => { x.classList.toggle('is-on', x === c); x.setAttribute('aria-pressed', String(x === c)); });
    // Edition pages on phones: "All" keeps the short list until "Show all" is pressed, a group shows every one of its editions
    $$('.ed-list > li', main).forEach(li => { li.hidden = c.dataset.g ? li.dataset.g !== c.dataset.g : 'fold' in li.dataset && edAll.getAttribute('aria-expanded') !== 'true'; });
    if (edAll) edAll.hidden = !!c.dataset.g;
  });
  if (edAll) foldList(edAll, open => {
    const more = $$('.ed-list > li[data-fold]', main);
    more.forEach(li => { li.hidden = !open; });
    return more[0];
  });
  // Plan cards: the lead line can wrap to two lines on some cards, which pushed their buttons lower (Primeform, Plotara).
  // Give every lead in a row the height of the tallest so prices and buttons line up (2026-12-03, same as Figma).
  const alignLeads = (root = main) => $$('.pr-cards', root).forEach(row => {
    // Every part above the button gets the height of the tallest in the row: lead, price, note, bundle line, tool lines
    [':scope > .pr-card > h3', ':scope > .pr-card > p:not(.pr-card__note)', ':scope > .pr-card > .pr-card__price', ':scope > .pr-card > .pr-card__note', ':scope > .pr-card > .pr-card__bundle', ':scope > .pr-card > .pr-card__lines'].forEach(sel => {
      const els = $$(sel, row);
      els.forEach(el => { el.style.minHeight = ''; });
      const h = Math.max(0, ...els.map(el => el.offsetHeight));
      if (els.length > 1) els.forEach(el => { el.style.minHeight = h + 'px'; });
    });
    // Buttons on one line (12/16, user, Figma Tessera row): a card with a note or a trial line no longer sits its button lower
    const btns = $$(':scope > .pr-card > .btn', row);
    btns.forEach(b => { b.style.marginTop = ''; });
    const top = Math.max(0, ...btns.map(b => b.offsetTop));
    btns.forEach(b => { if (top > b.offsetTop) b.style.marginTop = (top - b.offsetTop) + 'px'; });
  });
  alignLeads(); addEventListener('resize', () => alignLeads()); document.fonts && document.fonts.ready.then(() => alignLeads());
  // Launch updates form on tool pages
  const nf = main.querySelector('#notifyForm');
  if (nf) {
    const start = main.querySelector('#notifyStart'), open = main.querySelector('#notifyOpen'), on = main.querySelector('#notifyOn'), hint = main.querySelector('#notifyHint');
    const input = nf.querySelector('#notifyEmail'), err = nf.querySelector('#notifyError'), name = hint.dataset.name;
    // Signed up: the button shows "You will be notified" and the line under it names the email (prototype: resets on reload)
    const showOn = email => { open.hidden = true; on.hidden = false; nf.hidden = true; start.hidden = false; hint.textContent = `We will email ${email} when ${name} launches.`; };
    open.addEventListener('click', () => { start.hidden = true; nf.hidden = false; input.focus(); });
    nf.addEventListener('submit', e => {
      e.preventDefault();
      const v = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { err.textContent = 'Please enter a valid email.'; input.focus(); return; }
      err.textContent = '';
      nf.classList.add('is-sent'); input.readOnly = true; nf.querySelector('.notify__btn').disabled = true;
      const toast = document.querySelector('#toast');
      if (toast) { toast.textContent = `You are on the list. We will email you when ${name} launches.`; toast.classList.add('is-on'); setTimeout(() => toast.classList.remove('is-on'), 2600); }
      setTimeout(() => showOn(v), 1600);
    });
  }
  // LegalCRM on phones: tap a person (or use the arrow keys) to see their screen. Moves on by itself while in view until touched.
  // Phones: who signs off what (LMS, Course Design, Crew OS). One team is open at a time
  $$('.mhand button').forEach(bt => bt.addEventListener('click', () => {
    const li = bt.closest('li');
    [...li.parentElement.children].forEach(x => { x.classList.toggle('is-open', x === li); x.querySelector('button').setAttribute('aria-expanded', x === li); });
  }));
  const desk = main.querySelector('.mdesk');
  if (desk) {
    const tabs = [...desk.querySelectorAll('[role="tab"]')], screens = [...desk.querySelectorAll('.mdesk__screen')];
    let at = 0, timer = 0, touched = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const show = n => { at = (n + tabs.length) % tabs.length; tabs.forEach((t, i) => { t.setAttribute('aria-selected', String(i === at)); t.tabIndex = i === at ? 0 : -1; }); screens.forEach((s, i) => s.classList.toggle('is-on', i === at)); };
    const stop = () => { clearInterval(timer); timer = 0; };
    desk.addEventListener('pointerdown', () => { touched = true; stop(); });
    tabs.forEach((t, i) => {
      t.addEventListener('focus', () => { touched = true; stop(); });
      t.addEventListener('click', () => show(i));
      t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show(at + d); tabs[at].focus(); } });
    });
    new IntersectionObserver(es => { stop(); if (es[0].isIntersecting && !touched) timer = setInterval(() => show(at + 1), 3500); }, { threshold: .6 }).observe(desk);
  }
  // Legal pages: highlight the section in view in the "On this page" list
  if (main.querySelector('.legal2')) {
    const links = [...main.querySelectorAll('.legal2__toc a')];
    // Phones (12/29): the list starts folded; picking a section folds it again before the page jumps
    const toc = main.querySelector('.legal2__toc'), tog = toc.querySelector('.legal2__toggle');
    const fold = open => { toc.classList.toggle('is-open', open); tog.setAttribute('aria-expanded', String(open)); };
    tog.addEventListener('click', () => fold(!toc.classList.contains('is-open')));
    links.forEach(a => a.addEventListener('click', () => fold(false)));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-30% 0px -60% 0px' });
    main.querySelectorAll('.legal2__sec').forEach(s => io.observe(s));
  }
  S.init({ active: { industries: 'industries', industry: 'industries', products: 'products', tool: 'products', pricing: 'pricing', about: 'about', contact: q.get('topic') === 'demo' ? '' : 'contact' }[page] });
  if (FA && FA[page]) FA.init(page);
  if (FA && page === 'tool') FA.appTry();
  S.initToolExplore(); // Products page explorer (no-op elsewhere)

  /* ---------- Page behaviours ---------- */
  // Picker on phones: tap a place on the line to read its steps
  const mrt = $('.mrt');
  if (mrt) mrt.addEventListener('click', e => {
    const bt = e.target.closest('[data-stop]'); if (!bt) return;
    mrt.style.setProperty('--at', bt.dataset.stop);
    $$('[data-stop]', mrt).forEach(x => { x.classList.toggle('is-on', x === bt); x.setAttribute('aria-pressed', String(x === bt)); });
    $$('[data-steps]', mrt).forEach(x => x.classList.toggle('is-on', x.dataset.steps === bt.dataset.stop));
  });
  // Watchdog on phones: the switch between shadow and enforce mode
  const mwd = $('.mwd__switch');
  if (mwd) mwd.addEventListener('click', () => {
    const on = mwd.getAttribute('aria-checked') !== 'true';
    mwd.setAttribute('aria-checked', String(on));
    $$('.mwd__pane').forEach(p => p.classList.toggle('is-on', (p.dataset.mode === '1') === on));
  });
  // HomeReel on phones: tap a join on the film strip to see the two clips it connects
  const mjn = $('.mjn');
  if (mjn) mjn.addEventListener('click', e => {
    const bt = e.target.closest('[data-join]'); if (!bt) return;
    const n = +bt.dataset.join;
    mjn.style.setProperty('--at', n);
    $$('[data-join]', mjn).forEach(x => { x.classList.toggle('is-on', x === bt); x.setAttribute('aria-pressed', String(x === bt)); });
    $$('.mjn__strip img', mjn).forEach((im, i) => im.classList.toggle('is-on', i === n || i === n - 1));
    $$('[data-pair]', mjn).forEach(x => { x.hidden = +x.dataset.pair !== n; });
  });
  // Folded lists on phones: tool cards and product features, then the cards on the Industries page
  $$('.ind-tools__all:not(.ed-more__all), .ind-big__all').forEach(bt => foldList(bt, open => {
    const list = bt.previousElementSibling;
    list.classList.toggle('is-open', open);
    if (open) dispatchEvent(new Event('resize')); // the drawings of the new cards get their scale
    return list.querySelector('.is-extra');
  }));
  S.initBilling($('#billingTool') || $('#billingPage'));
  // Industry pages: one billing toggle for the bundle table
  const indSlot = $('#billingSlotInd');
  if (indSlot) indSlot.innerHTML = '';
  // Other-industries carousel: arrows scroll by one card; buttons dim at the ends
  { const tr = $('#indCarousel'); if (tr) {
    const btns = $$('.ind-carousel__btn');
    const step = () => { const c = tr.querySelector('.ind-slide'); return c ? c.offsetWidth + parseFloat(getComputedStyle(tr).columnGap || 0) : 300; };
    const sync = () => { btns[0].disabled = tr.scrollLeft < 4; btns[1].disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 4; };
    btns.forEach(bt => bt.addEventListener('click', () => tr.scrollBy({ left: step() * +bt.dataset.dir, behavior: S.reduce ? 'auto' : 'smooth' })));
    tr.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
  } }
  // Tool page feature visuals are still pictures (2026-11-30): rendered already active, no build-in or hover.
  // Tool page flow line fills from left to right when it comes into view
  { const fl = $('.tp-flow'); if (fl) { if (S.reduce || !('IntersectionObserver' in window)) fl.classList.add('is-drawn'); else new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { fl.classList.add('is-drawn'); io.disconnect(); } }, { threshold: .4 }).observe(fl); } }
  // Industry pricing with a tool dropdown (2026-12-04): show the chosen tool's cards; the Monthly / Annual switch hides when
  // the tool has no monthly price, and its save label follows the tool (Primeform: 2 months free)
  { const sel = $('#indTool'), bill = $('#billingPick'); if (bill) {
    S.initBilling(bill); bill.classList.add('in');
    const wrap = $('.ind-pr-bill'), pill = $('.save-pill', bill), save0 = pill ? pill.textContent : '';
    const show = slug => {
      let pane = null;
      $$('.ind-pr-pane').forEach(p => { const on = !slug || p.dataset.tool === slug; if (on && !pane) pane = p; p.hidden = !(pane === p); });
      if (pane) { wrap.style.visibility = pane.querySelector('[data-m]') ? '' : 'hidden'; if (pill) pill.textContent = pane.dataset.save || save0; alignLeads(pane); } // 12/10: a pane hidden at load had no heights, so line its cards up when shown
    };
    if (sel) sel.addEventListener('change', () => show(sel.value));
    show(sel ? sel.value : null);
  } }
  // Monthly / annual toggle on the industry or tool pricing table
  { const host = $('.ind-pricing .pr-controls'); if (host) {
    host.insertAdjacentHTML('beforeend', S.billingToggleHTML('billingInd', host.dataset.save));
    const bill = $('#billingInd'); S.initBilling(bill); bill.classList.add('in');
  } }

  // Pricing page "Your industry" picker (2026-12-03): All industries = shared tiers and bundles; one industry = its real prices
  { const sel = $('#priceIndustry'); if (sel) {
    const pane = $('#industryPricing'), bill = $('#billingPage'), pending = $('#pricingPending');
    const pill = bill && $('.save-pill', bill);
    // 12/10 (user): one switch sits over tools whose annual saving differs (Save 20%, 2 months free, Save 15% ...).
    // One wording for all of them -> that wording; mixed -> "Save up to 20%" (the largest saving, so it is never overstated).
    // Shared-tier tools save 20%; tools with their own plans use their own label; tools sold elsewhere or priced with the team are left out.
    const saveWord = ind => {
      const list = (ind ? ind.products : BUSINESSES.flatMap(x => x.products)).filter(p => !p.status && !p.external && !isContact(p));
      const words = new Set(list.map(p => p.page && p.page.plans ? p.page.plans.saveLabel || '' : 'Save 20%').filter(Boolean));
      return words.size === 1 ? [...words][0] : 'Save up to 20%';
    };
    if (pill) pill.textContent = saveWord(null);
    const show = v => {
      const b = BUSINESSES.find(x => x.id === v);
      $$('.price-pane').forEach(pn => { pn.hidden = !!b; });
      pending.hidden = !!b; pane.hidden = !b;
      // The bundles section is for browsing all industries; a chosen industry already shows its bundle in its own block (user 12/03)
      const bun = $('#bundles'); if (bun) {
        // All industries: every bundle. One industry: only its bundle, or no section when it has none (user 12/03)
        // One industry chosen: its bundle is the fourth card in the block above, so the section only shows for All industries (user 12/03)
        const cards = $$('.bundle-card', bun); cards.forEach(c => { c.hidden = false; });
        bun.hidden = !!b;
        $('.bundle-grid', bun).classList.toggle('is-single', cards.filter(c => !c.hidden).length === 1);
        $$('.r', bun).forEach(el => el.classList.add('in'));
      }
      pane.innerHTML = b ? industryList(b) : '';
      if (b) {
        if (!S.BUY_ON || !S.TRIAL_ON) inactivate(pane); alignLeads(pane);
        $$('.r', pane).forEach(el => el.classList.add('in'));
        // Same Monthly / Annual state as the page switch
        const annual = bill && ($('[aria-selected="true"]', bill) || {}).dataset?.period === 'annual';
        if (annual) $$('[data-m]', pane).forEach(n => { n.textContent = S.money(parseFloat(n.dataset.a)); });
      }
      // The switch only shows when something on screen has a monthly and an annual price; its pill follows the tool's own wording
      // Nothing here switches between monthly and annual (contact-only or yearly plans): keep the switch in place so the
      // industry picker never moves, but show Monthly only (user 12/03)
      if (bill) {
        const noAnnual = !!b && !$('[data-m]', pane);
        const ann = $('[data-period="annual"]', bill), mon = $('[data-period="monthly"]', bill);
        if (noAnnual && ann.getAttribute('aria-selected') === 'true') mon.click();
        ann.hidden = noAnnual; bill.hidden = false;
        dispatchEvent(new Event('resize')); // re-measure the sliding indicator
      }
      if (pill) pill.textContent = saveWord(b);
      const u = new URL(location.href); if (v) u.searchParams.set('industry', v); else u.searchParams.delete('industry'); history.replaceState(null, '', u);
    };
    const pre = q.get('industry'); if (pre && BUSINESSES.some(b => b.id === pre)) { sel.value = pre; show(pre); }
    sel.addEventListener('change', () => show(sel.value));
  } }
  // Pricing v2 draft (12/15): open a row in place, filter by how it is priced, and the industry picker keeps only that industry
  { const list = $('.v2-list'); if (list) {
    // AI CRM row: the edition select shows that edition's plan lines and points View edition at its page
    list.addEventListener('change', e => { const sl = e.target.closest('[data-ed-pick]'); if (!sl) return; const inner = sl.closest('.v2-row__inner');
      $$('[data-ed]', inner).forEach(u => { u.hidden = u.dataset.ed !== sl.value; if (!u.hidden) { const a = $('[data-ed-link]', inner); a.href = u.dataset.edHref; $('span', a).textContent = `View ${sl.selectedOptions[0].text}`; } }); });
    list.addEventListener('click', e => { const h = e.target.closest('.v2-row__head'); if (!h) return; const open = h.getAttribute('aria-expanded') !== 'true'; h.setAttribute('aria-expanded', String(open)); $('#' + h.getAttribute('aria-controls')).hidden = !open; });
    let kind = 'all', ind = '';
    const apply = () => {
      $$('.v2-row', list).forEach(r => { r.hidden = (kind !== 'all' && r.dataset.kind !== kind) || (!ind && r.classList.contains('v2-row--ed')); });
      $$('.v2-group', list).forEach(g => { g.hidden = !!(ind && g.dataset.ind !== ind) || !$$('.v2-row', g).some(r => !r.hidden); });
    };
    $$('.v2-chip').forEach(c => c.addEventListener('click', () => { kind = c.dataset.kind; $$('.v2-chip').forEach(x => { x.classList.toggle('is-on', x === c); x.setAttribute('aria-pressed', String(x === c)); }); apply(); }));
    // Phones (12/29): a chip with no tool in the chosen industry is hidden (mobile.css), so the list is never empty. PC is unchanged
    const chips = () => $$('.v2-chip').forEach(c => c.classList.toggle('is-none', c.dataset.kind !== 'all' && !$$('.v2-row', list).some(r => r.dataset.kind === c.dataset.kind && (ind ? r.closest('.v2-group').dataset.ind === ind : !r.classList.contains('v2-row--ed')))));
    const pick = () => { chips(); if (matchMedia('(max-width: 767px)').matches && $('.v2-chip.is-on.is-none')) $('.v2-chip[data-kind="all"]').click(); else apply(); };
    const sel = $('#priceIndustry2'); if (sel) { const pre = q.get('industry'); if (pre) sel.value = pre; ind = sel.value; sel.addEventListener('change', () => { ind = sel.value; pick(); }); }
    pick();
  } }
  // Pricing tabs
  const tabs = $('#priceTabs');
  if (tabs) {
    const ind = $('.segment__ind', tabs);
    const move = () => { const on = $('[aria-selected="true"]', tabs); ind.style.width = on.offsetWidth + 'px'; ind.style.transform = `translateX(${on.offsetLeft}px)`; };
    tabs.addEventListener('click', e => {
      const t = e.target.closest('.segment__btn');
      if (!t) return;
      $$('.segment__btn', tabs).forEach(x => x.setAttribute('aria-selected', String(x === t)));
      $$('.price-pane').forEach(p => { p.hidden = p.dataset.pane !== t.dataset.tab; $$('.r', p).forEach(el => el.classList.add('in')); });
      move();
    });
    move();
    document.fonts && document.fonts.ready.then(move);
  }

  // Products page: industry chips show one industry's row, or all of them
  const plf = $('#plFilter');
  if (plf) plf.addEventListener('click', e => {
    const f = e.target.closest('.tool-chip');
    if (!f) return;
    $$('.tool-chip', plf).forEach(x => { x.classList.toggle('is-on', x === f); x.setAttribute('aria-pressed', String(x === f)); });
    $$('.pl-group').forEach(g => { g.hidden = f.dataset.f !== 'all' && g.dataset.ind !== f.dataset.f; if (!g.hidden) g.classList.add('in'); });
    // Phones: the chips are one sliding row pinned under the header, so bring the chip and the top of the list into view
    if (getComputedStyle(plf).position === 'sticky') {
      plf.scrollTo({ left: f.offsetLeft - parseFloat(getComputedStyle(plf).paddingLeft), behavior: S.reduce ? 'auto' : 'smooth' });
      if (plf.classList.contains('is-stuck')) scrollTo({ top: plf.parentElement.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(plf).top), behavior: 'instant' });
    }
  });
  if (plf) {
    const stuck = () => { const c = getComputedStyle(plf); plf.classList.toggle('is-stuck', c.position === 'sticky' && plf.getBoundingClientRect().top <= parseFloat(c.top) + 1); };
    addEventListener('scroll', stuck, { passive: true }); addEventListener('resize', stuck); stuck();
  }

  // Pricing page, phones (12/23): the chips are one sliding row pinned under the header, like All tools
  const vf = $('.v2-filter');
  if (vf) {
    const sticky = () => getComputedStyle(vf).position === 'sticky', top = () => parseFloat(getComputedStyle(vf).top);
    vf.addEventListener('click', e => {
      const c = e.target.closest('.v2-chip'); if (!c || !sticky()) return;
      vf.scrollTo({ left: c.offsetLeft - parseFloat(getComputedStyle(vf).paddingLeft), behavior: S.reduce ? 'auto' : 'smooth' });
      if (vf.classList.contains('is-stuck')) scrollTo({ top: $('.v2-list').getBoundingClientRect().top + scrollY - top() - vf.offsetHeight - 24, behavior: 'instant' });
    });
    const stuck = () => vf.classList.toggle('is-stuck', sticky() && vf.getBoundingClientRect().top <= top() + 1);
    addEventListener('scroll', stuck, { passive: true }); addEventListener('resize', stuck); stuck();
  }

  // Contact page, phones (12/23): the form comes first, email and phone numbers under it; PC keeps them in the left column
  if (page === 'contact') {
    const mq = matchMedia('(max-width: 767px)'), info = $('.contact-info'), form = $('#contactForm');
    const place = () => mq.matches ? form.after(info) : $('.contact-split__intro').append(info);
    place(); mq.addEventListener('change', place);
    // Once sent, the short thank-you takes the form's place: bring it into view
    form.addEventListener('submit', () => setTimeout(() => { if (mq.matches && form.classList.contains('is-sent')) form.scrollIntoView({ behavior: 'instant', block: 'start' }); }, 0));
  }

  // Mobile (12/22, user rules): on a tool detail page the hero's main actions also sit in a bar fixed to the bottom of the
  // screen. Same buttons and copy as the hero (cloned); the bar is hidden on desktop by mobile.css.
  if (page === 'tool') {
    const acts = $('.page-hero__actions');
    if (acts) {
      const bar = document.createElement('div');
      bar.className = 'm-actbar';
      bar.innerHTML = acts.innerHTML;
      document.body.appendChild(bar);
      document.body.classList.add('has-actbar');
      // The copied Try button does what the hero's Try button does: the log in window, or the app once logged in (12/29)
      const tryBtn = $('[data-app-try]', bar);
      if (tryBtn) { tryBtn.removeAttribute('data-app-try'); tryBtn.addEventListener('click', () => $('[data-app-try]', acts).click()); }
      // Pulse: the copied Get notified button opens the email form in the hero, and turns into "You will be notified" with it
      const go = $('#notifyOpen', bar), done = $('#notifyOn', bar);
      if (go) {
        go.removeAttribute('id'); done.removeAttribute('id');
        const open = $('#notifyOpen', acts), form = $('#notifyForm');
        go.addEventListener('click', () => { if (form.hidden) open.click(); else $('#notifyEmail').focus(); form.scrollIntoView({ block: 'center' }); });
        new MutationObserver(() => { go.hidden = open.hidden; done.hidden = !open.hidden; }).observe(open, { attributes: true, attributeFilter: ['hidden'] });
      }
    }
  }

  // Mobile (12/22, user): tool page illustrations keep their PC layout and are scaled down as one picture
  // (mobile.css .m-fit). The empty space around the cards is cropped: the cards' box (clamped to the PC stage,
  // so pieces that bleed off at PC still bleed off) is scaled to the stage width minus 20 a side, and the stage
  // takes that height. PC stage: 612 x 420.75, scene inset 8% 6%. Only the pages listed here, one industry at a time.
  // Industry page tool cards (12/23, user): the drawings are made for the PC card, so on phones each keeps a PC-like width
  // and is scaled down as one picture (mobile.css: zoom var(--k)). Two-column cards are wider on PC than three-column ones.
  if (page === 'industry') {
    const mq = matchMedia('(max-width: 767px)');
    // Photo scenes fill the whole PC card (629 in two columns); the drawn ones sit in the middle, so they can be a little larger.
    const fitThumbs = () => $$('.ind-tool--thumb').forEach(c => {
      const w = c.closest('.ind-tools--many') ? 412 : $('.ind-tool__thumb .scene, .ind-tool__thumb img', c) ? 629 : 520;
      if (mq.matches) c.style.setProperty('--k', (c.clientWidth / w).toFixed(4)); else c.style.removeProperty('--k');
    });
    fitThumbs(); addEventListener('resize', fitThumbs);
  }
  // Phones: a sparkle next to words is dropped (mobile.css). In a set of icon tiles, or alone in a tile, it stays.
  $$('main .lc-spark').forEach(s => { if (s.parentElement.textContent.trim() && !s.closest('.lcl__card, .lu-tiles, .zrt__ladder')) s.classList.add('lc-spark--extra'); });
  if (page === 'tool' && 'mtool' in document.body.dataset) {
    // Phones: section titles do not break inside a hyphenated word (mobile.css .m-nb)
    $$('.tp-title, .tp-statement__title').forEach(h => [...h.childNodes].filter(n => n.nodeType === 3 && /\w-\w/.test(n.data)).forEach(n => {
      const t = document.createElement('span'); t.innerHTML = n.data.replace(/&/g, '&amp;').replace(/[\w’']+(?:-[\w’']+)+[.,]?/g, '<span class="m-nb">$&</span>'); n.replaceWith(...t.childNodes); }));
    const mq = matchMedia('(max-width: 767px)');
    // AI CRM product screen: drawn at its PC width (674) and scaled as one picture (mobile.css: zoom var(--k))
    const win = $('.cbt-fig');
    const fitWin = () => { if (mq.matches) win.style.setProperty('--k', (win.clientWidth / 674).toFixed(4)); else win.style.removeProperty('--k'); };
    if (win) { fitWin(); addEventListener('resize', fitWin); }
    const stages = $$('.tp-row__stage');
    const PAD = 20, SW = 612, SH = 612 * 11 / 16;
    const drawn = el => { const c = getComputedStyle(el);
      return !el.children.length || c.backgroundColor !== 'rgba(0, 0, 0, 0)' || c.backgroundImage !== 'none' || c.boxShadow !== 'none' || parseFloat(c.borderTopWidth) > 0; };
    const fitOne = st => {
      const sc = $('.scene', st); if (!sc) return;
      // A scene--free scene fills the PC stage; the others sit 6% / 8% inside it
      const free = sc.classList.contains('scene--free'), SX = free ? 0 : SW * .06, SY = free ? 0 : SH * .08;
      // A photo behind the cards is part of the picture: scale the whole stage, crop nothing
      if ($('.tp-row__photo, .ph-visual--photo', st)) {
        const k = st.clientWidth / SW;
        [['--fit', k], ['--fit-x', SX * k + 'px'], ['--fit-y', SY * k + 'px'], ['--fit-h', SH * k + 'px']].forEach(([n, v]) => st.style.setProperty(n, v));
        return;
      }
      const s0 = parseFloat(st.style.getPropertyValue('--fit')) || 1, R = sc.getBoundingClientRect();
      let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
      sc.querySelectorAll('*').forEach(el => {
        if (el.matches('.lu-art__hill')) return; // cut off by the page of the book
        const r = el.getBoundingClientRect(); if (!r.width || !r.height || !drawn(el)) return;
        x1 = Math.min(x1, (r.left - R.left) / s0); y1 = Math.min(y1, (r.top - R.top) / s0);
        x2 = Math.max(x2, (r.right - R.left) / s0); y2 = Math.max(y2, (r.bottom - R.top) / s0);
      });
      if (!isFinite(x1)) return;
      x1 = Math.max(x1, -SX); y1 = Math.max(y1, -SY); x2 = Math.min(x2, SW - SX); y2 = Math.min(y2, SH - SY);
      const k = (st.clientWidth - PAD * 2) / (x2 - x1);
      st.style.setProperty('--fit', k);
      st.style.setProperty('--fit-x', (PAD - x1 * k) + 'px');
      st.style.setProperty('--fit-y', (PAD - y1 * k) + 'px');
      st.style.setProperty('--fit-h', ((y2 - y1) * k + PAD * 2) + 'px');
    };
    let lastW = 0;
    const fit = () => {
      const w = innerWidth; if (w === lastW) return; lastW = w;
      stages.forEach(st => {
        st.classList.toggle('m-fit', mq.matches);
        if (mq.matches) fitOne(st); else ['--fit', '--fit-x', '--fit-y', '--fit-h'].forEach(v => st.style.removeProperty(v));
      });
    };
    fit();
    // Cards fade in (about 1s); measure again once they have settled
    setTimeout(() => { lastW = 0; fit(); }, 1500);
    addEventListener('resize', fit);
    // "Show all 6 features": the drawings were hidden when the page was measured, so measure them now and after they fade in
    const allRows = $('.tp-rows__all');
    if (allRows) allRows.addEventListener('click', () => [0, 1200].forEach(ms => setTimeout(() => { lastW = 0; fit(); }, ms)));
  }
})();
