# Home pricing section → short summary (plan, 2026-12-03)

Why: the pricing page changed (price list by industry, no shared tier cards, no Compare plans). The home "Simple pricing, per tool." section still shows the old 4 tier cards (Basic / Standard / Premium / Enterprise), a "Credits and usage: to be set" line and a "Start free" button on Enterprise, so it no longer matches.

Decision (user): replace it with a short summary. Web first, desktop only (no mobile work unless asked). Figma later.

## Where the code is

- `v3-store.html`, section `#pricing` (~line 148): eyebrow "Pricing", h2 "Simple pricing, per tool.", sub line, `#billingSlot`, `#plans`, `.pricing__note` ("Illustrative starter prices… See full pricing →").
- `store.js`: `$('#billingSlot').innerHTML = S.billingToggleHTML('billingToggle')`, `$('#plans').innerHTML = S.tiersHTML()`, and `S.initBilling($('#billingToggle'))`.
- Styles: `store.css` (`.pricing`, `.plans`, `.plan`), tokens only.

## Steps

1. In `v3-store.html` `#pricing`: keep eyebrow + "Simple pricing, per tool."; sub line: "Pay per tool, save with an industry bundle or annual billing." Remove `#billingSlot` and `#plans`.
2. Add three summary cards (one row, same card look as the site, neutral-0 with neutral-200 line or neutral-50 fill):
   - **Per tool** · big "From $29" + "/month" · "Basic, Standard and Premium for every software tool."
   - **Industry bundles** · big "Save 25%" · "Every tool of one industry together (HR, Education)."
   - **Annual billing** · big "Save 20%" · "Pay yearly on any plan."
   Numbers from `FD.PRICING` (tiers[0].monthly, bundleDiscount, annualDiscount) so they stay in sync.
3. Under the cards: one line "Robot and on-site services are priced with the Formee team." + button "See all pricing" (`btn btn--md btn--outline`, href `pricing.html`). Keep the small "Illustrative starter prices, pending Formee confirmation." note.
4. `store.js`: remove the `#billingSlot` / `#plans` rendering and the `initBilling('#billingToggle')` call for the home (guard if element missing).
5. Check at 1920: no horizontal scroll, no console errors, no em/en dash, Start free buttons none.
6. Log one line in this folder's `CLAUDE.md` (2026-12-03 entry), then push (see `docs/tool-page-upgrade-guide.md` §6: rsync this folder to `prototypes/formee-hub/` in a temp worktree on origin/main of formee-design/formee-education, commit, push).

## Also pending (not started)

- Figma "Formee pricing · 1921" (1609:43244): remove Section / Compare, draw the new "Every plan includes + Enterprise" panel, and the "one industry chosen" state (e.g. HR: filtered table with per-tool buttons + bundle card). User said Figma is done later in one pass.
- Figma home pricing section to match the new home summary.
