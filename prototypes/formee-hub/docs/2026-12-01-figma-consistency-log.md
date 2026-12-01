# Figma / HTML consistency audit, progress log (2026-12-01 night, laptop session)

Figma file: `mbVD7hkDkQGb0wU8NsmOKX`, section "Formee.com". HTML: `prototypes/formee-hub/`.
Rule used: layout, spacing and type values follow Figma. Copy, icons and graphics stay as the HTML has them (HTML is newer: 11/30 copy audit, 12/01 graphics), differences are only listed.

## Status

| # | Task | Status |
|---|------|--------|
| 1 | Contact page (1229:227) Figma to HTML | DONE, pushed (ab70f18) |
| 2 | Industry pages (1327:37925), audit, unify, HTML | DONE, pushed (ab70f18). Open items below |
| 3 | Tool pages audit (14 frames) | IN PROGRESS, see "Task 3" |

## Task 2 result (industries)

- All 8 frames already use the same numbers in Figma (hero 126/64, tools section 96, row padding 48, column gap 56, text gap 32, Explore 96). No auto-layout rule differed between industries.
- Figma fixes: HR pricing cards fixed height (25px empty space) now hug; Security Aegis text column fixed height now hug; section layer names of 7 frames now follow the HR frame (Main, Section / AI tools for X, Section / X tools, Section / Explore other industries).
- HTML fixes: see CLAUDE.md log (2026-12-01 night entries) and the block at the end of `store.css`.
- Open (needs a decision): Education has a pricing section on the web but not in Figma. Figma copy for Security Watchdog / Aegis features differs from web. Button height 46 (Figma) vs 48 (web). Shared CTA 546 vs 540, footer 531 vs 528.

## Task 3 (tool pages), findings so far

Frames: HR Module 1178:472, Crew OS 1293:4291, BlueGen 1306:5236, BigBrother 1297:4291, Watchdog 1298:4291, Aegis 1299:4291, LMS 1324:8579, SMS 1295:4291, Lumina 1296:4291, Childcare robot 1301:5236, AI Human Rights Stack 1302:5236 (not in the list you sent, checked anyway), Plotara 1303:5236, Primeform 1304:5236, Sportsman 1305:5236.

Same in every frame: Nav 86 in flow above Body, every section padding 96 top/bottom, Footer 528, CTA 540.

Different between frames (same area, different rule):
1. Hero has three builds. A (HR Module, Crew OS, BlueGen, BigBrother, Watchdog, Aegis): section 672, container 480 with 48 padding, text column 729. B (Childcare, AI Human Rights Stack, Plotara, Primeform, Sportsman): section 619.2, container 384, gap 56, text column 673.2, 140px under the film. C (LMS 704, SMS 580, Lumina 574): has the "Built with" line, SMS/Lumina have no container padding, LMS has 48. The web hero is one template: 618 total with the nav overlaid (top 140, bottom 96).
2. Layer names: `Main` vs `Main Content`, `Section / X` vs `Section` vs `Container:margin`.
3. LMS has Footer outside Body, others inside.
4. Hero breadcrumb: Figma plain 14/22 Medium (not uppercase), web is uppercase with letter spacing (tool.html still uses the old eyebrow style, industry.html already fixed).


### Done in Task 3 so far

Figma (all through scripts, geometry untouched unless noted):
- AI section titles ("AI where it saves time", "Work your AI team takes on") in HR Module (1178:1068), Crew OS (1293:4923), BlueGen (1306:5834) were 64/68 and 56.32/59.7. All other frames use 48/56, now bound to the file style `Display/2xl Medium`. Sections are 764 high in the three frames, same as the web.
- LMS (1324:8579): CTA was outside Main and Footer outside Body. Both moved like the other 13 frames (total height unchanged, 9307).
- Layer names of all 14 tool frames: `Main`, `Section / Hero`, `Section / <title or role>`, `Section / Pricing`, `Section / FAQ` ... (no more `Container:margin`, `Main Content`, bare `Section`).

HTML (store.css, last block, desktop only):
- Hero: web was 54 under the nav / 96 below the film. Figma build A (HR Module, the reference frame) is 144 / 144, so `.tool-hero` is now nav + 144 top and 144 bottom. HR Module hero 756 vs Figma nav+hero 758 (film 382 vs 384).
- Statement title 64 to 56/60 -2.5% with balanced wrap (Figma Statement 392 high, web now 392). Title to text 16.
- Breadcrumb on tool pages: plain 14/22 like the Figma component (was uppercase with letter spacing).
- Pricing title line height 68 (was 67.84).
- "More for X": 96 bottom padding (Figma 96, web 0). HR Module More section is 380 now, same as Figma.

### Decisions I made that you may want to flip
- Hero: picked Figma build A (see above). Build B (Childcare, Human Rights Stack, Plotara, Primeform, Sportsman) is 48 shorter at the top; build C (LMS, SMS, Lumina) has the extra "Built with" line. To switch to B change the `.tool-hero` padding in the last block of `store.css` (top 96 + nav, bottom 139).
- Copy, icons and graphics: kept from the web.

### Still open in Task 3 (not changed)
- Gap between a section header and its content differs in Figma: Journey/steps use 0, 40, 48, 80 or 88 depending on the frame (Childcare, Plotara, Primeform, Sportsman use 80; BlueGen, SMS, Watchdog, Lumina use 48; Aegis 88). The web uses 40 for statement, day, sign-off and rules, 48 for flow and modes, 20 for cards and photos. Needs one rule.
- Hero text column is 729 wide in build A, 673.2 + 56 gap in build B (same film position, different wrapper).
- FAQ is a grid in some frames and a row with gap 56 in others (same look).
- Primeform pricing (1426:682) has no header text inside the usual header block (first text is the footnote); worth a look.
- AI Human Rights Stack (1302:5236) was not in your list, audited anyway.
- Not yet compared one by one against the web: features row graphics (2259 high everywhere, so the spacing matches), pricing card internals, FAQ item spacing, the Numbered List / Bento / Photos blocks, CTA.
- Shared: web CTA 546 vs Figma 540, footer 531 vs 528.
