/* Mobile behaviour (12/01), Figma 390 section 17455:27566. Only acts below 1024 on pages marked .m-ok. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const isM = () => document.documentElement.classList.contains('is-m');

  /* Menu button opens a sheet under the nav with the links and Log in */
  const btn = $('#mMenuBtn'), menu = $('#mMenu'), nav = $('#nav');
  if (btn && menu) {
    const set = open => {
      nav.classList.toggle('m-open', open);
      btn.setAttribute('aria-expanded', open);
    };
    btn.addEventListener('click', () => set(!nav.classList.contains('m-open')));
    $$('a', menu).forEach(a => a.addEventListener('click', () => set(false)));
  }

  /* Fixed CTA bar (Synthesia keeps one at the bottom): same label and link as the final CTA, shown between the hero and the final CTA */
  const finalBtn = $('.cta-btn'), hero = $('.hero'), endZone = $('.cta') || $('.footer');
  if (finalBtn && hero && !$('.pricing-page')) {
    const bar = document.createElement('div');
    bar.className = 'm-cta';
    bar.innerHTML = `<a class="btn" href="${finalBtn.getAttribute('href')}">${finalBtn.textContent.trim()}</a>`;
    document.body.appendChild(bar);
    const upd = () => {
      const on = isM() && hero.getBoundingClientRect().bottom < 0 && (!endZone || endZone.getBoundingClientRect().top > innerHeight - 40);
      bar.classList.toggle('on', on);
      document.documentElement.classList.toggle('m-cta-on', on);
    };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); addEventListener('load', () => {
      bar.querySelector('a').textContent = finalBtn.textContent.trim(); bar.querySelector('a').href = finalBtn.href; upd();
    });
    upd();
  }

  /* Pricing page compare table: one plan at a time on phones, picked with a switcher above the table (12/02) */
  const ctable = $('.ctable');
  if (ctable) {
    const names = $$('.crow.chead > div', ctable).slice(1).map(d => (d.querySelector('b') || d).textContent.trim());
    const sw = document.createElement('div');
    sw.className = 'm-plan-switch';
    sw.setAttribute('role', 'tablist');
    sw.innerHTML = names.map((n, i) => `<button type="button" role="tab" data-col="${i + 2}">${n}</button>`).join('');
    ctable.before(sw);
    const pick = col => {
      ctable.dataset.col = col;
      $$('button', sw).forEach(b => { const on = b.dataset.col === String(col); b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    };
    sw.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b.dataset.col); });
    pick(4);
  }

  /* Home pricing: cards scroll sideways, Standard starts in the middle, DS Page Indicator (Count=4) below */
  const plans = $('#plans');
  if (!plans || $('.pricing-page')) return;
  const cards = $$('.plan', plans);
  const dots = document.createElement('div');
  dots.className = 'm-dots';
  dots.innerHTML = cards.map(() => '<i></i>').join('');
  plans.after(dots);
  const dotEls = $$('i', dots);
  const current = () => {
    const mid = plans.scrollLeft + plans.clientWidth / 2;
    let best = 0, d = Infinity;
    cards.forEach((c, i) => { const x = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (x < d) { d = x; best = i; } });
    return best;
  };
  const paint = () => { const k = current(); dotEls.forEach((el, i) => el.classList.toggle('on', i === k)); };
  const centre = i => { const c = cards[i]; plans.scrollLeft = c.offsetLeft + c.offsetWidth / 2 - plans.clientWidth / 2; };
  dotEls.forEach((el, i) => el.addEventListener('click', () => plans.scrollTo({ left: cards[i].offsetLeft + cards[i].offsetWidth / 2 - plans.clientWidth / 2, behavior: 'smooth' })));
  plans.addEventListener('scroll', paint, { passive: true });
  /* The toggle thumb is sized for desktop buttons; match it to the smaller mobile Monthly button */
  const fitThumb = () => {
    const on = $('#toggle button.on'), thumb = $('#toggle .thumb');
    if (on && thumb) { thumb.style.width = on.offsetWidth + 'px'; thumb.style.transform = `translateX(${on.offsetLeft - 4}px)`; }
  };
  const init = () => { if (!isM()) return; fitThumb(); centre(cards.findIndex(c => c.classList.contains('best'))); paint(); };
  requestAnimationFrame(() => requestAnimationFrame(init));
  addEventListener('load', init);
})();
