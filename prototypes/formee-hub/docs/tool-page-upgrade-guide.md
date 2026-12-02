# Tool page upgrade guide (2026-11-30)

다른 컴퓨터의 Claude에게 이렇게 요청하면 바로 이어서 작업 가능:

> `docs/tool-page-upgrade-guide.md` 읽고, `tool.html?id=<slug>` 페이지도 동일하게 다듬어줘. (참고: <Figma 또는 HTML 링크>)

먼저 이 폴더의 `CLAUDE.md`(전체 스펙/금지사항)와 이 문서를 읽고 시작할 것.

## 1. 완료된 페이지 (모범 사례)

| 제품 | HTML | Figma 프레임 |
|---|---|---|
| LMS (기준 모델) | tool.html?id=lms | node 1324:8579 (LMS v2) |
| SMS | tool.html?id=sms | 1295:4291 |
| Lumina for Kids | tool.html?id=lumina-for-kids | 1296:4291 |
| BigBrother | tool.html?id=bigbrother | 1297:4291 |
| Security Watchdog | tool.html?id=security-watchdog | (아직 Figma 미반영) |
| Crew OS | tool.html?id=crew-os | 1293:4291 |
| Course Design | tool.html?id=course-design | (아직 Figma 미반영, 업그레이드 전 버전은 1506:97426) |

- 사이트: https://formee-design.github.io/formee-education/prototypes/formee-hub/ (unlisted, 루트 index에서 링크 금지)
- Figma 파일: https://www.figma.com/design/mbVD7hkDkQGb0wU8NsmOKX
- 아직 업그레이드 안 된 툴: hr-module, crew-os, grading, course-design, aegis, childcare-humanoid-robotics, ai-human-rights-stack, aged-care-platform, plotara, primeform, sportsman, bluegen (pulse는 별도 랜딩)

## 2. 작업 레시피

1. **제품 특징부터 파악**: 카피는 제품 정리 문서(`docs/all-products-summary.md`) 범위 안에서만. 없는 기능을 지어내지 않는다.
2. **페이지 구조를 제품 성격에 맞게 재설계**: HR Module 템플릿 복붙 금지.
   - 예: LMS = 학기 타임라인(`semester`), SMS = 기록 흐름(`record`), Lumina = 연령 밴드(`lanes`/`modes`), BigBrother = 구역 지도(`zones`), Watchdog = 규칙/승인(`rules`).
   - 사인오프 원칙 + 역할은 두 개의 아이콘 카드 리스트 대신 하나의 `handoff` 표로 병합.
   - 아이콘만 있는 카드 그리드는 지양, 실제 화면/표/차트를 보여주는 형태 선호.
3. **기능 그래픽은 제품마다 다르게 새로 그리기** (`scenes.js`에 `<prefix><Name>` 추가, 예: lmRubric, smLedger, luBands, bsMatrix, wdHold).
   - 작은 카드 1장에 갇히지 말 것: 스테이지 위 차트, 표, 지도, 사진 위 화면 등.
   - 정지 그림만: `feature.still: true` + `.scene--free`. 빌드인/호버 인터랙션 없음 (툴 페이지 CSS가 애니메이션 차단).
   - 색은 채도 낮은 badge 토큰(`--c1`/`--c2` 오버라이드)만. 사진은 의미 있을 때만, 없으면 사진 placeholder.
4. **히어로**: 모든 툴 페이지 공통 `tp-frame tp-frame--light` "Product film coming soon" 회색 창 틀 (산업별 `data-ind` 색).
5. **데이터**: `data.js`의 해당 제품 `page`를 수정, 교체된 값은 그 제품의 `archived`에 보관.
6. **기록 + 검증**: 이 폴더 `CLAUDE.md` changelog에 한 줄. 1920폭에서 `docs/qa.js` 실행(이슈 0), 가로 스크롤 없음, 콘솔 에러 없음, em/en dash 없음.

## 3. 섹션 타입 (pages.js)

- journey: `semester`, `record`, `lanes`, `zones`, `modes`, `phases`(Course Design: 승인으로 열리는 4단계), `orgchart`(Crew OS: 설명 한 줄 → AI 팀 조직도)
- AI: `feed`, `specimen`, `minis`
- extra: `handoff`, `roles`, `views`
- principles: `rules`
- 산업 페이지 행 그래픽: 제품에 `rowScene: '<sceneName>'` 지정 시 정지 scene 표시 (HR/Sales/Security/Education 완료)

## 4. Figma로 옮길 때

- 헤드리스 Chrome `--dump-dom` → CSS/이미지 인라인한 HTML → html_to_figma (전체 페이지 캡처, cssSelector는 504) → use_figma로 대상 프레임에 이동.
- 컴포넌트 재사용: `Formee / Check Item` (1328:8727), `Formee / Feature Copy` (1328:8733).
- 텍스트 스타일 + 색 변수 바인딩 필수, 하드코딩 금지.
- 간격은 auto-layout gap으로. 캡처가 만든 `:margin` padding 래퍼는 풀어서 부모 gap으로.
- 캡처 시 깨지는 것(color-mix, repeating gradient, inset shadow 테두리, 점선)은 Figma에서 다시 그리기.
- 지정한 프레임 외 다른 부분은 건드리지 않음. 섹션을 다른 페이지로 옮기지 않음.

## 5. 공통 규칙

한국어로 대화 · em/en dash 금지 · 토큰만 사용 · 아이콘은 Lucide(icons.js) · push는 요청 시에만 · 다른 사람 작업 건드리지 않기.

## 6. 미리보기 / 배포

- OneDrive는 프리뷰 서버가 못 읽음 → 스크래치패드 복사본을 rsync 후 8760 포트로 서빙.
- 배포: origin/main 기준 임시 worktree에 이 폴더를 `prototypes/formee-hub/`로 rsync → commit → push (로컬 main은 pull/stash 하지 않음).
