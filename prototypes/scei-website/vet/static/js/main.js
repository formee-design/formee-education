/* SCEI.edu.au redesign prototype — main.js
   Part 1 is the dev site's main.js (mega menu + mobile drawer), unchanged
   apart from the drawer focus. Part 2 adds the prototype interactions. */

(function () {
  "use strict";

  // Mega menus: click/tap toggles (never hover-only), Esc closes, outside click closes.
  var triggers = document.querySelectorAll("[data-mega-trigger]");

  function closeAllMega(except) {
    triggers.forEach(function (btn) {
      if (btn !== except) {
        btn.setAttribute("aria-expanded", "false");
        var m = btn.parentElement.querySelector(".mega");
        if (m) m.classList.remove("open");
      }
    });
  }

  triggers.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var menu = btn.parentElement.querySelector(".mega");
      var isOpen = btn.getAttribute("aria-expanded") === "true";
      closeAllMega(btn);
      btn.setAttribute("aria-expanded", String(!isOpen));
      if (menu) menu.classList.toggle("open", !isOpen);
    });
  });

  document.addEventListener("click", function () { closeAllMega(null); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeAllMega(null); closeDrawer(); }
  });
  document.querySelectorAll(".mega").forEach(function (menu) {
    // A click on the dimmed page below the panel (the panel's ::after) closes it.
    menu.addEventListener("click", function (e) {
      e.stopPropagation();
      if (e.target === menu) closeAllMega(null);
    });
  });

  // Mobile drawer
  var drawer = document.querySelector("[data-drawer]");
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add("open");
    document.body.style.overflow = "hidden";
    var panelBtn = drawer.querySelector(".drawer-panel [data-drawer-close]");
    if (panelBtn) panelBtn.focus();
  }

  function closeDrawer() {
    if (!drawer || !drawer.classList.contains("open")) return;
    drawer.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll("[data-drawer-open]").forEach(function (btn) { btn.addEventListener("click", openDrawer); });
  document.querySelectorAll("[data-drawer-close]").forEach(function (btn) { btn.addEventListener("click", closeDrawer); });
})();

/* ---------- Part 2: prototype interactions ---------- */
(function () {
  "use strict";

  // Drawer: Courses starts open on mobile only (Figma 1024 panel starts closed).
  var firstDrawerSection = document.querySelector(".drawer-body details[open]");
  if (firstDrawerSection && window.matchMedia("(min-width: 768px)").matches) firstDrawerSection.open = false;

  // Drawer: only one section open at a time (Figma: Mobile / Menu open).
  document.querySelectorAll(".drawer-body details").forEach(function (d, _, all) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      all.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  // Hero course search selects (Figma: Select / Study area, Dropdown / Study area).
  var selects = document.querySelectorAll("[data-select]");
  function closeSelects(except) {
    selects.forEach(function (s) {
      if (s === except) return;
      s.removeAttribute("data-open");
      s.querySelector("button").setAttribute("aria-expanded", "false");
    });
  }
  selects.forEach(function (s) {
    var trigger = s.querySelector("button");
    var label = s.querySelector("[data-select-label]");
    var input = s.querySelector("input[type=hidden]");
    var placeholder = label.textContent;
    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = s.hasAttribute("data-open");
      closeSelects(s);
      s.toggleAttribute("data-open", !open);
      trigger.setAttribute("aria-expanded", String(!open));
    });
    s.querySelectorAll("[role=option]").forEach(function (opt) {
      opt.addEventListener("click", function (e) {
        e.stopPropagation();
        s.querySelectorAll("[role=option]").forEach(function (o) { o.setAttribute("aria-selected", "false"); });
        opt.setAttribute("aria-selected", "true");
        input.value = opt.dataset.value;
        label.textContent = opt.dataset.value ? opt.textContent : placeholder;
        s.classList.toggle("has-value", !!opt.dataset.value);
        closeSelects(null);
        trigger.focus();
      });
    });
  });
  document.addEventListener("click", function () { closeSelects(null); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSelects(null); });

  // Footer: link columns are open on desktop, accordions on mobile (Figma: Footer / Mobile).
  var mq = window.matchMedia("(max-width: 767px)");
  function syncFooter() {
    document.querySelectorAll("[data-footer-col]").forEach(function (d) { d.open = !mq.matches; });
  }
  syncFooter();
  mq.addEventListener("change", syncFooter);
})();

/* ---------- Part 3: course page (Figma: Course v2 · Tab / *, Section open / *) ---------- */
(function () {
  "use strict";
  var mq = window.matchMedia("(max-width: 767px)");

  // Tabs on desktop, accordion on mobile. Same sections, one "is-active" state.
  var sections = document.querySelectorAll(".course-section");
  function show(id, fromToggle) {
    sections.forEach(function (s) {
      var on = s.id === id && !(fromToggle && mq.matches && s.classList.contains("is-active"));
      s.classList.toggle("is-active", on);
      var t = s.querySelector(".course-section-toggle");
      if (t) t.setAttribute("aria-expanded", String(on));
    });
    document.querySelectorAll(".course-tab").forEach(function (tab) {
      var on = tab.dataset.courseTab === id;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", String(on));
    });
  }
  document.querySelectorAll("[data-course-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () { show(btn.dataset.courseTab, btn.classList.contains("course-section-toggle")); });
  });
  document.querySelectorAll("[data-course-tab-link]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var id = a.dataset.courseTabLink;
      show(id, false);
      var target = mq.matches ? document.getElementById(id) : document.querySelector(".course-tabs");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  mq.addEventListener("change", function () {
    if (!mq.matches && !document.querySelector(".course-section.is-active") && sections.length) show(sections[0].id, false);
  });

  // Student type toggle. Both versions are rendered; html[data-audience-current] picks one.
  // Same hook and API as the dev site (POST /api/audience), but no reload: the swap is instant.
  var root = document.documentElement;
  function setAudience(a) {
    root.setAttribute("data-audience-current", a);
    document.querySelectorAll(".audience-btn").forEach(function (b) {
      var on = b.dataset.audience === a;
      b.classList.toggle("is-active", on);
      if (on) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
  }
  document.querySelectorAll(".audience-btn[data-audience]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      var a = b.dataset.audience;
      setAudience(a);
      fetch("/api/audience", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ audience: a }) })
        .catch(function () { /* static preview has no API */ });
    });
  });
  var q = new URLSearchParams(location.search).get("audience");
  if (q === "international" || q === "domestic") setAudience(q);

  // Fee tables: one campus at a time on mobile (Figma: Section open / Fees · 390).
  document.querySelectorAll(".fee-group").forEach(function (g) {
    g.querySelectorAll("[data-fee-switch]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        g.querySelectorAll("[data-fee-switch]").forEach(function (c) { c.classList.toggle("is-active", c === chip); c.setAttribute("aria-pressed", String(c === chip)); });
        g.querySelectorAll("[data-fee-block]").forEach(function (b) { b.classList.toggle("is-active", b.dataset.feeBlock === chip.dataset.feeSwitch); });
      });
    });
  });

  // Intake dates: year + term chips pick one table (data from live /Intakes-enrolment).
  function syncIntakes(scope) {
    if (!scope) return;
    var y = scope.querySelector('[data-chip-group="year"] .is-active');
    var t = scope.querySelector('[data-chip-group="term"] .is-active');
    if (!y || !t) return;
    var key = y.dataset.value + "|" + t.dataset.value;
    scope.querySelectorAll("[data-intake]").forEach(function (p) { p.classList.toggle("is-active", p.dataset.intake === key); });
  }

  // Student Experience video: plays the live file (/assets/videos/Nursing.mp4) in place.
  document.querySelectorAll("[data-video-src]").forEach(function (card) {
    var btn = card.querySelector(".video-play");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var v = document.createElement("video");
      var img = card.querySelector("img"); if (img) v.poster = img.src;
      v.src = card.dataset.videoSrc; v.controls = true; v.autoplay = true; v.playsInline = true;
      v.setAttribute("aria-label", btn.getAttribute("aria-label"));
      card.innerHTML = ""; card.appendChild(v); v.play().catch(function () {});
    });
  });

  // Year / term chips: single select.
  document.querySelectorAll("[data-chip-group]").forEach(function (g) {
    g.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        g.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("is-active", c === chip); c.setAttribute("aria-pressed", String(c === chip)); });
        syncIntakes(g.closest(".course-section-body"));
      });
    });
  });

  // Shortlist: dev API (POST /api/shortlist, DELETE /api/shortlist/<slug>). Without the API
  // (static preview) the button still flips so the state can be reviewed.
  function paintShortlist(slug, on) {
    document.querySelectorAll('[data-shortlist="' + slug + '"]').forEach(function (btn) {
      btn.classList.toggle("is-saved", on);
      btn.setAttribute("aria-pressed", String(on));
      var label = btn.querySelector("[data-shortlist-label]");
      if (label) label.textContent = on ? "Saved to shortlist" : "Add to shortlist";
    });
  }
  document.querySelectorAll("[data-shortlist]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var slug = btn.getAttribute("data-shortlist");
      var saved = btn.getAttribute("aria-pressed") === "true";
      btn.disabled = true;
      fetch(saved ? "/api/shortlist/" + encodeURIComponent(slug) : "/api/shortlist", {
        method: saved ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json" },
        body: saved ? null : JSON.stringify({ course_slug: slug }),
      })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (data) { paintShortlist(slug, !!(data && data.items && data.items.indexOf(slug) !== -1)); })
        .catch(function () { paintShortlist(slug, !saved); })
        .finally(function () { btn.disabled = false; });
    });
  });

  // Sort selects submit on change (dev hook).
  document.querySelectorAll("[data-autosubmit]").forEach(function (select) {
    select.addEventListener("change", function () { if (select.form) select.form.submit(); });
  });

  // Testimonial carousel dots on mobile.
  document.querySelectorAll("[data-carousel]").forEach(function (track) {
    var dots = track.parentElement.querySelectorAll(".carousel-dots span");
    track.addEventListener("scroll", function () {
      var cards = track.children, i = 0, best = Infinity;
      for (var k = 0; k < cards.length; k++) {
        var d = Math.abs(cards[k].offsetLeft - track.offsetLeft - track.scrollLeft - 20);
        if (d < best) { best = d; i = k; }
      }
      dots.forEach(function (dot, k) { dot.classList.toggle("is-active", k === i); });
    }, { passive: true });
  });
})();

/* =====================================================================
   Pages: International, About, Team, Organisational Structure, Campuses
   ===================================================================== */
/* International, About and Campus pages */
(function () {
  "use strict";

  // About sub-nav: on narrow screens it scrolls sideways; open with the current tab in view (Note / Organisational Structure · 390).
  document.querySelectorAll("[data-about-subnav]").forEach(function (nav) {
    var scroller = nav.querySelector(".container");
    var current = nav.querySelector("[aria-current]");
    if (!scroller || !current || nav.hasAttribute("data-subnav-start")) return;
    var left = current.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
    if (left + current.offsetWidth > scroller.clientWidth - 20) scroller.scrollLeft = left - 20;
  });

  // Campus gallery: a thumbnail swaps places with the large photo.
  document.querySelectorAll("[data-campus-gallery]").forEach(function (g) {
    var main = g.querySelector("[data-gallery-main]");
    g.querySelectorAll("[data-gallery-thumb]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        var src = main.src, alt = main.alt;
        main.src = img.src; main.alt = img.alt;
        img.src = src; img.alt = alt;
      });
    });
  });
})();

/* =====================================================================
   Pages: How to apply, Intake Dates, Fees & Payments, Enquire
   ===================================================================== */
/* How to apply, Intake Dates, Fees & Payments, Enquire (Figma: SCEI (VET) 44:577, 273:7837, 381:13034) */
(function () {
  "use strict";
  var root = document.documentElement;

  // Domestic / International tabs (How to apply, Intake Dates). Same state as the course page toggle:
  // html[data-audience-current], saved with POST /api/audience, no reload.
  var tabs = document.querySelectorAll("[data-apply-audience]");
  function paintTabs() {
    var a = root.getAttribute("data-audience-current") || "domestic";
    tabs.forEach(function (t) {
      var on = t.dataset.applyAudience === a;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener("click", function (e) {
      e.preventDefault();
      var a = t.dataset.applyAudience;
      root.setAttribute("data-audience-current", a);
      paintTabs();
      if (history.replaceState) {
        var u = new URL(location.href); u.searchParams.set("audience", a); history.replaceState(null, "", u);
      }
      fetch("/api/audience", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ audience: a }) })
        .catch(function () { /* static preview has no API */ });
    });
    t.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var list = Array.prototype.slice.call(tabs).filter(function (x) { return x.parentElement === t.parentElement; });
      var next = list[(list.indexOf(t) + (e.key === "ArrowRight" ? 1 : list.length - 1)) % list.length];
      next.focus(); next.click();
    });
  });
  if (tabs.length) paintTabs();

  // Intake Dates: year chips pick the year; term chips pick one term on mobile (all four show on desktop).
  document.querySelectorAll("[data-intake-page]").forEach(function (page) {
    function pick(attr, value) {
      page.querySelectorAll("[" + attr + "]").forEach(function (c) {
        var on = c.getAttribute(attr) === value;
        c.classList.toggle("is-active", on); c.setAttribute("aria-pressed", String(on));
      });
    }
    function sync() {
      var y = page.querySelector("[data-intake-year].is-active").dataset.intakeYear;
      var t = page.querySelector("[data-intake-term].is-active").dataset.intakeTerm;
      page.querySelectorAll(".intake-year").forEach(function (el) {
        var on = el.dataset.year === y;
        el.classList.toggle("is-active", on);
        if (on) el.querySelectorAll(".intake-term").forEach(function (tt) { tt.classList.toggle("is-active", tt.dataset.term === t); });
      });
    }
    page.querySelectorAll("[data-intake-year]").forEach(function (c) {
      c.addEventListener("click", function () { pick("data-intake-year", c.dataset.intakeYear); sync(); });
    });
    page.querySelectorAll("[data-intake-term]").forEach(function (c) {
      c.addEventListener("click", function () { pick("data-intake-term", c.dataset.intakeTerm); sync(); });
    });
  });

  // Fees: Victoria / South Australia and Offshore / Onshore switch the table, title and notes together.
  document.querySelectorAll("[data-fees-group]").forEach(function (g) {
    g.querySelectorAll("[data-region-switch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.dataset.regionSwitch;
        g.querySelectorAll("[data-region-switch]").forEach(function (b) {
          var on = b === btn; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on));
        });
        g.querySelectorAll("[data-region]").forEach(function (el) { el.classList.toggle("is-active", el.dataset.region === key); });
      });
    });
  });

  // Enquiry forms: client-side validation that matches the Figma error state (381:13626).
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function check(field) {
    var input = field.querySelector("input, textarea, select");
    var msg = field.querySelector("[data-enq-error]");
    if (!input || !msg || !input.required) return true;
    var v = input.value.trim();
    var text = "";
    if (!v) text = msg.dataset.msgEmpty;
    else if (input.type === "email" && !EMAIL.test(v)) text = msg.dataset.msgInvalid || msg.dataset.msgEmpty;
    field.classList.toggle("has-error", !!text);
    msg.textContent = text;
    if (text) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    return !text;
  }
  document.querySelectorAll("[data-enq-form]").forEach(function (form) {
    var fields = form.querySelectorAll("[data-enq-field]");
    fields.forEach(function (f) {
      var input = f.querySelector("input, textarea, select");
      if (!input) return;
      // Once a field has shown an error, re-check it as the user types.
      input.addEventListener("input", function () { if (f.classList.contains("has-error")) check(f); });
      input.addEventListener("blur", function () { if (f.classList.contains("has-error")) check(f); });
    });

    // Course select: placeholder colour, and ?course=<slug> preselects (from a course page "Enquire Now").
    var course = form.querySelector("[data-enq-course]");
    if (course) {
      var slug = new URLSearchParams(location.search).get("course");
      if (slug && course.querySelector('option[value="' + slug.replace(/"/g, "") + '"]')) course.value = slug;
      var paint = function () { course.classList.toggle("is-placeholder", !course.value); };
      course.addEventListener("change", paint); paint();
    }

    form.addEventListener("submit", function (e) {
      var first = null;
      fields.forEach(function (f) { if (!check(f) && !first) first = f; });
      if (first) {
        e.preventDefault();
        first.querySelector("input, textarea, select").focus();
        return;
      }
      // Valid. On /enquire the Thank you panel replaces the form on the same page (Figma: Sent 381:14202).
      var wrap = form.closest("[data-enq-wrap]");
      var sent = wrap && wrap.parentElement.querySelector("[data-enq-sent]");
      if (!sent || !window.fetch) return; // no JS panel: let the browser post to /enquire
      e.preventDefault();
      var btn = form.querySelector('[type="submit"]');
      btn.disabled = true;
      function done() { wrap.hidden = true; sent.hidden = false; sent.focus(); }
      fetch(form.action, { method: "POST", body: new FormData(form) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); done(); })
        // Static preview has no /enquire endpoint: show the panel anyway so the flow can be reviewed.
        .catch(done)
        .finally(function () { btn.disabled = false; });
    });
  });
})();

/* =====================================================================
   Pages: Contact, Content page, Policies & Forms, 404
   ===================================================================== */
/* Contact form validation, content page "On this page", Policies & Forms tabs and search. */

/* ---------- Contact: client-side validation (Figma: Contact · 1440 · Form error 240:7101) ---------- */
(function () {
  var form = document.querySelector("[data-enquiry-form]");
  if (!form) return;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(input, message) {
    var field = input.closest("[data-field]");
    var msg = field.querySelector(".field-error");
    if (message) {
      field.classList.add("has-error");
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", msg.id);
      msg.textContent = message;
      msg.hidden = false;
    } else {
      field.classList.remove("has-error");
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      msg.textContent = "";
      msg.hidden = true;
    }
  }

  function check(input) {
    var v = input.value.trim();
    if (!v) return input.dataset.error;
    if (input.type === "email" && !EMAIL.test(v)) return input.dataset.error;
    return "";
  }

  var required = form.querySelectorAll("[data-error]");
  required.forEach(function (input) {
    // Clear the message as soon as the field is fixed; re-check on blur only once it has shown an error.
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true" && !check(input)) setError(input, "");
    });
    input.addEventListener("blur", function () {
      if (input.getAttribute("aria-invalid") === "true") setError(input, check(input));
    });
  });

  form.addEventListener("submit", function (e) {
    var first = null;
    required.forEach(function (input) {
      var err = check(input);
      setError(input, err);
      if (err && !first) first = input;
    });
    if (first) {
      e.preventDefault();
      first.focus();
    }
  });
})();

/* ---------- Content page: "On this page" follows the scroll (Note 348:9223) ---------- */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-cp-toc-link]"));
  if (!links.length) return;
  var sections = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });

  function setCurrent(i) {
    links.forEach(function (a, j) {
      if (j === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  var ticking = false;
  function update() {
    ticking = false;
    var line = 140, current = 0;
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= line) current = i; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = sections.length - 1;
    setCurrent(current);
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  update();

  // Mobile dropdown closes after a jump.
  var mobile = document.querySelector("[data-cp-toc-mobile]");
  if (mobile) {
    mobile.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { mobile.open = false; });
    });
  }
})();

/* ---------- Policies & Forms: tabs and search over the page's own rows (Notes 364:13663 to 364:13691) ---------- */
(function () {
  var root = document.querySelector("[data-pf]");
  if (!root) return;
  var tabs = root.querySelectorAll(".pf-tab");
  var input = root.querySelector("#pf-q");
  var count = root.querySelector("[data-pf-count]");
  var empty = root.querySelector("[data-pf-empty]");
  var emptyQ = root.querySelector("[data-pf-empty-q]");
  var panel = root.querySelector("#pf-panel");
  var current = (root.querySelector(".pf-tab.is-active") || tabs[0]).dataset.pfTab;

  function tabEl(key) { return root.querySelector('.pf-tab[data-pf-tab="' + key + '"]'); }
  function rows(key) { return root.querySelectorAll('[data-pf-list="' + key + '"] [data-pf-row]'); }
  function matchCount(key, q) {
    var n = 0;
    rows(key).forEach(function (r) { if (!q || r.dataset.search.indexOf(q) !== -1) n++; });
    return n;
  }
  function noun(key, n) {
    var t = tabEl(key);
    return n === 1 ? t.dataset.single : t.dataset.plural;
  }

  function render() {
    var raw = input.value.trim();
    var q = raw.toLowerCase();
    var other = current === "policies" ? "forms" : "policies";
    var shown = 0;

    tabs.forEach(function (t) {
      var on = t.dataset.pfTab === current;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", "pf-tab-" + current);

    root.querySelectorAll("[data-pf-list]").forEach(function (list) {
      var key = list.dataset.pfList;
      list.querySelectorAll("[data-pf-row]").forEach(function (r) {
        var hit = !q || r.dataset.search.indexOf(q) !== -1;
        r.hidden = !hit;
        if (key === current && hit) shown++;
      });
      list.hidden = key !== current || shown === 0;
    });

    count.textContent = "";
    if (!q) {
      count.textContent = rows(current).length + " " + tabEl(current).dataset.plural;
    } else if (shown) {
      count.appendChild(document.createTextNode(shown + (shown === 1 ? " result" : " results") + ' for "' + raw + '".'));
      var otherHits = matchCount(other, q);
      if (otherHits) {
        count.appendChild(document.createTextNode(" " + otherHits + " " + noun(other, otherHits) + (otherHits === 1 ? " also matches: see " : " also match: see ")));
        var b = document.createElement("button");
        b.type = "button";
        b.className = "pf-switch";
        b.dataset.pfTab = other;
        b.textContent = tabEl(other).textContent;
        count.appendChild(b);
        count.appendChild(document.createTextNode("."));
      }
    }
    count.hidden = !!q && !shown;
    empty.hidden = !(q && !shown);
    emptyQ.textContent = raw;
  }

  function select(key, focus) {
    current = key;
    render();
    if (focus) tabEl(key).focus();
  }

  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(t.dataset.pfTab); });
    t.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      var next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      select(next.dataset.pfTab, true);
    });
  });
  count.addEventListener("click", function (e) {
    var b = e.target.closest(".pf-switch");
    if (b) select(b.dataset.pfTab);
  });
  root.querySelector("[data-pf-search]").addEventListener("submit", function (e) { e.preventDefault(); });
  input.addEventListener("input", render);

  // Deep links: ?q=refund&tab=forms
  var params = new URLSearchParams(window.location.search);
  if (params.get("q") !== null) input.value = params.get("q");
  if (params.get("tab") === "forms" || params.get("tab") === "policies") current = params.get("tab");
  render();
})();

/* =====================================================================
   Pages: Course finder, Study area, Search
   ===================================================================== */
/* ---------- Course finder, Study area, Search (Figma: 04 Course finder, 10 Study area, 19 Search) ----------
   Everything runs in the browser over the cards the template rendered.
   URL params: q, area, level, campus, funding, sort (Course finder); q (Search).
   The Home hero search posts GET /courses?q=&area=&level=, so those land here. */
(function () {
  "use strict";

  function norm(v) { return String(v || "").trim().toLowerCase().replace(/\s+/g, "-"); }
  function words(q) { return String(q || "").toLowerCase().split(/\s+/).filter(Boolean); }
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  // A term matches at the start of a word, so "nurs" finds Nursing.
  function hasTerm(text, t) { return new RegExp("(^|[^a-z0-9])" + escapeRe(t), "i").test(text); }
  function matchesAll(text, terms) { return terms.every(function (t) { return hasTerm(text, t); }); }
  var params = new URLSearchParams(location.search);
  var sheetMq = window.matchMedia("(max-width: 1023px)");

  /* ---------- Sorting (A–Z, Duration) ---------- */
  function sortCards(grid, how) {
    var cards = Array.prototype.slice.call(grid.children);
    cards.sort(function (a, b) {
      if (how === "duration") {
        var d = (+a.dataset.weeks) - (+b.dataset.weeks);
        if (d) return d;
      }
      return a.dataset.title.localeCompare(b.dataset.title);
    });
    cards.forEach(function (c) { grid.appendChild(c); });
  }

  function countText(el, n) {
    if (!el) return;
    el.innerHTML = "<strong>" + n + "</strong> " + (n === 1 ? "course" : "courses") + " found";
  }

  /* ---------- Course finder and Study area ---------- */
  var finder = document.querySelector("[data-finder]");
  var grid = finder ? finder.querySelector("[data-finder-grid]") : null;
  if (finder && grid && !document.querySelector("[data-search-page]")) {
    var cards = Array.prototype.slice.call(grid.children);
    var form = finder.querySelector("[data-finder-filters]");
    var searchForm = document.querySelector("[data-finder-search]");
    var qInput = searchForm ? searchForm.querySelector("input[name=q]") : null;
    var empty = finder.querySelector("[data-finder-empty]");
    var count = finder.querySelector("[data-finder-count]");
    var sorts = document.querySelectorAll("[data-finder-sort]");
    var sheet = document.querySelector("[data-finder-sheet]");
    var openBtn = document.querySelector("[data-finder-sheet-open]");

    function filterValue(name) {
      if (!form) return "";
      var el = form.querySelector("input[name=" + name + "]:checked");
      return el ? el.value : "";
    }
    function setFilter(name, value) {
      if (!form) return;
      var v = norm(value);
      if (name === "funding" && (v === "sa" || v === "sa-subsidised")) v = "subsidised";
      var el = form.querySelector("input[name=" + name + "][value='" + v + "']") || form.querySelector("input[name=" + name + "][value='']");
      if (el) el.checked = true;
    }

    function apply(updateUrl) {
      var f = { area: filterValue("area"), level: filterValue("level"), campus: filterValue("campus"), funding: filterValue("funding") };
      var terms = words(qInput ? qInput.value : "");
      var n = 0;
      cards.forEach(function (c) {
        var ok = (!f.area || c.dataset.area === f.area) &&
          (!f.level || c.dataset.level === f.level) &&
          (!f.campus || c.dataset.campus.split(" ").indexOf(f.campus) !== -1) &&
          (!f.funding || c.dataset.funding.split(" ").indexOf(f.funding) !== -1) &&
          matchesAll(c.dataset.search, terms);
        c.hidden = !ok;
        if (ok) n++;
      });
      countText(count, n);
      if (empty) empty.hidden = n !== 0;
      grid.hidden = n === 0;
      if (updateUrl && history.replaceState) {
        var p = new URLSearchParams(location.search);
        ["q", "area", "level", "campus", "funding"].forEach(function (k) { p.delete(k); });
        if (qInput && qInput.value.trim()) p.set("q", qInput.value.trim());
        Object.keys(f).forEach(function (k) { if (f[k]) p.set(k, f[k]); });
        var s = p.toString();
        history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));
      }
    }

    // Initial state from the URL (Home hero search, shared links, no-JS submits).
    ["area", "level", "campus", "funding"].forEach(function (k) { if (params.get(k)) setFilter(k, params.get(k)); });
    if (qInput && params.get("q")) qInput.value = params.get("q");
    var sort0 = params.get("sort") === "duration" ? "duration" : "az";
    sorts.forEach(function (s) { s.value = sort0; });
    sortCards(grid, sort0);
    apply(false);

    // Sort: the toolbar select (mobile) and the result bar select (desktop) stay in step.
    sorts.forEach(function (s) {
      s.addEventListener("change", function () {
        sorts.forEach(function (o) { o.value = s.value; });
        sortCards(grid, s.value);
        if (history.replaceState) {
          var p = new URLSearchParams(location.search);
          if (s.value === "az") p.delete("sort"); else p.set("sort", s.value);
          var q = p.toString();
          history.replaceState(null, "", location.pathname + (q ? "?" + q : ""));
        }
      });
    });

    if (searchForm) {
      searchForm.addEventListener("submit", function (e) { e.preventDefault(); apply(true); });
      var t;
      if (qInput) qInput.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { apply(true); }, 200); });
    }

    function openSheet() {
      if (!sheet) return;
      sheet.classList.add("is-open");
      document.body.classList.add("finder-sheet-lock");
      if (openBtn) openBtn.setAttribute("aria-expanded", "true");
      var x = sheet.querySelector(".finder-sheet-x"); if (x) x.focus();
    }
    function closeSheet() {
      if (!sheet || !sheet.classList.contains("is-open")) return;
      sheet.classList.remove("is-open");
      document.body.classList.remove("finder-sheet-lock");
      if (openBtn) { openBtn.setAttribute("aria-expanded", "false"); openBtn.focus(); }
    }

    if (form) {
      // Desktop rail: results update as soon as a radio changes. Mobile sheet: on Apply filters.
      form.addEventListener("change", function () { if (!sheetMq.matches) apply(true); });
      form.addEventListener("submit", function (e) { e.preventDefault(); apply(true); closeSheet(); });
      form.addEventListener("reset", function () {
        setTimeout(function () {
          if (qInput && !sheetMq.matches) qInput.value = "";
          if (!sheetMq.matches) apply(true);
        }, 0);
      });
    }
    if (openBtn) openBtn.addEventListener("click", openSheet);
    document.querySelectorAll("[data-finder-sheet-close]").forEach(function (b) { b.addEventListener("click", closeSheet); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });
    sheetMq.addEventListener("change", function () { if (!sheetMq.matches) closeSheet(); });
    if (sheet && sheet.classList.contains("is-open") && sheetMq.matches) document.body.classList.add("finder-sheet-lock");

    // Empty state links reset nothing: they go to the study area pages.
  }

  /* ---------- Search ---------- */
  var search = document.querySelector("[data-search-page]");
  var sForm = document.querySelector("[data-search-form]");
  if (search && sForm && search.querySelector("[data-finder-grid]") && search.querySelector("[data-search-pages-list]")) {
    var sInput = sForm.querySelector("input[name=q]");
    var sGrid = search.querySelector("[data-finder-grid]");
    var sCards = Array.prototype.slice.call(sGrid.children);
    var hint = search.querySelector("[data-search-hint]");
    var sCount = search.querySelector("[data-search-count]");
    var coursesBox = search.querySelector("[data-search-courses]");
    var pagesBox = search.querySelector("[data-search-pages]");
    var pagesList = search.querySelector("[data-search-pages-list]");
    var showAll = search.querySelector("[data-search-show-all]");
    var sEmpty = search.querySelector("[data-search-empty]");
    var pages = [];
    try { pages = JSON.parse(document.getElementById("search-pages-data").textContent); } catch (err) { pages = []; }
    var mobileMq = window.matchMedia("(max-width: 767px)");
    var expanded = false;

    function esc(s) { return String(s).replace(/[&<>"']/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]; }); }
    function highlight(text, terms) {
      var out = esc(text);
      terms.forEach(function (t) {
        out = out.replace(new RegExp("(^|[^a-z0-9;])(" + escapeRe(esc(t)) + ")", "gi"), "$1<strong>$2</strong>");
      });
      return out;
    }
    // The first sentence on the page that has every term, else the first that has any.
    function snippet(p, terms) {
      var sentences = [];
      p.text.forEach(function (para) { sentences = sentences.concat(para.split(/(?<=[.!?:])\s+/)); });
      var best = sentences.filter(function (s) { return matchesAll(s, terms); })[0] ||
        sentences.filter(function (s) { return terms.some(function (t) { return hasTerm(s, t); }); })[0] || sentences[0] || "";
      return best;
    }
    function score(c, terms) {
      var s = 0;
      terms.forEach(function (t) {
        if (hasTerm(c.dataset.title, t)) s += 3;
        else if (hasTerm(c.dataset.search, t)) s += 1;
      });
      return s;
    }

    function limitCourses(shown) {
      var limit = mobileMq.matches && !expanded ? 3 : Infinity;
      shown.forEach(function (c, i) { c.classList.toggle("search-card-more", i >= limit); c.hidden = i >= limit; });
      showAll.hidden = !(shown.length > 3 && mobileMq.matches && !expanded);
    }

    var lastShown = [];
    function run(q) {
      var terms = words(q);
      if (!terms.length) {
        hint.hidden = false; sCount.hidden = true; coursesBox.hidden = true; pagesBox.hidden = true; sEmpty.hidden = true;
        return;
      }
      hint.hidden = true;
      expanded = false;
      var shown = sCards.filter(function (c) { return matchesAll(c.dataset.search + " " + c.dataset.title, terms); });
      shown.sort(function (a, b) { return score(b, terms) - score(a, terms) || a.dataset.title.localeCompare(b.dataset.title); });
      sCards.forEach(function (c) { c.hidden = true; });
      shown.forEach(function (c) { sGrid.appendChild(c); });
      lastShown = shown;
      limitCourses(shown);

      var hits = pages.filter(function (p) { return matchesAll(p.title + " " + p.text.join(" "), terms); });
      pagesList.innerHTML = hits.map(function (p) {
        return '<li class="search-page"><span class="search-page-loc">' + esc(p.location) + '</span>' +
          '<a class="search-page-title" href="' + esc(p.url) + '">' + esc(p.title) + '</a>' +
          '<p class="search-page-snippet">' + highlight(snippet(p, terms), terms) + "</p></li>";
      }).join("");

      search.querySelectorAll("[data-search-courses-count]").forEach(function (el) { el.textContent = shown.length; });
      search.querySelectorAll("[data-search-pages-count]").forEach(function (el) { el.textContent = hits.length; });
      coursesBox.hidden = !shown.length;
      pagesBox.hidden = !hits.length;
      var total = shown.length + hits.length;
      var quoted = "“" + q.trim() + "”";
      sCount.hidden = !total;
      sCount.textContent = total + (total === 1 ? " result for " : " results for ") + quoted;
      sEmpty.hidden = !!total;
      if (!total && sEmpty.querySelector("[data-empty-heading]")) sEmpty.querySelector("[data-empty-heading]").textContent = "No results for " + quoted;
    }

    showAll.addEventListener("click", function () { expanded = true; limitCourses(lastShown); });
    mobileMq.addEventListener("change", function () { limitCourses(lastShown); });
    sForm.addEventListener("submit", function (e) {
      e.preventDefault();
      run(sInput.value);
      if (history.replaceState) {
        var v = sInput.value.trim();
        history.replaceState(null, "", location.pathname + (v ? "?q=" + encodeURIComponent(v) : ""));
      }
    });
    if (params.get("q") !== null) sInput.value = params.get("q");
    run(sInput.value);
  }
})();

/* =====================================================================
   Pages: Hubs, International Agents
   ===================================================================== */
/* Hub pages: International Agents search, location filter and paging; content page "On this page" state. */
(function () {
  "use strict";

  // ---------- International Agents (Figma 376:11679, Note 377:12278) ----------
  var root = document.querySelector("[data-agents]");
  if (root) {
    // Mobile shows a shorter first page (Figma 376:13078: 4 of 74); "Show more agents" adds the next batch.
    var pageSizeDesktop = parseInt(root.getAttribute("data-page-size"), 10) || 12;
    var pageSizeMobile = parseInt(root.getAttribute("data-page-size-mobile"), 10) || pageSizeDesktop;
    var mobileMq = window.matchMedia("(max-width: 767px)");
    function pageSize() { return mobileMq.matches ? pageSizeMobile : pageSizeDesktop; }
    var cards = Array.prototype.slice.call(root.querySelectorAll(".agent-card"));
    var form = root.querySelector("[data-agents-form]");
    var input = root.querySelector("[data-agents-q]");
    var list = root.querySelector("[data-agents-list]");
    var empty = root.querySelector("[data-agents-empty]");
    var more = root.querySelector("[data-agents-more]");
    var moreBtn = root.querySelector("[data-agents-more-btn]");
    var shownEl = root.querySelector("[data-agents-shown]");
    var totalEl = root.querySelector("[data-agents-total]");
    var show = root.querySelector("[data-agents-show]");
    var showBtn = show.querySelector(".agents-show-btn");
    var showLabel = show.querySelector("[data-agents-show-label]");
    var showCount = show.querySelector("[data-agents-show-count]");
    var options = Array.prototype.slice.call(show.querySelectorAll("[role=option]"));
    var loc = "";
    var limit = pageSize();
    var matches = cards;

    function matchesQuery(card, q) {
      if (!q) return true;
      return card.getAttribute("data-search").indexOf(q) !== -1;
    }
    function matchesLocation(card) {
      if (!loc) return true;
      var parts = loc.split("|");
      if (card.getAttribute("data-country") !== parts[0]) return false;
      return parts.length < 2 || card.getAttribute("data-state") === parts[1];
    }
    function render() {
      var q = input.value.trim().toLowerCase();
      matches = cards.filter(function (c) { return matchesQuery(c, q) && matchesLocation(c); });
      cards.forEach(function (c) { c.hidden = true; });
      matches.slice(0, limit).forEach(function (c) { c.hidden = false; });
      var none = matches.length === 0;
      list.hidden = none;
      empty.hidden = !none;
      more.hidden = none;
      shownEl.textContent = Math.min(limit, matches.length);
      totalEl.textContent = matches.length;
      moreBtn.hidden = limit >= matches.length;
      showCount.textContent = matches.length;
    }
    function apply() { limit = pageSize(); render(); }
    mobileMq.addEventListener("change", function () { if (limit < pageSize()) { limit = pageSize(); render(); } });

    form.addEventListener("submit", function (e) { e.preventDefault(); apply(); });
    // Clearing the field (or its clear button) brings the full list back, as Reset does.
    input.addEventListener("input", function () { if (!input.value) apply(); });
    input.addEventListener("search", function () { apply(); });

    moreBtn.addEventListener("click", function () {
      var first = matches[limit];
      limit += pageSize();
      render();
      if (first) { var link = first.querySelector("a"); if (link) link.focus({ preventScroll: true }); }
    });

    root.querySelector("[data-agents-reset]").addEventListener("click", function () {
      input.value = "";
      select(options[0], false);
      apply();
      input.focus();
    });

    function setOpen(open) {
      show.toggleAttribute("data-open", open);
      showBtn.setAttribute("aria-expanded", String(open));
    }
    function select(opt, run) {
      options.forEach(function (o) { o.setAttribute("aria-selected", String(o === opt)); });
      loc = opt.getAttribute("data-value");
      showLabel.textContent = opt.getAttribute("data-label");
      if (run !== false) apply();
    }
    showBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !show.hasAttribute("data-open");
      setOpen(open);
      if (open) {
        var current = show.querySelector("[aria-selected=true]") || options[0];
        current.focus();
      }
    });
    options.forEach(function (opt, i) {
      opt.addEventListener("click", function (e) {
        e.stopPropagation();
        select(opt);
        setOpen(false);
        showBtn.focus();
      });
      opt.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") { e.preventDefault(); (options[i + 1] || opt).focus(); }
        if (e.key === "ArrowUp") { e.preventDefault(); (options[i - 1] || opt).focus(); }
      });
    });
    document.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && show.hasAttribute("data-open")) { setOpen(false); showBtn.focus(); }
    });

    // A query in the URL (or a prefilled field on the /states/ preview) is applied on load.
    var urlQ = new URLSearchParams(window.location.search).get("q");
    if (urlQ) input.value = urlQ;
    render();
  }
})();

(function () {
  "use strict";
  // Staff logins: small dropdown in the utility bar with the two staff portals.
  // Click toggles, Esc and outside click close, arrow keys move between the links.
  var menu = document.querySelector("[data-staff-menu]");
  if (!menu) return;
  var btn = menu.querySelector("[data-staff-menu-btn]");
  var panel = menu.querySelector(".staff-menu-panel");
  var links = Array.prototype.slice.call(panel.querySelectorAll("a"));

  function setOpen(open, focusFirst) {
    btn.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
    if (open && focusFirst && links[0]) links[0].focus();
  }
  btn.addEventListener("click", function () { setOpen(btn.getAttribute("aria-expanded") !== "true", false); });
  btn.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true, true); }
  });
  panel.addEventListener("keydown", function (e) {
    var i = links.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); links[(i + 1) % links.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); links[(i - 1 + links.length) % links.length].focus(); }
  });
  menu.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { e.stopPropagation(); setOpen(false); btn.focus(); }
  });
  // Capture phase, so it still runs when the mega menu stops the click from bubbling.
  document.addEventListener("click", function (e) { if (!menu.contains(e.target)) setOpen(false); }, true);
  menu.addEventListener("focusout", function (e) { if (e.relatedTarget && !menu.contains(e.relatedTarget)) setOpen(false); });
})();
