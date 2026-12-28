/* Formee store: small illustrative UI per tool (mock data only). Used on the home page and tool pages. */
window.FS = (() => {
  /* ---------- Product scenes (v2): small illustrative UI per product. Content is mock data. ---------- */
  const SPARK = window.FI.icon('sparkles', 14, 'ui-spark');
  const CHECK = window.FI.icon('check', 14);
  const avatar = (initials, tone) => `<span class="ui-avatar ui-avatar--${tone}">${initials}</span>`;
  const bar = (w, k = 0) => `<span class="ui-bar"><i style="--w:${w}%;--k:${k}"></i></span>`;
  const SCENES = {
    /* ---------- AI CRM editions (v4, 12/09): CarePulse cp-, KinderPulse kp-, EduPulse ep-. Names and numbers are examples. ---------- */
    // CarePulse: five agents, each with a rule-based twin that takes over when AI is off or fails
    cpAgents: () => {
      const I = window.FI.icon;
      const ag = [['calendar-check', 'Access', 'Bookings and reminders', 'ai'], ['file-text', 'Intake and revenue', 'Forms, eligibility, invoices', 'ai'], ['pencil', 'Clinical documentation', 'Drafts for clinicians', 'rule'], ['heart-pulse', 'Care coordination', 'Recalls and check-ins', 'ai'], ['trending-up', 'Insights and compliance', 'Reports and audit', 'ai']];
      return `
      <div class="lx cp">
        <div class="ed-card cp-ag">
          <div class="ed-h"><span><b>Agents</b><small>Each one has a rule-based twin</small></span></div>
          ${ag.map(([ic, t, d, st]) => `<div class="ci-con__row"><span class="rc-ico">${I(ic, 14)}</span><span class="ci-con__txt"><b>${t}</b><small>${d}</small></span>${st === 'ai' ? '<span class="ui-chip ui-chip--green">AI on</span>' : '<span class="ui-chip ui-chip--orange">Rule twin</span>'}</div>`).join('')}
        </div>
        <span class="rc-note">${I('info', 14)}AI off or failing: the rule twin takes over</span>
      </div>`;
    },
    // CarePulse: features switched on per site, with consent and audit locked on
    cpSwitches: () => {
      const I = window.FI.icon;
      const cols = ['GP clinic', 'Dental', 'Physio'];
      const rows = [['Online booking', [1, 1, 1]], ['Recalls', [1, 1, 0]], ['Intake forms', [1, 0, 1]], ['Telehealth', [1, 0, 0]], ['Consent records', ['L', 'L', 'L']], ['Audit log', ['L', 'L', 'L']]];
      return `
      <div class="lx cp">
        <div class="ed-card cp-sw">
          <div class="ed-h"><span><b>Features by site</b><small>Switch on only what each site needs</small></span></div>
          <div class="cp-sw__grid"><span></span>${cols.map(c => `<b>${c}</b>`).join('')}
            ${rows.map(([t, v]) => `<span>${t}</span>${v.map(x => x === 'L' ? `<i class="is-lock">${I('lock', 12)}</i>` : `<i><i class="rc-tgl${x ? ' is-on' : ''}"><i></i></i></i>`).join('')}`).join('')}
          </div>
        </div>
      </div>`;
    },
    // KinderPulse: waitlist ordered by your own priority rules, each position with its reason
    kpWaitlist: () => {
      const I = window.FI.icon;
      const rows = [['Mia L.', 'Sibling enrolled', 'Mon to Wed'], ['Noah P.', 'Ready to start in March', 'Full week'], ['Ella K.', 'Enquired first', 'Tue, Thu']];
      return `
      <div class="lx kp">
        <div class="ed-card kp-wl">
          <div class="ed-h">${I('list-checks', 16)}<span><b>Toddler room waitlist</b><small>Ordered by your priority rules</small></span></div>
          ${rows.map(([n, why, days], i) => `<div class="kp-wl__row"><span class="ci-ladder__n">${i + 1}</span><span class="ci-con__txt"><b>${n}</b><small>${days}</small></span><span class="kp-why">${why}</span></div>`).join('')}
        </div>
        <div class="ed-card kp-offer">${I('mail', 14)}<span><b>Place offer to Mia's family</b><small>Waiting for director approval</small></span><span class="rc-btn rc-btn--dark">Approve</span></div>
      </div>`;
    },
    // KinderPulse: rooms with headcount and ratio, and an early warning before a breach
    kpRatios: () => {
      const I = window.FI.icon;
      const rooms = [['Babies', '8 children', '2 educators', '1:4', 'ok'], ['Toddlers', '14 children', '3 educators', '1:5', 'ok'], ['Kindy', '21 children', '2 educators', '1:11', 'warn']];
      return `
      <div class="lx kp">
        <div class="kp-rooms">${rooms.map(([r, c, e, ratio, st]) => `<div class="ed-card kp-room${st === 'warn' ? ' is-warn' : ''}"><b>${r}</b><span class="kp-room__ratio">${ratio}</span><small>${c} · ${e}</small></div>`).join('')}</div>
        <div class="ed-card kp-alert">${I('triangle-alert', 16)}<span><b>Kindy will need one more educator at 3:30 pm</b><small>Early warning before the ratio is breached</small></span></div>
      </div>`;
    },
    // KinderPulse: sign-out checked against the authorised collector list; refused and the director alerted
    kpSignin: () => {
      const I = window.FI.icon;
      return `
      <div class="lx kp">
        <div class="ed-card kp-sign">
          <div class="ed-h">${I('id-card', 16)}<span><b>Sign out · Leo M.</b><small>Collector checked against the list</small></span></div>
          <div class="kp-sign__who"><span class="ui-avatar ui-avatar--amber">JR</span><span><b>J. Ross</b><small>Not on the authorised list</small></span><span class="ui-chip ui-chip--red">Refused</span></div>
          <div class="kp-sign__list"><small>Authorised collectors</small><span>${I('check', 12)}Sam M. (parent)</span><span>${I('check', 12)}Ana M. (parent)</span></div>
        </div>
        <div class="ed-card kp-dir">${I('bell-ring', 14)}<span><b>Director alerted</b><small>Leo stays with his educator</small></span></div>
      </div>`;
    },
    // KinderPulse: the family's statement in plain English, with the gap fee after the subsidy
    kpStatement: () => {
      const I = window.FI.icon;
      return `
      <div class="lx kp">
        <div class="ed-card kp-st">
          <div class="ed-h">${I('receipt', 16)}<span><b>Fortnight statement</b><small>Explained in plain English</small></span></div>
          <div class="pk-cart__sum"><span>10 sessions</span><b>$1,300.00</b><span>Child Care Subsidy</span><b>−$910.00</b><span>Your gap fee</span><b>$390.00</b></div>
          <p class="kp-st__note">Your subsidy covers 70% of the session fee. Two absence days were counted this fortnight.</p>
        </div>
        <ul class="ed-card kp-pre">${['Session report checked before lodging', 'Absence days tracked', 'Payment plan available'].map(t => `<li>${I('circle-check', 14)}${t}</li>`).join('')}</ul>
      </div>`;
    },
    // KinderPulse industry card
    kpRow: () => {
      const I = window.FI.icon;
      return `
      <div class="lx kp"><div class="kp-rooms kp-rooms--row">${[['Babies', '1:4', 'ok'], ['Toddlers', '1:5', 'ok'], ['Kindy', '1:11', 'warn']].map(([r, ratio, st]) => `<div class="ed-card kp-room${st === 'warn' ? ' is-warn' : ''}"><b>${r}</b><span class="kp-room__ratio">${ratio}</span></div>`).join('')}</div></div>`;
    },
    // EduPulse: the recruitment pipeline from New to Handed off
    epPipeline: () => {
      const cols = [['New', [['Aisha R.', 'Diploma of IT', 'Warm']]], ['Contacted', [['Wei Ling T.', 'Master of Business', 'Hot']]], ['Engaged', [['Daniel O.', 'MBA', 'Hot'], ['Sofia M.', 'Nursing', 'Warm']]], ['Handed off', [['Ravi K.', 'Accounting', 'Hot']]]];
      return `
      <div class="lx ep">
        <div class="ep-board">${cols.map(([c, cards]) => `<div class="ep-col"><small>${c} · ${cards.length}</small>${cards.map(([n, course, t]) => `<div class="ed-card ep-card"><b>${n}</b><small>${course}</small><span class="ui-chip ui-chip--${t === 'Hot' ? 'red' : 'orange'}">${t}</span></div>`).join('')}</div>`).join('')}</div>
      </div>`;
    },
    // EduPulse: a reply about fees held for the counsellor to approve
    epHeld: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ep">
        <div class="ed-card ep-thread">
          <div class="ed-h">${I('message-circle', 16)}<span><b>WhatsApp · Wei Ling T.</b><small>Window open</small></span></div>
          <p class="rc-say">What are the fees for the Master of Business, and are there scholarships?</p>
          <div class="ep-held"><small>${I('shield-alert', 12)}Sensitive topic: fees · waiting for you</small><p>Thanks Wei Ling. Here are the fees for the Master of Business and the scholarships you may apply for...</p><span><span class="rc-btn rc-btn--dark">Approve</span><span class="rc-btn">Edit</span><span class="rc-btn">Reject</span></span></div>
        </div>
      </div>`;
    },
    // EduPulse: describe the students you want in plain English, see how it was read and how many match
    epAudience: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ep">
        <div class="ed-card rc-cmd">${I('search', 16)}<span><small>Describe the students you want</small><b>“Nursing enquiries from Malaysia this year who have not applied”</b></span></div>
        <div class="ed-card ep-aud">
          <div class="ed-h"><span><b>How it was read</b><small>From consented data only</small></span></div>
          <div class="hp-guest__chips">${['Course: Nursing', 'Country: Malaysia', 'Enquired: 2026', 'Stage: before application'].map(t => `<span class="ui-chip ui-chip--violet">${t}</span>`).join('')}</div>
          <div class="ep-aud__foot"><b>128 students match</b><small>Under-18s and opted-out contacts left out</small><span class="ui-chip ui-chip--orange">Campaign created paused</span></div>
        </div>
      </div>`;
    },
    // EduPulse: the AI team on one board, each agent set to Off, Approval-only or Automatic
    epAgents: () => {
      const I = window.FI.icon;
      const ag = [['message-circle', 'Qualifier', 'Replies to new enquiries', 1], ['send', 'Nurture', 'Follow-ups and counselling calls', 1], ['search', 'Lead finder', 'Segments from a brief', 1], ['sparkles', 'Copilot', 'Summaries and draft replies', 0]];
      return `
      <div class="lx ep">
        <div class="ed-card ep-ag">
          <div class="ed-h"><span><b>Admissions team</b><small>Approval-only when first switched on</small></span></div>
          ${ag.map(([ic, t, d, on]) => `<div class="ci-con__row"><span class="rc-ico">${I(ic, 14)}</span><span class="ci-con__txt"><b>${t}</b><small>${d}</small></span><div class="rc-seg ep-mode"><span class="${on ? '' : 'is-on'}">Off</span><span class="${on ? 'is-on' : ''}">Approval-only</span><span>Automatic</span></div></div>`).join('')}
        </div>
      </div>`;
    },
    // RetailPulse (v4, 12/09, rt-): store-first retail CRM. Names, items and amounts are examples.
    // RetailPulse: clienteling at the till, with the shopper, an AI summary, a reward to redeem and the basket
    rtTill: () => {
      const I = window.FI.icon;
      return `
      <div class="lx rt">
        <div class="ed-card rt-shopper">
          <div class="ed-h"><span class="ui-avatar ui-avatar--blue">NA</span><span><b>Nadia A.</b><small>Gold member · home store Main Street</small></span><span class="rt-pts"><small>Points</small><b>3,480</b></span></div>
          <div class="rt-sum"><small>${I('sparkles', 12)}Sales agent summary</small><p>Wears size M tops. Visits about every five weeks. Browsed wide-leg trousers online this week.</p></div>
          <div class="rt-tip"><span><small>Suggest redeeming</small><b>$30 off for 3,000 points</b></span><span class="rc-btn rc-btn--dark">Apply reward</span></div>
        </div>
        <div class="ed-card rt-basket">
          <div class="ed-h">${I('shopping-bag', 16)}<span><b>Basket</b><small>Till 2</small></span></div>
          <div class="pk-cart__sum"><span>Linen shirt, M</span><b>$129.00</b><span>Slim jeans, 28</span><b>$179.00</b><span>Gold reward</span><b class="rt-minus">−$30.00</b><span>Total</span><b>$278.00</b></div>
        </div>
        <div class="ed-card rt-stock">${I('package', 14)}<span><b>Size 30 is out here</b><small>Store 2 has 6 · order and ship to Nadia</small></span></div>
      </div>`;
    },
    // RetailPulse: five agents with their state, and one approval queue for the work they prepare
    rtQueue: () => {
      const I = window.FI.icon;
      const ag = [['Sales', 'AI on'], ['Support', 'AI on'], ['Marketing', 'AI on'], ['Analytics', 'AI on'], ['Operations', 'Rules only']];
      const rows = [['Marketing', 'Win-back email to lapsed denim buyers', 'Segment, consent'], ['Operations', 'Move 18 slim jeans from Store 2', 'Stock, sales'], ['Support', 'Exchange offered on a return, refund shown', 'Order, policy']];
      return `
      <div class="lx rt">
        <div class="rt-agents">${ag.map(([t, st]) => `<div class="ed-card rt-agent"><b>${t}</b><span class="ui-chip ui-chip--${st === 'AI on' ? 'green' : 'blue'}">${st}</span></div>`).join('')}</div>
        <div class="ed-card rt-queue">
          <div class="ed-h">${I('shield-check', 16)}<span><b>Waiting for your approval</b><small>Each proposal shows the data it used</small></span></div>
          ${rows.map(([who, t, data]) => `<div class="ci-con__row"><span class="ui-chip ui-chip--violet">${who}</span><span class="ci-con__txt"><b>${t}</b><small>Data used: ${data}</small></span><span class="rt-acts"><span class="rc-btn rc-btn--dark">Approve</span><span class="rc-btn">Edit</span></span></div>`).join('')}
        </div>
      </div>`;
    },
    // RetailPulse: the same shopper panel with AI on, and with AI off where the rule-based twin fills it
    rtTwin: () => {
      const I = window.FI.icon;
      return `
      <div class="lx rt">
        <div class="ed-card rt-mode">
          <div class="rt-mode__h"><b>AI on</b><span class="ui-chip ui-chip--green">Sales agent</span></div>
          <div class="rt-sum"><small>${I('sparkles', 12)}AI summary</small><p>Loyal tops buyer, size M. Visits about every five weeks and is now a week late.</p></div>
          <ul class="rt-list"><li>Returned a linen shirt: runs small, offer size L</li><li>Wishlist item back in stock here</li></ul>
          <div class="hp-guest__chips"><span class="ui-chip ui-chip--green">Email: yes</span><span class="ui-chip ui-chip--green">WhatsApp: yes</span><span class="ui-chip">SMS: no</span></div>
        </div>
        <div class="ed-card rt-mode rt-mode--off">
          <div class="rt-mode__h"><b>AI off</b><span class="ui-chip ui-chip--blue">Rule-based twin</span></div>
          <div class="rt-last"><small>Last purchases</small><span>Knit top, M</span><span>Linen shirt, M (returned)</span><span>Slim jeans, 28</span></div>
          <ul class="rt-list"><li>Last visit 38 days ago</li><li>Return reason: runs small</li></ul>
          <div class="hp-guest__chips"><span class="ui-chip ui-chip--green">Email: yes</span><span class="ui-chip ui-chip--green">WhatsApp: yes</span><span class="ui-chip">SMS: no</span></div>
        </div>
      </div>`;
    },
    // RetailPulse: feature switches at business, brand or store level; the most specific setting wins
    rtSwitches: () => {
      const I = window.FI.icon;
      const rows = [['AI shopper summary at the till', 'Default', 1], ['Client book for associates', 'Set here', 1], ['WhatsApp messaging', 'From brand', 1], ['Referral programme', 'Default', 0], ['Approval before AI actions', 'Business only', 'L']];
      return `
      <div class="lx rt">
        <div class="ed-card rt-sw">
          <div class="rt-sw__top"><span><b>Switches</b><small>Store, then brand, then business</small></span><div class="rc-seg"><span>Business</span><span>Brand</span><span class="is-on">Store</span></div></div>
          ${rows.map(([t, from, v]) => `<div class="ci-con__row"><span class="ci-con__txt"><b>${t}</b></span><span class="rt-from">${from}</span>${v === 'L' ? `<i class="rt-lock">${I('lock', 12)}</i>` : `<i class="rc-tgl${v ? ' is-on' : ''}"><i></i></i>`}</div>`).join('')}
        </div>
        <span class="rc-note">${I('file-check', 14)}Every change is written to the audit log</span>
      </div>`;
    },
    // RetailPulse industry card
    rtRow: () => {
      const I = window.FI.icon;
      return `
      <div class="lx rt">
        <div class="ed-card rt-shopper rt-shopper--row">
          <div class="ed-h"><span class="ui-avatar ui-avatar--blue">NA</span><span><b>Nadia A.</b><small>Gold member · 3,480 points</small></span></div>
          <div class="rt-sum"><small>${I('sparkles', 12)}Sales agent summary</small><p>Wears size M tops. Browsed wide-leg trousers online this week.</p></div>
        </div>
      </div>`;
    },
    /* ---------- RetailPulse v2 (12/09 refine): still feature graphics and AI minis, rp- prefix, each centred in the stage (rp-f flex).
       Replaces the v1 rt- stills above (kept for rollback; rtRow stays for the card). Shopper, stores and amounts are examples. ---------- */
    // Clienteling at the till: the shopper, a one-line summary and a reward, then the basket (12/10: trimmed to match Figma)
    rpTill: () => {
      const I = window.FI.icon;
      return `
      <div class="lx rp rp-f">
        <div class="ed-card rp-till">
          <div class="ed-h"><span class="ui-avatar ui-avatar--blue">NA</span><span><b>Nadia A.</b><small>Gold member · home store Central</small></span><span class="rp-pts"><small>Points</small><b>3,480</b></span></div>
          <div class="rp-sum"><small>${I('sparkles', 12)}Sales agent summary</small><p>Size M. Viewed wide-leg trousers online.</p></div>
          <div class="rp-tips">
            <span class="rp-tip"><small>Suggest redeeming</small><b>$30 off for 3,000 points</b><i class="rp-btn">Apply reward</i></span>
          </div>
        </div>
        <div class="rp-col">
          <div class="ed-card rp-basket">
            <div class="ed-h">${I('shopping-bag', 16)}<span><b>Basket</b></span></div>
            <div class="rp-lines"><span>Linen shirt, M</span><b>$129</b><span>Slim jeans, 28</span><b>$179</b><span class="rp-save">Gold reward</span><b class="rp-save">−$30</b></div>
            <div class="rp-total"><span>Total</span><b>$278</b></div>
            <i class="rp-btn rp-btn--wide">Take payment</i>
          </div>
        </div>
      </div>`;
    },
    // Five agents, one approval queue: proposals waiting for a person and the audit trail with undo (12/10: trimmed to match Figma)
    rpQueue: () => {
      const I = window.FI.icon;
      const ag = [['Sales', 1], ['Support', 1], ['Marketing', 1], ['Analytics', 1], ['Operations', 0]];
      const rows = [['Marketing', 'violet', 'Win-back email to 1,240 lapsed buyers', 'Segment, consent, margin rules'], ['Operations', 'blue', 'Order 60 slim jeans across 3 sizes', 'Sales forecast, lead time'], ['Support', 'green', 'Public reply to a 2-star review', 'Review, order, policy']];
      const log = [['Support agent', 'Offered an exchange on a return', '10:42', 1], ['Store manager', 'Approved a transfer of 18 jeans', '10:15', 0]];
      return `
      <div class="lx rp rp-f">
        <div class="ed-card rp-queue">
          <div class="ed-h">${I('shield-check', 16)}<span><b>Approval queue</b></span><span class="ui-chip ui-chip--orange">3 waiting</span></div>
          ${rows.map(([who, tone, t, data], i) => `<div class="rp-row"><span class="ui-chip ui-chip--${tone}">${who}</span><span class="rp-row__t"><b>${t}</b></span>${i === 0 ? '<span class="rp-acts"><i class="rp-btn">Approve</i><i class="rp-btn rp-btn--ghost">Edit</i><i class="rp-btn rp-btn--ghost">Reject</i></span>' : ''}</div>`).join('')}
        </div>
        <div class="ed-card rp-log">
          <div class="ed-h">${I('history', 16)}<span><b>Audit trail</b></span></div>
          ${log.map(([who, t, when, undo]) => `<div class="rp-log__i"><b>${who}</b><small>${t} · ${when}</small>${undo ? '<span class="rp-undo">Undo</span>' : ''}</div>`).join('')}
        </div>
      </div>`;
    },
    // The same screen with AI on or off: two copies of one shopper panel, filled by the agent or by the rule-based twin
    rpTwin: () => {
      const I = window.FI.icon;
      const card = (off) => `
        <div class="ed-card rp-mode${off ? ' is-off' : ''}">
          <div class="rp-mode__h"><span class="rp-switch${off ? '' : ' is-on'}"><i></i></span><b>${off ? 'AI off' : 'AI on'}</b><span class="ui-chip ui-chip--${off ? 'blue' : 'green'}">${off ? 'Rule-based twin' : 'Sales agent'}</span></div>
          <div class="ed-h"><span class="ui-avatar ui-avatar--blue">NA</span><span><b>Nadia A.</b><small>Gold · home store Central</small></span></div>
          ${off
            ? `<div class="rp-block"><small>Timeline</small><span>2 Dec · web visit · wide-leg trousers</span><span>28 Oct · purchase · knit top, M</span><span>23 Sep · return · runs small</span></div>`
            : `<div class="rp-block rp-block--ai"><small>${I('sparkles', 12)}AI summary</small><span>Loyal tops buyer, size M. Visits about every five weeks and is a week late. Offer size L in the linen shirt.</span></div>`}
          <div class="rp-dup">${off ? `${I('copy', 12)}Exact-match duplicates: none` : `${I('copy', 12)}1 likely duplicate · Review merge`}</div>
          <div class="rp-consent"><span class="ui-chip ui-chip--green">Email: yes</span><span class="ui-chip ui-chip--green">WhatsApp: yes</span><span class="ui-chip">SMS: no</span></div>
        </div>`;
      return `
      <div class="lx rp rp-f">${card(0)}${card(1)}</div>`;
    },
    // Switch on what each store needs: business, brand and store levels, the store's switches with where each value comes from
    rpSwitch: () => {
      const I = window.FI.icon;
      const lv = [['building-2', 'Business', 'Harbour Retail Group'], ['tag', 'Brand', 'Main line'], ['store', 'Store', 'Central']];
      const rows = [['AI shopper summary at the till', 'From brand', 1], ['Client book for associates', 'Set here', 1], ['Referral programme', 'From business', 0], ['Approval before AI actions', 'Business only', 'L']];
      return `
      <div class="lx rp rp-f">
        <div class="rp-levels">${lv.map(([ic, t, n], i) => `<div class="ed-card rp-lv${i === 2 ? ' is-on' : ''}">${I(ic, 14)}<span><small>${t}</small><b>${n}</b></span></div>${i < 2 ? `<span class="rp-down">${I('arrow-down', 12)}</span>` : ''}`).join('')}<small class="rp-wins">The most specific setting wins</small></div>
        <div class="ed-card rp-sw">
          <div class="ed-h">${I('toggle-right', 16)}<span><b>Central · switches</b><small>Store level</small></span></div>
          ${rows.map(([t, from, v]) => `<div class="rp-row"><span class="rp-row__t"><b>${t}</b></span><span class="rp-from${from === 'Set here' ? ' is-here' : ''}">${from}</span>${v === 'L' ? `<i class="rp-lock">${I('lock', 12)}</i>` : `<i class="rp-tgl${v ? ' is-on' : ''}"><i></i></i>`}</div>`).join('')}
          <div class="rp-audit">${I('history', 12)}Every change is written to the audit log</div>
        </div>
      </div>`;
    },
    // AI minis: what each agent prepares (12/10: one line each, user: too much small text)
    rpMiniAsk: () => {
      const I = window.FI.icon;
      return `
      <div class="lx rp rp-m">
        <span class="rp-ask">${I('sparkles', 12)}Gold clients away 60 days?</span>
        <span class="rp-ans"><b>14 clients</b><i>Open list</i></span>
      </div>`;
    },
    rpMiniChange: () => {
      const I = window.FI.icon;
      return `
      <div class="lx rp rp-m">
        <span class="rp-note"><small>${I('trending-up', 12)}What changed</small><b>Denim is up since Thursday's email.</b><span class="rp-links"><i>Undo</i></span></span>
      </div>`;
    },
    rpMiniClients: () => {
      const rows = ['Nadia A.', 'Jason L.'];
      return `
      <div class="lx rp rp-m">
        <span class="rp-cl">${rows.map(n => `<span class="rp-cl__r"><span class="rp-row__t"><b>${n}</b></span><i>Draft</i></span>`).join('')}</span>
      </div>`;
    },
    rpMiniStock: () => {
      const I = window.FI.icon;
      return `
      <div class="lx rp rp-m">
        <span class="rp-st"><span class="rp-st__r"><span class="rp-row__t"><b>Slim jeans, 30</b></span><span class="ui-chip ui-chip--orange">2 days left</span></span>
        <span class="rp-st__s">${I('truck', 12)}Move 6 from Store 2</span></span>
      </div>`;
    },
    /* ---------- CarePulse v2 (12/09 refine): still feature graphics, hc- prefix, each centred in the stage (hc-f flex).
       Replaces the folder screenshots and the v1 cp- stills (cp- kept for rollback; cpSwitches stays for the card). Names, times and amounts are examples. ---------- */
    // One schedule for every provider: a morning across four providers and an open gap offered to the waitlist (12/10: trimmed to match Figma)
    hcSchedule: () => {
      const I = window.FI.icon;
      const pr = [['LO', 'blue', 'Dr Ortiz', 'GP'], ['SO', 'mint', 'Dr Okafor', 'GP'], ['PS', 'amber', 'P. Shah', 'Physio'], ['BW', 'rose', 'Dr Walsh', 'Dental']];
      const times = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30'];
      // [column, first row, rows, name, type, kind]
      const ap = [[1, 1, 1, 'Ava T.', 'Health check', 'gp'], [1, 3, 1, 'Noah W.', 'Telehealth', 'tele'], [1, 5, 2, 'Mia R.', 'Consult', 'gp'], [2, 1, 2, 'Liam B.', 'Consult', 'gp'], [2, 6, 1, 'Zoe K.', 'Telehealth', 'tele'], [3, 2, 2, 'Omar H.', 'Session', 'allied'], [3, 5, 1, 'Ruby C.', 'Review', 'allied'], [4, 1, 2, 'Jack T.', 'Check-up', 'dental'], [4, 4, 2, 'Ella M.', 'Filling', 'dental']];
      const wl = [['GP', 'Any time', 1]];
      return `
      <div class="lx hc hc-f">
        <div class="ed-card hc-day">
          <div class="ed-h">${I('calendar', 16)}<span><b>Tuesday 15 December</b></span><span class="ui-chip ui-chip--green">1 open</span></div>
          <div class="hc-grid">
            <span></span>${pr.map(([ini, av, n, r]) => `<span class="hc-pr"><small>${r}</small></span>`).join('')}
            ${times.map((t, i) => `<small class="hc-t" style="grid-row:${i + 2}">${t}</small>`).join('')}
            ${times.map((t, i) => [1, 2, 3, 4].map(c => `<i class="hc-cell" style="grid-row:${i + 2};grid-column:${c + 1}"></i>`).join('')).join('')}
            ${ap.map(([c, r, n, who, what, k]) => `<span class="hc-ap hc-ap--${k}" style="grid-column:${c + 1};grid-row:${r + 1} / span ${n}"><b>${who}</b></span>`).join('')}
            <span class="hc-ap hc-ap--open" style="grid-column:3;grid-row:4 / span 2">${I('plus', 12)}<b>Open</b></span>
          </div>
        </div>
        <div class="hc-col">
          <div class="ed-card hc-wl">
            <div class="ed-h">${I('hourglass', 16)}<span><b>Waitlist</b></span></div>
            ${wl.map(([n, d, on]) => `<div class="hc-row${on ? ' is-on' : ''}"><span class="hc-row__t"><b>${n}</b><small>${d}</small></span>${on ? '<i class="hc-btn hc-btn--wide">Offer 10:00</i>' : ''}</div>`).join('')}
          </div>
        </div>
      </div>`;
    },
    // Intake before the visit: details read from a card photo, and the front desk's list (12/10: trimmed to match Figma)
    hcIntake: () => {
      const I = window.FI.icon;
      const steps = [['Details', 'done'], ['History', 'done'], ['Card', 'now'], ['Consent', '']];
      const q = [['Ava T.', '9:00 · Dr Ortiz', 'green', 'Complete'], ['Liam B.', '9:00 · Dr Okafor', 'orange', '2 items missing'], ['Omar H.', '9:30 · Priya Shah', 'blue', 'In progress']];
      return `
      <div class="lx hc hc-f">
        <div class="ed-card hc-form">
          <div class="ed-h">${I('clipboard-list', 16)}<span><b>Pre-visit form · Liam B.</b></span></div>
          <div class="hc-scan">
            <span class="hc-card">${I('id-card', 28)}<small>Card photo</small></span>
            <span class="hc-arrow">${I('arrow-right', 14)}</span>
            <span class="hc-fields"><small>${I('scan-line', 12)}Read from the photo</small><span>Name</span><b>Liam Brooks</b><span>Expires</span><b>08 / 2028</b></span>
          </div>
        </div>
        <div class="ed-card hc-queue">
          <div class="ed-h">${I('inbox', 16)}<span><b>Today's intake</b><small>Before the first visit</small></span></div>
          ${q.map(([n, d, tone, s]) => `<div class="hc-row"><span class="hc-row__t"><b>${n}</b></span><span class="ui-chip${tone ? ' ui-chip--' + tone : ''}">${s}</span></div>`).join('')}
        </div>
      </div>`;
    },
    // One record for each patient: allergy up front, a summary drafted before the visit, care plan items and one timeline
    hcRecord: () => {
      const I = window.FI.icon;
      const plan = [['Blood pressure check', 'Due 18 Dec', 'orange'], ['Foot check', 'Not recorded', 'red'], ['Eye check', 'Done 2 Nov', 'green']];
      const tl = [['calendar-check', 'Appointment booked', 'Tue 15 Dec · 9:00 · Dr Okafor'], ['message-square', 'Reminder sent', 'Yesterday · text'], ['file-text', 'Intake form', '2 items missing'], ['receipt', 'Invoice paid', '2 Nov · last visit']];
      return `
      <div class="lx hc hc-f">
        <div class="ed-card hc-pt">
          <div class="ed-h"><span class="ui-avatar ui-avatar--mint">LB</span><span><b>Liam Brooks</b><small>54 · prefers text</small></span><span class="ui-chip ui-chip--red">${I('triangle-alert', 12)}Allergy: penicillin</span></div>
          <div class="hc-sum"><small>${I('sparkles', 12)}Summary before the visit · draft</small><p>Booked for a consult. Foot check not recorded this year. Intake form has 2 items missing.</p><small class="hc-used">For the clinician to read and check</small></div>
          <div class="hc-plan"><small>Care plan · reviews</small>${plan.map(([t, s, tone]) => `<div class="hc-row"><span class="hc-row__t"><b>${t}</b></span><span class="ui-chip ui-chip--${tone}">${s}</span></div>`).join('')}</div>
        </div>
        <div class="ed-card hc-tl">
          <div class="ed-h">${I('history', 16)}<span><b>Activity</b><small>Visits, messages and invoices</small></span></div>
          ${tl.map(([ic, t, d]) => `<div class="hc-tl__i"><span class="hc-ico">${I(ic, 14)}</span><span class="hc-row__t"><b>${t}</b><small>${d}</small></span></div>`).join('')}
        </div>
      </div>`;
    },
    // Five agents, each with a rule-based twin: who is running now, and what the twin does for one enquiry (12/10: trimmed to match Figma)
    hcAgents: () => {
      const I = window.FI.icon;
      const ag = [['calendar-check', 'Access', 'Enquiries and bookings', 1, 'AI'], ['file-pen-line', 'Clinical documentation', 'Drafts for clinicians', 1, 'AI'], ['heart-pulse', 'Care coordination', 'Timed out at 9:12', 1, 'Twin'], ['trending-up', 'Insights', 'Switched off by the practice', 0, 'Twin']];
      return `
      <div class="lx hc hc-f">
        <div class="ed-card hc-ag">
          <div class="ed-h">${I('bot', 16)}<span><b>Agents</b></span></div>
          ${ag.map(([ic, t, d, on, by]) => `<div class="hc-row"><span class="hc-ico">${I(ic, 14)}</span><span class="hc-row__t"><b>${t}</b></span><span class="ui-chip ui-chip--${by === 'AI' ? 'green' : 'blue'}">${by === 'AI' ? 'AI running' : 'Rule twin running'}</span><i class="hc-tgl${on ? ' is-on' : ''}"><i></i></i></div>`).join('')}
        </div>
        <div class="ed-card hc-pair">
          <div class="ed-h">${I('inbox', 16)}<span><b>One enquiry, two ways</b></span></div>
          <p class="hc-q">"Can I see a GP tomorrow morning?"</p>
          <div class="hc-way hc-way--ai"><small>${I('sparkles', 12)}AI on</small><span>Replies with three open times.</span></div>
          <div class="hc-way"><small>${I('list-checks', 12)}AI off or failing</small><span>Sends the approved template.</span></div>
        </div>
      </div>`;
    },
    // Switched on for each site: three sites, the features each one uses, a locked row and the change log (12/10: about 70% of the earlier density)
    hcSites: () => {
      const I = window.FI.icon;
      const st = [['GP clinic', 'GP preset'], ['Dental', 'Dental preset'], ['Physio', 'Allied health preset']];
      const rows = [['Online booking', [1, 1, 1]], ['Telehealth', [1, 0, 1]], ['Tooth chart', [0, 1, 0]], ['Consent and audit', ['L', 'L', 'L']]];
      const log = [['Telehealth on', 'Physio · 9:40'], ['Site added', 'Physio · 9:30']];
      return `
      <div class="lx hc hc-f">
        <div class="ed-card hc-sw">
          <div class="ed-h">${I('layers', 16)}<span><b>Features by site</b></span></div>
          <div class="hc-sw__grid"><span></span>${st.map(([n]) => `<span class="hc-site"><b>${n}</b></span>`).join('')}
            ${rows.map(([t, v]) => `<span class="hc-sw__f${v[0] === 'L' ? ' is-lock' : ''}">${t}</span>${v.map(x => x === 'L' ? `<i class="hc-lock">${I('lock', 12)}</i>` : `<i class="hc-cellt"><i class="hc-tgl${x ? ' is-on' : ''}"><i></i></i></i>`).join('')}`).join('')}
          </div>
        </div>
        <div class="ed-card hc-log">
          <div class="ed-h">${I('history', 16)}<span><b>Changes</b></span></div>
          ${log.map(([t, d]) => `<div class="hc-log__i"><b>${t}</b><small>${d}</small></div>`).join('')}
        </div>
      </div>`;
    },
    /* ---------- KinderPulse v2 (12/09 refine): still feature graphics, kd- prefix, each centred in the stage (kd-f flex).
       Replaces the v1 kp- stills (kept above for rollback; kpRow stays for the card). Children are invented first names only, no photos of children.
       Times, amounts and rooms are examples; ratio and sleep-check values come from the centre's own settings. ---------- */
    // Enquiries and tours: a website chat answered by the assistant that says it is an AI, a gap fee estimate and three tour times
    kdEnquiry: () => {
      const I = window.FI.icon;
      const fee = [['Daily fee', '$140.00'], ['Subsidy estimate', '-$91.00']];
      const tours = [['Tue 10:00', 1], ['Wed 9:30', 0], ['Thu 2:00', 0]];
      return `
      <div class="lx kd kd-f">
        <div class="ed-card kd-chat">
          <div class="ed-h">${I('message-circle', 16)}<span><b>Website chat</b><small>New enquiry · 7:42 pm</small></span></div>
          <p class="kd-say kd-say--in">Hi, do you have a place for my 2 year old on Mon, Wed and Thu?</p>
          <div class="kd-say kd-say--ai"><small>${I('sparkles', 12)}AI assistant</small><p>Hi, I'm the centre's AI assistant. The Toddler room has a waitlist for those days. Here is a fee estimate and three tour times.</p></div>
          <span class="rc-btn">${I('users', 14)}Talk to a person</span>
        </div>
        <div class="kd-col">
          <div class="ed-card kd-fee">
            <div class="ed-h">${I('calculator', 16)}<span><b>Fee estimate</b><small>After the subsidy</small></span></div>
            ${fee.map(([t, v]) => `<div class="kd-kv"><span>${t}</span><b>${v}</b></div>`).join('')}
            <div class="kd-kv kd-kv--sum"><span>Gap fee</span><b>$49.00 a day</b></div>
            <small class="kd-fine">Estimate only, confirmed at enrolment</small>
          </div>
          <div class="ed-card kd-tour">
            <div class="ed-h">${I('calendar-check', 16)}<span><b>Book a tour</b><small>Chosen by the family</small></span></div>
            <div class="kd-slots">${tours.map(([t, on]) => `<span class="kd-slot${on ? ' is-on' : ''}">${on ? I('check', 12) : ''}${t}${on ? ' · Booked' : ''}</span>`).join('')}</div>
          </div>
        </div>
      </div>`;
    },
    // Waitlist: the director's priority rules beside the ordered list, each place with its reason, and an offer that waits for approval
    kdWaitlist: () => {
      const I = window.FI.icon;
      const rules = ['Sibling already enrolled', 'Days match a place', 'Date of enquiry'];
      const wl = [['Ava', 'Sibling enrolled', 'Likely March', 1], ['Noah', 'Days match', 'Likely April', 0], ['Ella', 'Enquired 14 Aug', 'Likely May', 0]];
      return `
      <div class="lx kd kd-f">
        <div class="ed-card kd-rules">
          <div class="ed-h">${I('list-checks', 16)}<span><b>Priority rules</b><small>Set by the director</small></span></div>
          <ol class="kd-rl">${rules.map((r, i) => `<li><i>${i + 1}</i>${r}</li>`).join('')}</ol>
        </div>
        <div class="kd-col kd-col--wide">
          <div class="ed-card kd-wl">
            <div class="ed-h">${I('hourglass', 16)}<span><b>Toddler room waitlist</b><small>Mon, Wed, Thu from March</small></span></div>
            ${wl.map(([n, why, when, top], i) => `<div class="kd-row${top ? ' is-top' : ''}"><i class="kd-n">${i + 1}</i><span class="kd-row__t"><b>${n}</b><small>${when}</small></span><span class="ui-chip ui-chip--${top ? 'green' : 'blue'}">${why}</span></div>`).join('')}
          </div>
          <div class="ed-card kd-offer">${I('mail', 16)}<span class="kd-row__t"><b>Offer a place to Ava's family</b><small>Waiting for the director</small></span><span class="rc-btn rc-btn--dark">Approve</span></div>
        </div>
      </div>`;
    },
    // Ratios and sleep checks: each room against the centre's ratio settings, an early warning for 3:30 pm, and the sleep-check list
    kdRooms: () => {
      const I = window.FI.icon;
      const rooms = [['Babies', '8 children', '2 educators', 'ok', 'Within settings'], ['Toddlers', '14 children', '3 educators', 'ok', 'Within settings'], ['Kindy', '18 children', '2 educators', 'warn', 'Check 3:30 pm']];
      const sleep = [['Ruby', '3:00 pm'], ['Kai', '3:00 pm'], ['Zara', '3:00 pm']];
      return `
      <div class="lx kd kd-f">
        <div class="ed-card kd-rooms">
          <div class="ed-h">${I('users', 16)}<span><b>Rooms now</b><small>Updated as people sign in · 3:05 pm</small></span></div>
          ${rooms.map(([r, c, e, st, chip]) => `<div class="kd-room${st === 'warn' ? ' is-warn' : ''}"><span class="kd-row__t"><b>${r}</b><small>${c} · ${e}</small></span><span class="ui-chip ui-chip--${st === 'warn' ? 'orange' : 'green'}">${chip}</span></div>`).join('')}
          <div class="kd-warn">${I('triangle-alert', 16)}<span><b>Kindy: 3 more children arrive at 3:30 pm</b><small>One more educator needed by your ratio settings</small></span></div>
        </div>
        <div class="ed-card kd-sleep">
          <div class="ed-h">${I('moon', 16)}<span><b>Sleep checks</b><small>Babies room</small></span></div>
          ${sleep.map(([n, t]) => `<div class="kd-row"><span class="kd-row__t"><b>${n}</b><small>Checked ${t}</small></span>${I('circle-check', 16)}</div>`).join('')}
          <div class="kd-due">${I('bell-ring', 14)}<span>Next check due 3:10 pm</span></div>
        </div>
      </div>`;
    },
    // Safe sign-out: a collector who is not on the list is refused and the director alerted; medication waits for a second witness
    kdSignout: () => {
      const I = window.FI.icon;
      const med = [['Dose matches the plan', 1], ['Time since last dose', 1], ['Second witness', 0]];
      return `
      <div class="lx kd kd-f">
        <div class="ed-card kd-out">
          <div class="ed-h">${I('id-card', 16)}<span><b>Sign out · Leo</b><small>Checked against the authorised list</small></span></div>
          <div class="kd-who">${I('user-x', 18)}<span class="kd-row__t"><b>Jordan</b><small>Not on Leo's authorised list</small></span><span class="ui-chip ui-chip--red">Refused</span></div>
          <small class="kd-cap">Authorised collectors</small>
          ${['Sam · parent', 'Ana · parent'].map(t => `<div class="kd-ok">${I('user-check', 14)}<span>${t}</span></div>`).join('')}
        </div>
        <div class="kd-col">
          <div class="ed-card kd-alert">${I('bell-ring', 16)}<span class="kd-row__t"><b>Director alerted</b><small>4:42 pm · Leo stays with his educator</small></span></div>
          <div class="ed-card kd-med">
            <div class="ed-h">${I('pill', 16)}<span><b>Medication · Ava</b><small>12:30 pm</small></span></div>
            ${med.map(([t, ok]) => `<div class="kd-chk${ok ? '' : ' is-wait'}">${ok ? I('circle-check', 14) : I('clock', 14)}<span>${t}</span>${ok ? '' : '<span class="ui-chip ui-chip--orange">Waiting</span>'}</div>`).join('')}
          </div>
        </div>
      </div>`;
    },
    // Statements: the fortnight in plain English with the gap fee after the subsidy, and the checks run before the session report is lodged
    kdStatement: () => {
      const I = window.FI.icon;
      const pre = [['Sign-in times match attendance', 'ok'], ['Absence days counted', 'ok'], ['1 session missing a sign-out time', 'fix']];
      return `
      <div class="lx kd kd-f">
        <div class="ed-card kd-st">
          <div class="ed-h">${I('receipt', 16)}<span><b>Fortnight statement</b><small>Ava's family · 1 to 14 March</small></span></div>
          <div class="kd-kv"><span>6 sessions at $140</span><b>$840.00</b></div>
          <div class="kd-kv"><span>Child Care Subsidy</span><b>-$546.00</b></div>
          <div class="kd-kv kd-kv--sum"><span>Your gap fee</span><b>$294.00</b></div>
          <p class="kd-plain">${I('message-square', 14)}<span>The subsidy paid 65% of your session fees. Ava was away on 2 days, and these count as absence days.</span></p>
        </div>
        <div class="ed-card kd-pre">
          <div class="ed-h">${I('clipboard-check', 16)}<span><b>Before lodging</b><small>Session report check</small></span></div>
          ${pre.map(([t, s]) => `<div class="kd-chk${s === 'fix' ? ' is-fix' : ''}">${s === 'ok' ? I('circle-check', 14) : I('triangle-alert', 14)}<span>${t}</span></div>`).join('')}
          <span class="rc-btn">${I('pencil', 14)}Fix and recheck</span>
        </div>
      </div>`;
    },
    // Families and photos: a daily update drafted from what educators recorded, and a photo checked against each tagged child's consent
    kdFamily: () => {
      const I = window.FI.icon;
      const day = [['utensils', 'Lunch', 'Ate most of it'], ['moon', 'Sleep', '12:40 to 2:05 pm'], ['palette', 'Play', 'Painting at the easel']];
      const tags = [['Ava', 'Family sharing', 'ok'], ['Leo', 'Family sharing', 'ok'], ['Mia', 'No consent', 'no']];
      return `
      <div class="lx kd kd-f">
        <div class="ed-card kd-upd">
          <div class="ed-h">${I('file-pen-line', 16)}<span><b>Daily update · Ava</b><small>Draft from educator records</small></span></div>
          ${day.map(([ic, t, d]) => `<div class="kd-row"><span class="kd-ico">${I(ic, 14)}</span><span class="kd-row__t"><b>${t}</b><small>${d}</small></span></div>`).join('')}
          <div class="kd-appr"><small>Waiting for staff approval</small><span class="rc-btn rc-btn--dark">Approve</span></div>
        </div>
        <div class="ed-card kd-photo">
          <div class="ed-h">${I('camera', 16)}<span><b>Photo check</b><small>Before it is shared</small></span></div>
          <div class="kd-pic kd-pic--photo" aria-hidden="true"><img src="assets/crm/kinderpulse-feat-photo.jpg" alt="" loading="lazy"><i class="kd-blur"></i></div>
          ${tags.map(([n, c, s]) => `<div class="kd-tag${s === 'no' ? ' is-no' : ''}">${s === 'ok' ? I('circle-check', 14) : I('camera-off', 14)}<b>${n}</b><small>${c}</small></div>`).join('')}
          <div class="kd-res">${I('eye-off', 14)}<span>Mia blurred · all 3 tagged</span></div>
        </div>
      </div>`;
    },
    /* ---------- EduPulse v2 (12/09 refine): still feature graphics, eu- prefix, each centred in the stage (eu-f flex).
       Replaces the v1 ep- stills (kept above for rollback; epPipeline stays for the card). Students, agencies and dates are examples.
       No integration, SIS, LMS, payment or agent-portal names; WhatsApp appears only as a channel with its 24-hour window. ---------- */
    // One student record: stage track, score, consent per channel and the timeline (12/10: text trimmed, user: too much small text)
    euRecord: () => {
      const I = window.FI.icon;
      const stages = ['New', 'Contacted', 'Engaged', 'Qualified', 'Handed off'];
      const now = 3;
      const consent = [['mail', 'Email', 'Agreed', 'ok'], ['message-circle', 'WhatsApp', 'Agreed', 'ok']];
      const tl = [['Lead form', '4 Mar'], ['AI reply', '4 Mar'], ['Call booked', '6 Mar']];
      return `
      <div class="lx eu eu-f">
        <div class="ed-card eu-rec">
          <div class="ed-h">${I('graduation-cap', 16)}<span><b>Mei Chen</b></span><span class="ui-chip ui-chip--orange">Warm · 58</span></div>
          <ol class="eu-stg">${stages.map((s, i) => `<li class="${i < now ? 'is-done' : i === now ? 'is-now' : ''}"><i></i><span>${s}</span></li>`).join('')}</ol>
          <small class="eu-cap">Consent by channel</small>
          ${consent.map(([ic, c, st, k]) => `<div class="eu-row"><span class="eu-ico">${I(ic, 14)}</span><span class="eu-row__t"><b>${c}</b></span><span class="ui-chip ui-chip--${k === 'ok' ? 'green' : 'blue'}">${st}</span></div>`).join('')}
        </div>
        <div class="ed-card eu-tl">
          <div class="ed-h">${I('history', 16)}<span><b>Timeline</b></span></div>
          <ol class="eu-tl__list">${tl.map(([t, d]) => `<li><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
        </div>
      </div>`;
    },
    // Unified inbox: one thread per student across channels; a reply about fees is held for a counsellor
    euInbox: () => {
      const I = window.FI.icon;
      const list = [['Mei Chen', 'WhatsApp', 1, 1], ['Omar Haddad', 'Email', 0, 0], ['Lina Park', 'Web chat', 0, 0]];
      return `
      <div class="lx eu eu-f">
        <div class="ed-card eu-list">
          <div class="ed-h">${I('inbox', 16)}<span><b>Inbox</b></span></div>
          ${list.map(([n, ch, on, held]) => `<div class="eu-conv${on ? ' is-on' : ''}"><span class="eu-row__t"><b>${n}</b><small>${ch}</small></span>${held ? '<span class="ui-chip ui-chip--orange">Held</span>' : ''}</div>`).join('')}
        </div>
        <div class="ed-card eu-thread">
          <div class="ed-h">${I('message-circle', 16)}<span><b>Mei Chen</b><small>WhatsApp</small></span></div>
          <p class="eu-say">What are the fees for Nursing, and is there a scholarship?</p>
          <div class="eu-held">
            <small>${I('shield-alert', 12)}Fees · held for a counsellor</small>
            <p>Hi Mei, Priya will confirm the fees and scholarships today.</p>
            <span class="eu-btns"><span class="rc-btn rc-btn--dark">${I('check', 12)}Approve</span><span class="rc-btn">${I('pencil', 12)}Edit</span></span>
          </div>
        </div>
      </div>`;
    },
    // Send queue: every message is checked for consent, quiet hours and the WhatsApp window before it goes
    euQueue: () => {
      const I = window.FI.icon;
      const q = [['Open day reminder', 'green', 'Sending'], ['Follow-up to Omar', 'orange', 'Held to 8:00 am'], ['Reminder to Ravi', 'red', 'Refused']];
      const why = [['Consent for email', 'ok'], ['Outside quiet hours', 'ok'], ['Unsubscribe link added', 'ok']];
      return `
      <div class="lx eu eu-f">
        <div class="ed-card eu-q">
          <div class="ed-h">${I('send', 16)}<span><b>Send queue</b></span></div>
          ${q.map(([t, k, st]) => `<div class="eu-row"><span class="eu-row__t"><b>${t}</b></span><span class="ui-chip ui-chip--${k}">${st}</span></div>`).join('')}
        </div>
        <div class="ed-card eu-why">
          <div class="ed-h">${I('list-checks', 16)}<span><b>Open day reminder</b></span></div>
          ${why.map(([t]) => `<div class="eu-chk">${I('circle-check', 14)}<span>${t}</span></div>`).join('')}
          <div class="eu-chk is-out">${I('ban', 14)}<span>6 opted out, not sent</span></div>
        </div>
      </div>`;
    },
    // Audience studio: a plain-English brief, how it was read, who was left out, and a paused campaign with ad spend waiting
    euAudience: () => {
      const I = window.FI.icon;
      const chips = ['Nursing', 'Malaysia', 'Not applied yet'];
      const n = [['Found', '214'], ['Under 18, left out', '-9'], ['Opted out, left out', '-17']];
      return `
      <div class="lx eu eu-f">
        <div class="eu-col eu-col--wide">
          <div class="ed-card eu-brief">${I('search', 16)}<span><small>Describe the students you want</small><b>Nursing enquiries from Malaysia this year who have not applied</b></span></div>
          <div class="ed-card eu-read">
            <div class="ed-h">${I('sparkles', 16)}<span><b>How it was read</b></span></div>
            <div class="eu-chips">${chips.map(t => `<span class="ui-chip ui-chip--violet">${t}</span>`).join('')}</div>
          </div>
        </div>
        <div class="eu-col">
          <div class="ed-card eu-count">
            ${n.map(([t, v]) => `<div class="eu-kv"><span>${t}</span><b>${v}</b></div>`).join('')}
            <div class="eu-kv eu-kv--sum"><span>In the segment</span><b>188</b></div>
          </div>
          <div class="ed-card eu-camp">
            <div class="ed-h">${I('megaphone', 16)}<span><b>Nursing July intake</b><small>Created paused</small></span></div>
            <div class="eu-appr"><small>Ad spend needs approval</small><span class="rc-btn rc-btn--dark">Approve</span></div>
          </div>
        </div>
      </div>`;
    },
    // AI team: each agent set to Off, Approval-only or Automatic; some topics always go to a person
    euAgents: () => {
      const I = window.FI.icon;
      const modes = ['Off', 'Approval-only', 'Automatic'];
      const ag = [['message-circle', 'Qualifier', 2], ['calendar-check', 'Nurture', 1], ['sparkles', 'Copilot', 1]];
      const always = ['Fees', 'Visas', 'Offers', 'Ad spend'];
      return `
      <div class="lx eu eu-f">
        <div class="ed-card eu-ag">
          <div class="ed-h">${I('bot', 16)}<span><b>Admissions team</b></span></div>
          ${ag.map(([ic, t, m]) => `<div class="eu-row"><span class="eu-ico">${I(ic, 14)}</span><span class="eu-row__t"><b>${t}</b></span><span class="eu-seg">${modes.map((x, i) => `<i class="${i === m ? 'is-on is-' + i : ''}">${x}</i>`).join('')}</span></div>`).join('')}
        </div>
        <div class="ed-card eu-always">
          <div class="ed-h">${I('shield-check', 16)}<span><b>Always a person</b></span></div>
          ${always.map(t => `<div class="eu-chk">${I('users', 14)}<span>${t}</span></div>`).join('')}
          <small class="eu-by">${I('history', 12)}Every action logged</small>
        </div>
      </div>`;
    },
    // Applications to offers: a document checklist, an offer that waits for approval, and the education agent behind the student
    euOffer: () => {
      const I = window.FI.icon;
      const docs = [['Passport', 'ok'], ['Academic transcript', 'ok'], ['English test result', 'wait']];
      return `
      <div class="lx eu eu-f">
        <div class="ed-card eu-app">
          <div class="ed-h">${I('file-check', 16)}<span><b>Application · Mei Chen</b></span></div>
          ${docs.map(([t, s]) => `<div class="eu-row">${s === 'ok' ? I('circle-check', 16) : `<span class="eu-wait">${I('clock', 16)}</span>`}<span class="eu-row__t"><b>${t}</b></span></div>`).join('')}
        </div>
        <div class="eu-col">
          <div class="ed-card eu-offer">
            <div class="ed-h">${I('file-text', 16)}<span><b>Conditional offer</b><small>On the English test result</small></span></div>
            <div class="eu-appr"><small>Waits for the manager</small><span class="rc-btn rc-btn--dark">Approve</span></div>
          </div>
          <div class="ed-card eu-agent">
            <div class="ed-h">${I('briefcase', 16)}<span><b>Harbour Study Group</b><small>Education agent</small></span></div>
            <div class="eu-kv"><span>Commission</span><b>After enrolment</b></div>
          </div>
        </div>
      </div>`;
    },
    // EstatePulse (v4, 12/09, es-): CRM for Australian real estate agencies. Names, addresses and amounts are examples.
    // EstatePulse: a buyer enquiry; the AI drafts the factual answer and hands the price question to the agent
    esInbox: () => {
      const I = window.FI.icon;
      return `
      <div class="lx es">
        <div class="ed-card es-thread">
          <div class="ed-h">${I('mail', 16)}<span><b>Aisha R. · 15 Elm Road</b><small>Buyer enquiry by email</small></span></div>
          <p class="rc-say">What are the strata fees, and would the vendor consider $1.85M?</p>
          <div class="es-hand">${I('users', 14)}<span><b>Price question handed to James</b><small>The reply answers the facts only</small></span></div>
          <div class="es-draft"><small>${I('sparkles', 12)}Email agent draft · approve first</small><p>Hi Aisha, the strata fees are $1,140 a quarter and the report is attached. James will call you this afternoon about price.</p><span><span class="rc-btn rc-btn--dark">Approve</span><span class="rc-btn">Edit</span></span></div>
        </div>
      </div>`;
    },
    // EstatePulse: five agents, each set to AI or automation; one has fallen back to automation with the reason shown
    esAgents: () => {
      const I = window.FI.icon;
      const ag = [['target', 'Lead generation', 'L2 · Act with guardrails', 'ai'], ['mail', 'Email', 'L1 · Approve first', 'ai'], ['message-circle', 'WhatsApp', 'L2 · Act with guardrails', 'ai'], ['scale', 'Negotiation', 'L1 · Approve first', 'ai'], ['phone', 'Calling', 'Provider timed out', 'auto']];
      return `
      <div class="lx es">
        <div class="ed-card es-ag">
          <div class="ed-h"><span><b>Agents</b><small>Each one runs on AI or on automation</small></span></div>
          ${ag.map(([ic, t, d, m]) => `<div class="ci-con__row"><span class="rc-ico">${I(ic, 14)}</span><span class="ci-con__txt"><b>${t}</b><small>${m === 'auto' ? `<span class="es-why">${I('clock', 11)}${d}</span>` : d}</small></span><div class="rc-seg es-mode"><span class="${m === 'ai' ? 'is-on' : ''}">AI</span><span class="${m === 'auto' ? 'is-on' : ''}">Automation</span></div></div>`).join('')}
        </div>
      </div>`;
    },
    // EstatePulse: a routine inspection on the mobile app, working offline and syncing later
    esInspect: () => {
      const I = window.FI.icon;
      const items = [['Smoke alarms tested', 1], ['Kitchen and laundry', 1], ['Bathroom: grout needs repair', 'n'], ['Garden and outside', 0]];
      return `
      <div class="lx es">
        <div class="es-phone">
          <div class="es-phone__bar"><b>Routine inspection</b><span class="ui-chip ui-chip--orange">${I('wifi-off', 11)}Offline</span></div>
          <small class="es-phone__sub">8/41 Power Street · Unit 8</small>
          ${items.map(([t, s]) => `<div class="es-chk${s === 'n' ? ' is-note' : ''}">${s === 1 ? I('circle-check', 16) : s === 'n' ? I('triangle-alert', 16) : '<i></i>'}<span>${t}</span></div>`).join('')}
          <div class="es-photo">${I('camera', 14)}3 photos added</div>
        </div>
        <div class="ed-card es-sync">${I('refresh-cw', 14)}<span><b>Syncs when back online</b><small>Report drafted for the landlord</small></span></div>
      </div>`;
    },
    // EstatePulse: trust account ledger with sequential receipts, and a reconciliation that must balance before sign-off
    esTrust: () => {
      const I = window.FI.icon;
      const rows = [['R-1042', 'Deposit · 15 Elm Road', '+$185,000.00'], ['R-1043', 'Rent · Unit 8', '+$2,600.00'], ['R-1044', 'Reversal of R-1041', '−$450.00']];
      return `
      <div class="lx es">
        <div class="ed-card es-ledger">
          <div class="ed-h">${I('receipt', 16)}<span><b>Sales trust account</b><small>Receipts in order, reversals instead of edits</small></span></div>
          ${rows.map(([n, t, a]) => `<div class="es-led__row"><span class="es-led__n">${n}</span><span>${t}</span><b>${a}</b></div>`).join('')}
        </div>
        <div class="ed-card es-rec">
          <div class="es-rec__cols">${['Bank statement', 'Cash book', 'Ledgers'].map(t => `<span><small>${t}</small><b>$412,880.00</b></span>`).join('')}</div>
          <div class="es-rec__foot"><span class="ui-chip ui-chip--green">${I('check', 11)}Balanced</span><span class="rc-btn rc-btn--dark">Sign off as licensee</span></div>
        </div>
      </div>`;
    },
    // EstatePulse industry card
    esRow: () => {
      const I = window.FI.icon;
      return `
      <div class="lx es">
        <div class="ed-card es-thread es-thread--row">
          <div class="ed-h">${I('mail', 16)}<span><b>Enquiry · 15 Elm Road</b><small>Reply drafted, price question handed to James</small></span></div>
          <div class="hp-guest__chips">${['Consent checked', 'Not on DNCR', 'Price wording checked'].map(t => `<span class="ui-chip ui-chip--green">${I('check', 11)}${t}</span>`).join('')}</div>
        </div>
      </div>`;
    },
    /* ---------- EstatePulse v2 (12/09 refine): still feature graphics, et- prefix, each centred in the stage (et-f flex).
       Replaces the v1 es- stills (kept above for rollback; esRow stays for the card). Agency, people, addresses and amounts are invented examples.
       No portal, signing, payment, accounting or messaging app names; channels are email, SMS and calls. ---------- */
    // A buyer enquiry: the email agent answers the facts, the price question goes to the listing agent, consent sits beside the thread
    etEnquiry: () => {
      const I = window.FI.icon;
      const consent = [['mail', 'Email', 'Agreed', 'green'], ['smartphone', 'SMS', 'Agreed', 'green'], ['phone', 'Calls', 'Not on the register', 'green']];
      return `
      <div class="lx et et-f">
        <div class="ed-card et-thread">
          <div class="ed-h">${I('mail', 16)}<span><b>Aisha Rahim</b><small>Buyer enquiry · 14 Wren Street</small></span></div>
          <p class="et-say">Are both car spaces on title, and would the vendor take $1.2M?</p>
          <div class="et-hand">${I('users', 14)}<span><b>Price question handed to James</b><small>The reply answers the facts only</small></span></div>
          <div class="et-draft">
            <small>${I('sparkles', 12)}Email agent draft · approve first</small>
            <p>Hi Aisha, yes, both car spaces are on title and the plan is attached. James will call you today about price.</p>
            <span class="et-btns"><span class="rc-btn rc-btn--dark">${I('check', 12)}Approve</span><span class="rc-btn">${I('pencil', 12)}Edit</span></span>
          </div>
        </div>
        <div class="ed-card et-side">
          <div class="ed-h">${I('shield-check', 16)}<span><b>Consent</b><small>From the consent record</small></span></div>
          ${consent.map(([ic, t, st, k]) => `<div class="et-row"><span class="et-ico">${I(ic, 14)}</span><span class="et-row__t"><b>${t}</b><small>${st}</small></span>${I('circle-check', 14)}</div>`).join('')}
          <div class="et-next"><small>Next step</small><b>James calls about price · 3:00 pm</b></div>
        </div>
      </div>`;
    },
    // Lead routing: the listing agent gets it first, then the pool; a time limit moves it on and every step is logged with the source
    etRouting: () => {
      const I = window.FI.icon;
      const steps = [['9:02 am', 'Assigned to Olivia', 'Listing agent for 22 Banksia Court', 'done'], ['9:12 am', 'No response in 10 minutes', 'Moved on to the sales pool', 'warn'], ['9:12 am', 'Assigned to Tom', 'Next in the round robin', 'done'], ['9:14 am', 'Tom accepted', 'Inspection offered for Saturday', 'now']];
      const rules = [['house', 'Listing agent first'], ['refresh-cw', 'Round robin in the pool'], ['clock', '10-minute time limit'], ['target', 'Lead source kept']];
      return `
      <div class="lx et et-f">
        <div class="ed-card et-route">
          <div class="ed-h">${I('inbox', 16)}<span><b>New enquiry · Leo Park</b><small>Website form · 22 Banksia Court</small></span><span class="ui-chip ui-chip--green">Accepted</span></div>
          <ol class="et-tl">${steps.map(([t, h, d, k]) => `<li class="is-${k}"><span class="et-tl__t">${t}</span><span><b>${h}</b><small>${d}</small></span></li>`).join('')}</ol>
        </div>
        <div class="ed-card et-rules">
          <div class="ed-h">${I('list-checks', 16)}<span><b>Routing rules</b><small>Sales team · Main office</small></span></div>
          ${rules.map(([ic, t]) => `<div class="et-chk">${I(ic, 14)}<span>${t}</span></div>`).join('')}
        </div>
      </div>`;
    },
    // Five agents, each on AI or automation, with autonomy; one fell back to automation and shows why; an AI budget and what always stays with people
    etAgents: () => {
      const I = window.FI.icon;
      const ag = [['target', 'Lead generation', 'Act with limits', 'ai'], ['mail', 'Email', 'Approve first', 'ai'], ['message-circle', 'Messaging', 'Act with limits', 'ai'], ['scale', 'Negotiation', 'Approve first', 'ai'], ['phone', 'Calling', 'Provider timed out', 'auto']];
      const always = ['Contracts', 'Accepting offers', 'Choosing tenants', 'Advertised prices'];
      return `
      <div class="lx et et-f">
        <div class="ed-card et-ag">
          <div class="ed-h">${I('bot', 16)}<span><b>Agents</b><small>Each runs on AI or on automation</small></span></div>
          ${ag.map(([ic, t, d, m]) => `<div class="et-row"><span class="et-ico">${I(ic, 14)}</span><span class="et-row__t"><b>${t}</b><small${m === 'auto' ? ' class="is-why"' : ''}>${d}</small></span><span class="et-seg"><i class="${m === 'ai' ? 'is-on' : ''}">AI</i><i class="${m === 'auto' ? 'is-on is-auto' : ''}">Automation</i></span></div>`).join('')}
        </div>
        <div class="et-col">
          <div class="ed-card et-budget">
            <small>AI budget · December</small>
            <b>$412 <span>of $650</span></b>
            <span class="et-bar"><i></i></span>
            <small>When it runs out, agents switch to automation</small>
          </div>
          <div class="ed-card et-always">
            <div class="ed-h">${I('users', 16)}<span><b>Always a person</b></span></div>
            ${always.map(t => `<div class="et-chk">${I('lock', 14)}<span>${t}</span></div>`).join('')}
          </div>
        </div>
      </div>`;
    },
    // Offers ranked for the vendor; the contract waits until the buyer's identity check is complete; cooling-off date from state settings
    etOffers: () => {
      const I = window.FI.icon;
      const offers = [['1', 'Ana Silva', '$1,265,000', 'Finance approved', 'green'], ['2', 'Ben Cho', '$1,250,000', 'Subject to finance', 'orange'], ['3', 'Mia Lowe', '$1,240,000', 'Subject to sale', 'orange']];
      const id = [['Identity checked', 'ok'], ['Watch lists checked', 'ok'], ['Source of funds', 'wait']];
      return `
      <div class="lx et et-f">
        <div class="ed-card et-offers">
          <div class="ed-h">${I('gavel', 16)}<span><b>Offers · 9 Myrtle Lane</b><small>Ranked for the vendor to decide</small></span></div>
          ${offers.map(([n, who, amt, c, k]) => `<div class="et-row"><span class="et-rank${n === '1' ? ' is-top' : ''}">${n}</span><span class="et-row__t"><b>${amt}</b><small>${who}</small></span><span class="ui-chip ui-chip--${k}">${c}</span></div>`).join('')}
        </div>
        <div class="et-col">
          <div class="ed-card et-contract">
            <div class="ed-h">${I('file-check', 16)}<span><b>Contract · Ana Silva</b><small>Buyer checks before sending</small></span></div>
            ${id.map(([t, s]) => `<div class="et-chk${s === 'wait' ? ' is-wait' : ''}">${I(s === 'ok' ? 'circle-check' : 'clock', 14)}<span>${t}</span></div>`).join('')}
            <div class="et-block">${I('lock', 12)}Waits for all checks</div>
          </div>
          <div class="ed-card et-cool">${I('calendar-check', 16)}<span><b>Cooling-off ends 16 Dec</b><small>Worked out from your state settings</small></span></div>
        </div>
      </div>`;
    },
    // Rentals: a routine inspection on the phone without signal, and an arrears ladder that stops at a notice draft for a person
    etRentals: () => {
      const I = window.FI.icon;
      const items = [['Smoke alarms tested', 1], ['Kitchen and laundry', 1], ['Bathroom: grout to repair', 'n'], ['Garden and outside', 0]];
      const ladder = [['Day 1', 'Reminder by SMS', 'Sent', 'ok'], ['Day 3', 'Second reminder', 'Sent', 'ok'], ['Day 7', 'Call task for Priya', 'Today', 'now']];
      return `
      <div class="lx et et-f">
        <div class="et-phone">
          <div class="et-phone__bar"><b>Routine inspection</b><span class="ui-chip ui-chip--orange">${I('wifi-off', 11)}Offline</span></div>
          <small class="et-phone__sub">Unit 3, 8 Kauri Way</small>
          ${items.map(([t, s]) => `<div class="et-item${s === 'n' ? ' is-note' : ''}">${s === 1 ? I('circle-check', 14) : s === 'n' ? I('triangle-alert', 14) : '<i></i>'}<span>${t}</span></div>`).join('')}
          <div class="et-photo">${I('camera', 12)}3 photos · syncs later</div>
        </div>
        <div class="ed-card et-arrears">
          <div class="ed-h">${I('key-round', 16)}<span><b>Arrears · Unit 3</b><small>Rent $620 a week</small></span><span class="ui-chip ui-chip--orange">$1,240 due</span></div>
          ${ladder.map(([d, t, s, k]) => `<div class="et-row"><span class="et-day">${d}</span><span class="et-row__t"><b>${t}</b></span><span class="ui-chip ui-chip--${k === 'ok' ? 'green' : 'blue'}">${s}</span></div>`).join('')}
          <div class="et-notice"><span><b>Notice draft ready</b><small>Issued only by a person</small></span><span class="rc-btn rc-btn--dark">Review</span></div>
        </div>
      </div>`;
    },
    // Trust account: opening balance, receipts in order, a reversal instead of an edit, and a reconciliation that must balance before sign-off
    etTrust: () => {
      const I = window.FI.icon;
      const rows = [['', 'Opening balance', '$226,330.00'], ['R-2087', 'Deposit · 9 Myrtle Lane', '+$126,500.00'], ['R-2088', 'Holding deposit · 22 Banksia Court', '+$5,000.00'], ['R-2089', 'Reversal of R-2086', '-$450.00']];
      const rec = ['Bank', 'Cash book', 'Ledgers'];
      return `
      <div class="lx et et-f">
        <div class="ed-card et-ledger">
          <div class="ed-h">${I('landmark', 16)}<span><b>Sales trust account</b><small>Receipts in order · cannot go below zero</small></span></div>
          ${rows.map(([n, t, a]) => `<div class="et-led">${n ? `<span class="et-led__n">${n}</span>` : '<span class="et-led__n is-empty"></span>'}<span class="et-led__t">${t}</span><b>${a}</b></div>`).join('')}
          <div class="et-led et-led--sum"><span class="et-led__n is-empty"></span><span class="et-led__t">Closing balance</span><b>$357,380.00</b></div>
        </div>
        <div class="ed-card et-rec">
          <div class="ed-h">${I('scale', 16)}<span><b>Reconciliation</b><small>December</small></span></div>
          ${rec.map(t => `<div class="et-kv"><span>${t}</span><b>$357,380.00</b></div>`).join('')}
          <div class="et-rec__foot"><span class="ui-chip ui-chip--green">${I('check', 11)}Balanced</span><span class="rc-btn rc-btn--dark">Sign off</span></div>
          <small class="et-by">${I('id-card', 12)}Only the licensee can sign off</small>
        </div>
      </div>`;
    },
    /* ---------- EstatePulse v3 (12/10, et3-): lighter feature stills. One idea per picture, fewer words, bigger shapes, each picture a different form.
       The et- v2 stills above stay for rollback. People, addresses and amounts are invented examples. ---------- */
    // Enquiry: one buyer message splits in two, facts drafted by the email agent, the price question goes to James
    et3Enquiry: () => {
      const I = window.FI.icon;
      return `
      <div class="lx et et3 et3-enq">
        <div class="et3-msg">
          <span class="ui-avatar ui-avatar--rose">AR</span>
          <p>Are both car spaces on title? Would the vendor take <mark>$1.2M</mark>?</p>
        </div>
                <div class="et3-enq__out">
          <div class="ed-card et3-draft">
            <small>${I('sparkles', 12)}Email agent · draft</small>
            <p>Yes, both car spaces are on title. The plan is attached.</p>
            <span class="rc-btn rc-btn--dark">${I('check', 12)}Approve</span>
          </div>
          <div class="ed-card et3-person">
            <span class="ui-avatar ui-avatar--blue">JM</span>
            <span><b>Price goes to James</b><small>Call today · 3:00 pm</small></span>
          </div>
        </div>
        <div class="et3-consent">${[['mail', 'Email'], ['smartphone', 'SMS'], ['phone', 'Calls']].map(([ic, t]) => `<span>${I(ic, 14)}${t}${I('check', 12)}</span>`).join('')}</div>
      </div>`;
    },
    // Routing: the listing agent first, ten minutes, then the next agent in the pool
    et3Routing: () => {
      const I = window.FI.icon;
      return `
      <div class="lx et et3 et3-route">
        <div class="ed-card et3-lead">${I('inbox', 18)}<span><b>Leo Park</b><small>22 Banksia Court</small></span></div>
        <div class="et3-relay">
          <div class="et3-stop is-miss">
            <span class="et3-ring" style="--p:100"><span class="ui-avatar ui-avatar--amber">OL</span></span>
            <b>Olivia</b><small>Listing agent</small>
            <span class="ui-chip ui-chip--orange">${I('clock', 11)}No reply in 10 min</span>
          </div>
          <span class="et3-arrow">${I('arrow-right', 18)}</span>
          <div class="et3-stop is-ok">
            <span class="et3-ring" style="--p:20"><span class="ui-avatar ui-avatar--mint">TB</span></span>
            <b>Tom</b><small>Next in the pool</small>
            <span class="ui-chip ui-chip--green">${I('check', 11)}Accepted 9:14</span>
          </div>
        </div>
      </div>`;
    },
    // Agents: five tiles, each on AI or automation, and the month's AI budget as a ring
    et3Agents: () => {
      const I = window.FI.icon;
      const ag = [['target', 'Leads', 'ai'], ['mail', 'Email', 'ai'], ['message-circle', 'Messages', 'ai'], ['scale', 'Negotiation', 'ai'], ['phone', 'Calling', 'auto']];
      return `
      <div class="lx et et3 et3-ag">
        <div class="et3-tiles">${ag.map(([ic, t, m]) => `
          <div class="ed-card et3-tile${m === 'auto' ? ' is-auto' : ''}"><span class="et3-tile__ico">${I(ic, 18)}</span><b>${t}</b><span class="et3-mode">${m === 'ai' ? `${I('sparkles', 11)}AI` : `${I('refresh-cw', 11)}Automation`}</span></div>`).join('')}
        </div>
        <div class="ed-card et3-budget">
          <span class="et3-donut" style="--p:63"><b>$412</b><small>of $650</small></span>
          <span><b>AI budget</b><small>Then agents switch to automation</small></span>
        </div>
      </div>`;
    },
    // Offers: three offers fanned out for the vendor, the best one on top; the contract stays locked until checks are done
    et3Offers: () => {
      const I = window.FI.icon;
      const offers = [['$1,240,000', 'Mia Lowe', 'Subject to sale', 'orange'], ['$1,250,000', 'Ben Cho', 'Subject to finance', 'orange'], ['$1,265,000', 'Ana Silva', 'Finance approved', 'green']];
      return `
      <div class="lx et et3 et3-off">
        <div class="et3-fan">${offers.map(([a, w, c, k], i) => `
          <div class="ed-card et3-offer et3-offer--${i}"><small>Offer ${3 - i}</small><b>${a}</b><span>${w}</span><span class="ui-chip ui-chip--${k}">${c}</span></div>`).join('')}
        </div>
        <div class="ed-card et3-lock">
          <span class="et3-lock__ico">${I('lock', 20)}</span>
          <b>Contract waits</b>
          <ul>${[['Identity', 1], ['Watch lists', 1], ['Source of funds', 0]].map(([t, ok]) => `<li class="${ok ? 'is-ok' : 'is-wait'}">${I(ok ? 'circle-check' : 'clock', 14)}${t}</li>`).join('')}</ul>
        </div>
      </div>`;
    },
    // Rentals: an inspection on a phone with photos, and an arrears path that ends at a notice a person issues
    et3Rentals: () => {
      const I = window.FI.icon;
      return `
      <div class="lx et et3 et3-rent">
        <div class="et3-phone">
          <div class="et3-phone__top"><b>Inspection</b><span class="ui-chip ui-chip--orange">${I('wifi-off', 11)}Offline</span></div>
          <div class="et3-shots et3-shots--photo">${[['smoke', ''], ['kitchen', ''], ['grout', 'is-flag']].map(([f, k]) => `<span class="${k}"><img src="assets/crm/estatepulse-feat-${f}.jpg" alt="" loading="lazy"></span>`).join('')}</div>
          <ul>${[['Smoke alarms', 1], ['Kitchen', 1], ['Bathroom grout', 'n']].map(([t, s]) => `<li class="${s === 'n' ? 'is-note' : ''}">${I(s === 'n' ? 'triangle-alert' : 'circle-check', 14)}${t}</li>`).join('')}</ul>
          <small>Syncs when back online</small>
        </div>
        <div class="ed-card et3-path">
          <div class="et3-path__h"><b>Rent arrears</b><span class="ui-chip ui-chip--orange">$1,240</span></div>
          <ol>${[['Day 1', 'SMS', 'ok'], ['Day 3', 'SMS', 'ok'], ['Day 7', 'Call', 'now'], ['Notice', 'Person', 'person']].map(([d, t, k]) => `<li class="is-${k}"><span>${k === 'ok' ? I('check', 12) : k === 'person' ? I('user', 12) : I('phone', 12)}</span><b>${d}</b><small>${t}</small></li>`).join('')}</ol>
        </div>
      </div>`;
    },
    // Trust: one closing balance, three sources that match, a licensee sign-off
    et3Trust: () => {
      const I = window.FI.icon;
      return `
      <div class="lx et et3 et3-trust">
        <div class="ed-card et3-bal">
          <small>${I('landmark', 14)}Sales trust account · December</small>
          <b>$357,380.00</b>
          <div class="et3-bars">${['Bank', 'Cash book', 'Ledgers'].map(t => `<div><span>${t}</span><i></i>${I('circle-check', 14)}</div>`).join('')}</div>
          <div class="et3-bal__foot"><span class="ui-chip ui-chip--green">${I('check', 11)}Balanced</span><span class="rc-btn rc-btn--dark">${I('id-card', 12)}Licensee signs off</span></div>
        </div>
        <div class="et3-receipts">
          <span class="ed-card"><em>R-2087</em>+$126,500</span>
          <span class="ed-card is-rev"><em>R-2089</em>Reversal -$450</span>
        </div>
      </div>`;
    },
    // BuildPulse (v4, 12/09, bp-): CRM and operations for builders and trades. Company, supplier and project names are invented examples.
    // BuildPulse: a new enquiry by text gets a reply with three site-visit times, sent within permitted hours
    bpEnquiry: () => {
      const I = window.FI.icon;
      return `
      <div class="lx bp">
        <div class="ed-card bp-chat">
          <div class="ed-h">${I('message-square', 16)}<span><b>New enquiry · Tom B.</b><small>Text message</small></span><span class="ui-chip ui-chip--green">Within calling hours</span></div>
          <p class="rc-say">Hi, I'm after a quote for a deck and a pergola out the back.</p>
          <div class="rc-say rc-say--ai bp-reply"><small>${I('sparkles', 12)}Drafted and sent by the front-door agent</small><p>Thanks Tom. We can come and measure up at one of these times. Reply 1, 2 or 3.</p>
            <div class="bp-slots">${[['1', 'Tue', '8:30 am'], ['2', 'Wed', '1:00 pm'], ['3', 'Thu', '4:00 pm']].map(([n, d, t]) => `<span class="bp-slot"><b>${n}</b><span>${d}<small>${t}</small></span></span>`).join('')}</div>
          </div>
          <p class="rc-say">2 please</p>
        </div>
        <span class="rc-note">${I('calendar-check', 14)}Site visit booked, travel time allowed</span>
      </div>`;
    },
    // BuildPulse: three subcontractor quotes compared line by line, with gaps flagged and a counter-offer waiting for approval
    bpLevel: () => {
      const I = window.FI.icon;
      const sup = ['Northline Steel', 'Ridge Reo', 'Coastway Metals'];
      const rows = [['N12 bar, 1,200 m', ['A$5.10', 'A$4.50', 'A$5.05']], ['Mesh, 60 sheets', ['A$91.00', 'gap', 'A$88.50']], ['Bar chairs, 2,000', ['A$0.42', 'A$0.39', 'A$0.61']]];
      return `
      <div class="lx bp">
        <div class="ed-card bp-lev">
          <div class="ed-h">${I('clipboard-list', 16)}<span><b>Reinforcement quotes · units 5 to 8</b><small>Compared like for like</small></span></div>
          <div class="bp-lev__grid"><span></span>${sup.map(s => `<b>${s}</b>`).join('')}
            ${rows.map(([t, v]) => `<span>${t}</span>${v.map(x => x === 'gap' ? '<i class="bp-gap">Not priced</i>' : `<i>${x}</i>`).join('')}`).join('')}
            <span class="bp-lev__tot">Total</span><i class="bp-lev__tot"><b>A$12,420</b><small class="ui-chip ui-chip--green">Lowest complete</small></i><i class="bp-lev__tot"><b>A$6,180</b><small class="ui-chip ui-chip--orange">Incomplete</small></i><i class="bp-lev__tot"><b>A$12,590</b></i>
          </div>
        </div>
        <div class="ed-card bp-counter">${I('scale', 14)}<span><b>Counter-offer drafted</b><small>Waiting for the estimator to approve</small></span><span class="rc-btn rc-btn--dark">Review</span></div>
      </div>`;
    },
    // BuildPulse: a daily site log drafted from a voice note, signed off and locked by the supervisor
    bpDiary: () => {
      const I = window.FI.icon;
      return `
      <div class="lx bp">
        <div class="ed-card bp-log">
          <div class="ed-h">${I('clipboard-check', 16)}<span><b>Daily log · Monday</b><small>Townhouses, units 5 to 8</small></span><span class="ui-chip ui-chip--orange">Draft</span></div>
          <div class="bp-voice">${I('mic', 14)}<span>“Bracing short on grid C, six pieces re-ordered, should land Wednesday morning.”</span></div>
          <div class="bp-log__grid"><span><small>Weather</small><b>${I('sun', 12)}24°C, fine</b></span><span><small>On site</small><b>13 workers</b></span><span><small>Work</small><b>Roof trusses, units 5 to 8</b></span></div>
          <div class="bp-issue"><span class="ui-chip ui-chip--orange">Delay</span><span>Truss bracing short on grid C, re-ordered</span></div>
          <div class="bp-log__foot"><span class="rc-btn">Edit</span><span class="rc-btn rc-btn--dark">Sign off and lock</span></div>
        </div>
      </div>`;
    },
    // BuildPulse: agents switched on one by one; anything leaving the company is sent only after approval
    bpAgents: () => {
      const I = window.FI.icon;
      const ag = [['Estimating', 'Sends outside only after approval', 1], ['Field reporting', 'Works inside the company', 1], ['Client updates', 'Sends outside only after approval', 1], ['Procurement', 'Sends outside only after approval', 1], ['Safety documents', 'Works inside the company', 0], ['Negotiation', 'Sends outside only after approval', 0]];
      return `
      <div class="lx bp">
        <div class="bp-ag">${ag.map(([t, d, on]) => `<div class="ed-card bp-ag__card"><span class="bp-ag__top"><b>${t}</b><i class="rc-tgl${on ? ' is-on' : ''}"><i></i></i></span><small>${d.startsWith('Sends') ? I('send', 11) : I('building-2', 11)}${d}</small></div>`).join('')}</div>
        <span class="rc-note">${I('lock', 14)}Every agent starts off, for the company, a project or a person</span>
      </div>`;
    },
    // BuildPulse industry card
    bpRow: () => {
      const I = window.FI.icon;
      return `
      <div class="lx bp">
        <div class="ed-card bp-chat bp-chat--row">
          <div class="ed-h">${I('message-square', 16)}<span><b>New enquiry · deck and pergola</b><small>Three site-visit times offered</small></span></div>
          <div class="bp-slots">${[['1', 'Tue', '8:30 am'], ['2', 'Wed', '1:00 pm'], ['3', 'Thu', '4:00 pm']].map(([n, d, t], i) => `<span class="bp-slot${i === 1 ? ' is-on' : ''}"><b>${n}</b><span>${d}<small>${t}</small></span></span>`).join('')}</div>
        </div>
      </div>`;
    },
    /* ---------- BuildPulse v2 (12/09 refine): still feature graphics, bd- prefix, each centred in the stage (bd-f flex).
       Replaces the v1 bp- stills (kept above for rollback; bpRow stays for the card). Project, companies, people and amounts are invented examples.
       No accounting, estimating, drawing, payment or messaging app names. ---------- */
    // One inbox for forms, texts, calls and emails: replies with site-visit times, a late email held until permitted hours, a missed call handed to a person
    bdEnquiry: () => {
      const I = window.FI.icon;
      const inbox = [['file-text', 'Nina Okafor', 'Granny flat', 'Replied', 'green'], ['message-square', 'Sam Turner', 'Deck', 'Booked', 'green'], ['phone-missed', 'Ruth Kaye', 'Bathroom', 'Call back', 'blue'], ['mail', 'Lee Wong', '8:40 pm', 'Sends 9 am', 'orange']];
      const slots = [['1', 'Tue', '8:30 am'], ['2', 'Wed', '1:00 pm'], ['3', 'Thu', '4:00 pm']];
      return `
      <div class="lx bd bd-f">
        <div class="ed-card bd-inbox">
          <div class="ed-h">${I('inbox', 16)}<span><b>New enquiries</b></span></div>
          ${inbox.map(([ic, who, t, st, k]) => `<div class="bd-row"><span class="bd-ico">${I(ic, 14)}</span><span class="bd-row__t"><b>${who}</b><small>${t}</small></span><span class="ui-chip ui-chip--${k}">${st}</span></div>`).join('')}
        </div>
        <div class="ed-card bd-thread">
          <div class="ed-h">${I('message-square', 16)}<span><b>Sam Turner</b></span></div>
          <p class="bd-say">After a quote for a deck out the back.</p>
          <div class="bd-draft">
            <small>${I('sparkles', 12)}AI reply</small>
            <p>Thanks Sam. Pick a time to measure up:</p>
            <div class="bd-slots">${slots.map(([n, d, t]) => `<span class="bd-slot${n === '2' ? ' is-on' : ''}"><b>${n}</b><span>${d} ${t}</span></span>`).join('')}</div>
          </div>
          <p class="bd-say bd-say--me">2 please</p>
          <div class="bd-by">${I('calendar-check', 12)}Wed 1:00 pm booked</div>
        </div>
      </div>`;
    },
    // Supplier quotes for one package lined up item by item: an unpriced item flagged, lowest complete quote marked, a request drafted for approval
    bdQuotes: () => {
      const I = window.FI.icon;
      const sup = ['Ironbark', 'Saltbush', 'Granite'];
      const rows = [['Studs', ['$5,760', '$5,490', '$5,940']], ['LVL beams', ['$3,408', 'gap', '$3,240']], ['Nail plates', ['$440', '$380', '$480']]];
      const tot = [['$9,608', '', 'green'], ['$5,870', 'Incomplete', 'orange'], ['$9,660', '', '']];
      return `
      <div class="lx bd bd-f">
        <div class="ed-card bd-lev">
          <div class="ed-h">${I('clipboard-list', 16)}<span><b>Framing package · Lot 4</b></span></div>
          <div class="bd-lev__grid"><span></span>${sup.map(s => `<b>${s}</b>`).join('')}
            ${rows.map(([t, v]) => `<span>${t}</span>${v.map(x => x === 'gap' ? '<i class="bd-gap">Not priced</i>' : `<i>${x}</i>`).join('')}`).join('')}
            <span class="bd-lev__tot">Total</span>${tot.map(([a, c, k]) => `<i class="bd-lev__tot${k === 'green' ? ' is-best' : ''}"><b>${a}</b>${c ? `<small class="ui-chip ui-chip--${k}">${c}</small>` : ''}</i>`).join('')}
          </div>
        </div>
        <div class="bd-col">
          <div class="ed-card bd-flag">${I('triangle-alert', 16)}<span><b>1 item not priced</b></span></div>
          <div class="ed-card bd-req">
            <small>${I('sparkles', 12)}AI draft</small>
            <p>Could you price the LVL beams?</p>
            <span class="bd-btns"><span class="rc-btn rc-btn--dark">${I('check', 12)}Approve</span></span>
          </div>
        </div>
      </div>`;
    },
    // Purchase orders for one project: an order above the buyer's limit waits for the construction manager, deliveries checked against the programme
    bdOrders: () => {
      const I = window.FI.icon;
      const po = [['PO-0218', 'Ironbark Timber', 'Framing package', '$9,608', 'Sent', 'green'], ['PO-0219', 'Ashgrove Windows', 'Windows, 14', '$18,450', 'Received', 'green'], ['PO-0220', 'Corella Roofing', 'Roof sheets', '$27,900', 'Approve', 'orange'], ['PO-0221', 'Tallow Concrete', 'Driveway, 18 m³', '$6,240', 'Draft', 'blue']];
      return `
      <div class="lx bd bd-f">
        <div class="ed-card bd-po">
          <div class="ed-h">${I('package', 16)}<span><b>Purchase orders</b></span></div>
          ${po.map(([n, s, d, a, st, k]) => `<div class="bd-row"><span class="bd-num">${n}</span><span class="bd-row__t"><b>${s}</b><small>${a}</small></span><span class="ui-chip ui-chip--${k}">${st}</span></div>`).join('')}
        </div>
        <div class="bd-col">
          <div class="ed-card bd-appr">
            <div class="ed-h">${I('user-check', 16)}<span><b>PO-0220 · $27,900</b><small>Over the $25,000 limit</small></span></div>
            <div class="bd-to"><span class="ui-avatar ui-avatar--blue">DM</span><span><b>Dana Moss</b></span></div>
            <span class="bd-btns"><span class="rc-btn rc-btn--dark">${I('check', 12)}Approve</span></span>
          </div>
          <div class="ed-card bd-late">${I('truck', 16)}<span><b>Roof sheets due 18 Dec</b><small>2 days late for roofing</small></span></div>
        </div>
      </div>`;
    },
    // A supervisor's voice note on the phone becomes the daily log: weather, labour by company, work done and an issue turned into a task
    bdDiary: () => {
      const I = window.FI.icon;
      const bars = [3, 6, 9, 5, 8, 12, 7, 10, 4, 9, 6, 11, 5, 8, 3, 7, 10, 6, 4, 8];
      const crew = [['Our crew', 3], ['Subcontractors', 10]];
      return `
      <div class="lx bd bd-f">
        <div class="bd-phone">
          <div class="bd-phone__bar"><b>Voice note</b><small>0:42</small></div>
          <div class="bd-wave">${bars.map(h => `<i style="--h:${h}"></i>`).join('')}</div>
          <p class="bd-quote">"Frames up, rain held the roof for two hours."</p>
          <span class="bd-rec">${I('mic', 14)}</span>
        </div>
        <div class="ed-card bd-log">
          <div class="ed-h">${I('clipboard-check', 16)}<span><b>Daily log · Tue 10 Dec</b></span><span class="ui-chip ui-chip--orange">Draft</span></div>
          <div class="bd-kv"><span>${I('cloud-rain', 14)}Weather</span><b>19°C, showers</b></div>
          ${crew.map(([c, n]) => `<div class="bd-kv"><span>${c}</span><b>${n}</b></div>`).join('')}
          <div class="bd-kv bd-kv--sum"><span>On site</span><b>13 workers</b></div>
          <div class="bd-issue"><span class="ui-chip ui-chip--orange">Delay</span><span>Rain held roofing 2 h</span></div>
          <div class="bd-foot"><span class="rc-btn rc-btn--dark">${I('lock', 12)}Sign off</span></div>
        </div>
      </div>`;
    },
    // Quality and safety on site: a handover punch list by trade with photos, and a toolbox talk draft with induction checks for the supervisor
    bdSite: () => {
      const I = window.FI.icon;
      const punch = [['Paint touch-up', 'Painter', 'paint'], ['Door stop', 'Carpenter', 0], ['Grout crack', 'Tiler', 0], ['Downpipe seal', 'Plumber', 'downpipe']];
      const ind = [['12 inducted', 'ok'], ['Roof permit', 'ok'], ['1 not inducted', 'wait']];
      return `
      <div class="lx bd bd-f">
        <div class="ed-card bd-punch">
          <div class="ed-h">${I('list-checks', 16)}<span><b>Punch list · Lot 3</b><small>2 of 4 closed</small></span></div>
          <span class="bd-bar"><i></i></span>
          ${punch.map(([t, w, ok]) => `<div class="bd-row"><span class="bd-tick${ok ? ' is-ok' : ''}">${ok ? I('check', 12) : ''}</span><span class="bd-row__t"><b>${t}</b><small>${w}</small></span>${ok ? `<img class="bd-thumb" src="assets/crm/buildpulse-feat-${ok}.jpg" alt="" loading="lazy">` : '<span class="ui-chip ui-chip--blue">Open</span>'}</div>`).join('')}
        </div>
        <div class="bd-col">
          <div class="ed-card bd-talk">
            <div class="ed-h">${I('hard-hat', 16)}<span><b>Toolbox talk · Monday</b></span></div>
            <p>Working at heights: edge protection, harnesses, rain stops.</p>
          </div>
          <div class="ed-card bd-ind">
            ${ind.map(([t, s]) => `<div class="bd-chk${s === 'wait' ? ' is-wait' : ''}">${I(s === 'ok' ? 'circle-check' : 'circle-alert', 14)}<span>${t}</span></div>`).join('')}
          </div>
        </div>
      </div>`;
    },
    // One agent switched on at three levels with its abilities, the monthly AI spending cap, and the safeguards that never switch off
    bdAgents: () => {
      const I = window.FI.icon;
      const lv = [['building-2', 'Company', '', 1], ['house', 'Project', '', 1], ['user', 'Person', '', 0]];
      const ab = [['Weekly updates', 1], ['Client answers', 1]];
      const always = ['Sign-in', 'At least one admin', 'Audit log'];
      return `
      <div class="lx bd bd-f">
        <div class="ed-card bd-agent">
          <div class="ed-h">${I('bot', 16)}<span><b>Client updates agent</b></span></div>
          <small class="bd-lbl">Switched on for</small>
          ${lv.map(([ic, t, d, on]) => `<div class="bd-row"><span class="bd-ico">${I(ic, 14)}</span><span class="bd-row__t"><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span><i class="rc-tgl${on ? ' is-on' : ''}"><i></i></i></div>`).join('')}
          <small class="bd-lbl">Abilities</small>
          ${ab.map(([t, on]) => `<div class="bd-row bd-row--ab"><span class="bd-row__t"><b>${t}</b></span><i class="rc-tgl${on ? ' is-on' : ''}"><i></i></i></div>`).join('')}
        </div>
        <div class="bd-col">
          <div class="ed-card bd-spend">
            <small>AI spend · December</small>
            <b>$212 <span>of $400</span></b>
            <span class="bd-bar bd-bar--spend"><i></i></span>
          </div>
          <div class="ed-card bd-always">
            <div class="ed-h">${I('lock', 16)}<span><b>Always on</b></span></div>
            ${always.map(t => `<div class="bd-chk">${I('circle-check', 14)}<span>${t}</span></div>`).join('')}
          </div>
        </div>
      </div>`;
    },
    // Logistics CRM (v4, 12/09, lg-): CRM and operations for forwarders, carriers and 3PLs. Companies, shipments and numbers are invented examples.
    // Logistics CRM: one shipment record from quote to invoice, with its status timeline and documents
    lgShipment: () => {
      const I = window.FI.icon;
      const steps = [['Quoted', 'Mon', 1], ['Booked', 'Mon', 1], ['Picked up', 'Tue', 1], ['At port', 'Wed', 2], ['Delivered', '', 0], ['Invoiced', '', 0]];
      return `
      <div class="lx lg">
        <div class="ed-card lg-ship">
          <div class="ed-h">${I('container', 16)}<span><b>SHP-24817 · Port Klang to Penang</b><small>Northwind Traders · 2 × 40 ft</small></span><span class="ui-chip ui-chip--blue">At port</span></div>
          <ol class="lg-line">${steps.map(([t, d, st]) => `<li class="${st === 1 ? 'is-done' : st === 2 ? 'is-now' : ''}"><i></i><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
          <div class="lg-docs">${[['Quote', 'Accepted'], ['Bill of lading', 'Checked'], ['Commercial invoice', 'Read by AI'], ['Customer invoice', 'Waiting']].map(([t, s]) => `<span>${I('file-text', 12)}<b>${t}</b><small>${s}</small></span>`).join('')}</div>
        </div>
      </div>`;
    },
    // Logistics CRM: a booking drafted from an email; a discount outside the limit waits for the approver
    lgApproval: () => {
      const I = window.FI.icon;
      return `
      <div class="lx lg">
        <div class="ed-card lg-mail">
          <div class="ed-h">${I('mail', 16)}<span><b>Email · Northwind Traders</b><small>Two containers to Penang next week, can you do 8% off?</small></span></div>
          <div class="lg-fields">${[['Origin', 'Port Klang'], ['Destination', 'Penang'], ['Containers', '2 × 40 ft'], ['Ready', 'Mon 14 Dec']].map(([l, v]) => `<span><small>${l}</small><b>${v}</b></span>`).join('')}</div>
          <small class="lg-src">${I('sparkles', 12)}Draft booking prepared from the email</small>
        </div>
        <div class="ed-card lg-hold">
          <div class="lg-hold__h"><span class="ui-chip ui-chip--orange">Outside your limit</span><small>Sales desk limit: 5% discount</small></div>
          <b>8% discount on this quote</b>
          <span class="lg-hold__acts"><span class="rc-btn rc-btn--dark">Approve</span><span class="rc-btn">Counter at 5%</span></span>
        </div>
      </div>`;
    },
    // Logistics CRM: the driver app keeps working offline; proof of delivery reaches billing when it syncs
    lgField: () => {
      const I = window.FI.icon;
      return `
      <div class="lx lg">
        <div class="lg-phone">
          <div class="lg-phone__bar"><b>Stop 4 of 7</b><span class="ui-chip ui-chip--orange">${I('wifi-off', 11)}Offline</span></div>
          <small class="lg-phone__sub">${I('map-pin', 12)}Juru warehouse, gate 3</small>
          <div class="lg-pod">${[['Photo of goods', 1], ['Seal number checked', 1], ['Receiver signature', 1]].map(([t]) => `<span>${I('circle-check', 14)}${t}</span>`).join('')}</div>
          <span class="lg-phone__btn">Complete delivery</span>
        </div>
        <div class="ed-card lg-sync">${I('refresh-cw', 14)}<span><b>Synced at 3:42 pm</b><small>Proof of delivery sent to billing</small></span></div>
      </div>`;
    },
    // Logistics CRM: each company kept separate, with its own AI budget; a 3PL's clients sit under it
    lgTenants: () => {
      const I = window.FI.icon;
      const rows = [['Harbourline Freight', 'Your company', 62, ''], ['Client: Meranti Foods', '3PL client', 38, 'is-sub'], ['Client: Tanjung Parts', '3PL client', 84, 'is-sub is-warn']];
      return `
      <div class="lx lg">
        <div class="ed-card lg-ten">
          <div class="ed-h">${I('layers', 16)}<span><b>Companies and clients</b><small>Data, settings and AI budget kept separate</small></span></div>
          ${rows.map(([t, d, pct, cls]) => `<div class="lg-ten__row ${cls}"><span class="ci-con__txt"><b>${t}</b><small>${d}</small></span><span class="lg-ten__bar"><small>AI budget ${pct}%</small><span class="ui-bar"><i style="--w:${pct}%"></i></span></span></div>`).join('')}
        </div>
        <span class="rc-note">${I('bell-ring', 14)}Alerts at 80% and 100% of each budget</span>
      </div>`;
    },
    // Logistics CRM industry card
    lgRow: () => {
      const I = window.FI.icon;
      return `
      <div class="lx lg">
        <div class="ed-card lg-ship lg-ship--row">
          <div class="ed-h">${I('container', 16)}<span><b>SHP-24817 · Port Klang to Penang</b><small>2 × 40 ft</small></span><span class="ui-chip ui-chip--blue">At port</span></div>
          <ol class="lg-line">${[['Quoted', 1], ['Booked', 1], ['Picked up', 1], ['At port', 2], ['Delivered', 0]].map(([t, st]) => `<li class="${st === 1 ? 'is-done' : st === 2 ? 'is-now' : ''}"><i></i><b>${t}</b></li>`).join('')}</ol>
        </div>
      </div>`;
    },
    /* ---------- Logistics CRM v2 (12/09 refine): still feature graphics, lo- prefix, each centred in the stage (lo-f flex).
       Replaces the v1 lg- stills (kept above for rollback; lgRow stays for the card). Companies, places, people, numbers and amounts are invented examples.
       Container numbers use real ISO 6346 check digits (HBLU 304718 2, HBLU 304719 8). No carrier, tracking, customs, tax, payment or messaging system names. ---------- */
    // One shipment record: status down the left, containers with their check digit, documents and the one open item
    loRecord: () => {
      const I = window.FI.icon;
      const steps = [['Quoted', '', 1], ['Booked', '', 1], ['Picked up', '', 1], ['At the terminal', 'Today', 2], ['Delivered', '', 0], ['Invoiced', '', 0]];
      const docs = [['Quote', 'Accepted', 'green'], ['Bill of lading', 'Checked', 'green'], ['Invoice', 'Next', 'blue']];
      return `
      <div class="lx lo lo-f">
        <div class="ed-card lo-rec">
          <div class="ed-h">${I('container', 16)}<span><b>SHP-30418</b><small>Lantern Home Goods</small></span></div>
          <div class="lo-rec__body">
            <ol class="lo-steps">${steps.map(([t, d, st]) => `<li class="${st === 1 ? 'is-done' : st === 2 ? 'is-now' : ''}"><i>${st === 1 ? I('check', 10) : ''}</i><span><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span></li>`).join('')}</ol>
            <div class="lo-rec__side">
              <small class="lo-lbl">2 containers</small>
              ${['HBLU 304718 2', 'HBLU 304719 8'].map(c => `<div class="lo-box"><span class="lo-num">${c}</span><span class="lo-ok">${I('circle-check', 12)}</span></div>`).join('')}
              <small class="lo-lbl">Documents</small>
              ${docs.map(([t, s, k]) => `<div class="lo-doc">${I('file-text', 12)}<span>${t}</span><span class="ui-chip ui-chip--${k}">${s}</span></div>`).join('')}
            </div>
          </div>
        </div>
      </div>`;
    },
    // A bill of lading read into a draft booking: each field numbered back to its line, one container number fails its check digit
    loIntake: () => {
      const I = window.FI.icon;
      const lines = [['1', 'Shipper', 'Lantern Home Goods'], ['2', 'Port', 'North Port'], ['3', 'Container', 'HBLU 304719 3']];
      const fields = [['1', 'Customer', 'Lantern Home Goods', 0], ['2', 'From', 'North Port', 0], ['3', 'Container', 'HBLU 304719 3', 1]];
      return `
      <div class="lx lo lo-f">
        <div class="lo-paper">
          <div class="lo-paper__h"><b>Bill of lading</b></div>
          ${lines.map(([n, l, v]) => `<div class="lo-paper__l"><span class="lo-pin">${n}</span><span><small>${l}</small><b>${v}</b></span></div>`).join('')}
          <span class="lo-paper__rule"></span><span class="lo-paper__rule lo-paper__rule--s"></span>
        </div>
        <span class="lo-arrow">${I('sparkles', 14)}</span>
        <div class="ed-card lo-draft">
          <div class="ed-h">${I('file-check', 16)}<span><b>Draft booking</b></span></div>
          ${fields.map(([n, l, v, bad]) => `<div class="lo-fld${bad ? ' is-bad' : ''}"><span class="lo-pin">${n}</span><small>${l}</small><b>${v}</b>${bad ? I('triangle-alert', 14) : ''}</div>`).join('')}
          <div class="lo-warn">${I('circle-alert', 14)}<span><b>Check digit fails</b></span></div>
          <span class="lo-btns"><span class="rc-btn rc-btn--dark">Ask the shipper</span></span>
        </div>
      </div>`;
    },
    // How far AI goes for each task (draft, approval queue, act within limits) and the approval queue for what is outside the limits
    loLimits: () => {
      const I = window.FI.icon;
      const tasks = [['Replies', 1], ['Bookings', 2], ['Reminders', 3]];
      const lv = ['Draft', 'Approve', 'Act'];
      const q = [['tag', '8% discount', 'Limit 5%', 'AR', 'blue', ''], ['shield-check', 'Cover $60,000', 'Limit $25,000', 'DT', 'mint', ''], ['file-check', 'Customs entry', 'Licensed agent', 'MS', 'amber', '']];
      return `
      <div class="lx lo lo-f">
        <div class="ed-card lo-lv">
          <div class="ed-h">${I('sliders-horizontal', 16)}<span><b>How far AI goes</b></span></div>
          ${tasks.map(([t, n]) => `<div class="lo-lv__r"><span>${t}</span><span class="lo-seg">${lv.map((x, k) => `<i class="${k + 1 === n ? 'is-on' : ''}">${x}</i>`).join('')}</span></div>`).join('')}
        </div>
        <div class="ed-card lo-q">
          <div class="ed-h">${I('user-check', 16)}<span><b>Waiting for a person</b></span></div>
          ${q.map(([ic, t, d, ini, av, who]) => `<div class="lo-q__r"><span class="lo-ico">${I(ic, 14)}</span><span class="lo-t"><b>${t}</b><small>${d}</small></span><span class="lo-who"><span class="ui-avatar ui-avatar--${av}">${ini}</span></span></div>`).join('')}
        </div>
      </div>`;
    },
    // Dispatch and the driver app: today's route, a stop completed with no signal, and the sync that sends proof of delivery to billing
    loField: () => {
      const I = window.FI.icon;
      const stops = [['Kestrel Park', '', 1], ['Palmgrove Foods', '', 1], ['Ridgeway Parts', '', 1], ['Lantern Home Goods', 'Now · no signal', 2], ['Osprey Hardware', '', 0]];
      return `
      <div class="lx lo lo-f">
        <div class="ed-card lo-route">
          <div class="ed-h">${I('route', 16)}<span><b>Truck 12</b></span></div>
          <ol class="lo-stops">${stops.map(([t, d, st]) => `<li class="${st === 1 ? 'is-done' : st === 2 ? 'is-now' : ''}"><i></i><span><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span></li>`).join('')}</ol>
        </div>
        <div class="lo-phone">
          <div class="lo-phone__bar"><b>Stop 4 of 5</b><span class="ui-chip ui-chip--orange">${I('wifi-off', 11)}Offline</span></div>
          <div class="lo-pod">${['Photo', '86 cartons', 'Signed'].map(t => `<span>${I('circle-check', 14)}${t}</span>`).join('')}</div>
          <span class="lo-phone__btn">Complete</span>
        </div>
      </div>`;
    },
    // Billing and claims: the invoice drafted from the delivery (lines add up), reminders on schedule, and a damage claim with photos checked
    loBilling: () => {
      const I = window.FI.icon;
      const lines = [['Sea freight', '', '2,900'], ['Terminal handling', '', '360'], ['Delivery', '', '485']];
      return `
      <div class="lx lo lo-f">
        <div class="ed-card lo-inv">
          <div class="ed-h">${I('receipt', 16)}<span><b>Invoice INV-2291</b></span><span class="ui-chip ui-chip--blue">Due 5 Jan</span></div>
          <div class="lo-inv__grid">${lines.map(([t, q, a]) => `<span>${t}</span><small>${q}</small><b>${a}</b>`).join('')}
            <span class="lo-inv__tot">Total</span><small class="lo-inv__tot"></small><b class="lo-inv__tot">$3,745</b>
          </div>
          <div class="lo-rem">${[['Reminder', 'Day 7', 1], ['Reminder', 'Day 14', 0]].map(([t, d, on]) => `<span class="${on ? 'is-on' : ''}">${I('bell-ring', 12)}<b>${d}</b></span>`).join('')}</div>
        </div>
        <div class="lo-col lo-col--claim">
          <div class="ed-card lo-claim">
            <div class="ed-h">${I('package', 16)}<span><b>Damage claim</b></span></div>
            <div class="lo-shots lo-shots--photo">${[['damage-1', 1], ['damage-2', 1], ['ok', 0]].map(([f, d]) => `<span class="${d ? 'is-dmg' : ''}"><img src="assets/crm/logistics-crm-feat-${f}.jpg" alt="" loading="lazy"></span>`).join('')}</div>
            <p class="lo-ai">${I('sparkles', 12)}Damage in 2 of 3</p>
            <div class="lo-to"><span class="ui-avatar ui-avatar--mint">DT</span><span><b>Daniel decides</b></span></div>
          </div>
        </div>
      </div>`;
    },
    // Each company kept separate: a forwarder with two 3PL clients, each with its own switches and AI budget
    loCompanies: () => {
      const I = window.FI.icon;
      const co = [['building-2', 'Harbourline Freight', 'Your company', 62, ''], ['warehouse', 'Palmgrove Foods', '3PL client', 38, 'is-sub'], ['warehouse', 'Ridgeway Parts', '3PL client', 84, 'is-sub is-warn']];
      const sw = [['Warehouse', 1], ['Client portal', 1], ['Customs', 0]];
      return `
      <div class="lx lo lo-f">
        <div class="ed-card lo-co">
          <div class="ed-h">${I('layers', 16)}<span><b>Companies</b></span></div>
          ${co.map(([ic, t, d, pct, cls]) => `<div class="lo-co__r ${cls}"><span class="lo-ico">${I(ic, 14)}</span><span class="lo-t"><b>${t}</b><small>${d}</small></span><span class="lo-co__bar"><small>AI ${pct}%</small><span class="ui-bar"><i style="--w:${pct}%"></i></span></span></div>`).join('')}
        </div>
        <div class="lo-col">
          <div class="ed-card lo-sw">
            <div class="ed-h">${I('toggle-right', 16)}<span><b>Ridgeway Parts</b></span></div>
            ${sw.map(([t, on]) => `<div class="lo-sw__r"><span>${t}</span><i class="rc-tgl${on ? ' is-on' : ''}"><i></i></i></div>`).join('')}
          </div>
          <div class="ed-card lo-note">${I('lock', 14)}<span>Never trains shared models</span></div>
        </div>
      </div>`;
    },
    // AI minis: small jobs the built-in AI takes off the desk
    loMiniRates: () => {
      const I = window.FI.icon;
      return `
      <div class="lx lo lo-m">
        <span class="lo-m__card"><small>${I('file-text', 12)}Rate sheet · read</small>${[['North Port to Kestrel Park', '420'], ['North Port to Osprey Bay', '510']].map(([t, v]) => `<span class="lo-m__r"><span>${t}</span><b>$${v}</b></span>`).join('')}<i>Check and add to rates</i></span>
      </div>`;
    },
    loMiniAsk: () => {
      const I = window.FI.icon;
      return `
      <div class="lx lo lo-m">
        <span class="lo-m__ask">${I('sparkles', 12)}Which shipments are late this week?</span>
        <span class="lo-m__card"><b>3 shipments</b><small>From the late deliveries report</small><i>Open the list</i></span>
      </div>`;
    },
    loMiniLicence: () => {
      const I = window.FI.icon;
      return `
      <div class="lx lo lo-m">
        <span class="lo-m__card lo-m__id"><span class="lo-m__face">${I('id-card', 20)}</span><span><b>Ravi K.</b><small>Licence: heavy vehicle</small><small>Expires 14 Mar</small></span></span>
        <span class="lo-m__ask lo-m__ask--warn">${I('bell-ring', 12)}Reminder set for 14 Feb</span>
      </div>`;
    },
    loMiniSummary: () => {
      const I = window.FI.icon;
      return `
      <div class="lx lo lo-m">
        <span class="lo-m__card"><small>${I('sparkles', 12)}Before the call · Lantern Home Goods</small>${[['Open shipments', '2'], ['Unpaid invoices', '$3,745'], ['Last email', 'Asked about January rates']].map(([t, v]) => `<span class="lo-m__r"><span>${t}</span><b>${v}</b></span>`).join('')}</span>
      </div>`;
    },
    // MarketPulse (v4, 12/09, mp-): marketing and sales CRM for small teams in Australia and Malaysia. Names, prices and messages are invented examples.
    // MarketPulse: one inbox for every channel; a reply drafted in the customer's language waits for approval
    // MarketPulse journey cards (12/13): one small picture per stage, same lead (Harbour Interiors) all the way through
    // Defence CRM journey cards (12/13): what AI has prepared at each step, waiting for the person who signs it off
    dfStCapture: () => {
      return `
      <div class="dfst">
        <div class="dfst-h"><b>Bid decision</b><span class="dfst-tag">AI draft</span></div>
        <div class="dfst-meter"><span>Win likelihood</span><b>64%</b></div>
        <span class="dfst-bar"><i style="width:64%"></i></span>
        <div class="dfst-chips"><span>Past work</span><span>Incumbent</span><span>Teaming</span></div>
      </div>`;
    },
    dfStTender: () => {
      const I = window.FI.icon;
      const rows = [['R1', 'Security clearance', 'BM', 1], ['R2', 'Delivery schedule', 'TL', 1], ['R3', 'Spares support', 'OP', 1], ['R4', 'Training plan', '', 0]];
      return `
      <div class="dfst">
        <div class="dfst-h"><b>Requirements matrix</b><span class="dfst-tag">AI draft</span></div>
        <div class="dfst-rows">${rows.map(([id, t, o, ok]) => `<span class="dfst-row${ok ? '' : ' is-gap'}"><small>${id}</small><em>${t}</em>${o ? `<i>${o}</i>` : `<i class="is-open">?</i>`}${ok ? I('check', 12) : I('circle-alert', 12)}</span>`).join('')}</div>
      </div>`;
    },
    dfStContract: () => {
      const I = window.FI.icon;
      return `
      <div class="dfst">
        <div class="dfst-h"><b>Clauses</b><span class="dfst-tag">AI draft</span></div>
        <div class="dfst-rows">
          <span class="dfst-row"><em>Payment terms</em>${I('check', 12)}</span>
          <span class="dfst-row is-flag"><em>Liquidated damages</em><span class="dfst-flag">Risky</span></span>
          <span class="dfst-row"><em>First delivery</em><span class="dfst-date">${I('calendar-clock', 12)}14 Mar</span></span>
        </div>
      </div>`;
    },
    dfStExport: () => {
      const I = window.FI.icon;
      return `
      <div class="dfst">
        <div class="dfst-h"><b>Export check</b><span class="dfst-tag">AI draft</span></div>
        <div class="dfst-rows">
          <span class="dfst-row"><em>Parties screened</em>${I('check', 12)}</span>
          <span class="dfst-row is-wait"><em>Classification</em><span class="dfst-flag dfst-flag--wait">Suggested</span></span>
          <span class="dfst-row"><em>Licence</em><span class="dfst-date">Valid to 2027</span></span>
        </div>
      </div>`;
    },
    mpStCapture: () => {
      const I = window.FI.icon;
      return `
      <div class="mpst mpst--cap">
        <div class="mpst-src">${['mail', 'message-circle', 'instagram'].map(ic => `<span>${I(ic, 14)}</span>`).join('')}</div>
        <svg class="mpst-lines" viewBox="0 0 40 72" preserveAspectRatio="none"><path d="M0 12 C20 12 20 36 40 36 M0 36 H40 M0 60 C20 60 20 36 40 36"/></svg>
        <div class="mpst-card"><span class="mpst-av">HI</span><span><b>Harbour Interiors</b><small>3 messages · 1 record</small></span></div>
      </div>`;
    },
    mpStScore: () => {
      const I = window.FI.icon;
      return `
      <div class="mpst mpst--score">
        <div class="mpst-card"><span class="mpst-ring" style="--v:82"><b>82</b></span><span><b>Lead score</b><small>Hot · Malay</small></span></div>
        <span class="mpst-arrow">${I('arrow-down', 14)}</span>
        <div class="mpst-card mpst-card--owner"><span class="mpst-av mpst-av--b">DL</span><span><b>Daniel Lee</b><small>Owner · Kuala Lumpur</small></span></div>
      </div>`;
    },
    mpStFollow: () => {
      const I = window.FI.icon;
      return `
      <div class="mpst mpst--follow">
        <div class="mpst-bubble"><small>${I('sparkles', 12)}Draft reply</small><i></i><i></i><i class="is-short"></i></div>
        <div class="mpst-acts"><span class="mpst-btn">Approve</span><span class="mpst-btn mpst-btn--ghost">Edit</span></div>
      </div>`;
    },
    mpStQuote: () => {
      return `
      <div class="mpst mpst--quote">
        <div class="mpst-doc">
          <div class="mpst-doc__h"><b>Quote</b><small>Harbour Interiors</small></div>
          <div class="mpst-doc__row"><span>20 office chairs</span><span>A$11,280</span></div>
          <div class="mpst-doc__row"><span>GST 10%</span><span>A$1,128</span></div>
          <div class="mpst-doc__row mpst-doc__total"><span>Total</span><span>A$12,408</span></div>
        </div>
      </div>`;
    },
    mpStClose: () => {
      const I = window.FI.icon;
      const bars = [34, 46, 40, 58, 72];
      return `
      <div class="mpst mpst--close">
        <div class="mpst-chart">
          <div class="mpst-chart__h"><b>Forecast</b><span class="mpst-won">${I('check', 12)}Won</span></div>
          <div class="mpst-bars">${bars.map((h, i) => `<i style="height:${h}%"${i === bars.length - 1 ? ' class="is-now"' : ''}></i>`).join('')}</div>
        </div>
      </div>`;
    },
    mpInbox: () => {
      const I = window.FI.icon;
      const ch = [['inbox', 'All messages', 12, 1], ['mail', 'Email', 4], ['message-circle', 'WhatsApp', 5], ['message-square', 'SMS', 1], ['instagram', 'Instagram', 2]];
      return `
      <div class="lx mp">
        <div class="ed-card mp-ch">${ch.map(([ic, t, n, on]) => `<span class="${on ? 'is-on' : ''}">${I(ic, 14)}<b>${t}</b><small>${n}</small></span>`).join('')}</div>
        <div class="ed-card mp-conv">
          <div class="ed-h">${I('message-circle', 16)}<span><b>Nur Aisyah · Harbour Interiors</b><small>WhatsApp · Lead score 82</small></span><span class="ui-chip ui-chip--blue">Hot</span></div>
          <p class="mp-msg">Boleh saya dapatkan sebut harga untuk 20 kerusi pejabat?</p>
          <div class="mp-draft"><small>${I('sparkles', 12)}Draft reply in Malay<span class="ui-chip ui-chip--orange">Waiting for approval</span></small><p>Terima kasih, Aisyah. Kami akan hantar sebut harga untuk 20 kerusi hari ini.</p>
            <span class="mp-acts"><span class="rc-btn rc-btn--dark">Approve and send</span><span class="rc-btn">Edit</span></span></div>
        </div>
      </div>`;
    },
    // MarketPulse: pipeline columns with deals, and the quarter's forecast under them
    mpPipeline: () => {
      const I = window.FI.icon;
      const cols = [['New', [['Harbour Interiors', 'A$12.4k'], ['Coastline Dental', 'A$4.8k']]], ['Qualified', [['Kedai Rimba', 'RM18k']]], ['Proposal', [['Bayview Gym', 'A$9.2k'], ['Lotus Florist', 'RM6k']]], ['Won', [['Northshore Cafe', 'A$3.6k']]]];
      return `
      <div class="lx mp">
        <div class="ed-card mp-pipe">
          <div class="ed-h">${I('layers', 16)}<span><b>Sales pipeline</b><small>This quarter</small></span></div>
          <div class="mp-cols">${cols.map(([t, ds], i) => `<div class="mp-col${i === 3 ? ' is-won' : ''}"><small>${t} · ${ds.length}</small>${ds.map(([n, v]) => `<span><b>${n}</b><small>${v}</small></span>`).join('')}</div>`).join('')}</div>
        </div>
        <div class="ed-card mp-fc">
          <div class="mp-fc__h">${I('trending-up', 14)}<b>Forecast for the quarter</b></div>
          <div class="mp-fc__bar"><i style="--w:38%"></i><i style="--w:27%"></i></div>
          <div class="mp-fc__key"><span><i></i>Won</span><span><i></i>Likely</span><span><i></i>Gap to target</span></div>
        </div>
      </div>`;
    },
    // MarketPulse: each agent has its own limit; negotiation is locked to approval; the AI allowance has alerts
    mpAgents: () => {
      const I = window.FI.icon;
      const rows = [['target', 'Lead scoring and routing', 'Acts within limits', 3, 0], ['mail', 'Email replies', 'Approval queue', 2, 0], ['calendar', 'Meeting scheduler', 'Acts, then tells you', 3, 0], ['tag', 'Negotiation', 'Always needs approval', 1, 1]];
      return `
      <div class="lx mp">
        <div class="ed-card mp-ag">
          <div class="ed-h">${I('bot', 16)}<span><b>Agents</b><small>Set how far each one can go</small></span></div>
          ${rows.map(([ic, t, d, lv, lock]) => `<div class="mp-ag__row${lock ? ' is-lock' : ''}"><span class="mp-ag__ico">${I(ic, 14)}</span><span class="mp-ag__txt"><b>${t}</b><small>${d}</small></span><span class="mp-lv">${[1, 2, 3].map(k => `<i class="${k <= lv ? 'on' : ''}"></i>`).join('')}</span>${lock ? I('lock', 14) : ''}</div>`).join('')}
        </div>
        <div class="ed-card mp-budget"><span><b>AI allowance</b><small>A$67 of A$140 this month</small></span><span class="ui-bar"><i style="--w:48%"></i></span><small class="mp-budget__n">${I('bell-ring', 12)}Alert at 80%, stops at 100%</small></div>
      </div>`;
    },
    // MarketPulse: a quote from the price book with GST added, and the same reply in English, Malay or Chinese
    mpQuote: () => {
      const I = window.FI.icon;
      const lines = [['Office chair, mesh', '20 × A$289', 'A$5,780'], ['Delivery and assembly', '1', 'A$420']];
      return `
      <div class="lx mp">
        <div class="ed-card mp-q">
          <div class="ed-h">${I('receipt', 16)}<span><b>Quote Q-1042 · Harbour Interiors</b><small>Prepared from your price book</small></span><span class="ui-chip ui-chip--blue">Draft</span></div>
          <div class="mp-q__lines">${lines.map(([t, q, v]) => `<span><b>${t}</b><small>${q}</small><em>${v}</em></span>`).join('')}</div>
          <div class="mp-q__tot"><span><small>Subtotal</small><em>A$6,200</em></span><span><small>GST 10%</small><em>A$620</em></span><span class="is-total"><b>Total</b><em>A$6,820</em></span></div>
        </div>
        <div class="ed-card mp-lang">
          <div class="mp-lang__tabs"><span class="is-on">English</span><span>Malay</span><span>中文</span></div>
          <p>Thanks Aisyah, your quote for 20 chairs is attached.</p>
        </div>
      </div>`;
    },
    // MarketPulse industry card: a lead from any channel, scored and routed to a person
    mpRow: () => {
      const I = window.FI.icon;
      return `
      <div class="lx mp">
        <div class="ed-card mp-lead">
          <div class="ed-h">${I('target', 16)}<span><b>New lead · Harbour Interiors</b><small>From an Instagram message</small></span><span class="ui-chip ui-chip--blue">Score 82</span></div>
          <div class="mp-route">${[['message-circle', 'Captured'], ['target', 'Scored'], ['user', 'Routed to Daniel']].map(([ic, t], i) => `<span class="${i === 2 ? 'is-now' : ''}">${I(ic, 14)}${t}</span>`).join('')}</div>
        </div>
      </div>`;
    },
    // Defence CRM (v4, 12/09, df-): CRM for defence contractors. Programmes, parties and documents are invented examples.
    // Defence CRM: a compliance matrix drafted from a solicitation, each requirement linked to its source and an owner
    dfMatrix: () => {
      const I = window.FI.icon;
      const rows = [['3.2.1', 'Spares support for 10 years', 'Sustainment', 'ok'], ['3.4.6', 'Local industry participation plan', 'Offsets', 'ok'], ['4.1.2', 'Security plan for controlled data', 'Security', 'gap'], ['5.3', 'Delivery within 18 months', 'Programme', 'ok']];
      return `
      <div class="lx df">
        <div class="ed-card df-mx">
          <div class="ed-h">${I('list-checks', 16)}<span><b>Compliance matrix · Tender T-208</b><small>Drafted from the solicitation, for the capture team to check</small></span></div>
          <div class="df-mx__head"><span>Clause</span><span>Requirement</span><span>Owner</span><span>Status</span></div>
          ${rows.map(([c, t, o, st]) => `<div class="df-mx__row"><span class="df-ref">${c}</span><span>${t}</span><span>${o}</span>${st === 'ok' ? '<span class="ui-chip ui-chip--green">Answered</span>' : '<span class="ui-chip ui-chip--orange">Needs input</span>'}</div>`).join('')}
        </div>
      </div>`;
    },
    // Defence CRM: a new party is screened when it is saved; a possible match is held for the compliance officer
    dfScreen: () => {
      const I = window.FI.icon;
      return `
      <div class="lx df">
        <div class="ed-card df-scr">
          <div class="ed-h">${I('shield-check', 16)}<span><b>New account · Orion Marine Systems</b><small>Screened when it was saved</small></span><span class="ui-chip ui-chip--orange">Possible match</span></div>
          <div class="df-hit"><span><small>Saved as</small><b>Orion Marine Systems Ltd</b></span><span>${I('arrow-left-right', 14)}</span><span><small>Restricted list entry</small><b>Orion Maritime Systems</b></span></div>
          <div class="df-hold">${I('lock', 14)}<span><b>Quotes and shipments held</b><small>Until the compliance officer reviews the match</small></span><span class="rc-btn rc-btn--dark">Review</span></div>
        </div>
        <div class="ed-card df-cls">${I('sparkles', 14)}<span><b>Classification suggestions</b><small>Ranked for a person to confirm, never applied on their own</small></span></div>
      </div>`;
    },
    // Defence CRM: an asset's readiness and a maintenance job from the offline technician app
    dfSustain: () => {
      const I = window.FI.icon;
      const assets = [['Patrol vessel 3', 'Fully mission capable', 'green'], ['Radar unit R-14', 'Partly mission capable', 'orange'], ['Generator G-2', 'Not mission capable', 'red']];
      return `
      <div class="lx df">
        <div class="ed-card df-assets">
          <div class="ed-h">${I('gauge', 16)}<span><b>Fleet readiness</b><small>From maintenance records and reliability forecasts</small></span></div>
          ${assets.map(([t, s, k]) => `<div class="ci-con__row"><span class="ci-con__txt"><b>${t}</b></span><span class="ui-chip ui-chip--${k}">${s}</span></div>`).join('')}
        </div>
        <div class="ed-card df-job">
          <div class="df-job__h"><b>Job · Radar unit R-14</b><span class="ui-chip ui-chip--orange">${I('wifi-off', 11)}Offline</span></div>
          <small>Replace cooling fan, test and record</small>
          <span class="df-job__ok">${I('refresh-cw', 12)}Record syncs when back online</span>
        </div>
      </div>`;
    },
    // Defence CRM: the classification banner, and records above the user's clearance kept off the screen
    dfClear: () => {
      const I = window.FI.icon;
      const rows = [['Coastal radar upgrade', 'Programme A'], ['Training simulator support', 'Programme B'], ['Spares framework', 'Programme A']];
      return `
      <div class="lx df">
        <div class="ed-card df-list">
          <div class="df-band">${I('shield-check', 12)}Commercial in confidence · records above your clearance are not shown</div>
          <div class="ed-h"><span><b>Opportunities</b><small>Filtered by clearance, nationality and programme</small></span></div>
          ${rows.map(([t, pg]) => `<div class="ci-con__row"><span class="ci-con__txt"><b>${t}</b><small>${pg}</small></span><span class="ui-chip">Open</span></div>`).join('')}
          <div class="df-hidden">${I('eye-off', 14)}2 records hidden: outside your programmes</div>
        </div>
      </div>`;
    },
    // Defence CRM industry card
    dfRow: () => {
      const I = window.FI.icon;
      return `
      <div class="lx df">
        <div class="ed-card df-list df-list--row">
          <div class="df-band">${I('shield-check', 12)}Records above your clearance are not shown</div>
          <div class="ci-con__row"><span class="ci-con__txt"><b>Coastal radar upgrade</b><small>Programme A</small></span><span class="ui-chip ui-chip--green">Screened</span></div>
          <div class="df-hidden">${I('eye-off', 14)}2 records hidden</div>
        </div>
      </div>`;
    },
    /* ---------- Defence CRM v2 (12/09 refine): still feature graphics, dn- prefix, each centred in the stage (dn-f flex).
       Replaces the v1 df- stills (kept above for rollback; dfRow stays for the card). Companies, programmes, people, items and amounts are invented examples.
       Business side only (opportunities, tenders, contracts, parties, assets, people): no real agencies, primes, bases or weapons, no list or system names shown as connected. ---------- */
    // Capture: one opportunity with the win likelihood explained and the bid decision prepared for the capture manager
    dnCapture: () => {
      const I = window.FI.icon;
      const why = [['up', 'You hold the spares contract on this fleet'], ['down', 'Delivery 4 months tighter than usual']];
      const parties = [['Meridian Office', 'Buyer'], ['Halden Composites', 'Partner'], ['Tarn Electronics', 'Supplier']];
      return `
      <div class="lx dn dn-f">
        <div class="ed-card dn-opp">
          <div class="ed-h">${I('target', 16)}<span><b>Simulator support</b><small>Programme Larkspur</small></span><span class="ui-chip ui-chip--blue">Qualify</span></div>
          <div class="dn-win"><span class="dn-win__n"><b>64%</b><small>Win likelihood</small></span><span class="dn-win__bar"><span class="ui-bar"><i style="--w:64%"></i></span></span></div>
          ${why.map(([d, t]) => `<div class="dn-why is-${d}"><i>${I(d === 'up' ? 'trending-up' : 'triangle-alert', 12)}</i><span>${t}</span></div>`).join('')}
          <div class="dn-dec"><span class="ui-avatar ui-avatar--blue">AR</span><span class="dn-t"><b>Bid decision prepared</b></span><span class="rc-btn rc-btn--dark">Bid</span><span class="rc-btn">No bid</span></div>
        </div>
        <div class="ed-card dn-pty">
          <div class="ed-h">${I('shield-check', 16)}<span><b>Parties</b></span></div>
          ${parties.map(([t, r]) => `<div class="dn-row"><span class="dn-t"><b>${t}</b><small>${r}</small></span><span class="dn-ok">${I('circle-check', 12)}Clear</span></div>`).join('')}
        </div>
      </div>`;
    },
    // Tender: the solicitation's requirements read into a draft matrix, each line numbered back to its section, with owners and one gap
    dnTender: () => {
      const I = window.FI.icon;
      const lines = [['1', 'L.2', 'shall provide a 10-year spares plan'], ['2', 'L.4', 'shall name a local partner'], ['3', 'C.3', 'shall protect controlled data']];
      const rows = [['1', 'Spares support plan', 'LW', 'mint', 'Lim W.'], ['2', 'Local industry partner', 'AR', 'blue', 'Aisha R.'], ['3', 'Controlled data plan', '', '', '']];
      return `
      <div class="lx dn dn-f">
        <div class="dn-paper">
          <div class="dn-paper__h"><b>Solicitation</b><small>46 pages</small></div>
          ${lines.map(([n, s, t]) => `<div class="dn-paper__l"><span class="dn-pin">${n}</span><span><small>Section ${s}</small>The contractor ${t}.</span></div>`).join('')}
          <span class="dn-paper__rule"></span><span class="dn-paper__rule dn-paper__rule--s"></span>
        </div>
        <span class="dn-arrow">${I('sparkles', 14)}</span>
        <div class="ed-card dn-mx">
          <div class="ed-h">${I('list-checks', 16)}<span><b>Requirements matrix</b><small>Draft for the bid manager</small></span></div>
          ${rows.map(([n, t, ini, av, who]) => `<div class="dn-mx__r${ini ? '' : ' is-gap'}"><span class="dn-pin">${n}</span><span class="dn-t"><b>${t}</b></span>${ini ? `<span class="dn-who"><span class="ui-avatar ui-avatar--${av}">${ini}</span><small>${who}</small></span>` : `<span class="ui-chip ui-chip--orange">Needs an owner</span>`}</div>`).join('')}
          <div class="dn-foot">${I('circle-check', 12)}3 of 3 mapped · 2 owners</div>
        </div>
      </div>`;
    },
    // Contracts: clauses extracted with risk flags and due dates, terms kept encrypted, and an offset obligation that adds up
    dnContract: () => {
      const I = window.FI.icon;
      const cl = [['8.1', 'Payment within 30 days', 'Standard', 'green', ''], ['12.3', 'Liquidated damages, no cap', 'Risk', 'red', ''], ['14.2', 'Quarterly progress report', 'Due 31 Jan', 'blue', ''], ['15.1', 'Offset of US$3.0M', 'Obligation', 'orange', '']];
            return `
      <div class="lx dn dn-f">
        <div class="ed-card dn-con">
          <div class="ed-h">${I('scroll-text', 16)}<span><b>Contract C-4471</b><small>Spares framework</small></span><span class="ui-chip">${I('file-lock', 11)}Terms encrypted</span></div>
          ${cl.map(([n, t, s, k, d]) => `<div class="dn-cl"><span class="dn-ref">${n}</span><span class="dn-t"><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span><span class="ui-chip ui-chip--${k}">${s}</span></div>`).join('')}
        </div>
        <div class="ed-card dn-off">
          <div class="ed-h">${I('handshake', 16)}<span><b>Offset obligation</b><small>US$ millions</small></span></div>
          <div class="dn-off__r is-sum"><span>Credited so far</span><b>1.8</b></div>
          <div class="dn-off__r is-left"><span>Still to deliver</span><b>1.2</b></div>
          <span class="ui-bar"><i style="--w:60%"></i></span>
          <small class="dn-off__n">Due 30 Jun</small>
        </div>
      </div>`;
    },
    // Export control: a possible match held on save, ranked classification suggestions for a person to confirm, and a licence due for renewal
    dnExport: () => {
      const I = window.FI.icon;
      const sug = [['1', 'Dual-use · navigation', '71%', 1], ['2', 'Not listed · commercial', '22%', 0], ['3', 'Controlled · electronics', '7%', 0]];
      return `
      <div class="lx dn dn-f">
        <div class="ed-card dn-scr">
          <div class="ed-h">${I('search', 16)}<span><b>New account saved</b><small>Screened against your restricted-party lists</small></span><span class="ui-chip ui-chip--orange">Possible match</span></div>
          <div class="dn-hit"><span><small>Saved as</small><b>Orion Marine Systems Ltd</b></span><span><small>Close to a list entry</small><b>Orion Maritime Systems</b></span></div>
          <div class="dn-hold">${I('lock', 14)}<span class="dn-t"><b>Quotes and shipments held</b><small>Until a person reviews it</small></span><span class="rc-btn rc-btn--dark">Review</span></div>
          <div class="dn-lic">${I('file-check', 14)}<span class="dn-t"><b>Licence EL-2231</b><small>Expires in 58 days</small></span><span class="ui-chip ui-chip--blue">Tracked</span></div>
        </div>
        <div class="ed-card dn-cls">
          <div class="ed-h">${I('sparkles', 16)}<span><b>Ruggedised display unit</b><small>Classification suggestions</small></span></div>
          ${sug.map(([n, t, p, on]) => `<div class="dn-sug${on ? ' is-top' : ''}"><span class="dn-pin">${n}</span><span class="dn-t">${t}</span><b>${p}</b></div>`).join('')}
          <div class="dn-to"><span class="ui-avatar ui-avatar--mint">MS</span><span class="dn-t"><b>Mei S. confirms</b><small>Never applied on its own</small></span></div>
        </div>
      </div>`;
    },
    // Sustainment: readiness across four assets (2 + 1 + 1 = 4), a reliability forecast, and a job closed in the offline technician app
    dnField: () => {
      const I = window.FI.icon;
      const assets = [['Utility truck V-14', 'Ready', 'green'], ['Workshop crane C-1', 'Ready', 'green'], ['Radar unit R-14', 'Partly ready', 'orange'], ['Generator set G-2', 'Not ready', 'red']];
      return `
      <div class="lx dn dn-f">
        <div class="ed-card dn-ready">
          <div class="ed-h">${I('gauge', 16)}<span><b>Asset readiness</b><small>Depot North · from maintenance records</small></span></div>
          <div class="dn-ready__sum"><span class="is-g"><b>2</b><small>Ready</small></span><span class="is-o"><b>1</b><small>Partly</small></span><span class="is-r"><b>1</b><small>Not ready</small></span></div>
          ${assets.map(([t, s, k]) => `<div class="dn-row"><span class="dn-t"><b>${t}</b></span><span class="ui-chip ui-chip--${k}">${s}</span></div>`).join('')}
          <div class="dn-fc">${I('activity', 12)}<span>Forecast: R-14 likely to need work within 120 running hours</span></div>
        </div>
        <div class="dn-phone">
          <div class="dn-phone__bar"><b>Job 3 of 5</b><span class="ui-chip ui-chip--orange">${I('wifi-off', 11)}Offline</span></div>
          <small class="dn-phone__sub">Generator set G-2 · replace fuel filter</small>
          <div class="dn-steps">${['Isolate and tag', 'Filter replaced', 'Test run 20 min'].map(t => `<span>${I('circle-check', 14)}${t}</span>`).join('')}</div>
          <span class="dn-phone__btn">Sign and close job</span>
          <small class="dn-phone__sync">${I('refresh-cw', 11)}Syncs when back online</small>
        </div>
      </div>`;
    },
    // Need-to-know: the same opportunity list for two people, filtered by clearance and programme before it reaches the screen or the AI
    dnClear: () => {
      const I = window.FI.icon;
      const all = [['Simulator support', 'Larkspur', 1], ['Spares framework', 'Larkspur', 1], ['Training centre fit-out', 'Corrib', 0], ['Workshop tooling', 'Corrib', 0]];
      const view = (ini, av, who, sub, rows, hidden) => `
        <div class="ed-card dn-view">
          <div class="dn-band">${I('shield-check', 11)}Commercial in confidence</div>
          <div class="dn-user"><span class="ui-avatar ui-avatar--${av}">${ini}</span><span class="dn-t"><b>${who}</b><small>${sub}</small></span></div>
          ${rows.map(([t, p]) => `<div class="dn-row"><span class="dn-t"><b>${t}</b><small>Programme ${p}</small></span><span class="ui-chip">Open</span></div>`).join('')}
          ${hidden ? `<div class="dn-hid">${I('eye-off', 12)}${hidden} records not shown</div>` : ''}
        </div>`;
      return `
      <div class="lx dn dn-f dn-f--clear">
        <div class="dn-pair">
          ${view('AR', 'blue', 'Aisha R.', 'Larkspur and Corrib', all, 0)}
          ${view('DT', 'amber', 'Daniel T.', 'Corrib only', all.filter(r => !r[2]), 2)}
        </div>
        <div class="dn-log">${I('history', 12)}Filtered before any search · every prompt, source and approval logged</div>
      </div>`;
    },
    // Kinetic Recreation Cloud (v4, 12/09, kn-): CRM for courts, trails, parks and activity operators. Venues, names and numbers are invented examples.
    // Kinetic: courts at a glance, with the next arrivals and a waiver that needs renewing before check-in
    knCourts: () => {
      const I = window.FI.icon;
      const courts = [['Court 1', 'Padel', 'busy'], ['Court 2', 'Padel', 'busy'], ['Court 3', 'Tennis', 'free'], ['Court 4', 'Tennis', 'busy'], ['Court 5', 'Pickleball', 'free'], ['Court 6', 'Pickleball', 'hold']];
      return `
      <div class="lx kn">
        <div class="ed-card kn-courts">
          <div class="ed-h">${I('calendar-check', 16)}<span><b>Courts now</b><small>Riverside Park · Saturday 10:30</small></span></div>
          <div class="kn-grid">${courts.map(([c, s, st]) => `<span class="kn-court is-${st}"><b>${c}</b><small>${s}</small><i>${st === 'busy' ? 'In play' : st === 'free' ? 'Free' : 'Held'}</i></span>`).join('')}</div>
        </div>
        <div class="ed-card kn-arr">
          <div class="ed-h"><span><b>Arriving in 30 minutes</b></span></div>
          <div class="ci-con__row"><span class="ui-avatar ui-avatar--blue">JM</span><span class="ci-con__txt"><b>Jade M.</b><small>Court 3 · 11:00</small></span></div>
          <div class="ci-con__row"><span class="ui-avatar ui-avatar--amber">LP</span><span class="ci-con__txt"><b>Leo P.</b><small>Kayak hire · 11:00</small></span><span class="ui-chip ui-chip--orange">Waiver expired</span></div>
        </div>
      </div>`;
    },
    // Kinetic: the operations agent proposes a rain-out plan; staff approve it in one click
    knRain: () => {
      const I = window.FI.icon;
      return `
      <div class="lx kn">
        <div class="ed-card kn-rain">
          <div class="ed-h">${I('cloud-rain', 16)}<span><b>Rain expected from 2 pm</b><small>Operations agent · proposal</small></span><span class="ui-chip ui-chip--orange">Waiting for you</span></div>
          <ol class="kn-plan">${[['Move 3 outdoor tennis bookings to indoor courts', 'Courts 7 to 9 are free'], ['Pause the 2 pm kayak tour', 'Offer the 4 pm tour or a refund'], ['Tell everyone affected by WhatsApp', 'Only members who agreed to WhatsApp']].map(([t, d], i) => `<li><span class="ci-ladder__n">${i + 1}</span><span><b>${t}</b><small>${d}</small></span></li>`).join('')}</ol>
          <div class="kn-acts"><span class="rc-btn rc-btn--dark">Approve plan</span><span class="rc-btn">Edit</span></div>
        </div>
      </div>`;
    },
    // Kinetic: members find, book and pay on their phone
    knBook: () => {
      const I = window.FI.icon;
      return `
      <div class="lx kn">
        <div class="kn-phones">
          <div class="kn-phone"><small>1 · Find</small><b>Kayak hire</b>${['Single kayak', 'Double kayak', 'Paddleboard'].map((t, i) => `<span class="kn-opt${i === 0 ? ' is-on' : ''}">${t}</span>`).join('')}</div>
          <div class="kn-phone"><small>2 · Pick a time</small><b>Saturday</b><div class="kn-times">${['9:00', '11:00', '1:00', '4:00'].map((t, i) => `<span class="${i === 1 ? 'is-on' : i === 2 ? 'is-off' : ''}">${t}</span>`).join('')}</div></div>
          <div class="kn-phone"><small>3 · Pay</small><b>Single kayak · 11:00</b><span class="kn-line"><span>2 hours</span><b>$40.00</b></span><span class="kn-line"><span>Waiver</span><b class="kn-ok">${I('check', 11)}Signed</b></span><span class="kn-pay">Pay and book</span></div>
        </div>
      </div>`;
    },
    // Kinetic: each agent's autonomy level and the limits it works within
    knLimits: () => {
      const I = window.FI.icon;
      return `
      <div class="lx kn">
        <div class="ed-card kn-pol">
          <div class="ed-h">${I('shield-check', 16)}<span><b>Member support agent</b><small>Limits you set</small></span></div>
          <div class="rc-seg kn-lvl">${['Off', 'Observe', 'Draft', 'Approve first', 'Within limits'].map((t, i) => `<span class="${i === 4 ? 'is-on' : ''}">${t}</span>`).join('')}</div>
          <div class="kn-lims">${[['Refund cap', '$50 per booking'], ['Discount band', 'Up to 10%'], ['Price floor', 'Never below the listed rate']].map(([l, v]) => `<span><small>${l}</small><b>${v}</b></span>`).join('')}</div>
          <small class="kn-pol__foot">${I('file-check', 12)}Anything outside these limits goes to Approvals</small>
        </div>
      </div>`;
    },
    // Kinetic industry card
    knRow: () => {
      const courts = [['Court 1', 'busy'], ['Court 2', 'busy'], ['Court 3', 'free'], ['Court 4', 'hold']];
      return `
      <div class="lx kn">
        <div class="ed-card kn-courts kn-courts--row">
          <div class="kn-grid kn-grid--row">${courts.map(([c, st]) => `<span class="kn-court is-${st}"><b>${c}</b><i>${st === 'busy' ? 'In play' : st === 'free' ? 'Free' : 'Held'}</i></span>`).join('')}</div>
        </div>
      </div>`;
    },
    /* ---------- Kinetic v2 (12/09 refine): still feature graphics, kr- prefix, each centred in the stage (kr-f flex).
       Replaces the v1 kn- stills (kept above for rollback; knRow stays for the card). Recreation only: courts, trails, parks, tours and rentals.
       Venues, people and amounts are invented examples. No booking, payment or messaging platform shown as connected. ---------- */
    // Courts: an evening on five courts (leagues, ladders, coaching, open play), and an open play game filled by level
    krCourts: () => {
      const I = window.FI.icon;
      // [court, [[startHalfHour 0 = 4 pm, length in half hours, label, kind]]]
      const rows = [
        ['Padel 1', [[0, 3, 'Open play', 'g'], [4, 4, 'League', 'b']]],
        ['Padel 2', [[1, 3, 'Coaching', 'a'], [5, 3, 'Ladder', 'b']]],
        ['Tennis 1', [[0, 2, 'Member', 'n'], [3, 4, 'Junior league', 'b']]],
        ['Tennis 2', [[1, 2, 'Member', 'n'], [5, 3, 'Member', 'n']]],
        ['Pickleball', [[0, 2, 'Drop-in', 'g'], [4, 4, 'Open play', 'g']]]
      ];
      const hrs = ['4 pm', '5 pm', '6 pm', '7 pm'];
      const players = [['ML', 'blue', 'Mei L.', '3.2'], ['RR', 'amber', 'Ravi R.', '3.4'], ['TH', 'mint', 'Tom H.', '3.0']];
      return `
      <div class="lx kr kr-f">
        <div class="ed-card kr-cal">
          <div class="ed-h">${I('calendar-check', 16)}<span><b>Courts</b><small>Riverside Park · Saturday</small></span><span class="ui-chip">5 courts</span></div>
          <div class="kr-cal__g">
            <span class="kr-cal__hd"></span>${hrs.map((h, i) => `<span class="kr-cal__hr" style="grid-column:${i * 2 + 2} / span 2">${h}</span>`).join('')}
            ${rows.map(([c, its], r) => `<span class="kr-cal__c" style="grid-row:${r + 2}">${c}</span>${its.map(([s, l, t, k]) => `<span class="kr-cal__b is-${k}" style="grid-row:${r + 2};grid-column:${s + 2} / span ${l}">${t}</span>`).join('')}`).join('')}
          </div>
        </div>
        <div class="ed-card kr-open">
          <div class="ed-h">${I('users', 16)}<span><b>Open play · Pickleball</b><small>6 pm · level 3.0 to 3.5</small></span></div>
          ${players.map(([ini, av, n, lv]) => `<div class="kr-row"><span class="ui-avatar ui-avatar--${av}">${ini}</span><span class="kr-t"><b>${n}</b></span><span class="kr-lv">${lv}</span></div>`).join('')}
          <div class="kr-row kr-row--gap"><span class="kr-slot">${I('user-plus', 12)}</span><span class="kr-t"><b>1 place left</b><small>4 invites sent</small></span></div>
        </div>
      </div>`;
    },
    // Trails and parks: a drawn trail map with zone pins, and zone capacity for today (92 + 53 + 37 = 182 on the trails)
    krTrails: () => {
      const I = window.FI.icon;
      const zones = [['Zone A · Lakeside', 'Easy · 3 km', 92, 200, ''], ['Zone B · Ridge', 'Moderate · 7 km', 53, 60, 'near'], ['Zone C · Summit', 'Hard · 12 km', 37, 60, '']];
      return `
      <div class="lx kr kr-f">
        <div class="ed-card kr-map">
          <div class="ed-h">${I('trees', 16)}<span><b>Alder Ridge Trails</b><small>Sunrise 6:52 am · sunset 7:14 pm</small></span></div>
          <div class="kr-map__a">
            <svg viewBox="0 0 320 170" preserveAspectRatio="none" aria-hidden="true">
              <path class="kr-map__land" d="M8 30 C 70 6, 150 24, 210 10 S 300 18, 312 40 L 312 120 C 250 104, 190 128, 120 114 S 30 122, 8 132 Z" />
              <path class="kr-map__lake" d="M0 150 C 60 128, 120 146, 180 136 S 280 128, 320 142 L 320 170 L 0 170 Z" />
              <path class="kr-map__trail" d="M40 104 C 80 60, 120 52, 160 74 S 230 96, 272 48" />
              <path class="kr-map__spur" d="M180 82 C 190 96, 200 106, 214 112" />
            </svg>
            <span class="kr-pin kr-pin--v" style="left:17%;top:74%">${I('map-pin', 12)}Visitor centre</span>
            <span class="kr-pin" style="left:37%;top:35%"><i>A</i></span>
            <span class="kr-pin" style="left:56%;top:48%"><i>B</i></span>
            <span class="kr-pin" style="left:85%;top:28%"><i>C</i></span>
            <span class="kr-pin kr-pin--camp" style="left:70%;top:68%">${I('tent', 12)}Campsite · 18 of 24</span>
          </div>
        </div>
        <div class="ed-card kr-zones">
          <div class="ed-h">${I('signpost', 16)}<span><b>Zones today</b><small>182 on the trails now</small></span></div>
          ${zones.map(([t, s, n, cap, st]) => `<div class="kr-zone${st ? ' is-' + st : ''}"><span class="kr-zone__t"><b>${t}</b><small>${s}</small></span><span class="kr-zone__n">${n} / ${cap}</span><span class="ui-bar"><i style="--w:${Math.round(n / cap * 100)}%"></i></span></div>`).join('')}
          <div class="kr-note">${I('ticket', 12)}<span>Day permits stop at each zone's limit</span></div>
        </div>
      </div>`;
    },
    // Tours and rentals: a guided tour with its guide's qualification and a school group, and the rental fleet at the jetty
    krTours: () => {
      const I = window.FI.icon;
      const fleet = [['Single kayaks', 9, 12], ['Double kayaks', 4, 6], ['Paddleboards', 6, 10]];
      return `
      <div class="lx kr kr-f">
        <div class="ed-card kr-tour">
          <div class="ed-h">${I('waves', 16)}<span><b>Sunset kayak tour</b><small>Saturday 5:30 pm</small></span><span class="ui-chip ui-chip--blue">8 of 10 places</span></div>
          <div class="kr-places">${Array.from({ length: 10 }, (_, i) => `<i class="${i < 8 ? 'is-on' : ''}"></i>`).join('')}</div>
          <div class="kr-row"><span class="ui-avatar ui-avatar--mint">NK</span><span class="kr-t"><b>Nora K. · guide</b></span><span class="kr-ok">${I('badge-check', 12)}Valid</span></div>
          <div class="kr-row"><span class="kr-ico">${I('school', 14)}</span><span class="kr-t"><b>Year 6 group</b><small>18 of 24 waivers signed</small></span><span class="ui-chip ui-chip--orange">6 to go</span></div>
        </div>
        <div class="ed-card kr-fleet">
          <div class="ed-h">${I('bike', 16)}<span><b>Rentals out</b></span></div>
          ${fleet.map(([t, n, all]) => `<div class="kr-fl"><span class="kr-fl__t"><b>${t}</b><small>${n} of ${all} out</small></span><span class="kr-fl__d">${Array.from({ length: all }, (_, i) => `<i class="${i < n ? 'is-on' : ''}"></i>`).join('')}</span></div>`).join('')}
        </div>
      </div>`;
    },
    // Weather and closures: a safety rule fires first (it runs with AI off), then the operations agent proposes moves for staff to approve
    krWeather: () => {
      const I = window.FI.icon;
      const plan = [['Move 3 tennis bookings indoors', 'Indoor courts 7 to 9 are free'], ['Offer the 3 guided hikes in Zone A instead', 'Same time, or a full refund'], ['Tell everyone affected', 'On the channels each person chose']];
      return `
      <div class="lx kr kr-f">
        <div class="ed-card kr-rule">
          <div class="ed-h">${I('cloud-lightning', 16)}<span><b>Storm risk 72%</b><small>From 1:30 pm · your setting is 60%</small></span></div>
          <div class="kr-rule__b"><span class="ui-chip">${I('toggle-right', 11)}Safety rule · runs with AI off</span><b>Close the Falls loop from 1:30 pm</b><small>46 permit holders booked on it</small></div>
          <div class="kr-acts"><span class="rc-btn rc-btn--dark">Approve closure</span><span class="rc-btn">Change time</span></div>
          <small class="kr-foot">${I('user-check', 12)}Closing a trail always needs a person</small>
        </div>
        <span class="kr-arrow">${I('arrow-right', 14)}</span>
        <div class="ed-card kr-plan">
          <div class="ed-h">${I('sparkles', 16)}<span><b>Rain-out plan</b><small>Operations agent · proposal</small></span><span class="ui-chip ui-chip--orange">Waiting for you</span></div>
          ${plan.map(([t, d], i) => `<div class="kr-step"><span class="kr-n">${i + 1}</span><span class="kr-t"><b>${t}</b><small>${d}</small></span></div>`).join('')}
          <div class="kr-acts"><span class="rc-btn rc-btn--dark">Approve plan</span><span class="rc-btn">Edit</span></div>
        </div>
      </div>`;
    },
    // Members: pick a time, check out with a member rate split four ways (48 - 12 = 36, 36 / 4 = 9), and move a booking by message
    krBook: () => {
      const I = window.FI.icon;
      const times = [['5:00', ''], ['6:00', 'on'], ['7:00', ''], ['8:00', 'off']];
      return `
      <div class="lx kr kr-f">
        <div class="kr-ph">
          <small class="kr-ph__s">1 · Pick a time</small>
          <b>Padel court · 60 min</b><small>Sunday</small>
          <div class="kr-times">${times.map(([t, k]) => `<span class="${k ? 'is-' + k : ''}">${t} pm</span>`).join('')}</div>
          <span class="kr-pass">${I('ticket', 12)}<span class="kr-t"><b>Use a court pass</b></span></span>
          <span class="kr-ph__btn">Continue</span>
        </div>
        <div class="kr-ph">
          <small class="kr-ph__s">2 · Check out</small>
          <b>Padel 3 · Sunday 6:00 pm</b>
          <span class="kr-ln is-sum"><span>Member price</span><b>$36.00</b></span>
          <span class="kr-ln"><span>Split 4 ways</span><b>$9.00 each</b></span>
          <span class="kr-ln"><span>Your waiver</span><b class="kr-ok">${I('check', 11)}Signed</b></span>
          <span class="kr-ph__btn">Pay $9.00</span>
        </div>
        <div class="kr-ph kr-ph--chat">
          <small class="kr-ph__s">3 · Or by message</small>
          <span class="kr-msg is-in">Can we move Sunday's padel to 7 pm?</span>
          <span class="kr-msg is-out">Done: Padel 1 at 7:00 pm, same price. Waiver link sent to your guest.</span>
          <small class="kr-ph__tag">${I('sparkles', 11)}Booking agent</small>
        </div>
      </div>`;
    },
    // Agents and limits: each agent's level for one site, the limits it works within, and two requests above them waiting for a person
    krAgents: () => {
      const I = window.FI.icon;
      const ag = [['Booking', 'Within limits', 'green', 1], ['Member support', 'Approve first', 'blue', 1], ['Onboarding', 'Draft', 'blue', 1], ['Safety', 'Rules first', '', 1], ['Email', 'Off', '', 0]];
      const ap = [['Refund $85', 'Above the $50 refund cap'], ['Camp quote, 14% off', 'Above the 10% discount band']];
      return `
      <div class="lx kr kr-f">
        <div class="ed-card kr-ag">
          <div class="ed-h">${I('bot', 16)}<span><b>Agents</b><small>Riverside Park · this site only</small></span></div>
          ${ag.map(([n, l, k, on]) => `<div class="kr-row"><span class="kr-t"><b>${n}</b></span><span class="ui-chip${k ? ' ui-chip--' + k : ''}">${l}</span><span class="kr-sw${on ? ' is-on' : ''}"><i></i></span></div>`).join('')}
        </div>
        <div class="kr-side">
          <div class="ed-card kr-lim">
            <div class="ed-h">${I('shield-check', 16)}<span><b>Limits you set</b></span></div>
            <div class="kr-lim__g">${[['Refund cap', '$50'], ['Discount', 'Up to 10%'], ['Price floor', '$32 / hour']].map(([l, v]) => `<span><small>${l}</small><b>${v}</b></span>`).join('')}</div>
          </div>
          <div class="ed-card kr-ap">
            <div class="ed-h">${I('inbox', 16)}<span><b>Approvals</b></span><span class="ui-chip ui-chip--orange">2 waiting</span></div>
            ${ap.map(([t, d]) => `<div class="kr-row"><span class="kr-t"><b>${t}</b><small>${d}</small></span><span class="rc-btn">Review</span></div>`).join('')}
          </div>
        </div>
      </div>`;
    },
    /* ---------- Kinetic v3 (12/13): kz- prefix, one distinct object per feature (12/10 rule: not every graphic a stack of cards).
       Same content as the kr- stills (kept above for rollback): courts seen from above, a contour trail map, the rental jetty and a guide badge,
       a storm-risk chart with the rule and the plan, one phone with booking by message, and an agent level ladder with a refund over its cap.
       Venues, people and amounts are invented examples. ---------- */
    // Courts: Riverside Park from above at 6 pm, what each court is booked for, and the open play game filling by level
    kzCourts: () => {
      const I = window.FI.icon;
      const tennis = (x, y) => { const w = 220, h = 104, c = x + w / 2, a = 12, s = 59; return `<rect class="kz-ct__s" x="${x}" y="${y}" width="${w}" height="${h}" rx="3" /><path class="kz-ct__l" d="M${x} ${y}h${w}v${h}h${-w}z M${x} ${y + a}h${w} M${x} ${y + h - a}h${w} M${c - s} ${y + a}v${h - 2 * a} M${c + s} ${y + a}v${h - 2 * a} M${c - s} ${y + h / 2}h${2 * s}" stroke-width="2" /><path class="kz-ct__net" d="M${c} ${y - 4}v${h + 8}" stroke-width="3" stroke-linecap="round" />`; };
      const padel = (x, y) => { const w = 100, h = 165, m = y + h / 2, s = 57; return `<rect class="kz-ct__s kz-ct__s--p" x="${x}" y="${y}" width="${w}" height="${h}" rx="3" /><path class="kz-ct__l" d="M${x} ${m - s}h${w} M${x} ${m + s}h${w} M${x + w / 2} ${m - s}v${2 * s}" stroke-width="2" /><rect class="kz-ct__wall" x="${x}" y="${y}" width="${w}" height="${h}" rx="3" stroke-width="4" /><path class="kz-ct__net" d="M${x - 4} ${m}h${w + 8}" stroke-width="3" stroke-linecap="round" />`; };
      const pickle = (x, y) => { const w = 220, h = 70, c = x + w / 2, k = 35; return `<rect class="kz-ct__s kz-ct__s--k" x="${x}" y="${y}" width="${w}" height="${h}" rx="3" /><path class="kz-ct__l" d="M${x} ${y}h${w}v${h}h${-w}z M${c - k} ${y}v${h} M${c + k} ${y}v${h} M${x} ${y + h / 2}h${w / 2 - k} M${c + k} ${y + h / 2}h${w / 2 - k}" stroke-width="2" /><path class="kz-ct__net" d="M${c} ${y - 4}v${h + 8}" stroke-width="3" stroke-linecap="round" />`; };
      // [name, label x, label y, booking, kind]
      const lab = [['Tennis 1', 20, 20, 'Junior league', 'b'], ['Tennis 2', 20, 150, 'Member · from 6:30', 'n'], ['Padel 1', 268, 20, 'League', 'b'], ['Padel 2', 388, 20, 'Coaching till 6', 'a']];
      const ctr = [[130, 72], [130, 202], [318, 102], [438, 102]];
      return `
      <div class="lx kz kz-c">
        <div class="kz-head">${I('calendar-check', 16)}<b>Riverside Park</b><small>Saturday</small><span class="kz-scrub"><i>4 pm</i><i>5 pm</i><i class="is-on">6 pm</i><i>7 pm</i><i>8 pm</i></span></div>
        <div class="kz-plan">
          <svg viewBox="0 0 508 290" aria-hidden="true"><rect class="kz-plan__bg" x="0" y="0" width="508" height="290" rx="16" />${tennis(20, 20)}${tennis(20, 150)}${padel(268, 20)}${padel(388, 20)}${pickle(268, 200)}</svg>
          ${lab.map(([n, x, y], i) => `<small class="kz-ct__n" style="left:${x + 6}px;top:${y + 4}px">${n}</small>`).join('')}
          ${lab.map(([, , , t, k], i) => `<span class="kz-tag is-${k}" style="left:${ctr[i][0]}px;top:${ctr[i][1]}px">${t}</span>`).join('')}
          <small class="kz-ct__n" style="left:274px;top:204px">Pickleball</small>
          <span class="kz-open" style="left:378px;top:243px"><span class="kz-avs"><span class="ui-avatar ui-avatar--blue">ML</span><span class="ui-avatar ui-avatar--amber">RR</span><span class="ui-avatar ui-avatar--mint">TH</span><i>${I('user-plus', 11)}</i></span><span class="acy-t"><b>Open play · 1 place left</b><small>Level 3.0 to 3.5</small></span></span>
        </div>
      </div>`;
    },
    // Trails and parks: a contour map of Alder Ridge with three zone trails, each zone's count against its limit (92 + 53 + 37 = 182)
    kzTrails: () => {
      const I = window.FI.icon;
      return `
      <div class="lx kz kz-c">
        <div class="kz-map">
          <svg viewBox="0 0 540 320" aria-hidden="true">
            <rect class="kz-map__land" x="0" y="0" width="540" height="320" />
            <path class="kz-map__lake" d="M0 218 C 60 208, 130 228, 170 262 C 196 286, 200 320, 170 320 L 0 320 Z" />
            <path class="kz-map__ct" d="M440 22 C 506 24, 528 80, 506 124 C 484 166, 398 158, 376 112 C 356 70, 388 20, 440 22 Z M440 44 C 488 46, 500 82, 486 110 C 470 138, 410 132, 396 102 C 384 74, 406 42, 440 44 Z M440 62 C 470 64, 478 86, 468 102 C 456 118, 424 114, 416 96 C 410 80, 420 60, 440 62 Z M300 104 C 356 102, 376 150, 344 184 C 312 210, 248 196, 244 162 C 240 126, 266 106, 300 104 Z M300 126 C 334 126, 346 152, 328 170 C 308 186, 272 176, 268 156 C 266 138, 280 126, 300 126 Z M150 40 C 230 20, 320 30, 360 70 M120 90 C 170 70, 210 80, 236 110" stroke-width="1.2" />
                        <path class="kz-map__tr is-a" d="M40 194 C 96 186, 154 208, 204 246" stroke-width="4" stroke-linecap="round" />
            <path class="kz-map__tr is-b" d="M204 246 C 240 222, 252 190, 290 174 C 332 158, 360 168, 390 140" stroke-width="4" stroke-linecap="round" />
            <path class="kz-map__tr is-c" d="M390 140 C 408 122, 418 100, 438 76" stroke-width="4" stroke-linecap="round" />
            <path class="kz-map__peak" d="M438 62 L 448 78 H 428 Z" />
          </svg>
          <span class="kz-pin is-title" style="left:16px;top:16px">${I('trees', 16)}<span class="acy-t"><b>Alder Ridge Trails</b><small>182 on the trails now</small></span></span>
          <span class="kz-pin" style="left:16px;top:160px">${I('map-pin', 12)}Visitor centre</span>
          <span class="kz-pin" style="left:330px;top:232px">${I('tent', 12)}Campsite · 18 of 24</span>
          <span class="kz-zone is-a" style="left:60px;top:232px"><i>A</i><span class="acy-t"><b>Lakeside · 92 / 200</b><span class="ui-bar"><i style="--w:46%"></i></span></span></span>
          <span class="kz-zone is-b" style="left:250px;top:186px"><i>B</i><span class="acy-t"><b>Ridge · 53 / 60</b><span class="ui-bar"><i style="--w:88%"></i></span></span></span>
          <span class="kz-zone is-c" style="left:388px;top:156px"><i>C</i><span class="acy-t"><b>Summit · 37 / 60</b><span class="ui-bar"><i style="--w:62%"></i></span></span></span>
          <span class="kz-pin is-note" style="right:16px;bottom:16px">${I('ticket', 12)}Day permits stop at each zone's limit</span>
        </div>
      </div>`;
    },
    // Tours and rentals: the jetty from above with the fleet counted as it goes out, and the guide's badge for the sunset tour
    kzTours: () => {
      const I = window.FI.icon;
      const bays = [['Single kayaks', 9, 12, 's'], ['Double kayaks', 4, 6, 'd'], ['Paddleboards', 6, 10, 'p']];
      const boat = (k, out) => `<i class="kz-k kz-k--${k}${out ? ' is-out' : ''}">${k === 'p' ? '' : '<b></b>'}${k === 'd' ? '<b></b>' : ''}</i>`;
      return `
      <div class="lx kz kz-c kz-c--row">
        <div class="kz-jetty">
          <div class="kz-pier">${I('anchor', 14)}<b>Jetty rentals</b><small>Out boats show as empty berths</small></div>
          ${bays.map(([t, n, all, k]) => `<div class="kz-bay"><span class="acy-t"><b>${t}</b><small>${n} of ${all} out</small></span><span class="kz-boats">${Array.from({ length: all }, (_, i) => boat(k, i < n)).join('')}</span></div>`).join('')}
        </div>
        <div class="kz-badge">
          <i class="kz-badge__slot"></i>
          <span class="ui-avatar ui-avatar--mint">NK</span>
          <b>Nora K.</b><small>Guide · Sunset kayak tour</small>
          <span class="kz-ok">${I('badge-check', 12)}Qualification valid</span>
          <span class="kz-badge__ln"><span>Sat 5:30 pm</span><b>8 of 10 places</b></span>
          <span class="kz-badge__ln"><span>Year 6 group</span><b>18 of 24 waivers</b></span>
        </div>
      </div>`;
    },
    // Weather and closures: storm risk by the hour against the 60% setting; the safety rule runs with AI off, then the agent's plan waits for staff
    kzWeather: () => {
      const I = window.FI.icon;
      const hrs = [['9 am', 10], ['10', 15], ['11', 20], ['12 pm', 30], ['1', 52], ['2', 72], ['3', 78], ['4', 70], ['5', 45], ['6', 30]];
      return `
      <div class="lx kz kz-c">
        <div class="kz-wx">
          <div class="kz-head">${I('cloud-lightning', 16)}<b>Storm risk</b><small>Saturday · Alder Ridge</small><span class="ui-chip ui-chip--orange">72% from 1:30 pm</span></div>
          <div class="kz-chart">
            <span class="kz-chart__th"><small>Your setting 60%</small></span>
            ${hrs.map(([h, v]) => `<span class="kz-chart__c"><i class="${v >= 60 ? 'is-hi' : ''}" style="height:${v}%"></i><small>${h}</small></span>`).join('')}
          </div>
          <div class="kz-wx__row"><span class="ui-chip">${I('toggle-right', 11)}Safety rule · runs with AI off</span><span class="acy-t"><b>Close the Falls loop from 1:30 pm</b><small>46 permit holders booked on it</small></span><span class="rc-btn rc-btn--dark">Approve closure</span></div>
          <div class="kz-wx__row"><span class="ui-chip ui-chip--orange">${I('sparkles', 11)}Rain-out plan</span><span class="acy-t"><b>3 bookings indoors, hikes moved to Zone A</b><small>Messages on the channels each person chose</small></span><span class="rc-btn rc-btn--dark">Approve plan</span></div>
          <small class="kz-foot">${I('user-check', 12)}Closing a trail always needs a person</small>
        </div>
      </div>`;
    },
    // Members: one phone with the booking (member rate split four ways, 36 / 4 = 9, waiver signed) and a booking moved by message
    kzBook: () => {
      const I = window.FI.icon;
      const times = [['5:00', ''], ['6:00', 'on'], ['7:00', ''], ['8:00', 'off']];
      return `
      <div class="lx kz kz-c kz-c--row">
        <div class="kz-phone">
          <small class="kz-phone__s">Riverside Park</small>
          <b class="kz-phone__h">Padel 3 · Sunday</b>
          <div class="kz-times">${times.map(([t, k]) => `<span class="${k ? 'is-' + k : ''}">${t} pm</span>`).join('')}</div>
          <span class="kz-ln"><span>Member price</span><b>$36.00</b></span>
          <span class="kz-ln"><span class="kz-avs"><span class="ui-avatar ui-avatar--blue">YO</span><span class="ui-avatar ui-avatar--amber">JS</span><span class="ui-avatar ui-avatar--mint">AL</span><span class="ui-avatar ui-avatar--rose">PK</span></span><b>$9.00 each</b></span>
          <span class="kz-ln"><span>Your waiver</span><b class="kz-ok">${I('check', 11)}Signed</b></span>
          <span class="kz-pass">${I('ticket', 12)}Pay with a court pass</span>
          <span class="kz-phone__btn">Pay $9.00</span>
        </div>
        <div class="kz-chat">
          <small class="kz-chat__h">${I('message-circle', 12)}Or change it by message</small>
          <span class="kz-msg is-in">Can we move Sunday's padel to 7 pm?</span>
          <span class="kz-msg is-out">Done: Padel 1 at 7:00 pm, same price. Waiver link sent to your guest.</span>
          <small class="kz-chat__tag">${I('sparkles', 11)}Booking agent</small>
        </div>
      </div>`;
    },
    // Agents and limits: each agent's level on one ladder for one site, and a refund that goes past its cap waiting in Approvals
    kzAgents: () => {
      const I = window.FI.icon;
      const lv = ['Off', 'Observe', 'Draft', 'Approve first', 'Within limits'];
      const ag = [['Booking', 4], ['Member support', 3], ['Onboarding', 2], ['Safety', 1], ['Email', 0]];
      return `
      <div class="lx kz kz-c">
        <div class="kz-ag">
          <div class="kz-head">${I('bot', 16)}<b>Agents</b><small>Riverside Park · this site only</small></div>
          <div class="kz-lad">
            <span></span>${lv.map(l => `<small class="kz-lad__h">${l}</small>`).join('')}
            ${ag.map(([n, k]) => `<b class="kz-lad__n">${n}${n === 'Safety' ? '<small>Rules run first</small>' : ''}</b>${lv.map((_, i) => `<span class="kz-lad__c${i < k ? ' is-fill' : ''}${i === k ? ' is-on' : ''}${i === 0 ? ' is-first' : ''}"><em></em><i></i></span>`).join('')}`).join('')}
          </div>
          <div class="kz-cap">
            <span class="acy-t"><b>Refund $85</b><small>Cap $50</small></span>
            <span class="kz-meter"><i class="kz-meter__ok"></i><i class="kz-meter__over"></i><em></em></span>
            <span class="acy-arrow">${I('arrow-right', 14)}</span>
            <span class="kz-appr">${I('inbox', 14)}<b>Approvals</b><span class="ui-chip ui-chip--orange">2 waiting</span></span>
          </div>
          <div class="kz-lims">${[['Discount', 'Up to 10%'], ['Price floor', '$32 / hour'], ['Refund cap', '$50']].map(([l, v]) => `<span><small>${l}</small><b>${v}</b></span>`).join('')}</div>
        </div>
      </div>`;
    },
    // Well-being & Fitness CRM (v4, 12/09, wf-): CRM for gyms, personal trainers and studios. Gym, members and numbers are invented examples.
    // Fitness CRM: the retention agent drafts a check-in for a member who is fading; staff can edit, and the edit is checked again
    wfApprove: () => {
      const I = window.FI.icon;
      return `
      <div class="lx wf">
        <div class="ed-card wf-appr">
          <div class="ed-h"><span class="ui-avatar ui-avatar--mint">SK</span><span><b>Sam K. · member for 2 years</b><small>No visit in 18 days, usually 3 a week</small></span><span class="ui-chip ui-chip--orange">At risk</span></div>
          <div class="wf-draft"><small>${I('sparkles', 12)}Member retention agent · draft by WhatsApp</small><p>Hi Sam, we have missed you at the 6 am class. Want us to save you a spot on Thursday?</p></div>
          <div class="wf-foot"><span class="rc-btn rc-btn--dark">Approve</span><span class="rc-btn">Edit</span><span class="rc-btn">Dismiss</span><small>${I('shield-check', 12)}Your edits are checked again before sending</small></div>
        </div>
      </div>`;
    },
    // Fitness CRM: today's classes with capacity, waitlist and late-cancel rule, and the self check-in kiosk
    wfClasses: () => {
      const I = window.FI.icon;
      const cls = [['6:00 am', 'Strength', 20, 20, 3], ['9:30 am', 'Pilates', 12, 9, 0], ['12:15 pm', 'Spin', 18, 14, 0], ['6:00 pm', 'HIIT', 24, 24, 5]];
      return `
      <div class="lx wf">
        <div class="ed-card wf-cls">
          <div class="ed-h">${I('calendar-check', 16)}<span><b>Today's classes</b><small>Late cancel under 4 hours: fee applies</small></span></div>
          ${cls.map(([t, n, cap, b, wl]) => `<div class="wf-cls__row"><span class="wf-cls__t">${t}</span><b>${n}</b><span class="wf-cls__bar"><span class="ui-bar"><i style="--w:${Math.round(b / cap * 100)}%"></i></span><small>${b} of ${cap}${wl ? ` · ${wl} waiting` : ''}</small></span></div>`).join('')}
        </div>
        <div class="ed-card wf-kiosk">${I('qr-code', 26)}<span><b>Check in</b><small>Scan your member code</small></span></div>
      </div>`;
    },
    // Fitness CRM: the member app in the gym's own brand: next class, membership and booking
    wfApp: () => {
      const I = window.FI.icon;
      return `
      <div class="lx wf">
        <div class="wf-phone">
          <div class="wf-phone__brand"><span class="wf-logo">N</span><b>Northside Strength</b></div>
          <div class="wf-next"><small>Your next class</small><b>Pilates · Thu 9:30 am</b><span>${I('check', 11)}Booked</span></div>
          ${[['Book a class', 'calendar-check'], ['Membership', 'credit-card'], ['My details', 'users']].map(([t, ic]) => `<span class="wf-menu">${I(ic, 14)}${t}</span>`).join('')}
        </div>
        <div class="ed-card wf-tag">${I('palette', 14)}<span><b>Your logo and colours</b><small>On the member app and your own web address</small></span></div>
      </div>`;
    },
    // Fitness CRM: health notes visible only to permitted coaches; agents see a flag, and medical advice is caught before sending
    wfHealth: () => {
      const I = window.FI.icon;
      return `
      <div class="lx wf">
        <div class="ed-card wf-hn">
          <div class="ed-h">${I('heart-pulse', 16)}<span><b>Health notes · Priya D.</b><small>Coaches with permission only</small></span><span class="ui-chip">${I('lock', 11)}Private</span></div>
          <div class="wf-hn__note"><i></i><i></i><i style="width:60%"></i></div>
          <div class="wf-flag">${I('eye-off', 14)}<span><b>What the AI sees</b><small>“Health flag: check with a coach before suggesting classes”</small></span></div>
        </div>
        <div class="ed-card wf-block">${I('shield-check', 14)}<span><b>Medical advice held</b><small>A draft reply about an injury went to a coach instead</small></span></div>
      </div>`;
    },
    // Fitness CRM industry card
    wfRow: () => {
      const I = window.FI.icon;
      return `
      <div class="lx wf">
        <div class="ed-card wf-appr wf-appr--row">
          <div class="ed-h"><span class="ui-avatar ui-avatar--mint">SK</span><span><b>Sam K.</b><small>No visit in 18 days</small></span><span class="ui-chip ui-chip--orange">At risk</span></div>
          <div class="wf-draft"><small>${I('sparkles', 12)}Check-in drafted for approval</small></div>
        </div>
      </div>`;
    },
    /* ---------- Well-being & Fitness CRM v2 (12/09 refine): still feature graphics, gy- prefix, each centred in the stage (gy-f flex).
       Replaces the v1 wf- stills (kept above for rollback; wfRow stays for the card). Gyms, personal trainers, class studios and wellness only:
       no courts, trails or tours (that is Kinetic). Studio, members, coaches and amounts are invented examples. No payment, messaging,
       booking or wearable platform shown as connected. No health outcomes or medical claims. ---------- */
    // Members at risk: the nightly risk list with its reasons, and one check-in draft a person can edit, approve or dismiss
    gyRisk: () => {
      const I = window.FI.icon;
      const ms = [['LW', 'mint', 'Lena W.', 'No visit in 19 days', 'High', 'orange'], ['BO', 'blue', 'Ben O.', 'No visit in 16 days', 'High', 'orange'], ['AP', 'amber', 'Ana P.', 'Down to 1 visit a week', 'Medium', '']];
      return `
      <div class="lx gy gy-f">
        <div class="ed-card gy-list">
          <div class="ed-h">${I('trending-down', 16)}<span><b>Members to check in with</b></span></div>
          ${ms.map(([ini, av, n, d, r, k]) => `<div class="gy-row"><span class="ui-avatar ui-avatar--${av}">${ini}</span><span class="gy-t"><b>${n}</b><small>${d}</small></span><span class="ui-chip${k ? ' ui-chip--' + k : ''}">${r}</span></div>`).join('')}
        </div>
        <div class="ed-card gy-appr">
          <div class="ed-h">${I('sparkles', 16)}<span><b>Check-in for Lena W.</b><small>Draft</small></span></div>
          <p class="gy-draft">Hi Lena, we have missed you at Tuesday Spin. There is a spot this Thursday at 6:00 pm. Want us to save it for you?</p>
          <div class="gy-meta"><span>${I('mail', 12)}By email, as she chose</span></div>
          <div class="gy-acts"><span class="rc-btn rc-btn--dark">Approve</span><span class="rc-btn">Edit</span></div>
        </div>
      </div>`;
    },
    // Classes: one week of classes with how full each is, and a full class where a late cancel frees a place for the waitlist
    gySched: () => {
      const I = window.FI.icon;
      // [day, [[time, class, booked, capacity]]]
      const wk = [
        ['Mon', [['6:00', 'HIIT', 18, 20], ['9:30', 'Reformer', 10, 12], ['6:00', 'Strength', 14, 16]]],
        ['Tue', [['6:00', 'Spin', 11, 22], ['12:15', 'Mobility', 6, 16], ['6:00', 'Reformer', 12, 12]]],
        ['Wed', [['6:00', 'HIIT', 20, 20], ['9:30', 'Yoga', 7, 18], ['7:00', 'Boxing', 9, 16]]],
        ['Thu', [['6:00', 'Spin', 15, 22], ['12:15', 'Mobility', 8, 16], ['6:00', 'Reformer', 12, 12]]]
      ];
      const wl = [['1', 'Mia T.', 'Place offered at 2:31 pm', 'green', 'Offered'], ['2', 'Joel F.', 'Next if Mia says no', '', 'Waiting'], ['3', 'Ana P.', '', '', 'Waiting']];
      return `
      <div class="lx gy gy-f">
        <div class="ed-card gy-week">
          <div class="ed-h">${I('calendar-check', 16)}<span><b>This week</b><small>Cobalt Reed Studio</small></span></div>
          <div class="gy-week__g">${wk.map(([d, cs]) => `<div class="gy-day"><small class="gy-day__d">${d}</small>${cs.map(([t, n, b, c]) => `<span class="gy-cls${b >= c ? ' is-full' : ''}"><small>${t}</small><b>${n}</b></span>`).join('')}</div>`).join('')}</div>
        </div>
        <div class="ed-card gy-full">
          <div class="ed-h">${I('list-ordered', 16)}<span><b>Reformer · Thu 6:00 pm</b><small>12 of 12 · 3 on the waitlist</small></span></div>
          <div class="gy-late">${I('timer', 14)}<span class="gy-t"><b>Kai R. cancelled at 2:30 pm</b><small>Under 4 hours: $10 fee</small></span></div>
          ${wl.map(([n, nm, d, k, st]) => `<div class="gy-row"><span class="gy-n${k ? ' is-on' : ''}">${n}</span><span class="gy-t"><b>${nm}</b>${d ? `<small>${d}</small>` : ''}</span><span class="ui-chip${k ? ' ui-chip--' + k : ''}">${st}</span></div>`).join('')}
        </div>
      </div>`;
    },
    // Front desk: the self check-in kiosk at the door, and a front desk sale (180.00 + 3.50 + 2.00 = 185.50)
    gyDesk: () => {
      const I = window.FI.icon;
      const ins = [['6:02 am', 'Lena W.', 'HIIT'], ['6:01 am', 'Tom H.', 'HIIT'], ['5:58 am', 'Priya D.', 'Open gym']];
      const sale = [['10-class pass', '$180.00'], ['Water', '$3.50'], ['Towel hire', '$2.00']];
      return `
      <div class="lx gy gy-f">
        <div class="gy-kiosk">
          <span class="gy-logo">C</span>
          <b>Welcome to Cobalt Reed</b>
          <small>Enter your member code</small>
          <div class="gy-code">${['C', 'R', '4', '8', '', ''].map(c => `<span class="${c ? 'is-on' : ''}">${c}</span>`).join('')}</div>
          <div class="gy-keys">${['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(k => `<span>${k}</span>`).join('')}</div>
        </div>
        <div class="gy-side">
          <div class="ed-card">
            <div class="ed-h">${I('qr-code', 16)}<span><b>Checked in</b><small>Front door kiosk</small></span></div>
            ${ins.map(([t, n, c]) => `<div class="gy-row"><span class="gy-time">${t}</span><span class="gy-t"><b>${n}</b></span><span class="gy-tag">${c}</span></div>`).join('')}
          </div>
          <div class="ed-card">
            <div class="ed-h">${I('receipt', 16)}<span><b>Front desk sale</b><small>Tom H.</small></span></div>
            ${sale.map(([t, v]) => `<span class="gy-ln"><span>${t}</span><b>${v}</b></span>`).join('')}
            <span class="gy-ln is-sum"><span>Total</span><b>$185.50</b></span>
          </div>
        </div>
      </div>`;
    },
    // Member app: home with the next class, picks and check-in code, in the studio's own colours (Figma 457:52762, 12/14: one phone; the booking phone was removed)
    gyApp: () => {
      const I = window.FI.icon;
      const cls = [['6:00', 'HIIT', '6 places', 'Book'], ['9:30', 'Reformer', '2 places', 'Book'], ['6:00', 'Strength', 'Full', 'Waitlist']];
      return `
      <div class="lx gy gy-f">
        <div class="gy-ph">
          <span class="gy-ph__brand"><span class="gy-logo">C</span><b>Cobalt Reed</b></span>
          <b>Hi Priya</b>
          <div class="gy-next"><small>Next up</small><b>Yoga · Wed 9:30 am</b></div>
          <small class="gy-ph__s">Picked for you</small>
          ${[['9:30', 'Reformer'], ['8:00', 'Spin']].map(([t, n]) => `<div class="gy-slot"><span class="gy-time">${t}</span><span class="gy-t"><b>${n}</b></span><span class="gy-btn">Book</span></div>`).join('')}
          <div class="gy-ph__code"><small>Your check-in code</small><b>CR48 K2</b></div>
        </div>
        <div class="ed-card gy-brand">
          <div class="ed-h">${I('palette', 16)}<span><b>Your brand</b></span></div>
          <div class="gy-sw"><i class="is-pick"></i><span class="gy-t"><b>Your colour</b></span></div>
          <div class="gy-sw"><i class="is-use"></i><span class="gy-t"><b>Buttons</b></span></div>
          <small class="gy-foot">${I('globe', 12)}On your own web address</small>
        </div>
      </div>`;
    },
    // Health notes: intake answers with health details kept apart, who can see them, and a reply that reads as medical advice held for a coach
    gyHealth: () => {
      const I = window.FI.icon;
      const who = [['Coaches', 'Full note', 'green'], ['Front desk', 'Hidden', ''], ['AI agents', 'A flag only', 'blue']];
      return `
      <div class="lx gy gy-f">
        <div class="ed-card gy-intake">
          <div class="ed-h">${I('clipboard-list', 16)}<span><b>Intake · Priya D.</b></span></div>
          <div class="gy-qa"><small>Goal</small><b>Two classes a week</b></div>
          <div class="gy-qa"><small>Health details</small><b class="gy-lock">${I('lock', 12)}Kept apart from the record</b></div>
          ${who.map(([t, v, k]) => `<div class="gy-row"><span class="gy-t"><b>${t}</b></span><span class="ui-chip${k ? ' ui-chip--' + k : ''}">${v}</span></div>`).join('')}
        </div>
        <div class="ed-card gy-held">
          <div class="ed-h">${I('message-circle', 16)}<span><b>Member message</b><small>Ben O. · 7:40 pm</small></span></div>
          <p class="gy-msg">My knee hurts. Should I still come to HIIT?</p>
          <div class="gy-hold">${I('shield-alert', 14)}<span class="gy-t"><b>Draft reply held</b><small>Reads as medical advice</small></span></div>
          <div class="gy-row"><span class="ui-avatar ui-avatar--blue">TR</span><span class="gy-t"><b>Sent to Coach Tom R.</b></span><span class="rc-btn">Open</span></div>
        </div>
      </div>`;
    },
    // Agents and switches: each agent on or off for one location with how far it may go, and the limits every agent shares
    gyAgents: () => {
      const I = window.FI.icon;
      const ag = [['Lead generation', 2, 1], ['Churn prediction', 0, 1], ['Member retention', 1, 1], ['Class recommendation', 2, 1], ['Voice', -1, 0]];
      const lv = ['Insight', 'Draft', 'Act'];
      return `
      <div class="lx gy gy-f">
        <div class="ed-card gy-ag">
          <div class="ed-h">${I('bot', 16)}<span><b>AI agents</b><small>Docklands</small></span></div>
          ${ag.map(([n, l, on]) => `<div class="gy-row"><span class="gy-t"><b>${n}</b></span><span class="gy-seg${on ? '' : ' is-off'}">${lv.map((x, i) => `<i class="${i === l ? 'is-on' : ''}">${x}</i>`).join('')}</span><span class="gy-tog${on ? ' is-on' : ''}"><i></i></span></div>`).join('')}
        </div>
        <div class="gy-side">
          <div class="ed-card gy-lim">
            <div class="ed-h">${I('shield-check', 16)}<span><b>Shared limits</b></span></div>
            <div class="gy-lim__g">${[['moon', 'Quiet hours', '8 pm to 7 am'], ['users', 'Contacts', '2 a week']].map(([ic, l, v]) => `<span>${I(ic, 12)}<small>${l}</small><b>${v}</b></span>`).join('')}</div>
          </div>
          <div class="ed-card gy-bud">
            <div class="ed-h">${I('gauge', 16)}<span><b>AI budget this month</b><small>$118 of $150</small></span></div>
            <span class="ui-bar"><i style="--w:79%"></i></span>
          </div>
        </div>
      </div>`;
    },
    // SoloPilot (v4, 12/09, so-): a sales and marketing team for one-person businesses. Business, leads and amounts are invented examples.
    // SoloPilot v2 (12/09 refine): each feature its own composition, centred in the stage (so-f flex). No platform or tool names.
    // SoloPilot: the 8:00 am batch, three previews in a row, checked against the owner's voice and rules files
    soBatch: () => {
      const I = window.FI.icon;
      const tiles = [['pen-line', 'Post', 'Three signs a quote is missing something'], ['image', 'Post', 'Before and after: a kitchen in five days'], ['video', 'Short video', '30 seconds on choosing a benchtop']];
      return `
      <div class="lx so so-f">
        <div class="ed-card so-batch">
          <div class="so-card__h"><span class="so-app">${I('sparkles', 12)}</span><span><b>Today's batch · 8:00 am</b><small>2 posts and 1 short video, in your voice</small></span><span class="ui-chip ui-chip--orange">Waiting for you</span></div>
          <div class="so-tiles">${tiles.map(([ic, k, t], i) => `<span class="so-tile"><span class="so-tile__img so-tile__img--${i + 1}">${I(ic === 'video' ? 'play' : ic, i === 2 ? 16 : 18)}</span><small>${k}</small><b>${t}</b></span>`).join('')}</div>
          <div class="so-ok"><span>${I('check', 12)}Matches your voice file</span><span>${I('check', 12)}Passes your rules file</span></div>
          <div class="so-acts"><span class="rc-btn rc-btn--dark">Approve all</span><span class="rc-btn">Edit</span><span class="rc-btn">Reject</span><small class="so-acts__note">${I('clock', 12)}Reminder at 10:00 am if not answered</small></div>
        </div>
      </div>`;
    },
    // SoloPilot: a new lead scored 0 to 100 against the offer file; the score decides the route (log, nurture, booking link, ping the owner)
    soLead: () => {
      const I = window.FI.icon;
      const bands = [['Log only', 30], ['Nurture', 30], ['Booking link', 25, 1], ['Ping you', 15]];
      const steps = [['message-square', 'Text reply sent', 'Booking link · 2:16 pm'], ['calendar-check', 'Call booked', 'Thu 10:00 am'], ['bell-ring', 'Reminder by text', 'Wed 6:00 pm']];
      return `
      <div class="lx so so-f so-f--col">
        <div class="ed-card so-score">
          <div class="so-card__h"><span class="so-ring" style="--v:82"><b>82</b></span><span><b>Chris W. · kitchen renovation</b><small>Missed call at 2:14 pm, scored against your offer file</small></span></div>
          <div class="so-bands">${bands.map(([t, w, on]) => `<span class="so-band${on ? ' is-on' : ''}" style="--w:${w}"><i></i><small>${t}</small></span>`).join('')}<span class="so-pin" style="--x:82"></span></div>
          <div class="so-scale"><small>0</small><small>30</small><small>60</small><small>85</small><small>100</small></div>
        </div>
        <div class="so-steps">${steps.map(([ic, t, d], i) => `${i ? `<span class="so-steps__arr">${I('arrow-right', 14)}</span>` : ''}<span class="ed-card so-step"><span class="rc-ico">${I(ic, 13)}</span><span><b>${t}</b><small>${d}</small></span></span>`).join('')}</div>
      </div>`;
    },
    // SoloPilot: a quote drafted from the voice note; guard cards show it sits inside the price range and under the discount cap
    // 12,400 less 5% (620) = 11,780; deposit 30% = 3,534. Range 3,000 to 15,000: 11,780 sits at 73%.
    soQuote: () => {
      const I = window.FI.icon;
      const wave = [4, 9, 6, 12, 8, 14, 7, 10, 5, 11, 6, 9, 4, 7];
      return `
      <div class="lx so so-f">
        <div class="ed-card so-q">
          <div class="so-card__h"><span class="so-app">${I('file-text', 12)}</span><span><b>Quote · Chris W. kitchen</b><small>Drafted after the call</small></span></div>
          <div class="so-note">${I('mic', 13)}<span class="so-wave">${wave.map(h => `<i style="--h:${h}"></i>`).join('')}</span><small>Your voice note · 0:42</small></div>
          <div class="so-sum"><span>Kitchen renovation</span><b>$12,400</b><span>Discount 5%</span><b>-$620</b><span class="is-tot">Quote total</span><b class="is-tot">$11,780</b><span>Deposit 30%</span><b>$3,534</b></div>
          <div class="so-acts"><span class="rc-btn rc-btn--dark">Send</span><span class="rc-btn">Edit</span><span class="rc-btn">Hold</span></div>
        </div>
        <div class="so-guards">
          <div class="ed-card so-guard"><span class="so-guard__h"><b>Your price range</b><span class="ui-chip ui-chip--green">${I('check', 11)}Inside</span></span>
            <span class="so-rule"><i style="--x:73"></i></span><span class="so-rule__k"><small>$3,000</small><small>$11,780</small><small>$15,000</small></span></div>
          <div class="ed-card so-guard"><span class="so-guard__h"><b>Discount cap</b><span class="ui-chip ui-chip--green">${I('check', 11)}Under</span></span>
            <span class="so-meter"><i style="--w:50%"></i></span><small>5% of your 10% maximum</small></div>
        </div>
      </div>`;
    },
    // SoloPilot: the weekly report traces paid deposits to topics (6 + 4 + 2 + 1 = 13), and Monday's suggested change waits for the owner
    soLearn: () => {
      const I = window.FI.icon;
      const topics = [['Before and after', 6], ['Quote tips', 4], ['Material guides', 2], ['Team photos', 1]];
      return `
      <div class="lx so so-f so-f--col">
        <div class="ed-card so-rep">
          <div class="ed-h">${I('trending-up', 16)}<span><b>Paid deposits by topic · last 4 weeks</b><small>13 deposits, each traced back to the post that started it</small></span></div>
          ${topics.map(([t, n]) => `<div class="so-bar"><span>${t}</span><span class="ui-bar"><i style="--w:${Math.round(n / 6 * 100)}%"></i></span><b>${n}</b></div>`).join('')}
        </div>
        <div class="ed-card so-diff"><small>Suggested change · Monday</small><span class="so-diff__del">- Material guides, twice a week</span><span class="so-diff__add">+ Before and after, twice a week</span><small>Why: 6 of 13 deposits started from before and after posts</small><span class="so-acts"><span class="rc-btn rc-btn--dark">Accept</span><span class="rc-btn">Reject</span></span></div>
      </div>`;
    },
    // SoloPilot v1 graphics (12/09 first build), kept for reverting; replaced 12/09 refine (bunched at top, platform names)
    // SoloPilot: the morning content batch arrives as one approval card
    soBatchV1: () => {
      const I = window.FI.icon;
      const posts = [['LinkedIn', 'Three signs your fit-out quote is missing something'], ['Instagram', 'Before and after: a kitchen in five days'], ['Short video', '30 seconds on choosing a benchtop']];
      return `
      <div class="lx so">
        <div class="ed-card so-card">
          <div class="so-card__h"><span class="so-app">${I('sparkles', 12)}</span><span><b>Today's content · 3 items</b><small>Written in your voice, checked against your rules</small></span></div>
          ${posts.map(([ch, t]) => `<div class="so-post"><span class="so-post__ch">${ch === 'Short video' ? I('video', 12) : I('pen-line', 12)}${ch}</span><span>${t}</span></div>`).join('')}
          <div class="so-acts"><span class="rc-btn rc-btn--dark">Approve all</span><span class="rc-btn">Edit</span><span class="rc-btn">Reject</span></div>
        </div>
      </div>`;
    },
    // SoloPilot: a new lead is answered, scored and booked, with a text confirmation inside allowed hours
    soLeadV1: () => {
      const I = window.FI.icon;
      const steps = [['phone', 'Missed call · Chris W.', '2:14 pm'], ['message-square', 'Text reply with a booking link', '2:16 pm'], ['target', 'Scored 82 · kitchen renovation', 'Matches your offer'], ['calendar-check', 'Call booked · Thu 10:00 am', '2:31 pm'], ['bell-ring', 'Reminder by text', 'Wed 6:00 pm, inside allowed hours']];
      return `
      <div class="lx so">
        <div class="ed-card so-lead">
          <div class="ed-h">${I('send', 16)}<span><b>New lead, handled</b><small>You get a ping only for hot leads</small></span></div>
          <ol class="so-tl">${steps.map(([ic, t, d]) => `<li><span class="rc-ico">${I(ic, 13)}</span><span><b>${t}</b><small>${d}</small></span></li>`).join('')}</ol>
        </div>
      </div>`;
    },
    // SoloPilot: a quote drafted from the owner's voice note, checked against the price range, waiting for Send
    soQuoteV1: () => {
      const I = window.FI.icon;
      return `
      <div class="lx so">
        <div class="ed-card so-card so-quote">
          <div class="so-card__h"><span class="so-app">${I('file-text', 12)}</span><span><b>Quote · Chris W. kitchen</b><small>Drafted from your voice note after the call</small></span></div>
          <div class="pk-cart__sum"><span>Kitchen renovation</span><b>$12,400</b><span>Discount</span><b>−$620 (5%)</b><span>Deposit, 30%</span><b>$3,534</b></div>
          <div class="so-checks"><span class="ui-chip ui-chip--green">${I('check', 11)}Inside your price range</span><span class="ui-chip ui-chip--green">${I('check', 11)}Discount under your 10% cap</span></div>
          <div class="so-acts"><span class="rc-btn rc-btn--dark">Send</span><span class="rc-btn">Edit</span><span class="rc-btn">Hold</span></div>
        </div>
      </div>`;
    },
    // SoloPilot: the weekly report traces paid deposits back to topics, and suggests a change to the owner's rules
    soLearnV1: () => {
      const I = window.FI.icon;
      const topics = [['Before and after posts', 82], ['Quote tips', 54], ['Material guides', 26], ['Team photos', 8]];
      return `
      <div class="lx so">
        <div class="ed-card so-rep">
          <div class="ed-h">${I('trending-up', 16)}<span><b>Deposits by topic · last 4 weeks</b><small>Traced from each post to the paid deposit</small></span></div>
          ${topics.map(([t, w]) => `<div class="so-bar"><span>${t}</span><span class="ui-bar"><i style="--w:${w}%"></i></span></div>`).join('')}
        </div>
        <div class="ed-card so-diff"><small>Suggested change to your offer file</small><span class="so-diff__del">− Post material guides twice a week</span><span class="so-diff__add">+ Post before and after twice a week</span><span class="so-acts"><span class="rc-btn rc-btn--dark">Accept</span><span class="rc-btn">Reject</span></span></div>
      </div>`;
    },
    // SoloPilot industry card
    soRow: () => {
      const I = window.FI.icon;
      return `
      <div class="lx so">
        <div class="ed-card so-card so-card--row">
          <div class="so-card__h"><span class="so-app">${I('file-text', 12)}</span><span><b>Quote ready · $12,400</b><small>Inside your price range</small></span></div>
          <div class="so-acts"><span class="rc-btn rc-btn--dark">Send</span><span class="rc-btn">Edit</span><span class="rc-btn">Hold</span></div>
        </div>
      </div>`;
    },
    // AI CRM (v4, 12/09) industry card: one core, edition chips around it
    crmRow: () => {
      const I = window.FI.icon;
      const eds = [['building-2', 'Hospitality'], ['store', 'Retail'], ['stethoscope', 'Health'], ['graduation-cap', 'Education'], ['baby', 'Childcare'], ['house', 'Real estate'], ['construction', 'Construction'], ['truck', 'Logistics']];
      return `
      <div class="lx crm">
        <div class="ed-card crm-core">${I('layers', 16)}<span><b>AI CRM core</b><small>Approvals · feature switches · AI cap · audit</small></span></div>
        <div class="crm-chips">${eds.map(([ic, t]) => `<span class="crm-chip">${I(ic, 12)}${t}</span>`).join('')}<span class="crm-chip crm-chip--more">+10 more</span></div>
      </div>`;
    },
    /* ---------- HospitalityPulse (v4, 12/09): AI CRM edition template, hp- prefix. Guests and rates are examples. ---------- */
    // AI guest agents: a WhatsApp booking chat that quotes your live rate, and the hold-and-deposit card it sends
    hpChat: () => {
      const I = window.FI.icon;
      return `
      <div class="lx hp">
        <div class="ed-card hp-chat">
          <div class="ed-h">${I('message-circle', 16)}<span><b>WhatsApp · Ava T.</b><small>Booking agent</small></span><span class="ui-chip ui-chip--violet">AI assistant</span></div>
          <p class="rc-say">Do you have a sea-view room for Friday and Saturday?</p>
          <p class="rc-say rc-say--ai">Hi Ava, I am the hotel's AI assistant. A Premier sea-view room is free both nights at your live rate. Shall I hold it?</p>
          <p class="rc-say">Yes please</p>
        </div>
        <div class="ed-card hp-hold">
          <div class="ed-h">${I('calendar-check', 16)}<span><b>Premier sea view</b><small>Fri to Sun · 2 nights</small></span></div>
          <div class="hp-hold__row"><span>Held for</span><b>15 minutes</b></div>
          <span class="pk-btn">Pay deposit</span>
          <small class="hp-hold__src">${I('receipt', 11)}Rate from your live rates</small>
        </div>
      </div>`;
    },
    // Your team approves what matters: refunds, contracts, rate changes and campaigns waiting for a person
    hpApprovals: () => {
      const I = window.FI.icon;
      const rows = [['receipt', 'Refund for room 214', 'Guest support agent', 'Money'], ['file-check', 'Wedding contract, 120 guests', 'Events agent', 'Signature'], ['trending-up', 'Weekend rate change', 'Rates agent', 'Rates'], ['megaphone', 'Spring offer email', 'Marketing agent', 'Campaign']];
      return `
      <div class="lx hp">
        <div class="ed-card hp-appr">
          <div class="ed-h"><span><b>Approvals</b><small>Agents draft. People decide.</small></span><span class="ui-chip ui-chip--orange">4 waiting</span></div>
          ${rows.map(([ic, t, by, tag]) => `<div class="ci-con__row"><span class="rc-ico">${I(ic, 14)}</span><span class="ci-con__txt"><b>${t}</b><small>Drafted by the ${by.toLowerCase()}</small></span><span class="rc-tag">${tag}</span><span class="hp-appr__btns"><span class="rc-btn rc-btn--dark">Approve</span><span class="rc-btn">Edit</span></span></div>`).join('')}
        </div>
      </div>`;
    },
    // Industry card: one guest record with channels and allergy chips
    hpRow: () => {
      const I = window.FI.icon;
      return `
      <div class="lx hp">
        <div class="ed-card hp-guest">
          <div class="ed-h"><span class="ui-avatar ui-avatar--rose">AT</span><span><b>Ava Tanaka</b><small>Returning guest · 3 stays</small></span><span class="ui-chip ui-chip--green">Returning</span></div>
          <div class="hp-guest__chips"><span class="ui-chip ui-chip--red">Peanut allergy</span><span class="ui-chip ui-chip--violet">Anniversary in May</span></div>
          <div class="hp-guest__ch">${['message-circle', 'mail', 'phone', 'message-square'].map(ic => `<span class="rc-ico">${I(ic, 12)}</span>`).join('')}<small>Every channel linked to one record</small></div>
        </div>
      </div>`;
    },
    /* ---------- HospitalityPulse v2 (12/09 refine): still feature graphics, hy- prefix, each centred in the stage (hy-f flex).
       Replaces the four app screenshots (internal feature IDs, MYR, OTA names in the folder captures) and the v1 hp- stills above (kept for rollback).
       Hotel, guests and rooms are examples. ---------- */
    // A brief for every morning: three numbers, today's arrivals, and what the agents did overnight
    hyBrief: () => {
      const I = window.FI.icon;
      const stats = [['72%', 'Occupancy tonight'], ['9', 'Arrivals today'], ['4', 'Waiting for you']];
      const arr = [['NP', 'rose', 'Noah P.', 'Premier · 3 nights', 'VIP', 'violet', '2:00 pm'], ['LC', 'blue', 'Lars C.', 'Deluxe · 5 nights', 'Returning', 'green', '3:30 pm'], ['MR', 'mint', 'Mia R.', 'Deluxe · 1 night', '', '', '6:00 pm']];
      return `
      <div class="lx hy hy-f">
        <div class="ed-card hy-brief">
          <div class="ed-h">${I('sun', 16)}<span><b>Good morning, Olivia</b><small>Harbour Hotel · Tuesday</small></span></div>
          <div class="hy-stats">${stats.map(([n, l]) => `<span><b>${n}</b><small>${l}</small></span>`).join('')}</div>
          <div class="hy-list">${arr.map(([ini, av, n, d, chip, tone, t]) => `<div class="hy-row"><span class="ui-avatar ui-avatar--${av}">${ini}</span><span class="hy-row__t"><b>${n}</b><small>${d}</small></span>${chip ? `<span class="ui-chip ui-chip--${tone}">${chip}</span>` : ''}<span class="hy-time">${t}</span></div>`).join('')}<small class="hy-more">+6 more arrivals</small></div>
        </div>
        <div class="hy-col">
          <div class="ed-card hy-tag">${I('bot', 14)}<span><b>Overnight</b><small>3 rooms held, 1 guest handed to staff</small></span></div>
          <div class="ed-card hy-tag">${I('spray-can', 14)}<span><b>Housekeeping</b><small>8 rooms to turn before 2:00 pm</small></span></div>
          <div class="ed-card hy-tag">${I('map-pin', 14)}<span><b>Tours today</b><small>2 departures, both confirmed</small></span></div>
        </div>
      </div>`;
    },
    // AI guest agents: a web chat that says it is AI and quotes the live rate, then the hold with a deposit link
    hyAgent: () => {
      const I = window.FI.icon;
      return `
      <div class="lx hy hy-f">
        <div class="ed-card hy-chat">
          <div class="ed-h">${I('message-circle', 16)}<span><b>Ava T.</b><small>Web chat · 10:42 pm</small></span><span class="ui-chip ui-chip--violet">AI assistant</span></div>
          <p class="hy-say">Do you have a sea-view room for Friday and Saturday?</p>
          <p class="hy-say hy-say--ai">Hi Ava, I am the hotel's AI assistant. A Premier sea-view room is free both nights at your live rate. Shall I hold it?</p>
          <p class="hy-say">Yes please</p>
        </div>
        <span class="hy-arrow">${I('arrow-right', 16)}</span>
        <div class="hy-col">
          <div class="ed-card hy-hold">
            <div class="ed-h">${I('calendar-check', 16)}<span><b>Premier sea view</b><small>Fri to Sun · 2 nights</small></span></div>
            <div class="hy-hold__row"><span>Held for</span><b>15 minutes</b></div>
            <span class="hy-btn">Pay deposit</span>
          </div>
          <div class="ed-card hy-tag">${I('receipt', 14)}<span><b>Your live rate</b><small>Never below your floor</small></span></div>
          <div class="ed-card hy-tag">${I('headset', 14)}<span><b>Staff can take over</b><small>At any point in the chat</small></span></div>
        </div>
      </div>`;
    },
    // Reservations across properties: arriving today, with room, channel and status for each stay
    hyStays: () => {
      const I = window.FI.icon;
      const rows = [['NP', 'rose', 'Noah P.', 'Tue to Fri · 3 nights', 'Premier 204', 'Harbour Hotel', 'Web chat', 'green', 'Confirmed'], ['EH', 'amber', 'Elena H.', 'Tue to Thu · 2 nights', 'Lodge 3', 'Hillside Lodge', 'Direct', 'blue', 'Checked in'], ['LC', 'blue', 'Lars C.', 'Tue to Sun · 5 nights', 'Deluxe 110', 'Harbour Hotel', 'Phone', 'green', 'Confirmed'], ['MR', 'mint', 'Mia R.', 'Tue to Wed · 1 night', 'Deluxe 108', 'Harbour Hotel', 'Email', 'orange', 'Deposit due']];
      return `
      <div class="lx hy hy-f">
        <div class="ed-card hy-stays">
          <div class="ed-h">${I('bed', 16)}<span><b>Reservations</b><small>All properties</small></span><span class="hy-search">${I('search', 12)}Guest, email or booking ref</span></div>
          <div class="hy-tabs"><span>Upcoming</span><span class="is-on">Arriving today</span><span>In house</span></div>
          ${rows.map(([ini, av, n, d, room, prop, ch, tone, st]) => `<div class="hy-row"><span class="ui-avatar ui-avatar--${av}">${ini}</span><span class="hy-row__t"><b>${n}</b><small>${d}</small></span><span class="hy-row__r"><b>${room}</b><small>${prop}</small></span><span class="hy-ch">${ch}</span><span class="ui-chip ui-chip--${tone}">${st}</span></div>`).join('')}
        </div>
      </div>`;
    },
    // Rooms and housekeeping: twelve rooms by status, and the room-ready plan matching arrivals to rooms
    hyRooms: () => {
      const I = window.FI.icon;
      const st = { o: 'Occupied', d: 'Dirty', c: 'Cleaning', k: 'Clean', i: 'Inspected', x: 'Out of order' };
      const rooms = [['101', 'o'], ['102', 'o'], ['103', 'o'], ['104', 'o'], ['105', 'o'], ['106', 'd'], ['107', 'd'], ['108', 'c'], ['109', 'k'], ['110', 'i'], ['111', 'i'], ['112', 'x']];
      const plan = [['Lars C.', '3:30 pm', '110', 'Ready now', 'green'], ['Adam B.', '4:00 pm', '106', 'Ready 3:30 pm', 'orange'], ['Mia R.', '6:00 pm', '108', 'Ready 2:30 pm', 'orange']];
      return `
      <div class="lx hy hy-f">
        <div class="ed-card hy-rooms">
          <div class="ed-h">${I('spray-can', 16)}<span><b>Deluxe · floor 1</b><small>Live room status</small></span></div>
          <div class="hy-grid">${rooms.map(([n, s]) => `<span class="hy-room is-${s}" title="${st[s]}">${n}</span>`).join('')}</div>
          <ul class="hy-key">${Object.keys(st).map(k => `<li class="is-${k}"><i></i>${st[k]} ${rooms.filter(r => r[1] === k).length}</li>`).join('')}</ul>
        </div>
        <div class="ed-card hy-plan">
          <div class="ed-h">${I('list-checks', 16)}<span><b>Room-ready plan</b><small>Today's arrivals, matched to rooms</small></span></div>
          ${plan.map(([n, t, r, when, tone]) => `<div class="hy-row"><span class="hy-row__t"><b>${n}</b><small>Arrives ${t}</small></span><span class="hy-to">${I('arrow-right', 12)}${r}</span><span class="ui-chip ui-chip--${tone}">${when}</span></div>`).join('')}
          <span class="hy-btn">Run the plan</span>
        </div>
      </div>`;
    },
    // Dining floor and allergens: tables with covers and course, the waitlist, and an allergy check from approved menu details
    hyFloor: () => {
      const I = window.FI.icon;
      const tables = [['T1', '2 of 2', 'Mains'], ['T2', '4 seats', ''], ['T3', '3 of 4', 'Dessert'], ['T4', '4 of 4', 'Starters'], ['T5', '2 seats', ''], ['T6', '2 of 2', 'Bill'], ['T7', '6 seats', ''], ['T8', '4 seats', '']];
      const chk = [['circle-check', 'green', 'Mushroom risotto', 'No peanut, from approved details'], ['circle-x', 'red', 'Satay skewers', 'Contains peanut'], ['circle-alert', 'orange', 'Chocolate tart', 'Not confirmed: ask the kitchen']];
      return `
      <div class="lx hy hy-f">
        <div class="ed-card hy-floor">
          <div class="ed-h">${I('utensils', 16)}<span><b>Harbour Brasserie</b><small>11 covers seated · 4 tables free</small></span></div>
          <div class="hy-tables">${tables.map(([t, c, course]) => `<span class="hy-table${course ? ' is-on' : ''}"><b>${t}</b><small>${c}${course ? ` · ${course}` : ''}</small></span>`).join('')}</div>
          <div class="hy-wait">${I('users', 12)}<span>Waitlist: Kim, 2 · 15 min</span></div>
        </div>
        <div class="ed-card hy-allergy">
          <div class="ed-h">${I('shield-check', 16)}<span><b>Allergy check · T3</b><small>Peanut allergy</small></span></div>
          ${chk.map(([ic, tone, t, d]) => `<div class="hy-row"><span class="hy-ico hy-ico--${tone}">${I(ic, 14)}</span><span class="hy-row__t"><b>${t}</b><small>${d}</small></span></div>`).join('')}
        </div>
      </div>`;
    },
    // Your team approves what matters: drafts that wait for a person, with who drafted them
    hyQueue: () => {
      const I = window.FI.icon;
      const rows = [['receipt', 'Refund for room 214', 'Guest support agent', 'Money', 'orange'], ['file-check', 'Wedding contract, 120 guests', 'Events agent', 'Signature', 'violet'], ['trending-up', 'Weekend rate below policy', 'Booking agent', 'Rates', 'blue'], ['megaphone', 'Spring offer email', 'Marketing agent', 'Campaign', 'green']];
      return `
      <div class="lx hy hy-f">
        <div class="ed-card hy-queue">
          <div class="ed-h">${I('shield-check', 16)}<span><b>Approvals</b><small>Agents draft. People decide.</small></span><span class="ui-chip ui-chip--orange">4 waiting</span></div>
          ${rows.map(([ic, t, by, tag, tone], i) => `<div class="hy-row"><span class="hy-ico hy-ico--${tone}">${I(ic, 14)}</span><span class="hy-row__t"><b>${t}</b><small>Drafted by the ${by.toLowerCase()}</small></span><span class="ui-chip ui-chip--${tone}">${tag}</span>${i === 0 ? '<span class="hy-btn">Approve</span><span class="hy-btn hy-btn--ghost">Edit</span>' : ''}</div>`).join('')}
        </div>
      </div>`;
    },
    /* ---------- ClinicOS (v4, 12/09): still feature graphics, ci- prefix. Clinic, doctors and patients are examples. ---------- */
    // Finds a time: the patient's request, then the options offered in order, down to a person
    ciLadder: () => {
      const I = window.FI.icon;
      const steps = [['user', 'Dr Lim, Tuesday 9:00 am', 'Requested', 'no'], ['clock', 'Nearby times', '9:30 · 10:15 · 11:00', 'ok'], ['users', 'Another doctor, same day', 'Dr Patel 9:15', ''], ['video', 'Telehealth', 'Today 4:30 pm', ''], ['list-checks', 'Waitlist', 'Alert when a slot opens', ''], ['headset', 'Your team', 'With a summary', '']];
      return `
      <div class="lx ci">
        <div class="ed-card ci-ask"><small>${I('message-circle', 11)}WhatsApp · Mei C.</small><span>“Can I see Dr Lim on Tuesday morning?”</span></div>
        <ol class="ed-card ci-ladder">${steps.map(([ic, t, d, st], i) => `<li class="${st ? `is-${st}` : ''}"><span class="ci-ladder__n">${i + 1}</span>${I(ic, 14)}<span><b>${t}</b><small>${d}</small></span>${st === 'ok' ? '<span class="ui-chip ui-chip--green">Offered</span>' : st === 'no' ? '<span class="ci-x">Taken</span>' : ''}</li>`).join('')}</ol>
      </div>`;
    },
    // A calendar you can trust: one week by doctor, a held slot, booked slots and a cancelled one going to the waitlist
    ciWeek: () => {
      const I = window.FI.icon;
      const docs = ['Dr Lim', 'Dr Patel', 'Dr Nguyen'];
      const cells = { '0-0': ['b', 'Booked'], '0-1': ['h', 'Held'], '0-3': ['b', 'Booked'], '1-0': ['b', 'Booked'], '1-2': ['c', 'Cancelled'], '1-4': ['b', 'Booked'], '2-1': ['b', 'Booked'], '2-3': ['own', 'Own time'] };
      const times = ['9:00', '9:30', '10:00', '10:30', '11:00'];
      return `
      <div class="lx ci">
        <div class="ed-card ci-week">
          <div class="ed-h">${I('calendar-clock', 16)}<span><b>Tuesday</b><small>One schedule for every booking</small></span></div>
          <div class="ci-week__grid"><span></span>${docs.map(d => `<b>${d}</b>`).join('')}
            ${times.map((t, r) => `<small>${t}</small>${docs.map((_, c) => { const x = cells[`${c}-${r}`]; return `<i class="${x ? `is-${x[0]}` : ''}">${x ? x[1] : ''}</i>`; }).join('')}`).join('')}
          </div>
        </div>
        <div class="ed-card ci-hold">${I('clock', 14)}<span><b>Held for Mei C.</b><small>While she decides</small></span></div>
        <div class="ed-card ci-wait">${I('bell', 14)}<span><b>10:00 offered to the waitlist</b><small>First to reply gets it</small></span></div>
      </div>`;
    },
    // Your team stays in control: flagged conversations with what happened to each, and Take over
    ciConsole: () => {
      const I = window.FI.icon;
      const rows = [['circle-alert', 'Chest pain mentioned', 'Emergency instructions sent · staff alerted', 'red', 'Urgent'], ['user', 'Asked for a person', 'Handed to reception with a summary', 'violet', 'Person'], ['stethoscope', 'Question about results', 'Sent to Dr Lim as a task', 'orange', 'Clinical'], ['calendar-check', 'Routine check-up', 'Booked for Thursday 10:30 am', 'green', 'Booked']];
      return `
      <div class="lx ci">
        <div class="ed-card ci-con">
          <div class="ed-h"><span><b>Conversations</b><small>Anything flagged comes to your team</small></span></div>
          ${rows.map(([ic, t, d, tone, tag], i) => `<div class="ci-con__row"><span class="ci-ico ci-ico--${tone}">${I(ic, 14)}</span><span class="ci-con__txt"><b>${t}</b><small>${d}</small></span><span class="ui-chip ui-chip--${tone}">${tag}</span>${i === 1 ? '<span class="rc-btn rc-btn--dark">Take over</span>' : ''}</div>`).join('')}
        </div>
      </div>`;
    },
    // Reminders and gaps: a reminder, the reply, and the freed slot offered on
    ciReminder: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ci">
        <div class="ed-card ci-thread">
          <div class="ed-h">${I('message-square', 16)}<span><b>Text · Tom R.</b><small>Reminder for tomorrow</small></span></div>
          <p class="rc-say rc-say--ai">Reminder: Dr Patel, Wednesday 2:00 pm. Reply C to confirm or R to reschedule.</p>
          <p class="rc-say">R, I can't make it</p>
          <p class="rc-say rc-say--ai">No problem. Thursday 9:15 am or Friday 3:00 pm?</p>
        </div>
        <div class="ed-card ci-freed">${I('repeat', 14)}<span><b>Wednesday 2:00 pm freed</b><small>Offered to 3 patients on the waitlist</small></span></div>
      </div>`;
    },
    // ClinicOS v2 (12/09 refine): each composition centred in the stage (ci-f flex), nothing pinned to the top. v1 scenes above are kept for rollback.
    // Finds a time: the patient's message, then the options the clinic's rules allow, in order, down to a person
    ciTimes: () => {
      const I = window.FI.icon;
      const steps = [['user', 'Dr Lim, Tuesday 9:00 am', 'Requested', 'no'], ['clock', 'Nearby times', '9:30 · 10:00 · 11:00', 'ok'], ['users', 'Another doctor, same day', 'Dr Patel 10:30', ''], ['video', 'Telehealth', 'Tuesday 4:30 pm', ''], ['list-checks', 'Waitlist', 'Alert when a slot opens', ''], ['headset', 'Your team', 'With a summary', '']];
      return `
      <div class="lx ci ci-f">
        <div class="ci-col ci-col--msg">
          <div class="ed-card">
            <div class="ed-h">${I('message-circle', 16)}<span><b>Mei C.</b><small>WhatsApp · 9:48 pm</small></span></div>
            <p class="ci-say">Can I see Dr Lim on Tuesday morning?</p>
          </div>
          <div class="ed-card ci-tag">${I('list-checks', 14)}<span><b>Your clinic's rules</b><small>Decide what is offered</small></span></div>
        </div>
        <span class="ci-arrow">${I('arrow-right', 16)}</span>
        <div class="ed-card ci-opts">
          <div class="ed-h"><span><b>Options, in order</b><small>Next one only if the last does not suit</small></span></div>
          <ol>${steps.map(([ic, t, d, st], i) => `<li class="${st ? `is-${st}` : ''}"><span class="ci-n">${i + 1}</span>${I(ic, 14)}<span class="ci-opts__t"><b>${t}</b><small>${d}</small></span>${st === 'ok' ? '<span class="ui-chip ui-chip--green">Offered</span>' : st === 'no' ? '<span class="ci-taken">Taken</span>' : ''}</li>`).join('')}</ol>
        </div>
      </div>`;
    },
    // A calendar you can trust: Tuesday by doctor, Mei's time held, a cancelled 10:00 going to the waitlist, a doctor's own time blocked
    ciSchedule: () => {
      const I = window.FI.icon;
      const docs = ['Dr Lim', 'Dr Patel', 'Dr Nguyen'];
      const cells = { '0-0': ['b', 'Booked'], '0-1': ['h', 'Held'], '0-3': ['b', 'Booked'], '1-0': ['b', 'Booked'], '1-2': ['c', 'Cancelled'], '1-4': ['b', 'Booked'], '2-1': ['b', 'Booked'], '2-3': ['own', 'Own time'], '2-4': ['own', 'Own time'] };
      const times = ['9:00', '9:30', '10:00', '10:30', '11:00'];
      return `
      <div class="lx ci ci-f">
        <div class="ed-card ci-grid">
          <div class="ed-h">${I('calendar-clock', 16)}<span><b>Tuesday</b><small>One schedule for every booking</small></span></div>
          <div class="ci-grid__cells"><span></span>${docs.map(d => `<b>${d}</b>`).join('')}
            ${times.map((t, r) => `<small>${t}</small>${docs.map((_, c) => { const x = cells[`${c}-${r}`]; return `<i class="${x ? `is-${x[0]}` : ''}">${x ? x[1] : ''}</i>`; }).join('')}`).join('')}
          </div>
        </div>
        <div class="ci-col">
          <div class="ed-card ci-tag">${I('clock', 14)}<span><b>9:30 held for Mei C.</b><small>While she decides</small></span></div>
          <div class="ed-card ci-tag">${I('bell', 14)}<span><b>10:00 offered to the waitlist</b><small>Dr Patel · first reply gets it</small></span></div>
          <div class="ed-card ci-tag">${I('lock', 14)}<span><b>Dr Nguyen's own time</b><small>Never offered to patients</small></span></div>
        </div>
      </div>`;
    },
    // Reminders that fill the gaps: a reminder, the "can't make it" reply, a new time, and the freed slot offered on
    ciRemind: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ci ci-f">
        <div class="ed-card ci-thread2">
          <div class="ed-h">${I('message-square', 16)}<span><b>Tom R.</b><small>Text · reminder for tomorrow</small></span></div>
          <p class="ci-say ci-say--out">Reminder: Dr Patel, Wednesday 2:00 pm. Reply C to confirm or R to reschedule.</p>
          <p class="ci-say">R, I can't make it</p>
          <p class="ci-say ci-say--out">No problem. Thursday 9:15 am or Friday 3:00 pm?</p>
          <p class="ci-say">Thursday please</p>
        </div>
        <span class="ci-arrow">${I('arrow-right', 16)}</span>
        <div class="ci-col">
          <div class="ed-card ci-tag">${I('calendar-check', 14)}<span><b>Thursday 9:15 am</b><small>Booked for Tom R.</small></span></div>
          <div class="ed-card ci-tag">${I('repeat', 14)}<span><b>Wednesday 2:00 pm freed</b><small>Offered to 3 patients on the waitlist</small></span></div>
        </div>
      </div>`;
    },
    // Your team stays in control: flagged conversations, what happened to each, and Take over
    ciDesk: () => {
      const I = window.FI.icon;
      const rows = [['circle-alert', 'Chest pain mentioned', 'Emergency instructions given · staff alerted', 'red', 'Urgent'], ['user', 'Asked for a person', 'Handed to reception with a summary', 'violet', 'Person'], ['stethoscope', 'Question about results', 'Sent to Dr Lim as a task', 'orange', 'Clinical'], ['calendar-check', 'Routine check-up', 'Booked for Thursday 10:30 am', 'green', 'Booked']];
      return `
      <div class="lx ci ci-f">
        <div class="ed-card ci-desk">
          <div class="ed-h">${I('headset', 16)}<span><b>Reception console</b><small>Anything flagged comes to your team</small></span></div>
          ${rows.map(([ic, t, d, tone, tag], i) => `<div class="ci-desk__row"><span class="ci-ico ci-ico--${tone}">${I(ic, 14)}</span><span class="ci-desk__txt"><b>${t}</b><small>${d}</small></span><span class="ui-chip ui-chip--${tone}">${tag}</span>${i === 1 ? '<span class="ci-btn">Take over</span>' : ''}</div>`).join('')}
        </div>
      </div>`;
    },
    ciRow: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ci">
        <div class="ed-card ci-ask ci-ask--row"><small>${I('phone', 11)}Call · 8:02 am</small><span>“Can I see Dr Lim this morning?”</span></div>
        <ol class="ed-card ci-ladder ci-ladder--row">${[['Dr Lim 9:00', 'no', 'Taken'], ['Nearby: 9:30 · 10:15', 'ok', 'Offered'], ['Dr Patel 9:15', '', '']].map(([t, st, c], i) => `<li class="${st ? `is-${st}` : ''}"><span class="ci-ladder__n">${i + 1}</span><span><b>${t}</b></span>${c ? `<span class="${st === 'ok' ? 'ui-chip ui-chip--green' : 'ci-x'}">${c}</span>` : ''}</li>`).join('')}</ol>
      </div>`;
    },
    /* ---------- Iceman (v4, 12/09): still feature graphics, ic- prefix. Drawn, not photographed (no robot photos or vendor names). ---------- */
    // STOP/SLOW: two paddles at each end of a lane closure, with the rule that both never show SLOW
    icPaddles: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ic">
        <div class="ic-road"><i class="ic-road__lane"></i><i class="ic-road__work">${I('construction', 14)}Work zone</i></div>
        <div class="ic-end ic-end--a"><span class="ic-paddle ic-paddle--stop">STOP</span><small>End A</small></div>
        <div class="ic-end ic-end--b"><span class="ic-paddle ic-paddle--slow">SLOW</span><small>End B</small></div>
        <div class="ed-card ic-rule">${I('shield-check', 14)}<span><b>Never SLOW at both ends</b><small>Signed handover between the two robots</small></span></div>
        <div class="ed-card ic-rule ic-rule--b">${I('octagon-x', 14)}<span><b>Link drops: STOP</b><small>Any fault turns the sign to STOP</small></span></div>
      </div>`;
    },
    // Cones and zone guard: a cone taper on the zone plan, and the alert when a vehicle comes in
    icCones: () => {
      const I = window.FI.icon;
      const cones = [[12, 70], [20, 62], [28, 54], [36, 46], [44, 46], [52, 46], [60, 46], [68, 46]];
      return `
      <div class="lx ic">
        <div class="ed-card ic-plan">
          <div class="ed-h">${I('traffic-cone', 16)}<span><b>Lane 2 closure</b><small>Cone taper from the traffic plan</small></span><span class="ui-chip ui-chip--green">8 of 8 checked</span></div>
          <div class="ic-plan__map"><i class="ic-plan__zone"></i>${cones.map(([x, y]) => `<span class="ic-cone" style="left:${x}%;top:${y}%"></span>`).join('')}<span class="ic-car" style="left:80%;top:30%">${I('car', 14)}</span></div>
        </div>
        <div class="ed-card ic-alert">${I('triangle-alert', 16)}<span><b>Vehicle entering the zone</b><small>Workers' wearables and the horn alerted</small></span></div>
      </div>`;
    },
    // Carrying and ice: a carry route that slows near people, and an ice map with spreading logged
    icCarry: () => {
      const I = window.FI.icon;
      const ice = [0, 1, 2, 1, 0, 1, 2, 2, 1, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0];
      return `
      <div class="lx ic">
        <div class="ed-card ic-route">
          <div class="ed-h">${I('package', 16)}<span><b>Carry route</b><small>Store to Bay 3 · 2 trips</small></span></div>
          <ol class="ic-route__list"><li>${I('check', 12)}Load within the cart rating</li><li class="is-warn">${I('users', 12)}Slows near people</li><li>${I('check', 12)}Delivered to Bay 3</li></ol>
        </div>
        <div class="ed-card ic-ice">
          <div class="ed-h">${I('snowflake', 16)}<span><b>Ramp A · ice</b><small>Spreading logged per square metre</small></span></div>
          <div class="ic-ice__grid">${ice.map(v => `<i class="is-${v}"></i>`).join('')}</div>
          <ul class="lx-legend"><li class="is-pub">Clear</li><li class="is-rev">Treated</li><li class="is-draft">To clear</li></ul>
        </div>
      </div>`;
    },
    // Site vehicles: the geofence, a controlled stop at the fence and the separate stop unit
    icVehicle: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ic">
        <div class="ed-card ic-fence">
          <div class="ed-h">${I('map-pin', 16)}<span><b>Site geofence</b><small>Driving stays inside the line</small></span></div>
          <div class="ic-fence__map"><i class="ic-fence__line"></i><span class="ic-truck">${I('truck', 16)}</span><span class="ic-fence__gate">Public road · locked</span></div>
        </div>
        <ul class="ed-card ic-stops">${[['octagon-x', 'Controlled stop at the fence'], ['power', 'Separate stop unit on the vehicle'], ['lock', 'Public roads locked without an approval']].map(([ic, t]) => `<li>${I(ic, 14)}${t}</li>`).join('')}</ul>
      </div>`;
    },
    icRow: () => `
      <div class="lx ic">
        <div class="ic-road"><i class="ic-road__lane"></i><i class="ic-road__work">${window.FI.icon('construction', 14)}Work zone</i></div>
        <div class="ic-end ic-end--a"><span class="ic-paddle ic-paddle--stop">STOP</span></div>
        <div class="ic-end ic-end--b"><span class="ic-paddle ic-paddle--slow">SLOW</span></div>
      </div>`,
    // Iceman v2 (12/09 refine): each composition centred in the stage (ic-f flex), nothing pinned to the top. v1 scenes above are kept for rollback.
    // STOP/SLOW: a lane closure with a paddle at each end, the signed handover and STOP when the link drops
    icSignal: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ic ic-f">
        <div class="ed-card ic-lane">
          <div class="ed-h">${I('construction', 16)}<span><b>Lane 2 closure</b><small>One robot at each end</small></span></div>
          <div class="ic-lane__road">
            <span class="ic-lane__end"><span class="ic-pad ic-pad--stop">STOP</span><small>End A</small></span>
            <span class="ic-lane__strip"><i class="ic-lane__line"></i><i class="ic-lane__work">Work zone</i></span>
            <span class="ic-lane__end"><span class="ic-pad ic-pad--slow">SLOW</span><small>End B</small></span>
          </div>
          <div class="ic-lane__q">${I('car', 14)}<span>6 vehicles waiting at End A</span><span class="ui-chip ui-chip--green">Green time within limits</span></div>
        </div>
        <div class="ic-col">
          <div class="ed-card ic-tag">${I('arrow-left-right', 14)}<span><b>Signed handover</b><small>SLOW moves from one end to the other, never both</small></span></div>
          <div class="ed-card ic-tag ic-tag--stop">${I('link-2-off', 14)}<span><b>Link drops: STOP</b><small>Both ends turn to STOP</small></span></div>
        </div>
      </div>`;
    },
    // Cones and zone guard: a cone taper from the traffic plan, an alert for a vehicle coming in, approved plant left alone
    icZone: () => {
      const I = window.FI.icon;
      const cones = [[10, 78], [19, 68], [28, 58], [37, 48], [48, 48], [59, 48], [70, 48], [81, 48]];
      return `
      <div class="lx ic ic-f">
        <div class="ed-card ic-map">
          <div class="ed-h">${I('traffic-cone', 16)}<span><b>Lane 2 closure</b><small>Cone taper from the traffic plan</small></span><span class="ui-chip ui-chip--green">8 of 8 checked</span></div>
          <div class="ic-map__area"><i class="ic-map__lane"></i><i class="ic-map__zone"></i>${cones.map(([x, y]) => `<span class="ic-map__cone" style="left:${x}%;top:${y}%">${I('traffic-cone', 12)}</span>`).join('')}<i class="ic-map__path"></i><span class="ic-map__car">${I('car', 14)}</span><span class="ic-map__plant">${I('forklift', 14)}</span></div>
        </div>
        <div class="ic-col">
          <div class="ed-card ic-tag ic-tag--stop">${I('triangle-alert', 14)}<span><b>Vehicle entering the zone</b><small>Workers' wearables and the horn alerted</small></span></div>
          <div class="ed-card ic-tag">${I('forklift', 14)}<span><b>Site forklift</b><small>Approved plant, no alarm</small></span></div>
        </div>
      </div>`;
    },
    // Carrying and ice clearing: a carry run that slows and stops near people, and Ramp A with spreading logged per square metre
    // Ramp A: 24 cells of 2 m2 = 48 m2: 16 treated (32 m2), 4 ice left (8 m2), 4 no ice (8 m2)
    icWork: () => {
      const I = window.FI.icon;
      const ramp = 'ttttnn tttttn ttttii ntttii'.replace(/ /g, '').split('');
      const run = [['check', 'Load 38 kg', 'Cart rating 60 kg', 'ok'], ['users', 'Person nearby', 'Slowed down', 'warn'], ['hand', 'Person close', 'Stopped until clear', 'stop'], ['check', 'Delivered to Bay 3', 'Trip 2 of 2', 'ok']];
      return `
      <div class="lx ic ic-f">
        <div class="ed-card ic-run">
          <div class="ed-h">${I('package', 16)}<span><b>Carry run</b><small>Store to Bay 3</small></span></div>
          <ol class="ic-run__list">${run.map(([ic, t, d, st]) => `<li class="is-${st}">${I(ic, 14)}<span><b>${t}</b><small>${d}</small></span></li>`).join('')}</ol>
        </div>
        <div class="ed-card ic-ramp">
          <div class="ed-h">${I('snowflake', 16)}<span><b>Ramp A · ice</b><small>Spreading logged per square metre</small></span></div>
          <div class="ic-ramp__grid">${ramp.map(v => `<i class="is-${v}"></i>`).join('')}</div>
          <ul class="ic-ramp__key"><li class="is-t">Treated 32 m²</li><li class="is-i">Ice left 8 m²</li><li class="is-n">No ice 8 m²</li></ul>
        </div>
      </div>`;
    },
    // Site vehicles: a geofence around the north yard, a controlled stop before the line, the separate stop unit and the locked road
    icDrive: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ic ic-f">
        <div class="ed-card ic-yard">
          <div class="ed-h">${I('map-pin', 16)}<span><b>North yard</b><small>Driving stays inside the geofence</small></span></div>
          <div class="ic-yard__map">
            <i class="ic-yard__fence"></i><i class="ic-yard__path"></i>
            <span class="ic-yard__veh">${I('truck', 14)}</span><span class="ic-yard__stop">${I('octagon-x', 12)}Stops here</span>
            <span class="ic-yard__road"><b>Public road</b><span class="ic-yard__lock">${I('lock', 12)}Locked</span></span>
          </div>
        </div>
        <div class="ic-col">
          <div class="ed-card ic-tag">${I('octagon-x', 14)}<span><b>Controlled stop at the fence</b><small>Before the line, not on it</small></span></div>
          <div class="ed-card ic-tag">${I('power', 14)}<span><b>Separate stop unit</b><small>Stops the vehicle if the robot freezes</small></span></div>
          <div class="ed-card ic-tag ic-tag--stop">${I('lock', 14)}<span><b>Public roads locked</b><small>Until an approval is recorded</small></span></div>
        </div>
      </div>`;
    },
    /* ---------- Reception 24/7 (v4, 12/09): still feature graphics, rc- prefix. Copy from the product folder; names and numbers are examples. ---------- */
    // One assistant on every channel: channel list on the left, one shared conversation list on the right
    rcChannels: () => {
      const I = window.FI.icon;
      const ch = [['phone', 'Phone'], ['message-square', 'Text'], ['message-circle', 'WhatsApp'], ['globe', 'Website chat'], ['mail', 'Email'], ['megaphone', 'Social comments']];
      const rows = [['phone', 'New caller', 'Asked about prices · answered from your list', 'Phone', ''], ['message-circle', 'Priya S.', 'Can I move my booking to Friday?', 'WhatsApp', 'Called yesterday'], ['mail', 'Tom R.', 'Invoice question · reply in the same thread', 'Email', ''], ['megaphone', 'luna.studio', 'Do you have space this weekend?', 'Comment to DM', '']];
      return `
      <div class="lx rc rc-f">
        <div class="ed-card rc-ch">
          <div class="ed-h"><span><b>Channels</b><small>One assistant on all of them</small></span></div>
          <ul class="rc-ch__list">${ch.map(([ic, t]) => `<li>${I(ic, 14)}<span>${t}</span></li>`).join('')}</ul>
        </div>
        <span class="rc-ch__join">${I('arrow-right', 16)}</span>
        <div class="ed-card rc-inbox">
          <div class="ed-h"><span><b>Conversations</b><small>Same knowledge, memory and rules</small></span></div>
          ${rows.map(([ic, n, d, c, tag]) => `<div class="rc-inbox__row"><span class="rc-ico">${I(ic, 14)}</span><span class="rc-inbox__txt"><b>${n}${tag ? `<em>${tag}</em>` : ''}</b><small>${d}</small></span><span class="rc-tag">${c}</span></div>`).join('')}
        </div>
      </div>`;
    },
    // Bookings: the call in words on the left, the slot it holds and confirms on the right
    rcBooking: () => {
      const I = window.FI.icon;
      return `
      <div class="lx rc rc-f">
        <div class="ed-card rc-call">
          <div class="ed-h">${I('phone-call', 16)}<span><b>Incoming call · 7:42 pm</b><small>After hours</small></span><span class="ui-chip ui-chip--violet">AI assistant</span></div>
          <p class="rc-say rc-say--ai">Harbour Dental, this is the practice's AI assistant. This call may be recorded.</p>
          <p class="rc-say">Can I book a cleaning this week?</p>
          <p class="rc-say rc-say--ai">Thursday at 9:30 am is free. Shall I hold it for you?</p>
        </div>
        <div class="ed-card rc-slot">
          <div class="ed-h">${I('calendar-check', 16)}<span><b>Thursday 9:30 am</b><small>Cleaning · 30 minutes</small></span></div>
          <span class="ui-chip ui-chip--green">Confirmed</span>
          <ol class="rc-slot__steps"><li class="is-done">${I('check', 12)}Slot held while the caller decides</li><li class="is-done">${I('check', 12)}Booked in your calendar</li><li class="is-done">${I('check', 12)}Confirmation sent by WhatsApp</li><li>${I('clock', 12)}Reminder the day before</li></ol>
        </div>
      </div>`;
    },
    // New enquiries: a scored lead card and the follow-up sequence that stops on a reply
    rcLeads: () => {
      const I = window.FI.icon;
      const seq = [['phone', 'Call back', 'First'], ['message-square', 'Text', '5 min'], ['message-circle', 'WhatsApp', '1 hour'], ['mail', 'Email', '1 day'], ['phone', 'Call', '2 days']];
      return `
      <div class="lx rc rc-f">
        <div class="ed-card rc-lead">
          <div class="ed-h"><span><b>Daniel K.</b><small>New enquiry · Website form</small></span><span class="rc-score"><b>82</b><small>/ 100</small></span></div>
          <p class="rc-lead__q">Needs an air-con service for 3 units.</p>
          <ul class="rc-why">${['Asked for a quote', 'Inside your service area', 'Agreed to be contacted'].map(x => `<li>${I('check', 12)}${x}</li>`).join('')}</ul>
        </div>
        <div class="ed-card rc-seq">
          <div class="ed-h"><span><b>Follow-up</b><small>Stops on a reply, a booking or an opt-out</small></span></div>
          <ol class="rc-seq__list">${seq.map(([ic, t, w], i) => `<li class="${i < 2 ? 'is-done' : ''}"><span class="rc-ico">${I(ic, 14)}</span><b>${t}</b><small>${w}</small></li>`).join('')}</ol>
          <span class="rc-seq__stop">${I('circle-check', 14)}Replied by text · follow-up stopped</span>
        </div>
      </div>`;
    },
    // Your screens: show or hide parts of the app per person or role; the assistant keeps working
    rcVisibility: () => {
      const I = window.FI.icon;
      const rows = [['inbox', 'Conversations', 1], ['calendar', 'Calendar', 1], ['megaphone', 'Campaigns', 0], ['trending-up', 'Analytics', 1], ['credit-card', 'Billing', 0]];
      return `
      <div class="lx rc rc-f rc-f--col">
        <div class="ed-card rc-vis">
          <div class="ed-h"><span><b>Your screens</b><small>Show what you use, hide the rest</small></span></div>
          <div class="rc-seg"><span class="is-on">Just me</span><span>Staff role</span><span>Everyone</span></div>
          ${rows.map(([ic, t, on]) => `<div class="rc-vis__row${on ? '' : ' is-off'}">${I(ic, 14)}<span>${t}</span><i class="rc-tgl${on ? ' is-on' : ''}"><i></i></i></div>`).join('')}
        </div>
        <span class="rc-note">${I('info', 14)}Hidden screens keep working. Nothing is deleted.</span>
      </div>`;
    },
    // Changes in plain words: the command bar, then practice calls that must pass before it publishes
    rcPublish: () => {
      const I = window.FI.icon;
      const tests = ['Greeting says it is an AI', 'Friday bookings stop at 3 pm', 'Urgent call reaches the owner', 'Price list unchanged', 'Opt-outs respected'];
      return `
      <div class="lx rc rc-f rc-f--col">
        <div class="ed-card rc-cmd">${I('sparkles', 16)}<span><small>Ask to change anything</small><b>“Close early on Fridays at 3 pm”</b></span></div>
        <div class="ed-card rc-test">
          <div class="ed-h"><span><b>Practice calls before it goes live</b><small>Checked against your rules</small></span><span class="ui-chip ui-chip--green">All passed</span></div>
          ${tests.map(t => `<div class="rc-test__row">${I('circle-check', 14)}<span>${t}</span><small>Pass</small></div>`).join('')}
          <div class="rc-test__foot"><span class="rc-btn rc-btn--dark">Publish</span><span class="rc-btn">${I('rotate-ccw', 12)}Roll back</span></div>
        </div>
      </div>`;
    },
    // Industry card: a 24-hour desk clock with open hours tinted, and what was answered outside them
    rcRow: () => {
      const I = window.FI.icon;
      const marks = [[7.2, 'message-circle', '7:12 am', 'WhatsApp booking'], [13.1, 'phone-missed', '1:05 pm', 'Missed call texted back'], [21.7, 'phone', '9:40 pm', 'Call answered']];
      return `
      <div class="lx rc">
        <div class="ed-card rc-clock">
          <div class="ed-h"><span><b>Front desk · today</b><small>Open 9 am to 5 pm</small></span><span class="ui-chip ui-chip--green">Always on</span></div>
          <div class="rc-clock__bar">${Array.from({ length: 24 }, (_, h) => `<i class="${h >= 9 && h < 17 ? 'is-open' : ''}"></i>`).join('')}</div>
          <div class="rc-clock__hrs"><span>12 am</span><span>6 am</span><span>12 pm</span><span>6 pm</span><span>12 am</span></div>
          <div class="rc-clock__marks">${marks.map(([h, ic, t, d]) => `<span style="left:${(h / 24 * 100).toFixed(1)}%">${I(ic, 12)}<b>${t}</b><small>${d}</small></span>`).join('')}</div>
        </div>
      </div>`;
    },
    /* ---------- Picker (v4, 12/09): still feature graphics, pk- prefix. Suppliers, names and amounts are examples. ---------- */
    // Picker v2 (12/09 refine): each composition centred in the stage (pk-f flex), nothing pinned to the top.
    // Four ways to order: the four ways in (handwritten picked), turned into the draft list as a lined notebook page; the unsure line waits
    pkList: () => {
      const I = window.FI.icon;
      const ways = [['message-square', 'Type it'], ['camera', 'Snap a product'], ['pen-line', 'Handwritten list', 1], ['mic', 'Say it']];
      const lines = [['Milk, 2 L', '×2', 0], ['Wholemeal bread', '×1', 0], ['Eggs, 12', '×1', 0], ['Bananas or plantains?', '×1', 1]];
      return `
      <div class="lx pk pk-f">
        <ul class="pk-ways">${ways.map(([ic, t, on]) => `<li class="ed-card${on ? ' is-on' : ''}"><span class="pk-ico">${I(ic, 14)}</span><b>${t}</b></li>`).join('')}</ul>
        <span class="pk-arrow">${I('arrow-right', 16)}</span>
        <div class="ed-card pk-note">
          <div class="ed-h">${I('pen-line', 16)}<span><b>Your list</b><small>Drafted from your handwritten list</small></span></div>
          <ul class="pk-note__lines">${lines.map(([t, q, unsure]) => `<li class="${unsure ? 'is-unsure' : ''}"><span>${t}</span><small>${unsure ? 'Check this' : q}</small></li>`).join('')}</ul>
          <div class="pk-note__foot"><small>Nothing is ordered until you confirm</small><span class="pk-btn">Confirm list</span></div>
        </div>
      </div>`;
    },
    // One cart, many suppliers: one checkout on the left, split into one order per supplier on the right. 58.40 + 3.50 (6%) = 61.90
    pkSplit: () => {
      const I = window.FI.icon;
      const orders = [['store', 'Green Valley Grocers', '3 items', ''], ['store', 'Corner Bakery', '1 item', ''], ['truck', 'Home Goods Co', '1 item', 'Two-person delivery']];
      return `
      <div class="lx pk pk-f">
        <div class="ed-card pk-cart">
          <div class="ed-h">${I('shopping-cart', 16)}<span><b>One checkout</b><small>5 items · 3 suppliers</small></span></div>
          <div class="pk-cart__sum"><span>Items</span><b>$58.40</b><span>Service fee</span><b>$3.50</b><span>Total</span><b>$61.90</b></div>
          <span class="pk-cart__note">${I('credit-card', 12)}Charged when your order ships</span>
        </div>
        <span class="pk-arrow">${I('arrow-right', 16)}</span>
        <div class="pk-stack">${orders.map(([ic, n, c, tag], i) => `<div class="ed-card pk-order"><span class="pk-ico">${I(ic, 14)}</span><span><b>${n}</b><small>Order ${i + 1} · ${c}</small>${tag ? `<span class="ui-chip ui-chip--orange">${tag}</span>` : ''}</span></div>`).join('')}</div>
      </div>`;
    },
    // Parents approve: the approval request on the parent's phone, and the checks that run first. 6.80 + 4.50 + 8.00 = 19.30, fee at the 3.00 minimum, 22.30
    pkParent: () => {
      const I = window.FI.icon;
      return `
      <div class="lx pk pk-f">
        <div class="pk-phone">
          <div class="pk-phone__top"><span class="ui-avatar ui-avatar--blue">MJ</span><span><b>Mia wants to pay</b><small>Approval needed</small></span></div>
          <ul class="pk-phone__lines">${[['Milk, 2 L ×2', '$6.80'], ['Wholemeal bread', '$4.50'], ['Pencil case', '$8.00'], ['Service fee', '$3.00']].map(([t, v]) => `<li><span>${t}</span><b>${v}</b></li>`).join('')}</ul>
          <div class="pk-phone__total"><span>Total</span><b>$22.30</b></div>
          <div class="pk-phone__btns"><span class="pk-btn">Approve</span><span class="pk-btn pk-btn--ghost">Reject</span></div>
          <small class="pk-phone__note">${I('lock', 12)}Single-use link that expires</small>
        </div>
        <div class="ed-card pk-rules">
          <div class="ed-h">${I('shield-check', 16)}<span><b>Before Mia can pay</b><small>For anyone under 18</small></span></div>
          <ul>${[['users', 'A parent approves each payment'], ['ban', 'Pay later options are hidden'], ['gauge', 'Spending limits are checked first']].map(([ic, x]) => `<li>${I(ic, 14)}${x}</li>`).join('')}</ul>
        </div>
      </div>`;
    },
    // A values-based catalogue: the six categories never sold, and the badges restricted items carry
    pkRules: () => {
      const I = window.FI.icon;
      const never = ['Alcohol', 'Pork and pork products', 'Weapons', 'Vapes', 'Gambling', 'Adult content'];
      const badges = [['badge-check', 'Toy building blocks', 'Safety mark checked', 'green'], ['id-card', 'Adults-only item', 'Age check needed', 'orange'], ['truck', 'Fridge', 'Two-person delivery', 'violet']];
      return `
      <div class="lx pk pk-f">
        <div class="ed-card pk-never">
          <div class="ed-h">${I('ban', 16)}<span><b>Never sold on Picker</b><small>Checked at listing, search and checkout</small></span></div>
          <ul class="pk-never__grid">${never.map(t => `<li>${I('ban', 12)}${t}</li>`).join('')}</ul>
        </div>
        <div class="pk-stack">${badges.map(([ic, t, b, tone]) => `<div class="ed-card pk-badge"><span class="pk-ico">${I(ic, 14)}</span><span><b>${t}</b><span class="ui-chip ui-chip--${tone}">${b}</span></span></div>`).join('')}</div>
      </div>`;
    },
    // Industry card: the notebook list, small
    pkRow: () => {
      const I = window.FI.icon;
      return `
      <div class="lx pk">
        <div class="ed-card pk-note pk-note--row">
          <div class="ed-h">${I('pen-line', 14)}<span><b>Your list</b><small>Typed, snapped, written or said</small></span></div>
          <ul class="pk-note__lines">${[['Milk, 2 L', '×2', 0], ['Wholemeal bread', '×1', 0], ['Bananas?', 'Check', 1]].map(([t, q, u]) => `<li class="${u ? 'is-unsure' : ''}"><span>${t}</span><small>${q}</small></li>`).join('')}</ul>
        </div>
        <div class="pk-orders pk-orders--row">${['Green Valley Grocers', 'Corner Bakery'].map((n, i) => `<div class="ed-card pk-order"><span class="pk-ico">${I('store', 14)}</span><span><b>${n}</b><small>Order ${i + 1}</small></span></div>`).join('')}</div>
      </div>`;
    },
    course: () => `
      <div class="ui-card ui-pos-a" style="--k:0;--l:0%;--t:4%;--wd:92%">
        <div class="ui-prompt">${SPARK}<span>Create a 13-week unit on workplace communication</span><i class="ui-caret"></i></div>
      </div>
      <div class="ui-card" style="--k:1;--l:8%;--t:28%;--wd:86%">
        <div class="ui-head"><b>Unit plan</b><span class="ui-chip ui-chip--blue">Draft for review</span></div>
        <ol class="ui-list">
          <li><span class="ui-num">W1</span>Communication basics<span class="ui-done">${CHECK}</span></li>
          <li><span class="ui-num">W2</span>Writing for the workplace<span class="ui-done">${CHECK}</span></li>
          <li><span class="ui-num">W3</span>Presenting ideas<span class="ui-chip ui-chip--violet">${SPARK}Generating</span></li>
          <li class="is-ghost"><span class="ui-num">W4</span><span class="ui-skel"></span></li>
        </ol>
      </div>`,
    marking: () => `
      <div class="ui-card" style="--k:0;--l:0%;--t:4%;--wd:84%">
        <div class="ui-head"><span class="ui-who">${avatar('MC', 'rose')}<span><b>Mia Chen</b><small>Assessment 2 · Business report</small></span></span><span class="ui-score">78<small>/100</small></span></div>
        <div class="ui-rubric">
          <div><span>Structure</span>${bar(90, 0)}<b>18/20</b></div>
          <div><span>Evidence</span>${bar(60, 1)}<b>12/20</b></div>
          <div><span>Clarity</span>${bar(75, 2)}<b>15/20</b></div>
        </div>
      </div>
      <div class="ui-card ui-card--ai" style="--k:1;--l:34%;--t:60%;--wd:64%">
        <div class="ui-ai-label">${SPARK}AI feedback</div>
        <p>Clear structure. Add one more source to support section 3.</p>
        <div class="ui-actions"><span class="ui-btn ui-btn--dark">Accept</span><span class="ui-btn">Edit</span></div>
      </div>`,
    lms: () => `
      <div class="ui-card" style="--k:0;--l:4%;--t:4%;--wd:88%">
        <div class="ui-head"><span><b>Diploma of Business</b><small>Module 4 of 8</small></span><span class="ui-chip ui-chip--green">52% complete</span></div>
        ${bar(52, 0)}
        <div class="ui-people">
          <div>${avatar('LP', 'blue')}<span>Liam Patel</span>${bar(84, 1)}<b>84%</b></div>
          <div>${avatar('AN', 'mint')}<span>Ava Nguyen</span>${bar(66, 2)}<b>66%</b></div>
          <div>${avatar('NS', 'amber')}<span>Noah Smith</span>${bar(41, 3)}<b>41%</b></div>
        </div>
      </div>
      <div class="ui-card ui-card--pill" style="--k:1;--l:46%;--t:78%;--wd:auto">
        <span class="ui-dot"></span>12 learners on track this week
      </div>`,
    sms: () => `
      <div class="ui-card" style="--k:0;--l:0%;--t:4%;--wd:90%">
        <div class="ui-head"><b>Students</b><span class="ui-chip">Term 2</span></div>
        <div class="ui-table">
          <div class="ui-tr ui-th"><span>Name</span><span>Status</span><span>Attendance</span></div>
          <div class="ui-tr"><span class="ui-who">${avatar('MC', 'rose')}Mia Chen</span><span class="ui-chip ui-chip--green">Enrolled</span><span>96%</span></div>
          <div class="ui-tr"><span class="ui-who">${avatar('LP', 'blue')}Liam Patel</span><span class="ui-chip ui-chip--orange">Pending</span><span>-</span></div>
          <div class="ui-tr"><span class="ui-who">${avatar('AN', 'mint')}Ava Nguyen</span><span class="ui-chip ui-chip--green">Enrolled</span><span>91%</span></div>
        </div>
      </div>
      <div class="ui-card" style="--k:1;--l:52%;--t:66%;--wd:46%">
        <div class="ui-stat"><small>Attendance today</small><b>94%</b></div>
        <div class="ui-spark-bars">${[60, 72, 68, 80, 76, 88, 94].map((h, i) => `<i style="--h:${h}%;--k:${i}"></i>`).join('')}</div>
      </div>`,
    plotara: () => `
      <div class="ui-card" style="--k:0;--l:0%;--t:2%;--wd:70%">
        <div class="ui-head"><span><b>14 Maple St</b><small>3 bed · 2 bath · 612 m²</small></span><span class="ui-chip ui-chip--blue">House</span></div>
        <svg class="ui-map" viewBox="0 0 240 110" aria-hidden="true">
          <defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="currentColor" stroke-width=".6"/></pattern></defs>
          <rect width="240" height="110" fill="url(#g)"/>
          <path class="ui-map__lot" d="M70 22 L168 16 L182 84 L84 94 Z"/>
          <circle class="ui-map__pin" cx="126" cy="54" r="5"/>
        </svg>
      </div>
      <div class="ui-card" style="--k:1;--l:44%;--t:56%;--wd:56%">
        <div class="ui-ai-label">${SPARK}Property file</div>
        <ol class="ui-list ui-list--tight">
          <li>Est. value<span class="ui-chip ui-chip--green">$1.15M</span></li>
          <li>Last sold<span class="ui-chip">2019</span></li>
          <li>Loan options<span class="ui-chip ui-chip--blue">Compare</span></li>
        </ol>
      </div>`,
    pulse: () => `
      <div class="ui-card" style="--k:0;--l:0%;--t:2%;--wd:88%">
        <div class="ui-prompt">${SPARK}<span>Launch post for our new oat latte, warm morning light</span><i class="ui-caret"></i></div>
      </div>
      <div class="ui-card ui-post" style="--k:1;--l:16%;--t:24%;--wd:36%">
        <div class="ui-post__img"></div>
        <span class="ui-skel"></span><span class="ui-skel ui-skel--short"></span>
      </div>
      <div class="ui-card ui-card--pill" style="--k:2;--l:58%;--t:44%;--wd:auto"><span class="ui-dot"></span>Scheduled · Mon 9:00</div>
      <div class="ui-card ui-card--pill" style="--k:3;--l:60%;--t:62%;--wd:auto">Instagram · 4:5</div>`,
    // Based on the HR Staffing Portal design (formee-design.github.io/.../hr-tool/hr-portal, Jobs overview):
    // "Needs you today" task list with status chips, and candidates by stage.
    hr: () => `
      <div class="ui-card" style="--k:0;--l:0%;--t:2%;--wd:88%">
        <div class="ui-head"><b>Needs you today</b><span class="ui-chip">4 tasks</span></div>
        <ol class="ui-list ui-list--tight ui-tasks">
          <li><span class="ui-ico ui-ico--red">${window.FI.icon('clipboard-check', 14)}</span><span class="ui-task"><b>3 interviews missing feedback</b><small>Panel feedback overdue</small></span><span class="ui-chip ui-chip--red">Overdue</span></li>
          <li><span class="ui-ico ui-ico--blue">${window.FI.icon('mail', 14)}</span><span class="ui-task"><b>2 offers need you</b><small>One offer expires in 24h</small></span><span class="ui-chip ui-chip--orange">Due today</span></li>
          <li><span class="ui-ico ui-ico--green">${window.FI.icon('shield-check', 14)}</span><span class="ui-task"><b>1 candidate ready to join</b><small>Pre-employment checks done</small></span><span class="ui-chip ui-chip--green">Ready</span></li>
        </ol>
      </div>
      <div class="ui-card" style="--k:1;--l:30%;--t:64%;--wd:68%">
        <div class="ui-head"><b>Candidates by stage</b></div>
        <div class="ui-pipe ui-pipe--4">
          <div><small>New</small><b>145</b></div>
          <div><small>Interview</small><b>24</b></div>
          <div><small>Offer</small><b>09</b></div>
          <div><small>Hired</small><b>03</b></div>
        </div>
      </div>`,
    // HR Module, "AI where it saves time" bento graphics, each a different form (2026-11-26):
    // score ring + result pills / email composer + brief bubble / session timeline / resume page + chat
    hrAiScore: () => `
      <div class="bx bx-review" style="--k:0;--l:12%;--t:7%;--wd:76%">
        <div class="bx-review__label">${SPARK}AI candidate review</div>
        <div class="bx-review__who">${avatar('SK', 'blue')}<span><b>Sarah Kim</b><small>Senior Lecturer</small></span><span class="ui-chip ui-chip--violet">Strong match</span></div>
        <div class="bx-review__score">
          <span class="bx-ring bx-ring--sm"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" class="bx-ring__track"/><circle cx="60" cy="60" r="50" class="bx-ring__fill" style="--p:.86"/></svg><span class="bx-ring__num"><b>86</b><small>Match score</small></span></span>
          <span class="bx-review__verdict"><b>A strong fit for this role</b><small>Experience and skills line up with the job description</small></span>
        </div>
        <ul class="bx-review__list">
          <li><span class="ui-ok">${CHECK}</span>8 years of teaching</li>
          <li><span class="ui-ok">${CHECK}</span>9 of 10 key skills</li>
          <li class="is-warn"><span class="ui-warn">!</span>Visa status to confirm</li>
        </ul>
      </div>`,
    // Request in, AI draft out (2026-11-26, from the user's reference): only the Write with AI button carries the sparkle.
    hrAiEmail: () => `
      <div class="bx bx-req" style="--k:0;--l:22%;--t:0%;--wd:56%"><small>Your request</small><b>Invite to a 2nd interview, Tue 10am</b></div>
      <span class="bx bx-down" style="--k:1;--l:calc(50% - 10px);--t:19.5%">${window.FI.icon('arrow-down', 20)}</span>
      <div class="bx bx-win bx-win--draft" style="--k:2;--l:6%;--t:27%;--wd:88%">
        <div class="bx-win__title">${window.FI.icon('mail', 18)}<b>Email draft</b><span class="ui-chip ui-chip--violet">AI-generated</span></div>
        <div class="bx-win__row"><small>To</small><span class="bx-to">${avatar('AM', 'blue')}Ava Martin</span></div>
        <div class="bx-win__row"><small>Subject</small><b>Second interview</b></div>
        <div class="bx-win__body"><p>Hi Ava,</p><p>Thank you for your time last week. We would like to invite you to a second interview on Tuesday at 10am.<span class="bx-caret"></span></p></div>
        <div class="bx-win__foot bx-win__foot--split"><span class="bx-btn bx-btn--ai">${SPARK}Write with AI</span><small>Draft · Not sent</small></div>
      </div>`,
    // AI-suggested workshop plan: sessions with learning outcomes, attendees and documents tracked, summary document (2026-11-26, from the user's reference)
    hrAiSessions: () => `
      <div class="bx bx-plan" style="--k:0;--l:7%;--t:6.8%;--wd:85.9%">
        <div class="bx-plan__head">${window.FI.icon('calendar', 22)}<span><b>Communication workshop</b><span class="ui-chip ui-chip--violet">AI-suggested plan</span></span></div>
        <ol class="bx-plan__steps">${[['Active listening', 'Sum up a colleague\'s point accurately'], ['Giving feedback', 'Give clear, kind feedback'], ['Handling conflict', 'Calm a tense conversation']].map(([t, o], i) => `
          <li><span class="bx-plan__num">0${i + 1}</span><span><b>${t}</b><small><em>Learning outcome:</em> ${o}</small></span></li>`).join('')}
        </ol>
        <div class="bx-plan__foot"><span class="bx-plan__people">${avatar('A', 'blue')}${avatar('M', 'rose')}${avatar('J', 'mint')}12 attendees</span><span class="bx-plan__docs">${window.FI.icon('file-check', 16)}Required documents tracked</span></div>
      </div>
      <div class="bx bx-sumdoc" style="--k:1;--l:51.9%;--t:77%;--wd:48%">${window.FI.icon('file-text', 22)}<span><b>Summary document</b><small>Communication workshop</small></span>${window.FI.icon('download', 18)}</div>`,
    // Approvals inbox by type + one person's shift against their clock-in (2026-11-26, from the user's reference).
    // Positions from Figma 1178:777 (2026-11-27), converted to the scene box (the stage keeps its padding): the shift card overlaps the inbox's lower right corner by about 25px.
    hrApprovals: () => `
      <div class="bx bx-inbox" style="--k:0;--l:4%;--t:6.2%;--wd:74%">
        <div class="bx-inbox__head"><b>Approvals inbox</b><span class="ui-chip ui-chip--violet">10 pending</span></div>
        <div class="bx-inbox__grid">${[['calendar', 'Leave', 4], ['briefcase', 'Business trip', 1], ['clock', 'Overtime', 3], ['receipt', 'Reimbursement', 2]].map(([ic, t, n]) => `
          <div>${window.FI.icon(ic, 22)}<span><small>${t}</small><b>${n}<em>pending</em></b></span></div>`).join('')}
        </div>
      </div>
      <div class="bx bx-shift" style="--k:1;--l:24%;--t:53.8%;--wd:72%">
        <div class="bx-shift__head">${avatar('PR', 'mint')}<b>Priya R.</b><small>Today</small></div>
        <div class="bx-shift__times"><span><small>Shift starts</small><b>09:00</b></span><span><small>Clock in</small><b>09:12</b></span><span><small>Clock out</small><b>18:05</b></span></div>
        <div class="bx-shift__foot"><span class="bx-shift__track"><i></i></span><span class="ui-chip ui-chip--orange">${window.FI.icon('clock', 12)}12 mins late</span></div>
      </div>`,
    hrAiAssist: () => `
      <div class="bx bx-doc" style="--k:0;--l:6%;--t:6%;--wd:40%">
        <b>Resume</b><small>Daniel Lee</small>
        <i style="--w:90%"></i><i style="--w:72%"></i><i class="is-hit" style="--w:84%"></i><i style="--w:66%"></i><i style="--w:80%"></i>
      </div>
      <div class="bx bx-chat bx-chat--q" style="--k:1;--l:50%;--t:16%;--wd:44%">Does he hold a teaching registration?</div>
      <div class="bx bx-chat bx-chat--a" style="--k:2;--l:44%;--t:44%;--wd:50%">${SPARK}Yes. A current registration is listed, renewed in 2025.</div>`,
    // Crew OS: the AI team's day at a glance (proposal: operations dashboard + childcare sample "Sunny Days").
    // Roles each finish their routine, one hands work on, one decision comes to the owner. (2026-11-26, from the user's sketch)
    crewos: () => `
      <div class="bx bx-team" style="--k:0;--l:4%;--t:5%;--wd:88%">
        <div class="bx-team__head"><span class="bx-team__logo">${window.FI.icon('layers', 18)}</span><span><b>Your AI team at work</b><small>Sunny Days Early Learning</small></span><span class="ui-chip ui-chip--violet">${SPARK}7 agents</span></div>
        <div class="bx-team__roles">
          <div><span class="bx-team__role">${window.FI.icon('headset', 16)}Reception<i></i></span><span class="bx-team__done"><span class="ui-ok">${CHECK}</span>3 tours booked</span></div>
          <div><span class="bx-team__role">${window.FI.icon('calculator', 16)}Accounts<i></i></span><span class="bx-team__done"><span class="ui-ok">${CHECK}</span>42 payments matched</span></div>
          <div><span class="bx-team__role">${window.FI.icon('users', 16)}HR<i></i></span><span class="bx-team__done"><span class="ui-ok">${CHECK}</span>Relief shift filled</span><span class="bx-team__handoff">${window.FI.icon('arrow-right', 12)}Agent handoff</span></div>
        </div>
        <div class="bx-team__foot"><span class="ui-ok">${CHECK}</span>Daily summary sent to owner</div>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:46%;--t:58%;--wd:50%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Needs your decision</span>
        <b>Fee waiver request</b>
        <small>$480 · Awaiting approval</small>
        <div class="bx-decide__btns"><span class="bx-btn">Review request</span><span class="bx-decide__alt">Reassign</span></div>
      </div>`,
    // Crew OS tool page feature visuals (2026-11-27). Mock data from the CrewOS proposal's childcare sample ("Sunny Days").
    // 1. One description in, a proposed org chart out
    crewDesign: () => `
      <div class="bx bx-req bx-req--wrap" style="--k:0;--l:14%;--t:0%;--wd:72%"><small>Your business</small><b>A childcare centre with 3 rooms, 40 families and a small office team</b></div>
      <span class="bx bx-down" style="--k:1;--l:calc(50% - 10px);--t:23.5%">${window.FI.icon('arrow-down', 20)}</span>
      <div class="bx bx-org" style="--k:2;--l:6%;--t:31%;--wd:88%">
        <div class="bx-org__head">${window.FI.icon('network', 18)}<b>Proposed AI team</b><span class="ui-chip ui-chip--violet">7 roles</span></div>
        <div class="bx-org__tree">
          <span class="bx-org__node bx-org__node--top">${window.FI.icon('layers', 14)}CEO agent</span>
          <div class="bx-org__row">
            <span class="bx-org__node">${window.FI.icon('headset', 14)}Reception</span>
            <span class="bx-org__node">${window.FI.icon('calculator', 14)}Accounts</span>
            <span class="bx-org__node">${window.FI.icon('users', 14)}HR</span>
          </div>
        </div>
        <div class="bx-org__foot"><span>+ Room leaders, Compliance, Operations</span><span class="bx-org__edit">Edit before going live</span></div>
      </div>`,
    // 2. Learns your procedures, then passes a role check and a practice week
    crewTrain: () => `
      <div class="bx bx-docs" style="--k:0;--l:4%;--t:6%;--wd:64%">
        <div class="bx-docs__head">${window.FI.icon('book-open', 18)}<b>Your procedures</b><span class="ui-chip ui-chip--violet">3 learned</span></div>
        <ul>${[['Enrolment procedure', 'docx'], ['Fee and payment policy', 'docx'], ['Incident reporting', 'md']].map(([n, t]) => `
          <li>${window.FI.icon('file-text', 16)}<span>${n}<small>.${t}</small></span><span class="ui-ok">${CHECK}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-pass" style="--k:1;--l:36%;--t:52%;--wd:60%">
        <span class="bx-ring bx-ring--sm"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" class="bx-ring__track"/><circle cx="60" cy="60" r="50" class="bx-ring__fill" style="--p:.94"/></svg><span class="bx-ring__num"><b>94</b><small>Role check</small></span></span>
        <span class="bx-pass__text"><b>Accounts agent passed</b><small>Pass mark 90 of 100</small><span class="ui-chip ui-chip--green">Practice week 34 of 34</span></span>
      </div>`,
    // 3. Autonomy one step at a time, risky work comes to a person, pause any agent
    crewControl: () => `
      <div class="bx bx-auto" style="--k:0;--l:4%;--t:6%;--wd:68%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('calculator', 16)}</span><b>Accounts agent</b><span class="ui-chip ui-chip--green">Live</span></div>
        <small class="bx-auto__label">Autonomy</small>
        <div class="bx-auto__seg"><span>Suggest only</span><span class="is-on">Act and report</span><span>Full auto</span></div>
        <div class="bx-auto__pause"><span>Pause this agent</span><i class="bx-toggle"></i></div>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:44%;--t:51%;--wd:52%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Needs your decision</span>
        <b>Refund request</b>
        <small>$620 · Above your $500 limit</small>
        <div class="bx-decide__btns"><span class="bx-btn">Approve</span><span class="bx-decide__alt">Reject</span></div>
      </div>`,
    // 4. The owner's daily summary
    crewSummary: () => `
      <div class="bx bx-daily" style="--k:0;--l:8%;--t:5%;--wd:84%">
        <div class="bx-daily__head">${window.FI.icon('file-text', 18)}<span><b>Daily summary</b><small>Sunny Days Early Learning · Thursday</small></span><span class="ui-chip ui-chip--violet">Sent to owner</span></div>
        <div class="bx-daily__kpis"><div><b>128</b><small>tasks done</small></div><div><b>94%</b><small>without a person</small></div><div><b>3</b><small>exceptions</small></div></div>
        <ul class="bx-daily__list">
          <li>${window.FI.icon('headset', 14)}<span>Reception</span><b>3 tours booked</b></li>
          <li>${window.FI.icon('calculator', 14)}<span>Accounts</span><b>42 payments matched</b></li>
          <li>${window.FI.icon('users', 14)}<span>HR</span><b>Relief shift filled</b></li>
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:50%;--t:84%">${window.FI.icon('shield-check', 14)}1 exception waiting for you</div>`,
    // BlueGen visuals (2026-11-27). Mock data from the BlueGen build's childcare sample ("Sunny Days", Point Cook).
    // BlueGen only checks and enriches data you already hold: nothing here suggests scraping or web lookups.
    bgHero: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:5%;--t:6%;--wd:90%">
        <div class="bx-docs__head">${window.FI.icon('list-checks', 18)}<span><b>Today's batch</b><small>Point Cook parents · Sunny Days</small></span><span class="ui-chip ui-chip--violet">20 leads</span></div>
        <ul>${[['SR', 'mint', 'Sara Reid', 92, 'Genuine', 'green'], ['AL', 'rose', 'Amy Lee', 88, 'Genuine', 'green'], ['RP', 'amber', 'Raj Patel', 81, 'No LinkedIn', '']].map(([i, t, n, q, c, k]) => `
          <li>${avatar(i, t)}<span>${n}</span><span class="bx-q"><i style="--w:${q}%"></i><b>${q}</b></span><span class="ui-chip${k ? ' ui-chip--' + k : ''}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:46%;--t:80%">${window.FI.icon('shield-check', 14)}18 messages approved for today</div>`,
    bgImport: () => `
      <div class="bx bx-docs" style="--k:0;--l:4%;--t:6%;--wd:66%">
        <div class="bx-docs__head">${window.FI.icon('file-text', 18)}<span><b>crm-export.csv</b><small>2,480 rows imported</small></span></div>
        <ul>${['Names, phones and addresses tidied', '312 duplicates merged', '18 on your suppression list skipped'].map(x => `
          <li>${window.FI.icon('check', 16)}<span>${x}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-pass" style="--k:1;--l:38%;--t:56%;--wd:58%">
        <span class="bx-ring bx-ring--sm"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" class="bx-ring__track"/><circle cx="60" cy="60" r="50" class="bx-ring__fill" style="--p:.87"/></svg><span class="bx-ring__num"><b>87%</b><small>Ready</small></span></span>
        <span class="bx-pass__text"><b>2,150 leads ready</b><small>Every field keeps its source</small><span class="ui-chip ui-chip--green">Checked</span></span>
      </div>`,
    bgCheck: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:4%;--t:6%;--wd:70%">
        <div class="bx-docs__head">${window.FI.icon('id-card', 18)}<span><b>LinkedIn address check</b><small>Against your reference data</small></span></div>
        <ul>${[['SR', 'mint', 'Sara Reid', 'Genuine', 'green'], ['TB', 'amber', 'Tom Byrne', 'Suspect', 'red'], ['AL', 'rose', 'Amy Lee', 'Genuine', 'green'], ['JM', 'blue', 'Jo Marsh', 'Unverifiable', '']].map(([i, t, n, c, k]) => `
          <li>${avatar(i, t)}<span>${n}</span><span class="ui-chip${k ? ' ui-chip--' + k : ''}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:46%;--t:46%;--wd:50%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Sent to a reviewer</span>
        <b>Tom Byrne · Suspect</b>
        <small>Address does not match the reference record</small>
        <div class="bx-decide__btns"><span class="bx-btn">Mark genuine</span><span class="bx-decide__alt">Keep suspect</span></div>
      </div>`,
    bgTarget: () => `
      <div class="bx bx-auto" style="--k:0;--l:4%;--t:8%;--wd:72%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('radar', 16)}</span><span><b>Point Cook parents</b><small class="bx-sub">Saved audience · Sunny Days</small></span></div>
        <small class="bx-auto__label">Filters</small>
        <div class="bx-chips"><span>Childcare</span><span>Within 15 km</span><span>Children 0 to 5</span><span>20 leads a day</span></div>
        <div class="bx-auto__pause"><span>Ranked by quality score</span><b class="bx-strong">1,120 match</b></div>
      </div>
      <div class="bx bx-say" style="--k:1;--l:40%;--t:78%">${window.FI.icon('check', 14)}Today's batch delivered · 20 leads · 8:00 am</div>`,
    bgOutreach: () => `
      <div class="bx bx-win bx-win--draft" style="--k:0;--l:4%;--t:4%;--wd:74%">
        <div class="bx-win__title">${window.FI.icon('mail', 18)}<b>Message draft</b><span class="ui-chip ui-chip--violet">SMS</span></div>
        <div class="bx-win__row"><small>To</small><b>Point Cook parents · 20</b></div>
        <div class="bx-win__body"><p>Hi Sara, Sunny Days has three places open for 2027. Reply BOOK for a tour, or STOP to opt out.</p></div>
        <div class="bx-win__foot bx-win__foot--split"><small>From a template</small><small>Waiting for approval</small></div>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:46%;--t:58%;--wd:50%">
        <span class="bx-decide__tag bx-decide__tag--ok">${CHECK}Approved by a second person</span>
        <b>Rita approved 20 messages</b>
        <small>Opt-outs are removed before sending</small>
      </div>`,
    // Security visuals (2026-11-27). DRAFT: the CEO material only says "AI video security and monitoring" (BigBrother) and
    // "AI watchdog for your security" (Security Watchdog); features and data here are placeholders to confirm. Camera tiles are drawn, not footage.
    bbHero: () => `
      <div class="bx bx-wall" style="--k:0;--l:4%;--t:5%;--wd:62%">
        <div class="bx-docs__head">${window.FI.icon('cctv', 18)}<span><b>All cameras</b><small>Riverside site · live</small></span><span class="ui-chip ui-chip--green">12 online</span></div>
        <div class="bx-wall__grid">${['Front gate', 'Loading dock', 'Car park', 'Reception'].map((c, i) => `<span class="bx-cam${i === 1 ? ' is-hit' : ''}"><i></i><small>${c}</small></span>`).join('')}</div>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:46%;--t:50%;--wd:50%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Person after hours</span>
        <b>Loading dock · Camera 3</b>
        <small>22:14 · clip saved</small>
        <div class="bx-decide__btns"><span class="bx-btn">View clip</span><span class="bx-decide__alt">Dismiss</span></div>
      </div>`,
    bbWall: () => `
      <div class="bx bx-wall bx-wall--6" style="--k:0;--l:6%;--t:6%;--wd:88%">
        <div class="bx-docs__head">${window.FI.icon('cctv', 18)}<span><b>All cameras</b><small>3 sites · 18 cameras</small></span><span class="ui-chip ui-chip--green">18 online</span></div>
        <div class="bx-wall__grid">${['Front gate', 'Loading dock', 'Car park', 'Reception', 'Store room', 'Side lane'].map((c, i) => `<span class="bx-cam${i === 4 ? ' is-hit' : ''}"><i></i><small>${c}</small></span>`).join('')}</div>
      </div>`,
    bbDetect: () => `
      <div class="bx bx-cam bx-cam--big is-hit" style="--k:0;--l:4%;--t:6%;--wd:70%"><i></i><span class="bx-cam__box"><em>Person · 94%</em></span><small>Store room · Camera 5 · 21:48</small></div>
      <div class="bx bx-auto" style="--k:1;--l:50%;--t:50%;--wd:48%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('radar', 16)}</span><b>Store room rules</b></div>
        <div class="bx-chips"><span>People after 9 pm</span><span>Vehicles in lane</span><span>Door left open</span></div>
      </div>`,
    bbAlert: () => `
      <div class="bx bx-decide" style="--k:0;--l:6%;--t:8%;--wd:58%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Door left open</span>
        <b>Side lane · Camera 6</b>
        <small>Open for 12 minutes · 23:02</small>
        <div class="bx-decide__btns"><span class="bx-btn">View clip</span><span class="bx-decide__alt">Assign</span></div>
      </div>
      <div class="bx bx-docs" style="--k:1;--l:36%;--t:47%;--wd:60%">
        <div class="bx-docs__head">${window.FI.icon('users', 18)}<span><b>Sent to</b><small>Night shift rules</small></span></div>
        <ul><li>${window.FI.icon('check', 16)}<span>Guard on site · 23:02</span></li><li>${window.FI.icon('check', 16)}<span>Security manager · 23:05</span></li></ul>
      </div>`,
    bbPrivacy: () => `
      <div class="bx bx-cam bx-cam--big" style="--k:0;--l:4%;--t:6%;--wd:60%"><i></i><span class="bx-cam__blur"></span><small>Reception · Camera 4</small></div>
      <div class="bx bx-auto" style="--k:1;--l:44%;--t:36%;--wd:52%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('lock', 16)}</span><b>Privacy settings</b></div>
        <div class="bx-auto__pause"><span>Blur faces</span><i class="bx-toggle is-on"></i></div>
        <div class="bx-auto__pause"><span>Keep footage</span><b class="bx-strong">30 days</b></div>
        <div class="bx-auto__pause"><span>Who can view</span><b class="bx-strong">Security team</b></div>
      </div>`,
    swHero: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:5%;--t:6%;--wd:72%">
        <div class="bx-docs__head">${window.FI.icon('shield-check', 18)}<span><b>Security health</b><small>3 sites · checked every 5 minutes</small></span></div>
        <ul>${[['Riverside', '18 of 18 cameras', 'All good', 'green'], ['Northgate', '11 of 12 cameras', '1 offline', 'red'], ['Head office', 'Doors and alarms', 'All good', 'green']].map(([n, d, c, k]) => `
          <li>${window.FI.icon('map-pin', 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip ui-chip--${k}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:42%;--t:78%">${window.FI.icon('shield-alert', 14)}Northgate camera 7 offline · manager told</div>`,
    swHealth: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:5%;--t:6%;--wd:76%">
        <div class="bx-docs__head">${window.FI.icon('activity', 18)}<span><b>Northgate site</b><small>Last check 2 minutes ago</small></span></div>
        <ul>${[['cctv', 'Cameras', '11 of 12 online', '1 offline', 'red'], ['lock', 'Doors', '8 of 8 locked', 'All good', 'green'], ['shield-check', 'Alarm', 'Armed', 'All good', 'green'], ['clock', 'Recorder', '29 days stored', 'All good', 'green']].map(([ic, n, d, c, k]) => `
          <li>${window.FI.icon(ic, 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip ui-chip--${k}">${c}</span></li>`).join('')}
        </ul>
      </div>`,
    swPattern: () => `
      <div class="bx bx-trend" style="--k:0;--l:5%;--t:6%;--wd:78%">
        <div class="bx-docs__head">${window.FI.icon('activity', 18)}<span><b>Door 4 openings</b><small>Last 7 nights · 8 pm to 6 am</small></span></div>
        <div class="bx-trend__bars">${[2, 1, 3, 2, 1, 2, 9].map((v, i) => `<span class="${i === 6 ? 'is-hit' : ''}" style="--v:${v / 9}"><i></i><small>${['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</small></span>`).join('')}</div>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:46%;--t:60%;--wd:50%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Unusual activity</span>
        <b>Door 4 opened 9 times</b>
        <small>Usually 1 or 2 a night</small>
      </div>`,
    swEscalate: () => `
      <div class="bx bx-plan" style="--k:0;--l:7%;--t:6%;--wd:80%">
        <div class="bx-plan__head">${window.FI.icon('shield-alert', 22)}<span><b>Alarm at Northgate</b><span class="ui-chip ui-chip--violet">Escalation rule</span></span></div>
        <ol class="bx-plan__steps">${[['Guard on site', 'Told at 02:10 · no reply in 5 minutes'], ['Security manager', 'Told at 02:15 · acknowledged'], ['Owner', 'Only if the manager does not reply']].map(([t, o], i) => `
          <li><span class="bx-plan__num">0${i + 1}</span><span><b>${t}</b><small>${o}</small></span></li>`).join('')}
        </ol>
      </div>`,
    swReport: () => `
      <div class="bx bx-daily" style="--k:0;--l:8%;--t:5%;--wd:84%">
        <div class="bx-daily__head">${window.FI.icon('file-text', 18)}<span><b>Weekly security report</b><small>3 sites · 21 to 27 November</small></span><span class="ui-chip ui-chip--violet">Sent to owner</span></div>
        <div class="bx-daily__kpis"><div><b>14</b><small>alerts</small></div><div><b>4 min</b><small>to respond</small></div><div><b>99.6%</b><small>uptime</small></div></div>
        <ul class="bx-daily__list">
          <li>${window.FI.icon('shield-alert', 14)}<span>Northgate</span><b>Alarm, resolved</b></li>
          <li>${window.FI.icon('cctv', 14)}<span>Riverside</span><b>Door left open, closed</b></li>
          <li>${window.FI.icon('activity', 14)}<span>Head office</span><b>No incidents</b></li>
        </ul>
      </div>`,
    lumina: () => `
      <div class="ui-card" style="--k:0;--l:2%;--t:2%;--wd:80%">
        <div class="ui-head"><span class="ui-who">${avatar('Lu', 'amber')}<span><b>Lumina</b><small>Reading time with Ella, 6</small></span></span><span class="ui-chip ui-chip--green">Kid-safe</span></div>
        <div class="ui-bubble ui-bubble--in">Why do leaves change colour?</div>
        <div class="ui-bubble ui-bubble--out">${SPARK}Great question! In autumn, trees stop making green chlorophyll, so yellow and orange show through.</div>
      </div>
      <div class="ui-card ui-card--pill" style="--k:1;--l:40%;--t:80%;--wd:auto"><span class="ui-dot"></span>3 new words learned today</div>`,
    bigbrother: () => `
      <div class="ui-card" style="--k:0;--l:0%;--t:2%;--wd:90%">
        <div class="ui-head"><b>Live cameras</b><span class="ui-chip ui-chip--red"><span class="ui-rec"></span>4 live</span></div>
        <div class="ui-cams">${[0, 1, 2, 3].map(k => `<i style="--k:${k}">${k === 1 ? '<span class="ui-detect">Person · 98%</span>' : ''}<small>Cam ${k + 1}</small></i>`).join('')}</div>
      </div>
      <div class="ui-card ui-card--pill" style="--k:1;--l:36%;--t:84%;--wd:auto"><span class="ui-dot"></span>Loading dock · motion after hours</div>`,
    secwatch: () => `
      <div class="ui-card" style="--k:0;--l:0%;--t:2%;--wd:88%">
        <div class="ui-head"><b>AI agent activity</b><span class="ui-chip">Today</span></div>
        <ol class="ui-list ui-list--tight">
          <li><span class="ui-ok">${CHECK}</span>Accounts agent drafted 12 invoices<span class="ui-chip ui-chip--green">OK</span></li>
          <li><span class="ui-ok">${CHECK}</span>HR agent updated the roster<span class="ui-chip ui-chip--green">OK</span></li>
          <li><span class="ui-warn">!</span>Payments agent: new payee<span class="ui-chip ui-chip--red">Held</span></li>
        </ol>
      </div>
      <div class="ui-card ui-card--alert" style="--k:1;--l:34%;--t:62%;--wd:62%">
        <div class="ui-ai-label ui-ai-label--red">Needs approval</div>
        <p>Pay $4,800 to a new supplier?</p>
        <div class="ui-actions"><span class="ui-btn ui-btn--dark">Approve</span><span class="ui-btn">Stop agent</span></div>
      </div>`,
    robotics: () => `
      <div class="ui-card" style="--k:0;--l:2%;--t:2%;--wd:84%">
        <div class="ui-head"><span class="ui-who">${avatar('R2', 'blue')}<span><b>Robo · Room 2</b><small>Story time, 10:00</small></span></span><span class="ui-chip ui-chip--green">Active</span></div>
        <div class="ui-rubric">
          <div><span>Battery</span>${bar(82, 0)}<b>82%</b></div>
          <div><span>Engagement</span>${bar(68, 1)}<b>68%</b></div>
        </div>
      </div>
      <div class="ui-card" style="--k:1;--l:40%;--t:62%;--wd:58%">
        <div class="ui-ai-label">${SPARK}Next up</div>
        <p>11:30 · Counting game with Room 3</p>
      </div>`,
    agedcare: () => `
      <div class="ui-card" style="--k:0;--l:0%;--t:2%;--wd:88%">
        <div class="ui-head"><span class="ui-who">${avatar('MW', 'mint')}<span><b>Margaret W.</b><small>Room 14 · Care plan</small></span></span><span class="ui-chip">Morning round</span></div>
        <ol class="ui-list ui-list--tight">
          <li><span class="ui-ok">${CHECK}</span>Medication given, 8:05</li>
          <li><span class="ui-ok">${CHECK}</span>Breakfast, ate well</li>
          <li><span class="ui-warn">!</span>Fall risk up after a restless night<span class="ui-chip ui-chip--orange">Watch</span></li>
        </ol>
      </div>
      <div class="ui-card ui-card--pill" style="--k:1;--l:40%;--t:82%;--wd:auto"><span class="ui-dot"></span>Family update sent</div>`,
    rights: () => `
      <div class="ui-card" style="--k:0;--l:2%;--t:2%;--wd:84%">
        <div class="ui-head"><b>AI rights check</b><span class="ui-chip ui-chip--violet">Lounge 1</span></div>
        <ol class="ui-list ui-list--tight">
          <li><span class="ui-ok">${CHECK}</span>Consent active: falls alerts</li>
          <li><span class="ui-ok">${CHECK}</span>Shared area, faces blurred on site</li>
          <li><span class="ui-warn">!</span>Possible fall: staff to confirm<span class="ui-chip ui-chip--orange">Review</span></li>
        </ol>
      </div>
      <div class="ui-card ui-card--pill" style="--k:1;--l:34%;--t:80%;--wd:auto">Aged care · Hospitals · Dental</div>`,
    primeform: () => `
      <div class="ui-card" style="--k:0;--l:2%;--t:2%;--wd:84%">
        <div class="ui-head"><span class="ui-who">${avatar('JK', 'blue')}<span><b>Jordan Kim</b><small>Football · Training</small></span></span><span class="ui-score">142<small> bpm</small></span></div>
        <div class="ui-rubric">
          <div><span>Load</span>${bar(72, 0)}<b>72%</b></div>
          <div><span>Recovery</span>${bar(58, 1)}<b>58%</b></div>
        </div>
      </div>
      <div class="ui-card ui-card--chips" style="--k:1;--l:20%;--t:70%;--wd:auto">${['Football', 'Tennis', 'Swimming', 'Basketball', '+26'].map((t, i) => `<span class="ui-chip${i === 0 ? ' ui-chip--blue' : ''}">${t}</span>`).join('')}</div>`,
    leads: () => `
      <div class="ui-card" style="--k:0;--l:0%;--t:2%;--wd:90%">
        <div class="ui-head"><b>Lead list · 1,240</b><span class="ui-chip ui-chip--violet">${SPARK}Checking</span></div>
        <div class="ui-table">
          <div class="ui-tr ui-th"><span>Contact</span><span>Quality</span><span>Status</span></div>
          <div class="ui-tr"><span class="ui-who">${avatar('SR', 'mint')}Sara Reid</span><span class="ui-chip ui-chip--green">High</span><span>Ready</span></div>
          <div class="ui-tr"><span class="ui-who">${avatar('TB', 'amber')}Tom Byrne</span><span class="ui-chip ui-chip--orange">Duplicate</span><span>Merged</span></div>
          <div class="ui-tr"><span class="ui-who">${avatar('AL', 'rose')}Amy Lee</span><span class="ui-chip ui-chip--red">Missing</span><span>Fix</span></div>
        </div>
      </div>
      <div class="ui-card ui-card--pill" style="--k:1;--l:30%;--t:84%;--wd:auto"><span class="ui-dot"></span>12 messages waiting for approval</div>`,
    // AI Human Rights Stack visuals (2026-11-28), from the CEO's Aged Care Build documents. Names and times are made up.
    hrsHero: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:4%;--t:5%;--wd:70%">
        <div class="bx-docs__head">${window.FI.icon('shield-check', 18)}<span><b>Before the AI acts</b><small>Lounge 1 · falls alerts</small></span></div>
        <ul>${[['hand-heart', 'Consent', 'Active'], ['map-pin', 'Location', 'Shared area'], ['clipboard-check', 'Model', 'Approved']].map(([ic, n, d]) => `
          <li>${window.FI.icon(ic, 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip ui-chip--green">Pass</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:44%;--t:60%;--wd:52%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Possible fall</span>
        <b>Lounge 1 · 10:42</b>
        <small>A staff member confirms before anything else</small>
        <div class="bx-decide__btns"><span class="bx-btn">On my way</span><span class="bx-decide__alt">Not a fall</span></div>
      </div>`,
    hrsAlert: () => `
      <div class="bx bx-cam bx-cam--big" style="--k:0;--l:4%;--t:6%;--wd:64%"><i></i><span class="bx-cam__blur"></span><small>Lounge 1 · faces and bodies blurred on site</small></div>
      <div class="bx bx-docs" style="--k:1;--l:44%;--t:52%;--wd:52%">
        <div class="bx-docs__head">${window.FI.icon('mail', 18)}<span><b>Sent to staff</b><small>An event, not footage</small></span></div>
        <ul><li>${window.FI.icon('check', 16)}<span>Possible fall · Lounge 1</span></li><li>${window.FI.icon('check', 16)}<span>No video left the building</span></li></ul>
      </div>`,
    hrsConsent: () => `
      <div class="bx bx-auto" style="--k:0;--l:5%;--t:6%;--wd:72%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('hand-heart', 16)}</span><span><b>Consent · Margaret T.</b><small class="bx-sub">Decided by her daughter, as guardian</small></span></div>
        <div class="bx-auto__pause"><span>Falls alerts in shared areas</span><i class="bx-toggle is-on"></i></div>
        <div class="bx-auto__pause"><span>Help drafting care notes</span><i class="bx-toggle is-on"></i></div>
        <div class="bx-auto__pause"><span>Speech translation</span><i class="bx-toggle"></i></div>
      </div>
      <div class="bx bx-say" style="--k:1;--l:30%;--t:80%">${window.FI.icon('rotate-ccw', 14)}Change any choice at any time</div>`,
    hrsReview: () => `
      <div class="bx bx-win bx-win--draft" style="--k:0;--l:4%;--t:5%;--wd:72%">
        <div class="bx-win__title">${window.FI.icon('file-text', 18)}<b>Care-note draft</b><span class="ui-chip ui-chip--violet">Needs review</span></div>
        <div class="bx-win__body"><p>Ate most of lunch and walked to the garden with a frame.</p></div>
        <div class="bx-win__foot bx-win__foot--split"><small>Why: summed up two staff notes</small><small>No clinical advice</small></div>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:44%;--t:56%;--wd:52%">
        <span class="bx-decide__tag bx-decide__tag--ok">${window.FI.icon('check', 14)}Changed by a nurse</span>
        <b>Went to the garden by wheelchair</b>
        <small>Reason and change saved to the record</small>
      </div>`,
    hrsDashboard: () => `
      <div class="bx bx-daily" style="--k:0;--l:6%;--t:14%;--wd:86%">
        <div class="bx-daily__head">${window.FI.icon('users', 18)}<span><b>Rights dashboard</b><small>Family view · Margaret T.</small></span><span class="ui-chip ui-chip--violet">Large text</span></div>
        <div class="bx-chips"><span>Manager</span><span>Regulator</span><span class="is-on">Family</span></div>
        <ul class="bx-daily__list">
          <li>${window.FI.icon('hand-heart', 14)}<span>Consent choices</span><b>2 on, 1 off</b></li>
          <li>${window.FI.icon('activity', 14)}<span>AI activity this week</span><b>3 alerts, all confirmed</b></li>
          <li>${window.FI.icon('scale', 14)}<span>Object or appeal</span><b>Ask a person to review</b></li>
        </ul>
      </div>`,
    // Security Watchdog visuals (2026-11-28), from the CEO's watchdog folder (AI agent oversight). Agent names and amounts are made up.
    // Watchdog feature visuals v2 (2026-11-30): still drawings. Agent names and amounts are made up.
    // A checklist for every agent: one agent's actions sorted into allowed, needs approval and never, with its limits.
    wdRules: () => {
      const I = window.FI.icon;
      const cols = [['Allowed', 'ok', ['Read invoices', 'Draft payment run', 'Match receipts']], ['Needs approval', 'hold', ['Pay over $5,000', 'Change supplier details', 'Export over 50 rows']], ['Never', 'no', ['Change bank details alone', 'Send data outside', 'Delete records']]];
      return `
      <div class="lx wd-rules">
        <div class="wd-agent">${I('bot', 16)}<b>Invoice bot</b><small>Accounting agent · checklist v3</small></div>
        <div class="wd-cols">${cols.map(([t, k, items]) => `
          <div class="wd-col wd-col--${k}"><b>${t}</b>${items.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}
        </div>
        <div class="wd-limits"><span>Spend limit<b>$5,000 per payment</b></span><span>Model budget<b>$40 a day</b></span></div>
      </div>`;
    },
    // Approvals and a kill switch: one held action with what would change, and the three choices.
    wdHold: () => {
      const I = window.FI.icon;
      return `
      <div class="lx wd-hold">
        <span class="wd-pauseall">${I('pause', 14)}Pause all agents</span>
        <div class="wd-req">
          <div class="wd-req__head"><span class="wd-req__ico">${I('pause', 16)}</span><span><b>Invoice bot is paused</b><small>Waiting for a person · P1</small></span></div>
          <p class="wd-req__what">Wants to change a supplier’s bank details</p>
          <div class="wd-diff"><span><small>Now</small>BSB ••• 214 · Acct ••••• 8810</span>${I('arrow-right', 14)}<span class="is-new"><small>Requested</small>BSB ••• 067 · Acct ••••• 3392</span></div>
          <div class="wd-req__btns"><span class="wd-b">Approve once</span><span class="wd-b wd-b--line">Keep paused</span><span class="wd-b wd-b--kill">${I('octagon-x', 14)}Kill</span></div>
        </div>
        <small class="wd-note">Kill revokes all of the agent’s access</small>
      </div>`;
    },
    // Alerts that move up the chain: who hears first, and who next if nobody answers.
    wdLadder: () => {
      const I = window.FI.icon;
      const steps = [['0 min', 'Finance lead', 'SMS and push', 'smartphone', 'is-now'], ['+10 min', 'IT lead', 'Phone call', 'phone', ''], ['+20 min', 'Director', 'Phone call and email', 'phone', '']];
      return `
      <div class="lx wd-ladder">
        <div class="wd-alert"><span class="bs-p bs-p--P1">P1</span><b>Supplier bank details change held</b><small>Invoice bot · 02:14</small></div>
        <ol class="wd-steps">${steps.map(([t, who, ch, ic, k]) => `
          <li class="${k}"><span class="wd-steps__t">${t}</span><span class="wd-steps__dot"></span><span class="wd-steps__card">${I(ic, 14)}<span><b>${who}</b><small>${ch}</small></span>${k ? '<span class="ui-chip ui-chip--orange">No answer</span>' : ''}</span></li>`).join('')}
        </ol>
        <span class="wd-quiet">${I('bell', 14)}P1 alerts ignore quiet hours</span>
      </div>`;
    },
    // Daily report and audit log: linked blocks, each holding the fingerprint of the one before, and the morning summary.
    wdChain: () => {
      const I = window.FI.icon;
      const blocks = [['01:58', 'Payment run drafted', '8c1f'], ['02:14', 'Bank change held', 'a3e9'], ['02:21', 'Approved once by J. Lee', '5d70'], ['07:00', 'Daily report sent', 'e2b4']];
      return `
      <div class="lx wd-chain">
        <div class="wd-blocks">${blocks.map(([t, e, h], i) => `
          ${i ? `<span class="wd-link">${I('link', 14)}</span>` : ''}
          <div class="wd-block"><small>${t}</small><b>${e}</b><code>#${h}</code></div>`).join('')}
        </div>
        <span class="wd-verified">${I('circle-check', 14)}Chain verified · nothing edited</span>
        <div class="wd-report">
          <div class="wd-report__head">${I('mail', 14)}<b>Daily report · 7:00</b></div>
          ${[['Agents running', '6'], ['Actions held', '2'], ['Approved', '1'], ['Killed', '0']].map(([k, v]) => `<span><span>${k}</span><b>${v}</b></span>`).join('')}
          <span class="wd-report__csv">${I('download', 12)}Export to CSV</span>
        </div>
      </div>`;
    },
    // Mini drawings for 'Checks that run before agents act'
    wdMiniGate: () => `
      <div class="lx bs-mini wd-gate">
        <span class="wd-gate__agents">${['Invoice bot', 'HR assistant', 'Support agent'].map(a => `<i>${a}</i>`).join('')}</span>
        <span class="wd-gate__lines"></span>
        <span class="wd-gate__dog">${window.FI.icon('shield-check', 18)}</span>
      </div>`,
    wdMiniMask: () => `
      <div class="lx bs-mini">
        <span class="wd-mask">Alert: <b>J•••• S••••</b> changed TFN <b>••• ••• 123</b> from <b>04•• ••• •12</b></span>
      </div>`,
    wdMiniBase: () => `
      <div class="lx bs-mini">
        <svg viewBox="0 0 200 70" class="wd-base"><path class="wd-base__band" d="M0 30 L200 30 L200 50 L0 50 Z"/><polyline class="wd-base__line" points="0,42 20,38 40,44 60,40 80,36 100,42 120,39 140,12 160,40 180,43 200,38"/><circle class="wd-base__out" cx="140" cy="12" r="4"/></svg>
        <span class="bs-mini__chip is-alert">${window.FI.icon('radar', 14)}Outside normal · recorded</span>
      </div>`,
    wdMiniReview: () => `
      <div class="lx bs-mini">
        <span class="wd-rev"><span class="wd-rev__ai">${window.FI.icon('bot', 14)}AI reviewer</span><span class="wd-rev__out is-flag">Flag for a person</span><span class="wd-rev__out is-off">Clear on its own</span></span>
      </div>`,
    wdHero: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:4%;--t:5%;--wd:70%">
        <div class="bx-docs__head">${window.FI.icon('bot', 18)}<span><b>Your AI agents</b><small>Watched through one checkpoint</small></span><span class="ui-chip ui-chip--green">Enforce</span></div>
        <ul>${[['Invoice agent', 'Finance', 'Running', 'green'], ['HR assistant', 'People', 'Shadow', 'violet'], ['Payments agent', 'Finance', 'Paused', 'red']].map(([n, d, c, k]) => `
          <li>${window.FI.icon('bot', 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip ui-chip--${k}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:44%;--t:60%;--wd:52%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Held for approval</span>
        <b>Change a supplier's bank details</b>
        <small>Payments agent · needs a person</small>
        <div class="bx-decide__btns"><span class="bx-btn">Approve once</span><span class="bx-decide__alt">Keep paused</span></div>
      </div>`,
    wdChecklist: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:5%;--t:14%;--wd:78%">
        <div class="bx-docs__head">${window.FI.icon('list-checks', 18)}<span><b>Checklist · Invoice agent</b><small>Version 3 · changes logged</small></span></div>
        <ul>${[['Read invoices and match payments', 'Allowed', 'green'], ['Pay a bill over $5,000', 'Needs approval', 'orange'], ['Change bank details', 'Needs approval', 'orange'], ['Export the full contact list', 'Never', 'red']].map(([n, c, k]) => `
          <li>${window.FI.icon('check', 16)}<span>${n}</span><span class="ui-chip ui-chip--${k}">${c}</span></li>`).join('')}
        </ul>
      </div>`,
    wdApprove: () => `
      <div class="bx bx-decide" style="--k:0;--l:5%;--t:8%;--wd:60%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Outside its checklist</span>
        <b>HR assistant wants to export payroll</b>
        <small>Agent paused · waiting for you</small>
        <div class="bx-decide__btns"><span class="bx-btn">Approve once</span><span class="bx-decide__alt">Resume</span></div>
      </div>
      <div class="bx bx-auto" style="--k:1;--l:44%;--t:52%;--wd:52%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('shield-x', 16)}</span><b>Controls</b></div>
        <div class="bx-auto__pause"><span>Pause all agents</span><i class="bx-toggle"></i></div>
        <div class="bx-auto__pause"><span>Kill HR assistant</span><b class="bx-strong">Revokes all access</b></div>
      </div>`,
    wdEscalate: () => `
      <div class="bx bx-plan" style="--k:0;--l:7%;--t:16%;--wd:80%">
        <div class="bx-plan__head">${window.FI.icon('shield-alert', 22)}<span><b>P1 · Bank details changed</b><span class="ui-chip ui-chip--red">Critical</span></span></div>
        <ol class="bx-plan__steps">${[['Finance manager', 'SMS and push · 08:02'], ['Director', 'If no answer in 10 minutes'], ['IT lead', 'Phone call · ignores quiet hours']].map(([t, o], i) => `
          <li><span class="bx-plan__num">0${i + 1}</span><span><b>${t}</b><small>${o}</small></span></li>`).join('')}
        </ol>
      </div>`,
    wdReport: () => `
      <div class="bx bx-daily" style="--k:0;--l:8%;--t:14%;--wd:84%">
        <div class="bx-daily__head">${window.FI.icon('file-text', 18)}<span><b>Daily report</b><small>7:00 am · yesterday's agent activity</small></span><span class="ui-chip ui-chip--green">Chain verified</span></div>
        <div class="bx-daily__kpis"><div><b>1,240</b><small>actions</small></div><div><b>3</b><small>held</small></div><div><b>0</b><small>killed</small></div></div>
        <ul class="bx-daily__list">
          <li>${window.FI.icon('check', 14)}<span>Invoice agent</span><b>2 bills approved</b></li>
          <li>${window.FI.icon('shield-alert', 14)}<span>Payments agent</span><b>Kept paused</b></li>
          <li>${window.FI.icon('download', 14)}<span>Audit log</span><b>CSV ready</b></li>
        </ul>
      </div>`,
    // BigBrother visuals (2026-11-28), from the CEO's BigBrother Build (service-station networks). Sites, times and plates are made up.
    // BigBrother feature visuals v2 (2026-11-30): still drawings. Sites and plates are made up.
    // Alerts by priority: a ladder of four levels, who each one reaches, and the step up when nobody answers.
    bsLadder: () => {
      const I = window.FI.icon;
      const rows = [['P1', 'Code word heard at the counter', 'Monitoring centre and owner', 'headset'], ['P2', 'Someone on site after hours', 'Area manager', 'user'], ['P3', 'Vehicle with no plates at pump 4', 'Store manager', 'store'], ['P4', 'Camera 6 view blocked', 'Daily summary', 'mail']];
      return `
      <div class="lx bs-ladder">${rows.map(([p, e, who, ic], i) => `
        <div class="bs-rung bs-rung--${i + 1}">
          <span class="bs-rung__p">${p}</span>
          <span class="bs-rung__e">${e}</span>
          <span class="bs-rung__who">${I(ic, 14)}${who}</span>
        </div>`).join('')}
        <span class="bs-up">${I('arrow-right', 14)}<span><b>No reply?</b><small>The alert moves up a level</small></span></span>
        <span class="bs-person">${I('headset', 14)}A person verifies P1 and calls police</span>
      </div>`;
    },
    // Incident timeline and evidence: three frames from one incident, the timeline under them, and the legal hold.
    bsFilm: () => {
      const I = window.FI.icon;
      return `
      <div class="lx bs-film">
        <div class="bs-film__head"><b>Incident 2417</b><span class="ui-chip">Site B · Counter</span><span class="bs-hold">${I('lock', 12)}Legal hold</span></div>
        <div class="bs-frames">${[['Before', '22:41:08'], ['During', '22:41:19'], ['After', '22:41:42']].map(([t, ts], i) => `
          <figure class="bs-frame bs-frame--${i}"><span class="bs-frame__scene"><i class="bs-fig"></i>${i === 1 ? '<i class="bs-box"></i>' : ''}<i class="bs-counter"></i></span><figcaption><b>${t}</b><small>${ts}</small></figcaption></figure>`).join('')}
        </div>
        <div class="bs-scrub"><i class="bs-scrub__fill"></i>${[22, 48, 70].map(x => `<i class="bs-scrub__mark" style="left:${x}%"></i>`).join('')}<i class="bs-scrub__head" style="left:48%"></i></div>
        <div class="bs-ev">
          <div class="bs-ev__col"><b>In this incident</b>${[['video', 'Clip', '34 s'], ['file-text', 'Transcript', '1'], ['pencil-ruler', 'Notes', '2']].map(([ic, t, v]) => `<span>${I(ic, 12)}${t}<em>${v}</em></span>`).join('')}</div>
          <div class="bs-ev__col"><b>Access log</b>${[['Area manager viewed', '22:52'], ['Owner viewed', '08:15'], ['Legal hold set', '08:16']].map(([t, v]) => `<span>${t}<em>${v}</em></span>`).join('')}</div>
        </div>
      </div>`;
    },
    // Switch features on per site: a grid of features by site, with one dependency warning.
    bsMatrix: () => {
      const sites = ['Site A', 'Site B', 'Site C', 'Site D'];
      const rows = [['Code word', [1, 1, 0, 1]], ['Hold-up button', [1, 1, 1, 1]], ['After-hours entry', [1, 0, 1, 1]], ['Loitering', [0, 1, 0, 0]], ['No-plate vehicles', [1, 1, 1, 0]], ['Camera tamper', [1, 1, 1, 1]]];
      return `
      <div class="lx bs-matrix">
        <div class="bs-grid" style="--c:${sites.length}">
          <span></span>${sites.map(s => `<b class="bs-grid__site">${s}</b>`).join('')}
          ${rows.map(([f, v], r) => `<span class="bs-grid__f">${f}</span>${v.map((on, c) => `<span class="bs-grid__c${!r && c === 2 ? ' is-warn' : ''}"><i class="bs-sw${on ? ' is-on' : ''}"></i></span>`).join('')}`).join('')}
        </div>
        <div class="bs-warn">${window.FI.icon('triangle-alert', 14)}<span><b>Code word at Site C</b><small>Needs staff notice and signs first</small></span></div>
        <span class="bs-audit">${window.FI.icon('file-text', 12)}Every change saved to the audit log</span>
      </div>`;
    },
    // Forecourt and vehicle watch: a top-down forecourt with plate reads over each car, one with no plate flagged.
    bsPlan: () => {
      const I = window.FI.icon;
      return `
      <div class="lx bs-plan">
        <div class="bs-lot">
          <span class="bs-shop">${I('store', 16)}<small>Store</small></span>
          ${[0, 1, 2].map(i => `<span class="bs-island" style="--i:${i}"><i></i><i></i></span>`).join('')}
          <span class="bs-car" style="--x:15%;--y:28%"><b>ABC 123</b></span>
          <span class="bs-car" style="--x:45%;--y:66%"><b>XYZ 789</b></span>
          <span class="bs-car is-flag" style="--x:75%;--y:28%"><b>No plate</b></span>
          <span class="bs-cam" style="--x:8%;--y:22%">${I('cctv', 14)}</span>
          <span class="bs-cam" style="--x:92%;--y:22%">${I('cctv', 14)}</span>
        </div>
        <div class="bs-watch">
          <div class="bs-watch__head">${I('list-checks', 14)}<b>Watchlist</b></div>
          <div class="bs-watch__row"><span><b>KLM 456</b><small>Reported by staff</small></span><span class="ui-chip ui-chip--orange">Expires in 30 days</span></div>
          <div class="bs-watch__row"><span><b>Plate search</b><small>Every search is logged</small></span></div>
        </div>
      </div>`;
    },
    // Mini drawings for the 'Detection that runs on site' cards
    bsMiniOffline: () => `
      <div class="lx bs-mini bs-mini--off">
        <span class="bs-mini__chip is-off">${window.FI.icon('wifi-off', 14)}Internet down</span>
        <span class="bs-mini__chip is-on"><i></i>Detection running on site</span>
      </div>`,
    bsMiniVoice: () => `
      <div class="lx bs-mini bs-mini--voice">
        <span class="bs-wave">${[6, 12, 20, 10, 16, 28, 34, 30, 24, 14, 8, 18, 12, 6, 10, 4].map((h, i) => `<i class="${i >= 5 && i <= 8 ? 'is-hit' : ''}" style="height:${h}px"></i>`).join('')}</span>
        <span class="bs-mini__chip is-alert">${window.FI.icon('bell', 14)}Silent alert · audio not kept</span>
      </div>`,
    bsMiniCover: () => `
      <div class="lx bs-mini bs-mini--cover">
        <span class="bs-room"><i class="bs-c1"></i><i class="bs-c2"></i><i class="bs-gap"></i></span>
        <span class="bs-mini__chip is-alert">${window.FI.icon('triangle-alert', 14)}Back door not covered</span>
      </div>`,
    bsMiniDaily: () => `
      <div class="lx bs-mini bs-mini--daily">
        <span class="bs-mail"><b>Yesterday across 12 sites</b>${[['P1', 0], ['P2', 1], ['P3', 4]].map(([p, n]) => `<span><i class="bs-p bs-p--${p}">${p}</i>${n} incidents</span>`).join('')}</span>
      </div>`,
    bsHero: () => `
      <div class="bx bx-wall" style="--k:0;--l:4%;--t:5%;--wd:62%">
        <div class="bx-docs__head">${window.FI.icon('cctv', 18)}<span><b>Riverside service station</b><small>Store and forecourt · live</small></span><span class="ui-chip ui-chip--green">8 online</span></div>
        <div class="bx-wall__grid">${['Counter', 'Pumps 1 to 4', 'Store entry', 'Car wash'].map((c, i) => `<span class="bx-cam${i === 0 ? ' is-hit' : ''}"><i></i><small>${c}</small></span>`).join('')}</div>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:46%;--t:52%;--wd:50%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>P1 · Staff duress</span>
        <b>Counter · hold-up button</b>
        <small>Sent to the monitoring centre and the owner</small>
        <div class="bx-decide__btns"><span class="bx-btn">Open incident</span><span class="bx-decide__alt">Call site</span></div>
      </div>`,
    bsRoute: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:5%;--t:6%;--wd:78%">
        <div class="bx-docs__head">${window.FI.icon('shield-alert', 18)}<span><b>Alerts by priority</b><small>All sites · tonight</small></span></div>
        <ul>${[['P1', 'Duress code word · Northgate', 'Monitoring centre', 'red'], ['P2', 'Loitering at pump 3 · Riverside', 'Area manager', 'orange'], ['P3', 'Camera view blocked · Bayside', 'Store manager', 'violet'], ['P4', 'Queue over 5 people · Riverside', 'Daily summary', '']].map(([p, n, w, k]) => `
          <li><span class="ui-chip${k ? ' ui-chip--' + k : ''}">${p}</span><span>${n}<small> · ${w}</small></span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:34%;--t:80%">${window.FI.icon('rotate-ccw', 14)}Not acknowledged in 2 minutes · moved up</div>`,
    bsIncident: () => `
      <div class="bx bx-plan" style="--k:0;--l:6%;--t:5%;--wd:72%">
        <div class="bx-plan__head">${window.FI.icon('file-check', 22)}<span><b>Incident · Northgate counter</b><span class="ui-chip ui-chip--violet">Legal hold</span></span></div>
        <ol class="bx-plan__steps">${[['Before', 'Snapshot · 22:14:05'], ['During', 'Clip and code-word transcript'], ['After', 'Snapshot · notes from the operator']].map(([t, o], i) => `
          <li><span class="bx-plan__num">0${i + 1}</span><span><b>${t}</b><small>${o}</small></span></li>`).join('')}
        </ol>
      </div>
      <div class="bx bx-say" style="--k:1;--l:40%;--t:82%">${window.FI.icon('lock', 14)}Evidence locked · every view logged</div>`,
    bsSwitch: () => `
      <div class="bx bx-auto" style="--k:0;--l:6%;--t:6%;--wd:70%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('list-checks', 16)}</span><span><b>Features · Riverside</b><small class="bx-sub">Applied without a restart</small></span></div>
        <div class="bx-auto__pause"><span>Duress button and code word</span><i class="bx-toggle is-on"></i></div>
        <div class="bx-auto__pause"><span>After-hours intrusion</span><i class="bx-toggle is-on"></i></div>
        <div class="bx-auto__pause"><span>Camera tamper</span><i class="bx-toggle is-on"></i></div>
        <div class="bx-auto__pause"><span>Queue length</span><i class="bx-toggle"></i></div>
      </div>
      <div class="bx bx-say" style="--k:1;--l:40%;--t:84%">${window.FI.icon('file-text', 14)}Change saved to the audit log</div>`,
    bsForecourt: () => `
      <div class="bx bx-cam bx-cam--big is-hit" style="--k:0;--l:4%;--t:6%;--wd:64%"><i></i><span class="bx-cam__box"><em>No plate</em></span><small>Pump 2 · 21:36</small></div>
      <div class="bx bx-docs" style="--k:1;--l:46%;--t:46%;--wd:50%">
        <div class="bx-docs__head">${window.FI.icon('list-checks', 18)}<span><b>Local watchlist</b><small>Each entry has a reason and expiry</small></span></div>
        <ul><li>${window.FI.icon('check', 16)}<span>ABC 123 · until 30 Jan</span></li><li>${window.FI.icon('check', 16)}<span>XYZ 789 · until 14 Feb</span></li></ul>
      </div>`,
    // Aegis visuals (2026-11-28), from the CEO's robot security folder (codename not shown). Robots are drawn as status rows, no maker names.
    agHero: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:4%;--t:5%;--wd:70%">
        <div class="bx-docs__head">${window.FI.icon('bot', 18)}<span><b>Campus north · tonight</b><small>Robots and the operations team</small></span><span class="ui-chip ui-chip--green">On patrol</span></div>
        <ul>${[['Front desk robot', 'Lobby', 'Check-in', 'green'], ['Patrol robot 1', 'Library', 'Patrol', 'violet'], ['Patrol robot 2', 'Car park', 'Charging', '']].map(([n, d, c, k]) => `
          <li>${window.FI.icon('bot', 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip${k ? ' ui-chip--' + k : ''}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:44%;--t:60%;--wd:52%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Checked by an operator</span>
        <b>Door held open · Library east</b>
        <small>Guard sent · 23:18</small>
        <div class="bx-decide__btns"><span class="bx-btn">Live view</span><span class="bx-decide__alt">Talk down</span></div>
      </div>`,
    agPatrol: () => `
      <div class="bx bx-plan" style="--k:0;--l:7%;--t:6%;--wd:80%">
        <div class="bx-plan__head">${window.FI.icon('radar', 22)}<span><b>Library route · random order</b><span class="ui-chip ui-chip--violet">Patrol robot 1</span></span></div>
        <ol class="bx-plan__steps">${[['Main entrance', 'Checkpoint · 22:40'], ['Lift to level 2', 'Door and lift passage · 22:46'], ['Study rooms', 'Checkpoint · next']].map(([t, o], i) => `
          <li><span class="bx-plan__num">0${i + 1}</span><span><b>${t}</b><small>${o}</small></span></li>`).join('')}
        </ol>
      </div>
      <div class="bx bx-say" style="--k:1;--l:40%;--t:82%">${window.FI.icon('file-check', 14)}Every checkpoint saved to the patrol log</div>`,
    agVisitor: () => `
      <div class="bx bx-win bx-win--draft" style="--k:0;--l:5%;--t:6%;--wd:70%">
        <div class="bx-win__title">${window.FI.icon('id-card', 18)}<b>Visitor check-in</b><span class="ui-chip ui-chip--green">Pre-registered</span></div>
        <div class="bx-win__row"><small>Visitor</small><b>Jordan Lee</b></div>
        <div class="bx-win__row"><small>Meeting</small><b>Finance office · 10:00</b></div>
        <div class="bx-win__foot bx-win__foot--split"><small>QR code scanned</small><small>Badge printed</small></div>
      </div>
      <div class="bx bx-say" style="--k:1;--l:38%;--t:80%">${window.FI.icon('mail', 14)}Host told that Jordan has arrived</div>`,
    agConsole: () => `
      <div class="bx bx-wall" style="--k:0;--l:4%;--t:5%;--wd:58%">
        <div class="bx-docs__head">${window.FI.icon('cctv', 18)}<span><b>Live view</b><small>Robots and site cameras</small></span></div>
        <div class="bx-wall__grid">${['Lobby', 'Library east', 'Car park', 'Level 2'].map((c, i) => `<span class="bx-cam${i === 1 ? ' is-hit' : ''}"><i></i><small>${c}</small></span>`).join('')}</div>
      </div>
      <div class="bx bx-docs bx-docs--table" style="--k:1;--l:44%;--t:44%;--wd:52%">
        <div class="bx-docs__head">${window.FI.icon('headset', 18)}<span><b>Alert queue</b><small>Each one checked by a person</small></span></div>
        <ul><li><span class="ui-chip ui-chip--red">High</span><span>Door held open</span></li><li><span class="ui-chip ui-chip--orange">Medium</span><span>Person after hours</span></li></ul>
      </div>`,
    agExam: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:5%;--t:6%;--wd:74%">
        <div class="bx-docs__head">${window.FI.icon('school', 18)}<span><b>Exam hall B · 120 seats</b><small>Rounds follow the seat plan</small></span></div>
        <ul>${[['Seat 14', 'Phone on the desk', 'Flag'], ['Seat 52', 'Left the seat for 6 minutes', 'Flag'], ['Row F', 'Round complete', 'Clear']].map(([n, d, c]) => `
          <li>${window.FI.icon('map-pin', 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip${c === 'Flag' ? ' ui-chip--orange' : ' ui-chip--green'}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:30%;--t:82%">${window.FI.icon('users', 14)}Clips sent to the chief invigilator, who decides</div>`,
    // Education visuals (2026-11-28), from the CEO's LMS, SMS and Kids builds. Names, units and books are made up.
    // Industry row visuals (HR, 2026-11-30): still drawings in the tool-page style. Names and numbers are made up.
    // HR Module (v2): one person's path through the portal, from applicant to staff member. Names are made up.
    hrJourney: () => {
      const I = window.FI.icon;
      const stages = [
        ['users', 'Hire', `<span class="hr2-score"><b>86</b><small>/100</small></span><small>AI match score</small><span class="ui-chip ui-chip--violet">Offer sent</span>`],
        ['file-text', 'On board', `<span class="hr2-line"><i>${I('check', 12)}</i>Contract signed</span><span class="hr2-line"><i>${I('check', 12)}</i>Staff record created</span><small>In one step</small>`],
        ['calendar-clock', 'Manage', `<span class="hr2-kv"><small>Shift</small>Mon to Fri, 9:00</span><span class="hr2-kv"><small>Leave · 3 days</small><span class="ui-chip ui-chip--green">Approved</span></span>`],
        ['graduation-cap', 'Develop', `<span class="hr2-kv"><small>Training</small>Induction day</span><span class="hr2-kv"><small>Documents</small>2 of 2 done</span>`]];
      return `
      <div class="lx hr2">
        <ol class="hr2-path">${stages.map(([ic, t, body], i) => `
          <li class="${i === 2 ? 'is-now' : ''}"><span class="hr2-dot">${I(ic, 14)}</span><b class="hr2-t">${t}</b><div class="hr2-card">${body}</div></li>`).join('')}
        </ol>
      </div>`;
    },
    // Crew OS: one description becomes a team of AI roles, with exceptions coming back to you.
    crewOrg: () => {
      const I = window.FI.icon;
      const kids = [['headset', 'Reception', 'Live', 'green'], ['coins', 'Accounts', 'Training', 'orange'], ['users', 'HR', 'Live', 'green']];
      return `
      <div class="lx crew-o">
        <p class="crew-o__brief"><small>${I('sparkles', 12)}Your description</small>We are a 40-person college. We need help with reception, accounts and HR.</p>
        <div class="crew-o__tree">
          <div class="crew-node crew-node--lead">${I('bot', 16)}<span><b>Lead agent</b><small>Plans the work</small></span></div>
          <div class="crew-o__kids">${kids.map(([ic, t, s, k]) => `
            <div class="crew-node">${I(ic, 16)}<span><b>${t}</b><span class="ui-chip ui-chip--${k}">${s}</span></span></div>`).join('')}
          </div>
        </div>
        <div class="crew-o__you"><span class="ui-avatar ui-avatar--blue">You</span><span><b>Exceptions come to you</b><small>Fee waiver request · needs your decision</small></span></div>
      </div>`;
    },
    // Industry row visuals (Sales and Marketing, 2026-11-30): still drawings, calm badge-blue tokens. Names and numbers are made up.
    // BlueGen: your records are checked, an audience is built for one client, and a message waits for a second person.
    bgFlow: () => {
      const I = window.FI.icon;
      const rows = [['Little Steps Childcare', 'ok'], ['Little Steps Child Care', 'dup'], ['Harbour Aged Care', 'ok'], ['Smile Dental', 'sup'], ['Bright Kids Centre', 'ok']];
      return `
      <div class="lx bg-f">
        <div class="bg-col">
          <div class="bg-col__head">${I('list-checks', 14)}<b>Your records</b></div>
          ${rows.map(([n, k]) => `<span class="bg-rec is-${k}">${n}${k === 'dup' ? '<em>Duplicate</em>' : k === 'sup' ? '<em>Suppression list</em>' : ''}</span>`).join('')}
        </div>
        <span class="bg-arrow">${I('arrow-right', 16)}</span>
        <div class="bg-col">
          <div class="bg-col__head">${I('radar', 14)}<b>Audience</b><small>Client A</small></div>
          <span class="bg-filters"><i>Childcare</i><i>Aged care</i></span>
          <span class="bg-count"><b>128</b><small>checked leads</small></span>
          <span class="bg-score">${[90, 74, 62, 48].map(w => `<i style="width:${w}%"></i>`).join('')}<small>Scored for fit</small></span>
        </div>
        <span class="bg-arrow">${I('arrow-right', 16)}</span>
        <div class="bg-col">
          <div class="bg-col__head">${I('mail', 14)}<b>Outreach</b></div>
          <span class="bg-mail"><b>Hi Sarah,</b><span class="lx-skel" style="--w:96%"></span><span class="lx-skel" style="--w:84%"></span><span class="lx-skel" style="--w:64%"></span></span>
          <span class="bg-ok"><i>${I('check', 10)}</i>Drafted by Sam</span>
          <span class="bg-ok is-wait"><i></i>Waiting for Priya to approve</span>
        </div>
      </div>`;
    },
    // Pulse (v3): post card with brand tags attached to its corner; the calendar and publish cards are copied from the Pulse landing
    // in Figma (N8AXYZVtz82rgHcCRHKzEl, Calendar card 17132:480104, Publish card 17132:480141), images in assets/pulse/.
    puStudio: () => {
      const I = window.FI.icon;
      const P = 'assets/pulse/';
      const days = [['MON', 9, 'post-1', 'ig-sm', '8:00 AM'], ['TUE', 10, 'post-2', 'tiktok-sm', '12:30 PM'], ['WED', 11, 'post-3', 'ig-sm', '3:00 PM'], ['THU', 12, '', '', ''], ['FRI', 13, 'post-4', 'linkedin-sm', '9:00 AM']];
      return `
      <div class="lx pu3">
        <div class="pu2-post pu3-card">
          <div class="pu2-post__head"><span class="pu2-av">G</span><b>greenvale.college</b>${I('badge-check', 12)}<span class="pu2-dots">···</span></div>
          <div class="pu2-photo"><img src="assets/industries/education.jpg" alt=""><span class="pu2-over"><b>Open day this Saturday</b><i>Book a tour</i></span></div>
          <div class="pu2-post__foot">${I('heart', 14)}<small>1.2K</small>${I('message-circle', 14)}<small>48</small>${I('send', 14)}${I('bookmark', 14)}</div>
        </div>
        <span class="pu3-colors"><small>Brand colors</small><span><i></i><i></i><i></i></span></span>
        <div class="pu3-right">
          <div class="pu3-cal">
            <b class="pu3-cal__m">November</b><span class="pu3-cal__w">Week</span>
            ${days.map(([d, n, img, ic, t], i) => `
            <div class="pu3-day" style="--i:${i}">
              <small>${d}</small><b class="${n === 11 ? 'is-today' : ''}">${n}</b>
              ${img ? `<span class="pu3-post"><img src="${P + img}.jpg" alt=""><i><img src="${P + ic}.svg" alt=""></i></span><small>${t}</small>` : '<span class="pu3-post is-empty"></span>'}
            </div>`).join('')}
            <span class="pu3-drag"><img src="${P}post-drag.jpg" alt=""></span>
            <img class="pu3-cursor" src="${P}cursor.svg" alt="">
          </div>
          <div class="pu3-pub">
            <b>Publish to</b>
            <div class="pu3-acc">
              <span class="is-on"><img src="${P}ig.svg" alt=""><img class="pu3-sel" src="${P}selected.svg" alt=""></span>
              <span class="is-on"><img class="pu3-tt" src="${P}tiktok.svg" alt=""><img class="pu3-sel" src="${P}selected.svg" alt=""></span>
              <span><img src="${P}linkedin.svg" alt=""></span>
            </div>
            <div class="pu3-foot"><span>Thu, Nov 12, 8:00 AM</span><span class="pu3-btn">Schedule</span></div>
          </div>
        </div>
      </div>`;
    },
    // Industry row visuals (Security, 2026-11-30): still drawings in calm, muted red tokens. Places and names are made up.
    // BigBrother (v3): the site camera card from Figma (FME_AI Social Media, 1267:3470) next to the P1 alert card.
    bbSite: () => {
      const I = window.FI.icon;
      return `
      <div class="lx sec bb3">
        <div class="bb3-site">
          <div class="bb3-site__head">${I('cctv', 18)}<span><b>Riverside service station</b><small>Store and forecourt · live</small></span><span class="ui-chip ui-chip--green">8 online</span></div>
          <div class="bb3-grid">${['Counter', 'Pumps 1 to 4', 'Store entry', 'Car wash'].map((t, i) => `<span class="bb3-cam${i ? '' : ' is-alert'}">${i ? '' : '<i class="bb3-box"></i>'}<small>${t}</small></span>`).join('')}</div>
        </div>
        <div class="bb-alert bb2-alert">
          <div class="bb-alert__head"><span class="sec-p">P1</span><b>Code word heard at the counter</b></div>
          <small>Riverside · clip saved under legal hold</small>
          <ul>${[['headset', 'Monitoring centre', 'Checking now'], ['user', 'Owner', 'Notified'], ['store', 'Store manager', 'Notified']].map(([ic, t, st]) => `<li>${I(ic, 14)}<span>${t}</span><em>${st}</em></li>`).join('')}</ul>
        </div>
      </div>`;
    },
    // Watchdog (v2): an AI agent's work log. Routine steps go through; the risky one is paused and a person is asked.
    wdGateRow: () => {
      const I = window.FI.icon;
      const steps = [['ok', 'Read 24 new invoices', '09:02'], ['ok', 'Matched them to purchase orders', '09:03'], ['ok', 'Drafted this week’s payment run', '09:05'], ['hold', 'Change a supplier’s bank details', '09:06']];
      return `
      <div class="lx sec wd2">
        <div class="wd2-log">
          <div class="wd2-log__head"><span class="wd2-bot">${I('bot', 16)}</span><span><b>Invoice bot</b><small>AI agent · accounting</small></span><span class="wd2-watch">${I('shield-check', 12)}Watched</span></div>
          <ol>${steps.map(([k, t, tm]) => `<li class="is-${k}"><i>${k === 'ok' ? I('check', 11) : I('pause', 11)}</i><span>${t}</span><small>${k === 'ok' ? tm : 'Paused'}</small></li>`).join('')}</ol>
        </div>
        <div class="wd2-ask">
          <div class="wd2-ask__head">${I('shield-check', 14)}<b>Watchdog</b><small>now</small></div>
          <p><b>Invoice bot wants to change a supplier’s bank details.</b> It is paused until you decide.</p>
          <div class="wd2-diff"><span>BSB ••• 214</span>${I('arrow-right', 12)}<span class="is-new">BSB ••• 067</span></div>
          <div class="wd2-btns"><i class="is-dark">Approve once</i><i>Keep paused</i></div>
        </div>
      </div>`;
    },
    // Aegis: a patrol route on a floor plan, and an operator checking the one alert it raised.
    agPatrol: () => {
      const I = window.FI.icon;
      const pts = [[12, 78], [12, 22], [46, 22], [46, 60], [86, 60], [86, 22]];
      return `
      <div class="lx sec ag-p">
        <div class="ag-plan">
          ${[[22, 30, 18, 40, 'Lab'], [56, 30, 24, 22, 'Office'], [56, 70, 40, 18, 'Hall']].map(([x, y, w, h, t]) => `<span class="ag-room" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><small>${t}</small></span>`).join('')}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="ag-route"><polyline points="${pts.map(p => p.join(',')).join(' ')}"/></svg>
          ${pts.map(([x, y], i) => `<span class="ag-cp${i === 4 ? ' is-alert' : ''}" style="--x:${x}%;--y:${y}%"></span>`).join('')}
          <span class="ag-bot" style="--x:46%;--y:41%">${I('bot', 14)}</span>
          <span class="ag-desk">${I('bot', 12)}Front desk</span>
          <span class="ag-door" style="--x:86%;--y:60%">${I('door-open', 12)}</span>
          <small class="ag-lvl">Level 2 · night patrol</small>
        </div>
        <div class="ag-op">
          <div class="ag-op__head">${I('headset', 14)}<b>Operations team</b></div>
          <span class="ag-op__alert"><b>Door open after hours</b><small>Level 2 · clip from patrol robot</small></span>
          <span class="ag-op__step is-done">${I('check', 12)}Checked by an operator</span>
          <span class="ag-op__step is-done">${I('check', 12)}Cleaner on shift, not a real event</span>
          <span class="ag-op__step">${I('file-text', 12)}Written up in the morning report</span>
        </div>
      </div>`;
    },
    // Industry card thumbnails (Education, 2026-12-04 v2): small drawings that show what each tool does, at real size for the 411 x 240 card top.
    // LMS = AI-drafted weeks waiting for approval, SMS = one student's path, Lumina = picture tiles + Lumi's checked answer,
    // Course Design = four phases as steps, Grading = AI marks per criterion on the paper. Used by pages.js IND_THUMB.
    edLmsMini: () => {
      const I = window.FI.icon;
      const st = w => w <= 3 ? 'pub' : w <= 5 ? 'ok' : w === 6 ? 'rev' : 'draft';
      return `
      <div class="lx ed lmsx">
        <span class="lmsx-sheet lmsx-sheet--b2"></span><span class="lmsx-sheet lmsx-sheet--b1"></span>
        <div class="lmsx-sheet lmsx-sheet--front">
          <span class="ed-flag ed-flag--ai">${SPARK}Drafted by AI</span>
          <b>Week 6 · Regression</b>
          <span class="lx-skel" style="--w:92%"></span><span class="lx-skel" style="--w:80%"></span><span class="lx-skel" style="--w:86%"></span><span class="lx-skel" style="--w:58%"></span>
          <span class="ed-btns"><i class="is-dark">Approve</i><i>Edit</i></span>
        </div>
        <div class="lmsx-prog"><small>13-week unit</small><ol>${Array.from({ length: 13 }, (_, i) => `<li class="is-${st(i + 1)}"></li>`).join('')}</ol><b>5 of 13 weeks live</b></div>
      </div>`;
    },
    // Education cards synced with Figma 46:71739 (12/14): no passport pill (SMS), no safety pill (Lumina), no phase stepper or
    // Director review flag (Course Design), no Released pill (Marking)
    edSmsMini: () => {
      const I = window.FI.icon;
      const st = [['inbox', 'Enquiry'], ['file-check', 'Offer'], ['badge-check', 'Enrolled'], ['calendar-check', 'Classes'], ['briefcase', 'Placement']];
      return `
      <div class="lx ed smsx">
        <div class="smsx-who"><span class="ui-avatar ui-avatar--blue">AP</span><span><b>Arjun Patel</b><small>Bachelor of IT</small></span></div>
        <ol class="smsx-path">${st.map(([ic, n], i) => `<li class="${i < 3 ? 'is-done' : i === 3 ? 'is-now' : ''}"><i>${I(ic, 16)}</i><small>${n}</small></li>`).join('')}</ol>
      </div>`;
    },
    edLuminaMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed lux">
        <div class="lux-tab">
          <div class="lu-tiles lu-tiles--2">${[['sun', 'is-y'], ['apple', 'is-r'], ['fish', 'is-b'], ['star', 'is-v']].map(([ic, k]) => `<span class="${k}">${I(ic, 22)}</span>`).join('')}</div>
          <span class="lux-read">${I('volume-2', 12)}Read to me</span>
        </div>
        <span class="lux-lumi" aria-hidden="true"><i></i><i></i></span>
        <p class="lux-bub lux-bub--q">Why is the sky blue?</p>
        <p class="lux-bub lux-bub--a">Sunlight has every colour. The air bends blue the most!</p>
      </div>`;
    },
    // Course Design v3 (2026-12-04, user: re-lay it out): the four phases as a stepper on top, the accreditation map below
    edCourseMini: () => {
      const I = window.FI.icon;
      const rows = [['Practice', ['A1', 'P2', 'PL1']], ['Ethics', ['A2', 'P1', '']], ['Research', ['A3', 'A4', 'PL2']]];
      return `
      <div class="lx ed cd3">
        <div class="cd3-map">
          <div class="cd3-h">${I('list-checks', 14)}<b>Accreditation map</b><small>Phase 2</small></div>
          <div class="cd3-grid"><small></small>${['Written', 'Practical', 'Placement'].map(c => `<small>${c}</small>`).join('')}
            ${rows.map(([r, v]) => `<span class="cd3-std">${r}</span>${v.map(x => x ? `<i>${x}</i>` : '<i class="is-gap">Gap</i>').join('')}`).join('')}
          </div>
          <div class="cd3-foot"><span class="cd3-bar"><i></i></span><small>11 of 12 standards covered</small></div>
        </div>
      </div>`;
    },
    edGradeMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed grx">
        <div class="grx-paper">
          <b>Business report</b>
          <span class="lx-skel" style="--w:92%"></span><span class="grx-hl"><i>1</i><span class="lx-skel" style="--w:70%"></span></span>
          <span class="lx-skel" style="--w:84%"></span><span class="lx-skel" style="--w:88%"></span>
          <span class="grx-hl"><i>2</i><span class="lx-skel" style="--w:62%"></span></span><span class="lx-skel" style="--w:76%"></span><span class="lx-skel" style="--w:90%"></span><span class="lx-skel" style="--w:82%"></span><span class="lx-skel" style="--w:48%"></span>
        </div>
        <div class="grx-marks">${[['1', 'Analysis', '7.5', 'ok'], ['2', 'Evidence', '6.5', 'edit'], ['', 'Writing', '8', 'ok']].map(([n, c, s, k]) => `
          <span class="grx-row"><em>${n}</em><span>${c}</span><b>${SPARK}${s}</b><i class="is-${k}">${I(k === 'ok' ? 'check' : 'pencil', 12)}</i></span>`).join('')}
        </div>
      </div>`;
    },
    // HR card thumbnails (2026-12-04), same idea: one applicant with the AI match score; the Crew OS team of roles.
    hrModuleMini: () => {
      const I = window.FI.icon;
      // Score ring: r 22 -> circumference 138.2; 86% filled
      return `
      <div class="lx ed edm edm--teal hrm">
        <div class="hrm-stack">
          <span class="hrm-ghost hrm-ghost--2"></span><span class="hrm-ghost hrm-ghost--1"></span>
          <div class="ed-card hrm-app">
            <div class="ed-h"><span class="ui-avatar ui-avatar--mint">SL</span><span><b>Sara Lee</b><small>Admissions officer · applied today</small></span></div>
            <div class="hrm-fit">
              <span class="hrm-ring"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="22" /><circle class="is-val" cx="26" cy="26" r="22" style="stroke-dasharray:138.2;stroke-dashoffset:19.3" /></svg><b>86</b></span>
              <span class="hrm-fit__txt"><b>Strong fit</b><small>AI match score, your team decides</small></span>
            </div>
            <div class="hrm-chips"><span class="ui-chip ui-chip--green">${I('check', 12)}Interview</span><span class="ui-chip ui-chip--violet">Offer sent</span></div>
          </div>
        </div>
        <div class="ed-card hrm-leave">
          <div class="hrm-leave__h">${I('calendar-clock', 14)}<b>Leave · 3 days</b></div>
          <ol class="hrm-days">${['M', 'T', 'W', 'T', 'F'].map((d, i) => `<li class="${i > 0 && i < 4 ? 'is-on' : ''}">${d}</li>`).join('')}</ol>
          <span class="ui-chip ui-chip--green">Approved</span>
        </div>
      </div>`;
    },
    // Crew OS v3 (2026-12-04, user: keep only the org chart)
    crewOsMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm edm--purple"><div class="cr3">
        <div class="cr3-lead">${I('bot', 18)}<span><b>Lead agent</b><small>Plans the work</small></span></div>
        <span class="cr3-lines" aria-hidden="true"><i></i></span>
        <div class="cr3-kids">${[['headset', 'Reception', 'Live', 'green'], ['coins', 'Accounts', 'Training', 'orange'], ['users', 'HR', 'Live', 'green']].map(([ic, n, s, k]) => `
          <div class="cr3-node"><span class="cr3-ico">${I(ic, 16)}</span><b>${n}</b><span class="ui-chip ui-chip--${k}">${s}</span></div>`).join('')}
        </div>
      </div></div>`;
    },
    // Card thumbnails for the other industries (2026-12-04, user: Icons + graphics on every industry page). Same idea as Education
    // and HR: one centred drawing per tool that shows what it does. Names, places and numbers are made up.
    // Security
    wdMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="wdm">
        <span class="wdm-rule">${I('shield-check', 12)}Rule: new suppliers need a person</span>
        <div class="ed-card wdm-card">
          <div class="ed-h"><span class="wdm-bot">${I('bot', 16)}</span><span><b>Finance agent</b><small>wants to</small></span><span class="ui-chip ui-chip--orange">On hold</span></div>
          <p class="wdm-act">Pay <b>$4,800</b> to a new supplier</p>
          <span class="ed-btns"><i class="is-dark">Approve</i><i>Reject</i></span>
        </div>
      </div></div>`;
    },
    // BigBrother v3 (2026-12-04, user: re-lay it out): one site's camera wall, one feed flagged, the alert going to the manager
    bbMini: () => {
      const I = window.FI.icon;
      const cams = [['CAM 01', 'Forecourt', ''], ['CAM 02', 'Pump 4', 'spill'], ['CAM 03', 'Shop', ''], ['CAM 04', 'Car wash', '']];
      return `
      <div class="lx ed bb3m">
        <div class="bb3m-wall">
          <div class="bb3m-h">${I('cctv', 14)}<b>Northside station</b><span class="ui-chip ui-chip--green">4 live</span></div>
          <div class="bb3m-grid">${cams.map(([c, n, k]) => `
            <span class="bb3m-feed${k ? ' is-alert' : ''}"><small>${c} · ${n}</small>${k ? '<i class="bb3m-box"><em>Spill</em></i>' : ''}<b class="bb3m-ground"></b></span>`).join('')}
          </div>
        </div>
        <div class="bb3m-toast"><span class="bb3m-toast__ico">${I('bell', 14)}</span><span><b>Spill at Pump 4</b><small>Manager notified · 9:42</small></span></div>
      </div>`;
    },
    agMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="agm">
        <div class="agm-map">
          <svg viewBox="0 0 280 140" aria-hidden="true"><rect class="agm-room" x="12" y="12" width="110" height="60" rx="6" /><rect class="agm-room" x="158" y="12" width="110" height="60" rx="6" /><polyline class="agm-path" points="30,120 30,92 140,92 140,30 250,30 250,120" /></svg>
          <span class="agm-flag" style="left:24px;top:110px">${I('flag', 10)}</span><span class="agm-flag" style="left:244px;top:110px">${I('flag', 10)}</span>
          <span class="agm-bot" style="left:124px;top:56px">${I('bot', 16)}</span>
        </div>
        <div class="agm-op"><span class="ui-avatar ui-avatar--blue">OP</span><span><b>Gate B checked</b><small>Remote operator · all clear</small></span></div>
      </div></div>`;
    },
    // Sales and Marketing
    // BlueGen card v4 (12/15, user: the funnel and step chips did not read): one lead record after BlueGen, each field marked
    // (phone put into one format, LinkedIn address checked, duplicate merged) with its quality score. v3 (records, steps, batch) dropped. 12/15: footer line and the Score label removed (Figma 46:72917).
    bgMini: () => {
      const I = window.FI.icon;
      const rows = [['phone', '+61 2 9000 1234', 'Formatted', 'is-ok'], ['linkedin', 'linkedin.com/in/sarah-chen', 'Genuine', 'is-ok'], ['copy', 'Little Steps Child Care', 'Merged', 'is-dup']];
      return `
      <div class="lx ed edm"><div class="ed-card bgm4">
        <div class="bgm4-h"><span class="ui-avatar ui-avatar--blue">SC</span><span><b>Sarah Chen</b><small>Director · Little Steps Childcare</small></span>
          <span class="bgm4-score" style="--s:92"><b>92</b></span></div>
        ${rows.map(([ic, v, tag, c]) => `<div class="bgm4-row ${c}">${I(ic, 12)}<span>${v}</span><em>${I('check', 12)}${tag}</em></div>`).join('')}
      </div></div>`;
    },
    // BlueGen card v2 (12/14, user: cut off in the card): records and the client audience side by side, the approval as a pin
    bgMiniV2: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="xm bgm2">
        <div class="ed-card bgm-col"><b class="bgm-h">${I('list-checks', 14)}Your records</b>
          <span class="bgm-rec">Little Steps Childcare</span><span class="bgm-rec is-dup"><s>Little Steps Child Care</s><em>Duplicate</em></span><span class="bgm-rec">Harbour Aged Care</span>
        </div>
        <span class="bgm-arrow">${I('arrow-right', 16)}</span>
        <div class="ed-card bgm-col"><b class="bgm-h">${I('radar', 14)}Client A</b>
          <span class="bgm-count"><b>128</b><small>checked leads</small></span>
          <span class="bgm-tags"><i>Childcare</i><i>Aged care</i></span>
        </div>
        <span class="xm-pin xm-pin--warn">${I('mail', 12)}First message · second person approves</span>
      </div></div>`;
    },
    bgMiniV1: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="bgm">
        <div class="ed-card bgm-col"><b class="bgm-h">${I('list-checks', 14)}Your records</b>
          <span class="bgm-rec">Little Steps Childcare</span><span class="bgm-rec is-dup"><s>Little Steps Child Care</s><em>Duplicate</em></span><span class="bgm-rec">Harbour Aged Care</span><span class="bgm-rec">Bright Kids Centre</span>
        </div>
        <span class="bgm-arrow">${I('arrow-right', 16)}</span>
        <div class="ed-card bgm-col"><b class="bgm-h">${I('radar', 14)}Audience · Client A</b>
          <span class="bgm-count"><b>128</b><small>checked leads</small></span>
          <span class="bgm-tags"><i>Childcare</i><i>Aged care</i></span>
        </div>
        <span class="bgm-arrow">${I('arrow-right', 16)}</span>
        <div class="ed-card bgm-col"><b class="bgm-h">${I('mail', 14)}First message</b>
          <span class="lx-skel" style="--w:92%"></span><span class="lx-skel" style="--w:78%"></span><span class="lx-skel" style="--w:60%"></span>
          <span class="ui-chip ui-chip--orange bgm-wait">Second person approves</span>
        </div>
      </div></div>`;
    },
    // Pulse (v2, 2026-12-04, user liked the row visual best): a small take on puStudio with the same post, week calendar and publish card
    pulseMini: () => {
      const I = window.FI.icon;
      const P = 'assets/pulse/';
      const days = [['MON', 9, 'post-1', 'ig-sm'], ['TUE', 10, 'post-2', 'tiktok-sm'], ['WED', 11, 'post-3', 'ig-sm'], ['THU', 12, '', ''], ['FRI', 13, 'post-4', 'linkedin-sm']];
      return `
      <div class="lx ed edm"><div class="pum2">
        <div class="pu2-post pum2-post">
          <div class="pu2-post__head"><span class="pu2-av">G</span><b>greenvale.college</b>${I('badge-check', 12)}</div>
          <div class="pu2-photo"><img src="assets/industries/education.jpg" alt=""><span class="pu2-over"><b>Open day this Saturday</b><i>Book a tour</i></span></div>
          <div class="pu2-post__foot">${I('heart', 14)}<small>1.2K</small>${I('message-circle', 14)}<small>48</small>${I('send', 14)}${I('bookmark', 14)}</div>
        </div>
        <div class="pum2-side">
          <div class="ed-card pum2-cal">
            <div class="pum2-cal__h"><b>November</b><small>Week</small></div>
            <div class="pum2-days">${days.map(([d, n, img, ic]) => `
              <span class="pum2-day"><small>${d}</small><b class="${n === 11 ? 'is-today' : ''}">${n}</b>${img ? `<i class="pum2-thumb"><img src="${P + img}.jpg" alt=""><img class="pum2-net" src="${P + ic}.svg" alt=""></i>` : '<i class="pum2-thumb is-empty"></i>'}</span>`).join('')}
            </div>
          </div>
          <div class="ed-card pum2-pub"><b>Publish to</b><span class="pum2-acc"><img src="${P}ig.svg" alt=""><img src="${P}tiktok.svg" alt=""></span><span class="pum2-btn">Schedule</span></div>
        </div>
      </div></div>`;
    },
    // Sports
    // Sports cards v2 (12/14, user: all five looked the same, then trimmed in Figma 68:27388): each tool shows its own feature.
    // Primeform: the youth to senior pathway over the suggested line-up (pfSquad names)
    pfMini: () => {
      const I = window.FI.icon;
      const st = [['U10', 'done'], ['U14', 'done'], ['U18', 'now'], ['Senior', '']];
      return `
      <div class="lx ed edm"><div class="pf2">
        <div class="pf2-path">${st.map(([l, k]) => `<span class="pf2-st${k ? ' is-' + k : ''}"><small>${l}</small><i></i></span>`).join('')}</div>
        <div class="ed-card pf2-card">
          <div class="pf2-h">${I('list-checks', 14)}<b>Starting line-up · Round 6</b><span class="ui-chip ui-chip--blue">Suggested</span></div>
          ${[['LM', 'mint', 'Liam M. starts', 'green', 'Starts'], ['JR', 'amber', 'Jack R. on the bench', 'orange', 'Bench']].map(([ini, av, t, k, c]) => `<div class="pf2-row"><span class="ui-avatar ui-avatar--${av}">${ini}</span><b>${t}</b><span class="ui-chip ui-chip--${k}">${c}</span></div>`).join('')}
        </div>
      </div></div>`;
    },
    // Sportsman: the whole field with its stations, a fatigue alert and a coaching cue (spCoach, spMedical)
    spMini: () => {
      const I = window.FI.icon;
      const st = [['1', 15.3, 25.8], ['2', 29.9, 52.5], ['3', 37.2, 27.5], ['4', 66.9, 62.5], ['5', 87.8, 82.5]];
      return `
      <div class="lx sp2">
        <div class="sp2-field"><i class="sp2-mid"></i><i class="sp2-circle"></i><i class="sp2-box"></i><i class="sp2-box is-r"></i>
          ${st.map(([n, x, y]) => `<span class="sp2-st" style="left:${x}%;top:${y}%">${n}</span>`).join('')}<span class="sp2-st is-alert" style="left:82%;top:50%">7</span>
        </div>
        <div class="sp2-alert"><span class="sp2-alert__ic">${I('heart-pulse', 13)}</span><span><b>Player 7 · fatigue alert</b><small>Level 2 of 4 · medical crew told</small></span></div>
        <div class="sp2-cue">${I('pencil-ruler', 13)}<span><b>Plant your foot closer to the ball</b><small>Ava K. · Under 10s · station 1</small></span></div>
      </div>`;
    },
    pfMiniV1: () => {
      const I = window.FI.icon;
      const load = [40, 55, 48, 62, 70, 58, 66];
      return `
      <div class="lx ed edm"><div class="pfm">
        <div class="ed-card pfm-card">
          <div class="ed-h"><span class="ui-avatar ui-avatar--mint">MC</span><span><b>Mia Chen</b><small>U16 Netball · Goal attack</small></span><span class="ui-chip ui-chip--green">Available</span></div>
          <div class="pfm-chart"><small>Training load · 7 days</small><span class="pfm-bars">${load.map((h, i) => `<i style="--h:${h}%"${i === 4 ? ' class="is-hi"' : ''}></i>`).join('')}</span><small class="pfm-ok">${I('check', 12)}Within her range</small></div>
        </div>
        <span class="pfm-coach">${I('users', 12)}The coach picks the team</span>
      </div></div>`;
    },
    spMiniV1: () => {
      const I = window.FI.icon;
      const st = [[18, 28], [50, 22], [82, 28], [18, 72], [50, 78], [82, 72]];
      return `
      <div class="lx ed edm"><div class="spm">
        <div class="spm-field">
          <i class="spm-mid"></i><i class="spm-circle"></i>
          ${st.map(([x, y], i) => `<span class="spm-st${i === 3 ? ' is-alert' : ''}" style="left:${x}%;top:${y}%">${i + 1}</span>`).join('')}
          <span class="spm-bot">${I('bot', 14)}</span>
        </div>
        <div class="spm-alert"><span class="spm-alert__ico">${I('heart-pulse', 14)}</span><span><b>Medic called</b><small>Station 4 · on the way</small></span></div>
      </div></div>`;
    },
    // Health, Childcare, Real Estate (one tool each: the drawing sits on the left of the wide card)
    hrsMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm edm--teal"><div class="hsm">
        <div class="ed-card hsm-check"><b class="hsm-h">${I('shield-check', 16)}Before any AI action</b>
          ${['Consent on file', 'Faces blurred on camera', 'A nurse makes the call'].map(s => `<span class="hsm-row"><i>${I('check', 12)}</i>${s}</span>`).join('')}
        </div>
        <div class="ed-card hsm-alert"><span class="ui-chip ui-chip--orange">Fall alert · Room 12</span><span class="hsm-who"><span class="ui-avatar ui-avatar--rose">RN</span><span><b>Nurse confirming</b><small>2 min ago</small></span></span></div>
      </div></div>`;
    },
    ccMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm edm--purple"><div class="ccm">
        <span class="ccm-bot">${I('bot', 28)}</span>
        <div class="ed-card ccm-card">
          <div class="ed-h"><span><b>Helper robot · Room 2</b><small>Working with the educator</small></span></div>
          <ol class="ccm-tasks">${[['Tidy the reading corner', 'done'], ['Fetch art supplies', 'now'], ['Story prompt at 2:00', '']].map(([s, k]) => `<li class="${k ? `is-${k}` : ''}"><i>${k === 'done' ? I('check', 12) : ''}</i>${s}</li>`).join('')}</ol>
        </div>
        <span class="ccm-ok">${I('users', 12)}Educator in charge</span>
      </div></div>`;
    },
    plMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="ed-card plm">
        <span class="plm-img">${I('house', 34)}</span>
        <div class="plm-body">
          <b>14 Banksia Street</b><small>3 bed · 2 bath · 620 m²</small>
          <span class="plm-est"><b>$1.31M</b><small>Likely value</small></span>
          <span class="plm-range"><i></i><em></em></span><span class="plm-ends"><small>$1.22M</small><small>$1.40M</small></span>
          <span class="plm-tags"><i>Loans</i><i>Insurance</i><i>Trades</i></span>
        </div>
      </div></div>`;
    },
    // Industry row visuals (Education, 2026-11-30): still drawings in calm badge-blue tokens. Names and units are made up.
    // LMS: a 13-week unit drafted by AI, one week waiting for an academic.
    edLms: () => {
      const I = window.FI.icon;
      const st = w => w <= 3 ? 'pub' : w <= 5 ? 'ok' : w === 6 ? 'rev' : 'draft';
      return `
      <div class="lx ed ed-lms">
        <div class="ed-card ed-lms__unit">
          <div class="ed-h">${I('book-open', 16)}<span><b>Business Analytics</b><small>13-week unit · AI draft from the outline</small></span></div>
          <ol class="ed-weeks">${Array.from({ length: 13 }, (_, i) => `<li class="is-${st(i + 1)}">${i + 1}</li>`).join('')}</ol>
          <ul class="ed-legend"><li class="is-pub">Published</li><li class="is-ok">Approved</li><li class="is-rev">In review</li><li class="is-draft">Draft</li></ul>
        </div>
        <div class="ed-card ed-lms__ask">
          <span class="ed-flag">${I('clock', 12)}Waiting for an academic</span>
          <b>Week 6 is ready for review</b>
          <small>Nothing reaches students until it is approved</small>
          <span class="ed-btns"><i class="is-dark">Review</i><i>Edit</i></span>
        </div>
      </div>`;
    },
    // SMS: one student record, from enquiry to placement, with a reminder.
    edSms: () => {
      const I = window.FI.icon;
      const steps = ['Enquiry', 'Offer', 'Enrolled', 'Classes', 'Placement'];
      return `
      <div class="lx ed ed-sms">
        <div class="ed-card ed-sms__rec">
          <div class="ed-h"><span class="ui-avatar ui-avatar--blue">AP</span><span><b>Arjun Patel</b><small>Bachelor of IT · international student</small></span><span class="ui-chip ui-chip--green">Ready</span></div>
          <ol class="ed-step">${steps.map((t, i) => `<li class="${i < 4 ? 'is-done' : ''}${i === 3 ? ' is-now' : ''}"><i></i><small>${t}</small></li>`).join('')}</ol>
          <div class="ed-kv">${[['Course', '4 units'], ['Attendance', '92%'], ['Next payment', '14 Apr'], ['Offer', 'Signed online']].map(([k, v]) => `<span><small>${k}</small><b>${v}</b></span>`).join('')}</div>
        </div>
        <span class="ed-chip-dark">${I('id-card', 14)}<span><b>Passport expires in 60 days</b><small>Reminder sent to student services</small></span></span>
      </div>`;
    },
    // Lumina: picture tiles for little ones, and a checked answer from Lumi.
    edLumina: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed ed-lu">
        <div class="ed-card ed-lu__tab">
          <div class="lu-tiles lu-tiles--2">${[['sun', 'is-y'], ['apple', 'is-r'], ['fish', 'is-b'], ['star', 'is-v']].map(([ic, k]) => `<span class="${k}">${I(ic, 28)}</span>`).join('')}</div>
          <span class="ed-lu__read">${I('volume-2', 16)}Read to me</span>
        </div>
        <div class="ed-lu__chat">
          <p class="ed-bub ed-bub--q">Why is the sky blue?</p>
          <p class="ed-bub ed-bub--a"><span class="spec__ai">AI</span>Sunlight has every colour, and the air bends blue the most.</p>
          <span class="ed-check">${I('shield-check', 12)}Checked before Mia sees it</span>
          <span class="ed-chip-soft">${I('users', 12)}Grown-ups can read every question</span>
        </div>
      </div>`;
    },
    // Grading: a rubric with AI drafts per criterion and the teacher's marks.
    edGradeV1: () => {
      const I = window.FI.icon;
      const lv = ['P', 'C', 'D', 'HD'];
      const rows = [['Structure', 2, 2], ['Evidence', 1, 2], ['Clarity', 2, 2]];
      return `
      <div class="lx ed ed-gr">
        <div class="ed-card ed-gr__sheet">
          <div class="ed-h"><span class="ui-avatar ui-avatar--rose">MC</span><span><b>Mia Chen</b><small>Assessment 2 · business report</small></span></div>
          <div class="ed-rub"><span></span>${lv.map(l => `<small>${l}</small>`).join('')}
            ${rows.map(([n, ai, pick]) => `<span class="ed-rub__n">${n}</span>${lv.map((_, i) => `<i class="${i === ai ? 'is-ai' : ''}${i === pick ? ' is-pick' : ''}">${i === pick ? I('check', 12) : i === ai ? SPARK : ''}</i>`).join('')}`).join('')}
          </div>
          <ul class="ed-legend"><li class="is-ai">AI draft</li><li class="is-pick">Teacher’s mark</li></ul>
        </div>
        <div class="ed-card ed-gr__fb">
          <span class="ed-flag ed-flag--ai">${SPARK}AI feedback draft</span>
          <p>Clear structure. Add one more source to support section 3.</p>
          <span class="ed-btns"><i class="is-dark">Accept</i><i>Edit</i></span>
        </div>
      </div>`;
    },
    // Course Design: a one-line brief becomes a draft course plan for staff to review.
    edCourseV1: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed ed-cd">
        <div class="ed-cd__prompt">${SPARK}<span>Create a 13-week unit on workplace communication</span></div>
        <div class="ed-card ed-cd__plan">
          <div class="ed-h">${I('book-open', 16)}<span><b>Unit plan</b><small>Workplace Communication</small></span><span class="ui-chip ui-chip--blue">Draft for review</span></div>
          <ol class="ed-cd__weeks">${[['Week 1', 'Communication basics', 'done'], ['Week 2', 'Writing for the workplace', 'done'], ['Week 3', 'Presenting ideas', 'gen'], ['Week 4', '', 'skel']].map(([w, t, k]) => `<li class="is-${k}"><b>${w}</b>${k === 'skel' ? '<span class="lx-skel" style="--w:60%"></span>' : `<span>${t}</span>`}${k === 'done' ? `<i>${I('check', 12)}</i>` : k === 'gen' ? `<em>${SPARK}Writing</em>` : ''}</li>`).join('')}</ol>
          <div class="ed-cd__lo">${['LO1 Write clearly', 'LO2 Present ideas', 'LO3 Give feedback'].map(t => `<span>${t}</span>`).join('')}</div>
        </div>
      </div>`;
    },
    // Education row v2 (2026-12-01). Marking & Grading: a submitted report with marked passages, an AI draft mark per rubric criterion (checked twice) and the marker's call on each; results wait for the coordinator.
    edGrade: () => {
      const I = window.FI.icon;
      const rows = [[1, 'Analysis', '7.5', 'Accepted', 'green'], [2, 'Evidence', '6', '6.5 · Edited', 'orange'], [0, 'Writing', '8', 'Accepted', 'green']];
      return `
      <div class="lx ed ed-gr2">
        <div class="ed-card ed-gr2__paper">
          <div class="ed-h">${I('file-text', 16)}<span><b>Business report</b><small>Noah Park · Assessment 2</small></span></div>
          <div class="ed-gr2__lines">
            <span class="lx-skel" style="--w:94%"></span><span class="lx-skel" style="--w:86%"></span>
            <span class="ed-gr2__hl"><i>1</i><span class="lx-skel" style="--w:78%"></span></span>
            <span class="lx-skel" style="--w:90%"></span><span class="lx-skel" style="--w:64%"></span>
            <span class="ed-gr2__hl"><i>2</i><span class="lx-skel" style="--w:72%"></span></span>
            <span class="lx-skel" style="--w:84%"></span><span class="lx-skel" style="--w:92%"></span>
            <span class="lx-skel" style="--w:76%"></span><span class="lx-skel" style="--w:88%"></span><span class="lx-skel" style="--w:52%"></span>
          </div>
        </div>
        <div class="ed-card ed-gr2__marks">
          <div class="ed-h">${SPARK}<span><b>Marking by criterion</b><small>AI draft, checked twice</small></span></div>
          <div class="ed-gr2__tbl">
            <small></small><small>Criterion</small><small>AI draft</small><small>Marker</small>
            ${rows.map(([n, c, ai, m, k]) => `<span class="ed-gr2__pin">${n ? `<i>${n}</i>` : ''}</span><span>${c}</span><span class="ed-gr2__ai${k === 'orange' ? ' is-edited' : ''}">${ai}<small>/10</small></span><span class="ui-chip ui-chip--${k}">${m}</span>`).join('')}
          </div>
          <div class="ed-gr2__total"><span>Total</span><span class="ed-gr2__bar"><i></i></span><b>22 / 30</b></div>
        </div>
        <div class="ed-gr2__hold">${I('lock', 14)}Results held until the coordinator releases them</div>
      </div>`;
    },
    // Course Design: four phases gated by approval; phase 2 maps the course against accreditation standards, with the one gap flagged for the director's review.
    edCourse: () => {
      const I = window.FI.icon;
      const ph = [['Business case', 'done'], ['Course', 'now'], ['Units', ''], ['Teaching', '']];
      const cols = ['Written', 'Practical', 'Placement'];
      const rows = [['Professionalism', ['A1', 'P2', 'PL1']], ['OT process', ['A2', 'P1', 'PL2']], ['Communication', ['A3', 'P1', 'PL1']], ['Knowledge', ['A1 A4', 'P3', '']]];
      return `
      <div class="lx ed ed-cd2">
        <ol class="ed-cd2__phases">${ph.map(([t, k], i) => `<li class="${k ? `is-${k}` : ''}"><i>${k === 'done' ? I('check', 12) : i + 1}</i><span><small>Phase ${i + 1}</small>${t}</span></li>`).join('')}</ol>
        <div class="ed-card ed-cd2__map">
          <div class="ed-h">${I('list-checks', 16)}<span><b>Accreditation mapping</b><small>Master of Occupational Therapy · OT Council standards</small></span></div>
          <div class="ed-cd2__grid">
            <small></small>${cols.map(c => `<small>${c}</small>`).join('')}
            ${rows.map(([n, v]) => `<span class="ed-cd2__std">${n}</span>${v.map(x => x ? `<i>${x}</i>` : `<i class="is-gap"><span class="ui-warn">!</span>Gap</i>`).join('')}`).join('')}
          </div>
          <div class="ed-cd2__foot"><span class="ed-cd2__cov"><i></i></span><small>11 of 12 covered</small></div>
        </div>
        <div class="ed-card ed-cd2__gate">
          <span class="ed-flag ed-flag--ai">${SPARK}Placement task suggested</span>
          <b>Director review · Phase 2</b>
          <small>Units open once this phase is approved</small>
          <span class="ed-btns"><i class="is-dark">Approve</i><i>Comment</i></span>
        </div>
      </div>`;
    },
    // Health row (2026-12-01). AI Human Rights Stack: a possible fall in a shared lounge (no cameras in bedrooms or bathrooms, person blurred on site) passes the four checks before staff are alerted; staff decide, video stays on site.
    hsRights: () => {
      const I = window.FI.icon;
      const checks = [['Consent', 'Margaret said yes'], ['Location', 'Shared area'], ['Model', 'Approved for falls'], ['Stop button', 'Not paused']];
      return `
      <div class="lx hs">
        <div class="ed-card hs-plan">
          <div class="ed-h">${I('map-pin', 16)}<span><b>Wattle House</b><small>Level 1</small></span></div>
          <div class="hs-plan__map">
            <div class="hs-room hs-room--lounge"><img class="hs-room__img" src="assets/health/lounge.jpg" alt=""><span class="hs-room__n">${I('camera', 12)}Lounge</span><span class="hs-fall"></span></div>
            <div class="hs-room hs-room--off"><span class="hs-room__n">Room 12</span><span class="hs-off">${I('camera-off', 14)}No cameras</span></div>
            <div class="hs-room hs-room--dining"><img class="hs-room__img" src="assets/health/dining.jpg" alt=""><span class="hs-room__n">${I('camera', 12)}Dining</span></div>
            <div class="hs-room hs-room--off"><span class="hs-room__n">Bathroom</span><span class="hs-off">${I('camera-off', 14)}No cameras</span></div>
          </div>
          <span class="hs-plan__note">${I('eye-off', 12)}Faces and bodies blurred on site</span>
        </div>
        <div class="ed-card hs-check">
          <div class="ed-h">${I('shield-check', 16)}<span><b>Rights check</b><small>Before the AI acts</small></span><span class="ui-chip ui-chip--orange">Possible fall · Lounge</span></div>
          <ul class="hs-check__list">${checks.map(([t, d]) => `<li><span class="ui-ok">${CHECK}</span><span><b>${t}</b><small>${d}</small></span></li>`).join('')}</ul>
          <div class="hs-check__out">${I('bell', 14)}<span>Alert sent to staff on duty</span><span class="ed-btns"><i class="is-dark">Confirm</i><i>Change</i><i>Reject</i></span></div>
        </div>
        <div class="hs-site">${I('lock', 14)}Video stays on site. Only the alert is sent.</div>
      </div>`;
    },
    // Childcare row (2026-12-01). Childcare Humanoid Robotics: the robot works through a task list the room approved (support jobs only, direct care refused), an educator is always present, any staff member can stop it, and it never counts toward ratios.
    ccRowV1: () => {
      const I = window.FI.icon;
      const tasks = [['done', 'Pack away the block corner', '9:40'], ['now', 'Fetch paint and aprons', 'Now'], ['next', 'Lunch set-up reminder', '11:30']];
      return `
      <div class="lx cc">
        <div class="ed-card cc-list">
          <div class="ed-h">${I('list-checks', 16)}<span><b>Today’s task list</b><small>Wombat Room · approved by the room lead</small></span></div>
          <ul class="cc-list__tasks">${tasks.map(([k, t, w]) => `<li class="is-${k}"><i>${k === 'done' ? I('check', 12) : k === 'now' ? I('bot', 12) : ''}</i><span>${t}</span><small>${w}</small></li>`).join('')}</ul>
          <div class="cc-list__no">${I('ban', 14)}<span><b>Change a nappy</b><small>Refused · direct care stays with educators</small></span></div>
        </div>
        <div class="ed-card cc-bot">
          <div class="ed-h">${I('bot', 16)}<span><b>Support robot</b><small>Working in Wombat Room</small></span></div>
          <div class="cc-bot__with"><span class="ui-avatar ui-avatar--mint">SL</span><span><b>Sam Lee</b><small>Educator present</small></span><span class="ui-ok">${CHECK}</span></div>
          <div class="cc-bot__stop"><span class="cc-stop">Stop</span><small>Any staff member can stop it at once</small></div>
        </div>
        <div class="cc-ratio">${I('users', 14)}<span>Ratio: <b>2 educators</b> for 8 children</span><span class="cc-ratio__bot">${I('bot', 12)}Robot not counted</span></div>
      </div>`;
    },
    // Childcare row v2 (2026-12-01): one classroom photo (robot doing a support job, educator with the children) with the task list on top and two pins. Drop the photo at assets/childcare/room.jpg and set CC_PHOTO.
    ccRow: () => {
      const I = window.FI.icon;
      const CC_PHOTO = 'assets/childcare/room.jpg';
      const tasks = [['now', 'Pack away the block corner', 'Now']];
      return `
      <div class="lx cc cc2">
        ${CC_PHOTO ? `<img class="cc2-photo" src="${CC_PHOTO}" alt="">` : `<div class="cc2-photo photo-ph">${I('image', 22)}<small>Photo: classroom, robot tidying, educator with children</small></div>`}
        <div class="ed-card cc-list cc2-list">
          <div class="ed-h">${I('list-checks', 16)}<span><b>Today’s task list</b><small>Approved by the room lead</small></span></div>
          <ul class="cc-list__tasks">${tasks.map(([k, t, w]) => `<li class="is-${k}"><i>${k === 'done' ? I('check', 12) : I('bot', 12)}</i><span>${t}</span><small>${w}</small></li>`).join('')}</ul>
          <div class="cc-list__no">${I('ban', 14)}<span><b>Change a nappy</b><small>Refused · direct care stays with educators</small></span></div>
        </div>
        <span class="cc2-pin cc2-pin--bot">${I('bot', 12)}Support robot · not counted toward ratios</span>
        <span class="cc2-pin cc2-pin--edu">${I('users', 12)}Educator present</span>
      </div>`;
    },
    // Real Estate row (2026-12-01). Plotara: a property file (facts with their sources) over a sales timeline drawn on the stage, ending in an estimate range; yearly cost and next steps (loans, quotes). Address and figures are made up. Drop a house photo at assets/real-estate/house.jpg and set PL_PHOTO.
    plRowV1: () => {
      const I = window.FI.icon;
      const PL_PHOTO = '';
      const facts = [['Built 1962', 'Council records'], ['Land 412 m²', 'Title'], ['General residential', 'Zoning']];
      const pts = [['2009', '$612k', 0, 88.8], ['2016', '$845k', 41.2, 65.5], ['2021', '$1.12M', 70.6, 38]];
      return `
      <div class="lx pl">
        <div class="pl-chart">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,88.8 41.2,65.5 70.6,38" /><polyline class="is-est" points="70.6,38 100,19" /></svg>
          ${pts.map(([y, v, x, t]) => `<span class="pl-pt" style="left:${x}%;top:${t}%"><i></i><small><b>${v}</b> Sold ${y}</small></span>`).join('')}
          <span class="pl-band"></span>
          <span class="pl-est"><small>Estimate today</small><b>$1.31M</b><small>Range $1.22M to $1.40M</small></span>
        </div>
        <div class="ed-card pl-file">
          <div class="pl-file__h">${PL_PHOTO ? `<img src="${PL_PHOTO}" alt="">` : `<span class="pl-file__ph">${I('house', 18)}</span>`}<span><b>14 Banksia Street</b><small>Property file</small></span></div>
          <ul class="pl-file__facts">${facts.map(([f, s]) => `<li><span>${f}</span><em>${s}</em></li>`).join('')}</ul>
        </div>
        <div class="pl-cost">${I('calculator', 14)}<span>Yearly cost to own <b>$8,940</b></span><span class="pl-cost__next">Compare loans</span><span class="pl-cost__next">Get trade quotes</span></div>
      </div>`;
    },
    // Real Estate row v2 (2026-12-01): a large property file card with the house photo, next to a small white sales-history chart card ending in today's estimate range. Drop the photo at assets/real-estate/house.jpg and set PL_PHOTO.
    plRow: () => {
      const I = window.FI.icon;
      const PL_PHOTO = 'assets/real-estate/house.jpg';
      const facts = [['Built 1962', 'Council records'], ['Land 412 m²', 'Title'], ['General residential', 'Zoning']];
      const pts = [['2009', '$612k', 8, 88.8], ['2016', '$845k', 36, 65.5], ['2021', '$1.12M', 64, 38], ['Today', '', 92, 19]];
      const line = pts.map(p => `${p[2]},${p[3]}`).join(' ');
      return `
      <div class="lx pl pl2">
        <div class="ed-card pl2-file">
          ${PL_PHOTO ? `<img class="pl2-file__photo" src="${PL_PHOTO}" alt="">` : `<div class="pl2-file__photo photo-ph">${I('house', 22)}<small>Photo: house front</small></div>`}
          <div class="pl2-file__body">
            <div class="pl-file__h"><span><b>14 Banksia Street</b><small>Property file · every fact with its source</small></span></div>
            <ul class="pl-file__facts">${facts.map(([f, s]) => `<li><span>${f}</span><em>${s}</em></li>`).join('')}</ul>
          </div>
        </div>
        <div class="ed-card pl2-chart">
          <div class="ed-h">${I('chart-scatter', 16)}<span><b>Sales history</b><small>Sold prices and today’s estimate</small></span></div>
          <div class="pl2-plot">
            ${pts.map(p => `<span class="pl2-grid" style="left:${p[2]}%"></span>`).join('')}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polygon points="8,100 ${pts.slice(0, 3).map(p => `${p[2]},${p[3]}`).join(' ')} 64,100" />
              <polyline points="${pts.slice(0, 3).map(p => `${p[2]},${p[3]}`).join(' ')}" /><polyline class="is-est" points="64,38 92,19" />
            </svg>
            <span class="pl2-band" style="left:92%"></span>
            ${pts.slice(0, 3).map(([y, v, x, t]) => `<span class="pl-pt" style="left:${x}%;top:${t}%"><i></i><small><b>${v}</b></small></span>`).join('')}
            <span class="pl2-flag">Estimate $1.31M<small>$1.22M to $1.40M</small></span>
          </div>
          <div class="pl2-axis">${pts.map(p => `<span style="left:${p[2]}%">${p[0]}</span>`).join('')}</div>
          <div class="pl2-next"><span class="pl2-next__cost"><b>$8,940</b>/yr to own</span><span class="pl-cost__next">Compare loans</span><span class="pl-cost__next">Get quotes</span></div>
        </div>
      </div>`;
    },
    // Sports rows (2026-12-01). Names and numbers are made up.
    // Primeform: one junior's weekly load across school, club and academy against a growth-phase cap, next to the explained Saturday squad.
    pfRow: () => {
      const I = window.FI.icon;
      const wk = [[30, 35, 20], [30, 40, 20], [25, 35, 25], [30, 40, 25], [30, 42, 26], [35, 45, 32]];
      const squad = [['AR', 'Ava Ross', 'Starts', 'green', 'Ready, full week of training', 'mint'], ['LP', 'Leo Park', 'Bench', 'orange', 'Over his load cap this week', 'rose'], ['SO', 'Sam Ortiz', 'Starts', 'green', 'Cleared after a staged return', 'blue']];
      return `
      <div class="lx sp">
        <div class="ed-card pf-load">
          <div class="ed-h"><span class="ui-avatar ui-avatar--rose">LP</span><span><b>Leo Park</b><small>U14 · school, club and academy</small></span><span class="ui-chip ui-chip--orange">Growth phase</span></div>
          <div class="pf-plot">
            <span class="pf-cap"><small>Growth-phase cap</small></span>
            ${wk.map((v, i) => `<span class="pf-bar${i === 5 ? ' is-over' : ''}">${v.map((h, k) => `<i class="k${k}" style="height:${(h / 120 * 100).toFixed(1)}%"></i>`).join('')}</span>`).join('')}
          </div>
          <div class="pf-axis">${wk.map((_, i) => `<span>${i === 5 ? 'This week' : `W${i + 1}`}</span>`).join('')}</div>
          <ul class="ed-legend pf-legend"><li class="k0">School</li><li class="k1">Club</li><li class="k2">Academy</li></ul>
        </div>
        <div class="ed-card pf-squad">
          <div class="ed-h">${I('list-checks', 16)}<span><b>Saturday squad</b><small>Suggested, with a reason for each pick</small></span></div>
          <ul class="pf-squad__list">${squad.map(([a, n, c, k, r, av]) => `<li><span class="ui-avatar ui-avatar--${av}">${a}</span><span><b>${n}</b><small>${r}</small></span><span class="ui-chip ui-chip--${k}">${c}</span></li>`).join('')}</ul>
          <span class="pf-squad__swap">${I('pencil-ruler', 12)}The coach can swap any pick</span>
        </div>
      </div>`;
    },
    // Sportsman: one community field split into six zones, each with its own module and signal light; a fatigue signal goes to the medic, and a multi-angle review pack goes to the official.
    spRow: () => {
      const I = window.FI.icon;
      const DOTS = [[[20, 30], [45, 55], [70, 25], [60, 70]], [[25, 60], [50, 30], [75, 55], [40, 75]], [[15, 40], [35, 65], [55, 30], [75, 60], [85, 35], [45, 45]], [[20, 50], [50, 50], [80, 50]], [[25, 35], [55, 65], [70, 35], [40, 50]], [[50, 45], [30, 70]]];
      const zones = [['Z1', 'Passing', 'Drills', 'drill'], ['Z2', 'Shooting', 'Drills', 'drill'], ['Z3', 'Small-sided game', 'Play', 'play'], ['Z4', 'Agility', 'Drills', 'drill'], ['Z5', 'Conditioning', 'Medical', 'med'], ['Z6', 'Goalkeeping', 'Stoppage', 'stop']];
      return `
      <div class="lx sp sp--field">
        <div class="sp-field">
          ${zones.map(([z, m, st, k], zi) => `<div class="sp-zone is-${k}"><span class="sp-zone__n"><b>${z}</b> ${m}</span><span class="sp-dots">${DOTS[zi].map(([x, y], di) => `<i style="left:${x}%;top:${y}%"${k === 'med' && di === 2 ? ' class="is-flag"' : ''}></i>`).join('')}</span><span class="sp-zone__st"><i></i>${st}</span></div>`).join('')}
          ${['tl', 'tr', 'bl'].map(p => `<span class="sp-cam sp-cam--${p}">${I('cctv', 12)}</span>`).join('')}
        </div>
        <div class="ed-card sp-alert">
          <div class="ed-h">${I('heart-pulse', 16)}<span><b>Fatigue signal · Zone 5</b><small>Sent to the medic on duty</small></span><span class="ui-chip ui-chip--orange">78% confident</span></div>
          <p>The player comes off only after medical sign-off.</p>
          <span class="ed-btns"><i class="is-dark">Sign off</i><i>Keep watching</i></span>
        </div>
        <div class="sp-ref">${I('flag', 14)}Review pack · 3 angles in sync · the official decides</div>
      </div>`;
    },
    // AI Human Rights Stack feature visuals v2 (2026-12-01): still drawings, each in its own form. Names and times are made up.
    // Alerts in shared areas: the camera view is blurred on the device and stays inside the site; only a short event message crosses the boundary.
    hr2Alert: () => {
      const I = window.FI.icon;
      return `
      <div class="lx hr2">
        <div class="hr2-site">
          <span class="hr2-site__tag">${I('house', 14)}On site · Wattle House</span>
          <div class="hr2-cam"><img src="assets/health/lounge.jpg" alt=""><span class="hr2-cam__blur"></span><span class="hr2-cam__lbl">${I('camera', 12)}Lounge · shared area</span><span class="hr2-cam__chip">${I('eye-off', 12)}Blurred on the device</span></div>
          <span class="hr2-site__keep">${I('lock', 12)}Video stays here</span>
        </div>
        <span class="hr2-wire"></span>
        <div class="ed-card hr2-msg">
          <span class="ed-flag">${I('bell', 12)}Possible fall</span>
          <b>Lounge · 2:04 pm</b>
          <small>Sent to staff on duty</small>
          <span class="hr2-msg__only">Only this message leaves the site</span>
        </div>
      </div>`;
    },
    // Consent, one purpose at a time: one resident's consent card, decided by a substitute decision-maker, with one purpose withdrawn.
    hr2Consent: () => {
      const I = window.FI.icon;
      const rows = [['Fall alerts', 'Yes', 'green', '3 Mar'], ['Care-note drafts', 'Yes', 'green', '3 Mar'], ['Translation', 'Withdrawn', 'orange', '12 Nov'], ['Photos to family', 'No', 'gray', '3 Mar']];
      return `
      <div class="lx hr2">
        <div class="ed-card hr2-con">
          <div class="ed-h"><span class="ui-avatar ui-avatar--rose">MW</span><span><b>Margaret Wills</b><small>Room 12 · consent record</small></span></div>
          <p class="hr2-con__by">${I('hand-heart', 12)}Decided by Anna, her daughter and substitute decision-maker</p>
          <ul class="hr2-con__list">${rows.map(([p, v, k, d]) => `<li><span>${p}</span><span class="ui-chip ui-chip--${k}">${v}</span><small>${d}</small></li>`).join('')}</ul>
        </div>
        <div class="ed-card hr2-stop">
          <small>12 Nov · 9:40 am</small>
          <b>Translation withdrawn</b>
          <span class="ed-check">${CHECK}Related AI processing stopped</span>
        </div>
      </div>`;
    },
    // Every suggestion reviewed: an AI suggestion with its plain-language reason, the staff decision with a required reason, and the stop button any staff member can press.
    hr2Review: () => {
      const I = window.FI.icon;
      return `
      <div class="lx hr2">
        <div class="ed-card hr2-rev">
          <span class="ed-flag ed-flag--ai">${SPARK}AI suggestion · Room 12</span>
          <b class="hr2-rev__t">Add a night check at 2 am</b>
          <p class="hr2-rev__why">${I('lightbulb', 12)}<span><b>Why?</b> Two possible falls near the bed this week.</span></p>
          <span class="ed-btns"><i>Confirm</i><i>Change</i><i class="is-dark">Reject</i></span>
          <span class="hr2-rev__reason"><small>Reason (required)</small>Her son is staying overnight this week.</span>
        </div>
        <div class="ed-card hr2-kill">
          <span class="hr2-kill__btn">${I('octagon-x', 20)}</span>
          <b>Stop the AI</b>
          <small>Any staff member, any time</small>
          <span class="hr2-kill__log">Stopped by Lee · 3:12 am · recorded</span>
        </div>
        <span class="hr2-risk">${I('bell', 12)}High risk goes to the nurse on duty</span>
      </div>`;
    },
    // One rights dashboard, three views: the same page seen by a manager, a regulator and a family member.
    hr2Views: () => {
      const I = window.FI.icon;
      return `
      <div class="lx hr2">
        <div class="ed-card hr2-v hr2-v--m"><span class="hr2-v__who">Manager</span>
          <span class="hr2-v__kpi"><small>Consent coverage</small><b>92%</b><span class="hr2-v__bar"><i></i></span></span>
          <span class="hr2-v__row"><span>Incidents this week</span><b>3</b></span><span class="hr2-v__row"><span>Settings changes</span><b>1</b></span></div>
        <div class="ed-card hr2-v hr2-v--r"><span class="hr2-v__who">Regulator</span>
          <ul class="hr2-v__log">${[['2:04 pm', 'Alert sent · consent checked'], ['2:06 pm', 'Staff confirmed · reason given'], ['2:30 pm', 'Record unchanged']].map(([t, d]) => `<li><small>${t}</small><span>${d}</span></li>`).join('')}</ul>
          <span class="hr2-v__btn">${I('download', 12)}Download evidence</span></div>
        <div class="ed-card hr2-v hr2-v--f"><span class="hr2-v__who">Family</span>
          <b class="hr2-v__name">Margaret’s consent</b>
          <span class="hr2-v__row"><span>Fall alerts</span><span class="ui-chip ui-chip--green">Yes</span></span>
          <span class="hr2-v__row"><span>Translation</span><span class="ui-chip ui-chip--orange">Withdrawn</span></span>
          <span class="hr2-v__btn is-dark">Object or appeal</span></div>
      </div>`;
    },
    // Minis v2 (2026-12-01): each mini is one small screen with the input and what the AI made of it, not loose chips.
    hr2MiniNote: () => `
      <div class="lx hr2 hr2-mini"><div class="hr2-mc">
        <div class="hr2-mc__in"><small>${window.FI.icon('mic', 11)}From staff</small><span>“Ate half her lunch, quiet afternoon.”</span></div>
        <div class="hr2-mc__out"><small>${SPARK}Care-note draft</small><span>Lunch: about half. Calm, rested in the afternoon.</span>
          <span class="hr2-mc__btns"><i class="is-dark">Approve</i><i>Edit</i></span></div>
      </div></div>`,
    hr2MiniWhy: () => `
      <div class="lx hr2 hr2-mini"><div class="hr2-mc">
        <div class="hr2-mc__in"><small>${SPARK}Suggestion · Room 12</small><span><b>Add a night check at 2 am</b></span></div>
        <div class="hr2-mc__out hr2-mc__out--why"><small>${window.FI.icon('lightbulb', 11)}Why the AI suggests this</small>
          <ul><li>Two possible falls near the bed</li><li>Both between 1 and 3 am</li></ul></div>
      </div></div>`,
    hr2MiniLang: () => `
      <div class="lx hr2 hr2-mini"><div class="hr2-mc">
        <div class="hr2-mc__line"><em>EN</em><span>Your daughter is here.</span></div>
        <span class="hr2-mc__tr">${window.FI.icon('languages', 12)}Translated on site</span>
        <div class="hr2-mc__line is-big"><em>IT</em><span>Sua figlia è qui.</span></div>
      </div></div>`,
    hr2MiniTone: () => `
      <div class="lx hr2 hr2-mini"><div class="hr2-mc">
        <div class="hr2-mc__in"><small>${window.FI.icon('message-square', 11)}Message to the team</small><span>Margaret <s>refused meds again</s> <ins>chose not to take her 9 am dose</ins>.</span></div>
        <div class="hr2-mc__foot"><span class="ed-check">${CHECK}Respectful wording</span><span class="hr2-mc__btns"><i class="is-dark">Use suggestion</i></span></div>
      </div></div>`,
    // Childcare Humanoid Robotics feature visuals v2 (2026-12-01): still drawings. Names are made up.
    // Support jobs: a room plan where the robot only works the shelf and art table side; the play mat, nappy room and sleep room are no-go areas.
    cc3Room: () => {
      const I = window.FI.icon;
      return `
      <div class="lx cc3">
        <div class="cc3-room">
          <span class="cc3-room__tag">Wombat Room</span>
          <div class="cc3-zone cc3-zone--mat"><small>Play mat</small><span class="cc3-dots"><i class="is-edu"></i><i></i><i></i><i></i></span><em>${I('ban', 12)}Robot keeps clear</em></div>
          <div class="cc3-zone cc3-zone--shelf"><small>Block shelf</small></div>
          <div class="cc3-zone cc3-zone--art"><small>Art table</small></div>
          <div class="cc3-zone cc3-zone--no cc3-zone--nap"><small>${I('bed', 12)}Sleep room</small><em>No entry</em></div>
          <div class="cc3-zone cc3-zone--no cc3-zone--nappy"><small>Nappy change</small><em>No entry</em></div>
          <svg class="cc3-path" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="68,56 68,30 78,30"/><polyline points="68,56 84,56 84,74"/></svg>
          <span class="cc3-bot" style="--x:68%;--y:56%">${I('bot', 14)}</span>
        </div>
        <div class="ed-card cc3-jobs">
          <b>Today’s jobs</b>
          <ul>${[['done', 'Pack away blocks'], ['now', 'Fetch paint and aprons'], ['next', 'Lunch set-up reminder']].map(([k, t]) => `<li class="is-${k}"><i>${k === 'done' ? CHECK : k === 'now' ? I('bot', 11) : ''}</i>${t}</li>`).join('')}</ul>
        </div>
      </div>`;
    },
    // Safety you can see: any staff member's stop button goes to a separate safety controller that cuts motor power; restart only on site.
    cc3Safety: () => {
      const I = window.FI.icon;
      return `
      <div class="lx cc3">
        <div class="cc3-stops">${[['SL', 'Sam', 'Lead educator', 'mint'], ['PR', 'Priya', 'Educator', 'blue'], ['JO', 'Jo', 'Cook', 'amber']].map(([a, n, r, c]) => `<div class="ed-card cc3-stop"><span class="ui-avatar ui-avatar--${c}">${a}</span><span><b>${n}</b><small>${r}</small></span><span class="cc3-stop__btn">Stop</span></div>`).join('')}</div>
        <span class="cc3-wire"></span>
        <div class="ed-card cc3-ctrl">
          <span class="cc3-ctrl__ico">${I('cpu', 18)}</span>
          <b>Safety controller</b><small>Separate from the robot’s software</small>
          <span class="cc3-ctrl__off">${I('power', 14)}Motor power off</span>
        </div>
        <div class="cc3-lock">${I('lock', 14)}<span><b>Restart only on site</b><small>Never remotely</small></span></div>
      </div>`;
    },
    // Learning prompts: a picture card on the robot's screen with no names or scores, guardian consent first, and the educator records how the child went.
    cc3Prompts: () => {
      const I = window.FI.icon;
      return `
      <div class="lx cc3">
        <div class="cc3-screen">
          <span class="cc3-screen__q">What is this?</span>
          <span class="cc3-screen__pic">${I('apple', 40)}</span>
          <span class="cc3-screen__note">No names or scores on screen</span>
        </div>
        <div class="ed-card cc3-rec">
          <span class="ed-check">${CHECK}Guardian consent on file</span>
          <b>Educator notes</b>
          <ul>${[['Named the fruit', 'ok'], ['Counted to five', 'ok'], ['Try colours again', 'next']].map(([t, k]) => `<li class="is-${k}"><i>${k === 'ok' ? CHECK : ''}</i>${t}</li>`).join('')}</ul>
          <small>Recorded by Sam, not the robot</small>
        </div>
      </div>`;
    },
    // Local data: camera and audio processed inside the centre; only backups leave, to an Australian cloud region; access is logged and data is erased on request.
    cc3Data: () => {
      const I = window.FI.icon;
      return `
      <div class="lx cc3">
        <div class="cc3-site">
          <span class="cc3-site__tag">${I('house', 14)}In the centre</span>
          <div class="cc3-proc">${I('camera', 16)}<span><b>Camera and audio</b><small>Processed on site</small></span></div>
          <div class="ed-card cc3-log"><b>Access log</b>${[['9:02 am', 'Sam viewed the daily report'], ['2:15 pm', 'Priya exported tasks']].map(([t, d]) => `<span><small>${t}</small>${d}</span>`).join('')}</div>
        </div>
        <span class="cc3-wire cc3-wire--data"></span>
        <div class="ed-card cc3-cloud">${I('cloud', 18)}<b>Backup</b><small>Australian cloud region only</small><span class="cc3-erase">${I('trash-2', 12)}Erase on request</span></div>
      </div>`;
    },
    // Childcare feature visuals v3 (2026-12-01): one calm panel per feature (title + a plain table or list), bleeding off the stage like a product window.
    cc4Tasks: () => {
      const rows = [['Pack away blocks', 'Support', 'Approved', 'green'], ['Fetch paint and aprons', 'Support', 'Approved', 'green'], ['Lunch set-up reminder', 'Reminder', 'Approved', 'green'], ['Change a nappy', 'Direct care', 'Refused', 'red']];
      return `
      <div class="lx cc3 pnl">
        <span class="pnl__layer"></span>
        <div class="pnl__card">
          <b class="pnl__title">Task list</b>
          <div class="pnl__table pnl__table--3"><span>Task</span><span>Type</span><span>Status</span>
            ${rows.map(([t, k, s, c]) => `<b>${t}</b><span><i class="pnl__pill">${k}</i></span><span><span class="ui-chip ui-chip--${c}">${s}</span></span>`).join('')}
          </div>
        </div>
      </div>`;
    },
    cc4Safety: () => {
      const I = window.FI.icon;
      const rows = [['gauge', 'Speed', 'Slow limit, always on'], ['octagon-x', 'Stop button', 'Every staff member'], ['cpu', 'Motor power', 'Separate safety controller'], ['lock', 'Restart', 'On site only']];
      return `
      <div class="lx cc3 pnl">
        <span class="pnl__layer"></span>
        <div class="pnl__card">
          <b class="pnl__title">Safety</b>
          <ul class="pnl__list">${rows.map(([ic, t, v]) => `<li><span class="pnl__ico">${I(ic, 16)}</span><b>${t}</b><span>${v}</span></li>`).join('')}</ul>
        </div>
      </div>`;
    },
    cc4Prompts: () => {
      const I = window.FI.icon;
      const rows = [['image', 'What is this?', 'Picture card'], ['volume-2', 'Count to five', 'Read aloud'], ['image', 'Which colour?', 'Picture card']];
      return `
      <div class="lx cc3 pnl">
        <span class="pnl__layer"></span>
        <div class="pnl__card">
          <b class="pnl__title">Picture prompts</b>
          <ul class="pnl__list pnl__list--play">${rows.map(([ic, t, k]) => `<li><span class="pnl__play">${I(ic, 14)}</span><b>${t}</b><span><i class="pnl__pill">${k}</i></span></li>`).join('')}
            <li class="is-fade"><span class="pnl__play"></span><i class="lx-skel" style="--w:40%"></i><span></span></li></ul>
          <p class="pnl__foot">No names or scores on screen. Educators record how children went.</p>
        </div>
      </div>`;
    },
    // Plotara tool page visuals v2 (2026-12-01). Address, figures and names are made up; estimates are marked as estimates.
    // One file for every property: a calm panel, every fact with its source.
    pl3File: () => {
      const rows = [['Last sold', '$1.12M · 2021', 'Sales records'], ['Built', '1962', 'Council records'], ['Land', '412 m²', 'Title'], ['Zoning', 'General residential', 'Planning scheme'], ['Roof', 'Terracotta tile', 'Listing photos']];
      return `
      <div class="lx pl3 pnl">
        <span class="pnl__layer"></span>
        <div class="pnl__card">
          <b class="pnl__title">14 Banksia Street</b>
          <div class="pnl__table"><span>Fact</span><span>Value</span><span>Source</span>
            ${rows.map(([f, v, s]) => `<b>${f}</b><span>${v}</span><span><span class="pnl__pill">${s}</span></span>`).join('')}
          </div>
        </div>
      </div>`;
    },
    // Value and cost estimates: comparable sales as dots on a price scale, the estimate range over them, and the yearly cost of owning.
    pl3Value: () => {
      const comps = [[18, 80], [26, 62], [34, 86], [41, 70], [45, 90], [56, 76], [63, 64], [72, 84], [80, 60]];
      return `
      <div class="lx pl3">
        <div class="ed-card pl3-val">
          <div class="ed-h"><span><b>Value estimate</b><small>From 9 comparable sales nearby</small></span><span class="ui-chip ui-chip--orange">Estimate</span></div>
          <div class="pl3-scale">
            <span class="pl3-band" style="left:30%;width:40%"></span>
            ${comps.map(([x, y]) => `<i class="pl3-dot" style="left:${x}%;top:${y}%"></i>`).join('')}
            <span class="pl3-likely" style="left:50%"><b>$1.31M</b><small>Likely</small></span>
          </div>
          <div class="pl3-axis"><span>$1.22M<small>Low</small></span><span>$1.40M<small>High</small></span></div>
          <small class="pl3-note">Not a formal valuation</small>
        </div>
        <div class="ed-card pl3-cost">
          <b>Yearly cost to own</b><span class="pl3-cost__big">$8,940</span>
          ${[['Rates', '$2,610'], ['Insurance', '$1,980'], ['Water and upkeep', '$4,350']].map(([k, v]) => `<span class="pl3-cost__row"><span>${k}</span><b>${v}</b></span>`).join('')}
          <span class="pl3-cost__rent">Likely rent $620 a week</span>
        </div>
      </div>`;
    },
    // Portfolio and equity: three homes in three countries, loan and equity per home, totals in your own currency.
    pl3Portfolio: () => {
      const homes = [['Sydney', 'AUD', '$1.31M', 62, 'Loan 38%'], ['Auckland', 'NZD', '$980k', 45, 'Loan 55%'], ['London', 'GBP', '£640k', 80, 'Loan 20%']];
      return `
      <div class="lx pl3">
        <div class="ed-card pl3-port">
          <div class="ed-h"><span><b>Your portfolio</b><small>3 homes · totals in AUD</small></span></div>
          <ul>${homes.map(([c, cur, v, eq, ln]) => `<li><span class="pl3-port__c"><b>${c}</b><small>${cur} · ${v}</small></span><span class="pl3-port__bar"><i style="width:${eq}%"></i></span><small>${ln}</small></li>`).join('')}</ul>
          <div class="pl3-port__tot"><span>Estimated equity</span><b>A$2.04M</b></div>
          <span class="pl3-legend"><i></i>Equity<i class="is-loan"></i>Loan</span>
        </div>
      </div>`;
    },
    // Quotes from trades: three builder quotes side by side, with what the owner chose to share.
    pl3Quotes: () => {
      const I = window.FI.icon;
      const q = [['Harbour Builds', '$38,400', '3 weeks', '4.8', 12], ['North Line Co', '$41,900', '2 weeks', '4.6', 8], ['Oak and Iron', '$36,750', '5 weeks', '4.9', 21]];
      return `
      <div class="lx pl3">
        <div class="pl3-share">${I('eye', 12)}Shared: floor area, age and plans <span>${I('eye-off', 12)}Not shared: name and phone</span></div>
        <div class="pl3-quotes">${q.map(([n, p, w, r, j], i) => `<div class="ed-card pl3-q${i === 2 ? ' is-pick' : ''}"><b>${n}</b><span class="pl3-q__p">${p}</span><span class="pl3-q__row"><small>Start</small>${w}</span><span class="pl3-q__row"><small>Reviews</small>${I('star', 11)} ${r} · ${j} jobs</span></div>`).join('')}</div>
        <small class="pl3-quotes__foot">Reviews only from finished jobs</small>
      </div>`;
    },
    pl3MiniSearch: () => `
      <div class="lx pl3 hr2-mini"><div class="hr2-mc">
        <div class="hr2-mc__in"><small>${window.FI.icon('search', 11)}You type</small><span>“3 bedrooms near a good school, under $1.4M”</span></div>
        <div class="hr2-mc__out"><small>${SPARK}12 matching homes</small><span>Sorted by fit, each with its property file</span></div>
      </div></div>`,
    pl3MiniForm: () => `
      <div class="lx pl3 hr2-mini"><div class="hr2-mc">
        <small>${window.FI.icon('file-check', 11)}Loan application · filled in for you</small>
        ${[['Property', '14 Banksia Street'], ['Purchase price', '$1,310,000'], ['Deposit', '20%']].map(([k, v]) => `<span class="pl3-mf"><span>${k}</span><b>${v}</b><i>${CHECK}</i></span>`).join('')}
        <span class="pl3-mf__note">You confirm every field</span>
      </div></div>`,
    pl3MiniDraft: () => `
      <div class="lx pl3 hr2-mini"><div class="hr2-mc">
        <small>${window.FI.icon('mail', 11)}To the agent · draft</small>
        <span class="pl3-md">Hi Sam, could we see 14 Banksia Street on Saturday morning?</span>
        <span class="hr2-mc__btns"><i class="is-dark">Send</i><i>Edit</i></span>
      </div></div>`,
    pl3MiniRegion: () => `
      <div class="lx pl3 hr2-mini"><div class="hr2-mc">
        <small>${window.FI.icon('lock', 11)}Your personal data</small>
        <span class="pl3-mr">${window.FI.icon('map-pin', 14)}<span><b>Processed in Australia</b>Your own country’s region</span></span>
      </div></div>`,
    // Primeform tool page visuals v2 (2026-12-01). Names and numbers are made up.
    // Youth and junior schedule: one junior's week across school, club and academy, against a growth-phase load cap.
    pf3Week: () => {
      const days = [['Mon', [['School PE', 's']]], ['Tue', [['Club training', 'c']]], ['Wed', [['Academy', 'a']]], ['Thu', [['Club training', 'c'], ['Academy', 'x']]], ['Fri', []], ['Sat', [['Club match', 'c']]], ['Sun', []]];
      return `
      <div class="lx pf3">
        <div class="ed-card pf3-week">
          <div class="ed-h"><span class="ui-avatar ui-avatar--rose">LP</span><span><b>Leo Park · U14</b><small>School, club and academy</small></span><span class="ui-chip ui-chip--orange">Growth phase</span></div>
          <div class="pf3-days">${days.map(([d, s]) => `<div class="pf3-day"><small>${d}</small>${s.map(([t, k]) => `<span class="pf3-ses is-${k}">${k === 'x' ? `<s>${t}</s><em>Over cap</em>` : t}</span>`).join('') || '<span class="pf3-rest">Rest</span>'}</div>`).join('')}</div>
          <span class="ed-legend pf3-legend"><i class="k-s"></i>School<i class="k-c"></i>Club<i class="k-a"></i>Academy</span>
        </div>
        <div class="ed-card pf3-cap">
          <b>Weekly load</b>
          <span class="pf3-cap__n">312<small> / 340 cap</small></span>
          <span class="pf3-cap__bar"><i style="width:92%"></i><em style="left:100%"></em></span>
          <small>Adding Thursday’s academy session would go over</small>
          <span class="pf3-views"><i class="is-on">Coach view</i><i>Parent view</i></span>
        </div>
      </div>`;
    },
    // Match-day squad selection: a formation on a half pitch, one pick explained, and the bench.
    pf3Pitch: () => {
      const I = window.FI.icon;
      const xi = [['GK', 50, 88], ['DL', 18, 68], ['DC', 38, 72], ['DC', 62, 72], ['DR', 82, 68], ['MC', 30, 46], ['MC', 50, 50, 1], ['MC', 70, 46], ['FW', 50, 22]];
      return `
      <div class="lx pf3">
        <div class="pf3-pitch">
          <span class="pf3-pitch__box"></span><span class="pf3-pitch__arc"></span>
          ${xi.map(([p, x, y, sel]) => `<span class="pf3-pl${sel ? ' is-sel' : ''}" style="left:${x}%;top:${y}%">${p}</span>`).join('')}
        </div>
        <div class="ed-card pf3-why">
          <span class="ed-flag ed-flag--ai">${SPARK}Why Ava starts</span>
          <b>Ava Ross · midfield</b>
          <ul>${['Full week of training', 'No injury flags', 'Readiness 92'].map(t => `<li>${CHECK}${t}</li>`).join('')}</ul>
        </div>
        <div class="pf3-bench">${I('users', 14)}<span><b>Bench</b> Leo Park (load cap) · Sam Ortiz</span><span class="pf3-bench__swap">${I('rotate-ccw', 12)}Coach can swap any pick</span></div>
      </div>`;
    },
    // Load, readiness and return to play: a calm panel, one row per athlete with a suggestion for staff to review.
    pf3Ready: () => {
      const I = window.FI.icon;
      const rows = [['Ava Ross', '92', 'Play', 'green', 'Coach'], ['Sam Ortiz', '80', 'Play', 'green', 'Coach'], ['Leo Park', '61', 'Modify', 'orange', 'Coach'], ['Jordan Hale', '38', 'Rest', 'red', 'Physio']];
      return `
      <div class="lx pf3 pnl">
        <span class="pnl__layer"></span>
        <div class="pnl__card">
          <b class="pnl__title">Readiness today</b>
          <div class="pnl__table pf3-rt"><span>Athlete</span><span>Readiness</span><span>Suggestion</span><span>Reviewed by</span>
            ${rows.map(([n, r, s, c, w]) => `<b>${n}</b><span>${r}</span><span><span class="ui-chip ui-chip--${c}">${s}</span></span><span>${w}</span>`).join('')}
          </div>
          <span class="pf3-lockrow">${I('lock', 12)}Clinical notes: medical staff only</span>
        </div>
      </div>`;
    },
    // Club suite and kit store: a child asks for kit, a parent approves and pays, and a sponsor sees its report.
    pf3Kit: () => {
      const I = window.FI.icon;
      return `
      <div class="lx pf3">
        <div class="ed-card pf3-req">
          <small>Kit request from Noah · U12</small>
          <div class="pf3-item"><span class="pf3-item__ico">${I('shirt', 22)}</span><span><b>Training jersey</b><small>Size 12 · $45</small></span></div>
          <span class="pf3-req__state">Waiting for a parent</span>
        </div>
        <span class="pf3-arrow">${I('arrow-right', 16)}</span>
        <div class="ed-card pf3-pay">
          <small>Parent · approve and pay</small>
          <b>Training jersey for Noah</b>
          <span class="pf3-pay__sum"><span>Total</span><b>$45.00</b></span>
          <span class="ed-btns"><i class="is-dark">Approve and pay</i><i>Decline</i></span>
        </div>
      </div>`;
    },
    // Plotara "One file" v2 (2026-12-01): a tabbed property file (Facts open, each with its source) and the permits and drawings kept in the same file. Not the bleeding panel, so pages don't all open the same way.
    pl4File: () => {
      const I = window.FI.icon;
      const rows = [['Last sold', '$1.12M · 2021', 'Sales records'], ['Built', '1962', 'Council'], ['Land', '412 m²', 'Title'], ['Zoning', 'General residential', 'Planning']];
      return `
      <div class="lx pl3">
        <div class="ed-card pl4-file">
          <div class="pl4-photo"><img src="assets/real-estate/house.jpg" alt=""><span class="pl4-photo__tag"><b>14 Banksia Street</b><small>Property file</small></span></div>
          <div class="pl4-tabs"><span class="is-on">Facts</span><span>Sales history</span><span>Permits</span></div>
          <ul class="pl4-facts">${rows.map(([f, v, s]) => `<li><small>${f}</small><b>${v}</b><span class="pl4-src">${I('file-text', 11)}${s}</span></li>`).join('')}</ul>
        </div>
        <div class="ed-card pl4-docs">
          <b>Permits and drawings</b>
          ${[['Deck extension permit', '2015 · PDF'], ['Floor plan', '1962 · PDF']].map(([t, m]) => `<span class="pl4-doc"><span class="pl4-doc__ico">${I('file-text', 14)}</span><span><b>${t}</b><small>${m}</small></span></span>`).join('')}
        </div>
      </div>`;
    },
    // Sportsman tool page visuals v2 (2026-12-01). Names and numbers are made up.
    // A field in six zones: a venue console with a field minimap, and each zone's module, group and signal light.
    sp3Console: () => {
      const z = [['Z1', 'Passing', 'U10 · 12', 'Drills', 'g'], ['Z2', 'Shooting', 'U12 · 10', 'Drills', 'g'], ['Z3', 'Small-sided game', 'U14 · 14', 'Play', 'b'], ['Z4', 'Agility', 'U10 · 8', 'Drills', 'g'], ['Z5', 'Conditioning', 'U16 · 12', 'Medical', 'o'], ['Z6', 'Goalkeeping', 'U14 · 4', 'Stoppage', 'n']];
      return `
      <div class="lx sp3">
        <div class="ed-card sp3-con">
          <div class="ed-h"><span><b>Venue console</b><small>Riverside Park · field 1</small></span></div>
          <div class="sp3-con__body">
            <div class="sp3-mini">${z.map(([id, , , , k]) => `<span class="is-${k}">${id}</span>`).join('')}</div>
            <ul class="sp3-zl">${z.map(([id, m, g, st, k]) => `<li><b>${id}</b><span>${m}<small>${g}</small></span><span class="sp3-st is-${k}"><i></i>${st}</span></li>`).join('')}</ul>
          </div>
        </div>
      </div>`;
    },
    // Coaching that stays positive: one short cue at the station, a safe demonstration, and a progress card parents can read.
    sp3Cue: () => {
      const I = window.FI.icon;
      return `
      <div class="lx sp3">
        <div class="sp3-station">
          <small>Station Z1 · Passing</small>
          <b class="sp3-cue">Plant your standing foot beside the ball.</b>
          <span class="sp3-demo">${I('bot', 14)}Humanoid demonstrating at the station</span>
          <span class="sp3-over">${I('rotate-ccw', 12)}Coach can override</span>
        </div>
        <div class="ed-card sp3-prog">
          <small>Progress card · for parents</small>
          <b>Passing · Noah, U10</b>
          <ul>${[['Standing foot', 'ok'], ['Follow-through', 'ok'], ['Weight of pass', 'next']].map(([t, k]) => `<li class="is-${k}"><i>${k === 'ok' ? CHECK : ''}</i>${t}</li>`).join('')}</ul>
          <span class="sp3-prog__bar"><i style="width:66%"></i></span>
        </div>
      </div>`;
    },
    // Wellbeing and medical alerts: staged levels, the current signal with its confidence, and medical sign-off before a player comes off.
    sp3Alert: () => {
      const I = window.FI.icon;
      const lv = [['Watch', 'Coach keeps an eye', ''], ['Check', 'Medic checks the player', 'is-now'], ['Come off', 'Only after medical sign-off', 'is-lock']];
      return `
      <div class="lx sp3">
        <ol class="sp3-lv">${lv.map(([t, d, k], i) => `<li class="${k}"><span class="sp3-lv__n">${i + 1}</span><span><b>${t}</b><small>${d}</small></span>${k === 'is-lock' ? `<span class="sp3-lv__lock">${I('lock', 12)}</span>` : ''}</li>`).join('')}</ol>
        <div class="ed-card sp3-sig">
          <span class="ed-flag">${I('heart-pulse', 12)}Fatigue signal · Z5</span>
          <b>Player 7 · U16</b>
          <span class="sp3-conf"><span>Confidence</span><b>78%</b></span>
          <span class="sp3-conf__bar"><i style="width:78%"></i></span>
          <small>Sent to the medic on duty</small>
        </div>
      </div>`;
    },
    // Evidence for officials: three synced angles, sensors that agree, and the official's call written to a log.
    sp3Evidence: () => {
      const I = window.FI.icon;
      return `
      <div class="lx sp3">
        <div class="ed-card sp3-ev">
          <div class="ed-h"><span><b>Review pack · Close call</b><small>Evening match · 72 min</small></span><span class="ui-chip ui-chip--green">Sensors agree</span></div>
          <div class="sp3-angles">${['Goal line', 'Behind goal', 'Side'].map((t, i) => `<span class="sp3-ang sp3-ang--${i}"><i></i><small>${t}</small></span>`).join('')}</div>
          <span class="sp3-sync">${I('clock', 12)}All three angles in sync · 20:15:42</span>
        </div>
        <div class="ed-card sp3-call">
          <b>Official decides</b>
          <span class="ed-btns"><i class="is-dark">Goal</i><i>No goal</i></span>
          <small>${I('file-text', 11)}Written to the decision log</small>
        </div>
      </div>`;
    },
    // Sportsman medical alerts v2 (2026-12-01): one alert card read top to bottom (signal, what it is based on, staged levels, who decides), instead of loose cards.
    sp4Alert: () => {
      const I = window.FI.icon;
      const steps = [['Watch', 'Coach', 'done'], ['Check', 'Medic', 'now'], ['Come off', 'After medical sign-off', 'lock']];
      return `
      <div class="lx sp3">
        <div class="ed-card sp4">
          <div class="ed-h"><span class="sp4__ico">${I('heart-pulse', 18)}</span><span><b>Fatigue signal · Zone 5</b><small>Player 7 · U16</small></span><span class="ui-chip ui-chip--orange">78% confident</span></div>
          <div class="sp4__from"><small>Based on</small>${['Movement', 'Workload', 'Wearable (optional)'].map(t => `<span>${t}</span>`).join('')}</div>
          <ol class="sp4__steps">${steps.map(([t, w, k], i) => `<li class="is-${k}"><span class="sp4__dot">${k === 'done' ? CHECK : k === 'lock' ? I('lock', 12) : i + 1}</span><b>${t}</b><small>${w}</small></li>`).join('')}</ol>
          <div class="sp4__foot"><small>Sent to the medic on duty</small><span class="ed-btns"><i class="is-dark">Sign off</i><i>Keep watching</i></span></div>
        </div>
      </div>`;
    },
    lmHero: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:4%;--t:5%;--wd:70%">
        <div class="bx-docs__head">${window.FI.icon('book-open', 18)}<span><b>Unit · Business Analytics</b><small>13 weeks · AI draft from the unit outline</small></span></div>
        <ul>${[['Week 1', 'Why data matters', 'Published', 'green'], ['Week 2', 'Collecting data', 'Approved', 'green'], ['Week 3', 'Cleaning data', 'In review', 'orange']].map(([w, t, c, k]) => `
          <li>${window.FI.icon('file-text', 16)}<span>${w}<small> · ${t}</small></span><span class="ui-chip ui-chip--${k}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:44%;--t:60%;--wd:52%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Waiting for an academic</span>
        <b>Week 3 is ready for review</b>
        <small>Nothing reaches students until it is approved</small>
        <div class="bx-decide__btns"><span class="bx-btn">Review</span><span class="bx-decide__alt">Edit</span></div>
      </div>`,
    lmDraft: () => `
      <div class="bx bx-plan" style="--k:0;--l:7%;--t:16%;--wd:80%">
        <div class="bx-plan__head">${SPARK}<span><b>From unit outline to a 13-week draft</b><span class="ui-chip ui-chip--violet">AI draft</span></span></div>
        <ol class="bx-plan__steps">${[['Weekly topics and readings', '13 weeks, linked to the learning outcomes'], ['Unit guide', 'Assessments, dates and policies'], ['Plain-language check', 'Long sentences flagged, with a rewrite']].map(([t, o], i) => `
          <li><span class="bx-plan__num">0${i + 1}</span><span><b>${t}</b><small>${o}</small></span></li>`).join('')}
        </ol>
      </div>`,
    lmMark: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:5%;--t:6%;--wd:76%">
        <div class="bx-docs__head">${window.FI.icon('pencil-ruler', 18)}<span><b>Marking queue · Report 1</b><small>AI draft per criterion, for the marker</small></span></div>
        <ul>${[['Analysis', '8 of 10', 'Accept', 'green'], ['Evidence', '6.5 of 10', 'Edit', 'orange'], ['Writing', '7 of 10', 'Accept', 'green']].map(([n, s, c, k]) => `
          <li>${window.FI.icon('check', 16)}<span>${n}<small> · ${s}</small></span><span class="ui-chip ui-chip--${k}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:34%;--t:80%">${window.FI.icon('users', 14)}Results released by the unit coordinator</div>`,
    lmSupport: () => `
      <div class="bx bx-review" style="--k:0;--l:6%;--t:6%;--wd:64%">
        <div class="bx-review__label">${SPARK}Student support signal</div>
        <div class="bx-review__who">${avatar('ML', 'mint')}<span><b>Mei Lin</b><small>Bachelor of Business · Year 1</small></span><span class="ui-chip ui-chip--orange">Check in</span></div>
        <ul class="bx-review__list">
          <li class="is-warn"><span class="ui-warn">!</span>No log-in for 9 days</li>
          <li class="is-warn"><span class="ui-warn">!</span>Missed 3 classes this month</li>
          <li><span class="ui-ok">${CHECK}</span>Assessments submitted on time</li>
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:40%;--t:82%">${window.FI.icon('mail', 14)}Check-in message drafted for the coordinator</div>`,
    lmPortal: () => `
      <div class="bx bx-chat bx-chat--q" style="--k:0;--l:36%;--t:10%;--wd:56%">What is the difference between a mean and a median?</div>
      <div class="bx bx-chat bx-chat--a" style="--k:1;--l:8%;--t:36%;--wd:66%">${SPARK}What happens to each one if you add a very large number to the list? Try it with the week 2 example.</div>
      <div class="bx bx-say" style="--k:2;--l:30%;--t:78%">${window.FI.icon('book-open', 14)}From Business Analytics · Week 2</div>`,
    // LMS feature visuals v2 (2026-11-30): still drawings (no build-in, no hover), each in its own form. Names and units are made up.
    // AI unit drafting: an outline sheet turns into a 13-week map; one week shows the plain-language check.
    lmOutline: () => {
      const st = w => w <= 3 ? 'pub' : w <= 5 ? 'ok' : w === 6 ? 'rev' : 'draft';
      return `
      <div class="lx lx-draft">
        <div class="lx-doc">
          <span class="lx-kicker">Unit outline</span>
          <b class="lx-doc__title">Business Analytics</b>
          <ul class="lx-doc__lo">${['Explain why data matters', 'Clean and describe data', 'Build a simple model', 'Report findings clearly'].map((t, i) => `<li><span>LO${i + 1}</span>${t}</li>`).join('')}</ul>
          <span class="lx-skel" style="--w:92%"></span><span class="lx-skel" style="--w:70%"></span><span class="lx-skel" style="--w:84%"></span>
        </div>
        <span class="lx-draft__arrow">${SPARK}<span>AI draft</span>${window.FI.icon('arrow-right', 16)}</span>
        <div class="lx-weeks">
          <div class="lx-weeks__head"><b>13-week draft</b><small>Academics review each week</small></div>
          <ol class="lx-weeks__grid">${Array.from({ length: 13 }, (_, i) => `<li class="is-${st(i + 1)}"><b>${i + 1}</b></li>`).join('')}</ol>
          <ul class="lx-legend"><li class="is-pub">Published</li><li class="is-ok">Approved</li><li class="is-rev">In review</li><li class="is-draft">Draft</li></ul>
        </div>
        <div class="lx-plain">
          <span class="lx-plain__tag">${window.FI.icon('pencil-ruler', 14)}Plain-language check · Week 6</span>
          <p class="lx-plain__old">Students are expected to demonstrate an ability to critically evaluate the appropriateness of statistical methods.</p>
          <p class="lx-plain__new">${SPARK}<span>You will judge which statistical method fits the question.</span></p>
        </div>
      </div>`;
    },
    // Marking assist: the rubric itself. Dashed cell = AI draft, dark cell = the marker's mark.
    lmRubric: () => {
      const lv = ['N', 'P', 'C', 'D', 'HD'];
      const rows = [['Analysis', 3, 3, 'Accepted', 'green'], ['Evidence', 2, 3, 'Edited', 'blue'], ['Writing', 3, 3, 'Accepted', 'green'], ['Referencing', 1, -1, 'Low confidence', 'orange']];
      return `
      <div class="lx lx-mark">
        <div class="lx-sheet">
          <div class="lx-sheet__head"><span><b>Report 1 · Rubric</b><small>Student 4821 · marked by J. Ortiz</small></span><span class="ui-chip ui-chip--violet">${SPARK}AI draft per criterion</span></div>
          <div class="lx-rub" style="--lv:${lv.length}">
            <span class="lx-rub__h">Criterion</span>${lv.map(l => `<span class="lx-rub__h is-c">${l}</span>`).join('')}<span class="lx-rub__h">Status</span>
            ${rows.map(([n, ai, pick, s, k]) => `
            <span class="lx-rub__n${k === 'orange' ? ' is-flag' : ''}">${n}</span>${lv.map((_, i) => `<span class="lx-rub__c${i === ai ? ' is-ai' : ''}${i === pick ? ' is-pick' : ''}">${i === pick ? window.FI.icon('check', 14) : i === ai ? SPARK : ''}</span>`).join('')}<span class="lx-rub__s"><span class="ui-chip ui-chip--${k}">${s}</span></span>`).join('')}
          </div>
          <ul class="lx-legend lx-legend--mark"><li class="is-ai">AI draft</li><li class="is-pick">Marker’s mark</li></ul>
        </div>
        <div class="lx-queue">${window.FI.icon('list-checks', 16)}<span><b>Low-confidence drafts first</b><small>Referencing moved to the top of the queue</small></span></div>
        <div class="lx-lock">${window.FI.icon('lock', 14)}Results stay locked until the unit coordinator releases them</div>
      </div>`;
    },
    // Student support signals: a term chart drawn straight on the stage, a flag with its reasons and a drafted check-in.
    lmSignal: () => {
      const W = 520, H = 150, n = 13, x = i => (i + .5) * W / n;
      const v = [8, 9, 7, 8, 4, 2, 0], y = a => H - 14 - a * 12;
      const pts = v.map((a, i) => `${x(i).toFixed(1)},${y(a)}`).join(' ');
      const att = [1, 1, 1, 1, 0, 0, 0];
      return `
      <div class="lx lx-signal">
        <div class="lx-signal__head">${window.FI.icon('activity', 16)}<b>Mei Lin · Business Analytics</b><small>Log-ins per week · dots show class attendance</small></div>
        <div class="lx-chart">
          <svg viewBox="0 0 ${W} ${H}" class="lx-chart__svg">
            ${Array.from({ length: n }, (_, i) => `<line class="lx-chart__grid" x1="${x(i)}" x2="${x(i)}" y1="0" y2="${H}"/>`).join('')}
            <rect class="lx-chart__future" x="${x(7) - W / n / 2}" y="0" width="${W - x(7) + W / n / 2}" height="${H}"/>
            <polygon class="lx-chart__area" points="${x(0)},${H} ${pts} ${x(6)},${H}"/>
            <polyline class="lx-chart__line" points="${pts}"/>
            ${v.map((a, i) => `<circle class="lx-chart__dot${i >= 4 ? ' is-low' : ''}" cx="${x(i)}" cy="${y(a)}" r="4.5"/>`).join('')}
            <line class="lx-chart__flag" x1="${x(6)}" x2="${x(6)}" y1="6" y2="${H}"/>
          </svg>
          <span class="lx-chart__pin" style="--x:${(x(6) / W * 100).toFixed(2)}%">${window.FI.icon('flag', 14)}Flagged in week 7</span>
          <div class="lx-chart__att">${Array.from({ length: n }, (_, i) => `<i class="${i < 7 ? (att[i] ? 'is-in' : 'is-miss') : ''}"></i>`).join('')}</div>
          <div class="lx-chart__x">${Array.from({ length: n }, (_, i) => `<span>${i + 1}</span>`).join('')}</div>
        </div>
        <div class="lx-why">
          <b>Why this flag</b>
          <ul><li>No log-in for 9 days</li><li>Missed 3 classes in a row</li><li>Quiz 2 not attempted</li></ul>
        </div>
        <div class="lx-msg">
          <span class="lx-msg__tag">${window.FI.icon('mail', 14)}Check-in drafted · edit and send</span>
          <p>Hi Mei, we noticed you have not been in class lately. Is there anything we can help with?</p>
        </div>
      </div>`;
    },
    // Student portal and study tutor: a phone over a photo of students; the tutor answers from the unit and keeps to the task's AI-use rule.
    lmTutor: () => `
      <div class="lx lx-tutor">
        <div class="lx-due">${window.FI.icon('calendar', 14)}<span><b>Assessment 2 due Friday</b><small>AI use: explaining ideas only</small></span></div>
        <div class="lx-phone">
          <div class="lx-phone__bar"><span class="lx-phone__av">${window.FI.icon('graduation-cap', 14)}</span><span><b>Study tutor</b><small>Business Analytics</small></span></div>
          <div class="lx-phone__body">
            <p class="lx-bub lx-bub--me">Can you write my answer for question 3?</p>
            <p class="lx-bub lx-bub--ai">I can’t write it for Assessment 2, but I can help you get there. What happens to the mean if you add one very large number?</p>
            <span class="lx-src">${window.FI.icon('book-open', 12)}Week 2 · Measures of centre</span>
            <p class="lx-bub lx-bub--me">The mean goes up a lot?</p>
          </div>
        </div>
      </div>`,
    // SMS feature visuals v2 (2026-11-30): still drawings, each in its own form. Names, courses and amounts are made up.
    // Admissions pipeline: a lead board drawn straight on the stage, with time spent in each stage underneath.
    smBoard: () => {
      const I = window.FI.icon;
      const cols = [
        ['New', 12, [['Sofia Reyes', 'Website'], ['Daniel Kim', 'Agent'], ['Omar Haddad', 'Enquiry form']]],
        ['Contacted', 8, [['Arjun Patel', 'Agent', 'Upload link sent'], ['Priya Nair', 'Agent']]],
        ['Applied', 5, [['Mei Lin', 'Agent', '2 documents missing'], ['Lena Fischer', 'Website']]],
        ['Offer sent', 3, [['Lucas Moreau', 'Enquiry form'], ['Tom Becker', 'Agent']]]];
      const days = [2, 4, 6, 3];
      return `
      <div class="lx sx-board">
        <div class="sx-board__head"><b>Student leads</b><small>Semester 1 intake</small><span class="sx-board__src">${['Agent', 'Website', 'Meta Ads', 'Enquiry form'].map(x => `<i>${x}</i>`).join('')}</span></div>
        <div class="sx-lead sx-lead--moving"><b>Hana Sato</b><span class="sx-src">Meta Ads</span></div>
        <div class="sx-board__cols">${cols.map(([n, c, cards], i) => `
          <div class="sx-col">
            <div class="sx-col__head"><b>${n}</b><span>${c}</span></div>
            ${cards.map(([nm, src, note]) => `
            <div class="sx-lead${note ? ' is-note' : ''}">
              <b>${nm}</b><span class="sx-src">${src}</span>
              ${note ? `<span class="sx-lead__note">${I(note.startsWith('Upload') ? 'mail' : 'file-text', 12)}${note}</span>` : ''}
            </div>`).join('')}
            <span class="sx-col__time"><i style="--w:${days[i] / 6 * 100}%"></i><small>${days[i]} days in stage</small></span>
          </div>`).join('')}
        </div>
      </div>`;
    },
    // Offers signed online: the offer letter itself, signed and stamped, with its send and expiry track.
    smLetter: () => `
      <div class="lx sx-offer">
        <div class="sx-paper">
          <div class="sx-paper__head"><span class="sx-paper__mark">${window.FI.icon('graduation-cap', 14)}</span><span><b>Letter of offer</b><small>Semester 1 intake</small></span></div>
          <dl class="sx-paper__rows">
            <div><dt>Student</dt><dd>Arjun Patel</dd></div>
            <div><dt>Course</dt><dd>Bachelor of Information Technology</dd></div>
            <div><dt>Study</dt><dd>Full time · 3 years · On campus</dd></div>
            <div><dt>First instalment</dt><dd>Due before enrolment</dd></div>
          </dl>
          <span class="sx-paper__sub">Conditions of offer</span>
          <span class="lx-skel" style="--w:94%"></span><span class="lx-skel" style="--w:86%"></span><span class="lx-skel" style="--w:90%"></span><span class="lx-skel" style="--w:62%"></span>
          <div class="sx-sign">
            <svg viewBox="0 0 160 40" class="sx-sign__ink" aria-hidden="true"><path d="M4 28c10-14 18-20 22-14s-8 18-2 16 14-22 20-20-4 18 2 18 10-14 16-12 0 10 6 10 12-10 20-10 8 6 16 4 20-8 36-10"/></svg>
            <span class="sx-sign__line"></span>
            <small>Signed online by Arjun Patel</small>
          </div>
        </div>
        <span class="sx-stamp">${window.FI.icon('check', 16)}Accepted</span>
        <ol class="sx-track">${[['Drafted', '1 Mar'], ['Sent', '2 Mar'], ['Viewed', '2 Mar'], ['Signed', '4 Mar'], ['Accepted', '4 Mar']].map(([t, d]) => `<li><i></i><span>${t}<small>${d}</small></span></li>`).join('')}</ol>
        <span class="sx-remind">${window.FI.icon('clock', 14)}Reminder sent 3 days before expiry</span>
      </div>`,
    // Timetables and attendance: a week grid with a clash caught, and a class attendance list with one student under 80%.
    smWeek: () => {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      const blocks = [[1, 1, 2, 'ICT101', 'Lecture · Room 2.04'], [2, 2, 2, 'ICT102', 'Lab · Room 1.10'], [3, 1, 2, 'BUS110', 'Lecture · Room 3.01'], [4, 3, 2, 'ICT101', 'Tutorial · Room 2.04'], [5, 2, 1, 'ICT102', 'Workshop'], [1, 4, 1, 'BUS110', 'Tutorial']];
      return `
      <div class="lx sx-week">
        <div class="sx-cal">
          <span></span>${days.map(d => `<b class="sx-cal__day">${d}</b>`).join('')}
          ${['9:00', '11:00', '13:00', '15:00'].map((t, r) => `<small class="sx-cal__t" style="grid-row:${r + 2}">${t}</small>`).join('')}
          ${blocks.map(([c, r, h, u, w]) => `<span class="sx-cls" style="grid-column:${c + 1};grid-row:${r + 1} / span ${h}"><b>${u}</b><small>${w}</small></span>`).join('')}
          <span class="sx-clash" style="grid-column:5;grid-row:4 / span 2"><b>Clash</b><small>Room 2.04 is already booked</small></span>
        </div>
        <div class="sx-att">
          <div class="sx-att__head"><b>ICT101 · attendance</b><small>Threshold 80%</small></div>
          ${[['Arjun Patel', 92], ['Hana Sato', 88], ['Mei Lin', 74], ['Daniel Kim', 96]].map(([n, v]) => `
          <div class="sx-att__row${v < 80 ? ' is-low' : ''}"><span>${n}</span><span class="sx-att__bar" style="--w:${v}%"></span><b>${v}%</b></div>`).join('')}
        </div>
      </div>`;
    },
    // Fees, documents and placements (v2): one tidy grid. Statement on the left; documents and placement hours stacked on the right.
    smLedger: () => `
      <div class="lx sx-fees2">
        <div class="sx-f__who">${avatar('AP', 'mint')}<span><b>Arjun Patel</b><small>Bachelor of Information Technology</small></span><span class="sx-f__tag">Student record</span></div>
        <div class="sx-f sx-f--stmt">
          <div class="sx-f__head">${window.FI.icon('receipt', 16)}<b>Statement</b><small>Semester 1</small></div>
          ${[['Tuition · 4 units', '$9,600', ''], ['Scholarship 10%', '−$960', 'is-minus'], ['Instalment 1', '$4,320', 'paid'], ['Instalment 2 · 14 Apr', '$4,320', 'due']].map(([t, v, k]) => `
          <div class="sx-f__row${k === 'is-minus' ? ' is-minus' : ''}"><span>${t}</span>${k === 'paid' ? '<span class="ui-chip ui-chip--green">Paid</span>' : k === 'due' ? '<span class="ui-chip ui-chip--orange">Due</span>' : '<span></span>'}<b>${v}</b></div>`).join('')}
          <div class="sx-f__total"><span>Balance</span><b>$4,320</b></div>
          <div class="sx-f__plan"><span>Payment plan</span><small>1 of 2 instalments paid</small><span class="sx-f__bar" style="--w:50%"></span></div>
        </div>
        <div class="sx-f sx-f--docs">
          <div class="sx-f__head">${window.FI.icon('file-text', 16)}<b>Documents</b></div>
          ${[['Enrolment letter', 'Expires 30 Jun', 'orange'], ['Fee receipt', 'Issued', 'green']].map(([t, c, k]) => `
          <div class="sx-f__doc"><span>${t}</span><span class="ui-chip ui-chip--${k}">${c}</span></div>`).join('')}
        </div>
        <div class="sx-f sx-f--place">
          <div class="sx-f__head">${window.FI.icon('map-pin', 16)}<b>Placement</b><small>Community health clinic</small></div>
          <div class="sx-f__hours"><b>120</b><span>of 160 hours</span></div>
          <span class="sx-f__bar" style="--w:75%"></span>
          <div class="sx-f__weeks">${[16, 24, 20, 24, 16, 20].map((h, i) => `<span><i style="height:${Math.round(h / 24 * 36)}px"></i><small>W${i + 1}</small></span>`).join('')}</div>
          <small class="sx-f__in">${window.FI.icon('clock', 12)} Checked in today at 9:02</small>
        </div>
      </div>`,
    // One record, three views: the same student as each team sees it.
    smViewAdm: () => `
      <div class="lx sx-v sx-v--adm">
        <div class="sx-v__card">
          <div class="sx-v__who">${avatar('AP', 'mint')}<span><b>Arjun Patel</b><small>Lead · through an agent</small></span></div>
          <div class="sx-v__stage">${['Enquiry', 'Contacted', 'Applied', 'Offer'].map((t, i) => `<span class="${i < 3 ? 'is-done' : ''}${i === 3 ? ' is-now' : ''}">${t}</span>`).join('')}</div>
          <ul class="sx-v__check">${[['Passport', 1], ['English test', 1], ['Visa', 0], ['Health cover', 0]].map(([t, ok]) => `<li class="${ok ? 'is-ok' : ''}">${ok ? CHECK : '<i></i>'}${t}</li>`).join('')}</ul>
          <span class="sx-v__btn">Send offer</span>
        </div>
      </div>`,
    smViewTeach: () => `
      <div class="lx sx-v sx-v--teach">
        <div class="sx-v__card">
          <div class="sx-v__class"><b>ICT101 · Tutorial</b><small>Thu 13:00 · Room 2.04</small></div>
          <ul class="sx-v__roll">${[['AP', 'Arjun Patel', 'P'], ['HS', 'Hana Sato', 'P'], ['ML', 'Mei Lin', 'A'], ['DK', 'Daniel Kim', 'L']].map(([a, n, m]) => `
            <li><span class="sx-v__av">${a}</span><span>${n}</span><span class="sx-v__mark">${['P', 'A', 'L'].map(x => `<i class="${x === m ? 'is-on is-' + x : ''}">${x}</i>`).join('')}</span></li>`).join('')}
          </ul>
        </div>
      </div>`,
    smViewStudent: () => `
      <div class="lx sx-v sx-v--stu">
        <div class="sx-v__card">
          <div class="sx-v__class"><b>Hi Arjun</b><small>Student portal · Week 6</small></div>
          <div class="sx-portal__next"><small>Next class</small><b>ICT101 Tutorial</b><span>Thu 13:00 · Room 2.04</span></div>
          <div class="sx-portal__grid">
            <div><small>Attendance</small><b>92%</b></div>
            <div><small>Next payment</small><b>14 Apr</b></div>
          </div>
          <span class="sx-v__btn">${window.FI.icon('plus', 12)} New request</span>
        </div>
      </div>`,
    smHero: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:4%;--t:5%;--wd:72%">
        <div class="bx-docs__head">${window.FI.icon('id-card', 18)}<span><b>Student record · Arjun Patel</b><small>Bachelor of IT · international</small></span></div>
        <ul>${[['megaphone', 'Enquiry', 'Through an agent', 'Done'], ['file-check', 'Offer', 'Signed online', 'Done'], ['calendar-clock', 'Classes', '4 units this semester', 'Active'], ['receipt', 'Fees', 'Payment plan', 'On track']].map(([ic, n, d, c]) => `
          <li>${window.FI.icon(ic, 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip ui-chip--green">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:36%;--t:82%">${window.FI.icon('shield-alert', 14)}Passport expires in 60 days · reminder set</div>`,
    smLeads: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:5%;--t:6%;--wd:76%">
        <div class="bx-docs__head">${window.FI.icon('megaphone', 18)}<span><b>Student leads</b><small>Agent and direct enquiries</small></span></div>
        <ul>${[['AP', 'blue', 'Arjun Patel', 'Offer sent', 'violet'], ['SN', 'rose', 'Sofia Nguyen', 'Documents requested', 'orange'], ['LK', 'mint', 'Leo Kim', 'New enquiry', '']].map(([i, t, n, c, k]) => `
          <li>${avatar(i, t)}<span>${n}</span><span class="ui-chip${k ? ' ui-chip--' + k : ''}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:38%;--t:80%">${window.FI.icon('mail', 14)}Secure upload link sent to Sofia</div>`,
    smOffer: () => `
      <div class="bx bx-win bx-win--draft" style="--k:0;--l:5%;--t:24%;--wd:70%">
        <div class="bx-win__title">${window.FI.icon('file-check', 18)}<b>Offer letter</b><span class="ui-chip ui-chip--green">Signed</span></div>
        <div class="bx-win__row"><small>Course</small><b>Bachelor of IT · Semester 1</b></div>
        <div class="bx-win__row"><small>Signed by</small><b>Arjun Patel · typed signature</b></div>
        <div class="bx-win__foot bx-win__foot--split"><small>Accepted from one link</small><small>Expiry reminder sent</small></div>
      </div>`,
    smTimetable: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:5%;--t:6%;--wd:76%">
        <div class="bx-docs__head">${window.FI.icon('calendar-clock', 18)}<span><b>Databases · Tuesday 10:00</b><small>Room 2.04 · 24 students</small></span></div>
        <ul>${[['AP', 'blue', 'Arjun Patel', 'Present', 'green'], ['SN', 'rose', 'Sofia Nguyen', 'Present', 'green'], ['TB', 'amber', 'Tom Brown', 'Absent', 'red']].map(([i, t, n, c, k]) => `
          <li>${avatar(i, t)}<span>${n}</span><span class="ui-chip ui-chip--${k}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:34%;--t:80%">${window.FI.icon('shield-alert', 14)}Tom is below the attendance threshold</div>`,
    smFees: () => `
      <div class="bx bx-daily" style="--k:0;--l:7%;--t:20%;--wd:84%">
        <div class="bx-daily__head">${window.FI.icon('receipt', 18)}<span><b>Statement · Arjun Patel</b><small>Semester 1 · payment plan</small></span><span class="ui-chip ui-chip--green">On track</span></div>
        <ul class="bx-daily__list">
          <li>${window.FI.icon('receipt', 14)}<span>Tuition, instalment 2</span><b>Paid · verified</b></li>
          <li>${window.FI.icon('file-text', 14)}<span>Enrolment letter</span><b>Issued from a template</b></li>
          <li>${window.FI.icon('briefcase', 14)}<span>Work placement</span><b>48 of 120 hours</b></li>
        </ul>
      </div>`,
    // Lumina feature visuals v2 (2026-11-30): still drawings. Names and books are made up or Lumina Originals.
    // A mode for every age: four screens that grow with the child, from picture tiles to a keyboard.
    luBands: () => {
      const I = window.FI.icon;
      return `
      <div class="lx lu-bands">
        <div class="lu-scr lu-scr--1"><div class="lu-scr__body">
          <div class="lu-tiles lu-tiles--2">${[['sun', 'is-y'], ['apple', 'is-r'], ['fish', 'is-b'], ['star', 'is-v']].map(([ic, k]) => `<span class="${k}">${I(ic, 26)}</span>`).join('')}</div>
          <span class="lu-say">${I('volume-2', 18)}</span>
        </div><b>Ages 3 to 7</b><small>Pictures and read-aloud</small></div>
        <div class="lu-scr lu-scr--2"><div class="lu-scr__body">
          <div class="lu-tiles lu-tiles--3">${[['book-open', 'Read', 'is-v'], ['sparkles', 'Ask', 'is-b'], ['sun', 'Science', 'is-y'], ['apple', 'Maths', 'is-r'], ['fish', 'World', 'is-b'], ['star', 'Stars', 'is-v']].map(([ic, t, k]) => `<span class="${k}">${I(ic, 16)}<small>${t}</small></span>`).join('')}</div>
        </div><b>Ages 8 to 11</b><small>Words join the pictures</small></div>
        <div class="lu-scr lu-scr--3"><div class="lu-scr__body">
          <span class="lu-search">${I('search', 12)}Search the library</span>
          <ul class="lu-list">${['Maths', 'Science', 'Languages', 'Arts'].map(t => `<li><i></i>${t}</li>`).join('')}</ul>
        </div><b>Ages 12 to 14</b><small>Lists and search</small></div>
        <div class="lu-scr lu-scr--4"><div class="lu-scr__body">
          <ul class="lu-list lu-list--tasks">${['Read chapter 3', 'Science question', 'Practice set'].map((t, i) => `<li class="${i ? '' : 'is-done'}"><i></i>${t}</li>`).join('')}</ul>
          <span class="lu-ask">Ask anything<i></i></span>
          <span class="lu-keys">${Array.from({ length: 20 }, () => '<i></i>').join('')}</span>
        </div><b>Ages 15 to 18</b><small>Full keyboard and tasks</small></div>
      </div>`;
    },
    // Ask Lumi (v2): read left to right. The question, the four steps it passes before Mia sees anything, the answer; the grown-ups' log underneath.
    luSafe: () => {
      const I = window.FI.icon;
      return `
      <div class="lx lu-safe2">
        <p class="lu-bub lu-bub--q"><small>Mia asks</small>Why is the sky blue?</p>
        <span class="lu-arrow lu-arrow--1">${I('arrow-right', 16)}</span>
        <div class="lu-steps">
          <small class="lu-steps__cap">Before Mia sees anything</small>
          ${[['lock', 'Personal details removed'], ['shield-check', 'Question checked'], ['sparkles', 'Lumi writes an answer'], ['shield-check', 'Answer checked']].map(([ic, t], i) => `
          <span class="lu-step${i === 2 ? ' is-lumi' : ''}"><i>${I(ic, 14)}</i>${t}</span>`).join('')}
        </div>
        <span class="lu-arrow lu-arrow--2">${I('arrow-right', 16)}</span>
        <p class="lu-bub lu-bub--a"><small><b>Lumi</b> · I am an AI</small>Sunlight has every colour. The air bends blue light the most, so we see blue everywhere.</p>
        <div class="lu-log2">
          <span class="lu-log2__head">${I('users', 14)}<b>Grown-ups area</b><small>Questions Mia asked</small></span>
          <span class="lu-log2__row">Why is the sky blue?<i>${I('trash-2', 12)}</i></span>
          <span class="lu-log2__row">How do fish breathe?<i>${I('trash-2', 12)}</i></span>
        </div>
      </div>`;
    },
    // Library and reader: an open picture book with read-along highlighting.
    luBook: () => {
      const I = window.FI.icon;
      return `
      <div class="lx lu-book">
        <div class="lu-spread">
          <div class="lu-page lu-page--art" aria-hidden="true"><span class="lu-art__sun">${I('sun', 44)}</span><span class="lu-art__hill"></span><span class="lu-art__hill lu-art__hill--2"></span><span class="lu-art__sprout">${I('sprout', 40)}</span></div>
          <div class="lu-page lu-page--text">
            <small>How a Seed Grows</small>
            <p>The seed sleeps under the soil. Then the <mark>rain</mark> comes, and the sun comes too. Up pops a little green shoot!</p>
            <span class="lu-dots">${Array.from({ length: 6 }, (_, i) => `<i class="${i === 2 ? 'is-on' : ''}"></i>`).join('')}</span>
          </div>
        </div>
        <span class="lu-read">${I('volume-2', 16)}Read to me</span>
        <span class="lu-stars">${[1, 1, 0].map(on => `<i class="${on ? 'is-on' : ''}">${I('star', 16)}</i>`).join('')}<small>A star for each book finished</small></span>
        <span class="lu-credit">Lumina Original · open licence, credits on every book</span>
      </div>`;
    },
    // Teacher and parent views: class code with picture sign-in, a class task board, and the parent's controls.
    luClass: () => {
      const I = window.FI.icon;
      const kids = [['MT', 1], ['OJ', 1], ['AS', 0], ['LK', 1], ['NB', 1], ['ZR', 0], ['EP', 1], ['HW', 1], ['IC', 1], ['RD', 0], ['SY', 1], ['TM', 1]];
      return `
      <div class="lx lu-class">
        <div class="lu-code"><small>Class code</small><b>3B PLUM</b><span>${['apple', 'star', 'fish'].map(ic => `<i>${I(ic, 16)}</i>`).join('')}</span><small>Picture sign-in, no passwords</small></div>
        <div class="lu-task">
          <div class="lu-task__head"><span><b>Class 3B</b><small>Task · Read How a Seed Grows</small></span><span class="ui-chip ui-chip--green">9 of 12 done</span></div>
          <div class="lu-kids">${kids.map(([a, ok]) => `<span class="${ok ? 'is-done' : ''}">${a}${ok ? `<i>${I('check', 10)}</i>` : ''}</span>`).join('')}</div>
          <span class="lu-share">${I('send', 12)}Share report by private link</span>
        </div>
        <div class="lu-parent">
          <div class="lu-parent__head">${I('house', 14)}<b>Parent controls</b><small>Mia</small></div>
          ${[['Ask Lumi', 1], ['Read to me', 1], ['Daily time limit', 1]].map(([t, on]) => `<div class="lu-tog"><span>${t}</span><i class="${on ? 'is-on' : ''}"></i></div>`).join('')}
          <div class="lu-parent__btns"><span>${I('download', 12)}Export</span><span>${I('trash-2', 12)}Delete data</span></div>
        </div>
      </div>`;
    },
    luHero: () => `
      <div class="bx bx-auto" style="--k:0;--l:5%;--t:6%;--wd:62%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('sparkles', 16)}</span><span><b>Hi Mia</b><small class="bx-sub">What shall we do today?</small></span></div>
        <div class="bx-chips"><span>Read a book</span><span>Ask Lumi</span><span>My tasks</span><span>My stars</span></div>
      </div>
      <div class="bx bx-chat bx-chat--a" style="--k:1;--l:38%;--t:46%;--wd:56%">${SPARK}Bees make honey from flower nectar. Shall we read a book about bees?</div>`,
    luModes: () => `
      <div class="bx bx-auto" style="--k:0;--l:5%;--t:6%;--wd:56%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('baby', 16)}</span><span><b>Early years</b><small class="bx-sub">Big tiles, read-aloud</small></span></div>
        <div class="bx-chips"><span>Read to me</span><span>Pictures</span></div>
      </div>
      <div class="bx bx-auto" style="--k:1;--l:40%;--t:46%;--wd:56%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('graduation-cap', 16)}</span><span><b>Year 9</b><small class="bx-sub">Full keyboard, more tools</small></span></div>
        <div class="bx-chips"><span>Ask Lumi</span><span>Library</span><span>Tasks</span></div>
      </div>`,
    luAsk: () => `
      <div class="bx bx-chat bx-chat--q" style="--k:0;--l:44%;--t:10%;--wd:46%">Why is the sky blue?</div>
      <div class="bx bx-chat bx-chat--a" style="--k:1;--l:8%;--t:34%;--wd:64%">${SPARK}I am an AI. Sunlight has every colour, and the air bends blue light the most, so we see blue everywhere.</div>
      <div class="bx bx-say" style="--k:2;--l:34%;--t:78%">${window.FI.icon('shield-check', 14)}Checked for safety before Mia sees it</div>`,
    luLibrary: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:5%;--t:6%;--wd:72%">
        <div class="bx-docs__head">${window.FI.icon('book-open', 18)}<span><b>Library</b><small>Open-licence picture books</small></span></div>
        <ul>${[['The Busy Bee', 'Read to me', 'Finished', 'green'], ['Rain on the Roof', 'Page 6 of 12', 'Reading', 'violet'], ['Big Red Truck', 'New', 'Start', '']].map(([n, d, c, k]) => `
          <li>${window.FI.icon('book-open', 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip${k ? ' ui-chip--' + k : ''}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:40%;--t:80%">${window.FI.icon('trophy', 14)}A star for finishing a book</div>`,
    luViews: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:4%;--t:5%;--wd:66%">
        <div class="bx-docs__head">${window.FI.icon('school', 18)}<span><b>Class 3B · this week</b><small>Teacher view</small></span></div>
        <ul>${[['MT', 'rose', 'Mia T.', 'Done', 'green'], ['OJ', 'blue', 'Oliver J.', 'Done', 'green'], ['AS', 'mint', 'Ava S.', 'Not yet', 'orange']].map(([i, t, n, c, k]) => `
          <li>${avatar(i, t)}<span>${n}</span><span class="ui-chip ui-chip--${k}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-auto" style="--k:1;--l:48%;--t:52%;--wd:48%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('lock', 16)}</span><b>Parent settings</b></div>
        <div class="bx-auto__pause"><span>Ask Lumi</span><i class="bx-toggle is-on"></i></div>
        <div class="bx-auto__pause"><span>Export or delete data</span><b class="bx-strong">Any time</b></div>
      </div>`,
    // Sports visuals (2026-11-28), from the CEO's Primeform and Sportsman folders. Players, clubs and readings are made up.
    pfHero: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:4%;--t:5%;--wd:70%">
        <div class="bx-docs__head">${window.FI.icon('trophy', 18)}<span><b>Under 15s · Saturday</b><small>Squad suggestion, explained</small></span></div>
        <ul>${[['LM', 'blue', 'Liam M. · midfield', 'Starts', 'green'], ['NO', 'mint', 'Noah O. · defence', 'Starts', 'green'], ['JR', 'rose', 'Jack R. · forward', 'Bench', 'orange'], ['EW', 'amber', 'Eli W. · keeper', 'Rest', 'red']].map(([i, t, n, c, k]) => `
          <li>${avatar(i, t)}<span>${n}</span><span class="ui-chip ui-chip--${k}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-chat bx-chat--a" style="--k:1;--l:40%;--t:74%;--wd:56%">${SPARK}Eli rests: three games in eight days during a growth spurt. The coach decides.</div>`,
    pfYouth: () => `
      <div class="bx bx-review" style="--k:0;--l:6%;--t:6%;--wd:66%">
        <div class="bx-review__label">${window.FI.icon('calendar-clock', 14)}This week · all teams</div>
        <div class="bx-review__who">${avatar('EW', 'amber')}<span><b>Eli W.</b><small>Age 14 · school, club and academy</small></span><span class="ui-chip ui-chip--violet">Growth phase</span></div>
        <ul class="bx-review__list">
          <li><span class="ui-ok">${CHECK}</span>Club training · Tuesday</li>
          <li><span class="ui-ok">${CHECK}</span>School match · Wednesday</li>
          <li class="is-warn"><span class="ui-warn">!</span>Weekly load cap reached</li>
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:40%;--t:82%">${window.FI.icon('users', 14)}Parent and coach see the same plan</div>`,
    pfSquad: () => `
      <div class="bx bx-plan" style="--k:0;--l:7%;--t:16%;--wd:78%">
        <div class="bx-plan__head">${window.FI.icon('list-checks', 22)}<span><b>Starting line-up · Round 6</b><span class="ui-chip ui-chip--violet">Suggested</span></span></div>
        <ol class="bx-plan__steps">${[['Liam M. starts', 'Fresh, and strong in the last two games'], ['Jack R. on the bench', 'Back from injury, minutes set by the physio'], ['Coach swapped one pick', 'Noah moves to left back']].map(([t, o], i) => `
          <li><span class="bx-plan__num">0${i + 1}</span><span><b>${t}</b><small>${o}</small></span></li>`).join('')}
        </ol>
      </div>`,
    pfLoad: () => `
      <div class="bx bx-trend" style="--k:0;--l:5%;--t:6%;--wd:76%">
        <div class="bx-docs__head">${window.FI.icon('activity', 18)}<span><b>Training load · Jack R.</b><small>Last 7 days</small></span></div>
        <div class="bx-trend__bars">${[3, 4, 2, 5, 4, 3, 8].map((v, i) => `<span class="${i === 6 ? 'is-hit' : ''}" style="--v:${v / 8}"><i></i><small>${['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</small></span>`).join('')}</div>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:46%;--t:58%;--wd:50%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Suggestion for staff</span>
        <b>Modify today’s session</b>
        <small>Load spike after return to play</small>
        <div class="bx-decide__btns"><span class="bx-btn">Accept</span><span class="bx-decide__alt">Keep plan</span></div>
      </div>`,
    pfClub: () => `
      <div class="bx bx-daily" style="--k:0;--l:7%;--t:20%;--wd:84%">
        <div class="bx-daily__head">${window.FI.icon('building-2', 18)}<span><b>Riverside Academy</b><small>Members, fees, kit and sponsors</small></span><span class="ui-chip ui-chip--green">Season open</span></div>
        <ul class="bx-daily__list">
          <li>${window.FI.icon('users', 14)}<span>Members</span><b>212 registered</b></li>
          <li>${window.FI.icon('receipt', 14)}<span>Kit request · Eli W.</span><b>Parent approved</b></li>
          <li>${window.FI.icon('megaphone', 14)}<span>Sponsor placement</span><b>Report sent</b></li>
        </ul>
      </div>`,
    spHero: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:4%;--t:5%;--wd:70%">
        <div class="bx-docs__head">${window.FI.icon('map-pin', 18)}<span><b>Main field · six zones</b><small>Saturday morning session</small></span></div>
        <ul>${[['Zone 1 · Football', 'Passing drill', 'Play', 'green'], ['Zone 2 · Rugby', 'Tackles', 'Drill', 'violet'], ['Zone 3 · Football', 'Small game', 'Play', 'green']].map(([n, d, c, k]) => `
          <li>${window.FI.icon('map-pin', 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip${k ? ' ui-chip--' + k : ''}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:44%;--t:60%;--wd:52%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Level 2 · fatigue</span>
        <b>Player 7 · Zone 3</b>
        <small>Sent to the medical crew to check</small>
        <div class="bx-decide__btns"><span class="bx-btn">On my way</span><span class="bx-decide__alt">Dismiss</span></div>
      </div>`,
    spZones: () => `
      <div class="bx bx-auto" style="--k:0;--l:5%;--t:6%;--wd:80%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('map-pin', 16)}</span><span><b>Field set-up</b><small class="bx-sub">One station per zone, with a signal light</small></span></div>
        <div class="bx-chips"><span>Zone 1 · Football</span><span>Zone 2 · Rugby</span><span>Zone 3 · Football</span><span>Zone 4 · Training grid</span><span>Zone 5 · Goal area</span><span>Zone 6 · Warm-up area</span></div>
      </div>
      <div class="bx bx-say" style="--k:1;--l:36%;--t:76%">${window.FI.icon('users', 14)}Six groups training at once</div>`,
    spCoach: () => `
      <div class="bx bx-review" style="--k:0;--l:6%;--t:6%;--wd:64%">
        <div class="bx-review__label">${SPARK}Coaching cue</div>
        <div class="bx-review__who">${avatar('AK', 'mint')}<span><b>Ava K.</b><small>Under 10s · passing drill</small></span><span class="ui-chip ui-chip--green">Improving</span></div>
        <ul class="bx-review__list">
          <li><span class="ui-ok">${CHECK}</span>Plant your foot closer to the ball</li>
          <li><span class="ui-ok">${CHECK}</span>Demo shown at station 1</li>
          <li><span class="ui-ok">${CHECK}</span>Progress card for parents</li>
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:40%;--t:82%">${window.FI.icon('pencil-ruler', 14)}The coach can change any cue</div>`,
    spMedical: () => `
      <div class="bx bx-plan" style="--k:0;--l:7%;--t:16%;--wd:78%">
        <div class="bx-plan__head">${window.FI.icon('heart-pulse', 22)}<span><b>Player 7 · fatigue alert</b><span class="ui-chip ui-chip--orange">Level 2 of 4</span></span></div>
        <ol class="bx-plan__steps">${[['Signal', 'Slower strides than usual · medium confidence'], ['Medical crew told', 'Trainer at Zone 3 · 10:42'], ['Decision', 'A player comes off only after medical sign-off']].map(([t, o], i) => `
          <li><span class="bx-plan__num">0${i + 1}</span><span><b>${t}</b><small>${o}</small></span></li>`).join('')}
        </ol>
      </div>`,
    spEvidence: () => `
      <div class="bx bx-wall" style="--k:0;--l:4%;--t:5%;--wd:60%">
        <div class="bx-docs__head">${window.FI.icon('cctv', 18)}<span><b>Run-out review</b><small>Four angles, in sync</small></span></div>
        <div class="bx-wall__grid">${['Angle 1', 'Angle 2', 'Angle 3', 'Angle 4'].map((c, i) => `<span class="bx-cam${i === 2 ? ' is-hit' : ''}"><i></i><small>${c}</small></span>`).join('')}</div>
      </div>
      <div class="bx bx-decide" style="--k:1;--l:46%;--t:54%;--wd:50%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Sensors agree</span>
        <b>The official makes the call</b>
        <small>The score changes only after a person confirms</small>
        <div class="bx-decide__btns"><span class="bx-btn">Confirm</span><span class="bx-decide__alt">Overturn</span></div>
      </div>`,
    // Plotara visuals (2026-11-28), from the CEO's Property Build. Addresses and figures are made up and marked as estimates.
    plHero: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:4%;--t:5%;--wd:70%">
        <div class="bx-docs__head">${window.FI.icon('house', 18)}<span><b>14 Maple Street</b><small>3 bed · 2 bath · 612 m² · house</small></span></div>
        <ul>${[['chart-scatter', 'Estimated value', '$1.10M to $1.24M', 'Estimate'], ['file-text', 'Last sold', '2019 · public record', 'Source'], ['calculator', 'Yearly costs', 'Rates and outgoings', 'Estimate'], ['map-pin', 'Zoning', 'Residential', 'Source']].map(([ic, n, d, c]) => `
          <li>${window.FI.icon(ic, 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip${c === 'Estimate' ? ' ui-chip--orange' : ''}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:32%;--t:80%">${window.FI.icon('scale', 14)}An estimate, not a valuation or financial advice</div>`,
    plFile: () => `
      <div class="bx bx-plan" style="--k:0;--l:7%;--t:18%;--wd:78%">
        <div class="bx-plan__head">${window.FI.icon('file-text', 22)}<span><b>Property timeline</b><span class="ui-chip ui-chip--violet">Every fact sourced</span></span></div>
        <ol class="bx-plan__steps">${[['Built 1998', 'Council record'], ['Sold 2019', 'Public sales record'], ['Deck added 2022', 'Building permit and drawings']].map(([t, o], i) => `
          <li><span class="bx-plan__num">0${i + 1}</span><span><b>${t}</b><small>${o}</small></span></li>`).join('')}
        </ol>
      </div>`,
    plValue: () => `
      <div class="bx bx-daily" style="--k:0;--l:7%;--t:14%;--wd:84%">
        <div class="bx-daily__head">${window.FI.icon('chart-scatter', 18)}<span><b>Estimates · 14 Maple Street</b><small>From 6 comparable sales nearby</small></span><span class="ui-chip ui-chip--orange">Estimate</span></div>
        <div class="bx-daily__kpis"><div><b>$1.10M</b><small>low</small></div><div><b>$1.17M</b><small>likely</small></div><div><b>$1.24M</b><small>high</small></div></div>
        <ul class="bx-daily__list">
          <li>${window.FI.icon('house', 14)}<span>Likely rent</span><b>$780 a week</b></li>
          <li>${window.FI.icon('calculator', 14)}<span>Yearly costs</span><b>Rates, insurance, strata</b></li>
        </ul>
      </div>`,
    plPortfolio: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:5%;--t:6%;--wd:76%">
        <div class="bx-docs__head">${window.FI.icon('building-2', 18)}<span><b>My properties</b><small>Shown in AUD</small></span></div>
        <ul>${[['14 Maple Street', 'Home · 1 loan', 'Equity est.'], ['Unit 3, 8 Bay Road', 'Investment · 1 loan', 'Equity est.'], ['Flat in Auckland', 'Investment · NZD', 'Equity est.']].map(([n, d, c]) => `
          <li>${window.FI.icon('house', 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:30%;--t:80%">${window.FI.icon('scale', 14)}Lenders listed by fit and cost, not by who pays</div>`,
    plTrades: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:5%;--t:18%;--wd:76%">
        <div class="bx-docs__head">${window.FI.icon('pencil-ruler', 18)}<span><b>Quotes · kitchen renovation</b><small>You chose what to share</small></span></div>
        <ul>${[['Builder A', '3 weeks · reviews from finished jobs', '$38,400'], ['Builder B', '5 weeks · reviews from finished jobs', '$34,900'], ['Builder C', '4 weeks · new on Plotara', '$41,200']].map(([n, d, c]) => `
          <li>${window.FI.icon('briefcase', 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip">${c}</span></li>`).join('')}
        </ul>
      </div>`,
    // Childcare robot visuals (2026-11-28), from the CEO's Childcare Build. No robot photos: no hardware is confirmed.
    ccHero: () => `
      <div class="bx bx-docs bx-docs--table" style="--k:0;--l:4%;--t:5%;--wd:70%">
        <div class="bx-docs__head">${window.FI.icon('bot', 18)}<span><b>Support robot · Room 2</b><small>Educator present · approved task list</small></span><span class="ui-chip ui-chip--green">Running</span></div>
        <ul>${[['Tidy the block corner', 'After play', 'Done', 'green'], ['Fetch art supplies', 'For the 10:30 activity', 'Done', 'green'], ['Lunch reminder', 'Shown at 11:45', 'Next', 'violet'], ['Help with feeding', 'Direct care', 'Refused', 'red']].map(([n, d, c, k]) => `
          <li>${window.FI.icon('check', 16)}<span>${n}<small> · ${d}</small></span><span class="ui-chip ui-chip--${k}">${c}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bx bx-say" style="--k:1;--l:36%;--t:82%">${window.FI.icon('users', 14)}Never counts toward educator ratios</div>`,
    ccTasks: () => `
      <div class="bx bx-auto" style="--k:0;--l:6%;--t:6%;--wd:70%">
        <div class="bx-auto__head"><span class="bx-auto__ico">${window.FI.icon('list-checks', 16)}</span><span><b>Task list · approved by your team</b><small class="bx-sub">Your team approves every change</small></span></div>
        <div class="bx-auto__pause"><span>Tidy-up after play</span><i class="bx-toggle is-on"></i></div>
        <div class="bx-auto__pause"><span>Fetch supplies</span><i class="bx-toggle is-on"></i></div>
        <div class="bx-auto__pause"><span>Routine reminders</span><i class="bx-toggle is-on"></i></div>
        <div class="bx-auto__pause"><span>Direct care</span><b class="bx-strong">Always refused</b></div>
      </div>`,
    ccSafety: () => `
      <div class="bx bx-decide" style="--k:0;--l:6%;--t:8%;--wd:60%">
        <span class="bx-decide__tag"><span class="ui-warn">!</span>Stopped by staff</span>
        <b>Emergency stop pressed · Room 2</b>
        <small>Motor power cut by the safety controller</small>
        <div class="bx-decide__btns"><span class="bx-btn">Restart on site</span></div>
      </div>
      <div class="bx bx-docs" style="--k:1;--l:40%;--t:52%;--wd:56%">
        <div class="bx-docs__head">${window.FI.icon('shield-check', 18)}<span><b>Safety</b><small>Separate from the AI computer</small></span></div>
        <ul><li>${window.FI.icon('check', 16)}<span>Slow speed limit</span></li><li>${window.FI.icon('check', 16)}<span>Any staff member can stop it</span></li></ul>
      </div>`,
    ccPrompts: () => `
      <div class="bx bx-win bx-win--draft" style="--k:0;--l:5%;--t:6%;--wd:66%">
        <div class="bx-win__title">${window.FI.icon('image', 18)}<b>Picture card</b><span class="ui-chip ui-chip--violet">Learning prompt</span></div>
        <div class="bx-win__body"><p>A is for apple. Can you find something red in the room?</p></div>
        <div class="bx-win__foot bx-win__foot--split"><small>No names or scores on screen</small><small>Guardian consent first</small></div>
      </div>
      <div class="bx bx-say" style="--k:1;--l:36%;--t:80%">${window.FI.icon('users', 14)}The educator notes how children went</div>`,
    ccData: () => `
      <div class="bx bx-plan" style="--k:0;--l:7%;--t:18%;--wd:78%">
        <div class="bx-plan__head">${window.FI.icon('lock', 22)}<span><b>Where data goes</b><span class="ui-chip ui-chip--green">Processed on site</span></span></div>
        <ol class="bx-plan__steps">${[['In the centre', 'Camera and audio processed on the robot, not kept by default'], ['Backup', 'Only in an Australian cloud region'], ['On request', 'Access logs, and data erased when asked']].map(([t, o], i) => `
          <li><span class="bx-plan__num">0${i + 1}</span><span><b>${t}</b><small>${o}</small></span></li>`).join('')}
        </ol>
      </div>`,
    // Course Design tool page (2026-12-02), from the Course Design build (Formee_Education_Course_Design_V3_17.html). Figures are made up.
    // Industry scan: skills found in job ads, grouped by AI into graduate attributes for Phase 2.
    cdScan: () => {
      const I = window.FI.icon;
      const bars = [['Assessment and intervention', 82], ['Paediatrics', 64], ['Mental health', 58], ['NDIS and disability', 51], ['Aged care', 44]];
      return `
      <div class="lx cd cd-scan">
        <div class="cd-scan__chart">
          <div class="cd-h">${I('trending-up', 16)}<span><b>Skills in OT job ads</b><small>Last 12 months · job boards and workforce reports</small></span></div>
          <ul class="cd-bars">${bars.map(([t, v]) => `<li><span>${t}</span><span class="cd-bars__track"><i style="width:${v}%"></i></span><b>${v}%</b></li>`).join('')}</ul>
        </div>
        <span class="cd-scan__arrow">${I('arrow-right', 16)}</span>
        <div class="cd-scan__attr">
          <span class="ui-chip ui-chip--violet">${SPARK}Grouped by AI</span>
          <b>Graduate attributes</b>
          <ol>${['Client-centred practice', 'Safe, ethical practice', 'Evidence-based practice'].map((t, i) => `<li><i>GA${i + 1}</i>${t}</li>`).join('')}</ol>
          <small>Feeds Phase 2 · Course Builder</small>
        </div>
      </div>`;
    },
    // Business proposal: the draft document with a highlighted line, a reviewer comment, and the consultation log beside it.
    cdProposal: () => {
      const I = window.FI.icon;
      const line = w => `<span class="cd-line" style="width:${w}%"></span>`;
      return `
      <div class="lx cd cd-doc">
        <div class="cd-page">
          <small class="cd-page__eye">Phase 1 · Business proposal</small>
          <b class="cd-page__t">Master of Occupational Therapy</b>
          <div class="cd-page__p">${line(96)}${line(90)}${line(72)}</div>
          <p class="cd-page__mark"><mark>The program directly addresses the structural undersupply identified in the National Allied Health Workforce Strategy 2024.</mark></p>
          <div class="cd-page__p">${line(94)}${line(88)}${line(60)}</div>
        </div>
        <div class="cd-comment"><span class="cd-av">AB</span><span><b>Academic board</b><small>Name the partner organisations. It strengthens the workforce demand argument.</small></span></div>
        <div class="cd-log">
          <div class="cd-h">${I('users', 14)}<span><b>Consultation log</b></span></div>
          <ul>
            <li><span><b>Monash Health</b><small>10 placements a year</small></span><span class="ui-chip ui-chip--green">Confirmed</span></li>
            <li><span><b>Eastern Health</b><small>Follow-up call</small></span><span class="ui-chip ui-chip--orange">Open</span></li>
          </ul>
        </div>
      </div>`;
    },
    // Accreditation mapping: standards against units, with evidence codes and one gap flagged (panel style).
    cdMatrix: () => {
      const units = ['OT501', 'OT502', 'OT503', 'OT504'];
      const rows = [['Safe, legal, ethical practice', ['A1', '', 'A2', 'P1']], ['Profession-specific knowledge', ['A1', 'A2', 'A1', 'A3']], ['OT process across the lifespan', ['', 'A3', 'P1', 'A2']], ['Communicates effectively', ['', '', '', '']]];
      return `
      <div class="lx cd pnl">
        <span class="pnl__layer"></span>
        <div class="pnl__card">
          <span class="cd-mx__head"><b class="pnl__title">Accreditation mapping</b><small>OT Council standards · Year 1 units</small></span>
          <div class="cd-mx"><span></span>${units.map(u => `<span class="cd-mx__u">${u}</span>`).join('')}
            ${rows.map(([n, v]) => { const gap = v.every(x => !x); return `<b class="cd-mx__n${gap ? ' is-gap' : ''}">${n}${gap ? '<span class="ui-chip ui-chip--orange">Gap</span>' : ''}</b>${v.map(x => `<span class="cd-mx__c${x ? ' is-on' : ''}">${x}</span>`).join('')}`; }).join('')}
          </div>
          <div class="cd-mx__foot"><span class="cd-cov"><i></i></span><small>3 of 4 standards covered · 1 gap flagged</small></div>
        </div>
      </div>`;
    },
    // Benchmarking: this course against five comparable programs, one row per measure, with the sector median marked.
    cdBench: () => {
      const rows = [['Credit points', '200', [18, 34, 46, 58, 70], 50, 50, 'Within the masters range'], ['Placement hours', '1,000', [22, 30, 38, 44, 52], 40, 40, 'Meets the OTC minimum'], ['Learning outcomes', '8', [30, 42, 50, 54, 66], 50, 52, 'Matches 4 of 5 programs'], ['Fee per year', 'A$39,800', [36, 52, 60, 68, 80], 60, 44, 'Below the sector median']];
      return `
      <div class="lx cd cd-bench">
        <div class="cd-h"><span><b>Benchmarking report</b><small>Against five comparable Master of OT programs</small></span></div>
        <div class="cd-bench__rows">${rows.map(([t, v, peers, med, me, note]) => `
          <div class="cd-bench__row">
            <span class="cd-bench__k"><b>${t}</b><small>${v}</small></span>
            <span class="cd-bench__track">${peers.map(x => `<i class="cd-dot" style="left:${x}%"></i>`).join('')}<i class="cd-med" style="left:${med}%"></i><i class="cd-dot is-me" style="left:${me}%"></i></span>
            <span class="cd-bench__note">${note}</span>
          </div>`).join('')}
        </div>
        <ul class="cd-bench__legend"><li><i class="cd-dot is-me"></i>This course</li><li><i class="cd-dot"></i>Comparable programs</li><li><i class="cd-med"></i>Sector median</li></ul>
      </div>`;
    },
    // Crew OS tool page v2 (2026-12-02), from the Crew OS proposal (AI workforce platform). Names and figures are made up.
    // Training Studio: role checks scored against a pass mark of 90, then a practice week before going live.
    crTrain: () => {
      const I = window.FI.icon;
      const rows = [['Fee questions', 96], ['Enrolment steps', 94], ['Refund policy', 91], ['Privacy rules', 88]];
      return `
      <div class="lx cr cr-train">
        <div class="cr-card cr-train__score">
          <div class="cr-h">${I('calculator', 16)}<span><b>Accountant agent · role check</b><small>Scored on your own procedures</small></span><span class="cr-big">92<small>/100</small></span></div>
          <ul class="cr-bars">${rows.map(([t, v]) => `<li class="${v < 90 ? 'is-low' : ''}"><span>${t}</span><span class="cr-bars__track"><i style="width:${v}%"></i></span><b>${v}</b></li>`).join('')}</ul>
          <div class="cr-pass"><span>Pass mark 90</span><small>Privacy rules retrained before go-live</small></div>
        </div>
        <div class="cr-card cr-week">
          <b>Practice week</b>
          <div class="cr-week__days">${['M', 'T', 'W', 'T', 'F'].map((d, i) => `<span class="${i < 4 ? 'is-done' : 'is-now'}">${i < 4 ? I('check', 12) : ''}<small>${d}</small></span>`).join('')}</div>
          <small>34 test cases, no real customers</small>
        </div>
      </div>`;
    },
    // Autonomy levels per agent, with the limits that always send work to a person (panel style).
    crLevels: () => {
      const L = ['Suggest only', 'Act and report', 'Full auto'];
      const rows = [['Receptionist', 2, 'Bookings and enquiries'], ['Accountant', 1, 'Payments over $500 to you'], ['HR Manager', 0, 'Every roster change'], ['Compliance', 0, 'Anything about child safety']];
      return `
      <div class="lx cr pnl">
        <span class="pnl__layer"></span>
        <div class="pnl__card">
          <b class="pnl__title">Autonomy</b>
          <div class="cr-lv"><span>Agent</span><span>Level</span><span>Comes to you</span>
            ${rows.map(([n, k, lim]) => `<b>${n}</b><span class="cr-seg">${L.map((l, i) => `<i class="${i === k ? 'is-on' : ''}">${l}</i>`).join('')}</span><span class="cr-lv__lim">${lim}</span>`).join('')}
          </div>
        </div>
      </div>`;
    },
    // Exceptions queue and the switch that pauses every agent.
    crQueue: () => {
      const I = window.FI.icon;
      const items = [['Refund of $620', 'Above your $500 limit', 'Accountant'], ['Note about a child in Possums', 'Child safety always comes to you', 'Room leader'], ['Enrolment form missing a date', 'Agent was not sure', 'Receptionist']];
      return `
      <div class="lx cr cr-q">
        <div class="cr-card cr-q__list">
          <div class="cr-h">${I('circle-alert', 16)}<span><b>Exceptions</b><small>3 waiting for you</small></span></div>
          ${items.map(([t, why, who], i) => `<div class="cr-q__item"><span><b>${t}</b><small>${why} · ${who}</small></span>${i === 0 ? '<span class="cr-btns"><i class="is-dark">Approve</i><i>Reject</i></span>' : '<span class="cr-q__open">Review</span>'}</div>`).join('')}
        </div>
        <div class="cr-card cr-kill">${I('pause', 18)}<span><b>Pause all agents</b><small>Every agent stops at once</small></span><i class="cr-toggle"></i></div>
      </div>`;
    },
    // The owner's daily summary: share of tasks done without a person against the 90% target, and work by agent.
    crDaily: () => {
      const rows = [['Receptionist', 46, 2], ['Accountant', 42, 4], ['HR Manager', 18, 6], ['CEO agent', 22, 0]];
      const max = 50;
      return `
      <div class="lx cr cr-day">
        <div class="cr-card cr-day__gauge">
          <span class="cr-ring" style="--p:94"><b>94%</b></span>
          <span><b>Done without a person</b><small>Target 90% · 128 tasks today</small></span>
        </div>
        <div class="cr-card cr-day__bars">
          <div class="cr-h"><span><b>Today by agent</b><small>Done on their own and checked by you</small></span></div>
          <ul>${rows.map(([n, a, h]) => `<li><span>${n}</span><span class="cr-stack"><i style="width:${a / max * 100}%"></i><i class="is-h" style="width:${h / max * 100}%"></i></span><b>${a + h}</b></li>`).join('')}</ul>
          <ul class="cr-legend"><li><i></i>On their own</li><li><i class="is-h"></i>Checked by you</li></ul>
        </div>
      </div>`;
    }
    ,
    /* ---------- AgriCore CRM (v4, 12/10): AI CRM edition, ac- prefix. Feature stills are flex rows centred in the stage (ac-f).
       Farms, blocks, mobs, buyers and amounts are invented examples. No certification, satellite, telematics, NLIS or messaging
       service shown as connected; checklists are the product's own summaries. No yield or carbon numbers. ---------- */
    // Record once: one spray record, and the four places it updates
    acRecord: () => {
      const I = window.FI.icon;
      const f = [['Block', 'Block 7 · Wheat'], ['Product', 'Glyphosate 450'], ['Rate', '1.5 L/ha'], ['Area', '24 ha'], ['Used', '36 L']];
      const up = [['package', 'Stock', 'Glyphosate 450: 240 - 36 = 204 L'], ['clipboard-check', 'Spray diary', 'Entry added for the audit'], ['map-pin', 'Traceability', 'Linked to the Block 7 harvest'], ['coins', 'Block costs', 'Chemical cost added to Block 7']];
      return `
      <div class="lx ac ac-f">
        <div class="ed-card ac-rec">
          <div class="ed-h">${I('sprout', 16)}<span><b>Spray record</b><small>Tue 9 Dec · Sam K.</small></span></div>
          ${f.map(([k, v], i) => `<div class="ac-kv${i === f.length - 1 ? ' is-sum' : ''}"><small>${k}</small><b>${v}</b></div>`).join('')}
          <span class="ac-saved">${I('circle-check', 12)}Saved once</span>
        </div>
        <span class="ac-arrow" aria-hidden="true">${I('arrow-right', 16)}</span>
        <div class="ac-ups">${up.map(([ic, t, d]) => `<div class="ed-card ac-up"><span class="ac-ico">${I(ic, 14)}</span><span class="ac-t"><b>${t}</b><small>${d}</small></span></div>`).join('')}</div>
      </div>`;
    },
    // Works in the field: a phone with no signal, a spoken note turned into a draft record, and the sync when back in range
    acField: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ac ac-f">
        <div class="ac-ph">
          <span class="ac-ph__bar">${I('wifi-off', 12)}No signal · 2 waiting to sync</span>
          <div class="ac-voice">${I('mic', 14)}<span>"Sprayed Block 7 with glyphosate at 1.5 litres a hectare."</span></div>
          <div class="ac-draft">
            <small class="ac-kick">${I('sparkles', 12)}Draft record</small>
            <div class="ac-kv"><small>Block</small><b>Block 7</b></div>
            <div class="ac-kv"><small>Product</small><b>Glyphosate 450</b></div>
            <div class="ac-kv"><small>Rate</small><b>1.5 L/ha</b></div>
          </div>
          <div class="ac-acts"><span class="rc-btn rc-btn--dark">Save</span><span class="rc-btn">Edit</span></div>
        </div>
        <div class="ed-card ac-sync">
          <div class="ed-h">${I('refresh-cw', 16)}<span><b>Back in range</b><small>Synced at 4:12 pm</small></span></div>
          ${[['Spray record · Block 7', 'Saved by Sam K.'], ['Feed record · Mob 4', 'Saved by Sam K.'], ['Rain gauge · Home', '12 mm']].map(([t, d]) => `<div class="ac-row"><span class="ac-t"><b>${t}</b><small>${d}</small></span><span class="ui-chip ui-chip--green">Synced</span></div>`).join('')}
        </div>
      </div>`;
    },
    // Livestock: a treated mob with its withholding periods, and a sale booking held because it falls inside them
    acStock: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ac ac-f">
        <div class="ed-card ac-mob">
          <div class="ed-h">${I('beef', 16)}<span><b>Mob 4 · Angus steers</b><small>86 head · River paddock</small></span></div>
          <div class="ac-kv"><small>Treated</small><b>2 Dec · Drench</b></div>
          <div class="ac-wh"><span><small>Withholding period</small><b>28 days</b></span><span class="ac-wh__end">Ends 30 Dec</span></div>
          <div class="ac-wh"><span><small>Export slaughter interval</small><b>42 days</b></span><span class="ac-wh__end">Ends 13 Jan</span></div>
          <small class="ac-foot">${I('calendar-check', 12)}Dates worked out from the treatment record</small>
        </div>
        <div class="ed-card ac-hold">
          <div class="ed-h">${I('truck', 16)}<span><b>Sale booking · 20 Dec</b><small>Mob 4 · 40 head</small></span></div>
          <div class="ac-warn">${I('triangle-alert', 14)}<span class="ac-t"><b>Inside the withholding period</b><small>10 days before it ends</small></span></div>
          <div class="ac-acts"><span class="rc-btn rc-btn--dark">Move to 30 Dec</span><span class="rc-btn">Keep, I'll check</span></div>
        </div>
      </div>`;
    },
    // Ready for audits: a checklist filled from records already kept, one item still missing, and the schemes it supports
    acAudit: () => {
      const I = window.FI.icon;
      const it = [['Spray records', 'From 42 records', 1], ['Chemical store list', 'From stock', 1], ['Staff training', 'From staff records', 1], ['Water test', 'No record yet', 0]];
      return `
      <div class="lx ac ac-f">
        <div class="ed-card ac-chk">
          <div class="ed-h">${I('clipboard-check', 16)}<span><b>Freshcare checklist</b><small>Our summary of the standard</small></span><span class="ui-chip">11 of 12</span></div>
          ${it.map(([t, d, ok]) => `<div class="ac-row"><span class="ac-dot${ok ? ' is-ok' : ''}">${I(ok ? 'check' : 'circle-alert', 12)}</span><span class="ac-t"><b>${t}</b><small>${d}</small></span>${ok ? '' : '<span class="rc-btn">Add a record</span>'}</div>`).join('')}
        </div>
        <div class="ed-card ac-schemes">
          <div class="ed-h">${I('shield-check', 16)}<span><b>Checklists</b><small>Switch on the ones you use</small></span></div>
          ${[['LPA', 1], ['Freshcare', 1], ['GLOBALG.A.P.', 0], ['MSPO', 0]].map(([t, on]) => `<div class="ac-row"><span class="ac-t"><b>${t}</b></span><i class="ac-sw${on ? ' is-on' : ''}"></i></div>`).join('')}
          <small class="ac-foot">${I('info', 12)}Your certifier decides. We help you get ready.</small>
        </div>
      </div>`;
    },
    // Sales: a contract, the weighbridge tickets delivered against it, and the invoice drafted from them
    acTrade: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ac ac-f">
        <div class="ed-card ac-con">
          <div class="ed-h">${I('handshake', 16)}<span><b>Contract · Wheat, milling grade</b><small>Riverbend Grain · A$352 a tonne</small></span></div>
          ${[['WB-0412 · 3 Dec', '38.40 t'], ['WB-0413 · 4 Dec', '41.20 t']].map(([t, v]) => `<div class="ac-ln">${I('weight', 12)}<span>${t}</span><b>${v}</b></div>`).join('')}
          <div class="ac-ln is-sum"><span>Delivered</span><b>79.60 t</b></div>
          <div class="ac-prog"><span class="ui-bar"><i style="--w:66%"></i></span><small>79.60 of 120 t · 40.40 t to go</small></div>
        </div>
        <div class="ed-card ac-inv">
          <div class="ed-h">${I('receipt', 16)}<span><b>Invoice draft</b><small>From 2 weighbridge tickets</small></span></div>
          <div class="ac-ln"><span>79.60 t x A$352</span><b>A$28,019.20</b></div>
          <div class="ac-acts"><span class="rc-btn rc-btn--dark">Approve</span><span class="rc-btn">Edit</span></div>
          <small class="ac-foot">${I('landmark', 12)}Designed to support MyInvois in Malaysia</small>
        </div>
      </div>`;
    },
    // Agents: each with its own switch and level, shadow mode to try one first, and a monthly cost cap
    acAgents: () => {
      const I = window.FI.icon;
      const ag = [['Crop advisory', 'Draft for approval', 1], ['Audit check', 'Suggest only', 1], ['Document processing', 'Act within limits', 1], ['Market intelligence', 'Suggest only', 1], ['Voice', 'Shadow mode', 2], ['Negotiation', 'Off', 0]];
      return `
      <div class="lx ac ac-f">
        <div class="ed-card ac-ag">
          <div class="ed-h">${I('bot', 16)}<span><b>Agents</b><small>Each one on its own switch</small></span></div>
          ${ag.map(([t, d, on]) => `<div class="ac-row"><span class="ac-t"><b>${t}</b><small>${d}</small></span>${on === 2 ? '<span class="ui-chip ui-chip--violet">Shadow</span>' : ''}<i class="ac-sw${on ? ' is-on' : ''}"></i></div>`).join('')}
        </div>
        <div class="ac-side">
          <div class="ed-card">
            <div class="ed-h">${I('eye', 16)}<span><b>Shadow mode · Voice</b><small>Runs and logs, sends nothing</small></span></div>
          </div>
          <div class="ed-card">
            <div class="ed-h">${I('coins', 16)}<span><b>Monthly cost cap</b><small>Crop advisory agent</small></span></div>
            <div class="ac-prog"><span class="ui-bar"><i style="--w:58%"></i></span><small>A$58 of A$100 this month</small></div>
          </div>
          <div class="ed-card">
            <div class="ed-h">${I('file-text', 16)}<span><b>Audit log</b><small>Every agent action, who approved it</small></span></div>
          </div>
        </div>
      </div>`;
    },
    // AI minis (four agents at work, each a small screen: input and the draft)
    acMiniAdvice: () => {
      const I = window.FI.icon;
      return `<div class="lx ac ac-m"><div class="ed-card"><small class="ac-kick">${I('sprout', 12)}Block 12 · Canola</small><p class="ac-msg">Leaf spots on the north side.</p><div class="ac-draft"><small class="ac-kick">${I('sparkles', 12)}Draft for your agronomist</small><span class="ac-skel" style="--w:92%"></span><span class="ac-skel" style="--w:70%"></span></div></div></div>`;
    },
    acMiniMarket: () => {
      const I = window.FI.icon;
      return `<div class="lx ac ac-m"><div class="ed-card"><small class="ac-kick">${I('trending-up', 12)}Wheat · this week</small><svg class="ac-spark" viewBox="0 0 120 36" preserveAspectRatio="none"><polyline points="0,28 20,24 40,26 60,18 80,20 100,12 120,14"/></svg><div class="ac-draft"><small class="ac-kick">${I('sparkles', 12)}Friday summary</small><span class="ac-skel" style="--w:86%"></span></div></div></div>`;
    },
    acMiniDocs: () => {
      const I = window.FI.icon;
      return `<div class="lx ac ac-m"><div class="ed-card"><small class="ac-kick">${I('file-text', 12)}Delivery docket photo</small><div class="ac-draft"><div class="ac-kv"><small>Supplier</small><b>Plains Rural</b></div><div class="ac-kv"><small>Item</small><b>Urea · 4 t</b></div></div><small class="ac-kick ac-kick--ok">${I('check', 12)}Matched to order PO-218</small></div></div>`;
    },
    acMiniCheck: () => {
      const I = window.FI.icon;
      return `<div class="lx ac ac-m"><div class="ed-card"><small class="ac-kick">${I('clipboard-check', 12)}Before harvest · Block 7</small><div class="ac-warn">${I('triangle-alert', 12)}<span class="ac-t"><b>Harvest withholding</b><small>7 days after the last spray</small></span></div><small class="ac-kick">${I('sparkles', 12)}Flag for the manager</small></div></div>`;
    },
    /* AgriCore v2 (12/10, user: top sections not convincing, every graphic was a stack of cards with too much text).
       One object per feature, each a different shape: a phone, a date strip, a ring, a load bar. acx- prefix. Examples are invented. */
    acxField: () => {
      const I = window.FI.icon;
      return `
      <div class="lx acx acx-c">
        <div class="acx-ph">
          <span class="acx-ph__bar">${I('wifi-off', 12)}No signal</span>
          <span class="acx-ph__say">${I('mic', 14)}"Sprayed Block 7, 1.5 litres a hectare."</span>
          <span class="acx-ph__draft"><small>${I('sparkles', 12)}Draft record</small><b>Block 7 · Glyphosate</b><b>1.5 L/ha · 24 ha</b></span>
          <span class="acx-ph__save">Save</span>
        </div>
        <span class="acx-tag acx-tag--sync">${I('refresh-cw', 12)}Syncs when back in range</span>
      </div>`;
    },
    acxWithhold: () => {
      const I = window.FI.icon;
      const days = ['2 Dec', '9', '16', '23', '30', '6 Jan', '13'];
      return `
      <div class="lx acx acx-c">
        <div class="acx-wh">
          <span class="acx-wh__mob">${I('beef', 14)}<b>Mob 4</b><small>Drenched 2 Dec</small></span>
          <div class="acx-wh__strip">
            <i class="acx-wh__band" style="--s:0;--e:4"><em>Withholding · 28 days</em></i>
            <i class="acx-wh__band is-esi" style="--s:0;--e:6"><em>Export interval · 42 days</em></i>
            <span class="acx-wh__pin" style="--at:2.6">${I('truck', 12)}Sale 20 Dec</span>
          </div>
          <div class="acx-wh__days">${days.map(d => `<small>${d}</small>`).join('')}</div>
        </div>
        <span class="acx-tag acx-tag--warn">${I('triangle-alert', 12)}Sale held: inside the withholding period</span>
      </div>`;
    },
    acxAudit: () => {
      const I = window.FI.icon;
      return `
      <div class="lx acx acx-c">
        <div class="acx-au">
          <span class="acx-au__ring" style="--p:${11 / 12 * 100}"><b>11</b><small>of 12</small></span>
          <ul>
            <li>${I('check', 14)}Spray records</li>
            <li>${I('check', 14)}Chemical store list</li>
            <li>${I('check', 14)}Staff training</li>
            <li class="is-gap">${I('circle-alert', 14)}Water test</li>
          </ul>
        </div>
        <span class="acx-tag">${I('clipboard-check', 12)}Filled from the records you keep</span>
      </div>`;
    },
    acxTrade: () => {
      const I = window.FI.icon;
      return `
      <div class="lx acx acx-c">
        <div class="acx-tr">
          <span class="acx-tr__h"><b>Wheat contract</b><small>79.60 of 120 t</small></span>
          <div class="acx-tr__bar"><i style="--w:32">${I('truck', 12)}38.40 t</i><i style="--w:34.3">${I('truck', 12)}41.20 t</i><s></s></div>
          <small class="acx-tr__k">Weighbridge tickets</small>
        </div>
        <span class="acx-tr__arrow">${I('arrow-down', 16)}</span>
        <span class="acx-tag acx-tag--dark">${I('receipt', 12)}Invoice drafted · A$28,019.20 · Approve</span>
      </div>`;
    },
    /* AgriCore v3 (12/12, user: graphics too small and sparse). Same four ideas as acx, each drawn bigger with its own context:
       a paddock map behind the phone, a dated hold card, a clipboard checklist, tickets into a contract and an invoice. acy- prefix.
       Farms, mobs, buyers and amounts are invented examples. */
    acyField: () => {
      const I = window.FI.icon;
      return `
      <div class="lx acy acy-field">
        <div class="acy-map">
          <svg viewBox="0 0 320 260" aria-hidden="true">
            <rect class="acy-map__bg" x="0" y="0" width="320" height="260" rx="20"/>
            <path class="acy-map__track" d="M0 196 C70 186 120 210 180 198 S290 168 320 176"/>
            <ellipse class="acy-map__dam" cx="262" cy="214" rx="34" ry="18"/>
            <path class="acy-map__blk" d="M18 18 H140 V104 H18 Z"/>
            <path class="acy-map__blk is-b" d="M150 18 H300 V92 H150 Z"/>
            <path class="acy-map__blk is-b" d="M18 114 H96 V176 H18 Z"/>
            <path class="acy-map__blk is-on" d="M106 114 H236 V178 H106 Z"/>
            <g class="acy-map__rows">${[124, 134, 144, 154, 164].map(y => `<line x1="114" y1="${y}" x2="228" y2="${y}"/>`).join('')}</g>
            <circle class="acy-map__ring" cx="171" cy="146" r="16"/>
            <circle class="acy-map__dot" cx="171" cy="146" r="6"/>
          </svg>
          <span class="acy-map__lbl" style="left:6%;top:9%">Block 5</span>
          <span class="acy-map__lbl" style="left:49%;top:9%">Block 6</span>
          <span class="acy-map__lbl is-on" style="left:35%;top:72%">${I('wheat', 12)}Block 7 · Wheat · 24 ha</span>
        </div>
        <div class="acy-ph">
          <span class="acy-ph__bar">${I('wifi-off', 12)}No signal</span>
          <span class="acy-ph__say">${I('mic', 14)}"Sprayed Block 7, 1.5 litres a hectare."</span>
          <span class="acy-ph__draft"><small>${I('sparkles', 12)}Draft record</small><b>Block 7 · Glyphosate</b><b>1.5 L/ha · 24 ha</b></span>
          <span class="acy-ph__save">Save</span>
          <span class="acy-ph__q">${I('refresh-cw', 12)}2 records wait to sync</span>
        </div>
      </div>`;
    },
    acyWithhold: () => {
      const I = window.FI.icon;
      const days = ['2 Dec', '9', '16', '23', '30', '6 Jan', '13'];
      return `
      <div class="lx acy acy-c">
        <div class="acy-wh">
          <div class="acy-wh__h">
            <span class="acy-ico">${I('beef', 16)}</span>
            <span class="acy-t"><b>Mob 4 · 86 steers</b><small>Drenched 2 Dec · North paddock</small></span>
            <span class="ui-chip ui-chip--orange">Sale held</span>
          </div>
          <div class="acy-wh__strip">
            <i class="acy-wh__band" style="--s:0;--e:4"><em>Withholding · 28 days</em><small>to 30 Dec</small></i>
            <i class="acy-wh__band is-esi" style="--s:0;--e:6"><em>Export interval · 42 days</em><small>to 13 Jan</small></i>
            <span class="acy-wh__pin" style="--at:2.6"><b>${I('truck', 12)}Sale 20 Dec</b></span>
            <span class="acy-wh__ok" style="--at:4">${I('check', 12)}Clear</span>
          </div>
          <div class="acy-wh__days">${days.map(d => `<small>${d}</small>`).join('')}</div>
          <div class="acy-wh__f">
            <span class="acy-warn">${I('triangle-alert', 14)}Inside the withholding period</span>
            <span class="rc-btn rc-btn--dark">Move to 30 Dec</span>
          </div>
        </div>
      </div>`;
    },
    acyAudit: () => {
      const I = window.FI.icon;
      const rows = [['Spray records', 'Spray diary'], ['Chemical store list', 'Stock'], ['Staff training', 'Training log'], ['Animal treatments', 'Mob records']];
      return `
      <div class="lx acy acy-c">
        <div class="acy-clip">
          <span class="acy-clip__clip" aria-hidden="true"></span>
          <div class="acy-clip__paper">
            <div class="acy-clip__h">
              <span class="acy-t"><b>Audit checklist</b><small>Home farm · before 14 Jan</small></span>
              <span class="acy-ring" style="--p:${11 / 12 * 100}"><b>11</b><small>of 12</small></span>
            </div>
            ${rows.map(([t, src]) => `<div class="acy-clip__r">${I('circle-check', 16)}<span>${t}</span><small>${src}</small></div>`).join('')}
            <div class="acy-clip__r is-gap">${I('circle-alert', 16)}<span>Water test</span><small>No record yet</small></div>
          </div>
        </div>
        <span class="acx-tag">${I('clipboard-check', 12)}Filled from the records you keep</span>
      </div>`;
    },
    acyTrade: () => {
      const I = window.FI.icon;
      const tk = [['4418', '38.40 t', 'Mon 9:12'], ['4421', '41.20 t', 'Tue 7:48']];
      return `
      <div class="lx acy acy-trade">
        <div class="acy-tk">${tk.map(([n, t, d]) => `<div class="acy-tk__i"><small>${I('scale', 12)}Weighbridge ${n}</small><b>${t}</b><small>${d}</small></div>`).join('')}</div>
        <span class="acy-arrow">${I('arrow-right', 16)}</span>
        <div class="acy-tr__col">
          <div class="acy-ct">
            <span class="acy-t"><b>Wheat contract</b><small>APW1 · 120 t</small></span>
            <div class="acy-ct__bar"><i style="--w:32"></i><i style="--w:34.3"></i><s></s></div>
            <span class="acy-ct__n"><b>79.60 t</b><small>delivered · 40.40 t to go</small></span>
          </div>
          <span class="acy-arrow acy-arrow--down">${I('arrow-down', 16)}</span>
          <div class="acy-inv">
            <small class="acy-inv__k">${I('sparkles', 12)}Invoice draft</small>
            <div class="acy-inv__l"><span>79.60 t × A$352</span><b>A$28,019.20</b></div>
            <span class="rc-btn rc-btn--dark">Approve</span>
          </div>
        </div>
      </div>`;
    },
    // AI minis v2: a chip or two per agent, no cards (like Watchdog)
    acxMiniAdvice: () => `<div class="lx bs-mini"><span class="bs-mini__chip">${window.FI.icon('sprout', 14)}Leaf spots · Block 12</span><span class="acx-down">${window.FI.icon('arrow-down', 14)}</span><span class="bs-mini__chip acx-chip--ai">${window.FI.icon('sparkles', 14)}Note for your agronomist</span></div>`,
    acxMiniMarket: () => `<div class="lx bs-mini"><svg class="acx-spark" viewBox="0 0 200 60" preserveAspectRatio="none"><polyline points="0,46 30,40 60,44 90,30 120,34 150,18 200,22"/></svg><span class="bs-mini__chip acx-chip--ai">${window.FI.icon('sparkles', 14)}Wheat · Friday summary</span></div>`,
    acxMiniDocs: () => `<div class="lx bs-mini"><span class="acx-doc">${window.FI.icon('file-text', 22)}</span><span class="bs-mini__chip">${window.FI.icon('check', 14)}Matched to order PO-218</span></div>`,
    acxMiniCheck: () => `<div class="lx bs-mini"><span class="bs-mini__chip acx-chip--warn">${window.FI.icon('triangle-alert', 14)}Harvest withholding · 7 days</span><span class="bs-mini__chip">${window.FI.icon('user-check', 14)}Flagged for the manager</span></div>`,
    /* ---------- AutoPulse (v4, 12/10): AI CRM edition, vh- prefix. One picture per feature, few words (user 12/10: graphics were too
       busy and too many looked like 2 or 3 cards). Customers, cars and amounts are invented examples. No bank, JPJ, Puspakom, MyInvois,
       listing site or messaging app shown as connected. ---------- */
    // One record: a customer's whole life with the dealer on one line, sales on the left, service on the right
    vhRecord: () => {
      const I = window.FI.icon;
      const st = [['message-circle', 'Enquiry'], ['key-round', 'Test drive'], ['car', 'Bought'], ['wrench', 'Service'], ['wrench', 'Service']];
      return `
      <div class="lx vh vh-rec">
        <div class="vh-rec__who"><span class="ui-avatar ui-avatar--rose">AR</span><b>Aisha R.</b></div>
        <div class="vh-rec__bands"><span class="is-sales">Sales</span><span class="is-svc">Service</span></div>
        <ol class="vh-rec__line">${st.map(([ic, t], i) => `<li class="${i < 3 ? 'is-sales' : 'is-svc'}"><span class="vh-rec__dot">${I(ic, 20)}</span><small>${t}</small></li>`).join('')}</ol>
      </div>`;
    },
    // Messages first: every channel lands in one thread, and AI drafts the reply for the team to send
    vhChat: () => {
      const I = window.FI.icon;
      return `
      <div class="lx vh vh-chat">
        <ul class="vh-chat__in">${['message-circle', 'mail', 'phone', 'globe'].map(ic => `<li>${I(ic, 18)}</li>`).join('')}</ul>
        <span class="vh-chat__wire" aria-hidden="true"></span>
        <div class="vh-phone">
          <p class="vh-b vh-b--in">Is the white SUV still available?</p>
          <p class="vh-b vh-b--ai"><span class="vh-ai">${I('sparkles', 12)}Draft</span>Yes. Would Saturday at 10 suit a test drive?</p>
          <span class="vh-send">${I('send', 14)}Send</span>
        </div>
      </div>`;
    },
    // Stock age: the yard as a grid of cars coloured by days in stock, and one old car flagged for a price review
    vhLot: () => {
      const I = window.FI.icon;
      const age = [0, 0, 1, 0, 2, 0, 1, 0, 0, 1, 0, 3, 2, 0, 0, 1];
      return `
      <div class="lx vh vh-lot">
        <div class="vh-lot__grid">${age.map((a, i) => `<span class="vh-car is-a${a}">${I('car', 22)}${i === 11 ? `<em class="vh-pin">${I('sparkles', 12)}Price review</em>` : ''}</span>`).join('')}</div>
        <ul class="vh-lot__key"><li class="is-a0">New</li><li class="is-a1">30 days</li><li class="is-a2">60 days</li><li class="is-a3">90 days</li></ul>
      </div>`;
    },
    // Stock age on a photo (12/14): the yard photo behind, one car card on it with its days in stock (price review pin removed, Figma 660:65146)
    vhYard: () => {
      const I = window.FI.icon;
      return `
      <div class="lx vh vh-yard">
        <div class="vh-yard__card">
          <span class="vh-car is-a3">${I('car', 22)}</span>
          <span class="vh-yard__t"><b>White SUV</b><small>In stock 90 days</small></span>
        </div>
      </div>`;
    },
    // Approval limits: one discount on a scale; where it lands decides who approves it
    vhLimit: () => {
      const I = window.FI.icon;
      return `
      <div class="lx vh vh-lim">
        <span class="vh-lim__tag" style="--x:62%">RM2,400 off</span>
        <div class="vh-lim__bar"><span>${I('user', 16)}Sales</span><span class="is-on">${I('users', 16)}Manager</span><span>${I('building-2', 16)}Head office</span><i class="vh-lim__pin" style="--x:62%"></i></div>
        <div class="vh-lim__ticks"><small style="--x:33.3%">RM1,000</small><small style="--x:66.6%">RM3,000</small></div>
      </div>`;
    },
    // Finance paperwork: one folder per deal, the documents in it, and what is still missing
    vhFin: () => {
      const I = window.FI.icon;
      const docs = [['IC', 1], ['Licence', 1], ['Payslips', 1], ['Bank statement', 0], ['Booking form', 1]];
      return `
      <div class="lx vh vh-fin">
        <div class="vh-folder">
          <span class="vh-folder__tab"></span>
          <ul>${docs.map(([t, ok]) => `<li class="${ok ? '' : 'is-miss'}">${I(ok ? 'circle-check' : 'circle-alert', 16)}${t}</li>`).join('')}</ul>
        </div>
        <span class="vh-ring" style="--p:80"><b>4 of 5</b></span>
      </div>`;
    },
    // Service: the odometer close to the next service, and the reminder drafted for it
    vhSvc: () => {
      const I = window.FI.icon;
      return `
      <div class="lx vh vh-svc">
        <div class="vh-gauge">
          <svg viewBox="0 0 200 110" aria-hidden="true"><path class="vh-gauge__trk" d="M20 100 A80 80 0 0 1 180 100"/><path class="vh-gauge__val" d="M20 100 A80 80 0 0 1 175.2 72.6"/><circle class="vh-gauge__due" cx="178.8" cy="86.1" r="6"/></svg>
          <b>19,400 km</b><small>Service at 20,000</small>
        </div>
        <p class="vh-b vh-b--ai vh-svc__msg"><span class="vh-ai">${I('sparkles', 12)}Draft</span>Your service is nearly due. Book Tuesday?</p>
      </div>`;
    },
    /* ---------- AutoPulse feature pictures v2 (12/16, user: the v1 pictures above looked too simple next to other tools).
       BuildPulse card style (bd- classes): one working list plus one or two side cards. v1 (vhRecord, vhChat, vhLimit, vhFin, vhSvc)
       stays above for rollback. Customers, plates, deals and amounts are invented examples. No bank, JPJ or messaging app shown. ---------- */
    // One record: a customer's timeline from enquiry to service, tagged by team, and both teams reading the same history
    vh2Record: () => {
      const I = window.FI.icon;
      const ev = [['message-circle', 'Enquiry', 'White SUV · 2 Mar', 'Sales', 'blue'], ['key-round', 'Test drive', 'Sat 10:00 · 5 Mar', 'Sales', 'blue'], ['car', 'Bought', 'Handed over 18 Mar', 'Sales', 'blue'], ['wrench', 'First service', '10,000 km · 2 Sep', 'Workshop', 'neutral'], ['calendar-check', 'Next service', 'Due at 20,000 km', 'Workshop', 'orange']];
      return `
      <div class="lx bd bd-f vh2">
        <div class="ed-card vh2-rec">
          <div class="ed-h"><span class="ui-avatar ui-avatar--rose">AR</span><span><b>Aisha Rahman</b><small>Customer since March</small></span></div>
          <ol class="vh2-tl">${ev.map(([ic, t, d, team, k], i) => `<li class="${i === ev.length - 1 ? 'is-next' : ''}"><span class="bd-ico">${I(ic, 14)}</span><span class="bd-row__t"><b>${t}</b><small>${d}</small></span><span class="ui-chip ui-chip--${k}">${team}</span></li>`).join('')}</ol>
        </div>
        <div class="bd-col">
          <div class="ed-card">
            <div class="ed-h">${I('users', 16)}<span><b>Same history for</b></span></div>
            <div class="bd-chk">${I('circle-check', 14)}<span>Sales team</span></div>
            <div class="bd-chk">${I('circle-check', 14)}<span>Workshop</span></div>
          </div>
          <div class="ed-card vh2-car">${I('car', 16)}<span><b>White SUV</b><small>Bought here · 9,800 km since</small></span></div>
        </div>
      </div>`;
    },
    // Messages first: chat, email, missed calls and web forms in one inbox, and the open thread with a drafted reply the team sends
    vh2Chat: () => {
      const I = window.FI.icon;
      const inbox = [['message-circle', 'Aisha R.', 'White SUV still there?', 'Drafted', 'blue'], ['mail', 'Daniel Tan', 'Trade-in for my hatchback', 'Drafted', 'blue'], ['phone-missed', 'Farid Ismail', 'Missed call · 9:12', 'Call back', 'orange'], ['globe', 'Mei Ling', 'Web form · Test drive', 'Booked', 'green']];
      return `
      <div class="lx bd bd-f vh2">
        <div class="ed-card bd-inbox">
          <div class="ed-h">${I('inbox', 16)}<span><b>All messages</b></span><span class="ui-chip ui-chip--neutral">4 new</span></div>
          ${inbox.map(([ic, who, t, st, k]) => `<div class="bd-row"><span class="bd-ico">${I(ic, 14)}</span><span class="bd-row__t"><b>${who}</b><small>${t}</small></span><span class="ui-chip ui-chip--${k}">${st}</span></div>`).join('')}
        </div>
        <div class="ed-card bd-thread">
          <div class="ed-h">${I('message-circle', 16)}<span><b>Aisha R.</b></span></div>
          <p class="bd-say">Is the white SUV still available?</p>
          <div class="bd-draft">
            <small>${I('sparkles', 12)}AI draft</small>
            <p>Yes, it is. Would you like a test drive this Saturday?</p>
            <div class="bd-slots"><span class="bd-slot is-on"><b>1</b><span>Sat 10:00 am</span></span><span class="bd-slot"><b>2</b><span>Sat 2:00 pm</span></span></div>
          </div>
          <div class="bd-foot"><span class="rc-btn">${I('pencil', 12)}Edit</span><span class="rc-btn rc-btn--dark">${I('send', 12)}Send</span></div>
        </div>
      </div>`;
    },
    // Approval limits: a limits table by role for one branch, and a discount over the sales limit waiting for the manager, then logged
    vh2Limit: () => {
      const I = window.FI.icon;
      const roles = ['Sales', 'Manager', 'Head office'];
      const rows = [['Discount', ['RM1,000', 'RM3,000', 'Above']], ['Trade-in value', ['', 'RM2,000', 'Above']], ['Price change', ['', 'RM1,500', 'Above']], ['Refund', ['', '', 'Any']]];
      return `
      <div class="lx bd bd-f vh2">
        <div class="ed-card vh2-lim">
          <div class="ed-h">${I('user-check', 16)}<span><b>Approval limits</b><small>Petaling Jaya branch</small></span></div>
          <div class="vh2-lim__grid"><span></span>${roles.map(r => `<b>${r}</b>`).join('')}
            ${rows.map(([t, v]) => `<span>${t}</span>${v.map(x => x ? `<i>${x}</i>` : '<i class="is-no">-</i>').join('')}`).join('')}
          </div>
        </div>
        <div class="bd-col">
          <div class="ed-card bd-appr">
            <div class="ed-h">${I('receipt', 16)}<span><b>RM2,400 discount</b><small>Over the RM1,000 sales limit</small></span></div>
            <div class="bd-to"><span class="ui-avatar ui-avatar--blue">LW</span><span><b>Lim Wei</b><small>Branch manager</small></span></div>
            <span class="bd-btns"><span class="rc-btn">Decline</span><span class="rc-btn rc-btn--dark">${I('check', 12)}Approve</span></span>
          </div>
          <div class="ed-card vh2-log">${I('history', 16)}<span><b>Approved by Lim Wei</b><small>Logged on deal D-1182 · 10:42</small></span></div>
        </div>
      </div>`;
    },
    // Finance pack: the documents for one hire-purchase application, the ID number masked, one document missing, and a request drafted
    vh2Fin: () => {
      const I = window.FI.icon;
      const docs = [['id-card', 'IC', '******-10-5521', 1], ['id-card', 'Driving licence', 'Checked', 1], ['file-text', 'Payslips', '3 months', 1], ['landmark', 'Bank statement', 'Missing', 0], ['file-check', 'Booking form', 'Signed', 1]];
      return `
      <div class="lx bd bd-f vh2">
        <div class="ed-card vh2-pack">
          <div class="ed-h">${I('file-check', 16)}<span><b>Finance pack</b><small>Deal D-1182 · Aisha Rahman</small></span><span class="ui-chip ui-chip--orange">4 of 5</span></div>
          <span class="bd-bar vh2-pack__bar"><i></i></span>
          ${docs.map(([ic, t, d, ok]) => `<div class="bd-row${ok ? '' : ' is-miss'}"><span class="bd-ico">${I(ic, 14)}</span><span class="bd-row__t"><b>${t}</b><small>${d}</small></span>${I(ok ? 'circle-check' : 'circle-alert', 16)}</div>`).join('')}
        </div>
        <div class="bd-col">
          <div class="ed-card bd-flag">${I('triangle-alert', 16)}<span><b>Not ready for the bank</b><small>1 document missing</small></span></div>
          <div class="ed-card bd-req">
            <small>${I('sparkles', 12)}AI draft</small>
            <p>Could you send your bank statements for the last 3 months?</p>
            <span class="bd-btns"><span class="rc-btn rc-btn--dark">${I('send', 12)}Send</span></span>
          </div>
          <div class="ed-card vh2-mask">${I('eye-off', 16)}<span><b>ID numbers masked</b></span></div>
        </div>
      </div>`;
    },
    // Service: today's workshop bookings with jobs and parts, and a car nearing its next service with the reminder drafted for the team
    vh2Svc: () => {
      const I = window.FI.icon;
      const jobs = [['9:00', 'Toyota sedan', 'Service 40,000 km', 'In bay', 'blue'], ['10:30', 'Honda hatchback', 'Brake pads', 'Parts in', 'green'], ['11:00', 'Proton SUV', 'Aircon check', 'Waiting', 'orange'], ['2:00', 'Perodua MPV', 'Service 20,000 km', 'Booked', 'neutral']];
      return `
      <div class="lx bd bd-f vh2">
        <div class="ed-card vh2-shop">
          <div class="ed-h">${I('wrench', 16)}<span><b>Workshop today</b><small>Tue 12 Mar · 4 bookings</small></span></div>
          ${jobs.map(([t, car, job, st, k]) => `<div class="bd-row"><span class="bd-num">${t}</span><span class="bd-row__t"><b>${car}</b><small>${job}</small></span><span class="ui-chip ui-chip--${k}">${st}</span></div>`).join('')}
        </div>
        <div class="bd-col">
          <div class="ed-card vh2-due">
            <div class="ed-h">${I('gauge', 16)}<span><b>Aisha's SUV</b><small>19,400 km</small></span></div>
            <span class="bd-bar"><i></i></span>
            <small class="vh2-due__k">600 km to go · due at 20,000 km</small>
          </div>
          <div class="ed-card bd-req">
            <small>${I('sparkles', 12)}AI draft</small>
            <p>Your service is nearly due. Would Tuesday at 9:00 suit?</p>
            <span class="bd-btns"><span class="rc-btn rc-btn--dark">${I('send', 12)}Send</span></span>
          </div>
        </div>
      </div>`;
    },
    // One record v3 (12/16, user: v2 was the same card + card look as the next one): both teams above, their lines meet in one
    // customer record that runs from enquiry to the next service along a single line (sales band, then service band)
    vh3Record: () => {
      const I = window.FI.icon;
      const ev = [['message-circle', 'Enquiry', '2 Mar', 's'], ['key-round', 'Test drive', '5 Mar', 's'], ['car', 'Bought', '18 Mar', 's'], ['wrench', 'Service', '10,000 km', 'w'], ['calendar-check', 'Next', 'Due 20,000 km', 'n']];
      return `
      <div class="lx vh vh3-rec">
        <div class="vh3-rec__teams">
          <span class="vh3-team">${I('users', 16)}Sales team</span>
          <span class="vh3-team">${I('wrench', 16)}Workshop</span>
        </div>
        <svg class="vh3-rec__wire" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M25 0 C25 24 50 16 50 40"/><path d="M75 0 C75 24 50 16 50 40"/></svg>
        <div class="vh3-rec__card">
          <div class="vh3-rec__who"><span class="ui-avatar ui-avatar--rose">AR</span><span><b>Aisha Rahman</b><small>White SUV · one customer record</small></span><span class="vh3-rec__same">${I('circle-check', 14)}Same history</span></div>
          <div class="vh3-rec__bands"><span class="is-s">Sales</span><span class="is-w">Service</span></div>
          <ol class="vh3-rec__line">${ev.map(([ic, t, d, k]) => `<li class="is-${k}"><span class="vh3-rec__dot">${I(ic, 18)}</span><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
        </div>
      </div>`;
    },
    // Messages first v3: four channels on the left, their lines merge into one thread on a phone. The same customer's web form,
    // missed call and chat sit in one thread, each tagged with where it came from, and the AI draft waits for the team to send it
    vh3Chat: () => {
      const I = window.FI.icon;
      const ch = [['message-circle', 'Chat'], ['mail', 'Email'], ['phone-missed', 'Calls'], ['globe', 'Web form']];
      return `
      <div class="lx vh vh3-chat">
        <ul class="vh3-chat__in">${ch.map(([ic, t]) => `<li>${I(ic, 16)}${t}</li>`).join('')}</ul>
        <svg class="vh3-chat__wire" viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true">${[50, 150, 250, 350].map(y => `<path d="M0 ${y} C60 ${y} 40 200 100 200"/>`).join('')}</svg>
        <div class="vh3-phone">
          <div class="vh3-phone__h"><span class="ui-avatar ui-avatar--rose">AR</span><b>Aisha R.</b><small>1 thread</small></div>
          <p class="vh3-ev">${I('globe', 12)}Web form · asked for a test drive</p>
          <p class="vh3-ev">${I('phone-missed', 12)}Missed call · 9:12</p>
          <p class="vh3-b vh3-b--in"><span>${I('message-circle', 12)}Chat</span>Is the white SUV still available?</p>
          <p class="vh3-b vh3-b--ai"><span>${I('sparkles', 12)}AI draft</span>Yes, it is. Would Saturday at 10 suit a test drive?</p>
          <span class="vh3-send">${I('send', 12)}Send</span>
        </div>
      </div>`;
    },
    // Approval limits v3 (12/16, user: keep the v1 scale, add detail, no cards): request types and the branch above, the scale
    // with each role's limit, the RM2,400 discount landing in the manager's band, then the route it took and the log line below
    vh3Limit: () => {
      const I = window.FI.icon;
      const seg = [['user', 'Sales', 'Up to RM1,000', ''], ['users', 'Manager', 'Up to RM3,000', 'is-on'], ['building-2', 'Head office', 'Above RM3,000', '']];
      return `
      <div class="lx vh vh-lim vh3-lim">
        <span class="vh-lim__tag" style="--x:62%">RM2,400 off · D-1182</span>
        <div class="vh-lim__bar">${seg.map(([ic, t, l, c]) => `<span class="${c}">${I(ic, 16)}${t}<small>${l}</small></span>`).join('')}<i class="vh-lim__pin" style="--x:62%"></i></div>
        <div class="vh-lim__ticks"><small style="--x:33.3%">RM1,000</small><small style="--x:66.6%">RM3,000</small></div>
        <ol class="vh3-lim__route">
          <li><span class="ui-avatar ui-avatar--rose">AH</span><span><b>Amir H.</b><small>Sales · asked</small></span></li>
          <li class="vh3-lim__arr">${I('arrow-right', 14)}</li>
          <li class="is-on"><span class="ui-avatar ui-avatar--blue">LW</span><span><b>Lim Wei</b><small>Manager · approved</small></span></li>
          <li class="vh3-lim__arr">${I('arrow-right', 14)}</li>
          <li class="is-log">${I('history', 14)}<span><b>Logged</b><small>10:42 on the deal</small></span></li>
        </ol>
      </div>`;
    },
    // Finance pack v3 (12/16, user: keep the v1 folder and ring, add the v2 detail): the deal on the folder tab, each document with
    // its note (IC number masked, bank statement missing), the ring with what is left, and the request drafted for the customer
    vh3Fin: () => {
      const I = window.FI.icon;
      const docs = [['IC', '******-10-5521', 1, 'mask'], ['Driving licence', 'Checked', 1], ['Payslips', '3 months', 1], ['Bank statement', 'Missing', 0], ['Booking form', 'Signed', 1]];
      return `
      <div class="lx vh vh-fin vh3-fin">
        <div class="vh3-fin__stack"><span class="vh3-fin__sheet"></span><span class="vh3-fin__sheet"></span>
        <div class="vh-folder">
          <span class="vh-folder__tab"></span>
          <span class="vh3-fin__deal">${I('file-check', 14)}<b>Deal D-1182</b><small>Aisha Rahman</small></span>
          <ul>${docs.map(([t, d, ok, m]) => `<li class="${ok ? '' : 'is-miss'}">${I(ok ? 'circle-check' : 'circle-alert', 16)}<span>${t}</span><small class="${m ? 'is-mask' : ''}">${m ? I('eye-off', 12) : ''}${d}</small></li>`).join('')}</ul>
        </div></div>
        <div class="vh3-fin__path" aria-hidden="true"><i></i><span class="vh3-fin__gate">${I('lock', 12)}1 missing</span><i></i></div>
        <div class="vh3-fin__to">
          <span class="vh3-fin__bank">${I('landmark', 22)}</span>
          <b>The bank</b>
          <small>When all 5 are in</small>
        </div>
      </div>`;
    },
    // Service v3 (12/16, user: keep the v1 gauge and draft, add the v2 detail): the car and its last service on the gauge,
    // km left, the reminder draft with Send, and the workshop day below with the booked slot and its part held
    vh3Svc: () => {
      const I = window.FI.icon;
      const day = [['8:00', 'Booked'], ['9:00', 'Aisha · SUV', 'on'], ['10:30', 'Booked'], ['11:00', 'Free', 'free'], ['2:00', 'Booked']];
      return `
      <div class="lx vh vh-svc vh3-svc">
        <div class="vh3-svc__row">
          <div class="vh-gauge">
            <span class="vh3-svc__car">${I('car', 14)}Aisha's white SUV</span>
            <svg viewBox="0 0 200 110" aria-hidden="true"><path class="vh-gauge__trk" d="M20 100 A80 80 0 0 1 180 100"/><path class="vh-gauge__val" d="M20 100 A80 80 0 0 1 175.2 72.6"/><circle class="vh-gauge__due" cx="178.8" cy="86.1" r="6"/></svg>
            <b>19,400 km</b><small>600 km to the 20,000 km service</small>
            <span class="vh3-svc__ends"><small>Last 10,000</small><small>Due 20,000</small></span>
          </div>
        </div>
        <div class="vh3-svc__day">
          <span class="vh3-svc__lbl">${I('wrench', 14)}Workshop · Tue</span>
          <ol>${day.map(([t, w, k]) => `<li class="${k ? 'is-' + k : ''}"><small>${t}</small><span>${w}</span>${k === 'on' ? `<em>${I('package', 12)}Oil filter held</em>` : ''}</li>`).join('')}</ol>
        </div>
      </div>`;
    },
    /* ---------- Zira v2 (12/17, user sent app screenshots): the real screens redrawn in the site style, zr2- classes.
       Words and examples come from the app (Pick your industry, Approval queue, Admin Features / Routing & keys / Branding). */
    // Industry packs: one window, the picker on the left (search "tadika") and the templates it loads on the right
    zrPacks: () => {
      const I = window.FI.icon;
      const filters = [['All', 0], ['Care & Health', 1], ['Education', 0]];
      const hits = [['baby', 'Childcare', '6 templates · 5 agents', 1], ['building-2', 'General Business', '4 templates · 5 agents', 0]];
      const tpl = ['Draft this month’s parent newsletter in English and Malay', 'Write an incident report from my notes', 'Reply to enquiries and offer a centre tour'];
      return `
      <div class="lx zr zr2">
        <div class="zr2-win zr2-pk">
          <div class="zr2-pk__pick">
            <small class="zr2-step">Step 2 of 6 · up to 3</small>
            <b class="zr2-h">Pick your industry</b>
            <span class="zr2-search">${I('search', 14)}<b>tadika</b></span>
            <span class="zr2-filters">${filters.map(([t, on]) => `<em class="${on ? 'is-on' : ''}">${t}</em>`).join('')}</span>
            <div class="zr2-tiles">${hits.map(([ic, t, s, on]) => `<span class="zr2-tile${on ? ' is-on' : ''}"><i>${I(ic, 16)}</i><b>${t}</b><small>${s}</small>${on ? I('circle-check', 14) : ''}</span>`).join('')}</div>
          </div>
          <div class="zr2-pk__tpl">
            <span class="zr2-cap">Industry templates</span>
            <b class="zr2-pk__name">${I('baby', 14)}Childcare</b>
            ${tpl.map(t => `<span class="zr2-line">${t}</span>`).join('')}
            <span class="zr2-forms"><em>${I('file-text', 12)}Form: Incident report</em><em>${I('file-text', 12)}Form: Enrolment form</em></span>
          </div>
        </div>
      </div>`;
    },
    // The cost before it runs: the command box with its free estimate, and a long job measured against the per-job cap
    zrCost: () => {
      const I = window.FI.icon;
      return `
      <div class="lx zr zr2 zr2--col">
        <div class="zr2-cmd">
          <span class="zr2-cmd__box"><b>Reply to today’s enquiries and offer a visit</b><i>${I('send', 14)}</i></span>
          <span class="zr2-est">${I('monitor', 12)}Estimate: Free · via Ollama (on this PC) · ~36s</span>
        </div>
        <div class="zr2-win zr2-cap">
          <b class="zr2-h">Write a 6-page grant application</b>
          <div class="zr2-meter">
            <span class="zr2-meter__row is-off"><small>Free-first · local model</small><em>Too long for this job</em></span>
            <span class="zr2-meter__row"><small>Best paid model</small><span class="zr2-bar"><i style="width:80%"></i><u style="left:33.3%"></u></span><em class="is-warn">Estimated $0.24</em></span>
            <span class="zr2-meter__axis"><small style="left:33.3%">Your cap $0.10 per job</small></span>
          </div>
          <span class="ed-btns"><i>Keep it free</i><i class="is-dark">Approve overage</i></span>
        </div>
      </div>`;
    },
    // Approval queue: the app's table (tool, to, message, status), one email open with Approve & send
    zrQueue: () => {
      const I = window.FI.icon;
      const rows = [
        ['mail', 'Ravi Kumar', 'Fees attached, visit on Friday?', 'sent · 9:12 am', 'green'],
        ['message-circle', 'Sarah Lim', 'Waitlist spot, can you visit Mon?', 'sent · 9:12 am', 'green'],
        ['megaphone', 'Facebook Page', 'This week at Little Stars: messy play day', 'scheduled · Fri 6 pm', 'blue'],
        ['handshake', 'Aisha (admin only)', '10% off term fees, over the limit', 'needs admin', 'red']];
      return `
      <div class="lx zr zr2 zr2--col">
        <div class="zr2-win zr2-q">
          <div class="zr2-q__head"><b class="zr2-h">Approval queue</b><small>3 sent · 1 scheduled · 1 waiting for an admin</small></div>
          <div class="zr2-q__open">
            <span class="zr2-q__to">${I('mail', 14)}<b>Mei Ling Tan</b><small>meiling.tan@example.com</small></span>
            <p><b>Your enquiry: a visit this week</b>Thank you for reaching out. Would Thu 10:00 or Sat 11:00 suit you?</p>
            <span class="ed-btns"><i>Skip</i><i class="is-dark">Approve &amp; send</i></span>
          </div>
          ${rows.map(([ic, to, m, st, c]) => `<div class="zr2-q__row">${I(ic, 14)}<b>${to}</b><span>${m}</span><em class="ui-chip ui-chip--${c}">${st}</em></div>`).join('')}
        </div>
      </div>`;
    },
    // Admin: tabs, feature switches in groups (Agents, Routing), and the brand themes
    zrSwitch: () => {
      const I = window.FI.icon;
      const tabs = [['Users', 0], ['Features', 1], ['Routing & keys', 0], ['Branding', 0]];
      const groups = [
        ['Agents', [['agent email', 1], ['agent whatsapp', 1], ['agent social publisher', 1], ['agent lead gen', 0]]],
        ['Routing', [['free first', 1], ['local models', 1], ['no training providers only', 1], ['per job cap', 1]]]];
      const themes = [['purple', 'lavender mint'], ['blue', 'ocean calm'], ['green', 'sage linen'], ['red', 'coral sky', 1], ['dark', 'graphite gold']];
      return `
      <div class="lx zr zr2">
        <div class="zr2-win zr2-ad">
          <div class="zr2-ad__top"><b class="zr2-h">Admin · Little Stars</b><span class="zr2-tabs">${tabs.map(([t, on]) => `<em class="${on ? 'is-on' : ''}">${t}</em>`).join('')}</span></div>
          <div class="zr2-ad__groups">${groups.map(([g, items]) => `<div class="zr2-grp"><span class="zr2-cap">${g}</span>${items.map(([t, on]) => `<span class="zr2-tg${on ? '' : ' is-off'}"><span>${t}</span><i class="rc-tgl${on ? ' is-on' : ''}"><i></i></i></span>`).join('')}</div>`).join('')}</div>
          <div class="zr2-ad__brand"><span class="zr2-cap">${I('palette', 12)}Branding</span><span class="zr2-themes">${themes.map(([c, t, on]) => `<em class="${on ? 'is-on' : ''}"><i class="is-${c}"></i>${t}</em>`).join('')}</span></div>
        </div>
      </div>`;
    },
    // Zira audiences (12/17, user: the Today lists read as grey text). One picture each: one box to many channels, a workspace per client brand, careful defaults.
    zrAudSmb: () => {
      const I = window.FI.icon;
      const outs = [['mail', 'Email', 'is-a'], ['message-circle', 'WhatsApp', 'is-b'], ['megaphone', 'Post', 'is-c'], ['database', 'CRM', 'is-d']];
      return `
      <div class="lx zr zra zra-smb">
        <span class="zra-smb__box"><i>${I('mic', 16)}</i><b>“Reply to today’s enquiries”</b></span>
        ${outs.map(([ic, t, k]) => `<span class="zra-smb__out ${k}">${I(ic, 14)}${t}</span>`).join('')}
        <svg class="zra-smb__lines" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><path d="M150 100 L52 40 M150 100 L248 40 M150 100 L52 160 M150 100 L248 160"/></svg>
      </div>`;
    },
    zrAudAgency: () => {
      const I = window.FI.icon;
      const ws = [['is-blue', 'Bright Smile Dental'], ['is-green', 'Green Leaf Tuition'], ['is-coral', 'Little Stars']];
      return `
      <div class="lx zr zra zra-ag">
        ${ws.map(([c, t], i) => `<div class="zra-ag__win ${c}" style="--i:${i}"><span class="zra-ag__bar"><i></i><b>${t}</b></span><span class="zra-ag__mic">${I('mic', 14)}</span><span class="zra-ag__box"></span></div>`).join('')}
      </div>`;
    },
    zrAudCare: () => {
      const I = window.FI.icon;
      return `
      <div class="lx zr zra zra-care">
        <span class="zra-care__shield">${I('shield-check', 28)}</span>
        <span class="zra-care__pack">${I('baby', 14)}<b>Childcare pack</b></span>
        <span class="zra-care__chips"><em>${I('lock', 12)}No-training providers: on</em><em class="is-off">${I('eye-off', 12)}Child photos: blocked</em></span>
      </div>`;
    },
    // Industry card v3 (12/18, matched to the user's edit of Figma Tool=Zira 1110:104547: chip 'Free model first', arrow, plain button): the request bubble over a card where Zira picks
    // the agent (free model first, on this PC), then the draft reply with its cost and Approve & send. v2 kept as zrMiniV2.
    zrMini: () => {
      const I = window.FI.icon;
      const ag = [['mail', 'Email agent', 1], ['users', 'CRM agent', 0], ['file-text', 'Docs agent', 0]];
      return `
      <div class="lx ed edm"><div class="zr3">
        <div class="zr3__col">
          <span class="zr3__ask"><i>${I('mic', 14)}</i>“Reply to today’s enquiries and offer a visit”</span>
          <span class="zr3__card">
            <b class="zr3__h">${I('sparkles', 14)}Zira picks the agent</b>
            ${ag.map(([ic, t, on]) => `<span class="zr3__ag${on ? ' is-on' : ''}">${I(ic, 13)}<span>${t}</span>${on ? I('check', 12) : ''}</span>`).join('')}
            <span class="zr3__free">${I('monitor', 13)}Free model first</span>
          </span>
        </div>
        <span class="zr3__arrow">${I('arrow-right', 14)}</span>
        <span class="zr3__card zr3__draft">
          <b class="zr3__h">${I('mail', 14)}Draft reply</b>
          <span class="zr3__lines"><i></i><i></i><i></i></span>
          <span class="zr3__cost"><span>Cost</span><b>Free</b></span>
          <span class="zr3__go">Approve &amp; send</span>
        </span>
      </div></div>`;
    },
    zrMiniV2: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="zrm">
        <span class="zrm__mic">${I('mic', 20)}</span>
        <span class="zrm__q">“Reply to today’s enquiries and offer a visit”</span>
        <span class="zrm__row"><span class="zr-chip is-ok">${I('monitor', 12)}Free · on this PC</span><span class="zr-chip">${I('mail', 12)}Email agent</span></span>
        <span class="zrm__gate">${I('shield-check', 14)}Approve &amp; send</span>
      </div></div>`;
    },
    /* ---------- Zira v1 (archived 12/17, replaced by the app-based v2 below): Across industries, zr- prefix. Summary 2-44: one voice button and one box, industry packs,
       cost shown before a job runs (free and local first), approval queue with a safety check, feature switches. */
    // Industry packs: search finds the pack, the pack shows what it loads (starter prompts, a form, a checklist)
    zrPacksV1: () => {
      const I = window.FI.icon;
      const hits = [['baby', 'Childcare', '12 prompts · 6 forms', 1], ['school', 'Tuition centres', '9 prompts · 4 forms', 0], ['heart-pulse', 'Aged care', '11 prompts · 7 forms', 0]];
      const prompts = ['Write this week’s parent newsletter', 'Remind parents about fees due Friday', 'Reply to a new enrolment enquiry'];
      return `
      <div class="lx zr zr-f">
        <div class="ed-card zr-pk">
          <span class="zr-search">${I('search', 14)}<b>tadika</b><small>3 packs</small></span>
          ${hits.map(([ic, t, s, on]) => `<div class="zr-pk__row${on ? ' is-on' : ''}"><i>${I(ic, 14)}</i><span><b>${t}</b><small>${s}</small></span>${on ? I('circle-check', 14) : ''}</div>`).join('')}
        </div>
        <div class="ed-card zr-load">
          <div class="ed-h">${I('baby', 16)}<span><b>Childcare pack</b><small>Loaded for Little Stars</small></span></div>
          <span class="zr-cap">Starter prompts</span>
          ${prompts.map(t => `<span class="zr-prompt">${I('sparkles', 12)}${t}</span>`).join('')}
          <div class="zr-load__more"><span>${I('file-text', 12)}Enrolment form</span><span>${I('clipboard-list', 12)}Daily checklist</span></div>
        </div>
      </div>`;
    },
    // The cost before it runs: the job card with its estimate, and the ladder it was routed down; a second job over its limit asks first
    zrCostV1: () => {
      const I = window.FI.icon;
      const tiers = [['monitor', 'On this computer', 'Free', 1], ['cloud', 'Free cloud AI', 'Free', 0], ['key-round', 'Your own key', 'Your price', 0], ['sparkles', 'Zira paid models', 'Paid', 0]];
      return `
      <div class="lx zr zr-f zr-f--col">
        <div class="ed-card zr-job">
          <div class="zr-job__q">${I('mic', 14)}<b>“Summarise last month’s enquiries”</b></div>
          <div class="zr-job__est"><span class="zr-chip is-ok">${I('monitor', 12)}Free · on this computer</span><span class="zr-run">Run</span></div>
          <ol class="zr-tiers">${tiers.map(([ic, t, v, on]) => `<li class="${on ? 'is-on' : ''}">${I(ic, 12)}<span>${t}</span><small>${v}</small></li>`).join('')}</ol>
        </div>
        <div class="ed-card zr-over">
          ${I('triangle-alert', 16)}<span><b>Over your limit for one job</b><small>Translate 40 pages · RM0.80 on a paid model</small></span>
          <span class="ed-btns"><i>Cancel</i><i class="is-dark">Approve</i></span>
        </div>
      </div>`;
    },
    // Approval queue: drafts from different agents, each with its safety check, one open with Approve / Edit
    zrQueueV1: () => {
      const I = window.FI.icon;
      const rows = [['message-circle', 'WhatsApp to Mrs Tan', 'Fee reminder', 'Checked'], ['megaphone', 'Post for Friday', 'Open day photo and caption', 'Checked'], ['handshake', 'Offer to Bright Kids', '12% off, past your limit', 'Admin']];
      return `
      <div class="lx zr zr-f">
        <div class="ed-card zr-q">
          <div class="ed-h">${I('inbox', 16)}<span><b>Waiting for you</b><small>4 drafts</small></span></div>
          <div class="zr-q__open">
            <span class="zr-q__to">${I('mail', 14)}<b>Email to 42 parents</b><span class="ui-chip ui-chip--green">${I('shield-check', 12)}Checked</span></span>
            <p>Dear parents, our open day is this Friday from 9 am. Please bring…</p>
            <span class="zr-q__note">${I('eye-off', 12)}1 phone number removed before the AI saw it</span>
            <span class="ed-btns"><i>Edit</i><i class="is-dark">Approve and send</i></span>
          </div>
          ${rows.map(([ic, t, s, c]) => `<div class="zr-q__row">${I(ic, 14)}<span><b>${t}</b><small>${s}</small></span><em class="${c === 'Admin' ? 'is-warn' : ''}">${c === 'Admin' ? 'For an admin' : c}</em></div>`).join('')}
        </div>
      </div>`;
    },
    // Feature switches: groups with switches, and the screen that follows them (switched-off tools are not shown)
    zrSwitchV1: () => {
      const I = window.FI.icon;
      const groups = [['mail', 'Email', 1], ['database', 'CRM updates', 1], ['megaphone', 'Social posts', 1], ['search', 'Lead lists', 0], ['code', 'Build and deploy', 0]];
      return `
      <div class="lx zr zr-f">
        <div class="ed-card zr-sw">
          <div class="ed-h">${I('toggle-right', 16)}<span><b>Features</b><small>For Little Stars</small></span></div>
          ${groups.map(([ic, t, on]) => `<div class="rc-vis__row${on ? '' : ' is-off'}">${I(ic, 14)}<span>${t}</span><i class="rc-tgl${on ? ' is-on' : ''}"><i></i></i></div>`).join('')}
        </div>
        ${I('arrow-right', 18)}
        <div class="ed-card zr-app">
          <span class="zr-app__brand"><i></i><b>Little Stars</b></span>
          <span class="zr-app__mic">${I('mic', 20)}</span>
          <span class="zr-app__box">Ask Zira…</span>
          <span class="zr-app__tools">${groups.filter(g => g[2]).map(([ic, t]) => `<em>${I(ic, 12)}${t}</em>`).join('')}</span>
        </div>
      </div>`;
    },
    // Industry card: the voice button, the request, the cost chip and the approval
    zrMiniV1: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="zrm">
        <span class="zrm__mic">${I('mic', 20)}</span>
        <span class="zrm__q">“Email the parents about Friday’s open day”</span>
        <span class="zrm__row"><span class="zr-chip is-ok">${I('monitor', 12)}Free · on this computer</span><span class="zr-chip">${I('mail', 12)}Email agent</span></span>
        <span class="zrm__gate">${I('shield-check', 14)}Waiting for your approval</span>
      </div></div>`;
    },
    /* ---------- HomeReel (v4, 12/17): Sales and Marketing, hrl- prefix. From the demo video: Make a video (Add from phone, Your clips),
       What should HomeReel make?, Edit plan and Your video with caption languages, Publish with approval. Images cut from the demo video. */
    // Clips in from any phone: the QR and PIN on the computer, the clips arriving in Your clips
    hrlImport: () => {
      const I = window.FI.icon;
      const qr = [1,1,1,0,1,0,1,1,1, 1,0,1,0,0,1,1,0,1, 1,1,1,0,1,0,1,1,1, 0,0,0,1,1,0,0,0,0, 1,0,1,1,0,1,1,1,0, 0,1,0,0,1,1,0,1,1, 1,1,1,0,0,1,0,0,1, 1,0,1,0,1,0,1,1,0, 1,1,1,0,1,1,0,1,1];
      const clips = [['IMG_4821.MOV', '0:42', ''], ['IMG_4822.MOV', '1:05', ''], ['IMG_4825.MOV', '0:38', 'Sideways · fixed'], ['IMG_4830.MOV', '0:51', 'Arriving']];
      return `
      <div class="lx hrl hrl-f">
        <div class="hrl-win hrl-qr">
          <b class="hrl-h">Add from phone</b>
          <small>Scan the code with your phone’s camera, then enter the PIN shown here.</small>
          <span class="hrl-qr__code">${qr.map(v => `<i class="${v ? 'is-on' : ''}"></i>`).join('')}</span>
          <span class="hrl-qr__pin"><small>PIN</small><b>381 204</b></span>
        </div>
        <div class="hrl-win hrl-clips">
          <b class="hrl-h">Your clips</b>
          ${clips.map(([f, l, s], i) => `<span class="hrl-clip${s === 'Arriving' ? ' is-new' : ''}"><img src="assets/tools/homereel-clip-${i + 1}.jpg" alt=""><span><b>${f}</b><small>${I('smartphone', 12)}from phone</small></span>${s ? `<em class="${s === 'Arriving' ? 'is-busy' : ''}">${s}</em>` : ''}<u>${l}</u></span>`).join('')}
        </div>
      </div>`;
    },
    // Edit by saying what you want: the request form with the instruction, then the four steps it runs
    hrlSay: () => {
      const I = window.FI.icon;
      const steps = [['Listening to the clips', 'Done', 'ok'], ['Planning the edit', 'Done', 'ok'], ['Putting the video together', '95%', 'run'], ['Saving the video', 'Waiting', '']];
      return `
      <div class="lx hrl hrl-f">
        <div class="hrl-win hrl-ask">
          <b class="hrl-h">What should HomeReel make?</b>
          <span class="hrl-fld"><small>Start from a template</small><span>Short for every platform${I('chevron-down', 12)}</span></span>
          <span class="hrl-fld is-say"><small>Instruction</small><span>${I('mic', 14)}Brand story reel, 6 seconds. Malay captions.</span></span>
          <span class="hrl-fld"><small>Format</small><span>Reels / Shorts / TikTok file: 9:16, 1080×1920${I('chevron-down', 12)}</span></span>
          <span class="hrl-go">Make my video</span>
        </div>
        <ol class="hrl-steps">${steps.map(([t, v, k]) => `<li class="${k ? 'is-' + k : ''}"><i>${k === 'ok' ? I('check', 12) : ''}</i><span>${t}</span><em>${v}</em></li>`).join('')}</ol>
      </div>`;
    },
    // Subtitles and every shape: the finished video with a Malay caption, the four caption languages and the four shapes
    hrlShapes: () => {
      const I = window.FI.icon;
      const langs = [['English', 0], ['Chinese (Simplified)', 0], ['Chinese (Traditional)', 0], ['Malay', 1]];
      const shapes = [['9:16', 18, 32, 1], ['1:1', 26, 26, 0], ['4:5', 24, 30, 0], ['16:9', 36, 20, 0]];
      return `
      <div class="lx hrl hrl-f">
        <div class="hrl-phone"><img src="assets/tools/homereel-video-ms.jpg" alt=""></div>
        <div class="hrl-out">
          <span class="hrl-cap">Caption language</span>
          <span class="hrl-langs">${langs.map(([t, on]) => `<em class="${on ? 'is-on' : ''}">${t}</em>`).join('')}</span>
          <span class="hrl-cap">Shapes</span>
          <span class="hrl-shapes">${shapes.map(([t, w, h, on]) => `<em class="${on ? 'is-on' : ''}"><i style="width:${w}px;height:${h}px"></i>${t}</em>`).join('')}</span>
          <span class="hrl-files">${I('captions', 12)}Subtitle file or burned in</span>
        </div>
      </div>`;
    },
    // Approved, then posted: the Publish card after Approve, and the calendar line under it
    hrlPost: () => {
      const I = window.FI.icon;
      return `
      <div class="lx hrl hrl-f">
        <div class="hrl-win hrl-pub">
          <div class="hrl-pub__head">${I('send', 16)}<span><b class="hrl-h">Publish</b><small>Nothing is posted until you approve it.</small></span><em class="ui-chip ui-chip--green">Scheduled</em></div>
          <div class="hrl-pub__body">
            <span class="hrl-pub__thumb"><img src="assets/tools/homereel-post.jpg" alt="">${I('play', 16)}</span>
            <span class="hrl-pub__info">
              <b>Brand story reel</b>
              <span class="hrl-pub__to"><em>Instagram Reels</em><em>Facebook Page</em></span>
              <span class="hrl-pub__when">${I('calendar', 12)}Goes out <b>Fri 19 Dec, 6:00 pm</b></span>
              <span class="hrl-pub__cap"><small>Caption</small>Dibuat di New York. Jumpa di kedai kami!</span>
            </span>
          </div>
          <div class="hrl-pub__foot"><span class="ed-btns"><i>Reject</i><i class="is-ok">${I('check', 12)}Approved</i></span><small>${I('shield-check', 12)}Your footage stays on your computer.</small></div>
          <span class="hrl-pub__cal">${I('calendar', 12)}Added to your calendar<u>Download calendar (.ics)</u></span>
        </div>
      </div>`;
    },
    // HomeReel audiences (12/17): one picture each. A reel with three caption languages, a long recording cut into short clips, one brand kit on every shape.
    hrlAudShop: () => {
      const langs = [['EN', 'Made in New York.'], ['中文', '纽约制造。'], ['BM', 'Dibuat di New York.', 1]];
      return `
      <div class="lx hrl hra hra-shop">
        <span class="hra-shop__phone"><img src="assets/tools/homereel-video-ms.jpg" alt=""></span>
        <span class="hra-shop__langs">${langs.map(([k, t, on]) => `<em class="${on ? 'is-on' : ''}"><b>${k}</b>${t}</em>`).join('')}</span>
      </div>`;
    },
    hrlAudPod: () => {
      const I = window.FI.icon;
      const bars = [6,10,14,8,4,2,2,9,16,20,12,7,3,2,2,5,11,18,15,9,4,2,2,8,13,17,10,6,3,2,7,12];
      const keep = [[7, 12], [16, 21], [23, 28]];
      const on = i => keep.some(([a, b]) => i >= a && i <= b);
      return `
      <div class="lx hrl hra hra-pod">
        <span class="hra-pod__rec">${I('mic', 12)}Episode recording<small>48 min</small></span>
        <span class="hra-pod__wave">${bars.map((h, i) => `<i class="${on(i) ? 'is-on' : (h <= 2 ? 'is-cut' : '')}" style="height:${h * 2}px"></i>`).join('')}</span>
        <span class="hra-pod__clips">${[1, 2, 3].map(n => `<em>${I('play', 10)}Clip ${n}</em>`).join('')}</span>
      </div>`;
    },
    hrlAudTeam: () => {
      const shapes = [['9:16', 44, 78], ['1:1', 64, 64], ['16:9', 96, 54]];
      return `
      <div class="lx hrl hra hra-team">
        <span class="hra-team__kit"><i></i><b>Aa</b><em>Intro</em><em>Outro</em></span>
        <span class="hra-team__shapes">${shapes.map(([t, w, h]) => `<span class="hra-team__shape" style="width:${w}px;height:${h}px"><i></i><small>${t}</small></span>`).join('')}</span>
      </div>`;
    },
    // Industry card v2 (12/18, user: show how the four clips become one video; Figma Tool=HomeReel 1110:104495):
    // the clips with their lengths feed an edit plan (pieces joined, each join checked, captions), then the 9:16 video. v1 kept as hrlMiniV1.
    hrlMini: () => {
      const I = window.FI.icon;
      const durs = ['0:42', '1:05', '0:38', '0:51'];
      const ws = [32, 37, 34, 34];
      return `
      <div class="lx ed edm"><div class="hrm2">
        <div class="hrm2__col">
          <span class="hrm2__clips">${durs.map((d, i) => `<span class="hrm2__clip"><img src="assets/tools/homereel-clip-${i + 1}.jpg" alt=""><small>${d}</small></span>`).join('')}</span>
          <span class="hrm2__into" aria-hidden="true">${durs.map(() => '<i></i>').join('')}</span>
          <span class="hrm2__plan">
            <b class="hrm2__h">${I('film', 13)}<span>Edit plan</span><small>4 clips · 6 s</small></b>
            <span class="hrm2__track">${ws.map((w, i) => `<img src="assets/tools/homereel-clip-${i + 1}.jpg" alt="" style="width:${w}px">${i < 3 ? `<i>${I('check', 8)}</i>` : ''}`).join('')}</span>
            <span class="hrm2__cap"><b>Aa</b>Made in New York.</span>
          </span>
        </div>
        <span class="hrm2__arrow">${I('arrow-right', 14)}</span>
        <span class="hrm2__video"><img src="assets/tools/homereel-video-en.jpg" alt=""><small>9:16</small></span>
      </div></div>`;
    },
    // Industry card v1 (12/17, archived 12/18): four clips joined into one video, waiting for approval
    hrlMiniV1: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="hrm">
        <span class="hrm__clips">${[1, 2, 3, 4].map(i => `<img src="assets/tools/homereel-clip-${i}.jpg" alt="">`).join('')}</span>
        ${I('arrow-right', 16)}
        <span class="hrm__video"><img src="assets/tools/homereel-video-en.jpg" alt=""></span>
        <span class="hrm__gate">${I('shield-check', 14)}You approve</span>
      </div></div>`;
    },
    /* ---------- Tessera IT CRM (v4, 12/10): AI CRM edition, tx- prefix. One picture per feature, few words (user 12/10).
       Clients, times and amounts are invented examples. No accounting, RMM or messaging service shown as connected. ---------- */
    // Lead to invoice: one won deal branches into the agreement, the tickets and the monthly bill
    txWon: () => {
      const I = window.FI.icon;
      const out = [['file-pen-line', 'Agreement'], ['ticket', 'Tickets'], ['repeat', 'Monthly bill']];
      return `
      <div class="lx tx tx-won">
        <div class="tx-won__deal"><span class="tx-won__ic">${I('handshake', 26)}</span><b>Won</b></div>
        <span class="tx-won__fork" aria-hidden="true"><i></i><i></i><i></i></span>
        <ul class="tx-won__out">${out.map(([ic, t]) => `<li><span class="tx-dot">${I(ic, 22)}</span>${t}</li>`).join('')}</ul>
      </div>`;
    },
    // Service desk: each ticket's SLA clock as a shrinking bar
    txSla: () => {
      const I = window.FI.icon;
      const rows = [['printer', 80, '4h', 'ok'], ['wifi', 62, '2h', 'ok'], ['mail', 30, '45m', 'warn'], ['laptop', 10, '12m', 'late']];
      return `
      <div class="lx tx tx-sla">
        <ul>${rows.map(([ic, w, t, tone]) => `<li class="is-${tone}"><span class="tx-dot">${I(ic, 20)}</span><span class="tx-sla__bar"><i style="--w:${w}%"></i></span><b>${t}</b></li>`).join('')}</ul>
        <small class="tx-sla__key">${I('timer', 14)}Time left on the SLA</small>
      </div>`;
    },
    // Dispatch: technicians' days on one board, a new ticket dropping into a free slot
    txDispatch: () => {
      const I = window.FI.icon;
      const techs = [['JT', 'blue', [[0, 30], [38, 34], [78, 22]]], ['RM', 'teal', [[0, 22], [70, 30]]], ['SK', 'rose', [[10, 40], [56, 44]]]];
      return `
      <div class="lx tx tx-disp">
        <span class="tx-disp__new">${I('ticket', 16)}New ticket</span>
        <div class="tx-disp__board">
          <div class="tx-disp__hrs"><small>9</small><small>12</small><small>3</small><small>6</small></div>
          ${techs.map(([ini, av, jobs], r) => `<div class="tx-disp__row"><span class="ui-avatar ui-avatar--${av}">${ini}</span><span class="tx-disp__lane">${jobs.map(([x, w]) => `<i style="--x:${x}%;--w:${w}%"></i>`).join('')}${r === 1 ? '<em class="tx-disp__gap" style="--x:24%;--w:44%"></em>' : ''}</span></div>`).join('')}
        </div>
      </div>`;
    },
    // Recurring billing: one agreement, a year of monthly bills, logged time joining this month's invoice
    txBill: () => {
      const I = window.FI.icon;
      const mo = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
      return `
      <div class="lx tx tx-bill">
        <div class="tx-bill__doc"><span class="tx-won__ic">${I('file-pen-line', 24)}</span><b>Agreement</b><small>Monthly</small></div>
        <div class="tx-bill__year">
          <span class="tx-bill__time">${I('clock', 14)}+6.5 h</span>
          <ol>${mo.map((m, i) => `<li class="${i < 5 ? 'is-paid' : i === 5 ? 'is-now' : ''}">${i < 5 ? I('check', 16) : i === 5 ? I('receipt', 18) : ''}<small>${m}</small></li>`).join('')}</ol>
        </div>
      </div>`;
    },
    // Approval inbox: every agent's draft lands in one tray, and the approval switch is locked on
    txApprove: () => {
      const I = window.FI.icon;
      return `
      <div class="lx tx tx-appr">
        <ul class="tx-appr__in">${['mail', 'message-circle', 'phone', 'file-text'].map(ic => `<li>${I(ic, 20)}</li>`).join('')}</ul>
        <span class="tx-appr__wire" aria-hidden="true"></span>
        <div class="tx-appr__tray">
          <div class="tx-appr__head">${I('inbox', 22)}<b>4 waiting</b></div>
          <div class="tx-appr__lock"><span class="tx-tog is-on"></span>Approval required${I('lock', 16)}</div>
          <span class="tx-appr__btn">${I('check', 16)}Approve</span>
        </div>
      </div>`;
    },
    // Feature switches: modules on or off for each client, and an off module is hidden, not deleted
    txSwitch: () => {
      const I = window.FI.icon;
      const mods = ['ticket', 'receipt', 'megaphone', 'bot'];
      const rows = [['A', 'blue', [1, 1, 1, 1]], ['B', 'teal', [1, 1, 0, 1]], ['C', 'rose', [1, 1, 1, 0]]];
      return `
      <div class="lx tx tx-sw">
        <div class="tx-sw__grid">
          <span></span>${mods.map(ic => `<span class="tx-sw__mod">${I(ic, 20)}</span>`).join('')}
          ${rows.map(([l, av, on]) => `<span class="ui-avatar ui-avatar--${av}">${l}</span>${on.map(v => `<span class="tx-sw__cell">${v ? '<span class="tx-tog is-on"></span>' : `<span class="tx-tog"></span>${I('eye-off', 14)}`}</span>`).join('')}`).join('')}
        </div>
        <small class="tx-sw__key">${I('eye-off', 14)}Hidden, not deleted</small>
      </div>`;
    },
    /* ---------- Tessera v2 (12/10): denser feature pictures (user: v1 looked empty). Real screens of the product, cut down.
       Clients, people, times and amounts are invented examples. No accounting, RMM or messaging service shown as connected. ---------- */
    // Lead to invoice: the won deal on the left, the client record it filled on the right
    tx2Won: () => {
      const I = window.FI.icon;
      const rows = [['file-pen-line', 'Agreement', 'Gold · 4h response'], ['ticket', 'Onboarding tickets', '3 opened'], ['monitor', 'Assets', '42 laptops · 2 servers'], ['repeat', 'Monthly bill', '$4,200 from 1 Jan']];
      return `
      <div class="lx tx2 tx2-won">
        <div class="tx2-card tx2-won__deal">
          <span class="tx2-eyebrow">Pipeline · Won</span>
          <b>Harbour Dental</b>
          <small>Managed IT, 42 seats</small>
          <span class="tx2-won__amt">$4,200<small>/month</small></span>
          <span class="tx2-chip tx2-chip--green">${I('handshake', 12)}Quote Q-1042 accepted</span>
        </div>
        <span class="tx2-won__arrow">${I('arrow-right', 18)}</span>
        <div class="tx2-card tx2-won__rec">
          <div class="tx2-head"><span class="tx2-logo">HD</span><div><b>Harbour Dental</b><small>One client record</small></div></div>
          <ul class="tx2-list">${rows.map(([ic, t, v]) => `<li><span class="tx2-ic">${I(ic, 14)}</span><span>${t}</span><b>${v}</b></li>`).join('')}</ul>
          <small class="tx2-foot">${I('check', 12)}Filled from the deal, nothing typed twice</small>
        </div>
      </div>`;
    },
    // Service desk: the queue sorted by time left, the near-breach ticket on top with a drafted reply
    tx2Sla: () => {
      const I = window.FI.icon;
      const rows = [['T-2318', 'Harbour Dental', 'Server not responding', 'P1', 8, '12m', 'late', true], ['T-2311', 'Lim & Co', 'Email bouncing', 'P2', 30, '45m', 'warn'], ['T-2305', 'Bayside School', 'Wi-Fi slow in Block C', 'P3', 62, '2h 10m', 'ok'], ['T-2302', 'Harbour Dental', 'New starter laptop', 'P4', 84, '1d 4h', 'ok']];
      return `
      <div class="lx tx2 tx2-sla">
        <div class="tx2-card tx2-sla__q">
          <div class="tx2-bar"><b>Service desk</b><span class="tx2-chip">${I('timer', 12)}Sorted by time left</span></div>
          <ul>${rows.map(([id, c, s, p, w, t, tone, ai]) => `<li class="is-${tone}"><span class="tx2-pri tx2-pri--${p}">${p}</span><div class="tx2-sla__t"><b>${s}</b><small>${id} · ${c}</small></div><span class="tx2-sla__meter"><i style="--w:${w}%"></i></span><b class="tx2-sla__left">${t}</b>${ai ? `<span class="tx2-chip tx2-chip--ai">${I('sparkles', 12)}Reply drafted</span>` : ''}</li>`).join('')}</ul>
        </div>
      </div>`;
    },
    // Dispatch: three technicians' days, a new ticket suggested into a free slot
    tx2Disp: () => {
      const I = window.FI.icon;
      const techs = [['Jai T.', 'JT', 'blue', [[0, 28, 'Patch servers'], [34, 30, 'Harbour Dental · on site'], [72, 28, 'Backups']]], ['Rina M.', 'RM', 'mint', [[0, 22, 'Lim & Co'], [70, 30, 'Firewall']]], ['Sam K.', 'SK', 'rose', [[6, 40, 'Bayside School · Wi-Fi'], [52, 44, 'Laptop rollout']]]];
      return `
      <div class="lx tx2 tx2-disp">
        <div class="tx2-card tx2-disp__board">
          <div class="tx2-bar"><b>Dispatch · Tuesday</b><span class="tx2-chip">${I('calendar-clock', 12)}3 technicians</span></div>
          <div class="tx2-disp__hrs"><small>9 am</small><small>12</small><small>3 pm</small><small>6</small></div>
          ${techs.map(([n, ini, av, jobs], r) => `<div class="tx2-disp__row"><span class="tx2-disp__who"><span class="ui-avatar ui-avatar--${av}">${ini}</span>${n}</span><span class="tx2-disp__lane">${jobs.map(([x, w, t]) => `<i style="--x:${x}%;--w:${w}%"><span>${t}</span></i>`).join('')}${r === 1 ? '<em class="tx2-disp__gap" style="--x:24%;--w:44%"><span>1 to 3 pm free</span></em>' : ''}</span></div>`).join('')}
        </div>
        <div class="tx2-card tx2-disp__new">
          <span class="tx2-pri tx2-pri--P3">P3</span>
          <div><b>T-2320 · Printer offline</b><small>Lim & Co · on site</small></div>
          <span class="tx2-chip tx2-chip--ai">${I('sparkles', 12)}Suggested: Rina, 1 pm</span>
        </div>
      </div>`;
    },
    // Recurring billing: this month's invoice drafted from the agreement, extra time added, waiting for a person
    tx2Bill: () => {
      const I = window.FI.icon;
      const mo = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return `
      <div class="lx tx2 tx2-bill">
        <ol class="tx2-bill__months">${mo.map((m, i) => `<li class="${i < 5 ? 'is-sent' : 'is-now'}">${i < 5 ? I('check', 12) : I('receipt', 12)}${m}</li>`).join('')}</ol>
        <div class="tx2-card tx2-bill__inv">
          <div class="tx2-bar"><b>Invoice · December</b><span class="tx2-chip tx2-chip--orange">Waiting for finance</span></div>
          <small>Harbour Dental · from agreement Gold</small>
          <ul class="tx2-bill__lines">
            <li><span>Managed IT, 42 seats</span><b>$4,200.00</b></li>
            <li class="is-new"><span>${I('clock', 12)}Extra time, 6.5 h at $120<em>From time logged</em></span><b>$780.00</b></li>
            <li class="is-total"><span>Total</span><b>$4,980.00</b></li>
          </ul>
          <div class="tx2-btns"><span class="tx2-btn tx2-btn--dark">${I('check', 14)}Approve and send</span><span class="tx2-btn">Edit</span></div>
        </div>
      </div>`;
    },
    // Approval inbox: drafts from every agent in one list, the rule locked on, calls and documents marked for a person
    tx2Appr: () => {
      const I = window.FI.icon;
      const rows = [['mail', 'Email agent', 'Follow-up on quote Q-1051', '', true], ['message-circle', 'Messaging agent', 'Visit time for Lim & Co', ''], ['phone', 'Voice agent', 'Call list, 8 renewals', 'Always a person'], ['file-pen-line', 'Documents agent', 'Service agreement, Bayside', 'Always a person']];
      return `
      <div class="lx tx2 tx2-appr">
        <div class="tx2-card tx2-appr__box">
          <div class="tx2-bar"><b>${I('inbox', 16)}Approval inbox</b><span class="tx2-chip">4 waiting</span></div>
          <div class="tx2-appr__rule"><span class="tx-tog is-on"></span><span>Approval required</span><small>${I('lock', 12)}Locked on</small></div>
          <ul>${rows.map(([ic, a, t, tag, sel]) => `<li class="${sel ? 'is-sel' : ''}"><span class="tx2-ic">${I(ic, 14)}</span><div><b>${t}</b><small>${a}</small></div>${tag ? `<span class="tx2-chip tx2-chip--gray">${I('user-check', 12)}${tag}</span>` : sel ? `<span class="tx2-btns"><span class="tx2-btn tx2-btn--dark">Approve</span><span class="tx2-btn">Edit</span></span>` : ''}</li>`).join('')}</ul>
        </div>
      </div>`;
    },
    // Feature switches: modules per client company, one switched off with its reason in the log
    tx2Sw: () => {
      const I = window.FI.icon;
      const mods = [['ticket', 'Service desk'], ['receipt', 'Billing'], ['megaphone', 'Marketing'], ['bot', 'AI agents']];
      const rows = [['Harbour Dental', 'HD', [1, 1, 1, 1]], ['Lim & Co', 'LC', [1, 1, 0, 1]], ['Bayside School', 'BS', [1, 1, 1, 0]]];
      return `
      <div class="lx tx2 tx2-sw">
        <div class="tx2-card tx2-sw__box">
          <div class="tx2-bar"><b>Features by client</b><span class="tx2-chip">${I('eye-off', 12)}Off = hidden, not deleted</span></div>
          <table class="tx2-sw__t"><thead><tr><th></th>${mods.map(([ic, t]) => `<th>${I(ic, 14)}<small>${t}</small></th>`).join('')}</tr></thead>
          <tbody>${rows.map(([n, ini, on]) => `<tr><th><span class="tx2-logo">${ini}</span>${n}</th>${on.map(v => `<td><span class="tx-tog${v ? ' is-on' : ''}"></span></td>`).join('')}</tr>`).join('')}</tbody></table>
        </div>
        <div class="tx2-card tx2-sw__log">${I('history', 14)}<div><b>Marketing off for Lim & Co</b><small>Reason: not in their contract · Maya, 9 Dec</small></div></div>
      </div>`;
    },
    /* ---------- LegalCRM (v4, 12/10): AI CRM edition, lw- prefix. One picture per feature, few words (user 12/10).
       Names, dates and RM amounts are invented examples. No court, bank, messaging or e-filing service shown as connected. ---------- */
    // Intake and conflict check: the same person written in a different order is matched and flagged for a person
    lwConflict: () => {
      const I = window.FI.icon;
      return `
      <div class="lx lw lw-cf">
        <div class="lw-cf__pair">
          <div class="lw-card lw-cf__rec"><span class="ui-avatar ui-avatar--amber">TW</span><b>Tan Wei Ming</b><small>New enquiry</small></div>
          <span class="lw-cf__link" aria-hidden="true"><i>${I('link', 18)}</i></span>
          <div class="lw-card lw-cf__rec"><span class="ui-avatar ui-avatar--amber">WT</span><b>Wei Ming Tan</b><small>Other side, 2025</small></div>
        </div>
        <span class="lw-flag">${I('user-check', 16)}Possible match · a lawyer checks</span>
      </div>`;
    },
    // Court deadlines: one deadline from a court order, reminders 7, 3 and 1 day before, the computed date marked for a partner
    lwCourt: () => {
      const I = window.FI.icon;
      const due = 24, rem = [17, 21, 23];
      const days = [];
      for (let d = 14; d <= 34; d++) days.push(d);
      return `
      <div class="lx lw lw-ct">
        <div class="lw-card lw-cal">
          <div class="lw-cal__h"><b>June 2027</b><small>${I('bell', 14)}7, 3 and 1 day before</small></div>
          <div class="lw-cal__g">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<small>${d}</small>`).join('')}${days.map(d => d > 30
            ? `<span class="is-out">${d - 30}</span>`
            : d === due ? `<span class="is-due">${I('gavel', 14)}${d}</span>`
            : rem.includes(d) ? `<span class="is-rem">${I('bell', 12)}${d}</span>`
            : `<span>${d}</span>`).join('')}</div>
        </div>
        <div class="lw-card lw-due"><span class="lw-due__ic">${I('gavel', 18)}</span><span><b>File the defence</b><small>24 June · computed from the order</small></span><em>${I('circle-alert', 14)}Partner to confirm</em></div>
      </div>`;
    },
    // Time to invoice: work suggests time entries, they become a draft invoice with SST, and it waits for the partner
    lwInvoice: () => {
      const I = window.FI.icon;
      const acts = [['mail', '0.5 h'], ['phone', '1.0 h'], ['file-text', '1.5 h']];
      return `
      <div class="lx lw lw-inv">
        <ul class="lw-inv__acts">${acts.map(([ic, h]) => `<li><span class="lw-dot">${I(ic, 16)}</span><b>+${h}</b></li>`).join('')}</ul>
        <span class="lw-inv__wire" aria-hidden="true"></span>
        <div class="lw-card lw-inv__doc">
          <div class="lw-inv__h">${I('receipt', 18)}<b>Draft invoice</b></div>
          <dl>
            <dt>Fees · 3.0 h</dt><dd>RM 1,200.00</dd>
            <dt>SST 8%</dt><dd>RM 96.00</dd>
            <dt class="is-tot">Total</dt><dd class="is-tot">RM 1,296.00</dd>
          </dl>
          <span class="lw-wait">${I('clock', 14)}Waiting for the partner</span>
        </div>
      </div>`;
    },
    // Clients' account: a payout larger than the balance is blocked, and a mistake is put right with a reversing entry
    lwTrust: () => {
      const I = window.FI.icon;
      return `
      <div class="lx lw lw-tr">
        <div class="lw-card lw-led">
          <div class="lw-led__h">${I('landmark', 18)}<b>Clients' account</b><small>RM</small></div>
          <div class="lw-led__row"><span>Deposit</span><span class="is-in">+5,000.00</span><b>5,000.00</b></div>
          <div class="lw-led__row"><span>Search fee</span><span>-300.00</span><b>4,700.00</b></div>
          <div class="lw-led__row is-rev"><span>${I('undo-2', 14)}Reversal</span><span class="is-in">+300.00</span><b>5,000.00</b></div>
          <div class="lw-led__row is-block"><span>${I('ban', 14)}Payout</span><span>-6,500.00</span><b>Blocked</b></div>
        </div>
        <span class="lw-flag lw-flag--red">${I('lock', 14)}Cannot go below zero</span>
      </div>`;
    },
    // Client portal: the same screen in English, Bahasa Malaysia and Chinese, switched by the client
    lwPortal: () => {
      const I = window.FI.icon;
      const bar = (on, t) => `<div class="lw-win__bar"><b>${t}</b><span class="lw-lang">${['EN', 'BM', '中文'].map(l => `<em class="${l === on ? 'is-on' : ''}">${l}</em>`).join('')}</span></div>`;
      return `
      <div class="lx lw lw-po">
        <div class="lw-po__stack">
          <div class="lw-card lw-win lw-win--b1">${bar('EN', 'Your matter')}</div>
          <div class="lw-card lw-win lw-win--b2">${bar('中文', '您的案件')}</div>
          <div class="lw-card lw-win lw-win--front">${bar('BM', 'Perkara anda')}
            <div class="lw-win__row"><span class="lw-dot">${I('file-text', 16)}</span>Dokumen baharu</div>
            <div class="lw-win__row"><span class="lw-dot">${I('receipt', 16)}</span>Invois<strong>RM 1,296.00</strong></div>
          </div>
        </div>
      </div>`;
    },
    // v2 (12/10 review): the intake record with every party checked, one possible match opened for a lawyer to decide
    lwConflict2: () => {
      const I = window.FI.icon;
      const parties = [['Client', 'Tan Wei Ming', 'warn', 'Possible match'], ['Other side', 'Harbour Logistics Sdn Bhd', 'ok', 'No match'], ['Related', 'Lim Mei Ling', 'ok', 'No match']];
      return `
      <div class="lx lw lw-cf2">
        <div class="lw-card lw-cf2__in">
          <div class="lw-cf2__h"><span class="lw-dot">${I('inbox', 16)}</span><span><b>New enquiry</b><small>11:04 pm · Shop lease dispute</small></span></div>
          <ul>${parties.map(([r, n, k, t]) => `<li class="is-${k}"><small>${r}</small><b>${n}</b><em>${I(k === 'ok' ? 'circle-check' : 'circle-alert', 14)}${t}</em></li>`).join('')}</ul>
        </div>
        <div class="lw-card lw-cf2__m">
          <div class="lw-cf2__pair"><span class="ui-avatar ui-avatar--amber">TW</span><span><b>Wei Ming Tan</b><small>Other side · 2025 matter</small></span></div>
          <span class="lw-cf2__why">${I('link', 14)}Same name, other order</span>
          <div class="lw-cf2__act"><span class="is-pri">Clear</span><span>Decline</span></div>
          <small class="lw-cf2__by">${I('user-check', 14)}A lawyer decides</small>
        </div>
      </div>`;
    },
    // Switches: modules and agents on or off for the firm, with the dependency shown, and the PDPA record for one client
    lwSwitch: () => {
      const I = window.FI.icon;
      const mods = [['inbox', 'Intake and leads', 1], ['user-check', 'Conflict check', 1], ['receipt', 'Billing', 1], ['landmark', "Clients' account", 1], ['send', 'e-Filing', 0]];
      return `
      <div class="lx lw lw-sw">
        <div class="lw-card lw-sw__mods">
          <div class="lw-sw__h"><b>Modules</b><small>Your firm</small></div>
          <ul>${mods.map(([ic, t, on]) => `<li class="${on ? 'is-on' : ''}"><span class="lw-sw__ico">${I(ic, 14)}</span><span>${t}</span><i class="lw-sw__tog"></i></li>`).join('')}
            <li class="is-on is-agent"><span class="lw-sw__ico">${I('sparkles', 14)}</span><span>Billing agent<small>Needs Billing</small></span><i class="lw-sw__tog"></i></li></ul>
        </div>
        <div class="lw-card lw-sw__pdpa">
          <div class="lw-sw__h">${I('shield-check', 16)}<b>PDPA</b></div>
          <small>Tan Wei Ming</small>
          <dl><dt>Consent</dt><dd>3 Jun 2027</dd><dt>Purpose</dt><dd>Lease dispute</dd><dt>Export</dt><dd>Ready</dd></dl>
        </div>
      </div>`;
    },
    /* ---------- Marine and Aquatic CRM (v4, 12/10): AI CRM edition, mr- prefix. One picture per feature, few words, drawn large (user 12/10).
       Boats, names, berths and amounts are invented examples. No payment, messaging, weather, e-signing or loan service shown as connected. ---------- */
    // Built around the vessel: one boat with its size, its owner, and the berth, service and invoice linked to it
    mrVessel: () => {
      const I = window.FI.icon;
      const links = [['anchor', 'Berth B7', 'Mar to Aug'], ['wrench', 'Service', 'WO-214 · Antifoul'], ['receipt', 'Invoice', '$1,240 · paid']];
      return `
      <div class="lx mr mr-ves">
        <span class="mr-own"><span class="ui-avatar ui-avatar--amber">MK</span><b>Mia Kerr</b><small>Owner</small><span class="mr-own__spec">Beam 4.1 m · Twin diesel · 2019</span></span>
        <div class="mr-ves__boat">
          <span class="mr-dim mr-dim--loa"><i></i><b>12.4 m</b><i></i></span>
          <div class="mr-ves__pic"><svg class="mr-side mr-yacht" viewBox="0 0 400 150" aria-hidden="true">
            <path class="mr-yacht__hull" d="M30 70 Q210 67 392 55 Q388 88 360 110 Q352 114 340 114 L66 114 Q42 114 34 106 Z" stroke-width="2" stroke-linejoin="round" />
            <path class="mr-yacht__af" d="M33 99 L372 98 Q367 106 360 110 Q352 114 340 114 L66 114 Q42 114 34 106 Z" />
            <path class="mr-yacht__boot" d="M33 95.5 L375 94.5" stroke-width="2.5" stroke-linecap="round" />
            <path class="mr-yacht__sweep" d="M31 84 Q190 81 342 69 Q332 77 318 79.5 Q180 88 32 91 Z" />
            <path class="mr-yacht__plat" d="M16 103 H35 V107 H16 Z" />
            <path class="mr-yacht__line" d="M60 43.5 H92 M64 45 V68" stroke-width="2" stroke-linecap="round" />
            <path class="mr-yacht__super" d="M88 69 L92 44 Q93 40 98 40 L250 40 Q257 40 262 44 L310 64 Z" stroke-width="2" stroke-linejoin="round" />
            <path class="mr-yacht__glass" d="M104 48 L246 48 Q252 48 256 51 L288 62 L102 62 Z" />
            <path class="mr-yacht__mull" d="M150 48 V62 M196 48 V62 M240 48 L244 62" stroke-width="2.5" />
            <path class="mr-yacht__fly" d="M118 40 L124 30 L234 30 L252 40 Z" stroke-width="2" stroke-linejoin="round" />
            <path class="mr-yacht__line" d="M146 20 L142 30 M228 19 L232 30 M234 30 L240 23" stroke-width="2" stroke-linecap="round" />
            <path class="mr-yacht__top" d="M134 16 L238 13.5 Q244 13.5 243 17.5 L138 20.5 Q133 20.5 134 16 Z" stroke-width="1.5" stroke-linejoin="round" />
            <ellipse class="mr-yacht__top" cx="188" cy="11" rx="10" ry="3.5" stroke-width="1.5" />
            <path class="mr-yacht__line" d="M212 14 L206 2 M220 13.5 L215 4" stroke-width="1.5" stroke-linecap="round" />
            <path class="mr-yacht__rail" d="M298 58 L380 51.5 M312 57 V62 M330 55.5 V60.5 M348 54 V59 M366 52.5 V57" stroke-width="1.5" stroke-linecap="round" />
            <text class="mr-side__name" x="44" y="80">SOUTHERLY</text>
            <path class="mr-yacht__sea" d="M0 99 Q25 95 50 99 T100 99 T150 99 T200 99 T250 99 T300 99 T350 99 T400 99 V150 H0 Z" />
            <path class="mr-side__ripple" d="M4 106 Q14 102 26 106 M372 100 Q384 105 398 101 M80 130 H130 M170 136 H250 M290 128 H350 M40 142 H80 M310 142 H370" stroke-width="2" stroke-linecap="round" />
          </svg>
          <span class="mr-dim mr-dim--draft"><i></i><b>1.6 m</b></span></div>
        </div>
        <ul class="mr-ves__links">${links.map(([ic, t, d]) => `<li><span class="mr-dot">${I(ic, 20)}</span>${t}<small>${d}</small></li>`).join('')}</ul>
      </div>`;
    },
    // Berths that fit: a pontoon with slips; the 12.4 m boat goes to the one free 14 m slip, the free 10 m slips are too short
    mrBerth: () => {
      const I = window.FI.icon;
      const hull = '<svg class="mr-top" viewBox="0 0 40 100" aria-hidden="true"><path d="M20 3 C33 20 36 48 34 94 Q20 99 6 94 C4 48 7 20 20 3 Z" stroke-width="2.5" stroke-linejoin="round" /><path d="M12 56 H28 V78 H12 Z" class="mr-top__deck" /></svg>';
      // [state, length in m, boat length share]
      const top = [['boat', 12, .78], ['short', 10], ['boat', 14, .9], ['boat', 12, .74], ['boat', 15, .92]];
      const bot = [['boat', 10, .7], ['fit', 14, .74], ['boat', 12, .76], ['short', 10], ['boat', 15, .88]];
      const slip = (off) => ([st, m, l], i) => `<span class="mr-slip is-${st}" style="--l:${l || 0}"><em class="mr-slip__no">B${i + 1 + off}</em>${st === 'boat' || st === 'fit' ? hull : ''}${st === 'fit' ? `<small>${m} m</small>` : ''}</span>`;
      return `
      <div class="lx mr mr-mar">
        <div class="mr-mar__map">
          <div class="mr-mar__row">${top.map(slip(0)).join('')}</div>
          <div class="mr-mar__dock"><span>B pontoon</span><i class="mr-mar__gang"></i></div>
          <div class="mr-mar__row mr-mar__row--b">${bot.map(slip(5)).join('')}</div>
        </div>
        <div class="mr-mar__foot"><span class="mr-key"><i class="is-boat"></i>Booked</span><span class="mr-key"><i class="is-short"></i>Too short</span><span class="mr-fit">${I('circle-check', 18)}B7 fits the 12.4 m boat · 1 Mar to 31 Aug</span></div>
      </div>`;
    },
    // Service and haul-out: the boat lifted out of the water, and its work order from haul-out to launch
    mrYard: () => {
      const I = window.FI.icon;
      const steps = [['done', 'Haul out', 'Mon'], ['now', 'Antifoul', 'Today'], ['next', 'Launch', 'Fri']];
      return `
      <div class="lx mr mr-yard">
        <svg class="mr-lift" viewBox="0 0 260 230" aria-hidden="true">
          <path class="mr-lift__ground" d="M0 214 H260" stroke-width="3" stroke-linecap="round" />
          <path class="mr-lift__frame" d="M22 212 V26 H238 V212" stroke-width="10" stroke-linejoin="round" stroke-linecap="round" />
          <path class="mr-lift__truss" d="M22 44 H238 M40 26 L58 44 L76 26 L94 44 L112 26 L130 44 L148 26 L166 44 L184 26 L202 44 L220 26" stroke-width="1.5" stroke-linejoin="round" />
          <path class="mr-lift__truss" d="M22 70 L46 44 M238 70 L214 44" stroke-width="3" stroke-linecap="round" />
          <rect class="mr-lift__block" x="70" y="46" width="16" height="12" rx="3" /><rect class="mr-lift__block" x="174" y="46" width="16" height="12" rx="3" />
          <path class="mr-lift__sling" d="M78 58 V134 M182 58 V134" stroke-width="3" stroke-linecap="round" />
          <g transform="translate(31 73) scale(.5)">
            <path class="mr-yacht__hull" d="M30 70 Q210 67 392 55 Q388 88 360 110 Q352 114 340 114 L66 114 Q42 114 34 106 Z" stroke-width="4.5" stroke-linejoin="round" />
            <path class="mr-lift__af" d="M33 99 L372 98 Q367 106 360 110 Q352 114 340 114 L66 114 Q42 114 34 106 Z" />
            <path class="mr-yacht__boot" d="M33 95.5 L375 94.5" stroke-width="4" stroke-linecap="round" />
            <path class="mr-yacht__sweep" d="M31 84 Q190 81 342 69 Q332 77 318 79.5 Q180 88 32 91 Z" />
            <path class="mr-yacht__plat" d="M16 103 H35 V107 H16 Z" />
            <path class="mr-yacht__line" d="M60 43.5 H92 M64 45 V68" stroke-width="3.5" stroke-linecap="round" />
            <path class="mr-yacht__super" d="M88 69 L92 44 Q93 40 98 40 L250 40 Q257 40 262 44 L310 64 Z" stroke-width="4.5" stroke-linejoin="round" />
            <path class="mr-yacht__glass" d="M104 48 L246 48 Q252 48 256 51 L288 62 L102 62 Z" />
            <path class="mr-yacht__mull" d="M150 48 V62 M196 48 V62 M240 48 L244 62" stroke-width="3.5" />
            <path class="mr-yacht__fly" d="M118 40 L124 30 L234 30 L252 40 Z" stroke-width="4.5" stroke-linejoin="round" />
            <path class="mr-yacht__line" d="M146 20 L142 30 M228 19 L232 30 M234 30 L240 23" stroke-width="3.5" stroke-linecap="round" />
            <path class="mr-yacht__top" d="M134 16 L238 13.5 Q244 13.5 243 17.5 L138 20.5 Q133 20.5 134 16 Z" stroke-width="3" stroke-linejoin="round" />
            <ellipse class="mr-yacht__top" cx="188" cy="11" rx="10" ry="3.5" stroke-width="3" />
            <path class="mr-yacht__line" d="M212 14 L206 2 M220 13.5 L215 4" stroke-width="3" stroke-linecap="round" />
            <path class="mr-yacht__rail" d="M298 58 L380 51.5 M312 57 V62 M330 55.5 V60.5 M348 54 V59 M366 52.5 V57" stroke-width="3" stroke-linecap="round" />
          </g>
          <path class="mr-lift__sling" d="M66 132 Q78 142 90 132 M170 132 Q182 142 194 132" stroke-width="3" stroke-linecap="round" />
          <path class="mr-lift__stand" d="M96 214 L106 131 L116 214 M150 214 L160 130 L170 214" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
          <circle class="mr-lift__wheel" cx="22" cy="206" r="8" stroke-width="3" />
          <circle class="mr-lift__wheel" cx="238" cy="206" r="8" stroke-width="3" />
        </svg>
        <div class="mr-wo-card">
          <div class="mr-wo-card__h"><b>WO-214 · Southerly</b><small>Mia Kerr · 12.4 m</small></div>
          <ol class="mr-wo">${steps.map(([st, t, d]) => `<li class="is-${st}"><span class="mr-wo__mark">${st === 'done' ? I('check', 16) : st === 'now' ? I('wrench', 16) : ''}</span><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
          <div class="mr-wo-card__parts">${I('package', 14)}<span>Antifoul 2 × 4 L</span><em>From stock</em></div>
        </div>
      </div>`;
    },
    // Charters, dives and tickets: one dive trip seen from above, seats booked, waivers kept as restricted documents (12/10: 'waiver missing' check removed, not in the summary)
    mrDive: () => {
      const I = window.FI.icon;
      const seats = [['ok', 'AL'], ['ok', 'JB'], ['ok', 'TN'], ['ok', 'SR'], ['free'], ['ok', 'KM'], ['ok', 'DP'], ['ok', 'LW'], ['ok', 'HC'], ['ok', 'RO']];
      return `
      <div class="lx mr mr-dive">
        <div class="mr-dive__h"><span class="mr-trip">${I('waves', 18)}Reef dive · Sat 8:00</span><b>9 of 10</b></div>
        <div class="mr-dive__boat">
          <svg class="mr-deck" viewBox="0 0 440 170" preserveAspectRatio="none" aria-hidden="true"><path d="M6 20 Q6 6 22 6 H300 C380 6 426 50 434 85 C426 120 380 164 300 164 H22 Q6 164 6 150 Z" stroke-width="3" stroke-linejoin="round" /></svg>
          <span class="mr-dive__helm"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" /><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" /></svg></span>
          <span class="mr-dive__tanks">${'<i></i>'.repeat(10)}</span>
          <div class="mr-seats">${seats.map(([st, ini]) => `<span class="mr-seat is-${st}">${st === 'ok' ? `<b>${ini}</b>` : '<small>Free</small>'}</span>`).join('')}</div>
        </div>
        <div class="mr-dive__foot"><span class="mr-key"><i class="is-ok"></i>Booked</span><span class="mr-key"><i class="is-free"></i>1 seat left</span><span class="mr-flag mr-flag--note">${I('lock', 16)}Waivers kept private</span></div>
      </div>`;
    },
    // Approval first: an agent's draft offer waits for a person, expires after 72 hours, and is checked again when it sends
    mrApprove: () => {
      const I = window.FI.icon;
      const C = 2 * Math.PI * 26, left = 71 / 72;
      return `
      <div class="lx mr mr-ap">
        <div class="mr-ap__card">
          <div class="mr-ap__top">
            <span class="mr-dot">${I('sparkles', 20)}</span>
            <span class="mr-ap__what"><small>Agent draft</small><b>Berth offer · B7</b></span>
            <span class="mr-ring"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" stroke-width="6" class="mr-ring__bg" /><circle cx="32" cy="32" r="26" stroke-width="6" class="mr-ring__fg" stroke-dasharray="${(C * left).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 32 32)" stroke-linecap="round" /></svg><span class="mr-ring__t"><b>71 h</b><small>left</small></span></span>
          </div>
          <div class="mr-ap__price">$1,240<small>a month</small></div>
          <div class="mr-ap__chk"><small>Checked again when it sends</small>
            <span>${['Consent', 'Price floor', 'Reply window'].map(t => `<em>${I('check', 14)}${t}</em>`).join('')}</span>
          </div>
          <div class="mr-ap__btns"><span class="mr-ap__ok">${I('check', 16)}Approve</span><span class="mr-ap__no">Reject</span></div>
        </div>
      </div>`;
    },
    /* ---------- Sports CRM (v4, 12/10): AI CRM edition, sc- prefix. One picture per feature, few words, drawn large.
       Clubs, families, sponsors, teams and amounts are invented examples. No payment, messaging or calendar service shown as connected. ---------- */
    // Members and families: one household as a small tree, guardian on top, two juniors with their teams, and the season's fees for the family ($200 + $160 = $360, paid $240 + due $120)
    scFamily: () => {
      const I = window.FI.icon;
      const kids = [['LO', 'Leo', '13', 'U14 Hawks', 'violet'], ['ZO', 'Zara', '9', 'U10 Comets', 'teal']];
      return `
      <div class="lx sc sc-fam">
        <span class="sc-who sc-who--lead"><span class="ui-avatar ui-avatar--amber">AO</span><span><b>Ama Okafor</b><small>Guardian</small></span></span>
        <div class="sc-fam__kids">${kids.map(([ini, n, age, team, tone]) => `
          <span class="sc-kid"><span class="ui-avatar ui-avatar--${tone}">${ini}</span><b>${n}<em>${age}</em></b><span class="sc-team">${I('shirt', 14)}${team}</span></span>`).join('')}
        </div>
        <div class="sc-fam__fee">
          <span class="sc-fam__fee-h"><b>Season fees</b><b>$360</b></span>
          <span class="sc-bar"><i class="is-paid" style="flex:240"></i><i class="is-due" style="flex:120"></i></span>
          <span class="sc-fam__fee-k"><small><i class="is-paid"></i>Paid $240</small><small><i class="is-due"></i>Due $120</small></span>
        </div>
      </div>`;
    },
    // Fixtures and venue hire: one Saturday on a pitch-by-time grid; matches and hired slots share it, and a match dropped on a hired slot is flagged
    scFixtures: () => {
      const I = window.FI.icon;
      const times = ['9:00', '10:30', '12:00', '1:30'];
      // [kind, label] per slot: m = match, h = hired, '' = free, x = clash
      const rows = [
        ['Pitch 1', [['m', 'U10'], ['m', 'U12'], ['', ''], ['h', 'Hired']]],
        ['Pitch 2', [['m', 'U14'], ['h', 'Hired'], ['x', 'U16'], ['m', 'U18']]],
        ['Court A', [['', ''], ['m', 'U11'], ['m', 'U13'], ['h', 'Hired']]]
      ];
      return `
      <div class="lx sc sc-fx">
        <div class="sc-fx__h"><b>${I('calendar', 18)}Saturday</b><span class="sc-chip">${I('calendar-check', 14)}Family calendar feed</span></div>
        <div class="sc-fx__grid">
          <span></span>${times.map(t => `<span class="sc-fx__t">${t}</span>`).join('')}
          ${rows.map(([v, slots]) => `<span class="sc-fx__v">${v}</span>${slots.map(([k, l]) => `<span class="sc-slot${k ? ` is-${k}` : ''}">${k === 'x' ? `${I('triangle-alert', 14)}` : ''}${l}</span>`).join('')}`).join('')}
        </div>
        <span class="sc-flag">${I('triangle-alert', 16)}Pitch 2 is hired at 12:00</span>
      </div>`;
    },
    // Sponsors (12/14 Figma 660:68203: assets on top, deal card below, renewal chip removed): one deal and the assets it bought, drawn as the things themselves ($8,000 + $6,000 + $4,000 = $18,000)
    scSponsor: () => {
      const I = window.FI.icon;
      const posts = Array.from({ length: 10 }, (_, i) => `<i${i < 6 ? ' class="is-on"' : ''}></i>`).join('');
      return `
      <div class="lx sc sc-sp">
        <div class="sc-sp__assets">
          <figure class="sc-asset">
            <svg class="sc-shirt" viewBox="0 0 120 100" aria-hidden="true"><path class="sc-shirt__body" d="M42 8 Q60 20 78 8 L106 20 L116 46 L96 52 L94 94 H26 L24 52 L4 46 L14 20 Z" stroke-width="2.5" stroke-linejoin="round" /><path class="sc-shirt__patch" d="M98 26 L108 44 L96 48 L90 32 Z" /></svg>
            <figcaption><b>Sleeve</b><small>$8,000</small></figcaption><span class="sc-ok">${I('check', 14)}</span>
          </figure>
          <figure class="sc-asset">
            <span class="sc-board"><span>KESTREL</span></span>
            <figcaption><b>Pitch-side board</b><small>$6,000</small></figcaption><span class="sc-ok">${I('check', 14)}</span>
          </figure>
          <figure class="sc-asset">
            <span class="sc-phone"><span class="sc-phone__grid">${posts}</span></span>
            <figcaption><b>6 of 10 posts</b><small>$4,000</small></figcaption>
          </figure>
        </div>
        <div class="sc-sp__deal"><span class="sc-sp__logo">K</span><span><b>Kestrel Motors</b><small>Season deal</small></span><strong>$18,000</strong></div>
      </div>`;
    },
    // Safe for youth sport: a message to a 13-year-old copies the guardian; a photo can't be posted while one person in it has no photo consent
    scGuardian: () => {
      const I = window.FI.icon;
      const fig = (k) => `<span class="sc-fig${k ? ` ${k}` : ''}"><i></i><i></i></span>`;
      return `
      <div class="lx sc sc-yt">
        <div class="sc-msg">
          <div class="sc-msg__to"><small>To</small><span class="sc-to"><span class="ui-avatar ui-avatar--amber">LO</span>Leo, 13</span><span class="sc-to is-auto">${I('link', 14)}Ama Okafor, guardian</span></div>
          <p>Training moves to 5 pm on Thursday.</p>
        </div>
        <div class="sc-post">
          <div class="sc-photo sc-photo--img"><img src="assets/crm/sports-crm-feat-safe.jpg" alt="" loading="lazy"><i class="sc-hold"></i></div>
          <div class="sc-post__side"><span class="sc-flag">${I('camera-off', 16)}No photo consent</span><span class="sc-post__btn">${I('lock', 14)}Post</span></div>
        </div>
      </div>`;
    },
    // Fees and reminders: a $360 season fee in three instalments; the June one is overdue, and the drafted reminder waits for approval
    scFees: () => {
      const I = window.FI.icon;
      const parts = [['paid', 'Feb', 'Paid'], ['paid', 'Apr', 'Paid'], ['due', 'Jun', 'Overdue']];
      return `
      <div class="lx sc sc-fee">
        <div class="sc-fee__h"><b>Season fee · Leo Okafor</b><strong>$360</strong></div>
        <ol class="sc-inst">${parts.map(([k, m, st]) => `<li class="is-${k}"><span class="sc-inst__amt">$120</span><small>${m}</small><em>${k === 'paid' ? I('check', 14) : I('clock', 14)}${st}</em></li>`).join('')}</ol>
        <div class="sc-draft">
          <span class="sc-draft__h"><span class="sc-dot">${I('sparkles', 16)}</span><b>Reminder draft</b><em>Waiting for you</em></span>
          <p>Hi Ama, Leo's June instalment of $120 is now due.</p>
          <span class="sc-draft__btns"><span class="is-ok">${I('check', 14)}Approve</span><span>Edit</span></span>
        </div>
      </div>`;
    },
    // AI minis (Sports CRM): small screens with an input and what AI or rules made of it
    scMiniChurn: () => {
      const I = window.FI.icon;
      return `
      <div class="lx sc-m"><div class="sc-m__card">
        <span class="sc-m__row"><span class="ui-avatar ui-avatar--amber">PS</span><b>Priya S · U14</b><em class="sc-tag">AI</em></span>
        <span class="sc-m__risk"><small>Churn risk</small><span class="sc-bar"><i class="is-due" style="flex:72"></i><i style="flex:28"></i></span><b>High</b></span>
        <span class="sc-m__why">${I('lightbulb', 12)}4 sessions missed · fee overdue</span>
      </div></div>`;
    },
    scMiniRules: () => `
      <div class="lx sc-m"><div class="sc-m__card">
        <span class="sc-m__res"><span>Lead score <b>64</b></span><em class="sc-tag">AI · 0.82</em></span>
        <span class="sc-m__res"><span>Churn risk <b>Low</b></span><em class="sc-tag is-rules">Rules</em></span>
        <span class="sc-m__why">${window.FI.icon('info', 12)}AI unsure (0.48), rules used</span>
      </div></div>`,
    scMiniClause: () => `
      <div class="lx sc-m"><div class="sc-m__doc">
        <span class="sc-m__lines"><i></i><i class="is-hl"></i><i></i><i class="is-hl is-s"></i><i></i><i class="is-hl"></i></span>
        <span class="sc-m__out">${[['Term', '2 seasons'], ['Exclusive', 'Motor trade'], ['Notice', '60 days']].map(([k, v]) => `<span><small>${k}</small><b>${v}</b></span>`).join('')}</span>
      </div></div>`,
    scMiniKit: () => {
      const I = window.FI.icon;
      return `
      <div class="lx sc-m"><div class="sc-m__kit">
        <span class="sc-m__pic"><span class="sc-fig is-kit"><i></i><i></i></span><span class="sc-fig is-kit"><i></i><i></i></span></span>
        <span class="sc-m__arrow">${I('arrow-right', 16)}</span>
        <span class="sc-m__match"><span class="sc-m__sw"><i class="is-a"></i><i class="is-b"></i></span><b>U12 Hawks</b><small>Home kit</small></span>
      </div></div>`;
    },
    /* ---------- CloseBird (v4, 12/10): standalone AI sales agent, cb- prefix. One picture per feature, few words, drawn large.
       People, companies and amounts are invented examples. No channel, calendar or CRM service shown by name or as connected. ---------- */
    // Prospects found and researched: one prospect pulled from the found list, two research notes, and the first email drafted from them
    cbResearch: () => {
      const I = window.FI.icon;
      return `
      <div class="lx cb cb-res">
        <div class="cb-res__who">
          <span class="cb-res__found">${I('search', 14)}Prospects found</span>
          <div class="cb-res__deck"><i></i><i></i>
            <div class="cb-card cb-pro">
              <span class="cb-pro__h"><span class="ui-avatar ui-avatar--amber">NR</span><span><b>Nadia Reyes</b><small>Harbourline Freight</small></span></span>
              <ul class="cb-facts"><li><span>1</span>Opened a new depot</li><li><span>2</span>Hiring drivers</li></ul>
            </div>
          </div>
        </div>
        <span class="cb-arrow">${I('arrow-right', 22)}</span>
        <div class="cb-card cb-draft">
          <span class="cb-draft__h"><span class="cb-dot">${I('sparkles', 16)}</span><b>First email</b></span>
          <p>Hi Nadia, congrats on the <mark><sup>1</sup>new depot</mark>. With <mark><sup>2</sup>more drivers</mark> on the road, route planning gets harder.</p>
          <span class="cb-wait">${I('clock', 14)}Waiting for approval</span>
        </div>
      </div>`;
    },
    // One conversation per person: email, messaging, a call and a social message, all in Nadia's one thread
    cbThread: () => {
      const I = window.FI.icon;
      const msgs = [['mail', 'out', 'Quick idea for your new depot', 'Email · Mon'], ['message-circle', 'in', 'Can you call me Thursday?', 'Messaging · Tue'], ['phone', 'out', 'Call · 6 min', 'Notes added · Thu'], ['at-sign', 'in', 'Sharing this with our fleet lead', 'Social · Fri']];
      return `
      <div class="lx cb cb-thr">
        <span class="cb-thr__who"><span class="ui-avatar ui-avatar--amber">NR</span><b>Nadia Reyes</b><small>One conversation</small></span>
        <ol class="cb-thr__list">${msgs.map(([ic, dir, t, d]) => `
          <li class="is-${dir}"><span class="cb-thr__ch">${I(ic, 18)}</span><span class="cb-bub"><b>${t}</b><small>${d}</small></span></li>`).join('')}
        </ol>
      </div>`;
    },
    // Checked before every send: three drafts meet the rules engine; one is sent, one held for quiet hours, one blocked by an opt-out
    cbGate: () => {
      const I = window.FI.icon;
      const rows = [['mail', 'Nadia R.', 'ok', 'check', 'Sent', ''], ['message-circle', 'Omar K.', 'hold', 'hourglass', 'Held', 'Quiet hours, until 9:00 am'], ['phone', 'Lee W.', 'no', 'ban', 'Blocked', 'Opted out, every channel stops']];
      return `
      <div class="lx cb cb-gate">
        <div class="cb-gate__grid">
          ${rows.map(([ic, who, k, oi, t, d], i) => `
          <span class="cb-gate__in" style="grid-row:${i + 1}">${I(ic, 16)}${who}</span>
          <span class="cb-gate__out is-${k}" style="grid-row:${i + 1}"><span class="cb-gate__mark">${I(oi, 16)}</span><span><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span></span>`).join('')}
          <span class="cb-gate__wall"><span class="cb-dot">${I('shield-check', 20)}</span><b>Rules</b></span>
        </div>
        <span class="cb-chip">${I('file-text', 14)}Each decision logged with its rule and reason</span>
      </div>`;
    },
    // Price within your rules (12/14, Figma 578:340): one rules card (the agent may offer up to 10% off, more than 10% goes to a person),
    // then two requests and where each one lands: 5% off, the agent offers $11,400; 12% off, sent to a person
    cbPrice: () => {
      const I = window.FI.icon;
      const ask = [['Can you do 5% off?', 'is-agent', 'bot', 'Agent offers $11,400'], ['Can you do 12% off?', 'is-person', 'user-check', 'Sent to a person']];
      return `
      <div class="lx cb cb-rule">
        <div class="cb-rule__card">
          <div class="cb-rule__h"><b>Your pricing rules</b><small>Annual plan · $12,000</small></div>
          <div class="cb-rule__bar">
            <span class="cb-rule__zone is-agent"><b>Agent can offer</b><small>Up to 10% off</small></span>
            <span class="cb-rule__zone is-person"><b>A person decides</b><small>More than 10% off</small></span>
          </div>
          <div class="cb-rule__scale"><span>$12,000</span><span>$10,800 cap</span></div>
        </div>
        ${ask.map(([q, k, ic, out]) => `
        <div class="cb-rule__ask">
          <span class="cb-rule__q">${q}</span>
          <span class="cb-rule__arr">${I('arrow-right', 20)}</span>
          <span class="cb-rule__out ${k}">${I(ic, 16)}${out}</span>
        </div>`).join('')}
      </div>`;
    },
    // Before 12/14: list $12,000, cap 10% ($10,800), floor $10,500. The agent offered 5% ($11,400); the buyer asks 12% ($10,560), past the cap, so a person decides. Kept to switch back
    cbPriceScale: () => {
      const I = window.FI.icon;
      const lo = 10200, hi = 12000, x = v => ((v - lo) / (hi - lo) * 100).toFixed(1);
      return `
      <div class="lx cb cb-neg">
        <div class="cb-neg__h"><small>Annual plan</small><b>$12,000</b></div>
        <div class="cb-neg__scale" style="--fl:${x(10500)};--cap:${x(10800)}">
          <span class="cb-pin is-ask" style="--x:${x(10560)}"><b>Ask $10,560</b><i></i></span>
          <span class="cb-pin is-offer" style="--x:${x(11400)}"><b>Offer $11,400</b><i></i></span>
          <div class="cb-neg__track"><i class="is-below"></i><i class="is-person"></i><i class="is-agent"></i></div>
          <span class="cb-tick" style="--x:${x(10500)}"><b>$10,500</b><small>Floor</small></span>
          <span class="cb-tick" style="--x:${x(10800)}"><b>$10,800</b><small>Cap 10%</small></span>
          <span class="cb-tick is-end" style="--x:100"><b>$12,000</b><small>List</small></span>
        </div>
        <div class="cb-neg__talk">
          <span class="cb-bub is-in"><b>Can you do 12% off?</b></span>
          <span class="cb-bub is-out"><b>Let me check with the team.</b></span>
        </div>
        <span class="cb-flag">${I('user-check', 16)}A person decides</span>
      </div>`;
    },
    // Meetings booked, CRM kept up to date: the reply picks one of the offered times, the slot fills, and the deal moves to Meeting booked in your CRM
    cbMeet: () => {
      const I = window.FI.icon;
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      // per time row, per day: '' free, b busy, o offered, k booked
      const rows = [['9:00', ['b', '', 'o', '', 'b']], ['10:00', ['', 'b', '', 'k', '']], ['11:00', ['b', 'o', '', 'b', '']]];
      return `
      <div class="lx cb cb-meet">
        <span class="cb-bub is-in cb-meet__reply"><span class="ui-avatar ui-avatar--amber">NR</span><b>Thursday at 10 works.</b></span>
        <div class="cb-cal">
          <span></span>${days.map(d => `<span class="cb-cal__d">${d}</span>`).join('')}
          ${rows.map(([t, cells]) => `<span class="cb-cal__t">${t}</span>${cells.map(c => `<span class="cb-slot${c ? ` is-${c}` : ''}">${c === 'k' ? `${I('calendar-check', 14)}Nadia R.` : ''}</span>`).join('')}`).join('')}
        </div>
        <div class="cb-crm">
          <span class="cb-crm__src">${I('database', 16)}Your CRM</span>
          <span class="cb-crm__stage">Talking</span><span class="cb-crm__arr">${I('arrow-right', 14)}</span><span class="cb-crm__stage is-now">${I('check', 14)}Meeting booked</span>
        </div>
      </div>`;
    },
    // Industry card (Sales and Marketing): one person, four channels, one thread, a booked meeting
    // EduPulse CRM card on the Education page (12/14, user: the pipeline thumb looked rough): a student's question, then the AI reply
    // waiting for the team's approval. Two cards, few words, drawn large like the other *Mini drawings.
    epMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="ep-mini">
        <div class="ep-mini__q"><span class="ui-avatar ui-avatar--blue">PS</span><span class="ep-mini__bub">Is there a July intake for IT?</span></div>
        <div class="ep-mini__draft">
          <span class="ep-mini__ai">${I('sparkles', 12)}AI draft</span>
          <p>Yes, IT has a July intake.</p>
          <span class="ep-mini__go"><span class="ep-mini__btn">${I('check', 12)}Approve</span><small>Your team checks first</small></span>
        </div>
      </div></div>`;
    },
    // KinderPulse CRM card on the Childcare page (12/14). v2 (user: too sparse next to the robot photo card): the outdoor play photo
    // from the KinderPulse page with today's rooms and ratios on top, plus one enrolment pin. Same rooms and ratios as kpRow.
    kpMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx kp kpm">
        <img class="kpm-photo" src="assets/crm/kinderpulse-2.jpg" alt="">
        <div class="kp-mini">
          <span class="kp-mini__h">${I('users', 14)}<b>Rooms today</b></span>
          <div class="kp-mini__rooms">${[['Babies', '1:4', 'ok'], ['Toddlers', '1:5', 'ok'], ['Kindy', '1:11', 'warn']].map(([r, ratio, st]) => `
            <span class="kp-mini__room${st === 'warn' ? ' is-warn' : ''}"><small>${r}</small><b>${ratio}</b><i>${I(st === 'warn' ? 'triangle-alert' : 'check', 12)}</i></span>`).join('')}
          </div>
        </div>
        <span class="kpm-pin">${I('calendar-check', 12)}Tour booked · family approved</span>
      </div>`;
    },
    // CarePulse card on the Health page (12/14): the per-site switches from cpSwitches, three rows drawn large
    cpMini: () => {
      const cols = ['GP clinic', 'Dental', 'Physio'];
      const rows = [['Online booking', [1, 1, 1]], ['Recalls', [1, 1, 0]], ['Telehealth', [1, 0, 0]]];
      return `
      <div class="lx ed edm"><div class="cp-mini">
        <b class="cp-mini__h">Features by site</b>
        <div class="cp-mini__grid"><span></span>${cols.map(c => `<small>${c}</small>`).join('')}
          ${rows.map(([t, v]) => `<span>${t}</span>${v.map(x => `<i><i class="rc-tgl${x ? ' is-on' : ''}"><i></i></i></i>`).join('')}`).join('')}
        </div>
      </div></div>`;
    },
    // ClinicOS card on the Health page (12/14, user: the scaled ciRow looked too plain): the 8:02 am call, the slot ladder and the
    // front desk pin, drawn at real size like the Human Rights Stack card next to it. Same call and slots as ciRow.
    ciMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ci ci-mini">
        <div class="ed-card ci-mini__ask"><small>${I('phone', 12)}Call · 8:02 am</small><span>“Can I see Dr Lim this morning?”</span></div>
        <ol class="ed-card ci-ladder ci-mini__ladder"><li class="ci-mini__lh"><b>Finding a time</b></li>${[['Dr Lim 9:00', 'no', 'Taken'], ['Nearby: 9:30 · 10:15', 'ok', 'Offered'], ['Dr Patel 9:15', '', '']].map(([t, st, c], i) => `<li class="${st ? `is-${st}` : ''}"><span class="ci-ladder__n">${i + 1}</span><span><b>${t}</b></span>${c ? `<span class="${st === 'ok' ? 'ui-chip ui-chip--green' : 'ci-x'}">${c}</span>` : ''}</li>`).join('')}</ol>
        <span class="ci-mini__pin">${I('user-check', 12)}Front desk sees every booking</span>
      </div>`;
    },
    // EstatePulse card on the Real Estate page (12/14). v2 (user: too far from Plotara's quality, then too close to its layout):
    // the open home photo full bleed with a social ad checked before it goes out and a follow-up pin, as in Figma Tool=EstatePulse.
    // Checks and wording are from the page's 'Checked before anything goes out.' section.
    esMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx es esm">
        <img class="esm-photo" src="assets/crm/estatepulse-openhome.jpg" alt="">
        <div class="esm-card">
          <span class="esm-card__h">${I('shield-check', 14)}<span><b>Social ad · open home</b><small>Checked before it goes out</small></span></span>
          <ul>${[['Audience allowed', 'ok'], ['Agency named', 'ok'], ['Price below the guide range', 'held']].map(([t, k]) => `<li class="is-${k}"><i>${I(k === 'ok' ? 'check' : 'triangle-alert', 11)}</i>${t}</li>`).join('')}</ul>
          <span class="esm-card__held">Held for the agent</span>
        </div>
        <span class="esm-pin">${I('mail', 12)}Visitors followed up · consent on record</span>
      </div>`;
    },
    // Sports page AI CRM cards (12/14): one card and one pin each, like pfMini and spMini next to them. Names, amounts and slots
    // are the examples already on each edition page (scSponsor, scGuardian, gyRisk, krCourts).
    // Sports CRM: a training night with the message to a junior, the guardian copied in automatically (scGuardian)
    scMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx scm2">
        <img class="scm2-photo" src="assets/crm/sports-crm-place-training.jpg" alt="">
        <div class="scm2-msg">
          <div class="scm2-to"><small>To</small><span class="scm2-pill"><span class="ui-avatar ui-avatar--amber">LO</span>Leo, 13</span><span class="scm2-pill is-auto">${I('link', 11)}Ama Okafor, guardian</span></div>
          <p>Training moves to 5 pm on Thursday.</p>
        </div>
      </div>`;
    },
    // Well-being & Fitness: three days of classes with how full each is, and the waitlist place offered (gySched)
    gyMini: () => {
      const I = window.FI.icon;
      const wk = [['Tue', [['Spin', '6:00', 11, 22], ['Mobility', '12:15', 6, 16], ['Reformer', '6:00', 12, 12]]], ['Wed', [['HIIT', '6:00', 20, 20], ['Yoga', '9:30', 7, 18], ['Boxing', '7:00', 9, 16]]], ['Thu', [['Spin', '6:00', 15, 22], ['Mobility', '12:15', 8, 16], ['Reformer', '6:00', 12, 12]]]];
      return `
      <div class="lx ed edm"><div class="gy2">
        <div class="ed-card gy2-card">
          <div class="pf2-h">${I('calendar-check', 14)}<b>This week · Cobalt Reed Studio</b></div>
          <div class="gy2-week">${wk.map(([d, cs]) => `<div class="gy2-day"><small>${d}</small>${cs.map(([n, t, b, c]) => `<span class="gy2-cls${b >= c ? ' is-full' : ''}"><span><b>${n}</b><small>${t}</small></span><i style="--f:${Math.round(b / c * 100)}%"></i></span>`).join('')}</div>`).join('')}</div>
        </div>
        <span class="gy2-pin"><i>${I('check', 11)}</i>Thu Reformer full · place offered to Mia T.</span>
      </div></div>`;
    },
    // Kinetic: the courts with an open play game filling by level (krCourts)
    krMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx krm2">
        <img class="scm2-photo" src="assets/crm/kinetic-place-courts.jpg" alt="">
        <div class="krm2-card">
          <div class="krm2-h">${I('users', 14)}<span><b>Open play · Pickleball</b><small>6 pm · level 3.0 to 3.5</small></span></div>
          ${[['ML', 'blue', 'Mei L.', '3.2'], ['RR', 'amber', 'Ravi R.', '3.4'], ['TH', 'mint', 'Tom H.', '3.0']].map(([ini, av, n, lv]) => `<div class="krm2-row"><span class="ui-avatar ui-avatar--${av}">${ini}</span><b>${n}</b><small>${lv}</small></div>`).join('')}
          <div class="krm2-left">${I('user-plus', 13)}1 place left · 4 invites sent</div>
        </div>
      </div>`;
    },
    // Iceman card (12/15, user: upgrade the card drawing): the page's work-zone photo with the five roles on it (STOP/SLOW on),
    // and the role-switch check from the page's journey: five checks passed, the role starts, a person can stop it.
    icMini: () => {
      const I = window.FI.icon;
      const roles = [['octagon-x', 'STOP/SLOW', 1], ['traffic-cone', 'Cones'], ['package', 'Carrying'], ['snowflake', 'Ice'], ['truck', 'Vehicles']];
      return `
      <div class="lx ed edm"><div class="icm2">
        <img class="icm2-photo" src="assets/crm/iceman-1.jpg" alt="" decoding="async">
        <span class="icm2-roles">${roles.map(([ic, t, on]) => `<i class="${on ? 'is-on' : ''}" title="${t}">${I(ic, 12)}</i>`).join('')}</span>
        <div class="ed-card icm2-card">
          <small>Robot wants to</small>
          <b>Switch to STOP/SLOW</b>
          <small>Lane 2, end A</small>
          <span class="icm2-checks">${'<i></i>'.repeat(5)}<em>5 checks passed</em></span>
          <span class="icm2-foot"><span class="icm2-ok">${I('check', 12)}Role starts</span><span class="icm2-stop">${I('octagon-x', 12)}Stop</span></span>
        </div>
      </div></div>`;
    },
    // Sales and Marketing cards (12/14, user: too plain or cut off): one card and one pin, from each tool's own page scenes
    // Reception 24/7 v2 (12/15, user: S&M cards look alike): one night after closing on a dark-to-dawn band, from the page's
    // "While you are closed" feed: a call answered, an urgent call paged to the owner, a WhatsApp booking, then the morning digest.
    rcMini: () => {
      const I = window.FI.icon;
      const ev = [['9:12 pm', 'phone', 'Call answered', '', 10], ['9:35 pm', 'bell-ring', 'Urgent · owner paged', 'is-warn', 32], ['10:40 pm', 'message-circle', 'WhatsApp · booked Thu', 'is-ok', 58]];
      return `
      <div class="lx ed edm"><div class="rcm2">
        <span class="rcm2-h">${I('moon', 12)}Closed · the assistant answers</span>
        ${ev.map(([t, ic, txt, c, x], i) => `<span class="rcm2-ev ${c} ${i % 2 ? 'is-low' : ''}" style="--x:${x}"><i>${I(ic, 12)}</i><span><small>${t}</small>${txt}</span></span>`).join('')}
        <span class="rcm2-track">${ev.map(([, , , , x]) => `<i style="--x:${x}"></i>`).join('')}<i class="is-sun" style="--x:90">${I('sun', 12)}</i></span>
        <span class="rcm2-dig"><small>6:30 am</small>Morning digest</span>
      </div></div>`;
    },
    rcMiniV1: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="xm">
        <div class="ed-card xm-card">
          <div class="ed-h">${I('phone-call', 16)}<span><b>Incoming call · 7:42 pm</b><small>AI assistant</small></span><span class="ui-chip">After hours</span></div>
          <p class="xm-say">Can I book a cleaning this week?</p>
          <p class="xm-say is-ai">Thursday at 9:30 am is free. Shall I hold it for you?</p>
          <div class="xm-row"><span>${I('calendar-check', 12)} Thursday 9:30 am</span><span class="ui-chip ui-chip--green">Confirmed</span></div>
        </div>
        <span class="xm-pin">${I('message-circle', 12)}Phone, WhatsApp and email · one assistant</span>
      </div></div>`;
    },
    // Picker v2 (12/15, user: S&M cards look alike): the family photo (a child writing the list, a parent beside), the one checkout
    // split into one order per supplier (groceries, meals, household), and the parent's approval. From the page's journey and features.
    pkMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="pkm2">
        <div class="pkm2-photo"><img src="assets/tools/picker-families.jpg" alt="" decoding="async"><span class="pkm2-tag">${I('pen-line', 12)}Handwritten list read</span></div>
        <div class="pkm2-tree">
          <span class="pkm2-pay">${I('shopping-cart', 14)}One checkout</span>
          <div class="pkm2-orders">${[['apple', 'Groceries'], ['utensils', 'Meals'], ['house', 'Household']].map(([ic, t]) => `<span>${I(ic, 12)}<b>${t}</b><small>${I('truck', 12)}Own order</small></span>`).join('')}</div>
          <span class="pkm2-ok">${I('shield-check', 12)}Parent approved</span>
        </div>
      </div></div>`;
    },
    pkMiniV1: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="xm">
        <div class="ed-card xm-card">
          <div class="ed-h">${I('pen-line', 16)}<span><b>Your list</b><small>Drafted from your handwritten list</small></span></div>
          ${[['Milk, 2 L', '1'], ['Wholemeal bread', '1'], ['Bananas or plantains?', '']].map(([t, q]) => `<div class="xm-row"><span>${t}</span>${q ? `<b>× ${q}</b>` : '<span class="ui-chip ui-chip--orange">Check this</span>'}</div>`).join('')}
        </div>
        <span class="xm-pin">${I('shopping-cart', 12)}One checkout · 3 suppliers</span>
      </div></div>`;
    },
    // SoloPilot v2 (12/15, user: S&M cards look alike): "You touch each deal three times." A post SoloPilot drafted (the page's
    // kitchen before and after photo) tilted in front, right of the owner's phone (12/15, user) with the day's three taps: approve posts, take the booked call, send the quote.
    soMini: () => {
      const I = window.FI.icon;
      const taps = [['image', 'Posts', 'Approved', 'is-done'], ['calendar-check', 'Call · Chris W.', 'Thu 2 pm', 'is-done'], ['file-text', 'Quote · $11,780', 'Send', 'is-now']];
      return `
      <div class="lx ed edm"><div class="som2">
        <div class="som2-phone"><div class="som2-screen">
          <b class="som2-h">3 taps today</b>
          ${taps.map(([ic, t, v, c]) => `<span class="som2-tap ${c}">${I(ic, 12)}<span>${t}</span><em>${c === 'is-done' ? I('check', 12) : ''}${v}</em></span>`).join('')}
          <small class="som2-f">SoloPilot did the rest</small>
        </div></div>
        <div class="ed-card som2-post"><img src="assets/tools/solopilot-before-after.jpg" alt="" decoding="async">
          <b>Before and after: a kitchen in five days</b><small>${I('sparkles', 12)}Drafted in your voice</small></div>
      </div></div>`;
    },
    soMiniV1: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="xm">
        <div class="ed-card xm-card">
          <div class="ed-h">${I('file-text', 16)}<span><b>Quote · Chris W. kitchen</b><small>Drafted after the call</small></span></div>
          <div class="xm-row"><span>Kitchen renovation</span><b>$12,400</b></div>
          <div class="xm-row"><span>Discount 5%</span><b>-$620</b></div>
          <div class="xm-row xm-row--total"><span>Quote total</span><b>$11,780</b></div>
          <div class="xm-acts"><span class="rc-btn rc-btn--dark">Send</span><span class="rc-btn">Edit</span><span class="rc-btn">Hold</span></div>
        </div>
        <span class="xm-pin">${I('phone', 12)}Missed call 2:14 pm · text reply sent</span>
      </div></div>`;
    },
    // AI CRM v2 (12/15, user: S&M cards look alike): "One core, an edition for each industry." The core in the middle with the shared
    // rules, and the page's five sample editions (statement.editions) around it, plus the rest as one count. Spokes drawn in SVG.
    crmMini: () => {
      const I = window.FI.icon;
      const eds = [['building-2', 'Hospitality', 21, 13], ['stethoscope', 'Health', 79, 13], ['graduation-cap', 'Education', 88, 64], ['house', 'Real estate', 50, 88], ['truck', 'Logistics', 12, 64]];
      return `
      <div class="lx ed edm"><div class="crm2">
        <svg class="crm2-spokes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${eds.map(([, , x, y]) => `<line x1="50" y1="50" x2="${x}" y2="${y}"/>`).join('')}</svg>
        <span class="crm2-core">${I('layers', 16)}<b>AI CRM core</b><small>Approvals · AI cap · Audit log</small></span>
        ${eds.map(([ic, t, x, y]) => `<span class="crm2-ed" style="left:${x}%;top:${y}%">${I(ic, 12)}${t}</span>`).join('')}
        <span class="crm2-more">+14 more editions</span>
      </div></div>`;
    },
    crmMiniV1: () => {
      const I = window.FI.icon;
      const eds = [['building-2', 'Hospitality'], ['store', 'Retail'], ['stethoscope', 'Health'], ['graduation-cap', 'Education'], ['baby', 'Childcare'], ['house', 'Real estate']];
      return `
      <div class="lx ed edm"><div class="xm">
        <div class="ed-card xm-card">
          <div class="ed-h">${I('layers', 16)}<span><b>AI CRM core</b><small>Approvals · feature switches · AI cap · audit</small></span></div>
          <div class="xm-eds">${eds.map(([ic, t]) => `<span>${I(ic, 12)}${t}</span>`).join('')}<span class="is-more">+13 more</span></div>
        </div>
        <span class="xm-pin">${I('message-circle', 12)}Agents draft, people decide</span>
      </div></div>`;
    },
    // CloseBird v2 (12/15, user: S&M cards look alike): "Code, not the AI model, decides what can be sent." Three sends from the agent
    // cross the rules line and come out sent, blocked (quiet hours) or held for a person (past your price cap). From the page's statement and cbGate.
    cbMini: () => {
      const I = window.FI.icon;
      const sends = [['mail', 'Email · Nadia R.', 'check', 'Sent', 'is-ok'], ['phone', 'Call · 9:40 pm', 'ban', 'Blocked · quiet hours', 'is-no'], ['handshake', 'Offer · 20% off', 'hand', 'Held · past your cap', 'is-hold']];
      return `
      <div class="lx ed edm"><div class="cbm2">
        <span class="cbm2-rail"><b>${I('shield-check', 14)}Rules</b></span>
        ${sends.map(([ic, t, oic, o, c]) => `<div class="cbm2-row ${c}"><span class="cbm2-send">${I(ic, 12)}${t}</span><span class="cbm2-out">${I(oic, 12)}${o}</span></div>`).join('')}
        <small class="cbm2-f">Checked in code before every send</small>
      </div></div>`;
    },
    cbMiniV1: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="cb-mini">
        <span class="cb-mini__h"><span class="ui-avatar ui-avatar--amber">NR</span><b>Nadia Reyes</b><span class="cb-mini__ch">${['mail', 'message-circle', 'phone', 'at-sign'].map(ic => I(ic, 12)).join('')}</span></span>
        <span class="cb-mini__bub">Thursday at 10 works.</span>
        <span class="cb-mini__ok">${I('calendar-check', 12)}Meeting booked · Thu 10:00</span>
      </div></div>`;
    },
    /* ---------- PostHub (v4, 12/10): standalone desktop posting app, phb- prefix (ph- is taken by .ph-visual). One picture per feature,
       few words, drawn large. Video frames use one photo still (12/13; drawn shapes before). No platform names: versions are aspect-ratio frames. ---------- */
    // The clip (12/13): a still from a creator's video, cropped to each frame. r = CSS aspect ratio, e.g. '9 / 16'.
    // who: 'a' = coffee roaster (A version for every frame), 'b' = ceramics studio owner (Subtitles, Approve, industry card; matches the open day lines)
    phbFrame: (r, cls = '', who = 'b') => `<span class="phb-fr phb-fr--photo phb-fr--${who} ${cls}" style="aspect-ratio:${r}"><img src="assets/tools/posthub-clip-${who}.jpg" alt="" decoding="async"></span>`,
    // Before 12/13: a drawn video frame (sky, sun, ground and one adult silhouette), kept to switch back
    phbFrameDrawn: (r, cls = '') => `<span class="phb-fr ${cls}" style="aspect-ratio:${r}"><i class="phb-fr__sun"></i><i class="phb-fr__ground"></i><i class="phb-fr__who"></i></span>`,
    // The reel, cut for you: a 0:58 waveform with two silences and an "um" cut out, then the tighter 0:41 reel (48 bars x 1.21 s, 14 cut = 34 kept)
    phbCut: () => {
      const I = window.FI.icon;
      const N = 48, cuts = [[10, 6, 'Silence'], [25, 3, 'um'], [37, 5, 'Silence']];
      const cutOf = i => cuts.find(([a, n]) => i >= a && i < a + n), inCut = i => !!cutOf(i);
      const h = i => inCut(i) ? (cutOf(i)[2] === 'um' ? 34 : 6) : Math.round(28 + 62 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .53)));
      const bars = Array.from({ length: N }, (_, i) => `<i${inCut(i) ? ' class="is-cut"' : ''} style="--h:${h(i)}%"></i>`).join('');
      const kept = Array.from({ length: N }, (_, i) => i).filter(i => !inCut(i)).map(i => `<i style="--h:${h(i)}%"></i>`).join('');
      return `
      <div class="lx phb phb-cut">
        <div class="phb-cut__row">
          <span class="phb-time">0:58</span>
          <div class="phb-wave">${bars}${cuts.map(([a, n, t]) => `<span class="phb-wave__cut" style="--a:${(a / N * 100).toFixed(2)};--n:${(n / N * 100).toFixed(2)}"><b>${I('scissors', 12)}${t}</b></span>`).join('')}</div>
        </div>
        <span class="phb-down">${I('arrow-down', 20)}</span>
        <div class="phb-cut__row">
          <span class="phb-time is-now">0:41</span>
          <div class="phb-wave is-after" style="--w:${(34 / N * 100).toFixed(2)}">${kept}</div>
        </div>
      </div>`;
    },
    // A version for every frame: one landscape clip, four versions at equal height, each with its own caption lines
    phbFan: () => {
      const I = window.FI.icon, F = window.FS.SCENES.phbFrame;
      const v = [['9 / 16', '9:16'], ['4 / 5', '4:5'], ['1 / 1', '1:1'], ['16 / 9', '16:9']];
      return `
      <div class="lx phb phb-fan">
        <div class="phb-fan__src">${F('16 / 9', 'is-src', 'a')}<span class="phb-tag">${I('film', 12)}Your clip</span></div>
        <span class="phb-down">${I('arrow-down', 20)}</span>
        <div class="phb-fan__row">${v.map(([r, t]) => `
          <span class="phb-fan__v">${F(r, '', 'a')}<b>${t}</b><span class="phb-cap"><i></i><i></i></span></span>`).join('')}
        </div>
      </div>`;
    },
    // Subtitles: one landscape frame with English and Simplified Chinese lines on screen, and the language chips below (two picked = bilingual)
    phbSubs: () => {
      const I = window.FI.icon, F = window.FS.SCENES.phbFrame;
      const langs = [['English', 1], ['简体中文', 1], ['繁體中文', 0], ['日本語', 0], ['한국어', 0]];
      return `
      <div class="lx phb phb-subs">
        <div class="phb-subs__frame">${F('16 / 9', 'is-big')}
          <span class="phb-subs__lines"><span>Doors open at nine tomorrow.</span><span lang="zh-Hans">明天九点开门。</span></span>
        </div>
        <div class="phb-langs">${langs.map(([t, on]) => `<span class="phb-lang${on ? ' is-on' : ''}">${on ? I('check', 14) : ''}${t}</span>`).join('')}</div>
      </div>`;
    },
    // Say what you want: hold Ctrl + Space, speak, and the request becomes three edits
    phbVoice: () => {
      const I = window.FI.icon;
      const steps = [['scissors', '6 pauses cut'], ['ratio', '9:16'], ['image', 'Cover added']];
      return `
      <div class="lx phb phb-voice">
        <div class="phb-voice__keys"><kbd>Ctrl</kbd><span>+</span><kbd class="is-wide">Space</kbd><span class="phb-mic">${I('mic', 22)}</span></div>
        <span class="phb-said">${I('audio-waveform', 18)}<b>“Cut the pauses and make it vertical.”</b></span>
        <span class="phb-down">${I('arrow-down', 20)}</span>
        <div class="phb-voice__plan">${steps.map(([ic, t], i) => `${i ? `<span class="phb-voice__arr">${I('arrow-right', 16)}</span>` : ''}<span class="phb-step">${I(ic, 16)}${t}</span>`).join('')}</div>
      </div>`;
    },
    // Nothing posts until you say yes: the top post in the approval list, four versions (three direct, one assisted), a suggested time and a locked Post
    // 12/14 (Figma 587:398): larger photo (its own still, posthub-approve.jpg) with the four versions as a small strip under the title
    phbApprove: () => {
      const I = window.FI.icon, F = window.FS.SCENES.phbFrame;
      const v = [['9 / 16', '9:16', 'Direct'], ['4 / 5', '4:5', 'Direct'], ['16 / 9', '16:9', 'Direct'], ['1 / 1', '1:1', 'Assisted']];
      return `
      <div class="lx phb phb-ok">
        <div class="phb-ok__stack"><i></i><i></i>
          <div class="phb-card phb-ok__card">
            <div class="phb-ok__h"><span class="phb-fr phb-fr--photo is-thumb" style="aspect-ratio:9 / 16"><img src="assets/tools/posthub-approve.jpg" alt="" decoding="async"></span><span><b>Open day reel</b><span class="phb-sug">${I('calendar-clock', 14)}Thu 6:30 pm · Suggested</span>
              <span class="phb-ok__dest">${v.map(([r, t, k]) => `<span class="phb-dest${k === 'Assisted' ? ' is-as' : ''}"><span class="phb-dest__fr" style="aspect-ratio:${r}"></span><b>${t}</b><small>${k === 'Assisted' ? I('external-link', 11) : ''}${k}</small></span>`).join('')}</span></span></div>
            <div class="phb-ok__foot"><span class="phb-post">${I('lock', 15)}Post</span><span class="phb-yes">${I('check', 15)}Yes</span></div>
          </div>
        </div>
      </div>`;
    },
    // Industry card v2 (12/15, user: the three frames read vaguely): PostHub is a desktop app, so one app window on your computer:
    // the vertical cut with bilingual subtitles, a spoken edit, the pauses cut, one version per frame, and Post waiting for your yes.
    phbMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="phm2">
        <div class="phm2-bar"><i></i><i></i><i></i><span>PostHub</span></div>
        <div class="phm2-body">
          <span class="phm2-prev"><img src="assets/tools/posthub-post-9x16.jpg" alt="" decoding="async"><span class="phb-mini__sub"><span>Doors open at nine.</span><span lang="zh-Hans">九点开门。</span></span></span>
          <div class="phm2-side">
            <span class="phm2-say">${I('mic', 12)}“Cut pauses, add subtitles”</span>
            <span class="phm2-cut"><span class="phm2-tl">${[18, 9, 22, 7, 16, 12].map(w => `<i style="flex:${w}"></i>`).join('<b></b>')}</span><small>${I('scissors', 12)}6 pauses cut</small></span>
            <span class="phm2-fr">${['9 / 16', '1 / 1', '16 / 9'].map(r => `<span><i style="aspect-ratio:${r}"><img src="assets/tools/posthub-post-${r.replace(/ /g, '').replace('/', 'x')}.jpg" alt="" decoding="async"></i>${r.replace(/ /g, '').replace('/', ':')}</span>`).join('')}</span>
            <span class="phm2-go"><span class="phm2-post">${I('lock', 12)}Post</span><span class="phm2-yes">${I('check', 12)}Approve</span></span>
          </div>
        </div>
      </div></div>`;
    },
    // Before 12/15: a vertical frame with bilingual subtitles between a 4:5 and a 16:9 version, waiting for a yes
    phbMiniV1: () => {
      const I = window.FI.icon, F = window.FS.SCENES.phbFrame;
      return `
      <div class="lx ed edm"><div class="phb-mini">
        <div class="phb-mini__row">${F('4 / 5', 'is-side')}<span class="phb-mini__main">${F('9 / 16')}<span class="phb-mini__sub"><span>Doors open at nine.</span><span lang="zh-Hans">九点开门。</span></span></span>${F('16 / 9', 'is-side')}</div>
        <span class="phb-mini__ok">${I('lock', 12)}Posts after you approve</span>
      </div></div>`;
    },
    /* ---------- Pulse Ledger (v4, 12/10): cloud accounting with a CRM, pld- prefix (pl- is Plotara). One picture per feature, few words,
       drawn large. Companies, people and amounts are invented; Australian examples in A$, Malaysian ones in RM. No bank, payment or
       accounting service shown by name; government schemes only as what the product is designed to support. ---------- */
    // Reconcile with a reason: one bank line, the invoice an agent matched it to, the confidence and the reason, waiting for a person
    pldMatch: () => {
      const I = window.FI.icon;
      return `
      <div class="lx pld pld-match">
        <div class="pld-match__pair">
          <div class="pld-card pld-line">
            <span class="pld-tag">${I('landmark', 14)}Bank line · 3 Aug</span>
            <b class="pld-amt is-in">+A$1,650.00</b>
            <small>BRIGHTLINE STUDIO INV1038</small>
          </div>
          <span class="pld-link"><span class="pld-ring" style="--p:94"><b>94%</b></span></span>
          <div class="pld-card pld-inv">
            <span class="pld-tag">${I('file-text', 14)}Invoice INV-1038</span>
            <b class="pld-amt">A$1,650.00</b>
            <small>Brightline Studio · due 1 Aug</small>
          </div>
        </div>
        <div class="pld-why">
          <span class="pld-dot">${I('sparkles', 16)}</span>
          <p>Same amount, and the reference names INV-1038.</p>
          <span class="pld-acts"><em>Change</em><em class="is-go">${I('check', 14)}Approve</em></span>
        </div>
      </div>`;
    },
    // Tax returns ready for sign-off: an Australian GST return prepared from the books (10% of A$12,000 = A$1,200; 1,200 - 450 = 750), Lodge locked until a person signs off
    pldReturn: () => {
      const I = window.FI.icon;
      return `
      <div class="lx pld pld-ret">
        <div class="pld-card pld-ret__card">
          <div class="pld-ret__h"><span><b>BAS · July</b><small>Harbour Creative</small></span><span class="pld-flag">AU</span></div>
          <ul class="pld-ret__rows">
            <li><span>Sales</span><b>A$12,000</b></li>
            <li><span>GST on sales</span><b>A$1,200</b></li>
            <li><span>GST on purchases</span><b>- A$450</b></li>
          </ul>
          <div class="pld-ret__net"><span>GST to pay</span><b>A$750</b></div>
          <div class="pld-ret__foot">
            <span class="pld-wait">${I('clock', 14)}Waiting for sign-off</span>
            <span class="pld-lodge">${I('lock', 14)}Lodge</span>
          </div>
        </div>
        <span class="pld-chip">${I('book-open-check', 14)}Prepared from the posted books</span>
      </div>`;
    },
    // E-invoices with their status: a Malaysian invoice (RM 2,000.00 + RM 160.00 service tax = RM 2,160.00) stamped Validated, with its status track
    pldEinvoice: () => {
      const I = window.FI.icon;
      const steps = [['Approved', 'by Aiman'], ['Submitted', '3 Aug, 10:12'], ['Validated', '3 Aug, 10:13']];
      return `
      <div class="lx pld pld-ein">
        <div class="pld-card pld-paper">
          <div class="pld-paper__h"><b>Invoice INV-2207</b><span class="pld-flag">MY</span></div>
          <small>Sinar Kopi Sdn Bhd</small>
          <ul class="pld-ret__rows">
            <li><span>Design services</span><b>RM 2,000.00</b></li>
            <li><span>Service tax</span><b>RM 160.00</b></li>
          </ul>
          <div class="pld-ret__net"><span>Total</span><b>RM 2,160.00</b></div>
          <span class="pld-stamp">${I('badge-check', 18)}Validated</span>
        </div>
        <div class="pld-track">
          <span class="pld-track__h">${I('send', 14)}MyInvois e-invoice</span>
          <ol>${steps.map(([t, d]) => `<li><span class="pld-track__dot">${I('check', 12)}</span><span><b>${t}</b><small>${d}</small></span></li>`).join('')}</ol>
        </div>
      </div>`;
    },
    // Every client company at a glance: a practice console with four client companies and where each close stands
    pldPractice: () => {
      const I = window.FI.icon;
      const rows = [['Harbour Creative', 'AU', 'BAS 21 Aug', 0, 0, 'ok', 'Closed'], ['Sinar Kopi', 'MY', 'SST 31 Aug', 12, 3, 'run', 'In progress'], ['Brightline Studio', 'AU', 'BAS 21 Aug', 4, 0, 'rev', 'To review'], ['Tanjung Supplies', 'MY', 'Pay run 28 Aug', 0, 1, 'run', 'In progress']];
      return `
      <div class="lx pld pld-prac">
        <div class="pld-card pld-prac__card">
          <div class="pld-prac__h"><span class="pld-dot">${I('building-2', 16)}</span><b>Your clients · July close</b></div>
          <div class="pld-prac__grid">
            <span class="pld-prac__th">Client</span><span class="pld-prac__th">To reconcile</span><span class="pld-prac__th">Missing receipts</span><span class="pld-prac__th">Close</span>
            ${rows.map(([n, c, nx, r, m, k, st]) => `
            <span class="pld-prac__who"><b>${n}<span class="pld-flag">${c}</span></b><small>Next: ${nx}</small></span>
            <span class="pld-num${r ? ' is-on' : ''}">${r}</span>
            <span class="pld-num${m ? ' is-on' : ''}">${m}</span>
            <span class="pld-prac__st"><span class="pld-st is-${k}">${k === 'ok' ? I('check', 12) : ''}${st}</span></span>`).join('')}
          </div>
        </div>
      </div>`;
    },
    // Clients and books on one record: one contact with the pipeline stage and two unpaid invoices (1,320 + 880 = 2,200); the reminder chip was removed 12/14 (Figma 660:67429)
    pldContact: () => {
      const I = window.FI.icon;
      const stages = [['Lead', 'done'], ['Quote', 'done'], ['Won', 'now']];
      return `
      <div class="lx pld pld-con">
        <div class="pld-card pld-con__card">
          <div class="pld-con__h"><span class="ui-avatar ui-avatar--amber">DR</span><span><b>Daniel Reyes</b><small>Reyes Plumbing</small></span></div>
          <ol class="pld-stages">${stages.map(([t, k]) => `<li class="is-${k}">${k === 'done' ? I('check', 12) : ''}${t}</li>`).join('')}</ol>
          <div class="pld-con__sec"><span>Unpaid invoices</span><b>A$2,200</b></div>
          <ul class="pld-con__invs">
            <li><span>INV-1042</span><b>A$1,320</b><em class="is-late">5 days overdue</em></li>
            <li><span>INV-1051</span><b>A$880</b><em>Due 12 Aug</em></li>
          </ul>
        </div>
      </div>`;
    },
    // Industry card (Sales and Marketing): a bank line matched to an invoice, 94%, waiting for approval
    pldMini: () => {
      const I = window.FI.icon;
      return `
      <div class="lx ed edm"><div class="pld-mini">
        <div class="pld-mini__row">
          <span class="pld-mini__c"><small>${I('landmark', 12)}Bank line</small><b>+A$1,650.00</b></span>
          <span class="pld-mini__pct">94%</span>
          <span class="pld-mini__c"><small>${I('file-text', 12)}INV-1038</small><b>A$1,650.00</b></span>
        </div>
        <span class="pld-mini__ok">${I('user-check', 12)}Posted after a person approves</span>
      </div></div>`;
    }
  };

  return { SCENES, SPARK, CHECK };
})();
