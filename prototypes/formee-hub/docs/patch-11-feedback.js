// 2026-11-28 user feedback: real screens, doc prices for Plotara / Primeform / Lumina, fewer "AI suggests, people decide" lines,
// SCEI-HE named on LMS and SMS. Replaced values are archived by patch-data.js.
const setAI = (p, title) => { (p.archived = p.archived || []).push({ date: '2026-11-28', reason: 'Fewer "people decide" titles (user 11/28)', 'page.ai.title': p.page.ai.title }); p.page.ai.title = title; };
const setSt = (p, title, text) => { (p.archived = p.archived || []).push({ date: '2026-11-28', reason: 'Fewer "people decide" titles (user 11/28)', 'page.statement': JSON.parse(JSON.stringify(p.page.statement)) }); p.page.statement.title = title; if (text !== undefined) p.page.statement.text = text; };
const keep = (p, key, val, reason) => { (p.archived = p.archived || []).push({ date: '2026-11-28', reason, [key]: JSON.parse(JSON.stringify(val)) }); };
const vis = (p, i, v) => { keep(p, `page.features.${i}.visual`, p.page.features[i].visual, 'Real product screen (user 11/28)'); p.page.features[i].visual = v; };

module.exports = {
  date: '2026-11-28',
  reason: 'User feedback 11/28',
  products: {
    bigbrother: { heroShot: 'assets/shots/bigbrother-overview.png' },
    'lumina-for-kids': { heroShot: 'assets/shots/lumina-home.png' },
  },
  edit: {
    // ---- real screens from the product builds (BigBrother dashboard docs, Lumina phase 5-8 captures)
    bigbrother(p) {
      vis(p, 0, 'shot:assets/shots/bigbrother-incidents.png');
      vis(p, 1, 'shot:assets/shots/bigbrother-timeline.png');
      vis(p, 2, 'shot:assets/shots/bigbrother-features.png');
      vis(p, 3, 'shot:assets/shots/bigbrother-watchlist.png');
      setAI(p, 'Detection that runs on site.');
    },
    'lumina-for-kids'(p) {
      vis(p, 1, 'shot:assets/shots/lumina-ask.png');
      vis(p, 2, 'shot:assets/shots/lumina-reader.png');
      vis(p, 3, 'shot:assets/shots/lumina-class-progress.png');
      [1, 2, 3].forEach(i => { p.page.features[i].fit = true; }); // app screens shown whole
      // prices: Lumina pitch deck p.16 / benchmark 6.3 (suggested, USD, billed yearly)
      p.page.plans = {
        sub: 'Plans for families, teachers and schools, billed once a year.',
        foot: 'Prices in US dollars per year, before tax. Suggested prices, pending Formee confirmation.',
        items: [
          { name: 'Family', lead: 'For parents with up to five children at home.', price: '$129', unit: '/year', note: 'Or $59 a year for one child.', rec: true, checks: ['Up to five child profiles', 'Parent dashboard and controls', 'Read-aloud and library'] },
          { name: 'Teacher', lead: 'For one teacher and their class.', price: 'Free', note: 'Teacher Pro is $79 a year.', ctaLabel: 'Start free', checks: ['Class code sign-in for students', 'Tasks and class progress', 'Pro adds reports and more classes'] },
          { name: 'School', lead: 'For schools with several classes.', price: '$2,990', unit: '/year', note: 'For 10 teachers. Larger plans on request.', cta: 'contact', checks: ['About 30 students per teacher', 'School-wide reports', 'Help with set-up'] },
        ],
      };
      const f = p.page.faq; if (!f.some(x => /cost|priced/i.test(x[0]))) f.push(['How much does Lumina cost?', 'Families pay $129 a year for up to five children, or $59 for one child. Teachers start free, and schools are priced by the number of teachers.']);
    },
    plotara(p) {
      // prices: Plotara Customer Manual and Full System Document v2 (consumer, agent and trades prices marked LOCKED)
      p.page.plans = {
        sub: 'Home owners and buyers subscribe. Agents and trades pay for their own seats.',
        foot: 'Prices in US dollars before tax, shown in local currency at checkout.',
        items: [
          { name: 'Owners and buyers', lead: 'For buyers, owners and investors.', price: '$15', unit: '/month', note: 'Or $150 a year. 30-day free trial.', rec: true, checks: ['Property files for every home you track', 'Value and cost estimates', 'Portfolio and equity view'] },
          { name: 'Agent Professional', lead: 'For agents working with Plotara buyers.', price: '$149', unit: '/month per seat', note: 'Or $1,490 a year. Agency seat prices on request.', cta: 'contact', checks: ['Buyer leads from Plotara', 'Listing and client tools', 'Team seats for agencies'] },
          { name: 'Trades', lead: 'For builders and trades quoting on jobs.', price: '$500', unit: '/year', note: 'Priority listing is $1,000 a year. A fee applies to jobs won.', cta: 'contact', checks: ['Quote requests from owners', 'Profile and reviews', 'Priority listing option'] },
        ],
      };
      const f = p.page.faq; if (!f.some(x => /cost|priced/i.test(x[0]))) f.push(['How much does Plotara cost?', 'Owners and buyers pay $15 a month or $150 a year after a 30-day free trial. Agents and trades have their own plans.']);
    },
    primeform(p) {
      // prices: Primeform code docs/PRICING.md, price book 2026-12 (annual = 10 x monthly)
      const a = m => +(m * 10 / 12).toFixed(2);
      p.page.plans = {
        toggle: true,
        sub: 'One subscription per club or academy, sized by how many teams and athletes you run.',
        foot: 'Prices in US dollars per month, before tax. Annual billing is two months free.',
        items: [
          { name: 'Grassroots', lead: 'For a small community club.', m: 29, a: a(29), checks: ['Athlete records and availability', 'Session plans', 'Family messages'] },
          { name: 'Club', lead: 'For clubs with several teams.', m: 79, a: a(79), rec: true, checks: ['Everything in Grassroots', 'Squad selection', 'Training load and wellbeing'] },
          { name: 'Pro / Academy', lead: 'For academies and pathway programmes.', m: 199, a: a(199), checks: ['Everything in Club', 'Video review', 'Youth load caps across teams'] },
          { name: 'Elite / League', lead: 'For leagues and elite programmes.', m: 999, a: a(999), cta: 'contact', checks: ['Everything in Pro', 'Many academies in one league', 'Priority support'] },
        ],
      };
      const fq = p.page.faq.find(x => /final call/.test(x[0]));
      if (fq) { keep(p, 'page.faq.finalCall', fq, 'Fewer "people decide" lines (user 11/28)'); fq[1] = 'The coach and qualified staff. Primeform shows the reasons behind each suggestion, so they can check it.'; }
      const pq = p.page.faq.find(x => /priced/i.test(x[0]));
      if (pq) pq[1] = 'Clubs choose one of four plans, from Grassroots at $29 a month to Elite / League at $999 a month.';
      setAI(p, 'Insights a coach can check.');
    },
    // ---- fewer "AI suggests, people decide" lines
    lms(p) {
      setAI(p, 'Drafts that save staff hours.');
      keep(p, 'page.principles.title', p.page.principles.title, 'Fewer "people decide" titles (user 11/28)');
      p.page.principles.title = 'Where staff sign off.';
      keep(p, 'highlights.0', p.highlights[0], 'Fewer "people decide" lines (user 11/28)');
      p.highlights[0] = ['AI drafting', 'Content, marking and letters start as drafts that staff review.', 'circle-check'];
      keep(p, 'desc', p.desc, 'Fewer "people decide" lines (user 11/28)');
      p.desc = 'A learning management system for higher education that brings unit content, assessments, marking, student support and quality evidence together, with AI drafts for staff to review.';
      p.page.builtWith = 'Built with Southern Cross Institute of Higher Education (SCEI-HE), part of the Formee group.';
    },
    sms(p) { p.page.builtWith = 'Built with Southern Cross Institute of Higher Education (SCEI-HE), part of the Formee group.'; },
    aegis(p) {
      setAI(p, 'What the AI picks up on patrol.');
      setSt(p, 'A guard service watched around the clock.');
      keep(p, 'highlights.1', p.highlights[1], 'Fewer "people decide" lines (user 11/28)');
      p.highlights[1] = ['24/7 operations team', 'Trained operators check every alert before anyone acts.', 'headset'];
    },
    'ai-human-rights-stack'(p) {
      setSt(p, 'Four protections, always on.', 'Consent, privacy, oversight and an audit trail are locked on and can never be switched off.');
      keep(p, 'highlights.2', p.highlights[2], 'Fewer "people decide" lines (user 11/28)');
      p.highlights[2] = ['A stop button for everyone', 'Staff confirm, change or reject every suggestion, and anyone can pause the AI.', 'shield-check'];
      keep(p, 'page.features.2.title', p.page.features[2].title, 'Fewer "people decide" lines (user 11/28)');
      p.page.features[2].title = 'Every suggestion reviewed';
    },
    sportsman(p) { setSt(p, 'Six zones, one view of every player.'); },
    'security-watchdog'(p) { setSt(p, 'Every agent action, checked and on the record.'); },
  },
};
