# Tool pages consistency pass (2026-12-02)

Figma: All products section (node 1526:137150, file mbVD7hkDkQGb0wU8NsmOKX), 16 tool detail frames.
Order: Figma first, HTML after Figma is done (user, 2026-12-02).

## 0. Audit result (before)

| Frame id | Tool | Wrapper / Nav | Raw text (no style) | Raw fills | FAQ items as instance | Notes |
|---|---|---|---|---|---|---|
| 1526:123202 | HR Module | yes | 12 | 14 | 4/4 | long section names, 1920 wrappers on AI / Pricing / FAQ, raw titles |
| 1526:123599 | Crew OS | yes | 19 | 11 | 0 | features raw (no Feature Copy), FAQ wrapper 1920 |
| 1526:124231 | BlueGen | no ("Body") | 18 | 20 | 0 | "01 / Section 2 / Section 3" names, FAQ wrapper 1920 |
| 1526:124638 | BigBrother | no | 89 | 13 | 0 | Feature Copy 526 wide |
| 1526:125297 | Watchdog | no | 7 | 12 | 0 | Feature Copy 575 wide |
| 1526:125835 | Aegis | no | 6 | 13 | 0 | Journey gap 88 |
| 1526:126283 | LMS | no | 156 | 25 | 0 | gap 0 + padding-top 48 wrapper, header 1280 wide |
| 1526:127065 | SMS | no | 189 | 40 | 0 | |
| 1526:127763 | Lumina for Kids | no | 109 | 35 | 0 | hero padding 0 (574 tall), gap 0 + padding wrapper |
| 1526:128461 | Course Design | no | 34 | 13 | 0 | features raw (grid), raw titles |
| 1526:129108 | Marking & Grading | no | 18 | 9 | - | hero padding 0, "brings" container 1280 without side padding |
| 1526:129213 | Sportsman | no | 3 | 18 | 0 | gaps 80 |
| 1526:129748 | Primeform | no | 9 | 14 | 0 | pricing built from groups |
| 1526:130226 | Plotara | no | 6 | 17 | 0 | gaps 80 |
| 1526:130721 | Childcare robotics | no | 8 | 6 | 0 | gaps 80, FAQ head wrapper |
| 1526:131249 | AI Human Rights Stack | no | 8 | 7 | 0 | gaps 80, FAQ head wrapper |

## 1. Rules (target)

| # | Rule | Value |
|---|---|---|
| R1 | Frame | `Formee tool · <Tool> · 1921` (vertical) = `Formee / Nav` (Theme=On hero) + `Body` (Main + Footer) |
| R2 | Section names | `Section / Hero, Statement, Journey, Features, AI, Principles, Roles, What it brings, Pricing, FAQ, More for <Industry>` |
| R3 | Section | padding 96 top / 96 bottom, no side padding, fill transparent or neutral/50 band |
| R4 | Container | 1376 wide, padding 0 / 48 (content 1280). No 1920 wrappers, no `:margin` padding wrappers |
| R5 | Hero | Container horizontal, padding 48 all, gap 56, copy column 612 (same as web), film 551 pushed right (space between) |
| R6 | Section header | `Formee / Section Header` Align=Left Size=48, width 960 (no raw title frames). Statement uses Size=56 |
| R7 | Header → content | gap 40 (Pricing blocks 56, More for title → list 32, Statement title → pills 40). First guess was 48; corrected after measuring the web without the reveal offset (40 in 39 places, 48 in 14) |
| R8 | Features | Article = horizontal gap 56, `Formee / Feature Copy` 612 + visual 612; rows gap 128 |
| R9 | Pricing header | `Landing / Section Header` width 880 |
| R10 | FAQ | Container horizontal gap 56: title column 510 + list 714 of `Landing / FAQ Item` instances |
| R11 | More for | title (Section Header, no description) + list gap 32; cards = `Formee / More Tool Card` (new, 1573:31891), 3 per row, gap 16 |
| R12 | Tokens | every text has a text style, every solid colour is a variable |

## 2. Steps

1. R1 wrap the 14 "Body" frames and rename them.
2. R2 section names.
3. R3 / R4 remove 1920 and `:margin` wrappers, fix Grading container.
4. R5 hero.
5. R6 / R7 / R9 headers and gaps.
6. R8 features (Crew OS, Course Design to Feature Copy, Feature Copy widths 612).
7. R10 FAQ items to instances.
8. R11 More for list items to one component.
9. R12 text styles and colour variables.
10. Screenshot check per frame.
11. HTML: apply the same rules where the web differs (see section 4).

## 3. Progress (Figma) · done 2026-12-02

- [x] 1 14 "Body" frames wrapped as `Formee tool · <Tool> · 1921` with `Formee / Nav` (same instance as HR Module).
- [x] 2 All sections renamed to the standard names.
- [x] 3 1920 wrappers removed (HR AI / Pricing / FAQ, Crew OS / BlueGen FAQ), 6 padding wrappers turned into gaps, Grading container 1280 → 1376 p48. 5 sections were left-aligned after unwrapping; all sections now centre their container.
- [x] 4 Hero: padding 48 on all 16 (Lumina and Grading were 0, so 96 shorter), gap 56, copy 612, film right.
- [x] 5 37 raw titles → `Formee / Section Header` (Size 48, FAQ Size 40). Header width 960 (3 were 1280). Pricing header 880 on 15 (were 720 to 1280). Gaps: 50 sections set to 40.
- [x] 6 Features: Crew OS and Course Design copy (8 rows) → `Formee / Feature Copy`; Course Design rows grid → horizontal 56; BigBrother / Watchdog / HR copy 526 to 584 → 612, visual → 612.
- [x] 7 FAQ: 72 raw items → `Landing / FAQ Item` (first Open, rest Closed, answers from the FAQ all open frames, 0 missing); FAQ grid → horizontal 56; first item top line on all.
- [x] 8 More for: 33 raw cards → `Formee / More Tool Card`; HR stray 1px group removed.
- [x] 9 Tokens: 421 texts got a text style, 46 colours got a variable. Fixed 2026-12-03: the pass had changed the look in places (21 paint opacities lost when binding, 56 texts got a style with different letter spacing or case); those were restored from the original tool frames, so 365 styles and all 46 variables stay. Left raw on purpose: small labels inside feature illustrations (9 to 13px, no matching style) and illustration tints (28 colours that come from industry colour mixes).
- [x] 10 Spot checks: HR hero / FAQ / More, BigBrother and Course Design features, LMS FAQ / More, Grading and Crew OS full frames.
- Found and fixed on the way: the "We will email you when … launches." hint said "Marking & Grading Tool" on 13 frames; contact-only tools (BigBrother, Aegis, Sportsman, Childcare robot) showed Get notified, now "Talk to our team" like the web (override on the Launch Updates button, hint hidden).
- Not changed (product-specific): Primeform and Plotara pricing (own plan structure), feature illustrations.

## 4. HTML differences found (to apply after Figma)

Measured on tool.html at 1920 (zoom 1):
- Section titles start 116 from the section top (96 + 20) except Features and FAQ (96). Figma: 96 everywhere.
- Header → content gap is 20 (photos, AI bento / minis, SMS views), 40 (feed, ask, org chart, phases, rules, day, sign-off, stages, gates, statement pills) or 48 (flow, semester, record, zones, modes, lanes, handoff, spec). Rule R7: 48.
- BlueGen / Grading "cards" overlap the title by 20 (negative gap).
- Section header description max width: web 640, Figma component 560.
- FAQ title column: Childcare and AI Human Rights Stack 96 tall (title wraps), others 48.

## 5. Progress (HTML) · done 2026-12-02

- [x] Header → content 40 on every tool page (store.css, end of file): flow, semester, record, zones, modes, lanes, spec, handoff 48 → 40; BlueGen and Grading cards 0 → 40.
- [x] Contact-only pricing: sales buttons 48 → 56 (same as other pricing blocks).
- [x] More for cards gap 12 → 16.
- [x] Checked on all 16 tool pages at 1920: every header → content gap is 40, pricing 56, More for 32 / 16; no horizontal scroll, no console errors.
- Already the same, no change: hero columns 612 + 612 with gap 56, FAQ first item top line, section padding 96.
- Open question: section description max width is 640 on the web and 560 in the Figma Section Header component. Not changed; pick one.
- Note: the 116 title offset and "20" gaps in section 4 were the scroll reveal (translateY 20) not yet played in the measuring frame, not real spacing.
