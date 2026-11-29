# Industries · 제품 상세 페이지 작업 계획 (2026-11-28)

근거: `docs/all-products-summary.md` (대표님 제품 폴더 12개 정리). 틀은 HR 산업 페이지 + HR Module 툴 페이지와 같게.
작업은 전부 로컬. 바뀐 이전 문구는 data.js 각 항목의 `archived`, 뺀 제품은 산업의 `archivedProducts`에 보관(화면에 안 나옴).

## 원칙
- 카피는 영어, 문서에 근거가 있는 기능만. 숫자(테스트 개수, 응답 시간, 가용성, 업계 통계), "compliant / certified", 로봇 업체명, 고객사·장소 실명은 쓰지 않음
- 공통 약속: AI suggests, people decide
- "In design" 표기 금지
- 툴 페이지 구성: hero(일러스트) · journey · 기능 4줄(일러스트 4) · AI 카드 4 · 대상별 카드 3(사진) · 가격 · FAQ · 같은 산업 다른 툴 · CTA
- 일러스트: 기존 `bx-*` / `ui-*` 부품만 써서 scenes.js에 추가. 이름, 숫자는 연출용 가짜 데이터
- 하드웨어·서비스형(Aegis, Childcare robot, Sportsman, BigBrother)은 가격 카드 대신 "Talk to sales" 띠 (`pricing: 'contact'`)
- 이름, 산업 이동처럼 대표님 결정이 필요한 것은 바꾸지 않고 마지막 보고에 모음

## 단계
0. 코드: `pricing: 'contact'` 지원(툴 페이지 히어로 버튼 Request a demo + Talk to sales, 가격 띠 대신 상담 띠, 산업 번들에서 제외)
1. Health: aged-care-platform 보관(Human Rights Stack으로 통합), Health 산업 문구, Human Rights Stack 일러스트 5 + 사진 3
2. Security: Watchdog 페이지 새로(AI 에이전트 감독), BigBrother 페이지를 주유소 카메라 안전으로, Aegis 새 툴 추가(로봇 + 관제 서비스, contact)
3. Education: LMS, SMS, Lumina 페이지. Marking & Grading, Course Design은 별도 자료가 없어 한 줄 문구만 정리
4. Sports: Primeform 페이지, Sportsman 새 툴 추가(contact)
5. Real Estate: Plotara 페이지
6. Sales and Marketing: BlueGen 페이지 점검(정리본 기준으로 문구 보정)
7. Childcare: Childcare robot 페이지(contact)
8. 산업 페이지 8개·Industries·홈 Products 문구, 산업 설명의 툴 개수, 번들 정리
9. 전 페이지 확인: 콘솔 오류, 글자 넘침, 일러스트 겹침, 링크
10. Figma: 새로 생긴 산업·툴 페이지 프레임 추가(가능한 범위), 문구 동기화
11. 최종 보고: 결정 필요 목록

## 진행 기록
- 0 완료: `pricing: 'contact'` (히어로 Request a demo + Talk to sales, 가격 카드 대신 상담 띠 `.pr-sales-btns`, CTA Request a demo, 산업 페이지 체험 문구 자동). Security 번들은 PRICING.archivedBundles로 보관
- 추가 규칙(사용자 11/28): 툴 페이지 섹션 순서는 제품마다 달라도 됨 → `page.order` + 선택 섹션 `statement`(한 줄 약속 + 칩), `principles`(3열 원칙 카드). AI 카드 연보라 2장 → 산업 색(--c1), 아이콘은 진한 산업 색(--c2)
- 1 완료: Health. aged-care-platform → health.archivedProducts. Human Rights Stack 일러스트 5(hrs*), 순서 statement → journey → features → extra → ai
- 2 완료: Security Watchdog(AI 에이전트 감독, wd*), BigBrother(주유소, bs*, contact, principles), Aegis 추가(ag*, contact, statement)
- 3 완료: LMS(lm*, principles "Decisions only people make"), SMS(sm*, AI 카드는 자동화 카드), Lumina(lu*, statement). Grading·Course Design은 그대로(별도 자료 없음)
- 4~7 완료: Primeform(pf*, features 먼저), Sportsman 추가(sp*, contact, statement + principles), Plotara(pl*, features 먼저), BlueGen(원격 버전 유지 + principles "What BlueGen never does", FAQ 보강), Childcare robot(cc*, contact, statement + principles)
- 8 완료: 산업 설명 Education, Security, Health, Sports, Childcare. 툴 17개
- 9 완료: 30페이지 자동 점검(넘침, 잘림, 겹침, In design, 대시, 깨진 이미지) 통과. 확인용 일러스트 모음 docs/scenes-gallery.html, 점검 스크립트 docs/qa.js
- 10 완료 (Figma): 새 프레임 20개(산업 7 + 툴 13) + 기존 홈·Industries·Products 프레임 갱신. 남은 것: 가격 카드·FAQ·사진 카드 등 페이지 안쪽 요소는 아직 일반 레이어(컴포넌트 교체 안 함), 스타일이 없는 글자 약 10~25개씩(맞는 스타일 없음), Marking & Grading·Course Design은 상세 페이지가 없어 프레임 없음
- 12 (11/28 오후, 대표님 답변): 실제 캡처(BigBrother 5, Lumina 4), Plotara·Primeform·Lumina 문서 가격, 반복 문구 정리, LMS·SMS SCEI-HE 표기. 자세한 내용은 2026-11-28-report.md 아래쪽
