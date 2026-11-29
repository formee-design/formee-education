# Formee.com Figma 컴포넌트화 작업 계획 (2026-11-27)

대상: FME_AI-Social-Media_For-Design-Team, Section `Formee.com`(1074:147857)의 7개 페이지
(home 1080:37, home 1921 1209:72325, industries 1165:228, HR 1177:472, HR Module 1178:472, pricing 1222:1096, contact 1229:227)
컴포넌트 보관 위치: Section `원본 컴포넌트`(1074:148531, 같은 페이지)

## 원칙 (레퍼런스 Pulse 랜딩과 동일)
- ♻️ components 페이지에 있는 컴포넌트를 먼저 쓴다. 랜딩 크기에 맞추는 건 인스턴스 오버라이드로(레퍼런스도 `Actions / Button`을 46~48px, r10, Landing/* 글자 스타일로 오버라이드해서 씀).
- 반복 블록은 기존 컴포넌트 조합 + 새 컴포넌트(`Formee / 이름`)로 만든다.
- 애매한 것(기존 컴포넌트에 변형을 많이 추가해야 하거나, 비슷한데 다른 것)은 만들지 않고 목록으로 보고.
- 바꾼 뒤 페이지마다 크기 비교 + 캡처로 확인. 어긋나면 되돌림.

## 단계
0. 글자 스타일: 섹션 안 Text/xl Regular → Landing/16 Regular, Text/xl Medium → Landing/16 Medium, Text/2xl Regular → Landing/18 Regular (값이 완전히 같은 것만, 스타일 자체는 합치지 않음)
1. 버튼: `Button / *` 프레임 → `Actions / Button` 인스턴스 (짙은 버튼 = Primary + neutral/900, 흰 버튼 = Secondary)
2. 결제 주기 탭(Tab List - Billing period / Pricing view) → `Editor / Segmented Toggle` (HR 페이지 1190:1167과 동일하게)
3. 작은 라벨 칩(Save 20%, Recommended 등) → `Feedback / Status Chip`
4. 가격 카드 기능 줄(Item / …) → `Landing / Plan Feature`
5. 가격 카드 → 새 `Formee / Pricing Card` (1, 3, 4 조합), 홈 2개 + Pricing 페이지 교체
6. FAQ 줄 → `Landing / FAQ Item` 맞는지 확인, 안 맞으면 애매 목록
7. 그 밖의 반복 카드(산업 슬라이드 카드, 기능 카드, 단계 등) → 바로 가능한 것만 새 컴포넌트
8. Formee 컴포넌트(Nav, Footer, CTA, Industry card, Industry tool row 등)를 `원본 컴포넌트` 섹션으로 모으기
9. 페이지별 최종 확인, 애매 목록 정리, CLAUDE.md 기록

## 진행 기록
(단계마다 아래에 결과를 적음)
- 0 완료: Text/xl Medium → Landing/16 Medium 115, Text/xl Regular → Landing/16 Regular 28, Text/2xl Regular → Landing/18 Regular 27.
- 1 완료: 버튼 21개 → Actions / Button (짙은 7 = Primary + neutral/900, 흰 12 = Secondary, View HR Module/Crew OS 2 = Secondary + 오른쪽 화살표, 짙게 오버라이드). 크기 그대로.
- 2 완료: Tab List 4개 → Editor / Segmented Toggle (HR 페이지 인스턴스 복제, Save 20% 칩 유지). 246x44 → 221x40 / 207x40 (컴포넌트 크기).
- 3 완료: HR/HR Module 목업 상태 칩 7개 → Feedback / Status Chip (Error/Orange/Green/Orange+icon), 크기·글자 스타일 유지.
- 4 완료: 가격 카드 기능 줄 42개 → Landing / Plan Feature. Pricing 페이지 카드(폭 244)에서 긴 줄은 2줄로 줄바꿈.
- 5 완료: Formee / Pricing Card (1241:5989, Size=Compact|Large × Highlight=Off|On, 속성 Name/Description/Price/Unit/Show from). 홈 2개 + Pricing 카드 12개 교체, 그리드 순서 복구, Enterprise 버튼 줄 맞춤.
- 6 완료: FAQ 31줄(홈 9×2, HR Module 4, Pricing 9) → Landing / FAQ Item (Open/Closed, 글자 스타일·색 동일, 위아래 여백만 32로 오버라이드).
- 7 완료: 새 컴포넌트 Formee / Flow Step(5), Formee / Photo Card(3), Formee / Feature Card(홈 Why Formee 3×2), Formee / Industry Slide(HR 산업 카드 7, 아이콘은 홈과 같은 산업 아이콘 컴포넌트로 교체 가능). Pricing 비교표 셀 45개 → Landing / Compare Cell, Contact 입력칸 6개 → Landing / Form Field(Industry/Tool은 Input Type=Dropdown), HR 캐러셀 화살표 2개 → Controls / Carousel Arrow. 그리드 안 순서 깨진 곳(가격 카드, 단계, Why Formee) 복구.
- 8 완료: Formee / Nav, Footer, CTA, Pricing Card, Flow Step, Feature Card, Photo Card, Industry Slide, Industry card, Industry tool row, Tag / Status, icon / arrow-up-right를 원본 컴포넌트 섹션(1074:148531)에 모아 정렬. 섹션을 Formee.com 위로 옮김(겹침 방지). 비게 된 보드 2개 삭제.

## 애매해서 남겨둔 것 (결정 필요)
1. 홈 히어로 궤도 칩(Education, Childcare, Health, Real Estate): 버튼이 아니라 장식. 그라디언트 유리 칩이라 맞는 컴포넌트 없음 → 새 `Formee / Orbit Chip`로 만들지?
2. Pricing 결제수단 칩(Cards, Apple Pay, Google Pay, PayPal): neutral/100 바탕 26px. Status Chip `icon+Secondary`(neutral/150, 17px)와 비슷하지만 다름 → Status Chip에 색 추가? 새로 만들지?
3. "Recommended" 그라디언트 라벨: Status Chip에 그라디언트 색이 없음.
4. HR Module "AI where it saves time" 카드 4개: 아이콘+제목+설명 구조는 Feature Card와 같지만 글자 스타일(24 Medium / 16 Regular)·간격(40)이 다름 → Feature Card에 변형 추가? 별도?
5. Pricing "Payment, tax and trust" 카드 6개: Feature Card 구조 + 칩/목록 추가 내용.
6. HR / HR Module 가격 카드(번들 줄 포함): Formee / Pricing Card와 구성 다름(툴별 가격 줄, 번들 할인) → 별도 `Formee / Bundle Pricing Card`?
7. HR 툴 카드 안 기능 줄(아이콘 타일+제목+설명, 612px ×6), HR Module 체크 목록들: 아이콘이 컴포넌트가 아닌 벡터라 아이콘 컴포넌트(Lucide)부터 만들어야 함.
8. Safe AI 카드 3개(홈): 그래픽(벡터)·배경 그라디언트가 카드마다 달라서 그래픽을 먼저 컴포넌트로 만들어야 함.
9. 섹션 제목(작은 라벨 + 56px 제목 + 설명): Landing / Section Header(64px, 라벨 없음)와 다름 → Section Header에 Eyebrow·Size 변형 추가?
10. 홈 가격 카드(Compact)와 Pricing 페이지 카드(Large)의 디자인 차이 자체: 하나로 통일할지?
11. View HR Module / View Crew OS 버튼: Actions / Button Primary에 오른쪽 아이콘이 없어 Secondary를 짙게 오버라이드함 → Primary에 icon_right 추가 권장.
12. Contact 입력칸 높이: Landing / Form Field 기준(48, 메시지 160)으로 바뀌어 기존(46, 140)보다 조금 큼.

## 애매 목록 1~3 처리 (2026-11-27)
- 1 완료: 새 `Formee / Orbit Chip` (Label, Show icon, Icon 속성, 기본 아이콘 끔). 홈 히어로 칩 4개 + 홈 1921(숨김) 4개 교체, 위치 그대로.
- 2 완료: 기존 `Tag / Status`를 `Formee / Tag` 세트로 바꾸고 Size=Small(툴 줄 "In design") / Medium(결제수단) 변형 추가, Label 속성 하나로 정리. Pricing 결제수단 칩 4개 교체. 기존 툴 줄 Tag 인스턴스 연결 유지.
- 3 완료: 새 `Formee / Recommended Badge` (Size=Compact|Large, Label 속성). Formee / Pricing Card Highlight=On 두 변형 안의 라벨을 이 인스턴스로 교체 → 홈·Pricing 가격 카드 전부 자동 반영.

## 애매 목록 4~6 처리 (2026-11-27)
- 4 완료: `Formee / Feature Card`를 세트로: Style=Outlined(홈 Why Formee, 기존) / Filled(HR Module "AI where it saves time", neutral/100 바탕, 24 Medium + 16 Regular). AI 카드 4개 교체, 그리드 칸·가로 2칸 span 유지. (원래 카드 중 하나는 보라 틴트였는데 사이트는 무채색이라 neutral/100으로 통일)
- 5 완료: 새 `Formee / Info Card` (Extra=None|Chips|List, Title/Description/Icon 속성). Pricing "Payment, tax and trust" 카드 6개 교체. 아이콘 컴포넌트 5개 새로 만듦: icon / credit-card, receipt, lock, map-pin, coins (rotate-ccw는 기존 것 사용).
- 6 완료: 새 `Formee / Bundle Pricing Card` (Type=Industry|Tool × Highlight=Off|On, Name/Description 속성, 안은 Status Chip·Actions / Button·Plan Feature 그대로). HR 가격 카드 3개, HR Module 가격 카드 3개 교체. HR 카드는 원래 고정 높이(554)로 아래 내용이 잘려 있었고, 지금은 내용만큼(589).
- 원본 컴포넌트 섹션 다시 정렬(아이콘 줄 → Nav, Footer, CTA, 가격 카드들, 카드들, 칩 순).

## 애매 목록 7~8 처리 (2026-11-27)
- 7 완료: 사이트 데이터(data.js) 아이콘 이름대로 아이콘 컴포넌트 5개 새로 만듦: icon / users, calendar-clock, network, book-open, shield-check (id-card는 기존). 새 `Formee / Tool Feature` (아이콘 타일 + 제목 + 설명, Title/Description/Icon 속성)로 HR 페이지 툴 카드 기능 줄 6개 교체. HR Module 체크 목록 12줄 → Landing / Plan Feature.
- 8 완료: 새 `Formee / Safe AI Art` (Type=Privacy|Hosting|Cloud, 그라디언트 배경 + 그림) + 새 `Formee / Graphic Card` (Art 인스턴스 + 제목 + 설명). 홈 2개의 Safe AI 카드 6개 교체, 카드마다 Art Type 지정.
- 그대로 둔 것: 목업 그림 안의 작은 줄(Needs you today 할 일 줄, 지원자 리뷰 목록, 번호 단계 3개)은 일러스트 내용이라 레퍼런스처럼 원래 레이어 유지.

## 애매 목록 9 처리 (2026-11-27)
- 새 `Formee / Section Header` (Align=Center|Left × Size=64|56|48|40, 속성 Eyebrow / Title / Description, Show eyebrow / Show description). 제목 스타일: 64 Display/3xl Medium, 56 Landing/56 Medium, 48 Display/2xl Medium, 40 Landing/40 Medium LH48. 간격: 라벨→제목 16, 제목→설명 사이즈별(64: 24, 56·48: 20, 40: 12).
- 교체 18곳: 홈·홈 1921 각 6(Too many tools, Start with your industry, Every tool by industry, Safe AI 두 줄 색 유지, Simple pricing, Questions answered), Industries 상단, Pricing 4(Simple pricing, Compare plans, Everything you need, Pricing questions), Contact 상단. 페이지 높이 변화 없음.
- 그대로 둔 것: "Formee brings it together."(그라디언트 글자 특수 제목), HR·HR Module 페이지 제목(이미 Landing / Section Header 사용 또는 줄 안 제목: Explore other industries 화살표 줄, More for HR, 기능 섹션 제목+설명 묶음).

## 애매 목록 10~12 결정 (2026-11-27)
- 10 완료(Large로 통일): 홈·홈 1921 가격 카드 8개를 Size=Large로 바꾸고 Compact 변형 삭제(Recommended Badge Compact도 삭제). 그리드 행 높이를 가장 긴 카드 기준 546으로(홈 2개 + Pricing 페이지), 홈 Pricing 섹션(고정 높이) 983 → 1052. 홈 페이지 높이 8599 → 8669. 사이트(HTML) 홈 가격 카드는 아직 이전 크기(이름 20/600, 기능 줄 14px).
- 11 보류: "View HR Module →" / "View Crew OS →" 버튼은 Actions / Button Secondary를 짙게 덮어쓴 상태. 공용 Primary에 오른쪽 아이콘 자리를 추가할지 → 나중에 전체 정리 요청 때 함께 설명하기로.
- 12 완료(48/160): Figma Landing / Form Field 크기 유지 + 사이트 hub.css `.field` 입력칸 높이 46 → 48(var(--spacing-5xl)), 메시지칸 최소 140 → 160px. contact.html에서 48/160 확인.

## 피드백 반영 (2026-11-27)
- 원칙: 랜딩 몇 개 화면에서만 쓰이는 디자인 요소는 굳이 컴포넌트로 만들지 않음.
- 되돌림: 홈 히어로 궤도 칩(Formee / Orbit Chip 삭제, 일반 레이어로), Recommended 그라디언트 라벨(Formee / Recommended Badge 삭제, 가격 카드 안 일반 레이어), Safe AI 카드(Formee / Graphic Card·Safe AI Art 삭제, 원래 패널 그대로 복원), AI where it saves time 카드(Feature Card Filled 삭제, 원래 두 색: 넓은 카드 neutral/100, 좁은 카드 #E3E3F6 70%, 아이콘은 원래 아이콘 인스턴스 색).
- 아이콘 10개(credit-card, receipt, lock, map-pin, coins, users, calendar-clock, network, book-open, shield-check): 모양은 사이트 icons.js(lucide-static 0.469.0)에서 온 것이라 Lucide와 같았지만, 크기(18/20)·선 두께가 파일 규칙과 달라서 Lucide 원본 SVG로 다시 만듦: 24×24, 선 두께 icon/stroke-width(1.6) 변수, 색 neutral/500, SCALE. 쓰인 곳은 원래 색(Payment 카드 neutral/700, 툴 기능 줄 neutral/550)과 크기(20 / 18) 유지.
- 11 완료: Actions / Button Style=Primary에 오른쪽 아이콘(icon / arrow-right, 기본 꺼짐, icon_right 속성) 추가. View HR Module / View Crew OS를 Primary + 오른쪽 아이콘으로 바꾸고 다른 짙은 버튼과 같은 neutral/900 채움. 다른 Primary 인스턴스는 그대로(아이콘 꺼짐).
- 12 완료: Contact 입력칸을 레퍼런스(Pulse Contact 16528:394216)처럼 Landing / Form Field 기본값으로(라벨 16 Medium, 입력 글자 14 Regular, 48 / 160, 레이어명 Field · 이름). Tool의 "optional"은 회색 16 Regular로 유지. 사이트 hub.css .field도 라벨 16 Medium, 입력 글자 14로 맞춤.
- 추가로 되돌림: Formee / Info Card(Pricing 결제 카드 6), Formee / Feature Card(홈 Why Formee 6) → 일반 레이어. 남은 Formee 컴포넌트: Nav, Footer, CTA, Section Header, Pricing Card, Bundle Pricing Card, Flow Step, Photo Card, Industry Slide, Tool Feature, Tag (+ Industry card, Industry tool row). 원본 컴포넌트 섹션 재정렬.
