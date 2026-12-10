# v4: last 6 product pages, so the site has all 43 products (12/10 evening run)

Goal: every product in `prototypes/formee-hub/docs/all-products-summary.md` (2-1 to 2-43) has a page on the hub.
Now 37 on the site (22 standalone tools + 15 AI CRM editions). Missing 6. Run one page at a time, carefully,
check each page fully before the next. Push only when the user asks.

Read first: `docs/2026-12-09-page-refine-plan.md` (Rules 1 to 8, per-page checklist, journey ledger) and the
bottom of `CLAUDE.md`. Model pages for a new edition: `tessera`, `autopulse`, `agricore` (12/10, few words,
no card lists). Model for a standalone tool in Sales and Marketing: `solopilot`.

## Order and decisions (made by Claude for the run; listed for the user at the end)

| # | slug | section | kind | journey | prices (plans.source = the summary section) |
|---|---|---|---|---|---|
| 1 | legalcrm | 2-39 | AI CRM edition, after tessera | modes (ledger: modes 1, last slot) | summary table: Starter $49 / Growth $99 (Popular) / Enterprise contact, annual $39 / $79 "Save 20%", 14-day trial, buy (like AutoPulse, no Scale). source: "No folder price. 12/07 CEO email launch price, CEO to confirm." |
| 2 | marine-crm | 2-40 | AI CRM edition | flow (ledger: flow 1, last slot) | same as LegalCRM (summary table) |
| 3 | sports-crm | 2-41 | AI CRM edition | NEW journey type (every listed type is used twice or is orgchart) | folder: Starter Free (up to 150 members, payment fees), Pro "$99 to $299" a month, Enterprise annual contract (contact). Pro range shown as "$99 to $299", no buy button for Pro (range, no fixed amount): cta demo / contact |
| 4 | closebird | 2-42 | standalone tool, Sales and Marketing | none (statement + features) | no price: consult-type card, Talk to Our Team |
| 5 | posthub | 2-43 | standalone tool, Sales and Marketing | none (statement + features) | no price: consult-type card, Talk to Our Team |
| 6 | pulse-ledger | 2-35 | standalone tool, data in Sales and Marketing, shown in the mega menu "Across industries" row (summary 2-35 proposal) | NEW journey type or none (decide from content; a month-end close fits) | folder Price Benchmark: Starter A$33 / Growth A$75 / Practice A$99 / Group A$459 per company a month incl GST, annual = 10 x ("2 months free": A$27.50 / 62.50 / 82.50 / 382.50), Engage pack A$49 note. RM only in source |

Other decisions:
- Graphics for Malaysia-only products (LegalCRM, Pulse Ledger MY parts) may show invented example amounts in RM
  inside the product graphic (an invoice, a ledger). Our own plan prices never show RM.
- Sports CRM is an edition only; no cross-listing on the Sports industry page (overlaps Primeform; user to decide).
- PostHub vs Pulse: build from the summary's own position; one FAQ line says how it differs from Pulse if the
  summary gives a basis. Flag for the user.
- Pulse Ledger: name has "Pulse", so one FAQ: a different product from Pulse (our social content tool).

## Shared updates per page
- New AI CRM edition: data.js ai-crm `"editions"` +1 (15 now), scenes.js crmRow chip "+N more" +1 (+7 now),
  data.js ai-crm FAQ "How is AI CRM priced?" sentence (editions on launch plans vs own plans).
- New standalone tool: data.js BUSINESSES sales-marketing products (after solopilot, before ai-crm), site.js
  TOOL_ICON, Sales and Marketing desc stays 3 lines max (archive the old text), ACROSS row only for Pulse Ledger.
- Counts are automatic (data.js TOOLS = standalone + editions - 1). Target after all 6: 43.
- Check after each page: tool page (pagecheck), home explorer, products.html, industry.html?id=sales-marketing
  pricing dropdown, pricing.html row, cart add menu (if buyable), ai-crm editions + pricing dropdown (editions).

## Graphics rules (user, 12/10)
- Few words. No 2 to 3 card lists repeated; one picture that shows the feature at a glance.
- Each feature gets a graphic that fits that feature. Centred on the stage, not bunched at the top, nothing clipped.
- Invented names, amounts, companies; totals add up. No real organisations, integrations shown as connected,
  fake KPIs, internal IDs, children's faces, other product names.
- Avatar colours: amber, not mint.

## Progress
| # | slug | status | notes |
|---|---|---|---|
| 1 | legalcrm | done 12/10 | modes (carepulse, legalcrm: full), 5 lw- stills, AI ask with a dropped citation (pages.js ask `dropped`), no rules, FAQ 6, launch plans $49 / $99 / Enterprise, editions 16, crmRow +8 more, pagecheck legalcrm and ai-crm clean |
| 2 | marine-crm | done 12/10 | flow (clinicos, marine-crm: full), statement pills (6 presets), 5 mr- stills drawn large (vessel, berth fit map, travel lift + work order, dive boat seats, approval with 72 h ring), AI feed, no rules, FAQ 6, launch plans $49 / $99 / Enterprise, editions 17, crmRow +9 more, pagecheck marine-crm and ai-crm clean |
| 3 | sports-crm | done 12/10 | NEW journey type season (season 1: 12-month track, phase bars, all-season runs, phase cards with agent drafts), statement pills (6 club types), 5 sc- stills (family record + fees, pitch grid clash, sponsor assets $18,000, guardian copy + photo consent, instalments + reminder draft), AI minis (churn, AI or Rules, contract clauses, kit colour), no rules, FAQ 6 (incl. Primeform and Sportsman), folder plans Free / $99 to $299 / Enterprise, no toggle, no buy, editions 18, crmRow +10 more, pagecheck sports-crm, ai-crm, kinetic, clinicos clean |
| 4 | closebird | done 12/10 | no journey, statement pills (6 jobs), 5 cb- stills (research to a numbered draft, one thread across 4 channels, rules gate Sent / Held / Blocked, price bar floor $10,500 / cap 10% / offer / ask 12% to a person, reply to a booked Thu 10:00 slot + CRM stage), cbMini card thumbnail, no AI section, rules 3, FAQ 6, consult-type (pricing contact, Talk to Our Team, no price in folder; Benchmarking Clause A$1,000 is a customer example, in pricingSource), TOOL_ICON bird, S&M desc +CloseBird (old archived), TOOLS 41, pagecheck closebird and solopilot clean |
| 5 | posthub | done 12/10 | no journey, no rules (would repeat the approval still and AI pins), statement pills lead with what differs from Pulse (desktop, own footage, CJK subtitles, voice, approve first, no paid AI key), 5 phb- stills (ph- taken by .ph-visual: waveform 0:58 to 0:41 with silences and 'um' cut, one clip to 9:16 / 4:5 / 1:1 / 16:9 frames with captions, bilingual EN + 简体 subtitles with language chips, Ctrl + Space voice request to 3 edits, approval card with Direct / Assisted versions, suggested time and locked Post), phbMini card thumbnail, AI specimen (2nd use; pages.js specimen takes label / icon / check / ai / bookIcon), FAQ 6 incl. 'How is PostHub different from Pulse?' (only place Pulse is named), consult-type (no folder price; 'Free core plus optional Pro' with no figure, in pricingSource), TOOL_ICON clapperboard, S&M desc +PostHub (other phrases shortened, old archived), TOOLS 42, pagecheck posthub and closebird clean |
| 6 | pulse-ledger | done 12/10 | NEW journey type close (close 1: July close on a 14-day strip 27 Jul to 9 Aug, period-end line, 7 step rows: bank feeds every day, pay run, reconcile, review suggestions, lock July, GST or SST return, lodge; tinted = agent prepares, dark = person, right column = who approves, amber avatars), statement pills (6), 5 pld- stills (pl- is Plotara: bank line +A$1,650.00 to INV-1038 with 94% ring + reason + Change / Approve; BAS July A$12,000 sales, GST 1,200 - 450 = A$750 waiting for sign-off, Lodge locked; MY invoice RM 2,000.00 + service tax RM 160.00 = RM 2,160.00 stamped Validated + Approved / Submitted / Validated track; practice console 4 clients AU / MY with to-reconcile, missing receipts, close status; contact Daniel Reyes Lead / Quote / Won + unpaid A$1,320 + A$880 = A$2,200 + reminder draft), pldMini card thumbnail, AI ask (natural-language search, sources), rules 3 (ledger integrity), FAQ 6 (Pulse, AU vs MY, practices, AI approvals, data location, price), folder plans A$33 / 75 (Popular) / 99 / 459 with Annual '2 months free' A$27.50 / 62.50 / 82.50 / 382.50, Engage pack A$49 in foot, no buy (Request a demo), RM only in source, ACROSS row (mega menus), data in Sales and Marketing after posthub, short kept 'Pulse Ledger' (not 'Accounting'), S&M desc unchanged, TOOL_ICON book-open-check, pricing.html plan list shows each plan's currency, TOOLS 43, pagecheck pulse-ledger, posthub, reception-24-7, sports-crm clean |
