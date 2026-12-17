# Glossary and rules for the English summary (12/16)

The source is an internal review of Formee's products, written in Korean by the design team for Zubair (the founder) and the team.
The English version is for the same readers, plus English-speaking staff. Translate meaning faithfully; do not add, drop or soften facts.

## Rules
1. Output keeps every HTML tag exactly: same tags, same attributes, same order and count. Translate only the text between tags.
   Never translate inside `<code>…</code>`, URLs, file names, paths, slugs, IDs (D-08, OPEN-18), version numbers or numbers.
2. Plain, direct English in short sentences. Australian/British spelling (organisation, colour, licence as a noun, centre).
   Note-style fragments stay fragments ("코드 없음" → "No code"). Do not turn notes into marketing copy.
3. No em dashes or en dashes in the prose. Use commas, colons, full stops or brackets. Keep "~" ranges as they are (A$33~99) and the middle dot "·" where the source uses it as a separator.
4. Text already in English (product copy, quotes from docs, prices, plan names) stays exactly as it is.
5. Product, company and place names stay as written: Formee, SCEI, SCEI-HE, Formee Express, Zubair, Yejin, Pulse, HR Module, Crew OS …
   Korean product nicknames get their English form if one is given in the text; otherwise romanise.
6. Dates like 12/16 or 11/28 stay as they are (they mean month/day in 2026). "12/16 업데이트" → "updated 12/16".
7. Currencies and amounts unchanged: $, A$, RM, ₩, US$. "월" in prices → "/mo", "연" → "/yr", "연간" → "annual", "할인" → "off" (20% 할인 → 20% off).
8. Korean quotes of Korean text: translate the quote. Quotes of English source text: keep the original English.
9. Keep numbering, bullet labels and "label: value" shapes. Keep the label short (it is shown as a bold label).
10. If a segment is only a fragment (split by a tag), translate it so it reads correctly when joined with the neighbouring text.

## Fixed terms
| Korean | English |
|---|---|
| 전체 제품 정리 | All products summary |
| 최종 업데이트 | Last updated |
| 전체 한눈에 보기 | Overview |
| 제품 한눈에 보기 | Products at a glance |
| 총 N개 | N in total |
| 문서 목차 | Contents |
| 제품별 정리 | Product by product |
| 정리 보기 | View summary |
| 산업 · 종류 | Industry · type |
| 한 줄로 | In one line |
| 실제 상태 | Actual status |
| 테스트 서버 | Test server |
| 가격 (사이트) | Price (site) |
| 코드 일부 동작 | Partly working code |
| 코드 있음 | Code only |
| 문서만 | Docs only |
| 실제 운영 | Live |
| 읽은 파일 | Files read |
| 무엇인지 | What it is |
| 누구를 위한 것인지 | Who it is for |
| 핵심 특징 | Key features |
| 주요 기능 | Main functions |
| 소구점 · 숫자 · 가격 | Selling points · numbers · prices |
| 가격 한눈에 보기 | Prices at a glance |
| 규정/컴플라이언스 주장 | Regulatory / compliance claims |
| 코드 실제 상태 | Actual state of the code |
| 디자인 시각 자료 | Design visuals |
| 근거 없거나 문서끼리 안 맞는 부분 | Unsupported or conflicting points |
| 업종 / 겹침 | Industry / overlap |
| 다른 Formee 제품과 겹침 | Overlap with other Formee products |
| 이름 / 브랜딩 | Name / branding |
| 사이트 배치안 | Proposed site layout |
| Zubair에게 확인할 것 | To confirm with Zubair |
| 가장 큰 리스크 | Biggest risk |
| 제품 이해 | Understanding the product |
| 사실 확인 | Fact check |
| 추가 메모 | Extra notes |
| 사이트 반영 | On the site |
| 결정 필요 | Decisions needed |
| 용어 설명 | Glossary |
| 화면 자료 | Screens |
| 화면 캡처 | screenshot(s) |
| 목업 | mockup(s) |
| 시안 | design option / concept |
| 실제 서비스 화면 | Live product screens |
| 화면 캡처 있음 | Screenshots available |
| 화면 코드 + 목업 | Screen code + mockups |
| 화면 코드 있음 | Screen code only |
| 목업만 | Mockups only |
| 볼 수 있는 화면 없음 | Nothing to see yet |
| 화면 확인 안 됨 | Screens not checked |
| 추가 / 업데이트 (date chips) | Added / Updated |
| 산업 | industry |
| 단독 제품 | standalone product |
| AI CRM 에디션 | AI CRM edition(s) |
| 업종 공통 (Across Industries) | Across Industries |
| 사이트 / 허브 | the site / the hub |
| 사람이 결정 | people decide |
| 승인 | approval |
| 근거 없음 | no source / unsupported |
| 문서 제안가 | price proposed in the docs |
| 출시 임시가 | interim launch price |
| 현장 견적 | quoted per site |
| 미정 | not set / TBC |
| 보관 | archive(d) |
| 사용자 결정 / 사용자 요청 (the design team member who asked) | user decision / user request |
| 보조 에이전트 | helper agent |
| 우리 팀 | our team |
| 과목 (higher education) | unit |
| 교원 비율 | academic staff to student ratio |
| 수납 | fee collection |
| 연금번호 | super number |
| 화면: (chip prefix) | Screens: |
| N장 (images) | N images / N screens |
| 일관된 말투 | Consistent tone |
| 정리 보기 (link "2-26 정리 보기") | View 2-26 → write as "2-26 summary" |

## Attributes
Korean inside tag attributes (href="#…", id, title="…") must stay byte for byte inside the segment. Tooltips (title) are translated in a separate pass, and anchors must keep the Korean ids so links still work.
