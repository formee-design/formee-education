# 제품 페이지 문서 대조 결과 (2026-11-30)

기준: `docs/all-products-summary.md` (대표님 제품 폴더 12개 정리). HR Module은 `Others/HR Build/HR_Module_Concept_Document_v1.docx`, Crew OS는 CrewOS README·제안서와 대조. 읽기만 했고 아직 아무것도 고치지 않음. 줄 번호는 data.js / scenes.js 기준.

참고: Human Rights Stack 정리본(`aged-care-ai-human-rights-stack-summary.md`)은 찾지 못해 표 1행, 3장, 원본 빌드 요구서로 대조함.

## 0. 공통 (여러 페이지에 걸친 것)

| 심각도 | 위치 | 문제 | 수정안 |
|---|---|---|---|
| 중간 | data.js 4268·4273·4278, pages.js 195·380 | "Every tool starts with a 14-day free trial": 상담형(BigBrother, Aegis, Childcare, Sportsman)은 체험 없음. 실제 배포 0인 제품도 많음 | CTA 결정(대표님 확인 1번) 후 일괄 수정. 임시: "Most tools start with a 14-day free trial." |
| 중간 | data.js 4271, site.js 194, pages.js 462 | "Privacy and compliance are built into every Formee tool": compliant 금지 원칙과 충돌 | "Every Formee tool is designed with privacy in mind from the start." |
| 낮음 | data.js 4267 | "{tools} AI tools across 8 industries": 산업 수가 바뀔 수 있음 | 숫자 자동 계산 유지 또는 숫자 빼기 |

## 1. Security

### 산업 문구 (1248~1253)
- 중간: desc에서 "Security Watchdog" 이름 사용. 문서는 "Watchdog". 수정안: `AI camera safety for service stations with BigBrother, robot guards watched by people with Aegis, and oversight for the AI agents running your business with Watchdog.`

### BigBrother (1257~1673)
**잘못된 정보**
- 높음: 실제 대시보드 캡처 5장(heroShot 1673, 기능 줄 1336·1346·1356·1366)에 문서가 빼라고 한 기능이 보임: "Weapon detection (knife/gun, gunshot)", "Scream, glass break, gunshot sounds", "stolen-plate matches", "POS exceptions", 오픈소스 이름 "Frigate"
- 높음: 캡처 5장 모두 오른쪽 위에 실명 "Zubair Owner · Executive"
- 중간: 캡처 속 "No-sale without customer · pos no sale", "Till-open demand"(POS 연동은 목업)
- 중간: 이름 "BigBrother"(문서는 짧은 칩 "Site Safety AI" 제안, 감시 상징 이름 리스크)
- 낮음: 캡처 속 KPI "Mean time to acknowledge 6m 50s", "47 open incidents"가 성과처럼 보임

**빠진 소구점**
- 히어로 desc(1263)에 "evidence kept in Australia" 없음
- FAQ "Where is footage kept?"(1430)에 Azure 호주 리전, 약 31일 후 삭제 내용 없음
- "기존 CCTV를 실시간 안전 센서로" 앵글 없음

**괜찮은 점:** 주유소 특화, duress 알림, P1 관제센터 경유, 000 자동 발신 안 함, 얼굴인식 없음, 상담형 가격

**수정안:** 캡처 4장 → 보관된 일러스트 `bsRoute`, `bsIncident`, `bsSwitch`, `bsForecourt`로 되돌리고 heroShot 제거(또는 이름·무기·POS·Frigate를 가린 재촬영본). desc 끝 `..., with evidence kept in Australia.` FAQ 답 `On the recorder at each site and in Microsoft Azure Australia regions. Only events and short clips go to the cloud, and clips are deleted after a set time unless they are on legal hold.`

### Watchdog (1676~2091)
**잘못된 정보**
- 중간: 이름 "Security Watchdog"(1678·1679·1682·1838·1850). 문서는 "Watchdog", Security가 붙으면 카메라 보안으로 읽히는 게 가장 큰 리스크
- 낮음: "Every agent action, checked and on the record."(1868), "Every model call and tool call passes through one place"(1793): 실제로 막을 수 있는 건 게이트웨이·프록시를 지나는 호출뿐

**빠진 소구점:** FAQ "Which systems does it connect to?"(연동 범위) 없음

**괜찮은 점:** summary, 히어로, 기능, AI 카드, 대상 카드가 문서 배치안과 거의 같음. 0.04 s, 33개 업종, 벤더명 없음

**수정안:** 이름 `Watchdog`. statement `Risky agent actions, held and on the record.` FAQ 추가 Q `Which systems does it connect to?` A `The pilot covers accounting software, a generic HR connection, Microsoft 365 and endpoint tools. Others connect through the event API.`

### Aegis (2092~2352)
**잘못된 정보**
- 중간: 하이라이트 "24/7 operations team"(2107): 실제 관제팀·면허 파트너 없음, "never sleeps"류 과장 금지
- 중간: statement "A guard service watched around the clock."(2289): 면허 경비 서비스를 운영하는 것처럼 읽힘
- 낮음: desc 끝 "so your own team responds only to real events"(2099): 효과 약속처럼 들림

**빠진 소구점:** 큰 누락 없음. site.js TOOL_ICON에 aegis 아이콘 없음(기본 아이콘으로 나옴)

**괜찮은 점:** Iron Man, 로봇 업체명, 가격, 성능 수치, 미국 시장 언급 없음

**수정안:** 하이라이트 `["People decide", "Trained operators check every alert before anyone acts.", "headset"]`. statement `Robots on patrol, checked by people.`

## 2. Education

### 산업 문구 (408~414)
- 중간: "five AI tools"(413): SMS에는 AI 없음, 숫자도 바뀔 수 있음. 수정안 `From a kids learning app to the systems that run a higher education provider: tools for learning, teaching and student administration.`

### LMS (416~677)
**잘못된 정보**
- 중간: FAQ "Units can link out to other systems you already use."(641~642): 링크아웃은 Moodle만 됨. 수정안 Q `Can we keep using Moodle?` A `Units can link out to Moodle. Deeper integration is on the roadmap.`
- 중간: AI 섹션 제목 "Drafts that save staff hours."(574): 시간 절약은 효과 주장. 수정안 `Drafts for staff to check.`
- 낮음: "limited to approved regions"(638) → `approved Australian regions`(근거 있는 강점)
- 낮음: "shown when a student is struggling"(568) → `in distress`(위기 단어 감지일 때만 동작)

**빠진 소구점:** 표절 검사 없다는 FAQ(`There is a slot for a similarity provider. One is not included yet.`), AI 요청마다 결정·비용 기록, SMS와 함께 쓰는 제품이라는 점(desc에 `working alongside the Student Management System`)

### SMS (678~895)
**잘못된 정보**
- 중간: FAQ 정부 보고(882~883) "Talk to the Formee team about direct submission": 제출 기능 없음. 수정안 `It holds the data fields reporting needs. Direct government submission is planned for a later phase.`
- 중간: desc(684)에 "higher education providers" 대상이 빠짐(긴급 수정 항목이었음). 수정안 `Admissions, enrolment, classes, fees and placements for higher education providers, from one student record shared by a staff portal and a student portal.`
- 낮음: "land in the inbox"(835): 이메일 실제 발송 안 됨 → `show up as in-app alerts`
- 낮음: scenes smLeads(708) 업로드 링크 아이콘이 끊긴 링크(link-2-off)

**빠진 소구점:** 유학생 서류(여권, 비자, OSHC) 관리가 기능 카드에 없음, TFN·여권번호 암호화 저장과 감사 로그 강점 없음

### Lumina for Kids (897~1198)
**잘못된 정보**
- 중간: 실제 캡처 `lumina-ask.png`(1020): 서로 다른 질문에 같은 템플릿 답이 반복(시뮬레이션 AI 증거), 아이 이메일 "mia@example.com" 노출. 기능 문구 "short, age-fit answers"와 안 맞음 → 일러스트 luAsk로 되돌리거나 새 캡처
- 중간: FAQ 가격(1119) 단정형, 플랜 foot은 "Suggested prices, pending confirmation"
- 중간: 근거 없는 플랜 항목 "School-wide reports"(1190), "Pro adds reports and more classes"(1178), "Help with set-up"(1191)
- 낮음: 히어로 캡처에 아직 안 되는 "Learn" 타일이 크게 보임, Schools 카드 사진이 childcare.jpg(Childcare 로봇과 혼동)

**빠진 소구점:** 가장 큰 누락. 위험 신호(자해, 학대) 감지 시 헬프라인 안내와 보호자 알림. 수정안 AI 카드 `Help when it matters` · `Worrying messages show helpline details and alert a grown-up.`

**괜찮은 점:** 아동 개인정보 문구(동의, 내보내기·삭제, 아이 비밀번호 없음, AI라고 밝힘)가 문서와 정확히 일치

### Marking & Grading (1199~1216) · Course Design (1217~1234)
- 중간: Course Design "for schools, colleges and course providers"(1223) 근거 없음. 일러스트 course에 "Aligned to curriculum" 칩(근거 없음), "10-week unit"(LMS 초안은 13주와 어긋남)
- 낮음: Grading summary "AI-assisted grading."이 LMS FAQ "AI does not decide grades"와 긴장 → `AI marking drafts, checked by teachers.`
- 참고: Education 번들에 LMS와 Grading·Course Design이 같이 들어 있어 같은 기능을 두 번 파는 구조(대표님 확인 10번)

## 3. Sports · Real Estate · Childcare

### Childcare Humanoid Robotics (2382~2612, scenes 908~948)
- 중간: 히어로 일러스트 ccHero(910~911) "Tidy the block corner · Done", "Fetch art supplies · Done", 칩 "Running": 정리·물건 가져오기가 이미 되는 것처럼 보임(문서상 빼야 할 주장) → `Planned` / `Next`, 칩 `Trial` 또는 `Example`
- 낮음: "Changes need two approvals"(918)는 학습 업데이트에 해당 → `Your team approves every change`
- 낮음: FAQ 로봇(2600~2601)에 "We are still assessing hardware." 빠짐, 안전 기준(2604~2605)에 "Not yet." 빠짐
- 빠진 소구점: `ai` 섹션이 order에 없음. "사람이 통제한다"의 가장 강한 근거인 피드백 + 2인 승인 + 즉시 롤백이 안 보임. 수정안 AI 카드 4개: Task helper, Feedback loop, Daily report, One-step rollback

### Primeform (3253~3536)
- 낮음: 가격(29/79/199/999)은 작업 로그와 일치하나 덱 가격과 어느 쪽인지 대표님 확인 대기
- 낮음: "Youth load caps across teams"가 Pro에만 있음(대표 기능인데 하위 플랜에서 빠짐)
- 낮음: 일러스트 "Back from injury, 30 minutes advised"(795)는 의료 지시처럼 읽힘 → `minutes set by the physio`

### Sportsman (3538~3804)
- 중간: statement "Six zones, one view of every player."(3576): 6구역 해석 미확인, 빼기로 한 슬로건과 비슷 → `Extra eyes on every zone of the field.`
- 낮음~중간: "Only a medic can remove a player"(3669, scenes 852) → `A player comes off only after medical sign-off`
- 낮음: 일러스트 spZones에 Athletics, Netball, Cricket(첫 지원은 football 계열), "Heat and breathing checks"(3720) → `Radar and thermal screening when a player is still.`
- 빠진 소구점: 주니어 코칭 + 아동 보호 축(WWCC 코치 책임, 1:1 대화 금지, 동의 없으면 얼굴 블러, 부모 앱)이 거의 없음

### Plotara (2962~3229)
- 중간: "Buyers and owners use it free of fees to the professionals they choose."(3134) 뜻이 불분명하고 소비자 $15 구독과 충돌 → `Buyers and owners subscribe. Agents, trades, lenders and insurers join to serve them.`
- 낮음~중간: "Plotara is built for several markets."(3172) → `planned for several markets ... some features need local approval first.`
- 낮음: 집주인 연락 FAQ(3175)는 코드상 전부 잠금 상태 → `Not yet. Where local rules allow it, ...`

산업 문구(Childcare, Sports, Real Estate)는 모두 문제 없음.

## 4. Sales · Health · HR

### BlueGen (3827~4045)
- 높음: principle "Audiences are never built from health, cultural background or social media likes."(4023~4024): 코드에 실제로 문화 배경·건강 관심사·좋아요 필터가 있어 사실과 반대. 대표님 결정(18번) 전까지는 이 항목을 빼는 걸 권장
- 중간: "Do-not-contact"(3890, scenes 255)는 정부 Do Not Call Register 조회처럼 읽힘. 실제는 내부 수신거부 목록만 → `Your opt-out and suppression lists applied on import`
- 중간: 동의 책임 FAQ(3996)에 "but it cannot confirm how they were collected." 빠짐
- 낮음: journey "Enrich"(3867): AI는 전부 목업 규칙, 문서 안은 "Score" 단계. "Daily batches sent to a file or your CRM"(CRM은 목업). 일러스트 "places open for 2026"(시점 지남)
- 빠진 소구점: 고객사별 운영 도구라는 정체("for each campaign" → "for each client"), "never the same lead twice", 연락처 마스킹, 조용한 시간·연락 횟수 제한, "Built for five industries"인데 카드 3개

### Pulse (4056~4075)
- 낮음: "Schedule posts to every channel"(4071): 실제 연동은 Meta만 → `Plan and schedule posts from one place.`

### AI Human Rights Stack (2636~2905)
- 중간: 검증 안 된 목표를 사실처럼 단정: "video never leaves the building"(2650·2774·2874), "can never be switched off"(2687·2892), "cannot be secretly changed"(2759) → "designed so ..." 형태로
- 낮음: "stops within about a minute"(2784)는 테스트 기준을 성과처럼 씀
- 확인: 공통 가격(US$29~)이 붙어 있는데 엣지 장비가 필요한 제품이라 상담형으로 할지 대표님 확인

### HR Module (21~216)
- 중간: FAQ "Start a 14-day free trial"(213): 개념 문서상 아직 빌드 전, 원래 사내 포털 → `Request a demo and the Formee team will walk you through it.`
- 낮음: "Clock-in records with late and overtime flags"(121): 출퇴근 기록 백엔드 없음. "with the share of casual staff checked"(178) 근거 못 찾음
- 참고: AI 이메일, 행사 AI 제안, 리뷰 어시스턴트는 개념 문서에 없음(디자인 프로토타입 기준이면 문제없음)

### Crew OS (219~402)
- 중간: FAQ "Start a 14-day free trial"(398): 모델 호출, 배포, 결제 없음 → `Request a demo and the Formee team will set up a sample team for your business.`
- 낮음: "Crew OS" 이름은 상표 검색 전 내부 이름. "Templates for 20 industries"(295·394)는 17개가 초안 → `Templates starting with childcare, aged care and retail, with more industries on the way`. 일러스트 "94% without a person"(234)은 시뮬레이션 수치

산업 문구(Sales and Marketing, Health, HR)는 문제 없음.

## 5. 우선순위 (먼저 고칠 것)
1. BigBrother 실제 캡처 5장: 실명(Zubair), 무기·총기·도난차·POS·Frigate 노출
2. BlueGen "never built from health, cultural background ..." (사실과 반대)
3. Lumina Ask 캡처(템플릿 답 반복, 아이 이메일)와 근거 없는 플랜 항목
4. Childcare 히어로 일러스트 "Done / Running"
5. "Security Watchdog" → "Watchdog", Aegis "24/7 / around the clock"
6. SMS 정부 보고 FAQ, desc 대상 복원 / LMS "other systems" FAQ
7. 공통: 14일 무료 체험, "compliance" 문구
8. Human Rights Stack "never" 단정 표현
9. 빠진 강점 추가: Lumina 위험 신호 알림, Childcare AI 카드, Sportsman 아동 보호, BigBrother 호주 보관, Watchdog 연동 FAQ, LMS 표절 FAQ, SMS 유학생 서류·암호화
