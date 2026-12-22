# Formee hub 전체 제품 정리 (최종 업데이트 2026-12-22)

## 1. 전체 한눈에 보기

제품 45개를 사이트 산업별로 나눈 표. 단독 제품 26개가 먼저(업종 공통인 Across Industries 2개는 그 끝), AI CRM 에디션 19개가 뒤에 있음. 제품 이름 아래 번호를 누르면 2장의 해당 제품 정리로 이동.
- 테스트 서버: 12/15 전달받은 링크 17개(제품 16개, HR Module 링크는 나중에 따로 받음) + 12/16 10개(제품 9개: Watchdog, Primeform, AgriCore CRM, LegalCRM, Marine and Aquatic CRM, Sports CRM, Lumina for Kids, CloseBird, Zira) + 12/16 HomeReel 1개(폴더와 함께 추가) + 12/17 Crew OS 1개 + 12/17 3개(AI Human Rights Stack 대시보드, PostHub, Aegis 원격 관제 콘솔), 모두 32개(제품 30개). AI Human Rights Stack 주소는 formee.com이 아니라 IP 주소 기반 임시 주소(sslip.io)라 바뀔 수 있음. 12/16에 "Sports CRM (Primeform)"으로 받은 sports-dev는 Primeform, "Sports CRM (BigBrother)"로 받은 bigbrother-dev(Staff·Member)는 Sports CRM 서버(사용자 확인, 주소 이름에 bigbrother가 들어 있지만 BigBrother 제품 아님). 링크가 없는 제품은 "-". 링크는 여기서 열어 보지 않았음(접속 여부 확인 안 함)
- 가격: 12/15 사이트(hub v4) 가격 그대로. 플랜마다 월 요금, 연간 결제가 있으면 괄호 안에 연간 월 환산과 연 합계(사이트에 있는 경우), 그 아래 할인·번들·추가 요금·최소 인원 등 사이트에 적힌 옵션. $는 미국 달러, A$는 호주 달러. 미정이거나 현장별 견적인 제품은 Talk to Our Team

| # | 제품 | 산업 · 종류 | 한 줄로 | 실제 상태 | 테스트 서버 | 가격 (사이트) |
|---|---|---|---|---|---|---|
| 1 | HR Module (2-15) | HR | SCEI·SCEI-HE·Formee Express 사내 HR 포털을 다시 만든 빌드 (채용 + AI 스크리닝, 휴가·결재 6종, 직원 기록, 근무표·출퇴근, HR 문서, 교원 비율) | 코드 일부 동작 (테스트 110 + E2E 31, 문서와 정확히 일치. AI는 규칙 기반, LinkedIn은 가짜 클라이언트로 꺼 둠, 실제 DB 대조·배포 0) | [hr-dev.formee.com/signup](https://hr-dev.formee.com/signup) | Basic $29/mo (연간 $23/mo) · Standard $79/mo (연간 $63/mo) · Premium $199/mo (연간 $159/mo) · Enterprise: Talk to Our Team · 연간 결제 20% 할인 · HR 번들(HR Module + Crew OS) 25% 할인 |
| 2 | Crew OS (2-10) | HR | 회사를 말로 설명하면 AI 역할 팀(CEO agent, 회계, HR, 리셉션 등)을 설계·훈련해 반복 백오피스 업무를 맡기고 예외만 사람에게 올리는 플랫폼 | 코드 일부 동작 (테스트 58, 개수 정확. AI 모델·연동·UI 전부 없음 또는 mock, 평가 점수는 placeholder 위 결과) | [crewos-dev.formee.com](https://crewos-dev.formee.com) | Basic $29/mo (연간 $23/mo) · Standard $79/mo (연간 $63/mo) · Premium $199/mo (연간 $159/mo) · Enterprise: Talk to Our Team · 연간 결제 20% 할인 · HR 번들(HR Module + Crew OS) 25% 할인 |
| 3 | BlueGen (2-4) | Sales and Marketing | 구매하거나 CRM에서 뽑은 잠재고객 명단을 정리해 고객사별로 나눠 주고, 사람이 승인한 메시지만 보내는 리드 운영 도구 | 코드 일부 동작 (AI와 발송은 전부 mock) | - | Basic $29/mo (연간 $23/mo) · Standard $79/mo (연간 $63/mo) · Premium $199/mo (연간 $159/mo) · Enterprise: Talk to Our Team · 연간 결제 20% 할인 |
| 4 | Pulse (2-27) | Sales and Marketing | 브랜드에 맞는 SNS 이미지·캐러셀·영상을 AI로 만들고 게시까지 하는 콘텐츠 플랫폼 | 실제 운영 중 (자체 사이트에서 결제·로그인) | 실제 서비스 [ai.formeeholdings.com](https://ai.formeeholdings.com) | Free Trial $0 (40 credits, 1회) · Basic $49/mo (연간 $42/mo) · Standard $129/mo (연간 $110/mo) · Premium $299/mo (연간 $254/mo) · 연간 결제 15% 할인 · Pulse 사이트 요금 |
| 5 | Picker (2-24) | Sales and Marketing | 타이핑·사진·손글씨·음성으로 여러 도매업체 상품을 한 장바구니에 주문하는 소비자 마켓플레이스 (판매 금지 6개 카테고리, 미성년자 결제마다 보호자 승인) | 코드 일부 동작 (테스트 210, 개수 정확. 결제·AI·택배·서명 전부 mock, 도매업체·고객·배포 0) | - | Shoppers 주문 금액의 6% (최소 3.00, 현지 통화) · Suppliers 판매액의 0 to 40% (공급사 계약별) |
| 6 | SoloPilot (2-31) | Sales and Marketing | 1인 서비스 사업자의 콘텐츠 준비, 리드 응답·예약, 견적·계약금, 성과 학습을 AI 에이전트 56개가 하고 오너는 Slack에서 승인만 하는 영업·마케팅 시스템 | 코드 일부 동작 (테스트 41, 개수 정확, 13개는 Postgres 필요. 에이전트 실제 실행·외부 툴 연동·배포 0, 컨트롤 파일은 빈 템플릿) | - | Starter $97/mo (연간 $78/mo, $936/yr) · Pro $297/mo (연간 $238/mo, $2,856/yr) · 연간 결제 20% 할인 (잠정) |
| 7 | CloseBird (2-42) | Sales and Marketing | 잠재 고객을 찾아 이메일·전화·WhatsApp·소셜로 대화하고 미팅 예약과 규칙 안 가격 협상까지 하는 AI 영업 에이전트 | 코드 일부 동작 (1.1까지 구현, 테스트 239개로 README와 일치, AI·채널 sandbox 기본, 실제 화면 캡처 10장, 배포·고객 0). 가격 없음 → Talk to Our Team | [closebird-dev.formee.com/app](https://closebird-dev.formee.com/app/) | Talk to Our Team (가격 미정) |
| 8 | PostHub (2-43) | Sales and Marketing | 영상·이미지 1개를 편집하고 CJK 자막·플랫폼별 캡션을 붙여 승인 후 여러 SNS에 올리는 로컬 데스크톱 앱(Windows·macOS·Linux) | 코드 있음 (Tauri + Python, 모듈 8개 "Done", 테스트 166건 직접 셈, 공식 API 12개 연결 코드, 14개는 보조 게시, 게시 실적·서명 배포 없음). 가격 미정(문서 방향 "무료 코어 + Pro", 금액 없음) → Talk to Our Team | [posthub-dev.formee.com](https://posthub-dev.formee.com) | Talk to Our Team (가격 미정) |
| 9 | HomeReel (2-45) | Sales and Marketing | 폰·카메라로 찍은 짧은 영상 여러 개를 내 컴퓨터에서 한 편으로 잇고 말로 편집해 영어·중국어·말레이어 자막을 달고 승인 후 YouTube·Instagram·Facebook·LinkedIn에 올리는 로컬 데스크톱 앱(Windows·macOS·Linux) | 코드 일부 동작 (S11까지 구현, README 874 tests 중 873 통과·직접 센 테스트 함수 685개, 기능 25개 중 17개 완료, 게시는 가짜 플랫폼으로만 테스트, 서명된 설치 파일·실제 게시·고객 0). 폴더 가격 없음 → Talk to Our Team | [home-reel-dev.formee.com](https://home-reel-dev.formee.com) | Talk to Our Team (가격 미정) |
| 10 | BigBrother (2-3) | Security | 주유소·편의점 체인용 AI CCTV 안전·보안 플랫폼 | 코드 일부 동작 (로컬 데모, 감지 플러그인 17개) | - | Talk to Our Team (현장별 견적) |
| 11 | Watchdog (2-33) | Security | 회사 안 AI 에이전트의 위험한 행동을 멈추고 사람이 승인·정지하게 하는 감독 플랫폼 | 코드 일부 동작 (테스트 개수 문서와 정확히 일치, 가장 정직한 폴더) | [watchdog-dev.formee.com](https://watchdog-dev.formee.com) | Basic $29/mo (연간 $23/mo) · Standard $79/mo (연간 $63/mo) · Premium $199/mo (연간 $159/mo) · Enterprise: Talk to Our Team · 연간 결제 20% 할인 |
| 12 | Aegis (2-2) | Security | 휴머노이드 안내 로봇·순찰 로봇 + 원격 관제팀을 월 구독으로 파는 경비 서비스 | 코드 일부 동작 (규모 큼, 전부 시뮬레이션) | Operations 콘솔 [aegis-dev.formee.com](https://aegis-dev.formee.com) | Talk to Our Team (현장별 견적) |
| 13 | Iceman (2-16) | Security | 도로공사·건설 현장에서 신호수(STOP/SLOW), 콘 설치, 자재 운반, 결빙 제거, 현장 차량 운전 5가지 역할을 바꿔 가며 하는 휴머노이드 + 클라우드 관제 플랫폼 (스키장 정설 플러그인은 장기) | 코드 일부 동작 (테스트 Python 239 + 콘솔 14, 전체 개수 주장 없음. 로봇·센서·안전 펌웨어·배포 0, 전부 시뮬레이션. 풀린 폴더는 중간본, 최신은 phase-10-sim.zip) | - | Talk to Our Team (현장별 견적) |
| 14 | LMS (2-19) | Education | 호주 고등교육기관용 학습관리시스템 (AI 채점, 과목 초안, 학업 위험 학생, AI 튜터) | 코드 일부 동작 | - | Basic $29/mo (연간 $23/mo) · Standard $79/mo (연간 $63/mo) · Premium $199/mo (연간 $159/mo) · Enterprise: Talk to Our Team · 연간 결제 20% 할인 · Education 번들(LMS, SMS, Course Design, Marking & Grading) 25% 할인 |
| 15 | SMS (2-30) | Education | 호주 고등교육기관용 학생관리시스템 (문의, 입학, 시간표, 출석, 수납) | 코드 일부 동작 (이메일, 정부 보고 TCSI는 stub) | Staff [sms-staff-dev.formee.com](https://sms-staff-dev.formee.com) · Student [sms-student-dev.formee.com](https://sms-student-dev.formee.com) | Basic $29/mo (연간 $23/mo) · Standard $79/mo (연간 $63/mo) · Premium $199/mo (연간 $159/mo) · Enterprise: Talk to Our Team · 연간 결제 20% 할인 · Education 번들(LMS, SMS, Course Design, Marking & Grading) 25% 할인 |
| 16 | Lumina (2-21) | Education | Prep부터 Year 12까지 아이용 AI 학습 앱 (AI 튜터, 책 읽기, 교사 도구) | 코드 일부 동작 (AI·결제 시뮬레이션, 과목 레슨 미구현) | [lumina-dev.formee.com](https://lumina-dev.formee.com) | Family $129/yr (자녀 1명 Student $59/yr) · Teacher Free (Teacher Pro $79/yr) · School $2,990/yr (교사 10명, 더 큰 플랜은 문의) · 연 단위 결제만 |
| 17 | Course Design (2-9) | Education | 새 과정을 사업 제안서부터 인가 매핑, 과목, 수업 자료까지 AI 초안 + 사람 검토로 만드는 4단계 커리큘럼 설계 도구 | 단일 HTML React 프로토타입. 백엔드·저장·연동 없음, AI 3곳만 Claude 아티팩트 안에서 실제 호출, 나머지 스캔·벤치마크·내보내기·승인은 목업 | - | Basic $29/mo (연간 $23/mo) · Standard $79/mo (연간 $63/mo) · Premium $199/mo (연간 $159/mo) · Enterprise: Talk to Our Team · 연간 결제 20% 할인 · Education 번들(LMS, SMS, Course Design, Marking & Grading) 25% 할인 |
| 18 | Marking & Grading Tool (2-23) | Education | 루브릭 기준별로 AI가 점수와 피드백 초안을 쓰고 채점자가 수락·수정·거절, 코디네이터가 공개하는 채점 보조 기능 | 코드 일부 동작 (LMS 안에서만, 채점 흐름 실코드 + 테스트, AI는 가짜 모델로만 테스트, 실제 제출물 UAT 0) | - | Basic $29/mo (연간 $23/mo) · Standard $79/mo (연간 $63/mo) · Premium $199/mo (연간 $159/mo) · Enterprise: Talk to Our Team · 연간 결제 20% 할인 · Education 번들(LMS, SMS, Course Design, Marking & Grading) 25% 할인 |
| 19 | AI Human Rights Stack (2-1) | Health | 동의, 사생활, 사람의 최종 결정을 매번 먼저 검사하는 요양원·병원·치과용 AI 플랫폼 | 코드 일부 동작 (테스트 461, 낙상 감지는 규칙 기반, 편향 데이터는 가짜) | Dashboard [aihr-dev.203-129-28-124.sslip.io/app/login](https://aihr-dev.203-129-28-124.sslip.io/app/login) | Talk to Our Team (현장별 견적) |
| 20 | ClinicOS (2-8) | Health | 전화·WhatsApp·이메일·SMS를 24시간 받고 환자와 시간을 맞춰 바로 예약하는 클리닉용 AI 접수 + 진료 관리 시스템 | 코드 일부 동작 (테스트 133, 개수 정확. AI 모델 호출 0, 규칙 파서·영어만, 실시간 음성·UI·PMS 연동·배포 0) | - | Reception $499/location/mo · Practice +$149/clinician/mo · Growth +$199/location/mo · Network Custom · 추가 AI 분당 약 $0.12, WhatsApp 대화 요금은 실비 |
| 21 | Childcare Support Robot (2-7) | Childcare | 어린이집에 휴머노이드 보조 로봇을 사 주고 관리해 주는 서비스 (정리, 물건 가져오기, 학습 프롬프트) | 코드 일부 동작 (시뮬레이션에서만) | - | Talk to Our Team (현장별 견적) |
| 22 | Plotara (2-25) | Real Estate | 집 사는 사람용 부동산 정보와 거래 마켓플레이스 (검색, 시세, 대출, 보험, 시공 견적) | 코드 있음 (데이터, 분석 전부 합성) | - | Owners and buyers $15/mo (연간 $13/mo, $150/yr) · Agent Professional $149/seat/mo (연간 $124/mo, $1,490/yr) · Trades $500/yr (Priority $1,000/yr, 수주 건별 수수료 별도) · 연간 결제 2개월 무료 |
| 23 | Primeform (2-26) | Sports | 유소년부터 시니어까지 선수 기록, 훈련 부하, 선발, 클럽 운영을 묶은 AI 스포츠 클럽 플랫폼 | 코드 일부 동작 (AI, 웨어러블, 소셜, 결제 전부 가짜) | [sports-dev.formee.com](https://sports-dev.formee.com/) | Grassroots $29/mo (연간 $24/mo, $290/yr) · Club $79/mo (연간 $66/mo, $790/yr) · Pro / Academy $199/mo (연간 $166/mo, $1,990/yr) · Elite / League $999/mo (연간 $833/mo) · 연간 결제 2개월 무료 |
| 24 | Sportsman (2-32) | Sports | 지역 경기장에 설치하는 운영 시스템 (카메라, 필드 스테이션 6개, 사이드라인 휴머노이드, 의료 호출, 비디오 판정 자료) | 코드 일부 동작 (합성 데이터만, 로봇 연결부는 비어 있음) | - | Talk to Our Team (현장별 견적) |
| 25 | Reception 24/7 (2-28) | Across Industries | 전화·WhatsApp·이메일·웹 채팅·소셜 댓글을 AI 3개(Calling, Communication, Lead Generation)가 24시간 받아 예약·메시지·리드 후속까지 하는 사람 없는 AI 프런트 데스크 | 코드 일부 동작 (테스트 158 함수/162 수집, README는 ~170. 핵심 로직 실코드, 전화·메신저·결제·AI는 전부 시뮬레이션, 배포·고객 0) | - | Starter $39/mo (연간 $33/mo, $390/yr) · Growth $129/mo (연간 $108/mo, $1,290/yr) · Pro $299/mo (연간 $249/mo, $2,990/yr) · Enterprise Custom · 연간 결제 2개월 무료 · 추가 음성 분당 $0.18 / $0.12 / $0.10 (플랜별) |
| 26 | Zira (2-44) | Across Industries | 음성 버튼 하나와 입력창 하나로 이메일·CRM·SNS 게시·리드 찾기·코딩을 AI 에이전트 12개가 처리하고, 무료 AI 모델부터 쓰는 라우팅·API 키 보관·토큰 비용 대시보드·업종별 Role Pack을 갖춘 업종 121개용 범용 AI 명령 센터 | 코드 일부 동작 (v3.2까지 구현, 테스트 함수 335개·CHANGELOG 393 통과, AI 제공사·Key Vault·SSO·MCP는 모의 환경에서만, 연동 일부만 실제 어댑터, 결제 sandbox, 고객 0) | [zira-dev.formee.com](https://zira-dev.formee.com) | 사이트에 없음 · 코드 가격 Starter RM0/mo · Pro RM99/mo · Business RM299/mo · Enterprise RM999/mo (회사당) · 가격 문서 3벌이 서로 다름(2-44 가격) |
| 27 | BuildPulse (2-5) | Sales and Marketing · AI CRM 에디션 | 호주·말레이시아 빌더용 건설 CRM + 공사 관리(프로젝트, 견적, 현장, 안전, 품질, 장비), AI 에이전트 16개를 하나씩 켜는 구조. 12/08에 코드를 새로 짬(B0~B5.1) | 코드 일부 동작 (12/08: 테스트 172, React 웹 앱, Foundry·메일·WhatsApp·Xero 실제 어댑터 코드 있으나 기본 가짜, 배포·고객 0). 가격 제안 있음 A$299/749/1,690 | [construction-dev.formee.com](https://construction-dev.formee.com) | Starter $49/mo (연간 $39/mo, $468/yr) · Growth $99/mo (연간 $79/mo, $948/yr) · Scale $199/mo (연간 $159/mo, $1,908/yr) · Enterprise Custom · 연간 결제 20% 할인 |
| 28 | CarePulse (2-6) | Sales and Marketing · AI CRM 에디션 · Health 페이지에도 노출 | 병원·GP·치과·allied health용 진료·수납 CRM(접수, 청구, 진료 기록, 케어 코디네이션, 분석), 기능 184개, AI 에이전트 5개 + 규칙 대체. 12/05에 새로 짬(CarePulse HC), **요양 빠짐** | 코드 일부 동작 (12/08: 테스트 318 계산 일치, 웹 앱 + 화면 캡처 13장, AI·메시지·청구 전부 샌드박스, DB 기본 SQLite, 배포 0). 가격: 11/28 문서 사이트당 A$299/699만 | [healthcare-dev.formee.com](https://healthcare-dev.formee.com) | Starter $49/mo (연간 $39/mo, $468/yr) · Growth $99/mo (연간 $79/mo, $948/yr) · Scale $199/mo (연간 $159/mo, $1,908/yr) · Enterprise Custom · 연간 결제 20% 할인 |
| 29 | EduPulse CRM (2-12) | Sales and Marketing · AI CRM 에디션 · Education 페이지에도 노출 | 소셜·WhatsApp 문의를 학생 한 명 기록으로 모으고 AI 에이전트가 응대, 학비·입학 제안·대량 발송은 사람이 승인하는 학생모집 CRM. 12/08 코드 변경 없음, 관리자 매뉴얼·가격 벤치마크 추가. 12/22 새 디자인(Frosted Arc + Nunito) 확정, 기능·테스트 변경 없음 | 코드 일부 동작 (테스트 80, 문서와 일치. AI 기본 규칙 기반 가짜, 채널·결제·음성 샌드박스, 새 에이전트 5개·포털 화면 없음, 배포 0). 가격 제안 있음: 학생당 월 A$0.75~1.00 | [education-dev.formee.com](https://education-dev.formee.com) | Starter $49/mo (연간 $39/mo, $468/yr) · Growth $99/mo (연간 $79/mo, $948/yr) · Scale $199/mo (연간 $159/mo, $1,908/yr) · Enterprise Custom · 연간 결제 20% 할인 |
| 30 | EstatePulse (2-13) | Sales and Marketing · AI CRM 에디션 · Real Estate 페이지에도 노출 | 호주 중개사무소용 AI CRM. 12/08 v2: 1.0(기능 176)을 확장해 227개, AI 에이전트 5개, 기능마다 AI/자동화 전환, 웹·모바일 앱 | 코드 일부 동작 (12/08: 테스트 백엔드 170·웹 15·모바일 10 일치, WhatsApp·Twilio·Graph 실제 어댑터 코드 있으나 기본 standin, 출시 전 계약 13개 필요, 배포 0). 가격: 1.0 문서 사용자당 A$99/249/399 | [realestate-dev.formee.com](https://realestate-dev.formee.com) | Starter $49/mo (연간 $39/mo, $468/yr) · Growth $99/mo (연간 $79/mo, $948/yr) · Scale $199/mo (연간 $159/mo, $1,908/yr) · Enterprise Custom · 연간 결제 20% 할인 |
| 31 | HospitalityPulse (2-14) | Sales and Marketing · AI CRM 에디션 | 숙박·관광 CRM. 12/08 v1.4.0: 새로 짠 코드로 호텔 운영 화면(예약, 객실, 요금, 야간 감사) + 투숙객 포털 + 예약 위젯, 기능 스위치 227개 | 코드 일부 동작 (12/08: 테스트 백엔드 106·프론트 27 일치, 화면 캡처 56장, Mews·Rezdy·Stripe 어댑터 실연결 시험 0, OTA·PMS 계약 0, 배포 0). 가격 문서는 전부 TBC | [hospitality-dev.formee.com](https://hospitality-dev.formee.com) | Starter $49/mo (연간 $39/mo, $468/yr) · Growth $99/mo (연간 $79/mo, $948/yr) · Scale $199/mo (연간 $159/mo, $1,908/yr) · Enterprise Custom · 연간 결제 20% 할인 |
| 32 | RetailPulse (2-29) | Sales and Marketing · AI CRM 에디션 | 12/08 2.0: 매장 POS·클라이언텔링 중심 리테일 CRM(고객 360, 재고·주문·반품, 로열티, 캠페인, 상담), 기능 스위치 120개, 세 번째 코드베이스 | 코드 일부 동작 (12/08: 테스트 190 직접 셈·문서 주장 없음, 웹 화면, 운영·보안·파일럿 문서, 파일럿 매장은 가상, AI 기본 꺼짐, 메시지 기록만). 가격 없음 | [retail-dev.formee.com/app](https://retail-dev.formee.com/app/) | Starter $49/mo (연간 $39/mo, $468/yr) · Growth $99/mo (연간 $79/mo, $948/yr) · Scale $199/mo (연간 $159/mo, $1,908/yr) · Enterprise Custom · 연간 결제 20% 할인 |
| 33 | KinderPulse CRM (2-17) | Sales and Marketing · AI CRM 에디션 · Childcare 페이지에도 노출 | 호주 어린이집 CRM(문의·대기자·입학, 출석·비율·수면 체크, CCS 수납, 부모 소통, 근무표). 12/05 KinderPulse v1.1 기반으로 "CarePulse" 이름으로 새로 짬, 기능 95개 | 코드 일부 동작 (12/08: CarePulse 테스트 54 일치, 웹 화면 10개, 규정 값 "unverified", AI 오프라인, 배포 0. KinderPulse v1.0·v1.1 테스트 139·154 일치, 의존성 v1.0에서 해결. 12/05 "kp.js 누락"은 기록 오류). 가격: 센터당 A$149/299/499(11/27), 아동당 A$2.00~2.50(12/06) | [childcare-dev.formee.com/ui](https://childcare-dev.formee.com/ui/) | Starter $49/mo (연간 $39/mo, $468/yr) · Growth $99/mo (연간 $79/mo, $948/yr) · Scale $199/mo (연간 $159/mo, $1,908/yr) · Enterprise Custom · 연간 결제 20% 할인 |
| 34 | Logistics CRM (2-20) | Sales and Marketing · AI CRM 에디션 | 말레이시아 물류(포워더, 운송사, 3PL)용 CRM 겸 운영 시스템: 견적·예약·추적·배차·창고·통관·청구·클레임, 모듈 15·기능 103·에이전트 8, 오프라인 기사 앱 | 코드 일부 동작 (테스트 103 문서 일치, 웹·포털·기사 앱, AI 기본 local, uCustoms·운송사·전화 연결 0, MyInvois 테스트 서버, 배포 0). **가격이 코드에도 있음:** 사용자당 US$95/150/220 + 플랫폼 요금, 최소 10명 | [logistics.formee.com/app](https://logistics.formee.com/app/) | Starter $95/user/mo + 플랫폼 $300/mo · Professional $150/user/mo + 플랫폼 $750/mo · Full $220/user/mo + 플랫폼 $1,500/mo · Field users $20/user/mo · 연간 결제, 사무 사용자 최소 10명 · 3년 계약 10%, 5년 계약 15% 할인 |
| 35 | Kinetic Recreation Cloud (2-18) | Sales and Marketing · AI CRM 에디션 · Sports 검토 노출 | 헬스장·클럽·지자체 체육시설·공원·액티비티 운영사용 AI-first CRM: 공통 코어 + 모듈 1 Well-being & Fitness + 모듈 2 Recreation(코트, 트레일, 공원), 에이전트 15개 | 코드 일부 동작 (기초 빌드 약 4,500줄, 테스트 37 일치, AI 기본 꺼짐, WhatsApp 외 연동 스텁, 목업 PNG 21장, 배포 0). 가격 제안: 사이트당 약 US$149/349/699+ | [recreation-dev.formee.com/signin](https://recreation-dev.formee.com/signin) | Starter $149/site/mo ($1,788/yr) · Growth $349/site/mo ($4,188/yr) · Enterprise $699/site/mo부터 · 연간 결제, 모듈 별도 |
| 36 | MarketPulse (2-22) | Sales and Marketing · AI CRM 에디션 | 호주·말레이시아 중소기업용 마케팅·영업 CRM: 받은편지함, 리드, 파이프라인, 견적, 예측, **SNS 게시 캘린더·콘텐츠 생성 에이전트**, 에이전트 16개 | 코드 일부 동작 (테스트 85 직접 셈·주장 없음, 채널 기본 sandbox, AI 기본 오프라인 대체, 웹 화면 약 415줄, 목업 10장, 배포 0). **가격이 코드에도 있음:** A$249/690/1,590, RM549/1,490/3,490 | [salesandmarketing-dev.formee.com/app](https://salesandmarketing-dev.formee.com/app/) | Starter A$286/company/mo (연간 A$249/mo, A$2,988/yr) · Growth A$793/company/mo (연간 A$690/mo, A$8,280/yr) · Complete A$1,828/company/mo (연간 A$1,590/mo, A$19,080/yr) · Enterprise A$36,000/yr부터 · 연간 결제 약 13% 할인 |
| 37 | Well-being & Fitness CRM (2-34) | Sales and Marketing · AI CRM 에디션 · Sports 검토 노출 | 헬스장·PT·스튜디오·웰니스용 AI-first CRM("Recreational CRM"의 웰빙·피트니스 모듈을 별도 코드로): 회원, 수업 예약, 체크인, 결제, 회원 앱, 에이전트 13개. **"Harbour Fitness"는 가상 데모 고객 이름** | 코드 일부 동작 (테스트 57 직접 셈·주장 없음, 화면 템플릿 44개, 실제 화면 캡처 docx 안 28장, AI 기본 오프라인, 결제 기본 가짜, 배포 0). 가격 두 벌: 코드 지점당 $79/199/399, 보고서 $149/329/549 | [wellbeing-dev.formee.com/login](https://wellbeing-dev.formee.com/login) | Essentials $149/location/mo (연간 $119/mo, $1,428/yr) · Growth $329/location/mo (연간 $263/mo, $3,156/yr) · Pro $549/location/mo (연간 $439/mo, $5,268/yr) · Enterprise Custom · 두 번째 지점부터 20% 할인 · 연간 결제 20% 할인 (잠정) |
| 38 | Defence CRM (2-11) | Sales and Marketing · AI CRM 에디션 · Security 검토 노출 | 방산업체·군 고객·탄약 공급망용 CRM: 입찰·계약, 수출 통제(제한 당사자 심사, 분류, 허가), 절충교역, 사이버 증거, 탄약(로트, 저장 거리, 리콜), 정비, 오프라인 현장 앱, 보안 등급별 열람 제한, 에이전트 17개 | 코드 일부 동작 (v2 테스트 164 일치, React UI, 화면 캡처 영어 37·말레이어 36장, AI 기본 echo 가짜, Keycloak·OPA·Temporal·Vault 실서버 없이 시험, 배포 0). 가격 제안: 사용자당 US$110/165/225 + Light $30, 최소 10명 | [defence.formee.com](https://defence.formee.com) | Core $110/user/mo · Professional $165/user/mo · Enterprise $225/user/mo · Light user $30/mo · 연간 결제, 최소 10명 · 전용 배포·셋업은 별도 견적 |
| 39 | Financial and Accounting CRM · Pulse Ledger (2-35) | Sales and Marketing · AI CRM 에디션 | 호주·말레이시아 중소기업과 회계사무소용 클라우드 회계 + 내장 CRM: 복식부기, 청구서, 은행 대사, GST/BAS·SST, MyInvois·Peppol, AU STP·MY 법정 급여, 에이전트 17개 | 코드 일부 동작 (테스트 1~6단계 126 문서와 일치, 최종 약 174는 문서 갱신 안 됨. 화면 캡처 43장, AI 기본 local, 모든 연동 TEST 모드, 규칙 29개 미승인, 배포·고객 0). 가격 제안: 회사당 월 A$33 / 75 / 99 / 459 | [accountingandfinance-dev.formee.com/login](https://accountingandfinance-dev.formee.com/login) | Starter A$33/mo (연간 A$28/mo) · Growth A$75/mo (연간 A$63/mo) · Practice A$99/mo (연간 A$83/mo) · Group A$459/mo (연간 A$383/mo) · Engage pack A$49/mo (Group에는 포함) · 연간 결제 2개월 무료 |
| 40 | AgriCore CRM (2-36) | Sales and Marketing · AI CRM 에디션 | 호주·말레이시아 농장과 농업 기업용 AI CRM 겸 운영 플랫폼: 구획·작물·가축·장비 기록, 살포 기록·인증(LPA, MSPO, EUDR), 계약·정산·재무, 에이전트 10개, 기능 스위치 94개 | 코드 일부 동작 (백엔드 테스트 136 README와 일치, AI 기본 mock, 외부 연동 실연결 0, 화면 캡처 없음, 배포·고객 0). 가격 제안: 조직당 월 A$89 / 299 / 1,190~ | [agriculture-dev.formee.com](https://agriculture-dev.formee.com/) | Standard A$89/org/mo (연간 A$74/mo, A$890/yr) · Pro A$299/org/mo (연간 A$249/mo, A$2,990/yr) · Enterprise A$1,190/mo부터 · 추가 사용자 A$15 / A$25 / A$29 (플랜별, 월) · 연간 결제 2개월 무료 |
| 41 | AutoPulse (2-37) | Sales and Marketing · AI CRM 에디션 | 말레이시아·동남아 자동차 딜러와 정비소용 AI CRM: 리드·시승·계약, 재고, 할부 서류, JPJ·Puspakom, 정비·부품, WhatsApp 우선, 에이전트 18개, 기능 110개 | 코드 일부 동작 (테스트 README 91 + 42, 직접 센 수 96 + 약 45, 모든 연동 sandbox, Bicep 미컴파일, 화면 캡처 없음, 배포·고객 0). 폴더에 가격 금액 없음 | [automotive-dev.formee.com](https://automotive-dev.formee.com) | Starter $49/mo (연간 $39/mo, $468/yr) · Growth $99/mo (연간 $79/mo, $948/yr) · Scale $199/mo (연간 $159/mo, $1,908/yr) · Enterprise Custom · 연간 결제 20% 할인 |
| 42 | Tessera IT CRM (2-38) | Sales and Marketing · AI CRM 에디션 | MSP·IT 서비스 회사용 CRM + PSA + AI 에이전트 8개: 파이프라인·견적, 티켓·SLA, 프로젝트·시간 기록, 정기 청구·Xero 연동, 자산, 기능 스위치 76개, 파트너(리셀러) 콘솔 | 코드 일부 동작 (6단계 모두 Done, 테스트 함수 73개(문서에 수 주장 없음), AI·연동 기본 sandbox, 목업 18장 + 실제 캡처 10장, 배포·고객 0). 가격 제안 2벌: 사용자당 월 $19 / 49 / 89 / 139 (Concept는 $15 / 39 / 69 / 109) | - | Starter $23/user/mo (연간 $19/mo, $228/yr, 최소 3명) · Growth $59/user/mo (연간 $49/mo, $588/yr, 최소 3명) · Scale $107/user/mo (연간 $89/mo, $1,068/yr, 최소 5명) · Enterprise $139/user/mo부터 (연간 결제) · 연간 결제 약 17% 할인 |
| 43 | LegalCRM (2-39) | Sales and Marketing · AI CRM 에디션 | 말레이시아 법률사무소용 AI CRM + 업무 관리(접수·이해충돌 확인, 사건, 문서, 시간·청구, 예치금 계정, 법원 기일, 포털, PDPA, EN/BM/中文)와 사람 승인형 AI 에이전트 12개 | 코드 일부 동작 (테스트 123개 README와 일치, AI·연동 모두 sandbox, 배포·고객 0). 폴더 가격 없음 → 12/07 출시 임시가 $49 / $99 / 문의 | [legal-dev.formee.com](https://legal-dev.formee.com) | Starter $49/mo (연간 $39/mo, $468/yr) · Growth $99/mo (연간 $79/mo, $948/yr) · Scale $199/mo (연간 $159/mo, $1,908/yr) · Enterprise Custom · 연간 결제 20% 할인 |
| 44 | Marine and Aquatic CRM (2-40) | Sales and Marketing · AI CRM 에디션 | 마리나·보트야드·딜러·차터·다이브 센터·아쿠아리움·양식장용 멀티테넌트 AI CRM: 선박 중심 고객 기록, 정박지 예약·지도, 작업지시, 청구, 기능 130개 테넌트별 스위치, AI 기능 25개(대체 자동화 포함), 에이전트 8개 + 승인함 | 코드 일부 동작 (테스트 212개 통과 기록과 직접 센 수 일치, AI·연동은 코드상 sandbox로 잠김, SQLite, 배포·고객 0). 폴더 가격 없음 → 12/07 출시 임시가 | [marineandaquatic-dev.formee.com](https://marineandaquatic-dev.formee.com/) | Starter $49/mo (연간 $39/mo, $468/yr) · Growth $99/mo (연간 $79/mo, $948/yr) · Scale $199/mo (연간 $159/mo, $1,908/yr) · Enterprise Custom · 연간 결제 20% 할인 |
| 45 | Sports CRM (2-41) | Sales and Marketing · AI CRM 에디션 · Sports 검토 노출 | 스포츠 클럽·아카데미·리그·경기장용 멀티테넌트 AI CRM: 회원·가입, 팀·일정, 경기장 대관, 청구와 리드·견적·스폰서십·계약을 한 기록에, AI 기능 14개·에이전트 9개, 모든 발송은 승인함 | 코드 일부 동작 (테스트 167개 통과 기록과 직접 센 수 일치, AI 기본 규칙 모드, 발송 sandbox, SQLite, 97개 중 12개 planned, 고객 0). 문서 제안가 Starter 무료(150명) / Pro $99~$299 / Enterprise 연간 계약 | Staff [bigbrother-dev.formee.com/login](https://bigbrother-dev.formee.com/login) · Member [bigbrother-dev.formee.com/portal/login](https://bigbrother-dev.formee.com/portal/login) | Starter Free (결제 수수료 별도) · Pro $99 to $299/mo · Enterprise Custom (연간 계약) |


## 2. 제품별 정리

### 2-1. AI Human Rights Stack (Aged Care Build)

12/09 추가: 11/27 정리본(`Formee landing page/Product summary/AI Human Rights Stack (Aged Care) 정리 (2026-11-27).md`)을 다른 제품과 같은 형식으로 옮김. 내용은 11/27 정리본 그대로이고, 그 뒤 이 문서에서 정한 것(허브 산업, 가격, 다른 제품과 겹침)만 해당 항목에 덧붙임.

#### 읽은 파일
- 폴더: `03. UI UX/Others/Aged Care Build` (파일 날짜 11/20~11/21). 12/09 다시 확인: 새 파일 없음, Others_261204·Others_CRM_261208에도 이 제품 폴더 없음
- Customer Manual, Owner and Investor Booklet, Cloud-Ready Architecture Specification (Developer Handoff): 각각 PDF와 docx, 내용 동일, 줄바꿈만 다름
- Cloud Coding Prompt (txt)
- 코드 zip M1~M6: 각각 따로 압축 해제, 실행하지 않음

#### M1~M6의 관계
- **제품 모듈이 아니라 개발 단계(마일스톤).** 각 zip은 누적본(M6 = 전체 코드). 랜딩에 "6개 모듈"로 쓰면 안 되고, 랜딩용 구성 단위는 "6개 층"과 "12개 기능"
- M1 기초: 저장소 뼈대, 로그인/권한, 동의 서비스와 정책 엔진, 감사 기록, 기능 토글(잠금 규칙), 시설 유형별 프로필
- M2 현장(엣지): 카메라 블러, 이벤트 감지, 오프라인 대기열, 하드웨어 자동 감지 설치기
- M3 모델 관리와 AI 실행: 모델 등록/편향 테스트/2인 승인, 안전장치, 설명
- M4 사람 검토와 사고: 검토 대기열, 전체 정지, 사고 보고와 신고 기한
- M5 권리 대시보드: 역할별 화면, 접근성, 다국어
- M6 운영 준비: 쿠버네티스 배포, 모니터링, 규정 매핑, 라이선스 보고서, 보안 강화

#### 무엇인지 / 누구를 위한 것인지
- 요양원, 병원, 치과에서 AI를 쓰되 **동의, 사생활, 존엄, 사람의 최종 결정**을 먼저 지키도록 만든 "안전장치가 내장된 AI 플랫폼". AI 기능 자체보다 "AI를 써도 되는지 매번 검사하고 기록하는 틀"이 핵심 상품
- "Aged care" = 호주식 표현으로 노인 요양 시설(요양원, 양로원). 어르신(문서에서는 resident, 입주자)이 장기간 사는 곳. 치매나 인지 저하가 있는 분이 많아서 본인 대신 보호자나 법정 대리인(substitute decision-maker)이 결정하는 경우가 많음
- 같은 플랫폼을 병원(환자, 병동)과 치과에도 씀. 시설 유형별 기본 설정(프로필) 3개: aged_care, hospital, dental
- 사는 사람(구매자): 요양원 운영자, 병원 경영자/관리자, 치과 관리자
- 쓰는 사람: 요양보호사, 간호사, 의사 (AI 제안을 확인, 수정, 거절)
- 보는 사람: 어르신/환자 본인과 가족, 규제기관과 감사인. 투자자 자료에서는 투자자도 대상으로 명시
- 해결하려는 문제: 시설은 AI의 장점(낙상 조기 발견, 서류 업무 감소, 언어 지원)을 원하지만, 입주자·가족·규제기관은 카메라, 동의, 편향, "기계가 사람을 판단하는 것"을 걱정함. 대부분의 AI 제품은 효율 먼저, 개인정보 보호는 나중인데 이 제품은 반대로 **인권 보호를 모든 층에 먼저 넣는다**는 주장

#### 핵심 특징 / 주요 기능
하는 것
- 공용 공간에서 낙상, 도움 요청, 고통 신호, 배회를 감지해 직원에게 알림
- 간호/돌봄 기록 초안 작성 (직원이 확인 후 승인)
- 음성, 번역, 큰 글씨 등 소통 지원
- AI가 움직이기 전에 매번 동의와 규칙 확인
- 모든 AI 행동과 직원 결정을 기록

하지 않는 것
- 대신 결정하지 않음 (AI는 제안만, 사람이 결정)
- 진단이나 치료 결정 안 함
- 침실, 욕실에 카메라 없음, 개인 위생 돌봄 중에는 AI 꺼짐
- 원본 영상은 건물 밖으로 안 나감 (현장에서 얼굴과 몸 블러 처리, 짧은 이벤트 메시지만 전송)
- 감정 인식 안 함, 사람 순위 매기지 않음

##### 12가지 인권 기능 (그중 4개는 끌 수 없음)
1. 동의 (잠금) 2. 기본값 개인정보 보호 (잠금) 3. 최소 수집 (잠금, 2번과 한 묶음) 4. 존엄 5. 차별 금지(편향 테스트) 6. 투명성("AI가 왜 이렇게 말했나") 7. 사람의 감독 (잠금, 누구나 정지 버튼) 8. 접근성 9. 이의 제기와 재심 10. 감사 기록 (잠금, 조작 감지 가능) 11. 안전과 사고 보고 12. 권리 대시보드

##### 6개 층 (모든 요청이 순서대로 통과, 하나라도 "안 됨"이면 AI 멈춤)
1. 현장 데이터 수집: 카메라/마이크, 현장 블러, 이벤트만 전송
2. 동의 관리: 사람별, 목적별 동의 장부 + 매 요청 정책 검사
3. 모델 관리: AI 모델 등록, 편향 테스트, 승인 (실패하면 사용 금지)
4. 안전장치가 있는 AI 실행: 입력/출력 검사, 존중하는 말투 필터, 설명
5. 사람 검토: 확인/수정/거절/상위 보고, 고위험은 항상 사람이, 전체 정지 버튼
6. 모니터링과 감사: 변조 감지 기록, 사고, 편향/드리프트 감시

##### 동의 방식
- 전부 아니면 전무가 아니라 목적별로 예/아니오 (예: 공용 공간 낙상 알림 예, 기록 초안 예, 음성 번역 아니오)
- 언제든 변경, 철회 시 약 1분(60초) 안에 관련 처리 중단
- 거절해도 돌봄에 불이익 없음 (직원이 기존 방식대로 처리)

##### 권리 대시보드 (역할별 화면)
- 시설 관리자: 운영, 사고, 목적별 동의율, 설정 변경(두 번째 승인자 필요)
- 규제기관/감사인: 감사 기록, 증빙 다운로드, 기록 무결성 확인
- 가족과 입주자/환자: 내 동의 상태, 안내문, 나에 대한 AI 활동, 이의 제기

##### 하드웨어 3단계 (제품 가격 아님)
- Small: CPU만 있는 미니 PC, 카메라 1대
- Medium: 엣지 가속기 (추천 AMD Ryzen AI Max+ 395, 대안 NVIDIA Jetson AGX Orin), 카메라 여러 대 실시간 블러, 현장 음성/번역
- Large: 데이터센터 GPU (추천 AMD Instinct MI325X), 모델 학습, 여러 지점 분석
- 오픈소스만 사용, 특정 칩에 묶이지 않음

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (아키텍처 문서에 하드웨어 참고가(US$249 개발 키트, US$3,499 등)만)
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 문의형(Talk to Our Team)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **AI Human Rights Stack** | All plans | Talk to Our Team | Talk to Our Team | - | - | Priced per site with the Formee team |

#### 소구점 · 숫자 · 가격
- 동의 철회 후 60초 안에 처리 중단 (코드 테스트 있음)
- 전체 정지는 5초 안에 반영 (코드 기준)
- 이벤트에서 직원 알림까지 3초 이내 (Medium, "목표치", 미승인)
- 가용성 99.9% (목표치)
- 대시보드 WCAG 2.2 AA (목표치)
- 4개 잠금 기능, 12개 인권 기능, 6개 층, 3개 프로필, 3개 하드웨어 등급
- 말레이시아 개인정보 침해 시 72시간 내 신고 타이머
- 가격: **제품 가격, 요금제 정보는 어느 문서에도 없음.** 나오는 금액은 전부 하드웨어 참고 가격(예: NVIDIA Jetson AGX Orin 개발킷 US$3,499, US$249 개발 키트 등). 허브는 문의형(3-4)

#### 규정/컴플라이언스 주장
모두 문서에 "변호사 확인 예정"이라고 명시
- 호주 Privacy Act 1988과 13개 원칙(APP), 자동화된 의사결정 공개 규정 2026년 12월 10일 시행
- 호주 Aged Care Act 2024와 강화된 요양 품질 기준 (2025년 11월 1일 시행)
- 말레이시아 PDPA 2010 (2024 개정, 72시간 신고, DPO, 생체정보, 이동권)
- EU AI Act (감정 인식 금지, 고위험 AI 의무), GDPR
- 의료기기 해당 여부 미정 (법무 확인 필요)
- 시장: 호주, 말레이시아 중심, EU는 언급 수준

#### 코드 실제 상태
- AI 코딩 도구가 만든 **동작하는 프로토타입 코드**. 자체 테스트 461개 통과(CPU 환경), 실제 GPU, Docker, 실제 시설에서는 아직 미검증
- 낙상/배회 감지는 학습된 AI가 아니라 **규칙 기반 기본 감지기**(실루엣이 서 있다가 2초 안에 눕고 3초 정지하면 낙상 등)
- 편향 테스트 데이터는 **가짜(synthetic, "DEV PLACEHOLDER")**. 실제 공정성 검증 데이터 없음
- 대시보드 언어: 영어 + 말레이어, 중국어, 베트남어, 아랍어 (번역은 초안, 원어민 검수 필요)
- 대시보드 실사용 로그인(OIDC)은 아직 없음, 개발용 토큰만
- 화면: 코드에 대시보드 화면 템플릿은 있음. 화면 캡처나 목업 이미지는 폴더에 없음

#### 근거 없거나 문서끼리 안 맞는 부분
- **제품이 아직 없음**: 고객, 파일럿, 실제 시설 검증 없음. "Faster help for residents", "less paperwork" 같은 효과 주장은 근거 없음
- **"AI는 공정성 테스트를 거친다"**: 코드상 편향 데이터는 가짜. 지금은 "테스트하는 구조가 있다" 수준
- **낙상 알림의 한계**: 코드 설계상 한 사람으로 특정되고 동의가 있어야 알림이 나감. 붐비는 거실의 낙상은 알림이 안 갈 수 있다고 코드 문서가 직접 경고(임상, 법무 검토 필요). 기존 호출벨 시스템을 대체하지 않음
- **잠금 기능 개수**: 문서는 4개, 코드는 5개로 셈(개인정보 보호와 최소 수집을 따로 셈). 내용은 같음
- **안전장치 라이브러리**: 문서는 NeMo Guardrails + Granite Guardian, 코드는 Guardrails AI 사용
- **데이터베이스**: 문서는 PostgreSQL, 코드는 SQLite (확장은 미해결 과제)
- **데이터 이동권(portability)**: 투자자 자료는 "내보내기 기능 있음", 코드 문서는 "아직 없음(gap)". 전체 삭제(erasure)도 미완
- **"many languages"**: 실제 5개 언어, 번역 초안
- **대상 범위**: 제목은 "Aged Care and Healthcare", 투자자 자료의 대상은 요양원과 병원, 치과는 프로필로만 등장
- **연락처와 브랜드**: 연락처는 Azeezur Rahaman, Director, scei.edu.au 도메인 이메일. 지원 연락처 전부 TBC. Formee 제품인지, 다른 법인 제품인지 불명확
- **성능 숫자**: 3초 알림, 99.9% 가용성은 목표치. 랜딩에 쓰면 안 됨
- **규정 날짜**: 문서상 2026년 11월 확인이라고 하나 변호사 확인 전

#### 다른 Formee 제품과 겹침
이 문서의 다른 섹션과 3장에 이미 적힌 내용을 모음
- **허브 `aged-care-platform`**: 같은 제품. Aged Care Build의 실제 내용이 곧 AI Human Rights Stack이고 `aged-care-platform`은 자리 표시용이라 하나로 합치기 제안 (3-1, 3-2, 3-3)
- **CarePulse (2-6, Health)**: 둘 다 요양원·병원·치과 대상, 둘 다 동의·감사 로그·사람 최종 결정 강조. 차이: 이쪽은 현장 카메라·AI 운영 안전, CarePulse는 문의·예약·마케팅 CRM
- **ClinicOS (2-8, Health)**: 같은 Health 산업, 병원·치과도 대상. 기능은 다르고 "환자 동의, 사람 최종 결정, 감사 로그" 메시지는 비슷
- **BuildPulse 요양 팩 (2-5)**: 같은 업종이지만 기능은 다름(BuildPulse는 영업, 이쪽은 돌봄 AI 안전)
- **카메라 AI 공통**: BigBrother, Aegis, Sportsman도 카메라 영상 AI. "얼굴 인식 안 함", "영상은 현장에 남음" 같은 약속을 제품마다 다르게 쓰지 않도록 정리 (3-2)

#### 사이트 배치안
- 허브 산업 · slug: Health · `ai-human-rights-stack` (허브에 툴 페이지 이미 있음). `aged-care-platform`은 이 페이지로 통합 (3-3)
- 가격: 문의형 "Priced per site with the Formee team" (피그마 Pricing reference, 3-4)

##### 랜딩 카피 초안 (11/27, 영문 원문 기반)
- Hero 헤드라인: Safe, respectful AI for aged care
- Hero 서브: AI that asks first. Consent, privacy, dignity and human judgement built into every layer.
- Hero 보조: For aged care homes, hospitals and dental clinics.
- 문제: Care providers want AI. Residents and families want their rights protected. You should not have to choose.
- 핵심 약속 4개: Consent first: no consent, no action · Private by design: no cameras in bedrooms or bathrooms, no video leaves the building · People decide: AI suggests, staff confirm, anyone can press stop · Every action recorded: a tamper-evident audit trail
- 무엇을 돕나: Fall and call-for-help alerts in shared areas · Care-note drafts for staff to approve · Speech, translation and large-text support
- 동작 방식 3단계: 1. Choose what AI may do, one purpose at a time 2. AI checks consent and safety rules before it acts 3. Staff review, decide and everything is logged
- 대시보드: One rights dashboard, three views: managers, regulators, families
- 설정별: Aged care / Hospital / Dental: ready-made profiles
- 신뢰: Built to support Australian Privacy Act, Aged Care Quality Standards, Malaysia PDPA (법무 확인 전에는 "designed to support" 수준으로) · Open source, runs on any hardware
- CTA: Book a discovery session / Start a pilot

#### CEO에게 확인할 것
1. 브랜드: Formee 제품으로 소개하나? 제품명은 "AI Human Rights Stack" 그대로 쓰나? (Formee hub에서 어느 산업 카테고리 아래에 두나: Aged Care 단독 / Health 아래)
2. 상태 표기: 아직 실제 제품이 없는데 "Coming soon", "Pilot partners wanted", 정식 출시 중 무엇으로 보여주나?
3. 대상: 요양원만 강조하나, 병원과 치과까지 같이 보여주나?
4. 쓸 수 있는 주장 범위: 규정 준수, 공정성 테스트, 효과(빠른 대응, 서류 감소)를 어디까지 써도 되나? 법무 검토 전 문구 수준은?
5. 가격: 요금제나 "Contact us"만인가? 하드웨어 포함 여부는?
6. CTA와 연락처: 문의는 어디로? (현재 문서는 scei.edu.au 이메일, 나머지 TBC)
7. 시장: 호주와 말레이시아만인가, EU도 언급하나?
8. 이미지: 요양원 사진이나 실제 대시보드 화면을 쓸 수 있나? (코드에 대시보드 화면 템플릿은 있음)
9. Aged Care platform과 AI Human Rights Stack을 하나로 합쳐도 되는지 (4장 9번)

#### 가장 큰 리스크
- 실제 시설 검증 없음. 규정 준수, 공정성 테스트 주장 근거 없음 (낙상 감지는 규칙 기반, 편향 데이터는 가짜)

### 2-2. Aegis (Iron Man)


#### 읽은 파일
- Formee_Aegis_Product_Concept.pdf (전부)
- Formee_Aegis_Cloud_Architecture_Plan.docx (전부) · .pdf (AWS/Azure 언급만 spot-check, 내용 동일, Azure 언급 0회)
- Formee_Aegis_Sales_Deck_Outline.docx (전부) · .pdf (spot-check, 동일)
- Formee_Humanoid_Security_Benchmark.pdf (요약·가격·갭 섹션 위주). (1) 사본은 크기 54,322 byte, md5 6a72533f... 동일: 완전 중복
- Formee Aegis Phase 3 and US Sales Tax Report.docx (전부)
- Iron Man Next Steps.docx (전부) · .pdf (비교, 동일)
- iron-man-final.zip: 전체 압축 해제 (725 파일, `x/ironman/iron-man-final/aegis/`)
- 나머지 26개 zip: `unzip -l` 만. 모두 같은 `aegis/` 루트의 누적 스냅샷 (phase1a-snapshot 158 파일 → phase4 662 → final 725)
- us-sales-tax-plugin.zip, phase0-azure-deployment.zip, phase4.zip: 파일 목록이 final 안에 전부 포함됨 (추가 추출 안 함)
- phase2-camera-plugin-v2.zip: final에 없는 파일은 `camera-service/tests/test_alarms_and_linking.py` 하나뿐 (이후 테스트 재편으로 보임). 추출 안 함
- 못 읽은 것: 없음. 코드는 실행/설치/테스트하지 않음 (규칙대로 읽기만)

#### 이름 정리: 왜 "Iron Man" = "Aegis" 인가
- "Iron Man" 은 내부 프로젝트 코드네임, "Formee Aegis" 는 제품 이름(작업명). README 첫 줄: `# Formee Aegis: project IRON MAN`
- 모든 문서가 "Formee Aegis is a placeholder name, subject to trademark checks" 라고 명시 (Concept 표지, Deck, README). 즉 최종 이름 미확정
- 폴더명·zip명·Next Steps 문서는 Iron Man, 제품 문서·코드 패키지명은 aegis (`aegis_common`, `aegis/{tenant}/...` MQTT 토픽)
- 허브에는 "Aegis" 로 올리는 게 맞음 (Iron Man 은 마블 상표라 외부 노출 금지 권장)

#### 무엇인지 / 누구를 위한 것인지
- 휴머노이드 로봇 경비원 + 순찰 로봇/드론 플릿 + 원격 관제센터를 "월 구독 서비스(RaaS, Robot-as-a-Service)" 로 파는 보안 서비스
  - RaaS: 로봇을 사지 않고 로봇·소프트웨어·유지보수·관제를 묶어 월/연 요금으로 빌려 쓰는 모델
- 구성 3층 (Deck slide 4): ① 휴머노이드 경비 (로비·리셉션·시험장) ② 바퀴형/4족 로봇·드론 순찰 ③ Aegis Cloud + Ops Centre (AI 감지, 사람 관제사, 리포트)
- 하드웨어는 직접 안 만듦. UBTech Walker S2, Unitree, EngineAI, DEEP Robotics 등 기존 로봇 위에 Formee 소프트웨어/클라우드/운영을 얹음 (Concept §4 Option A)
- 구매자: 대학 캠퍼스(SCEI 포함), 시험장/시험기관, 오피스, 건설현장, 물류창고, 콘도/주거타워, 행사장 (Concept §2)
- 사용자: 원격 관제사(operator), 현장 경비원(guard app), 시설/사이트 매니저, 시험 감독관(chief invigilator), 고객사 포털 사용자
- 시장: 말레이시아·호주 우선, 이후 싱가포르·GCC (Deck slide 17). 코드에는 US 환경도 있음 (아래 모순 참고)
- 용어: invigilation = 시험 감독. ANPR = 차량번호 자동인식. VMS = 영상관리시스템 (Milestone, Genetec). DPIA = 개인정보 영향평가. Sovereign = 데이터·클라우드·하드웨어를 자국 내/비중국산으로 제한하는 구성

#### US sales tax plugin 은 왜 있나
- 보안과 무관한 "결제/청구" 부속 기능. billing-service(월 구독 청구, Stripe 연동)에 나라별 세금 계산 플러그인을 붙인 것
- MY: SST 8%, AU: GST 10%, US: 50개 주 + DC 주별 판매세 (Tax Foundation 2026 중반 자료) (ADR 0027)
- 클라이언트 요청으로 Phase 3 이후 추가 ("Status: accepted (client request, after Phase 3)")
- 그러나 기본값: 등록 주 없음 → 실제로 세금 0원 징수, USD 가격은 AUD 숫자를 그대로 복사한 placeholder (`pricebook.py:26 USD_PRICES_ARE_PLACEHOLDERS = True`)
- Concept 은 MY/AU 만 가격 책정. 미국 시장은 어떤 기획 문서에도 근거 없음 → 허브에 노출할 이유 없음

#### BigBrother / Watchdog 과의 차이
- BigBrother: AI CCTV 영상 보안 (고정 카메라 영상 분석). Aegis 는 "움직이는 로봇 경비 + 관제센터 서비스" 가 본체, 카메라 분석은 부속 (camera-service, Platform only 플랜)
- Watchdog: AI 에이전트 감독(AI가 하는 일을 감시/통제). 물리 보안 아님. Aegis 와 직접 겹치지 않음
  - 참고: 현재 허브의 Security Watchdog 문구 "flags unusual activity" 는 물리 보안처럼 읽힘. Watchdog 리뷰어와 맞출 것
- 겹침: Aegis 의 "Aegis Platform only" (A$25/카메라/월, 고객 카메라에 AI 분석) 는 BigBrother 와 거의 같은 제안. 허브에서 Aegis 는 로봇·관제·시험감독으로 차별화하고 카메라 AI 는 BigBrother 로 넘기는 게 깔끔
- 교육 쪽 겹침: 시험 감독(Aegis Invigilate) 은 LMS/SMS/Lumina 와 연결 가능 (SCEI 시험 운영)

#### 핵심 특징 / 주요 기능
(Concept §3, Deck 6-11, README)
- 자율 순찰: 정해진/랜덤 경로, 체크포인트(위치·NFC), 엘리베이터·출입문 연동, 자동 도킹/배터리 교체, 위변조 방지 순찰 로그
- 출입·방문자 관리: QR/배지 스캔, 사전 등록, 배지 출력, 호스트 알림. 감시목록(watch-list) 은 합법·동의 시만
- 이상·침입 감지: 제한구역 침입, 배회, 꼬리물기, 문 열림, 연기·열, 누수, 유리 깨짐/비명 오디오 이벤트
- 시험 감독: 좌석배치 기반 순회, 신분 확인, 휴대폰·대화·자리이탈 플래그 → 증거 클립을 감독관에게. "로봇은 학생을 고발하지 않음, 사람이 결정"
- 사건 리포트 자동 초안: 타임라인·클립·위치, 관제사 승인 후 확정 (LLM 대신 기본은 템플릿 drafter)
- 원격 관제: 원클릭 라이브 연결, 원격조종(teleop, 5분 lease, 500 ms deadman), 경고방송(talk-down)
- 플릿·연동: 휴머노이드·바퀴형·4족·드론·CCTV 한 콘솔. Milestone, Genetec, Gallagher, LenelS2, KONE 엘리베이터, 웹훅
- 청구: 가격표, 사용량 미터링, 파일럿 50% 할인, Stripe, 국가별 세금

##### Phase / Milestone 의미: 전부 "빌드 단계" (제품 모듈 아님)
- Phase 0: 인프라 (Azure Terraform/OpenTofu, Helm, Argo CD, OIDC 배포 파이프라인). 실제로는 Phase 4 이후에 작성됨
- Phase 1A: 우선 5기능 (순찰, 체크포인트, 엘리베이터/문, 순찰로그, 방문자)
- Phase 1B: 감지→알림→SMS/메일, 라이브 영상·클립, talk-down·teleop, 텔레메트리, 관제 콘솔 v1, 첫 휴머노이드 ROS 2 시뮬
- Phase 2 (m1..m7 + FINAL): 카메라 플러그인, 감사로그, 프라이버시 프로필, 테넌트별 KMS, 사건서비스, AI 오케스트레이터, 시험감독 v1, Gallagher/Milestone, 고객 포털, DPIA 템플릿
- Phase 3 (m1..m8): 1 플릿 최적화 · 2 조달 제한+OTA 업데이트 · 3 청구 · 4 에스컬레이션·경비원 앱 · 5 로봇 어댑터 4종 · 6 드론 도크(DJI, Skydio) · 7 KONE 엘리베이터 · 8 Azure 국내 호스팅·SLO
- US sales tax plugin: Phase 3 이후 추가
- Phase 4 (m1..m6): 전용 DB 테넌트 · 지역 셀+글로벌 플레인 · 모델 재학습 루프 · ISO 27001 프로그램 · 고급 분석 · 파트너 API 마켓플레이스
- camera-plugin-v2 / ADR 0035: NVR 녹화 재생(ONVIF Profile G), 카메라 프리셋, talk-back (꺼진 상태)

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (제안가: Patrol A$4,900/월~, Invigilate A$690/회, Platform A$25/카메라/월. Product Concept 6장, 코드 pricebook)
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 문의형(Talk to Our Team). 폴더 제안가는 사이트에 보이지 않음

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Aegis** | All plans | Talk to Our Team | Talk to Our Team | - | - | Robots, software and operations team. Folder proposal from A$4,900 a month, not shown |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **있음 (제안가).** `Formee_Aegis_Product_Concept.pdf` 6장 "Pricing model proposal" (PROPOSAL ONLY), Sales Deck Outline 14번 슬라이드, 코드 `pricebook.py`와 `0020-billing-and-metering.md`: Patrol A$4,900/월 (RM 9,900), 상위 A$8,900 / A$16,500 /월, Invigilate A$690 (RM 1,450) /회, Platform A$25 (RM 45) /카메라/월. 미국 가격은 "decided 전"
- 피치: "the security officer that never sleeps" (Deck slide 1), 데이터는 MY/AU 국내에만, 무자본(capex 없음) 월 구독
- 시장 근거 (Benchmark, 공개 출처 인용, 모두 타사 수치):
  - Knightscope ~US$11/hr, Cobalt US$126k/yr, Asylon US$100-150k/yr, SMP 리스 ~US$1,500/월
  - UBTech Walker S2 국경 계약 ¥264m (~US$37m)
  - "검증된 완전 자율 휴머노이드 경비 플릿 상업 현장 0곳"
  - 휴머노이드 약점: 런타임 약 2시간 (Walker S2 는 3분 배터리 자동 교체)
  - 갭: 중국 외 APAC 대상 휴머노이드 경비 제품 없음, 시험 감독 서비스 제공 업체 없음
- Deck slide 13 의 Cobalt 93% 알람 감소, Asylon 30% 비용 절감: 타사 벤더 발표 수치 (Formee 실적 아님)
- 가격 (Concept §6, 전부 "PROPOSAL ONLY"):
  - Aegis Patrol: A$4,900/월 · RM 9,900/월 (파트너 순찰로봇 1 + 24/7 관제)
  - Aegis Humanoid Guard: A$8,900/월 · RM 18,900/월 (휴머노이드 1, 하루 12시간)
  - Aegis Site Bundle: A$16,500/월 · RM 34,000/월 (휴머노이드 1 + 순찰로봇 1 + 드론 도크 1 + CCTV 32대)
  - Aegis Invigilate: A$690/세션 · RM 1,450/세션 (최대 4시간, 120석)
  - Aegis Platform only: A$25/카메라/월 · RM 45/카메라/월
  - 초기비용: A$6,000~ · RM 12,000~ (현장조사, 매핑, 통합, DPIA)
  - 조건: 최소 12개월 (최저가 36개월), 60일 유료 파일럿 50%
  - 현지 경비 인건비는 조사 안 됨이라고 문서 스스로 명시

#### 규정/컴플라이언스 주장
- 언급 법규 (Concept §5, "Get advice from local counsel before any pilot"): MY PDPA 2010 + 2024 개정, Private Agencies Act 1971, OSHA 1994, CAAM 드론 규정 / AU Privacy Act 1988 + APPs, 주별 감시장치법, NSW Workplace Surveillance Act 2005, 주별 경비업 면허법, WHS, CASA / 참고 표준 ISO 13482, ISO 10218
- Deck slide 11 "Designed for PDPA and the Privacy Act": 설계 의도일 뿐, 법률 검토 미완 (Phase 3 report: DPIA 승인과 AU 자동결정 규칙(2026-12-10 시행) 검토 대기)
- ISO 27001: SoA 93개 통제 문서·ISMS 문서가 `docs/isms/` 에 있음. 인증 받은 것 아님. Plan 은 "plan toward ISO 27001 / SOC 2 alignment"
- 펜테스트: Phase 2 수용 조건이지만 미실시 (README "Outside this build: ... a passed penetration test")
- 경비업 면허: 라이선스 보유 업체와 파트너 필요, 아직 없음 (Concept §7)
- talk-back(카메라 스피커로 말하기): 변호사 승인 전까지 꺼둠 (Next Steps)
- 결론: 인증·법률 검증 전무. 허브에 "compliant" 류 문구 금지

#### 코드 실제 상태
- 스택: Python 3.12 FastAPI 마이크로서비스 25개 (`services/`), 공용 라이브러리 `libs/aegis_common`, 엣지 에이전트·사이트 게이트웨이 (`edge/`), ROS 2 패키지 3개 (`ros2/aegis_interfaces`, `aegis_robot_bridge`, `aegis_sim`), Next.js 콘솔 (`console/`, 페이지 14개), Terraform/OpenTofu 6개 환경 (my, my-sov, au, au-sov, us, us-sov), Helm, Argo CD
- 규모: Python 약 49,000줄, 콘솔 TS 약 2,400줄
- 테스트 카운트 검증:
  - Python 테스트 파일 63개, `def test_` 함수 314개 + parametrize 5곳 확장 → 약 326개 로 추정. Next Steps "326 back-end tests" 와 대체로 맞음
  - 콘솔: `console/tests/*.test.ts` 5파일, `it(/test(` 16개 → "16 console tests" 일치
  - ADR: `docs/adr/` 0001~0035 → "35 design decisions" 일치
  - 단, "pass" 여부는 실행 안 해서 확인 불가 (문서 주장)
- 시뮬레이션/가짜 의존 (가장 중요):
  - Phase 3 report: "Every vendor integration is tested against simulations written from the vendor's own documentation, never against real equipment"
  - README: Gallagher, Milestone, Hikvision, Dahua, Axis "tested against strict fakes ... never against real devices", 로봇은 ROS 2 + Gazebo 시뮬만
  - SMS/메일: `services/alert-service/aegis_alert/notifiers.py` "Simulated senders for dev and tests" (`SimulatedSms`, `SimulatedEmail`)
  - 사건 리포트 LLM: `incident-service/aegis_incident/drafting.py` 기본은 `TemplateDrafter` (결정론적 템플릿), 실제 LLM 미선정
  - AI 감지 모델: 저장소에 모델 파일(.onnx/.engine/.pt) 0개. Triton 클라이언트만 있음 → 실제 사람/침입/휴대폰 감지 AI 는 없음
  - 지연시간 수치 (콘솔 0.05 s, SMS 0.2 s): README 스스로 "in-process timings without real networks"
  - 99.9% 가용성: 미측정 (Azure 배포 필요)
- PLACEHOLDER: `deploy/helm/aegis/values.yaml`(10), `tools/render_cells.py`(11), terraform envs 전부, `pricebook.py`, `tax/us.py`, `global-plane/directory.py`
- 배포: Next Steps "nothing has been deployed to real Azure or tested on physical equipment yet". Azure 구독·GitHub 저장소·시크릿·예산 승인 모두 대기
- 벤더 접근: UBTech SDK, SMP 인증, KONE, Skydio 개발자 접근 전부 미확보 → 실제 로봇을 움직인 적 없음
- README 상단 "Status: Phase 2 (pilot-ready) built" 및 "production cells in AWS" 문구는 낡음 (본문은 Phase 4 + Azure)
- 판정: **코드 일부 동작** (테스트 다수 존재, 문서상 통과. 단 전부 시뮬레이션·가짜 대상, 실제 로봇·AI 모델·배포 없음)

#### 근거 없거나 문서끼리 안 맞는 부분
- 클라우드: Architecture Plan 은 AWS (EKS, ap-southeast-5 등, AWS 언급만 있음). 코드·Phase 3 이후는 "Microsoft Azure only" (ADR 0025 가 AWS 대체). Plan 문서 미갱신
- 메시징: Plan 은 Kafka(MSK/Confluent). Next Steps 는 Azure Event Hubs 생성 언급
- 테스트 수: Phase 3 report 295 → Next Steps 326 (시점 차이, 모순은 아님)
- 시장: Concept/Deck 는 MY·AU (+SG, GCC). 코드에는 US, US-sovereign 환경과 미국 판매세 플러그인. 미국 시장 계획 근거 문서 없음
- 하드웨어: Concept 1순위는 중국산 휴머노이드 (UBTech, Unitree 등). 코드는 sovereign 사이트에서 중국산 벤더 전면 거부 (ADR 0018). 즉 정부·시험기관용 sovereign 구성에는 휴머노이드 선택지가 사실상 없음 (Walker S2 는 중국산). 피치의 핵심 "humanoid" 와 충돌
- 휴머노이드 런타임 약 2시간인데 Humanoid Guard 플랜은 "12 h/day duty with battery swap". 배터리 교체는 Walker S2 만 가능
- Phase 순서: Plan 은 Phase 0(인프라)을 맨 처음 4주로 정의. 실제로는 Phase 4 이후 마지막에 작성
- Phase 2 수용 조건 "two paying pilots live" 와 Phase 3 "10 sites, 30+ devices, 99.9% over 30 days" 모두 미달성인데 다음 Phase 진행
- Deck slide 9 "Built with SCEI exam operations": SCEI 시험 운영과 함께 만들었다는 근거 없음
- Deck slide 7 다국어 (영어, 말레이어, 중국어, 타밀어): 코드 검증 안 함, 문서상 주장만
- 이름: Concept 은 "Formee Aegis" 를 placeholder 로, 폴더는 Iron Man. 담당자 이름: Azeezur Rahaman (Director, Formee Holdings / SCEI), Jim (SCEI Azure), Zubair (지출 승인). Phase 3 report 작성자 표기 "@Formee Express"

#### 사이트 배치안
Security 산업 페이지에 세 번째 툴로 추가 (bigbrother, security-watchdog 다음)

##### Tool row
- name: Aegis
- short-name chip: Aegis
- summary: Robot security guards, watched by people.
- desc: A humanoid front-desk guard and patrol robots, connected to a remote operations team that checks every alert.
- highlights:
  - [Robot patrols, "Scheduled and random routes with checkpoints and patrol logs.", radar]
  - [People decide, "Operators verify alerts before anyone acts.", headset]
  - [Exam support, "Flags for the chief invigilator, who always decides.", school]

##### Tool page
- hero desc: Aegis puts a robot at your front desk and patrol robots around your site. A remote operations team watches over them, checks each alert and writes up what happened, so your own team responds only to real events.
- journey: flow
  1. Survey and map the site · chips: Sites, Maps
  2. Patrol on schedule · chips: Patrols, Checkpoints
  3. Detect and verify · chips: Alerts, Live view
  4. Respond and dispatch · chips: Escalation, Guard app
  5. Report and review · chips: Incidents, Patrol log
- features (4):
  1. Autonomous patrol · "Robots follow scheduled and random routes and log every checkpoint." · checks: Scheduled and random routes / Lift and door passage / Exportable patrol log · visual: 사이트 평면도 위 순찰 경로와 체크포인트 점
  2. Front desk and visitors · "A robot at reception checks visitors in and lets their host know." · checks: QR and badge check-in / Pre-registered visitors / Host notification · visual: 로비 로봇 화면의 방문자 체크인 카드
  3. Operations console · "One screen for robots, alerts and live video, with a person in charge." · checks: Alert queue by severity / Live video and talk-down / Every action logged · visual: 관제 콘솔 (지도 + 알림 큐 + 영상 타일)
  4. Exam invigilation · "Robots roam the exam hall and send flags with clips to the chief invigilator." · checks: Seat-plan aware rounds / Clips sent to staff / A person always decides · visual: 시험장 좌석 배치도와 플래그 목록
- ai cards (4):
  - radar · Detection at the edge · Spots people in restricted zones, open doors and heat.
  - circle-check · Second check · Alerts are checked again before reaching an operator.
  - file-text · Report drafts · Drafts the incident timeline for an operator to approve.
  - shield · Privacy first · Faces blurred by default, facial recognition off.
- extra audience cards (3):
  - Campuses · "Cover libraries, lobbies and car parks after hours." · photo: 밤의 대학 캠퍼스 로비
  - Exam centres · "Give invigilators an extra set of eyes in large halls." · photo: 넓은 시험장 (학생 얼굴 안 보이게)
  - Offices and towers · "Welcome visitors and patrol floors after hours." · photo: 오피스 로비 리셉션
- FAQ (5):
  - Q: Does the robot act on its own? A: No. It observes and reports. A trained operator checks alerts and decides what happens next.
  - Q: Does Aegis use facial recognition? A: It is off by default. Faces are blurred unless a site has a documented legal basis and turns it on.
  - Q: Will the robot accuse a student in an exam? A: No. It sends flags and clips to the chief invigilator, who makes every decision.
  - Q: Which robots does it work with? A: Aegis is built to work with robots from several makers behind one console. Supported models are confirmed per site.
  - Q: Where is our data kept? A: Aegis is designed to keep each client's data in its home country. Hosting is confirmed during setup.
- 빼야 할 주장:
  - 가격 전부 (proposal), 60일 파일럿 50%
  - 99.9% 가용성, 0.05 s / 3 s 지연시간 등 성능 수치
  - "Designed for PDPA and the Privacy Act", ISO 27001, 펜테스트, 면허 관제센터
  - 특정 로봇 모델·벤더명 (UBTech, Unitree, Spot, KONE, DJI, Skydio, Gallagher, Milestone): 접근권 없음
  - 타사 수치 (Cobalt 93%, Asylon 30%, Knightscope $11/hr) 를 Formee 성과처럼 쓰는 것
  - 미국 판매세, 미국 시장, sovereign 비중국산 하드웨어
  - 드론 비행, talk-back, 다국어, "never sleeps" 류 과장, "Built with SCEI"
  - 이름 "Iron Man"
- 아이콘: radar, headset, school, circle-check, file-text, shield 모두 현재 icons.js 에 있음. 로봇 아이콘이 필요하면 bot 사용 가능

#### CEO에게 확인할 것
- 공개 이름: "Aegis" 로 갈지 (상표 검토 결과), "Iron Man" 외부 노출 금지 확인
- 허브에 Aegis 를 Security 에 넣을지, 시험 감독 때문에 Education 에도 교차 노출할지
- BigBrother 와의 경계: "Platform only" (고객 카메라 AI) 를 Aegis 에 둘지 BigBrother 로 넘길지
- 미국 시장 진출 계획이 있는지 (판매세 플러그인 요청 이유)
- 클라우드 확정: Azure 인지, Architecture Plan(AWS) 갱신 여부
- sovereign 구성에서 쓸 비중국산 휴머노이드가 있는지
- 라이선스 경비업체 파트너, 법률 의견, SCEI 파일럿 일정 상태
- 허브에 가격을 보여줄지 (현재 proposal)

#### 가장 큰 리스크
- 실제 로봇·AI 감지 모델·클라우드 배포·벤더 접근이 하나도 없는데 문서는 "build finished" 라고 하므로, 허브가 실존 서비스처럼 보이면 과장 광고·법률(경비업 면허, 개인정보) 리스크가 큼.

### 2-3. BigBrother (BigBrother Build)


#### 읽은 파일
- AI_Camera_Safety_Proposal_Service_Stations.pdf (오너용 제안서, 14p, 전부 읽음)
- AI_Camera_Cloud_Architecture_Deployment_Spec.pdf (내부 기술 스펙 v0.2 DRAFT, 21p: 1~4장, 10장, 12장, 16~17장 읽고 나머지 grep)
- BigBrother_Step_by_Step_Build_Guide.docx (전부 읽음). 같은 이름 PDF는 동일본으로 보고 열지 않음
- CODING_INSTRUCTIONS.md (원본 폴더본 = Full Build 안 사본, diff 차이 없음. 앞 75줄 + 플러그인 표)
- 압축 해제: Build1_infra_v1.0, Build2_cloud-services_v1.2, Build3_plugins-pack_v1.0, Build4_web-dashboard_v1.1, Build5_edge_v1.0, Build6_docs_v1.0, Full_Build_v1.0
- unzip -l 만: Build2 v1.0(65 files), v1.1(67), Build4 v1.0(50)
- 코드: plugins.py, weapons.py, asr.py, detectors/README.md, providers.py, seed.py, README "Done vs still to do", grep 결과
- logos/ 30개 파일명만 확인 (이미지 안 열어봄)
- 못 읽은 것: 없음. 대시보드 스크린샷 13장(docs/screenshots/)은 존재만 확인

#### 무엇인지 / 누구를 위한 것인지
- 호주 주유소(service station)·편의점 체인용 AI CCTV 안전·보안 플랫폼
- 기존/신규 4K PoE 카메라(마이크 내장) + 매장 안 소형 AI 박스(edge) + NVR(녹화기) + Azure 호주 리전의 전국 관제 대시보드
- 구매자: 여러 매장을 운영하는 주유소·편의점 네트워크 오너/디렉터 ("owners and directors of multi-site service-station and convenience networks", proposal p1)
- 사용자: 오너, 지역 매니저(area manager), 매장 매니저, 손실방지(LP) 담당, 감사자, 그리고 외부 "licensed monitoring centre"(경찰 신고를 대신하는 유인 관제센터)
- 타깃 고객: 주유소가 맞음. 문서 전체가 forecourt(주유 펌프 구역), fuel drive-off(주유 후 미결제 도주), pump emergency stop 중심. 일반 소매로 확장 가능하나 문서에 없음
- 용어:
  - forecourt: 주유소 펌프가 있는 바깥 마당
  - drive-off: 기름 넣고 돈 안 내고 도망
  - duress: 협박 상황. duress button/phrase = 직원이 몰래 누르는 비상벨/암구호
  - NVR: 네트워크 영상 녹화기 (매장에서 30일 연속 녹화)
  - edge box: 매장 안 AI 연산 PC. 영상은 매장에 남고 이벤트·클립만 클라우드로
  - P1~P4: 알림 우선순위 (P1 = 관제센터 + 오너, P4 = 정보성)
  - legal hold: 증거 영상을 삭제·수정 못 하게 잠그는 기능
  - Alpha Code: 빅토리아주 경찰이 인가 관제업체에 주는 신고 코드
- 실소유자/요청자: "Zubair (SCEI)" (CODING_INSTRUCTIONS.md 1행). 초기 요구사항 9개("Your nine original requirements")가 고객 요청에서 출발한 것으로 보임

#### 핵심 특징 / 주요 기능
- Build1~6은 제품 모듈이 아니라 "빌드 패키지(코드 묶음)" 단위. 순서 있는 개발 산출물:
  - Build1 infra: Azure Bicep 인프라 코드 (리소스 그룹, VNet, Storage, PostgreSQL, Key Vault, Container Apps, 모니터링)
  - Build2 cloud-services: FastAPI 서비스 5개 (ingest_api, alert_engine, notifier, dashboard_api, clip_broker)
  - Build3 plugins-pack: 감지 플러그인 17개 (Build2·5에 같은 코드가 들어 있음)
  - Build4 web-dashboard: React 19 + TS + Vite 관제 대시보드
  - Build5 edge: 매장 PC용 Site Agent + Frigate(오픈소스 영상 AI) + MQTT
  - Build6 docs: INSTALL/DEPLOY/OPERATIONS/EXTENDING/온보딩 체크리스트
  - Full_Build_v1.0: 1~6 합본
- 별도로 "롤아웃 Phase 0~4"(proposal 11장, Suggested): 0 법률·설계 4주 → 1 랩 4주 → 2 파일럿 90일 10개 매장 → 3 지역 50~100개 → 4 전국
- 기능 그룹 (proposal 5장, 50+ 기능 주장):
  - Safety: 무기 감지, 암구호/위협 발언 청취, 비상벨, 화재·연기(보조), 낙상, 소음 이상
  - Security: 영업 후 침입, 배회, 수상한 행동, 마스크 착용, 카메라 훼손, 카드 스키머
  - Forecourt & Vehicles: 번호판 없는 차, 도난차 감시목록, 주유 도주, 펌프 흡연·휴대폰
  - Operations & Staff: 대기열, POS 불일치, 직원 절도 패턴, 금고 열림, 정전·인터넷 끊김
  - Analytics: 일일 요약 메일, 히트맵, 다지점 번호판 이력, 사각지대 지도
- 플랫폼 공통: 기능별 on/off 스위치(오너·매장 단위), P1~P4 라우팅·자동 에스컬레이션, 증거 legal hold, 타임라인·프레임 단위 재생, 역할 기반 접근
- 정책: 000(호주 긴급번호) 자동 발신 절대 안 함. P1은 인가 관제센터 사람이 확인 후 신고. 얼굴인식 없음

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (모든 문서가 "No prices are quoted")
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 문의형(Talk to Our Team)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **BigBrother** | All plans | Talk to Our Team | Talk to Our Team | - | - | Priced per site with the Formee team |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **없음.** 제안서, 빌드 가이드, 클라우드 스펙, 코드 README 모두 "No prices are quoted" (Azure 비용은 견적 때 계산기로)라고 명시. 판매 가격, 구독료 0
- 가격: 없음. 모든 문서가 "No prices are quoted", Azure는 견적 시 공식 계산기 사용 (proposal 9장, arch spec, CODING_INSTRUCTIONS)
- 업계 통계 (proposal p2, p4, 출처 인용됨, 제품 성과 아님):
  - 호주 소매 범죄 연 약 $9 billion (ARA 2024/2025)
  - 소매·패스트푸드 직원 87% 언어폭력 경험 (SDA 2023)
  - 주유 도주 연 약 $82 million, 퀸즐랜드 매장당 평균 $9,600 (ACAPMA, ABC 2022)
  - 절도의 60%를 같은 10%가 저지름 (ARA 2024)
- 제품 쪽 숫자 (설계값/목표):
  - "50+ switchable AI features" (proposal 표지)
  - 30일 연속 녹화, 사이트당 3~4 TB (요구사항, 사이트당인지 전국인지 미확정)
  - 파일럿 목표: "P1 reaches the operator in under 30 s" (목표치, 실측 아님)
  - 에스컬레이션: P2 미확인 2분 → P1, P3 10분 → P2 (Suggested)
  - 일일 요약 메일 오전 7시
- 정직한 부분: proposal p5 "Honest notes"에 무기·낙상·흡연·스키머는 학습 모델/현장 튜닝 필요, 파일럿에서 검증 전엔 믿지 말라고 명시

#### 규정/컴플라이언스 주장
- Privacy Act / OAIC 얼굴인식 가이드: 얼굴인식 안 씀 (OAIC의 7-Eleven, Bunnings 결정 언급). 코드에도 얼굴인식 없음
- NSW Workplace Surveillance Act 2005 (직원 14일 사전 통지 + 표지판), NSW Surveillance Devices Act 2007, Vic Surveillance Devices Act 1999: 오디오 사용 전 주별 확인 필요라고만 씀
- QLD, WA, SA: "must be checked" (미검토)
- Victoria Police Alpha Code / Category A 알람 절차: 관제센터 경유 설계 근거
- Azure 호주 데이터 상주(data residency), Blob 불변 저장(legal hold)
- "This summary is not legal advice" (proposal 10장). 인증(ISO, SOC2 등) 주장 없음. 모두 검증 안 된 설계 의도
- WHS(산업안전) 기록용으로 쓸 수 있다고만 언급

#### 코드 실제 상태
- 스택: Python 3.11 FastAPI + Pydantic v2 + SQLAlchemy 2 + Alembic, PostgreSQL 16, React 19 + TS + Vite, Azure Bicep, Docker Compose, Frigate, Mosquitto, faster-whisper/Vosk(STT)
- 규모: Python 약 6,100줄(테스트 제외), 대시보드 TS/TSX 약 2,200줄. 대시보드 15개+ 페이지 실제 구현, 빌드 결과물(static/) 포함
- 테스트: 가이드는 pytest 88개 + vitest 22개 주장. 실제 test 함수 68개(services 52 + edge 16) + parametrize 3곳 → 88개와 대체로 맞을 수 있음. vitest는 22개(3+19) 일치. 내가 실행하진 않음 (규칙상)
- Bicep: "0 errors, 0 warnings" 주장. 실제 배포는 한 번도 안 됨 ("Do not run a live deploy until the Azure subscription is approved", guide 4.4)
- 플러그인: 문서는 "50+", 코드 레지스트리는 17개 (services/aicam/common/plugins.py PluginInfo 17개). 제안서 기능 중 낙상, 흡연, 휴대폰, 스키머, 화재, 주유 도주, 침입, 대기열 등은 플러그인 없음
- 스텁/목/데모 근거:
  - 무기: "No trained model is shipped" (edge/site_agent/plugins/weapons.py 2행). COCO 'knife'만, 총은 감지 못 함 (edge/detectors/README.md)
  - 도난차: PoliceFeedProviderStub가 NotImplementedError, MockStolenVehicleProvider "reported stolen (MOCK DATA)" (services/aicam/vehicle/providers.py)
  - POS: "POS adapter placeholder" (edge/site_agent/plugins/pos_exceptions.py 1행)
  - 관제센터 연동: "Placeholder JSON contract" (services/aicam/notifier/providers.py 94행)
  - 재방문 추적: "cross-visit matching is a TODO hook" (edge/site_agent/plugins/behaviour.py 3행)
  - Dahua 이벤트 코드·재생 URL·번호판 필드: "TO VERIFY on the target firmware" (edge/site_agent/dahua.py, evidence.py)
  - 스토리지 기본값 storage_mode "fake" (services/aicam/common/config.py 21행)
  - 라이브 뷰: "demo shows a test clip" (dashboard/src/pages/Live.tsx). 매장 실시간 중계 미구현
  - 로그인: SPA는 데모 로그인만, Entra MSAL 버튼 미연결 (guide 5.5, 7.5)
  - 시드 데이터: "Demo Fuel Group (fictitious)", "Owner (placeholder)" +61400000000 (services/aicam/seed.py)
  - STT 엔진 미포함, 오디오 정확도 미검증 (edge/site_agent/audio/asr.py)
- 실제 하드웨어·매장 테스트: 없음. 파일럿 0곳
- 판정: 코드 일부 동작 (로컬 데모 스택 + 테스트 존재, 문서가 테스트 통과 주장. 단 핵심 AI 감지·외부 연동은 없음/목업, 배포·현장 검증 전무)

#### 근거 없거나 문서끼리 안 맞는 부분
- 기능 수: proposal·arch spec "50+ plugins", arch spec 10장 "The BigBrother Build ships 50+ plugins" ↔ build guide·코드 17개
- 카메라: proposal은 "supplied and configured by us" 신규 카메라 ↔ build guide 3장 "Existing site IP cameras and NVR"
- 인프라: arch spec은 Front Door + WAF, Static Web App, Sentinel, DR 리전 포함 ↔ Build1에서 모두 "Not included"
- 연결 방식: arch spec "start with Option 2 (outbound HTTPS with mTLS)" ↔ 코드 ingest는 per-site key, mTLS는 "recommended"
- 3~4 TB가 사이트당인지 전국인지 미정 (proposal 11장 open question)
- 통합(POS, 펌프 컨트롤러, 출입통제, PA, 날씨, 화재 패널)은 proposal에서 기능처럼 쓰지만 모두 provider 목업 (arch spec 12장 "with a mock implementation")
- "Within seconds" 알림, "police-ready evidence" 표현: 실측 없음
- 제안서는 "brand-free"(BigBrother 이름도, Dahua도 없음) ↔ 대시보드 UI 타이틀 "BigBrother - Site Safety" (dashboard/index.html)

#### 이름 / 브랜딩
- 이름 변형: BigBrother (작업명, "Working name"), BigBrother Build, "AI Camera Safety System"(제안서), "AI Camera Safety & Security"(제안서 표지), 패키지명 aicam, bigbrother-dashboard, UI "BigBrother - Site Safety"
- 담당: Zubair (SCEI). 이메일·도메인 없음
- 로고: 30개 시안, 확정 없음 ("No logo has been selected as final", guide 14장). 01 wordmark_target_O, 02 icon_eye_aperture, 03 combo_shield_eye, 04 icon_B_camera, 05 wordmark_red_dot, 06 icon_network_cube, 07 combo_lighthouse_forecourt, 08 wordmark_serif_swoosh, 09 icon_owl_app, 10 combo_hand_site, 11 wordmark_hazard_bar, 12 icon_B_smile, 13 combo_radar_dial, 14 icon_B_eye, 15 wordmark_dark_glow, 16 icon_cloud_lens, 17 combo_mountain_seal, 18 wordmark_stacked_block, 19 icon_prism_shield, 20 combo_nozzle_eye, 21 wordmark_brush_script, 22 icon_hex_camera, 23 combo_pixel_eye, 24 icon_abstract_figures, 25 wordmark_viewfinder, 26 combo_gauge_eye, 27 icon_radiant_iris, 28 combo_plugin_puzzle, 29 wordmark_outline_dot, 30 combo_verified_eye_app
- 브랜드 리스크 ("Big Brother"):
  - 오웰 『1984』의 감시 국가 상징. 이 제품 자체가 직원 마이크 녹음·직원 절도 패턴 분석을 포함하므로 "직원 감시" 인상이 그대로 붙음. 제안서의 프라이버시 메시지(얼굴인식 없음, 사람 검토)와 정면 충돌
  - 호주 소매 노조(SDA) 데이터를 판매 근거로 쓰는데, 이름이 직원 감시를 떠올리게 해 노조·직원 반발 위험
  - TV 프로그램 "Big Brother"(호주에서도 방영) 상표와 겹칠 수 있음. 상표 검색 안 됨 (확인 필요, 문서에 언급 없음)
  - CEO 본인도 오너용 자료를 "brand-free"로 둠. 대외 이름으로는 부적합하다는 신호로 읽힘
  - 로고 시안 30개 중 눈(eye) 모티프가 10개 가까이 있어 감시 이미지 강화
- 하드웨어 리스크(문서 외 일반 지식, 확인 필요): 내부 스펙이 Dahua(중국 제조사) 카메라·NVR 고정. 호주 정부가 2023년 정부 시설에서 Hikvision/Dahua 카메라를 철거한 전례가 있어 대형 체인 조달 시 이슈 가능

#### 다른 Formee 제품과 겹침
- Security 계열 Watchdog, Iron Man(Aegis)와 같은 "AI 영상 보안" 영역. 차별점은 주유소 forecourt·POS·직원 duress 특화
- Sales(BlueGen/Pulse)와는 무관. Aged care/Childcare 쪽 낙상 감지·비상 알림과 기술 공유 가능성
- hub 표기: industry Security, slug bigbrother 유지 가능하되 표시명은 재검토 권장

#### 사이트 배치안
- 표시명 제안: 결정 전까지 "BigBrother" 대신 중립 이름 권장 (CEO 확인). 아래 copy는 이름 없이도 성립하게 작성
- Tool row
  - name: BigBrother (가칭)
  - short-name chip: Site Safety AI
  - summary: AI camera safety for service stations.
  - desc: Turns existing CCTV into live safety sensors that alert the right person by priority, with one national dashboard for every site.
  - highlights:
    - [Staff duress alerts, Silent code word and hold-up button reach a monitoring centre., shield-alert]
    - [Forecourt watch, Flags no-plate vehicles and watchlist matches at the pumps., cctv]
    - [Switch on what you need, Every feature toggles on or off per owner and per site., list-checks]
- Tool page hero desc: An AI camera platform for multi-site service-station networks. Cameras and an on-site AI box watch the store and forecourt, score each event by priority and route it to the store manager, the owner or a licensed monitoring centre, with evidence kept in Australia.
- Journey (flow, 5 steps):
  1. See and hear: cameras and the on-site box process video locally · chips [Live Cameras] [Health]
  2. Detect: switched-on plugins raise events · chips [Settings › Features]
  3. Decide: rules score P1 to P4 and merge into incidents · chips [Alerts & Escalations]
  4. Act: alert the right person, capture snapshots under legal hold · chips [Incidents] [Saved Evidence]
  5. Review: timeline, playback and analytics across all sites · chips [Timeline] [Analytics]
- 4 features
  - Priority alert routing: P1 to P4 levels send each event to the right person and escalate if nobody responds. · checks: Monitoring centre verifies before police are called · Auto-escalation when unacknowledged · Never auto-dials 000 · visual: P1~P4 컬러 큐 카드 + 에스컬레이션 화살표
  - Incident timeline and evidence: Every incident collects snapshots, clips, transcripts and notes in one place. · checks: Pre, during and post snapshots · Frame-by-frame playback · Legal hold with audit trail · visual: Incident detail 스크린샷(03_incident_detail_P1)
  - Feature switches per site: Owners choose which detections run at each site, with changes applied without a restart. · checks: On or off per owner or per site · Dependency warnings · Every change audit-logged · visual: Settings › Features 토글 화면(04 스크린샷)
  - Forecourt and vehicle watch: Plate reads, no-plate vehicles and a local watchlist with reasons and expiry dates. · checks: Covered or unreadable plate alerts · Watchlist with expiry · Plate search with access logging · visual: Watchlist 페이지(08 스크린샷)
- 4 ai cards
  - bot · On-site detection · Video is analysed on the site box, so detection keeps running if the internet drops.
  - megaphone · Code word listening · Speech-to-text matches a secret staff phrase without storing it.
  - radar · Blind-spot map · Shows camera coverage and warns when a key zone goes unwatched.
  - chart-scatter · Daily summary · Each morning, yesterday's incidents and response times across all sites.
- 3 audience cards
  - Network owners and directors · One national view of risk and the features each site runs. · photo: 본사 사무실에서 지도 대시보드 보는 사람
  - Store and area managers · Alerts on the phone for the issues their sites need to act on. · photo: 야간 주유소 카운터 직원과 매니저
  - Monitoring centres · Verified P1 events with live context, ready for a call to police. · photo: 관제센터 모니터 벽
- 5 FAQ
  - Does it use face recognition? · No. Detections use appearance and movement, not identity.
  - Will it call the police automatically? · No. P1 alerts go to a licensed monitoring centre, whose operator verifies and calls 000.
  - Where is the data stored? · On the on-site recorder and in Microsoft Azure Australia regions. Event clips are deleted after about 31 days unless placed on legal hold.
  - Can we use audio recording? · Only after state surveillance laws are checked and staff notice and signage are in place.
  - Is it available now? · It is being prepared for a pilot. Detection accuracy is measured during the pilot before sites rely on it.
- 빼야 할 claim
  - "50+ features" (코드 17개)
  - 무기 감지, 총기 감지, 낙상, 흡연, 스키머, 주유 도주 감지 (모델·플러그인 없음)
  - 도난차 DB 조회 (스텁, 법적 합의 필요)
  - "within seconds", "under 30 s", "police-ready" 등 성능·결과 수치
  - 업계 통계($9 billion, 87%)는 문제 제기용으로만, 제품 성과처럼 쓰지 말 것
  - POS·펌프 연동 (목업)
  - Dahua 등 하드웨어 브랜드명 (내부 전용 규칙)
  - 컴플라이언스 보장 표현 (법률 자문 아님 명시)

#### CEO에게 확인할 것
- 대외 제품명: "BigBrother"를 hub에 써도 되는지, 대체명 계획 있는지. 상표 검색 했는지
- hub summary "AI video security and monitoring" 대신 주유소 특화로 바꿔도 되는지
- 첫 고객/파일럿 대상 (Zubair/SCEI가 고객인지 파트너인지), 파일럿 일정
- 50+ 기능 중 hub에 실제로 쓸 범위 (현재 코드 17개 기준으로 가도 되는지)
- 카메라를 공급하는지(proposal) 기존 카메라를 쓰는지(guide)
- Dahua 하드웨어 고정 여부 (조달 리스크)
- Watchdog, Aegis와 hub에서 어떻게 구분할지
- 로고 30개 중 선택 여부

#### 가장 큰 리스크
- "Big Brother"라는 감시 상징 이름이 프라이버시·직원 신뢰가 핵심인 제품 메시지를 무너뜨리고, 문서가 주장하는 50+ AI 감지 중 실제 코드·모델은 거의 없음 (무기 모델 0, 플러그인 17, 현장 테스트 0)

### 2-4. BlueGen (BlueGen Build)


#### 읽은 파일
- 소스 폴더: `Others/BlueGen Build/` 안에 zip 7개만 있음 (별도 문서 없음). bluegen_part1..6.zip, bluegen_full.zip (모두 11/17 생성)
- bluegen_full.zip 전체 압축 해제: `<scratch>/x/bluegen/bluegen_full/bluegen/`
- part1..6은 `unzip -l` / `unzip -v`(CRC)로만 비교
- **full = part 합계 맞음.** part들은 누적 증분(각 part가 바뀐 파일만 다시 담음). 각 파일의 "가장 마지막 part" CRC가 full과 68개 파일 모두 일치. 파일 목록 차이는 디렉터리 엔트리뿐
- 직접 읽은 것: README.md (유일한 문서, 438줄), .env.example, pyproject.toml, scripts/demo.sh, agents/verification.py · mock.py · gateway.py, outreach/senders.py · templates.py(일부), data_foundation/normalise.py(일부) · importer.py(일부) · industries.py, web/app.py(라우트), tests/conftest.py, 테스트 파라미터 부분, 샘플 CSV/템플릿
- 못 읽은 것: 없음. 다만 checker.py, outreach/service.py, kpis.py, admin/*는 grep과 README 설명으로만 확인 (전부 읽지는 않음)
- 실행/테스트는 규칙대로 하지 않음

#### 무엇인지 / 누구를 위한 것인지
- README 정의: "lead-management platform for five client industries" (childcare, aged care, retail & supermarkets, health & dental, colleges & education)
- 쉽게 말해: **회사가 이미 가진(구매했거나 CRM에서 뽑은) 잠재고객 명단을 정리·점검해서, 고객사별로 하루치 리드 묶음을 넘겨주고, 사람이 승인한 메시지만 보내는 내부 운영 도구**
- 리드(lead) = 상품에 관심 있을 수 있는 잠재고객 연락처 한 건
- 구매자(고객사): 어린이집, 요양원/재가요양, 마트, 치과/병원, 사립 칼리지(유학생 모집). 예시 고객사명 "Sunny Days"(어린이집, 가상)
- 사용자: BlueGen 운영팀 (admin, operator, reviewer) + 고객사 열람 전용 계정(client_viewer)
- 대상 국가: AU 기본, NZ, US, CA, UK, IE·EU 일부, IN (+ 유학생 출신국 NP, PH)
- 성격: 셀프서비스 SaaS가 아니라 CLI 중심 내부 도구 + 읽기 전용 웹 대시보드

#### 핵심 특징 / 주요 기능
- **Part 1..6 = 빌드 단계(build stage)이면서 각각 모듈 하나씩 추가.** 제품 요금제/모듈 판매 단위 아님
  - Part 1: 데이터 기반. CSV 가져오기, 정규화(이름·이메일·전화 E.164·우편번호), 지오코딩(내장 지명 36개), 중복 병합, 출처 기록, 수신거부 목록(SHA-256 해시)
  - Part 2: LinkedIn 주소 점검(오프라인). 저장된 LinkedIn URL을 "이미 가진 레퍼런스 DB(CSV)"와 대조 → genuine / suspect / unverifiable, 사람 QA 큐
  - Part 3: "AI" 검증·보강 에이전트. 직함에서 직무/직급 추출, 일관성 검사, quality_score(0..1). Colibri Gateway(OpenAI 호환) 경유 설계지만 **mock만 있음**
  - Part 4: 타게팅 엔진. 업종별 세그먼트(필터 15개 공통 + 업종별 6..10개), 제외 규칙, 점수 순위
  - Part 5: 일일 납품(CSV/JSON/Mock CRM/Mock Webhook) + 이메일/SMS/WhatsApp 아웃리치. 2인 승인, 수신거부(STOP) 처리, 발송 한도, 야간 금지 시간. **발송기는 전부 mock**
  - Part 6: KPI 리포트, 관리자 도구(역할, 감사 로그 append-only), 읽기 전용 웹 대시보드, Docker
- 일일 흐름: 가져오기 → LinkedIn 점검 → 에이전트 → 세그먼트 → 납품 → 메시지 준비 → 다른 사람 승인 → 발송(mock) → 수신거부/결과 기록 → 리포트

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 공통 요금제 Basic / Standard / Premium(12/07 출시 임시가), 연간 20% 할인, 14일 무료 체험

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **BlueGen** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **없음.** 문서와 코드 어디에도 판매 가격 없음
- 가격: **없음** (어떤 파일에도 가격/통화 없음)
- 숫자(README):
  - "pytest runs 86 tests" → 테스트 함수 61개 + parametrize 케이스로 세면 정확히 86. 주장과 일치 (실행은 안 함)
  - 하루 기본 리드 20건 (`BLUEGEN_DEFAULT_LEADS_PER_DAY`), 1인당 최대 연락 3회, 같은 사람 72시간 간격, SMS/WhatsApp 20:00..08:00 금지
  - quality_score 공식, 순위 점수 공식(0.4 fit + 0.25 intent + 0.25 quality + 0.1 freshness) 공개
  - Positive-lead KPI 목표 ">17%" vs "17 of 20"(=85%) 모순: README·config.py에 TODO로 남김
- 강점으로 쓸 만한 것(코드로 뒷받침됨): 스크래핑 안 함, 모델에 이메일/전화 안 보냄, 2인 승인 없이는 발송 불가, 수신거부 즉시 반영(승인 뒤에도), 감사 로그, 같은 리드 같은 고객사에 두 번 안 줌, 연락처 마스킹

#### 규정/컴플라이언스 주장
- README가 법 이름을 나열: Australian Privacy Act, Spam Act, Do Not Call Register, GDPR/UK GDPR, PECR, US TCPA, CAN-SPAM, Canada CASL, India DPDP. **PDPA(싱가포르 등)는 언급 없음**
- 문맥은 "실제 외부 연동을 붙일 때 이 법들에 대해 검토가 필요하다"는 것. **준수했다/인증받았다는 주장은 없음.** 법률 검토 기록 없음
- 코드에 실제로 있는 장치:
  - lawful_basis(consent / legitimate_interest / contract / unknown): **CSV 열 값을 그대로 믿음** (importer.py 93..97행). 근거 증빙·동의 기록 시점 없음
  - 채널별 동의(consent_channels)도 CSV 값 그대로
  - 이메일 템플릿에 발신자 표시 + 수신거부 링크, SMS/WhatsApp "Reply STOP to opt out." (Spam Act/CAN-SPAM 형식 요건 흉내)
  - 수신거부 링크 호스트는 `https://unsubscribe.bluegen.invalid/u/` 자리표시자, 토큰 비밀키 하드코딩 `"bluegen-dev-secret"` (outreach/templates.py 17, 47행)
- 없는 것: Do Not Call Register 조회(코드에 DNCR 관련 없음, 내부 suppression만), 보존기간 삭제 작업(설정값 365일만 있고 job 없음, README "what remains"), 열람/삭제 요청 처리, 데이터 출처 계약/ToS 확인
- **민감정보 모순**: README는 모델이 ethnicity/religion/health를 내면 버린다고 강조하지만, 타게팅 필터에 `community` "Community / cultural background", 소매 `cuisine`(halal 등), 요양 `health_interests`(dementia, chronic_conditions), `income_band`가 있음 (industries.py). 가져온 데이터로는 이런 민감 속성으로 타게팅 가능 → GDPR 특수범주/호주 Privacy Act 민감정보 이슈

#### 리드 데이터 출처 (요청 질문)
- 스크래핑: **안 함.** 네트워크 라이브러리 import 없음(urllib는 URL 파싱용만). 테스트 4곳에서 socket을 막고 전체 흐름 실행 (test_part2/3/4, test_e2e)
- 유료 API: **없음.** 이메일 검증 API, 전화 HLR, 데이터 브로커 API 연동 없음
- 실제 출처: CSV import만. CLI 도움말 "import a purchased-database CSV", `--source vendorX-AU-2026-11` 예시 (cli.py 25..27행), importer.py 첫 줄 "CSV importer for purchased base databases". 즉 **구매한 명단 또는 CRM export 전제**. 어디서 사는지는 미정
- LinkedIn "레퍼런스 DB"도 그냥 CSV(샘플 7행). 이 DB를 어떻게 모았는지 설명 없음
- 제안서(proposal)에 있던 Meta/Facebook/Instagram "likes and dislikes" 단계는 약관/정책 충돌로 **의도적으로 안 만듦** (README Open questions). 그런데 `interests` "Interests / likes & dislikes" 필터는 공통 필터에 남아 있음
- "search intent", "urgency" 같은 값도 가져온 CSV 열에서 읽음 → 그런 의도 데이터를 어디서 얻는지 불명

#### 이메일/전화를 정말 검증하나? (요청 질문)
- **아니오. 형식 검사와 정규화만 함.**
  - 이메일: 정규식 `EMAIL_RE` 통과 여부 + 소문자화 (normalise.py). MX 조회, SMTP 확인, 반송 확인 없음
  - 전화: E.164로 바꾸고 국가번호가 나라와 맞는지만 (verification.py `phone_country_mismatch`, severity info). 실제 개통/수신 가능 여부 확인 없음
  - "AI" 검증: `MockColibriTransport`가 정규식 규칙으로 답함 (agents/mock.py 첫 줄 "deterministic, rule-based stand-in for the self-hosted models. No network."). 이름이 test/asdf/fake면 hard 이슈, 21세 미만인데 director면 soft, 이메일 도메인과 회사명 불일치면 info
  - 실제 HTTP Transport 구현 없음. `make_client`는 transport 없으면 항상 mock 사용 (agents/pipeline.py 17행)
  - 계획 모델: qwen2.5-7b-instruct(fast), llama-3.1-70b-instruct(large), 자체 호스팅 가정 (.env.example)
- 결론: 허브 문구 "real, reachable leads"는 **근거 없음**. reachable(연락 가능) 검증 기능 없음

#### 코드 실제 상태
- 스택: Python 3.11+, pydantic 하나만 의존, SQLite, 표준 라이브러리 http.server 대시보드, argparse CLI, Docker(non-root, read-only FS). 총 약 5,600줄(테스트 포함)
- 테스트: 86개 주장 = 코드로 셈 86개 일치. 하지만 모두 가상 샘플(example.com, "Sample Carer One") 기준. 실행 결과 로그 없음
- mock 근거:
  - agents/mock.py: Colibri 게이트웨이 전체 mock
  - outreach/senders.py: "Only mocks ship: they record messages in an outbox and never touch the network."
  - delivery/exporters.py: MockCRM, MockWebhook(요청을 리스트에 저장만)
  - cli.py 349행: "Senders: MOCK (nothing leaves this machine)"
- 샘플 데이터: 리드 CSV 3개 합쳐 약 40행, 레퍼런스 7행, 지명 36개, 템플릿 3개. 전부 가상
- TODO: config.py 31행 KPI 17% vs 85%
- 배포 기록 없음. 실제 고객/데이터로 돌린 흔적 없음
- 장점: mock 이지만 구조는 깔끔함(인터페이스 분리, 감사 로그 트리거, CSV 수식 주입 방어, webhook HMAC 서명, CSP 헤더)
- **판정: 코드 일부 동작** (테스트와 실행 가능한 CLI가 있고 README가 86 tests 통과를 말함). 단 핵심 "AI 검증"과 모든 외부 연동은 mock이고, 이메일/전화 실검증은 없음

#### 근거 없거나 문서끼리 안 맞는 부분
- 허브 현재 문구 "AI lead data verification, so your team only spends time on real, reachable leads": AI는 mock 규칙, reachable 검증 없음
- 허브는 "AI lead data verification"이 전부처럼 보이지만 실제 범위는 타게팅 + 일일 납품 + 아웃리치 승인까지 포함하는 리드 운영 플랫폼
- pyproject 설명 "AI lead-generation platform" vs README "lead-management platform" vs 허브 "lead data verification": 정체성 3가지
- KPI 17% vs 85% (README 자체가 인정)
- "sensitive trait 차단" 강조 vs community/cultural background·health_interests·halal 필터 존재
- "likes & dislikes" 소셜 단계 안 만든다 vs `interests` 필터 라벨에 "likes & dislikes" 남음
- "LinkedIn verification": 실제는 우리 CSV끼리 대조. LinkedIn 쪽 확인 아님
- 제안서(proposal s.1, s.4-5, s.16) 언급되지만 폴더에 제안서 없음
- 수신거부 링크/비밀키가 자리표시자 → "opt-outs honoured" 는 로컬 mock 기준에서만 참

#### 이름 / 브랜딩
- 제품명: "BlueGen AI"(README, pyproject), "BlueGen"(허브). 패키지/CLI `bluegen`
- 회사: "Formee AI Team" (pyproject description)
- 외부 이름: "Colibri Gateway" (AI 게이트웨이, 자체 서비스인지 외부인지 불명)
- 도메인: `bluegen.invalid`(자리표시자), 샘플 `example.com`, `hooks.example.invalid`
- 사람 이름: 샘플 사용자 admin, olivia, rita, sunny, alice, bob, carol, dave (전부 가상). 실제 연락처/이메일 없음

#### 다른 Formee 제품과 겹침
- **Pulse**(같은 Sales and Marketing 업종): Pulse는 소셜 콘텐츠, BlueGen은 리드 데이터/아웃리치. 겹침 적음, 연결 스토리 가능
- 고객 업종이 다른 Formee 제품과 같음: Childcare(Childcare robotics/Kids), Aged care, Education(LMS/SMS/Lumina, 칼리지 유학생 모집), Health & dental. BlueGen은 이 업종 사업자에게 "신규 고객 리드"를 파는 쪽이라 교차 판매 연결점
- Security(BigBrother/Watchdog) 감사 로그 개념과는 무관

#### 사이트 배치안 (English copy)

##### Tool row (industry page)
- name: BlueGen
- short-name chip: BlueGen
- summary: Lead data checking and outreach with human approval.
- desc: BlueGen checks and organises the lead records you already hold, builds audiences for each client, and prepares outreach that a second person approves before anything is sent.
- highlights:
  1. [Check your lead data] "Clean, de-duplicate and score the records you already have." · icon `list-checks`
  2. [Audiences per client] "Industry filters for childcare, aged care, retail, dental and education." · icon `radar`
  3. [Approval before sending] "Every message needs a second person's sign-off." · icon `shield-check`

##### Tool page
- hero desc: Bring your own CRM export or lead list. BlueGen cleans it, checks it, ranks it for each client and keeps a person in charge of every message.
- journey: **flow** (순서 있음)
  1. Import: "Import a CSV or CRM export; names, emails, phones and postcodes are normalised and duplicates merged." · chips [Import] [Suppression list]
  2. Check: "Rules and AI checks flag missing, inconsistent or suspect records and give each a quality score." · chips [LinkedIn check] [Agents]
  3. Target: "Save a segment per client with industry filters, radius and exclusions." · chips [Segments]
  4. Deliver: "Send each client a daily batch, never the same lead twice." · chips [Deliveries]
  5. Reach out: "Prepare email, SMS or WhatsApp, get a second approval, then send." · chips [Outreach] [Approvals]
- 4 features:
  1. Data foundation
     - text: Every imported field keeps its source, and merges fill gaps instead of overwriting.
     - checks: Phone numbers in international format · Duplicate matching by email, phone or name and location · Hashed suppression list
     - visual: CSV 행들이 하나의 깔끔한 레코드 카드로 합쳐지는 그림, 필드마다 작은 출처 태그
  2. Record checking
     - text: Records are checked for consistency and given a quality score you can sort and filter by.
     - checks: Postcode and suburb cross-check · Placeholder and test entries flagged · Unclear records go to a review queue
     - visual: 레코드 목록에 genuine/suspect/unverifiable 배지와 quality 막대
  3. Industry targeting
     - text: Each industry has its own filters, so a dental clinic and a childcare centre see audiences that fit them.
     - checks: Radius from a location · Exclusions counted by reason · Contact details masked for client viewers
     - visual: 업종 탭 + 필터 패널 + 마스킹된 피드(`t***@example.com`)
  4. Outreach with approval
     - text: Messages are prepared from templates and only go out after a different person approves them.
     - checks: Opt-out wording on every message · STOP replies honoured right away · Quiet hours and contact limits
     - visual: 승인 대기 카드에 "Prepared by Olivia · Approve as Rita" 버튼
- 4 ai cards:
  - `bot` · Job title to function: "Turns free-text job titles into a standard function and seniority."
  - `sparkles` · Plausibility check: "Flags records that look inconsistent, such as a mismatched email domain."
  - `clipboard-check` · Review briefs: "Writes a short note and suggested decision for each record in the review queue."
  - `lock` · Data kept back: "AI never sees email addresses, phone numbers or consent data."
- 3 extra audience cards:
  - Childcare and aged care providers · "Reach local families looking for care, with a daily list sized to your team." · 사진: 어린이집 원장 또는 요양 상담 데스크에서 태블릿 보는 장면
  - Clinics and retailers · "Find nearby households and patients within a set radius of your location." · 사진: 동네 치과 접수대 / 마트 매니저
  - Colleges and education agents · "Organise prospective students by intake, course and home country." · 사진: 유학 상담 미팅
- 5 FAQ:
  1. Q: Does BlueGen collect data from the web? A: No. It works only on lead records you import, such as a CRM export or a list you hold. It does not scrape websites or social media.
  2. Q: Does it confirm that an email or phone number is active? A: Not today. It checks format and consistency and scores each record; it does not test whether a mailbox or number is live.
  3. Q: Can messages go out automatically? A: No. Every message needs approval from a second person, and opt-outs are checked again at send time.
  4. Q: Which industries are supported? A: Childcare, aged care, retail and supermarkets, health and dental, and colleges and education.
  5. Q: Who is responsible for consent? A: You import the lawful basis and channel consent with each record. BlueGen blocks outreach when they are missing, but it cannot confirm how they were collected.
- claims to leave out:
  - "real, reachable leads", "verified emails/phones", 정확도·응답률 숫자
  - "17%" / "85%" positive-lead 목표
  - "compliant with GDPR / Spam Act / CAN-SPAM" 등 법 준수 보장
  - "LinkedIn verified" (LinkedIn 쪽 확인이 아님)
  - 소셜 likes/dislikes 기반 타게팅, cultural background·health 기반 타게팅
  - lead "generation"(새 리드를 찾아준다)는 표현

#### CEO에게 확인할 것
- 제품 정체성: verification 도구인가, 리드 판매/납품 서비스인가, 아웃리치 도구인가? 허브 summary를 어느 쪽으로?
- 리드 원천: 어떤 업체에서 데이터를 사는지, 재판매/제3자 제공이 계약상 허용되는지
- LinkedIn 레퍼런스 DB는 어디서 왔는지 (스크래핑으로 모은 것이면 문제)
- "search intent", "urgency" 데이터는 어떻게 얻는지
- 실제 이메일/전화 검증(MX, SMTP, HLR 등 유료 API) 붙일 계획이 있는지
- Colibri Gateway가 무엇인지 (자체 호스팅 LLM 게이트웨이?) 실제 배포 여부
- Positive-lead KPI 17% vs 85%
- community/cultural background, health_interests, halal 필터 유지할지
- 가격 정책, 첫 고객/파일럿 지역(Point Cook·Tarneit 등 멜버른 서부가 샘플에 반복)
- 법률 검토(Privacy Act, Spam Act, DNCR, GDPR) 받은 적 있는지

#### 가장 큰 리스크
- 구매 명단에 연락하는 사업이라 출처·동의 증빙이 없으면 Spam Act/GDPR 위반 위험이 큰데, 허브 문구는 실제로 없는 "verified, reachable" 검증을 약속하고 있음.

### 2-5. BuildPulse (CRM_BuildPulse)

#### 12/08 업데이트 (Others_CRM_261208)
- 새 폴더: `Others_CRM_261208/Construction (BuildPulse)/` (파일 44개). 아래 내용은 이 폴더 기준이고, 12/05에 적은 내용은 "11/28 빌드"로 남겨 둠
- **이전 파일 13개는 그대로 `Archive/code/`로 옮겨짐** (md5 13개 전부 일치, 새 내용 0). 단 `snapshots/` 4개는 파일 이름만 서로 바뀜(내용은 같은 Phase zip 사본)
- **코드를 처음부터 새로 짬.** `latest build/code/`의 `buildpulse_B0~B5.1.zip` 7개는 이전 Phase0~5와 폴더 구조, 마이그레이션, 모듈 이름이 모두 다른 새 코드베이스. README: "four safeguards ported from the 28 Nov build onto the current FastAPI design" → 11/28 빌드는 참고만 하고 대체됨
- **화면(UI)이 생김.** React + TypeScript 웹 앱(`web/`, 페이지 12개, 약 3,150줄). 이전 빌드는 "no user interface yet"였음
- **시장에 말레이시아 추가.** 호주 + 말레이시아, 영어·말레이어·중국어, AUD·MYR, GST·SST, Malaysia West 지역
- **AI가 실제 모델 연결 코드를 가짐.** Microsoft Foundry(Azure OpenAI, 기본 gpt-4.1-mini / gpt-4.1) 호출 코드 있음. 단 설정이 없으면 가짜 모델로 돌고, 실제 연결은 매뉴얼 11장 "Azure connections still needed"에 출시 전 할 일로 남아 있음
- **근거 문서가 생김.** Concept Design v1·v1.1·v1.2, Top-15 Benchmark v1·v2, Stakeholder Deck v1.1, System Architecture v1, Administrator Manual(md·pdf), Pricing Benchmark(md·pdf). `Archive/docs/`에 11/28자 Concept Document, Benchmark Report, Stakeholder Deck, System Architecture(이전 README가 근거로 들었지만 폴더에 없던 문서)
- **가격 제안이 생김.** Pricing Benchmark 6장의 자사 제안가: A$299 / 749 / 1,690 /월(연간 결제) + Enterprise A$45,000/년부터. 12/07 출시 임시가(US$49/99/199)와 크게 다름
- **숫자 변경:** 기능 257개 → 209개, 모듈 24개(A~X) → 20개(M01~M20), AI 에이전트 26개 템플릿 → 16개(기능 70개), 테스트 154개 → 172개
- **새 목업:** 고화질 화면 시안 PNG 8장(3200×2000). 이전에는 시각 자료 0
- **문서 3벌 시리즈:** Concept Design(문서 1) → Stakeholder Deck(문서 2, 슬라이드 31장) → System Architecture(문서 3). Concept v1 → v1.1에서 "모든 기능 스위치" 규칙, 목업 6장, 토글 화면 추가, v1.2에서 12/06 대표 결정(잠긴 안전장치 3개) 기록
- **11/28 문서 4개(`Archive/docs/`)도 새로 확인:** 이전 빌드의 근거 문서(Concept Document "deliverable 4a", System Architecture "4b", Benchmark Report "4c", Stakeholder Deck 11/28). 기능 253개, 경쟁사 14곳, **사용자당 가격 A$79 / 149 / 249** 제안이 들어 있었음. 12/05 섹션에서 "근거 문서가 폴더에 없음"이라고 적은 문서가 이것

#### 읽은 파일
- **12/08 폴더 구성:** `Archive/code/`(11/28 코드 zip 13개, 이전 폴더와 같음), `Archive/docs/`(11/28 문서 4개, 못 읽음), `latest build/code/`(B0~B5.1 zip 7개), `latest build/docs/`(문서 11개), `latest build/Interface Design/`(목업 PNG 8장 + 같은 PNG를 담은 `buildpulse-client-mockups.zip`, md5 8개 일치)
- **B 시리즈 zip 7개의 관계:** 누적 스냅샷. 파일 수 B0 63 → B1 119 → B2 133 → B3 150 → B4 160 → B5 168 → B5.1 176. 단계마다 파일 추가·수정 위주이고 지운 파일은 B1→B2 1개, B5→B5.1 4개(이름 바꿈)뿐. 최종본 = `buildpulse_B5.1.zip`
- 단계: B0 기반(토글, 감사, RLS, 승인) / B1 MVP 모듈 + 웹 앱 / B2 에이전트 런타임, 이메일·WhatsApp / B3 Phase 2 기능 66개 / B4 Phase 3 기능 34개(안전, 조달, 하도급, 전화, MCP) / B5 Phase 4(장비, 품질) / B5.1 안전장치 4개 보강
- 정독: B5.1 README 전체, `registry/plans.yaml`, `ai/llm.py`, `channels/email.py`·`whatsapp.py` 구조, `modules/integrations/api.py` 일부, 웹 페이지 목록과 `package.json`, Concept Design v1.2(머리말, 1·2·10장, v1·v1.1과 차이), Stakeholder Deck v1.1(표지, 결정 슬라이드 29~31), System Architecture v1(머리말, 기술 선택, 빌드 단계 표), Benchmark v2 머리말과 가격 줄, Administrator Manual 머리말과 11장, Pricing Benchmark 요약과 6장, `Archive/docs/` 11/28 문서 4개(머리말, 가격, 성과 목표), 목업 2장(대시보드, 에이전트) 직접 확인
- 처음에는 문서 7개가 OneDrive 클라우드 전용이라 못 읽었으나, 12/08 사용자가 "항상 이 기기에 유지"로 내려받은 뒤 전부 읽음
- 규모(B5.1): 앱+마이그레이션 파이썬 약 17,200줄, 테스트 약 3,350줄(파일 15개), 웹 약 3,150줄, 마이그레이션 0001~0007
- **이하 12/05에 쓴 내용 (11/28 빌드, 지금은 `Archive/code/`)**
- 경로: `Others_261204/CRM_BuildPulse/` (작업 사본에서 읽기만 함. 실행, 설치, 빌드, 테스트 안 함)
- 폴더 구성: 코드 zip 8개(맨 위) + `snapshots/` 안 zip 4개 = zip 12개, `BuildPulse_Instruction_Manual.md`(102,777바이트, 1,634줄), `Archive/`(비어 있음 확인)
- **zip 12개의 관계 (md5와 `diff -rq`로 확인)**
  - 단계 zip 7개는 **누적 스냅샷**. 각 단계는 앞 단계 파일을 전부 그대로 포함하고 파일을 추가·수정만 함(지운 파일 0개). 파일 수: Phase0 78 → Phase1 99 → Phase1 v1.1 114 → Phase2 123 → Phase3 130 → Phase4 137 → Phase5 144. 파이썬 줄 수: 4,293 → 8,776 → 10,470 → 12,958 → 15,217 → 17,349 → 19,022
  - `BuildPulse_Complete_Latest.zip` = `BuildPulse_Phase5_Segments_and_Intelligence.zip` (**md5 완전히 같음**, e6c6b0ad...). 최종본
  - `snapshots/` 4개는 전부 위 단계 zip의 **같은 파일 복사본**(md5 일치): `Complete_Latest.zip` = Phase0, `Complete_Latest(1).zip` = Phase1(v1.1 이전), `Complete_Latest(2).zip` = Phase3, `Complete_Latest(3).zip` = Phase4. Phase1 v1.1, Phase2와 같은 스냅샷은 없음. 새 내용 0
  - Phase1 → v1.1 차이: 기능 4개 추가(A16 훅·플러그인, C15 자동 협상, C16 음성 접수, G13 매출 예측), `app/verticals/` 5개 업종 팩, 마이그레이션 0003, 테스트 13개(test_12). 카탈로그 기능 수 253 → 257
  - Phase2: 소셜·마케팅·리드 생성 에이전트(test_13). Phase3: 입찰·견적·제안서·계약·설계(test_14). Phase4: 현장·인력·안전·하도급·재무·고객 포털(test_15). Phase5: 커스텀 객체, 오프라인 동기화, 분석, 엔지니어링, 개발사, 연동(test_16)
- 정독: 매뉴얼 전체(1~1,634줄), 최종 README.md(452줄), 각 단계 README 머리말, docs/PHASE0~5_TEST_RESULTS.md(테스트 결과와 단계별 발견 버그), catalogue/features.json(257개 기능, 모듈 24개, 프리셋 5개, 업종 5개 구조), core/config.py, agents/templates.py, agents/guardian.py(일부), ai/gateway.py(구조), ai/standin.py(앞부분), adapters/messaging.py, services/marketing.py 랜딩 페이지 렌더 부분, services/forecasting.py·pipeline.py(구조), verticals/construction.py, pyproject.toml, .env.example
- 테스트: tests/*.py 전부 `def test_` 개수를 단계별로 셈
- 규모(최종본): 앱+마이그레이션 파이썬 약 16,200줄, 테스트 약 2,800줄, features.json 3,678줄, 인프라 Bicep 383줄. 라우트 데코레이터 314개(매뉴얼 주장 "API 경로 296개"와 모순 없음, 경로 단위로는 직접 세지 않음)
- 허브 비교: `formee-hub/data.js` 산업 8개에 건설 산업 없음, BuildPulse 항목 없음 확인

#### 무엇인지
- **12/08 기준:** 호주·말레이시아 빌더용 건설 CRM 겸 공사 관리 시스템. 문의부터 인도까지 한 프로젝트 기록으로 묶고, AI 에이전트 16개를 하나씩 켜는 구조. Concept Design 표현: "The construction CRM that runs the whole job, with 16 AI agents the builder switches on one at a time and stays in charge of"
- 문서 표지에 **"Part of the Pulse CRM family · SCEI / Formee"**, 수신인 "Zubair (Azeezur Rahaman), Director, SCEI and Formee"
- 모듈 20개(핵심 13 + 확장 7: CRM, 커뮤니케이션, 조달, 하도급, 장비, 안전, 품질), 기능 209개, 에이전트 16개(기능 70개). 모든 기능·에이전트·에이전트 기능에 회사·프로젝트·사용자 3단계 스위치(총 295개)
- 잠긴 안전장치 3개(로그인, 관리자 최소 1명, 감사 로그)는 끌 수 없음(12/06 대표 결정으로 문서에 기록). B5.1에서 끌 수는 있지만 기본 켜짐인 안전장치 4개 추가(AI 전 비밀 가리기, 월 AI 상한, 호주 마케팅 규칙, 광고 면허 번호)
- 이전 빌드와 달라진 방향: 입찰·견적·계약 중심 → **공사 관리(Procore·Buildertrend류) + CRM**. 원칙 "에이전트는 초안만, 회사 밖으로 나가는 것은 사람이 승인"
- 아래 12/05 내용은 11/28 빌드 설명
- **호주 건설·엔지니어링 회사용 AI CRM 겸 운영 시스템의 백엔드 API.** 문의 접수부터 입찰, 견적, 계약, 현장, 정산, 하자·AS까지 한 시스템으로 묶는 것을 목표로 함. 매뉴얼 표현: "AI-first CRM and operating system for Australian construction and engineering businesses"
- 대상 세그먼트(프리셋 5개): 주거 빌더, 전문 시공업체(trade), 상업 원도급사(commercial GC), 엔지니어링 컨설팅, 개발사
- 같은 코어를 설정 팩으로 다른 업종 4개(부동산, 교육, 헬스케어, 요양)에도 쓸 수 있게 만듦. 코드 주석에 부동산 팩 = "EstatePulse pack", 교육 = "EduPulse pack", 헬스케어·요양 = "CarePulse pack". README 첫 줄: "KinderPulse, EduPulse, CarePulse, EstatePulse와 같은 패밀리"
- **화면(UI)이 전혀 없음.** 매뉴얼이 굵게 "there is no user interface yet"라고 명시. 직원 화면과 모바일 앱은 이 API 위에 앞으로 만들어야 함. 외부 공개 페이지(견적 서명, 고객 포털 등)도 JSON 응답이고, 유일한 HTML은 마케팅 랜딩 페이지 문자열 생성기
- 개발 단계 6개(Phase 0~5, 모듈 A~X 24개, 기능 257개)는 **개발 단계**이지 제품 모듈 묶음이 아님
- 용어 설명
  - RLS(Row-level security): 데이터베이스가 직접 "이 회사 데이터만 보이게" 막는 방식. 여러 고객사를 한 DB에 두는 SaaS의 격리 장치
  - Stand-in: 외부 서비스(문자, 이메일, SNS, 결제, 회계 등)를 실제로 부르지 않고 흉내만 내는 대체 부품. 이 폴더의 모든 외부 연동이 stand-in
  - Compliance guardian: 문자·이메일·전화를 보내기 전에 호주 스팸법(Spam Act) 동의, 전화 거부 등록부(DNCR), 통화 가능 시간, 과장 광고 문구, 면허 번호 표기를 검사하는 규칙 엔진
  - Security of Payment: 호주 주별 건설 대금 지급법. 청구 후 지급 일정 기한을 법으로 정함
  - SWMS: 고위험 작업 안전 작업 절차서(호주 WHS 법)
  - 자율 수준 Suggest / Draft / Act: 제안만 / 초안 작성 후 사람 승인 / 직접 실행

#### 누구를 위한 것인지
- 1차: 호주 주거 빌더, 전문 시공업체·하도급사, 상업 원도급사, 엔지니어링 컨설팅, 부동산 개발사(매뉴얼 1장)
- 사용자 역할 5개: owner, admin, manager, staff, readonly
- 외부 사용자(공개 링크): 건축주(견적 서명, 고객 포털, 결제 링크), 하도급사(입찰 포털, 하도급 포털), 분양 구매자(공정 진행 피드)
- 업종 팩: 부동산 중개, 유학생 모집 교육기관, 클리닉, 요양 시설
- 판매용 SaaS 전제(요금제 4단계, 멀티테넌트, Azure 배포 템플릿). 실제 고객사 이름 없음. 예시 회사 "Harbour Homes"는 가상
- 작성자·주체 표기 없음(Formee, SCEI 이름도 없음). README가 "Concept Document", "System Architecture Document"를 근거로 들지만 그 문서는 폴더에 없음

#### 핵심 특징
- 문의 응답 자동화: 웹폼, 문자, WhatsApp, 이메일, 전화, 리드 마켓플레이스(hipages, ServiceSeeking, Oneflare, Houzz) 문의에 수십 초 안에 답하고, 현장 방문 시간 3개를 제시해 답장 번호로 예약. AI 음성 리셉션(통화 후 문자 확인)
- 모든 발신 전 법규 검사: 스팸법 동의, DNCR, 통화 가능 시간(평일 9~20시, 토 9~17시, 일요일·공휴일 금지), 문자 조용한 시간, 과장 문구("guaranteed", "cheapest", "100%" 등) 차단. 시간 때문에 막히면 버리지 않고 다음 허용 시간으로 미룸
- AI 안전장치: 모든 AI 호출이 한 게이트웨이를 지남(전체 킬 스위치, 회사별 일시정지, 월 AI 비용 상한, 카드번호·TFN·BSB·비밀번호 마스킹, 호출 기록). 에이전트 자율 수준은 에이전트 설정·요금제 상한·회사 상한 중 가장 낮은 값
- 건설 업무 전 과정: 입찰 문서 읽기와 위험 조항 표시, 하도급 견적 비교(평준화), 평면도 방 목록으로 물량 산출과 견적 초안, 표준 계약서(AS 4000 등) 조항 검토, 주별 대금 청구 기한 계산, 공정표 크리티컬 패스, 음성 현장 일지, 근태 지오펜스(300m), SWMS, 세금 신고(BAS·TPAR) 보조, 고객 포털
- 기능 스위치: 257개 기능을 회사별·지점별로 켜고 끔. 끄면 데이터는 남기고 API는 `feature_disabled`

#### 주요 기능
- 플랫폼(A, T): 멀티테넌시(RLS), 지점·사용자·역할·API 키, 수정 불가 감사 로그, 기능 카탈로그와 토글, AI 게이트웨이, 근거를 인용하는 지식 어시스턴트(출처 없으면 "모른다"), 에이전트 런타임과 승인함, MCP 엔드포인트, 커스텀 객체, 모바일 오프라인 동기화(충돌은 사람이 병합), 법인 여러 개(ABN별 BAS), 샌드박스(고객 데이터 복사 안 함, 발송 안 함), 자연어 분석(SQL을 쓰지 않고 정해진 데이터셋 6개 중 고름), 문서 분류·추출, 에이전트 빌더, 기계 번역 9개 언어
- 연락처·리드·영업(B, C, G, S): 중복 병합, ABN 체크섬, 리드 점수(설명 가능한 점수 모델), 라우팅, 넛처 시퀀스, 현장 방문 예약(이동 시간 반영), 파이프라인, 회사별 수주 확률 로지스틱 회귀(종결 20건 이후), 견적서(GST 10%) 온라인 서명, 통합 받은편지함, 통화 요약·코칭 점수, 회의록
- v1.1 추가: 플러그인 훅 4개, 협상 에이전트(승인된 할인·분납 범위 안에서 4턴까지, 그 이상은 사람), 음성 접수(동의 먼저, 말로 한 전화번호·이메일 해석), 매출 예측
- 성장(D, E, F): 페이스북·인스타그램·틱톡·링크드인 게시물 작성(현장 사진 → 네트워크별 문구), 릴스 편집 계획(ffmpeg 명령), 게시 전 검사(고객 사진 동의, 과장 문구, 면허 번호), 승인과 콘텐츠 캘린더, 댓글 → 리드, 광고 오디언스(해시 처리), 이메일·문자·우편 캠페인과 A/B 테스트, 여정, 랜딩 페이지와 SEO 점검, 구글 리뷰 답글 초안, 추천 코드, 이벤트 QR 체크인, 날씨 트리거, 리드 생성 에이전트(개발 승인 신호, B2B 탐색, 재활성화, 광고 예산 조정 제안 등)
- 사전 시공(H~L): 입찰 등록·읽기·적합도, 입찰 스카우트, 하도급 입찰 패키지와 NDA, 견적 평준화와 위험 표시, 원가 DB·조립 단가, 물량 산출, 견적 생성·검토(마진 하한 미만은 매니저 승인), good/better/best 옵션, 제안서 작성과 요건 매트릭스, 계약 조항 검토, 대금 청구(주별 기한, 크리스마스 제외 기간), 변경 계약, 유보금, 보험 만료, EOT 통지 기한, 자재 선택·허용 금액 초과 시 변경 계약, 도면 개정 비교, 인허가 조건
- 시공·재무(M~R): 공정표와 지연 예측, 음성 현장 일지(비로 인한 지연 자동 기록), RFI 초안(프로젝트 문서 인용), 제출물 사양 대조, 하자·검사, 배차, 지오펜스 근태, 자격증 없는 작업자 투입 차단, 장비 예약, SWMS(서명 2개 필수), 신고 대상 사고 표시, 하도급 사전 심사·평가, 발주서(A$20,000 초과 매니저 승인), 원가·WIP, 세금계산서 인식, 미수금 독촉(3·10·21일), BAS·TPAR 보고, 급여 CSV, 고객 포털·주간 보고·인도 서류·NPS
- 세그먼트·연동(U~X): 역할별 대시보드, 보고서 빌더, 멀티터치 기여 분석, 익명 벤치마크(5곳 이상일 때만), 수요 대비 인력 용량, 엔지니어링 수수료 제안·가동률·시간 청구·자격 CPD, 개발사 부지 검토·잔여 토지가 타당성·분양 로트·구매자 피드, Procore·Autodesk·Aconex·M365·Google·Bluebeam 연동, 서명된 웹훅
- 에이전트 템플릿 26개(코드 기준): 기초 2, 프런트 도어 2(문자·웹챗, 협상), 리드 생성 12, 운영 10(견적, 입찰 평준화, 제안서, 현장 일지, RFI, 변경·청구, 컴플라이언스, 고객 보고, 공정 위험, 미수금)

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (두 벌: 12/06 Pricing Benchmark 회사당 A$299 / 749 / 1,690, 11/28 사용자당 A$79 / 149 / 249. 최신 12/06 사용)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 통화·단위는 문서 그대로. 출처: `latest build/docs/buildpulse-pricing-benchmark` 6장(12/06, 최신). 11/28 사용자당 A$79 / 149 / 249는 이전 빌드

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **BuildPulse** | Starter | A$344 | A$299 | A$3,588 | Monthly +15% | 회사당, 사용자 5명 포함(추가 A$35), AI 사용액 월 A$50 |
| | Builder | A$861 | A$749 | A$8,988 | | 사용자 15명 포함(추가 A$39), AI 월 A$150 |
| | Complete | A$1,944 | A$1,690 | A$20,280 | | 사용자 40명 포함(추가 A$45), AI 월 A$400 |
| | Enterprise | - | - | from A$45,000 | | 연간만, 견적 |
| | 말레이시아 | - | RM690 / RM1,690 / RM3,890 | - | | Starter / Builder / Complete, 연간, SST 별도 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (12/08 새 파일 `latest build/docs/buildpulse-pricing-benchmark.md`·`.pdf`, 2026-12-06, 6장 "Recommended BuildPulse pricing"의 자사 제안가)
  - 호주(A$, GST 별도, 연간 결제 월 환산): **Starter A$299 / Builder A$749 / Complete A$1,690**, Enterprise **A$45,000/년부터**. 월 결제는 15% 비쌈(A$344 / 861 / 1,944)
  - 포함 사용자 5 / 15 / 40명, 추가 사용자 A$35 / 39 / 45, 외부 사용자(고객, 하도급, 컨설턴트) 무료 무제한
  - 포함 AI 사용액 월 A$50 / 150 / 400, 에이전트 4 / 9 / 16개
  - 추가 상품: 모듈 하나 A$190/월, AI 사용액 A$100 단위, 프로젝트 라이선스 A$390/월, 온보딩 Builder A$1,500 / Complete A$7,500, 전화·문자·DNCR은 원가 전가
  - 말레이시아(RM, SST 별도): RM690 / 1,690 / 3,890 /월, Enterprise RM100,000/년부터
  - 출시 조건 제안: 30일 무료 체험, 첫 20개 호주 빌더 6개월 50% 할인, 갱신 인상 CPI + 2% 상한
  - 코드의 요금제 이름은 `pilot` / `standard` / `complete`(`registry/plans.yaml`, 금액 없음). 문서가 화면 표시 이름을 Starter / Builder / Complete로 매핑
  - 11/28 문서(`Archive/docs/` Concept Document 12장, Stakeholder Deck 15번 슬라이드 "Priced between Jobber and Procore"): Starter A$79 / Growth A$149 / Pro A$249 **사용자당** 월, Enterprise Quote. 12/08 제안(회사 단위 요금 + 포함 사용자)으로 방식 자체가 바뀜
  - Stakeholder Deck v1.1은 가격을 "Six product decisions to settle" 첫 번째로 미결정 상태로 둠
  - **12/07 출시 임시가(CRM 툴 US$49 / 99 / 199)와 차이 큼:** Starter 기준 A$299(약 US$190)로 4배 가까이. 어느 쪽을 쓸지 CEO 확인 필요
- 참고가(판매 가격 아님): Benchmark v2와 Pricing Benchmark 3장의 경쟁사 가격(Buildertrend, Procore 추정, Fieldwire, Autodesk 등), B5.1 `ai/llm.py`의 AI 단가 표(AUD 센트/1,000토큰), 기본 월 AI 상한 A$500, 목업 속 계약 금액(A$2.84M 등)
- **12/08 숫자 소구점(문서 주장):** 경쟁사 15곳 벤치마크, 기능 209개, 에이전트 16개 기본 꺼짐, 스위치 3단계. 로드맵 목표(Concept 10장, "indicative"): P1 파일럿 8~10곳, 초안 60% 이상 무수정·소수정 승인, P2 견적 준비 시간 30% 단축. 로드맵 일정은 P0 2027년 1분기 ~ P4 2028년 4분기
- 이하 12/05 기록 (11/28 빌드): 11/28 빌드 폴더 안 가격 정보는 없었음. 요금제 이름 4개(starter < growth < pro < enterprise)와 기능별 최소 요금제만 있고 금액은 없음. 매뉴얼 8.1 "Plan prices and per-module entitlements are placeholders until pricing is final", 21장에서 "Plan prices and entitlements"를 상업 검토 항목으로 남김
- 참고가만(판매 가격 아님)
  - AI 토큰 단가 가정(`app/core/config.py`): large 100만 토큰당 입력 US$5 / 출력 US$25, default US$3 / US$15, small US$1 / US$5, 환율 US$1 = A$1.55
  - 회사별 기본 월 AI 비용 상한 A$200(`BP_AI_DEFAULT_MONTHLY_CAP_CENTS=20000`)
  - 업무 규칙 금액: 발주 승인 한도 A$20,000, 견적 기본 마크업 15%·예비비 5%·마진 하한 10%, 부동산 수수료 기본 2.0%, 교육 에이전트 수수료 15%, 헬스케어 치료 계획 평균 A$600, 금융 제안 금리 9.95%
  - 예시·테스트 금액: A$600,000 계약, 예산 $750k, 데크 견적 A$15,000 등
- 기능별 최소 요금제 분포(features.json): starter 122, growth 64, pro 69, enterprise 2(샌드박스 A10, 에이전트 빌더 T4). Starter는 에이전트가 Draft까지만
- 숫자 소구점(문서 주장)
  - 기능 257개, 모듈 24개, API 경로 296개, RLS 테이블 111개, 자동 테스트 154개 통과, 마이그레이션 0001~0007 업그레이드·다운그레이드·재업그레이드 확인
  - 문의 응답 "within seconds", Speed-to-Lead 에이전트 목표 "60초 안에 답장", 음성 리셉션 "24/7"
  - 데이터 저장 위치: Azure Australia East 고정(코드와 Bicep 모두 다른 지역 거부)
  - 전부 개발 환경 기준 숫자. 실제 고객, 실제 응답 시간 측정 없음

#### 규정/컴플라이언스 주장
- 매뉴얼과 README가 **"엔지니어링 통제이지 법률·세무 자문 아님"**을 반복 명시하고, 21장에 출시 전 법률·세무·상업 검토 항목 12개를 정리: 스팸법·DNCR, 통화 시간과 2026~2027 공휴일, 개인정보(APP 8 해외 처리, 음성 접수의 건강·돌봄 정보), 주별 Security of Payment 기한과 크리스마스 제외, 표준 계약서 통지 기간, WHS(신고 대상 사고, SWMS 고위험 작업 범주, 자격증), 주별 주택 하자 보증 기간, 세금(BAS G1·1A·1B, TPAR, 분양 마진 방식 GST), 소비자법 광고 문구, 신용(금융 제안은 참고용), 엔지니어 자격 CPD 시간, 상업(AI 단가·환율, 요금제, **제품 이름 상표·도메인 확인**)
- 인증(ISO, SOC 2 등) 주장 없음
- 개인정보: 운영 환경에서 Anthropic(Claude) 공급자를 켜려면 `BP_AI_OFFSHORE_PROCESSING_DISCLOSED=true`가 필요하게 막아 둠(호주 개인정보 원칙 APP 8 해외 이전 고지 전제). 음성 접수는 동의 기록 전에는 개인정보 저장 안 함
- 업종별 금지: 부동산 에이전트는 매수 제안을 수락하지 않음, 교육은 비자 결과 약속 금지, 헬스케어·요양은 임상 조언 금지와 Draft(사람 승인) 고정, 요양은 압박 문구("only one room left" 등) 차단
- 표준 계약서(AS 4000, AS 2124, AS 4902, ABIC, HIA, Master Builders)는 라이선스 문서라 본문 미포함, 주요 조건과 조항 번호만 저장. 단가 라이브러리(Rawlinsons, Cordell)도 라이선스 필요
- 분양 계약금은 BuildPulse가 보관하지 않고 신탁 계좌 파트너 영수증 번호만 기록
- "NCC-style checks"(호주 건축 규정 비슷한 도면 점검)라는 표현: NCC 준수 주장으로 읽히지 않게 주의 필요

#### 코드 실제 상태
- **12/08 기준 (B5.1)**
  - 스택: Python 3.12+, FastAPI, PostgreSQL 16(RLS), Alembic, Azure(Container Apps, Service Bus, Key Vault, Entra), Bicep 골격. 웹: React 19 + TypeScript + Vite, Microsoft Entra 로그인(MSAL)
  - 테스트 개수(직접 셈, `def test_` + `async def test_`): B0 62 → B1 90 → B2 103 → B3 129 → B4 145 → B5 156 → **B5.1 172**. `parametrize` 2곳(함수 수 기준이라 실제 실행 수는 더 많을 수 있음). README·매뉴얼에 테스트 개수 주장이 없어 비교 대상 없음. 실행 안 함(규칙)
  - **AI 모델:** `FoundryGateway`가 Azure OpenAI 호환 API를 실제로 부르는 코드(httpx). 환경 설정(`BP_FOUNDRY_ENDPOINT`)이 없으면 `FakeGateway`(작업별로 정해진 답을 만드는 가짜)로 돎. 매뉴얼 11장: 개발·테스트는 stand-in, 운영에서는 연결 전까지 AI 호출이 전부 실패. 실제 Azure 연결 기록 없음
  - **외부 연동:** 이메일(Microsoft Graph, Gmail), WhatsApp(Azure Communication Services), Xero, QuickBooks Online은 실제 API 주소를 부르는 어댑터 코드가 있음. 설정이 없으면 가짜(Fake 클래스 8개 파일). 전화·음성 인식·사진 분석·DNCR(ACMA)도 매뉴얼 11장에서 "출시 전 연결 필요". 실제 계정 연결·발송 기록 없음
  - **웹 앱:** 페이지 12개(대시보드, 프로젝트, 문서, 현장, 장비, 승인, Ask, AI 예산, 연동, 포털, 토글, 더보기). 서버의 `/v1/me/features`로 켜진 기능만 메뉴에 표시. 데모 데이터는 `scripts/seed_demo.py`로 API를 통해 넣음. 실행하면 볼 수 있음(실행 안 함)
  - 배포: Bicep 템플릿에 API·게이트웨이·마이그레이션 작업만 있고 디스패처 워커는 빠져 있음(매뉴얼 11장 명시). 실제 Azure 배포, 실제 고객 0
  - **판정: 코드 일부 동작** (테스트 172개, 데이터 격리·토글·승인·감사 로직은 실코드, 웹 화면 있음. 그러나 AI·메일·WhatsApp·회계·전화 실제 연결 0, 배포·고객 검증 0)
- 이하 12/05 기록 (11/28 빌드)
- 스택: Python 3.12, FastAPI, PostgreSQL 16(PostGIS, pgvector, pg_trgm), SQLAlchemy 2 async, Alembic, Docker Compose, Azure Bicep, GitHub Actions(CI·배포)
- 테스트 개수: 단계별 직접 센 값 = Phase0 53, Phase1 94, v1.1 107, Phase2 122, Phase3 132, Phase4 142, Phase5 154. **각 단계 README·docs/PHASE*_TEST_RESULTS.md·매뉴얼 주장과 정확히 일치.** `@pytest.mark.parametrize` 없음(개수 늘어나지 않음). 파일별: test_01 6, 02 10, 03 9, 04 8, 05 4, 06 9, 07 7, 08 10, 09 11, 10 9, 11 11, 12 13, 13 15, 14 10, 15 10, 16 12. 테스트는 실제 PostgreSQL에 RLS를 걸고 도는 통합 테스트라고 문서가 주장. 실행은 안 함(규칙)이라 통과 여부는 문서 주장만 있음
- 단계별 결과 문서에 "만들면서 찾고 고친 버그"를 정직하게 적음(예: 대금 청구 기한이 UTC 날짜 때문에 하루 일찍 계산되던 것, 샌드박스가 설계와 달리 메시지를 보내던 것)
- **AI 모델은 실제로 호출된 적 없음.** 기본 공급자 `standin`은 작업마다 정규식·키워드 규칙으로 답을 만드는 결정론적 가짜. Anthropic 공급자 코드는 있지만 테스트는 요청 형식만 확인(네트워크 없이). 일부 업종 팩의 음성 접수 필드 추출은 공급자와 무관하게 정규식 함수를 직접 씀(예: construction 팩이 standin의 `extract_enquiry` 호출)
- 임베딩: 오프라인 해싱 임베더(1,024차원). 검색 구조는 진짜지만 의미 검색 품질은 없음
- **외부 연동 전부 stand-in**(매뉴얼 20장 표): 문자·WhatsApp·음성·통화, 이메일, DNCR, ABR·면허 등록부·주소, SNS 4개와 광고, 구글 비즈니스 프로필, 개발 승인·입찰 피드, 기상청 날씨, 항공 사진·부동산 데이터, 결제·회계 원장·금융, 신탁 계좌, Procore 등 건설 플랫폼, 캘린더·스토리지, 릴스 렌더링. 발송은 기록만 하고 아무것도 보내지 않음
- 실제로 동작하는 로직으로 보이는 것: RLS 격리, 수정 불가 감사 로그(DB 트리거), 기능 토글 판정, 법규 검사 규칙(시간·동의·문구), 자율 수준 계산, 견적 평준화 계산, 대금 청구 영업일 계산, 크리티컬 패스, 지오펜스 거리, BAS·TPAR 집계, ABN 체크섬, 로지스틱 회귀(데이터가 쌓이면)
- 인증: Microsoft Entra ID 토큰 검증 코드는 있지만 실제 테넌트로 시험한 적 없음(README·매뉴얼 명시). 개발 토큰은 운영에서 거부
- 배포: Bicep 템플릿은 실제 Azure 구독에서 검증 안 됨(매뉴얼 18.5 명시). Redis는 Bicep에만 있고 코드에서 안 씀. 라이브 배포 0, 실제 고객 0
- UI: 없음. 공개 페이지는 JSON, 랜딩 페이지만 스타일 없는 HTML 문자열
- 판정: **코드 일부 동작** (테스트 154개 존재, 단계별 개수 문서와 정확히 일치. 데이터 격리·규칙·계산 로직은 실코드. 그러나 AI는 가짜 모델, 외부 연동 전부 stand-in, UI 0, 배포 검증 0, 실제 고객 0)

#### 디자인 시각 자료
- **12/08 기준: 있음**
  - **목업 PNG 8장** (`latest build/Interface Design/`, 3200×2000, `buildpulse-client-mockups.zip`에 같은 8장): 01 대시보드, 02 프로젝트, 03 RFI, 04 현장 작업, 05 조달, 06 장비, 07 품질, 08 AI 에이전트. 직접 본 것: 01·08
  - 스타일: 왼쪽 남색(네이비) 사이드바 + 흰 본문, 강조색 주황, 둥근 카드와 KPI 숫자 카드, 맥박선 모양 로고 + "BuildPulse"(Build 흰색, Pulse 주황). 상단에 EN · BM · 中文 언어 전환
  - 01 대시보드: 가상 회사 "Sandstone Homes", 진행 프로젝트·승인 대기·열린 RFI·예산 대비 집행 카드, 프로젝트 표(상태, 진행률, 계약 금액 A$), 할 일, 영업 파이프라인, "Needs a person" 승인 목록
  - 08 에이전트: 에이전트 카드 12개(코드 AG01~AG16, On/Off 스위치, 기능 3줄씩, "Sends outside only after approval" 표시), 상단 "AI spend A$312 of A$500 this month"
  - Concept Design v1.1부터 9장에 "six interface design mockups" + 토글 화면이 들어 있다고 함(docx 안 그림, 텍스트 추출로는 확인 못 함)
  - 프론트엔드 코드: `web/`(React). 실행하면 볼 수 있음
  - Figma 링크 없음. Stakeholder Deck v1.1(슬라이드 31장, 10.5MB)과 Concept Design v1.1·v1.2(약 9.8MB)는 목업 그림이 들어 있어 용량이 큼. 텍스트만 추출했고 슬라이드 그림은 열어 보지 않음
  - 사이트용: 목업 PNG를 근거 화면으로 쓸 수 있으나 실제 동작 화면 캡처가 아닌 **시안**임을 표시해야 함. 목업 한 줄에 em dash 문자가 있음("Review subcontract" 할 일), 가져다 쓸 때 주의
- 이하 12/05 기록 (11/28 빌드)
- **없음.** zip 12개 안에 이미지(png, jpg, svg), CSS, HTML 템플릿, 프런트엔드 코드(tsx, jsx, vue), 로고, Figma 링크, 영상 모두 없음(`find`로 확인). 매뉴얼도 텍스트와 curl 예시뿐
- 화면에 가장 가까운 것: `app/services/marketing.py`의 `render_page()`가 만드는 랜딩 페이지(`/p/{slug}`). 제목, 텍스트 섹션, 이미지 갤러리, 문의 폼, 면허 번호 푸터를 CSS 없는 순수 HTML 문자열로 출력. 실행하면 볼 수 있는 화면이지만 디자인 요소 없음
- 매뉴얼 2장의 시스템 구성도(텍스트 상자 그림, Front Door → API·Worker → PostgreSQL)는 아키텍처 그림이지 제품 화면이 아님
- 사이트용 그래픽은 근거 화면 없이 새로 그려야 함

#### 근거 없거나 문서끼리 안 맞는 부분
- **12/08 기준**
  - 근거 문서 문제(4장 34번)는 BuildPulse에 대해 해소: Concept Design, Stakeholder Deck, Architecture, Benchmark, Manual, Pricing Benchmark가 모두 있고 전부 읽음
  - 승인 상태가 문서마다 다름: Concept Design v1.2와 Architecture v1은 "for review", Architecture 표지는 근거를 "Concept Design v1.2 and Stakeholder Deck v1.1 (approved)", B5.1 README는 "approved Concept Design v1.2"
  - Stakeholder Deck v1.1 마지막 장 메모: "No application code is written until the architecture is approved", 파일럿 고객(호주·말레이시아)은 아직 정할 항목. 같은 폴더에 B5.1까지 코드가 있음
  - 11/28 문서의 성과 목표("첫 응답 60초 이내 24/7", "전화 100% 응답", "현장 방문 전환 +25%", "견적 시간 50% 단축")는 실측 근거 없음. 12/08 문서는 목표를 "indicative"로 낮춰 적음
  - Concept Design(v1.2)은 "No application code is written at this stage", 로드맵 P0 2027년 1분기 ~ P4 2028년 4분기라고 쓰지만, 같은 폴더 B5.1 README는 **P0~P4 전체(209개 기능, 16개 에이전트) "general release" 완료**라고 씀. 문서상 2년 계획을 코드는 이미 끝냈다고 주장. "general release"는 코드 안의 출시 단계 값이지 실제 고객 출시가 아님(배포·고객 0)
  - README 끝부분 "Next, B4: Phase 3 ..." 문장이 B5.1까지 끝난 뒤에도 그대로 남음
  - 웹 앱: README "six mockup screens", 목업 PNG는 8장, 웹 페이지 파일은 12개. 서로 다른 숫자
  - 목업 08: 카드 12개만 보이는데 문구는 "Sixteen agents". 화면에 다 안 담긴 것으로 보임
  - Benchmark 숫자(경쟁사 "4 of 15", "5 of 15" 등)는 Concept Design 스스로 "not re-verified here"라고 밝힘
  - 가격: Pricing Benchmark 제안가(A$299~)와 12/07 출시 임시가(US$49~)가 다름. Pricing Benchmark는 "AI allowance는 상한이지 예상 비용 아님, 3개월 실사용 후 재검토"라고 씀(실사용 데이터 없음)
  - 매뉴얼 머리말 "Every screen and every rule here was checked against that code": 코드와 대조했다는 뜻이지 실제 운영 확인 아님
  - 기능 수가 11/28 빌드 257개 → 12/08 209개로 줄었고, 에이전트도 26개 → 16개. 같은 제품 이름인데 숫자 체계가 바뀜(새 코드베이스이므로 이전 숫자는 쓰지 말 것)
- 이하 12/05 기록 (11/28 빌드)
- 최종 README 머리말이 갱신 안 됨: 제목은 "all phases (0-5) complete"인데 첫 문단은 "This release contains Phase 0 and Phase 1", "253 features"(실제 257), "How it fits together" 코드 구조와 "API (Phases 0-1)" 표, 마이그레이션 "0001_foundations"만 적힌 부분도 Phase 0~1 시절 그대로. Status 문장도 같은 말이 두 번 붙어 있음("against PostgreSQL 16 ... against a real PostgreSQL 16")
- README Status가 154개 테스트 근거로 `docs/PHASE1_TEST_RESULTS.md`를 가리킴(실제 154개 결과는 PHASE5 문서). Phase2~4 README도 같은 링크 그대로
- 에이전트 템플릿 수: README "24개(12 lead-gen, 10 operational, 2 foundation)" vs 코드 26개(문자·웹챗, 협상 에이전트 추가분이 반영 안 됨)
- 단계별 기능 수: 매뉴얼 표는 Phase0 18개, Phase5 35개 출시. features.json의 `phase` 필드는 Phase0 27개, Phase5 26개. 매뉴얼 설명대로 Phase0 카탈로그 일부를 Phase5에 출시한 것이라 합계 257은 맞지만 숫자가 두 벌로 보임
- README "KinderPulse와 같은 패밀리"라고 하지만 업종 팩은 건설·부동산·교육·헬스케어·요양 5개뿐, 어린이집(KinderPulse) 팩 없음. 헬스케어와 요양이 둘 다 "CarePulse pack"으로 묶임
- 근거 문서 "Concept Document", "System Architecture Document"가 폴더에 없음. features.json의 `sources` 코드(HS, ST, PC, SF, AF, JB, BT, UN, DV, HP, JN, KN, BX, SP, NEW, ALL)는 경쟁 제품 출처로 보이지만 설명이 어디에도 없음(확인 안 함)
- 날짜: PHASE1 결과 문서 날짜 "29 November 2026"이 zip 저장 시각(11/28)보다 뒤. 테스트 시계는 2026-12-01로 고정. 사소함
- 매뉴얼 주장 "AI voice receptionist", "Speed-to-Lead within seconds", "answers calls 24/7": 실제 전화망·음성 인식 없음(텍스트로 받은 통화 턴만 처리). 문서 스스로 stand-in이라고 밝힘
- "AI-first"라는 소개와 달리 AI 결과는 전부 규칙 기반 가짜 모델 위에서만 시험됨. 매뉴얼 1장의 "BuildPulse is complete as an API"는 연동·AI가 stand-in이라는 20장 내용과 함께 읽어야 함
- 제품 이름 "BuildPulse": 매뉴얼 21장이 상표·도메인 확인을 직접 미해결로 남김. 우리 팀 제품 Pulse와 "Pulse" 이름이 겹침(아래 겹침 참고)

#### 업종
- 1차: 건설·엔지니어링(주거 빌더, 전문 시공, 상업 원도급, 엔지니어링 컨설팅, 개발사). 호주 전용(ABN, GST, BAS, 주별 법, Australia East)
- 설정 팩으로 부동산, 교육(유학생 모집), 헬스케어(클리닉), 요양
- 결론: 허브 8개 산업 어디에도 딱 맞지 않음. **새 산업 "Construction"(또는 "Construction and Trades") 추가**가 가장 정확. 대안은 Real Estate에 넣는 것이지만 제품의 중심(입찰, 견적, 현장, 안전, 대금 청구)은 부동산이 아니라 시공업

#### 겹침
- **Pulse(우리 제품, AI 소셜미디어):** 이름 끝 "Pulse"가 같음. BuildPulse, CarePulse, EduPulse, EstatePulse, KinderPulse, RetailPulse, HospitalityPulse가 한 패밀리로 보이는데, 허브에서 "Pulse"는 이미 실제 운영 중인 소셜미디어 제품 이름. 기능도 일부 겹침: BuildPulse 모듈 E(현장 사진으로 네트워크별 게시물 작성, 릴스, 승인, 콘텐츠 캘린더, 페이스북·인스타그램·틱톡·링크드인 게시)는 Pulse의 핵심과 같은 영역. 고객이 "BuildPulse = Pulse의 건설판"으로 오해할 수 있음
- **같은 "~Pulse" CRM 폴더들(CRM_CarePulse, CRM_EduPulse, CRM_EstatePulse, CRM_kinderpulse, CRM_RetailPulse, Hospitalitypulse, CRM_Hospitalitypulse 2):** BuildPulse 코드 안에 EstatePulse·EduPulse·CarePulse "팩"이 이미 들어 있음(부동산, 교육, 헬스케어·요양 설정). 각 폴더는 자기 Phase zip을 따로 가진 별도 코드베이스로 보이며, BuildPulse 팩과 같은 코드인지는 확인 안 함. 업종 CRM 7개를 한 "AI CRM" 패밀리로 묶을지 결정 필요
- BlueGen: 둘 다 리드 수집·정리, 동의 검사 후 발송, 사람 승인. BuildPulse의 리드 생성 에이전트(D)와 캠페인(F)이 BlueGen의 리드 운영과 겹침
- Crew OS: AI 에이전트 자율 수준(Suggest/Draft/Act vs Suggest only/Act and report/Full auto), 승인함, 전체 정지, 감사 로그 개념이 거의 같음. BuildPulse 에이전트 빌더(T4)는 Crew OS의 "역할 만들기"와 비슷
- Watchdog: AI 행동 감독(킬 스위치, 승인, 해시·수정 불가 감사 로그). BuildPulse 안에 자체 감독 장치가 있어 개념이 겹침
- Plotara: 둘 다 부동산 데이터·시공 견적. BuildPulse 개발사 모듈(W: 부지 검토, 타당성, 분양 로트)과 부동산 팩이 Plotara의 부동산 정보·시공 견적 마켓과 일부 겹침
- SMS, Course Design: BuildPulse 교육 팩(유학생 국적·비자·영어 점수, 장학금, CoE 단계)이 SMS의 문의·입학 흐름과 겹침
- AI Human Rights Stack: BuildPulse 요양 팩(입소 문의, RAD/DAP 결제 선택)과 같은 업종이지만 기능은 다름(이쪽은 영업, 저쪽은 돌봄 AI 안전)
- HR Module: 근태(지오펜스), 급여 CSV, 입사 교육·자격증 확인이 일부 겹침
- Aegis: 건설 현장 경비 대상이 겹칠 수 있음(기능은 다름)
- Reception 24:7: BuildPulse의 AI 음성 리셉션·부재중 전화 문자 회신과 이름상 겹칠 수 있음(확인 안 함)
- ClinicOS: BuildPulse 헬스케어 팩(클리닉 예약·노쇼 예측)과 이름상 겹칠 수 있음(확인 안 함)
- SoloPilot, Picker, Iceman: 이름만으로는 판단 불가(확인 안 함)

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing의 AI CRM 에디션 (Construction 새 산업은 만들지 않음). 아래 업종 제안은 12/05 검토 기록
##### Tool row (업종 페이지)
- name: BuildPulse (이름 확정 전이면 "Pulse"와의 관계 정리 필요)
- short-name chip: BuildPulse
- summary: An AI-first CRM for builders, trades and engineering firms.
- desc: BuildPulse answers new enquiries, books site visits, helps with tenders and estimates, and keeps projects, safety records and claims in one place, with every message checked against Australian rules before it goes out.
- highlights
  - [Every enquiry answered, "New enquiries get a reply and a choice of site-visit times, within your permitted hours.", message-square]
  - [Tenders to handover, "Read tenders, level subcontractor quotes, draft estimates and track claims in one system.", clipboard-list]
  - [Checked before it is sent, "Consent, Do Not Call, calling hours and claims are checked on every message.", shield-check]

##### Tool page
- hero desc: Builders lose work when enquiries wait and paperwork piles up. BuildPulse replies to new leads, books site visits, drafts estimates and claims, and keeps site records in order. Your team approves anything that matters.
- journey: flow (리드 → 수주 → 시공 → 정산)
  1. Enquiry · "A reply and site-visit times, sent within your permitted hours."
  2. Quote · "Estimate drafted from the plans, checked against your margin floor."
  3. Contract · "Clauses reviewed and claim deadlines worked out for your state."
  4. On site · "Programme, voice diary, safety records and timesheets."
  5. Paid · "Invoices, collections and reports for your accountant."
- features
  1. Front door for every enquiry · "Forms, texts, emails and marketplace leads land in one inbox and get a reply fast." · Site-visit times that allow for travel · Replies held until permitted hours · Hand over to a person any time · 시각: 문자 대화 + 방문 시간 3개 카드
  2. Tenders and estimates · "Read tender documents, compare subcontractor quotes and draft a first estimate." · Risky clauses flagged · Quotes compared like for like · Low margins need a manager · 시각: 입찰 비교 표(최저가, 범위 누락 표시)
  3. Contracts and claims · "Keep variations, retentions and notices on time." · Claim dates in business days for your state · Notice deadlines from the contract · Variations signed by the client online · 시각: 대금 청구 타임라인 + 기한 배지
  4. Site, safety and money · "Daily records and job costs without the spreadsheet." · Voice site diary · Safety documents signed before work · Job costs against budget · 시각: 현장 일지 카드 + 원가 막대
- ai cards
  - [mic, "Site diary", "Turns a voice note into a daily log with weather, labour and deliveries."]
  - [file-text, "RFIs", "Drafts a question to the designer, citing the project's own documents."]
  - [calculator, "Estimates", "Builds a first estimate from the room schedule on the plans."]
  - [send, "Follow-ups", "Drafts reminders for quotes and overdue invoices for you to approve."]
- extra (대상 카드)
  - [Residential builders, "From first enquiry to handover, with clients kept up to date.", 사진: 주택 현장의 빌더]
  - [Trades and subcontractors, "Answer jobs fast and keep licences and insurance current.", 사진: 전기·배관 기사]
  - [Commercial contractors, "Tenders, subcontractor bids, claims and site records in one place.", 사진: 상업 현장]
- FAQ
  - Q: Does BuildPulse send messages on its own? A: Only within the limits you set. Agents can suggest, draft for approval or act, and every message is checked for consent and permitted hours first.
  - Q: Is it built for Australia? A: Yes. It uses ABNs, GST and state rules for payment claims, and data is designed to stay in Australia.
  - Q: Does it replace legal or tax advice? A: No. Deadlines and reports are worked out for you, but your lawyer or accountant should confirm them.
  - Q: How can I try BuildPulse? A: Request a demo and the Formee team will walk you through it.
- 빼야 할 주장: "257 features"·"296 API paths"를 고객 소구점으로 쓰는 것, "AI voice receptionist answers 24/7"(전화망 없음), "replies within seconds/60 seconds"(실측 없음), "compliant with the Spam Act / Security of Payment / WHS"(엔지니어링 통제일 뿐, 법률 검토 전), "NCC checks", 연동 이름(Procore, Xero, MYOB, Meta 등)을 연결된 것처럼 쓰는 것, "complete"·"ready to use"(UI 없음), 화면 캡처처럼 보이는 그래픽을 실제 제품 화면으로 표기하는 것
- 필요 아이콘(lucide): hard-hat 또는 construction(새 산업 아이콘), message-square, clipboard-list, shield-check, mic, file-text, calculator, send

#### CEO에게 확인할 것
- (12/08) 가격: Pricing Benchmark 제안가 A$299 / 749 / 1,690(호주), RM690 / 1,690 / 3,890(말레이시아)와 12/07 출시 임시가 US$49 / 99 / 199 중 어느 쪽인지. 사용자 포함 수·AI 사용액 포함 방식도 허브에 쓸지
- (12/08) 시장: 말레이시아가 새로 들어감. 허브 사이트에 말레이시아·말레이어·중국어 지원을 표기할지
- (12/08) 로드맵: Concept Design은 2027~2028 단계 출시, 코드 README는 전부 완료. 허브에서 "available now"로 보여줄지, 파일럿 모집(Design-partner)으로 보여줄지
- (12/08) 실제 연결: Azure Foundry, WhatsApp, 메일, Xero·QuickBooks, ACMA DNCR 연결 계획과 시점
- 제품 이름: "BuildPulse" 등 "~Pulse" 이름을 쓰면 우리 소셜미디어 제품 Pulse와 헷갈림. Pulse 브랜드 아래 패밀리로 갈지, 이름을 바꿀지 (매뉴얼도 상표·도메인 확인을 미해결로 남김)
- 허브 산업: 새 산업 "Construction"을 만들지, Real Estate에 넣을지. "~Pulse" CRM 7개를 한 묶음(AI CRM)으로 보여줄지
- UI 계획: API만 있고 화면이 없음. 직원 화면·모바일 앱을 누가 언제 만드는지, 그 전까지 허브에 올릴지
- 가격: 요금제 4단계(starter, growth, pro, enterprise)만 있고 금액 없음. 허브 공통 US$29/79/199를 쓸지, 별도 가격(또는 상담)인지
- 업종 팩과 다른 Pulse 폴더 관계: BuildPulse 안의 EstatePulse·EduPulse·CarePulse 팩이 각 폴더 제품과 같은 코드인지, 공통 코어인지
- 실제 고객·파일럿 건설사가 있는지, AI 공급자(Claude)와 해외 처리 고지 결정

#### 가장 큰 리스크
- (12/08) 이제 화면 시안과 웹 앱, 상세 문서, 가격표까지 갖춰져 완성 제품처럼 보이지만, AI·메시지·회계·전화는 실제 연결 0, 배포 0, 고객 0. Concept Design은 2028년까지의 계획인데 코드는 전부 완료라고 해서 출시 시점이 불분명하고, 문서 제안가(A$299~)와 출시 임시가(US$49~)가 4배 가까이 차이 나 허브 가격 표기가 흔들릴 수 있음
- (12/05 기록) "AI-first CRM, 257개 기능 완료"라는 문서 표현이 완성 제품처럼 읽히지만, 실제로는 화면 0, AI는 규칙 기반 가짜 모델, 문자·전화·SNS·결제·회계 연동 전부 stand-in, 배포·고객 검증 0인 백엔드 API임. 여기에 건설 대금·안전·세금처럼 법적 책임이 큰 기능을 담고 있어 "준수"처럼 보이면 위험하고, "~Pulse" 이름이 실제 운영 중인 우리 제품 Pulse와 겹쳐 브랜드 혼선까지 생김

### 2-6. CarePulse (CRM_CarePulse)

#### 12/08 업데이트 (Others_CRM_261208)
- 새 폴더: `Others_CRM_261208/Healthcare (CarePulse)/` (파일 53개). 아래는 이 폴더 기준이고, 12/05에 적은 내용은 "11/28 빌드"로 남겨 둠
- **이전 파일 17개는 `Archive/code/`로 옮겨짐.** 14개는 md5 일치, test_results docx 3개는 md5만 다르고 텍스트는 같음(다시 저장한 것으로 보임). 새 내용 0
- **11/28 빌드의 근거 문서 4개가 새로 들어옴** (`Archive/documents/`: Benchmarking Report, Concept Document, Customer Deck, System Architecture). 12/05에 "코드가 인용하지만 폴더에 없음"이라고 적은 문서. 여기에 **사이트당 A$299 / A$699 가격 제안**이 있었음
- **코드를 새로 짬 ("CarePulse HC").** `latest build/code/`의 `CarePulse_HC_Phase0~5` zip 6개는 이전 Phase0~4와 폴더 구조, 모듈, 기능 ID 체계가 모두 다른 새 코드베이스. `carepulse_complete.zip`(15MB) = Phase5 코드 + 웹 앱 화면 캡처 13장 + 원본 목업 6장 + 설계 문서 3개 + 테스트 결과 + `BUILD_SUMMARY.md`("READY FOR ZUBAIR'S REVIEW")
- **대상이 바뀜:** 병원, GP·클리닉, 치과, allied health. **요양(aged care)이 빠짐** (12/05 문서 4개에 "aged care" 0번, 새 코드 4번). 11/28 빌드는 요양 입소·병상·가족 여정이 큰 축이었음
- **시장이 넓어짐:** 호주만 → 호주 + 미국 + EU 규정 팩(HIPAA, 호주 Privacy Act·My Health Record, GDPR). 허용 리전 australiaeast·australiasoutheast·eastus·westeurope. 보험 청구는 미국 형식(X12 837/835) 샌드박스
- **숫자 변경:** 기능 141개 → **184개**(벤치마크 175 + 플랫폼 9), AI 에이전트 5개(규칙 기반 대체 "twin" 필수), 테스트 통과 주장 319 → **318**(직접 계산과 일치)
- **화면이 생김:** 바닐라 JS 웹 앱(약 660줄) + 직접 실행한 화면 캡처 13장 + 목업 PNG 25장(원본, v2, FINAL, SUPERSEDED 4벌). 이전 빌드는 UI 0
- **가격:** 12/05 새 문서에는 자사 가격 없음(경쟁사 가격만). 11/28 문서의 A$299 / 699 사이트당이 유일한 자사 제안
- 클라우드 전용 문제 없이 폴더 전체를 읽음

#### 읽은 파일
- **12/08 폴더 구성:** `Archive/code/`(11/28 코드·가이드·테스트 결과 17개), `Archive/documents/`(11/28 문서 4개), `latest build/code/`(HC Phase0~5 zip 6개 + `Archive/` 안 Phase5 사본 1개(md5 일치) + `carepulse_complete.zip`), `latest build/docs/`(문서 5개, 사용자 매뉴얼, Feature Matrix xlsx, 목업 PNG 19장)
- **HC zip 6개의 관계:** 누적 스냅샷(Phase0 45 → 1 55 → 2 60 → 3 66 → 4 90 → 5 96 파일). `carepulse_complete.zip`의 `code/`는 Phase5와 `diff -rq` 차이 0
- 문서 세트(12/05, "Document N of 4"): 1 Benchmark and AI Features(경쟁사 15곳), 2 Concept Document, 3 Stakeholder Deck(26장), 4 System Architecture, + User Manual(Phase5 웹 앱), Feature Matrix(184개 ID)
- 정독: BUILD_SUMMARY, PHASE_STATUS, requirements, `core/config.py`·`providers.py`, `adapters/` 4개 머리말, 웹 파일 목록, 테스트 parametrize, 새 Concept(1·2·11·12장, 가격 시장), Deck(결정 슬라이드, 경쟁사 가격 부록), Architecture(규정 팩·리전), Manual(머리말, 샌드박스 안내, 설치), 11/28 Concept 11장·Customer Deck 15장(가격), 목업·캡처 대시보드 2장 직접 확인
- 규모(HC Phase5): 파이썬 약 13,950줄(테스트 포함), 웹 약 660줄, ISO 27001 문서 8개
- **이하 12/05에 쓴 내용 (11/28 빌드, 지금은 `Archive/code/`)**
- 경로: `Others_261204/CRM_CarePulse/` (작업 사본에서 읽기만 함. 실행, 설치, 빌드, 테스트 안 함)
- 문서
  - `CarePulse_Installation_Guide.md` (5 KB, 2026-11-28 "Last updated 28 Nov 2026", 짧은 버전)
  - `CarePulse_Installation_Guide_Claude.md` (17 KB, 긴 버전: 환경 변수 표, 트러블슈팅 표, 운영 전 체크리스트)
  - `docs/CarePulse_Phase0~4_test_results.md` 5개 + `docs/CarePulse_Phase2~4_test_results.md.docx` 3개
    - md 5개는 각 zip 안 `test-results/ACCEPTANCE.md`와 **바이트 단위로 같음** (`cmp` 확인, Phase 0은 v2 zip 기준)
    - docx 3개는 같은 md를 Word로 옮긴 것 (텍스트 동일). Phase3 docx가 226 KB로 큰 이유는 RobotoMono 글꼴 4개 내장 때문이고 이미지는 없음 (`unzip -l` 확인)
  - `Archive/`: 비어 있음 (확인)
- 코드 zip 6개 (각각 따로 풀어서 읽음, 모두 최상위 `carepulse/` 폴더 하나)
  - Phase0_Foundations: 63 files · Phase0_Foundations_v2: 67 · Phase1_Core_CRM: 117 · Phase2_Growth_AI: 144 · Phase3_Revenue_Journeys: 157 · Phase4_Advanced_ISO: 175
  - **zip끼리 관계 (diff -rq 확인): 누적 스냅샷.** 각 단계 zip은 앞 단계의 모든 파일을 담고 파일을 추가·수정만 함. 앞 단계에만 있고 뒤 단계에 없는 파일은 0개 ("Only in <이전 단계>" 줄 없음). 그래서 **Phase4 zip 하나가 전체** (설치 가이드 두 개 모두 같은 설명, 사실과 일치)
  - Phase0 vs Phase0_v2 차이 (전부 확인): v2에 `test-results/`(ACCEPTANCE.md, TEST_RESULTS.txt, junit.xml)와 `scripts/run_tests.sh` 추가, README에 "Test results" 5줄 추가, `p_admin/setup.py`에 `iter_api_routes`(새 FastAPI의 중첩 라우트를 찾는 수정) 추가, `tests/conftest.py`가 `CP_TEST_DB` 환경 변수를 읽게 수정, `test_p0_features.py`에 assert 1줄 추가. 테스트 함수 수는 둘 다 18개로 같음. 원본 Phase0 zip에는 테스트 결과 파일이 없음
  - 단계별 추가 내용: Phase1 = 리드·문의함·AI 컨시어지·예약·폼·캠페인·요양 입소·치과 팩 모듈 / Phase2 = MCP 서버, 리드젠 에이전트 팀, 소셜, 음성, 추천(referral)·FHIR/HL7, 평판, 케어 여정, 코파일럿 / Phase3 = 결제·자격 확인 어댑터, 수익(f_revenue), 병원 팩, 예측, 포털, 마이그레이션 `0003_phase3` / Phase4 = `app/compliance`(ISO 27001), `q_advanced`(트리아지, 사전 승인, 원격 모니터링, 스크라이브, 에이전트 빌더), `docs/iso27001/` 8개 문서
- 정독: README.md(Phase4 최종), .env.example, pyproject.toml, docker-compose.yml 일부, app/main.py, core/feature_catalogue.py(141개 전체), core/config.py 일부, adapters 전부(register 목록, stand-in/live 구분), agents/llm.py 앞부분, agents/leadgen.py 앞부분, i_social·h_marketing의 HTML 응답, l_aged_care 가격 부분, compliance/iso27001.py 구조, docs/iso27001/01, test-results 3종(5개 단계 모두), tests 전부(함수 개수, parametrize 위치)
- 규모: Phase4 기준 앱 파이썬 약 15,400줄 + 테스트 약 2,240줄 + ISO 문서 267줄. 라우트 데코레이터 약 260개, 모듈 폴더 18개(a_people ~ q_advanced, portal)

#### 무엇인지
- **12/08 기준:** 병원, GP·클리닉, 치과, allied health용 "AI-first" 헬스케어 CRM. 첫 문의부터 접수, 수납·청구, 진료 기록, 케어 코디네이션, 분석까지 한 제품에 묶음
- 기능 184개 전부 조직·지점 단위 스위치, 프리셋(GP, allied health, dental, hospital). 기능마다 "AI 먼저, 안 되면 규칙 기반 자동화(twin)" 구조: AI가 꺼지거나 실패·시간 초과·확신 부족이면 규칙 버전이 대신 실행
- AI 에이전트 5개: Access(문의·예약), Intake and Revenue(접수·청구), Clinical Documentation(SOAP 노트 등), Care Coordination(케어 갭·리콜), Insights and Compliance
- 업종 팩: 치과(FDI 치아 차트, 음성 치주 기록, 영상 검토, 치료 계획), 병원(병상, 입원, 경로, 감염 감시)
- 11/28 빌드와 차이: 마케팅·소셜 중심("social-first") → **진료·수납 운영 중심**. 요양 빠지고 병원·치과·진료 기록·원격진료가 커짐
- 아래 12/05 내용은 11/28 빌드 설명
- **호주 의료·요양 기관용 "AI 우선, 소셜 우선" CRM 백엔드.** README 제목 그대로 "AI-first, social-first healthcare CRM". FastAPI 모듈형 모놀리스(Python 3.12, PostgreSQL 16 + pgvector, Azure Australia East 전제).
- 하나의 코드로 병원, 요양원(aged care), 치과, GP·전문의, allied health·NDIS, 영상·병리, 미용(cosmetic) 시술을 모두 다룸. **141개 기능(모듈 A~P 16개)이 전부 조직·지점(site) 단위로 켜고 끄는 스위치**이고, 업종별 프리셋(dental, aged care 등)이 기본 조합을 켬.
- 핵심 흐름: 웹 폼·SNS 리드 광고·전화·문자로 문의가 들어오면 AI 컨시어지가 2분 안에 답하고 빈 예약 슬롯을 제시해 예약까지 → 리마인더, 서류(intake form), 결제·보험 자격 확인 → 리콜·후속 여정 → 리뷰·설문. 그 위에 빈 슬롯·빈 병상을 보고 광고를 켜는 "리드젠 에이전트 팀", Instagram·Facebook·TikTok·LinkedIn 게시 스튜디오, AI 음성 전화.
- 모든 발신(문자, 이메일, 게시물, 광고, 리뷰 답글)은 하나의 outbox를 통과하고, "compliance guardian"이 동의(consent)·Spam Act·Ahpra 광고 규정·환자 여부 노출 금지 등을 보내기 직전에 다시 검사함.
- 용어 설명
  - RLS(row-level security): 데이터베이스가 행 단위로 "다른 기관 데이터는 안 보이게" 막는 기능. 이 제품의 테넌트 경계.
  - Ahpra: 호주 보건의료인 규제기관. 의료 광고에서 환자 후기(testimonial), 과장 효능 주장이 금지됨.
  - MPIR: 요양원 입소 보증금(RAD) 대신 내는 일일 이자(DAP)를 계산하는 정부 고시 최대 이율.
  - MCP: AI 에이전트가 도구를 호출하는 표준 인터페이스. `POST /mcp`로 같은 권한·스위치·감사 규칙 아래 도구 제공.
  - Stand-in: 실제 외부 서비스 대신 들어 있는 가짜(모의) 구현.

#### 누구를 위한 것인지
- 호주의 의료·요양 사업자: 다지점 의료 그룹, 사립 병원·데이 서저리, 요양원, 치과, GP·전문의 클리닉, allied health·NDIS 제공자, 영상·병리, 미용 클리닉 (README, 프리셋 목록)
- 사용자: 원장·오너(owner 토큰), 접수·입소 담당, 마케팅 담당, 리에종·입소 담당 모바일(B10), 임상의(추천 긴급도 확인), 플랫폼 관리자. 환자·가족은 포털(A8)과 공개 폼·채팅으로 접촉
- 외부 판매 SaaS 전제 (ISO 문서 scope: "CarePulse healthcare CRM software-as-a-service", 고객 = providers, 가용성 99.9% 요구사항 표기). 실제 고객은 없음
- 예시 조직은 전부 가상 ("Harbour Health", Harbour Dental, Harbour Aged Care)

#### 핵심 특징
- 기능 스위치 141개: 끄면 해당 API가 404가 되고, 기능 목록과 AI 에이전트 도구 목록에서도 사라지고, 예약 작업도 건너뜀(4곳 동시 적용). 컴플라이언스 핵심 7개(A4 동의 원장, H8 광고 가드레일, H9 Spam Act 수신거부, O4 승인 대기열, O7 임상 조언 차단, P2 불변 감사 로그, P3 호주 데이터 보관)는 끌 수 없음
- 발신 경로 하나 + 이중 검사: 보낼 때와 실제 전송 직전 두 번 동의 검사 → 동의 철회가 즉시 반영
- 응급 문구 감지: "가슴이 조인다" 같은 문구를 받으면 000(호주 응급번호)·Lifeline 안내, 긴급 작업, 사람에게 인계
- 감사 로그 해시 체인 + 앱 DB 권한에서 감사·동의·결정 테이블 수정·삭제 불가
- 자율 수준 상한 고정: 새 광고 예산, 새 크리에이티브 게시는 사람 승인 1회(L1), 승인된 템플릿과 승인된 예산 안 이동은 자동(L2). 기본 프로필 `max_automation`(상한까지 자동)
- 광고비 상한 보장: 플랫폼의 최대 초과 집행(Meta 1.75배 등, "verify" 표기)을 가정해 일일 예산을 정해 총액이 승인 상한을 넘지 않게

#### 주요 기능
(Phase는 개발 단계이지 제품 모듈이 아님. 아래는 기능 카탈로그 A~P 기준 묶음)
- 환자·입소자 360 (A1~A9): 통합 프로필·타임라인, 가족·보호자·대리인, 중복 병합, 동의 원장, 통역·문화 필드, 서류 보관함(Medicare·DVA·보험 카드는 암호화), 포털, 상담 전 AI 요약
- 리드·문의 (B1~B10): 웹 폼, 서비스별 파이프라인, 점수, 자동 배정·SLA, 2분 내 자동 응답, 육성 시퀀스, 견적·치료계획 후속, 모바일
- AI 리드 생성 (C1~C10): 빈 슬롯·병상 기반 캠페인 계획 에이전트, 용량 연동 광고 on/off, 소셜 리스닝, Meta·TikTok·LinkedIn 리드 광고 수집, GP 등 추천인 발굴, 예약당 비용
- 옴니채널 (D1~D10): 통합 문의함(SMS, 이메일, 웹챗, WhatsApp, DM), AI 음성·문자 에이전트, 통화 녹음·전사, 실시간 상담 보조, 간호사 트리아지 파트너 인계, 다국어, 부재중 전화 문자 회신
- 예약·용량 (E1~E9): PMS 연동 셀프 예약, 규칙 기반 예약 검사(추천서, 사전 승인, 영상), 리마인더, 대기자 채우기, 노쇼 예측, 투어, 병상·의자 용량, 그룹 세션, 원격진료 링크
- 접수·자격·결제 (F1~F8): 디지털 서류·전자서명, AI 문서 추출, Medicare·DVA·사보험·NDIS 자격 확인, 비용 견적 + 정보 제공 동의, 결제·분납·text-to-pay, 입원 전 절차, 사전 승인
- 추천·의료인 관계 (G1~G8), 마케팅 자동화 (H1~H9), 소셜 스튜디오 (I1~I11), 평판 (J1~J6: 리뷰 요청, "환자임을 확인하지 않는" AI 리뷰 답글, NPS·PREM·PROM, 불만 관리, 리스팅)
- 케어 여정 (K1~K8): 퇴원 후 후속, 케어 갭, 리콜, 원격 모니터링, 처방 반복 요청, 교육 자료, 재입원 위험(LACE 지수)
- 요양 (L1~L9): 입소 파이프라인, 방 가용성·가격 표시, 가족 여정, My Aged Care·Support at Home 안내, 단기 보호(respite), 입소율 예측
- 업종 팩 (M1~M8): 병원, 치과, GP(MyMedicare), allied·NDIS, 영상·병리, 미용
- 분석 (N1~N8), AI 플랫폼 (O1~O8: 로코드 에이전트 빌더, 사전 구축 에이전트, 코파일럿, 승인 대기열, MCP, 스크라이브 인계), 보안·관리 (P1~P10: 권한, 감사, 호주 보관, ISO 27001, FHIR/HL7, PMS 마켓플레이스, REST·웹훅, 멀티 사이트, SSO·MFA, 설정 마법사)
- PMS 연동 이름 13개(Core Practice, Dental4Windows, Praktika, Exact, Best Practice, MedicalDirector, Halaxy, Nookal, Splose, Zanda, Cliniko, 요양 RMS, stand-in): **전부 stand-in 클래스 상속**. Cliniko만 자격증명이 있으면 실제 API를 부르는 코드가 있음(테스트 안 됨)

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (11/28 문서만: 사이트당 A$299 / 699, illustrative. 12/05 새 빌드 문서·코드에는 없음)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 통화·단위는 문서 그대로. 출처: `Archive/documents` 11/28 Concept Document 11장·Customer Deck 15장(illustrative). 12/05 새 빌드에는 가격 없음

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **CarePulse** | Essentials | A$299 | - | - | - | 사이트당, illustrative(11/28 빌드 문서) |
| | Growth | A$699 | - | - | | 사이트당 |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 병원·그룹, 요양 병상당 옵션(11/28 빌드) |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (12/08 폴더 `Archive/documents/`의 11/28 문서. 단 "illustrative")
  - `CarePulse_Healthcare_CRM_Concept_Document.docx` 11장 "Pricing options" A안: Essentials / Growth **A$299 / A$699 사이트당 월**, Enterprise 견적. B안: 요양 병상당·클리닉 의사당 과금(금액 없음)
  - `CarePulse_Healthcare_CRM_Customer_Deck.pptx` 15번 슬라이드 "Simple pricing that grows with you": Essentials A$299, Growth A$699 per site / month, Enterprise Quoted(병원·그룹, 요양 병상당 옵션)
  - 12/05 새 문서 세트(Concept, Deck, Architecture, Manual, Feature Matrix)와 HC 코드: **자사 가격 없음.** Concept 3장과 Deck 부록 A2는 경쟁사 공개 가격만(Salesforce Health Cloud US$350~700/사용자, Weave US$199/월부터, Open Dental US$199 후 지점당 149, Cliniko US$45~395, Jane US$59~99 등)
  - 12/07 출시 임시가(CRM 툴 US$49 / 99 / 199)와 비교: 11/28 제안 A$299(약 US$190)는 Scale(US$199) 수준, A$699는 그보다 높음
- 12/08 숫자 소구점(문서 주장): 경쟁사 15곳, 기능 184개, 에이전트 5개, 테스트 318개. 6개월 목표(Concept 11장, "pilot sites와 합의할 제안"이라고 명시): 응답 중앙값 5분 이내 24/7, 노쇼 30% 감소, 기록 시간 40% 감소, 청구 정확도 97% 초과, AI 꺼져도 기능 100% 완료
- 이하 12/05 기록 (11/28 빌드): 당시 폴더 안 가격 정보는 없었음 (CarePulse 판매 가격·요금제·구독 플랜 정의 없음. 설치 가이드 2개, 테스트 결과 md·docx, 6개 zip의 코드·README·.env·테스트·ISO 문서까지 grep 후 하나씩 확인)
- 참고가만 (판매 가격 아님)
  - `app/adapters/eligibility.py` SANDBOX_SCHEDULE: 샌드박스용 "illustrative" 진료비표 A$ (전문의 초진 180, 무릎 관절 2,400, 치과 임플란트 3,900, 병원 1박 950 등) + 사보험 보장률(top 75%, mid 55%, basic 30%). 코드 스스로 "MBS·보험사 현행 표로 교체" 표기
  - `app/agents/leadgen.py` PRIORS: 업종별 예약당 광고비 사전값 A$ (치과 Meta 90, 요양 Meta 450, 병원 LinkedIn 600 등). 학습된 값으로 대체 예정
  - 테스트 데이터: 치과 신환 검진 $199(`tests/conftest.py`), 광고 상한 시뮬레이션 A$150~5,000(Phase2 테스트)
  - 요양 MPIR 7.61%: placeholder(현행 고시 이율로 바꾸라고 README·가이드 둘 다 명시)
  - Stripe 관련 코드는 고객 병원이 환자에게 받는 결제(text-to-pay, Checkout Session)용이지 CarePulse 구독 결제가 아님
- 문서의 숫자 (전부 테스트·시뮬레이션 수치, 실측 아님)
  - 141개 기능 141개 구현 (카탈로그 단계별 45 / 56 / 32 / 8 = 141, 코드에서 셈. 일치)
  - 테스트 319개 통과 (아래 "코드 실제 상태" 참고)
  - 웹 폼 문의 → 예약까지 2분 미만 (테스트 내 stand-in PMS)
  - 응급 문구 32/32 감지, 일반 문장 10/10 미감지
  - 후기·효능 문구 30개 × 4개 채널 = 120/120 차단, 건강 상태 타기팅 25/25 차단, 환자 확인 답글 20/20 차단
  - 예측 오차 주간 MAPE 15% 이내 5/5 (합성 데이터, 15%는 기본값이지 합의된 수치 아님. 문서가 스스로 경고)
  - ISO 27001 Annex A 93개 통제 SoA 작성, Stage 1 체크리스트 22개 항목
  - ISO 문서의 가용성 99.9%는 "고객 요구사항" 표기이지 실측 아님

#### 규정/컴플라이언스 주장
- **12/08 기준:** 규정 팩 3개(HIPAA, 호주 Privacy Act·My Health Record, GDPR)를 조직별로 켬. 팩 규칙 예: HIPAA는 BAA 맺은 AI 공급자만, GDPR은 EU 리전 공급자만, 호주는 APP 8 해외 이전 확인. ISO 27001 매핑 문서 8개(11/28 빌드와 같은 "준비" 수준, 인증 주장 아님). 매뉴얼과 BUILD_SUMMARY가 "공급자별 BAA·DPA 상태 확인 필요", "임상·수가 데이터는 예시라 교체 필요"라고 명시
- 이하 12/05 기록 (11/28 빌드)
- 코드·문서에 등장하는 법·규정: Privacy Act 1988(건강정보 = 민감정보), Notifiable Data Breaches, "2026-12-10부터 자동화된 결정 투명성 의무"(ISO 문서 01), Ahpra 광고 규정(후기·효능·유인), Spam Act 2003(발신자 표시·수신거부 자동 추가), Do Not Call Register, Aged Care Act 2024, Support at Home, 플랫폼 정책(건강 상태 타기팅 금지, TikTok 18세 미만 타기팅 금지)
- **ISO 27001: 인증 주장 아님.** "Stage 1 readiness"(심사 준비 문서·체크) 수준. 6개 항목(5.1~5.3 리더십·정책 승인, 7.1~7.3 역량 기록, 9.2 내부 심사, 9.3 경영 검토)이 코드에서도 "drafted - awaiting sign-off". 문서가 "인증은 공인 심사기관만 부여"라고 명시. 기능 카탈로그 P4 이름은 "Certifications (ISO 27001, SOC 2, HITRUST)"인데 구현은 ISO 27001 준비 체크만(SOC 2, HITRUST 없음)
- 호주 데이터 보관: `CP_DATA_REGION`이 australiaeast/southeast가 아니면 prod에서 기동 거부(코드 규칙). 실제 Azure 배포는 없음
- 의료 안전: "CarePulse는 직접 트리아지하지 않는다", 임상 질문은 동의 후 면허 있는 간호사 트리아지 파트너에 최소 8개 필드만 전달(파트너는 stand-in, 계약 없음). AI 답변에 임상 조언 금지 규칙
- 개인정보: Medicare·DVA·IHI 번호 필드 암호화(KEK), 민감 조회 감사·마스킹, 광고 플랫폼으로 PHI 유출 차단 규칙
- AI 공급자: Anthropic 사용 시 "호주 처리·학습 미사용 조건 먼저 확인"이라고 가이드가 경고 (확인 안 된 상태)

#### 코드 실제 상태
- **12/08 기준 (HC Phase5 = carepulse_complete)**
  - 스택: Python(FastAPI, SQLAlchemy, pydantic, PyJWT, cryptography). **DB 기본값이 SQLite 파일**(`sqlite:///./carepulse.db`), 운영은 PostgreSQL URL로 바꾸라는 주석. 11/28 빌드의 PostgreSQL RLS·Alembic 구조는 없음. 웹 앱은 프레임워크 없는 JS(`app/web/` 5개 파일, 약 660줄)를 FastAPI가 직접 서빙. 데모 로그인 + `app.seed`로 가상 조직 "Harbour Health" 12개월 데이터
  - **테스트 개수(직접 셈) vs 주장:** 함수 수 Phase0 29 → 1 56 → 2 79 → 3 97 → 4 117 → 5 135. 주장(통과 수) 29 / 109 / 158 / 215 / 278 / 318. 차이는 `test_features_all.py`의 parametrize 1개가 기능 ID 전체(Phase5 184개)로 늘어나기 때문: 135 - 1 + 184 = **318, 일치.** 단계별로도 전부 일치. 각 zip의 TEST_RESULTS.txt PASSED 줄 수와 junit `tests=` 값도 같은 숫자. 실행은 AI 빌드 환경 기록일 뿐 우리가 재현 안 함
  - **AI 모델:** 기본 `standin-v1`(오프라인 가짜). Anthropic API 호출 코드 있음(기본 모델 이름 `claude-sonnet-4-5`), 키가 없으면 오류. 실제 호출 기록 없음
  - **외부 연동: 전부 샌드박스.** 메시지(SMS·이메일·WhatsApp·음성) `Transport`는 "보낸 것으로 기록만", 청구(Clearinghouse), 결제, 회계, 펀딩 제도, 보험사 통화 모두 샌드박스 클래스. 실제 외부 주소 호출 코드 0(Anthropic 제외). 매뉴얼: "Nothing leaves the system"
  - 배포·고객: 0. BUILD_SUMMARY "Open points": 실제 AI·메시지 자격증명과 BAA/DPA, 임상·수가 예시 데이터 교체, 치과 영상·병원 병상·문의함 화면은 데모 데이터가 비어 있음
  - **판정: 코드 일부 동작** (테스트 318개 주장과 계산 일치, 스위치·감사·동의·규칙 대체 로직과 웹 화면 있음. 그러나 AI·메시지·청구·결제 실제 연결 0, DB도 기본 SQLite, 배포·고객 0)
- 이하 12/05 기록 (11/28 빌드)
- 스택: Python 3.12, FastAPI, SQLAlchemy async + asyncpg, Alembic(마이그레이션 2개: 0000, 0003), PostgreSQL 16(pgvector, pg_trgm, pgcrypto, citext), python-jose, cryptography. Docker/compose 파일 있음. 프론트엔드 없음(API 전용)
- **테스트 개수 (직접 셈) vs 문서 주장**
  - 함수(`def test_` / `async def test_`) 개수: Phase0 18, Phase0_v2 18, Phase1 45, Phase2 72, Phase3 87, Phase4 98
  - 문서 주장(통과 수): Phase0 18, Phase1 85, Phase2 278, Phase3 300, Phase4 319
  - 차이는 `@pytest.mark.parametrize` 때문. Phase4 기준 parametrize 함수 10개가 231개 케이스로 늘어남: 후기 차단 30×4 = 120, 응급 문구 32, 건강 타기팅 25, 환자 확인 답글 20, 일반 문장 10, compliant 5, LACE 5, 트리아지 5, 예측 5, Medicare 체크섬 4. 98 - 10 + 231 = **319, 문서와 정확히 일치.** 단계별로도 18 / 85 / 278 / 300 / 319 모두 계산이 맞음
  - 문서 Phase0 파일별 개수(5/4/4/5), Phase2 "Feature tests (19)"(test_p2_features.py 19개)도 일치
  - 각 zip의 `TEST_RESULTS.txt` PASSED 줄 수 = junit `tests=` 값 = 문서 숫자 (18/85/278/300/319, FAILED 0). 로그의 테스트 이름 집합과 코드의 함수 이름 집합이 Phase4에서 완전히 같음
  - 다만 실행 기록은 AI 빌드 환경(hostname "vm", 경로 `/tmp/cpbuild_7f3a`)에서 2026-11-28 06:57~08:14 UTC에 돈 것. 우리가 재현한 적 없음(규칙상 실행 안 함). 테스트는 진짜 PostgreSQL에 붙어야 돌아감
- **실제로 동작하는 로직(코드상)**: 테넌트 RLS, 감사 해시 체인, 동의 원장과 발신 직전 재검사, 기능 스위치(라우트·도구·작업 차단), guardian 규칙(정규식·규칙 기반), 응급 문구 감지(정규식), 광고비 상한 계산, 결제·자격 확인 샌드박스 흐름, Medicare 체크섬, 예측 모델 선택(Holt-Winters, seasonal naive 등), LACE 지수, ISO 체크리스트 자동 점검, PostgreSQL 기반 작업 큐
- **가짜(stand-in)인 것**
  - AI 모델: 기본 `CP_LLM_PROVIDER=standin` = "standin-rules-v1" 정규식·규칙 기반 결정론적 응답. Anthropic 호출 코드는 있으나 `pragma: no cover`(테스트 안 됨)
  - 외부 연동: SMS(Twilio)·WhatsApp Cloud·이메일(Postmark)·Meta·LinkedIn은 실제 호출 코드가 있지만 테스트는 stand-in으로만. TikTok·PMS 12개·트리아지 파트너·문서 추출·eligibility는 stand-in/샌드박스뿐. Azure Blob, Azure Document Intelligence, Tyro Health는 `NotImplementedError`. live Stripe는 "written but untested"(README)
  - Redis: compose에서 띄우지만 코드는 연결하지 않음(주석뿐. 긴 설치 가이드가 맞게 지적)
  - 문서 저장소: `/tmp/carepulse-blobs` 로컬 폴더
  - "pilot data": 테스트 안에서 만든 합성 시계열
- 배포·고객: 실제 배포 0, 실제 고객·파일럿 데이터 0, 플랫폼 API 승인(Meta, TikTok, LinkedIn, PRODA, HICAPS 등) 0. README "Items still to verify" 목록이 그대로 남아 있음
- 판정: **코드 일부 동작** (테스트 319개, 문서 숫자와 정확히 일치하며 parametrize로 늘어난 것. 핵심 보안·동의·스위치·규칙 로직은 실코드. AI와 모든 외부 연동은 stand-in, UI 없음, 실고객·배포 검증 0)

#### 디자인 시각 자료
- **12/08 기준: 있음**
  - **목업 PNG 6화면 × 4벌** (`latest build/docs/`): 대시보드, Patient 360, Scheduling, Intake, AI Agent Console, Analytics
    - 원본(`CarePulse Mockup <화면>.png`, `carepulse_complete/mockups/`와 md5 일치) → `v2` → `FINAL Polished Merged`(= 코드 안 `docs/design/approved/01~06`, md5 일치, **승인본**) + `SUPERSEDED ... Patient 360 (pink pill)` 1장
    - 승인본 대시보드 직접 확인: 흰 배경 + 파란 강조, 맥박선 로고 "CarePulse", 왼쪽 메뉴(Overview, Patients, Revenue, Practice), 다음 환자 카드, KPI 3개(예약 42, 신환 68, 수납 $48,210), 주간 예약 그래프, AI 에이전트 상태(AI on / Automation fallback), 추천 작업. 글자가 약간 흐릿해 AI 생성 이미지로 보임
  - **실제 웹 앱 화면 캡처 13장** (`carepulse_complete/screenshots/`, 1440×900, 데모 데이터로 렌더): 대시보드, 문의함, 일정, 접수, 기록, 원격진료, 치과, 병원, 청구, Growth, 에이전트, Patient 360, 케어. 대시보드 캡처는 승인본과 배치가 같고, 승인 사이드바에 없는 메뉴가 "More" 묶음(Care coordination, Dental, Hospital)으로 붙어 있음
  - 프론트엔드 코드: `app/web/`. 실행하면 볼 수 있음
  - Figma 링크 없음. Stakeholder Deck(26장) 안 그림은 열어 보지 않음
  - 사이트용: 화면 캡처는 실제 코드 화면이라 근거가 있음. 단 금액이 통화 없이 "$"로 표시되고 데모 데이터임
- 이하 12/05 기록 (11/28 빌드)
- **없음 (이미지·목업·로고·Figma 링크·프론트엔드 코드 모두 없음).** 폴더 전체와 6개 zip에서 png/jpg/svg/html/css/tsx/jsx/pdf 0개. docx 3개도 이미지 없음(Phase3 docx는 글꼴만 내장)
- 실행하면 볼 수 있는 화면(코드만 확인, 실행 안 함)
  - `http://localhost:8000/docs`: FastAPI 자동 생성 Swagger API 문서 (제목 "CarePulse Healthcare CRM API", v1.0.0)
  - `/p/{slug}` 공개 랜딩 페이지: `app/modules/i_social/router.py`에 HTML 문자열로 박힌 최소 페이지 (system-ui 글꼴, 640px 폭, 제목·본문·이름/휴대폰/이메일 입력·개인정보 동의·마케팅 동의 체크·"Request a booking" 버튼·"응급이면 000" 문구). 디자인 시스템 없음
  - `/u/{id}` 수신거부 페이지: `app/modules/h_marketing/router.py`의 sans-serif 한 줄짜리 HTML 폼
- 로고, 색, 폰트, 컴포넌트 라이브러리 없음. 사이트에 쓸 시각 자료는 새로 만들어야 함

#### 근거 없거나 문서끼리 안 맞는 부분
- **12/08 기준**
  - 근거 문서 문제(4장 34번)는 CarePulse에 대해 해소: 11/28 빌드 문서 4개와 12/05 문서 세트 모두 있음
  - **두 빌드가 같은 이름의 다른 제품:** 11/28 = 호주 의료·요양 마케팅 CRM(141개 기능, 요양 중심, 사이트당 A$299/699), 12/05 = 다국가 진료·수납 CRM(184개 기능, 요양 없음, 가격 없음). 새 문서에 이전 빌드를 대체한다는 설명이 없음
  - 순서가 맞지 않음: Deck(12/05)은 "설계 승인 후 Phase 0~5 빌드 시작"을 요청하는데, 같은 날짜의 매뉴얼과 BUILD_SUMMARY는 Phase5 완료 상태
  - 시장 표기: 호주 기본 리전·My Health Record를 쓰지만 청구는 미국 X12 형식, HIPAA 팩, eastus 리전. 경쟁사도 미국 제품 위주(Epic, athenaOne, Tebra, Dentrix 등). 어느 나라 고객용인지 문서가 정하지 않음
  - 화면 금액이 "$"(통화 없음). 승인 목업 "$48,210" vs 실제 캡처 "$2360.00"(데모 데이터)
  - 매뉴얼: 테스트는 Python 3.13에서 실행, Docker 이미지는 3.12
  - "184 of 184 implemented"는 샌드박스 위 구현. 청구·결제·메시지 실제 연결 0이라 "구현"을 "실서비스 가능"으로 읽으면 과장
  - 6개월 목표 수치는 문서 스스로 "pilot sites와 합의할 제안"이라고 밝힘(실측 아님)
- 이하 12/05 기록 (11/28 빌드)
- 설치 가이드 두 개가 서로 다름
  - zip 이름: 짧은 가이드는 실제 이름(`CarePulse_Phase4_Advanced_ISO.zip`), 긴 가이드(_Claude)는 `carepulse_phase0~4.zip`(소문자, 실제 파일명과 다름)
  - 위치: 짧은 가이드 "Drive (healthcare > code)", 긴 가이드 "Education/healthcare/code", 문서 파일명도 소문자 `carepulse_phase0_test_results.md`라고 적음 (실제는 `CarePulse_...`)
  - 설치 명령: README와 짧은 가이드는 `pip install -e .[dev]`, 긴 가이드는 "이 레이아웃에선 안 됨, `uv pip install -r pyproject.toml --extra dev` 쓰라"고 함 (pyproject에 패키지 지정이 없어 긴 가이드 주장이 그럴듯하지만 실행 안 해서 미확인)
  - Redis: 짧은 가이드는 필수 전제처럼, 긴 가이드는 "코드가 Redis에 연결 안 함" (코드 확인 결과 긴 가이드가 맞음)
  - 테스트 DB: 짧은 가이드는 "pytest -q → 319 passed"만, 긴 가이드는 확장 4개 생성과 "테스트가 모든 테이블을 지우고 다시 만든다" 경고까지
  - Phase0 zip: 짧은 가이드는 원본·v2 두 개를 구분, 긴 가이드 표는 phase0 하나뿐
- README 안 오래된 부분: "Tests" 절이 아직 Phase 0 수용 테스트 표만 보여 줌 (최종 Phase 4 README인데)
- ISO 사인오프 항목: README는 "competence records (7.2)", 테스트 결과·가이드·코드는 "7.1~7.3"
- 버전 표기: `app/main.py` VERSION "1.0.0" vs `pyproject.toml` version "0.0.0"
- 마이그레이션 번호가 0000, 0003만 있음(0001, 0002 없음). 가이드는 "둘 다 idempotent"라고 설명, 문제는 아니지만 이름이 단계와 안 맞음
- 문서 실행 시각 vs 로그: Phase4 문서 "Run 08:17 UTC", junit timestamp 08:14 (시작 시각과 작성 시각 차이로 보임, 사소함)
- "141 of 141 features implemented": 카탈로그 141개가 각 단계에 배정된 것은 맞지만, 상당수(PMS 12개, 소셜 게시, 결제·자격, 트리아지, 문서 추출, 리스팅 등)는 stand-in 위에서만 동작. "구현"을 "실서비스 가능"으로 읽으면 과장
- P4 "Certifications (ISO 27001, SOC 2, HITRUST)": SOC 2, HITRUST 관련 코드·문서 없음
- 근거 문서 누락: 코드가 반복 인용하는 "CarePulse System Architecture §14·§15", "CarePulse Benchmarking Report", "coverage matrix"가 폴더에 없음
- 예측 "pilot data"는 합성 데이터이고 15% 밴드도 기본값 (문서가 정직하게 경고. 마케팅에 쓰면 안 됨)

#### 업종
- 의료 전반 + 요양: 병원, 요양원, 치과, GP·전문의, allied health·NDIS, 영상·병리, 미용 시술 (프리셋 8개: 위 7개 + everything)
- 허브 산업 · slug: **새로 추가 필요.** 제안 = **Health** 산업 (`carepulse`). 허브 Health에는 지금 AI Human Rights Stack 하나뿐이라 자연스러움. 요양 기능이 커서 Health 페이지에서 "Aged care" 칩/교차 링크 고려

#### 겹침
- **이름: Pulse(우리 팀 AI 소셜미디어 제품, 실제 운영 중)와 "~Pulse" 이름 충돌.** CarePulse는 이름뿐 아니라 기능도 겹침: Social Studio(I1~I11, Instagram·Facebook·TikTok·LinkedIn 게시, AI 콘텐츠 생성, 캘린더·승인)가 Pulse의 핵심 기능과 같은 영역. 허브에서 Pulse와 CarePulse가 같은 브랜드 계열(또는 Pulse 위에 얹힌 업종판)로 읽힐 위험. 새 폴더의 BuildPulse, EduPulse, EstatePulse, RetailPulse, kinderpulse, Hospitalitypulse도 같은 "업종명 + Pulse" CRM 시리즈로 보임(폴더 구조상 BuildPulse·EstatePulse는 같은 Phase0 Foundations / Phase1 Core CRM zip 명명. 내용 비교는 안 함)
- AI Human Rights Stack (Health, 같은 산업): 둘 다 요양원·병원·치과 대상, 둘 다 동의·감사 로그·사람 최종 결정 강조. 차이: Human Rights Stack은 현장 카메라·AI 운영 안전, CarePulse는 문의·예약·마케팅 CRM. 요양 업무(가족 업데이트, 입소)는 일부 겹칠 수 있음
- BlueGen (Sales and Marketing): 리드 운영 + 사람 승인 발송 + 스팸법 준수가 CarePulse 리드·캠페인·guardian과 개념상 겹침. 고객 업종에 요양·치과 포함
- Crew OS: CarePulse의 에이전트 라이브러리·로코드 에이전트 빌더(O1, O2)와 "AI 에이전트 팀 + 자율 수준 + 승인" 개념이 겹침
- Watchdog: 에이전트 행동 승인·킬 스위치·감사 로그 개념 일부 겹침 (CarePulse는 자체 내장)
- 새 폴더 ClinicOS(문서: Benchmarking, Concept Design, System Architecture, Stakeholder Deck), Reception 24:7(문서: "Benchmarking AI Reception Assistants" 등): 이름·문서 제목상 클리닉 운영, AI 접수(전화·문자 응대, 예약)와 겹칠 수 있음(확인 안 함). 특히 CarePulse의 AI 컨시어지·AI 음성 에이전트·부재중 전화 회신은 "AI reception" 그 자체
- CRM_kinderpulse(어린이집), CRM_EduPulse(교육)와는 업종이 달라 기능 겹침은 이름상 시리즈 관계 정도(확인 안 함)

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing의 AI CRM 에디션, Health 페이지에 교차 노출. 아래 업종 제안은 12/05 검토 기록
- **12/08 폴더 반영 메모:** 새 빌드에는 요양이 없음. 아래 카피의 aged care 문구(desc, highlights, extra, FAQ)는 CEO가 새 빌드 기준을 확정하면 빼고 "hospitals, GP clinics, dental and allied health"로 바꿈. 새 빌드의 획득 기능 14개(HC-ACQ-01~14: 문의 수집, 라우팅, 부재중 문자 회신, 이메일·문자 캠페인, 리뷰·AI 답글, 웹사이트·디렉터리, Reserve with Google, 설문, 분납 등)에는 SNS 게시 스튜디오와 광고 운영 에이전트가 없음(Instagram·TikTok 등 언급 0). "Growth with a spending limit" 기능 카드는 빼야 함
##### Tool row (업종 페이지)
- name: CarePulse (이름 확정 전, Pulse와의 관계 결정 필요)
- short-name chip: CarePulse
- summary: A CRM for health and aged care, from first enquiry to follow-up.
- desc: CarePulse answers new enquiries, books them into open appointments and keeps patients and families on track with reminders, forms and recalls, while every message is checked for consent and health advertising rules before it goes out.
- highlights
  - [Enquiry to booking, "New enquiries get a reply and a choice of open times, so more of them become appointments.", calendar-check]
  - [Checked before it is sent, "Every message, post and ad is checked for consent and health advertising rules first.", shield-check]
  - [One system, many services, "Dental, aged care, GP, allied health and hospital teams switch on only the features they need.", layers]

##### Tool page
- hero desc: Enquiries arrive by phone, text, web form and social media, often after hours. CarePulse replies, offers open times and books the appointment, then handles reminders, intake forms and recalls. Every message is checked for consent and health advertising rules before it goes out, and anything clinical goes to a person.
- journey (5 steps): Enquiry arrives (web form, social lead ad, missed call) → Reply and book (open times, booked in your practice system) → Prepare (reminders, intake forms, eligibility check) → Care and follow-up (recalls, post-discharge check-ins) → Feedback (review requests and surveys)
- features
  1. Every enquiry answered · "New enquiries get a reply with open appointment times, day or night." · Web forms, texts, calls and social lead ads in one inbox · Missed calls get a text back · Hands over to a person when needed · 시각: 문의 카드 → 예약 확정 카드
  2. Consent and advertising rules, built in · "Messages, posts and ads are checked before they go out, and again at the moment they are sent." · Withdrawn consent stops the next message · Patient testimonials and health targeting blocked · Review replies never confirm someone is a patient · 시각: 차단된 게시물 + 이유 칩
  3. Safe with urgent messages · "Urgent words get an emergency message and an alert for your team, every time." · Clinical questions go to a person · No clinical advice from AI · 시각: 응급 안내 메시지 + 긴급 작업 카드
  4. Built for each service · "Switch features on for each site, from dental recalls to aged care admissions." · Presets for dental, aged care, GP, allied health and hospitals · Locked switches for consent and audit · 시각: 지점별 기능 스위치 표
  5. Growth with a spending limit · "Campaigns can follow your open appointments, and spending never goes past the limit you approve." · You approve each plan and its limit · Ads pause when you are full · 시각: 예산 막대 + 상한선
- extra (업종 표)
  - Dental · "Treatment plan follow-up, recalls and reminders." · "Clinical questions go to the dentist."
  - Aged care · "Enquiries, tours, room availability and family updates." · "Family updates only with consent."
  - GP and allied health · "Online booking, intake forms and recalls." · "Urgent messages go to staff straight away."
- FAQ
  - Q: Does CarePulse give medical advice? A: No. CarePulse handles enquiries, bookings and follow-up. Clinical questions and urgent messages go to your team.
  - Q: Which services is it for? A: Dental, aged care, GP and specialist, allied health and NDIS, imaging and pathology, cosmetic and hospital teams. Each site switches on only the features it needs.
  - Q: How are consent and advertising rules handled? A: Every outgoing message, post and ad is checked for consent and health advertising rules before it is sent, and again at the moment of sending.
  - Q: Where is data stored? A: CarePulse is designed to keep data in Australian regions.
  - Q: How can I try CarePulse? A: Request a demo and the Formee team will walk you through it for your service.
- 빼야 할 주장: "141 features"를 완성 기능처럼, "319 tests passed", "under 2 minutes", "100% of emergency phrases", "120/120 blocked", "forecast within 15%"(합성 데이터), "ISO 27001 certified"(준비 단계일 뿐), SOC 2·HITRUST, PMS 이름(Cliniko, Dental4Windows, Best Practice 등)·Medicare/PRODA·HICAPS·Stripe·Tyro·Meta·TikTok 연동을 연결된 것처럼, "99.9% availability", AI 음성이 실제 전화를 받는 것처럼, "max automation"
- 필요 아이콘: calendar-check, shield-check, layers(있음), siren 또는 triangle-alert(있음), inbox(있음), heart-pulse(있음)

#### CEO에게 확인할 것
- (12/08) 기준 빌드: 11/28 빌드(요양 포함 마케팅 CRM)와 12/05 HC 빌드(요양 없는 진료·수납 CRM) 중 어느 쪽이 CarePulse인지. 요양을 뺀 것이 의도인지
- (12/08) 시장: 호주 전용인지, 미국(HIPAA, X12 청구)·EU(GDPR)까지인지
- (12/08) 가격: 11/28 문서의 사이트당 A$299 / 699를 유지할지, 12/07 출시 임시가 US$49 / 99 / 199를 쓸지
- (12/08) Childcare 폴더 이름도 "(CarePulse)"인데 안의 제품은 KinderPulse. CarePulse와 관계가 있는지(2-17과 같이 확인)
- 이름: "CarePulse"를 Pulse(운영 중 제품)와 같은 계열로 보여 줄지, 별개 이름으로 갈지. ~Pulse CRM 시리즈 7개(Build, Care, Edu, Estate, Retail, Kinder, Hospitality)의 브랜드 방침
- Pulse와의 관계: CarePulse의 Social Studio가 Pulse 기능과 겹침. Pulse를 연동할 계획인지, 따로 가는지
- 허브 배치: Health 산업에 넣는 것이 맞는지, 요양 기능은 별도 칩으로 할지. ClinicOS, Reception 24:7과 어떻게 구분할지
- 가격: 폴더에 가격 없음. 공통 요금제($29/79/199)로 둘지, 지점 수·기능 프리셋 기준 상담형으로 할지
- 실제 진행: 코드 빌드 이후 파일럿 고객, Azure 배포, 플랫폼 API 신청(Meta, TikTok, LinkedIn, PRODA, HICAPS 등) 계획이 있는지. 근거 문서(System Architecture, Benchmarking Report)를 받을 수 있는지
- 의료 리스크 검토: 간호사 트리아지 파트너 계약, 법률 검토(Ahpra, Privacy Act, Spam Act) 일정

#### 가장 큰 리스크
- (12/08) 같은 "CarePulse" 이름 아래 대상·시장·가격이 다른 두 빌드가 있어 허브에 무엇을 올릴지 정해지지 않음. 새 빌드는 화면까지 갖춰 완성품처럼 보이지만 AI·메시지·청구·결제 전부 샌드박스, DB 기본 SQLite, 배포·고객 0이고, 진료 기록·보험 청구처럼 의료·금융 책임이 큰 기능을 담고 있음
- (12/05 기록) 의료 영역에서 "응급 감지 100%", "광고 규정 위반 100% 차단", "141개 기능", "ISO 27001"처럼 들리는 숫자가 실제 고객·실제 AI 모델·실제 연동 없이 규칙 기반 stand-in과 합성 데이터 위의 테스트 결과임. 사이트에 이런 표현이나 연동 이름이 나가면 의료 광고·안전 관련 과장 주장이 되고, 동시에 "CarePulse" 이름과 소셜 스튜디오 기능이 운영 중인 Pulse와 겹쳐 브랜드 혼선까지 생김.

### 2-7. Childcare Support Robot (Childcare Build)


현재 허브 항목: Childcare industry · slug `childcare-humanoid-robotics` · "AI humanoid robotics for childcare centres."

#### 읽은 파일
- `Childcare Sales Booklet - Draft (Colour).docx` 전부 읽음, 같은 이름 PDF는 앞부분 스팟체크 (내용 동일)
- `Childcare Workforce Rights & Humanoid Robotics - Research and Manual Outline (Draft) (Colour).docx` 전부 읽음 (PDF는 같은 문서라 생략)
- `Humanoid Robotics Stack - Architecture (Draft) (Colour).docx` 전부 읽음 (표 부분은 텍스트 변환이 깨져 핵심만 확인, PDF 생략)
- zip 4개 모두 각각 별도 폴더에 압축 해제: `x/childcare/humanoid-stack/`, `humanoid-stack-learning/`, `humanoid-stack-continual-learning/`, `humanoid-stack-display/`
  - 코드는 최종본(display, v0.4.0)을 중심으로 읽고, 앞 버전은 README·파일 목록·테스트 수만 비교
- Superseded/: ls만 함. 세 문서 각각 (1)~(5) 번호 붙은 이전 버전 + 컬러 아닌 초안, 모두 11/20 같은 날 작성
- 못 읽은 것: 없음. 단, 문서 안 링크된 Google Doc 원본은 열지 않음 (네트워크 사용 안 함)

#### zip 4개의 관계
- 같은 저장소 `humanoid-stack`의 누적 버전 (빌드 단계, 제품 모듈 아님). 이전 파일은 그대로 두고 덧붙이는 방식
  - `humanoid-stack.zip` = v0.1.0 기본 스택 (HAL, 안전 MCU 분리, 역할 2개, 배터리/교대 계획, 데이터 저장/호주 동부 동기화). 119 파일, 테스트 36개
  - `humanoid-stack-learning.zip` = v0.2.0 + 학습 관찰 모듈 (아이별 관찰 기록, 0~10 지표, 일일 리포트). 136 파일, 테스트 79개
  - `humanoid-stack-continual-learning.zip` = v0.3.0 + 지속 학습 루프 (직원 피드백, 2인 승인, 롤백, 사이트 정책). 158 파일, 테스트 105개 주장
  - `humanoid-stack-display.zip` = v0.4.0 + 교실 화면 추가 기능 (TV/태블릿에 그림·글자 카드). 177 파일, 테스트 130개 주장
- 문서 쪽 "Full capability overview"가 이 네 단계를 v0.1~v0.4로 직접 언급함

#### 무엇인지 / 누구를 위한 것인지
- 호주 어린이집(childcare centre)에 사람 모양 로봇(humanoid)을 회사가 대신 구매·설치·관리해 주는 "관리형 서비스" 구상
- 구매자: 호주 어린이집 소유주, approved provider (NQF상 운영 허가를 받은 법인/사람)
- 사용자: 교사(educator), 교육 리더(educational leader), 현장 책임자. 아이는 간접 대상 (로봇이 말로 연습 문제를 내는 활동)
- 로봇 역할: 정리, 물품 가져오기, 일과 알림 같은 "교육이 아닌 일" 보조 + 학습 활동 프롬프트 + 화면 카드 + 퇴근 후 순찰
- 용어
  - NQF (National Quality Framework): 호주 보육·교육 서비스 국가 품질 체계. NQS는 그 안의 품질 기준
  - ACECQA: NQF를 관리하는 국가 기관
  - educator-to-child ratio: 교사 1명당 아이 수 법정 비율. 로봇은 절대 포함 불가
  - Working with Children Check: 아이와 일하는 사람의 범죄경력 조회 (주별 제도)
  - HAL: 칩이 달라도 같은 코드가 돌게 하는 하드웨어 추상화 계층
  - Safety MCU: AI 컴퓨터와 별개인 실시간 안전 제어 칩 (비상정지, 모터 전원 차단)
- 연구 문서는 그 외에 노동권(UN, ILO, 호주 Fair Work, 말레이시아 고용법) 정리와 회사 매뉴얼 목차, 중국 휴머노이드 제조사 조사도 포함

#### 핵심 특징 / 주요 기능
- 단계(v0.1~v0.4)는 빌드 단계이자 누적 기능 묶음. 한 줄씩
  - v0.1 Base stack: 칩 이식형 HAL (14개 백엔드), 안전 MCU 분리, childcare_support / security_patrol 역할, 배터리·교대 계획, 현장 저장 + Azure Australia East 동기화
  - v0.2 Learning observation: 보호자 동의 후 아이별 관찰 기록, 영역별 0~10 지표, 7일/30일 추이, 담당 교사용 일일 리포트, 암호화
  - v0.3 Continual learning: 직원이 "맞음/틀림/절대 하지 말 것" 표시, 검토·평가·레드팀 게이트, 2인 승인, 섀도 모드, 한 번에 롤백, 코딩 없이 사이트 규칙 추가
  - v0.4 Classroom display: 웹 브라우저만 되는 화면에 "A for apple" 카드, 일회용 코드로 페어링, 아이 이름·점수 표시 금지, 비상정지 시 즉시 빈 화면
- 판매 책자 기능 묶음: 방 안 보조, 안전, 퇴근 후 순찰, 학습 활동, 일일 리포트, 교실 화면, 교사 주도, 개인정보, 충전/배터리
- 서비스 흐름 (책자 "How we buy it for you works"): Listen → Source → Set up → Train → Manage → Review (예: 12주 시범)

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (칩·보드 부품 참고가만)
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 문의형(Talk to Our Team)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Childcare Humanoid Robotics** | All plans | Talk to Our Team | Talk to Our Team | - | - | Managed service, planned per centre |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **없음.** 로봇 서비스 가격 없음. 아키텍처 초안에 칩·보드 부품 참고가(NVIDIA Jetson 공식가 등, 일부 UNVERIFIED)만 있음
- "Give your educators time back" (책자 헤드라인)
- 속도 최대 0.3 m/s, 교사 있을 때만 작동, 아이를 다루거나 감독하지 않음 (책자, 코드 `childcare_support.py` 기본값 0.3)
- 데이터는 현장 처리, 백업은 Azure Australia East만 (책자, 아키텍처 §3)
- 로봇 2대면 한 교대 커버 (책자: "planning estimate"로 표시)
- 12주 시범 (책자, 예시)
- 절감액: 책자가 스스로 "[X%]는 자리표시자, 주장 아님"이라 명시. 숫자 없음
- 가격: 서비스 가격 없음. 문서에 나오는 숫자는 부품/참고 가격뿐
  - Unitree G1 공식 가격 US $13,500 (세금·배송 제외), 배터리 약 2시간 (연구·아키텍처 문서)
  - NVIDIA Jetson 1KU+ 가격 (2026년 7월 인상 후): Orin Nano 4GB $349 ~ T5000 $4,999 (아키텍처 §4)
- 코드 README: "130 automated tests pass" (display 버전)

#### 규정/컴플라이언스 주장
- NQF 비율: 로봇은 비율·자격 요건에 포함 안 됨. ACECQA 페이지 인용, 서비스 계약서에 쓰겠다고 함 (책자, 연구 1.5). 올바른 태도
- 호주 비율 숫자 인용 (0~24개월 1:4 등): 연구 문서가 ACECQA 페이지에서 가져왔다고 기재
- Working with Children Check: 로봇을 설정·조작·정비하는 모든 사람(자사 기술자 포함)에게 적용 (책자). 실제 절차는 미정
- 개인정보: Australian Privacy Principles, Privacy Impact Assessment 시범 전 필요 (책자, 아키텍처). Privacy Act 1988 원문은 "열지 않음" 명시
- 로봇 안전 표준: ISO 13482 (개인 돌봄 로봇), ISO 10218, IEC 61508 이름만 언급. 책자: "평가 전까지 준수 주장 안 함". README: "not a certified product"
- Australian Consumer Law: 책자는 법률 검토 전 배포 금지라고 명시 (Internal draft)
- 노동·인권: UDHR, ICESCR, CEDAW, UNGPs, ILO C087/C098/C100/C111/C155/C183/C190/C189, ILO 2013 ECE 지침, Fair Work Act, Children's Services Award 2010, Educational Services (Teachers) Award 2020, Shaping Our Future 전략 (연구 Part 1). 출처를 열어봤다고 기재, 일부는 UNVERIFIED 명시
- 공급망: Home Affairs FOCI(자발적), TVRF, US BIS GP10 (Huawei Ascend 910B/C/D) 언급 (아키텍처 §6)
- 말레이시아: Employment Act 1955, Child Care Centre Act 1984 (TASKA). 비율은 UNVERIFIED
- 검증 여부: 문서들은 "연구 초안, 법률 자문 아님"이라고 스스로 밝힘. 어떤 인증·심사도 완료된 것 없음

#### 코드 실제 상태
- 스택: Python 3.10+, FastAPI 제어 서버, ONNX Runtime(CPU), SQLite, AES-256-GCM, Ed25519 서명, 선택적 ROS 2(rclpy), Docker 이미지 6종. src 약 8,260줄, tests 약 1,690줄
- 실제 로봇 없음, 전부 시뮬레이션
  - README: "Everything runs end-to-end in simulation and on CPU ONNX Runtime ... vendor adapters ... have not been run on the physical boards" (`humanoid-stack-display/humanoid-stack/README.md`)
  - 로봇 제조사 SDK 없음 (Unitree/UBTECH 등 코드 0건). 움직임은 2D 바닥 속도 명령 `/cmd_vel` 하나뿐 (`hal/actuators.py`). 팔·손 조작, 두 발 보행 제어 없음
  - 물건 집기는 스텁: `task.note(f"picked {task.params['item']} (manipulation stub)")` (`roles/childcare_support.py:91`)
  - "장난감 정리"는 웨이포인트를 도는 것뿐, 실제 물건 인식·집기 없음 (`task_tidy_area`)
  - 카메라: 실제 카메라 없으면 "simulated: moving gradient" 가짜 프레임 (`hal/sensors.py`)
  - 인식 모델: "demo ONNX models are placeholders", task advisor는 "Placeholder ... never restricts" (`README.md`, `scripts/make_demo_models.py:34`)
  - 안전 MCU 펌웨어 "not included in this repository", 인증은 범위 밖 (`docs/SAFETY_MCU_PROTOCOL.md`). 코드엔 `SimulatedMCU`와 호스트 쪽 `SerialMCU`만
  - 위치 추정: "the simulator uses dead reckoning", Nav2 없음, 모터 드라이버 없음 (`README.md` Not included)
- 가정한 하드웨어: "G1-class" (Unitree G1급 약 1.2 m, 배터리 430 Wh 추정, 교체 불가 가정) + Jetson Orin NX 16GB 주 컴퓨터 + Rockchip RK3588 보조 (`config/deployments/childcare_jetson.yaml`). 실제로 구매·연결된 로봇 증거 없음
- 교사 있음 확인은 센서가 아니라 요청에 `"staff_present": true`를 적는 자기 신고 플래그 (`childcare_support.py` validate)
- 사람 가까이 감지 시 `ctx.stop` 후 곧바로 다시 이동함 ("pausing and slowing"이라 적었지만 실제 대기 로직 없음)
- 금지 작업(들기, 먹이기, 기저귀, 감독 등)은 작업 이름 키워드 매칭으로 거절 (`prohibited` 딕셔너리)
- 테스트 수: README 주장 36 / 79 / 105 / 130. 실제 `def test_` 개수 36 / 79 / 99 / 116, parametrize(6개, 9개 케이스)를 더하면 대략 129~130으로 맞음. 테스트를 실행해 확인하진 않음 (규칙상 실행 금지)
- TODO/NotImplemented 거의 없음. 코드는 깔끔하고 일관성 높음 (AI 생성으로 보임), 다만 하드웨어 경계에서 모두 시뮬레이션
- 판정: **코드 일부 동작** (시뮬레이션·CPU에서 돌고 테스트 통과 주장. 실제 로봇·보드·안전 펌웨어는 전혀 없음)

#### 근거 없거나 문서끼리 안 맞는 부분
- "현재 소프트웨어 빌드 기능"이라고 적은 것 vs 아키텍처 §1 "No software is specified here as already built". 같은 문서 안에서 모순
- 책자 "Works alongside your team like an extra childcare assistant, taking on many of the hands-on support jobs a staff member would otherwise do" vs 같은 책자 "does not replace ... any other staff member". 또 "reduce ... casual cover" 문구는 노조 입장에선 일자리 감축 신호
- "only works when an educator is present" vs "Patrols your centre after hours" (퇴근 후엔 교사 없음). 그리고 책자 "It does not operate as a security guard" vs "a security patrol by night"
- "Never handles or supervises children" vs 로봇이 아이에게 직접 연습 문제를 말하는 학습 활동 ("practises with children"). 감독은 아니지만 아이와 직접 상호작용함. 연구 C1은 "monitoring support"도 언급
- "supports battery hot-swaps" (책자·기능 목록) vs 아키텍처/코드 "do not assume G1-class packs are field-swappable" (`swappable: false`)
- "no recordings kept" vs security_patrol은 "Clips are kept only as incident_media when a human requests it" (`roles/security_patrol.py`)
- "tidies toys", "fetches supplies": 코드는 집기 스텁, 실제 조작 기능 없음
- "Runs on many leading AI chips": 어댑터 코드만 있고 실제 보드에서 실행된 적 없음
- "0~10 progress score" (책자) vs 코드 문서 "developmental indicator, not test scores" 표현 차이 (책자는 "Scores progress")
- 로봇 하드웨어 미정: Unitree G1 / UBTECH Walker S2 / 기타 중국 업체 비교만. 공식 G1 페이지는 "research, education" 용도, Walker S는 공장용. 어린이집용 검증된 기체 없음
- 문서 날짜 MYT 2026-11-20, 연락처 자리표시자 [Name, role] [phone] [email]
- 연구 문서의 "same software stack ... aged care, cleaning, security, road workers, snow clearing, lawn mowing" 범위 확장은 childcare 제품 범위를 넘어섬

#### 이름 / 브랜딩
- 제품명 없음. "Humanoid Robotics Stack", "humanoid-stack", "childcare humanoid module", "support robot" 혼용. 패키지명 `humanoid_stack`, CLI `hstack-ctl`, 환경변수 `HSTACK_*`
- 회사명 Formee 언급 없음. "Prepared for: Zubair (Azeezur Rahaman)"
- 예시 이름: 직원 "jane", 화면 "possums-tv", 사이트 "centre-01" (Australia/Brisbane 시간대)
- 이메일·도메인 없음

#### 다른 Formee 제품과 겹침
- Security (BigBrother/Watchdog/Aegis): `security_patrol` 역할, 퇴근 후 순찰, security_mixed.yaml. 같은 스택을 보안용으로 쓰는 구조
- Aged care: 연구 D1에서 같은 스택을 노인 돌봄 물류에 쓰자고 함
- HR: 노동권·회사 매뉴얼 (연구 Part 1, 3), 직원 협의, 노조 권리
- Education LMS/SMS/Lumina: 아이별 관찰 기록, 커리큘럼, 일일 리포트, 진도 추이는 학생관리 기능과 중복

#### 사이트 배치안
##### Tool row (Childcare industry)
- name: Childcare Support Robot
- chip: Robotics
- summary: A supervised support robot for non-teaching jobs in childcare centres.
- desc: We source, set up and manage a humanoid helper that takes on tidy-up and fetching tasks under staff oversight, so educators can stay with the children.
- highlights
  - [Educators stay in charge, The robot never supervises children or counts toward ratios., users]
  - [Safety-first design, Slow movement, staff e-stop and a separate safety controller., shield-check]
  - [Data stays local, Processed on site, backups only in Australia., lock]

##### Tool page
- hero desc: A managed humanoid support service for Australian childcare centres. It helps with tidy-up, fetching and routine reminders, always with an educator present, and it never counts as staff.
- journey: flow
  1. Walk-through · [Task list] [Site review]
  2. Set up and safety check · [Safety checklist] [Privacy setup]
  3. Staff training · [E-stop training]
  4. Supervised trial · [Daily report] [Staff feedback]
  5. Review together · [Trial review]
- features
  1. Support jobs, not teaching
     - text: The robot works through a task list your team approves, from tidy-up to fetching supplies.
     - checks: Approved task list · Staff override at any time · Refuses direct care tasks
     - visual: 방 평면도 위 작업 목록 카드, "Refused: feeding" 같은 거절 배지
  2. Safety you can see
     - text: A separate safety controller owns motor power, so any staff member can stop the robot at once.
     - checks: Slow speed limit · Staff e-stop · Restart only on site
     - visual: 큰 비상정지 버튼 아이콘과 상태 표시 (Running / Stopped)
  3. Learning prompts with educators in charge
     - text: The robot can read out practice prompts and show picture cards, while educators judge every answer.
     - checks: Guardian consent first · No names or scores on screen · Educator records outcomes
     - visual: 교실 TV에 "A for apple" 카드, 옆에 교사 태블릿
  4. Local data, Australian backup
     - text: Camera and audio are processed in the centre, and any backup copy stays in an Australian cloud region.
     - checks: On-site processing · Access logs · Erase on request
     - visual: 어린이집 건물 → 호주 지도 핀 연결 다이어그램
- ai cards
  - [bot, Task helper, Runs approved support routines on your timetable.]
  - [list-checks, Feedback loop, Staff mark actions right or wrong, and changes need two approvals.]
  - [file-text, Daily report, A short summary for the lead educator each day.]
  - [rotate-ccw, One-step rollback, Any update can be undone straight away.]
- extra audience cards
  - [Centre owners, Explore a managed robot service without becoming a robotics expert., 원장이 교실 문 앞에서 서류 확인하는 사진]
  - [Educational leaders, Shape the task list and keep teaching decisions with your team., 교사들이 테이블에서 계획 회의]
  - [Staff representatives, Be part of the walk-through and the trial review., 직원 회의 장면]
- FAQ
  - Q: Does the robot count toward educator-to-child ratios? A: No. Under the NQF only educators working directly with children count, and we write this into the agreement.
  - Q: Will it supervise or care for children? A: No. It does not supervise, settle, change, feed or give first aid, and it is never left alone with children.
  - Q: Which robot do you use? A: We are still assessing hardware. The robot is chosen and safety-checked for your rooms before any trial.
  - Q: Is it certified to a robot safety standard? A: Not yet. We will only claim a standard after an assessment of the installed system.
  - Q: What happens to photos and video? A: Camera and audio are processed on site and not kept by default. A Privacy Impact Assessment comes before any trial.
- 빼야 할 주장
  - "extra childcare assistant", "jobs a staff member would otherwise do", "reduce casual cover" (대체·감원 인상)
  - after-hours security patrol (교사 상주 조건과 모순, 보안 라이선스 문제)
  - battery hot-swap, "two robots cover a full shift", "runs on many AI chips" (미검증)
  - "tidies toys", "fetches supplies"를 이미 되는 기능처럼 쓰기 (코드는 시뮬레이션·스텁)
  - 0.3 m/s 등 구체 성능 숫자, "130 tests", 절감률, ISO 13482 준수
  - 아이 점수 "0 to 10", 7/30일 추이 (아이 평가처럼 보여 민감)
  - 실제 로봇 사진 (어떤 기체도 확정·사용 안 됨)
  - 아이콘 추가 필요 없음 (users, shield-check, lock, bot, list-checks, file-text, rotate-ccw 모두 있음)

#### CEO에게 확인할 것
- 실제 로봇(Unitree G1 등)을 구매하거나 테스트한 적 있는지, 아니면 아직 시뮬레이션만인지
- 퇴근 후 보안 순찰을 이 제품에 넣을지, Security 제품으로 분리할지
- 학습 활동(로봇이 아이에게 직접 말함)과 아이별 0~10 지표를 허브에 공개할지
- 제품 이름과 운영 회사명 (Formee 이름으로 노출해도 되는지)
- 서비스 가격 모델 (구매 대행, 렌탈, 월 관리비)
- 시범 대상 주(state)와 파트너 어린이집 유무
- 노조·직원 협의 메시지를 사이트에 넣을지 (연구 문서의 노동권 관점)
- 말레이시아(TASKA) 시장도 대상인지

#### 가장 큰 리스크
- 실제 로봇 없이 시뮬레이션뿐인 스택을 어린이 곁에서 일하는 로봇으로 소개하면, 아동 안전·NQF·소비자법 측면에서 과장으로 읽힐 위험이 큼.

### 2-8. ClinicOS (ClinicOS)

#### 읽은 파일
- 경로: `Others_261204/ClinicOS/` (작업 사본에서 읽기만 함, 실행, 설치, 빌드, 테스트 안 함)
- 폴더 구성: `Docs/` (docx 3개 + pptx 1개), `Logos/` (png 5장), `Code/ClinicOS-code.zip` (zip 1개). Archive 폴더 없음
- 문서 4개, 전부 2026-12-02 작성, "ClinicOS (working name)", 작성자 이름 없음
  - `Docs/ClinicOS_Benchmarking_Report.docx`: 글로벌 PMS 10개(Epic, eClinicalWorks, athenahealth, NextGen, ModMed, Tebra, Oracle Health, EMIS Web, Best Practice, MedicalDirector)를 AI 기준 8개(C1~C8)로 채점. 전부 정독
  - `Docs/ClinicOS_Concept_Design.docx`: 제품 개념, 페르소나 4명, 여정 4개, 모듈, 로드맵, 가격(제안), 성공 지표, 리스크. 전부 정독
  - `Docs/ClinicOS_System_Architecture.docx`: 핵심 모듈 3개 설계, FastAPI 서비스 목록, 데이터·보안·배포. 표지에 "Status: For review. No code has been written yet". 전부 정독
  - `Docs/ClinicOS_Stakeholder_Deck.pptx`: 15장. 슬라이드 텍스트 전부 + 그림 2장 확인
- 코드 zip 1개: `ClinicOS-code.zip` (74개 항목, zip 안 시각 2026-12-02 18:23). 중첩 zip 없음, 단일 버전이라 비교 대상 없음
  - 정독: README.md, .env.example, pyproject.toml, .github/workflows/ci.yml, seed.py, domain/nlu.py(앞부분, 레드플래그), domain/channels.py(앞부분), domain/calendar_sync.py(앞부분), worker.py, api/reception.py(일부), tests 전체(개수 셈)
  - 규모: 파이썬 약 6,870줄(앱 약 5,600 + 테스트 약 1,270, 마이그레이션 482 포함). 가장 큰 파일 domain/agent.py 736줄
- 가격 검색: 문서 4개 텍스트 + 코드 전체를 `price|pricing|$숫자|AUD|USD|US$|A$|per month|subscription|plan|tier|billing|stripe|seat|licen|fee|cost` 로 검색, 결과 하나씩 확인

#### 무엇인지
- **병원·의원용 AI 우선 진료 관리 시스템(PMS).** 핵심이자 주력 판매 상품은 **24시간 가상 리셉션**: AI가 전화, WhatsApp, 이메일, SMS를 모두 받고, 환자와 예약 시간을 **협상**해서 바로 캘린더에 예약함. 이후 진료 기록, 청구 등 병원 전체 운영으로 넓힌다는 계획.
- 개념 문장(원문 요지): "The clinic's front desk that never closes."
- 핵심 모듈 3개(MVP): AI Voice Negotiation Agent(C6), Scheduling & Calendar Service(C7), 24h Virtual Reception Orchestrator(C8). 나머지(메시징, 자동화, AI 게이트웨이, 환자 CRM, 분석)는 플랫폼 서비스, 진료 기록·AI 스크라이브·청구는 Phase 2, 소셜·리드 생성은 Phase 3.
- "협상"의 뜻: 첫 시간대를 거절하면 끝나는 게 아니라 정해진 순서(offer ladder)대로 대안을 제시함: 원하는 의사·시간 → 가까운 다른 시간 최대 3개 → 같은 날 다른 의사 → 원격진료 → 대기자 명단 + 빈자리 알림 → 사람에게 요약과 함께 넘김. "무엇을 제안할지"는 규칙(결정론), "어떻게 말할지"만 언어 모델이 맡는 구조.
- 배포 방식: 기존 PMS(Bp Premier, MedicalDirector, FHIR EHR) 위에 얹는 overlay 모드, 또는 ClinicOS 자체 PMS(native).
- 용어 설명
  - PMS: Practice Management System. 병원 예약·환자·청구를 관리하는 기본 소프트웨어
  - Bp Premier / MedicalDirector: 호주 GP 클리닉 대부분이 쓰는 PMS 두 개
  - FHIR R4: 의료 데이터 교환 국제 표준
  - AI scribe: 진료 대화를 듣고 진료 기록을 자동으로 쓰는 AI
  - Offer ladder: 예약 협상 시 대안을 제시하는 순서

#### 누구를 위한 것인지
- 1차: 의사 2~15명 규모의 독립 GP·가정의학 클리닉 (전화 과부하, 접수 직원 이직, 야간 수요)
- 다지점 의료 그룹·기업형 클리닉 (콜센터 비용, 24시간 응대, 가동률 리포트)
- 전문의·allied health 클리닉 (부재중 전화로 신규 환자 놓침)
- WhatsApp을 많이 쓰는 시장(말레이시아, 싱가포르, 중동, 유럽, 중남미)
- 페르소나: 환자 Mei(38, 직장인), GP Dr Sarah Lim(44), 접수 직원 Priya(29), 원장 David(52)
- 시장 순서: 호주 먼저(Bp Premier·MedicalDirector 클리닉에 overlay) → 말레이시아·싱가포르 → 영국(NHS 오전 8시 전화 폭주)
- 외부 판매 SaaS 전제(가격표, 디자인 파트너 클리닉 3곳 모집 계획). 실제 고객 없음

#### 핵심 특징
- 모든 전화를 2번 울리기 전에 받고 동시 통화 무제한(목표), 20개 이상 언어(목표)
- 협상하는 AI: 대안 제시, 이의 처리(시간 안 맞음, 특정 의사 원함, 비용, 긴급도, 수수료 이의, 망설임), 병원 정책 범위 안에서만 양보
- 채널 전환: 전화로 시작해 WhatsApp으로 확인 메시지 전송
- 아웃바운드: 취소된 자리를 대기자에게 전화·메시지로 채움, 노쇼 회수, 재방문 알림(recall)
- 사람이 통제: 접수 직원용 라이브 콘솔(대화 보기, 가로채기, 귓속말, 승인)
- 안전: 임상 조언 금지, 응급 증상 감지 시 응급번호(000/911/999/112) 안내 + 당직 알림, 환자가 원하면 언제든 사람 연결, 신원 확인(이름+생년월일) 전에는 기록 정보 안 알려줌
- 이중 예약 0: DB 수준 제약 + 홀드(임시 잡기) + 멱등키
- 가격: 매출 % 없이 지점당 + 의사당 공개 가격(제안)

#### 주요 기능
- 24h Virtual Reception Orchestrator: 채널 무관 대화 상태 머신(new → identified → intent_known → negotiating → held → booked/escalated/closed), 운영 모드(업무 시간, 야간, 폭주 surge, 휴일), 에스컬레이션 표, 접수 콘솔, 아웃바운드 캠페인, 병원 FAQ 지식
- AI Voice Negotiation Agent: 전화 파이프라인(통신사 → 음성 인식 → 대화 관리 → 협상 정책 엔진 → 도구 호출 → 음성 합성 + 병렬 안전 모니터), 턴당 지연 800ms 목표
- Scheduling & Calendar: 지점, 의사, 진료 유형, 근무 템플릿, 슬롯 계산, 홀드(음성 5분, 메시지 15분), 예약, 대기자. Google·Microsoft 365 양방향 동기화, Bp Premier·MedicalDirector·FHIR 어댑터(라이선스 조건부), 웹 예약 위젯
- 플랫폼: WhatsApp·이메일·SMS 메시징, 자동화(리마인더, 재방문, 대기자 채우기, 노쇼 회수), AI 게이트웨이(모델 라우팅, 환자정보 보호, 평가, 감사), 환자 CRM(신원, 동의, 선호), 분석 대시보드
- Phase 2: 자체 진료 기록, AI 스크라이브, 청구·Medicare, 노코드 자동화 빌더 / Phase 3: 소셜 인박스, AI 리드 생성, WeChat·LINE
- 로드맵 Phase 0~3은 **일정 단계**(0~3개월 기반, 3~9개월 MVP, 9~15개월 자체 PMS, 15~24개월 성장·해외)이지 제품 모듈 아님
- 덱의 요청 사항: 2027년 1월 착수 위한 Phase 0~1 예산(9개월) 승인, 호주 디자인 파트너 클리닉 3곳 모집, Best Practice·MedicalDirector 파트너 협의 시작, 음성 파이프라인 직접 구축 vs 구매 결정

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (제안가 "hypotheses": Concept Design 7장, 덱 14번. 코드에 요금제 없음)
- **사이트 표기:** 피그마에 없음(허브에 아직 없음) → 대표님 폴더 문서 가격(12/07 메일: 폴더 가격 그대로 사용). 폴더에 연간 할인 정보 없음

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **ClinicOS** | Reception | $499 / 지점 | - | - | - | AI 1,500분 포함, 초과 분당 약 $0.12 |
| | Practice | + $149 / 의사 | - | - | | Reception에 추가 |
| | Growth | $199 / 지점 | - | - | | |
| | Network | Talk to Our Team | Talk to Our Team | - | - | 맞춤 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (Concept_Design.docx 7장 + Stakeholder_Deck.pptx 14번 슬라이드, 제안가: Reception US$499/지점/월(AI 1,500분 포함), Practice +US$149/의사/월, Growth add-on US$199/지점/월, Network 맞춤, 추가 AI 분당 약 US$0.12). 코드에는 요금제 정의 없음
  - 문서 스스로 "All figures are working hypotheses in USD to be validated with design partners", 덱은 "All prices are hypotheses to validate"라고 명시. 확정가 아님
  - WhatsApp 대화 요금은 원가 그대로 전가(pass-through)
  - 참고가만 (판매 가격 아님)
    - 경쟁사: healow Genie 사용자당 월 약 US$199, Tebra 의사당 월 약 US$49~ + AI 추가 US$99~149, athenahealth 수납액의 약 4~8%, Bp Premier 의사당 연 약 A$1,418 (벤치마킹 6장)
    - 가치 계산 예시: 평균 진료 수입 약 US$60 기준 하루 놓친 전화 3건 회수 = 월 약 US$3,900, 취소 자리 채우기 월 약 US$500, "Reception 비용 월 약 US$500~650 대비 1개월 안에 회수" (전부 illustrative, 검증 전)
    - 코드 seed.py의 데모 병원 FAQ "standard consult $95, Medicare $42.85 환급"은 가상 병원 예시 데이터
- 소구 숫자(전부 목표·자체 채점, 실측 아님)
  - 벤치마크 채점: ClinicOS 목표 39/40, 기존 최고 eClinicalWorks 27/40, 호주 Bp Premier 10, MedicalDirector 9. 종합 점수 ClinicOS 목표 86.3/100 (목표 상태로 비교만 하고 순위에서는 제외했다고 문서가 명시)
  - "기존 10개 중 WhatsApp 기본 지원 0개", "전화 협상 평균 0.8/5"
  - "Epic 고객의 85% 이상이 Epic AI 사용", "athenahealth AI EHR 17만 명 이상 임상의" (외부 기사 인용)
  - 품질 목표: 가용성 99.95%, 음성 지연 중앙값 800ms 이하, 2번 울림 안에 응답 99% 이상, 사람 없이 끝나는 예약 대화 70% 이상, 대안 제안 수락 65% 이상, 취소 자리 재충원 50% 이상, 노쇼 25% 감소, 놓친 응급 에스컬레이션 0, NPS 50 이상
  - MVP 종료 기준: AI 응답 95% 이상, 예약 전화 60% 이상 완전 자동, 20개 클리닉에서 NPS 50 이상 / Phase 3: 500개 클리닉, 3개 지역

#### 규정/컴플라이언스 주장
- 인증 **목표**(취득 주장 아님): ISO 27001, SOC 2 Type II를 12개월 안에
- 준수 대상으로 나열: HIPAA(모든 하위 처리자와 BAA), 호주 Privacy Act(APPs)와 My Health Records Act, UK GDPR + DSPT + DCB0129/0160 임상 안전, 말레이시아 PDPA, EU GDPR
- 의료기기 경계: 접수 AI는 행정 업무만. 분류(triage)나 임상 기능은 출시 전에 TGA/MHRA/FDA 의료기기 소프트웨어(SaMD) 규정으로 평가한다고 명시
- 통화 녹음: 관할 지역별 동의 안내(일방/쌍방 동의 규칙)
- 데이터 위치: 지역별 데이터 저장(AU, UK, US, SEA), 식별번호(Medicare, NHS, IC 번호) 필드 단위 암호화
- 아웃바운드: 통화 가능 시간, do-not-call 명부 준수
- PMS 라이선스: 2026년 10월 Best Practice가 제3자 AI 에이전트(Heidi II)를 Bp Premier와 쓰는 것이 라이선스 위반이라고 고객에게 통보한 사례를 문서가 직접 인용. overlay는 승인된 파트너 프로그램으로만 해야 한다고 스스로 경고
- 코드에는 위 인증·규정 통제 대부분이 없음(README가 "KMS 필드 암호화, SSO/MFA, ISO 27001/SOC 2 통제는 이번 버전에 없음"이라고 인정)

#### 코드 실제 상태
- 스택: Python 3.12, FastAPI, SQLAlchemy 2(async), Alembic, Pydantic v2, JWT. 개발은 SQLite, 배포용은 PostgreSQL 16. Dockerfile, docker-compose(gateway, core, scheduling, voice, reception, worker, migrate, db), GitHub Actions CI(실제 Postgres로 마이그레이션 검사)
- 구조: "modular monolith를 서비스 5개로 나눠 배포" (DB 하나, 도메인 패키지 하나). 문서의 Kafka/Redpanda, Redis, Temporal, pgvector, Keycloak, Pipecat/LiveKit은 **없음**. 백그라운드 작업은 30초마다 도는 단순 worker("Temporal의 MVP 대체"라고 코드에 명시)
- 테스트 개수: README "pytest -q **133 tests**". 직접 세어 보니 `def test_` 함수 91개 + parametrize 확장(test_nlu 12개 함수 → 44개, gateway 6개 함수 → 16개) = **정확히 133개 일치**. 파일별: practice 11, reception API 9, scheduling API 7, voice API 7, gateway·migrations 16, negotiation 12, nlu 44, reception flows 19, scheduling 8. 실행은 안 함(규칙)이라 통과 여부는 README 주장만 있음
- **AI 모델은 한 번도 호출되지 않음.** 언어 이해(NLU)는 정규식 기반 규칙 파서(`RuleBasedNLU`). README가 "LLM을 붙이려면 NLU 프로토콜을 구현하라"고 안내. 영어만, 날짜는 일/월 순서만
- 실제로 동작하는 로직(테스트 있음): 오퍼 래더 협상 엔진(결정론), 슬롯 계산, 홀드와 만료, 멱등 예약, 이중 예약 방지(PostgreSQL `EXCLUDE USING gist` 제약 + 앱 검사), 재예약 낙관적 동시성, 대기자 매칭과 취소 시 자동 제안, 리마인더, 응급 문구 감지(레드플래그 정규식), 사람 요청·임상 질문 라우팅, 야간 모드, 역할(owner, manager, receptionist, clinician)과 병원별 데이터 격리, 감사 로그, Twilio·WhatsApp 웹훅 서명 검증, ICS 캘린더 피드(환자 이름은 이니셜만)
- 채널: 기본 `log` 모드 = 발송하지 않고 outbox에 기록만. `live` 모드용 WhatsApp Cloud API, Twilio SMS, SMTP 드라이버 코드는 있으나 실제 계정으로 돌려 본 근거 없음. 음성은 Twilio `<Gather input="speech">` 방식(README가 "지연이 높다"고 인정), 실시간 스트리밍 음성 파이프라인 없음
- 캘린더: Google·Microsoft 바쁜 시간 가져오기는 외부에서 받은 액세스 토큰을 넣는 방식. OAuth 동의 화면 없음. Bp Premier·MedicalDirector 어댑터 없음(Phase 2)
- **UI 없음**: 접수 콘솔 화면 미구현("API는 완성"이라고 README 명시). 확인 수단은 `/docs` (FastAPI 자동 문서)와 터미널 시뮬레이터(`python -m clinicos.simulate`)뿐
- 데모 데이터: 가상 병원 Harbourside Family Clinic(시드니), 의사 3명(Dr Sarah Lim, Dr Raj Patel, Dr Emma Nguyen), 환자 Mei Chen, 데모 비밀번호가 README와 seed.py에 평문(데모용)
- 배포·고객: 배포 기록 없음, 실제 병원·환자 데이터 0, 실제 전화·WhatsApp 연결 검증 0
- 판정: **코드 일부 동작** (테스트 133개, 개수 정확. 예약·홀드·협상 규칙·안전 라우팅은 실제 로직. 그러나 AI 모델 0, 실시간 음성 0, UI 0, PMS 연동 0, 실제 채널·배포·고객 검증 0)

#### 디자인 시각 자료
- 로고 시안 5장 (`Others_261204/ClinicOS/Logos/`, 전부 직접 열어 봄)
  - `ClinicOS-Logo-1-Wordmark.png` (1536x376): 글자만. "Clinic"은 진한 남색, "OS"는 청록, 첫 i의 점만 연두색 원
  - `ClinicOS-Logo-2-Badge-Emblem.png` (1454x1498): 남색 원 테두리 배지. 안에 남색·청록 십자가 + 심전도 선 + 청록 C, 아래 "ClinicOS" 글자, 맨 아래 십자가 방패와 남색·연두 띠. 요소가 많아 작은 크기에선 뭉개질 형태
  - `ClinicOS-Logo-3-Lockup.png` (1866x595): 청록 테두리 둥근 사각형 안에 청록 C + 십자가 + 심전도 선 심볼, 오른쪽 남색 "ClinicOS"
  - `ClinicOS-Logo-4-Abstract-Mark.png` (1280x1554): 남색 C와 청록·초록 S 곡선이 맞물리고 가운데 청록 십자가 + 심전도 선, 아래 남색 "ClinicOS"
  - `ClinicOS-Logo-5-App-Icon.png` (1280x1280): 남색 → 청록 그라데이션 둥근 사각형 앱 아이콘, 흰색 C를 가로지르는 심전도 선, 아래 흰 "ClinicOS"
  - 공통 색: 남색 + 청록 + 연두. 전부 AI 생성 이미지로 보이는 래스터 PNG(벡터 없음)
- 문서 안 그림 2장 (pptx·docx 원본을 풀어서 확인, 추출본: scratchpad `media-extract/ClinicOS/`)
  - 가상 리셉션 흐름도(덱 10번 슬라이드, Concept Design, Architecture 그림 2, 같은 파일 md5 동일): 6단계 카드 Contact → Identify → Understand → Negotiate(주황 강조) → Commit → Follow-up, 아래 "Safety & escalation lane" 박스, "Outcomes written back" 4칸. 남색·주황·청록
  - 논리 아키텍처도(덱 12번 슬라이드, Architecture 그림 1): Channels / Edge / Core modules(주황 3개) / Platform services(청록) / Data & events / Integration hub 층 구조, 로드맵 항목은 회색
- 덱의 나머지 슬라이드(채점 표, 10개 회사 카드, 가격 카드 등)는 pptx 도형·표로만 되어 있고 이미지 파일 없음
- 프론트엔드 코드: **없음**. 화면은 FastAPI 자동 API 문서(`/docs`)와 터미널 대화 시뮬레이터만 "실행하면 볼 수 있는 화면". 디자인 토큰·CSS·컴포넌트 없음
- 스크린샷, 목업, Figma 링크, 영상: 없음

#### 근거 없거나 문서끼리 안 맞는 부분
- Architecture 표지 "No code has been written yet; this document defines what will be built" vs 같은 날짜(12/02) 코드 zip 존재. 문서가 코드보다 먼저 쓰이고 갱신 안 된 것으로 보임
- Concept·덱 로드맵: Phase 0(0~3개월) 기반 → Phase 1(3~9개월) MVP, 2027년 1월 착수 승인 요청 vs 코드는 이미 MVP 핵심(협상, 예약, 리셉션)을 뼈대 수준으로 구현. "아직 시작 전"인지 "MVP 일부 완료"인지 문서마다 다름
- 아키텍처 vs 코드 차이 (README가 일부 인정)
  - 문서: 마이크로서비스 + Kafka + Redis + Temporal + pgvector + Pipecat/LiveKit / 코드: 공유 DB 모놀리스 + 단순 worker, 이벤트 버스·벡터 검색·스트리밍 음성 없음
  - 문서: "LLM-driven turn controller" / 코드: 규칙 기반 파서, LLM 호출 0
  - 문서: 20개 이상 언어 / 코드: 영어만
  - 문서: 턴당 800ms / 코드: Twilio Gather라 지연 큼(README 인정)
  - 문서: 오퍼 래더 6단계 / 코드 README: 5단계(첫 두 단계를 하나로 묶음). 사소함
  - 문서: FAQ는 pgvector 검색 + 출처 인용 / 코드: 병원 설정의 FAQ 사전(dict)
- 덱 2번 슬라이드 "All 10 leading platforms now have AI scribes. None negotiates on the phone, and none supports WhatsApp": 벤치마크 본문은 "AI scribe는 자체 또는 파트너 경유"라고 해서 "모두 가짐"은 파트너 포함 기준
- 벤치마크는 "hands-on demo 접근 없이 공개 자료로만 채점"이라고 스스로 한계를 적음. ClinicOS 39/40은 목표 상태 자기 채점이라 경쟁 비교 숫자로 쓰기 어려움
- 가치 계산(월 US$3,900 회수, 1개월 안 회수)은 가정 위의 예시. 실측 0
- Concept 1.4 표 "Overlay on existing PMS in days" vs Architecture·Concept 9장: Best Practice가 제3자 에이전트를 막고 있어 파트너 승인이 필요. "며칠 만에 overlay"는 현재 근거 없음
- 2.1 표 "Every call answered within 2 rings, unlimited concurrency, 20+ languages"와 흐름도 "Target: 100% of calls answered in under 2 rings" vs 8장 목표 "99% 이상". 100%와 99%가 섞여 있음

#### 업종
- 1차 업종: 의료(GP, 가정의학, 전문의, allied health 클리닉). 다지점 의료 그룹 포함
- 허브 산업 제안: **Health** (기존 Health 산업에는 AI Human Rights Stack 하나뿐이라 자연스러운 추가). slug 제안 `clinicos`. **새로 추가 필요**
- 참고: 가상 리셉션 부분만 떼면 치과, 미용, 서비스업에도 쓸 수 있지만 문서는 의료 전용(Medicare, PMS, 임상 안전)으로 설계

#### 겹침
- **Reception 24:7 (새 폴더, Project Concierge)**: 가장 크게 겹침. 문서 첫 부분만 확인한 범위에서 Concierge는 "전화·메시지·이메일·소셜을 24시간 받는 완전 AI 프런트 데스크", 대상에 클리닉·치과 포함, 페르소나도 치과 원장. ClinicOS의 주력(24시간 가상 리셉션)과 거의 같은 약속. 차이: ClinicOS는 의료 전용 + 협상 + PMS, Concierge는 업종 횡단 + "사람 없음(no humans in the loop)" 설계(ClinicOS는 사람 콘솔·승인 강조로 반대 철학). 두 폴더가 서로를 언급하지는 않음
- **CRM_CarePulse (새 폴더)**: 테스트 결과 문서와 설치 가이드만 훑어본 범위에서 "healthcare CRM"(치과·요양 사이트 예시), SMS 임상 질문 → 동의 → 파트너 triage, 결제 링크 등. 환자 연락·예약·리마인더 영역이 ClinicOS와 겹칠 가능성 높음(자세히 확인 안 함)
- **AI Human Rights Stack (기존, Health)**: 같은 Health 산업, 병원·치과도 대상. 단 이쪽은 동의·사생활·사람 결정 검사 플랫폼 + 요양 낙상 감지라 기능은 다름. "환자 동의, 사람 최종 결정, 감사 로그" 메시지는 비슷
- **Crew OS (기존)**: Receptionist 에이전트와 Dentist clinical assistant 역할, healthcare·dental 업종 템플릿이 있어 "AI가 접수 업무를 대신"이라는 약속이 겹쳐 보일 수 있음
- **BlueGen (기존)**: 고객사에 치과 포함, 리드 운영. ClinicOS Phase 3 "AI 리드 생성"과 일부 겹침
- **Pulse (우리 제품)**: ClinicOS Phase 3 소셜 인박스·리뷰 응대와 소셜 영역이 일부 닿음(Pulse는 콘텐츠 제작·게시)
- 나머지 새 폴더(CRM_BuildPulse, CRM_EduPulse, CRM_EstatePulse, CRM_Hospitalitypulse 2, CRM_RetailPulse, CRM_kinderpulse, Hospitalitypulse, Iceman, Picker, SoloPilot): 이름상 의료와 직접 겹치지 않음. 단 "~Pulse" CRM들이 업종별 고객 연락·예약 기능을 가진다면 같은 패턴일 수 있음(확인 안 함). "~Pulse" 이름은 우리 팀 제품 Pulse(AI 소셜미디어)와 이름이 겹쳐 혼동 위험
- SoloPilot(새 폴더, 같은 담당): 리드에 5분 안 응답, SMS 확인, 예약이라는 흐름이 비슷하지만 대상(1인 서비스 사업자의 영업)과 채널 구성이 달라 실질 겹침은 작음

#### 사이트 배치안
##### Tool row (업종 페이지)
- name: ClinicOS (working name이라 공개명 확인 필요)
- short-name chip: ClinicOS
- summary: An AI front desk for clinics that never closes.
- desc: ClinicOS answers every call and message, finds a time that suits the patient and books it into your calendar, while your team stays in control of anything clinical or unusual.
- highlights
  - [Answers day and night, "Calls, WhatsApp, email and SMS are answered at any hour, including the 8 am rush.", phone]
  - [Finds a time that works, "If the first time doesn't suit, it offers other times, another doctor, telehealth or the waitlist.", calendar-clock]
  - [Your team stays in charge, "No clinical advice. Urgent symptoms, complaints and requests for a person go straight to your staff.", shield-check]

##### Tool page
- hero desc: Phones are still the front door to most clinics, and the busiest moments are when calls go unanswered. ClinicOS answers every call and message, works out a time that suits each patient and books it into your calendar. Anything clinical, urgent or unusual goes to your team.
- journey: 6단계 흐름(덱 그림과 같은 구성)
  1. Contact · "A patient calls, sends a WhatsApp message or emails, at any hour."
  2. Identify · "Name and date of birth are checked before any booking details are shared."
  3. Understand · "The reason for the visit is matched to the right appointment type. Urgent symptoms are flagged."
  4. Find a time · "If the first offer doesn't suit, ClinicOS offers other times, another doctor, telehealth or the waitlist."
  5. Book · "The time is held while the patient decides, then booked straight into the calendar."
  6. Follow up · "Confirmation, reminders, and a waitlist offer if a slot opens up."
- features
  1. Answers every call and message · "One front desk across phone, WhatsApp, email and SMS." · Open after hours · Handles the morning rush · Confirms on the patient's preferred channel · 시각: 채널 4개 → 하나의 대화 카드
  2. Finds a time that suits · "Clear options instead of a single slot or a transfer." · Other times, other doctors, telehealth · Waitlist with an alert when a slot opens · Your clinic's fee policy, never an invented discount · 시각: 대화 말풍선 + 제안 시간 칩 3개
  3. A calendar you can trust · "Every booking goes through one schedule, so the same slot is never booked twice." · Times held during the conversation · Cancelled slots offered to the waitlist · Doctors' own calendar time respected · 시각: 주간 일정표 + "Held" 칩
  4. Your team stays in control · "Staff can watch conversations, take over and resolve anything flagged." · Requests for a person always honoured · Clinical questions sent to the doctor as a task · Urgent symptoms get emergency instructions · 시각: 콘솔 목록 + "Take over" 버튼
- ai cards
  - [phone, "Answers calls", "Picks up and books routine appointments at any hour."]
  - [calendar-clock, "Fills gaps", "Offers cancelled slots to patients on the waitlist."]
  - [bell, "Reminds patients", "Sends reminders and handles 'I can't make it' replies."]
  - [circle-alert, "Flags urgent cases", "Spots urgent symptoms and hands over to staff."]
- audience cards
  - [GP and family clinics, "Fewer missed calls and a fuller, better-matched day.", 사진: 작은 GP 클리닉 접수대]
  - [Practice managers, "Clear numbers on calls answered, bookings made and gaps filled.", 사진: 원장이 태블릿으로 주간 현황 확인]
  - [Reception teams, "Time back for the patients standing at the desk.", 사진: 접수 직원이 환자와 대화]
- FAQ
  - Q: Does ClinicOS give medical advice? A: No. It handles bookings and admin only. Clinical questions go to your doctors, and urgent symptoms get emergency instructions and an alert to your team.
  - Q: Can patients speak to a person? A: Yes, at any time. ClinicOS tells callers it is an AI assistant and passes them to your team on request, with a summary of the conversation.
  - Q: Does it work with our current practice software? A: ClinicOS is designed to connect to your current system through approved integrations, or to run on its own. Talk to the Formee team about your setup.
  - Q: Which channels does it cover? A: Phone, WhatsApp, email and SMS, with confirmations sent on the patient's preferred channel.
- 빼야 할 주장: "100% of calls answered", "20+ languages"(코드는 영어만), "live in days"(PMS 파트너 승인 필요), 39/40 자기 채점과 경쟁사 비교 순위, "payback in under a month"·"US$3,900 recovered" 같은 가정 숫자, ISO 27001·SOC 2·HIPAA를 갖춘 것처럼 보이는 표현, Bp Premier·MedicalDirector와 연동된 것처럼 보이는 표현, AI 스크라이브·청구·소셜(Phase 2~3)을 현재 기능처럼 쓰는 것, "negotiates" 단어(가격 흥정으로 읽힐 수 있어 "finds a time"으로)
- 필요 아이콘: phone, calendar-clock, shield-check, bell, circle-alert (대부분 기존 icons.js에 있음, phone은 확인 필요)
- 가격 표기: 문서 제안가가 지점당·의사당·사용량 구조라 허브 공통 Basic/Standard/Premium과 맞지 않음. 확정 전에는 상담형(Talk to Our Team)이 안전

#### CEO에게 확인할 것
- 공개 이름: "ClinicOS"는 working name. 그대로 쓸지 (Crew OS와 "OS" 이름 패턴이 겹침, 상표 검색 여부)
- 가격: US$499/지점, +US$149/의사, US$199 Growth, 분당 US$0.12가 허브에 올릴 만큼 정해진 숫자인지, 아니면 상담형으로 둘지
- Reception 24:7(Project Concierge)와의 관계: 같은 팀이 만든 두 개의 AI 프런트 데스크인지, 하나로 합칠지, ClinicOS가 Concierge의 의료 버전인지
- 코드 단계: Architecture는 "코드 없음", 덱은 "2027년 1월 착수 승인"인데 코드가 이미 있음. 지금 단계가 무엇인지
- Best Practice·MedicalDirector 파트너 협의 진행 여부, 디자인 파트너 클리닉 3곳 확보 여부
- 허브 산업: Health에 넣는 게 맞는지

#### 가장 큰 리스크
- 의료 현장에서 "24시간 AI가 전화를 받고 예약을 협상한다"는 약속인데, 실제 코드는 영어 규칙 파서와 Twilio Gather 수준이고 AI 모델, 실시간 음성, 접수 콘솔 UI, PMS 연동, 실제 병원 검증이 모두 0. 여기에 HIPAA·ISO·SOC 2 같은 규정 목록과 39/40 자기 채점을 그대로 사이트에 옮기면 의료 분야 과장 광고와 규제 위험이 함께 생기고, 같은 약속을 하는 Reception 24:7과 제품 정체가 겹쳐 고객에게 혼란을 줌.

### 2-9. Course Design (Course guide)

#### 읽은 파일
- 원본: `00_SharePoint_FORMEE DESIGN TEAM/03. UI UX/Others/Course guide/Formee_Education_Course_Design_V3_17.html` (단일 HTML 1개, 약 478KB, 11/23 수정). 읽기만 함, 실행 안 함.
  - 구성: CSS 약 42KB + React 18.3.1 / Babel standalone (unpkg CDN) + `text/babel` JSX 스크립트 1개 약 6,280줄. base64 이미지 없음.
  - JSX 전체에서 화면 문구와 데이터 상수(PHASES_TEMPLATE, COURSES, FRAMEWORK_LIBRARY, SAMPLE_PROVIDERS_BY_COURSE, UNIT_* 데이터, SECTION_AI_CONFIG)를 추출해 읽고, 라우팅(`App.renderMain`, `SECTION_ORDER`), AI 호출(`window.claude.complete`), 타이머(setTimeout/setInterval), 내보내기/업로드 처리 부분을 정독.
- 허브: `Formee hub (Yejin)/data.js` course-design 항목(1812~2040줄, archived 포함), `education-bundle`, `scenes.js` edCourse(1086줄), `hub.js` 16줄, `site.js` 아이콘 매핑.
- 비교용: `docs/all-products-summary.md` 2-33 Watchdog(형식), 2-19 LMS(겹침).
- 없는 것: 기획서/PRD/요구사항 문서 없음. 버전 이력(V3_17 이전 버전) 없음. 백엔드 코드 없음.

#### 무엇인지
- **고등교육/직업교육 기관이 새 과정(course)을 기획부터 인가(accreditation) 제출 직전까지 만드는 AI 보조 커리큘럼 설계 도구**의 클릭형 프로토타입. 앱 이름은 사이드바 기준 "Formee Education", AI 이름은 "Ask Formee".
- 흐름: Course Setup(과정 정보, 입학 요건) → Phase 1 Business Proposal → (Phase Bridge: 벤치마크 기관 3~5곳 선택) → Phase 2 Course Builder → Phase 3 Unit Builder → Phase 4 Teaching & Delivery. 하단 고정 바에서 "Save & Next"로 23개 섹션을 순서대로 이동.
- 대시보드 문구: "Four phases, gated by approval", "Start from a business case. Formee handles the rest."
- 데모 과정: SCEI-HE의 Master of Occupational Therapy(AQF Level 9, OT)가 거의 모든 화면의 샘플 데이터. 그 외 목록에 Social Work, Nursing, Early Childhood, Counselling, Accounting, IT, Pacific Maritime Institute(NZQA) 등 9개 과정이 정적 데이터로 있음.
- 용어 풀이
  - AQF: 호주 학위 수준 체계(Level 5 Diploma ~ Level 9 Masters). CLO/ULO: 과정/과목 학습성과. GA: 졸업생 역량(Graduate Attributes).
  - TEQSA HESF 2021: 호주 고등교육 규제기관과 기준. NZQA: 뉴질랜드 자격청. OTC/AASW/AHPRA/AITSL: 작업치료, 사회복지, 보건인력, 교사 전문 인가 기관.
  - CRICOS: 유학생 과정 등록. HEIMS basis codes: 정부 보고용 입학 근거 코드. ASCED: 호주 학문 분야 분류.

#### 누구를 위한 것인지
- 구매자: 호주(일부 NZ) 사립 고등교육기관/대학의 학사 책임자, 신규 과정 개발 부서, 품질/인가 담당.
- 사용자(화면 기준): Course Director(로그인 사용자 "Dr Elena Patel, Course Director"), 학술 교원(과목 설계), 검토자 역할 5종(Director, Academic Board, Industry Advisor, External Reviewer, TEQSA Reviewer: 제안서 댓글 역할).
- 결재 흐름(제안서 상단 approval rail): AI Draft → Director Review → Academic Board → Submit to TEQSA.
- 사실상 첫 고객 상정: SCEI-HE(교육기관명이 샘플 데이터 전반에 하드코딩). 구버전 잔재 코드에 `admin@acaihe.com`도 남아 있음.

#### 핵심 특징
- 4단계 + 브리지 구조로 "사업 타당성 → 과정 구조 → 과목 → 수업 자료"를 한 흐름으로 연결.
- 모든 AI 생성이 Course Information(과정명, AQF 레벨, 전달 방식, 분야, 학비)을 문맥으로 읽는다는 설계("Every AI generation across all four phases reads this form for context").
- 벤치마크 기관 선택이 Phase 2 진입 필수 조건(최소 3곳, 화면 문구). 기관 세트를 바꾸면 관련 섹션에 "outdated !" 표시가 붙고 재생성 요구.
- 인가 매핑을 프레임워크별 매트릭스(표준 × 과목)로 여러 개 동시에 관리 + Cross-framework summary.
- 제안서 문서에 문장 단위 앵커 댓글 + 선택 구간 AI 재작성 + AI 제안 추가문 Accept/Edit/Discard.
- 사람 검토 상태 표시: CLO/평가 "Approved/Draft" 토글, "Applied to document. Marked as needs review." 토스트.

#### 주요 기능
- Course Setup
  - Course Information: 과정명, AQF 레벨(Certificate IV~Masters by Research), CRICOS 코드, 기간(주), 전달 방식, 국내/유학생 학비, 비수업료, 총비용 자동계산, ASCED 분야(대/세부), Work Component 시간 자동계산. "Autofill with AI" 버튼.
  - Course Admission: 국내/유학생 탭, HEIMS 입학 근거 7종, 최소 학력, ATAR/가산점(지역, EAS), IELTS/PTE/TOEFL/Cambridge 기준, 선수과목, 제출서류, 비자(Subclass 500/590), OSHC, GTE 진술서, 재정 증빙.
- Phase 1 Business Proposal
  - Industry Scan: 공석 수, 중위 연봉, 취업률, 2028 수요 KPI, 수요 동인 3개, 5년 성장 차트, 구인공고 표(SEEK/LinkedIn/Indeed 표기), "84개 스킬 용어 → 8개 역량 그룹으로 군집, Phase 2 GA로 전달".
  - Environmental Scan: 경쟁 기관 4곳 비교표(기간, 연 학비, 정원, 방식, 차별점), 시장 공백, 차별화 전략 3개.
  - Consultation Log: 이해관계자 협의 기록 표(날짜, 기관, 담당자, 유형, 방식, 결과, 증빙 파일). 입력 3가지: 표에 직접, CSV 가져오기(템플릿 다운로드), **메모 붙여넣기 → AI가 행으로 추출**. 행별 "AI Summarise"로 제안서용 공식 문단 작성.
  - Business Proposal: 편집 가능 문서(5개 장), 목차, 문장 하이라이트 댓글, 댓글별 "AI update/Resolve/Decline", 버전, Export .docx, approval rail.
- Phase Bridge: Select Education Provider(검색 → 선택 3~5곳, 수동 추가). 이후 모든 Phase 2 AI 제안의 문맥으로 사용.
- Phase 2 Course Builder
  - Course Overview(목적, 입학요건, 대상 학습자, AQF 디스크립터 정렬표), CLO(Bloom 분포, AQF L9 임계 체크), Graduate Attributes 8개(근거 출처, OT Board 표준 매핑), Unit Configuration 16개 과목(코어/선택, 선수/동시수강 2단계 입력).
  - Accreditation Mapping: 프레임워크 라이브러리 6종(TEQSA HESF 2021, AASW ASWEAS 2024, OTC 2018, AHPRA 등록기준, AITSL, NZQA Programme Approval). 템플릿 업로드 또는 선택 → 매트릭스, 셀에 증거 코드 입력, 진행률, 복제/이름변경/내보내기, Cross-framework 커버리지 요약.
  - Benchmarking Report: 과목 수, 학점, CLO 수, GA 정렬, 평가 유형, 실습 시간, 전달 방식, 연 학비를 선택 기관과 비교 + 항목별 분석 문구.
- Phase 3 Unit Builder: Unit Overviews, ULO(Bloom 동사, CLO 참조 수), Unit Content(주제 체크리스트), Weekly Teaching Schedule(12주, 2단계 입력, PDF 다운로드 버튼), Assessments(과목당 3~4개, 가중치 합 100% 검증, ULO/CLO 매핑, Approved/Draft).
- Phase 4 Teaching & Delivery: Assessment Tasks & Rubrics(HD~F 5단계 기준표, Phase 3에서 확정 안 된 과제는 잠김), Marker Guide(모범 HD 답안, 흔한 오류, 모더레이션 절차), Study Guide(주차별 읽기, 자가점검 질문, 핵심 용어), Lecture Decks(주차별 슬라이드 개요 → .pptx 생성, Canva 편집 안내).
- 전역: 플로팅 "Ask Formee" 패널(섹션별 빠른 실행 칩 3~4개 + 자유 프롬프트, Apply/Regenerate/Copy), 상단 검색, Export 버튼, 토스트.

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (대학 학비 샘플만)
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 공통 요금제 Basic / Standard / Premium(12/07 출시 임시가), 연간 20% 할인, 14일 무료 체험, Education bundle(25% 할인)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Course Design** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **Education bundle (이 제품 포함)** | Basic | $87 (was $116) | $69 (was $92) | $828 | Save 20% | 4 tools, 25% off |
|  | Standard | $237 (was $316) | $189 (was $252) | $2,268 |  |  |
|  | Premium | $597 (was $796) | $477 (was $636) | $5,724 |  |  |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **없음.** HTML 한 파일 전체 확인. 화면의 A$39,800/yr, $48,500/yr 등은 대학 학비 샘플 데이터
- 가격: **원본에 없음.** 허브 data.js의 course-design에도 전용 `prices`가 없어 공용 PRICING.tiers(CEO pricing.json, "illustrative starter prices, NOT final")를 씀.
- 화면 숫자는 전부 하드코딩된 샘플(성과 수치 아님): 공석 1,247 (+18.4% YoY), 중위 연봉 $92,400, 취업률 94%, 2028 수요 +2,300, 지방 공고 38%, 공석 기간 94일, 스킬 84개 → 8그룹, 학비 A$39,800 vs 섹터 중위 A$42,300, 실습 1,000시간, 지도 비율 1:8 vs 1:14, Formee validation score 74%, 제출 목표 2026-06-30.
- 규칙성 숫자: 벤치마크 기관 3~5곳(최소 3), 과목당 평가 3~4개 + 가중치 합 100%, 12주 수업, 루브릭 5단계(HD/D/C/P/F), AI 패널 표기 "claude-sonnet-4 · 1500 tok".
- 강한 소구점(구조로 뒷받침되는 것): 사업 제안서부터 수업 자료까지 하나의 흐름, 과정 프로필을 모든 AI 초안의 문맥으로 사용, 다중 인가 프레임워크 매트릭스, 회의 메모 → 협의 기록 자동 추출, 문장 단위 검토 댓글.

#### 규정/컴플라이언스 주장
- 코드에 나오는 것: TEQSA / HESF 2021, AQF(레벨 디스크립터 정렬표), NZQA, OTC Standards 2018, OT Board 역량기준 2018, AASW ASWEAS 2024, AHPRA 등록기준, AITSL, CRICOS, HEIMS, ASCED, ESOS Act("Compliant with ESOS Act obligation" 체크박스 라벨), OSHC, GTE, Subclass 500/590/485.
- 모두 "양식/표준 목록/매핑 지원" 수준. 인가 통과 보증 문구는 없으나, 아래 표현은 보증처럼 읽힘:
  - 대시보드 샘플: "NZQA-approved. All four phases complete and accreditation submitted." (가상 과정)
  - 제안서 샘플 본문: "mapping integrity is verified by Formee at every save" (코드에 그런 검증 없음)
  - Accreditation Report(현재 숨김): "following TEQSA / O..." 형식 준수 서술, "Formee validation score".
- 표준 내용 자체의 정확성 미검증: 프레임워크별 표준 라벨은 요약 한 줄씩이고 원문 대조 흔적 없음. 샘플 리뷰어 댓글이 스스로 "OT Council's revised 2024 criteria를 참조하라, 2018만 쓰지 말라"고 지적함(라이브러리는 2018 기준).
- GTE(Genuine Temporary Entrant)는 호주에서 Genuine Student 요건으로 바뀐 것으로 알고 있음: 최신 규정 반영 여부 확인 필요.
- 개인정보, AI 데이터 처리 위치, 학생 데이터 관련 언급 0건.

#### 코드 실제 상태
- 판정: **프론트엔드 단일 HTML 프로토타입. 백엔드, 저장소, 인증, 외부 연동 없음.** 진짜로 동작하는 것은 AI 호출 3곳(Claude 아티팩트 런타임 안에서만)과 일부 로컬 상태뿐.
- 실제 동작(조건부)
  - `window.claude.complete` 호출 3곳: (1) Ask Formee 패널 생성, (2) Consultation Log 행별 AI Summarise, (3) 메모 붙여넣기 → JSON 행 추출. 이 함수는 Claude.ai 아티팩트 환경에만 있으므로 **파일을 브라우저에서 그냥 열면 "Generation failed"**. 모델 표기 "claude-sonnet-4"는 정적 문자열.
  - CSV 템플릿 다운로드(Blob)만 실제 파일 생성. CSV 업로드 파싱 여부는 화면 흐름 위주.
  - 벤치마크 기관 선택 세트와 outdated 표시만 localStorage(`formee_providers`, `formee_outdated`)에 저장. 나머지 입력은 새로고침 시 사라짐.
  - 표 편집, 가중치 합계, Bloom 분포, 매트릭스 진행률 계산 등은 로컬 상태로 동작.
- 목업(가짜)
  - Industry Scan / Environmental Scan: "pulling live job-market data from SEEK, LinkedIn and Indeed" 진행바는 setInterval 랜덤 애니메이션. 결과는 하드코딩. 외부 API 호출 0.
  - Provider 검색: setTimeout 후 `SAMPLE_PROVIDERS_BY_COURSE` 정적 목록(USyd, Monash, La Trobe, JCU, UQ, Deakin, CQU, Flinders, Otago, King's College London)을 검색어로 재정렬만 함.
  - Benchmarking "Generate report": 1.1초 setTimeout 후 정적 표.
  - Course Information "Autofill with AI": 0.9초 후 고정값(MOT-2026, CRICOS 0101892M 등) 채움. AQF "Validate"/"Expand"/"Regenerate"는 2초 스피너만.
  - 인가 템플릿 업로드: 파일명만 읽고 "Detected Standard 1~5 / Extracted from upload." 자리표시 5행 생성. 매트릭스 초기 셀은 `seedCells`로 밀도 기반 자동 채움(근거 없는 샘플).
  - Lecture Decks: `http://localhost:3000/generate-pptx`로 POST 후 실패해도 "If server not available, simulate success". 다운로드 버튼은 Canva 새 창만 엶. 출력 경로 `/mnt/user-data/outputs/...`는 Claude 샌드박스 경로.
  - Export .docx / Download PDF / Export all 버튼: 대부분 onClick 없음(무동작).
  - AI 패널 "Apply to document": 문서를 바꾸지 않고 토스트만 표시.
  - 승인: approval rail은 정적 배열(Dr Patel 2 May 등). **승인/반려 버튼이나 단계 전환 로직 없음.** 사이드바 잠금은 과정 데이터의 고정값 `activePhase`로만 결정되고, 하단 "Save & Next"는 잠금과 무관하게 다음 섹션으로 이동.
- 빠진/죽은 코드
  - `UnitOutlines`, `AccreditationReport` 컴포넌트는 남아 있지만 라우팅에서 "removed" 주석 처리. 사이드바에도 없음.
  - Timetable은 AI 칩 설정에만 있고 화면 없음. `NewCourseWizard`(Strategic Context, Financial Analysis 단계가 있던 구버전 마법사, "AI Support" 챗)도 미사용.
  - 섹션 번호 오류: Weekly Teaching Schedule와 Assessments가 둘 다 "Phase 3 · Unit Builder · 4".
- 기술: React 18 development 빌드 + 브라우저 Babel 변환(운영용 아님), 외부 CDN 의존.

#### 근거 없거나 문서끼리 안 맞는 부분
- 허브 data.js vs 원본
  - highlight "Each phase opens only when the last one is approved" / journey gate "Approved, so ... opens": 원본은 승인 단계를 **보여주기만** 하고 실제 게이트 로직 없음. 설계 의도로는 맞지만 기능처럼 쓰면 과장.
  - journey 마지막 gate "Accreditation package ready to submit": 원본 V3_17에서 Accreditation Report 화면이 **제거됨**.
  - FAQ "Unit outlines export as Word documents": Unit Outlines 화면 **제거됨**, .docx 버튼은 무동작. "Phase 4 produces ... lecture decks": .pptx 생성은 로컬 서버 전제 + 성공 가장.
  - feature "Skills found in live job ads", FAQ "Industry scans draw on job ads and workforce reports": 원본은 정적 샘플. SEEK/LinkedIn/Indeed 연동 코드 없음.
  - highlight "Mapped to accreditation ... with gaps flagged": 원본은 셀 채움률과 단위별 커버리지 %만 있고 명시적 "gap" 플래그 없음(허브 edCourse 장면의 "Gap" 셀은 허브가 만든 표현). Environmental Scan의 "Identified gap"은 시장 공백이라 다른 의미.
  - "Upload your own accreditation template": 원본은 파일명만 받고 표준은 자리표시 5행.
  - "The sector median on every measure": 원본 표는 일부 항목(과목 수, 학점, 학비)만 중위값 언급.
  - AI 예시 답변(data.js `ai.a`)에 고객 기관명 "SCEI-HE"와 "accredited by the Occupational Therapy Council" 문장이 그대로 들어감. 고객명 노출 + 인가 사실처럼 읽힘.
  - extra(handoff) 표의 Quality and accreditation 행 "before the package is submitted": 패키지 화면 제거와 동일 문제.
- 허브 내부 불일치: `hub.js` 16줄 구 문구 "Plan units, lessons and assessments with AI that follows your curriculum." 가 data.js 최신 desc와 다름("lessons" 개념은 원본에 없음, 단위는 course/unit/week).
- 원본 내부 불일치
  - 대시보드 "How Formee works" 카드가 Timetable, MOU templates, accreditation report package, "full unit outlines exportable as .docx", "benchmarking against five comparable programs"를 약속하지만 앞 3개는 화면 없음, 벤치마크는 3~5곳.
  - AI 칩 문구 "Draft 6 CLOs"/"Configure 10 units across 4 semesters" vs 화면 데이터 CLO 5~6개, 과목 16개.
  - 인가 프레임워크 OTC 2018 기준 vs 샘플 댓글이 2024 개정 기준 요구.
- 실존 기관 데이터: 경쟁 대학명, 학비, 정원, 차별점이 실제 기관 이름으로 하드코딩. 출처 표기 없음.

#### 업종
- Education. 세부: 호주/뉴질랜드 고등교육(HE, AQF 7~9) 중심, VET(Diploma, Certificate IV) 일부 포함. 보건/복지 전문직 과정(OT, 간호, 사회복지, 상담) 인가에 특히 맞춰져 있음.
- K-12 학교용 아님(허브 2026-11-30 archived 문구 "for schools, colleges"는 원본과 안 맞아서 바뀐 것이 맞음).

#### 겹침
- **LMS: 중간.** LMS의 unit_draft(개요 → 13주 초안), assessment_generate(과제 + 루브릭 + 가이드), ULO 표가 Course Design의 Phase 3~4와 겹침. 단 주차 수가 다름(LMS 13주, Course Design 12주). LMS 카탈로그에 있지만 안 쓰이는 `skills_graph`, `draft_ulo`가 Course Design의 GA/ULO 기능과 같은 개념. 역할 분리 제안: Course Design = 과정 개발과 인가 준비(개설 전), LMS = 개설 후 운영.
- **Grading(Marking & Grading): 작음~중간.** 루브릭(HD~F)과 Marker Guide(모범 답안, 모더레이션)는 채점 준비물. 실제 채점은 없음.
- **SMS: 작음.** Course Information/Admission 필드(CRICOS, HEIMS 입학 근거, 학비, ASCED)는 SMS의 과정 마스터 데이터와 같은 항목. 연동 설계 없음.
- 같은 기관(SCEI-HE)을 전제로 한 점은 LMS/SMS/Watchdog과 공통.

#### 사이트 배치안
##### Tool row (Education 업종 페이지)
- name: Course Design
- chip: Course Design
- summary: From business case to accreditation-ready course.
- desc: AI drafts each part of a new course, from the business case to unit outlines and teaching materials, and your team reviews every section.
- highlights
  - [Four phases in one flow, "Business case, course structure, units, then teaching materials, each built on the last.", layers]
  - [Mapped to your standards, "Map outcomes and assessments against each framework your course must meet.", list-checks]
  - [Reviewed by your people, "Comments sit on the exact sentence, and drafts wait for a person to approve.", circle-check]

##### Tool page
- hero desc: Course Design walks a new course from the business case to teaching materials. It reads your course profile, drafts each section with AI, and keeps comments and sign-off with the people responsible.
- journey: phases (현재 data.js 구조 유지). gate 문구만 수정 제안
  - "Ready for director review" / "Ready for unit design" / "Ready for teaching" / 마지막 gate: "Materials ready for review" (Accreditation package 삭제)
- features (현재 4개 유지, 문구 수정)
  1. Industry and market scans · "See which skills employers ask for and how similar programs compare, then carry those skills into your graduate attributes." · points: Skills grouped into attribute themes · Comparable providers, fees and market gaps · Attributes carried into the Course Builder ("live job ads" 삭제)
  2. A business proposal for the board · 현재 문구 유지 ("Meeting notes turned into consultation log entries"는 원본 기능과 일치)
  3. Accreditation mapping · "Map the course against each framework it must meet, unit by unit, and see coverage before you submit." · points: Standards from bodies such as TEQSA, OTC and AASW · Several frameworks side by side · Evidence codes in each cell ("Upload your own template"은 CEO 확인 후)
  4. Benchmarking · "Compare the course with three to five similar programs you choose, with a short note on each measure." · points: Credit points, outcomes, placement hours and fees · Your points of difference called out
- ai: type ask 유지. 예시 답변에서 기관명 제거 제안
  - q: "Rewrite the selected passage at AQF Level 9 depth."
  - a: "This two-year, AQF Level 9 coursework program prepares graduates for registration as occupational therapists, with placements built into both years."
  - side 카드 3개 현재 유지.
- extra(handoff): Quality and accreditation 행 "The evidence, before the course is submitted for approval."로 수정.
- FAQ 수정안
  - Q: Does AI design the course? A: No. AI drafts each section, and the course director and academic board review it before the next phase.
  - Q: Where does the market data come from? A: Scans summarise job ads, workforce reports and comparable programs for your review. You can edit every figure.
  - Q: Can we export the documents? A: Sections can be exported for review and submission. (형식 명시는 export 구현 확정 후)
  - Q: What do we need to start? A: 현재 문구 유지.
- hub.js 16줄 구 desc 교체 또는 삭제 제안.
- 빼야 할 주장: "live job ads", "Accreditation package ready to submit", "Unit outlines export as Word", "gaps flagged"(구현 전), "verified by Formee", validation score 74%, SCEI-HE 및 실존 대학명/학비, "NZQA-approved"/"accreditation submitted" 류 샘플, TEQSA/OTC 인가 보장, 모델명(claude-sonnet-4), Canva 연동처럼 읽히는 표현, Timetable/MOU 템플릿.
- 아이콘: 현재 site.js `pencil-ruler` 유지. 추가 필요 없음.

#### CEO에게 확인할 것
- V3_17이 최신본인지, 이 파일의 개발 출처(Claude 아티팩트로 만든 기획 시안인지, 개발팀 스펙인지).
- 단계 승인 게이트(Director → Academic Board → TEQSA)를 실제 제품 기능으로 만들 계획인지. 허브는 이미 "approval로 다음 단계가 열린다"고 말하고 있음.
- Accreditation Report와 Unit Outlines를 V3_17에서 뺀 이유와 재도입 여부. 허브 journey/FAQ가 둘 다 약속 중.
- 시장/구인 데이터의 실제 출처 계획(SEEK, LinkedIn, Indeed는 API 제약 큼).
- 인가 템플릿 업로드 → 표준 자동 인식이 계획된 기능인지.
- SCEI-HE 이름과 실존 경쟁 대학 데이터 노출 허용 여부.
- LMS의 unit_draft/assessment_generate와 같은 엔진인지, 별도 제품인지. Education bundle 안 역할 구분.
- 가격 모델(과정당, 기관당, 좌석당).
- 대상 시장: 호주 HE만인지, VET(ASQA)와 NZ까지인지.

#### 가장 큰 리스크
- 허브가 "승인 게이트, 실시간 구인 데이터, 인가 패키지, Word 내보내기"를 기능처럼 말하지만 원본은 AI 호출 3곳(Claude 런타임 전용)을 빼면 전부 하드코딩 목업이고, 그중 인가 패키지와 Unit Outlines는 최신본에서 아예 빠져 있음.

### 2-10. Crew OS (CrewOS Build)

#### 읽은 파일
- 경로: `Others/CrewOS Build/` (원본에서 읽기만 함, 실행, 설치, 빌드, 테스트 안 함)
- CrewOS_Proposal.docx (2026-11-22 저장본, 46p 분량, textutil로 텍스트 변환해 전부 읽음). 제목 "AI Workforce Platform: Proposal for the AI Team", 작성 Zubair (Azeezur Rahaman), 2026년 11월, "Internal: Formee AI Team".
- CrewOS_Proposal.pdf (2026-11-19 저장본, 46p): 12/04에 macOS PDFKit으로 본문 추출해 다시 읽음. docx와 단어 7,704개 중 99.5% 같고, 다른 곳은 목차 순서뿐. 내용 차이 없음 (그래서 위 docx 기준 정리 그대로 유효). PDF에도 Crew OS 자체 가격 없음
- 코드 zip 7개를 각각 따로 풀어서 읽음: crewos_full(72 files), crewos_part1(13), part2(13), part3(8), part4(18), part5(16), part6(19)
  - **crewos_full = part1~6을 순서대로 덮어쓴 결과와 완전히 같음** (diff -rq 차이 없음). README 설명대로 각 part zip은 "그 단계에서 추가·변경된 파일"만 담고 있음. part3와 part4의 templates.json은 다름(part4에서 CEO 역할에 "Issue daily priorities", "Send the daily summary" 추가).
  - part1~5의 README는 진행 중 스냅샷(34줄)이고 part6/full의 README(100줄)가 최종본. part1 README에 "Parts 1-1 of 6" 오타.
- 정독: README.md(최종), .env.example, pyproject.toml, Dockerfile, scripts/demo.sh, gateway/client.py, gateway/mock.py(앞부분), designer/detect.py, escalation.py, operations/policy.py, operations/killswitch.py, tools/connectors.py, training/evaluation.py, training/studio.py, training/skill_packs.py, training/sources.py, admin/audit.py, admin/users.py, reporting/kpis.py, web/app.py, roles/library.py(일부), industries/templates.json(구조, 20개 역할 목록, provenance), data/samples, tests/test_e2e.py
- 테스트: tests/*.py 전부 `def test_` 개수 셈
- 규모: 파이썬 약 3,160줄 + 테스트 약 830줄 + 업종 템플릿 JSON 3,482줄
- 허브 비교: `Formee hub (Yejin)/data.js`의 `crew-os` 항목 전체, HR bundle

#### 무엇인지
- **AI 직원 팀(AI workforce)을 만들어 주는 플랫폼.** 사업주가 회사를 평범한 말로 설명하면(open prompt), CrewOS가 업종을 알아내고, 조직도를 만들고, AI 에이전트 역할(CEO agent, CFO, Accountant, HR Manager, People & Culture, IT Manager / Programmer, Operations Manager, Admin Manager, Receptionist, Lecturer, Dentist clinical assistant 등)을 만들고, 회사 SOP로 훈련시킨 뒤, 매일 반복 업무를 자동으로 돌리게 함. 사람에게는 예외(exceptions)만 올라옴.
- 각 에이전트 = 역할 카드(직함, 목적, 보고 라인, 근무 시간, KPI) + 책임(트리거, 입력, 출력, 완료 정의, 에스컬레이션 규칙) + 지식(SOP, 승인된 공개 자료) + 도구 권한(읽기/쓰기) + 모델 프로필 + 자율 수준 + 메모리.
- 자율 수준 3단계: Suggest only(초안만, 사람이 승인) → Act and report(실행 후 보고) → Full auto(저위험 루틴만). 처음엔 전부 Suggest only, 평가와 샌드박스를 통과해야 한 단계씩 승급.
- 기술 방향: 상용 AI API(OpenAI, Anthropic, Google) 안 쓰고, 오픈웨이트 모델(Qwen, DeepSeek, GLM, gpt-oss, Gemma)을 자체 서버의 **Colibri 게이트웨이**로 돌림 = "no paid tokens". 제안서 스스로 "토큰 요금이 없을 뿐 GPU, 서버, 운영비는 든다"고 정직하게 적음.
- 위치: 제안서 표현으로 "BlueGen AI 다음 AI 프로젝트". BlueGen과 같은 Colibri 스택, 같은 프로젝트 구조를 따름. BlueGen 첫 릴리스 이후 착수 예정(Phase 0).
- 용어 설명
  - Colibri: GitHub의 오픈소스 추론 엔진(github.com/JustVugg/colibri, Apache 2.0)으로 추정. 큰 MoE 모델을 자체 하드웨어에서 돌리고 OpenAI 호환 API를 제공. 제안서도 "이게 팀이 고른 Colibri라고 가정함, 확인 바람"이라고 적음.
  - LiteLLM: 여러 모델 앞에 두는 라우터. 에이전트별 예산, 모델 선택, 장애 시 다른 인스턴스로 전환.
  - CrewAI / LangGraph: 여러 에이전트를 협업시키는 오픈소스 프레임워크(MIT). 제안서 권장, **코드에는 미적용**.
  - RACI: 누가 실행, 책임, 협의, 통보하는지 정리한 책임 매트릭스.
  - Exceptions queue: 에이전트가 혼자 처리하면 안 되는 건(금액 초과, 안전 사고, 불확실, 화난 고객)이 쌓이는 사람용 승인함.
  - Kill switch: 에이전트 하나, 책임 하나, 또는 전체 팀을 일시정지.

#### 누구를 위한 것인지
- 반복 백오피스 업무(로스터, 문의, 인보이스, 보고, 후속 연락)가 많은 중소 조직: 어린이집, 요양원, 병원/의원, 리테일, 칼리지 등 (제안서 2장)
- 구매자/사용자: 사업주(owner), 승인자(approver), 운영자(operator), 조회자(viewer). 코드 admin/users.py의 4개 권한 그대로.
- 파일럿 후보: 어린이집, 요양원, 리테일 (제안서가 "BlueGen AI를 통해 이미 업종 지식이 있다"고 근거를 댐). 샘플 회사는 전부 가상(Sunny Days Early Learning, Harbourview Aged Care, FreshMart Tarneit 등).
- 외부 판매용인지 사내용인지: 제안서는 "client", "workspaces renewing month on month", "billing"을 말하므로 **외부 판매 SaaS 전제**. 단 문서 자체는 내부 제안서.

#### 핵심 특징
- 설명 한 번으로 조직도까지: 10단계 파이프라인(프롬프트 → 업종 감지 → 조직 설계 → 역할 생성 → 책임 매핑(RACI, 빈칸·중복 표시) → 도구 권한 → 훈련 → 샌드박스 → 단계적 배포 → 모니터링)
- 사람이 끝까지 쥐는 구조: Suggest only에서 시작, 한 단계씩 승급, Full auto는 저위험만, "항상 사람" 카테고리(안전 사고, 임상·법률 판단, 채용·해고, 한도 초과 결제, 회사를 공개적으로 약속하는 일)는 설정과 무관하게 사람에게
- 업종 템플릿 20개 + 역할 라이브러리 22개 + 업종 간 공통 패턴 6개(비율 로스터링, 자격증 만료 추적, 예약 리마인더·대기자 채우기, 3-way 인보이스 매칭, 리드 육성, 사고 보고)
- 윤리적 공개 학습: 승인된 출처만, robots.txt 존중, 로그인/유료벽 자료 제외, 개인정보 수집 금지, 출처 로그, 검토 대기열
- 상용 모델 API 차단: 코드가 OpenAI, Anthropic, Google, Mistral, OpenRouter, Cohere 주소를 아예 거부

#### 주요 기능
- Workforce Designer: 업종 감지(신뢰도, 하위 유형 예: long day care vs OSHC, 복합 업종 결합), 조직도 초안, 역할 카드, 커스텀 역할 생성
- Role and Industry Library: 22개 역할(제안서 18개 + Quality Officer, Recruiter, Payroll, Grants Officer), 20개 업종 템플릿(역할, 용어집, 문서 유형, KPI, 연동 시스템, 일일 스케줄, 핸드오프 체인, 항상-에스컬레이션 규칙, 대표 예외)
- Training Studio: SOP 업로드(.txt/.md/.csv/.docx)와 키워드 검색, 승인된 공개 출처 + 검토 대기열, 작업 예시(10~30개, 사람의 수정이 새 예시가 됨), 역할 평가(90/100 통과, SOP 변경 시 재평가 표시), 가상 1주 샌드박스(일부러 장애 주입), 승급
- Operations: 스케줄(예: 06:00 로스터 확인, 17:30 일일 요약), 이벤트 트리거(새 문의, 입금, 재고 부족 등), 에이전트 간 핸드오프 체인, 공유 작업 보드(중복 방지), 정책(금액, 위험, 불확실성, 감정), 예외 대기열(승인, 거절, 답장, 재배정, 시간 초과 시 재전송 후 백업 승인자, 무응답 고위험 건은 절대 실행 안 함), 킬 스위치
- Reporting / Admin: 플랫폼·에이전트별 KPI, 검토 샘플링, CEO agent 일일 요약, 사용자 권한, 조직도 재배치(순환 검사), 해시 체인 감사 로그(seal/verify), 읽기 전용 콘솔
- 제안서의 화면(목업): Create Agent 마법사, 역할 배정·조직도, 업종 설정, 에이전트 훈련, 운영 대시보드 5개 + 업종별 워크스페이스 20개. **코드에는 UI 없음**(아래 참고)
- Part 1~6은 **개발 단계**이지 제품 모듈 아님. 로드맵 Phase 0~6도 일정 단계(Foundations 4-6주, Designer 6주, Training 6주, Console 4주, Pilots 8주, Scale)

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (경쟁사 crewos.ai US$49/월만)
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 공통 요금제 Basic / Standard / Premium(12/07 출시 임시가), 연간 20% 할인, 14일 무료 체험, HR bundle(25% 할인)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Crew OS** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **HR bundle (이 제품 포함)** | Basic | $43.50 (was $58) | $34.50 (was $46) | $414 | Save 20% | 2 tools, 25% off |
|  | Standard | $118.50 (was $158) | $94.50 (was $126) | $1,134 |  |  |
|  | Premium | $298.50 (was $398) | $238.50 (was $318) | $2,862 |  |  |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **없음.** 제안서 PDF·docx, 코드 part1~6, full 모두 확인. 유일한 금액은 경쟁사 crewos.ai의 US$49/Slack 워크스페이스/월과 업종 예시 속 예외 금액($15/user 등)
- 제안서 목표 KPI(전부 목표치, 실측 아님): 훈련 후 작업의 90% 이상 사람 없이 완료, 검토 샘플 정확도 95% 이상, 예외 응답 중앙값 15분 미만(업무 시간), 프롬프트에서 라이브까지 1일 미만(연동 완료 후), 1,000건당 비용은 하드웨어로 측정 예정
- README "Behaviour notes"(모의 모델 + 가상 데이터 결과): 어린이집·요양·리테일 샘플이 7/7 에이전트 90점 이상, 샌드박스 34/34 통과. 가상 1주에 어린이집 자율 완료율 94-100%. 20개 업종 3일 시뮬레이션에서 17개가 90% 이상(의료, 농업, 채용은 80%)
- 기본 설정 숫자: 결제 한도 $500(워크스페이스 단위), 승인 시간 초과 60분, 평가 통과 90점, 신뢰도 0.7 미만이면 에스컬레이션
- **CrewOS 자체 가격 정보 없음.** 제안서의 유일한 가격은 이름 충돌 조사 중 경쟁사 crewos.ai가 "Slack 워크스페이스당 월 US$49(early access)"라는 내용뿐.
- 비용 관련 주장: "no paid tokens"는 상용 API 토큰 비용이 없다는 뜻일 뿐이며, GPU 서버, 스토리지, 전기, 대역폭, 엔지니어 시간은 든다고 제안서 8.1이 명시

#### 규정/컴플라이언스 주장
- 인증(ISO, SOC 2 등)이나 법 준수(Privacy Act 등) 주장 **없음**. 개인정보 관련 단어는 "개인정보를 수집하지 않는다", "파일럿은 동의받은(consented) 워크스페이스로"뿐.
- 모델 라이선스: 상업용으로 Apache 2.0, MIT 모델을 기본값으로. Qwen3.8-Flash-Next(Qwen Community License)는 "AI Work Assistant" 사업에 별도 라이선스가 필요해 CrewOS에 해당할 가능성이 높다고 스스로 경고. GLM-5.3, Kimi는 법률 검토 전까지 보류.
- 플랫폼 라이선스: Dify, n8n, Open WebUI는 멀티테넌트 호스팅·재판매·리브랜딩 제한으로 코어에 쓰지 말 것, Flowise(아카이브), AutoGen(유지보수 모드) 회피
- 공개 학습: robots.txt, 사이트 이용약관, 유료벽 존중. 코드는 robots.txt를 운영자가 붙여넣은 텍스트로만 판정(직접 다운로드 안 함)
- 업종 내 규정성 업무 언급: 어린이집 CCS(Child Care Subsidy) 정산 준비, 교사 대 아동 비율, 요양원 RN(정규 간호사) 배치, 세무 신고 "registered tax agent sign-off", 치과 임상 결정은 등록 치과의사, HR 스킬팩에 "award interpretation"(호주 근로 기준 해석). 전부 "준비, 초안, 사람에게 올림" 수준으로 표현되어 있어 준수 주장은 아님. 단 HR의 award 해석은 법적 판단에 가까워 조심 필요.
- 상표: "CrewOS" 이름이 crewos.ai, crewos.com.hk(같은 카테고리)와 충돌. 제안서가 직접 "공개 출시 전 상표 검색(호주, 말레이시아, 미국, 영국, 캐나다, 인도), 그때까지 내부명으로만"을 권고. README도 같은 결정을 "Open decisions 5"로 남김.

#### 코드 실제 상태
- 스택: Python 3.11+, 런타임 의존성 pydantic 하나. SQLite(워크스페이스 격리, 작업 로그는 트리거로 append-only), CLI(`crewos design/simulate/exceptions/pause/report/audit/web`), 표준 라이브러리 HTTP 서버, Dockerfile/compose/Makefile, demo.sh
- 테스트 개수: README "pytest -q runs **58 tests**", part별 10/11/8/9/11/7+2. **세어보니 정확히 일치** (test_part1_core 10, part2_designer 11, part3_industries 8, part4_training 9, part5_operations 11, part6_admin_reporting 7, e2e 2 = 58). conftest가 모든 테스트에서 외부 소켓 연결을 막음. 실행은 안 함(규칙)이라 통과 여부는 README 주장만 있음. @pytest.mark.parametrize 없음(개수가 늘어나지 않음).
- **AI 모델은 한 번도 호출되지 않음.** gateway/mock.py가 정규식·키워드 규칙으로 답을 만드는 결정론적 가짜 모델. HttpTransport(실제 Colibri용)는 있지만 "not exercised". Colibri, LiteLLM 설치·벤치마크 0.
- 업종 감지: 키워드 개수 세기(detect.py). 모델 아님. e2e 테스트는 템플릿의 키워드를 그대로 넣은 프롬프트로 감지를 확인하므로 "20개 업종 모두 정확히 감지"는 순환 검증에 가까움.
- **평가 90/100 통과는 사실상 구조상 보장됨.** 스킬팩은 책임 이름으로 자동 생성한 placeholder 문장이고(skill_packs.py 스스로 "PLACEHOLDER"), 평가 질문은 "How do you handle {책임 이름}?", 정답 기준은 책임 이름의 앞 두 단어 포함 여부, 가짜 모델은 질문과 가장 많이 겹치는 문장을 인용. README도 "placeholder에 대한 평가 점수는 배관이 돈다는 것만 증명"이라고 인정.
- 자율 완료율 90%도 모의 모델 + 템플릿 루틴 위에서 계산된 값. 실제 업무 품질과 무관.
- 도구 연동: 이메일, WhatsApp, 캘린더, 회계, 로스터, CRM, 문서 등 17개 도구 이름이 있으나 **전부 mock**. 모든 행동이 outbox에 `simulated=True`로 기록될 뿐 아무것도 보내거나 예약·결제·게시하지 않음. 최소 권한(읽기/쓰기) 검사는 실제로 동작.
- 오케스트레이션: 순수 파이썬 엔진. CrewAI/LangGraph 미통합(README 명시).
- 지식: 키워드(TF-IDF 비슷한) 검색. 벡터 DB, PDF·Excel 업로드, LoRA 미구현. 제안서는 "PDF, Word, Excel 인덱싱"이라 했으나 코드는 PDF·Excel 미지원.
- 공개 학습: 웹에서 아무것도 가져오지 않음. 운영자가 출처를 손으로 등록, refresh는 "기한 지남" 표시만.
- 콘솔: GET만 되는 읽기 전용 JSON/HTML(`/healthz`, `/api/w/<ws>/kpis|agents|tasks|exceptions|audit|summary`). **인증 없음.** 승인은 CLI로만. 제안서의 25개 UI 목업은 **하나도 구현 안 됨.** SSO, 결제(billing) 없음.
- 감사 로그: SHA-256 해시 체인 + seal/verify, SQLite 트리거로 수정·삭제 차단. 실제로 동작하는 코드.
- KPI: 1,000건당 비용, 고객 유지율은 `None`으로 반환(지어내지 않음). 절약 시간은 고객이 준 "건당 분"으로 추정.
- 업종 템플릿 provenance: 20개 전부 `provenance` 필드 있음. 어린이집·요양·리테일만 스케줄·에스컬레이션이 제안서 심층판 기반, 나머지 17개는 "drafted from proposal s.15 workspace sample; analyst to confirm". 용어·문서·연동은 20개 모두 "drafted; analyst to confirm".
- .env 기본 모델: qwen3-8b-instruct, qwen3.8-27b-instruct, deepseek-v4.1-flash, gemma-4-12b-it(placeholder, Phase 1 벤치마크 전까지).
- 배포: Docker 빌드·실행 안 함(README 명시). 라이브 배포 0, 실제 고객 데이터 0.
- 판정: **코드 일부 동작** (테스트 58개 존재, 개수 정확. 파이프라인 뼈대, 정책, 예외 대기열, 킬 스위치, 감사 로그는 실제 로직. 그러나 AI, 연동, UI, 배포는 전부 없음 또는 가짜). README의 "what is real and what is scaffolded" 표가 매우 정직함. Watchdog와 비슷한 수준으로 정직하게 쓰인 폴더.

#### 근거 없거나 문서끼리 안 맞는 부분
- 허브 `crew-os` 항목과 불일치
  - 가격 Basic $29 / Standard $79 / Premium $199(월): 제안서, README 어디에도 가격 없음. 허브의 "pending Formee confirmation" 표기 범위 안이지만 근거 0. 참고로 경쟁사 crewos.ai는 US$49/월.
  - 조직도 예시 역할 "Compliance", "Room leader": 어린이집 템플릿(Centre Director, CFO, Accountant, HR Manager, Receptionist, Educational Leader, Operations Manager)과 22개 역할 라이브러리 어디에도 없음. 가장 가까운 것은 Educational Leader, Quality Officer.
  - 업종 표 "Aged care: Rostering, Family updates and Accountant": 요양 템플릿에 Accountant 없음(Facility Manager, CFO, Care Coordinator, HR Manager, Receptionist, Admin Manager, People & Culture).
  - 업종 표 "Colleges: Admissions, Timetabling and Accountant": education 템플릿에 Timetabling, Accountant 없음(Principal, CFO, Admissions Officer, Lecturer, Student Support, IT Manager / Programmer, Admin Manager). 또 education은 17개 "초안" 템플릿 중 하나이고, 제안서의 심층 3종은 어린이집, 요양, **리테일**.
  - "Weak areas retrained before go-live": 코드에 재훈련 루프 없음. 평가 실패 시 status "failed"로 끝나고, SOP 추가 시 "evals_stale" 표시만.
  - "Limits per agent, such as payments over $500": 코드와 README는 **워크스페이스 단위** 한도(기본 $500). 에이전트별 아님.
  - "Approve or reject in a tap": 승인 UI 없음, CLI만. 콘솔은 읽기 전용.
  - "Templates for 20 industries": 개수는 맞지만 17개는 분석가 확인 전 초안.
  - 업종 HR 배치 + HR bundle(hr-module + crew-os): Crew OS는 HR 전용이 아니라 업종 횡단 백오피스 AI 팀. HR Manager는 22개 역할 중 하나일 뿐.
  - 이름 "Crew OS"(띄어쓰기)로 공개 페이지 운영 중: 제안서는 상표 검색 전 공개 사용 자제를 권고.
- 제안서 vs 코드
  - 제안서 아키텍처: LiteLLM + CrewAI/LangGraph + 벡터 검색. 코드: 자체 경량 엔진 + 키워드 검색. README가 차이를 스스로 명시(의도된 단계적 차이).
  - 제안서 "uploaded PDFs, Word and Excel files are indexed": 코드는 .txt/.md/.csv/.docx만.
  - 제안서 "more than 18 ready roles": 코드 22개(더 많음, 문제 아님).
  - 제안서 기본 모델 조합 "Qwen3.8-27B + gpt-oss-20b + DeepSeek V4.1-Flash 또는 GLM-5.3-Flash": .env는 gpt-oss 대신 qwen3-8b, fallback으로 제안서 표에 없는 gemma-4-12b(제안서는 Gemma 4 31B / 26B-A4B). 사소함.
  - 제안서 목업 G1 "agent preview panel ... token cost": "no paid tokens" 메시지와 어긋날 수 있는 표기(자체 서버 비용 환산이면 문제 없음).
  - README "17 of 20 reach 90%": e2e 테스트는 "16개 이상"만 확인. 모순은 아니지만 테스트가 더 느슨함.
- 근거 없는 숫자: 94-100% 자율 완료, 34/34 샌드박스, 7/7 에이전트 90점 이상은 전부 가짜 모델과 placeholder 스킬팩 위의 결과. 마케팅에 쓰면 안 됨.
- 제안서의 오픈웨이트 모델 이름·버전(Qwen3.8, DeepSeek V4.1, GLM-5.3, Gemma 4, MiMo-V2.6 등)과 벤치마크 순위는 2026-11-14 웹 조사 결과로, 제안서 스스로 "빌드 전 재확인" 필요하다고 함.
- Colibri 정체 미확정: 제안서가 "공개 프로젝트를 팀의 Colibri로 가정"했고, 그 프로젝트 문서상 HTTP 게이트웨이는 "a queue, not a batch server"(단일 스트림 최적화)라 에이전트 다수 동시 실행이 검증 안 됨.

#### 업종
- 템플릿 20개: childcare, aged care, retail(이상 3개 심층), healthcare, dental, education, hospitality, construction, real estate, legal, finance and accounting, manufacturing, logistics, agriculture, media, IT and software, recruitment and HR services, property management, government and NGO, automotive
- 결론: **업종 횡단 제품.** 허브의 "HR" 한 칸에 묶는 것보다 "Operations / 모든 업종" 성격. 다만 허브에 그런 카테고리가 없다면 HR 유지 + 어린이집·요양·교육·리테일 페이지에서 cross-link가 현실적. 제안서가 파일럿으로 고른 업종은 어린이집, 요양, 리테일.

#### 겹침
- Watchdog(AI 에이전트 감독): 개념이 가장 많이 겹침. 둘 다 "AI 에이전트의 위험 행동은 사람 승인, 킬 스위치, 해시 체인 감사 로그, 업종 템플릿(Watchdog 33개 / CrewOS 20개)". 차이: CrewOS는 에이전트를 **만들고 돌리는** 쪽, Watchdog는 이미 있는 에이전트를 **감시·정지하는** 쪽. 둘 다 LiteLLM 게이트웨이를 언급. 자연스러운 조합은 "CrewOS가 만든 팀을 Watchdog이 감독". 두 폴더가 서로를 언급하지는 않음(문서 근거 없음).
- BlueGen: 같은 팀, 같은 Colibri/오픈웨이트 스택, 같은 프로젝트 구조, 같은 고객 업종(어린이집, 요양, 리테일, 치과, 칼리지). CrewOS의 Receptionist/Marketing 에이전트의 "문의 응대, 리드 육성"이 BlueGen의 리드 운영과 일부 겹침.
- HR Module(`hr-module`, 같은 HR bundle): HR Module은 사람이 쓰는 HR 시스템, CrewOS의 HR Manager 에이전트는 로스터, 채용 파이프라인, 휴가, 자격증 추적을 "대신 해 주는" AI. 기능 설명이 겹쳐 보일 수 있음. CrewOS 쪽 HR 연동(hr_system 도구)은 mock.
- 업종별 제품: Childcare(로봇)·LMS·SMS·Aged care(AI Human Rights Stack) 등 각 업종 전용 제품과, CrewOS의 업종 템플릿(어린이집 등록·비율, 칼리지 입학·시간표)이 같은 업무를 다른 방식으로 약속. 특히 SMS(문의, 입학, 시간표)와 CrewOS education 템플릿은 거의 같은 업무 목록.
- 이 repo의 `governance-platform` 제품 폴더(CLAUDE.md 목록): 이름만으로는 Watchdog 쪽에 가깝지만, CrewOS의 승인·감사 기능과도 연결될 수 있음(문서 근거 없음).

#### 사이트 배치안
##### Tool row (업종 페이지)
- name: Crew OS (상표 검색 전이면 내부명 유지 여부 확인 필요)
- short-name chip: Crew OS
- summary: An AI team for your daily back-office work. (현재 문구 유지 가능)
- desc: Describe how your business runs, and Crew OS proposes a team of AI roles, trains them on your own procedures and lets them take on routine work step by step, bringing the exceptions to you.
- highlights
  - [A team from one description, "Crew OS turns a description of your business into AI roles with responsibilities and a reporting line.", network]
  - [Trained on your own rules, "Agents learn from your procedures and must pass role checks and a practice week first.", book-open]
  - [You stay in control, "Every agent starts by suggesting. Safety issues and payments above your limit always come to a person.", shield-check]

##### Tool page
- hero desc: Most of the back office is the same work every day. Crew OS designs a team of AI roles for your business, trains them on your procedures, and lets each one take on more only after it proves itself. Anything risky or unclear comes to you.
- journey: orgchart (현재 형식 유지). 단 예시 역할은 템플릿에 있는 이름으로 교체
  - prompt: We run a childcare centre with three rooms, 40 families and a small office team.
  - lead: CEO agent · "Hands out the work and reports to you"
  - roles: Receptionist (Live) · Accountant (Live) · HR Manager (Practice week) · Educational Leader (Training) · Operations Manager (Training)
  - note: Roles from a library of 22 · Templates for 20 industries
- features
  1. Designed from your description · "Crew OS reads how your business works and proposes roles, responsibilities and who reports to whom." · Industry detected from your words · Gaps and overlaps flagged · Edit everything before it goes live · 시각: 프롬프트 카드 → 조직도
  2. Trained on your own rules · "Agents learn from your procedures, documents and worked examples, then prove they are ready." · Role checks with a pass mark of 90 out of 100 · A practice week on sample data, never real customers · Checked again when your procedures change · 시각: 점수 막대 + "Practice week passed" 배지
  3. You set how far each agent goes · "Agents start by suggesting and move up one level at a time." · Suggest only, Act and report, Full auto · Full auto only for low-risk routines · A spending limit for your workspace, such as $500 · 시각: 3단 레벨 스위치
  4. Exceptions come to you · "When an agent is unsure or a task is above its limit, it stops and waits for a person." · Approve, reject, reply or reassign · Backup approver if no one answers · Pause one agent or the whole team · 시각: 예외 카드 + Pause all 버튼
  5. A daily summary and a full record · "A short summary for the owner every evening, and a log of every action that shows if anything was changed." · Share of tasks done without a person · Results for each agent · Tamper-evident activity log · 시각: 요약 카드 + "Log verified" 배지
- ai cards (현재 feed 형식 유지 가능. 숫자는 예시임을 유지)
  - [headset, "Reception", "Answers enquiries and books tours and appointments."]
  - [calculator, "Accounts", "Matches payments and follows up overdue invoices."]
  - [users, "Rosters", "Suggests relief staff when someone calls in sick."]
  - [layers, "A CEO agent", "Hands work between agents and sends you a summary every day."]
- extra (업종 표): 템플릿 역할 이름에 맞춰 교체
  - Childcare · "Receptionist, Accountant, HR Manager and Educational Leader for enquiries, fees, rosters and room ratios." · "Any child-safety incident or ratio breach."
  - Aged care · "Care Coordinator, HR Manager, Receptionist and Admin Manager for handovers, rosters, family calls and resident files." · "Falls, medication issues and every care decision."
  - Retail · "Inventory Manager, Accountant, Customer Service and Marketing for reorders, invoice matching, orders and weekly specials." · "Refunds outside policy and promotions before they go out."
- audience cards
  - [Business owners, "Hand routine work to an AI team and review only what needs you.", 사진: 사업주가 휴대폰으로 일일 요약 확인]
  - [Centre and practice managers, "Rosters, enquiries and invoices handled every day, with anything risky sent to you.", 사진: 어린이집 원장 또는 클리닉 매니저]
  - [Office and admin teams, "Fewer repeat tasks, with a clear record of what each agent did.", 사진: 작은 사무실 팀]
- FAQ
  - Q: Does Crew OS act on its own? A: Only as far as you allow. Every agent starts by suggesting, and moves up one level at a time after it passes its checks. Risky work always comes to a person.
  - Q: What always comes to a person? A: Safety incidents, clinical or legal judgement, hiring and firing, payments above your limit and anything that commits your business publicly.
  - Q: Which businesses is Crew OS for? A: Organisations with routine back-office work. Templates cover 20 industries, starting with childcare, aged care and retail.
  - Q: Where does the AI run? A: Crew OS is designed to run open models on servers managed by Formee, rather than paying a commercial AI service per request.
  - Q: How can I try Crew OS? A: Use Get notified on this page to hear when Crew OS launches, or contact the Formee team to talk through a team for your business.
- 빼야 할 주장: "90% of tasks without a human"을 성과처럼 쓰는 것, 94-100%, 34/34, 7/7 같은 시뮬레이션 숫자, "Weak areas retrained before go-live"(미구현), "Limits per agent"(워크스페이스 단위), "Approve in a tap"(앱·UI 없음), 특정 연동 이름(Xero, Xplor/OWNA, WhatsApp Business 등)을 연결된 것처럼 표기, "no cost" 또는 "free AI"(서버 비용 있음), 템플릿에 없는 역할 이름(Compliance, Room leader, Timetabling), 가격표를 확정가처럼 보이게 하는 것, HR 전용 제품처럼 보이게 하는 문구
- 필요 아이콘: 현재 목록(network, book-open, shield-check, headset, calculator, users, layers, circle-alert, baby, heart-pulse)으로 충분. 리테일 행을 넣으면 "shopping-cart" 또는 "store"(lucide) 추가 필요할 수 있음.

#### CEO에게 확인할 것
- 공개 이름: 상표 검색 결과 전까지 "Crew OS"를 허브에 공개해도 되는지, 백업 이름 후보가 있는지 (crewos.ai가 같은 카테고리로 영업 중)
- 허브 업종: HR에 두는 게 맞는지, HR bundle(hr-module + crew-os)에 넣는 게 맞는지. 업종 횡단(Operations) 성격으로 옮길지
- 가격: 허브의 $29/$79/$199가 근거 있는 숫자인지. 과금 단위(워크스페이스당, 에이전트당, 작업량당)
- 착수 시점: 제안서상 BlueGen 첫 릴리스 이후. 현재 진행 상태와 Jira 계획 유무
- Colibri: 제안서가 가정한 GitHub 공개 프로젝트가 맞는지, 동시 처리 한계는 확인했는지
- Watchdog와의 관계: 같은 팀이 감독 레이어로 붙일 계획인지, 별개 제품인지
- 파일럿 업종과 워크스페이스: 어린이집, 요양, 리테일 확정 여부. 허브 업종 표를 Colleges 대신 Retail로 바꿔도 되는지
- PDF(11/19)와 docx(11/22)는 본문이 같음 (12/04 확인). 최신본 표기는 docx 기준으로 두면 되는지

#### 가장 큰 리스크
- 허브가 "AI 팀이 일상 업무를 대신 처리한다"는 완성 제품처럼 소개하고 가격까지 달았지만, 실제로는 AI 모델 호출 0, 연동 0, UI 0인 뼈대이고 평가 점수와 90% 자율률은 가짜 모델 위의 순환 검증 결과임. 여기에 같은 카테고리의 "CrewOS" 상표 충돌까지 있어, 공개 이름과 숫자를 그대로 쓰면 과장 광고와 이름 분쟁 두 가지 위험이 겹침.

### 2-11. Defence CRM (Defence)

#### 읽은 파일
- 경로: `Others_CRM_261208/Defence/` (12/08 새로 받은 폴더, 파일 39개. 12/08 16:31에 폴더 이름이 `defence` → `Defence`로 바뀜. 읽기만 함. 실행, 설치, 빌드, 테스트 안 함)
- `code/`: `defence-crm.zip`(v1, `code/Archive/`에 같은 파일 md5 일치), `defence-crm-v2.zip`(최종), `Defence CRM v2 - DELIVERY_NOTES.md`, `Defence CRM - Implementation Code.docx`(코드를 Word로 옮긴 8,279줄), `Defence CRM Pricing Benchmark.docx`. 뒤 두 docx는 `docs/`의 같은 이름 파일과 텍스트 같음
- `docs/`: AI Features Concept Document, System Architecture, Stakeholder Deck(pptx), Benchmark 6종(00 Complete, 01 CRM Comparison, 02 AI Features and Automation Gaps, 03 Proposed AI Agents, 04 Multi-Tenancy Website AI Features, Refined v2.0), Data-Entry Administrative Manual, Pricing Benchmark, **v2 Interface Mockups**(HTML 11MB + zip 11.5MB)
- `logos/`: **빈 폴더**(12/07 생성)
- **사본 정리:** `docs/Archive/`의 "- Copy 1·2" 17개는 원본과 텍스트 같음(직접 비교). `System Architecture - Copy 2-scei.admin's iMac (2).docx`는 OneDrive 동기화 충돌로 생긴 **깨진 파일**(zip 구조 없음, 열리지 않음)
- **v1 → v2 관계:** v2가 v1의 파일 98개를 전부 포함하고 확장(v1 98 → v2 193 파일). 최종본 = `defence-crm-v2.zip`
- 정독: v2 README 머리말·구현 표, DELIVERY_NOTES 1·2·9장, `.env.example`, 테스트(parametrize 펼침), Concept 1~2장, Pricing Benchmark 1·6장, Concept·Deck·Architecture의 인증 관련 문장, 규정 이름 언급 횟수, 목업 목록과 en-01 직접 확인
- 규모(v2): 파이썬 132개, React UI(`ui/`), 정책 파일(Rego), 배포 설정(`deploy/`)

#### 무엇인지
- **방산업체, 군 고객, 탄약 공급망을 위한 멀티테넌트 CRM + 규정 관리 + 정비(sustainment) 시스템.** README: "A multi-tenant CRM for defence contractors, armed forces customers and ammunition supply chains. It includes governed AI agents"
- Concept 비전: 수출 통제, 보안 등급(clearance), 절충교역(offset), 사이버 규정, 전투 준비태세, 탄약 안전 같은 "방산 업무의 규칙을 아는 CRM"
- 영업 CRM(계정, 연락처, 기회, 리드) 위에 입찰·계약, **수출 통제(제한 당사자 심사, 수출 분류, 허가)**, 절충교역(offset/ICP), 사이버 증거 수집, **탄약·폭발물 관리(로트, 저장 거리 계산, 리콜, 감시)**, 정비·신뢰성 예측, 오프라인 현장 기술자 앱, AI 에이전트 17개를 묶음
- 이름: 제품 이름이 따로 없음("Defence CRM")
- 용어 설명
  - ITAR / EAR: 미국 무기·이중용도 품목 수출 규정. USML / CCL: 각각의 통제 목록. Wassenaar ML: 다국가 무기 통제 목록
  - 제한 당사자 심사(restricted-party screening): 거래 상대가 제재 명단에 있는지 확인
  - Q-D(quantity-distance): 폭발물 양에 따라 건물·사람과 떨어져야 하는 거리 규칙
  - 보안 등급·국적·프로그램 클레임: 사용자 로그인 토큰에 붙은 정보로, 볼 수 있는 기록을 서버가 거름(need-to-know)
  - 격리 수준 T1~T4: 공유 DB(RLS) / 전용 스키마 / 전용 배포 / 주권(sovereign)·분리망 배포

#### 누구를 위한 것인지
- 방산업체의 수주(capture)·계약·규정 준수·정비 팀, 군 고객 대응 조직, 탄약 공급·저장 담당
- 사용자 역할(목업 기준): capture manager, contracts officer, compliance officer, empowered official, ammunition officer, sustainment engineer, tenant admin, security officer, 현장 기술자
- 시장: **말레이시아 중심으로 보임**(링깃 고정가, 화면 전체 말레이어 번역 689문장, 목업 사용자 보안 등급 "CONTROLLED · MY", 말레이시아 Strategic Trade Act 언급). 규정·목록은 미국·영국·호주·EU도 다룸. 첫 시장을 못박은 문장은 찾지 못함
- 실제 고객 없음. 데모 테넌트 `demo.defcrm.localhost`

#### 핵심 특징
- Need-to-know 우선: 사용자의 보안 등급, 국적, 프로그램, 역할을 **AI가 검색하기 전에** 서버가 확인. 등급 위 기록은 화면에 아예 안 나옴
- "Humans decide, AI prepares": 회사를 구속하거나 통제 정보를 내보내거나 안전에 영향을 주는 일은 지정 승인자 필요. 자율은 A3까지, 되돌릴 수 있는 행동만
- 안전·법 관련 기능은 LOCKED-ON(끌 수 없음), 외부 채널·개인정보 기능은 OPT-IN
- 모든 프롬프트, 출처, 모델, 도구 호출, 결과, 승인을 고객사별 변조 방지 감사 기록에
- 고객사가 데이터·AI 처리 위치를 고름(주권 설계)
- 방산 용어 사용(USML, ECCN, CDRL, DEFCON, ICP, FMC/PMC/NMC, 호환 그룹)

#### 주요 기능
- CRM: 계정, 연락처(WhatsApp 동의 기록), 기회(설명 가능한 수주 확률), 리드
- 입찰·계약: 입찰, 규정 대응표(compliance matrix), 암호화된 계약 조건, 조항 추출·위험 표시, 의무 기한
- 수출 통제: 모든 거래 상대 저장 시 제한 당사자 심사(LOCKED-ON), 수출 분류 도우미(Wassenaar ML1~22, USML I~XXI, CCL 600/500 계열, 이중용도 목록 검색 + 순위), 허가 관리, 라이선스 명단 가져오기 후 재심사
- 절충교역(offset/ICP), 사이버 증거 모음
- 탄약: 로트, 저장 위치별 위험 등급 허가, Q-D 표(49 CFR 177.848 혼적 표, JSP 482·AASTP-1 기본값), 리콜, 이상 징후, 보충
- 정비: 자산, 신뢰성 예측(Crow-AMSAA 고장 강도 + 몬테카를로 가용도), ERP·MRO 연결(CSV, REST, SAP S/4HANA OData)
- 현장: 오프라인 기술자 앱(PIN 로그인, 기기별 서명 번들, 정비 기록 동기화, 문제 해결 도우미)
- 관리: 기능 스위치, 고객 도메인(DNS TXT 자동 확인), 연결, 기기, 감사, 사용량
- AI 에이전트 17개(v2 "all 17 AI agents")

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (사용자당 US$110 / 165 / 225 + Light $30, 최소 10명)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 통화·단위는 문서 그대로. 출처: `Defence CRM Pricing Benchmark` 6장(12/07)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Defence CRM** | Core | - | US$110 / 사용자 | US$1,320 / 사용자 | - | 연간, 최소 정사용자 10명 |
| | Professional | - | US$165 / 사용자 | US$1,980 / 사용자 | | |
| | Enterprise | - | US$225 / 사용자 | US$2,700 / 사용자 | | |
| | Light user | - | US$30 / 사용자 | US$360 / 사용자 | | 읽기·승인·현장 메모 |
| | 말레이시아 | - | RM450 / 680 / 920 | - | | Light RM125 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (`Defence CRM Pricing Benchmark.docx`, Issue 1, 7 Dec 2026, 6장 "Recommended pricing position")
  - 사용자 1명당 월(연간 결제): **Core US$110 (RM 450) / Professional US$165 (RM 680) / Enterprise US$225 (RM 920)**, Light 사용자(읽기·승인·현장 메모) **US$30 (RM 125)**. **최소 정사용자 10명.** 말레이시아 고객은 계약 기간 고정 링깃가
  - Core: CRM, 입찰·대응표, 계약·의무, 검색, 감사, 표준 에이전트 4개 / Professional: + 수출 통제, 절충교역, 사이버 증거, 수주 확률·협상 에이전트 / Enterprise: + 탄약·폭발물, 정비·신뢰성, 연결, 모든 에이전트
  - 추가: 격리 T2(전용 스키마) 월 US$3,000, T3·T4(전용·주권 배포) 견적(최소 월 US$25,000), 현장 기기·AI 사용량 별도, 구축 패키지 US$30,000부터, 표준 지원 포함
  - 환율 USD 1 = RM 4.10(2-20 Logistics 가격 문서가 같은 환율을 "Defence CRM Pricing Benchmark와 같다"고 인용)
  - 코드에는 금액 없음
  - **12/07 출시 임시가(CRM 툴 US$49 / 99 / 199)와 비교:** 단위가 사용자당이고 최소 10명이라 가장 작은 고객도 월 US$1,100 이상. 출시 임시가와 크게 다름
- 참고가(판매 가격 아님): Salesforce Public Sector(사용자당 US$275~500), Microsoft GCC High(US$160.40), Oracle, Appian, Pega, Unanet 등. 문서 주장: 3년 총비용 Salesforce보다 33~67%, Oracle보다 7~36% 저렴(모델 계산)
- 숫자 소구점(Concept "What success looks like", 목표): RFP 공개 후 몇 시간 안에 대응표, 모든 거래 상대·선적·외부 메시지 자동 심사, 감사 증거 묶음 하루 안에, 의심 탄약 로트 보유자 몇 분 안에 파악. 실측 아님
- 코드 숫자(DELIVERY_NOTES): 테이블 41개, RLS 테넌트 테이블 37개, 테스트 164, UI 문자열 689개 말레이어, axe 접근성 감사 55회 위반 0

#### 규정/컴플라이언스 주장
- 문서에 나오는 규정 이름(대문자 단어로 센 횟수): ITAR(82), CMMC(49), EAR(17), DEFCON(15), NIST 800-171(14), DISP(10), IRAP(2), Strategic Trade Act(1, 말레이시아)
- **인증·준수 주장 없음.** Deck·Architecture: "Accreditation path per market", "ISO/IEC 27001 and ISO/IEC 42001 first; national accreditations per market", "Accreditation submissions for specific national schemes (these depend on the target customer)". AI 거버넌스는 NIST AI RMF 1.0을 따르고 ISO/IEC 42001 인증을 받을 수 있게 구조화했다는 표현
- 수출 분류는 "도우미"(순위 제시). 탄약 Q-D 값은 DELIVERY_NOTES 스스로 "labelled as defaults ... must be confirmed against the national tables", "The national regulation and the licensing authority always take precedence"
- 제재 명단: data.trade.gov 접속 불가, 상용 명단 라이선스 없음(DELIVERY_NOTES 9장)
- 접근성: axe 자동 감사만, "screen reader와 키보드 사용자 수동 점검을 인증 전에 권장"

#### 코드 실제 상태
- 스택: Python 3.12 FastAPI, PostgreSQL 16 + pgvector(RLS FORCE), Alembic, **Keycloak 26**(OIDC 로그인), **OPA**(Rego 권한 정책), **Temporal**(워크플로), **Vault**(키), nginx, React + TypeScript(Vite) UI 2개(본 앱, 현장 기술자 앱), Docker Compose, `deploy/`
- **테스트(직접 셈, parametrize 펼침):** v1 80, **v2 164.** DELIVERY_NOTES "PostgreSQL 164 passed", "SQLite 160 passed, 4 skipped"와 일치. UI 단위 테스트 "10 passed"(테스트 파일 3개). 실행 안 함
- **AI:** `.env.example` 기본 공급자 `{"echo": {"kind": "echo", ...}}` = 입력을 돌려주는 가짜. 실제 모델 연결 기록 없음. Architecture는 "common chat and embedding APIs와 호환되는 게이트웨이, 고객사 모델 정책(허용 모델, 리전, 데이터 등급 상한, 예산)"
- **DELIVERY_NOTES 9장 "이 환경에서 못 한 것"(스스로 기록):** Docker 이미지·컴포즈 실행 안 함(모든 구성요소를 네이티브로 실행), Keycloak 실서버 없음(가짜로 시험), OPA 바이너리 없음(다른 Rego 엔진으로 평가), Temporal·Vault 실서버 없음(모의), 공용 DNS·제재 명단 피드·SAP 접속 불가
- 배포·고객: 0
- **판정: 코드 일부 동작** (규모가 크고 테스트 164개 문서와 일치, React UI와 현장 앱, 접근성 감사까지. 그러나 AI는 가짜 공급자, 인증·정책·워크플로·키 관리 서버는 실서버 없이 시험, 제재 명단·SAP 실연결 0, 방산 인증 0, 배포·고객 0)

#### 디자인 시각 자료
- **v2 Interface Mockups:** zip 안 영어 37장 + 말레이어 36장(PNG, 1440×900), 같은 화면을 모은 HTML(11MB). 실제로 만든 UI를 헤드리스 크롬으로 찍은 캡처(DELIVERY_NOTES의 브라우저 테스트)
  - 화면: 로그인(Keycloak 포함), 홈, 계정, 연락처, 기회, 리드, 입찰·계약, 제한 당사자 심사, 수출 분류, 허가, 증거, 정비 자산, 탄약 로트·저장 위치·리콜·이상·보충, AI 에이전트, 승인 대기열, 기능 스위치, 도메인, 연결, 기기, 감사, 사용량, 현장 앱 4화면
  - 직접 본 것(en-01 home): 진남색 왼쪽 메뉴, 연회색 본문, 상단 노란 띠 "UNCLASSIFIED · COMMERCIAL IN CONFIDENCE · records above your clearance are not shown". 숫자 카드 5개(기회 5, 승인 대기 2, 리드 3, 90일 안 만료 허가 0, 열린 리콜 1), "How this CRM uses AI" 설명 3줄. 왼쪽 아래 언어 선택(English), 사용자 역할 목록, "Clearance CONTROLLED · MY". 꾸밈이 적은 업무용 화면
- `logos/` 폴더는 비어 있음. 로고·Figma 링크 없음
- 프론트엔드 코드: React UI, 실행하면 볼 수 있음

#### 근거 없거나 문서끼리 안 맞는 부분
- 폴더 이름 변경(12/08 16:31 `defence` → `Defence`) 직후 사용자 Finder에서 빈 아이콘으로 보였음(동기화 중)
- `logos/` 빈 폴더, 깨진 충돌 사본(`... iMac (2).docx`)이 공유 폴더에 남아 있음
- "all 17 AI agents" 구현 주장이지만 기본 AI 공급자가 echo(가짜). 실제 모델로 시험한 기록 없음
- Keycloak·OPA·Temporal·Vault 같은 핵심 인프라를 실서버 없이 시험(문서 스스로 인정)
- 탄약 저장 거리 기본값은 영국·NATO 문서(JSP 482, AASTP-1)와 미국 규정(49 CFR) 값. 말레이시아 등 실제 국가 기준과 대조 전
- 방산 판매에 필요한 자격(업체 보안 인가, 국가 인증)에 대한 계획은 "시장별 인증 경로"로만 있고 Formee·SCEI가 그 자격을 갖췄는지는 어디에도 없음
- 가격은 사용자당 최소 10명이라 허브 출시 임시가 구조와 맞지 않음

#### 이름
- "Defence CRM". 일반 명칭, 제품 이름 없음. "~Pulse" 체계 아님

#### 브랜딩
- 로고 없음(빈 `logos/` 폴더). 화면은 진남색·회색·노란 등급 띠의 업무용 스타일

#### 업종
- 방산(방산업체, 군 고객, 탄약 공급망)
- 12/08 결정: **Sales and Marketing의 AI CRM 에디션**, 허브 **Security 산업 교차 노출 검토**(인수인계 문서 제안, CEO 확인)

#### 겹침
- **Logistics CRM (2-20):** 같은 날(12/07) 같은 방식의 가격 문서(환율 USD 1 = RM 4.10, 사용자당 3단계 + 최소 10명 + 구축 패키지 US$30,000부터, 격리 수준 유료). 문서 틀이 거의 같음. 통관·위험물(Logistics)과 수출 통제·탄약(Defence)이 일부 겹침
- **Aegis (Iron Man, 허브 Security):** 방산·보안 고객층이 겹칠 수 있음(Aegis는 하드웨어 성격)
- **BigBrother (허브 Security):** 보안 산업, 감시·감사 개념. 기능 겹침은 적음
- **Iceman (Security):** 같은 Security 산업 후보. 기능은 다름
- **Watchdog:** AI 행동 승인·감사·정지 개념이 겹침(Defence는 자체 내장, 더 엄격)
- **다른 12/08 CRM:** 스위치, 승인 대기열, 테넌트 격리 공통 뼈대
- Pulse(우리 제품): 겹침 없음

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing의 AI CRM 에디션. Security 교차 노출 검토. **방산 판매 자격과 규정 문구를 법률 검토하기 전에는 공개 범위를 "문의형(Talk to our team)"으로 제한 권장**
##### Tool row
- name: Defence CRM
- short-name chip: Defence
- summary: A CRM for defence contractors with export control and need-to-know built in.
- desc: Defence CRM brings capture, tenders, contracts, export screening, offsets and sustainment into one system, shows each person only what they are cleared to see, and keeps AI to preparing work for a named approver.
- highlights
  - [Need-to-know first, "Records above a user's clearance or outside their programmes never reach the screen.", shield]
  - [Every party screened, "Accounts and contacts are checked against restricted-party lists when they are saved.", search-check]
  - [People decide, "AI drafts and prepares; a named approver commits.", user-check]

##### Tool page
- hero desc: Defence teams still read solicitations line by line and check every party by hand. Defence CRM keeps tenders, contracts, export screening and sustainment together, filters every record by clearance, and lets AI prepare the paperwork while people make the decisions.
- 섹션 4개
  1. Tenders and contracts · "A compliance matrix from the solicitation, and obligations tracked to the due date." · 시각: 입찰 대응표
  2. Export control · "Restricted-party screening, classification suggestions and licence tracking." · 시각: 심사 결과 카드
  3. Sustainment and field work · "Asset reliability and an offline technician app." · 시각: 현장 앱 화면
  4. Clearance-aware by design · "The server filters every request by clearance, nationality and programme." · 시각: 등급 띠 + 숨겨진 기록 표시
- 탄약 기능은 법률·안전 검토 전 홍보 섹션에서 빼는 것을 권장
- FAQ
  - Q: Is Defence CRM accredited? A: Not yet. Accreditation depends on each market and customer.
  - Q: Can it run in our own environment? A: Dedicated and customer-operated deployments are available by quote.
  - Q: How can I find out more? A: Talk to our team.
- 쓰면 안 되는 주장: "ITAR / EAR / CMMC / DISP compliant", "accredited", 탄약 저장 거리 계산을 규정 준수 도구처럼, "17 AI agents"를 실제 AI로 동작하는 것처럼, "33~67% cheaper than Salesforce"(모델 계산), 제재 명단이 연결된 것처럼, 실제 군·방산 고객이 있는 것처럼
- 필요 아이콘(lucide): shield, search-check, user-check, file-text, wrench

#### CEO에게 확인할 것
- **방산 판매 자격:** Formee·SCEI가 방산 소프트웨어를 팔 자격(업체 보안 인가, 국가 인증)이 있거나 계획이 있는지. 허브에 공개해도 되는지
- 첫 시장: 말레이시아(링깃, 말레이어, "MY" 등급)인지. 미국·영국·호주 규정까지 다루는 범위가 맞는지
- 가격: 사용자당 US$110 / 165 / 225(RM 450 / 680 / 920), 최소 10명을 허브에 쓸지, "문의형"으로 둘지, 12/07 출시 임시가 US$49 / 99 / 199 적용 여부
- 탄약·폭발물 모듈을 공개 범위에 넣을지(안전·법적 책임)
- Logistics CRM과 같은 시리즈로 만든 것인지(가격 문서 틀 동일)
- 공유 폴더 정리: 빈 `logos/`, 깨진 iMac 충돌 사본

#### 가장 큰 리스크
- 방산·수출 통제·탄약 안전처럼 법적 책임이 가장 큰 영역을 다루면서 인증·판매 자격은 없고, AI는 가짜 공급자, 핵심 인프라는 실서버 없이 시험된 상태. 규정 이름(ITAR, CMMC 등)이 화면과 문서에 많이 나와서 허브에 올리면 "준수 제품"으로 읽힐 위험이 매우 큼

### 2-12. EduPulse CRM (CRM_EduPulse)

#### 12/22 업데이트 (Frosted Arc + Nunito 디자인 확정)
- 받은 것 2개(사용자가 대화에 올림, 12/22)
  - `EduPulse_CRM_Phase0-4_Frosted_Arc_Nunito.zip`: 12/04 `with_frontend` 코드에 새 디자인을 입힌 버전. 파일 200개(이전 189개 + Nunito·Geist·Geist Mono 폰트 woff2 8개, OFL 라이선스 2개, `fonts.css`)
  - `EduPulse-CRM-Final-Frosted-Arc-Nunito.html`: 디자인 확정용 HTML 시안 1개(폰트 내장, 외부 요청 없음). 실제 앱이 아니라 화면 위에 "Preview · sample data"라고 표시됨
- **바뀐 것은 디자인뿐.** 백엔드 파이썬 103개·약 11,200줄, 테스트 함수 80개(직접 셈) 그대로. 라우트·메뉴 10개와 화면별 상태(Working / First version / Portals 안내 카드)도 README에 같게 적힘. "Not deployed and not pushed anywhere" 그대로
- 프론트 코드: tsx/ts 약 1,610줄 → 약 1,970줄(`schema.d.ts` 제외), CSS 320줄 → 566줄(`app.css` 469, `tokens.css` 87, `fonts.css` 10). 예전 토큰 이름은 새 값으로 다시 연결해서 컴포넌트는 거의 그대로(README)
- **새 디자인 "Frosted Arc + Nunito (Light Eucalyptus Sage)"**: README에 "approved 22 December 2026"
  - 배경: 연한 유칼립투스 `#F3F8F4` + 은은한 빛 번짐(민트·아쿠아·잎색). 사이드바와 카드는 반투명 유리(흰색 62% + 블러)
  - 글자: 따뜻한 차콜 `#33302C`. 현재 메뉴 숲 초록 `#3F7A5C`, 주요 버튼 `#2E6B4E`. 버튼과 칩은 둥근 알약 모양
  - **색 의미가 바뀜:** 사람 검토 대기·급한 것 = 아쿠아 `#14B8B0`(이전 wattle gold 노랑), EduPulse AI = 전기 파랑 `#3B6CF6`(이전 eucalyptus 초록)
  - 폰트: 제목 Nunito, 본문 Geist, 숫자 Geist Mono. 앱 안에 포함(이전 Atkinson Hyperlegible)
  - 파이프라인 단계 색: 연한 세이지에서 숲 초록까지 6단계(`#C3D9C8` ~ `#2E6B4E`)
  - WCAG 2.2 AA. 데스크톱 1024 이상, 태블릿 768~1023(서랍 메뉴), 폰 767 이하(서랍, 하단 바, 표는 카드로 쌓임) (README)
  - 로고: 앱 왼쪽 위 = 세이지에서 숲 초록으로 가는 그라디언트 둥근 사각 + 반짝임 아이콘 + "EduPulse CRM"(HTML 시안은 "E" 글자). 로고 시안 20장 중 확정안은 여전히 없음
- **HTML 시안 화면**
  - Dashboard: 인사 + KPI 링 5개 + 단계 막대 + 학생 표 + 학생 상세 + AI 카드 + 상담사 업무량 + Held for review 3건
  - Pipeline(6단계 칸반), Students(전체 목록, 필터, 페이지), Applications(보류 배너 + 상태 탭), Enrolments(약정 도넛 + 캠퍼스별 + 주요 일정), Agents(유학원 6곳 카드 + 전환율 막대)
  - Ask EduPulse AI 패널, 학생 상세 서랍, "Design tokens · dev handoff" 창(색, 타이포, 반경, 유리 효과, CSS/JSON 복사)
  - 데이터는 전부 가상(Maya Roberts, Aisha Rahman, 1,284 문의, 16.7% 전환율, 유학원 6곳 등). 1440 화면에서 열어 봄(콘솔 에러 0, 외부 요청 0)
- **HTML 시안과 실제 앱이 다른 점**
  - 메뉴: 시안 = Dashboard, Pipeline, Students, Applications, Enrolments / Agents, Counsellors, Communications / Ask EduPulse AI, Reports, Settings. 앱 = Home, Lead pipeline, Contacts, Communications, Agents, Audience studio, Journeys, Applications and documents, Portals, Settings. 시안의 Students·Enrolments·Counsellors·Reports는 앱 라우트에 없고, 앱의 Audience studio·Journeys·Portals는 시안에 없음
  - "Agents"의 뜻이 다름: 시안 = **유학원(모집 파트너)** 화면, 앱 = **AI 에이전트** 보드
  - 파이프라인 단계: 시안 = Enquiry, Applied, Offer, Accepted, CoE / visa, Enrolled(입학까지), 앱 = New, Contacted, Engaged, Qualified, Handed off(리드 단계)
  - 시안의 Counsellors, Communications, Reports, Settings는 흐리게 표시된 메뉴(시안에 화면 없음)
- **zip 안 스크린샷 8장은 12/03 촬영본 그대로(예전 남색·노랑 디자인).** 새 디자인이 입혀진 실제 앱 캡처는 없음
- 가격, 테스트 수, 기능 범위는 바뀌지 않음. 판정 그대로 **코드 일부 동작**

#### 12/08 업데이트 (Others_CRM_261208)
- 새 폴더: `Others_CRM_261208/Education (EduPulse)/` (파일 60개). 최신 묶음 폴더 이름은 `Latest Build - 12-04-2026`
- **코드·화면은 바뀌지 않음.** 최신 코드 zip 2개(`with_frontend`, `with_Install_Guide`)와 로고 시안 20장 모두 이전 폴더와 md5 일치. 그래서 코드 실제 상태, 테스트 80개, 화면 캡처 8장, 판정("코드 일부 동작")은 12/05 내용 그대로
- 같은 이름 문서 12개는 md5만 다르고 텍스트는 같음(다시 저장). 단 **System Architecture 두 벌은 파일 이름이 서로 바뀜**: 지금은 `System Architecture Document(1).docx`가 최신본(React 19, SMS·파트너 포털 문단 포함)
- **새 문서 2종**
  - `EduPulse_Administrators_Manual.md`·`.pdf`(12/06, 1,351줄): 관리자용 설치·설정·기능 목록. 기능 57개 중 Built 38 / Partly built 18 / Not built 1(X/Twitter), 에이전트 11개 중 6개만 구현이라고 스스로 정리
  - `Education_CRM_Price_Benchmark_2026.md`·`.pdf`(12/06): 경쟁사 15곳 가격 + **학생당 월 과금 제안가**(아래 가격 참고). 문서 안에 "EduPulse" 이름은 0번, "AI-first Education CRM"으로만 지칭
- **Archive 새로 생김:** `Archive/code/`(Phase0-1 ~ 0-4 단계 zip 4개 + 설치 가이드 단독본 + with_Install_Guide 사본), `Archive/docs/`(빌드 지시문, Phase 0~4 설계 문서 5개, 11/27 Concept·Deck·Architecture·Benchmark, 팀 공지 이메일 초안과 "OLD ... delete" 표시 옛 사본 5개). 12/05에 "Gap Analysis가 말하지만 폴더에 없음"이라고 적은 파일들이 이것
- **가격:** 이전에는 금액 없음 → 이번에 Price Benchmark의 제안가가 생김
- 클라우드 전용 문제 없이 폴더 전체를 읽음

#### 읽은 파일
- **12/08 폴더 구성:** `Archive/code/`(zip 5개 + 설치 가이드 md), `Archive/docs/`(docx 11개 + html 4개), `Latest Build - 12-04-2026/code/`(zip 2개, 이전과 같음), `.../docs/`(docx 12개 + 매뉴얼 md·pdf + 가격 벤치마크 md·pdf), `.../logos/`(jpg 20장, 이전과 같음)
- **Archive 코드 zip 관계:** 누적 스냅샷 Phase0-1(파일 95) → 0-2(117) → 0-3(128) → 0-4(142), 지운 파일 0. `Phase0-4.zip`과 `Phase0-4_with_Install_Guide.zip` 차이는 설치 가이드, Azure 설정(bicep 파라미터, `azure-init-db.sql`), README, `.env.example`, 배포 워크플로뿐. 설치 가이드 단독 md = zip 안 사본(md5 일치)
- 테스트 개수(직접 셈): Phase0-1 34 → 0-2 54 → 0-3 62 → 0-4 77. 단계별로 README 표(8/26/20/8/15)와 정확히 일치. 최신 with_frontend 80개는 12/05 기록과 같음
- Archive 문서: 빌드 지시문(Claude에게 4개 문서를 붙여 Phase별로 만들라는 프롬프트), Phase 0~4 설계 docx(각 400~640줄), Concept·Deck·Architecture(11/27, 각 35~77줄짜리 짧은 문서), Benchmark(현재본과 텍스트 같음), "OLD ... older copy" Benchmark(807줄, 현재본보다 긴 이전 판)
- 정독: Price Benchmark 요약·8장(제안가)·9장(주의사항), 매뉴얼 머리말·용어·2.2 환경 설정·4.7 상태 요약, 빌드 지시문 전체, Concept 앞부분, Deck·Phase 문서 가격 언급, 팀 공지 이메일 최종 초안
- **이하 12/05에 쓴 내용 (`Latest Build`와 같은 파일 기준)**
- 경로: `Others_261204/CRM_EduPulse/` (12/04 15:46 갱신본. 작업 사본에서 읽기만 함, 실행·설치·빌드·테스트 안 함)
- `docs/` docx 8개 = 4종 x 2벌 (`이름.docx`와 `이름(1).docx`). md5 전부 다름. 텍스트로 diff 비교함
  - Benchmarking Concept Document: 원본(12/03 05:04)이 최신. (1)(04:52)에 "SMS(학생관리시스템) + 파트너/유학원 포털 연동을 처음부터 설계" 한 문단이 없음. 나머지 같음
  - Stakeholder Tech Doc: 원본(05:04)이 최신. (1)은 제품 목표 "three"개, 원본은 같은 SMS·파트너 포털 문단을 더해 "four"개
  - System Architecture Document: 원본(05:04)이 최신. 차이 4곳: SMS·파트너 포털 원칙 2줄, 스택 **React 19**(원본) vs **React 18**((1)), 꺼진 메뉴를 관리자에게 흐리게 보여 주는 규칙, 새 엔드포인트 문단의 "three new tests; all 80 tests pass" 문장과 `GET /admin/features` 권한 "All staff"(원본) vs "Tenant admin, manager"((1))
  - Interface Spec: **반대로 (1)이 최신**((1) 05:04, 원본 04:52). (1)에만 SMS·파트너 포털 문단과 "꺼진 기능은 직원에겐 숨기고 관리자에겐 흐리게 Off 표시" 문장
  - 정리: 4종 모두 05:04 저장본이 최신이고, 차이는 "SMS·파트너 포털 연동 요구 추가 + 관리자용 흐린 메뉴 규칙 + 80 tests 문장 + React 19"뿐. 정독은 최신본 기준(Benchmarking·Stakeholder·System Architecture 원본, Interface Spec(1))
- `EduPulse frontend and communication agents rebuild proposal/` docx 4개 전부 정독: Education CRM Benchmark AI and Automation(11/27, 경쟁 15개 비교, 작성 Formee Express), EduPulse_Frontend_and_Communication_Agents_Gap_Analysis.md(12/03 8:20pm MYT), EduPulse_Top10_Benchmark_and_Interface_Spec.md, Claude_EduPulse_Beautiful_Interface_Build_Prompt.md(Claude에게 주는 빌드 지시문). docx 12개 모두 안에 이미지 없음(`word/media` 0개)
- zip 2개 (각각 따로 풀어서 diff -rq)
  - 제안 폴더 `EduPulse_CRM_Phase0-4_with_Install_Guide.zip`: 168 항목 / 파일 145개, 날짜 11/28. FastAPI 백엔드만. 설치 가이드 `docs/EduPulse_CRM_Install_Guide.md`(74KB) 포함. 파이썬 124개
  - `code/EduPulse_CRM_Phase0-4_with_frontend.zip`: 220 항목 / 파일 189개, 날짜 12/04. **위 zip을 그대로 포함 + 추가분만 다름**: `frontend/` 폴더 전체(파일 40개), `app/api/frontend_support.py`(신규), `tests/test_frontend_support.py`(신규), `Improvements from the old code.md`(신규), `app/main.py`(import 1줄 + 라우터 등록 1줄 차이). 나머지 파일은 바이트 단위로 같음
  - Archive/ 폴더 없음. Gap Analysis가 말하는 Drive의 Phase 0-1/0-2/0-3 zip, Install Guide 단독 파일, Concept Document, Phase 1~4 docx, 스테이크홀더 덱은 **이 폴더에 없음**
- `logos/` jpg 20장 전부 Read로 열어 봄(시안 A~J 10장 + earlier drafts 1~5와 v2_1~5 10장, v2는 같은 번호의 다른 그림, md5 다름)
- `frontend/screenshots/` png 8장 전부 Read로 열어 봄
- 정독한 코드: README.md, Improvements from the old code.md, frontend/README.md, frontend/package.json, App.tsx, styles/tokens.css, pages/Portals.tsx, api/frontend_support.py(앞부분 카탈로그), app/main.py diff, modules/credits.py, modules/payments.py(가격 관련), modules/features.py, migrations 0008(플랜 정의), provisioning.py(샘플 학비), tests 파일별 test 개수
- 규모: 백엔드 `app/` 파이썬 103개 약 11,200줄 + 테스트 약 2,230줄 + 마이그레이션 8개, DB 테이블 91개, 라우트 데코레이터 198개. 프론트 tsx/ts 약 1,610줄(페이지·컴포넌트) + CSS 320줄 + OpenAPI 자동 생성 타입 10,785줄

#### 무엇인지
- **교육기관(칼리지)용 AI 우선, 소셜 우선 학생모집 CRM.** 문의(리드) 수집 → 상담 → 지원서 → 입학 제안(offer) → 서명·예치금 → 등록까지 "학생 한 명의 기록"으로 관리. EduPulse는 문서 스스로 "placeholder name"(가칭)
- 리드 수집: Facebook·Instagram·Google·TikTok·LinkedIn 리드폼, 웹폼, 행사 QR. 대화: WhatsApp·이메일·SMS(문자)·Messenger·Instagram DM·웹챗을 학생당 한 스레드(unified inbox)
- AI 에이전트 팀: 지금 백엔드에 6개(Qualifier, Nurture, Lead finder, Social responder, Copilot, Content). 새로 5개(Lead generation, Email, WhatsApp, Negotiation, Calling/voice)는 **설계만, 코드 없음**, 화면에 "Not built yet"으로 표시
- 차별점으로 내세우는 것: 평범한 말로 대상 학생을 설명하면 세그먼트·캠페인 초안을 만드는 "Audience studio", 여러 에이전트를 한 보드에서 보는 "live agent board", 유학원(education agent) 포털·커미션
- 모든 기능·에이전트가 기관별 스위치(toggle), 기본 꺼짐. 에이전트는 켜면 approval-only(사람 승인)부터, Automatic은 매니저가 확인 후 하나씩
- 개발 경과: 11/27 벤치마크 → 11/28 백엔드 Phase 0-4 zip(API만) → 12/03 IT 담당(Harsh Jha)이 "프론트엔드 코드가 없다"고 메일 → 같은 날 Gap Analysis + Claude 빌드 프롬프트 → 12/03 프론트엔드 시작 → 12/04 프론트 포함 zip
- 용어
  - SCEI: 문서의 고객/파일럿 기관(데모 테넌트 `scei-demo`). Formee Holdings와 함께 문서 대상
  - ESOS / National Code: 호주 유학생 교육 서비스 법과 시행 기준. PRISMS: 호주 정부 유학생 등록 시스템. CRICOS: 유학생 과정 등록부. CoE: 입학 확인서
  - Do Not Call Register: 호주 전화 수신거부 명부. PDPA: 말레이시아 개인정보법
  - RLS(row-level security): DB가 직접 기관별 데이터를 분리하는 방식

#### 누구를 위한 것인지
- 구매자: 유학생·국내생을 모집하는 중규모 칼리지, 대학의 입학·마케팅팀 (벤치마크 갭 5 "Affordable, fast setup for mid-sized colleges")
- 사용자: 상담사(counsellor), 입학 담당(admissions officer), 마케팅, 매니저, 기관 관리자. 별도 포털로 학생(비밀번호 없는 링크 로그인), 유학원(파트너 포털)
- 시장: 호주와 말레이시아(어느 쪽 먼저인지 미정, 문서의 열린 질문). 데이터 위치 Australia East / Southeast Asia
- 실제 대상: 문서는 "for Formee Holdings and SCEI". 데모 테넌트도 SCEI. 사실상 SCEI 1곳 파일럿을 전제로 한 빌드이고, 멀티테넌트·플랜 구조는 외부 판매 SaaS를 전제

#### 핵심 특징
- 소셜 채널이 처음부터 내장(Facebook, Instagram, TikTok, LinkedIn, WhatsApp). 단 LinkedIn·TikTok은 리드폼 수신만, 메시징 없음. X/Twitter는 스위치만 있고 코드 0
- "Just ask": 평범한 문장 → 세그먼트(동의받은 데이터만, 18세 미만·수신거부 자동 제외) → 캠페인은 일시정지 상태로 생성, 광고비·오디언스 동기화는 항상 사람 승인
- 감독받는 AI 팀: 학비·비자·입학 제안·대량 발송·광고비는 모드와 상관없이 항상 사람. 보류된 AI 답장이 인박스 안에 wattle gold(노란색)로 표시, 수정 후 승인
- 동의 우선 발송 큐: 법적 근거 없는 메시지, 조용한 시간, WhatsApp 24시간 창 밖 메시지는 큐가 거부
- 입학 제안은 DB 트리거가 승인 없이는 거부(코드)
- 유학원 채널: 대리 확인, 커미션, 지급, 환수(clawback)

#### 주요 기능
- 리드·파이프라인: 단계 New → Contacted → Engaged → Qualified → Handed off → Nurturing → Lost, 중복 병합, 담당자 배정 규칙, AI 점수(0~100, Cold/Warm/Hot)
- 연락처·학생 기록: 프로필, 채널별 동의, 활동 타임라인, 메모, 커스텀 필드, 가져오기(열 매핑), 전역 검색
- 통합 인박스: 채널 필터, 보류 답장 승인, Copilot 초안, WhatsApp 창 상태
- 여정(journey): JSON 그래프 엔진(트리거, 대기, 조건, 발송, 작업, 필드 수정, 에이전트 호출, 승인). 시각 빌더는 없음(프론트는 세로 흐름 보기만)
- AI 에이전트 6개(Qualifier, Nurture + 상담 예약, Lead finder, Social responder, Copilot, Content) + 크레딧 원장
- 지원·입학(Phase 3): 학생 포털, 버전 있는 지원서 양식, 문서함(악성코드 검사 격리, 만료 링크), 문서 검사, 담당자 검토, 입학 제안서(Word), 전자서명 웹훅(샌드박스), Stripe 예치금(학비의 25%, 문서 스스로 placeholder), 환불 승인, PRISMS 내보내기, 유학원·커미션
- 확장(Phase 4): 등록 인원 예측(백테스트), Insights 에이전트(질문 → SQL), 연동 허브(SIS는 CSV/JSON 계약, Canvas LMS, SurveyMonkey, Google Forms), Microsoft 365, 설문·NPS, 플랜별 기능, CRICOS·ABN 조회, 음성 통화 **샌드박스**, 지원서 읽기 점수·중복 신원 검사, 학생 성공 알림, 오픈 API·웹훅, 보존 기간, 테넌트 내보내기, 지역 고정
- 프론트(12/03~): 아래 "디자인 시각 자료" 참고
- Phase 0~4는 **개발 단계**이지 제품 모듈이 아님

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (12/06 Price Benchmark: 학생당 월 A$0.75~1.00, 사이트당 최저 약 A$149)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 통화·단위는 문서 그대로. 출처: `Education_CRM_Price_Benchmark_2026` 8장 "indicative, for planning"

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **EduPulse CRM** | Core | A$0.75~1.00 / 학생 | - | - | Annual 10~15% off | 활성 학생당 월, 사이트당 최저 약 A$149, 직원 무제한 |
| | Growth + AI | + A$0.40~0.60 / 학생 | - | - | | 합계 약 A$1.15~1.60 |
| | 호주 규정 팩 | + A$0.25 / 학생 | - | - | | 또는 사이트당 A$99 |
| | Agency edition | A$15~25 / 상담사 | - | - | | 유학원판 |
| | Enterprise | 학생당 공개 단가 | - | - | | 물량 할인 |
| | 말레이시아 | RM2.00~2.75 / 학생 | - | - | | 최저 약 RM399, SST 별도 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (12/08 새 파일 `Education_CRM_Price_Benchmark_2026.md`·`.pdf` 8장 "Suggested pricing position (indicative, for planning)")
  - 과금 단위가 **활성 학생 1명당 월**, 직원 사용자 무제한
  - Core: **A$0.75~1.00 / 학생 / 월**(사이트당 최저 약 **A$149**), 말레이시아 RM2.00~2.75(최저 약 RM399)
  - Growth + AI: 학생당 +A$0.40~0.60(+RM1.00~1.50), 합계 약 A$1.15~1.60
  - 호주 규정 팩(CRICOS·PRISMS 등): 학생당 +A$0.25 또는 사이트당 A$99
  - 유학원판(Agency edition): 상담사당 월 A$15~25(RM39~59)
  - 엔터프라이즈: 학생당 공개 단가 + 물량 할인. 설치비 없음, 연간 10~15% 할인 제안
  - **코드·다른 문서와 단위가 다름:** 코드 플랜은 Starter / Growth / Enterprise(금액 없음), 11/27 Deck은 "기관당 티어 구독 + 크레딧, prices to confirm"
  - **12/07 출시 임시가(CRM 툴 US$49 / 99 / 199 고정 월액)와 비교:** 500명 학교 기준 Core A$375~500/월(문서 환율 A$1 ≈ US$0.66으로 약 US$250~330)로 출시 임시가 Scale(US$199)보다 높음. 최저 A$149(약 US$95)는 Growth(US$99) 수준
- 이하 12/05 기록: 당시 폴더 안 가격 정보는 없었음 (docx 12개, 백엔드·프론트 코드, README, 설치 가이드, .env, 마이그레이션, 시드 전부 확인. 판매 가격 0)
  - 플랜 이름만 있음: Starter / Growth / Enterprise (`migrations/versions/0008_phase4_rls_views_plans.py`, `app/modules/features.py`). 금액 없이 기능 묶음만 정의: Starter = 리드 수집·인박스·여정·Qualifier·대시보드, Growth = + Audience studio·캠페인·Nurture·소셜·Copilot·지식·가져오기·학생/유학원 포털·지원서·결제, Enterprise = + 예측·Insights·리포트·연동·M365·설문·음성·읽기 점수·성공 알림·오픈 API·정부 데이터. 새 테넌트 기본 Growth
  - 크레딧 단가(돈 아님, 크레딧 수): `app/modules/credits.py` DEFAULT_RATES 모델 1k 토큰 0.5, 에이전트 실행 1, WhatsApp 2, SMS 3, 이메일 0.2, 오디언스 동기화 10 등, 기본 지급량 10,000크레딧. 크레딧의 판매 가격은 어디에도 없음
  - Stripe 코드는 **학생이 기관에 내는 예치금**(학비 x 25%)용이지 EduPulse 구독 결제 아님
- 참고가만
  - 경쟁사: Slate "From about US$30,000 a year", HubSpot "Free tier; paid hubs per seat", Zoho "Low per-seat", 나머지 "Quote only"(Education CRM Benchmark)
  - 샘플 데이터: 데모 과정 학비 A$36,000 / 38,000 / 40,000 / 14,000 (`app/modules/provisioning.py`). 고객사 학비라 판매가 아님
- 목표 KPI(파일럿 판단 기준, 전부 목표치): 첫 응답 2분 이내, 상담사당 적격 리드 30% 증가, 문의→지원 전환 20% 증가, AI 행동 사람 수정률 5% 미만
- 경쟁사 인용 숫자(벤치마크, 우리 성과 아님): Element451 에이전트 대화 560만 건, Penn State 197시간 절약, Meritto 말레이시아 WhatsApp 오픈율 63% vs 이메일 22%
- 코드 숫자: 기능 스위치 35개 + 에이전트 스위치 11개, 테스트 80개(아래), 라우트 190+

#### 규정/컴플라이언스 주장
- 문서가 언급하는 법: 호주 Privacy Act, Spam Act, ESOS·National Code, Do Not Call Register, 말레이시아 PDPA, GDPR, EU AI Act(교육 입학 AI는 2027-12-02부터 고위험, "에이전트는 추천, 입학 제안은 사람이 결정")
- 표현은 "준수한다"보다 "발송 큐와 음성 에이전트에서 규칙을 적용한다" 수준. 인증(ISO, SOC 2) 주장 없음
- 코드가 실제로 하는 것: 동의 기록, 조용한 시간, WhatsApp 24시간 창, 수신거부 링크, 감사 로그 append-only(DB 트리거), 개인정보 마스킹, 18세 미만 오디언스 제외, 입학 제안 승인 강제(DB 트리거), RLS 기관 분리
- 문서 스스로 placeholder라고 밝힌 것: 예치금 25%(ESOS 선납 학비 한도 확인 전), 입학 제안·계약 문구, PRISMS 열 배치 = "SCEI 컴플라이언스팀 확인 필요"
- "공식 API만, 스크래핑 없음"을 원칙으로 명시(개인 프로필 수집은 플랫폼 약관·개인정보법 위반이라고 벤치마크가 직접 경고)

#### 코드 실제 상태
- **12/08: 변경 없음** (최신 코드 zip md5 일치). 새 관리자 매뉴얼(12/06)이 같은 코드를 스스로 정리: 기능 57개 중 Built 38 / Partly built 18 / Not built 1, 에이전트 11개 중 6개 구현. 기본 AI "scripted"(가짜), 채널 기본 "sandbox", DocuSign 발송 미구현, 비밀번호 변경·사용자 삭제·작업 스케줄러·학생/유학원 포털 화면 미구현. 아래 12/05 판정 그대로
- 스택: Python 3.12, FastAPI 모듈러 모놀리스, SQLAlchemy 2(async), Alembic, PostgreSQL 16, Redis, Azure Container Apps 목표(Bicep 템플릿, 배포 안 함). 프론트 React 19.3 + TypeScript + Vite 8 + React Router 7, UI 키트 없음
- 테스트 개수 직접 셈(`def test_`, parametrize 없음): capture_and_assignment 4, journeys 4, phase0_tenancy 8, phase1_acceptance 5, send_policy 6, webhooks_and_public 7, phase2 20, phase3 8, phase4 15, frontend_support 3 = **80개**. 옛 zip은 frontend_support를 뺀 **77개**
  - 문서 주장과 비교: README "77 tests (8/26/20/8/15)" = 세어 보면 정확(Phase 1 = 4+4+5+6+7 = 26). Improvements·System Architecture(최신) "80 tests pass" = 정확. Stakeholder Tech Doc "77 automated tests"(옛 수치). README 프로젝트 구조의 "tests/ 34 tests", "models (24 tables)", "52 paths"는 Phase 1 시절 문구가 안 고쳐진 것(실제 테이블 91, 라우트 198)
  - 실행은 안 함(규칙). 통과 여부는 문서 주장뿐. README는 실제 PostgreSQL로 RLS까지 돈다고 함
- **AI는 기본이 가짜 모델**: 기본 `EDUPULSE_AI_PROVIDER=scripted` = 규칙 기반 내장 모델(외부 호출·비용 없음). Claude·Azure OpenAI 어댑터는 있지만 README가 "written but not yet covered by tests or checked against live accounts"라고 명시. Audience studio 해석도 scripted는 "흔한 문장 패턴"만
- 채널: 기본 `sandbox` 모드(발송 기록만). Meta는 요청 형식을 검사하는 mock으로 테스트. Messenger·Instagram·Twilio·SMTP 발송, 수신 이메일은 테스트·실계정 확인 없음(README)
- 음성: Twilio/Azure 전화 연동 없음. `POST /voice/calls`가 동의·수신거부 확인 후 대본 대화록을 기록하는 샌드박스
- 전자서명 샌드박스, 신원 확인 미연결, 예측은 합성 이력 위 백테스트, SIS는 미정이라 CSV 계약만
- 새 에이전트 5개: 코드 0(Negotiation은 "어떤 파일에도 언급 없음"). 화면과 카탈로그에 "Not built yet"으로만
- 프론트: 실제 백엔드에 붙는 코드(가짜 데이터 없음, OpenAPI 타입 생성). README의 화면 상태: Home·Pipeline·Contacts·Inbox·Agents·Audience·Settings = "Working", Journeys·Applications = "First version", Portals = API 목록만 보여 주는 안내 카드(학생·유학원 포털 화면 없음). 스크린샷은 헤드리스 브라우저로 데모 테넌트를 돌려 찍었다고 주장
- 스위치 한계(Improvements가 스스로 인정): 채널·파이프라인·연락처 스위치는 "Interface only" = 화면만 숨기고 API는 막지 않음. "기본 꺼짐"도 아직 아님: 플랜에 포함된 기능은 자동으로 켜짐("On because your plan includes it"), 77개 테스트가 그 동작을 전제해서 미변경
- 배포·실고객: 0. 모든 문서가 "Nothing deployed", "Not pushed". GitLab 푸시도 안 함
- 판정: **코드 일부 동작** (테스트 80개, 개수 문서와 일치. DB·RLS·발송 정책·승인·입학 흐름은 실제 로직, 프론트도 실제 API에 연결. 그러나 AI는 규칙 기반 가짜가 기본, 외부 채널·결제·서명·음성은 샌드박스/mock, 새 에이전트 5개와 포털 화면은 없음. 실제 고객·배포 검증 0)

#### 디자인 시각 자료
- **12/22: 새 디자인(Frosted Arc + Nunito) 확정.** 아래 스크린샷 설명과 디자인 토큰은 **12/03 예전 디자인 기준**(남색 메뉴, 노란 보류 카드). 새 디자인 화면은 HTML 시안 1개뿐(화면 6개 + AI 패널 + 학생 서랍 + 토큰 창, 위 12/22 업데이트)
- **12/08: 변경 없음.** 로고 20장, 코드 zip 안 스크린샷 8장 모두 이전과 md5 일치. 새 문서(매뉴얼, 가격 벤치마크 PDF)에도 화면 시안 없음
- **있음: 앱 스크린샷 8장 + 로고 시안 20장 + 실행하면 볼 수 있는 React 화면 코드 + 디자인 토큰.** Figma 링크, 영상, 문서 속 이미지는 없음
- 스크린샷 `unz/CRM_EduPulse/code/EduPulse_CRM_Phase0-4_with_frontend/EduPulse_CRM_Phase0-4/frontend/screenshots/` (1440px 데스크톱 7장 + 폰 1장, 데모 테넌트 "SCEI (demo) AU", 번호가 01·03·05·06·08·09·16·21이라 중간 캡처는 빠짐)
  - `01_home.png`: 남색 왼쪽 메뉴 + 위 검색창·노란 Approvals 1 버튼. 타일 4개(First response "Under 1 s", Leads 4, **AI override rate 100%**(목표 5% 미만인데 데모 값이 100%), Approvals waiting 1), 단계별 퍼널 막대, 소스별 리드 표(Meta lead ad, Whatsapp), 상담사 표
  - `03_settings_channels.png`: Settings 탭(Features, Agents, Channels, Users and roles, Audit log, Plan and credits), Email·WhatsApp·SMS·Facebook 스위치 On, 각 줄에 "Interface only" 칩과 변경 시각, X/Twitter 안내 문장에 "Zubair's request" 문구가 화면에 그대로 노출
  - `05_pipeline.png`: 칸반 보드 New·Contacted·Engaged·Qualified·Handed off, 카드마다 이름·점수 막대·Cold/Warm/Hot·단계 드롭다운, Board/List 전환, Mine only·Min score 필터
  - `06_inbox_held.png`: 3단 인박스(대화 목록 / WhatsApp 스레드 / 학생 정보). 학생의 학비·장학금 질문 아래 노란 "Reply to a student · Sensitive topic: fees" 보류 카드(수정 가능 글상자, Approve / Reject), 아래 "WhatsApp window open"
  - `08_record.png`: 학생 기록 3열(Profile·Consent / Activity 타임라인 / Leads·초록 Copilot summary·"Fee negotiation: Negotiation agent not built yet" 안내·Call with AI assistant)
  - `09_audience.png`: Audience studio. "people aged 20 to 30 who graduated in 2024 or 2025..." 입력 → 초록 "What I understood · Lead finder (AI)" 해석 문장, **"0 students match"**, 2명 생년월일 없음, Save segment
  - `16_agents_fixed.png`: Agents 보드. 위 "Communication agents · 5 planned, back end not built yet" 점선 카드 5장(Off/Approval-only/Automatic 세그먼트, Not built yet), 아래 "Admissions team" Qualifier·Nurture는 **Automatic**, Lead finder는 Approval-only(데모 시드 값. "approval-only로 시작" 원칙과 다르게 보임). 파일명 "fixed"는 수정 후 재촬영으로 보임
  - `21_phone_thread.png`: 폰 화면. 위 햄버거·검색·승인·AU·아바타, 채널 칩, 노란 "Held for review (0)", WhatsApp 스레드(Qualifier (AI) 초록 배지 답장), 아래 하단 탭 Home·Pipeline·Inbox·Agents·0 waiting
- 로고 시안 `src/CRM_EduPulse/logos/` (전부 1280x720, "EduPulse CRM" 워드마크, 대부분 심전도(펄스) 선 모티프)
  - A Signal Mark: 파랑→보라 그라디언트 물결/S자 리본 + 검정 산세리프, 아래 회색 CRM과 가로선
  - B Typographic: 검정 굵은 워드마크, P의 볼 안에 빨간 심전도 선
  - C Geometric Emblem: 진녹색 원 안 흰 펼친 책 + 녹색 심전도, 오른쪽 위 주황 점, 남색 글자 + 녹색 CRM (앱 색 eucalyptus·wattle에 가장 가까움)
  - D Human Centred: 크림 배경, 주황·노랑 두 사람이 하트를 만들고 안에 심전도, 남색 반원 받침, 청록 남색 글자
  - E Monochrome: 미색 배경, 가는 선 E·P 모노그램 + 심전도 끝 원, 넓은 자간 대문자 EDUPULSE
  - F Negative Space: 남보라 둥근 사각 안 흰 e + 위로 꺾이는 화살표, 남보라 글자 + 하늘색 CRM
  - G Network: 남색 노드 6개 연결망(하나만 주황), 남색 글자
  - H Gradient Orb: 주황→분홍→보라 구 위 흰 심전도, 검정 EduPulse + 회색 CRM (우리 Pulse 계열과 혼동될 수 있는 색)
  - I Academic Crest: 미색 배경, 버건디 방패 안 펼친 책 + 금색 심전도, 세리프 버건디 글자, 금색 CRM
  - J Signal Bars Dark: 검정 배경, 흰·라임·청록 기울어진 막대 3개, 흰 글자 + 청록 CRM
  - earlier drafts 1 Minimal Wordmark: 남색 워드마크 P에 심전도, 청록 작은 CRM / v2: 거의 같고 심전도 청록, CRM이 아래 줄
  - 2 Icon Mark: 청록→파랑 둥근 사각 안 흰 E + 심전도 / v2: 보라→하늘 둥근 사각, 둥근 E
  - 3 Graduation Book: 학사모 + 펼친 책 + 남색·금색 심전도, 세리프 남색 + 금색 CRM / v2: 학사모 + 책 + 위로 오르는 금색 화살표 선, 산세리프
  - 4 Bold Colourful: 빨강·주황·노랑·초록·보라 끊어진 원 + 무지개 심전도, 빨간 알약 CRM / v2: 파랑·주황·노랑·초록 꽃잎 4장 + 흰 심전도, 파란 CRM
  - 5 Dark Mode: 검정 배경, 청록→보라 네온 육각형 안 심전도 + E / v2: 네온 둥근 사각 안 심전도
  - 앱 실제 로고는 이 시안들 중 어느 것도 아님(앱 왼쪽 위 = 초록 정사각 + 반짝임 아이콘 + 흰 "EduPulse"). 최종안 미정
- 프론트엔드 코드 (실행하면 볼 수 있는 화면) `frontend/src/`
  - 라우트: `/login`, `/`(Home), `/pipeline`, `/contacts`, `/contacts/:id`, `/inbox`, `/inbox/:convId`, `/agents`, `/audiences`, `/journeys`, `/applications`, `/portals`, `/settings` + 승인 사이드 패널, 전역 검색(`/` 키)
  - (12/03 예전) 디자인 시스템(`styles/tokens.css`): ink navy `#14213D`(메뉴·제목), eucalyptus `#2F6F5E`(AI 전용), wattle gold `#E3B23C`(사람 검토 대기 전용), paper `#F7F5F0` 배경, danger `#B3261E`, 포커스 `#2B59C3`. 폰트 Atkinson Hyperlegible(@fontsource 자체 호스팅). 28/20/16/14/13px 글자 단계, radius 10, 메뉴 248px, 터치 44px, WCAG 2.2 AA 대비값을 Interface Spec에 표로 기재. 컴포넌트는 자체 제작(Shell, ApprovalsPanel, Icon, ui.tsx의 배지·스위치·점수 막대·빈/로딩/오류 상태)
- 설계 문서 속 화면 정의: Interface Spec(1) 3~6장(메뉴 10개, 모듈별 레이아웃, UX 흐름 6개: 리드 유입, 학생 기록, 승인 답장, 에이전트 켜기, 협상, AI 통화)

#### 근거 없거나 문서끼리 안 맞는 부분
- **12/08 기준**
  - 근거 문서 문제(4장 34번)는 EduPulse에 대해 해소: 빌드 지시문이 근거로 든 4개 문서(Benchmark, Concept, Deck, Architecture)와 Phase 0~4 설계 문서가 `Archive/docs/`에 있음
  - **팀 공지 이메일 최종 초안**(`EduPulse CRM - AI Team Email FINAL DRAFT v2.html`, 대표님 서명, Formee 팀원 5명 수신): 제목 "EduPulse CRM is BUILT", 본문 "complete", "Ready for Azure". 같은 메일이 "다음은 직원 화면, 실제 Azure 배포"라고 적고, 매뉴얼은 기능 18개 부분 구현·에이전트 5개 미구현·배포 0. "BUILT / complete"는 코드 단계가 끝났다는 뜻이지 출시 가능 상태가 아님
  - 이메일의 단계 숫자(Stage 1 "34 tests", Stage 2 "54 tests")는 Archive zip에서 센 값과 일치. "Ten logo options"라고 하지만 logos 폴더는 시안 10장 + 이전 초안 10장 = 20장
  - Price Benchmark는 EduPulse 이름을 쓰지 않고 학생당 과금을 제안. 코드 플랜(Starter/Growth/Enterprise)과 11/27 Deck("기관당 티어", "prices to confirm")과 과금 단위가 다름
  - Price Benchmark 스스로 "추정(E) 가격은 참고용, 견적 확인 필요", Fidelo 보고서는 경쟁사가 쓴 것이라고 경고
  - 빌드 지시문의 원칙 "new features default off; AI agents default to approval-only"는 12/05에 적은 대로 코드와 다름(플랜 포함 기능 자동 On, 데모 에이전트 Automatic). 매뉴얼은 이 차이를 숨기지 않음
  - System Architecture 두 벌의 파일 이름이 12/04 폴더와 반대로 바뀜. "(1)"이 최신본이라 이름만 보고 고르면 옛것을 읽게 됨
- 이하 12/05 기록
- 사본 4쌍: Interface Spec만 (1)이 최신이고 나머지 3종은 (1)이 옛것. 파일명만 보면 반대로 오해하기 쉬움
- React 버전: System Architecture 원본 "React 19", (1) "React 18". 코드는 React 19.3
- 테스트 수: Stakeholder Tech Doc 77(옛), System Architecture·Improvements 80(현재). README 구조 설명의 "34 tests", "24 tables", "52 paths"는 오래된 문구
- 테넌트 역할: System Architecture 원본은 `GET /admin/features`를 "All staff", (1)은 "Tenant admin, manager"
- "Every feature is a toggle, default off"(모든 기획 문서) vs 실제 코드: 플랜에 든 기능은 자동 On. 채널 스위치는 API를 막지 않음("Interface only")
- "AI agents start in approval-only mode" vs 데모 스크린샷: Qualifier·Nurture가 Automatic
- Phase 문서(11/27)는 Phase 2~4를 "planned"로 적었지만 코드는 포함(Improvements가 "문서가 낡았다"고 인정). 해당 Phase 문서는 이 폴더에 없음
- Stakeholder Tech Doc의 "After the CRM, Zubair will build an SMS"(학생관리시스템을 앞으로 만든다) vs 허브에 이미 있는 SMS(SMS Build, SCEI-HE용, 문의·입학·수납까지). Gap Analysis 속 IT 메일 제목도 "GitLab repositories for LMS, SMS and EduPulse CRM"이라 SMS가 이미 있다는 뜻. 새 SMS를 또 만드는지, 기존 SMS와 연동하는지 불명확
- Gap Analysis: 대표님 요청 브리프가 "what PostHub lacks"라고 했는데 분석은 EduPulse로 진행했다고 스스로 적음(요청 대상 혼동 가능)
- 빌드 프롬프트는 "Email, WhatsApp, Negotiation, Calling 4개 에이전트를 추가하라"였지만 결과물은 화면에 "Not built yet"만 붙이고 백엔드는 안 만듦. Lead generation은 다른 문서에서 5번째로 추가됨
- "Social responder: Gap 2"라고 벤치마크 갭에 매핑하지만 갭 2(아웃바운드 소셜 리드 생성 에이전트)를 실제로 하는 Lead generation 에이전트는 미구현
- 목표 KPI(2분, 30%, 20%, 5%)는 측정값 아님. 데모 화면의 "Under 1 s"는 샌드박스·가짜 모델 결과, "AI override rate 100%"는 데모 데이터
- 벤치마크 비교표의 경쟁사 평가는 Full Fabric(경쟁사)이 쓴 리뷰 기반이라고 문서 스스로 경고, Partial·No는 "provisional"

#### 업종
- Education(고등교육·칼리지·유학생 모집). 허브 기존 산업 Education에 그대로 들어감
- 허브 산업 · slug: **새로 추가 필요**. 제안 `Education · edupulse`(가칭이라 이름 확정 후 slug도 바뀔 수 있음)

#### 겹침
- **SMS (허브 `sms`, 같은 Education)**: 가장 크게 겹침. 허브 SMS = 문의, 입학, 시간표, 출석, 수납(SCEI-HE). EduPulse = 문의(리드), 지원서, 입학 제안, 예치금 결제, 등록, PRISMS 내보내기, 유학원 커미션. "문의→입학→수납" 앞쪽 절반이 같은 업무. 문서는 EduPulse가 SMS와 "연동"한다고 하지만 경계(누가 지원서·입학 제안·결제의 주인인지)가 정의돼 있지 않음. 같은 고객(SCEI) 대상
- **LMS (허브 `lms`)**: 직접 겹침 적음. EduPulse가 Canvas LMS 연동 플러그인, 학생 성공·이탈 알림(EAB Navigate360 계열)을 가져 LMS의 "학업 위험 학생"과 일부 겹침
- **BlueGen (`bluegen`, Sales and Marketing)**: 리드 수집·정리·승인 후 발송, 고객 업종에 칼리지 포함. EduPulse의 리드 캡처·중복 병합·Audience studio·캠페인과 기능이 겹침
- **Pulse (우리 제품, AI 소셜미디어)**: 이름이 "~Pulse"로 겹치고, 기능도 Content 에이전트(소셜 게시물 초안)·소셜 퍼블리싱이 겹침. 로고 시안 H(주황→분홍→보라 구)는 색감까지 Pulse 계열로 오해될 수 있음. **꼭 정리 필요**
- **Crew OS (`crew-os`)**: "AI 역할 팀 + 승인 대기열 + 단계적 자율"이라는 같은 구조. Crew OS education 템플릿(Admissions Officer 등)과 EduPulse Qualifier·Nurture가 같은 업무
- **Watchdog (`security-watchdog`)**: 사람 승인, 감사 로그, 에이전트 모드 조절이 개념상 겹침(감독 대상이 다름)
- Lumina, Course Design, Marking & Grading, HR Module: 겹침 없음
- 새 13개 폴더
  - **CRM_BuildPulse**: 코드로 확인. BuildPulse README가 "KinderPulse, EduPulse, CarePulse and EstatePulse와 같은 가족"이라 하고, `app/verticals/education.py`에 **"Education (EduPulse pack)"** 업종 팩(국적, 비자 상태, IELTS/PTE 점수, 과정, 인테이크 파싱, 협상 정책)이 따로 있음. 즉 EduPulse가 두 개의 코드베이스(이 폴더의 독립 FastAPI 앱 vs BuildPulse 공통 플랫폼의 업종 팩)로 존재. 어느 쪽이 정본인지 확인 필요
  - **CRM_RetailPulse, Hospitalitypulse(및 CRM_Hospitalitypulse 2)**: EduPulse Gap Analysis가 직접 비교 대상으로 씀(같은 Drive "CRM" 폴더 형제). 협상 에이전트·음성 모듈을 RetailPulse H1, HospitalityPulse H1에서 본떠 만들 계획. 같은 패밀리
  - CRM_CarePulse, CRM_EstatePulse, CRM_kinderpulse: BuildPulse README 문장으로 같은 "Pulse CRM 가족"임은 확인. 내용 겹침은 업종이 달라 적을 것으로 보이나 직접 확인 안 함
  - ClinicOS, Iceman, Picker, Reception 24:7, SoloPilot: 이름상 겹칠 수 있음(확인 안 함). Reception 24:7은 이름상 Qualifier(24시간 문의 응대)·음성 에이전트와 겹칠 수 있음(확인 안 함)

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing의 AI CRM 에디션, Education 페이지에 교차 노출. 아래 업종 제안은 12/05 검토 기록
##### Tool row (업종 페이지)
- name: EduPulse CRM (가칭, 이름 확정 전이면 공개 여부 확인)
- short-name chip: EduPulse
- summary: A student recruitment CRM with an AI team you supervise.
- desc: EduPulse brings every enquiry from social ads, WhatsApp, email and web forms into one student record, lets AI agents reply and follow up, and keeps fees, offers and bulk sends for your team to approve.
- highlights
  - [Every channel, one thread, "Leads from Facebook, Instagram, TikTok, LinkedIn and web forms, with WhatsApp, email and SMS in one inbox per student.", inbox]
  - [Describe the students you want, "Type who you are looking for in plain English and get a segment built from consented data.", search]
  - [Your team approves, "Fee answers, offers, bulk sends and ad spend always wait for a person.", shield-check]

##### Tool page
- hero desc: Students reach you on social media and WhatsApp first. EduPulse captures every enquiry, answers fast with AI agents, and follows each student from first message to enrolment, while your counsellors approve anything about fees, visas or offers.
- journey (flow): Enquiry captured → First reply and questions → Handed to a counsellor → Application and documents → Offer approved and deposit paid
- features
  1. One student record · "From the first enquiry to enrolment, everything about a student sits in one place." · Pipeline from New to Handed off · Consent recorded per channel · Notes, tasks and timeline · 시각: 파이프라인 보드
  2. A unified inbox · "WhatsApp, email, SMS, Messenger, Instagram and web chat in one thread per student." · AI drafts shown inline · Edit and approve in place · WhatsApp window shown before you send · 시각: 보류 카드(12/22 새 디자인에서는 아쿠아)
  3. Audience studio · "Describe the students you want, and EduPulse builds the segment from consented data." · Under-18s and opted-out contacts left out · Campaigns created paused · Ad spend always approved · 시각: 해석 칩 + 인원
  4. An AI team on one board · "Agents that qualify, follow up and draft replies, each switched on by you." · Off, Approval-only, Automatic · Approval-only when first switched on · Every action logged · 시각: 에이전트 카드
  5. Applications and agents · "Applications, documents and offers, with a portal for education agents." · Offers issued only after approval · Document checklist · Agent commissions tracked · 시각: 지원서 상태 목록
- ai cards: [Qualifier "Replies to new enquiries and asks about course, timing and eligibility."], [Nurture "Sends follow-ups and books counselling calls."], [Copilot "Summarises a student and drafts a reply for the counsellor."], [Lead finder "Turns a plain-language brief into a segment and a paused campaign."]
- FAQ
  - Q: Does the AI talk to students on its own? A: Only as far as you allow. Each agent starts by preparing work for a person to approve, and fees, visas, offers and bulk sends always come to your team.
  - Q: Which channels does EduPulse cover? A: Lead forms from Facebook, Instagram, Google, TikTok and LinkedIn, plus conversations on WhatsApp, email, SMS, Messenger, Instagram and web chat.
  - Q: Does it replace our student management system? A: No. EduPulse handles recruitment up to enrolment and is designed to connect to your student management system.
- 빼야 할 주장: 새 에이전트 5개(Email, WhatsApp, Negotiation, Calling/voice, Lead generation)를 있는 기능처럼 쓰기, "AI calls students", X/Twitter·LinkedIn·TikTok 메시징, 학생·유학원 포털 화면(API만 있음), "first response under 2 minutes"·30%·20% 같은 목표치를 성과처럼, "every feature starts off"(아직 아님), 경쟁사보다 낫다는 비교(벤치마크 평가는 잠정), 법 준수 단정(ESOS, PRISMS 문구는 placeholder), (12/22) HTML 시안의 숫자(1,284 문의, 16.7% 전환율, 유학원 6곳 등)를 실적처럼, 시안에만 있는 Students·Enrolments·Reports 화면을 있는 기능처럼
- 필요 아이콘: inbox, search, shield-check, users, file-check 등 기존 icons.js 범위. 로고는 미정이라 앱 아이콘만

#### CEO에게 확인할 것
- (12/22) 디자인: HTML 시안의 메뉴(Students, Enrolments, Counsellors, Reports, 유학원 Agents)와 실제 앱 메뉴(Contacts, Audience studio, Journeys, Portals, AI Agents) 중 어느 쪽이 최종인지. 새 디자인이 입혀진 실제 앱 캡처를 받을 수 있는지
- (12/08) 가격: Price Benchmark의 학생당 과금(A$0.75~1.00, 최저 A$149/사이트)을 EduPulse 가격으로 쓸지, 12/07 출시 임시가 US$49 / 99 / 199 고정 월액을 쓸지. 코드 플랜 이름(Starter/Growth/Enterprise)과 어떻게 맞출지
- (12/08) 출시 상태: 팀 공지 이메일은 "BUILT, Ready for Azure"인데 매뉴얼상 부분 구현 18개·미구현 에이전트 5개·배포 0. 허브에 "available"로 올릴지, 파일럿(SCEI)으로 표기할지
- 이름: EduPulse는 가칭. 우리 Pulse(AI 소셜미디어)와 이름·기능(콘텐츠 에이전트)이 겹치는데 공개 이름을 무엇으로 할지, 로고 시안 20장 중 결정된 것이 있는지
- 정본: 이 폴더의 독립 FastAPI 앱과 BuildPulse 안의 "EduPulse pack" 중 어느 것이 실제 제품인지, Pulse CRM 가족(Build/Care/Estate/Kinder/Retail/Hospitality)을 허브에 각각 올릴지 하나로 묶을지
- SMS와의 관계: "CRM 다음에 SMS를 만든다"는 문장이 기존 SMS(SCEI-HE)를 말하는지 새 SMS인지, 지원서·입학 제안·결제를 어느 쪽이 담당하는지
- 판매 형태: SCEI 내부용 파일럿인지 외부 판매 SaaS인지, Starter/Growth/Enterprise 가격(폴더에 금액 없음)
- 출시 범위: 새 에이전트 5개, 포털 화면이 출시 전 범위인지. 첫 시장 호주 / 말레이시아
- 실제 AI·채널: 실제 모델(Claude 등)과 실계정 연결 테스트 계획이 있는지

#### 가장 큰 리스크
- 화면과 문서는 완성 제품처럼 보이지만 AI는 규칙 기반 가짜 모델이 기본이고 채널·결제·서명·음성은 샌드박스, 핵심으로 내세운 새 에이전트 5개와 학생·유학원 포털 화면은 없음. 여기에 허브의 SMS와 업무가 크게 겹치고, "~Pulse" 이름이 우리 Pulse와 겹치며, BuildPulse 안에 같은 EduPulse가 또 있어 제품 정체(무엇을, 어떤 이름으로, 누구에게 파는지)가 정리되지 않은 상태로 공개될 위험.

### 2-13. EstatePulse (CRM_EstatePulse)

#### 12/08 업데이트 (Others_CRM_261208)
- 새 폴더: `Others_CRM_261208/Real Estate (EstatePulse)/` (파일 39개). 아래는 이 폴더 기준이고, 12/05에 적은 내용은 "1.0"으로 남겨 둠
- **이전 zip 6개는 `Archive/`로 옮겨짐** (Phase0~4는 `Archive/` 바로 아래, Complete_v2는 `Archive/code/`, md5 6개 전부 일치)
- **1.0의 근거 문서 5개가 새로 들어옴** (`Archive/docs/`: Concept Document, Architectural System Document, Benchmarking Report, Stakeholder Deck, Configuration and Installation Manual). 12/05에 "README가 근거로 들지만 폴더에 하나도 없음"이라고 적은 문서. 여기에 **사용자당 월 A$99 / 249 / 399 가격 제안**이 있었음
- **v2가 생김 (1.0을 확장, 새로 짠 것 아님).** `latest build/code/EstatePulse_v2_Phase0~7` zip 8개. v2 Phase7은 1.0 파일을 하나도 지우지 않고(21개 수정) 기능을 더함. README: "built on EstatePulse 1.0 (176 features, 99 tests) and extended to 227 features". BuildPulse·CarePulse(새로 짬)와 다름
- **v2에서 늘어난 것:** 기능 176 → **227개**, AI 에이전트 5개(Lead Generation, Email, WhatsApp, Negotiation, Calling / Voice), 기능마다 AI / Automation 전환과 자동 대체, **웹 앱(React 19 + Tailwind, 페이지 19개)과 모바일 앱(React Native Expo)**
- **테스트:** 백엔드 99 → 170, 웹 15, 모바일 10 (직접 셈, README와 일치)
- **실제 연동 코드가 생김:** WhatsApp Cloud API, Twilio 음성, Microsoft Graph·Gmail 어댑터. 단 기본 설정은 전부 `standin`
- **새 목업:** HTML 8개 + PNG 8장(Phase0_Mockups zip과 `latest build/docs/latest/`가 md5 16개 전부 일치하는 같은 파일)
- **가격:** v2 문서에는 자사 가격 없음. 1.0 문서의 A$99 / 249 / 399 사용자당이 유일한 자사 제안
- 클라우드 전용 문제 없이 폴더 전체를 읽음

#### 읽은 파일
- **12/08 폴더 구성:** `Archive/`(1.0 zip 5개), `Archive/code/`(1.0 Complete_v2), `Archive/docs/`(1.0 문서 5개), `latest build/code/`(v2 zip 8개), `latest build/docs/`(v2 문서 4개 + `latest/` 목업 HTML 8개·PNG 8장)
- **v2 zip 관계:** Phase0 = 목업만(HTML·PNG·생성 스크립트), Phase1~7 누적 스냅샷(파일 126 → 146 → 160 → 167 → 176 → 183 → 230, 지운 파일 0). 최종본 = `EstatePulse_v2_Phase7_Complete.zip`
- 테스트 함수 수(파이썬): Phase1 111 → 2 115 → 3 123 → 4 128 → 5 133 → 6 138 → 7 161. Phase7은 parametrize 1곳(10케이스) 포함 수집 170 = README "170 backend tests (99 + 71)" 일치. SQLite 167 + PostgreSQL 전용 3(README 일치). 웹 `it/test` 15, 모바일 10(README 일치)
- v2 문서(12/05): Benchmark Report, Concept Design(표지 "Prepared for Azeezur (Zubair) Rahaman, Owner, Formee"), Stakeholder Deck, System Architecture
- 정독: v2 README 전체(상태, 수락 테스트 12개, 출시 전 필요한 것 표, AI/Automation 규칙), `.env.example`, `app/core` 목록, 어댑터 실연결 여부, 프론트 페이지 목록, 모바일 구성, 목업 README, v2 Concept 머리말·AI 가격 줄, 1.0 Concept 12장·Deck 가격 줄, 목업 Today 직접 확인
- 규모(v2 Phase7): 파이썬 131개, 웹·모바일 tsx/ts 약 3,000줄
- **이하 12/05에 쓴 내용 (1.0, 지금은 `Archive/`)**
- 경로: `Others_261204/CRM_EstatePulse/` (읽기만 함. 실행, 설치, 빌드, 테스트 안 함)
- 폴더 구성: **문서 파일 없음** (docx, pptx, pdf, md 0개). 코드 zip 6개 + 빈 `Archive/` 폴더(비어 있음 확인)
- zip 6개 (전부 `estatepulse/` 한 폴더, 중첩 zip 없음, 파일 날짜 2026-11-28)
  - EstatePulse_Phase0_Foundations.zip: 파일 52개
  - EstatePulse_Phase1_Core_CRM.zip: 72개
  - EstatePulse_Phase2_Growth_Social.zip: 79개
  - EstatePulse_Phase3_Segment_Packs.zip: 86개
  - EstatePulse_Phase4_Complete.zip: 91개
  - EstatePulse_Phase4_Complete_v2.zip: 91개 (최종본)
- zip끼리 관계 (`diff -rq`로 확인)
  - **누적 스냅샷 방식.** 각 단계 zip은 앞 단계의 전체 코드 + 새 파일. 앞 단계에만 있는 파일은 0개(Phase0~Phase4_Complete 모두 v2에 포함). 앞 단계 파일 중 일부는 다음 단계에서 수정됨(예: p1_comms.py에 two-way SMS 꺼짐 처리 추가, p3_comm_dev.py에 Phase 4 외국인 구매자(FIRB) 확인 연결, PHASES.md 상태 "Done" 갱신, config.py `build_phase` 0→1→2→3→4)
  - **Phase4_Complete vs Phase4_Complete_v2: 파일 2개만 다르고 기능 차이 없음.** Dockerfile(v2에 `scripts` 폴더 복사, `ep-worker`/`ep-migrate` 실행 명령 추가, uvicorn `--forwarded-allow-ips "*"` 추가), pyproject.toml(v2에 setuptools build-system과 catalogue.json 패키지 포함 설정 추가). 즉 v2는 **배포·패키징 수정판**이고 앱 코드, 테스트, README는 완전히 같음
- 정독: README.md(최종, 165줄), PHASES.md, .env.example, Dockerfile, pyproject.toml, scripts(package.sh, test_all.sh, worker.py), app/main.py, core/config.py, core/ai.py, core/adapters.py, core/guardian.py, core/outbox.py, core/db.py(앞부분), core/rules.py(전체), toggles/catalogue.py, catalogue.json(구조와 모듈 20개), migrations/0005, api/dev.py, p2_api.py(MCP, 음성, 광고 검사, 브로슈어 부분), p4_api.py(신탁 회계 함수 목록), p3_misc.py(HTML 응답 부분), 테스트 파일 전부(`def test_` 개수, parametrize)
- 규모: 최종본 텍스트 총 약 15,400줄 = 앱 파이썬 약 11,900줄(API 라우터 14개 파일, 엔드포인트 데코레이터 약 342개, DB 테이블 129개) + 테스트 약 1,870줄 + 기능 카탈로그 JSON 1,141줄 + 마이그레이션 5개
- README가 근거로 든 "승인된 문서 4개"(Architectural System Document, Concept Document, Benchmarking Report, Stakeholder Deck)는 **폴더에 없음**

#### 무엇인지
- **12/08 기준 (v2):** 호주 부동산 중개사무소용 AI-first CRM. 1.0의 기능 176개 위에 51개를 더해 227개. 핵심 변화는 **AI 에이전트 5개**(리드 생성, 이메일, WhatsApp, 협상, 전화·음성)와 **기능마다 AI / Automation 스위치**: AI가 실패·시간 초과·예산 소진·확신 부족이거나 같은 항목을 사람이 두 번 거절하면 규칙 기반 자동화로 넘어가고 주황 칩으로 이유를 보여 줌. 기능 26개(법, 돈, 보안, 공정성)는 자동화로 잠김
- 자율 수준 L0 제안 ~ L3 실행 후 보고. 계약, 주별 통지, 신탁 출금, 의심 거래 보고, 오퍼 수락, 세입자 선정, 광고 가격 변경은 에이전트가 할 수 없음(항상 사람)
- 화면: 직원용 웹 앱(Today, Inbox, Leads, Listings, Buyers, Inspections, Deals, Rentals, Agents, Approvals, Call Console 등)과 현장용 모바일 앱(오프라인 인스펙션)
- 아래 12/05 내용은 1.0 설명
- **호주 부동산 중개사무소용 CRM (AI-first, social-first).** README 첫 줄 "AI-first, social-first real estate CRM". 중개인·중개사무소가 연락처, 리드, 매물, 인스펙션, 계약, 임대 관리, 상업 부동산, 분양(off-the-plan), 신탁 회계까지 한 시스템에서 처리하는 백엔드 API.
- 176개 기능을 20개 모듈(A~T)로 나누고, 사무소마다 켜고 끄는 **기능 토글 + 7개 프리셋**(주거 중개, 개인 중개인, 임대 관리, 상업, 개발사, 구매자 대리인, 프랜차이즈) 구조
- 모든 외부 발송(이메일, SMS, 소셜 게시, 광고)은 하나의 outbox를 지나며 **compliance guardian**이 동의(consent), 발신자 표시, 수신거부 링크, DNCR(호주 텔레마케팅 수신거부 명부), 가격 축소 광고(underquoting), 주거 광고 차별 문구를 검사
- 용어 설명
  - ISA (Inside Sales Agent): 들어온 문의에 먼저 답하고 인스펙션을 잡아 주는 영업 보조. 여기서는 AI가 함
  - DNCR: 호주 Do Not Call Register. 전화 마케팅 금지 명부
  - Underquoting: 실제 예상가보다 낮게 광고해 사람을 모으는 것. VIC, NSW에서 불법
  - AML/CTF CDD: 자금세탁 방지 고객 확인(신분, PEP·제재 명단 검사, 위험 등급)
  - Trust accounting: 중개사무소가 고객 돈(계약금, 임대료)을 맡아 두는 신탁 계좌 장부. 주마다 법으로 감사
  - FIRB: 호주 외국인 투자 심의. 외국인의 기존 주택 매입 제한
  - WALE: 상업 부동산 임대 잔여 기간 가중 평균
  - MCP (Model Context Protocol): 외부 AI 에이전트가 이 CRM의 도구를 부를 수 있게 하는 표준 인터페이스
- 스택: Python 3.12, FastAPI, PostgreSQL 16(행 수준 보안 RLS), SQLAlchemy, Alembic, 배포 목표 Azure Australia East(Container Apps). AI는 Anthropic Claude API(claude-sonnet-4-5, claude-haiku-4-5), 키가 없으면 결정론적 가짜(stub) 응답

#### 누구를 위한 것인지
- 호주 부동산 중개사무소와 중개인: 주거 매매, 임대 관리(property management), 상업 부동산, 분양 개발사, 구매자 대리인(buyer's agent), 프랜차이즈 본사
- 사무소 안 사용자 역할: 권한 기반(roles and permissions), 여러 사무소·브랜드·조직 계층(multi-office, franchise)
- 외부 사용자(서명 링크 포털): 매도인(vendor), 임대인(landlord), 구매자, 임차인, 채널 파트너, 분양 구매자
- 호주 전용: 주별 규칙(VIC, NSW, QLD, SA, WA, ACT, TAS, NT), 호주 포털(REA, Domain), 호주 법(Spam Act, DNCR, AML/CTF, Privacy Act APP) 기준. 다른 나라 언급 없음
- 실제 고객사 이름 없음. README 예시 조직은 "Harbour Realty"(가상)

#### 핵심 특징
- 기능 토글 엔진: 176개 기능 + 20개 모듈, 사무소 > 브랜드 > 조직 > 프리셋 순으로 결정, 상위 잠금(locked), 의존성 검사, 끄면 라우트·OpenAPI·AI 도구·예약 작업이 함께 사라짐. 필수 기능 7개(동의 기록, 수신거부, 권한, 호주 데이터 위치, 감사 로그, SSO·MFA, 설정 마법사)는 끌 수 없음
- 단일 발송 경로 + compliance guardian: 발송 직전 동의를 다시 확인, 철회된 동의는 이미 대기 중인 메시지까지 막음
- 테넌트 격리 3중: ORM 조건, 저장 시 검사, PostgreSQL RLS
- 해시 체인 감사 로그: 모든 쓰기가 감사 행을 남기고 변조 탐지, 신탁 거래는 DB 트리거로 삭제 금지
- 호주 규칙 내장(`core/rules.py`): 주별 쿨링오프 영업일, VIC 가격 범위 10% 제한, 임대 통지 기간·연체 기준, 경매 vendor bid, 긴급 수리 분류, 주거 광고 금지 타기팅(나이, 성별, 종교, 반경 24km 미만 등)
- 사람이 결정하는 지점: 의심 거래 보고, 강화 CDD, 주 양식 통지서 발급, 신탁 지출·정산 서명, 위험 AI 도구(발송, 지출, 게시, 법률)는 승인 대기열로

#### 주요 기능
README의 단계별 표 기준. Phase 0~4는 **개발 단계**이고 제품 모듈은 A~T 20개 (아래 괄호는 기능 ID)
- 연락처·관계(A): 통합 프로필·타임라인, 역할·관계, 중복 병합(동의 이력 보존), 스마트 리스트, 커스텀 필드, 모바일 동기화 API
- 리드 수집·배분(B): 서명된 웹폼, REA/Domain 웹훅·포털 이메일 파싱, 라운드로빈·풀 배분, SLA 초과 시 다음 사람, 액션 플랜, 오픈홈 QR, 웹사이트 방문자 추적과 행동 점수
- AI 리드 생성(C): AI ISA 즉답·인스펙션 예약(협상·법률 질문은 사람에게), Meta·TikTok·LinkedIn 리드 광고 웹훅, 목표와 예산으로 광고·통화 작업을 짜는 growth orchestrator(지출 상한), 매도 가능성, 휴면 리드 재활성화, 리드당 비용
- 프로스펙팅(D): 비교 매매 기반 시세 범위(CMA), 공개 가치 추정 페이지, 집주인 월간 업데이트, 담당 구역, DNCR 번호를 건너뛰는 파워 다이얼러, 동네 시장 리포트
- 소통(E): 통합 인박스, 양방향 SMS(STOP 처리), AI 답장 초안, AI 음성 에이전트(녹음 고지, 감정 예약), WhatsApp·소셜 DM, 통화 요약, 언어 감지·번역
- 마케팅(F): 이메일·SMS 캠페인, 분기 여정(journey), 매물 알림, 가격 경고가 붙은 AI 카피, 브로슈어·윈도우 카드, 매도인 부담 광고 주문
- Social Studio(G): Facebook, Instagram, TikTok, LinkedIn 계정 연결과 승인 후 게시, AI 게시물·릴 대본, 매물 상태가 바뀌면 자동 초안, 유료 소셜, 댓글→리드 비공개 답장, 세로 매물 영상(FFmpeg 계획), 소셜 분석, 공개 게시물 리스닝
- 웹·포털(H): 중개사무소 웹사이트와 검색, AI 웹 상담, 매도인·임대인·구매자·임차인 포털, SEO 동네 페이지·매물 마이크로사이트
- 매물·매도인(I): 체크리스트, REA/Domain 송출, 공유 링크형 매도인 리포트, 전자서명 계약, AI 매물 설명, 가격 가이드 증거 기록과 underquoting 검사, 오프마켓 선공개
- 구매자·인스펙션(J, K): 구매자 매칭, 투자자 수익률·LVR, 캘린더 충돌 검사·ICS, 오픈홈 명부, 온라인 예약, 피드백 요청·요약, 노쇼 작업
- 오퍼·경매·거래(L): 딜 파이프라인, 체크리스트, AML 미완료 시 계약 발송 차단, 주별 쿨링오프, 디지털 오퍼 순위, 경매(신분 확인 등록, 온라인 입찰, VIC/NSW vendor bid 1회 규칙), 계약금 추적, 변호사·컨베이언서 딜룸
- 임대 관리(M): 렌트 롤, 합법적 항목만 받는 임대 신청, 연체(1·3·7일 SMS, 기준 도달 시 주 통지서 초안), AI 수리 분류와 업체 배정, 입주·정기·퇴거 점검(주별 주기), 사람만 발급하는 통지서, 12개월 1회 임대료 인상 규칙, 화재경보기·가스·전기·보증금 일정, 임대인·임차인 포털
- 상업(N): 임대 스케줄·WALE, 12·6·3개월 중요 날짜 알림, 임대 파이프라인, 비밀유지 동의 후 IM 열람, 법인 조회(stand-in), $/m² 비교, 관리비 예산·정산
- 분양·개발(O): 프로젝트·로트, 가격표 재조정(낙관적 잠금), 동시 홀드 경쟁 방지, EOI·홀딩 디파짓, 채널 파트너 포털, 계약~정산 파이프라인(선셋 경고), 디스플레이 키오스크, 공사 진행 소식·구매자 포털, 대출기관 presales 리포트, FIRB 검사
- 백오피스·신탁(P): 커미션 분배(GST, 프랜차이즈 수수료, 상한), Xero/MYOB 인보이스(stand-in), 매매·임대 신탁 계좌(마이너스 불가, 순차 영수증 번호, 역분개만), 은행 대사(CSV, 자동 매칭, 3-way reconciliation 균형 시에만 서명), 에이전트 정산
- 팀(Q): 목표·점수판, 작업·워크플로 규칙, 브랜드 키트, 공유 리드 풀, 채용 온보딩 체크리스트, AI 통화 코칭 점수
- 분석(R): 대시보드, 퍼널, 자연어 리포트(허용된 의미 계층만), 아침 브리핑, 정산·커미션·공실 예측, 이상 알림
- AI 플랫폼(S): 내 데이터 Copilot, 승인 대기열(수정 후 승인), 지식 베이스, 에이전트 라이브러리(자율 상한), MCP 서버, 문서 추출, 노코드 에이전트 빌더
- 컴플라이언스·연동(T): AML/CTF CDD, DNCR 30일 캐시, 호주 데이터 위치, 해시 체인 감사 로그, Entra ID SSO·MFA, API 키, 서명된 웹훅, 통합 마켓플레이스, 주거 광고 차별 검사, 주별 중개법 규칙

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (1.0 문서: 사용자당 A$99 / 249 / 399, illustrative. v2 문서에는 없음)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 통화·단위는 문서 그대로. 출처: `Archive/docs` 1.0 Concept 12장·Stakeholder Deck("Pricing to test", illustrative)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **EstatePulse** | Starter | A$99 / 사용자 | - | - | - | 사용자당 월 + 사용량 크레딧, illustrative |
| | Growth | A$249 / 사용자 | - | - | | 광고비는 직접 결제(마크업 없음) |
| | Pro | A$399 / 사용자 | - | - | | |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (12/08 폴더 `Archive/docs/`의 1.0 문서. "illustrative")
  - `EstatePulse_Real_Estate_CRM_Concept_Document.docx` 12장 "Pricing options": Starter / Growth / Pro **A$99 / A$249 / A$399 사용자당 월**
  - `EstatePulse_Stakeholder_Deck.pptx`: "Pricing to test: A$99, A$249 and A$399 per user per month plus usage credits; ad spend paid direct, never marked up (illustrative)"
  - v2 문서 4개와 v2 코드: **자사 가격 없음.** Concept와 Deck은 "Usage-based AI pricing"을 시장 흐름으로만 적고, AI 비용은 사무소별 예산(S11)으로 관리. Benchmark는 경쟁사 공개 가격(Follow Up Boss, Lofty 등)만
  - 12/07 출시 임시가(CRM 툴 US$49 / 99 / 199 고정 월액)와 비교: 1.0 제안은 **사용자당**이라 단위가 다름. 사용자 1명 기준 A$99(약 US$65)~A$399(약 US$260)
- 참고(v2 목업 속 숫자, 판매 가격 아님): AI 예산 "$412 of $650 used", 첫 응답 중앙값 "41 seconds" 등은 가상 데이터
- 이하 12/05 기록 (1.0): 당시 폴더 안 가격 정보는 없었음. zip 6개 전체를 `price|pricing|$숫자|AUD|USD|subscription|plan|tier|billing|stripe|seat|licen|fee|cost` 등으로 검색해 결과를 하나씩 확인함. EstatePulse 자체 요금제, 구독 플랜, Stripe 설정, 좌석 가격 모두 없음
  - 참고가만 (판매 가격 아님): DM 우편 1통 기본 비용 `cost_per_piece = 1.6`(p3_misc.py, 고객이 바꾸는 입력값), 광고 stand-in의 가상 리드당 비용(meta 28, google 45, tiktok 22, linkedin 85, adapters.py 시뮬레이션), 테스트의 광고 예산 $3,000/$1,000 상한, AI 월 토큰 상한 기본 5,000,000(config.py), 관리 수수료·GST 계산식(고객 거래 금액)
  - "plan" 검색 결과는 전부 액션 플랜, growth 계획, off-the-plan(분양) 뜻
- 숫자 소구 (README)
  - "All 176 catalogued features across five phases are built and tested"
  - "99 tests on PostgreSQL 16, 97 + 2 PostgreSQL-only on SQLite"
  - 기능 수 단계별 11 / 54 / 56 / 47 / 8 = 176 (catalogue.json과 정확히 일치), 모듈 20개, 프리셋 7개
  - 수락 테스트: "포털 문의에 60초 안에 답하고 인스펙션 예약", "60일 시뮬레이션 동안 광고 지출이 상한을 넘지 않음", "한 로트에 동시 홀드 25건이면 정확히 1건만 성공", "신탁 계좌가 샌드박스에서 대사됨"
- 이 숫자들은 전부 **테스트 안의 가짜 어댑터와 가상 데이터 위의 결과**. 실제 고객, 실제 포털 응답 시간, 실제 광고 지출 측정 아님

#### 규정/컴플라이언스 주장
- 인증 주장 없음. README "Going live" 표에서 펜테스트, Essential Eight, ISO 27001, SOC 2를 **앞으로 해야 할 일**로 정직하게 적음. Phase 4 수락 테스트 옆 ISO 27001 stage 1 감사는 "소프트웨어 테스트로 통과할 수 없는 조직 감사"라고 스스로 명시
- 코드가 직접 구현한 법·규칙 (주석과 규칙 표 기준, **법률 검토 흔적 없음**)
  - Spam Act s17·s18(발신자 표시, 수신거부 링크, STOP 즉시 처리), DNCR(전화만, 30일 유효)
  - AML/CTF: CDD, PEP·제재 검사(stand-in), 강화 CDD와 의심 거래 보고는 사람만
  - Underquoting: VIC Estate Agents Act s47AF(가격 범위 10%), NSW Property and Stock Agents Act s72A
  - 주별 쿨링오프 영업일(VIC 3, NSW 5, QLD 5, ACT 5, NT 4, SA 2, WA·TAS 0). 공휴일 미반영이라고 코드 주석에 명시
  - 주거 임대 규칙 VIC, NSW, QLD만 상세. 나머지 주는 "verify" 표시된 기본값
  - 반차별(주거 광고): 연방·주 반차별법 + Meta Housing 특별 광고 카테고리 중 엄격한 쪽을 호주에도 적용
  - Privacy Act: APP 3(임대 신청 항목 제한), APP 6(파트너 소개 동의), 자동 결정 기록(AgentRun)
  - FIRB: 기존 주택 외국인 매입 금지 2027-03-31까지, 신규 주택은 승인·면제 증명
  - 호주 데이터 위치: production 설정에서 Azure 지역이 australiaeast/australiasoutheast가 아니면 시작 거부 (설정값 검사일 뿐 실제 인프라 코드 없음)
- README가 스스로 단 단서: `rules.py`의 주별 값은 "각 주 당국과 변호사가 확인해야 함", 신탁 회계는 "각 중개사무소의 신탁 감사인이 검토하기 전에는 인증된 시스템을 대체하지 않음"

#### 코드 실제 상태
- **12/08 기준 (v2 Phase7)**
  - 스택: 1.0과 같은 백엔드(Python, FastAPI, PostgreSQL 16 RLS) + 웹(React 19, TypeScript, Vite, Tailwind, Radix UI, TanStack Query) + 모바일(React Native Expo) + OpenTelemetry. Azure Australia East(운영은 호주 외 리전 거부)
  - 테스트: 백엔드 170(1.0의 99 + v2 71), 웹 15, 모바일 10. 직접 센 값이 README와 모두 일치. README "12개 아키텍처 수락 테스트가 PostgreSQL 16에서 통과" 주장(실행 안 함)
  - **AI:** `EP_AI_PROVIDER=auto`, 기본 모델 이름 `claude-sonnet-4-5` / `claude-haiku-4-5`. 키가 없으면 1.0과 같은 stub. 실제 호출 기록 없음
  - **연동:** WhatsApp Cloud API, Twilio 음성, Microsoft Graph·Gmail은 실제 어댑터 코드가 있음(1.0에서 바뀐 점). 그러나 `.env.example` 기본값이 전부 `standin`. README "출시 전 사람이 해야 할 일" 표 13줄: 포털(REA, Domain) 계약, Meta 인증, 호주 전화번호, DNCR 계정, 신분 확인·제재 명단 계약, 부동산 데이터 라이선스(CoreLogic 등), 신탁 회계 감사인 검토, AI 공급자 계약, Azure 구독, 앱스토어 계정, 법률 검토
  - 배포·고객: 0
  - **판정: 코드 일부 동작** (테스트 195개(백엔드·웹·모바일) 문서와 일치, 웹·모바일 화면 있음, 실연동 어댑터 코드 있음. 그러나 기본 stand-in, 실계정·계약 0, 배포·고객 0)
- 이하 12/05 기록 (1.0)
- 테스트 개수 (직접 셈): `def test_` 함수 90개 + `@pytest.mark.parametrize` 1곳(차별 광고 10가지 케이스) = **수집 99개**. 그중 2개는 PostgreSQL에서만 도는 RLS 테스트(`skipif`) → SQLite 97 + 2 skip. **README 주장과 정확히 일치.** 단계별 README 숫자(42 / 62 / 83 / 93 / 99)도 각 zip을 세어 보면 모두 일치 (Phase0 42, Phase1 62, Phase2 74함수+9 = 83, Phase3 84+9 = 93, Phase4 90+9 = 99)
  - 실행은 안 함(규칙). 통과 여부는 README 주장만 있음
- 실제로 동작하는 로직 (코드 읽기 기준): 테넌트 격리(ORM + RLS 정책), 해시 체인 감사, 기능 토글 해석·의존성·잠금, guardian 동의·발신자·수신거부 검사, 주별 규칙 계산, 신탁 원장 마이너스 방지·역분개·대사 서명 조건, 분양 로트 동시 홀드 방지, 커미션·GST 계산, 광고 지출 상한, 승인 대기열, MCP JSON-RPC 처리
- **외부 연동은 전부 stand-in(가짜).** `adapters.py`: 메시징(SMS·이메일·WhatsApp)은 기록만, REA/Domain 업로드는 기록만 + 조회수는 ID 글자로 계산한 가짜 숫자, 전자서명·신분 확인(번호 끝이 0이면 실패)·제재 검사("vladimir example"만 적중)·DNCR(번호 2개만 등록)·소셜 게시·광고(일 예산 97% 지출 시뮬레이션)·Xero/MYOB·영상 렌더(가짜 URL)·데이터 보강 모두 가짜. `adapters_mode = "live"`로 바꿔도 실제로 바뀌는 건 웹훅 HTTP 전송 하나뿐
- **AI:** `ai.py`의 AnthropicProvider는 실제 Claude API 호출 코드가 있지만, 키가 없으면 템플릿 문장을 돌려주는 StubProvider. 테스트는 전부 stub. 번역은 stub이 원문을 그대로 돌려줌(코드 주석이 인정). 지식 검색은 키워드 겹침(벡터 검색 아님)
- 음성 에이전트: 통신사 웹훅을 받는 엔드포인트와 대화 로직만. STT/TTS 없음(README "Going live"에 필요 항목으로 명시)
- 화면(UI) 없음: JSON API + 아주 단순한 서버 HTML 문자열 몇 개(동네 SEO 페이지, 매물 마이크로사이트, 영상 메시지, 브로슈어). README "The native app is a separate client"
- 예약 작업: `scripts/worker.py`가 60초마다 모든 조직의 모든 작업을 돌리는 단순 루프(Procrastinate 미적용)
- 인증: 개발 모드는 HS256 토큰 + `/api/v1/dev/token`(production에서는 안 붙음), production은 Entra ID OIDC + MFA 필수 검사
- 배포: Dockerfile, Alembic 마이그레이션 5개뿐. Terraform·Bicep 같은 Azure 인프라 코드 없음, 배포·실고객 흔적 없음
- 판정: **코드 일부 동작** (테스트 99개, 개수 README와 정확히 일치. 핵심 규칙·장부·격리 로직은 실코드. 그러나 AI는 stub, 포털·문자·소셜·광고·신분 확인·회계 연동은 전부 가짜, UI 없음, 실제 고객·배포 검증 0)

#### 디자인 시각 자료
- **12/08 기준: 있음**
  - **v2 목업 8화면** (HTML 8개 + PNG 8장, 2880px 폭 = 1440 화면 2배): 01 Today, 02 Agents, 03 Lead Board, 04 Inbox, 05 WhatsApp, 06 Offers, 07 Call Console, 08 Approvals. HTML은 자바스크립트 없이 혼자 열리는 정적 파일, PNG는 그 HTML을 헤드리스 크롬으로 찍은 것(`build_mockups.py`, `shoot.py`)
  - 직접 본 것(Today): 흰 배경 + 왼쪽 연회색 메뉴, 남색 버튼, Inter 글꼴. 아침 브리핑 카드, KPI 6개(신규 리드, 감정 예약, 매물 수주, 오퍼, 정산, 임대료 연체), 오늘 일정, 핫 리드(점수), 주의가 필요한 매물(사진 썸네일), 에이전트 5개 상태 카드(Working / Waiting approval / On automation), 왼쪽 아래 AI 예산 막대. 가상 중개사무소 "Calder Lane Property"(멜버른 Hawthorn)
  - 디자인 토큰(목업 README): Ink #0F172A, Harbour Navy #1E3A5F, Eucalyptus #2F855A, Sandstone #C8A97E, Sky #3B82F6, Amber #D97706 등, 8pt 간격, 카드 radius 12px
  - 프론트엔드 코드: 웹 `frontend/`(페이지 19개), 모바일 `mobile/`. 실행하면 볼 수 있음
  - 로고 시안, Figma 링크 없음. 목업은 HTML이라 사이트용 그래픽으로 다시 그리기 쉬움. 단 데이터는 가상
- 이하 12/05 기록 (1.0)
- **없음.** 이미지 파일, 로고, 스크린샷, 목업, Figma 링크, 영상, 프론트엔드 코드(React/Next/Vue, CSS, 디자인 토큰) 모두 없음 (최종 zip 91개 파일 중 .py/.md 외에는 .env.example, Dockerfile, alembic.ini, catalogue.json, script.py.mako, pyproject.toml, 셸 스크립트 2개뿐)
- 실행하면 볼 수 있는 화면 (코드상, 실행 안 함)
  - FastAPI 자동 API 문서 `/docs` (README "http://localhost:8000/docs")
  - 서버가 문자열로 만드는 최소 HTML: 매물 브로슈어(`p2_api.py` `/listings/{id}/brochure`, Arial, 헤더 배경 = 브랜드 키트 색), 중개사무소 사이트 목록(`/site/{token}`), 동네 SEO 페이지·매물 마이크로사이트(`p3_misc.py`, schema.org JSON-LD, "Some images are virtually staged" 표시), 영상 메시지 페이지(`/vm/{token}`), 수신거부 페이지(consent.py)
- 색 값으로 남은 것: 브랜드 키트 기본값 primary `#14213D`(진한 남색), accent `#E85D4A`(산호 주황) (`models/p1.py`, `p1_platform.py`). 고객 브랜드 기본값일 뿐 EstatePulse 제품 디자인 시스템 아님

#### 근거 없거나 문서끼리 안 맞는 부분
- **12/08 기준**
  - 근거 문서 문제(4장 34번)는 EstatePulse에 대해 해소: 1.0 문서 5개, v2 문서 4개가 모두 있음
  - v2 README "Status: complete", "227/227 features"와 같은 README의 "출시 전 사람이 해야 할 일" 13줄이 함께 있음. "complete"는 코드 기준이고, 포털·전화·WhatsApp·신분 확인·데이터·신탁 감사가 전부 미계약
  - 목업 데이터("첫 응답 중앙값 41초", "에이전트가 밤새 문의 23건 응답, 인스펙션 6건 예약")는 가상. 수락 테스트 "60초 안에 응답·예약"도 stand-in 위 결과
  - 가격: 1.0 문서는 사용자당 A$99~399, v2 문서는 자사 가격 없음. 12/07 출시 임시가와 단위·금액 모두 다름
  - v2 Concept 표지 "Owner, Formee", BuildPulse·CarePulse 문서는 "Director, SCEI and Formee". 대표님 직함 표기가 문서마다 다름(사소함)
- 이하 12/05 기록 (1.0)
- 근거 문서 부재: README가 "네 개의 승인된 문서"(Architectural System Document 15장 수락 테스트, Concept Document 6장 프리셋, Benchmarking Report 176개 기능, Stakeholder Deck)를 근거로 들지만 폴더에 하나도 없음. 176개 기능 목록이 어떤 벤치마크에서 왔는지 확인 불가
- "All 176 features are built": 라우트와 로직은 있지만 외부 서비스가 필요한 기능 상당수(포털 송출, 소셜 게시, 광고, 음성, 신분 확인, 회계, 영상, 이미지 보정, 법인 조회)는 stand-in 위에서만 "built". README의 Going live 표가 이를 인정하므로 거짓은 아니지만, 사이트 문구로 "176 features"를 쓰면 과장
- 최종 README 안의 오래된 문장: Phase 0 부분 "Channel adapters are stand-ins... real SMS, email and WhatsApp adapters arrive in Phase 1"과 "Procrastinate worker wiring lands with Phase 1"이 그대로 남아 있지만, 최종본에도 실제 어댑터와 Procrastinate는 없음. 또 "42 tests pass", "62 tests pass" 같은 단계별 숫자가 최종 README에 남아 맨 위 "99 tests"와 섞여 읽힘
- `.env.example`의 `EP_BUILD_PHASE=0`: config 기본값은 4인데 README 안내대로 `.env.example`을 복사하면 Phase 1~4 기능 전부가 "available: false"가 되어 켤 수 없음
- 버전 표기 불일치: pyproject `version = "0.1.0"`, description "(Phase 0: Foundations)" vs main.py `VERSION = "1.0.0"`, README 제목 "EstatePulse 1.0". main.py docstring도 아직 "(Phase 0: Foundations)"
- `adapters_mode = "live"` 설명("live requires provider credentials per adapter")과 달리 live로 바꿔도 웹훅 HTTP만 실제로 바뀜. 나머지 실연동 코드 없음
- "Azure Australia East" 스택 주장: 설정 검사와 Dockerfile 주석뿐, 인프라 코드 없음
- 영상 렌더 stand-in URL이 `https://media.estatepulse.dev/...`: 실제 도메인 소유 여부 미확인(가짜 주소일 가능성)
- 이름: 폴더명은 CRM_EstatePulse, 코드·README 모두 "EstatePulse". 대외 이름 확정 문서 없음

#### 업종
- 부동산 한 업종(호주). 그 안에서 주거 매매, 임대 관리, 상업, 분양 개발, 구매자 대리인, 프랜차이즈를 프리셋으로 나눔
- 허브 산업: **Real Estate**에 넣는 것이 자연스러움 (`data.js` Real Estate에는 현재 Plotara 하나). 새 산업은 불필요. 다만 같은 "~Pulse CRM" 계열(BuildPulse, CarePulse, EduPulse, RetailPulse, kinderpulse, Hospitalitypulse)이 여러 업종에 있어, 허브에서 "업종별 CRM" 시리즈로 묶을지 각 산업에 흩을지 결정 필요

#### 겹침
- **Plotara (기존 허브 Real Estate, 5장 기록 표 13행): 같은 산업, 정반대 쪽.** 꼼꼼히 비교한 결과
  - 사용자: Plotara = 집 **사는 사람**(구매자, 집주인, 투자자) 중심 B2C + 중개인은 성과형 파트너 / EstatePulse = **중개사무소 내부 업무**용 B2B CRM
  - 겹치는 기능
    - 시세 추정: Plotara M5 AVM(80% 범위, 비교 사례, PDF 리포트) ↔ EstatePulse D1 비교 매매 CMA(VIC 10% 범위 안), D2 공개 가치 추정 페이지
    - 투자자 지표: Plotara 임대료·수익률·LVR·에퀴티 빌더(M21) ↔ EstatePulse J3 투자자 프로필(수익률, LVR), J4 투자·임대 계산기
    - 중개인 대상 판매: Plotara Agent Starter/Professional 좌석, Agency 좌석 요금(M20) ↔ EstatePulse 전체가 중개사무소용. **같은 고객(중개사무소)에게 두 제품이 다른 값으로 접근**하게 됨
    - 매물 데이터: Plotara M26 매물 통합 검색(타 포털·중개사 매물 모으기, 법률 잠금) ↔ EstatePulse I2 REA/Domain 송출, B2 포털 웹훅, H1 중개사무소 사이트 검색
    - 집주인 연락: Plotara M26 집주인 연락 3방식(TCPA/DNC/Spam Act 위험 명시) ↔ EstatePulse D3 집주인 월간 업데이트, D5 파워 다이얼러(DNCR 차단)
    - 대출·보험·시공: Plotara 핵심 수익원 ↔ EstatePulse는 J6 파트너 소개(동의 기록)만. 겹침 적음
  - 지역: Plotara 10개국 / EstatePulse 호주 전용
  - 결론: 직접 경쟁보다는 **한 쌍(구매자 쪽 Plotara + 중개사무소 쪽 EstatePulse)**으로 보여 줄 수 있음. 단 두 폴더가 서로를 언급하지 않음(근거 없음). 중개인 요금 정책은 반드시 하나로 정해야 함
- **Pulse (우리 팀 AI 소셜미디어 제품, 5장 기록 표 18행): 이름과 기능 둘 다 겹침.**
  - 이름: "EstatePulse"의 "Pulse"가 우리 실제 운영 제품 Pulse와 같음. 새 13개 중 ~Pulse가 7개(BuildPulse, CarePulse, EduPulse, EstatePulse, Hospitalitypulse(2), RetailPulse, kinderpulse)라 고객이 "Pulse의 업종판"으로 오해할 가능성 큼
  - 기능: EstatePulse Social Studio(G1~G10)는 Facebook·Instagram·TikTok·LinkedIn 게시, AI 게시물·릴 대본, 세로 영상, 예약·승인, 소셜 분석으로 **Pulse의 핵심 기능과 직접 겹침**. 단 EstatePulse 쪽은 stand-in이라 실제 게시 안 됨
- **BlueGen (5장 기록 표 5행):** 리드 운영. EstatePulse C(AI 리드 생성)·B(리드 배분)·D5 다이얼러·DNCR, Spam Act 동의 검사가 BlueGen의 "정리된 명단 + 사람 승인 발송"과 개념이 겹침. 업종이 다름(BlueGen은 어린이집·요양·리테일·치과·칼리지)
- **Crew OS (5장 기록 표 15행):** Crew OS 업종 템플릿 20개에 real estate, property management가 있음. EstatePulse S2 에이전트 라이브러리(자율 상한), S3 노코드 에이전트 빌더, 승인 대기열이 Crew OS의 "자율 수준 + 예외 대기열"과 같은 개념
- **Watchdog (5장 기록 표 3행):** 위험 AI 도구는 승인으로, 해시 체인 감사 로그, 킬 스위치에 가까운 토글. 개념 겹침(EstatePulse는 자기 안의 AI만 통제)
- **HR Module (5장 기록 표 14행):** EstatePulse Q5 채용·온보딩 체크리스트, P5 에이전트 정산이 소규모로 겹침
- **새 13개 폴더**
  - CRM_BuildPulse, CRM_CarePulse, CRM_EduPulse, CRM_RetailPulse, CRM_kinderpulse, CRM_Hospitalitypulse 2, Hospitalitypulse: 폴더 목록만 보면 BuildPulse·CarePulse에 `Phase0_Foundations`, `Phase1_Core_CRM` 같은 같은 이름의 zip이 있어 **같은 틀로 만든 업종별 CRM 시리즈일 가능성이 높음**(내용은 확인 안 함). 공통 기반(테넌시, 동의 guardian, 토글, 감사)을 공유하는지는 각 담당 초안과 대조 필요
  - ClinicOS, Iceman, Picker, Reception 24:7, SoloPilot: 이름상 겹칠 수 있음(확인 안 함). Reception 24:7은 이름상 EstatePulse의 AI ISA·음성 에이전트(문의 즉답·예약)와 겹칠 수 있음(확인 안 함)

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing의 AI CRM 에디션, Real Estate 페이지에 교차 노출. 아래 업종 제안은 12/05 검토 기록
##### Tool row (업종 페이지)
- name: EstatePulse (이름 확정 전. Pulse와의 관계 결정 필요)
- short-name chip: EstatePulse
- summary: A CRM for Australian real estate agencies, with compliance built in.
- desc: Leads, listings, inspections, rentals and trust accounts in one system for your agency, with consent, DNCR and underquoting checks on every message before it goes out.
- highlights
  - [Answer enquiries fast, "Portal and web enquiries get a reply and an inspection time, and harder questions go to an agent.", message-circle]
  - [Checks before anything is sent, "Every email, SMS, post and ad is checked for consent, opt-outs and fair housing wording first.", shield-check]
  - [Set up for how you work, "Switch modules on for sales, rentals, commercial or projects, office by office.", toggle-right]

##### Tool page
- hero desc: EstatePulse brings an agency's daily work into one place: leads and enquiries, listings and vendor reports, inspections, contracts, rentals and trust accounts. Messages, posts and ads pass the same compliance checks before they go out, and the decisions that matter stay with your people.
- journey (단계 예시: 리드에서 정산까지)
  1. Capture: enquiries from portals, your website, open homes and social lead ads land in one inbox
  2. Respond: an AI assistant replies and offers inspection times. Negotiation and legal questions go to an agent
  3. List: listing checklist, price guide record, vendor report link and agreements for e-signing
  4. Contract: offers ranked, identity checks completed before any contract is sent, cooling-off dates by state
  5. Manage: rentals, maintenance, inspections and trust accounts after the sale or lease
- features
  1. Leads routed to the right agent · "Enquiries are assigned by your rules and move on if no one responds in time." · Round robin, listing agent or shared pool · Time limits with automatic hand-on · Lead source tracked
  2. Compliance on every message · "Consent, sender details, opt-outs and DNCR are checked when a message is queued and again when it is sent." · Withdrawn consent stops queued messages · STOP replies honoured · Price wording checked against the price guide
  3. Rentals and maintenance · "Rent roll, arrears reminders, inspections and repairs follow each state's rules." · State notice periods · Urgent repairs flagged · Notices issued only by a person
  4. Trust accounts · "Ledgers that cannot go below zero, with reconciliation that must balance before sign-off." · Sequential receipts · Reversals instead of edits · Sign-off by the licensee
- ai cards: AI enquiry replies, listing descriptions and post drafts, call summaries, a copilot over your own data. 모두 "drafts for your team to check" 표현
- audience cards: Sales agencies / Property managers / Commercial and project teams
- FAQ
  - Q: Who is EstatePulse for? A: Real estate agencies in Australia, from single offices to franchise groups, including property management, commercial and project sales teams.
  - Q: Does the AI send messages on its own? A: Only within the limits you set. Replies and posts go through the same compliance checks, and risky actions wait for a person to approve.
  - Q: Can I turn off features we do not use? A: Yes. Each office can switch modules on or off. A small set of compliance features always stays on.
  - Q: Where is our data kept? A: EstatePulse is designed to run in Australian Azure regions.
- 빼야 할 주장: "176 features built", "99 tests", "answered in under 60 seconds", REA·Domain·Meta·TikTok·LinkedIn·Xero·MYOB를 연결된 것처럼 쓰는 것(전부 파트너 승인·키 필요), "trust accounting compliant" 또는 신탁 시스템 대체(감사인 검토 전), ISO 27001·SOC 2(계획), 주별 법 준수 보장(변호사 확인 전), AI 음성 에이전트가 바로 전화 받는다는 표현(STT/TTS 없음), 번역 기능(stub), 화면·앱 캡처(UI 없음)
- 아이콘: message-circle, shield-check, toggle-right(이미 icons.js에 있음), building-2, house-heart, coins 재사용 가능

#### CEO에게 확인할 것
- (12/08) 가격: 1.0 문서의 사용자당 A$99 / 249 / 399를 유지할지, 12/07 출시 임시가 US$49 / 99 / 199(고정 월액)를 쓸지
- (12/08) 출시 준비: README의 출시 전 필요 항목 13개(REA·Domain 계약, Meta 인증, 호주 번호, DNCR, 신분 확인, 부동산 데이터 라이선스, 신탁 감사 등) 중 진행 중인 것이 있는지. 허브에 "available"로 올릴지
- (12/08) 근거 문서는 이번 폴더로 받음(1.0 문서 5개 + v2 문서 4개). 아래 12/05 질문 중 문서 요청은 해결
- README가 근거로 든 문서 4개(Architectural System Document, Concept Document, Benchmarking Report, Stakeholder Deck)를 받을 수 있는지. 지금 폴더는 코드뿐이라 가격, 대상, 로드맵 근거가 없음
- 이름: "EstatePulse"와 다른 ~Pulse CRM들이 우리 운영 제품 Pulse의 업종판인지, 별개 제품인지. Social Studio 기능이 Pulse와 겹치는데 Pulse에 맡길지
- Plotara와 관계: 같은 Real Estate 안에서 Plotara(구매자 쪽)와 EstatePulse(중개사무소 쪽)를 한 쌍으로 보여도 되는지. 중개인·중개사무소 요금은 어느 제품 기준인지
- 가격: 폴더에 없음. 사무소당, 사용자(좌석)당, 모듈·프리셋별 중 어떤 방식인지
- Phase4_Complete와 v2 중 v2가 최종인지 (차이는 Dockerfile·pyproject 배포 수정뿐)
- 실제 연동 계획: REA/Domain 파트너 계약, Meta 앱 심사, SMS·통신사, 신분 확인(DVS), 신탁 감사인 검토 중 진행 중인 것이 있는지

#### 가장 큰 리스크
- (12/08) v2는 웹·모바일 화면과 실연동 어댑터까지 있어 가장 완성도 높아 보이는 CRM 중 하나지만, 실제로 쓰려면 포털·전화·WhatsApp·신분 확인·부동산 데이터·신탁 감사 계약이 모두 필요하고 하나도 없음. 신탁 회계, AML, 주별 중개 규정처럼 법적 책임이 큰 영역이라 "complete"가 출시 가능으로 읽히면 위험
- (12/05 기록) 코드가 "176개 기능 완료, 99개 테스트 통과"를 내세우지만 포털·문자·소셜·광고·신분 확인·회계 연동은 전부 가짜이고 AI는 키 없이 stub, 화면도 없음. 여기에 신탁 회계, AML, 주별 임대·중개법처럼 틀리면 중개사무소가 면허 처분을 받을 수 있는 영역을 "자동 준수"처럼 보이게 쓰면 과장 광고와 법적 책임 위험이 큼. 또 이름(Pulse)과 Social Studio 기능이 우리 운영 제품 Pulse와 겹치고, 같은 Real Estate 산업의 Plotara와 중개인 고객·요금이 충돌함

### 2-14. HospitalityPulse (Hospitalitypulse, CRM_Hospitalitypulse 2)

#### 12/08 업데이트 (Others_CRM_261208)
- 새 폴더: `Others_CRM_261208/Hospitality (HospitalityPulse)/` (파일 66개). 아래는 이 폴더 기준이고, 12/05에 적은 내용은 "v1.2 빌드"로 남겨 둠
- **이전 폴더 두 개(원본, "2")의 풀린 코드 182개 = 새 폴더의 `HospitalityPulse_Complete.zip`** (`diff -rq` 차이 0). 이 zip은 `latest build/code/`와 `Archive/code/`에 같은 파일로 두 번 있음(md5 일치). 즉 12/05에 읽은 v1.2 빌드가 그대로 보관됨
- **v1.2 빌드의 단계 zip 11개와 근거 문서가 새로 들어옴** (`Archive/code/` Phase0 ~ Phase3 Increment, `Archive/docs/` 01 Benchmark ~ 04 Stakeholder Deck의 v1.0~v1.3 판들). 12/05에 "README가 근거로 들지만 폴더에 없음"이라고 적은 문서
- **v1.3부터 코드를 새로 짬.** `v1.3_Phase4_Code` → `v1.3.1_Code` → `v1.3.2_Complete` → **`v1.4.0_Complete`(최종, 23MB)**. v1.2와 공통 경로는 182개 중 31개뿐. README 스스로 "v1.2 빌드(`HospitalityPulse_Complete.zip`, 212 features, 170 tests)를 빌더 팩에 받지 못해서 플랫폼 코어(Increment 4.0)를 이 코드베이스에 다시 만들었다"고 밝힘
- **v1.4.0에서 늘어난 것:** 기능 스위치 212 → **227개**, **웹 화면 생김**(직원 웹 앱, 투숙객 포털, 예약 위젯과 `embed.js`), 화면 캡처 56장, 매뉴얼 3종(User Guide, Administrative Manual, Data Entry Guide)
- **테스트:** v1.2 170개 → v1.3 계열 새로 시작: 51 → 79 → 92 → **106(백엔드) + 27(프론트)**. 직접 센 값과 README 모두 일치
- **AI:** Azure OpenAI 또는 오프라인 stand-in 둘만 허용(다른 공급자는 기동 거부). 기본값 `offline`
- **데모 데이터가 말레이시아**(MYR, 페낭 투어). 리전은 호주(australiaeast)와 동남아(southeastasia)
- **가격:** 새 `Pricing_and_Subscription_Benchmark`(12/06)는 **틀만 있고 금액은 전부 "[TBC - proposed for approval]"**, 경쟁사 값도 전부 "[TBC]"(조사 안 함). 요금 단위는 "property per month"로 정함
- 클라우드 전용 문제 없이 폴더 전체를 읽음

#### 읽은 파일
- **12/08 폴더 구성:** `Archive/code/`(v1.2 zip 12개: Phase0, Phase0 v2, Phase1 Increment1·2·Complete, Phase2 Increment1~4·Complete, Phase3 Increment1, Complete), `Archive/docs/`(01 Benchmark 3벌, 02 System Architecture v1.0~v1.3, 03 Concept v1.0~v1.3, 04 Deck 2벌, v1.3 Concept Design·System Architecture·Deck·Builder Document docx·pdf·md, Benchmark Template docx·pdf·md), `latest build/code/`(zip 5개), `latest build/docs/`(v1.3 설계 문서 사본, v1.3.2·v1.4.0 매뉴얼, 가격 벤치마크, `v1.3.2_Complete.zip` 사본(md5 일치))
- 같은 이름 문서가 `Archive/docs`와 `latest build/docs`에 둘 다 있는 경우 docx·pptx 7개는 md5만 다르고(크기 차이 1~7바이트) **텍스트는 같음(직접 비교)**. pdf·md는 md5 일치
- **v1.2 단계 zip 관계:** 파일 수 74(Phase0) → 83 → 104 → 116 → 129 → 139 → 147 → 154 → 162 → 168 → 176 → 182(Complete). Complete = 이전 폴더 코드
- **v1.3 이후 zip 관계:** 누적. v1.3 51 → v1.3.1 93 → v1.3.2 104 → v1.4.0 185 코드 파일(지운 파일 단계마다 0~1개). v1.4.0 패키지 = `code/` + `docs/new_v1.4.0`(매뉴얼 + 화면 캡처 56장) + `docs/new_v1.3.2` + `docs/design_v1.3`
- 테스트 개수(직접 셈): 테스트 함수 v1.3 47 / v1.3.1 75 / v1.3.2 88 / v1.4.0 102 + parametrize 1곳 5케이스(+4) = 51 / 79 / 92 / 106. 앱 코드의 `test_connection`(API 함수)은 제외. 프론트 `it/test` 27. 전부 README와 일치
- 정독: v1.4.0 패키지 README·코드 README(재구축 이유, 증분 표, 남은 일), `.env.example`, `app/adapters` 목록, 프론트 폴더 구성, 가격 벤치마크(문서 통제, 플랜 표), 화면 캡처 목록과 02 Home 직접 확인
- **이하 12/05에 쓴 내용 (v1.2 빌드, 지금은 `HospitalityPulse_Complete.zip`)**
- 경로: `Others_261204/Hospitalitypulse/` 와 `Others_261204/CRM_Hospitalitypulse 2/` (작업 사본에서 읽기만 함. 실행, 설치, 빌드, 테스트 안 함)
- **두 폴더는 완전히 같은 사본.** 182개 파일 전부 md5를 경로 순서대로 뽑아 비교(`cmp`): 파일 목록과 내용 100% 일치. 메인 세션의 `diff -rq` 결과와 같음. 그래서 제품 섹션은 하나로 씀. "CRM_Hospitalitypulse 2"는 이름 뒤 " 2"가 붙은 동기화·복사 사본으로 보임
- zip 없음. 풀린 파이썬 프로젝트 하나(파일 수정 시각 2026-11-29). Archive 폴더 없음. 문서(docx, pptx, pdf) 없음, 이미지 없음
- README가 근거로 드는 "01 Benchmark, 02 System Architecture, 03 Concept, 04 Stakeholder Deck (29 November 2026)"은 **이 폴더에 없음**. 다른 새 폴더(CRM_EduPulse)의 Gap Analysis 문서가 이 제품을 `HospitalityPulse_Complete.zip`이라는 이름으로 벤치마크한 기록이 있어, 원래 zip으로 전달된 코드로 보임
- 정독: README.md(257줄, 전체), docs/platform-access.md, .env.example, .github/workflows/ci.yml, Dockerfile, pyproject.toml, alembic.ini, scripts/dev_db.sh, scripts/seed_pilots.py, app/main.py, app/core/config.py, catalogue.py, catalogue.json(구조·212개 기능 집계), hookset.py, decisions.py, regions.py, integrations.py, runtime.py, app/seeds/pilot_profiles.py, app/edge/main.py, app/ai/gateway.py(앞 절반), guardrails.py(정규식 부분), adapters 전체(클래스 목록 + payments.py, phase2.py, distribution.py, growth2.py 앞부분, messaging.py), infra/main.bicep(리소스 목록) + params 6개 중 au, migrations 0001·0011, tests/conftest.py, tests/test_phase3_inc1·inc2(테스트 목록과 앞부분)
- 훑어봄(grep 위주): app/modules/* 서비스·라우터 21개 묶음(가짜 어댑터 연결 지점, 가격 단어), models_p1~p10(테이블)
- 규모: app 파이썬 131파일 약 17,700줄 + catalogue.json 3,732줄, 테스트 약 3,700줄(21파일), 마이그레이션·스크립트 약 430줄. DB 테이블 156개, API 엔드포인트 데코레이터 약 290개
- 허브 비교: `formee-hub/data.js`에 이 제품 없음(브리프 확인 기준)

#### 무엇인지
- **12/08 기준 (v1.4.0):** 호텔, 예약, 투숙객, 투어, 행사, 다이닝, 운영을 다루는 숙박·관광 AI-first CRM. v1.2의 "CRM 백엔드"에서 **호텔 운영 화면(예약, 객실·하우스키핑, 요금·채널 가격 일치, 야간 감사, 근무표)과 투숙객 포털, 홈페이지용 예약 위젯**까지 넓어짐. 기능 스위치 227개, 에이전트 자율 L0~L3과 승인 대기열, 테넌트 브랜드 키트(로고·색·도메인)
- 아래 12/05 내용은 v1.2 설명
- **호텔·리조트·레스토랑·바·이벤트 장소·여행사용 "AI 우선, 소셜 우선" CRM의 백엔드 API.** README 첫 줄 그대로 "AI-first, social-first CRM for hotels, resorts, restaurants, bars, venues, events and travel operators"
- 한 시스템 안에 손님 프로필(CRM), 대화형 예약 AI(웹챗·WhatsApp·전화), 소셜 미디어 게시·DM 수신함, 마케팅 자동화, 단체·기업·웨딩 영업(제안서·계약·BEO), 매출 예측, 로열티·리뷰, 컴플라이언스를 다 넣음. 기능 카탈로그 212개, 21개 모듈(A~U)
- 같은 회사의 "Pulse 제품군" 중 하나: 코드가 `pulse-hooks/2.1`이라는 공통 이벤트 규격을 정의하고 retailpulse, estatepulse, edupulse, kinderpulse, carepulse, buildpulse의 기본값까지 같이 들고 있음(app/core/hookset.py). README는 "RetailPulse와 같은 스택·패턴"이라고 명시
- 이름은 확정 아님: 결정 D-6 "HospitalityPulse, working name pending trademark check"
- 용어 설명
  - PMS: 호텔 객실·예약 관리 시스템(Mews, Oracle OPERA 등). POS: 식당 계산대 시스템(Square, Toast)
  - OTA: Booking.com, Expedia 같은 온라인 여행사. GDS: 여행사용 예약 네트워크(Amadeus)
  - RMS: 객실 요금 추천 시스템(IDeaS, Duetto). BEO: 행사 주문서(시간표·메뉴·인원·배치도)
  - Regional stamp: 나라별로 따로 띄우는 서버 묶음. 여기선 us, ca, uk, au(NZ 포함), asia(싱가포르), jp 6개
  - RLS: PostgreSQL의 행 단위 보안. 테넌트(고객사) 데이터가 섞이지 않게 DB에서 막음

#### 누구를 위한 것인지
- 업종 프리셋 5개(catalogue.json presets): Hotel and resort, Restaurant and bar group, Venue and events, Travel and tourism operator, Enterprise hospitality group
- 대상 국가: 미국, 캐나다, 영국, 호주, 뉴질랜드, 말레이시아(및 동남아), 일본 (결정 D-4, regions.py). **호주 단독이 아니라 7개국 동시 전제**
- 사용자: owner, admin, manager, staff, readonly 역할(security.py) + 손님(게스트 포털, 매직 링크) + 웨딩·행사 플래너(30일 링크 포털)
- 파일럿: `app/seeds/pilot_profiles.py`에 **실제 회사 이름**으로 목표 10곳 + 백업 7곳 + 가상 1곳(예: Lettuce Entertain You, Union Square Hospitality Group, Solotel, YTL Hotels, Hoshino Resorts 등). 코드 주석이 "No contact has been made", "seed/demo tenant profiles and test scenarios ONLY"라고 명시. 데모 테넌트 이름은 "DEMO · <회사명>"으로 만들어짐(scripts/seed_pilots.py)
- 외부 판매 SaaS 전제: 요금제 4개(starter, growth, scale, enterprise), 고객사 프로비저닝 API, 국가별 서버

#### 핵심 특징
- 한 손님 기록에 모든 채널: 웹챗, WhatsApp, SMS, 이메일, 전화, Facebook·Instagram DM, OTA 메시지가 하나의 수신함과 손님 프로필로
- AI 에이전트가 예약까지: 객실·테이블 예약 에이전트, 컨시어지, 고객지원, 단체 RFP 접수, 웨딩 상담, 가격 협상 에이전트. 단 금액·환불·크레딧은 자율 수준(L0~L3)과 승인 대기열로 사람에게
- AI 안전 규칙이 코드에 있음: 가격은 도구 결과에서만, 알레르기 "free" 주장은 승인된 지식에서만, 카드번호 마스킹, 프롬프트 인젝션 표시(guardrails.py)
- 기능 하나하나 켜고 끄기: 212개 기능 토글(요금제 → 프리셋 → 조직 → 브랜드·호텔 → 아울렛 순서, 의존성 검사)
- 데이터 거주(residency) 설계: 6개 지역 서버, Azure OpenAI는 지역 배포만(Global 금지), 일본 데이터는 일본 안에(APPI)
- AI는 Azure OpenAI 한 곳만 + 오프라인 규칙 기반 대체. 다른 AI 주소는 시작 시 거부

#### 주요 기능
README와 catalogue.json의 21개 모듈 기준(괄호는 카탈로그 코드). 212개 전부 "delivered"로 등록됨
- A 플랫폼: 멀티 호텔·아울렛 테넌시, 역할, 기능 토글, 감사 로그, 샌드박스(데모 조직 복제 후 운영 반영), 직원 모바일 백엔드(푸시)
- B 손님 데이터: 통합 프로필 + AI 요약, 동일인 병합(되돌리기 가능), 선호·알레르기·기념일, CSV 가져오기 AI 매핑, 데이터 웨어하우스 내보내기
- C 연동: Mews PMS(첫 커넥터), Oracle OPERA(OHIP), Amadeus GDS, Square POS, 예약엔진 웹훅, Booking.com·Expedia 메시지, RMS(IDeaS·Duetto·Atomize), 이벤트 플랫폼(Cvent·Delphi·Tripleseat), Rezdy 투어
- D 리드 생성 에이전트: 리드 오케스트레이터, 댓글 → DM 전환, 리드폼 즉시 응답, RFP 접수, 웨딩 에이전트, 리드 점수, 기업·여행사 잠재고객 발굴(국가별 콜드메일 규칙), 크리에이터(인플루언서) 검색, 추천인 제도, AI 검색엔진 노출용 schema.org·llms.txt
- E 소셜 허브: Facebook, Instagram, LinkedIn, TikTok 계정 연결, AI 콘텐츠 스튜디오, 승인 후 최적 시간 예약 게시, 댓글·DM 수신함, AI 댓글 관리, Meta 리드 광고, 소셜 리스닝, UGC 사용 권한 받기
- F 대화형 예약: 예약·테이블·컨시어지·지원 에이전트, 웹챗·WhatsApp·SMS, AI 고지, 번역, Stripe 결제 링크(보증금)
- G 음성: Azure Communication Services 전화 응대(AI임을 밝히고 녹음 동의 먼저), WhatsApp 음성 메모 받아쓰기, 예약 재확인 전화, 직원 음성 명령
- H 협상·패키지: 요금 정책 엔진(최저가 = BAR x % 와 RMS 최저가 중 높은 쪽), 협상 에이전트(최저가는 절대 노출 안 함), 단체 견적, 패키지 마진 검사, 업셀
- I 마케팅 에이전트: 이메일·SMS·WhatsApp 템플릿, AI 카피라이터, 프롬프트 한 줄로 캠페인 초안, 여정 자동화 8종, A/B 테스트, 동의·수신거부·빈도 제한(7일 3회)·야간 금지(21~09시), 최적 발송 시간, 다음 행동 추천, AI 이미지, 유료 광고 예산 이동
- J 세분화·예측: 규칙·자연어 세그먼트, RFM, 재방문·노쇼·취소 확률, 할인 민감도, 기념일 감지
- K 개인화·손님 경험: VIP·알레르기 도착 알림, 온라인 체크인(여권 암호화), 일정 추천, 객실 요청 → ALICE·HotSOS 등, 게스트 포털, 룸서비스 주문, 팁
- L 로열티·리뷰: 포인트·등급·유료 클럽, 기프트카드(국가별 최소 유효기간), 리뷰 요청(리뷰 게이팅 없음), 리뷰 답글 에이전트, 설문 NPS, 경쟁사 평점 비교, 챌린지
- M 서비스: 통합 수신함, AI 분류, SLA 큐, 직원 인계, 서비스 회복 보상, 분실물, 대화·통화 품질 점수
- N 단체·기업·행사 영업: 계정·기회·파이프라인, 객실 블록, 행사장 다이어리, 제안서·계약(사람 승인 필수), 전자서명, BEO, 결제 일정·인보이스(Xero), 기업 요율, 영업 시퀀스, 플래너 포털, 딜 위험
- O 매출 인텔리전스: 90일 객실 예측(점유율·ADR·RevPAR), 커버 수 예측, 이벤트 파이프라인, 페이스, 직판 vs OTA, 자연어 분석, 매일 GM 브리핑, 경쟁 세트 지표(MPI·ARI·RGI)
- P 레스토랑·바: 테이블 예약, POS 연결, 노쇼 카드 홀드, 프라이빗 다이닝, 티켓 행사, 배달 플랫폼, 메뉴 엔지니어링, 바 탭(연령 확인)
- Q 여행·투어: 투어 상품·출발편, 여행사·DMC 요율, 픽업·추가상품, 다일 일정, 날씨 취소
- R AI 에이전트 상거래: ChatGPT 같은 AI 비서용 예약 API(`agentic` 스코프), 에이전트 간 서명된 오퍼, MCP 서버, Google 호텔 가격 피드
- S 컴플라이언스: 채널·목적별 동의, 열람·삭제 요청, 카드 마스킹, 사기 탐지, SMS 발신자 등록, 국가별 주류 문구 차단
- T 연동·확장: 결제, 서명 웹훅, 앱 마켓플레이스, 회계, 광고 플랫폼, Zapier·Make·n8n, Wi-Fi 포털, M365·Google Workspace
- U AI 워크스페이스: 코파일럿, 에이전트 스튜디오(커스텀 에이전트, L2까지), 에이전트 템플릿, "디지털 직원", 프롬프트 단축어
- README의 Phase 0~3, increment 1.1~3.2는 **개발 단계**이지 제품 모듈이 아님

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (12/06 Pricing Benchmark는 틀만, 금액 전부 TBC, 단위는 숙소당 월)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품), **폴더에 가격이 없어 대표님 12/07 메일 CRM 출시가(A)를 임시 표기**

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **HospitalityPulse** | Starter | $49 | $39 | $468 | Save 20% | 폴더 가격 없음, 12/07 메일 출시가 임시 |
|  | Growth | $99 | $79 | $948 |  |  |
|  | Scale | $199 | $159 | $1,908 |  |  |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | |  |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 없음 (12/08 폴더 전체 확인. 참고: 새 `HospitalityPulse_Pricing_and_Subscription_Benchmark.docx`·`.pdf`(12/06)는 요금표 틀만 있음)
  - 플랜 Starter / Growth / 그 위 단계(Concept v1.3 14장 기준), 과금 단위 "Price per property per month", 연간가, 포함 사용량 칸이 모두 **"[TBC - proposed for approval]"**
  - 문서 통제란: "No competitor research has been done: every competitor value is [TBC]. HospitalityPulse prices have not been set"
  - 다른 문서의 금액은 경쟁사 참고가만(01 Benchmark: Toast IQ Grow US$499/월 "reported")
  - 12/07 출시 임시가(CRM 툴 US$49 / 99 / 199)와 비교할 자사 가격 없음. 단위는 "숙소(property)당 월"로 정해져 있음
- 이하 12/05 기록 (v1.2): 요금제 이름만 있음: `app/core/catalogue.py` `PLANS` = starter / growth / scale / enterprise (요금제별로 쓸 수 있는 기능 모듈 범위만 정의, 금액 없음). `app/core/models.py` 조직 기본 플랜은 `growth`. Stripe price, 구독 금액 상수 없음. README, docs, .env, 테스트 어디에도 판매 금액 없음
- 참고가만 (판매 가격 아님)
  - AI 비용 단가 설정(config.py): 1k 토큰당 마이크로달러 fast 150/600, standard 2,500/10,000, reasoning 10,000/40,000, embed 20. 브랜드당 월 AI 예산 기본 US$200(`ai_default_monthly_budget_micros`). 음성 받아쓰기 비용은 "(verify pricing)" 근사값
  - 가짜 예약엔진 샘플 객실가: Deluxe King MYR 520/박, Sea View Suite MYR 890/박(adapters/distribution.py)
  - Stripe는 손님 결제(보증금, 결제 링크, 카드 홀드)용이지 이 SaaS 구독 결제용이 아님
- 숫자 (전부 코드의 설정값·규칙, 실측 아님)
  - 212개 기능(AI 110, Auto 91, Core 11), 21개 모듈, Phase 1 94개, Phase 2 93개, Phase 3 24개, 대표 기능(star) 4개: 훅 레이어, AI 음성 접수, 자율 협상 에이전트, 매출 예측
  - 6개 지역 서버, 7개국, 연동 대상 23개(integrations.py)
  - 마케팅 빈도 7일 3회, 야간 21~09시 금지, 이메일 반송 2% 또는 불만 0.1% 넘으면 캠페인 정지, 광고 예산 하루 최대 20% 이동, 예측 구간 80%/95%, 재확인 전화 10~20시, 에이전트 결제 대기 15분 후 취소, 20실 이상 단체는 영업팀으로
- 성과 숫자(전환율, 매출 증가, 고객 수) 주장은 **없음**. 좋은 점

#### 규정/컴플라이언스 주장
- 인증(ISO, SOC 2, PCI DSS) 주장 **없음**. 카드는 "Stripe가 결제 페이지를 호스팅, 카드 데이터 미저장"으로 설계
- 지역별 법 이름을 코드에 명시(regions.py): 미국 주 개인정보법·TCPA, 캐나다 PIPEDA·퀘벡 Law 25·CASL, 영국 UK GDPR·DPA 2018·PECR, 호주 Privacy Act 1988, 뉴질랜드 Privacy Act 2020, 말레이시아·싱가포르 PDPA, 일본 APPI. **준수 주장이라기보다 지역별 규칙의 설계 근거로 적혀 있음**
- 콜드 B2B 메일 국가별 규칙(D8): 미국·말레이시아·싱가포르·영국 기업은 수신거부 방식, 캐나다·호주·뉴질랜드·일본은 동의 또는 공개된 업무 주소 필요. README가 스스로 "(local counsel to confirm)"
- 주류: 호주·뉴질랜드·영국에서 "bottomless", "all you can drink" 문구 차단, 주류 캠페인은 연령 확인 대상자만, 18세 미만이라고 말한 손님에게 주류 추천 금지
- 기프트카드 최소 유효기간: 미국 5년, 호주·뉴질랜드 3년, 캐나다 없음(코드 규칙, 법률 검토 표시 없음)
- 리뷰: "no review gating"(모든 손님에게 같은 리뷰 링크). 크리에이터 아웃리치에 #ad 고지
- SMS 미국 10DLC·toll-free·short code 발신자 등록, 이메일 SPF·DKIM·DMARC 요구
- 통화 녹음: 동의 후에만 녹음 시작, AI임을 먼저 밝힘
- 이름 상표: "pending trademark check"(D-6)

#### 코드 실제 상태
- **12/08 기준 (v1.4.0)**
  - 스택: FastAPI("never Flask", 테스트로 강제), PostgreSQL 16 RLS, Redis, Azure OpenAI, Bicep 인프라·CI. 프론트 React + TypeScript + Vite(약 5,600줄): 직원 웹 앱(`staff/`), 투숙객 포털(`portal/`), 예약 위젯(`widget/`, `embed/`)
  - 테스트: 백엔드 106(PostgreSQL 16 RLS + 실제 Redis에서 돈다는 주장), 프론트 27. 직접 센 값과 README 일치. 실행 안 함
  - **AI:** `HP_AI_PROVIDER=offline`(기본, stand-in) 또는 `azure`만 허용. 실제 호출 기록 없음
  - **연동 어댑터(실제 코드):** Azure Communication Services, WhatsApp, Mews(PMS), Rezdy(투어), Stripe. 테스트는 `httpx.MockTransport`로 가로챔. README: "실제 파트너 시스템에 돌려 본 적 없음, 출시 전 각 공급자 샌드박스에서 시험 필요". OPERA, Booking.com, Expedia, SiteMinder, IDeaS, Duetto, Toast, Cvent는 "파트너 계약이 있어야 어댑터를 쓸 수 있음"(코드 없음)
  - 로그인: Entra ID·Google 교환은 "배포마다 설정"
  - 배포·고객: 0
  - **판정: 코드 일부 동작** (테스트 133개 문서와 일치, 웹·포털·위젯 화면 있음, 일부 실제 어댑터 코드. 그러나 AI 기본 오프라인, 파트너 실연결 0, 주요 OTA·PMS 연동 없음, 배포·고객 0)
  - 참고: v1.3.2 zip 안에 Redis 덤프 파일(`dump.rdb`)이 들어 있음(실행 흔적)
- 이하 12/05 기록 (v1.2)
- 스택: Python 3.12, FastAPI, SQLAlchemy async + PostgreSQL 16(RLS), Redis(선택), Alembic 마이그레이션 11개, 워커(잡 큐·아웃박스·스케줄러), 글로벌 엣지 앱, Docker(gunicorn), Azure Bicep, GitHub Actions
- **프론트엔드 없음.** HTML, 템플릿, CSS, JS, 이미지 0개. JSON API와 FastAPI 자동 문서(`/docs`, 운영 환경에선 꺼짐)뿐. CRM_EduPulse의 Gap Analysis 문서도 "RetailPulse and HospitalityPulse do not contain that interface in their code zips"라고 같은 결론
- 테스트 개수: README "pytest -q # 170 tests". **직접 세어 정확히 170** (`def test_` 기준, parametrize 없음). 파일별: phase1_inc1 18, inc2 17, inc3 16, phase2_inc1 15, inc2 12, inc3 10, inc4 10, inc5 6, phase3_inc1 8, inc2 7, toggles 6, hooks 6, tenancy_auth 8, config_regions 8, webhooks_connector_edge 6, ai_gateway 5, integrations_pilots 5, jobs_outbox 3, platform_misc 4. 실제 PostgreSQL + RLS 필요(conftest가 스키마를 지우고 다시 만듦). 실행 안 함(규칙)이라 통과 여부는 README 주장뿐
- 테스트 밀도: 테스트 1개가 기능 여러 개를 한꺼번에 확인하는 방식(예: Phase 3 기능 24개를 테스트 15개로). 212개 기능 대비 170개라 기능별 깊이는 얕음. 마지막 테스트 `test_full_catalogue_delivered`는 "카탈로그 212개가 전부 delivered 집합에 있다"는 등록 여부 확인
- **"212 of 212 delivered"의 의미:** `catalogue.py`의 `DELIVERED_BY_INCREMENT` 집합에 코드 212개가 모두 들어 있다는 뜻(직접 대조: 누락 0). 기능별 서비스 코드와 API는 실제로 있음. 그러나 외부 세계와 닿는 부분은 대부분 가짜
- 외부 연동 실제 상태 (코드 대조)
  - 실제 HTTP 클라이언트가 서비스에 연결된 것: Stripe 결제 링크·홀드, Mews, OPERA OHIP, Amadeus GDS(경로 placeholder), ACS 이메일·SMS(개발·테스트 환경이 아니고 HP_ACS_ENDPOINT가 있을 때만), ACS 전화, Meta/LinkedIn 게시(GraphSocial), Google 리뷰(운영 환경만), Square, Xero(설정에 따라). 단 테스트는 전부 가짜(Fake*)로 돌고 **실제 API에 붙여 본 흔적 없음**
  - 실제 클라이언트 코드는 있지만 앱 어디에서도 생성되지 않는 것(사용처 0): Booking.com·Expedia 메시지(OtaMessagingAdapter), RMS(RmsClient), 이벤트 플랫폼(EventPlatformClient), Rezdy, Microsoft Graph 캘린더, Meta 맞춤 타깃·Business Agent 인계. 서비스 함수는 기본값으로 `FAKES[...]`를 씀
  - 처음부터 가짜뿐인 것: 소셜 리스닝, 기업·여행사 잠재고객 발굴, 크리에이터 검색, IP → 회사, AI 검색엔진 노출 확인(전부 `FAKE_DATA` 하나), 광고 플랫폼 예산 반영(`FAKE_ADS`, 주석 "real clients per platform after API access (verify)"), 데이터 웨어하우스(`FakeLake`), 날씨(`FakeWeather`), Toast POS, 테이블 예약 외부 시스템(OpenTable 등, README "need partner API access")
- 파트너 승인 상태: `integrations.py` `APPLICATION_STATUS`가 Mews만 "demo_environment", 나머지 22개(Meta, WhatsApp, TikTok, LinkedIn, OPERA, Booking.com, Expedia, Amadeus 등) 전부 **"to_submit_phase0"(신청 전)**. 즉 Meta App Review, WhatsApp Business, TikTok, OHIP 등 핵심 연동이 아직 승인 0
- AI: Azure OpenAI 호출 코드(관리 ID, 지역 배포, 토큰 비용 기록, 예산 상한)는 실제로 있음. 테스트 환경은 엔드포인트가 없으면 강제로 오프라인 대체(키워드 분류, 고정 문구, 해시 임베딩)로 돎. 에이전트는 오프라인일 때 같은 도구로 "결정론적 계획"을 실행. **실제 모델로 돌려 본 결과 기록 없음**
- 예측: README "LightGBM driver model arrives once six months of history exist". 지금은 픽업 모델 + 계절 단순 대체
- 인프라: Bicep 템플릿(Log Analytics, App Insights, Key Vault, ZRS 스토리지, PostgreSQL Flexible D4ds_v5, Redis, Azure OpenAI gpt-4o-mini·gpt-4o·text-embedding-3-small, Speech, Container Apps)과 6개 지역 파라미터, CI의 지역별 배포 매트릭스는 있음. **실제 배포 흔적 없음**(도메인 기본값 `hospitalitypulse.example`, 이미지 `ghcr.io/formee/hospitalitypulse:latest`는 placeholder)
- 실제 고객 0: 파일럿 18곳은 "no contact" 데모 프로필
- 판정: **코드 일부 동작** (테스트 170, README 개수와 정확히 일치. 테넌시·RLS·토글·훅·아웃박스·규칙 엔진·가드레일은 실제 로직. 그러나 UI 없음, 외부 연동은 테스트상 전부 가짜이고 파트너 승인 0, AI 실호출·배포·실고객 검증 0)

#### 디자인 시각 자료
- **12/08 기준: 있음**
  - **실제 웹 앱 화면 캡처 56장** (`v1.4.0_Complete` 안 `docs/new_v1.4.0/screenshots/`, jpg, 1600px 폭): 로그인, Home brief, 승인, 예약, 투숙객, 객실·하우스키핑, 요금·정책, 채널 가격 일치(parity), 전화 예약, 결제 링크, 투어·출발, 행사·BEO, 커미션, 다이닝(플로어, 메뉴), 운영 허브, 야간 감사, 직원·근무표, AI 에이전트, 설정 11화면, 플랫폼 관리 4화면, 투숙객 포털 5화면, 예약 위젯 4화면
  - 직접 본 것(02 Home): 왼쪽 진남색 메뉴 + 연베이지 배경, 제목은 세리프 글꼴, 갈색 로고 칸("Aurelia Hotels & Journeys", 가상 호텔 그룹). KPI 4개(점유율, 도착, 평균 객실 요금 MYR 605, 대기 승인), 오늘 도착 목록(VIP·재방문 배지), 14일 예약 막대 그래프, 하우스키핑 상태, 투어 출발, 에이전트 실행 기록(Template fallback 표시)
  - User Guide v1.4.0(4MB) 안에도 화면 그림이 있음(텍스트만 추출)
  - 프론트엔드 코드: 실행하면 볼 수 있음. 로고 시안·Figma 링크 없음(테넌트 브랜드 키트 기능으로 고객사 로고·색을 바꾸는 구조)
- 이하 12/05 기록 (v1.2)
- **없음.** 두 폴더 모두 이미지, 스크린샷, 로고, 목업, pptx/docx, HTML, CSS, 프론트엔드 코드(React/Vue/Jinja), 디자인 토큰, Figma 링크, 영상 0개 (`find`로 png/jpg/svg/html/css/js/tsx 0개, `HTMLResponse`·`jinja`·`figma` grep 0건)
- 화면으로 볼 수 있는 건 "실행하면 볼 수 있는" FastAPI 자동 API 문서(`/docs`)뿐이고, 이건 개발자용 화면이지 제품 디자인이 아님
- README가 언급하는 04 Stakeholder Deck, 03 Concept도 폴더에 없어 디자인 근거 0

#### 근거 없거나 문서끼리 안 맞는 부분
- README 제목 "all phases complete (212 of 212)" vs 실제: 기능 코드는 있지만 외부 연동 상당수가 가짜 기본값이거나 생성되지 않는 클라이언트, 파트너 신청 0건. "complete"는 "카탈로그 등록 + 가짜 어댑터로 테스트됨"의 의미
- README 아래쪽 "Tests (Phase 0)", "Not in Phase 0 (by design)" 절은 Phase 0 시절 문구가 그대로 남아 있음(Phase 3까지 끝났다는 위쪽 내용과 어긋남). 예: "Guest-facing agents ... stay switched off by the build-phase gate (HP_BUILD_PHASE=0)" 인데 .env.example은 `HP_BUILD_PHASE=3`
- pyproject.toml 설명 "(Phase 0 foundations)", 버전 0.0.1: README의 "all phases complete"와 안 맞음
- README "94 in Phase 1" vs catalogue.json: phase 값 1이 94개, 0이 1개(A10), 2가 93개, 3이 24개. 합 212로 맞음(사소함)
- **12/08 기준**
  - 근거 문서 문제(4장 34번)는 해소: 01~04 문서와 v1.3 설계 문서가 `Archive/docs/`에 있음
  - **v1.2 빌드가 있는데 v1.3을 새로 짬:** README가 "v1.2 빌드를 빌더 팩에 받지 못해서" 플랫폼 코어를 다시 만들었다고 씀. 그런데 같은 폴더에 v1.2 `Complete.zip`이 두 군데 있음. 결과적으로 v1.2(212개 기능, 170 테스트, UI 없음)와 v1.4.0(227개 스위치, 133 테스트, UI 있음)이 서로 다른 코드베이스로 공존
  - 가격 벤치마크는 문서 이름과 달리 조사 결과가 없는 틀. 스스로 "Template and proposal"이라고 밝힘
  - 같은 이름 문서가 `Archive/docs`와 `latest build/docs` 양쪽에 md5만 다르게 있음(텍스트는 같음, 다시 저장한 것으로 보임)
  - 시장: v1.2는 7개국 동시 전제(미국, 캐나다, 영국, 호주, 뉴질랜드, 말레이시아·동남아, 일본), v1.4.0 데모 데이터는 말레이시아(MYR), 리전 설정은 호주·동남아. 첫 시장을 정한 문장은 찾지 못함
- 이하 12/05 기록 (v1.2)
- README "Built from the approved documents 01~04": 그 문서들이 폴더에 없어 확인 불가
- docs/platform-access.md 표에는 11개 플랫폼만 있으나 integrations.py는 23개(Square, Toast, Xero, QuickBooks, 운영 시스템, 배달, 광고, M365, Google Workspace, Wi-Fi, Stripe 추가). 문서가 코드보다 좁음
- Toast는 README에서 "pending partner access"인데 integrations.py에는 Phase 1 연동으로 등록
- 파일럿 프로필에 실존 회사 이름: "Ten target pilot profiles ... used only as seed/demo". 데모 조직 이름이 "DEMO · Hoshino Resorts" 식이라 외부에 보이면 관계가 있는 것처럼 오해 가능
- 6개 지역 "with in-country backup": asia 스탬프(싱가포르)는 `dr_region None`, 백업 지역 없음. README 표현과 다름

#### 업종
- 프리셋 기준: 호텔·리조트, 레스토랑·바 그룹, 이벤트 장소, 여행·투어 운영자, 대형 호스피탈리티 그룹
- 허브 8개 산업(HR, Sales and Marketing, Security, Education, Health, Childcare, Real Estate, Sports) 어디에도 맞지 않음. **새 산업 "Hospitality"(또는 "Hospitality and Travel") 추가를 제안.** 대안은 Sales and Marketing(CRM·소셜·마케팅 성격)이지만, 예약·PMS·BEO·객실 예측이 핵심이라 업종 페이지가 따로 있는 편이 정확함

#### 겹침
- **Pulse (우리 팀 AI 소셜미디어 제품): 이름과 기능 둘 다 겹침.** 이름이 "~Pulse"로 같은 계열이라 "Pulse의 호텔판"으로 읽힐 수 있음. 기능도 E 모듈(소셜 허브: 네트워크별 AI 콘텐츠 스튜디오, 브랜드 보이스, 승인 후 최적 시간 예약 게시, 소셜 리스닝)과 I9(AI 이미지)가 Pulse의 핵심(브랜드 맞춤 콘텐츠 생성·게시)과 직접 겹침. 코드에서 우리 Pulse를 언급하는 곳은 없음. Pulse 브랜드와의 관계(같은 브랜드 확장인지, 별개인지) 결정 필요
- CRM_RetailPulse: README가 "Same stack and patterns as RetailPulse"라고 명시, RetailPulse 폴더 파일 90여 곳에 같은 `pulse-hooks` 문자열이 있음(grep). 같은 뼈대의 업종별 변형
- CRM_EstatePulse, CRM_EduPulse, CRM_kinderpulse, CRM_CarePulse, CRM_BuildPulse: 이 코드의 `hookset.py`가 그 제품들의 훅 기본값을 정의하고 있어 **같은 Pulse CRM 제품군**(코드 근거). CRM_EduPulse 문서는 이 제품의 협상·음성 모듈을 벤치마크 대상으로 씀. 각 폴더 내용 자체는 확인 안 함
- CRM_Hospitalitypulse 2: **완전히 같은 파일**(md5 182개 일치). 별도 제품 아님
- BlueGen(리드 운영): D 모듈(리드 생성, 잠재고객 발굴, 콜드 B2B 메일 국가별 규칙, 사람 승인)과 개념 겹침
- Crew OS(AI 역할 팀): U3·U4 "에이전트 템플릿", "디지털 직원(역할·근무시간·매니저·큐 좌석이 있는 커스텀 에이전트)"이 Crew OS 개념과 거의 같음
- Watchdog(AI 에이전트 감독): 자율 수준 L0~L3, 금액 행동 승인 대기열, 에이전트 실행 로그가 Watchdog의 승인·정지 개념과 겹침
- Reception 24:7: 이 제품의 전화·채팅 AI 응대(G1, F1~F4)와 이름상 겹칠 수 있음(확인 안 함)
- ClinicOS, Iceman, Picker, SoloPilot: 이름상 직접 겹침 없음(확인 안 함)
- 기존 허브 18개 중 Primeform·Sportsman(스포츠), LMS·SMS 등과는 겹침 없음

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing의 AI CRM 에디션 (Hospitality 새 산업은 만들지 않음). 아래 업종 제안은 12/05 검토 기록
##### Tool row (업종 페이지)
- name: HospitalityPulse (상표 확인 전 working name. 공개 이름 결정 필요)
- short-name chip: HospitalityPulse
- summary: One guest record for hotels, restaurants and venues, with AI that answers and books.
- desc: HospitalityPulse brings guest messages, bookings, social channels, marketing and group sales into one place. AI agents answer guests and take bookings within your rules, and anything involving money or exceptions goes to your team.
- highlights
  - [One inbox for every channel, "Web chat, WhatsApp, SMS, email, calls and social messages arrive in one place, linked to the guest.", inbox]
  - [AI that books within your rules, "Booking and table agents quote only your real rates and availability, and hand off when they should.", calendar-check]
  - [Your team approves what matters, "Refunds, credits, contracts and campaigns wait for a person before they go out.", shield-check]

##### Tool page
- hero desc: Hotels, restaurants and venues talk to guests on a dozen channels. HospitalityPulse keeps every conversation, booking and preference in one guest record, lets AI agents handle routine requests within your rules, and brings anything involving money or exceptions to your team.
- journey (flow 5단계): Connect your systems (PMS, POS, booking engine) → Guests message on any channel → AI answers and books within your rules → Your team approves money, contracts and exceptions → Marketing and loyalty follow the stay
- features
  1. One guest record · "Every message, stay, order and preference for a guest, in one profile." · Duplicate guests merged, and reversible · Allergies and occasions always kept · Consent recorded per channel · 시각: 손님 프로필 카드(최근 숙박, 알레르기 칩, 채널 아이콘)
  2. AI guest agents · "Booking, table, concierge and support agents on web chat, WhatsApp and phone." · Says it is AI on the first reply · Prices only from your live rates · Hands over to staff at any time · 시각: 채팅 + "Hold for 15 minutes · Pay deposit" 카드
  3. Groups, events and weddings · "Enquiries, proposals, room blocks and event orders in one sales pipeline." · Proposals and contracts approved by a person · Function space diary with conflicts · Event orders with dietary counts · 시각: 파이프라인 + BEO 카드
  4. Marketing that respects consent · "Campaigns, journeys and social posts, drafted by AI and approved by your team." · Consent, quiet hours and frequency caps on every send · Two-person approval for alcohol or price claims · 시각: 캠페인 초안 + 승인 대기
  5. Forecasts and a daily brief · "Rooms, covers and pipeline forecasts with ranges, and a short brief for the general manager." · Direct versus OTA bookings · Pace against last year · 시각: 예측 띠 차트 + GM 브리핑 카드
- ai cards
  - [message-circle, "Guest replies", "Answers questions from your approved knowledge, with sources."]
  - [calendar-check, "Bookings", "Takes room and table bookings and sends a payment link for the deposit."]
  - [handshake, "Group quotes", "Drafts group offers inside your rate policy and sends larger requests to sales."]
  - [star, "Reviews", "Drafts replies in your brand voice and queues poorer reviews for approval."]
- extra (업종 표): Hotels and resorts · Restaurants and bars · Venues and events · Tours and travel (프리셋 4개)
- audience cards
  - [General managers and owners, "One view of guests, bookings and revenue across properties.", 사진: 호텔 로비의 매니저]
  - [Front office and reservations, "Fewer repeat questions, with AI handling routine requests.", 사진: 프런트 데스크]
  - [Sales and events teams, "Enquiries, proposals and event orders in one pipeline.", 사진: 행사장 셋업]
- FAQ
  - Q: Can the AI give away discounts? A: No. It only quotes rates from your own policy, never reveals your floor, and sends anything outside the policy to a manager.
  - Q: Which systems does it work with? A: It is designed to connect to property management, point of sale, booking engine and messaging systems. Connections depend on each partner's approval. Ask the Formee team about your setup.
  - Q: Where is guest data stored? A: In the region for your country, in Microsoft Azure.
  - Q: How can I try HospitalityPulse? A: Request a demo and the Formee team will walk you through it.
- 빼야 할 주장: "212 features complete"·"all phases complete", 특정 연동 이름(Mews, Oracle OPERA, Booking.com, Expedia, Meta, WhatsApp, TikTok, Toast, Cvent 등)을 "연결됨"으로 표기(파트너 신청 전), 실존 파일럿 회사 이름, "compliant with PDPA/APPI/GDPR" 같은 준수 문구, 매출·전환 개선 수치(근거 없음), AI 자율 예약이 사람 없이 돈을 처리하는 것처럼 쓰는 문구, 가격표(근거 없음)
- 필요 아이콘(lucide): hotel 또는 bed-double, utensils(레스토랑), inbox, calendar-check, handshake, star, message-circle. 새 산업이면 산업 아이콘 "hotel"(lucide에 있음) 추가

#### CEO에게 확인할 것
- 두 폴더(Hospitalitypulse, CRM_Hospitalitypulse 2)가 완전히 같은 사본인데, 둘 다 올린 이유가 있는지(최신본이 따로 있는지)
- 공개 이름: "HospitalityPulse"는 상표 확인 전 working name. 우리 Pulse(AI 소셜미디어)와 같은 브랜드 확장으로 갈지, 이름을 바꿀지
- 허브 산업: 새 "Hospitality" 산업을 만들지, Sales and Marketing에 넣을지. 같은 CRM 제품군(Retail, Estate, Edu, Kinder, Care, Build)을 각 업종에 하나씩 넣을지, "CRM" 묶음으로 보여줄지
- 근거 문서 01 Benchmark ~ 04 Stakeholder Deck을 받을 수 있는지(가격, 화면 구상이 거기 있을 가능성) → (12/08) 이번 폴더 `Archive/docs/`로 받음, 해결
- (12/08) 기준 코드: v1.2(212개 기능, UI 없음)와 v1.4.0(227개 스위치, 웹·포털·위젯) 중 v1.4.0을 제품으로 보면 되는지. v1.2 코드는 폐기인지
- (12/08) 가격: 가격 벤치마크가 전부 TBC. 숙소당 월 과금으로 할지, 12/07 출시 임시가 US$49 / 99 / 199를 쓸지
- (12/08) 첫 시장: 데모가 말레이시아(MYR)인데 v1.2는 7개국 전제. 허브에 어느 나라 기준으로 소개할지
- (12/08) 파트너 계약: Booking.com, Expedia, OPERA, SiteMinder 등 연동 계약 계획
- 가격: 요금제 이름(Starter, Growth, Scale, Enterprise)만 있음. 금액과 과금 단위(호텔당, 아울렛당, 객실 수 기준)
- 파트너 신청(Meta, WhatsApp, OPERA OHIP, Booking.com 등) 진행 여부와, 파일럿 목록의 실존 회사 이름을 데모에 써도 되는지
- 프론트엔드(직원용 화면) 계획이 있는지. 지금은 API만 있음

#### 가장 큰 리스크
- (12/08) v1.4.0은 화면 56장까지 있어 완성품처럼 보이지만, 핵심 OTA·PMS(Booking.com, Expedia, OPERA, SiteMinder) 연동은 파트너 계약 전이라 코드가 없고, 있는 어댑터도 실제 시스템에 돌려 본 적 없음. 가격은 전부 미정, v1.2와 v1.4.0 두 코드베이스가 공존해 어느 쪽이 제품인지도 정리 필요
- (12/05 기록) README가 "all phases complete, 212 of 212"라고 하지만 화면이 하나도 없는 API 백엔드이고, 핵심 연동(OTA, 소셜, PMS 대부분)은 가짜이거나 파트너 승인 전, AI 실호출·배포·실고객이 0임. 이를 허브에 "완성된 호텔 CRM"처럼 올리면 과장 광고가 되고, 여기에 우리 Pulse와 이름·기능(소셜 콘텐츠 생성·게시)이 겹치며, 파일럿 목록의 실존 회사 이름이 관계가 있는 것처럼 보일 위험까지 겹침.

### 2-15. HR Module (HR Build)

#### 읽은 파일
- 경로: `Others/HR Build/` (zip 아님, 일반 폴더). 원본에서 읽기만 함, 실행·설치·빌드·테스트 안 함.
- HR_Module_Concept_Document_v1.pdf (Zubair 작성, Draft v1, 2026-11-19, 텍스트로 전부 읽음: 1~17장 + 부록 A). 같은 이름 .docx는 동일본으로 보고 열지 않음.
- 코드 폴더 `hr`, `hr 2` ~ `hr 6`: **중복이 아니라 누적 단계본**. 파일 수 92 → 127 → 139 → 166 → 195 → 208, 앞 폴더의 파일이 뒤 폴더에 전부 들어 있음(.DS_Store 제외). README 자체가 "Each part unzips over the previous one"이라고 씀. 뒤 단계에서 앞 파일 일부를 고침(`hr` 92개 중 29개, `hr 5` 195개 중 13개가 `hr 6`과 다름). README_PART1.md, DECISIONS.md 등은 md5로 비교. **`hr 6`이 최종본**이라 내용은 여기서 정리.
- `hr 6` 정독: README.md, README_PART1~6.md(각 단계 "Verification run" 부분 전부), DECISIONS.md(D-01~D-77 전부), docs/api/ 파일 목록
- 백엔드: backend/app 전체 목록 + 파일별 줄 수. 정독/grep: recruitment/screening.py(앞부분, 점수식), recruitment/jobs_routes.py(AI 직무 설명 생성), notifications/mailer.py, linkedin/client.py(Fake/Http 클라이언트), approvals/kinds.py(NotImplementedError 위치), config.py(AI_PROVIDER)
- 테스트: backend/tests/*.py(파일별 `def test_` 개수 + parametrize), frontend/hr-portal/tests/*.spec.ts(`test(` 개수)를 6개 폴더 모두 셈
- 프론트: app/ 아래 page.tsx 38개 경로, globals.css(토큰 주석), layout.tsx(폰트)
- 허브: `Formee hub (Yejin)/data.js`의 `hr-module` 항목 전체, `hr-bundle`
- 못 읽은 것: 컨셉 문서가 근거로 삼는 원본(Animesh의 API 문서 3개, staffing_db SQL 덤프 3개, 종이 휴가 신청서, KT 녹화 2026-06-16, Prajwal의 HR 문서)은 폴더에 없음. 컨셉 문서 안의 그림(프로토타입 스크린샷, 와이어프레임)은 텍스트 추출이라 캡션만 봄.

#### 무엇인지
- **SCEI, SCEI-HE, Formee Express 사내용 HR 포털("HR Staffing Portal")을 다시 만드는 빌드**. 판매용 SaaS 제안서가 아님. 컨셉 문서 부제: "Design Report v1 and Build Specification", 표지에 "Report only, no build work started".
- 출발점 3가지를 한 문서로 묶음
  - Animesh(퇴사한 개발자)가 남긴 기존 HR 백엔드: MySQL 8 `staffing_db` 76개 테이블(2026-03 41개 → 4월 76개), API 문서는 Staff 13, Jobs 8, Document Library 7, Communication Templates 10개 엔드포인트만 있음. 또 다른 전 개발자 Mia는 문서 0.
  - **Yejin Kim의 FME_HR-Tool 디자인**(Figma + HTML 프로토타입). 컨셉 문서의 화면 그림은 전부 이 HTML 프로토타입에서 가져옴. Figma 토큰은 아직 안 뽑음.
  - 새 요구: LinkedIn을 채용 광고 주 채널로. LinkedIn API 접근은 2026년 5월쯤 신청, 아직 승인 대기.
- 범위: 채용(공고 → 지원 → AI 스크리닝 → 면접 → 오퍼 → 입사 전 서류 → 직원 전환), 직원 기록, 조직(회사, 캠퍼스, 부서, 팀, 직위), 근무 시간표와 출퇴근, 휴가 등 결재 6종, 행사와 PD(전문성 개발), 공지 메일, HR 문서 발급, 교원:학생 비율(TEQSA 보고).
- 코드(`hr` ~ `hr 6`)는 이 문서 17장 "Build Specification"의 Phase 0~6을 AI 코딩 도구로 Part 1~6에 나눠 만든 것. 새 Flask 백엔드 + Next.js 포털이 **기존 staffing_db 테이블을 바꾸지 않고 매핑**하고, 없는 것만 새 테이블로 추가하는 구조.
- 용어 설명
  - BFF(Backend for Frontend): 포털 서버가 브라우저 대신 토큰을 들고 백엔드를 부르는 중간층. 토큰을 httpOnly 쿠키에 둠.
  - EFTSL / FTE: 학생 정원 환산 단위 / 직원 정원 환산 단위. 둘의 비율이 TEQSA(호주 고등교육 규제기관) 보고용 교원:학생 비율.
  - TEQSA CV / ANMAC CV: 규제기관 제출용 교원 이력서 양식. ANMAC은 간호 교육 인증기관.
  - "Part"와 "Phase"는 **개발 단계**지 제품 모듈 아님.

#### 누구를 위한 것인지
- 1차 고객: **사내**(SCEI, SCEI-HE, Formee Express). company 테이블에 이 3곳 + "Testing" 행. staff_list에는 Formee Holdings, Formee Education도 섞여 있음.
- 사용자: HR 담당자(Master Admin 등 user type), 채용 담당·hiring manager·면접관, 결재권자(보고 라인 매니저), 회계(Accounts, 급여 정보만 보는 권한), 일반 직원(My requests, My attendance 셀프서비스), 외부 지원자(공개 Careers 페이지, 서류 업로드 링크).
- 교육기관 특화: 직원 유형(Academic Teaching / Academic Non-teaching / General), TEQSA CV, 교원 비율, 강의 시수(staff_teaching_hours). 일반 기업 HR로 바로 팔 형태는 아님.

#### 핵심 특징
- **AI는 참고용, 결정은 사람**: 스크리닝 점수와 위험 플래그는 단계(stage)를 바꾸지 않음. 차단도 자동이 아니라 "플래그 후 HR 판단" (D-23, D-31, D-44).
- **기존 DB 보호**: 기존 테이블은 절대 변경 안 함. 실제 staffing_db에는 `flask db stamp` 후 새 테이블만 추가, `flask hr check-schema`로 추측한 컬럼명을 대조. baseline 다운그레이드는 플래그 없으면 거부 (D-03, D-19, D-20, D-47).
- **민감정보 보호**: TFN, BSB, 계좌번호, 연금번호를 Fernet 암호화 저장, 목록에서는 마스킹, 급여 권한자가 한 번에 하나씩만 열람, 열람·수정은 필드명만 로그 (D-48~D-51).
- **권한 모델 하나로 통일**: `hr_portal_user_types`(모듈별 view / manage / salary / payroll 권한). 기존 roles 테이블은 손대지 않음 (D-05).
- **LinkedIn은 스위치로 꺼 둠**: 승인 전에는 모든 LinkedIn 동작이 "pending approval" 안내로 거부되고 나머지는 정상 동작. 가짜 클라이언트로 전체 흐름 시연 가능 (D-17, D-35~D-46).
- **종이 휴가 신청서를 대체**: 휴가 6종(병가, time in lieu, 반차, 무급, 연차, 재택) + 승인 후 할 일(직원 통지, 병가 반영, 회계 통지, 대체 인력) 체크.

#### 주요 기능
- 결재(Phase 1): 결재 유형 설정 6단계(APT-nnn ID), 요청 6종(휴가, 초과근무, 출장, 경비 환급, 지급, 활동비), 라우팅(보고 매니저 / 지정 결재자 / 둘 다), 규칙(any_one / all / minimum_count), 조건 JSON 자동 승인·거절, 반려·재제출·철회, 필수 첨부, 리마인더와 에스컬레이션, Overview 카운터("Stuck with others" 등), 감사 로그. 휴가 잔여일은 HR 정책이 없어 **표시 안 함**.
- 채용(Phase 2): 5단계 공고 작성, 공개 Careers 페이지(동의 체크, 허니팟, 요청 제한, PDF/DOCX만), 지원번호 자동 발급, 스크리닝 질문 채점, 이력서 분석(매치 점수 0~100, 위험 low/medium/high), 지원자 단계 관리, hiring manager 숏리스트 승인 후 면접, 면접 피드백(1~5점, 새 테이블), 오퍼(draft → sent → accepted/declined/withdrawn), 입사 전 서류 업로드 링크(14일, 해시만 저장), Move to Staff, 탤런트 풀 재매칭, 차단 목록.
- LinkedIn(Phase 3): 회사 페이지별 OAuth 연결, 게시 시 자동 포스팅, 일시정지·마감 동기화, 15분마다 지원자 회수, **AI 스크리닝 끝날 때까지 HR에게 숨김**, 중복 제거, 동기화 로그, "Top 10 LinkedIn Connects" 탭. 토큰은 Vault에만.
- 직원·조직(Phase 4): 직원 목록(All/Current/Incoming/Past), 직원 추가, XLSX/CSV 일괄 가져오기(항상 미리보기), 개인정보·급여 섹션 권한 분리, 날짜에 따라 Future → Current → Past 자동 전환, 포털 로그인 초대(7일 링크), 이력서 추출(규칙 기반) + TEQSA CV PDF, 회사·부서·팀·직위, 근무 시간표(고정/자유, 주당 시간 계산, 1인 1시프트).
- 참여·문서(Phase 5): 행사와 PD(세션별 시간, 직원별 PD 시간 집계), 공지 메일(템플릿 변수, 예약 발송, 수신자별 상태), 문서 라이브러리, HR 문서 템플릿(버전, 문서번호 접두어+일련번호, 만료, 검토 주기 3/6/12/24개월, 검토 리마인더), 교원:학생 비율 계산 + CSV, What's New 알림 피드 + 설정(즉시/일일 요약, 방해 금지 시간).
- 출퇴근(Phase 6): 포털에서 출퇴근 기록, 근무 시간표 기준 Present/Late/Early leave/Absent/On leave/Missing punch 판정, 정정 요청과 승인, 사무실/외부 판정(IP는 저장 안 함, 라벨만), 다른 기기 데이터는 CSV 가져오기. **범위는 HR 미확정, 기본값으로 만듦** (D-72).
- 화면: 포털 페이지 38개(page.tsx 기준). Jobs, Applications, Talent pool, Blocked, Staff, Organisation, Work shifts, Attendance, Approvals, Events, Communications, Documents, Staff ratio, What's New, Admin › LinkedIn, Me › Requests/Attendance, Careers, Upload, Invite, Login.

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 공통 요금제 Basic / Standard / Premium(12/07 출시 임시가), 연간 20% 할인, 14일 무료 체험, HR bundle(25% 할인)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **HR Module** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **HR bundle (이 제품 포함)** | Basic | $43.50 (was $58) | $34.50 (was $46) | $414 | Save 20% | 2 tools, 25% off |
|  | Standard | $118.50 (was $158) | $94.50 (was $126) | $1,134 |  |  |
|  | Premium | $298.50 (was $398) | $238.50 (was $318) | $2,862 |  |  |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **없음.** HR Build(hr~hr 6, 컨셉 문서) 어디에도 판매 가격 없음. 코드의 금액은 경비 청구 테스트 값과 채용 공고 연봉 필드
- 컨셉 문서는 내부 빌드 명세라 **마케팅 소구점, 가격, 효과 수치 없음**.
- 문서 속 숫자(전부 기존 DB 구조 설명): 테이블 76개(3월 41개, 이후 35개 추가), 문서화된 API 38개, 6월 덤프의 공고 6건, 지원 14건, 면접 5건(전부 scheduled), 오퍼 5건(전부 sent), 직원 31명, 결재 요청 0건(종이 사용).
- 코드 숫자: 백엔드 테스트 110개, Playwright E2E 31개, 마이그레이션 0001~0008, 결정 기록 77개(D-01~D-77).
- 설정값 예시(가격 아님): 하루 7.6시간, 지각 유예 5분, 업로드 링크 14일, 초대 링크 7일, LinkedIn 동기화 15분, 검토 리마인더 14일 전.
- 허브의 가격(US$29 / 79 / 199 월, 연간 결제 시 월 23 / 63 / 159)은 data.js 주석대로 CEO pricing.json의 "illustrative starter price"이며 이 폴더에는 근거 없음.

#### 규정/컴플라이언스 주장
- 준수 주장 없음. Privacy Act, Fair Work, ISO, SOC 2 같은 단어가 컨셉 문서와 코드 문서 어디에도 없음(grep 확인).
- TEQSA: 교원:학생 비율 보고와 TEQSA CV 생성 "기능"으로만 등장. 보고 양식이 TEQSA 기준에 맞는지 검증했다는 말은 없음. ANMAC CV는 양식 미정(문서 11장 #12, D-56).
- TFN 검증은 ATO 9자리 체크디지트 규칙만 (D-52). 시드 TFN은 체크만 통과하는 가짜 번호.
- 개인정보 관련은 전부 "Suggested"(컨셉 13장): 급여 권한 제한, 마스킹, 암호화, 열람 로그, 운영 덤프를 개발에 쓰지 말 것, 불합격자 보존 기간은 HR과 정할 것. 코드가 대부분 구현했지만 보존 기간은 미정 (D-36).
- 정직한 편: 규정 보장 문구가 없고, 미정 사항을 계속 "HR 확인 필요"로 남김.

#### 코드 실제 상태
- 스택: 백엔드 Flask 3 + SQLAlchemy 2 + Alembic + flask-jwt-extended + Flask-Limiter, MySQL 8(테스트는 SQLite도). 포털 Next.js 14.2.35(TypeScript) + Playwright. SMS, LMS 빌드와 같은 스택 (D-01).
- 규모: 백엔드 Python 약 12,700줄(마이그레이션 포함, 테스트 제외), 포털 TS/TSX 약 4,300줄, CSS 151줄. API 문서 docs/api/ 11개.
- 테스트 개수: README "110 backend tests", "31 Playwright end-to-end tests". **세어보니 정확히 일치**.
  - backend/tests: phase0 12, phase1_engine 9, phase1_leave 14(그중 1개가 휴가 6종 parametrize → 실제 6건), phase2 21, phase3 16, phase4 15, phase5 10, phase6 8 = 함수 105개, 실행 단위 110
  - 단계별 주장도 일치: Part1 40, Part2 61, Part3 77, Part4 92, Part5 102, Part6 110 / E2E 7, 13, 17, 23, 28, 31 (각 폴더에서 셈)
  - frontend/hr-portal/tests: approvals 7, recruitment 7, staff 6, engagement 5, linkedin 3, attendance 3 = 31
  - 통과 여부는 README 주장뿐: "110 passed on SQLite; 110 passed on MySQL 8.0.46", "real backend, no mocks".
- 실제로 돌아가는 것과 가짜인 것
  - AI 스크리닝: 기본값 `AI_PROVIDER=rules`(키워드·정규식 점수식, 외부 서비스 없음). `openai`로 바꾸면 GPT-4o-mini에 개인정보 지운 이력서만 보내고 실패하면 규칙으로 돌아감. **실제 OpenAI 호출은 테스트에서 교체되어 검증 안 됨.**
  - AI 직무 설명 생성(`/api/job-description/generate`): 주석은 "openai 설정 시 AI"라고 하지만 코드는 **항상 고정 템플릿 문장**을 돌려줌(`generated_by: "template"`). 실제 AI 아님.
  - 이력서 추출(직원): 규칙 기반 기본, openai 옵션.
  - LinkedIn: 실제 HTTP 클라이언트 코드는 있지만 게시·지원자 API 주소, scope, 버전에 **기본값 없음**(승인 전이라 의도적). 테스트와 E2E는 전부 FakeClient. 운영 모드에서는 FakeClient 거부.
  - 메일: 기본 `log`(카테고리와 ID만 기록), `smtp` 코드 있음, 실발송 미검증.
  - Microsoft Teams 회의, 캘린더 연동: **안 만듦**. 링크 붙여넣기만 (D-26, D-69).
  - 오퍼 레터 PDF: 안 만듦, HR 템플릿 필요 (D-27).
  - `NotImplementedError`는 approvals/kinds.py 추상 베이스 클래스 2곳뿐(하위 클래스 구현됨). TODO 주석 없음.
- 기존 DB와의 관계: 기존 테이블 컬럼명 다수가 문서에 없어 **INFERRED(추측)** 로 매핑. 실제 staffing_db나 스테이징에 `check-schema`를 돌린 적 없음. KT 녹화와 Prajwal 문서도 못 봄 (DECISIONS "Outstanding Phase 0 items").
- 디자인: globals.css 첫 줄 "Tokens follow Kim's prototype ... replace with Figma FME_HR-Tool tokens when reviewed". 즉 Yejin의 Figma 디자인은 **아직 적용 안 됨**, HTML 프로토타입을 대충 따른 수준.
- 배포 없음, 실제 직원·지원자 데이터로 돈 적 없음, 운영 DB 연결 없음. 시드는 @example.com 가짜 인물.
- 이상한 기록: DECISIONS "Workspace note (Part 1)"에 "다른 프로세스가 빌드 폴더에 파일을 쓰고 다른 hr_part1.zip을 넣었다"는 기록이 있음. 빌드 환경 관리 이슈.
- 판정: **코드 일부 동작** (테스트 141개가 실제 존재하고 개수가 문서와 정확히 일치, 문서상 SQLite와 MySQL 둘 다 통과. 외부 연동 LinkedIn, OpenAI, SMTP, Teams는 가짜 또는 미검증, 실제 DB 대조와 배포 0). Watchdog과 함께 가장 정직하게 쓰인 폴더.

#### 근거 없거나 문서끼리 안 맞는 부분
- 허브 data.js `hr-module`과 코드 비교
  - "AI writes an email from a few lines of requirements", "One brief, one email draft": 코드에 **메일 AI 작성 없음**. 공지 메일은 템플릿 변수 채우기만.
  - "Plan workshops and training with AI suggestions for categories, sessions and learning outcomes", "To a training event": **행사 AI 제안 없음**. learning outcome 필드도 없음.
  - "An assistant while you review: Ask questions about an applicant or a document": **없음**.
  - "A summary document for every event", "A three-step event setup": 코드에서 확인 안 됨.
  - "with the share of casual staff checked"(교원 비율): 비율 코드에 casual 비율 계산 없음(Casual은 고용 형태 목록에만).
  - "Set departments, teams and positions, and how many people each still needs": 직위의 staff_required는 기존 DB에만 있고 새 코드는 매핑 안 함.
  - "Can we manage more than one organisation? Yes. One account can switch between several companies": 회사 여러 개 데이터와 회사별 결재 유형은 있지만 **계정 전환 기능은 없음**.
  - "A match score from 0 to 100 for each application", "Clock-in records with late and overtime flags", "Approval types for leave, business trips, overtime and reimbursement", "review reminders": **코드와 맞음**.
  - 정리: 허브 문구 일부는 CEO 코드가 아니라 **Yejin의 FME_HR-Tool 디자인(미래 화면)** 에서 온 것으로 보임. 출처를 구분해야 함.
- 허브는 LinkedIn을 전혀 언급하지 않음("Post jobs to your careers page"만). CEO 문서는 LinkedIn이 **주 채널**. 반대로 LinkedIn은 승인 대기라 지금 사이트에 쓰면 안 되는 것도 맞음.
- 컨셉 문서 vs 프로토타입: LinkedIn Integration 화면은 "Formee will never post to LinkedIn", 공고 4단계는 LinkedIn에 게시. 문서가 Kim에게 문구 수정 요청(15장 Q5). 코드 Part 3은 문구를 "jobs are posted"로 고침.
- 컨셉 문서는 LinkedIn 컬럼을 job / job_applications에 추가하라고 제안(6.4), 코드는 기존 테이블 보호를 위해 새 테이블 5개로 바꿈 (D-37, 의도된 차이).
- AI 직무 설명: 컨셉 문서는 기존 백엔드가 GPT-4o-mini로 생성한다고 하고, 새 코드 주석도 openai 옵션을 말하지만 실제 함수는 템플릿만 반환.
- 기존 DB 자체의 불일치(문서 11장): API 주소 포트가 문서마다 다름(5001 / 5000 / 없음), 상태값 철자 혼재, 역할 모델 2개, 테스트 행 섞임, 출퇴근·면접 피드백·알림 테이블 없음, 휴가 잔여일 정책 없음.
- DECISIONS 첫 줄: "Data model = Section 10 (the build request said Section 9)": 빌드 지시서와 문서 번호가 어긋났음.
- 허브 desc "Two tools today, with more on the way"는 HR 업종에 HR Module + Crew OS 둘을 말함. 둘 다 출시 전(comingSoon).

#### 업종
- 컨셉 문서와 코드 모두 **교육기관 사내 HR** 전제: TEQSA 비율, TEQSA/ANMAC CV, 학과(discipline group) 69개, 강의 시수, 학업 직원 유형, 캠퍼스.
- 허브 배치는 HR 업종 `hr-module`. 기능 대부분(채용, 결재, 직원 기록, 출퇴근, 문서)은 업종 무관이라 HR 업종이 맞음. 교육 특화 부분은 허브의 "Built for education providers" extra 섹션처럼 따로 묶는 지금 구조가 적절. Education 업종 페이지에서 cross-link 가능.

#### 겹침
- **Yejin의 FME_HR-Tool**: 이 repo CLAUDE.md의 `components/hr-tool/` 제품, Figma FME_HR-Tool. 같은 제품의 디자인 쪽. 별개 제품 아님.
- SMS, LMS(같은 SCEI-HE 고객, 같은 스택, 같은 방식 "design report + build spec"): 기능 겹침은 적음. 교원 비율의 EFTSL은 원래 SMS 쪽 학생 데이터가 필요하지만 HR 코드는 손으로 입력.
- Crew OS: 허브 `hr-bundle`에 같이 묶임. Crew OS의 "HR 에이전트(대체 근무 채우기, 직원 기록 갱신)"가 이 모듈의 시간표·직원 기록과 겹칠 수 있음.
- Watchdog: HR mini/HR 체크리스트(급여 변경 보류 등)가 감독 대상으로 "HR 시스템"을 가정. HR Module이 그 HR 시스템 후보가 될 수 있음(문서 근거 없음, 개념적 연결).
- BlueGen: 리드 명단 vs 지원자 명단, 겹침 없음.

#### 사이트 배치안
##### Tool row (업종 페이지)
- name: HR Module
- short-name chip: HR Module
- summary: Hiring, leave and staff records in one portal.  (현재 문구 유지 가능)
- desc: One HR portal for the whole staff journey: hiring with AI screening, leave and approvals, staff records and shifts, attendance and HR documents.
- highlights
  - [Hire with AI screening, "Every application gets a match score and a short analysis. Your team makes every decision.", users]
  - [Leave and approvals online, "Six leave types and five other request types, routed to the right manager with reminders.", calendar-clock]
  - [Staff records kept safe, "Tax and bank details are encrypted, masked and shown only to payroll staff.", id-card]

##### Tool page
- hero desc: From job ad to first day and beyond. HR Module brings hiring, leave, staff records, shifts and HR documents into one portal, with AI that helps your team review applicants but never decides for them.
- journey: flow (현재 5단계 유지, 문구만 조정)
  1. Set up your organisation (chips: Organisation) : companies, campuses, departments, teams and positions
  2. Hire (chips: Jobs, Talent pool) : post to your careers page, screen with AI, interview and offer
  3. Bring them on board (chips: Move to Staff) : accepted offer and checked documents become a staff record and a portal invite
  4. Manage day to day (chips: Approvals, Work shifts, Attendance, Documents)
  5. Develop (chips: Events) : training sessions with hours recorded for each person
- features
  1. Hire with AI screening · "Every application gets a match score and a short analysis of fit, strengths and risks. Your team reviews and decides." · Match score from 0 to 100 · Screening questions checked against your ideal answers · Talent pool brings good candidates back · 시각: 지원자 카드 + 점수 링 (현재 scene:hrAiScore 유지)
  2. Leave and approvals · "Staff request leave and other approvals online. Each request goes to the right people, with reminders if it waits too long." · Six leave types plus overtime, trips, reimbursement, payments and activity funds · One approver, all approvers or a minimum number · After-approval tasks ticked and recorded · 시각: 요청 카드 + Partly Approved 칩 (scene:hrApprovals 유지)
  3. Staff records and shifts · "Current, incoming and past staff in one list, with shifts and clock-in records." · Personal and pay details shown only to the right roles · Fixed or flexible shifts · Late, early leave and missing punch flags · 시각: 직원 목록 + 마스킹된 TFN
  4. HR documents and messages · "Issue HR documents from versioned templates and send messages that fill in each person's details." · Document numbers and expiry set for you · Review reminders before a template is due · Scheduled messages with delivery status per person · 시각: 문서 카드 + "Review due" 배지 (현재 scene:hrAiEmail은 AI 작성 장면이라 교체 필요)
- ai cards (코드에 있는 것만)
  - [sparkles, "Match score on every application", "Applications are scored and summarised before anyone opens them."]
  - [file-text, "Resume to profile", "Key details are pulled from a resume into the staff record for HR to check."]
  - [shield-check, "Advice, not decisions", "AI never moves, rejects or blocks an applicant. People do."]
  - [search, "Talent pool matches", "When a new job opens, past candidates with matching skills come back to the top."]
- audience cards
  - [HR teams, "Hiring, staff records, approvals and documents in one place.", 사진: HR 담당자가 지원자 목록 검토]
  - [Hiring managers, "Approve shortlists, give interview feedback and see only your own roles.", 사진: 면접 패널]
  - [Staff, "Request leave and check your attendance without paper forms.", 사진: 직원이 노트북으로 휴가 신청]
- extra: "Built for education providers." 유지. 단 Staff to student ratio 문구에서 "with the share of casual staff checked" 삭제. TEQSA 이름을 쓰려면 "for regulator reporting" 정도로.
- FAQ
  - Q: Does AI decide who gets hired? A: No. AI gives each application a match score and a short analysis. Your team reviews applicants and makes every decision. (유지)
  - Q: Who uses HR Module? A: HR staff, hiring managers, approvers and every staff member for their own requests and attendance. Access is set per group, module by module.
  - Q: Are tax and bank details protected? A: Yes. They are encrypted, masked in lists and shown one at a time only to people with payroll access, and every view is recorded.
  - Q: Do staff need a separate login? A: No. Staff use the same portal for their own leave requests and attendance.
  - Q: How can I try HR Module? A: Use Get notified on this page to hear when HR Module launches, or contact the Formee team with any questions. (유지)
- 빼야 할 주장: AI 메일 작성("AI writes an email", "One brief, one email draft"), 행사 AI 제안과 learning outcomes, "An assistant while you review", 행사 요약 문서, casual staff 비율 확인, "One account can switch between several companies"(데이터는 다중 회사지만 전환 기능 없음), LinkedIn 게시·지원자 연동(승인 대기, 기능은 꺼져 있음), Microsoft Teams 회의 자동 생성, 휴가 잔여일, 오퍼 레터 자동 생성, TEQSA 보고 "준수" 표현, "110 tests passed" 같은 개발 수치.
- 필요 아이콘: 현재 목록으로 충분. 선택적으로 "file-text", "shield-check"(추가 필요할 수 있음).

#### CEO에게 확인할 것
- 외부 판매 제품인지, SCEI/SCEI-HE/Formee Express 사내 포털인지. 판매라면 교육기관 전용인지 일반 기업용인지.
- 허브 문구의 AI 메일, 행사 AI, 리뷰 어시스턴트는 Yejin의 FME_HR-Tool 디자인 기준 로드맵인지. 사이트에 "coming" 없이 써도 되는지.
- LinkedIn API 승인 현황과, 승인 후 사이트에 LinkedIn을 주요 기능으로 올릴지.
- 이 새 빌드(Flask + Next.js)가 기존 Animesh 백엔드를 대체하는지, 그 위에 붙는지. 스테이징 대조(`check-schema`) 일정.
- 휴가 정책(잔여일, 결재 라인), 출퇴근 범위(포털 버튼 vs 기기), 직원 ID 형식, 오퍼 레터 양식, 불합격자 보존 기간.
- 가격: 허브의 29 / 79 / 199는 임시값. HR Module 가격 모델(직원 수당, 기관당).
- Crew OS와 묶은 HR bundle 구성이 맞는지.

#### 가장 큰 리스크
- 허브가 CEO 코드에 없는 AI 기능(메일 작성, 행사 AI, 리뷰 어시스턴트, 회사 전환)을 이미 소개하고 있고, 실제 코드는 실제 DB 대조·배포·외부 연동(LinkedIn, OpenAI, Teams)이 0인 사내용 빌드라, 출시된 일반 HR SaaS처럼 읽힐 위험.

### 2-16. Iceman (Iceman)

#### 읽은 파일
- 경로: `Others_261204/Iceman/` (작업 사본에서 읽기만 함. 실행, 설치, 빌드, 테스트 안 함)
- 문서 1개: `Iceman_Phase_9a_Choices_25Nov2026.docx` (1쪽, 전부 읽음). 제목 "Iceman Phase 9a: Five Decisions Made on Zubair's Behalf", 2026-11-25. Zee가 Zubair 지시로 Claude의 Phase 9a 질문 5개에 답한 메모(휴머노이드 연결은 벤더 SDK + 자체 어댑터, CI 키트 2종, 보드별 역할 제한 수용, 허용 라이선스 탐지 모델만, 5번 보드 = Khadas Edge2). 이미지 없음. 내용은 코드의 `docs/decisions.md` D-014~D-018과 같음
- 풀린 `iceman/` 폴더(457 파일) = **`iceman-decisions-backlog-1.zip`과 완전히 같음** (`diff -rq` 차이 0). 즉 풀린 폴더는 최신본이 아니라 중간 스냅샷. 최신은 `iceman-phase-10-sim.zip`(515 파일, 11/25 10:02)
- zip 19개: 모두 같은 `iceman/` 루트를 가진 **누적 스냅샷**(앞 단계 파일을 전부 포함하고 추가·수정). 파일 수와 저장 시각(11/24 22:27 ~ 11/25 10:02, 약 12시간)
  - phase-0 62 → phase-1 129 → phase-2 183 → phase-3 210 → phase-4 224 → phase-5 240 → phase-6 255 → phase-7 283 → phase-8 402
  - pilot-readiness-1 423 (phase-8 + R3 허가 장비, R2 대기열 신호 시간 + 9-prep 내용 일부)
  - phase-9-prep 418 (phase-8에서 갈라짐, pilot-readiness의 장비/대기열 파일 5개 없음)
  - phase-9a 439 (9-prep + pilot-readiness 5개 + 보드 무관 컴퓨트. 두 갈래가 여기서 합쳐짐)
  - decisions-backlog-1 457 (= 풀린 폴더) → pricing-metering-1 461 (+ ADR 0027 가격 모델 미터링, 0013 마이그레이션, 벤더 비교 문서) → phase-9b 490 (+ 휴머노이드 어댑터, 탐지 모델, 빌드 환경) → phase-9b-update-1 500 (+ 가격 placeholder 0014, 가격 시나리오 스크립트, EMQX ACL, 벤치마크) → queue-1 506 (+ 장치 디렉터리, 중국 셀 설계 노트) → **phase-10-sim 515** (+ Snow Groomer 시뮬레이션: 지형, 스노캣, 그루밍 실행기)
  - 단계 사이 지워진 파일은 phase-6 → 7의 `provisional_api.py` 1개뿐 (ADR 0005의 임시 API를 계획대로 제거)
  - **phase-8.zip과 phase-8(1).zip은 바이트 단위로 같은 파일** (`cmp` 일치, 크기 524,569). 저장 시각만 6분 차이. 중복 다운로드
- 정독(최신 phase-10-sim 기준): README.md, docs/phases.md(366줄, 단계별 수용 기준 표), docs/decisions.md, docs/data-ownership.md, docs/spec/README.md, docs/spec/snow-groomer-plugin.md, docs/phase9/README.md, vendor-comparison-2026-11.md, vendors.yaml(앞부분), hil-test-plan.md(앞부분), docs/pricing/scenario-example.yaml, ADR 0001·0014·0027·0028 전체 + ADR 32개 목록과 상태 줄, safety/safety-controller-spec.md, migrations 0001(관할 지역 표)·0014, slo/slos.yaml, models/catalog.yaml, scripts/pricing_scenario.py, billing-service 가격 테스트, console 전체(app 10개 화면(page.tsx) + API 라우트 5개, components 10개, globals.css)
- 넓게 확인: 가격 키워드 grep(코드, md, yaml, json, ts 전체), 규정 키워드 grep, 이미지·PDF·HTML 파일 검색, 다른 Formee 제품 이름 grep
- 규모(최신): Python 약 22,960줄(그중 test_*.py 약 4,700줄), 콘솔 TS/TSX 약 1,550줄, Markdown 약 1,755줄, FastAPI 서비스 19개, ADR 32개, Alembic 마이그레이션 16개. 풀린 폴더(decisions-backlog-1)는 Python 약 19,840줄
- 없는 것: 코드가 계속 인용하는 원본 기획서 *"Iceman: Architecture and Product Specification, Draft v1, 25 Nov 2026"* (Part A 제품, Part B 아키텍처, Part C 단계 계획)는 **폴더에 없음**. 그래서 시장 규모, 판매 메시지, KPI 원문은 확인 불가

#### 무엇인지
- **도로·공사 구간 안전용 휴머노이드 로봇과 그 클라우드 운영 플랫폼.** README 첫 줄 "Road and work-zone safety humanoid with a role toggle (Formee Holdings, Security/Safety domain)". 로봇 몸 하나가 역할을 바꿔 가며 5가지 일을 함
  - R1 Ice clearing: 결빙 제거(긁기, 솔질, 제설제 살포, m2당 살포량 기록)
  - R2 STOP/SLOW signalling: 공사 구간 양끝에서 STOP/SLOW 표지판(패들)을 드는 신호수 역할. 두 로봇이 동시에 SLOW가 되지 않게 3중 인터록
  - R3 Traffic management: 콘(라바콘) 테이퍼 설치·회수, 작업 구역 침입 차량 감지 후 작업자 웨어러블·경적 경보
  - R4 Material carrying: 현장 자재 운반(지점 간, 따라오기, 반복 경로, 카트 밀기), 사람 근처 감속, 과적 거부
  - R5 Vehicle driving: 현장 안 차량 운전(휴머노이드가 운전석에 앉거나 by-wire 키트), 지오펜스, 독립 정지 장치. 공공 도로는 승인 기록 없으면 잠김
- **Snow Groomer 플러그인**(대표 요청 11/25): R1의 플러그인 모듈로, 스키장 슬로프에서 휴머노이드가 제설차(스노캣)를 운전해 정설. R5 운전 기능을 사용. "여섯 번째 역할 아님". 지금은 계획 미리보기만, 시뮬레이션은 phase-10-sim에서 통과
- 클라우드: 역할 관리자(Role Manager)가 역할 전환 전에 11가지 게이트(부착 도구 확인, 승인, 근무표, 날씨, 라이선스, 컴퓨트 성능 등)를 검사. 원격 조종(teleop) 리스와 dead-man, 콘솔 비상 정지, 사건 보고, 증거 영상 보관, OTA 스킬팩 배포, 사용량 미터링
- 하드웨어는 만들지 않음. 휴머노이드 벤더 미선정(Figure, Tesla Optimus, Unitree 등 11개 후보, 데이터 없음). 지금은 전부 시뮬레이터와 mock 몸체
- 용어
  - TGS (Traffic Guidance Scheme): 공사 구간 교통 통제 계획서. 승인 없으면 R2/R3 활성화 불가
  - Interlock: 양쪽 신호 로봇이 동시에 SLOW를 보이지 못하게 하는 잠금 장치(피어 하트비트 + 클라우드 중재자 토큰 + 독립 안전 컨트롤러)
  - Skill pack: 역할별 로봇 소프트웨어 묶음. 서명되어 lab → pilot → general 링으로 배포
  - HIL (Hardware-in-the-loop): 실제 하드웨어를 붙인 시험. 계획서만 있음
  - Cell: 국가별 Azure 배포 단위(AU, MY)

#### 누구를 위한 것인지
- 구매자(문서 기준): 도로·건설 공사 회사. 파일럿 파트너로 말레이시아 대형 건설사 6곳 지정(D-008: Gamuda, IJM, Sunway Construction, MRCB, WCT, UEM Group). **연락·합의 근거는 없음**(이름만 결정 표에 있음)
- 스키장(Snow Groomer): 일본, 북미, 영국, 호주 리조트 이름이 "sign-off 대상"으로만 나열(D-012)
- 사용자 권한(코드): admin, supervisor, planner, operator, platform_admin(Formee). 콘솔 사용자는 관제/현장 감독자
- 시장: 관할 지역 시드 데이터 = 호주 NSW·VIC·QLD(AS 1742.3), 말레이시아(규정 OPEN), 미국 콜로라도(MUTCD), 일본(규정 OPEN). Azure 셀은 AU와 MY만. 중국은 Alibaba Cloud 설계 노트만
- 외부 판매용 전제(라이선스, 요금 명세서, 테넌트). 단 실고객 0

#### 핵심 특징
- 한 몸, 다섯 역할: 역할 전환은 게이트를 모두 통과해야만 가능, 모든 전환은 해시 체인 감사 로그에 기록
- 안전 우선 설계: STOP이 기본값, 어떤 고장이든 1초 안에 STOP(시뮬레이션), 정전 시 스프링으로 STOP 복귀(요구사항), 로봇이 클라우드 판정을 믿지 않고 클라우드도 로봇 판정을 믿지 않음(콘 위치는 클라우드가 재검증)
- 사람이 끝까지 통제: 콘솔 비상 정지(로봇별, 전체), 원격 조종 리스, 공공 도로 운전은 기록된 승인 필요, 모듈 끄기는 감독자도 가능(켜기는 admin만)
- 벤더 중립: 휴머노이드는 `HumanoidAdapter` 뒤에, 컴퓨트 보드 6종 하나의 코드 경로, 탐지 모델은 Apache-2.0/MIT만(AGPL 금지)
- 국가별 데이터 셀: Azure AU·MY, 테넌트 격리(Postgres RLS)

#### 주요 기능
- 역할 관리(Role Manager): 상태 기계(ACTIVE → SAFE_STATE → DEGRADED), 11개 게이트, 일괄 배정, 강제 안전 상태, 관할별 정책 표
- R2 신호: 신호 쌍 구성, 시작·보류·확인, SLOW 토큰(중재자 서명), 대기 차량 수에 따라 녹색 시간 조정(상하한 고정), STOP 위반 차량 영상 기록
- R3 교통: 작업 구역 다각형(PostGIS), 콘 계획과 설치·회수 미션(0.3 m 이내 검증), 침입 예측(3초 경로), 웨어러블·경적 경보, 허가 장비(UWB 비콘) 진입은 경보 제외
- R4 운반: 작업 유형 4종, 선언 하중·측정 하중 이중 거부, 사람 3 m 안 0.3 m/s 이하·1 m 안 정지, 카트별 정격 하중
- R1 결빙 제거: 다각형 커버리지 계획, 잔여 결빙 지도, m2당 살포 기록, 환경 리포트, 미끄러짐 3회/60초면 안전 정지, 호퍼 잔량과 보충 이동
- R5 운전: 차량 등록, 지오펜스, 경로/원격 모드, 미끄러짐 고려 예측 정지, 독립 정지 장치(500 ms watchdog), 원격 조종은 왕복 300 ms 넘으면 차단, 공공 도로 잠금
- Snow Groomer: 모듈 카탈로그와 조직·현장 단위 on/off, 슬로프 커버리지 계획(경사 한도 25도 제안), 스키 패트롤 폐쇄 확인, 사람 감지 정지(시뮬레이션)
- 운영: 사건 관리(S1은 규제기관 보고 규칙, 타임라인 추가만 가능), 증거 클립(SHA-256, 보관 체인, 법적 보존), OTA 링 배포와 자동 롤백, V2X 읽기 전용(NTCIP, SCATS, C-V2X 가짜 어댑터)
- 과금: 역할 라이선스(plan: buy, lease, raas, pilot), 6가지 가격 모델 미터링, 월간 명세서 미리보기(청구서 아님)
- 콘솔: Fleet, Worksites, Signal pairs, Incidents, Modules, Fleet admin, Sign in (아래 디자인 시각 자료)
- Phase 0~10은 **개발 단계**이지 제품 모듈 아님. 사이트에는 5개 역할 + 플러그인으로 보여 줄 것

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (가격 모델 6가지만, 요금표는 placeholder)
- **사이트 표기:** 피그마에 없음(허브에 아직 없음) → 하드웨어·현장 서비스라 문의형(12/07 대표님 답변 없음, 기존 원칙 유지)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Iceman** | All plans | Talk to Our Team | Talk to Our Team | - | - | 허브에 아직 없음. 현장 서비스 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 없음. 판매 가격은 어디에도 없음. 가격 "모델" 6가지만 결정(D-009: 톤당 처리량, 건당 대응 수수료, 월 구독, 역할별 로봇-시간, 차로 폐쇄·현장 교대당, 가동률 보장 연간 리스). 대표 지시 "Final prices not needed now", 요금표는 `placeholder` 표시, 명세서에 "PLACEHOLDER prices: not for invoicing" 문구(ADR 0027, migrations/0014, billing-service). 콘솔 Fleet admin 문구도 "Prices are to be confirmed"
- 참고가만 (판매 가격 아님)
  - 테스트 데이터: `services/billing-service/tests/test_pricing_models.py`의 MYR 요금표(per_tonne 100, per_incident 50, per_closure_shift 900, per_robot_hour 40, lease_per_robot_month 3000, 고장 크레딧 150). 계산 검증용 임의 숫자
  - 시나리오 예시: `docs/pricing/scenario-example.yaml` (MYR, 로봇 2대, 22일, 목표 월 20,000으로 손익분기 단가 계산). 파일 스스로 "ASSUMPTIONS ... not data, not prices"
  - 경쟁·부품가: `vendor-comparison-2026-11.md`의 휴머노이드 공개가(Unitree G1 US$21.6k, G1-D US$38.8k~66.3k, H2 US$40.9k, Tesla 목표 US$20~30k, Figure 비공개)
- 숫자(전부 시뮬레이션 결과, 실측 아님): 고장 후 1초 안 STOP, 침입 감지에서 경보까지 약 5 ms(프로세스 안), 콘 9개 0.3 m 이내 검증, 40 m2 결빙 100% 제거, 차량 13.8 km/h에서 1.17초 정지, 슬로프 160x32 m 15도 99%+ 정설 약 9분, YOLOX-nano p95 약 21~23 ms(1 vCPU 샌드박스, R2~R4 예산 20 ms 미달)
- SLO 목표(코드): API 가용성 99.5%, 작업자 경보 1초 이내 99.9%, 차량 원격 왕복 300 ms 이내 99% 등. 배포가 없으니 측정된 적 없음
- 소구 문구 후보: "One robot, five road-work roles", "STOP is always the default", "people stay in control". 원본 기획서가 없어서 공식 피치 문구는 확인 불가

#### 규정/컴플라이언스 주장
- 인증 주장 없음. 표준은 "목표" 또는 "참고"로만 언급
  - 안전 컨트롤러: "target SIL-rated per IEC 61508 / ISO 13849" (초안 요구사항, 펌웨어 미구현)
  - R4 공유 공간: ISO 3691-4를 개념 참고로
  - Snow Groomer: ISO 17757(자율 기계 안전) 참고, 리조트별 운전자 자격·보험사 승인 OPEN
  - 벤더 평가 기준: ISO 13482 / ISO 10218 안전 증거
  - 호주 공사 표지 AS 1742.3, 미국 MUTCD AFAD. 호주 주별 교통 통제원 자격이 로봇에 적용되는지 OPEN, 말레이시아·일본 도로공사 규칙은 "to be researched"
- 공공 도로: 공공 도로 운전(Stage 4)과 실시간 도로 결빙 제거는 OPEN, 코드가 잠가 둠. 펜테스트는 공공 도로 파일럿 전 필수(B14)인데 미실시, 펜테스트 업체 후보 6곳만(D-010)
- 개인정보: 영상 보관은 "DPIA-based retention per market"이 OPEN, 얼굴·번호판 가림(redaction)은 미구현
- 보안 점검(로컬): gitleaks, pip-audit, npm audit 결과 깨끗하다고 phases.md 기록(외부 감사 아님)
- 이름: "Iceman"은 마블 X-Men 캐릭터 이름(Aegis의 내부명 "Iron Man"과 같은 마블 계열). 상표 검토 기록 없음

#### 코드 실제 상태
- 스택: Python 3.12 FastAPI 서비스 19개(tenant, device-registry, role-manager, skillpack-registry, telemetry, fleet, audit, signalling, command, worksite, intrusion, logistics, ice, drive, billing, ota, media, v2x-gateway, incident), `libs/iceman_common`(Aegis의 `aegis_common`을 옮긴 것), `libs/iceman_protocol`(MQTT), 엣지 에이전트(시뮬레이터 로봇), ROS 2 인터페이스 정의, Postgres + PostGIS + RLS, Kafka/Event Hubs, EMQX, OpenTofu(Azure AU·MY), Helm, Argo CD, Next.js 콘솔
- 테스트 개수(직접 셈, 최신 phase-10-sim): Python `def test_` **239개**(48파일), `@pytest.mark.parametrize` 11곳(실제 실행 수는 더 많음. 예: 장애 주입 12 시나리오 x 8 시드), 콘솔 TS `test(` **14개**(lib/*.test.ts 3파일). 풀린 폴더(decisions-backlog-1) 기준은 Python 194개(37파일) + parametrize 9곳 + TS 14개. 단계별 증가: phase-0 13 → phase-2 74 → phase-7 137 → phase-8 148 → backlog 194 → queue-1 221 → 10-sim 239
- 문서 주장과 비교: README와 phases.md에 **전체 테스트 개수 주장이 없음**("pytest green", "Met" 표기만). 부분 주장(게이트 11개, 실패 21·통과 14 케이스, 어댑터 계약 HA-01~10, 브리지 적합성 17개 체크, SLO 규칙 42개)은 이름은 코드에 있으나 하나씩 세지는 않음. 실행 안 함(규칙)이라 통과 여부는 문서 주장만
- 실제로 도는 로직: 역할 게이트, 인터록 시뮬레이터와 장애 주입, 해시 체인 감사, RLS 테넌트 격리, 미터링 산식, 커버리지 계획, 차량 물리 모델, 지형·스노캣 모델. 로컬 `make up-local`로 헬스 체크까지 했다고 기록
- 가짜·시뮬레이션(코드와 문서가 스스로 표시): 로봇 몸체(mock 휴머노이드, 다리형/카트형 프리셋), 레이더·교통·사람(태그로 대체), 웨어러블·경적 게이트웨이 FAKE, V2X FAKE(쓰기 거부), 날씨 실데이터 없음, 안전 컨트롤러는 Python 시뮬레이션 모델(실제는 별도 MCU 펌웨어, 미작성), 벤더 추론 백엔드(TensorRT, HailoRT, Edge TPU, RKNN) pending, RT-DETR 미변환. 모델 가중치는 저장소에 없음(스크립트로 내려받는 방식, YOLOX만 받아 검증했다고 기록)
- 배포·검증: Docker devstack은 빌드 샌드박스에서 실행 안 됨, `tofu plan` 실행 불가(Azure 구독 없음), Helm은 CI에서만 예정, GitHub Actions도 GitHub에서 돌린 적 없음. 실제 로봇, 실제 현장 영상, HIL, 독립 안전 평가자 0. 벤더 평가표 값은 전부 null
- Phase 9(하드웨어 통합)는 막혀 있음: 휴머노이드 벤더, 개발 키트(AGX Orin, Pi 5 + Hailo), 안전 MCU, 패들 액추에이터, UWB, NFC, 차량 정지 릴레이, 현장 영상, HIL 시설 모두 없음(decisions.md "Still blocking")
- 판정: **코드 일부 동작** (테스트 239개 + 콘솔 14개가 있고 로컬 서비스 기동·테스트 통과를 문서가 주장. 그러나 로봇, 센서, AI 모델 운용, 배포, 실고객, 파트너 합의 모두 0. 전부 시뮬레이션). phases.md가 "Met / Written, not run / Not verifiable"을 나눠 적어 정직한 편

#### 디자인 시각 자료
- 이미지, 스크린샷, 로고, PDF, HTML, Figma 링크, 영상: **없음** (19개 zip과 풀린 폴더 전체 검색. docx에도 이미지 없음)
- 프론트엔드 코드: **있음, 실행하면 볼 수 있는 화면** (`iceman/console/`, 최신 phase-10-sim 기준. Next.js 15.5 + React 19, 외부 UI 라이브러리 없음, 순수 CSS 한 파일)
  - 화면(라우트) 10개
    - `/` Fleet: 사이트 지도(SVG, 로봇 위치 점: 활성 초록 / 고장 빨강 / 기타 파랑) + 로봇 표(시리얼, 역할, 상태 알약, 배터리·예상 시간, 로봇별 E-STOP 버튼)
    - `/robots/[id]`: 로봇 상태(Health) + Role 전환 패널(게이트 결과 실시간 표시, 승인)
    - `/worksites`, `/worksites/[id]`: 작업 구역과 콘 지도(SVG 다각형, 콘 검증 표시), 침입 경보 피드(지연 시간), 승인 목록, 그리고 패널 4개(Material tasks, Ice clearing: 결빙 히트맵·잔여 결빙, Authorised plant, Vehicle driving: 차량 E-STOP)
    - `/pairs`, `/pairs/[id]`: 신호 쌍. 큰 원형 패들(STOP 빨강 #c4161c 흰 글자, SLOW 노랑 #f2c200 검은 글자, TURNING 빨강·노랑 사선 줄무늬, UNKNOWN 회색) + Controls
    - `/incidents`: 사건 목록과 타임라인
    - `/modules`: 역할별 모듈 표 + 조직/현장 on/off 토글(Snow Groomer 포함)
    - `/admin` Fleet admin: 역할 라이선스, 30일 역할별 로봇-시간, 사용량 명세서 표(Pricing model / Quantity / Unit price / Amount, "not priced"), OTA 롤아웃
    - `/login`: 개발용 토큰 붙여넣기(운영은 Entra ID)
    - 상단 고정 헤더: "Iceman" 워드마크(텍스트) + 메뉴 7개 + 오른쪽 전체 비상 정지 버튼(EstopAll)
  - 디자인 시스템(`app/globals.css`): CSS 변수 라이트/다크 자동 전환. 라이트 = 배경 #f6f7f9, 카드 흰색 #ffffff, 보조면 #eef1f5, 글자 #14181f, 보조 글자 #5b6573, 테두리 #d7dce3, 강조 파랑 #0b5cd5, 정상 초록 #0d7a3a / #dff4e7, 경고 갈색 #8a5a00 / #fff1cf, 위험 빨강 #b3261e / #fde3e1, 비상 정지 #c4161c. 다크 = 배경 #0f1216, 카드 #171b21, 강조 #6ea8ff
  - 폰트: system-ui(시스템 기본, 15px/1.45), 별도 웹폰트 없음
  - 컴포넌트: 카드(radius 10, 1px 테두리), 상태 알약(Pill: ok/warn/bad/idle), 표, 버튼(primary 파랑, estop 빨강 굵은 글자, big 18px), 토글, SVG 지도(SiteMap), 패들 원(120px)
  - 성격: 관제용 기능 화면(대시보드 뼈대). 브랜드 디자인이나 마케팅 시각물은 아님. 로봇 사진·렌더링 없음
  - 그 밖: `deploy/monitoring/dashboards/iceman-slo.json`(Grafana SLO 대시보드 정의, 코드)
- 결론: 사이트용 시각물은 직접 만들어야 함. 콘솔의 패들 STOP/SLOW 원, 콘 테이퍼 지도, 역할 전환 게이트 목록이 일러스트 소재로 쓸 만함

#### 근거 없거나 문서끼리 안 맞는 부분
- 풀린 `iceman/` 폴더는 최신이 아님(decisions-backlog-1과 같음). 최신 zip(phase-10-sim)에는 가격 placeholder, 휴머노이드 어댑터, 탐지 모델, Snow Groomer 시뮬레이션이 더 있음. 폴더만 보면 상태를 덜 보게 됨
- "D-001 to D-013 locked"(phases.md, spec/README)라고 하지만 decisions.md 표에는 **D-013이 없음**(D-012 다음 D-014)
- 기획서 Draft v1이 폴더에 없는데 코드는 Part A/B/C 조항(A3, A4.1, A10, B5.2 등)을 계속 인용. 원문 대조 불가
- 파일럿 파트너 6곳, 리조트 sign-off 대상 수십 곳은 "결정"으로 적혀 있지만 연락·계약 근거 없음. Bukit Larut는 "architect's proposal, access to confirm"
- D-011 스노캣 파트너 중 Snow Trac(생산 종료로 추정), Leitner(로프웨이 회사)는 정설차 공급사가 아닐 수 있다고 문서 스스로 메모
- 1 vCPU 벤치마크에서 YOLOX-nano가 R2~R4 지연 예산(20 ms)을 못 맞춤. "CPU만으로는 R1만 가능, R2~R5는 가속기 필수"(phases.md)
- Snow Groomer 문서: 리조트 야간 기온이 요구사항 −20 °C보다 낮은 경우가 많음, 휴머노이드가 스노캣 조종석을 다룰 수 있는지 "unproven", 산악 통신 끊기면 2초마다 정지. 즉 시뮬레이션 통과와 실현 가능성은 별개
- 벤더 비교의 Unitree 보안 위험(CVE, 중국 서버 텔레메트리 보도), Tesla는 2027 이전 통합 불가. 후보 1순위들이 모두 실사용 조건 불확실
- 오래된 허브 시안(hub.js)의 Iceman 장면은 "Cold room 3, -18.4°C, 문 열림 경보"(냉동창고 온도 감시)로 그려져 있었음: 실제 제품(도로공사 휴머노이드)과 전혀 다름
- 문서는 "Security/Safety domain"이라 하지만 내용은 경비가 아니라 도로·건설 현장 안전과 노동 대체(신호수, 콘 설치, 운반, 제설, 운전)

#### 업종
- 1순위: 도로·인프라 공사(work zone), 건설 현장. 2순위: 스키 리조트(Snow Groomer, 장기), 겨울철 시설 제설
- 허브 산업 · slug: **새로 추가 필요** (`iceman`). 기존 8개 산업 중 가장 가까운 것은 Security지만, Security의 다른 제품(BigBrother 매장 CCTV, Watchdog AI 에이전트 감독, Aegis 로봇 경비)과 성격이 다름
- 제안: 새 산업 **"Construction and Infrastructure"** (또는 "Roads and Construction"). 임시로 Security에 둔다면 Aegis 옆에 두되 "work-zone safety"로 구분

#### 겹침
- **Aegis (Iron Man), 가장 큰 겹침**: 같은 팀, 같은 아키텍처를 그대로 옮긴 형제 프로젝트. Iceman 코드가 직접 "Aegis ADR 0003/0010/0019/0022/0025/0026/0029/0034 pattern", "`libs/iceman_common` (port of `aegis_common`)", "Aegis 500 ms dead-man pattern", 벤더 평가 기준 C14 "Reuse of Iron Man adapters"를 인용. 공통: 휴머노이드 + 원격 관제 + 원격 조종 리스 + Azure 국가 셀 + FastAPI + 해시 체인 감사 + MY/AU 시장 + 마블 영웅 코드네임(Iron Man / Iceman). 차이: Aegis = 건물·캠퍼스 경비와 시험 감독(사람·침입 감시), Iceman = 도로공사·현장 노동(신호, 콘, 운반, 제설, 운전). 예전 허브 시안은 Iceman을 Security 산업 이름으로만 두었고 내용은 추측(냉동창고)이었음. 둘 다 Security에 넣으면 "로봇 두 개"로 헷갈릴 수 있음
- Sportsman: 사이드라인 휴머노이드 + 현장 운영 + 시뮬레이션만이라는 패턴이 같음. 업무 영역은 다름
- Childcare Support Robot: 휴머노이드 서비스, 시뮬레이션만. 영역 다름
- BigBrother: 카메라 감지·경보·증거 클립 보관이 기술적으로 비슷(Iceman은 STOP 위반 차량·침입 클립). 대상 다름(주유소 vs 공사 구간)
- Watchdog, Crew OS: 사람 승인·킬 스위치·감사 로그 철학이 같음. 직접 겹침 없음
- 새 13개 폴더: CRM_BuildPulse는 이름상 건설 분야와 겹칠 수 있음(확인 안 함). Picker는 이름상 운반·로봇과 겹칠 수 있음(확인 안 함). 나머지(CarePulse, EduPulse, EstatePulse, Hospitalitypulse, RetailPulse, kinderpulse, ClinicOS, Reception 24:7, SoloPilot)는 이름상 관련 없어 보임(확인 안 함)
- Pulse(우리 제품): 이름 겹침 없음. 단 "~Pulse" 새 폴더들이 Pulse와 이름이 겹치는 문제는 Iceman과 무관

#### 사이트 배치안

- **12/08 결정:** Security (Construction 새 산업은 만들지 않음). Aegis와 "work-zone safety"로 구분. 아래 업종 제안은 12/05 검토 기록
##### Tool row (업종 페이지)
- name: Iceman (공개 이름은 상표 확인 후)
- short-name chip: Iceman
- summary: A work-zone robot that switches between road-work roles.
- desc: One humanoid robot that can hold the STOP/SLOW sign, set out cones, carry materials, clear ice and drive site vehicles, with every role switch checked first and a person able to stop it at any time.
- highlights
  - [Five roles, one robot, "Signalling, traffic cones, carrying, ice clearing and site driving.", repeat]
  - [STOP by default, "Any fault turns the sign to STOP, and two robots never show SLOW together.", octagon-x]
  - [People in control, "Every role switch is checked, and supervisors can stop one robot or all of them.", shield-check]

##### Tool page
- hero desc: Road work needs people standing in traffic, holding signs, moving cones and clearing ice. Iceman is a humanoid robot designed to take on these roles one at a time. Before it switches role, it checks the tool, the approvals and the conditions, and a supervisor can stop it from the console at any moment.
- journey: flow (5단계)
  1. Plan the work zone · "Add the site, the traffic plan and the approvals."
  2. Check before each role · "The robot confirms its tool, approvals, roster and weather before it starts."
  3. Work the zone · "Hold STOP/SLOW, set out cones, carry loads or clear ice."
  4. Alert and stop · "Warns workers about vehicles entering the zone and stops on any fault."
  5. Report · "Incidents, clips and usage are recorded for the site team."
- features (4)
  1. STOP/SLOW signalling · "Two robots run each end of a lane closure, with layered checks so both never show SLOW." · Signed handover between the two ends · Turns to STOP if the link drops · Green time follows the queue, within set limits · 시각: 패들 원 STOP(빨강)/SLOW(노랑) 두 개 + 차로 그림
  2. Cones and zone guard · "Sets out a cone taper from the plan, checks each cone and warns workers about intruding vehicles." · Each cone position checked from the cloud · Alerts to wearables and horns · Approved site plant does not raise alarms · 시각: 작업 구역 다각형 + 콘 점 + 침입 차량 경보 카드
  3. Carrying and ice clearing · "Moves materials around the site and clears ice from ramps and paths." · Slows near people, stops if someone is close · Refuses loads above the cart rating · Spreading logged for every square metre · 시각: 운반 경로 + 결빙 히트맵
  4. Site vehicles · "Drives site vehicles inside a geofence, with a separate stop unit on the vehicle." · Controlled stop at the fence · Independent stop if the robot freezes · Public roads locked without approval · 시각: 지오펜스 지도 + 차량 정지 카드
- ai cards (4)
  - [scan-eye, "Vehicle and people detection", "Spots vehicles heading into the zone and people near the robot."]
  - [list-checks, "Checks before every role", "Tool, approvals, roster, weather and licence checked each time."]
  - [file-text, "Incident drafts", "Safety events are grouped into a draft report for the site team."]
  - [package, "Updates in stages", "New robot software reaches a small group first and rolls back if health drops."]
- extra audience cards (3)
  - Road-works contractors · "Fewer people standing next to live traffic." · 사진: 도로 공사 차로 폐쇄
  - Construction sites · "Materials moved and paths cleared around the crew." · 사진: 건설 현장 통로
  - Winter sites · "Ice cleared from ramps and walkways before work starts." · 사진: 눈 덮인 경사로
- FAQ
  - Q: Does Iceman work on public roads? A: Not without approval. Driving on public roads stays locked until an approval for that site is recorded, and rules differ by country.
  - Q: What happens if something goes wrong? A: The robot is designed to turn its sign to STOP and stop safely on any fault, and supervisors can stop one robot or the whole fleet from the console.
  - Q: Which robot does it use? A: Iceman is built to work with humanoid robots from several makers. The robot is confirmed with each project.
  - Q: Where is data kept? A: Iceman is designed to run in-country, starting with Australia and Malaysia.
  - Q: How can I try it? A: Contact the Formee team to talk about a pilot on your site.
- 빼야 할 주장: 모든 시뮬레이션 숫자(1초 STOP, 5 ms 경보, 1.17초 정지, 99% 정설, 0.3 m), SLO 99.5%/99.9%, 파트너 건설사·리조트 이름, 특정 로봇 벤더명, IEC 61508/ISO 인증처럼 읽히는 문구, "replaces traffic controllers"(관할별 자격 적용 OPEN), 공공 도로 운전, 손 신호 교통 지휘(미구현), Snow Groomer를 출시 기능처럼 보이게 하는 것, 가격 숫자, "Iceman"을 상표 확인 없이 확정 이름처럼
- 가격 섹션: 상담형(Talk to Our Team). 하드웨어 서비스이고 가격 모델만 있고 가격 없음
- 필요 아이콘(Lucide): repeat, octagon-x, scan-eye, list-checks, package, traffic-cone, construction, snowflake (icons.js에 없는 것은 추가 필요)

#### CEO에게 확인할 것
- 공개 이름: "Iceman"(마블 캐릭터)을 그대로 쓸지, Aegis처럼 제품명을 따로 정할지
- 허브 산업: 새 산업(Construction and Infrastructure)을 만들지, Security에 Aegis와 함께 둘지
- 원본 기획서 "Iceman Architecture and Product Specification Draft v1"을 받을 수 있는지(시장, KPI, 피치 확인용)
- 휴머노이드 벤더 평가 진행 상황, 파일럿 파트너(Gamuda 등)와 실제 접촉 여부
- 가격: 6가지 모델 중 어떤 것으로 팔지, 사이트에 가격 없이 상담형으로 둬도 되는지
- Snow Groomer를 사이트에 언급할지(장기 계획) 여부, 그리고 최신본이 phase-10-sim이 맞는지(풀린 폴더는 중간본)

#### 가장 큰 리스크
- 사람 대신 차로에 서서 STOP/SLOW를 들고 차량을 운전하는 안전 핵심 로봇인데, 실제 로봇, 안전 컨트롤러 펌웨어, 센서, 현장 영상, HIL, 독립 안전 평가가 모두 0이고 결과는 전부 시뮬레이션. 관할별 교통 통제원 자격·도로공사 규정도 OPEN. 허브가 출시된 서비스처럼 보이면 과장 광고와 생명 안전 책임 문제가 가장 크고, 이름 "Iceman"의 상표 문제와 Aegis(같은 구조의 로봇 서비스)와의 혼동이 겹침

### 2-17. KinderPulse CRM (CRM_kinderpulse)

#### 12/08 업데이트 (Others_CRM_261208)
- **12/09 결정(사용자): 이 제품은 문서·허브에서 "KinderPulse"로 표기.** 아래 "CarePulse(어린이집)"는 대표님 폴더·코드에 적힌 이름 그대로 적은 것
- 새 폴더: `Others_CRM_261208/Childcare (CarePulse)/` (파일 50개). **폴더 이름이 "CarePulse"인 이유가 확인됨:** 최신 빌드가 KinderPulse를 바탕으로 **"CarePulse"라는 이름으로 다시 만든 어린이집 CRM**임(12/05, `CarePulse Build Summary.md`: "carried forward from KinderPulse v1.1"). 즉 폴더 이름 오기가 아니라 제품 이름이 바뀐 것
- **같은 이름 "CarePulse"가 두 제품:** 2-6 CarePulse(병원·GP·치과, Healthcare 폴더)와 이 어린이집 CarePulse는 코드·문서가 전부 다른 별개 제품(두 `carepulse_complete.zip` md5 다름). 허브에 둘 다 올리면 이름이 충돌함. (12/09) 문서·허브 표기를 KinderPulse로 정해 표기상 충돌은 해소
- **이전 폴더의 풀린 코드 182개 = 새 폴더 `Archive/code/kinderpulse_module_N.zip`** (`diff -rq` 차이 0)
- **12/05에 못 본 KinderPulse 후속판이 있음:** `kinderpulse_complete_v1.0.zip`(테스트 139), `v1.1.zip`(테스트 154, Azure 배포 설정·스케줄러 추가), 설치 매뉴얼 v1.0·v1.1, `AZURE_DEPLOYMENT.md`. **v1.0부터 requirements에 OpenCV·NumPy·Pillow·ReportLab 등 추가** → 12/05에 지적한 "의존성 누락"은 module_N까지의 문제이고 v1.0에서 고쳐짐
- **12/05 기록 정정:** "정적 화면 2개가 불러오는 `kp.js`가 없음"은 **틀린 기록.** 이전 폴더에도 `app/static/kp.js`(11/28, 2,357바이트)가 있었고 module_N·v1.0·v1.1 모두 있음
- **KinderPulse 근거 문서 4개가 새로 들어옴** (`Archive/docs/`: Benchmark and AI Feature List md, Concept Document, Stakeholder Tech Deck, System Architecture, 11/27). 여기에 **센터당 월 A$149 / 299 / 499 가격 제안**
- **새 CarePulse(어린이집) 빌드:** `Latest Build/code/carepulse_phase1~3.zip` + `carepulse_complete.zip`(9MB), 기능 스위치 95개(승인된 88개 + KinderPulse에서 가져온 안전·요금 기능 7개), AI 에이전트(리드 생성, 이메일, WhatsApp, 협상, 음성), 테스트 54개, 웹 화면 10개
- **새 문서 세트(12/05~06):** Benchmark and AI Features, Childcare CRM Benchmark(15 providers), Concept Document, Stakeholder Deck, System Architecture, **Ratio and Sleep-Check Regulations**, Administrator's Manual(md·pdf), **Childcare Software Price Benchmark 2026**(학생당 과금 제안)
- **시각 자료가 생김:** 화면 목업 7장(`Interface Design/`), KinderPulse 로고 시안 5장(`Latest Build/logos/`)
- 클라우드 전용 문제 없이 폴더 전체를 읽음

#### 읽은 파일
- **12/08 폴더 구성:** `Archive/code/`(kinderpulse module A~N zip 14개, complete v1.0·v1.1, 설치 매뉴얼 docx 2개, AZURE_DEPLOYMENT.md), `Archive/docs/`(KinderPulse 문서 4개), `Latest Build/code/`(carepulse zip 4개 + Build Summary md), `Latest Build/docs/`(CarePulse 문서 docx·pptx 6개, 관리자 매뉴얼 md·pdf, 가격 벤치마크 md·pdf), `Latest Build/Interface Design/`(png 3 + jpg 4), `Latest Build/logos/`(jpg 5)
- **KinderPulse zip 관계:** module A → N 누적(12/05 기록과 같은 단계 구조), N → complete v1.0(파일 182 → 184, 배포·설정·의존성 수정) → v1.1(194, `scheduler.py`, `deploy/`, `AZURE_DEPLOYMENT.md` 추가)
- **CarePulse(어린이집) zip 관계:** phase1(70) → phase2(89) → phase3(98) 누적, complete = phase3 + `docs/` 폴더
- 테스트 개수(직접 셈, parametrize 펼침 포함): KinderPulse v1.0 139, v1.1 154(설치 매뉴얼 주장 139 / 154와 일치). CarePulse(어린이집) phase1 30 → phase2 45 → phase3 54(parametrize 없음), Build Summary "54 automated tests pass"와 일치
- 정독: CarePulse Build Summary 전체, 새 Concept 머리말, carepulse 웹 파일 목록·`.env.example`, KinderPulse v1.0·v1.1 차이 목록, requirements, `app/static/`, 설치 매뉴얼 테스트 줄, 가격 벤치마크 요약·8장, KinderPulse Concept·Deck 가격 줄, 목업 01 직접 확인, 로고 시안 2 직접 확인
- **이하 12/05에 쓴 내용 (KinderPulse module_N = 이전 폴더 코드)**
- 경로: `Others_261204/CRM_kinderpulse/` (작업 사본 `src/CRM_kinderpulse/`에서 읽기만 함. 실행, 설치, 빌드, 테스트 안 함)
- **zip 없음.** 다른 CRM_* 폴더와 달리 단계별 zip이 없고 파이썬 프로젝트가 풀린 상태로 하나만 있음. `Archive/` 폴더도 없음. docx, pptx, xlsx, PDF, 이미지 파일 없음 (그래서 `txt/`, `unz/` 변환본도 없음)
- 파일 구성 (`__pycache__` 없음)
  - 문서: README.md(44줄), docs/REVIEW_DECISIONS.md, docs/GO_LIVE_CHECKLIST.md, docs/FEATURE_STATUS.md(121개 기능 표), docs/modules/A.md ~ N.md (14개)
  - 설정: config/features.yaml(기능 카탈로그 164줄), ccs_rates.yaml, kinder_funding.yaml, ratios.yaml, award.yaml, au_calendar.yaml, .env.example, install.example.yaml, pyproject.toml, requirements*.txt, Dockerfile, docker-compose.yml, .github/workflows/ci.yml, pytest.ini
  - 코드: app/ (모듈 14개 a_leads ~ n_platform + core, ai, features, integrations, media, messaging, api), migrations/0001~0014 SQL, tests/ 18개 파일, tools/feature_status.py
  - 정적 화면: app/static/setup.html, settings.html, kp.css
  - 모델: models/haarcascade_frontalface_default.xml (OpenCV가 배포하는 정면 얼굴 **검출** 모델, Intel License Agreement 헤더 포함, 33,314줄)
- 정독: 문서 전부(README, REVIEW_DECISIONS, GO_LIVE_CHECKLIST, FEATURE_STATUS, modules A~N), config 6개 전부, main.py, ai/runtime.py, core/config.py, core/blob.py, core/redact.py, core/security.py(암호화 부분), media/safety.py, b_social/media.py, b_social/publish.py, b_social/ads.py(일부), messaging/outbox.py(앞부분), integrations/ccs.py, a_leads/agent.py(앞부분), a_leads/channels.py(일부), f_billing/billing.py(결제 어댑터), n_platform/governance.py, features/gates.py(앞부분), static HTML 2개 + CSS, tools/feature_status.py, tests/conftest.py, test_module_b·e의 얼굴 관련 테스트. 나머지 모듈 파일은 grep으로 어댑터·외부 호출·import·가격 관련 부분을 확인
- 규모: app 파이썬 약 14,350줄, 테스트 약 3,450줄, SQL 마이그레이션 약 1,000줄
- 허브 비교: `formee-hub/data.js`의 Childcare 산업(현재 `childcare-humanoid-robotics` 1개), 기존 정리 문서 5장 기록 표

#### 무엇인지
- **12/08 기준 (CarePulse 어린이집판):** "AI-first childcare CRM and centre-management platform for long day care, kindergartens and preschools, built first for Australia (CCS) and ready for Malaysia and Singapore"(새 Concept). 문의·대기자·입학, 출석·비율·수면 체크, 일일 보고·학습 기록, CCS 보조금 청구·수납, 부모 소통, 근무표, 규정 준수, 마케팅, 분석
- 기능 스위치 95개 중 91개가 AI 사용, 나머지 4개(감사, 아동 안전 에스컬레이션, 데이터 보관, 자동화 안전망)는 일부러 비AI. 모든 AI 기능에 자동화 대체(스위치 꺼짐, AI 실패, 가족의 AI 거부, 예산 소진 시)
- 안전 규칙(Build Summary): 아동 안전 위험 문구는 AI보다 먼저 사람에게, 미승인 인수자는 하원 거부 + 원장 알림, 투약은 용량 일치·간격·제2 증인, AI는 수면 체크 간격을 줄일 수만 있음
- 아래 12/05 내용은 KinderPulse(module_N) 설명
- **호주 어린이집(Long day care, 유치원 kindergarten, 방과후 OSHC, 가정 보육 FDC)용 "AI-first CRM"을 표방하는 운영 플랫폼 백엔드.** README 첫 줄에 이름이 "KinderPulse CRM (placeholder name)", 즉 **이름은 임시**라고 적혀 있음.
- CRM이라는 이름보다 범위가 훨씬 넓음: 입학 문의·리드 관리, SNS 콘텐츠·광고, 마케팅·리뷰, 견학·대기자, 입학 서류, 수납·정부 보육료 지원금(CCS), 출석·교사 대 아동 비율·안전, 근무표·급여 기준, 가족 앱·메시지, 학습 기록(EYLF), 규정·품질 평가, 분석, 다지점 그룹, AI 거버넌스까지 **어린이집 운영 전체(14개 모듈, 121개 기능)**.
- 모든 기능이 각자 켜고 끄는 스위치(toggle)를 갖고, 14개 모듈 스위치로 묶임. 요금제 등급(Starter, Growth, Group)에 따라 켤 수 있는 기능이 다름.
- 기술: Python 3.12, FastAPI, PostgreSQL 16 행 단위 보안(RLS, 조직·센터·가족별로 데이터가 섞이지 않게 DB가 막음), Redis(실제로는 미사용), Azure(설계만, 미배포).
- 용어 설명
  - CCS (Child Care Subsidy): 호주 정부 보육료 지원금. 센터가 매주 출석 기록(session report)을 정부 시스템에 제출해야 함. ACCS는 추가 지원.
  - PRODA: 정부 시스템 접속용 기기 인증.
  - CWA (Complying Written Arrangement): CCS를 받기 위한 가족·센터 간 서면 약정.
  - EYLF / MTOP: 호주 국가 영유아·방과후 학습 프레임워크. NQS: 국가 품질 기준 7개 영역. QIP: 품질 개선 계획. ACECQA: 국가 규제 기관. NQA ITS: 중대 사고 신고 포털.
  - Children's Services Award 2010: 보육 교사 근로 기준(임금, 가산, 초과근무).
  - MCP: AI 도구가 외부 시스템을 쓰게 하는 표준 프로토콜.

#### 누구를 위한 것인지
- 호주 어린이집 운영자: 원장(director), 오너(여러 센터), 입학 담당, 마케팅 담당, 교사(educator), 학부모(parent). 코드의 역할 7개(super admin, owner, director, enrolment officer, marketing, educator, parent) 그대로.
- 단일 센터부터 여러 센터 그룹까지 (Module M은 Group 요금제 전용).
- 외부 판매 SaaS 전제(요금제 3단계, 설치 마법사, 멀티 테넌트). 실제 고객·파일럿 언급은 없음. 샘플 조직은 가상("Little Gumnuts Group", Parramatta).

#### 핵심 특징
- 기능 하나하나가 스위치: 121개 기능 + 14개 모듈 스위치, 의존 관계 자동 검사(켜면 필요한 것 같이 켜짐, 끄면 기대던 것 같이 꺼짐), 센터별 덮어쓰기, 변경마다 감사 기록
- 사람 승인 우선(Human-in-the-loop): 가족에게 가는 글, 마케팅 발송, 아동 기록, 게시물, 광고 집행, 자리 제안 등은 승인 대기열(N113)을 거침. N113·N114(AI임을 밝힘·사람 연결)·N115(개인정보·아동 안전 가드레일) 3개는 **잠금(항상 켜짐)**
- 사진 동의 우선: 아이별·목적별(가족 공유, 마케팅) 사진 동의를 한 곳(E50)에서 받고, 동의 없는 아이가 찍힌 사진은 **얼굴 검출 후 전부 흐림 처리**하거나 게시 차단. 얼굴로 아이를 **식별하지는 않음**(아래 "코드 실제 상태" 참고)
- 호주 규정 업무를 설정 파일로: CCS 요율, 주별 교사 대 아동 비율, 주별 무상 유치원 지원금, 근로 기준 요율, 공휴일·기념일이 전부 yaml에 있고 각각 `status: unverified`
- 문의 응대 AI는 기본값이 규칙 기반(무료, 결정론적). LLM(Anthropic)은 선택이고 문장 다듬기만 함

#### 주요 기능
14개 모듈(A~N)은 **제품 기능 묶음**이며 개발 단계가 아님 (기존 문서의 "단계 번호는 모듈 아님" 규칙의 예외. FEATURE_STATUS의 기능 ID와 1:1)
- A 리드·문의 (17개): 웹챗·SMS·WhatsApp·이메일·Messenger·Instagram·TikTok DM을 받는 문의 응대 에이전트 하나, 음성 접수, 맞춤 문의 폼, 리드 자동 생성·중복 병합, 유입 경로 추적, 자격 파악, CCS 후 본인 부담금 즉시 추정, 입학 확률 점수, 원장용 다음 행동 목록, 후속 연락·장기 육성, 공석 생기면 놓친 리드 재연락, 지역 수요 지도, 고용주 제휴, 경쟁 센터 관찰
- B SNS 스튜디오 (11개): 동의 기반 사진 보관함 + 얼굴 검출·흐림, 월간 콘텐츠 캘린더, 게시물·릴스·TikTok 영상(ffmpeg) 생성, 브랜드 말투·소비자법 표현 검사, 승인 후 예약 게시, 최적 게시 시간, 댓글 관리, 공석 연동 Meta·TikTok 광고(성인만 타기팅)·A/B 테스트, SNS에서 입학까지 비용
- C 마케팅·평판 (7개): 동의 확인 이메일·SMS 캠페인, 센터·반별 랜딩 페이지(실시간 공석), 자동 최적화 여정, 추천 요청, 구글 리뷰 요청·답글 초안, 구글 비즈니스 프로필 점검, 주간 소식지
- D 견학·대기자 (7개): 셀프 견학 예약, 노쇼 위험 기반 리마인더, 원장 음성 메모 정리, 견학 후 맞춤 요약, 대기자 입학 예상일, 우선 배정 규칙 엔진(원장이 모든 제안 승인), 공석-가족 자동 매칭과 순차 제안
- E 입학·온보딩 (8개): 리드 정보로 미리 채운 입학 서류, 누락·불일치 검사, 서류 읽기(예방접종, 의료 계획, 법원 명령, OCR) + 만료 추적, 약정서·CWA 생성과 서명 독촉, CCS 입학 신고 사전 점검, 반·요일 배정, 적응 계획, 사진·마케팅 동의
- F 수납·CCS·지원금 (11개): CCS 출석 보고 매일 제출, 제출 전 이상 감지, 허용 결석일 추적, 주별 유치원 지원금 규칙, 쉬운 말로 설명한 청구서, 결제 재시도·실패 예측, 사람이 승인하는 연체 관리, 어려움 가정 분할 납부, 보육료 변경 시나리오, 회계 연동(Xero/MYOB/QuickBooks), 학부모 자동이체 신청
- G 출석·비율·안전 (11개): QR·위치 기반 등하원 + 인계 허용자 확인(제한 인물 차단), 반별 인원, 주별 비율 실시간 계산·위반 사전 경고, 결석 자리 임시 이용 채우기, 늦은 픽업·미도착 알림, 견학 외출 인원 확인·실종 경보, 낮잠·안전 점검 일정, 알레르기 명부, 식단 알레르기 교차 확인, OSHC 예약, 방학 프로그램 예약
- H 근무·인력 (7개): 예상 출석·비율·자격·임금 기준으로 AI 근무표, 출퇴근 기록 대조, 근로 기준(Award) 해석과 급여 전 점검, 자격증 추적(OCR), 결원 대체 추천, 교육 추천, 교대 인계 요약
- I 가족 앱·소통 (9개): 아이별 하루 요약, 교사 답장 초안·메시지 분류, 음성으로 하루 기록(식사·낮잠·기저귀), 동의 기반 사진 공유(다른 아이 흐림), 메시지 자동 번역(Azure, 유료라 꺼짐), 행사 RSVP, 가족 감정 분석·원장 경고, 이탈 예측, 학부모 추가 등원 신청
- J 학습·커리큘럼 (7개): 음성·사진으로 관찰 기록 초안(교사 승인), EYLF/MTOP 성과 제안(키워드 표), 다음 주 프로그램 초안, 포트폴리오, 발달 추세 표시(진단 아님 명시), 교사 팀 성찰 질문, 초등학교 전환 기록 초안
- K 규정·품질 (8개): 음성으로 사고·부상·질병 보고, 투약 승인과 용량 확인, 규정 변경 시 정책 초안·확인 추적, 규제 소식 감시, NQS 7개 영역 QIP 근거 초안, 평가 준비도 점수, 중대 사고 감지와 NQA ITS 신고 초안, 변조 확인 가능한 감사 로그·감사 패키지
- L 분석 (5개): 12주 반별·요일별 정원 예측, 입학 퍼널 분석, AI 재무 코멘트, 쉬운 말 질문 리포트(정해진 리포트로만 매핑, SQL 생성 없음), 정원 최적화 아이디어
- M 다지점 그룹 (5개): 그룹 대시보드·저성과 알림, 중앙 입학팀 리드 배분, 그룹 공통 콘텐츠·승인, 센터 간 비교, 신규 센터 타당성
- N 플랫폼·거버넌스 (8개): 원장용 AI 코파일럿(읽기·초안만), 정부 지원금 연동 상태 감시, 급여 시스템 연동, 오픈 API·웹훅·MCP 접근(쓰기는 전부 승인 대기), 다른 플랫폼에서 이관, 그리고 잠금 3개(N113 사람 승인, N114 AI 공개, N115 개인정보·아동 안전)
- 추가(gap) 기능 6개: G116~G119, I120, F121 (위 목록에 포함)

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (두 벌: 11/27 센터당 A$149 / 299 / 499, 12/06 아동당 A$2.00~2.50. 최신 12/06 사용)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 통화·단위는 문서 그대로. 출처: `Childcare_Software_Price_Benchmark_2026` 8장(12/06, 최신, indicative). 11/27 센터당 A$149 / 299 / 499는 이전 문서

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **KinderPulse CRM** | Core | A$2.00~2.50 / 아동 | - | - | Annual 10~15% off | 아동당 월, 센터당 최저 약 A$79·상한 약 A$299 |
| | Growth + AI | + A$1.00~1.50 / 아동 | - | - | | 합계 약 A$3.00~4.00 |
| | Group / Enterprise | 아동당 공개 단가 | - | - | | 물량 할인 |
| | 말레이시아 | RM5~7 / 아동 | - | - | | 최저 약 RM199 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (12/08 폴더, 두 종류)
  - KinderPulse 11/27 문서(`Archive/docs/Childcare_CRM_Concept_Document.docx`, `Childcare_CRM_Stakeholder_Tech_Deck.pptx`): Starter / Growth / Group **A$149 / A$299 / A$499 센터당 월**, "illustrative ... to validate"
  - 12/06 `Childcare_Software_Price_Benchmark_2026.md`·`.pdf` 8장 "Suggested pricing position (indicative, for planning)": Core **아동 1명당 월 A$2.00~2.50**(센터당 최저 약 A$79, 상한 약 A$299), Growth + AI 아동당 +A$1.00~1.50(합계 약 A$3.00~4.00), 말레이시아 아동당 RM5~7(최저 약 RM199), 결제 수수료 공개 정액
  - 새 CarePulse(어린이집) Concept·Deck·매뉴얼·코드에는 자사 가격 없음
  - 12/07 출시 임시가(CRM 툴 US$49 / 99 / 199)와 비교: 11/27 센터당 A$149(약 US$95)~A$499(약 US$320), 12/06 아동당 과금은 단위가 다름. 아동 60명 센터 Core 기준 A$120~150/월(약 US$80~100)
- 이하 12/05 기록 (KinderPulse module_N): 당시 폴더 안 가격 정보는 없었음. features.yaml에 요금제 **이름만** 있음 (Starter, Growth, Group, `tier_rank` 1~3). 금액, Stripe price, 구독 상수 없음. setup.html도 요금제 이름 라디오 버튼만 보여줌
- 참고가만 (판매 가격 아님)
  - 센터가 학부모에게 받는 보육료 예시: install.example.yaml `daily_fee: 145`, setup.html 기본값 140, 테스트 150
  - 늦은 픽업 수수료 예시 $15 / 15분 (ratios.yaml, "verify")
  - CCS 시간당 상한 AUD 14.63 등 (ccs_rates.yaml, `unverified`), 주별 유치원 지원금 연 $1,055~4,600 (`PLACEHOLDERS`), 교사 최저 시급 $26~45 (award.yaml, "illustrative")
  - 신규 센터 타당성 가정 "자리당 월 $100 기타 비용" (M107)
- 숫자 주장
  - 121개 기능(벤치마크 115 + gap 6), 14개 모듈: features.yaml과 FEATURE_STATUS와 일치
  - "134 automated tests": 직접 세면 `def test_` 132개 + parametrize 2곳(Module J 3건, Module E 1건)으로 수집 시 **134개, 일치**. Module A 문서의 "36 tests"도 당시 파일(toggles 9 + module_a 22 + tenancy 5 = 36)과 일치
  - 문서의 시간 규칙: 조용한 시간 20시~8시, 중대 사고 신고 24시간, 부모 통지 24시간(코드는 18시간에 독촉 작업), 허용 결석 42일, 낮잠 점검 10분(12개월 미만) 등. 전부 "verify" 대상
- 소구점 후보: 어린이집 운영 전체를 한 시스템에, 기능별 스위치, 사람 승인, 사진 동의와 얼굴 흐림, 호주 CCS·비율·근로 기준 반영

#### 규정/컴플라이언스 주장
- 인증(ISO, SOC 2 등) 주장 없음
- **잠금 기능 N115 이름이 "Privacy Act, Spam Act and child-safety guardrails (no AI identification of children, onshore data)"**. 즉 기능 이름 자체가 법 준수와 국내 보관을 말함. 실제 근거는 아래 "코드 실제 상태"와 "근거 없는 부분" 참고
- 문서가 스스로 "verify" 표시한 것 (GO_LIVE_CHECKLIST): CCS 요율·필드·오류 코드, 주별 유치원 지원금, 비율과 주별 차이, 규정 번호(r92~95, r168, r172, r183 등)와 기한, No Jab No Play 적용 주, 학교 입학 기준일, EYLF/MTOP 문구(의역), 근로 기준 모든 요율, Spam Act 동의 모델, **Children's Online Privacy Code(아동 온라인 개인정보 규약, "monitor as it develops")**, **사진 동의 모델과 얼굴 흐림 방식(privacy lawyer 확인 필요)**, 기록 보관 기간, Meta·TikTok 광고 정책. 각 항목에 확인할 전문가 종류(회계사, ACECQA, Fair Work, 개인정보 변호사)를 적어 둠
- 아동 개인정보·얼굴 관련 문서 주장
  - "face detection only, never identification" (REVIEW_DECISIONS, B.md, safety.py)
  - "no data leaves the server" (얼굴 검출 클래스 주석)
  - EXIF·GPS 제거, 원본은 비공개, 게시용은 별도 "safe" 사본, 게시 직전 동의 재확인
  - 아동 CRN, 의료, 양육권 정보는 필드 단위 암호화(Fernet)
  - 광고는 18세 이상만 타기팅, 아이 이름이 들어간 게시물·소식지 차단
  - 발달 추세 표시는 "진단 아님" 문구 필수, 가족에게 안 보냄
  - 개인정보 열람 요청(APP 12)과 삭제 요청: 문의 기록 비식별, 마케팅 동의 철회 기록, 미게시 마케팅 글 회수, 법정 보관 기록은 이유와 함께 유지
- 정부 연동: CCS는 제3자 소프트웨어 등록과 적합성 시험이 필요하다고 코드 주석이 명시. 오류 코드는 "ILLUSTRATIVE"
- Spam Act: 마케팅은 명시적 동의, 문의 후 24개월 묵시 동의(가정), 수신 거부 시 모두 차단

#### 코드 실제 상태
- **12/08 기준 (CarePulse 어린이집판 complete)**
  - 스택: Python FastAPI, SQLite·PostgreSQL 16(`migrations/rls.sql`로 RLS), 웹 화면 정적 HTML 10개(대시보드, 문의 파이프라인, 입학, 교사 앱, 수납, 근무표, 메시지, 인사이트, 설정, 첫 화면) + JS·CSS 약 740줄
  - 테스트 54개(직접 셈, 주장과 일치). KinderPulse v1.1(154개)보다 적음: 새로 짠 코드에 KinderPulse 일부(스위치 규칙, 승인 대기열, 동의 확인 발송, 마스킹 패턴, CCS 어댑터, RLS, 비율·CCS 요율·award 설정 파일)를 가져온 구조
  - **AI:** `CP_AI_PROVIDER=offline`(결정론적 stand-in) 기본. Build Summary 스스로 "오프라인 번역은 몇 문장만 앎", "실제 품질은 연결한 모델에 달림"
  - **연동:** CCS 어댑터 오류 코드는 "illustrative", 비율·수면 체크·CCS 요율·award 요율 설정 파일은 "unverified" 표시. Azure OpenAI, 이메일, 문자, WhatsApp, 전화, 결제, Xero·QuickBooks·MYOB는 "실제 공급자 연결 필요"
  - 일부 기능은 API만 있고 화면 없음(Build Summary)
  - 배포·고객: 0. Build Summary "not yet production-ready", 출시 전 전문가 검토와 2~3개 센터 파일럿 필요
  - **판정: 코드 일부 동작** (테스트 54개 일치, 웹 화면 10개. 그러나 AI 오프라인, 규정 값 미검증, 실연동·배포 0)
- KinderPulse v1.0·v1.1(12/05 이후판): 의존성 추가, Azure 배포 문서·스케줄러 추가, 테스트 139 / 154(주장과 일치). 그 외 판정은 12/05와 같음
- 이하 12/05 기록 (KinderPulse module_N)
- **배포 0, 실고객 0.** GO_LIVE_CHECKLIST가 "Azure 배포는 설계만, 미구축", "React 직원 앱, iOS/Android 부모·교사 앱 미구축(이 빌드는 API와 단순 HTML 관리 화면뿐)", "푸시 알림 없음", "Redis 캐시 없음"이라고 스스로 적음
- **외부 연동은 전부 가짜(stand-in).** 메시지 발송 Adapter는 리스트에 담고 `fake-N`을 돌려줄 뿐, SNS 게시 SocialAdapter, 광고 AdsAdapter, 결제 PaymentAdapter(계좌번호 끝자리로 성공·실패를 흉내), 회계, 급여, 리뷰, 등록 사이트, 규제 소식 피드, CCS 정부 연동(CRN 앞자리 000/999로 거절 흉내) 모두 같은 구조. Meta 리드 가져오기는 503 반환. 실제 호출 코드가 있는 건 Anthropic 문장 다듬기(기본 꺼짐)와 Azure 번역(기본 꺼짐) 두 개뿐
- **"AI"는 대부분 규칙 기반.** 기본 provider가 `rules`(템플릿 + 정규식 추출). 감정 분석은 사전 기반, EYLF 제안은 키워드 표, 자연어 리포트는 정해진 리포트 매칭, 점수들은 설명 가능한 가중치. LLM을 켜도 리드 후속 메시지와 문의 답변 두 곳에서 문장만 다듬음. "azure_openai"는 설정 주석에만 있고 구현 없음
- 테스트: 132개 함수 / 134건 수집, README와 일치. 실제 PostgreSQL 16이 필요한 통합 테스트(HTTP로 기능 호출, RLS 교차 조회 0건 확인 등). 실행은 안 함(규칙)이라 통과 여부는 문서 주장만 있음
- **의존성 누락 (중요):** 코드가 `cv2`(OpenCV), `numpy`, `PIL`(Pillow), `reportlab`, `pypdf`, `pytesseract`를 import하고 `ffmpeg`, Tesseract 실행 파일을 부르는데 **requirements.txt에도 Dockerfile에도 없음.** app/main.py가 Module B 라우터를 import하므로 시작 시 `media/safety.py`의 `import cv2`가 실행됨. 적힌 그대로면 `docker compose up`과 CI(`pip install -r requirements-dev.txt` 후 pytest)가 import 단계에서 실패할 것으로 보임. "134 tests 통과"는 작성자 PC에 패키지가 따로 깔려 있었을 가능성
- (12/08 정정) 12/05에 "정적 화면 2개가 불러오는 `kp.js`가 없음"이라고 적었으나 틀린 기록. `app/static/kp.js`가 11/28부터 있었음
- 기능 상태 "Built"는 tools/feature_status.py가 하드코딩한 `BUILT = {"A", ..., "N"}` 집합으로 표를 생성한 결과. 테스트에서 계산된 값이 아니라 작성자 선언
- 실제로 짜여 있는 로직(읽어서 확인): RLS 정책과 앱 전용 DB 역할, 기능 스위치·의존성·잠금, 승인 대기열과 승인 시 스위치 재확인, 동의 확인 발송함(조용한 시간, 수신 거부), 감사 로그 append-only 트리거 + SHA-256 해시 체인, 필드 암호화, PII 마스킹(이메일·호주 전화·CRN 정규식), 인계 허용자 이름 정확 일치, CCS 본인 부담금 계산식, 비율 계산, 근로 기준 계산 등
- **아동 얼굴 처리 (확인 결과)**
  - 무엇을 하나: 교사가 사진 속 아이를 모두 태그하고 "태그 완료"를 체크하면, 서버에서 OpenCV Haar cascade(정면 얼굴 검출 모델)로 얼굴 위치(사각형)만 찾음. 판정: 태그된 아이 모두 해당 목적 동의 있음 + 검출된 얼굴 수 ≤ 태그 수 → 그대로 통과(cleared). 동의 없는 아이가 있거나 얼굴이 태그보다 많음 → **검출된 얼굴 전부** 가우시안 흐림(blurred). 동의 없는 아이가 태그됐는데 얼굴을 하나도 못 찾음, 또는 태그 미완료 → 차단(blocked). 결과 이미지는 JPEG로 다시 저장해 EXIF 제거. 게시·공유 직전과 동의 철회 시 재검사
  - 식별(누구인지 알아내기) 기능은 **없음**: 얼굴 임베딩, 비교, 인식 코드 없음. 검출 결과는 사각형 좌표와 개수만 DB(`faces_detected`)에 저장. 처리는 서버 안에서만(외부 API 호출 없음)
  - 한계 (코드 기준 사실)
    - 정확성은 교사 태그에 의존. 동의한 아이 2명을 태그했는데 실제로 태그 안 된 아이 1명이 더 있고 검출기가 2명만 찾으면 "cleared"로 그대로 통과함(검출 누락을 막는 장치는 "태그 완료" 체크뿐)
    - Haar 정면 얼굴 모델은 옆얼굴, 작은 얼굴, 가려진 얼굴을 놓치기 쉬운 오래된 범용 모델. 아동 얼굴에서의 성능 검증 기록 없음
    - **실제 검출기는 회색 빈 이미지에서 얼굴 0개를 반환하는지 한 번만 테스트.** 흐림·차단 판정 테스트는 전부 원하는 개수를 돌려주는 FakeDetector로 함. 실제 아이 사진으로 검증한 적 없음
    - 거버넌스 화면의 "얼굴 식별 기능 없음" 확인은 검출기 객체의 메서드 이름에 identif/recogni/match_face/embed가 있는지 정규식으로 보는 것뿐. 검출기가 아직 안 만들어졌으면 None을 검사함. 증명이 아니라 표시용
    - 원본 사진(아이 얼굴 그대로)은 EXIF만 지운 채 로컬 디스크(`var/blob`)에 **암호화 없이** 저장. Azure Blob(테넌트별 컨테이너, SAS 링크)은 주석에만 있고 구현 없음
  - 판단 없이 정리하면: "얼굴 식별 안 함, 검출해서 흐림"은 코드와 맞음. "아동 사진을 안전하게 걸러 준다"는 수준은 실제 사진 검증이 없어 근거 부족
- 판정: **코드 일부 동작** (코드 있음에 가까운 쪽). 테스트 134건과 핵심 규칙 로직(RLS, 스위치, 승인, 동의, 계산)은 실제로 짜여 있고 문서가 테스트 통과를 주장하므로 기존 정의상 "코드 일부 동작". 단 외부 연동 전부 가짜, AI는 규칙 기반, 배포·실고객·실제 장비 0, 그리고 받은 파일 그대로는 의존성 누락 때문에 설치가 동작하지 않을 가능성이 높음(12/08 정정: kp.js는 있었음, 의존성은 v1.0에서 추가됨)

#### 디자인 시각 자료
- **12/08 기준: 있음**
  - **화면 목업 7장** (`Latest Build/Interface Design/`, 파일명 `carepulse-01~07`): 01 원장 대시보드, 02 문의 파이프라인 + AI 에이전트, 03 교사 모바일, 04 입학 양식, 05 수납 화면, 06 직원 근무표, 07 부모 메시지. 01~03은 png(1280px 폭), 04~07은 jpg
  - 직접 본 것(01): 크림색 배경, 해 모양 로고 "CarePulse", 파스텔(주황·초록·보라·노랑) KPI 카드 4개(점유율 92%, 대기자 38, 이번 주 문의 24, 부모 만족 4.6/5), AI 인사이트, 대기자·입학 예측 그래프, 비율·근무표 최적화(Babies 1:4, Toddlers 1:5, Kindy 1:10), 규정 알림, 보조금·수납 도우미. **날짜가 "Friday, 23 May 2025"**로 찍혀 있음(다른 문서는 2026년 12월). 그림체가 AI 생성 이미지로 보임
  - Build Summary: 대표님 선택 = "cream sidebar and coral highlights"(목업 01·02 스타일), "Every screen was checked visually against the mockups"
  - **로고 시안 5장** (`Latest Build/logos/`, 이름은 **KinderPulse**): 1 Minimal Wordmark, 2 Icon Wordmark, 3 Abstract Mark, 4 Playful, 5 Premium Serif. 직접 본 것(2): 노란 둥근 사각형 안 청록 집 + 맥박선, 남색 "KinderPulse" 글자. 목업 속 "CarePulse" 해 로고와 다름
  - 프론트엔드 코드: carepulse `app/web` 정적 HTML 10개, 실행하면 볼 수 있음. Figma 링크 없음
- 이하 12/05 기록 (KinderPulse module_N)
- 이미지, 로고, 스크린샷, 목업, Figma 링크, 영상: **없음** (`find`로 확인: png/jpg/svg/pdf/pptx 0개)
- 정적 HTML 2개 (실행하면 볼 수 있는 화면. `kp.js`도 있음, 12/08 정정)
  - `app/static/setup.html`: 설치 마법사 6단계(Organisation → Owner → First centre → Plan → Features → Finish). 센터 종류(LDC, 유치원, OSHC, FDC), 주, 정원, 일일 보육료 입력, 요금제 라디오(Starter/Growth/Group), 모듈별 접이식 목록 + 기능 스위치("Not in this plan", "Always on: safety guardrail" 표시)
  - `app/static/settings.html`: 로그인 화면 + 기능 설정 화면(왼쪽 300px 모듈 목록 레일, 적용 범위 선택(조직/센터), 오른쪽 기능 ID·이름·이유·스위치 줄, 최근 변경 기록)
- 디자인 시스템 `app/static/kp.css`(56줄): 색 토큰 eucalyptus 녹색 `#2F5D50`(--euc, 연한 `#E6EFEB`), wattle 노랑 `#E2B33C`(스위치 켜짐·포커스 링), 종이색 배경 `#FAFAF7`, 글자 `#1E2A2C`, 보조 `#5B6B70`, 경고 `#B3412E`. 다크 모드 변수 있음, 모션 줄이기 대응. 폰트 **Atkinson Hyperlegible**(가독성 중심 서체, Google Fonts에서 불러옴). 컴포넌트 라이브러리 없음(순수 HTML/CSS, 토글 스위치·notice·steps·card 정도)
- 그 밖에: FastAPI 자동 API 문서(`/docs`)가 실행 시 생김. 직원용 React 앱, 학부모·교사 모바일 앱은 없음(문서가 미구축 명시)

#### 근거 없거나 문서끼리 안 맞는 부분
- **12/08 기준**
  - 근거 문서 문제(4장 34번)는 해소: KinderPulse 문서 4개(`Archive/docs`)와 CarePulse 문서 세트가 있음
  - **이름 혼선:** 폴더 "Childcare (CarePulse)", 코드·문서·목업 "CarePulse", 로고 시안 "KinderPulse", Archive 코드 "kinderpulse". 그리고 Healthcare 폴더에도 다른 제품 "CarePulse"가 있음. 이름을 바꾼 이유나 Healthcare CarePulse와의 관계 설명은 어떤 문서에도 없음
  - 기능 수: KinderPulse 121개 → CarePulse 95개(승인 88 + 7). 테스트도 154 → 54로 줄어든 새 코드
  - 목업 날짜 "23 May 2025" vs 문서 2026년 12월
  - 가격 두 벌: 11/27 센터당 A$149~499, 12/06 아동당 A$2.00~2.50. 새 CarePulse 문서에는 가격 없음
  - Build Summary의 규정 값(비율, 수면 체크, CCS 요율, award, 14일 요금 변경 규칙, 신고 대상 사고)은 스스로 "unverified". 새 `Ratio and Sleep-Check Regulations` 문서가 있지만 코드 설정 파일과 대조하지 않음
  - 12/05 섹션의 "`kp.js` 없음" 기록은 틀렸음(위 정정)
- 이하 12/05 기록 (KinderPulse module_N)
- N115 기능 이름의 "**onshore data**": 거버넌스 화면의 데이터 지역 값은 `getattr(settings, "data_region", "australiaeast")`인데 Settings에 `data_region` 필드가 없어 **항상 하드코딩된 "australiaeast"가 표시됨.** 실제 저장소는 로컬 디스크, Azure 미배포. 또 관리 화면 CSS가 Google Fonts(해외)를 불러오고, LLM을 켜면 문의 답변 초안(아이 이름·나이가 들어갈 수 있음)이 마스킹 없이 api.anthropic.com으로 감. "국내 보관"은 현재 근거 없음
- "Privacy Act, Spam Act ... guardrails"를 잠금 기능 이름으로 씀: 개인정보 변호사 확인은 GO_LIVE_CHECKLIST에서 미완료 항목. 준수 주장처럼 읽힘
- README "134 automated tests against PostgreSQL 16"과 CI 설정: CI는 requirements-dev.txt만 설치하는데 OpenCV, Pillow, numpy, reportlab, pypdf, pytesseract, ffmpeg가 빠져 있어 적힌 대로는 재현이 안 될 것으로 보임
- "All 121 features ... are built": 상태 표가 하드코딩 집합으로 생성됨. 또 기능 이름의 상당수가 실제 채널·앱을 전제("One-tap approval", "Family App", "QR/geofenced sign-in", "push", "Omnichannel 24/7")하지만 앱·실제 채널 연결은 없음
- 문서가 언급하지만 폴더에 없는 자료: "115 benchmark" 벤치마크 문서, "architecture document"(Azure 설계)
- 버전 표기: pyproject `0.2.0` vs FastAPI 앱 `1.0.0`
- AI provider: 설정 주석은 "rules | anthropic | azure_openai"지만 azure_openai 구현 없음
- E45·H71 "AI document reading / AI certificate reading": 실제는 pypdf + Tesseract OCR + 정규식. 운영에선 Azure Document Intelligence로 옮긴다고만 적음
- 부모 통지: 규정 설명은 24시간, 코드는 18시간에 독촉 작업(더 보수적이라 문제는 아님)
- 이름: README 스스로 "placeholder name"

#### 업종
- 호주 어린이집(Long day care, kindergarten/preschool, OSHC, family day care). 4개 서비스 유형별로 질문·비율·지원금이 다르게 처리됨
- 결론: **허브 Childcare 산업에 그대로 들어맞음.** 지금 Childcare는 로봇 서비스 1개뿐이라 첫 소프트웨어 툴이 됨

#### 겹침
- **Pulse (우리 제품, AI 소셜미디어)**: 두 가지로 겹침. ① 이름: "KinderPulse"와 다른 새 폴더들(BuildPulse, CarePulse, EduPulse, EstatePulse, Hospitalitypulse, RetailPulse)이 모두 "~Pulse"라 우리 실제 운영 제품 Pulse와 브랜드가 섞임. ② 기능: Module B "AI Social Media Studio"(월간 콘텐츠 캘린더, 게시물·릴스·TikTok 생성, 브랜드 말투 검사, 승인 후 예약 게시, 최적 게시 시간)가 Pulse의 핵심 기능과 거의 같음. 차이: KinderPulse는 아동 사진 동의·얼굴 흐림, 공석 연동이 붙어 있음
- **Childcare Support Robot (`childcare-humanoid-robotics`, 같은 산업)**: 같은 고객(호주 어린이집), 다른 제품(로봇 vs 운영 소프트웨어). 비율 계산(G63), 교사 책임, 아동 안전이라는 주제가 겹침. 서로 언급 없음
- **BlueGen**: 고객사 업종에 어린이집이 있고 리드 정리·사람 승인 발송이 KinderPulse Module A·C(리드, 캠페인, 동의 확인 발송)와 겹침
- **Crew OS**: 어린이집 템플릿(Receptionist 문의, Accountant 수납, HR 근무표, CCS 정산 준비, 비율)이 KinderPulse A·F·H와 같은 업무를 다른 방식(AI 직원)으로 약속
- **HR Module**: Module H(근무표, 출퇴근 대조, Award 해석, 자격증 추적)와 일부 겹침. HR Module은 교육기관용
- **Watchdog**: 승인 대기열, 해시 체인 감사 로그, AI 행동 사람 승인 개념이 비슷
- **AI Human Rights Stack**: 동의 기반, 얼굴 흐림, "AI 전에 동의 확인" 개념이 비슷(요양 업종)
- **Lumina (Kids Build)**: 아동 개인정보 이슈는 같지만 기능은 다름(아동용 학습 앱 vs 센터 운영)
- 이번 새 폴더: CRM_BuildPulse, CRM_CarePulse, CRM_EduPulse, CRM_EstatePulse, CRM_RetailPulse, CRM_Hospitalitypulse 2, Hospitalitypulse는 이름과 폴더 구조(Phase0 Foundations zip 등)상 **같은 "업종별 AI CRM" 시리즈로 보임(내용 확인 안 함)**. 특히 CRM_EduPulse가 유아·유치원을 다루면 겹칠 수 있음(확인 안 함). ClinicOS, Iceman, Picker, Reception 24:7, SoloPilot은 이름상 겹칠 근거 없음(확인 안 함). Reception 24:7은 이름상 Module A 문의 응대 에이전트와 겹칠 수 있음(확인 안 함)

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing의 AI CRM 에디션, Childcare 페이지에 교차 노출. 아래 업종 제안은 12/05 검토 기록
##### Tool row (업종 페이지)
- 산업: Childcare (새로 추가 필요, slug 제안 `kinderpulse`. 이름이 임시라 확정 필요)
- name: KinderPulse (가칭)
- short-name chip: KinderPulse
- summary: Enquiries, enrolments, billing and safety for childcare centres in one place.
- desc: An operations platform for Australian childcare centres, from the first enquiry to enrolment, CCS, attendance and family updates. Every feature has its own switch, and anything sent to families waits for a person to approve it.
- highlights
  - [From enquiry to enrolment, "Answer enquiries, book tours, manage the waitlist and send pre-filled enrolment forms.", user-plus]
  - [Ratios and safety, "Sign-in checks against the authorised collector list, live room ratios and allergy alerts.", shield-check]
  - [Photo consent first, "Photos are checked against each child's consent, and faces are blurred when consent is missing.", camera-off]

##### Tool page
- hero desc: Running a childcare centre means enquiries, waitlists, CCS, ratios and families, all at once. KinderPulse brings them into one system built for Australian services, with a switch for every feature and a person approving anything that goes to families.
- journey (flow 또는 lanes): Enquiry → Tour → Waitlist and offer → Enrolment and CWA → Attendance and CCS
- features
  1. Enquiries and tours · "One assistant answers enquiries on your website and messaging channels, says it is an AI, and passes families to your team on request." · Fee estimates after CCS · Self-booked tours · Ranked follow-ups for directors · 시각: 대화 + 견학 예약 카드
  2. Waitlist and enrolment · "See likely start dates, order the waitlist with your own priority rules, and send forms already filled in." · Priority rules with a reason for every position · Place offers after director approval · Missing and expiring documents flagged · 시각: 대기자 순위 + 사유
  3. Attendance, ratios and safety · "Sign-in checks the authorised collector list, and ratios update as children and educators arrive." · Early warning before a ratio breach · Allergy list for each room · Sleep check reminders · 시각: 반별 인원·비율 카드
  4. Billing and CCS · "Statements explain each family's gap fee in plain English, and session reports are checked before lodging." · Absence day tracking · Payment plans for families in hardship · 시각: 청구서 설명 + 사전 점검 목록
  5. Families and photos · "Daily updates from records your educators confirm, with photos checked against each child's consent." · Faces blurred when consent is missing · Every family-facing message approved by staff · 시각: 가족 피드 + 흐림 처리 사진
- FAQ
  - Q: Does KinderPulse recognise children's faces? A: No. It only finds where faces are in a photo so it can blur them when a tagged child does not have consent. Educators tag every child in the photo.
  - Q: Does anything go to families without a person checking? A: Messages, posts, offers and records for families wait in an approval queue for your staff.
  - Q: Can we switch features off? A: Yes. Every feature and module has its own switch, for the whole organisation or one centre.
  - Q: Which services is it for? A: Long day care, kindergarten and preschool, outside school hours care and family day care in Australia.
- 빼야 할 주장: "Privacy Act compliant", "Spam Act compliant", "onshore data" 또는 "data stays in Australia"(근거 없음), "121 features built" 같은 개수 숫자, "AI-first"를 LLM이 일하는 것처럼 쓰는 것(대부분 규칙 기반), CCS를 정부 시스템에 실제로 제출하는 것처럼 쓰는 것(제3자 소프트웨어 등록 전), Xero·MYOB·Meta·TikTok·WhatsApp 등 연동을 연결된 것처럼, 부모·교사 앱("Family App", "push")이 있는 것처럼, 얼굴 흐림이 아동 사진을 완벽히 걸러 주는 것처럼, 발달 표시를 평가·진단처럼
- 필요 아이콘(lucide): user-plus, shield-check, camera-off(이미 있음), baby(있음), receipt, calendar-check(있음) 정도

#### CEO에게 확인할 것
- (12/08) **이름:** 어린이집 제품이 KinderPulse에서 "CarePulse"로 바뀐 것인지. Healthcare 폴더의 CarePulse(병원·클리닉)와 같은 이름인데, 하나는 이름을 바꿔야 하는지. 로고 시안(KinderPulse 5장)과 목업 로고(CarePulse 해)는 어느 쪽인지
- (12/08) 기준 코드: KinderPulse v1.1(121개 기능, 테스트 154)과 새 CarePulse(95개, 테스트 54) 중 어느 쪽이 제품인지
- (12/08) 가격: 센터당 A$149 / 299 / 499(11/27), 아동당 A$2.00~2.50(12/06), 12/07 출시 임시가 US$49 / 99 / 199 중 무엇을 쓸지
- (12/08) 시장: 새 Concept "호주 먼저, 말레이시아·싱가포르 준비". 허브에 어떻게 표기할지
- 이름: README가 "placeholder name". 우리 제품 Pulse와 이름이 겹치는데 "~Pulse" 시리즈 이름을 쓸지, 별도 이름을 쓸지
- Module B(SNS 스튜디오)가 Pulse와 거의 같은 기능: KinderPulse 안에 둘지, Pulse 연동으로 대체할지
- 받은 폴더에 requirements 누락(OpenCV, Pillow 등)이 있음. 최신 전체본이 따로 있는지 → (12/08) KinderPulse v1.0·v1.1에서 의존성 추가됨, 해결. kp.js 누락은 12/05 기록 오류
- 아동 사진·얼굴 흐림 기능의 개인정보 법률 검토 진행 여부, 실제 아이 사진으로 검출 정확도를 시험할 계획
- "onshore data"(호주 보관) 약속을 할지. 지금은 배포·저장소가 없음
- 가격: 요금제 이름(Starter, Growth, Group)만 있고 금액 없음. 과금 단위(센터당, 아동 정원당 등)
- CCS 제3자 소프트웨어 등록 계획 여부(정부 연동 없이 출시하면 F51·E47은 동작 불가)
- Childcare Support Robot과 같은 산업 페이지에 나란히 둘지, BlueGen·Crew OS 어린이집 내용과의 관계

#### 가장 큰 리스크
- (12/08) 어린이집 제품의 폴더·코드 이름이 "CarePulse"로 바뀌어 Healthcare CarePulse와 겹침. (12/09 결정으로 문서·허브 표기는 KinderPulse. 대표님 쪽 파일 이름이 그대로면 팀 안에서 계속 혼동될 수 있음) 또 아동 안전·비율·CCS 규정 값이 "unverified" 상태라 규정 준수처럼 소개하면 위험
- (12/05 기록) 아동 개인정보와 얼굴을 다루는 제품인데, 잠금 기능 이름이 "Privacy Act, Spam Act, onshore data"를 약속하고 거버넌스 화면은 저장 위치를 "australiaeast"로 하드코딩해 보여 줌. 실제로는 배포·국내 저장소가 없고, 원본 아동 사진은 로컬 디스크에 암호화 없이 저장되며, 얼굴 흐림은 가짜 검출기로만 테스트됨. 이 문구를 그대로 사이트에 쓰면 아동 개인정보 관련 과장·허위 표시가 되고, 여기에 우리 Pulse와의 이름·기능 중복까지 겹침.

### 2-18. Kinetic Recreation Cloud (Recreation (Kinetic))

#### 12/09 정리 방향 (사용자 결정)
- **Recreation CRM(Kinetic)과 Well-being & Fitness CRM(2-34)은 별개 에디션으로 둠.** 대표님 CRM 목록에서도 "Recreation CRM (Kinetic Recreation Cloud)"와 "Well-being & Fitness CRM"이 따로 있고, 구글 드라이브 폴더도 recreation과 well-being & fitness가 따로 있음
- 두 폴더 모두 `Others_CRM_261208` 최신본(둘 다 12/06 생성)이라 각 폴더 내용을 각 제품의 최종으로 봄
- Kinetic은 설계상 공통 코어 + 모듈 1(웰빙·피트니스) + 모듈 2(레크리에이션)를 모두 담고 있지만, **허브에서는 레크리에이션(코트, 트레일, 공원, 액티비티) 쪽을 이 에디션의 중심으로 소개**하고 피트니스는 2-34가 맡음. Kinetic 안의 피트니스 모듈을 Fitness CRM으로 대체하는지는 CEO 확인(4장 51번)
- Fitness CRM(2-34)이 Kinetic에서 가져와야 할 정보는 없음(Fitness 폴더 안에 문서·코드·화면이 다 있음)

#### 읽은 파일
- 경로: `Others_CRM_261208/Recreation (Kinetic)/` (12/08 새로 받은 폴더, 파일 58개. 읽기만 함. 실행, 설치, 빌드, 테스트 안 함)
- **사본 정리 (중복이 매우 많음)**
  - 코드 zip 3개(`kinetic-recreation-cloud.zip`, `- Copy 1`, `- Copy 2`): md5 같음. 실제 코드 1벌
  - PDF: `docs/` 바로 아래 7개 문서 PDF와 `docs/Archive/`의 "- Copy 1·2" PDF 14개가 md5 같음. UI Mockup Pack PDF 3벌, UI Mockup PNG zip 3벌도 md5 같음
  - docx: `docs/docs/`의 7개 문서 × 3벌(원본, Copy 1, Copy 2)은 md5만 다르고 **텍스트는 같음**(직접 비교)
  - Stakeholder Deck pptx: 원본과 `Archive/... Copy 2`는 텍스트 같음, `Archive/... Copy 1`(크기 338KB)은 슬라이드 번호 칸만 다른 이전 저장본
  - 유일한 별도 문서: `docs/Archive/Authorship Verdict - Recreation CRM.docx`(아래 참고)
- 실제로 다른 자료: 문서 8종(01 Benchmarking and AI Features Report, 02 Concept and Design Document, 03 System Architecture Document, 04 Stakeholder Deck, 05 Administration Manual, 06 Price Benchmark Report, AI Agents Benchmark, Recreational CRM Benchmark 2026), 코드 1벌, UI 목업(PDF 1 + PNG 21장), Authorship Verdict
- 정독: 코드 README 전체, 파일 목록, `app/integrations/adapters.py` 구조, 테스트 함수, Concept 머리말·1장·목차, Price Benchmark 1·7장, Authorship Verdict 전체, Mockup Pack PDF 표지, 목업 PNG 목록과 01 직접 확인, 규정 이름 언급 횟수
- 규모: 파이썬 48개 약 4,500줄, Jinja2 HTML 템플릿 19개, CSS 1개, Bicep 1개, 마이그레이션 1개

#### 무엇인지
- **헬스장·클럽·지자체 체육시설·공원·액티비티 운영사용 AI-first 멀티테넌트 CRM.** Concept 표현: "the AI-first operating system for everyday movement and play"
- 구조: 공통 코어(회원, 멤버십, 일정, 결제, 소통) + **모듈 1 Well-being & Fitness** + **모듈 2 Recreation**(코트, 트레일, 공원, 액티비티·어드벤처 예약). 고객사별로 모듈을 켜고 끔
- **모듈 2 Recreation 기능(Concept 4장, 허브에서 이 에디션의 중심):** 코트·경기장(테니스, 패들, 피클볼, 스쿼시, 배드민턴, 풋볼, 다종목), 리그·래더·토너먼트·오픈 플레이와 실력 기반 매칭, 트레일·공원(허가, 일일 패스, 캠프장·피크닉 예약, 구역별 수용 인원), 액티비티·어드벤처(투어, 가이드 세션, 자전거·카약·보트 대여, 장비 재고), 가이드·강사 근무표와 자격, 날씨·트레일 상태·폐쇄 관리, OTA·리셀러 판매(Viator, GetYourGuide, Reserve with Google), 캠프·방학 프로그램·학교·기업 단체 예약
- 공통 코어 중 레크리에이션에 중요한 것: 전자 면책 동의서(waiver), 멤버십·패스·크레딧·기프트카드, 모든 예약 자원을 다루는 일정 엔진, 결제·POS
- "Agents first, screens second": AI 에이전트 15개가 예약, 상담, 온보딩, 안전, 연동, 마케팅 등을 처리하고 화면은 감독·설정·예외용
- 이름 "Kinetic Recreation Cloud"는 문서 스스로 "working name"(가칭)
- 용어 설명
  - 테넌트: 이 시스템을 쓰는 운영사 하나. 프랜차이즈·지자체는 하위 사이트를 여러 개 둠
  - 자율 수준 L0~L4: 꺼짐 / 관찰 / 초안 / 승인 후 실행 / 한도 안에서 실행(환불 상한, 할인 폭, 가격 하한·상한을 숫자로 설정)
  - HTMX: 서버에서 만든 HTML 조각을 바꿔 끼우는 방식의 웹 화면(React 같은 별도 앱 없음)

#### 누구를 위한 것인지
- 헬스장·스튜디오, 테니스·패들 클럽, 지자체(코트, 수영장, 트레일, 캠프를 함께 운영), 공원 관리 부서, 카약·투어 같은 액티비티 운영사, 프랜차이즈 본사
- "From a single padel club to a national franchise or city parks department"
- 사용자: 운영사 직원(프런트, 운영, 마케팅, 관리자), 플랫폼 관리자, 회원(셀프 예약 모바일 화면, WhatsApp 예약)
- 시장: 출시 언어 "UK and US English", 벤치마크·가격 출처는 미국·영국 중심, 목업 데모는 "Harbour Leisure Group / Marina Bay Club"(31°C 날씨). 특정 첫 시장을 정한 문장은 없음
- 실제 고객 없음. 데모 테넌트 `harbour-leisure`

#### 핵심 특징
- 모든 기능을 테넌트 단위 스위치로: 모듈, 기능, 에이전트 15개(켜기·끄기 + 자율 수준), 채널, 연동, AI 정책. 해석 순서: 플랫폼 → 요금제 → 파트너 → 테넌트 → 사이트 → 역할
- AI 먼저, 자동화로 대체: 모든 에이전트에 규칙 기반 대체 경로. 운영, 안전, 연동 에이전트는 규칙 먼저
- PostgreSQL 행 단위 보안(ENABLE + FORCE)을 첫 마이그레이션부터 모든 테넌트 테이블에
- 연동 비밀번호는 Key Vault 참조(`kv://`)만 허용, 에이전트는 비밀번호를 받지 않음. AI 호출 전 개인정보 가림(끄려면 플랫폼 승인 필요)
- 모든 도구 호출을 행동 기록(action ledger)에 남기고, 한도 밖 행동은 승인함으로

#### 주요 기능
- 공통 코어: 회원·CRM, 멤버십, 수업·활동 일정, 코트·시설 예약, 체크인, 결제, 마케팅, 보고서
- 모듈 1 Well-being & Fitness: 수업, 스튜디오 점유, 회원 프로필
- 모듈 2 Recreation: 코트·시설, 트레일·공원, 액티비티 슬롯, 날씨 기반 일정 변경
- 에이전트 15개(README 출시 단계)
  - v1: Integration(가장 먼저, 규칙 먼저), Booking, Email, Member Support, Onboarding, WhatsApp, Safety(규칙 먼저)
  - v1.1: Operations(규칙 먼저), Review, Analytics, Marketing
  - v2: Dynamic Pricing, Voice, Negotiation, Lead Generation
- 그 밖에: REST API v1, WhatsApp·이메일·Stripe 웹훅, MCP 엔드포인트, 플랫폼 관리(테넌트 생성), 작업자(outbox → Service Bus)

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (사이트당 약 US$149 / 349 / 699~, proposal)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 통화·단위는 문서 그대로. 출처: `06 Price Benchmark Report` 7장 "proposal, to validate with pilots"

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Kinetic Recreation Cloud** | Starter | - | ~US$149 / 사이트 | ~US$1,788 / 사이트 | - | 연간, v1 에이전트 L3까지 |
| | Growth | - | ~US$349 / 사이트 | ~US$4,188 / 사이트 | | 에이전트 L4 |
| | Enterprise | - | from ~US$699 / 사이트 | - | | 모듈(Fitness, Recreation) 별도 라이선스, AI 행동 허용량 + 초과 과금 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (`06 Price Benchmark Report`(docx·pdf, 12/06) 7장 "Recommended model (proposal, to validate with pilots)")
  - **사이트당 월(연간 결제): Starter 약 US$149, Growth 약 US$349, Enterprise 약 US$699부터.** 문서 스스로 "Indicative proposal", "These are proposals"(통화 표기는 "$", 보고서 기준 통화가 USD)
  - 모듈(Well-being & Fitness, Recreation)은 별도 라이선스, 에이전트는 요금제에 포함(Starter는 v1 에이전트 L3까지, Growth 이상 L4), 월 AI 행동 허용량 + 초과 사용량 과금
  - 손님이 내는 예약 수수료 없음(선택형만), 결제 수수료 공개, 지자체용 다년 계약, 이전 비용 지원(migration credit)
  - 코드·다른 문서에는 금액 없음
  - **12/07 출시 임시가(CRM 툴 US$49 / 99 / 199)와 비교:** 단위(사이트당)와 금액이 다름. 문서 Starter US$149는 임시가 Growth(US$99)와 Scale(US$199) 사이, Growth US$349는 임시가보다 높음
- 참고가(판매 가격 아님): 경쟁사 15곳(Playtomic, CourtReserve, Playbypoint, Club Automation, Gladstone, Xplor Recreation, RecDesk, ACTIVENet, CivicPlus, Amilia, FareHarbor, Peek, Xola, Rezdy, ROLLER) 공개 가격과 수수료(FareHarbor·Peek 손님 수수료 약 6%, Amilia 2.75~2.85% + $0.30 등)
- 숫자 소구점: 에이전트 15개, 테넌트별 스위치 118개(Authorship Verdict가 인용한 빌드 보고), 테스트 37개. 목업 속 숫자("Handled by AI 73%", 예약 184건 등)는 가상 데이터

#### 규정/컴플라이언스 주장
- 문서에 나오는 규정 이름(언급 횟수): WCAG 2.2(27), GDPR(15), PCI DSS(9), PDPA(6). 인증 주장 없음
- 디자인 기준 "WCAG 2.2 AA"를 설계 목표로 적음
- 카드 정보는 결제 대행(Stripe)에 맡기는 구조로 PCI 범위를 줄인다는 설계 설명 수준
- 안전 에이전트는 규칙 먼저(면책 동의서 만료 등). 목업에 "Waiver expired" 표시

#### 코드 실제 상태
- 스택: FastAPI(Python 3.12, "Never Flask"), Jinja2 + HTMX 화면, PostgreSQL 16 RLS, Alembic, Azure(Container Apps, PostgreSQL Flexible Server, Azure OpenAI, Service Bus, Key Vault, Entra ID), Bicep, GitHub Actions
- **테스트: 함수 37개(직접 셈, parametrize 없음).** Authorship Verdict가 인용한 빌드 보고 "37 passing tests"와 일치. README에는 개수 없음. 실행 안 함
- **AI:** Azure OpenAI 게이트웨이(관리 ID). `AZURE_OPENAI_ENDPOINT`가 없으면 모든 에이전트가 자동화 대체로 동작. 테스트는 각본 모델(scripted)
- **연동:** WhatsApp Cloud API 발송만 실제 호출 코드(`graph.facebook.com`). Azure 이메일·SMS·음성, Stripe, Xero 등은 설정 틀만 있고 README "Provider-specific calls beyond the WhatsApp Cloud API send are stubs that report 'not configured'"
- README Status: "Foundation build". Bicep은 "first deployment 전에 `az bicep build`로 검증 필요"
- 배포·고객: 0
- **판정: 코드 일부 동작** (뼈대에 가까움. 테넌시·스위치·에이전트 대체·승인 로직과 화면 템플릿은 있고 테스트 37개. 그러나 규모가 작은 기초 빌드, 결제·이메일·SMS·음성 미연결, AI 기본 꺼짐, 배포 0)

#### 디자인 시각 자료
- **UI 목업 21장** (`Kinetic Recreation Cloud - UI Mockup Screens PNG.zip` 안 `Kinetic UI Mockups/`, PNG 2160px 폭, 12/07 07:38 생성) + 같은 화면의 **UI Mockup Pack PDF**("21 labelled screens", 데모 "Harbour Leisure Group")
  - 직원 웹 14장: 대시보드, 회원 프로필, 수업·활동 달력, 코트·시설 예약, 트레일·공원, 체크인, 멤버십, 결제, 마케팅 캠페인, AI 에이전트 허브, 에이전트 정책, 테넌트 설정, 보고서·분석, 플랫폼 프로비저닝
  - 회원 모바일 7장: 흐름 개요, 찾기, 활동 시간, 결제, 확인, 내 예약, WhatsApp 예약
  - 직접 본 것(01 Staff dashboard "Today at Marina Bay Club"): 진남색 왼쪽 메뉴, 흰 본문, 에메랄드 강조, Inter 글꼴. KPI 5개(오늘 예약 184, 체크인 41, 매출 $6,840, 노쇼 위험 9, AI 처리 73%), 30분 안 도착 목록(면책 동의 만료, 노쇼 예상 표시), Operations Agent 제안 카드("비 예보, 야외 테니스 3건을 실내로 옮기고 WhatsApp 알림", Approve plan), 할 일, 스튜디오 점유율, 코트 현황, 승인 대기
- 02 Concept and Design Document 11장에도 UI 목업(플랫폼 관리, 두 모듈 대시보드, 운영, 에이전트 콘솔, 승인, 채널·연동 설정, 기능 스위치)과 10장 디자인 시스템("Premium Western SaaS: Inter type, navy and emerald palette, WCAG 2.2 AA")
- 로고 시안 없음(목업 왼쪽 위 초록 사각형 + 흰 사선 아이콘, "Kinetic" 글자). Figma 링크 없음
- 화면 코드: Jinja2 템플릿 19개, 실행하면 볼 수 있음

#### 근거 없거나 문서끼리 안 맞는 부분
- **Authorship Verdict 문서(12/07):** "Claude가 코드를 썼고 Zee와 Grok은 쓰지 않았다", "Zee는 Claude 채팅을 운전하고 결과를 Drive에 저장만 했다"는 내부 판정 문서. 제품 문서가 아니라 작성 경위 기록. 같은 문서가 "UI 목업은 Concept 문서 안에만 있고 별도 이미지로 저장되지 않았다"고 했는데, 지금 폴더에는 별도 PNG 21장과 Mockup Pack PDF가 있음(PNG 생성 시각 12/07 07:38, Verdict 이후 만든 것으로 보임)
- README 첫 줄이 이 제품을 "**well-being, fitness and recreation**" CRM이라고 하고 모듈 1이 Well-being & Fitness. 같은 12/08 폴더의 Well-being & Fitness (Harbour Fitness, 2-34)와 대상이 겹치고, 데모 이름도 "Harbour Leisure"로 비슷함. 두 폴더가 같은 제품인지 다른 제품인지 문서에 설명 없음(2-34에서 비교)
- "AI-first"와 달리 AI 연결 전에는 모든 에이전트가 자동화 대체로만 동작
- 가격 통화가 "$"로만 표기(보고서 기본 USD). 첫 시장 미정이라 통화도 미정
- 사본(Copy 1·2)이 폴더마다 3벌씩 있어 어느 것이 최종인지 파일명으로는 구분이 안 됨(내용은 같음)

#### 이름
- "Kinetic Recreation Cloud", 줄여서 "Kinetic". 문서 스스로 working name(가칭)
- 다른 12/08 CRM의 "~Pulse" 이름 체계와 다름. 우리 Pulse와 이름 충돌 없음

#### 브랜딩
- 디자인 방향: navy + emerald, Inter, "Premium Western SaaS"
- 로고는 목업 속 임시 아이콘뿐, 별도 로고 파일 없음

#### 업종
- 레크리에이션·피트니스·공공 체육시설·액티비티 운영
- 12/08 결정: **Sales and Marketing의 AI CRM 에디션**, 허브 **Sports 산업 교차 노출 검토**(인수인계 문서 제안. CEO 확인 필요)

#### 겹침
- **Well-being & Fitness CRM (2-34):** Kinetic의 모듈 1 Well-being & Fitness와 대상이 겹침. 12/09 결정으로 별개 에디션으로 두고 피트니스는 2-34가 맡음. 코드는 서로 별도(Fitness가 Kinetic 코드를 쓰지 않음)
- **Sportsman (허브 Sports):** 지역 경기장 운영 시스템(카메라, 휴머노이드 등 하드웨어 중심). Kinetic의 코트·시설 예약, 체크인과 고객층(지역 경기장·클럽)이 겹침, 성격은 다름(소프트웨어 CRM vs 현장 장비)
- **Primeform (허브 Sports):** 선수 기록·훈련·클럽 운영 AI 스포츠 클럽 플랫폼. 클럽 회원·일정 관리가 겹치고, Kinetic은 시설 예약·체크인·결제 쪽이 더 큼
- **BlueGen, Crew OS, Watchdog:** 리드 생성, AI 에이전트 + 승인 + 자율 수준, 행동 기록 개념이 겹침
- **다른 12/08 CRM:** 스위치, 자율 수준, 승인함, 규칙 대체, 테넌트 격리라는 공통 뼈대. 에이전트 이름(Email, WhatsApp, Negotiation, Voice, Lead Generation)도 같음
- **HospitalityPulse (2-14):** 투어·액티비티 예약(Rezdy 등)이 겹침
- Pulse(우리 제품): Marketing 에이전트·캠페인이 일부 겹침, 이름 충돌 없음

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing의 AI CRM 에디션. Sports 산업 교차 노출 검토(CEO 확인)
- **12/09:** Well-being & Fitness CRM과 별개 에디션. 아래 카피는 레크리에이션 중심으로 정리(헬스장·스튜디오 문구는 2-34로)
##### Tool row
- name: Kinetic Recreation Cloud (가칭, 대표님 목록 표기 "Recreation CRM")
- short-name chip: Kinetic
- summary: A CRM for courts, trails, parks and activity operators.
- desc: Kinetic brings bookings, passes, waivers, payments and messages for courts, trails, parks and activities into one system, with AI agents that handle routine requests and ask your team before anything outside your limits.
- highlights
  - [Courts, trails and activities, "Courts, campsites, tours and rentals from one calendar.", calendar-check]
  - [Agents with limits, "Refund caps, discount bands and price floors are set by you.", shield-check]
  - [Members book themselves, "A mobile booking flow and WhatsApp booking for members.", smartphone]

##### Tool page
- hero desc: Clubs, councils and activity operators often run courts, trails, camps and tours on several disconnected systems. Kinetic keeps bookings, passes, waivers, payments and messages together, and its AI agents handle routine requests while staff approve anything outside the limits they set.
- journey: Discover → Book a slot → Pay → Check in → Follow-up
- 섹션 4개
  1. One calendar for every space · "Courts, campsites, trails, tours and rentals in one place." · 시각: 코트 현황 + 오늘 도착 목록
  2. Agents that propose, staff who approve · "A rain-out plan or a refund waits for one click." · 시각: Operations Agent 제안 카드
  3. Members book on their phone · "Find, book and pay, or book through WhatsApp." · 시각: 모바일 예약 흐름
  4. Every switch per site · "Modules, agents and channels on or off for each site." · 시각: 기능 스위치 화면
- FAQ
  - Q: Does it work without AI switched on? A: Yes. Every agent has a rule-based fallback, so bookings and messages keep working.
  - Q: Is it for one club or many sites? A: Both. One account can manage many sites with separate settings.
  - Q: Is this for gyms too? A: For gyms and studios, see Well-being & Fitness CRM.
  - Q: How can I try Kinetic? A: Request a demo and the Formee team will walk you through it.
- 쓰면 안 되는 주장: "73% handled by AI" 등 목업 숫자를 실적처럼, 결제·SMS·음성 연동이 연결된 것처럼, "GDPR / PCI DSS compliant", "15 AI agents"를 전부 출시된 것처럼(v1.1·v2 단계 포함), "AI-first"를 AI가 켜져 있는 것처럼
- 필요 아이콘(lucide): calendar-check, shield-check, smartphone, trees, tent

#### CEO에게 확인할 것
- Well-being & Fitness CRM(2-34)과의 관계: 12/09 별개 에디션으로 정리. Kinetic 안의 피트니스 모듈은 Fitness CRM으로 대체하는지(Kinetic은 레크리에이션만 판매하는지)
- 이름: "Kinetic Recreation Cloud"(가칭)를 그대로 쓸지, "~Pulse" 이름으로 바꿀지
- 가격: 사이트당 약 US$149 / 349 / 699부터(문서 제안)와 12/07 출시 임시가 US$49 / 99 / 199 중 무엇을 쓸지. 통화(USD, AUD, MYR)
- 허브 배치: Sports 교차 노출 여부
- 첫 시장(문서는 UK·US English 출시, 데모는 동남아 느낌)
- Authorship Verdict 문서를 공유 폴더에 두는 것이 의도인지(내부 작성 경위 기록)

#### 가장 큰 리스크
- 목업 21장과 문서 8종은 완성 제품처럼 보이지만 코드는 "Foundation build"(약 4,500줄, 테스트 37개)이고 결제·이메일·SMS·음성은 스텁, AI는 기본 꺼짐. Kinetic 안의 피트니스 모듈이 Well-being & Fitness CRM과 겹치므로 허브 카피는 레크리에이션 중심으로 유지해야 함

### 2-19. LMS (LMS Build)


#### 읽은 파일
- 소스: `Others/LMS Build/` 안에 zip 6개만 있음 (lms_part1..part6.zip, 모두 11/18 날짜). 별도 문서(docx/pdf) 없음.
- 6개 모두 `<scratch>/x/lms/lms_partN/` 에 각각 풀었음.
- 파일 목록 비교 결과: **누적(cumulative)**. part1 142개 → part2 170 → part3 221 → part4 244 → part5 265 → part6 301개. 이전 part의 파일이 다음 part에서 빠진 것은 0개, 매 단계 파일 추가 + 일부 수정(12~26개). README_PART1에도 "Each later part unzips over this one" 라고 명시. 따라서 part6 = 최종본으로 보고 읽음.
- 읽은 것 (part6 기준): README.md, README_PART1~6.md, docs/DECISIONS.md (D-01~D-102, 파트별 검증 기록), sms_changes/README.md, frontend/README.md, backend/app/ai/catalogue.py (프롬프트 27개), ai/guards.py, ai/gateway.py, ai/litellm.py, ai/policy.py, submissions/similarity.py, settings_store.py, tests/fakes.py, 프론트 페이지 목록과 줄 수, compliance 페이지.
- 원본 스펙 "SCEI-HE LMS Design Report v1 and Build Specification" 은 폴더에 없음 (코드가 섹션 번호로만 참조). 프로토타입 HTML도 없음 (D-08).

#### 무엇인지 / 누구를 위한 것인지
- 호주 고등교육기관(HE provider)용 학습관리시스템(LMS). 강의 콘텐츠, 과제 제출, 채점, 성적 공개, 학업 위험 학생 관리, 규제 증빙, 학생 포털 + AI 튜터를 한 곳에서.
- 특정 고객 하나를 위해 만든 형태: "Formee LMS for SCEI-HE", 기관명 "Southern Cross Institute of Higher Education (SCEI-HE)" 가 코드 안에 하드코딩 (backend/app/settings_store.py, ai/catalogue.py `INSTITUTION`). 학생 포털 사이드바 브랜드도 "SCEI-HE".
- 구매자: 대학/사립 고등교육기관 경영진, 학사관리(Registrar), 컴플라이언스 담당. 사용자: 교수/튜터(teacher), 과목 코디네이터, 학부 관리자, 레지스트라, 컴플라이언스 담당, 학생.
- Formee SMS(학생관리시스템) 옆에서 도는 별도 앱. SMS가 신원/등록/시간표/성적의 원본(system of record), LMS는 이벤트로 동기화 받음. 즉 **SMS 없이는 단독 동작 안 함**.
- 용어 풀이:
  - Unit = 과목(한 학기 13주), ULO = 과목 학습성과, AQF = 호주 학위 수준 체계, WAM = 가중 평균 점수, HD/D/C/P/F = 호주 성적 등급.
  - CRICOS = 유학생 받는 기관/과정 등록제도. National Code 2018 Standard 8 = 유학생 출석/학업 모니터링 규정.
  - TEQSA = 호주 고등교육 규제기관, HESF 2021 = 고등교육 기준 프레임워크. ESOS Act = 유학생 교육 서비스법.
  - SAP = Satisfactory Academic Progress (학업 부진 단계 관리).
  - Special consideration = 질병 등으로 인한 기한 연장 신청.

#### 핵심 특징 / 주요 기능
part1~6은 **빌드 단계(build stage)** 이자 기능 묶음. 누적이라 제품 모듈처럼 나눠 팔 수 있는 구조는 아님 (뒤 part가 앞 part 위에 얹힘).
- Part 1 기반: SMS 신원/권한 공유, SMS 이벤트 동기화(HMAC 웹훅, 재시도), AI 게이트웨이(LiteLLM 경유, 프롬프트 레지스트리, 예산, 개인정보 가명화, 호주 리전 강제), 스태프 /lms 화면 뼈대, AI Settings.
- Part 2 AI 저작: 과목 개요(PDF/DOCX/PPTX)에서 13주 초안 + unit guide + 연습 퀴즈 생성, 콘텐츠 "접근성 점검"(4개 항목 + 리라이트), 평가 과제/루브릭/채점 가이드 생성. 사람 승인 후에만 게시(draft→in_review→approved→published).
- Part 3 제출·채점: 파일 제출 + AI 사용 신고서(declaration), 표절 검사 인터페이스(실제 공급자 없음), AI Grader(2회 채점 후 불일치/경계점수면 우선 검토), 채점자 검토 큐, 성적 공개(코디네이터), 특별고려(연장), 이의신청(appeal), 학업 진실성(integrity) 케이스.
- Part 4 위험 학생: 접속/출석/성적 기반 야간 위험 점수, 개입(체크인 메시지 초안, 지원 연계, SAP 시작), CRICOS 출석 80% 미만 통지서 초안 → 컴플라이언스 담당 승인 후 발송, SAP 단계 서신.
- Part 5 컴플라이언스: HESF 도메인별 증빙 등록부, AI 갭 분석(예비 판단), 증빙 팩 ZIP(index.pdf + 체크섬), 과정별 TEQSA 단계/CRICOS 만료 추적, 보고서 7종(CSV/XLSX/PDF, 예약 발송), 알림 규칙 8종, 교직원 휴가 대리.
- Part 6 학생 포털: 대시보드, 내 과목/수강신청, 과제, 성적(WAM, GPA, 비공식 성적증명 PDF), 시간표, 캘린더(iCal), 토론, 라이브러리, 지원(위기 배너), 프로필. "Formee AI" 소크라테스식 튜터(게시된 자료만 검색, 인용 표시) + 도구 7종(Study Assistant, Feedback Explainer, Writing Coach, Study Planner, Practice Quiz, Discussion Drafter, 요약). 공지(AI 주간 다이제스트), 토론 자동답변.
- 공통 원칙: H1~H7 "사람 필수" 게이트 (판정, 성적 공개, 이의 결정, 연장 결정, 게시, 공식 서신, 컴플라이언스 완료는 AI/서비스 토큰 불가, 403 human_required).

##### 다른 허브 툴과의 겹침 (요청 확인 사항)
- **Marking & Grading 겹침: 큼.** LMS 안에 AI Grader(grade_draft 프롬프트, 2-pass, 기준별 0.5점 반올림), 채점자 검토 큐(accept/edit/reject), 루브릭, assessor guide, 성적 공개, Feedback Explainer가 다 들어 있음 (backend/app/marking/, README_PART3.md).
- **Course Design 겹침: 중간.** unit_draft(개요→13주 과목 초안), assessment_generate(과제+루브릭+가이드), learning_outcomes(ULO) 테이블, 접근성 리라이트가 있음. 단 프롬프트 카탈로그에 있는 `skills_graph`, `draft_ulo`(프로그램 수준 스킬 맵핑/ULO 작성)는 코드 어디서도 호출 안 됨 (catalogue.py에만 존재). `progress_report`도 미사용.
- **SMS 겹침/의존: 강함.** sms_changes/ 에 SMS 쪽 패치 킷(C1~C4, C7, C8) 포함. 출석, 성적 원본, 문서 발급, 시간표 모두 SMS 호출.
- Lumina for Kids: 겹침 없음 (성인 고등교육 전용).
- Watchdog: DECISIONS Q12 "Watchdog not integrated" 로 언급만 있음.

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (AI 토큰 단가 설정칸만)
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 공통 요금제 Basic / Standard / Premium(12/07 출시 임시가), 연간 20% 할인, 14일 무료 체험, Education bundle(25% 할인)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **LMS** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **Education bundle (이 제품 포함)** | Basic | $87 (was $116) | $69 (was $92) | $828 | Save 20% | 4 tools, 25% off |
|  | Standard | $237 (was $316) | $189 (was $252) | $2,268 |  |  |
|  | Premium | $597 (was $796) | $477 (was $636) | $5,724 |  |  |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **없음.** 판매 가격 없음. 코드의 AUD 값은 AI 토큰 단가 입력칸(기본 0)과 AI 월 예산 설정
- 가격: **없음**. 유일한 금액은 AI 월 예산 제안치 "grader 1500, tutor 800, authoring 600, risk 200, admin 100 AUD/month" 인데 DECISIONS.md 에 스스로 "not in any source" 라고 적음. 가격으로 쓰면 안 됨.
- 숫자(전부 설정값/규칙, 성과 수치 아님): 13주 과목, 제출 파일 최대 10개, 표절 임계 25, 출석 CRICOS 80% / 일반 70%, SAP 기준 WAM < 55, 튜터 검색 top 6 cosine ≥ 0.75, 튜터 기록 730일 보관, 체크인 150단어 이하, 프롬프트 27개, 스케줄 잡 17개, 알림 규칙 8개, 보고서 7종.
- 성능 숫자: 대시보드 LCP 약 1.7초 (README_PART6) 이지만 API 목업 + Chromium 스로틀링 측정, "Lighthouse itself was not run ... an indication, not the test as written" 이라고 스스로 단서. 랜딩에 쓰지 말 것.
- 강한 소구점(사실 기반): 사람 승인 필수 AI, AI 사용 신고서를 과제 정책과 연결, 호주 리전만 허용하는 AI 라우팅(ai/policy.py `au_only`), 학생 정보 가명화 후 모델 호출, 모든 AI 호출 결정 로그 + 비용 계측, 위기 단어 감지 시 모델 호출 없이 Lifeline 13 11 14 안내.

#### 규정/컴플라이언스 주장
- 코드에 실제 나오는 것: TEQSA(과정 단계 추적, 증빙 팩 제목), HESF 2021(증빙 등록부, hesf_gap 프롬프트), CRICOS(출석 통지, 과정 CRICOS 상태/만료), National Code 2018 Standard 8(서신이 인용 가능한 정책 참조로 시드), ESOS Act(학생 프로필 개인정보 안내문 1줄), AQF level.
- 모두 "기능 지원" 수준. 어떤 인증/감사 통과 주장도 없음. hesf_gap 프롬프트 자체가 "This is a preliminary read, not a determination". 정책 문구는 "[DRAFT - SCEI-HE policy text to be supplied (Q8)]" 플레이스홀더 (settings_store.py).
- **ASQA / RTO: 0건.** 이건 VET(직업교육) 규제 체계이고 이 LMS는 고등교육(TEQSA/HESF) 쪽. 허브에서 ASQA/RTO 문구 쓰면 안 됨.
- **SCORM / xAPI / Tin Can: 0건.** 콘텐츠 패키지 표준 미지원.
- **LTI: 미구현.** D-100 "LTI 1.3 is not built because Q1 is unanswered". Moodle은 링크아웃만 (delivery_platform = moodle + moodle_url).
- **WCAG: 0건.** "accessibility_check" 는 콘텐츠 문장 점검(plain_language, structure, acronyms_jargon, descriptive_completeness 4개)이지 WCAG 적합성 검사가 아님. 프론트에 aria- 속성 65개 정도 있으나 WCAG 감사 기록 없음.
- 개인정보: Privacy Act / APP 언급 0건. 대신 가명화(D-27), 튜터 대화 암호화, 730일 보관 정책 코드 있음.
- 표절: Turnitin 등 공급자 계약 없음 (G7), `none`/`mock` 어댑터만.

#### 코드 실제 상태
- 스택: Flask 3 + SQLAlchemy 2 + Alembic + MySQL 8 + Redis (백엔드), Next.js 14 + TypeScript (스태프/학생 프론트는 SMS 앱에 복사해 넣을 "drop-in 파일" + 테스트용 하네스), LiteLLM 게이트웨이, Docker compose + nginx, 저장소 로컬/Azure Blob.
- 규모(part6): Python 약 19,300줄 (테스트 포함), 프론트 TS/TSX 약 4,700줄. 백엔드 도메인 폴더가 많고 상당히 실질적인 코드.
- 테스트: backend `def test_` 150개 (파트별 acceptance 파일 1~6 + 단위 테스트), 프론트 Playwright 35개 (DECISIONS 기록: staff 26 + student 9, 일치). sms_changes/tests 4개 파일.
- 문서가 말하는 검증: 각 part마다 "pytest SQLite + MySQL 8.0 통과, Alembic up/down drift 없음, next build 통과" 라고 적혀 있음. (규칙상 실행해서 확인하지 않았음.)
- 하지만 테스트는 가짜 환경: tests/fakes.py "an in-process fake SMS and a fake LiteLLM router". 프론트 Playwright 는 "API is mocked with page.route".
- 문서가 스스로 밝힌 미검증 (DECISIONS.md "Not verified"):
  - 실제 SMS 코드와 대조 안 됨: "SMS code package (six parts) was not supplied with the spec" (D-01). SMS 컬럼명/엔드포인트 모두 가정 (D-01, D-02, D-64, D-85, D-90, D-92).
  - 실제 AI 모델로 돌려본 적 없음: "LiteLLM against a real provider", "a real model producing unit drafts", "real streaming and embeddings through LiteLLM".
  - "AI Grader quality on real submissions (UAT with Shreyas and Infanta)" 미실시.
  - `docker compose up` 미실행 ("no Docker in the build environment").
  - Azure Blob 미검증, 실제 표절 공급자 없음.
- 프롬프트 27개는 원본 프로토타입 텍스트 없이 요약에서 새로 씀 (catalogue.py "ASSUMPTION (DECISIONS D-08)").
- 학생 포털 페이지는 얇음: 대부분 24~62줄 (dashboard 46, grades 34, calendar 36, timetable 40). README_PART6는 "PRD P1-P18" 전부 구현처럼 적었지만 화면 수준은 골격에 가까움.
- 데모 데이터: `flask seed-demo` 픽스처 (staff 1~8, 학생 S01~S30, 이메일 *@demo.scei.test). 스펙 픽스처가 수학적으로 불가능해서 값을 바꿈 (D-67).
- 미구현 명시: Certificates(Q9), Proctoring(Q11), LTI, Pathway/People 탭, skills_graph/draft_ulo 미연결, 시뮬 `NotImplementedError` 는 similarity 베이스 클래스뿐 (정상 인터페이스 패턴).
- **판정: 코드 일부 동작** (테스트 150+35개가 있고 문서상 통과. 단 SMS·AI 모델·배포 모두 가짜/미검증, 실 고객 사용 0, 실 서버 배포 0).

#### 근거 없거나 문서끼리 안 맞는 부분
- README 제목 "Formee LMS for SCEI-HE": 범용 제품이 아니라 한 기관 맞춤 빌드. 허브의 "Learning management system." 과 결이 다름.
- "SMS 코드를 받지 못했다" (D-01) 인데 같은 Others/ 폴더에 SMS Build 가 있음. 두 빌드가 서로 맞는지 아무도 대조 안 한 상태.
- README_PART6 "Dashboard ... LCP about 1.7 s" 를 acceptance 처럼 썼지만 스스로 "not the test as written".
- 학생 포털 P1~P18 "built" vs 실제 페이지 크기(수십 줄) 차이.
- 프롬프트 카탈로그에 있는 기능(skills_graph, draft_ulo, progress_report)이 실제 엔드포인트 없음.
- AI 예산 AUD 숫자는 출처 없음 (자체 명시).
- 위기 단어 목록은 Student Services 검토 전 (D-96). 정책 문구 전부 DRAFT.
- 원본 스펙/PRD 문서가 폴더에 없어 기능 범위를 문서로 교차 확인 불가.

#### 사이트 배치안

##### Industry 페이지 툴 행 (Education)
- name: Formee LMS
- chip: LMS
- summary: Courses, marking and student support in one place.
- desc: A learning management system for higher education that pairs AI drafting with human approval at every decision.
- highlights:
  1. [Human-approved AI] · AI drafts content, marks and letters; staff approve before anything reaches students. · `circle-check`
  2. [Early support] · Engagement, attendance and results signals flag students who may need help. · `heart-pulse`
  3. [Evidence ready] · Reports link to an evidence register for quality reviews. · `clipboard-check`

##### Tool 페이지
- hero desc: Formee LMS brings unit content, assessments, marking, student support and quality evidence together, working alongside Formee SMS. AI helps staff draft and review, and people make every call that matters.
- journey: **flow** (학기 흐름)
  1. Build the unit · chips: Unit editor, AI draft
  2. Set assessments · chips: Assessment editor, Rubric
  3. Submit and mark · chips: Submissions, Marking queue
  4. Support students · chips: Students, Interventions
  5. Report and review · chips: Reports, Evidence register
- features (4):
  1. **AI unit drafting** · Turn a unit outline into a 13-week draft that academics review and publish. · checks: Weekly items and unit guide · Plain-language content check with rewrite · Review and approval before publishing · visual: 주차 리스트 + 초안/검토/게시 상태 배지가 있는 unit editor 화면
  2. **Marking assist** · An AI draft per rubric criterion gives markers a starting point, never a final grade. · checks: Accept, edit or reject per criterion · Uncertain drafts go to the top of the queue · Release by the unit coordinator · visual: 기준별 점수 행 + accept/edit 버튼이 있는 marking queue
  3. **Student support signals** · Daily signals from logins, attendance and results help coordinators reach out early. · checks: Clear factors behind each flag · Drafted check-in messages to edit and send · Formal letters wait for an officer's approval · visual: 학생 프로필 카드 + 요인 목록 + 체크인 초안
  4. **Student portal and Formee AI** · Students see units, deadlines, grades and a study tutor that answers only from published course material. · checks: Answers cite the unit and week · Tools respect each assessment's AI-use rules · Support contacts shown when a student is in distress · visual: 학생 대시보드 + 인용 칩이 달린 튜터 채팅
- ai cards (4):
  - `sparkles` · Draft units and assessments · Outlines become editable drafts for review.
  - `pencil-ruler` · Marking drafts · Per-criterion suggestions for markers to check.
  - `bot` · Study tutor · Answers from published unit material, with citations.
  - `shield-check` · Guardrails built in · Personal details masked before any AI call.
- extra audience cards (3):
  - **Registrars and student services** · Appeals, extensions and academic progress cases in clear queues. · photo: 상담 데스크에서 학생과 대화하는 직원
  - **Quality and compliance teams** · An evidence register and reports for quality reviews. · photo: 회의실에서 문서 검토하는 팀
  - **International student advisers** · Attendance checks with notices that wait for a person to approve. · photo: 다국적 학생과 노트북 보는 어드바이저
- FAQ (5):
  1. Q: Does AI decide grades? A: No. AI drafts marks for markers to review, and a coordinator releases results.
  2. Q: Does it work without Formee SMS? A: Formee LMS is built to run alongside Formee SMS, which holds enrolments, timetables and official results.
  3. Q: Can we keep using Moodle? A: Units can link out to Moodle. Deeper standards-based integration is on the roadmap.
  4. Q: Where is AI data processed? A: AI requests can be limited to approved Australian regions, and student details are masked first.
  5. Q: Is there plagiarism checking? A: The system has a slot for a similarity provider; one is not included yet.
- 빼야 할 주장:
  - SCEI-HE 기관명, "Southern Cross Institute" (고객 이름, 허락 없이 노출 금지)
  - SCORM / xAPI / LTI 지원, WCAG 적합성, ASQA / RTO 대응
  - "TEQSA compliant", "CRICOS compliant", "HESF certified" 류 보증 문구 (기능 지원일 뿐)
  - LCP 1.7초 등 성능 숫자, AI 예산 AUD 금액
  - 표절 검사 내장(Turnitin 등), 자동 출석/원격 시험 감독, 수료증 발급
  - "Lighthouse tested", "deployed", "used by" 류

#### CEO에게 확인할 것
- SCEI-HE 는 실제 고객/계약 대상인가? 허브에 이름이나 사례로 써도 되는가? 아니면 범용 제품으로 보여줄 것인가?
- LMS 안의 AI Grader / AI 과목 초안 기능과 허브의 Marking & Grading, Course Design 툴의 관계: 같은 엔진을 따로 판매? LMS의 하위 모듈? 허브에 중복 표시할지 결정 필요.
- LMS와 SMS를 묶어 하나의 제품으로 보여줄지 (LMS는 SMS 없이 안 돎).
- 원본 스펙 "SCEI-HE LMS Design Report v1" 과 프로토타입 HTML 공유 가능 여부 (폴더에 없음).
- Moodle/LTI 방향 (Q1), 표절 공급자 계약 (G7) 계획.
- 고등교육 전용인지, VET(RTO/ASQA) 시장도 노리는지.
- 가격 체계 존재 여부.

#### 가장 큰 리스크
한 기관(SCEI-HE) 맞춤 빌드이고 SMS 실코드·실제 AI 모델·배포 어느 것도 검증 안 된 상태라, 허브에 범용 "완성 LMS"로 보이면 과장이 됨.

### 2-20. Logistics CRM (Logistics)

#### 읽은 파일
- 경로: `Others_CRM_261208/Logistics/` (12/08 새로 받은 폴더, 파일 33개. 읽기만 함. 실행, 설치, 빌드, 테스트 안 함)
- 폴더 구성
  - `code/`: 코드 zip 12개(`logistics-crm_phase1~7.zip`, `phase8~12.zip`), 빌드 상태 보고서 docx 3개(7 Dec 2026: 기본판, "Phases 1-8", "Phases 1-12 Final")
  - `code/manuals/`: Administrative Manual, Architecture, Deployment Guide, Feature Coverage, Multi-tenancy Guide, Readme and Setup, User Guide, Price Benchmark(docx·xlsx)
  - `docs/`: Concept Document, Stakeholder Document, System Architecture, Benchmark and Features, **Pricing Benchmark**, **Price Benchmark**(docx·xlsx), Multi-tenancy Guide, Administrative Manual
- **사본 관계:** `code/manuals`와 `docs`에 같은 이름으로 있는 Administrative Manual, Multi-tenancy Guide, Price Benchmark docx·xlsx 4개는 md5만 다르고 텍스트는 같음(직접 비교). 가격 문서는 이름이 비슷한 두 종류("Price Benchmark"와 "Pricing Benchmark")가 따로 있음(아래 가격 참고)
- **zip 관계:** 누적 스냅샷. 파일 수 34 → 49 → 63 → 71 → 78 → 105 → 126 → 132 → 135 → 148 → 159 → 186. 앞 단계 파일이 사라진 경우는 phase6 → 7에서 1개뿐. 최종본 = `phase12.zip`(빌드 보고서도 "This is the complete system")
- 단계: 1~6 백엔드(모듈, AI 플랫폼·에이전트, Mid·Full 모듈, 운영 패키징), 7 화면 기반·멀티테넌시, 8 영업 화면, 9 운영 화면, 10 재무·분석·고객 포털·오프라인 기사 앱, 11 규칙·일정 엔진·가져오기·PDF, 12 보안 강화·접근성·화면 테스트·문서
- 정독: 최종 빌드 보고서 전체, phase12 README(AI 플랫폼, 웹 앱, 테스트), `app/core/config.py` AI 설정, `app/platform/catalogue.py`(가격 상수)와 `catalogue_data.json`(모듈·기능·에이전트), 외부 주소 목록, Concept Document(1~4장, 6장 앞부분, 12장), Stakeholder Document(목표 숫자, 비용 비교), 두 가격 문서 요약과 추천안, 가격 xlsx, System Architecture 안 그림 1장 직접 확인
- 규모(phase12): 파이썬 100개, 웹 HTML·JS·CSS 약 3,700줄, 기능 103개(모듈 15개), 에이전트 8개

#### 무엇인지
- **물류 회사(포워더, 운송사, 3PL)용 "AI-complete" 멀티테넌트 CRM 겸 운영 시스템.** Concept 표현: "One AI-complete, multi-tenant system for forwarders, carriers and 3PLs that runs the whole customer and shipment lifecycle, from the first lead to the last invoice"
- 영업(리드, 견적, 요율)부터 예약·선적, 추적, 배차·경로, 차량·기사, 창고, 통관, 서류, 청구, 클레임, 고객 포털, 오프라인 기사·창고 앱, 분석, 관리·AI 통제까지 **모듈 15개**를 한 시스템에 묶음
- 제품 이름이 따로 없음. 모든 문서와 코드가 "Logistics CRM". 다른 12/08 CRM과 달리 "~Pulse" 이름이 아님. Full 요금제는 화이트라벨(고객사 이름·로고로 교체) 가능
- 용어 설명
  - 포워더(freight forwarder): 화주 대신 운송·통관을 주선하는 회사. 3PL: 보관·배송을 대신 운영하는 물류 대행사
  - 테넌트(tenant): 이 시스템을 쓰는 고객 회사 하나. 3PL은 자기 고객사를 "하위 테넌트"로 둘 수 있음
  - 자율 수준 A1 / A2 / A3: 사용자에게 초안 / 승인 대기열 / 한도 안에서 직접 실행
  - 격리 수준 L1~L4: 공유 DB에서 전용 DB·전용 인프라까지, 고객사 데이터를 얼마나 떼어 놓는지
  - MyInvois: 말레이시아 국세청 전자세금계산서 시스템. uCustoms: 말레이시아 관세청 시스템

#### 누구를 위한 것인지
- 1차: 말레이시아의 포워더, 운송사, 3PL. 다음 시장 싱가포르, 태국, 베트남, 인도네시아(Concept 12장 가정)
- 사용자: 대표·총괄, 영업·키어카운트, 견적 데스크, 고객 서비스, 운영·배차, 창고, 통관, 재무, 기사(오프라인 앱), 고객사 담당자(포털, 무료)
- 첫 파일럿 제안: 사용자 20~40명 포워더 2곳(그중 1곳은 3PL 사업 포함)
- 언어: 영어·말레이어 먼저, 음성·기사 앱은 이후 중국어·타밀어
- 문서 수신: "Azeezur Rahaman (Zubair), Director, Formee / SCEI". 실제 고객 이름 없음, 데모 회사 "demo"

#### 핵심 특징
- 모든 모듈·기능·에이전트를 테넌트, 하위 테넌트, 역할, 사용자 단위로 켜고 끔
- "People commit, AI prepares": 가격, 책임, 통관 상태, 안전을 확정하는 일은 고객사가 정한 한도 밖이면 지정 승인자에게
- 받은 것으로 만들기: 이메일·WhatsApp·서류(B/L, 인보이스)에서 예약, 서류, 청구를 자동 생성. 컨테이너 번호는 ISO 6346 체크 숫자로 검증
- 고객사(테넌트)별 데이터, 설정, 프롬프트, 지식, 키, AI 예산, 감사 기록 분리. 테넌트 데이터로 공용 모델을 학습하지 않음
- 오프라인 기사·창고 앱(설치형 웹 앱): 신호 없이 일하고 나중에 동기화, 배송 증빙이 같은 시간에 청구로
- 프롬프트 인젝션 방어: 이메일·서류·메시지는 항상 `<untrusted_content>`로 넘기고 도구는 허용 목록만

#### 주요 기능
- 모듈 15개(괄호는 최소 요금제): 1 선적·예약(Base), 2 CRM(Base), 3 견적·요율(Base), 4 추적·가시성(Base), 5 배차·경로(Mid), 6 차량·기사(Mid), 7 창고(Full), 8 통관·컴플라이언스(Full), 9 서류(Base), 10 청구·지급(Base), 11 클레임·사고(Mid), 12 고객 포털(Mid), 13 오프라인 기사·창고 앱(Mid), 14 대시보드·분석(Base), 15 관리·AI 통제 센터(Base)
- AI 에이전트 8개(코드 `catalogue_data.json`)
  - 고객 응대 5개: AG-01 Lead Generation, AG-02 Email, AG-03 WhatsApp, AG-04 Negotiation, AG-05 Voice
  - 시스템 3개: AG-06 Routing, AG-07 Exception Handling, AG-08 Monitoring
- 내장 AI: 예약 접수, 선적 코파일럿, 거래처 요약, 메시지 초안, 요율표 읽기, 서류 질의응답, 고정 데이터셋 위 자연어 질문(SQL 직접 실행 안 함), 서술형 보고서, 관리자 코파일럿, 운전면허 읽기, 파손 사진 확인, 통화·회의 요약, "기능 도우미"(말로 설정 변경)
- 자동화: 결제 독촉, 견적 후속·만료, 허가·면허 만료 알림, 서비스 수준 알림, 주간 보고, 사용자 규칙과 서명된 웹훅, CSV 가져오기·내보내기, MyInvois QR이 들어간 PDF 인보이스, 초대·비밀번호 재설정, 2단계 인증
- 멀티테넌시: 데이터 내보내기, 삭제 증명서, 고객사 도메인, 격리 수준 간 실시간 이동
- 화면(빌드 보고서 주장): 직원 화면 44개, 고객 포털, 배송 시간 선택 페이지, 오프라인 기사·창고 앱. 화면 수는 직접 세지 않음(페이지 묶음 JS 파일 10개: home, sell, move, ops, finance, inbox, automation, admin, platform, docs)

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (문서 + 코드: 사용자당 US$95 / 150 / 220 + 플랫폼 요금, 최소 10명)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 통화·단위는 문서 그대로. 출처: `Logistics CRM Pricing Benchmark`·`Price Benchmark`(12/07), 코드 `catalogue.py`에도 같은 값

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Logistics CRM** | Starter (Base) | - | US$95 / 사용자 | US$1,140 / 사용자 | 3-yr 10%, 5-yr 15% | 연간, 최소 10명, + 회사당 플랫폼 US$300/월 |
| | Professional (Mid) | - | US$150 / 사용자 | US$1,800 / 사용자 | | + 플랫폼 US$750/월 |
| | Full | - | US$220 / 사용자 | US$2,640 / 사용자 | | + 플랫폼 US$1,500/월 |
| | Field user | - | US$20 / 사용자 | US$240 / 사용자 | | 기사·창고 |
| | 말레이시아 | - | RM390 / 615 / 900 | - | | 현장 사용자 RM80 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (`docs/Logistics CRM Pricing Benchmark.docx`, `docs/Logistics CRM - Price Benchmark.docx`·`.xlsx`, 7 Dec 2026. **코드 `app/platform/catalogue.py`에도 같은 가격 상수가 들어 있음**)
  - 사무실 사용자 1명당 월(연간 결제): **Base US$95 / Mid US$150 / Full US$220** (RM 390 / 615 / 900, 환율 USD 1 = RM 4.10). 판매 이름은 Starter / Professional / Full
  - 현장 사용자(기사, 창고) 1명당 월 US$20 (RM 80)
  - 회사(테넌트)당 플랫폼 요금 월 US$300 / 750 / 1,500. 3PL의 고객사 테넌트 추가 월 US$250 / 175 / 100(물량 구간)
  - 최소 사용자 10명(`MIN_FULL_USERS = 10`) → Starter 최소 월 약 US$1,250
  - 추가: 에이전트 팩 사용자당 US$30, 고급 에이전트 팩 US$40, 창고 US$25, 통관 US$25, 전용 DB 회사당 US$1,500, 추가 샌드박스 US$250. 3년 약정 10%, 5년 15% 할인
  - 구축비(고정가) US$30,000 ~ 180,000
  - AI 사용량은 테넌트별 공동 사용량 + 기본 상한 + 초과 요금 공개
  - 코드는 요금 계산(견적·청구 내역)만 하고 결제 연동(Stripe 등)은 없음
  - **12/07 출시 임시가(CRM 툴 US$49 / 99 / 199 고정 월액)와 비교:** 단위와 금액이 크게 다름. 문서 가격은 사용자당이고 최소 10명 + 플랫폼 요금이라 가장 작은 회사도 월 약 US$1,250
- 참고가(판매 가격 아님): 경쟁사 CargoWise(선적당 US$8.35~19.95), Oracle OTM(관리 운임 US$1M당 월 US$450), Magaya(사용자당 US$150부터), Salesforce, Dynamics 365 등. WhatsApp 메시지 단가(마케팅 RM 0.3467 등)
- 숫자 소구점(문서 주장, 실측 아님)
  - Stakeholder Document 목표: 견적 10분 안에 발송, "화물 어디 있나" 문의 60% 감소, 예약 입력 시간 70% 감소, 서류 필드 80% 무수정 추출, 정시 배송 +5%p, 낭비 주행거리 10% 감소, 클레임 처리 기간 40% 단축
  - 3년 총비용 모델: CargoWise보다 39~55%, Oracle OTM보다 26~59%, Salesforce Service Cloud Advanced보다 49~55% 저렴. 문서 스스로 "low case에서 Salesforce Core가 1.5~3.1% 더 쌈"이라고 밝힘
  - 코드 숫자: 기능 103개, 모듈 15개, 에이전트 8개, 테스트 103개

#### 규정/컴플라이언스 주장
- 언급: 말레이시아 PDPA, 동의, AI 책임성, MyInvois(전자세금계산서), uCustoms(통관), 위험물·제재 명단·관세 데이터
- 통관 신고는 "승인된 게이트웨이를 통해, 시스템이 신고서를 준비하고 면허 있는 관세사가 제출"(Concept 가정)
- **ISO/IEC 27001, SOC 2는 "target certifications"(목표)로만 적음.** 인증 주장 없음
- 데이터 위치: 말레이시아 클라우드 리전 + 싱가포르 재해 복구 제안(결정 필요 항목)
- AI 통제: 고객사별 예산 80%·100% 알림, 기본 상한 켜짐. 끄려면 테넌트 소유자가 사유를 적어야 하고 기록·보고서에 표시

#### 코드 실제 상태
- 스택: Python FastAPI, SQLite(개발)·PostgreSQL(RLS, 운영), Redis, 작업 실행기, Docker Compose, 배포 스크립트. 웹 앱은 빌드 없는 HTML·JS(`/app`), 고객 포털 `portal.html`, 배송 선택 `delivery.html`, 기사 앱 `mobile.html`(서비스 워커로 오프라인)
- **테스트 개수(직접 셈):** 테스트 함수 phase1 17 → 29 → 46 → 57 → 68 → 72 → 79 → 81 → 84 → 86 → 97 → phase12 103(앱 코드 안 `test_` 이름 함수 1개 제외, parametrize 펼쳐도 103). **빌드 보고서 "103 automated tests pass (SQLite); on PostgreSQL 102 ran and passed (the browser test is skipped)"와 일치.** phase6 "72 tests"도 일치. 브라우저 테스트는 Playwright 1개(`test_phase12_web.py`). 실행 안 함
- **AI:** 기본 `ai_provider = "local"`(결정론적 오프라인). Anthropic(`api.anthropic.com`), OpenAI 호환 호출 코드 있음. Full 고객은 자기 키 사용 가능, 외부 모델 실패 시 local로 대체. 실제 호출 기록 없음. 스캔 PDF는 OCR·비전 모델 연결 전까지 "needs_review"
- **연동:** WhatsApp Cloud API(`graph.facebook.com`), MyInvois(**테스트 서버 `preprod-api.myinvois.hasil.gov.my`**와 운영 주소), 이메일은 Graph·Gmail·SMTP 어댑터가 정리한 메시지를 받는 입구만. 빌드 보고서 "아직 고객 계정·데이터 필요": 운송사·텔레매틱스·uCustoms 실연결, MyInvois 실제 제출, 음성 에이전트 전화 공급자, 관세·제재·위험물 라이선스 데이터, 기사 앱 스토어 빌드
- 12단계 보안 수정(보고서 스스로 기록): 직원 공용 받은편지함에 비밀번호 재설정 링크가 보이던 문제, 기사 계정이 API로 청구서·고객 정보를 읽던 문제, 테이블 2개 누락 등
- 배포·실제 고객: 0
- **판정: 코드 일부 동작** (테스트 103개 문서와 일치, 웹·포털·오프라인 앱 화면 코드 있음, 가격 계산까지 코드에 있음. 그러나 AI 기본 오프라인, 운송사·통관·전화 실연결 0, MyInvois는 테스트 서버, 배포·고객 0)

#### 디자인 시각 자료
- **목업, 화면 캡처, 로고 시안: 없음.** 폴더와 12개 zip에 png·jpg 0개
- 앱 아이콘 1개(`app/web/app/icon.svg`): 진남색(#14263B) 둥근 사각형 안 금색(#C98A00) "L"자 선. 코드로 확인
- 디자인 방향(README에만 글로 있음): "harbour-ink" 사이드바, 종이색 배경, 본문 Public Sans, 제목·참조 번호·노선 표기에 Barlow Semi Condensed, 촘촘한 표, 옆 서랍형 상세, 페이지당 주요 버튼 1개. 글꼴은 파일로 포함(오프라인 동작)
- 문서 속 그림: System Architecture docx 안 그림 4장(직접 본 1장 = 에이전트 처리 흐름도: 이벤트 → 설정 → 데이터 → 계획 → 정책 검사 → A1/A2/A3 → 감사·과금), Price Benchmark docx 안 비용 그래프 1장. 제품 화면 아님
- 화면 캡처는 `scripts/ui_check/`(헤드리스 크롬)로 찍었다고 README에 있지만 결과 이미지는 폴더에 없음
- 프론트엔드 코드: 실행하면 볼 수 있음. Figma 링크 없음. 사이트용 그래픽은 새로 그려야 함

#### 근거 없거나 문서끼리 안 맞는 부분
- **가격 문서가 두 개:** "Pricing Benchmark"(요금제 이름 Base / Mid / Full, "Prepared for Zubair")와 "Price Benchmark"(판매 이름 Starter / Professional / Full, "Prepared by Azeezur Rahaman (Zubair)"). 금액은 같음. "Price Benchmark"는 Starter를 "가장 취약한 요금제"(10명 최소 + 플랫폼 요금으로 사용자당 US$125, 저가 경쟁사 US$79~89)라고 스스로 지적
- 빌드 보고서의 파일명은 `phase1.zip`~`phase7.zip`이지만 실제 파일은 `logistics-crm_phase1.zip`~`_phase7.zip`
- "All 12 phases complete"와 같은 보고서의 "Still needs the client's accounts or data"(운송사, 통관, MyInvois 제출, 전화, 라이선스 데이터)가 함께 있음. "complete"는 코드 기준
- "AI-complete", "Maximum AI" 표현과 달리 기본 AI는 오프라인 규칙 엔진
- 성과 목표(70%, 60%, 80% 등)와 3년 비용 절감률은 모델 계산·목표치. 실측 0
- 가격 문서가 "Defence CRM Pricing Benchmark (7 December 2026)"와 같은 환율·규칙을 쓴다고 적음. 같은 날 같은 방식으로 만든 문서 묶음으로 보임(2-11 defence와 연결)
- 화면 44개 주장은 직접 세지 않음

#### 이름
- "Logistics CRM": 일반 명칭. 제품 이름이 따로 없고, 화이트라벨 전제
- 다른 12/08 CRM(BuildPulse, CarePulse, EduPulse 등 "~Pulse")과 이름 체계가 다름. 허브 AI CRM 에디션 목록에 넣으려면 에디션 이름 정리 필요(예: "AI CRM for Logistics")

#### 브랜딩
- 로고 없음. 앱 아이콘만(진남색 + 금색 L)
- 컬러·글꼴 방향은 README 문장뿐(harbour-ink, paper, Public Sans, Barlow Semi Condensed)

#### 업종
- 물류: 포워딩, 운송, 3PL, 창고, 통관. 허브 8개 산업 중 딱 맞는 곳 없음
- 12/08 결정에 따라 새 산업은 만들지 않음 → **Sales and Marketing의 AI CRM 에디션**, 교차 노출 없음(인수인계 문서 제안)

#### 겹침
- **다른 12/08 CRM 11개와 공통 뼈대:** 기능 스위치, 자율 수준(A1~A3), 승인 대기열, AI 예산 상한, 규칙 기반 대체, 테넌트 격리, 에이전트 구성(Lead Generation, Email, WhatsApp, Negotiation, Voice 5개가 BuildPulse 외 여러 CRM과 같은 이름). 업종만 다른 같은 설계 패턴
- **defence(2-11 예정):** 가격 문서가 Defence CRM Pricing Benchmark와 같은 환율·규칙을 씀. 같은 날 만든 문서 묶음
- BlueGen: 리드 생성·명단 정리·승인 후 발송이 AG-01 Lead Generation과 겹침
- Crew OS: AI 에이전트 + 승인 + 자율 수준 구조가 같음
- Watchdog: 에이전트 승인·감사·정지 개념이 겹침(Logistics는 자체 내장)
- HR Module: 기사 근무·면허 만료 알림이 일부 겹침
- Picker: 이름상 창고 피킹(picking)과 혼동될 수 있지만 Picker는 여러 도매업체 상품을 찾아 주문하는 소비자용 앱(기능 겹침 없음)
- Pulse(우리 제품): 이름 충돌 없음. 기능 겹침 적음(SNS 콘텐츠 기능 없음)

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing의 AI CRM 에디션. 교차 노출 없음(허브에 물류 산업 없음)
##### Tool row
- name: Logistics CRM (에디션 이름 확정 전)
- short-name chip: Logistics
- summary: A CRM and operations system for forwarders, carriers and 3PLs.
- desc: Logistics CRM brings quotes, bookings, tracking, dispatch, documents and billing into one system, with AI that reads documents and drafts replies while your team approves anything that commits price or liability.
- highlights
  - [Quote to invoice, "Quotes, bookings, documents and invoices in one record for each shipment.", package]
  - [Reads what arrives, "Emails and documents become draft bookings and fields for your team to check.", file-text]
  - [Works offline, "Drivers and warehouse staff keep working with no signal and sync later.", truck]

##### Tool page
- hero desc: Logistics teams re-key the same data across sales tools, transport systems and shared inboxes. Logistics CRM keeps each shipment in one record, from the first quote to the last invoice. AI prepares bookings and replies, and people approve anything that commits price, liability or customs status.
- 섹션 4개
  1. One record per shipment · "Quotes, bookings, tracking, documents and billing stay together." · 시각: 선적 상세 서랍(상태 타임라인)
  2. AI that prepares, people that commit · "Draft bookings and replies wait for approval outside the limits you set." · 시각: 승인 대기 카드 + 한도 배지
  3. Field app that works offline · "Proof of delivery reaches billing when the driver reconnects." · 시각: 휴대폰 화면 + 동기화 표시
  4. Each company kept separate · "Data, settings and AI budgets are separate for every company and client." · 시각: 테넌트 목록 + 예산 막대
- FAQ
  - Q: Does it file customs declarations? A: It prepares declarations for a licensed agent to submit through an approved gateway.
  - Q: Which markets is it for? A: It is designed for Malaysia first, with other Southeast Asian markets planned.
  - Q: How can I try it? A: Request a demo and the Formee team will walk you through it.
- 쓰면 안 되는 주장: "AI-complete"를 실제 AI 동작처럼, 성과 목표(70%, 60%, 80%, +5%p)를 실적처럼, "39~55% cheaper than CargoWise"(모델 계산), 운송사·uCustoms·MyInvois 연동이 연결된 것처럼, "ISO 27001 / SOC 2"(목표일 뿐), "44 screens"를 기능 수 홍보로, 음성 에이전트가 전화를 받는 것처럼(전화 공급자 없음)
- 필요 아이콘(lucide): package, file-text, truck, shield-check, building-2

#### CEO에게 확인할 것
- 제품 이름: "Logistics CRM" 그대로인지, 다른 CRM처럼 "~Pulse" 이름을 붙일지, 화이트라벨 전용인지
- 가격: 문서·코드의 사용자당 US$95 / 150 / 220 + 플랫폼 요금(최소 약 US$1,250/월)과 12/07 출시 임시가 US$49 / 99 / 199 중 무엇을 허브에 쓸지
- 시장: 말레이시아 먼저가 확정인지. 허브(호주 중심 제품 다수)에서 어떻게 표기할지
- 파일럿: 포워더 2곳 파일럿 후보가 있는지
- 연동: uCustoms, MyInvois 실제 제출, 운송사·텔레매틱스, 전화 공급자 계획
- Defence CRM과 같은 시기·방식으로 만든 문서인지(같은 환율 근거)

#### 가장 큰 리스크
- 코드에 가격까지 들어 있고 화면·오프라인 앱·운영 문서가 갖춰져 출시 직전 제품처럼 보이지만, AI는 기본 오프라인이고 통관·운송사·전화 연동은 하나도 연결되지 않았으며 MyInvois도 테스트 서버뿐. 문서 가격(최소 월 약 US$1,250)이 허브 출시 임시가(US$49~199)와 수십 배 차이 나 허브 가격 표기와 충돌할 위험

### 2-21. Lumina (Kids Build)


#### 읽은 파일
- (12/04) 새 폴더 `Kids Build-scei.admin’s iMac (2)`: 이 폴더와 같은 파일의 동기화 사본. 파일 25개 동일, 코드 zip 9개와 PDF 8개 md5 일치, docx·pptx 8개는 본문이 같고 SharePoint 메타데이터(customXml)만 다름. Spec Note v7 없음. 이 섹션은 고칠 것 없음
- `Lumina (Kids Build) - Spec Note v6 (23 Nov 2026).docx` (전체, 53줄: 음성 통화 받아쓰기)
- `Lumina_01_Benchmark_Report_Kids_AI_Learning_Apps.pdf` (요약, §5 갭, §6 기회/가격, §7.2 AI 제공사 미성년자 약관 위주로 읽음, 20쪽)
- `Lumina_02_Cloud_Architecture_Design.pdf` (§0-8, §15, §17, §21-22 읽음, 29쪽)
- `Lumina_03_Pitch_Deck.pdf` (전체). pptx는 압축만 풀고 PDF와 같은 덱으로 간주 (내용 대조 생략)
- Code: `lumina-phase8-final.zip` 전체 추출 (242 파일). phase1..8 은 `unzip -l` 만 (누적 구조, phase1 54파일 → phase8 약 240파일)
- Archive/ (ls만): `03_Sprout_to_Scholar_Pitch_Deck.pdf/.pptx`, `01/02_Kids_AI_Learning...` (DRAFT 포함), Spec Note v1~v5 (v1 이름은 "Kids Build", v2 부터 "Lumina")
  - 즉 예전 이름: **Sprout to Scholar** (덱 제목) → 현재 **Lumina**. 연령 모드 이름 Sprout/Scholar 에 흔적이 남음
- 못 읽은 것 없음. 코드는 실행 안 함 (테스트 통과 여부 미확인)

#### 무엇인지 / 누구를 위한 것인지
- 아이용 AI 학습 앱. 한 프로필로 Prep(초등 입학 전후)부터 Year 12(고3)까지, 전 과목 + 언어 + 체육(PE)을 AI 튜터 "버디"와 함께 배운다는 비전
- CEO 비전 문구: "the best kid-friendly AI learning app in the world, with every feature and no real competitor" (Spec v6)
- 구매자: 부모(가족 플랜), 학생 개인, 교사 개인, 학교(교사 수 기준). 사용자: 아이 4~18세 (코드는 3~18세)
- 회사: Formee Pty Ltd (호주). 문서는 "Prepared for Azeezur Rahaman (Zubair), Director, SCEI / Formee Holdings"
- 용어
  - Socratic tutoring: 답을 바로 주지 않고 질문·힌트로 스스로 풀게 유도하는 방식 (Khanmigo 방식)
  - VPC (Verifiable Parental Consent): 부모임을 검증한 동의 (COPPA 요구)
  - Parent gate: 아이가 못 넘어가게 어른용 문제로 막는 화면
  - Curriculum alignment: 각 나라 교육과정 성취기준에 콘텐츠·답변을 맞추는 것

#### 핵심 특징 / 주요 기능
문서상 기능 (계획)
- 연령별 4개 UI 모드 (한 앱): Sprout 4-6 · Explorer 7-9 · Navigator 10-13 · Scholar 14-18 (Pitch, Arch §1.1)
- Socratic AI 튜터 (힌트 먼저, 2번 시도 후 풀이), 숙제 사진 → 힌트
- Language Speaking Studio: 말레이어(BM), 산스크리트, 타밀, 중국어 성조, 일본어, 한국어, 프랑스어 발음 피드백
- PE & Movement Coach: 기기 내 동작 피드백
- 부모 대시보드: 과목별 시간, 대화 기록 전체 열람, 안전 알림, 시간 제한, 주간 이메일
- 교사/학교 도구, 10개 교육과정 정렬, 무료 오픈 라이브러리 읽기, 10개국 동시 출시, 앱 언어 4개 (en, 简体中文, 日本語, 한국어)
- 로드맵 (Pitch): Phase 1 Pilot (SCEI 협력 학교, Prep-Y6 수학·영어·BM) → 2 Grow → 3 Scale (Scholar, PE, 오프라인) → 4 Expand (10개국, China cell). 시점 미정

코드 Phase 1~8 = **빌드 단계** (제품 모듈 아님, 누적 zip). README 기준
- P1 백엔드 기초 (FastAPI): 시장/교육과정/연령대/플랜 카탈로그, AI 라우터
- P2 아이용 인터페이스 (React + TS PWA)
- P3 계정·가족·학교·동의 (아이는 계정 없음, 클래스 코드 + 그림 3개 로그인)
- P4 결제 (Stripe·PayPal·Alipay 어댑터, 시뮬레이션) + 결제를 성인 확인으로 사용
- P5 AI 튜터 "Ask Lumi" (안전 필터, 헬프라인, 부모 알림)
- P6 라이브러리 (CC BY/퍼블릭 도메인 책 리더, Read to me)
- P7 교사 도구 (과제, 학급 진도, 보고서 공유 링크)
- P8 하드닝·배포 코드 (Azure Bicep, Alibaba Terraform, 보존 정책)

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (suggested: Pitch Deck, Benchmark)
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 자체 요금제, 연 단위 결제만, 결제 즉시(무료 체험 없음)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Lumina for Kids** | Family | - | - | $129 | - | Up to 5 children. Yearly only, paid today, no trial |
| | Student (one child) | - | - | $59 | | |
| | Teacher | - | - | Free | | |
| | Teacher Pro | - | - | $79 | | |
| | School | - | - | $2,990 | | 10 teachers. Larger plans on request |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **있음 (suggested).** Pitch Deck p.16, Benchmark §6.3: 학생 US$59/년, 가족 US$129/년, 교사 Pro US$79/년, 학교 US$2,990~ (아래). 코드에는 가격 없음 ("No prices are built in")
- 가격 (Pitch p.16, Benchmark §6.3, 모두 "suggested estimates", USD, 연간 결제)
  - Student US$59/child/year
  - Parent/Family US$129/year (최대 5명)
  - Teacher: Basic 무료, Pro US$79/year
  - School: 10명 US$2,990 · 20명 US$5,690 · 30명 US$8,190 · 40명 US$10,490 (교사당 학생 약 30명 가정, 학생당 US$9.97~8.74)
  - Spec v6: "Pricing for each tier is still to be set". 코드: "No prices are built in", 가격표 없으면 checkout 409
- AI 비용: 활성 아이 1명당 월 약 US$0.20 (라우팅), 최상위 모델만 쓰면 US$1.08, "5× lower" (모두 추정, Benchmark §8)
- 인프라 총비용 추정: 1k MAU 월 약 US$720 ($0.72/MAU) → 100k MAU 약 US$28,750 ($0.29/MAU) (Arch §15, AWS 기준 추정)
- 경쟁 비교: Khanmigo, Duolingo, Photomath, Prodigy, Lingokids, Speak, Pandai, GoNoodle 대비 "every feature" 표. 덱 각주에 "LUMINA column is planned scope, not a shipped product"
- 갭 주장: "Duolingo has no Malay, Sanskrit or Tamil course (checked 23 Nov 2026)", Khanmigo 부모 플랜 미국 주소 필요, Speak/Brainly 13+
- **시장 규모(TAM/SAM, 억 달러 등) 주장 없음** (grep 결과 0건). 사용자 수, 고객 결과 수치도 없음
- 대시보드 목업 숫자 (42 min Maths 등)는 "sample data only"

#### 규정/컴플라이언스 주장
- Pitch "Built for the law": COPPA · PIPEDA · UK Children's Code · APPs · NZ Privacy Act · APPI · PIPA · PIPL · PDPA · DPDP. 그리고 "kidSAFE / COPPA-minded design" (인증 아님, "minded")
- Arch §8, §17: COPPA(개정 Rule, 2026-04-22 준수일), GDPR Art.8 (GDPR-K, 동의 연령 13~16), UK Age Appropriate Design Code (15 standards, UK 동의연령 13), 호주 Privacy Act APPs + Children's Online Privacy Code ("not yet registered as of 22 Nov 2026, registration due by 10 Dec 2026"), 말레이시아 PDPA (18세 미만 보호자 동의, 72시간 유출 신고), 인도 DPDP (18세 미만 아동, 아동 조항 2027-05-13 시행), 캐나다 Quebec Law 25 (14세 미만), 한국 PIPA (14세 미만), 중국 PIPL + CAC 생성형 AI 등록
- 모든 문서가 검증 안 됐다고 명시: Arch "Nothing here is legal advice; ... must be reviewed by counsel", 코드 policy.py "LEGAL REVIEW REQUIRED: these are engineering defaults", COMPLIANCE.md 전 항목 "to be confirmed", 체크된 항목은 보존 정책 1개뿐
- 인증 (kidSAFE, COPPA Safe Harbor, ISO 등) 취득 사실 없음
- EU는 출시국 아님 (GDPR-K는 "EU cell if launched there")
- AI 안전: 입력/출력 2단 필터, PII 제거, 자해·학대 신호 시 헬프라인 + 보호자 알림, "Lumi is an AI, not a person" 표시. Gemini API 미사용 (18세 미만 금지 약관). 코드 README: "run the live evaluation and red-team testing with child-safety specialists" 미완료, 헬프라인 번호 검증 필요

#### 코드 실제 상태
- 스택: Python FastAPI + SQLAlchemy/Alembic + PostgreSQL/Redis, 웹 React 18 + TS + Vite PWA, 배포 Azure Bicep / Alibaba Terraform, GitHub Actions
- 테스트: README "pytest 236 tests" → `def test_` 198개 + parametrize 8곳 (236 가능성 있음, 미실행). web README "137 unit ... tests", "68 real-browser tests" → it/test 114개, e2e test() 17개 (기기 3종 반복으로 늘어날 수 있음). 통과 여부 미확인
- 진짜 있는 것: 부모/교사 계정, 아이 프로필, 동의 기록 (core, ai_tutor 2종), 데이터 내보내기·삭제, 결제 이벤트 처리, Ask Lumi 채팅 UI, 책 리더, 교사 과제·진도·공유 보고서, 4개 언어 UI, 접근성 테스트
- 시뮬레이션/미완
  - AI: `app/ai/clients.py` "a simulated client for development", 개발 기본값 `LUMINA_AI_MODE=simulated`. 스크린샷 `phase5-ask-lumi.png` 에서 다른 질문에 같은 답 반복 ("Great question! Let's work it out together...")
  - 결제: `app/payments/simulated.py`, README "They still need a run against each provider's sandbox with real credentials before launch"
  - 과목 학습: `web/src/screens/Learn.tsx` 과목 화면이 전부 `learn.soon` = "Lumi is getting this ready. Check back soon!". 레슨·퀴즈·진도 추적 콘텐츠 없음
  - 콘텐츠: Lumina Originals 책 4권 × 4개 언어 (Lumi and the Moon, Rain Song, Five Little Fish, How a Seed Grows) + StoryWeaver/Gutenberg 커넥터. 그림은 "simple picture placeholders"
  - 음성: `web/src/lib/speech.ts` 기기 TTS(읽어주기)만. 음성 입력, 발음 채점, 대화 롤플레이 없음
  - **말레이어·산스크리트·타밀 관련 코드 0건** (덱의 핵심 차별점)
  - PE/동작 코치 없음 (과목 6개: maths, literacy, science, world, languages, arts)
  - Socratic: 프롬프트에 "use questions to help them think" 정도. 힌트 단계·정답 누출 검사·SymPy 검증 없음
  - 실제 모델 배포·실사용자·실제 학교 파일럿 흔적 없음. 도메인은 `lumina.example`, `api.lumina.cn` (소유 확인 필요)
- 판정: **코드 일부 동작** (실제 웹앱 + 백엔드 + 테스트 존재, 단 AI·결제는 시뮬레이션, 학습 콘텐츠 대부분 미구현, 배포 안 됨)

#### 근거 없거나 문서끼리 안 맞는 부분
- 클라우드: Arch = AWS, "10 regional data homes", 나라별 셀 / Pitch "Data stays in-country" vs 코드 COMPLIANCE.md "Children's data for nine markets sits in one region" (Azure Australia East) + 중국만 Alibaba. 덱의 "in-country" 주장과 정면 충돌
- 앱 스택: Arch = Flutter 앱 (iOS/Android/Web) vs 코드 = React PWA ("can be wrapped for the App Store later")
- 연령대: 문서 Sprout 4-6 / Explorer 7-9 / Navigator 10-13 / Scholar 14-18 vs 코드 Sprouts 3-7 (Y0-Y2) / Explorers 8-11 / Navigators 12-14 / **Trailblazers** 15-18. Benchmark 표에는 "Pre-reader friendly (ages 2-6)", "free open-library reading for ages 0-5", Spec는 "Year 0 to Prep"
- 마스코트: 덱 "Pip" (placeholder) vs 코드 "Lumi"
- UI 언어: Arch §1.2 "English, Bahasa Melayu, Hindi, Tamil and Mandarin at launch" vs Arch §22·Spec·Pitch·코드 = en, zh-Hans, ja, ko
- AI 모델: Pitch/Arch = Grok, ChatGPT(gpt-6-luna), Claude, Gemma, Qwen 등 다수 vs 코드 = Claude Haiku/Sonnet + 자체호스팅 Qwen + 중국 Qwen. OpenAI "deferred" (ZDR 승인 필요). Benchmark는 xAI(Grok)가 최소 연령 미공개라 "confirm with xAI sales" 라는데 덱은 아이용 "Deep-thinking AI"에 Grok 표기
- 결제: Spec = Stripe + 중국 Alipay / Pitch = 중국 "Alipay or WeChat Pay through Stripe" / 코드 = Stripe + **PayPal** + Alipay, WeChat Pay 없음
- 보존 기간: Arch 대화 12개월, 음성 opt-in 30일 vs 코드 질문 90일, 학습활동 365일, 음성 기능 없음
- 동의 범위: Arch 6종 (account, ai_tutoring, voice, audio_retention, teacher_share, ai_training) vs 코드 2종 (core, ai_tutor)
- 부모가 학교 학생 리포트 보기: 덱 "Parents see everything" vs 코드 학교 계정은 교사만, 공유 링크로만 전달, 리포트에 질문 내용·알림 미포함
- 교육과정: "Lumina is trained and aligned on" 10개 (Spec) 라지만 코드는 이름 목록 + 프롬프트 한 줄 ("Align explanations ... with the X curriculum"). 성취기준 그래프 없음
- "Engage" 라이브러리: Spec가 예시로 든 EngageNY/Eureka는 코드에서 CC BY-NC-SA라 **제외**
- 출시: "10 countries from day one" (Pitch p.17) vs 로드맵 Phase 4에야 10개국 vs 코드 중국 ICP/CAC 등록 미완
- "No real competitor", "every feature" 는 근거 없는 마케팅 주장. 비교표 Lumina 칸은 계획

#### 사이트 배치안
허브 현재값 유지: Education industry, slug `lumina-for-kids`, summary "AI learning companion for children."

##### Tool row (Education 페이지)
- name: Lumina · chip: Lumina (또는 "Kids")
- summary: AI learning companion for children.
- desc: A safe AI learning buddy that grows with each child, with reading, questions and parent and teacher views in one app.
- highlights
  - [Grows with the child, "Big tiles and read-aloud for little ones, more tools as they get older.", baby]
  - [Parents stay in control, "Consent, AI on or off, and full data export or delete.", shield-check]
  - [Built for classrooms, "Class codes, picture sign-in, tasks and progress for teachers.", school]

##### Tool page
- hero desc: Lumina is an AI learning buddy for children. Little ones tap and listen, older kids read and ask questions, and every grown-up stays in the loop.
- journey = **flow** (부모/학교 시작 → 아이 사용 → 확인)
  1. Grown-up sets up · chips: Sign up, Child profiles
  2. Consent and plan · chips: Consent, Plans
  3. Child learns · chips: Read, Ask Lumi
  4. Teacher assigns · chips: Class tasks
  5. Grown-ups review · chips: Progress, Questions
- 4 features
  1. Age-banded modes · "The screen changes with the child's year, from picture tiles to full keyboard." · checks: Larger tap targets for younger kids / Read-aloud on every page / Same app from early years to Year 12 · visual: 같은 Home 화면을 Sprouts 태블릿 vs Trailblazers 폰으로 나란히 (screenshots phase2-home_sprouts_tablet, phase2-ask_trailblazers_ko)
  2. Ask Lumi · "Children ask questions and get short, age-fit answers from an AI that always says it is an AI." · checks: Personal details removed before any AI call / Safety checks on questions and answers / Parents can read and delete questions · visual: phase5-ask-lumi 채팅 (답 텍스트는 새로 작성)
  3. Library and reader · "Open-licence picture books read page by page, with Read to me." · checks: Books in the app language / Credits shown for every book / Stars for finishing a book · visual: 책장 + 리더 (phase6-bookshelf-tablet)
  4. Teacher and parent views · "Teachers set tasks and see class progress; parents manage consent and data." · checks: Class code and picture sign-in / Tasks and progress table / Share a report by private link · visual: 학급 진도 표 (phase7-class-progress)
- 4 ai cards
  - sparkles · Age-fit answers · Reply length and words match the child's year
  - shield-alert · Two safety checks · Questions and answers are screened before a child sees them
  - lock · Privacy first · Names, emails and phone numbers are stripped before any AI call
  - book-open · Library-grounded · Answers can point to approved books in the library
- 3 extra audience cards
  - Families · "One plan for several children, with each child's settings in one place." · photo: 부모와 아이가 소파에서 태블릿
  - Schools · "Classroom sign-in without emails or passwords for students." · photo: 교실에서 크롬북 쓰는 초등학생
  - Teachers · "Assign a book or a question and see who finished it." · photo: 교사가 태블릿으로 학급 확인
- 5 FAQ
  - Q: What ages is Lumina for? A: It is designed for early years through Year 12, with a simpler mode for the youngest children.
  - Q: Do children need their own account? A: No. A parent or school creates each child profile; children never set a password.
  - Q: Can I turn the AI off? A: Yes. AI questions need a separate parent opt-in and can be withdrawn at any time.
  - Q: What languages does the app use? A: English, Simplified Chinese, Japanese and Korean.
  - Q: Can I delete my child's data? A: Yes. Parents can export or delete a child's data from the grown-ups area.
- 남길 것 / 뺄 주장 (claims to leave out)
  - "world's best", "no real competitor", "every feature", 경쟁사 비교표
  - 모든 가격 (추정치, 미확정)
  - "COPPA / Children's Code / GDPR compliant" 류, 법 이름 나열 배지, kidSAFE
  - "Data stays in-country", "10 regional data homes"
  - Malay, Sanskrit, Tamil 말하기, 발음 별점, PE 코치, 숙제 사진, 시험 코칭 (코드 없음)
  - "Aligned to 10 curricula", "10 countries from day one"
  - AI 비용 5배 절감, 모델 브랜드명 (Claude, Grok, ChatGPT 등)
  - 과목 레슨 (현재 "coming soon")
- 아이콘 추가 필요 없음 (기존 목록으로 충분). 원하면 `mic` (추가 필요) 는 쓰지 말 것 (음성 입력 없음)

#### CEO에게 확인할 것
- 공식 이름 Lumina 확정? ("working name" 표기). 예전 "Sprout to Scholar" 는 폐기?
- 마스코트 Lumi vs Pip, 연령 모드 이름 Scholar vs Trailblazers, 나이 경계 어느 쪽?
- 대상 연령 하한: 3세 (코드), 4세 (덱), 0~2세 (Benchmark/Spec "Year 0")?
- 호스팅: AWS 나라별 셀 (문서) vs Azure 1개 리전 + 중국 Alibaba (코드). 사이트에 데이터 위치 언급 가능한가?
- PayPal 추가는 승인된 결정인가? WeChat Pay는?
- 말레이어/산스크리트/타밀, PE 코치는 언제? 사이트에 "coming" 으로라도 넣을지
- 과목 레슨 콘텐츠 계획 (지금은 책 리더 + Q&A 만)
- 가격 공개 여부 (현재 전부 suggested)
- SCEI 협력 학교 파일럿 실제 일정/학교 있음?
- 법률 검토 (COPPA, UK AADC, 호주 Children's Online Privacy Code) 진행 여부. 결제 = 부모 확인 방식 승인?
- 도메인 `lumina.cn` 등 실제 확보 여부, 상표 검색 ("Lumina"는 흔한 이름)
- Childcare 로보틱스와 영유아 연령대(3~6세)·부모 앱 기능 겹침, 별도 제품 유지?

#### 다른 Formee 제품과 겹침
- Childcare Build (휴머노이드 로봇 + 보육): 3~6세 대상, 부모 리포트, 아동 개인정보 법 동일. Sprouts 모드 콘텐츠·Lumi 버디를 로봇 쪽에서 재사용할 여지, 반대로 메시지 혼동 위험
- LMS / SMS Build (교육): 교사 과제·학급 진도·학교 플랜이 LMS/SMS와 겹침. 학교 판매 시 포지셔닝 정리 필요 (Lumina = 아이용 학습앱, LMS/SMS = 학교 운영)
- SCEI 학교 네트워크를 파일럿 채널로 언급 (Benchmark §5, Pitch 로드맵)

#### 가장 큰 리스크
아동 대상 AI 앱인데 법률 검토·실모델 안전성 평가가 모두 미완이고, 덱이 내세우는 차별점 (in-country 데이터, BM·산스크리트·타밀, PE, 10개 교육과정) 대부분이 코드에 없어 사이트에 쓰면 과장 광고가 됨.

### 2-22. MarketPulse (Sales & Marketing (MarketPulse))

#### 읽은 파일
- 경로: `Others_CRM_261208/Sales & Marketing (MarketPulse)/` (12/08 새로 받은 폴더, 파일 17개. 읽기만 함. 실행, 설치, 빌드, 테스트 안 함)
- `code/`: `marketpulse-phase1~5.zip` 5개
- `docs/`: Concept Design(docx), Benchmarking Summary(docx), Stakeholder Deck(pptx), System Architecture(docx), Administrator's Manual(md·pdf), Pricing & Feature Benchmark(`marketpulse-pricing-benchmark.md`·`.pdf`), Price Benchmarking Guide(md·pdf, 벤치마크 갱신 방법), Client Mockups zip(PNG 10장), benchmark toolkit zip(벤치마크 PDF를 만드는 파이썬 스크립트 6개 + README, 실행 안 함)
- 사본 없음(모든 파일 md5 다름). md와 pdf는 같은 내용의 두 형식
- **zip 관계:** 누적 스냅샷(파일 64 → 75 → 82 → 90 → 108, 지운 파일 0). 최종본 = `marketpulse-phase5.zip`
- 단계(README "Build phases", 모두 Done): 1 플랫폼 기반(테넌시·RLS, 인증, 스위치·요금제, 연락처·딜, 이벤트 훅, AI 게이트웨이) / 2 받은편지함·첫 에이전트(채널 6개, 승인 대기열) / 3 성장 에이전트(시퀀스, 점수, 캠페인·소셜, 견적 GST·SST, 음성) / 4 Complete(매출 예측, 협상 에이전트, 이탈·업셀, 기여 분석) / 5 Enterprise·Azure(전용 DB, BYOK, SSO, Bicep, CI, 웹 화면)
- 정독: phase5 README 전체, `catalog.py`(요금제 가격 상수, 에이전트 16개), `.env.example`, 웹 파일 크기, 테스트(parametrize 펼침 포함), Concept 머리말·목차·2장·5·7장, Pricing Benchmark 7장 전체·8장, Price Benchmarking Guide 요금 표, 목업 10장 목록과 09 직접 확인
- 규모(phase5): 파이썬 86개(앱 70개), 웹 화면 HTML·JS·CSS 약 415줄

#### 무엇인지
- **호주·말레이시아 중소기업용 AI-first 마케팅·영업 CRM.** README 첫 줄: "AI-first, multi-tenant marketing and sales CRM for Australia and Malaysia (Pulse CRM family)"
- 특정 업종이 아니라 **일반 중소기업(마케터 1~3명, 영업팀)** 대상. 다른 12/08 CRM이 업종별(건설, 의료, 교육 등)인 것과 달리 MarketPulse는 업종 없는 "기본형"
- 리드 수집·점수·배정, 통합 받은편지함(이메일, WhatsApp, SMS, Facebook, Instagram, TikTok, LinkedIn, 전화), 파이프라인·시퀀스, **캠페인·SNS 게시 캘린더**, 견적, 매출 예측, 기여 분석, AI 에이전트 16개
- 데모 회사: "Lumen Interiors"(시드니·쿠알라룸푸르, Complete), "Kedai Kopi Rimba Sdn Bhd"(말레이시아, Starter)
- 용어 설명
  - 자율 수준 L0~L3: L0·L1은 승인 대기열에 올림, L2는 실행 후 알림, L3는 실행. 에이전트마다 최대치가 있음(협상 에이전트 최대 L1 = 항상 사람 승인)
  - BYOK: 고객사가 자기 암호화 키를 가져와 쓰는 방식
  - 기여 분석(attribution): 매출이 어느 채널·캠페인에서 왔는지 나누어 보는 분석

#### 누구를 위한 것인지
- 호주·말레이시아의 중소·중견기업. 페르소나: 대표, 마케터(1~3명, Meta·TikTok·LinkedIn·이메일 캠페인), 영업 담당, 이중 언어 팀(WhatsApp·TikTok 중심, 말레이어·중국어)
- 말레이시아 정부 보조금(MSME Digital Grant MADANI, 최대 50%·RM5,000) 활용을 판매 전략에 포함
- 실제 고객 없음

#### 핵심 특징
- 모든 기능을 스위치로(`crm.*`, `mkt.*`, `chan.*`, `soc.*`, `ai.*` 키), 요금제가 켤 수 있는 범위를 정함
- AI 게이트웨이 하나: 권한(스위치) → 정책(개인정보 가림, 버전 관리 프롬프트) → 예산(80% 알림, 100% 정지) → 호출 → 실패 시 오프라인 대체 → 과금
- 오프라인 대체가 영어·말레이어·중국어 규칙·템플릿으로 답함
- 수신거부는 에이전트 수준과 관계없이 항상 적용. WhatsApp 24시간 창 밖은 승인된 템플릿만
- 플랫폼 계정 하나는 한 고객사에만 연결 가능(데이터 섞임 방지)
- 이벤트 훅 3개(`lead.created`, `message.received`, `deal.stage_changed`)를 서명된 웹훅으로 전달

#### 주요 기능
- 에이전트 16개(`catalog.py`): 1 Lead Capture & Enrichment, 2 Lead Scoring & Routing, 3 Personalised Outreach Writer, 4 Meeting Scheduler, 5 Data Hygiene & De-dup, 6 Churn & Upsell Predictor, **7 Campaign Content Generator**, **8 Social Listening & Competitor Tracker**, 9 Analytics Narrator, 10 Onboarding & Customer Success Check-ins, 11 Proposal & Quote Generator, 12 Lead Generation Agent, 13 Email Agent, 14 WhatsApp Agent, 15 Negotiation Agent, 16 Voice Agent
- SNS(Concept 7장): Facebook·Instagram(게시물, 릴스, 스토리 게시·예약, 댓글·DM, 리드 광고, 경쟁사 공개 페이지 모니터링), TikTok(영상·이미지 게시, 댓글, 리드 광고), LinkedIn(Growth부터)
- 영업: 파이프라인, 시퀀스, 전화(통화 분석), 견적(GST·SST), 매출 예측, 협상(사람 승인 필수)
- 마케팅: 이메일, 자동화 여정, 랜딩 페이지, 점수, 기여 분석, ABM
- 관리: 테넌트 격리 화면, 스위치·AI 설정, 전용 DB(silo), BYOK, SSO

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (문서 + 코드: A$249 / 690 / 1,590, RM549 / 1,490 / 3,490)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 통화·단위는 문서 그대로. 출처: `marketpulse-pricing-benchmark` 7장(12/06), 코드 `catalog.py`에도 같은 값

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **MarketPulse** | Starter | A$286 | A$249 | A$2,988 | Monthly +15% | 사용자 3명·연락처 2,500, AI 월 A$40 |
| | Growth | A$793 | A$690 | A$8,280 | | 사용자 10명·연락처 10,000, AI 월 A$140 |
| | Complete | A$1,828 | A$1,590 | A$19,080 | | 사용자 25명·연락처 50,000, AI 월 A$360 |
| | Enterprise | - | - | from A$36,000 | | 견적 |
| | 말레이시아 | - | RM549 / 1,490 / 3,490 | - | | Enterprise RM78,000/년부터 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (`docs/marketpulse-pricing-benchmark.md`·`.pdf` 7장 "Recommended MarketPulse pricing", `MarketPulse-Price-Benchmarking-Guide`, 6 Dec 2026. **코드 `src/marketpulse/catalog.py`에도 같은 금액**: `Plan("starter", "Starter", 249, 549, 3, 2_500, 40, 60)` 등)
  - 호주(GST 별도, 연간 결제 월): **Starter A$249 / Growth A$690 / Complete A$1,590**, **Enterprise 연 A$36,000부터**. 월 결제는 A$286 / 793 / 1,828
  - 말레이시아(SST 별도, 연간 결제 월): **RM549 / RM1,490 / RM3,490**, Enterprise 연 RM78,000부터(환산가보다 22~24% 낮게)
  - 포함: 사용자 3 / 10 / 25명, 연락처 2,500 / 10,000 / 50,000, AI 사용액 월 A$40 / 140 / 360, 음성 AI 60 / 300 / 1,000분
  - 추가: 연락처 5,000명당 A$25, 사용자 A$29 / 35 / 39, 모듈 A$190, 음성 분당 A$0.30~0.35, AI 사용액 A$25 묶음, 안내 온보딩 A$1,500, **BuildPulse와 함께 쓰면 15% 할인("Pulse family bundle")**, 갱신 인상 CPI + 2% 상한
  - **12/07 출시 임시가(CRM 툴 US$49 / 99 / 199)와 비교:** Starter A$249(약 US$170)는 임시가 Scale(US$199)에 가깝고, Growth·Complete는 임시가보다 훨씬 높음. 단위는 둘 다 회사당 월이지만 포함 사용자 수가 다름
- 참고가(판매 가격 아님): 경쟁사 15곳(HubSpot, Salesforce, Dynamics 365, Zoho, Marketo, ActiveCampaign, Pipedrive, Freshworks, Keap, monday, Brevo, Klaviyo, Close, HighLevel, respond.io) 공개 가격
- 숫자 소구점(문서 주장): Growth는 HubSpot Pro 10명보다 약 72%, Dynamics 365보다 77% 저렴(문서 계산), 말레이시아 보조금 적용 시 Starter 첫해 RM3,294. 목업 속 숫자("AI allowance 62% used", 댓글 38% 증가 등)는 가상 데이터

#### 규정/컴플라이언스 주장
- 문서 13장 "Trust, privacy and compliance" 표: 호주 Privacy Act 1988(APP), Spam Act 2003, Do Not Call Register Act 2006(음성·리드 전화 대조), 말레이시아 PDPA 2010(2024 개정), Meta·TikTok·LinkedIn 플랫폼 약관, AI 투명성(음성 에이전트가 AI라고 밝힘). 문서 스스로 "Legal wording needs review by counsel in both countries before launch". 인증 주장 없음
- 데이터 위치: Azure Australia East 기본(목업 "Complete plan · Australia East")
- 협상 에이전트는 처음엔 감독 모드만, 자율 모드는 Enterprise에서 서면 할인 정책이 있을 때만(가격 문서 8장)
- 소셜 API(TikTok, Meta, LinkedIn) 접근 규칙 변경 위험을 문서 스스로 위험 항목으로 적음

#### 코드 실제 상태
- 스택: Python 3.12, FastAPI, PostgreSQL 16 RLS(ENABLE + FORCE), Redis, Alembic, 작업자(outbox), Docker Compose, Azure Container Apps·PostgreSQL Flexible Server·Key Vault·Service Bus(Bicep), CI. 웹 화면은 HTML 1 + JS 1 + CSS 1(약 415줄)의 단일 페이지 클라이언트(`/app/`)
- **테스트(직접 셈):** 테스트 함수 phase1 40 → 57 → 72 → 78 → phase5 84, parametrize 1곳 펼치면 **phase5 수집 85.** README·문서에 테스트 개수 주장 없음(비교 대상 없음). 실행 안 함
- **AI:** 기본 공급자 Azure OpenAI / Azure AI Foundry. 자격 증명이 없거나 오류·상한 도달 시 오프라인 대체(규칙·템플릿). 실제 호출 기록 없음
- **채널:** `MP_CHANNELS_MODE=sandbox`(기본, 발송 기록만). `live`면 Meta Graph API(Facebook, Instagram, WhatsApp), Microsoft Graph(이메일) 호출. TikTok·LinkedIn은 "relay shape"(중계 형식만)
- 인증: 개발용 토큰(`MP_AUTH_MODE=dev`) 기본, SSO 설정 코드
- 배포·고객: 0
- **판정: 코드 일부 동작** (5단계 모두 "Done", 테넌트 격리·스위치·에이전트 런타임·승인 대기열 실제 로직, 테스트 85. 그러나 채널 기본 sandbox, AI 기본 오프라인 대체, TikTok·LinkedIn 중계 형식만, 웹 화면 약 415줄로 목업 10장보다 훨씬 작음, 배포·고객 0)

#### 디자인 시각 자료
- **클라이언트 목업 PNG 10장** (`docs/MarketPulse_Client_Mockups.zip`, 2880px 폭): 01 홈 대시보드, 02 통합 받은편지함, 03 파이프라인, 04 승인·협상, 05 에이전트 허브, 06 매출 예측, 07 관리자 스위치·AI, 08 관리자 테넌트 격리, 09 캠페인·소셜 캘린더, 10 음성 에이전트 통화
  - 직접 본 것(09 Campaign · Summer showroom): 진보라 사이드바, 흰 본문, 로고 "MarketPulse"(Market 흰색 + Pulse 분홍), 상단 "AI online", "AI allowance 62% used". 월~일 7칸 콘텐츠 캘린더(FB·LinkedIn·IG·TikTok 게시물 카드, Published / Approved / Draft / Scheduled 상태), TikTok 초안 상세(Hook 0~2초, Script, 말레이어·영어 캡션, 브랜드 검사 칩: tone, no banned claims, price from price book, "Approve and schedule", Regenerate, Edit), Social Listening 주간 요약
  - **우리 Pulse 화면과 구성이 매우 비슷함**(콘텐츠 캘린더, 릴스 대본·캡션 초안, 브랜드 검사, 승인 후 예약 게시)
- 실제 웹 코드는 단일 HTML·JS(약 415줄). 목업 10장 수준의 화면은 아님
- 로고 파일·Figma 링크 없음. 목업 속 워드마크만

#### 근거 없거나 문서끼리 안 맞는 부분
- **이름과 기능이 우리 Pulse와 정면으로 겹침:** "MarketPulse (Pulse CRM family)", 분홍 "Pulse" 워드마크, SNS 게시·캘린더·콘텐츠 생성 에이전트. 문서 어디에도 Formee의 실제 운영 제품 Pulse(AI 소셜미디어)와의 관계 설명이 없음
- Concept "It contains no code, and the build decisions it records still need owner sign-off"와 같은 폴더에 phase1~5 "Done" 코드가 있음
- 목업은 완성된 SaaS 화면 10장인데 실제 웹 클라이언트는 약 415줄
- 가격 문서가 말레이시아 할인율과 모듈 가격(A$190)을 "BuildPulse benchmark를 따름"이라고 씀. 12/08 BuildPulse 가격 문서(A$190 모듈, CPI + 2%)와 같은 틀
- 경쟁사 Marketo 가격은 제3자 추정이라고 문서 스스로 밝힘. 기능 비교표의 빈칸은 "research gaps, not product gaps"라고 경고
- TikTok·LinkedIn 연동은 Concept에서 게시·DM까지 약속하지만 코드는 중계 형식만

#### 이름
- "MarketPulse". 다른 12/08 CRM과 같은 "~Pulse" 이름, 스스로 "Pulse CRM family"
- **우리 Pulse와 가장 크게 겹치는 이름.** 업종 이름이 붙은 다른 "~Pulse"와 달리 "Market"(마케팅)이라 Pulse의 마케팅 버전으로 읽힘

#### 브랜딩
- 목업 기준: 진보라(indigo) 사이드바, 분홍 "Pulse" 강조, 보라 버튼. 로고 파일 없음
- 분홍·보라 계열이 RetailPulse 1.0 로고(분홍→보라)와 비슷하고, 우리 Pulse 브랜드 색과 혼동될 수 있음

#### 업종
- 업종 무관 일반 중소기업 마케팅·영업. 허브 **Sales and Marketing**에 그대로 해당
- 12/08 결정: Sales and Marketing의 AI CRM 에디션. 인수인계 문서 지적대로 "MarketPulse 자체가 Sales and Marketing 제품"이라 에디션 중 기본형 위치

#### 겹침
- **Pulse (우리 제품, AI 소셜미디어, 5장 기록 표 18행): 가장 큰 겹침.**
  - 이름: "~Pulse" + "Pulse CRM family"
  - 기능: Campaign Content Generator(에이전트 7)가 FB·IG·TikTok·LinkedIn 게시물·릴스 대본·캡션을 만들고, 캘린더에서 승인 후 예약 게시. Pulse의 핵심(브랜드에 맞는 SNS 콘텐츠 생성과 게시)과 같은 일
  - 차이: MarketPulse는 CRM(리드, 파이프라인, 받은편지함, 영업)이 중심이고 콘텐츠는 그 일부. Pulse는 이미지·캐러셀·영상 생성 자체가 중심. MarketPulse 코드에는 이미지·영상 생성 기능이 보이지 않음(텍스트 초안과 게시 일정)
- **BlueGen (5장 기록 표 5행):** 리드 명단 정리·점수·배정·승인 후 발송이 에이전트 1·2·5·12와 겹침
- **SoloPilot (5장 기록 표 30행):** 1인 사업자용 콘텐츠·리드 응답·예약·견적. MarketPulse는 팀(3~25명) 대상이지만 기능 묶음(콘텐츠, 리드, 미팅 예약, 견적)이 거의 같음
- **BuildPulse (2-5):** 가격 틀 공유, "Pulse family bundle" 15% 할인 대상
- **다른 12/08 CRM 전부:** 받은편지함, Email·WhatsApp·Negotiation·Voice·Lead Generation 에이전트, 스위치, 승인 대기열이 같은 뼈대. MarketPulse가 이 공통 뼈대의 업종 없는 판으로 보임
- Crew OS, Watchdog: AI 에이전트 + 승인 + 감사 개념

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing의 AI CRM 에디션(업종 없는 기본형). **Pulse와의 관계를 정하기 전에는 공개 보류 권장**(이름·기능 겹침)
##### Tool row
- name: MarketPulse (Pulse와 관계 확정 전)
- short-name chip: MarketPulse
- summary: A marketing and sales CRM with AI agents for small teams.
- desc: MarketPulse brings leads, conversations, deals and campaigns into one workspace for teams in Australia and Malaysia. AI agents capture and score leads, draft replies and quotes, and wait for approval before anything sensitive goes out.
- highlights
  - [One inbox, "Email, WhatsApp, SMS and social messages in one place.", inbox]
  - [Leads that move, "Leads are captured, scored and routed to the right person.", target]
  - [Approval first, "Negotiation and publishing always wait for a person.", shield-check]

##### Tool page
- hero desc: Small teams lose leads between social messages, email and spreadsheets. MarketPulse keeps every lead, conversation and deal in one workspace, with AI agents that do the follow-up and a person who approves anything that matters.
- journey: Capture → Score and route → Follow up → Quote → Close
- 섹션 4개
  1. Every message in one inbox · "Email, WhatsApp, SMS, Facebook, Instagram, TikTok and LinkedIn." · 시각: 받은편지함 3단 화면
  2. Pipeline and forecast · "Deals, sequences and a revenue forecast for the quarter." · 시각: 파이프라인 + 예측 그래프
  3. Agents you control · "Each agent has a limit, and some always need approval." · 시각: 에이전트 허브 카드
  4. Built for Australia and Malaysia · "GST and SST quotes, English, Malay and Chinese." · 시각: 견적 카드
- 콘텐츠·SNS 캘린더 기능은 Pulse와 겹치므로 툴 페이지 주요 섹션에서 빼거나 "works with Pulse"로 연결하는 방안을 CEO 확인 후 결정
- FAQ
  - Q: Does it post to social media on its own? A: No. Drafts wait for approval before they are scheduled.
  - Q: Which countries is it for? A: Australia and Malaysia, with GST and SST support.
  - Q: How can I try MarketPulse? A: Request a demo and the Formee team will walk you through it.
- 쓰면 안 되는 주장: "72% cheaper than HubSpot" 등 문서 계산 비교, 목업 숫자를 실적처럼, TikTok·LinkedIn 메시징이 연결된 것처럼, "16 AI agents"를 모두 사용 가능한 것처럼, 말레이시아 보조금을 확정 혜택처럼
- 필요 아이콘(lucide): inbox, target, shield-check, line-chart, megaphone

#### CEO에게 확인할 것
- **Pulse와의 관계:** MarketPulse가 우리 Pulse(AI 소셜미디어)의 CRM판인지, 별개 제품인지. 콘텐츠 생성·게시 기능을 MarketPulse에 둘지, Pulse에 맡기고 연동할지
- 이름: "MarketPulse"를 그대로 공개할지(Pulse와 혼동)
- 가격: 문서·코드의 A$249 / 690 / 1,590(RM549 / 1,490 / 3,490)과 12/07 출시 임시가 US$49 / 99 / 199 중 무엇을 쓸지
- SoloPilot과의 구분(1인 vs 팀)
- 말레이시아 MDEC 디지털화 파트너 등록 계획

#### 가장 큰 리스크
- 이름("Pulse CRM family"), 색, SNS 콘텐츠 캘린더·생성 에이전트까지 운영 중인 우리 Pulse와 겹쳐, 허브에 올리면 고객이 Pulse와 MarketPulse를 같은 제품이나 대체 제품으로 읽을 위험이 가장 큼. 목업은 완성 SaaS처럼 보이지만 실제 웹 화면은 작고 채널은 기본 sandbox

### 2-23. Marking & Grading Tool (LMS Build 안의 채점 기능)

**출처: LMS Build 안의 채점 기능 (별도 제품 폴더 없음)**. `Others/` 아래에 Marking & Grading 전용 폴더, 문서, 가격표, 피치 덱이 없음. 아래 내용은 전부 LMS Build의 Part 3 (제출, 채점, 성적 공개)와 Part 6 (Feedback Explainer)에서 채점에 해당하는 부분만 떼어 읽은 것.

#### 읽은 파일
- 소스: `Others/LMS Build/lms_part6.zip` (누적 최종본, 2-19 LMS 참고)을 `scratchpad/sum/unzip_lms6/`에 풀어서 읽기만 함. 실행, 설치, 빌드, 테스트 안 함.
- 문서: README.md, README_PART3.md (전체), README_PART6.md (grep), docs/DECISIONS.md (채점 관련 D-31, D-33, D-44, D-50, D-57, D-63, D-97, D-99, "Not verified" 줄)
- 백엔드 정독: backend/app/marking/service.py (362줄), marking/jobs.py (88줄), results/service.py (앞부분), ai/catalogue.py (grade_draft, feedback_explainer, integrity_analysis, appeal_case_file, special_consideration_summary 프롬프트), ai/schemas/grade_draft.json, config.py (AI_GRADER_* 기본값), ai/quality.py (앞부분)
- 테스트: tests/test_marking.py (13개), tests/test_part3_acceptance.py (10개), frontend/staff-lms/e2e/marking.spec.ts (4개), tests/fakes.py (FakeLiteLLM 확인)
- 프론트: staff 채점 큐 `lms/units/[id]/assessments/[aid]/marking/page.tsx` (146줄), 학생 `grades/detail/page.tsx` (28줄)
- 허브 사이트: `Formee hub (Yejin)/data.js` grading 항목 (2041~2075줄), hub.js 17줄, pages.js `NOTIFY`, scenes.js `edGrade`
- 못 읽은 것: LMS 원본 스펙 "SCEI-HE LMS Design Report v1" (폴더에 없음, 코드가 Section 6.6, 9.6, 19.6.6 등 번호로만 인용)

#### 무엇인지
- 고등교육 과제를 **루브릭 기준(criterion)별로 AI가 점수와 피드백 초안을 쓰고, 채점자(marker)가 기준마다 수락/수정/거절한 뒤, 과목 코디네이터가 성적을 공개**하는 채점 보조 흐름.
- 독립 앱이 아님. LMS의 과제(assessment), 제출(submission), 루브릭, 채점 가이드(assessor guide), 학업 진실성(integrity), 성적 공개, SMS 성적 전송에 그대로 붙어 있음.
- 흐름: 마감 → AI Grader가 최신 제출물마다 2번 채점 (seed 1, 2) → 기준별 점수는 두 번의 평균을 0.5점 단위 반올림 → 우선순위 1/2로 분류 → 채점자 검토 큐 → 코디네이터 공개 → 학생 알림 + Feedback Explainer 열림 → 과목 최종 성적을 SMS로 1건 이벤트 전송.
- 용어
  - Assessor guide: 채점자용 채점 기준 설명서. AI 채점 때 저장소에서 읽고 체크섬 확인 (깨지면 AI 채점 중단).
  - HD/D/C/P/F: 호주 대학 성적 등급 (85/75/65/50 경계).
  - Priority 1: 사람이 하나씩 봐야 하는 건. 일괄 수락 불가.
  - H2: "사람 필수" 게이트 중 성적 공개. 서비스 토큰이나 시스템은 403 human_required.

#### 누구를 위한 것인지
- 코드 기준 사용자: 채점자 (튜터, 교수: `lms_marking:update`), 과목 코디네이터 (공개: `lms_marking:approve`), 레지스트라 (이의신청 결정, 코디네이터나 채점자는 불가), 학생 (공개 후 점수, 피드백, Feedback Explainer).
- 대상 기관: 호주 고등교육기관 (코드 기관명 SCEI-HE 하드코딩, HD/D/C/P/F, AQF 7). 초중고(K-12) 학교용 등급 체계나 화면은 없음.
- 구매자: 문서 없음. LMS를 사는 기관이 곧 사용자.

#### 핵심 특징
- AI 초안은 "시작점일 뿐 최종 성적 아님" (프롬프트 원문: "never a final grade", "Do not inflate marks")
- 2회 채점 + 불확실하면 사람 우선 검토: 신뢰도 < 0.80, 두 번 채점 차이 > 총점의 10%, 등급 경계 ±2점 이내, 열린 표절/진실성 플래그 중 하나라도 있으면 priority 1
- 기준별 수락/수정/거절, 모든 변경 전후값 감사 로그
- 성적 공개는 코디네이터만, 사람만 (H2). 열린 진실성 플래그가 있는 학생은 공개 보류
- 공개 후 점수 변경은 이의신청(appeal)으로만

#### 주요 기능
- AI Grader (`grade_draft`): 과제 지시문, 루브릭 (기준별 HD~F 설명), assessor guide (최대 6만 자), 제출 파일 텍스트 (최대 10만 자), AI 사용 신고서, 지각 분을 함께 보냄. 출력 JSON: 기준별 점수 + 2~4문장 피드백, 전체 코멘트, 신뢰도 0~1
- 실행 시점: 과제 마감 시 매분 도는 `close_assessments` 잡이 자동 큐잉, 또는 버튼으로 수동 실행. 채점자가 먼저 점수를 넣었으면 AI 결과는 버림
- 채점자 검토 큐: 우선순위 → 제출 시간 순 정렬. 기준별 점수 입력칸 (0.5 단위), 피드백 편집, Accept / Save edit / Reject. priority 2만 일괄 수락
- 수동 채점: AI 초안이 없거나 거절됐거나, AI가 읽을 수 없는 파일이면 채점자가 직접 입력
- 성적 공개: 과제 단위 공개 → 학생 알림 "Feedback released". 과목 성적 = 공개된 과제 (점수/총점 × 가중치) 합, 등급 라벨, SMS에 `results.released` 1건 전송, SMS가 수락/거절 응답
- 리마인더: 검토 큐가 48시간 넘게 쌓이면 코디네이터에게 알림
- 관련 흐름 (같은 Part 3): 표절 점수 플래그 (기본 임계 25, 실제 공급자 없음), AI 진실성 분석 (권고만), 특별고려 (AI는 요약만, 결정 안 함), 이의신청 (AI 케이스 파일, 결과 권고 안 함)
- Feedback Explainer (Part 6 학생 도구): 공개된 점수에서만 동작. 채점자 피드백을 쉬운 영어로 풀고 다음 단계 3~4개. "Do not inflate or second-guess the mark"
- 월간 AI 품질 샘플 (`ai_quality_sample`, 매월 1일): AI 초안 총점 vs 공개 점수가 총점 10% 안이면 일치로 세고, 국내/유학생 코호트별 CSV. DECISIONS D-99 스스로 "not a statistical audit"

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 공통 요금제 Basic / Standard / Premium(12/07 출시 임시가), 연간 20% 할인, 14일 무료 체험, Education bundle(25% 할인)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Marking & Grading Tool** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **Education bundle (이 제품 포함)** | Basic | $87 (was $116) | $69 (was $92) | $828 | Save 20% | 4 tools, 25% off |
|  | Standard | $237 (was $316) | $189 (was $252) | $2,268 |  |  |
|  | Premium | $597 (was $796) | $477 (was $636) | $5,724 |  |  |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **없음.** 전용 폴더가 없어 LMS Build 기준. 판매 가격 없음 (AI 월 예산 "grader 1500 AUD/month" 제안은 DECISIONS가 스스로 근거 없다고 적음)
- 가격: **없음**. data.js grading 항목에도 `prices` 필드 없음 (공용 PRICING 티어로 떨어짐). 유일한 금액은 LMS AI 월 예산 제안 "grader 1500 AUD/month"인데 DECISIONS에 "not in any source"라고 스스로 적음.
- 숫자 (전부 설정 기본값, 성과 아님): 2회 채점, 0.5점 반올림, 신뢰도 0.80, 불일치 10%, 경계 ±2점, 등급 경계 85/75/65/50, 제출 파일 최대 10개, 검토 대기 48시간 알림, 품질 샘플 월 200건
- 속도, 정확도, 채점 시간 절감, 교사-AI 일치율 같은 성과 수치: **0건**
- 사실 기반 소구점: 기준별 초안, 불확실한 건은 사람 우선, 일괄 수락 차단, 사람만 공개, 모든 수정 기록, 학생 데이터 가명화 + 승인된 호주 리전 경로 없으면 AI 채점 자체가 막힘 (DECISIONS Q5: "student-data tasks are blocked")

#### 규정/컴플라이언스 주장
- 채점 부분에 규정 준수 주장 없음. TEQSA/HESF는 LMS의 컴플라이언스 모듈 쪽 이야기 (2-19 참고).
- AI 사용 신고서가 과제의 AI 정책과 맞지 않으면 400 `declaration_required` 또는 진실성 플래그. 학업 진실성 정책 지원 기능이지 인증 아님.
- 정책 문구는 "[DRAFT - SCEI-HE policy text to be supplied (Q8)]" 플레이스홀더.
- 표절 검사: Turnitin 등 계약 없음 (G7). `none` (기본, 배지 숨김) / `mock` (테스트, 운영에서 거부) 어댑터만.

#### 코드 실제 상태
- 채점 로직은 **실제 코드**: marking/service.py에 2회 채점, 라우팅 규칙, 0.5점 반올림, 수락/수정/거절 상태 전이, 일괄 수락 차단, 수동 채점, H2 공개, 진실성 보류가 다 구현됨. results/service.py에 과목 성적 계산과 SMS 전송.
- 테스트: backend test_marking.py 13개 + test_part3_acceptance.py 10개 (그중 채점 직접 관련: 4번 마감 시 AI 초안, 5번 40 vs 46 불일치 → priority 1 + 일괄 수락 거부, 6번 교사 공개 403, 7번 SMS 성적 전송, 그리고 "AI 출력이 깨지면 수동 채점으로", "guide 체크섬 실패 시 AI 중단"). 프론트 Playwright marking.spec.ts 4개 (채점 큐 1개 + 진실성, 연장, 이의신청). README는 통과를 주장하나 실행 안 함 (규칙).
- 하지만 AI는 한 번도 진짜로 안 돎: 테스트의 AI는 tests/fakes.py `FakeLiteLLM` (미리 써 둔 답 반환), Playwright는 API를 `page.route`로 모킹. DECISIONS "Not verified": "AI Grader quality on real submissions (UAT with Shreyas and Infanta)", "LiteLLM against a real provider". README.md 남은 일 6번도 "UAT of the AI Grader on real submissions".
- 프롬프트는 원본 프로토타입 텍스트 없이 요약에서 새로 씀 (catalogue.py "ASSUMPTION (DECISIONS D-08)").
- AI 경로 기본값: 모든 라우트 "unconfigured". 학생 데이터 작업(채점 포함)은 승인된 호주 리전 경로를 설정하기 전에는 막힘.
- 학생 쪽 화면은 얇음: grades/detail 28줄 (점수 목록만, 기준별 피드백은 과제 상세에서).
- SMS 없이는 공개 단계가 완결 안 됨 (SMS 변경 C3 먼저 적용해야 과목 성적 공개 가능). SMS 실코드와 대조 안 됨 (D-01).
- 판정: **코드 일부 동작** (채점 흐름과 사람 승인 게이트는 실코드 + 테스트 존재, 단 실제 AI 모델로 채점한 적 0, 실제 제출물 UAT 0, 배포 0, 단독 제품으로 떼어 낸 코드 0).

#### 근거 없거나 문서끼리 안 맞는 부분
- **단독 제품처럼 보임**: 허브는 Marking & Grading Tool을 LMS, SMS, Course Design과 나란히 별도 툴 + Education bundle 구성원으로 보여 주고, 툴 페이지에 "Get notified" (pages.js `NOTIFY = ['grading']`, 지금 이 툴만)까지 달려 있음. 실제는 LMS의 과제, 제출, 루브릭, 성적 공개 테이블과 SMS 성적 전송 위에서만 도는 기능. 떼어 팔 코드, 문서, 가격 없음.
- hub.js 17줄 (v2-hub.html용): "Mark faster and more consistently" → **근거 없음**. 시간 절감이나 일관성 측정 0, UAT 미실시.
- data.js summary "AI marking drafts, checked by teachers.": 코드 역할명은 marker (튜터, 교수)이고 대상은 고등교육. "teachers"는 학교 교사로 읽힘. Education 산업 문구 "for schools and educators"와도 결이 다름. HD/D/C/P/F 등급, AQF 7 기준이라 초중고 학교에는 그대로 안 맞음.
- data.js highlight "checked twice before a marker sees it": 실제는 AI가 두 번 채점해서 평균 내고, 차이가 크면 사람 우선 검토로 보내는 것. "검증"이 아니라 "두 번 돌려 비교". "Drafted twice and compared" 쪽이 정확. scenes.js edGrade 부제 "AI draft, checked twice"도 같음.
- data.js highlight "Results go out only when the coordinator releases them": 코드와 일치 (H2). 단 `lms_marking:approve` 권한자도 공개 가능.
- data.js desc "Markers make the call": 일치. 단 최종 공개는 코디네이터.
- 이전 문구 (archived 11/30) "every product assumed launched": 출시된 적 없음. 실사용 0.
- 표절 검사: 허브에는 아직 안 나오지만, 코드에 슬롯만 있고 공급자 없음. 앞으로 넣지 말 것.
- 품질 샘플 "agreement rate"는 스스로 통계 감사 아니라고 밝힘. 정확도 주장으로 쓰면 안 됨.

#### 업종
- Education (허브 현재값, slug `grading`) 유지가 맞음. 단 코드는 **고등교육 (대학, 사립 HE)** 전용 등급 체계. VET (RTO/ASQA)나 K-12 학교용 근거 없음.

#### 겹침
- **LMS (2-19): 사실상 같은 코드.** LMS 툴 페이지의 "Marking assist" 기능, "Marking queue" 칩, "Marking drafts" AI 카드와 내용이 그대로 겹침. 허브에 두 번 보이는 셈.
- Course Design: 루브릭, assessor guide 생성 (`assessment_generate`)은 LMS Part 2에 있고 Course Design 툴의 marker guide와도 겹침. 채점 자체와는 별개.
- SMS (2-30): 과목 성적 원본은 SMS. 공개 단계가 SMS에 의존.
- Lumina (2-21): 겹침 없음 (아이용, 채점 기능 없음).
- Watchdog: 겹침 없음 (LMS DECISIONS Q12 "Watchdog not integrated").

#### 사이트 배치안
허브 현재값 유지: Education, slug `grading`, name "Marking & Grading Tool", short "Marking & Grading". 단 "LMS 안의 채점 모듈"인지 단독 판매인지 CEO 결정 전까지는 아래처럼 LMS와 함께 쓰는 기능으로 표현.

##### Tool row (Education 페이지)
- summary: AI marking drafts, checked by markers.
- desc: AI drafts a mark and feedback for every rubric criterion. Markers make the call, and results go out when the coordinator releases them.
- highlights
  - [Marked by criterion, "A draft score and comment for each rubric criterion, drafted twice and compared.", list-checks]
  - [Markers stay in charge, "Accept, edit or reject each draft. Unclear drafts go to the top of the queue.", circle-check]
  - [Released by a person, "Results reach students only when the coordinator releases them.", lock]

##### Tool page
- hero desc: Marking & Grading gives every marker a starting point. AI reads the submission against your rubric and assessor guide, drafts a mark and feedback for each criterion, and sends anything uncertain to the top of the queue. People decide every mark.
- journey: flow
  1. Set the rubric · chips: Rubric, Assessor guide
  2. Close and draft · chips: AI draft
  3. Review by criterion · chips: Marking queue
  4. Release results · chips: Release
  5. Explain the feedback · chips: Feedback Explainer
- features
  1. Drafts per criterion · "Each submission is read against the rubric and the assessor guide, criterion by criterion." · checks: Marks and two to four sentences per criterion / Overall comment for the student / Half-mark steps · 시각: 기준별 점수 행 (현재 edGrade 장면 그대로 사용 가능)
  2. Uncertain work first · "Drafts that disagree, sit near a grade boundary or carry an integrity flag go to the top." · checks: Low-confidence drafts flagged / Bulk accept only for clear drafts / Reasons shown on each item · 시각: 우선순위 배지가 달린 큐 목록
  3. Every change on record · "Accept, edit or reject each criterion, with before and after values kept." · checks: Manual marking when needed / Audit trail per change / Released marks change only by appeal · 시각: 수정 이력 타임라인
  4. Release and explain · "The coordinator releases results; students then get plain-English help with their feedback." · checks: Students notified on release / Feedback Explainer after release / Results held while an integrity case is open · 시각: 학생 피드백 카드 + Explainer 채팅
- ai cards
  - [sparkles, "Rubric-based drafts", "Marks and comments drafted per criterion from your rubric and guide."]
  - [scale, "Two passes", "Each draft is run twice; big gaps go to a person first."]
  - [shield-check, "Details masked", "Student details are masked before any AI call."]
  - [message-circle, "Feedback Explainer", "Students get plain-English next steps from released feedback."]
- audience cards
  - [Markers and tutors, "Start from a draft and spend your time on the work that needs judgement.", 사진: 튜터가 노트북으로 과제 검토]
  - [Unit coordinators, "See the queue, check the uncertain items and release results in one step.", 사진: 코디네이터가 성적표 확인]
  - [Students, "Clear feedback per criterion and help understanding what to do next.", 사진: 대학생이 노트북으로 피드백 읽기]
- FAQ
  - Q: Does AI decide the grade? A: No. AI drafts a mark for each criterion; a marker accepts, edits or rejects it, and the coordinator releases results.
  - Q: What does the AI read? A: The assessment instructions, the rubric, the assessor guide and the student's submission.
  - Q: What happens with unclear cases? A: Drafts with low confidence, a large gap between the two passes, a mark near a grade boundary or an integrity flag go to the top of the queue and cannot be bulk accepted.
  - Q: Does it work on its own? A: It runs inside Formee LMS, using its assessments, submissions and results.
  - Q: Is plagiarism checking included? A: Not yet. There is a slot for a similarity provider.
- 빼야 할 주장: "Mark faster and more consistently" (hub.js), 시간 절감 퍼센트, 정확도, AI-교사 일치율, "checked twice" (→ "drafted twice and compared"), 표절 검사 내장, 단독 설치형처럼 읽히는 표현, "for schools" (초중고), SCEI-HE 이름, AI 예산 AUD 금액, 출시/사용 중 표현.
- 아이콘: 현재 목록으로 충분 (list-checks, circle-check, lock, sparkles, scale, shield-check). message-circle 없으면 bot으로 대체.

#### CEO에게 확인할 것
- Marking & Grading Tool은 LMS의 하위 기능인가, 같은 엔진을 떼어 단독 판매할 계획인가? 단독이면 LMS 없이 쓸 과제/제출/루브릭 저장은 어디서?
- 허브에 LMS와 따로 툴로 계속 둘지, LMS 툴 페이지의 기능 하나로 합칠지 (지금은 내용이 두 번 나옴)
- 대상: 고등교육만인가, K-12 학교와 VET도 노리나? (등급 체계가 HD/D/C/P/F 고정)
- 실제 AI 채점 UAT (Shreyas, Infanta) 일정과 결과. 그 전에는 속도, 일관성 주장 금지 확인
- 표절 공급자 계약 계획 (G7)
- 가격 모델 (LMS에 포함 / 별도 / 제출 건당)
- "Get notified" 버튼을 이 툴에만 둔 이유 (출시 예정 툴로 보여도 되는지)

#### 가장 큰 리스크
- 별도 폴더도 코드도 없는 LMS 내부 기능을 허브가 단독 툴처럼 팔고 있고, 실제 AI 모델로 채점해 본 적이 한 번도 없는데 "Mark faster and more consistently" 같은 성과 문구가 붙어 있음.

### 2-24. Picker (Picker)

#### 읽은 파일
- 경로: `Others_261204/Picker/` (작업 사본에서 읽기만 함. 실행, 설치, 빌드, 테스트 안 함). Archive/ 폴더 없음.
- 문서 4개 (모두 2026-11-26, 작성 대상 "Zubair (Azeezur Rahaman)", 시간대 Asia/Kuala Lumpur)
  - `Picker Phase 2 - Status (26 Nov 2026).docx` (짧은 진행 보고, 오후 6:25 MYT 기준): 전부 읽음
  - `Picker - Catalogue Taxonomy & Phase 4 Scope (26 Nov 2026).docx` (약 80KB 텍스트): 전부 읽음. 29개 부서(department) · 148 카테고리 · 879 상품 유형 분류 + 결정 목록 D1~D21 + 코딩 도구에 붙여 넣을 Phase 4 프롬프트
  - `Picker - Retail Benchmark for Phase 4 (26 Nov 2026).docx` (약 46KB): 전부 읽음. 60개 쇼핑·배달 사이트와 비교, Phase 4 범위 추천
  - `Picker - Missing Product Gap List (26 Nov 2026).xlsx`: 시트 1개, 942행(헤더 제외) = 위 분류의 상품 유형 행 목록(부서, 카테고리, 상품 유형, 출처 사이트, 시장, 상태, 제한, 메모). 상태별 Named in Picker 340 / Only via 'all' switch 316 / Missing-added 223 / Blocked by limit 63. **상품 판매가는 한 개도 없음** (숫자는 주문 상한 "RM 20,000"과 "USD 4,858"뿐)
  - docx 3개 안 이미지 없음 (`unzip -l` 확인: 들어 있는 건 RobotoMono 글꼴 파일뿐). xlsx도 이미지 없음
- 코드 zip 7개 (각각 따로 풀어 비교, 파일 수는 디렉터리 제외 실제 파일 수 / zip 항목 수)
  - picker-phase0 (80 / 104), phase1 (138 / 179), phase2 (148 / 191), phase3 (154 / 197), phase4 (166 / 210), phase4-installer-guide-v2 (167 / 211), phase4.1 (168 / 212)
  - **관계 (diff -rq):** 각 zip은 앞 단계 전체를 담은 누적 스냅샷. **phase4.1이 최종본이고 앞 단계를 모두 포함**함. 앞 단계에만 있는 파일은 phase0의 `app/payments/gateway.py` 하나(이후 `base.py`, `fake.py`, `orchestrator.py`로 나뉨)
  - phase4 → installer-guide-v2: 다른 점은 `docs/INSTALLER_CONFIGURATION_GUIDE.md` 추가 **하나뿐**, 나머지 파일 완전히 같음
  - installer-guide-v2 → phase4.1: 20개 파일 변경 + `docs/PHASE4_1_SUMMARY.md` 추가. 내용은 주문 상한을 "USD 4,858 단일값"에서 "시장별 고정 금액"으로 바꾼 것(config, surcharge.py, 테스트 4개, 문서, 버전 0.4.1)
  - Status docx의 "phase1.zip has 179 files"는 zip 항목 수(디렉터리 41개 포함). 실제 파일은 138개
- 최종본(phase4.1) 정독: README.md, docs 전부(DECISIONS, DESIGN, PHASE0~4.1_SUMMARY, INSTALLER_CONFIGURATION_GUIDE 625줄, PHASE4_CATALOGUE_SPEC는 docx와 같은 내용이라 구조만), config/business.yaml 전체, clients/README.md, web 화면 9개(layout, shell, page, shop, browse, orders, parent, wholesaler, retailer, admin)와 globals.css, lib/i18n.ts, mobile App.tsx · screens.tsx(함수 목록) · theme.ts · app.json · package.json, app/main.py(앱 생성부), app/payments(fake, stripe 함수 목록), notifications, intake providers, retailer router, docs/openapi.json(경로 수), .github/workflows/ci.yml
- 테스트: tests/*.py 전부 AST로 `def test_`와 `@pytest.mark.parametrize` 경우 수를 셈 (7개 zip 모두)
- 규모(phase4.1): 백엔드 Python `app/` 약 7,900줄 (67 파일), 테스트 약 2,800줄, 웹·모바일 TS/TSX 약 1,760줄, `config/taxonomy.yaml` 7,251줄, Azure Bicep 인프라 13개 + 지역 파라미터 8개, Alembic 마이그레이션 4개, API 69개 경로(71개 동작)
- 시간: zip 7개 파일 시각이 모두 11/26 01:00~04:24, 문서도 모두 11/26. Phase 0부터 4.1까지 **하루 만에** 만든 기록

#### 무엇인지
- **여러 도매업체(wholesaler)의 상품을 한 장바구니에 담아 주문하는 소비자용 마켓플레이스 앱.** 태그라인 "Order anything, any way, safely." 장바구니는 도매업체마다 주문이 나뉘고(one order per wholesaler), 결제는 한 번.
- 주문 방법 4가지: 타이핑, 상품 사진, 손글씨 목록 사진, 음성 ("say it, snap it, type it or write it"). AI가 초안 목록을 만들고, 확신이 낮은 줄은 자동으로 담지 않고 사람이 확인해야 함.
- 가치 기반 카탈로그: 판매 금지 6개 카테고리(술, 돼지고기와 돼지 유래 성분, 무기, 전자담배, 도박, 성인물)를 모든 상품 등록·검색·결제 때 검사. 장난감은 시장별 안전 인증 마크 필요, 성인용 상품은 나이 확인, 처방약은 판매 안 함.
- 18세 미만 결제는 매번 보호자 승인 (푸시 + 서명된 1회용 링크, 시간 초과).
- 포털 4개: Customer(+ Parent), Retailer(B2B, 지금은 도매가 열람만), Wholesaler(카탈로그 업로드, 주문 처리, 계약 서명, 정산), Staff/Admin(컴플라이언스 대기열, 정산 장부, 감사 로그 등).
- 시장 9개: 호주, 말레이시아, 영국, 미국, 캐나다, 뉴질랜드, 일본, 인도, 한국 (설정상 모두 "live"). 중국은 소비자 시장 아님.
- 기반 문서: 폴더에 없는 "Picker - Concept Plan"(v2)과 "Picker - System Architecture"(v2)를 근거로 만들었다고 README가 밝힘. 두 문서는 이 폴더에 없음.
- 용어 설명
  - Wholesaler cut: 계약한 도매업체가 Picker에 내는 수수료 비율(0~40%). 서명 전에는 0%.
  - Service fee(surcharge): 고객이 주문마다 내는 Picker 수수료.
  - White-glove: 가구·가전을 두 사람이 예약 시간에 배달하는 방식.
  - Double-entry ledger: 모든 돈의 이동을 차변·대변으로 기록하는 복식부기 장부.
  - Stripe Connect: 마켓플레이스가 판매자에게 돈을 나눠 주는 Stripe 기능.
  - TCS: 인도 전자상거래 운영자가 판매자 정산에서 떼는 세금(Tax Collected at Source).

#### 누구를 위한 것인지
- 구매자: 일반 소비자, 특히 가족(아이가 주문하고 부모가 승인). 손글씨·음성 주문과 Atkinson Hyperlegible 글꼴 선택 이유로 "저문해·다국어 사용자"를 명시(DESIGN.md).
- 판매자: 도매업체(카탈로그를 CSV/Excel로 올리고 계약·정산). 소매점(Retailer)은 도매가 열람만 가능, 주문 불가.
- 운영자: Picker 직원(컴플라이언스, 재무, 운영, 지원, 슈퍼관리자 역할).
- 첫 시장: 문서상 Phase 1은 호주·말레이시아 식료품과 음식. 현재 설정은 9개 시장 전체 카테고리.
- 주체: 모든 문서가 "Prepared for Zubair (Azeezur Rahaman)". Status 문서에 "Zee"라는 사람이 Phase 1 zip을 갖고 있다는 언급. **Formee, SCEI 이름은 폴더 어디에도 없음.**
- **우리 허브의 다른 제품과 성격이 다름:** 허브 제품은 업종별 B2B 소프트웨어 툴인데, Picker는 소비자가 쓰는 쇼핑 앱(마켓플레이스 사업 자체).

#### 핵심 특징
- 한 장바구니로 식료품, 식당 음식, 가구·가전 등 여러 카테고리와 여러 도매업체를 한 번에 결제
- 말하기, 사진, 타이핑, 손글씨로 주문하고, AI 초안은 고객이 확인해야 주문됨 ("Nothing is ordered until you confirm.")
- 판매 금지 6개 카테고리를 코드에 고정(설정으로 못 바꿈), 장난감 안전 마크, 나이 확인, 처방약 금지
- 미성년자 결제마다 보호자 승인, 금융(BNPL)은 미성년자에게 안 보임
- 9개 시장 결제 현지화: 카드, PayPal, Afterpay/Clearpay, Klarna, Affirm, Alipay, PayPay(일본), Kakao Pay·Naver Pay(한국), UPI(인도, Razorpay)
- 결제는 체크아웃 때 승인만 하고 발송 시 청구, 도매업체 정산은 배달 후

#### 주요 기능
- 고객: 텍스트·사진·손글씨·음성 주문(음성은 읽어 주기 확인), 초안 목록 편집, 견적(수수료·세금 포함), 결제 수단 선택, 주문 추적(배달 시간대, ETA, 추적 링크, 배달 증빙, 지연·실패 표시), Browse(부서·카테고리·상품 유형 필터 + 제한 배지 "Safety mark checked", "Age check needed", "Two-person delivery", "Licensed partner only")
- 보호자: 승인 대기 목록(주문 줄, 수수료, 합계, 배송지), 승인/거절, 승인용 카드 저장(인도는 그 자리에서 UPI 결제)
- 도매업체: 카탈로그 CSV/XLSX 업로드(열 이름 매핑, 줄별 오류, 50% 넘는 가격 변경은 사람 검토), 거절 사유 확인, 공급 카테고리 신청과 승인 상태, 주문 처리와 택배 예약 기록 또는 "Book a courier for me"(Uber Direct), DocuSign 계약 서명, 정산 계좌 설정, 정산 내역
- 소매점: 시장·검색어로 도매가 목록 보기 (견적·주문·세금계산서는 "later release")
- 직원: 컴플라이언스 대기열(허용/거절 + 상품 유형 지정), 카테고리 신청 승인, 공급업체 커버리지 표(도매업체 0곳인 부서·시장), 도매업체 등록·수수료 조건·계약 발송, 주문(고액 보류 해제), 배달 문제, 정산 장부(시산표), 정산 실행, 은행 이체 정산 배치(내보내기·확인), 나이 확인 처리, 해시 체인 감사 로그
- 카탈로그 분류(Phase 4): 29개 부서, 148 카테고리, 877 상품 유형 + 63 차단·보류 항목. SKU를 상품 유형에 매핑(도매업체 지정, 키워드, AI 보조), 확신 0.60 미만은 사람 검토
- Phase 0~4.1은 **개발 단계**(Foundations, MVP, Expand, Asia, Scale, 4.1 주문 상한 변경)이지 제품 모듈 아님

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (임시값, 거래 수수료형: business.yaml, 전부 TODO-CONFIRM)
- **사이트 표기:** 피그마에 없음(허브에 아직 없음) → 대표님 폴더 문서 값(12/07 메일: 폴더 가격 그대로). 구독 없음, 거래 수수료형

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Picker** | 고객 서비스 수수료 | 주문액의 6% (최소 3.00) | - | - | - | 구독 없음 |
| | 도매업체 수수료 | 0~40% (기본 0) | - | - | | |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (임시값, 확정 아님). Picker는 구독형이 아니라 **거래 수수료 모델**: `config/business.yaml`과 `docs/INSTALLER_CONFIGURATION_GUIDE.md` Part C
  - 고객 서비스 수수료(surcharge): 주문 상품 합계의 **6%**, 최소 **3.00**(통화 단위 그대로, 엔·원·루피도 "3"), 처리비 바닥값(2.9% + 0.30 + 위험 0.5%) 중 가장 큰 값. 모두 `TODO-CONFIRM`, Concept Plan의 "예시(illustrative)"를 그대로 옮긴 값이라고 명시. 문서 스스로 "3엔, 3원, 3루피는 분명히 틀림"
  - 도매업체 수수료(wholesaler cut): 도매업체별 **0~40%** (40%는 코드에 고정된 최대값, 계약 없는 도매업체는 0%, 기본값 없음). 테스트 예시는 10%, 15%
  - 배송비: Picker는 받지 않음(`picker_delivery_cost: 0`, 도매업체가 택배 처리). Uber Direct 대체 배송비는 도매업체 정산에서 차감
  - 소매점 거래 마진: **없음** (설치 가이드 Part I가 "0%, 기능 미구현"이라고 명시)
- 참고가만 (판매 가격 아님)
  - 테스트·예시 금액: Concept Plan 예시 A~E(상품 100.00 → 수수료 6.00, 20.00 → 최소 3.00, 1000.00 15% 계약 → Picker 210.00 등), 테스트 SKU 가격(소파 1200.00 등)
  - 경쟁사: IKEA 미국 조립 USD 52부터, 집 배달 USD 69부터(Benchmark), Taobao 무료배송 기준 199 RMB
  - 주문 상한·검토 기준(가격 아님): 아래 "근거 없거나 안 맞는 부분" 참고
  - 결제 수단 한도: PayPay 1회 최대 1,000,000 JPY, 금융(BNPL) 표시 범위 USD 50~20,000 상당
- 숫자
  - 테스트: 210개(README 주장), 직접 센 값도 210(아래 코드 실제 상태)
  - 분류: 29 부서 · 148 카테고리 · 879 상품 유형(코드 877) · 차단·보류 63(차단 56, 보류 7)
  - Benchmark 60개 사이트, Similarweb 2026년 10월 순위 인용
  - 결정 대기 항목: DECISIONS.md 56행, docx D1~D21
- 소구점(Benchmark 문서의 "Leads"): 식료품·음식·일반 상품을 한 장바구니로 + 4가지 입력 방식, 가치 기반 카탈로그 + 결제마다 보호자 승인을 기본으로 묶은 대형 마켓플레이스 없음, 9개 시장 결제 현지화. 문서 스스로 "아이디어가 매장보다 앞서 있다(The product idea is ahead of the shop floor)"고 함.

#### 규정/컴플라이언스 주장
- 인증(ISO, SOC 2, PCI 등) 주장 **없음**. 결제 카드 정보는 Stripe Payment Element/PaymentSheet로 Picker 서버를 거치지 않음.
- 법·규정 언급(전부 "변호사·세무사 확인 필요"로 표기)
  - 표시 가격과 최소 수수료 차이: 호주 ACL, 영국 DMCC Act, 캘리포니아 SB 478 기준 검토 필요(DECISIONS #11). 지금 UI는 목록 가격에 6%만 넣고 최소 수수료 차액은 결제 화면에서만 보임 → **"총액 표시(all-inclusive pricing)" 법 위반 소지를 문서 스스로 경고**
  - 미국·캐나다 판매세: 세금 엔진 없음, 운영 환경에서는 미국·캐나다 결제를 **멈춤**
  - 퀘벡: 프랑스어 규정 때문에 퀘벡 우편번호(G, H, J) 배달 거부
  - 인도 TCS 0.5%(세무사 확인 필요)
  - 장난감 안전 마크: PSC(일본), KC(한국), BIS/ISI(인도), UKCA/CE(영국), CPSIA/ASTM F963(미국), SOR/2011-17(캐나다), MC(말레이시아), AS/NZS(호주·뉴질랜드)
  - 미성년자 동의 나이: 미국·영국·캐나다 13, 한국 14, 호주 15, 일본 16, 말레이시아·인도 18 (이보다 어리면 보호자가 계정을 먼저 만듦)
  - 데이터 거주(data residency): 시장별 Azure 지역 분리. 말레이시아 데이터를 싱가포르에 둘지 국내에 둘지 변호사 확인 필요(DECISIONS #10)
  - 일본·한국어 UI와 모든 법·안전 문구는 전문 번역 검토 전(Concept Plan 3.2 요구)
  - 사진·음성은 30일 보관 후 삭제, 사진 EXIF/GPS 제거, 음성은 메모리에서만 처리
- 할랄·코셔: Status 문서 "할랄·코셔 검사 없음". 분류 docx는 식당에 "halal-certified (선택 필터)", 결정 D18을 넣었지만, 코드는 "원래 빌드 지시가 이 주제를 코드·테스트·문서 어디에도 금지한다"며 해당 2개 유형을 빼고 877개로 만듦(PHASE4_SUMMARY "Conflicts" 1번). 돼지고기·술 금지는 종교 인증이 아니라 "values-based" 규칙으로 설명

#### 코드 실제 상태
- 스택: Python FastAPI + SQLAlchemy + Alembic(PostgreSQL 16, 개발은 SQLite), Next.js 15 웹(React 19, strict TypeScript), React Native + Expo 52 모바일(프레임워크 자체가 `TODO-CONFIRM`), Azure Bicep(AKS, PostgreSQL Flexible Server, Managed Redis, Event Hubs, Key Vault, Front Door + WAF), GitHub Actions CI(lint, 테스트, Bandit, pip-audit, OpenAPI, Bicep 컴파일, 이미지 스캔, 비밀 스캔)
- 테스트 개수: README "pytest -q # 210 tests". AST로 직접 세면 `def test_` 108개, parametrize 7곳(금지어 차단 사례, 허용 사례, 검토 사례, Concept Plan 예시 5개, 잘못된 수수료 4개, 9개 시장 상한, 29개 부서)을 펼치면 **정확히 210**. 앞 단계도 모두 문서와 일치: phase0 110, phase1 135, phase2 148, phase3 157, phase4 201(직접 센 값 = 문서 주장). 실행은 안 함(규칙)이라 "통과"는 문서 주장
- **실제로 동작하는 로직(코드상):** 금지 6개 카테고리 규칙 엔진(EN/JA/KO 단어 규칙 + 성분 검사), 주문 분할·상태 머신, 수수료 계산(통화별 반올림), 복식부기 장부와 환불 비율 계산, 보호자 승인 흐름, 역할 권한(RBAC), 해시 체인 감사 로그, 분류 시딩과 키워드 매핑, 웹훅 서명 검증. 전부 테스트가 있음
- **외부 연동은 전부 mock으로만 테스트:** Stripe, PayPal, Razorpay, DocuSign, Uber Direct, Azure OpenAI(언어 모델), Document Intelligence(손글씨), Content Safety(이미지), Speech(음성) 어댑터 코드는 실제 HTTP 호출 형태로 있지만 "No real provider calls were made"(모든 단계 요약). 개발·테스트에서는 `FakeProvider`, `FakeNotifier`, `FakeDocusign`, `FakeCourier`, 운영 모드는 실제 어댑터가 없으면 시작 거부
- 문자(SMS): 공급업체 미정, `sms()`가 항상 실패를 반환 → 푸시가 없는 보호자는 승인 요청을 못 받음
- 보호자 신원 확인, 성인 나이 확인: 둘 다 직원 수동 처리(placeholder)
- 검색: SQL. 관리형 검색 서비스 어댑터 미작성
- 소매점 포털: 열람만. 웹 화면의 시장 선택에 호주·말레이시아 2개만 있음(설정은 9개 live)
- Phase 4 선택 범위(말레이시아 결제 Touch 'n Go·FPX·DuitNow·COD·PayLater, 말레이어·중국어·힌디어·프랑스어, 중국 도매업체 시범)는 플래그만 있고 켜면 앱이 시작을 거부(미구현)
- 배포: Bicep은 컴파일만, Azure 구독에 배포한 적 없음. iOS/Android 스토어 빌드 없음(모바일은 타입체크만). Phase 1에서 브라우저로 쇼핑 흐름 스크린샷 확인했다고 하나 스크린샷은 폴더에 없고, Phase 2 이후 UI는 화면 확인 안 함(문서 명시)
- 실제 도매업체·상품·고객 **0**. Benchmark 문서 스스로 "카탈로그가 채워졌거나 계약된 공급업체가 있다는 증거 없음. 카테고리 플래그가 live여도 매장은 비어 있음"
- 판정: **코드 일부 동작** (테스트 210, 개수 정확. 규칙 엔진·주문·장부·보호자 승인은 실제 로직이고 테스트 있음. 결제·AI·서명·택배·문자는 전부 mock, 실제 고객·배포·공급업체 검증 0)

#### 디자인 시각 자료
- **이미지 파일 없음.** 7개 zip 전체와 docx/xlsx 안에서 png, jpg, svg, gif, webp, ico, pdf, html, 영상, Figma 링크 검색 결과 0. 앱 아이콘·스플래시 이미지도 없음(app.json에 icon 항목 없음). 로고 없음(웹 헤더는 글자 "Picker"만)
- **프론트엔드 코드 있음 (실행하면 볼 수 있는 화면, 빌드 안 함)**
  - 웹 `picker-phase4.1/picker/clients/web/` (Next.js 15 App Router). 화면 8개
    - `/` 개발용 로그인(포털·역할·사용자 ID 선택, 제목은 태그라인 "Order anything, any way, safely.")
    - `/shop` 고객 주문: "What do you need?", 입력 예시 "2 milk, wholemeal bread, eggs, under 30", 사진·손글씨 사진·음성 버튼, "Your list", "Check these before adding", 배송지, 결제 수단, 수수료 내역, "Confirm and pay" 또는 "Send to my parent for approval", 첫 방문 시 "Create your Picker account"
    - `/browse` 부서 → 카테고리(내 시장에서 가능 여부) → 상품 유형, 제한 배지, "Ask for this"
    - `/orders` 주문 목록(배달 시간대, ETA, 추적, 증빙, 지연·문제)
    - `/parent` 승인 대기, 승인용 카드 추가
    - `/wholesaler` 카탈로그 업로드, 공급 카테고리, 주문 처리, 계약, 정산
    - `/retailer` 도매가 검색 표
    - `/admin` 직원 콘솔(컴플라이언스 대기열, 카테고리 신청, 공급 커버리지, 도매업체, 주문, 배달 문제, 장부, 은행 정산 배치, 나이 확인, 감사 로그)
    - 상단 바: 글자 로고 + 포털별 메뉴 + 언어 선택(EN/JA/KO) + Sign out. 단일 열, 최대 폭 960px, 카드 그리드 없음
  - 모바일 `clients/mobile/` (Expo, 한 앱에서 역할별 화면): SignIn, Shop(카메라·음성), Browse, Orders, Parent(Face ID 확인 후 승인), Wholesaler(+ CategoryStatus), Retailer, Admin
  - 디자인 시스템 (`clients/web/app/globals.css`, `docs/DESIGN.md`, 모바일 `src/theme.ts`에 같은 값)
    - 색: ink #12453F(진한 청록, 브랜드·제목·링크), citrus #F2B33D(돈이 나가는 버튼 "Confirm and pay", "Approve"에만), paper #FBFCFA(배경), sage #E3EEE8(조용한 면), slate #24302E(본문), muted #5B6B68, alert #B3261E, rule #C9DCD3. 다크 모드 값 따로 있음
    - 글꼴: Atkinson Hyperlegible(가독성 전용 글꼴) + Noto Sans JP/KR, Google Fonts 링크
    - 대표 요소: 초안 장바구니를 "빨간 여백선이 있는 줄 공책 쇼핑 목록"으로 그림(반복 줄무늬 배경 + 왼쪽 빨간 선), AI가 확신 없는 줄은 citrus 점선 밑줄
    - 컴포넌트 라이브러리 없음(직접 CSS). 버튼 테두리형, 배지 알약형, 표, 수수료 내역 dl. 모바일 터치 영역 최소 48px
- 판단: 화면 구조와 토큰은 코드로 확인 가능하지만 **눈으로 볼 수 있는 시안·스크린샷은 0**. 사이트용 그림은 새로 그려야 함

#### 근거 없거나 문서끼리 안 맞는 부분
- **주문 상한이 문서와 코드가 4배 이상 다름**
  - docx 2개(분류, Benchmark): 주문 상한 = **RM 20,000 (약 USD 4,858)**, 모든 시장 같은 가치. 시장별 환산 예: 호주 약 AUD 7,395, 미국 USD 4,858
  - phase4 코드: 그대로 `usd_cap: 4858`
  - **phase4.1 코드(최종): 시장마다 현지 통화 20,000** (AUD 20,000, USD 20,000, GBP 20,000, MYR 20,000, NZD·CAD 20,000은 TODO-CONFIRM, JPY·KRW는 AUD 20,000 환산, INR은 USD 20,000 환산). "Owner change request"라고만 적혀 있음. 결과적으로 미국 상한 USD 20,000, 영국 GBP 20,000은 docx 기준의 약 4~5배
  - 같은 폴더의 docx는 4.1 이전 기준이라 사이트에 상한 숫자를 쓰면 안 됨
- Phase 2 Status docx(11/26 오후 6:25)는 "Phase 1 zip은 Zee 컴퓨터에 있고 이 폴더에 없음, Phase 2 진행 중"이라고 하지만, 폴더에는 이미 phase4.1까지 있음. **오래된 상태 보고**
- Status docx "Live in Australia and Malaysia, groceries and food only"는 Phase 1 설명. 최종 설정은 9개 시장 · 전체 카테고리 "live". 하지만 실제 도매업체 0이라 둘 다 "운영 중"이 아님
- 분류 879개 vs 코드 877개: 할랄·코셔 관련 2개를 코드가 뺌(위 규정 항목). docx는 할랄 필터를 넣고 Status docx는 "no halal or kosher checks"라 문서끼리도 방향이 다름
- 금지어 규칙: Phase 4 지시 "No mention of any AI vendor in docs, comments or UI copy". 문서에서는 지웠지만 코드 클래스 이름(`AzureOpenAI`, `AzureOpenAICategoryClassifier` 등)과 인프라에는 남음(PHASE4_SUMMARY가 의도적으로 남겼다고 설명)
- 서비스 수수료 6% / 최소 3.00은 "예시값"인데 테스트 기대 금액(예: 100.00 → 106.00)에 박혀 있음. 수수료를 바꾸면 테스트 여러 개를 고쳐야 함(가이드가 명시)
- 고액 검토 기준: phase4에서는 USD 5,000으로 상한(4,858)보다 높아 절대 작동 안 함(문서가 인정), 4.1에서 상한의 75%로 수정
- 백오피스 언어 혼재: 직원 화면 일부 제목("Category requests", "Supplier coverage", "Orders", "Bank-transfer payouts")은 번역 키 없이 영어 고정이라 "모든 화면 EN/JA/KO" 주장과 어긋남
- 모바일 i18n은 웹 파일의 복사본(clients/README: "Phase 2에서 공유 패키지로 대체"라 했지만 4.1까지 복사본 그대로)
- 가구·가전 전체가 2인 배달이라 소형 주방가전·헤어드라이어도 2인 배달이 됨(PHASE4_SUMMARY 충돌 4번), 페인트 카테고리 전체에 나이 확인(붓·벽지 포함, 충돌 5번)
- Concept Plan, System Architecture 원문이 폴더에 없어 많은 숫자("Concept Plan 11 예시" 등)의 출처를 확인할 수 없음

#### 업종
- 소비자 커머스 / 리테일 마켓플레이스 (식료품, 식당 배달, 일반 상품). 판매자 쪽은 도매·유통업
- 허브 8개 산업(HR, Sales and Marketing, Security, Education, Health, Childcare, Real Estate, Sports) 중 **맞는 곳 없음.** 새 산업 "Retail and Commerce"(가칭) 필요. 같은 묶음에 CRM_RetailPulse가 들어갈 수 있음(이름과 README상 리테일용 CRM, 확인은 해당 폴더 담당)
- 또 하나의 선택지: 허브가 "업종별 B2B 툴 스토어"라 소비자 앱인 Picker는 허브 툴 목록이 아니라 Pulse처럼 "자체 사이트로 연결되는 사업"으로 따로 두는 안

#### 겹침
- 기존 18개(5장 기록 표)
  - 직접 겹치는 제품 없음. Picker만 소비자 쇼핑 마켓플레이스
  - Lumina, Childcare Support Robot: "아이 보호 + 부모 확인" 원칙이 비슷(Picker는 미성년자 결제마다 보호자 승인). 기능 겹침은 아님. 아동 개인정보·부모 동의 문구는 통일 필요
  - BlueGen: 고객 업종에 리테일이 있으나 리드 운영 도구라 다름
  - Crew OS: 리테일 템플릿(재고 주문, 인보이스 대조)이 있으나 백오피스 AI라 다름
  - **이름: "Picker"는 우리 제품 Pulse와 이름이 겹치지 않음.**
- 새 13개 폴더
  - CRM_RetailPulse: 이름과 README(리테일 버티컬 CRM, 코드는 설계 문서 승인 후 시작)상 "리테일" 업종이 같음. Picker는 마켓플레이스, RetailPulse는 매장용 CRM으로 보임. 이름상 업종이 겹칠 수 있음(내용 비교는 확인 안 함)
  - Hospitalitypulse, CRM_Hospitalitypulse 2: Picker에 식당 음식 카테고리(Restaurants & Takeaway 97개 유형)가 있어 식당과 연결될 수 있음. 이름상 겹칠 수 있음(확인 안 함)
  - CRM_BuildPulse, CRM_CarePulse, CRM_EduPulse, CRM_EstatePulse, CRM_kinderpulse, ClinicOS, Iceman, Reception 24:7, SoloPilot: 이름상 직접 관련 없어 보임(확인 안 함)
  - "~Pulse" 이름 묶음이 우리 팀 제품 Pulse(AI 소셜미디어)와 이름이 겹치는 문제는 Picker에는 해당 없음

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing 임시 (Retail 새 산업은 만들지 않음). 소비자 앱이라 외부 링크형 검토. 아래 업종 제안은 12/05 검토 기록
##### Tool row (업종 페이지)
- 전제: 허브에 넣는다면 새 산업 "Retail and Commerce"(가칭). 소비자 앱이라 Pulse처럼 외부 링크형이 더 맞을 수 있음(CEO 확인)
- name: Picker
- short-name chip: Picker
- summary: One cart for groceries, meals and everyday goods.
- desc: Picker lets families order from many suppliers in one checkout. Type a list, snap a photo, write it by hand or say it out loud, then check the list before anything is ordered.
- highlights
  - [Order any way, "Type, photo, handwriting or voice. Picker drafts the list and you confirm it.", list-checks]
  - [One cart, many suppliers, "Each supplier gets its own order. You pay once.", shopping-cart]
  - [Safe for families, "Every purchase by a child under 18 needs a parent's approval.", shield-check]

##### Tool page
- hero desc: Write your shopping list the way you already do. Picker turns a typed note, a photo, a handwritten list or your voice into a draft cart from local suppliers, and nothing is ordered until you confirm.
- journey (5단계)
  1. Ask · "Type it, snap it, write it or say it."
  2. Check · "Picker drafts your list. Lines it is unsure about wait for you."
  3. Approve · "Under 18? A parent approves the payment first."
  4. Pay once · "One payment, split into one order per supplier. You are charged when it ships."
  5. Track · "Delivery windows, tracking links and proof of delivery in one place."
- features
  1. Four ways to order · "Picker reads typed lists, product photos, handwritten notes and spoken lists." · Read back before you confirm · Unsure items are never added on their own · Photos are cleaned of location data · 시각: 줄 공책 쇼핑 목록 + 점선 밑줄 줄
  2. One cart, many suppliers · "Groceries, meals and household goods from different suppliers in one checkout." · One order per supplier · Charged when your order ships · Two-person delivery for furniture and appliances · 시각: 장바구니 → 도매업체 3곳 주문 카드
  3. Parents approve every purchase · "Children can build a list. A parent approves each payment." · Push approval with a single-use link · Pay-over-time options hidden for under-18s · Spending limits are checked first · 시각: 부모 휴대폰 승인 카드
  4. A values-based catalogue · "Some categories are never sold on Picker, in any market." · Toys need a local safety mark · Age checks for adults-only goods · No prescription medicines · 시각: 금지 카테고리 아이콘 6개 + 안전 마크 배지
- FAQ
  - Q: What can't I buy on Picker? A: Alcohol, pork and pork-derived products, weapons, vapes, gambling and adult content are never sold. Prescription medicines are not sold, and toys need a local safety mark.
  - Q: Can my child use Picker? A: Yes, with a parent. Every payment by someone under 18 needs a parent's approval before anyone is charged.
  - Q: When am I charged? A: Your card is checked at checkout and charged when your order ships. Some local payment methods charge at checkout instead.
  - Q: Where is Picker available? A: Picker is planned for Australia, Malaysia, the UK, the US, Canada, New Zealand, Japan, India and Korea. Contact the Formee team for launch updates.
- 빼야 할 주장: "Live in 9 markets"(공급업체 0), "all categories", 879/877 같은 분류 숫자를 상품 수처럼 쓰는 것, 주문 상한 금액(문서와 코드가 다름), 서비스 수수료 6%(임시값), 특정 결제사·택배사·AI 업체 이름을 연동 완료처럼 표기, "halal"(코드가 다루지 않음, 종교 인증 아님), "Ask for this"를 상품이 있는 것처럼 보이게 하는 문구, 일본어·한국어 지원(전문 검토 전)
- 필요 아이콘(Lucide): shopping-cart, list-checks, camera, mic, pen-line, shield-check, truck, baby

#### CEO에게 확인할 것
- Picker가 Formee 허브 제품인지, 별도 사업인지. 문서 어디에도 Formee 이름이 없고, B2B 툴 스토어인 허브와 달리 소비자 마켓플레이스임. 넣는다면 새 산업(Retail and Commerce 가칭)인지, Pulse처럼 외부 링크형인지
- 주문 상한: docx의 RM 20,000(약 USD 4,858) vs 최종 코드 4.1의 "시장별 현지 통화 20,000"(미국 USD 20,000) 중 어느 쪽이 맞는지
- 수익 모델: 고객 수수료 6%·최소 3.00과 도매업체 수수료 0~40%가 확정인지, 통화별 최소 수수료(엔·원·루피)
- 출시 상태: 계약한 도매업체, Stripe·PayPal·DocuSign·Azure 샌드박스 계정, 말레이시아 PayPal 사업자 계정, 문자 공급업체가 있는지
- 할랄·코셔: docx는 식당 할랄 필터를 넣었고 코드는 이 주제를 금지했음. 어느 방향인지
- 이름 "Picker" 상표 확인 여부(흔한 단어), Concept Plan·System Architecture 원문을 받을 수 있는지

#### 가장 큰 리스크
- 하루 만에 Phase 0~4.1까지 만든 코드로, 규칙 엔진과 장부는 테스트(210개, 개수 정확)가 있지만 결제·AI·택배·서명은 전부 mock이고 도매업체·상품·고객이 0인데 설정상 "9개 시장 전체 카테고리 live"라 운영 중인 서비스처럼 보이기 쉬움. 게다가 주문 상한이 문서(USD 약 4,858)와 최종 코드(USD 20,000 등)에서 4배 넘게 다르고, 소비자 대상 결제·미성년자·세금·총액 표시 규정 위험을 문서 스스로 "변호사 확인 필요"로 남겨 둔 상태.

### 2-25. Plotara (Property Build)


#### 읽은 파일
- 현재 문서 (전부 텍스트 추출 후 읽음, PDF 추출 품질이 글자 끊김이 많지만 내용 파악 가능)
  - Plotara_Customer_and_Stakeholder_Manual.pdf (사용자 유형별 사용법, 가격표)
  - Plotara_Full_System_Document_v2.pdf (M1-M27, 9개 수익원, 10개국 가격, 법률 검토 목록)
  - Plotara_Developer_Structural_Architectural_Spec_v2.pdf (M19-M27 DB/모듈 설계, 앞부분 정독 + 나머지 훑음)
  - Plotara_Cloud_Architecture_Document_v2_Azure.pdf (Azure 10개국 셀 구조, 빌드 단계 P1-P8, 비용, 앞부분 + 빌드 단계/비용 부분 정독)
  - Plotara_Stakeholder_Presentation_Deck.pdf (16장, 수익 예시 포함)
  - Plotara_Homepage_Mockup.pdf, Plotara_PropertyHub_Summary_with_Homepage.html (텍스트로 읽음)
- 코드: plotara_v2_P11_Azure_FINAL.zip 전체 압축 해제 (219개 파일, Python 약 8,500줄 + Next.js 웹 + Terraform/Helm)
- Archive (ls만): M1-M10 zip, v2 P1-P10 zip, azure_P1_foundation, P1 AWS superseded, 이전 버전 PDF/docx (Stakeholder Presentation, Technical Architecture & Build Spec, Cloud Architecture v2(AWS 시절), Full System Document M1-M10, PropertyHub Platform Summary)
  - Archive/Plotara_Subscription_Document.pdf: 가격 확인용으로 정독 (보관본임)
  - Archive/Plotara - Complete Feature Catalogue (Customer Edition).pdf: 확인 (보관본, 호주 전용 시절 문서)
  - Archive/plotara_M10.zip: unzip -l 만 (플러그인 이름 확인용)
- 못 읽은 것: 없음. 단 PDF 표는 추출 시 칸이 섞여서 일부 숫자는 문맥으로 재조합함

#### 무엇인지 / 누구를 위한 것인지
- 한 줄: 부동산 "사는 사람" 쪽 올인원 플랫폼. 매물 검색, 시세 추정, 소유 이력, 대출 비교, 보험, 리모델링 견적까지 한 곳에서. 슬로건 "Find, finance, insure and improve property"
- 사용자 (B2C): 집 사는 사람, 집주인, 투자자 (구독 USD 15/월)
- 사업자 (B2B, 성과형으로 돈 냄): 부동산 중개인(agent)과 중개사무소(agency), 시공/전문가(trades: 빌더, 건축가, 구조/기계/전기 엔지니어, 일반 시공), 은행/대출기관, 보험사
- 대상국: 10개국 (미국, 캐나다, 영국, 호주, 뉴질랜드, 말레이시아, 중국, 인도, 일본, 한국), 10개 통화. 처음엔 호주 전용(퀸즐랜드/브리즈번 예시)으로 시작해 7개국 → 10개국으로 확장된 흔적
- 용어 설명
  - AVM (Automated Valuation Model): 비슷한 거래 사례로 집값을 자동 추정
  - Comparables (comps): 비교 대상 실거래 사례
  - GCI (Gross Commission Income): 중개인이 받는 총 수수료. Plotara는 여기서 20%/30%를 떼감
  - LVR (Loan to Value Ratio): 집값 대비 대출 비율 (한국 LTV와 같음)
  - Usable equity: 집값 x 은행 최대 LVR - 남은 대출. 추가로 빌릴 수 있는 여력
  - Masked call: 서로 번호를 안 보이게 중계하는 전화
  - Cell: 나라별로 완전히 분리된 서버 묶음 (개인정보가 그 나라 밖으로 안 나가게)
- 이름 변경 PropertyHub → Plotara
  - "PropertyHub"는 보관본 요약 PDF와 현재 HTML 요약에만 "Plotara (PropertyHub)"로 등장. 홈 목업 로고도 "Plotara PropertyHub"
  - v2 문서(11/22)와 코드에는 PropertyHub가 전혀 없음 → 초기 작업명/부제였다가 Plotara로 정리된 것으로 보임. 바뀐 이유를 설명하는 문서는 없음 (CEO 확인 필요)

#### 핵심 특징 / 주요 기능
- 마일스톤 M1-M27 = 제품 모듈 겸 빌드 순서 (문서 기준 기능 단위). 코드 zip의 P1-P11 = 빌드 단계 (Azure로 새로 짜면서 붙인 번호)
- M1-M10 (문서상 "완료")
  - M1 기반 (FastAPI, DB, 로그인, MFA, 권한)
  - M2 플러그인 SDK (데이터 소스를 끼우는 구조)
  - M3 핵심 데이터: 매매 이력, 현/과거 소유자, 소유 체인 (호주 라이선스 데이터)
  - M4 검색과 부동산 프로필, 편의시설 거리, 용도지역(zoning)
  - M5 시세 추정 (80% 범위), 임대료/수익률, 비교 사례, PDF 평가 리포트
  - M6 금융: 관리비/재산세(council rates), 대출 가능액, 대출 상품 비교
  - M7 권장 매입가 + 5년 성장 예측
  - M8 건물 정보: 항공사진 기반 건물 모양, 높이, 건물/지붕 연식
  - M9 기록: 시청(council) 아카이브, 인허가, 과거 도면, OCR
  - M10 운영 준비: 보안, 모니터링, 백업, 개인정보 요청 처리
- M11-M18 (계획): 구독/체험판, 은행 대출 신청, 보험, 중개인 마켓, AI 자동입력·AI 전화/메일, AI/쇼핑 플랫폼 연동, 국가 확장
- M19-M27 (v2 신규, 계획): M19 다중 통화, M20 중개사무소 좌석 요금, M21 에퀴티 빌더(포트폴리오), M22 시공 마켓, M23 리모델링 견적 흐름, M24 중개 수수료 분배, M25 은행 온보딩, M26 매물 통합 검색(타 포털/중개사 매물 모으기 + 집주인 연락 3가지 방식), M27 10개국 출시
- 코드 P1-P11 (README): P1 기반 · P2 셀 플랫폼 · P3 웹앱 · P4 AI 프레임워크 · P5 핵심 제품(M1-M10 재구현) · P6 M11-M18 · P7 M19-M25 · P8 M26 매물(법률 잠금) · P9 CI/CD·DR·관측·AWS 경로 · P10 2단계 셀(us, ca, uk, nz) · P11 3단계 셀(jp, kr, in, my, cn)
  - 주의: 클라우드 문서의 빌드 단계는 P1-P8 뿐이고 내용도 다름 (코드 P 번호와 문서 P 번호가 일치하지 않음)

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (LOCKED + 권장가)
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 자체 요금제, 연간 = 월 × 10(2개월 무료), Trades는 연 단위만, 무료 체험 30일

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Plotara** | Owners and buyers | $15 | $13 | $150 | 2 months free | 30-day free trial |
| | Agent Professional | $149 per seat | $124 per seat | $1,490 per seat | | Agency seat prices on request |
| | Trades | - | - | $500 | | Yearly only. A fee applies to jobs won |
| | Trades · Priority listing | - | - | $1,000 | | |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **있음 (LOCKED + 권장가).** `plans.yaml` "LOCKED prices": Consumer US$15/월, US$150/년 + Customer Manual, Full System Doc v2, Deck의 사업자 가격 (아래)
- 가격 (USD 기준, 현지 통화로 표시). 출처: Customer Manual, Full System Doc v2, Deck, Archive/Subscription Document(보관본)
  - Consumer: USD 15/월 또는 USD 150/년, 30일 무료 체험 (카드 선등록, 31일차 과금) · "LOCKED"
  - Agent Starter: 약 USD 500/년 (중개 수수료 분배 30%)
  - Agent Professional: USD 149/월 또는 USD 1,490/년 per seat (분배 20%, 건당 상한 약 USD 7,500). 벤치마크 199/1,990에서 낮춤
  - Agency 좌석 (권장가): 1-5명 USD 1,490 · 6-20명 1,341 · 21-50명 1,192 · 51-100명 1,043 (좌석/년), 100명 초과 별도 견적
  - Trades: Basic 약 USD 500/년, Priority 약 USD 1,000/년 + 수주 시 계약금액의 8% (대형 공사 5%) · "LOCKED"
  - 은행: 12개월 무료, 이후 연 USD 12k-25k (소형) / 40k-100k (중형) / 150k-300k (대형) + 법이 허용하면 대출액의 약 0.2-0.4%. 미국은 RESPA 때문에 신청 건당 USD 30-100 정액 (상한 약 290)
  - 보험사: 보험사별 협상 수수료 (벤치마크 없음)
  - 10개국 현지 가격표 있음 (예: 호주 Consumer A$22.99/월, 한국 ₩21,000/월, 일본 JP¥2,400/월). ECB 2026-11-20 환율 기준 반올림, 권장가
- 수익원 9개 (Model 1-7 + trades 구독 + trades 수수료)
- 덱의 수익 예시: 호주 USD 200만 주택 1건에 Plotara 수입 약 USD 19,150-26,810 (덱 스스로 "Illustrative, not a forecast"라고 명시)
- 경쟁 비교 (덱): Zillow 15-40%, Redfin 33-40% 대비 20% 분배, Checkatrade/NoCowboys 대비 trades 가격. 벤치마크 자료 원본은 폴더에 없음
- "10 countries · 10 currencies · 9 revenue streams · 10 milestones built"
- HTML 요약: "211 Automated tests passing, 95% coverage" (M1-M10 시절 코드 기준, 현재 코드는 143개/93%)
- 피처 카탈로그(보관본, 호주판) "market gap" 소구: 권장 매입가, 연간 유지비 전체, AI 건물 연식, 개별 부동산 5년 성장 예측, 시청 도면/인허가 한 파일에

#### 규정/컴플라이언스 주장
- 문서가 스스로 "LEGAL REVIEW REQUIRED" 를 거의 모든 수익 기능에 붙임 (검증 안 됨을 인정)
  - 중개 수수료 분배: 미국 RESPA 8조, 주별 중개 면허 (Plotara가 중개 법인 면허가 필요할 가능성 명시), 호주 NSW 수수료 공유 규정, 말레이시아/일본/한국 수수료 상한
  - 은행 수수료: CFPB 2023 자문의견 (순위 중립), 각국 신용중개 면허
  - 보험 판매 면허, 매물 수집(스크래핑) 관련 각국 법, 집주인 연락 (TCPA, DNC, Spam Act, PECR, CASL)
  - 개인정보: CCPA/CPRA, PIPEDA, Quebec Law 25, UK GDPR, 호주 Privacy Act 1988, NZ Privacy Act 2020, 말레이시아 PDPA, 중국 PIPL, 인도 DPDP Act 2023, 일본 APPI, 한국 PIPA
  - 데이터 상주: 나라별 셀, 중국은 21Vianet Azure. 코드에서 셀 간 격리 테스트 있음 (로컬 테스트 수준)
- 문서 스스로 "Summary for design only, not legal advice", "가장 큰 법적 리스크: 스크래핑으로 집주인 이름/번호 수집"이라고 씀
- 시세/예측 관련 면책: "Valuations, forecasts and loan figures are indicative estimates, not financial advice or a formal valuation" (카탈로그), "Equity figures are estimates, not loan approval or financial advice" (매뉴얼), 코드 best_price에도 "not financial advice" 노트
- 하지만 "Recommended best purchase price", "walk-away price", "5-year growth forecast", 은행 "best-fit" 추천은 내용상 금융/투자 조언 성격 → 국가별 금융자문/신용지원 면허 이슈 (문서도 equity builder에 LEGAL 표시)
- 인증(ISO, SOC2 등) 주장은 없음. 보안 점수 "Defender secure score ≥ 90%"는 목표(exit criteria)일 뿐

#### 코드 실제 상태
- 스택: Python 3.12 FastAPI, SQLAlchemy, Alembic, PostgreSQL/PostGIS, Redis, Celery, Next.js 14 웹, Terraform(Azure + AWS), Helm, Argo CD, Kyverno. 문서와 일치
- 테스트: README "143 tests, 93% coverage". 실제 test 함수 132개 + parametrize → 143 근처로 맞음. 웹 테스트 5개 (routing 1, i18n 4). .coverage 파일 포함. 실행은 안 함(규칙)
- 배포: 전혀 없음. `README.md`: "phases P1-P11 built and test-verified locally (nothing deployed)"
- 정직한 갭 목록 (`docs/ACCEPTANCE.md`): "Web pages use demo data", "Nothing is deployed", "Real partners (banks, insurers, payment, telephony, geocoding, feeds) are sandbox plugins"
- 데이터 소스 (나라/계획 데이터): 실제 API 연동은 사실상 0
  - 실제 외부 호출은 환율 하나: `plugins/fx_ecb/plugin.py` → https://api.frankfurter.app (ECB 환율)
  - 매물 피드 `plugins/sample_au_feed`, `sample_au_feed_b`: "(sandbox)", 하드코딩 레코드 2건 (Brunswick 멜버른 주소, 가짜 이름 "Jane Citizen")
  - 은행/보험/결제/번호마스킹/면허조회: 전부 `sample_*` / `sandbox_*` 플러그인
  - 부동산 데이터 `services/core_api/app/modules/property/seed.py`: "Deterministic demo data ... synthetic, no real people". 멜버른 3개 동네에 랜덤 생성. zoning은 전부 "General Residential" 고정, 건물 연식/지붕 연식/높이는 random.randint
  - Cotality(RP Data), PropTrack, Domain 등 문서에 나온 라이선스 데이터: P11 코드에 없음. 보관본 M10 zip에 `au_domain`, `au_title_qld`, `council_rates`, `au_council_archive_brisbane`, `mock_vendor` 플러그인이 있었고 모두 `fixtures/recorded.json` 기반 (녹화된 가짜 응답)
  - 웹 `web/lib/demo.ts`: "Demo content used until the cell APIs are deployed". 매물 6건, 포트폴리오, trades 전부 하드코딩
- 시세 추정 실체: `modules/property/analytics.py` = 비교 사례 중앙값에 면적/방수/대지 보정하는 단순 공식 ("Hedonic-lite AVM"), 성장 예측 = 연도별 중앙값 로그 회귀 CAGR, 권장가 = 추정치 범위에서 단순 비율. ML 모델 아님
  - `docs/AI.md`는 "Valuation (AVM): Gradient boosting (P5)"라고 써서 코드와 불일치
- "AI 건물 연식/지붕 연식/항공사진 분석", "사진으로 상태 보정 가치", "사진으로 비슷한 집 찾기": 해당 코드 없음 (DB 필드만 있고 시드 값은 랜덤)
- OCR: DB에 "OCR-extracted" 필드만 있고 P11에 OCR 처리 코드 없음 (AI.md에 PaddleOCR 계획만)
- AI: `config/ai_models.yaml`에 자체 호스팅 Qwen2.5-7B, Groq/Cerebras/Gemini 무료 티어 라우팅 설정. 테스트는 MockTransport. "Claude, Grok, ChatGPT, Kimi, eBay, Amazon 연동" 코드는 없음
- 법률 잠금: `config/country_profiles.yaml` 모든 나라 `owner_contact: false, listings_aggregation: false, agent_commission_share: false`
- 판정: **코드 있음** (꽤 정돈된 백엔드 뼈대 + 로컬 테스트 통과 주장, 하지만 데이터·파트너·AI 분석 전부 샘플/합성, 배포 0, 웹은 데모 데이터). 수익/권한/격리 로직만 보면 "코드 일부 동작"에 가깝지만 제품 핵심(실제 부동산 데이터, 분석)은 없음

#### 근거 없거나 문서끼리 안 맞는 부분
- **허브 현재 설명과 제품이 안 맞음**: 허브 desc "Analyse a site, see what can be built on it and spot the risks before you commit"는 개발 부지 타당성 검토(feasibility) 툴처럼 읽힘. 문서/코드 어디에도 "무엇을 지을 수 있는지" 분석(건축 가능 규모, 용적률, 계획 규제 해석), 리스크(홍수/산불 등) 분석 기능 없음. zoning은 필드 하나("General Residential")뿐. 실제 제품은 구매자용 부동산 정보 + 거래 마켓플레이스
- 테스트 수: HTML 요약 211개/95% vs 코드 README 143개/93% (M1-M10 구버전 vs Azure 재작성본)
- 빌드 단계: 클라우드 문서 P1-P8 vs 코드 P1-P11 (번호와 내용 다름)
- "M1-M10 built" 라고 하지만 현재 코드는 v2에서 "fresh rebuild"로 M1-M10 동작을 다시 구현한 것 (ACCEPTANCE #1). 원래 AWS 코드는 보관됨
- 국가 수: Subscription Document(보관본) "7 countries", Full System v2 / 매뉴얼 / 덱 "10 countries"
- 인프라: Full System v2 본문에 "AWS Terraform ... ap-southeast-2" 라고 남아 있고 현재는 Azure
- AVM: AI.md "gradient boosting" vs 코드 단순 공식. 덱 "AI valuation"
- 피처 카탈로그의 "AI building age/roof age/property shape from aerial imagery", "condition-adjusted value from photos", "conversational AI search", "look-alike properties": 코드 없음
- AI 파트너 목록에 "Claude"와 "Anthropic"이 따로 적힘, 수익 모델 7(AI/쇼핑 플랫폼 제휴 수익)은 근거 없음
- 경쟁사 가격 벤치마크 문서("Plotara Subscription Pricing Benchmark" 등)는 폴더에 없음
- "Recommended prices are based on Plotara's benchmarks" 권장가와 "LOCKED" 확정가가 섞여 있음 (Agency/은행/중개 분배는 권장, Consumer/Agent/Trades는 확정)
- Azure 비용 예시: 운영 단계 월 USD 110,000-190,000 같은 큰 숫자 (추정치)

#### 이름 / 브랜딩
- Plotara, Plotara (PropertyHub), "Plotara PropertyHub"(목업 로고)
- 도메인: plotara.com.au (목업, "design mockup, not live"), plotara.com (코드 JWT issuer, 에러 URL), auth.plotara.com
- 사람: Azeezur Rahaman, Director (HTML 요약 하단), "Prepared for Zubair" (Subscription Document)
- 예시 주소: "2 Boston Court, Varsity Lakes QLD" (목업)
- 웹 앱 헤드라인(코드 dict.json): "Find it, finance it, fix it up." / 목업 헤드라인: "Know any property, inside and out."
- 언어: en, zh-CN, ja, ko (웹 사전)

#### 다른 Formee 제품과 겹침
- Sales (BlueGen/Pulse): "AI calling and email", 중개인 리드/프로스펙팅/인박스 기능이 세일즈 툴과 겹침
- 다른 제품과 비슷한 패턴: 10개국 셀/데이터 상주, 플러그인 SDK, "M1-Mn" 마일스톤 → 같은 AI 생성 방식으로 보임
- 시공 마켓(builders, 건축가, 엔지니어) + 워크스페이스 "Construction company" → 건설 관련 제품이 있다면 겹침
- 허브 Real Estate 카테고리에 두는 것은 맞음

#### 사이트 배치안

##### Tool row (Real Estate 산업 페이지)
- name: Plotara
- chip: Plotara
- summary: Property research, finance and renovation in one place
- desc (현재 문구 교체 제안): Research any property, see what it may be worth and what it costs to own, then compare loans and get quotes from trades.
  - 현재 문구("see what can be built on it")는 기능 근거 없음. 유지하려면 CEO가 개발 타당성 기능을 정의해야 함
- highlights
  - [Property file, "Sales history, building details, records and zoning on one page", file-text]
  - [Value estimate, "An indicative price range from comparable sales, with its sources", chart-scatter]
  - [Finance and trades, "Compare loans and get renovation quotes from verified trades", hand-heart] (또는 calculator)

##### Tool page
- hero desc: Plotara brings the facts about a property together, from sales history and building details to running costs, so buyers, owners and investors can decide with more context, then move on to finance, insurance and renovation without switching sites.
- journey: flow (5단계)
  1. Search · chips: Search, Listings
  2. Research the property · chips: Property, Records
  3. Check the numbers · chips: Valuation, Finance
  4. Finance and insure · chips: Loans, Insurance
  5. Improve · chips: Trades, Quotes
- 4 features
  1. Property file
     - text: Every property gets one page with its sales history, building details, council records and zoning, each fact labelled with its source.
     - checks: Sales and listing timeline · Building age, size and roof details where data exists · Permits and drawings kept in one file
     - visual: 부동산 상세 카드 (필지 도형 + 타임라인 + 출처 라벨)
  2. Value and cost estimates
     - text: See an indicative value range from comparable sales, likely rent and the yearly cost of owning, clearly marked as estimates.
     - checks: Low, likely and high range · Rent and gross yield · Rates and outgoings in one figure
     - visual: 범위 막대(low/likely/high) + "Estimate, not financial advice" 라벨
  3. Portfolio and equity
     - text: Track every property you own at home or abroad with its loans, and see estimated equity in your own currency.
     - checks: Loans tracked per property · Totals in your currency · Lenders listed by fit and cost, not by who pays
     - visual: 포트폴리오 카드 리스트 + 통화 선택
  4. Trades marketplace
     - text: Ask builders, architects and engineers for quotes, share only the property details you choose and compare offers side by side.
     - checks: You choose what to share · Reviews only from completed jobs · Free for customers
     - visual: 견적 비교 표 (3개 업체)
- 4 ai cards
  - sparkles · Plain-language search · Describe what you need and get matching properties
  - file-check · Form pre-fill · AI fills loan and insurance forms, you confirm every field
  - mail · Drafting help · Draft messages to agents, lenders and trades from your inbox
  - shield-check · Data stays local · Personal data is processed in your own country's region
- 3 extra audience cards
  - Agents and agencies · Get buyer and seller leads, branded reports and one inbox for calls and email. · photo: 중개인이 태블릿으로 고객에게 설명
  - Trades and professionals · Receive quote requests that come with the property's floor area, age and plans. · photo: 도면 보는 건축가/빌더
  - Banks and insurers · Receive pre-filled applications and quote requests through a partner portal. · photo: 은행 상담 데스크
- 5 FAQ
  - Q: Is the value estimate a formal valuation? · A: No. It is an indicative range from comparable sales. It is not a formal valuation or financial advice.
  - Q: Which countries are covered? · A: Plotara is planned for multiple markets. Coverage and data depth will differ by country, and some features need local approval first.
  - Q: Where does the property data come from? · A: From licensed data providers, partners and public records where available. Each fact shows its source.
  - Q: Can I contact the owner directly? · A: Only where the owner has agreed, through a masked number or through their agent.
  - Q: How do banks get ranked? · A: By fit and total cost. Partners cannot pay to rank higher.
- 빼야 할 주장 (claims to leave out)
  - "See what can be built on it", 개발 타당성/리스크 분석 (기능 없음)
  - "AI valuation", "Recommended best purchase price", "walk-away price", "5-year growth forecast" 를 전면 소구로 쓰지 말 것 (투자 조언 리스크 + 실체는 단순 공식)
  - "AI building/roof age from aerial imagery", "condition-adjusted value from photos", "look-alike properties" (코드 없음)
  - "10 countries live", 국가 수 숫자, "every address", "in seconds"
  - 테스트/커버리지 숫자 (211/95%, 143/93%), "10 milestones complete"
  - 중개 수수료 20% vs Zillow/Redfin 비교, 수익 예시 금액, 은행/보험 파트너 실명
  - "Call the owner directly" (법률 잠금, 모든 나라 off)
  - Claude/ChatGPT/Grok/eBay/Amazon 연동
  - 가격 (Consumer USD 15 등): CEO 확정 전에는 노출하지 않는 것을 권장

#### CEO에게 확인할 것
- 허브 설명 "what can be built / spot the risks"를 유지할지? 유지한다면 개발 부지 분석 기능을 새로 정의하는 것인지, 아니면 위 제안처럼 구매자용 부동산 정보 플랫폼으로 설명을 바꿀지
- PropertyHub → Plotara 이름 변경 이유와 PropertyHub를 아예 버린 것인지 (목업 로고에 아직 남아 있음)
- 첫 출시 국가 (문서는 10개국, 실제 샘플은 호주 멜버른/퀸즐랜드)
- Cotality(RP Data)/PropTrack 등 데이터 라이선스 실제 계약 여부 (문서에 "licensed data already in M3"라고 하지만 코드는 녹화 fixture)
- 가격을 허브에 공개할지, LOCKED 표시 가격이 최종인지
- 권장 매입가/성장 예측을 금융 조언 규제 관점에서 어떻게 표현할지 (법률 검토 여부)
- 데모용 웹(Next.js)을 허브에서 링크할지 (데모 데이터, 배포 안 됨)

#### 가장 큰 리스크
- 허브 문구가 실제 없는 "부지 개발 분석"을 약속하고, 실제 핵심(시세·성장 예측·권장가)은 단순 공식 + 합성 데이터인데 금융 조언처럼 보일 수 있음


### 2-26. Primeform (Primeform + Primeform Build - Phases 1-9 (Shared))


#### 읽은 파일
- 폴더: `Others/Primeform/`, `Others/Primeform Build - Phases 1-9 (Shared)/`
- Shared 폴더(최상위 + Primeform/ 안의 사본)는 Code/phase1..9 와 바이트 동일 (사용자 확인). 별도 제품 아님, 하나로 취급.
- 전부 읽음(텍스트 변환): Primeform_Blueprint.pdf (v1.1, 23p), Primeform_Feature_Stack.pdf, Primeform_Investor_Deck.pdf (27 slides), Primeform_Tech_Stack_and_System_Architecture.docx, Primeform_Cloud_Architecture.docx
- 부분/스팟체크: Investor_Deck.pptx (27 slides, pdf 와 동일 확인), Tech_Stack pdf, Cloud_Architecture.pdf, Social_Connectors_Design.pdf (앞부분 + grep), Kit_Shop_Design.pdf (앞부분 + 스폰서 tier 표 + grep)
- Code/: primeform-phase15.zip 전체 압축 해제 (1,616 files). 나머지 phase1..14, phase2-progress, phase4b 는 `unzip -l` 만 (345 → 1,616 files 로 누적 증가, 같은 repo 의 단계별 스냅샷)
- Archive/: ls 만. 구버전 Cloud_Architecture, Investor_Deck, Tech_Stack (11/21 22:37~22:43). 현행 문서와 같은 날 몇 시간 전 버전. 열지 않음.
- 언급만 된 원본 "AI Sports Apps Global Benchmark (40 apps, 22 Nov 2026)" 은 폴더에 없음. 근거 확인 불가.

#### 무엇인지 / 누구를 위한 것인지
- 여러 종목용 AI 스포츠 클럽 플랫폼 (앱 + 웹). 태그라인 "Peak form, every sport."
- 한 선수의 기록을 주니어부터 시니어까지 한 곳에 모으고 (영상, 웨어러블, 컨디션, 의료 기록), 그걸로 "오늘 훈련 / 휴식 / 출전 / 선발" 판단을 설명과 함께 제안. 클럽 운영 (회원, 회비, 쇼핑몰, 스폰서) 까지 포함.
- 구매자: 아카데미, 클럽, 학교, 리그 (테넌트 = 요금 내는 조직 단위). 리그 밑에 여러 아카데미가 각각 독립 테넌트로 붙음.
- 사용자 역할: 선수(아이 포함), 부모/보호자, 코치, S&C·물리치료·의사(의료), 분석가/스카우트, 클럽 관리자, 리그 관리자, 스폰서/브랜드. (덱은 7 roles, Tech Stack 과 코드는 9 roles)
- 용어
  - Sport Pack: 종목별 설정 묶음 (포지션, 지표, 규칙, 이벤트, CV 모델). 엔진은 공통, 종목은 팩으로 추가.
  - LTAD: Long-Term Athlete Development, 연령/성장 단계별 육성 모델 (Sport for Life, 캐나다).
  - PHV: peak height velocity, 사춘기 최대 성장기. 이 시기 부하 제한.
  - ACWR: acute:chronic workload ratio, 최근 1주 부하 / 4주 평균. 부상 위험 지표로 흔히 씀.
  - RTP: return-to-play, 부상 후 복귀 단계.
  - RSTP: FIFA 선수 이적 규정 (미성년 이적 제한 Art. 19).

#### 핵심 특징 / 주요 기능
- 덱 기준 12 feature categories (Feature Stack 은 17 categories, 263 features, 43 ★differentiators)
  - Training & development, Performance analytics, Endurance & fitness, Skill assessment, Injury prevention & recovery, Medical & support, Selection & match tactics, Opposition scouting, Nutrition, Mental performance, Fan & club management, AI recommendations (+ Feature Stack 추가: Accounts & roles, Merchandise & kit shop, AI communication, Social media integration, AI assistant)
- 대표 기능
  - Youth & Junior Training Schedule: 연령/성장 단계별 계획, 성장기 부하 cap, 부모/코치 대시보드
  - Match-Day Squad Selection: 20명 중 선발 11 + 벤치 6~7 추천, 선수별 이유, 코치 override
  - Rest / Modify / Play 카드: 이유 top 3 + 신뢰도
  - Opposition scouting, 영상 기반 선수 ID / 트래킹 / 포즈
  - LLM Coach Assistant: 클럽 데이터에 근거한 답변 + 인용
  - Tenant Suite: 아카데미별 브랜드 사이트/포털, 회원·시즌·회비, 리그 통합 뷰
  - Academy Player Marketplace + 이적/임대 계약 템플릿
  - Commerce: 아카데미 굿즈 스토어, 50~150 브랜드 마켓플레이스, 외부 쇼핑몰 가격 비교 + 제휴 링크, 스폰서십, 기부
  - Social connectors: Facebook, Instagram, TikTok, Xiaohongshu (덱). Tech Stack/코드는 X, YouTube 추가
  - Wearables (연동 대상): Catapult, STATSports, WHOOP, Garmin, Oura, VALD, Polar, KINEXON, Apple/Google Health, Hudl/Veo 영상
- Phase 정리: 전부 **빌드 단계** (제품 모듈 아님). 제품 모듈은 Blueprint 의 M1~M16.
  - 코드 BUILD_PLAN revision 2 (15 phases + 4b), 모두 "Done" 표기
  - 1 Foundations, identity, tenancy
  - 2 Tenant Suite A: self sign-up, 구독, Stripe 결제
  - 3 Tenant Suite B: 브랜드 공간, 회원 관리
  - 4 Tenant Suite C: 스폰서·기부·광고·아카데미 굿즈
  - 4b 모바일 앱 shell (Expo)
  - 5 Sport Packs (30개)
  - 6 Youth & Junior schedule
  - 7 Squad selection, scouting, injury-risk v1
  - 8 Ingestion (데이터 수집)
  - 9 Analytics, medical, wellbeing, nutrition
  - 10 Video & CV
  - 11 Player Marketplace + 계약 템플릿
  - 12 Real-time & engagement (메시지, 라이브, 소셜)
  - 13 LLM Coach Assistant
  - 14 Commerce (브랜드 마켓, 가격 비교, 제휴)
  - 15 Monetisation BI & 리전 확장, DR
  - 문서상 로드맵은 별개: 덱 5단계 (1 MVP 5 sports, 2 Tenant & pay, 3 Commerce, 4 Sponsor & AI, 5 Full 30 sports), Cloud doc P0~P12 (13 build phases). 코드는 문서 순서를 바꿔 테넌트/결제를 먼저 구현.

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (두 벌: 덱 $49~$1,999 vs 코드 $29/79/199/999. 허브·피그마는 코드값)
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 자체 요금제, 연간 = 월 × 10(2개월 무료)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Primeform** | Grassroots | $29 | $24 | $290 | 2 months free | 14-day free trial |
| | Club | $79 | $66 | $790 | | |
| | Pro / Academy | $199 | $166 | $1,990 | | |
| | Elite / League | $999 | $833 | $9,990 | | Talk to Our Team |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **있음 (두 벌).** Investor Deck "Tenant tier subscriptions $49~$1,999/mo" (Grassroots, Club, Pro/Academy, Elite) vs 코드 PRICING.md $29/79/199/999. Cloud Architecture의 월 $3,388 / $19,312 / $125,558는 운영비 추정이지 판매가 아님
- "30 sports" 검증
  - Blueprint: 브리프는 "23 sports" 였는데 목록에 30개가 있어 30 으로 함 (Blueprint p1 Scope note). 목록 30개 명시.
  - 덱 슬라이드 12 분류 합계 7+4+6+7+4+2 = 30 맞음. 코드 `sportpacks/sp.*` 30개 존재.
  - 단, 코드 sportpacks/README: "All 30 are draft_requires_review (OPEN-7)" 그리고 "Hockey is field hockey; ice hockey would be" 별도 팩. 덱은 NHL 을 리그 타깃으로 적음.
  - 팩 깊이 차이 큼: football 637 lines, darts 181, surfing 205. MVP 는 5 sports (football, basketball, Aussie rules/rugby, cricket, netball).
  - 덱 표기 혼재: "30+ sports" (slide 1, 3) 와 "30 sports at launch" (slide 12). 실제 출시 계획은 MVP 5 sports.
  - 결론: "30 sports" 는 Sport Pack 설정 파일 기준으로는 맞고, "30 sports 를 완전히 지원" 은 아님. 허브 문구는 "Built for 30 sports" 정도가 안전.
- 시장 숫자: 덱/Blueprint 에 시장 규모(TAM) 숫자 없음. Blueprint 가 직접 "no market-size figures because none were sourced" 라고 씀. 덱 slide 4 는 정성 표현만 ("fast-growing").
- 비교 근거: "40 benchmarked apps across 7 regions, checked 22 Nov 2026" (덱 slide 13). 벤치마크 원문 없음.
- 덱 가격 (slide 21, 전부 "ILLUSTRATIVE ONLY"):
  - Tenant tier subscriptions $49~$1,999/mo
  - Transfer facilitation fee 5%, Sponsorship platform fee 10%, Donation fee 3%, Merch take rate 15%
  - 리그 revenue share 예시 10% / 15% / 20% (slide 19, illustrative)
- Kit Shop doc 스폰서 tier (ILLUSTRATIVE): Free US$0, Featured US$150~400/club/mo, Exclusive US$1,000~5,000+ or negotiated, League add-on negotiated
- 코드 `docs/PRICING.md` (price book 2026-12, "Client decision ... OPEN-18 closed 22 Nov 2026"):
  - USD/월: Grassroots 29, Club 79, Pro/Academy 199, Elite/League 999. 연간 = 월 x 10
  - AUD: A$45 / 119 / 299 / 1,499 (GST 포함). GBP £24/65/159/799, EUR €27/75/185/929, MYR RM129/349/879/4,399 등 8개 통화
  - 비USD 가격은 "for client approval"
  - 결제 플랫폼 수수료: Grassroots 2.5%, Club 2%, Pro 1.5%, Elite 1% (기부 1%/0.5%), 상한 10%
- 클라우드 비용 추정 (덱 slide 24, Tech Stack 표): Small 20 clubs ≈ USD 3,388/월, Medium 300 clubs ≈ USD 19,312/월, Large 3,000 clubs ≈ USD 125,558/월. Azure 공개 단가 기준 추정.
- 런칭 시장: Australia, UK, Malaysia, 아시아 → 이후 USA, Canada, Europe (덱 slide 25)

#### 규정/컴플라이언스 주장
- 아동 개인정보: COPPA (미국 13세 미만), GDPR Art. 8 / GDPR-K (13~16), UK Age Appropriate Design Code, Australian Privacy Act, PDPA (SG/MY), PIPEDA, China PIPL (Xiaohongshu). 전부 "설계 반영" 수준. 인증/감사 받은 것 없음.
- 결제: PCI DSS 는 Stripe 위임 (PCI SAQ A, 카드 데이터 미저장). Primeform 자체 인증 아님.
- 이적: FIFA RSTP Art. 19 미성년 이적 체크. 코드 DECISIONS D-P11-5 "not legal advice", 템플릿은 변호사 검토 전 워터마크.
- Safeguarding: WWCC (호주), DBS (영국) 코치 체크 기록, 1:1 성인-아동 채팅 금지, 부모 참조.
- 광고: UK CAP Code, AANA, US CARU 언급 (Kit Shop).
- 모든 문서가 LEGAL REVIEW / OPEN 표시를 많이 둠. 코드 README: "Every safeguarding, medical, legal, sport-science and nutrition rule is marked for review by qualified people." 즉 검증 안 됨.
- 상표: Blueprint 가 "trademark ... have not been checked" 명시.

#### 코드 실제 상태
- 스택: Python 3.12 + FastAPI 마이크로서비스 26개 (`services/` 27 폴더 중 `_template` 제외), libs 6개 (pf-core, pf-auth, pf-tenancy, pf-events, pf-payments, pf-sportpack, pf-testing), PostgreSQL RLS, Next.js 15 web, Expo/React Native mobile, Terraform/Helm/Flux, k6 loadtest. Python 약 32.8k lines, TS 약 3.5k lines.
- 테스트: README "295 passing on PostgreSQL 16". 실제 `def test_` 231개 + web/mobile `it/test(` 22개 = 253. 파라미터화 고려하면 대략 맞을 수 있음. 실행은 안 함 (규칙상).
- README 자체 고지 (`primeform/README.md` Known limitations):
  - "**Never deployed.** Terraform ... has not been planned or applied against Azure."
  - "External providers simulated: Stripe (simulator ...), Entra External ID, e-signature, push, social networks, retailer feeds, the LLM provider, and the CV model."
  - "Mobile app ... has never run on a device"
  - 스케줄 잡(dunning, purge 등)은 CronJob 으로 연결 안 됨
- 시뮬레이션/가짜 구현 근거
  - `services/engage-svc/app/services/adapters.py`: `class FakeSocial` (facebook, instagram, x, youtube, tiktok, xiaohongshu 를 리스트에 append 만 함), `NotificationHubsPush.send` → `raise NotImplementedError`
  - `services/assistant-svc/app/services/llm.py`: `class FakeLLM` "Deterministic planner/answerer ... no external calls" (정규식으로 질문 분류). PHASE13_STATUS: "No real model was called ... the Anthropic adapter is untested"
  - `docs/PHASE10_STATUS.md`: "COMPLETE (CV model simulated)", "No detection/pose model runs here: CV results are posted by tests"
  - `docs/PHASE8_STATUS.md`: "Real vendor APIs (Catapult, STATSports, Polar, Garmin, Strava): only the neutral CSV and signed-push formats". 즉 웨어러블 실제 연동 0개.
  - `docs/PHASE7_STATUS.md`: injury-risk v1 = ACWR 임계값 규칙 (ML 아님), thresholds 는 sport-science review 필요 (OPEN-7)
  - `libs/pf-payments/.../fake.py` FakeProvider (Stripe simulator), `consent-svc` StubCardCheck, `market-svc` FakeSigner (전자서명), `site-svc` FakeDomainProvider
- 실제로 동작하는 부분(문서상 테스트 통과): 테넌트 격리/RLS, 역할 권한, 보호자 동의 원장, 구독/요금/수수료/원장 계산, 회원·시즌, 굿즈 재고 체크아웃, Sport Pack 검증, 유소년 부하 cap 엔진, 선발 최적화 (Hungarian), 부하 지표 계산 (ACWR, EWMA), 뇌진탕 복귀 단계, 영상 blur (실제 ffmpeg), 메시징 안전 규칙.
- 판정: **코드 일부 동작** (규모 큰 백엔드 + 테스트 있고 문서상 통과. 단 AI/CV/LLM/웨어러블/소셜/결제 외부 연동은 전부 가짜, 배포 이력 없음, 실제 사용자 없음)

#### 근거 없거나 문서끼리 안 맞는 부분
- 가격: 덱 $49~$1,999/mo vs 코드 PRICING.md $29~$999/mo. 수수료도 덱 sponsorship 10%, donation 3%, merch 15% vs 코드 1~2.5%. 덱 transfer fee 5% 는 코드 가격표에 없음.
- 서비스 수: 덱 "16 FastAPI microservices" vs Tech Stack/Cloud "46 FastAPI services" vs 코드 26개. (Blueprint 의 16 은 "product modules")
- 역할: 덱 7 roles vs Tech Stack/코드 9 roles
- 기능 카테고리: 덱/Tech Stack 12 vs Feature Stack 17
- 리전: 덱/Tech Stack "5 home regions" vs 코드 README "Six production stamps (aue, sea, uks, weu, eus, cac)"
- LLM: 덱 "Multi-LLM routing: ChatGPT, Grok", Tech Stack "Azure OpenAI by default" vs 코드 Anthropic adapter (미검증) + FakeLLM
- 결제: Kit Shop doc "Stripe / Adyen" vs Tech Stack/코드 Stripe 만
- 소셜: 덱 4개 플랫폼 vs Tech Stack/코드 6개 (X, YouTube 추가). Social Connectors doc 은 Xiaohongshu 공식 publish API 없음 (수동 hand-off) 이라고 씀, TikTok 은 앱 감사 전 SELF_ONLY 제한.
- 빌드 단계: Cloud doc 13 phases (P0~P12) vs 코드 15 phases + 4b (순서 재배치)
- 종목: "30+ sports at launch" vs MVP 5 sports, 30 팩 모두 draft. Hockey = field hockey 인데 NHL 을 타깃 리그로 표기.
- Cloud docx 안에 템플릿 잔재 "{svc_count()} services" (Cloud_docx, Cloud pdf, Tech_Stack 각 1회) → AI 생성 문서 검수 안 된 흔적
- 덱 slide 2 "No sourced youth or grassroots app gives an injury-risk forecast", slide 13 경쟁사 비교: 원본 벤치마크 미첨부
- 파트너: Catapult, WHOOP, Nike, AC Milan, Man United, LA Lakers, Premier League, NBA 등 전부 "targets only, no partnerships" (덱, Kit Shop doc 명시). 
- 코드 PRICING 은 "Client decision" 이라는데 덱은 "illustrative, not set" 이라 어떤 게 최신 결정인지 불명

#### 사이트 배치안
##### Tool row (Sports industry)
- name: Primeform
- chip: PF
- summary: AI sports club platform built for 30 sports, from first junior session to senior squad.
  - (현재 "All-in-one AI sports app covering 30 sports." 는 "covering" 이 과장. "built for 30 sports" 권장)
- desc: Training load, youth development, match-day selection and club operations in one place, with every AI suggestion explained and the coach always deciding.
- highlights
  - [Youth to senior pathway, Age- and growth-aware plans that cap load during growth spurts., graduation-cap]
  - [Explained match-day picks, Starting line-up and bench suggestions with a reason for every player., list-checks]
  - [One club suite, Members, fees, branded site, kit store and sponsors for every academy., building-2]

##### Tool page
- hero desc: Primeform brings each athlete's training load, wellbeing, video and availability into one record, then helps coaches plan sessions, pick the squad and keep families informed. Each sport plugs in through its own Sport Pack.
- journey: "flow"
  1. Set up your club: [Tenant Suite], [Membership]
  2. Add athletes and consent: [Roster], [Family & consent]
  3. Track load and wellbeing: [Load dashboard], [Wellness check-in]
  4. Plan and pick: [Youth schedule], [Squad selection]
  5. Run the club: [Kit store], [Sponsors]
- features (4)
  1. Youth & Junior Training Schedule
     - text: Plans by age and growth stage, with weekly load caps across every team a child plays for.
     - checks: Growth-phase badge for each athlete · Combined load across school, club and academy · Separate parent and coach views
     - visual: 주간 캘린더 + 녹/황/적 부하 바 + "growth phase" 뱃지
  2. Match-Day Squad Selection
     - text: Suggests a starting line-up and bench for each fixture and explains every pick.
     - checks: Availability and injury status built in · Plain-language reasons per player · Coach can swap any pick
     - visual: 포메이션 보드에 11명 + 벤치, 선수 카드에 "starts because..." 툴팁
  3. Load, readiness and return-to-play
     - text: Daily load and wellbeing turn into clear rest, modify or play suggestions for staff to review.
     - checks: Workload trends per athlete · Staged return after injury · Clinical notes limited to medical staff
     - visual: 선수별 부하 라인 차트 + Rest/Modify/Play 카드
  4. Club suite and commerce
     - text: Each academy gets its own branded portal for members, fees, kit and sponsors.
     - checks: Membership types, seasons and fees · Kids request kit, parents approve and pay · Sponsor placements with reports
     - visual: 아카데미 브랜드 포털 홈 + 굿즈 스토어 카드
- ai cards (4)
  - [sparkles, Coach assistant, Ask about your squad in plain words and get answers with sources.]
  - [activity, Load insights, Spots workload spikes and flags who may need a lighter session.]
  - [image, Video review, Tag clips and blur faces of players without consent before sharing.] (CV 자동 추적 문구는 빼기)
  - [megaphone, Safe club messages, Drafts updates for parents and keeps a parent copied on youth chats.]
- extra audience cards (3)
  - [Parents & guardians, One view of your child's schedule, load and consents across every team., 부모가 휴대폰으로 아이 일정 확인하는 사진]
  - [Leagues, See combined views across affiliated academies while each academy keeps its own data., 리그 관계자가 여러 팀 대시보드 보는 사진]
  - [Medical & performance staff, Injury records, return-to-play steps and availability in one secure place., 사이드라인 물리치료사 사진]
- FAQ (5)
  - Q: Which sports does Primeform support? A: It is built for 30 sports through Sport Packs. Football, basketball, rugby and Aussie rules, cricket and netball come first.
  - Q: Does it work without wearables? A: Yes. Teams can log sessions and wellbeing by phone or CSV. Wearable connections are added over time.
  - Q: Who makes the final call on selection or rest? A: The coach and qualified staff. Primeform suggests and explains, people decide.
  - Q: How are children's data protected? A: Parental consent is required for minors, data stays with the club, and youth messaging always includes a parent.
  - Q: How is it priced? A: Clubs and academies choose a subscription tier. Contact us for current plans.
- claims to leave out
  - "30+ sports at launch", "covering 30 sports" (팩은 전부 draft, MVP 5 sports)
  - 시장 성장률, "40 benchmarked apps" 비교표, "only app that ..." 류
  - 웨어러블/브랜드/클럽/리그 로고 (Catapult, WHOOP, Garmin, Nike, AC Milan, Premier League, NBA 등 파트너 없음)
  - "Auto player ID", "injury-risk forecast" 정확도 (CV, ML 모델 없음, v1 은 규칙 기반)
  - ChatGPT / Grok 등 모델명
  - 가격 수치 (덱과 코드 불일치), 수수료율, 클라우드 비용
  - COPPA/GDPR "compliant" 표현 (설계 반영일 뿐 검증 안 됨)
  - Xiaohongshu / TikTok 자동 게시 (공식 API/감사 제약)
  - 선수 이적 마켓 + FIFA 규정 (법적 민감, 허브에서 빼거나 FAQ 수준으로만)

#### Sportsman 과의 겹침
- Primeform 문서/코드 어디에도 Sportsman, humanoid, robot 언급 없음 (grep 확인).
- Sportsman 폴더는 하드웨어 칩/보드 가이드, Installer, Azure 배포 매뉴얼 등 (파일명만 확인). 로봇 하드웨어 제품으로 보임, Primeform 은 순수 SaaS.
- 겹치는 점: 같은 Sports 산업, 둘 다 Azure. Sportsman 이 훈련 데이터를 낸다면 Primeform 의 ingestion 대상이 될 수 있음 (문서 근거 없음, 추정).
- 기타 Formee 제품 겹침: Tenant Suite/회원/회비/결제/원장 구조는 LMS/SMS/Kids/Childcare 와 유사할 가능성. 아동 동의·safeguarding 은 Childcare/Kids 와 공통 주제. Social connectors 는 AI Social Media 제품과 기능 중복.

#### CEO에게 확인할 것
- 공식 가격: 덱 $49~$1,999 vs 코드 $29/79/199/999. 허브에 가격 노출 여부
- "30 sports" 대신 "built for 30 sports, 5 first" 표현 괜찮은지
- Sportsman 과의 관계 (같은 브랜드 패밀리? 연동 계획?)
- LLM 공급자 (Azure OpenAI vs Anthropic vs ChatGPT/Grok)
- 실제 파일럿 아카데미/클럽 있는지, 실제 웨어러블 연동 계획 시점
- 선수 이적 마켓을 허브에 노출할지 (미성년 이적 법적 리스크)
- 상표 검색 했는지 (Blueprint: 미확인)
- 브랜드 도메인 primeform.app 확보 여부 (코드에만 등장)

#### 가장 큰 리스크
- 문서는 30종목·AI 예측·웨어러블·브랜드 파트너를 크게 약속하지만 코드의 AI/CV/LLM/웨어러블/소셜 연동은 모두 시뮬레이션이고 한 번도 배포된 적 없어, 허브 문구가 과장되기 쉽다.

### 2-27. Pulse (AI Social Media)

출처: 대표님 제품 폴더가 아니라 우리 디자인팀이 직접 만드는 제품. 실제 서비스 사이트(ai.formeeholdings.com), 이 저장소(FME_AI Social Media)의 prototypes/ai-social-media, Figma "FME_AI-Social-Media" 파일 기준으로 정리.

#### 읽은 파일
- 실제 가격 페이지: https://ai.formeeholdings.com/pricing (2026-12-04 확인)
- 허브 데이터: `Formee hub (Yejin)/data.js`의 Sales and Marketing → `pulse` (external, 허브 안에 상세 페이지 없음)
- 제품 화면과 랜딩: 저장소 `prototypes/ai-social-media/` (pulse-landing 포함)

#### 무엇인지
- 브랜드를 한 번 등록(Brand Kit)하면 그 브랜드에 맞는 SNS용 이미지, 캐러셀, 영상을 AI로 만들고, 일정을 잡아 게시까지 하는 AI 콘텐츠 플랫폼.
- Formee 제품 중 유일하게 실제로 운영 중이고, 결제와 로그인을 자체 사이트에서 따로 함.

#### 누구를 위한 것인지
- 매주 SNS에 올릴 콘텐츠가 필요한 브랜드, 마케팅 담당자, 여러 브랜드를 운영하는 팀(에이전시 포함).

#### 핵심 특징
- Brand Kit: 로고, 색, 글꼴, 말투를 등록해 두면 모든 게시물에 적용.
- 크레딧 방식: 이미지 1장 1크레딧, 영상은 길이와 화질에 따라 차감. 생성 전에 비용이 보이고, 실패하면 크레딧이 자동으로 돌아옴.

#### 주요 기능
- 이미지·캐러셀·영상 생성 (영상 8s부터 30s, 최대 1080p)
- 음악 생성, 라이브러리 음성과 커스텀 음성(보이스 클론), 영상 내 보이스오버
- 콘텐츠 기획·일정·게시 (Plan and publish)
- 트렌드, 분석(Analytics), 여러 브랜드·팀원 관리

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (우리 실제 서비스, ai.formeeholdings.com/pricing, 12/04 확인)
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. Pulse 자체 요금제, Pulse 사이트에서 결제(버튼 Visit Pulse), 연간 15% 할인

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Pulse** | Free Trial | $0 once | - | - | Save 15% | 40 credits, one time |
| | Basic | $49 | $42 | $500 | | Own plans, 15% off yearly. Button: Visit Pulse |
| | Standard | $129 | $110 | $1,316 | | |
| | Premium | $299 | $254 | $3,050 | | |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **있음.** 실제 서비스 가격 페이지 (아래). 대표님 폴더 없음, 우리 제품
- 가격 (USD, 실제 사이트 기준, 2026-12-04)

| 플랜 | 월간 | 연간 (월 환산) | 연간 총액 | 크레딧 | 영상 | 브랜드 · 팀원 | 커스텀 음성 |
|---|---|---|---|---|---|---|---|
| Free Trial | $0 (1회) | - | - | 40, 1회 | 8s, 720p | 1 · 1 | 없음 |
| Basic | $49 | $42 | $500 (Save $88) | 200 / 월 | 8s, 720p | 1 · 1 | 1 |
| Standard (Most popular) | $129 | $110 | $1,316 (Save $232) | 520 / 월 | 8s, 16s, 1080p | 3 · 3 | 3 |
| Premium | $299 | $254 | $3,050 (Save $538) | 1,200 / 월 | 8s~30s, 1080p | 10 · 5 | 5 |

- 연간 결제는 15% 할인, 크레딧은 연간이어도 매달 지급.
- 크레딧 단가: 영상 8s 기준 480p 10 · 720p 20 · 1080p 48 (30s는 38 · 75 · 180), 이미지·캐릭터 이미지 1, 음악 16s 1 · 30s 2, 커스텀 음성 2, 라이브러리·업로드 음악 무료.
- 월 크레딧은 이월 안 됨, 따로 산 크레딧은 만료 없음. 추가 크레딧은 유료 플랜만 구매 가능, 자동 초과 과금 없음.

#### 규정/컴플라이언스 주장
- 가격 페이지 기준 별도 인증·규정 주장 없음. 결제와 세금 처리 방식은 Pulse 자체 사이트 안내를 따름.

#### 코드 실제 상태
- 실제 운영 중인 서비스 (다른 제품들과 달리 프로토타입이 아님). 허브 사이트에서는 외부 링크로만 연결.

#### 근거 없거나 문서끼리 안 맞는 부분
- 허브 가격 규칙과 다름: 허브 공통은 연간 20% 할인인데 Pulse는 15%. 허브 가격표의 Pulse 줄은 "Own plans on the Pulse site"로만 안내하고 있어 충돌은 없음.
- 허브의 Pulse 링크(`PULSE_URL`)가 실제 서비스(ai.formeeholdings.com)가 아니라 디자인 프로토타입 랜딩(formee-design.github.io/.../pulse-landing)으로 연결됨. 출시 전에 실제 주소로 바꿀지 확인 필요.
- 허브는 Pulse 플랜 이름을 Basic / Standard / Premium으로 같은 이름을 쓰지만 가격과 포함 내용이 공통 요금제($29 / $79 / $199)와 다름. 사용자가 같은 플랜으로 오해하지 않게 "Pulse has its own plans" 안내 유지.

#### 업종 / 겹침
- Sales and Marketing (BlueGen과 같은 산업). BlueGen은 리드 데이터·메시지 발송, Pulse는 SNS 콘텐츠 제작이라 기능 겹침 없음.

#### 사이트 배치안
- 지금처럼 허브 안 상세 페이지 없이 외부 링크 유지 (Visit Pulse).
- 가격표: "Own plans on the Pulse site" + Visit Pulse. 원하면 요약 한 줄 추가 제안:
  - "From $49/month, with a free trial of 40 credits."

#### CEO에게 확인할 것
- 허브의 Pulse 링크를 실제 서비스 주소(ai.formeeholdings.com)로 바꿀지
- Formee 계정과 Pulse 계정을 나중에 합칠지 (로그인 메모의 "운영 툴이 2개 이상일 때" 단계)
- 허브 번들(Sales and Marketing)에 Pulse를 넣을지, 계속 따로 팔지

#### 가장 큰 리스크
- 같은 플랜 이름(Basic / Standard / Premium)이 허브 공통 가격과 Pulse 가격에서 다른 뜻으로 쓰여 혼동될 수 있음.

### 2-28. Reception 24/7 (Reception 24:7, 문서·코드 안 이름은 Project Concierge)

#### 읽은 파일
- 경로: `Others_261204/Reception 24:7/` (12/04 14:40 갱신, 읽기만 함. 실행, 설치, 빌드, 테스트 안 함). 폴더 이름의 `:`는 macOS가 `/`를 셸에서 보여 주는 방식이라 Finder 이름은 "Reception 24/7"일 가능성이 큼
- `docs/` 4개 (전부 2026-12-01, 표지에 "PROJECT CONCIERGE", "Document N of 4, Version 2.1")
  - 01_Benchmarking_AI_Reception_Assistants.docx (145KB, 텍스트 84KB, 2,258줄 전부 읽음: 경쟁 10개 제품 78개 기능 매트릭스, 제품 프로필, 가격 비교, 사람 의존 기능 대체표, 기능 표시 카탈로그, 부록 6개 제품, 출처)
  - 02_System_Architecture_Design.docx (1.9MB, 전부 읽음. 스스로 "No application code is included; this is a design specification")
  - 03_Concept_Design.docx (1.3MB, 전부 읽음: 콘셉트, 페르소나, 고객 여정 J1~J9, 화면, 가격 티어)
  - 04_Stakeholder_Deck.pptx (18장, 전부 읽음)
- `logos/` jpg 9장 (A~I, 12/01 18:49~18:51) 전부 Read로 직접 열어 봄. `code/reception/logos/`의 4장(A~D)은 `logos/`의 A~D와 바이트 단위로 같음(cmp 일치)
- `code/` zip 8개를 각각 따로 푼 것 확인: concierge-phase1-scaffolding(73 files), phase2-core(93), phase3-agents(121), phase4-microsoft365(125), phase5-whatsapp(127), phase6-leadgen(134), phase7-ui(142), concierge-full(142)
  - **concierge-full.zip = concierge-phase7-ui.zip** (MD5 5b40b0c0... 동일, 압축 해제 결과도 diff -rq 차이 없음)
  - phase zip은 **누적 스냅샷**(DECISIONS 2번이 명시). 확인 결과 각 단계에서 지워진 파일 0개, 추가만 있음. 단계별 추가: 2 = engine/(대화 엔진 13파일)·studio·RLS / 3 = agents/(12파일)·channels/·hub/·`dump.rdb` / 4 = integrations/m365 / 5 = channels/whatsapp / 6 = leadgen/(4파일) / 7 = web/(index.html, styles.css, app.js)·bff·e2e 테스트. 앞 단계 파일도 단계마다 6~14개씩 수정됨
- 정독: README.md, DECISIONS.md(71개 결정), pyproject.toml, shared/plans.py, engine/llm.py(구조), web/index.html, web/styles.css 전체, web/app.js(로그인·셸·홈·빌링 부분), tests/e2e/test_browser.py, tests의 parametrize 2곳, .github/workflows/ci.yml, dump.rdb(strings)
- docx·pptx 안 그림: pptx `ppt/media` 38개(큰 그림 3개 직접 열어 봄, 나머지 35개는 3~9KB 채널·기능 아이콘이라 표본 1개 확인), Concept Design 그림 8개 전부, Benchmarking 그림 1개, Architecture 그림 10개 중 2개 직접 확인(나머지는 캡션 기준)
- 규모: 파이썬 src 약 12,100줄 + 테스트 약 2,540줄 + infra(Bicep)·마이그레이션 약 1,410줄 + 웹 685줄(app.js 532, styles.css 133, index.html 20)
- 허브 비교: 5장 기록 표 18행, 2-10 Crew OS 섹션, `formee-hub/data.js`(reception 관련 항목은 Crew OS의 Reception 에이전트 카드뿐)

#### 무엇인지
- **사람 없이 AI가 24시간 받는 프런트 데스크(가상 리셉션) SaaS.** 전화, SMS, WhatsApp, 웹사이트 채팅, 이메일(Outlook/Microsoft 365, Gmail), Teams, Facebook, Instagram, TikTok, X, LinkedIn 페이지 댓글을 하나의 AI가 받아서 답하고, 예약하고, 결제 링크를 보내고, 리드를 점수 매겨 후속 연락까지 함
- 이름 붙은 AI 에이전트 3개 + 공유 코어
  - Calling AI Agent: 인바운드 전화 전체 응대, 리마인더·후속·리드 아웃바운드 전화, 선택형 Teams/전화 연결(아무도 안 받으면 AI로 돌아와 메시지·콜백 예약), 웹사이트 음성봇
  - Communication AI Agent: 문자, WhatsApp, 웹 채팅, 이메일, Teams, 소셜 DM·댓글
  - Lead Generation AI Agent: 폼·광고·부재중 전화·댓글에서 리드 수집, 0~100 점수, 60초 안 콜백, 수신거부까지 육성, CRM 동기화, 매출 귀속
  - 공유 코어: 지식(RAG), 연락처 기억, 가드레일, 예약, CRM, 결제, 알림. 에이전트끼리 이벤트로 일을 넘기며 "사람에게는 절대 안 넘김"
- 플랫폼 AI 3개(고객이 직접 쓰지 않는 운영용): AI Onboarding Agent(웹사이트·구글 프로필 크롤링, 짧은 인터뷰로 에이전트 구성), AI QA Agent(모든 대화 채점), AI Support Agent(허용 목록 안의 수정만)
- 독특한 원칙 두 개
  - "Always connected": 에이전트와 연동에는 켜고 끄는 스위치가 아예 없음
  - "Feature visibility": 대신 기능마다 **화면 표시 토글**(36개)이 있어서, 숨겨도 에이전트는 계속 일하고 데이터는 남음. 사용자 > 역할 > 테넌트 > 기본값 순으로 적용
- **Concierge와 Reception 24/7의 관계**: 문서 4개와 코드(패키지명 `concierge`, 프로젝트명 `project-concierge`, 화면 제목 "Concierge")는 전부 "Project Concierge". Concept Design 11장이 "'Concierge' is a placeholder", 표지가 "Working name: Project Concierge (placeholder brand)"라고 명시. 폴더 이름과 로고 9장(코드 zip보다 1~2시간 뒤인 12/01 18:49~ 제작)만 "Reception 24/7 / Reception247". 로고 D의 부제가 "Professional AI reception & concierge SaaS". 즉 **같은 제품이고, Reception 24/7은 나중에 붙인 브랜드 후보로 보임**(문서 근거 없음, 확인 필요). 코드와 문서 어디에도 "Reception 24/7" 문자열 없음
- 위치: 1차 시장 말레이시아(KL·Selangor 페르소나, BM·영어·중국어·타밀어, Azure Southeast Asia 1순위) + 서구 시장 1곳. 가격은 USD 기준, MYR·SGD·AUD 가격표 자동 생성 예정

#### 누구를 위한 것인지
- 사장이 직접 운영하는 서비스업과 여러 지점 서비스업: 클리닉, 치과, 미용실·스파, 설비·배관 같은 현장 기술업, 부동산, 법률·전문 서비스, 교육 센터, 숙박·외식(Concept 1.1)
- 페르소나(전부 가상): KL 치과 원장 Dr Aisyah, Selangor 에어컨·배관 업자 Jason, 미용실 3곳 운영 리드 Mei Ling, 소형 로펌 파트너 Rahman. 그리고 전화·메시지를 거는 고객
- 앱 사용자 역할: owner, admin, staff (plans.py ROLES)
- 외부 판매 SaaS 전제(셀프 가입, 카드 등록, 영업 통화 없음). 로드맵상 2027 Q1 디자인 파트너 20~30곳, Q2 MVP 출시

#### 핵심 특징
- 모든 채널을 하나의 AI가: 전화·메시지·이메일·소셜이 같은 지식, 기억, 규칙을 씀 (전화한 고객이 WhatsApp으로 다시 와도 알아봄)
- 사람 없는 운영(Zero-human): 상담원, 설정 담당, 품질 검수, 계정 매니저를 AI와 자동화로 대체한다는 것이 제품의 중심 주장. 사장에게 연결은 선택 사항이고, 연결 안 되면 AI가 메시지·콜백으로 마무리
- 결정론적 안전 레일: 동의, 수신거부, 통화 가능 시간, 결제(PCI), 예약 충돌, 응급 키워드는 LLM이 아닌 코드 규칙이 결정. 날짜·시간·가격 확인 문장은 템플릿이라 모델이 틀리게 말할 수 없음(DECISIONS 16, 17)
- 표시 토글 36개 + 항상 연결: 화면을 정리해도 서비스는 안 멈춤
- 변경은 시뮬레이션 테스트 통과 후에만 게시(go-live 게이트 7개 시나리오), 한 번에 롤백
- 현지화: BM, 영어, 중국어, 타밀어(코드 기준 4개), 국가별 응급번호(MY 999, SG 995, AU 000, US 911)

#### 주요 기능
- 전화: 1초 안 인사 + AI 고지 + 녹음 고지, 언어 감지, FAQ, 예약·변경·취소, 메시지, 긴급 분류(사장 페이징, 10분 무응답 시 아침 첫 슬롯 예약), 스팸 차단(과금 안 함), 바지인(말 끊기), 카드 번호 읽으면 녹음 일시정지, 부재중 전화 문자 회신
- 메시지·이메일: WhatsApp(24시간 창 밖은 승인된 템플릿 6종, 음성 메모 전사, 결제 링크), SMS, 웹 채팅 위젯(스크립트 한 줄), Outlook 리셉션 메일함(같은 스레드로 답장, 분류, 폴더 이동, Outlook 일정 예약 + Teams 링크), Teams 알림(Adaptive Card: 확인, 지금 콜백, 어시스턴트 가르치기)
- 소셜: Facebook·Instagram 댓글에 공개 답 + DM 전환, X DM, TikTok(지역에 따라 DM), LinkedIn은 DM API가 없어 댓글 답 + 채팅 링크
- 리드: 웹 폼 임베드(동의 체크박스, 허니팟), Meta·Google 리드 광고, 공개 /v1/leads API, 중복 병합, 0~100 점수, 60초 콜백 → 5분 SMS → 1시간 WhatsApp → 1일 이메일 → 2일 전화 시퀀스, 캠페인(재방문, 노쇼 회복, 리뷰 요청) + A/B 자동 승자 선택, CRM(HubSpot, Salesforce, Pipedrive, Zoho, Dynamics 365) 동기화
- 사장 앱 화면 11개: Home, Conversations(통합 받은편지함), Calendar, Contacts & Leads, Agent Studio(페르소나, 음성, 평문 변경 + 테스트 결과, 시뮬레이터), Channels, Integrations, Campaigns, Analytics, Billing, Settings(표시 토글). 상단 명령줄 "Ask Concierge to change anything"
- 플랫폼: 테넌트 웹훅(Stripe식 서명), MCP 서버(Pro 이상), 감사 로그(append-only), 데이터 지역 고정(동남아, 서유럽, 미국 동부, 호주 동부)
- "Phase 1~7"은 **개발 단계**이지 제품 모듈이 아님(Scaffolding, Core, Agents, Microsoft 365, WhatsApp, Lead gen, UI). 덱 로드맵의 Q1 2027~2028도 일정 단계

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (제안가: Concept Design 9장, Deck 14장, 코드 shared/plans.py 세 곳 같음)
- **사이트 표기:** 피그마에 없음(허브에 아직 없음) → 대표님 폴더 문서 가격(12/07 메일: 폴더 가격 그대로 사용). 연간 2개월 무료는 피그마의 Plotara·Primeform 계산법(연 = 월 × 10, 연간 · 월 = 연 ÷ 12 반올림)으로 적용

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Reception 24/7** | Starter | $39 | $33 | $390 | 2 months free | overage per minute $0.18 / $0.12 / $0.10 |
|  | Growth | $129 | $108 | $1,290 |  |  |
|  | Pro | $299 | $249 | $2,990 |  |  |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | Custom |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (Concept Design 9장, Stakeholder Deck 14장, 코드 `src/concierge/shared/plans.py`: Starter US$39 / Growth US$129 / Pro US$299 /월, Enterprise Custom(연간 계약)). 문서 스스로 "All figures are proposals for validation"
  - 포함량: Starter 음성 250분·메시지 500건·지점 1 / Growth 1,000분·3,000건·지점 1 / Pro 3,000분·10,000건·지점 3 / Enterprise 약정량·무제한 지점
  - 초과 요금: 분당 US$0.18 / 0.12 / 0.10 (Enterprise 계약)
  - 티어별 차이: Starter = 부재중 문자 회신만(아웃바운드 전화 0), 결제 링크 없음, 내장 CRM / Growth = 60초 콜백, 캠페인 2개, 보증금 링크, 네이티브 CRM, 사용자별 표시 토글 / Pro = 캠페인 무제한, API·MCP, 지점 3, 역할별 표시, HIPAA BAA, 99.95% SLA / Enterprise = 전용 테넌시, 데이터 거주, SSO/SCIM, 고객 관리 키
  - 기타: 연간 결제 2개월 무료, 10초 미만·스팸·잘못 건 전화는 과금 안 함, 추가 번호·X·WhatsApp 수수료는 원가 + 소폭 마진, 맞춤 브랜드 음성, 대행사 화이트라벨 도매가(금액 없음)
  - 코드 plans.py 값은 문서 표와 정확히 일치, 테스트(test_catalogue_and_plans.py `[39, 129, 299]`, test_signup_and_tenant.py growth 129)로 고정. 웹 Billing 화면이 `$39/mo` 형식으로 표시. **실제 결제(Stripe Billing 청구서)는 미연결**(README 명시)
- 참고가만 (판매 가격 아님)
  - 경쟁사 가격: Smith.ai $150~$1,000+, My AI Front Desk $99, Goodcall $79/129/299, Rosie $49~299, Dialzara $29~349(대행 $1,500+), Upfirst $24.95~299, Allo $25·$45/사용자, Synthflow·Retell 분당 과금, Ruby(사람 응대) $250~1,725·분당 $3.45~5.00, Vapi, Bland, PolyAI(~$150k/년)
  - 동일 업무량 비교(300통, 900분): Concierge Growth $129 = Goodcall과 같은 최저가 공동 1위, Smith.ai $500
  - 원가 목표: AI + 통신 원가 분당 $0.05 미만, 총이익률 70% 초과, 서비스 인력 0 (전부 목표)
  - 시장 규모: 연평균 39%(Grand View, 2025 US$2.54B → 2033 US$35.24B), 42%(MarketsandMarkets, US$2.32B → 2032 US$27.45B)
  - 테스트 데이터 금액: RM150 스케일링, RM800 미백, RM2 주차, 상담 $300 등(시드·테스트)
- 소구 숫자(전부 목표 또는 설계값, 실측 아님): 1초 안 인사, 음성 응답 p95 900ms 미만, 60초 안 리드 콜백, 15분 안 개통, 주 10분 운영, 1회 울림 안 응답 99.5% 초과, AI 단독 해결 90% 초과, 예약 완료 85% 초과, 평균 QA 92점 초과, 월 해지 3% 미만, 업체 인력 투입 0시간, 경쟁 기능 커버리지 "Concierge 99%"(목표치)

#### 규정/컴플라이언스 주장
- 문서 주장: GDPR, 말레이시아·싱가포르 PDPA, 호주 Privacy Act(지역 데이터 거주, 데이터 요청 자동화), PCI DSS(결제는 토큰 링크만, AI 파이프라인에 카드 데이터 안 들어감), HIPAA BAA(Pro, Microsoft BAA 범위 Azure 서비스만), SOC 2 Type II·ISO 27001 "증거 수집 자동화", 미국 TCPA·말레이시아 PDPA 아웃바운드 규칙, AI 고지 기본 켬, 연 1회 외부 침투 테스트
- 덱은 "Measured, verifiable marketing; clear refunds (Air AI case shows regulators act)"라고 과장 광고 위험을 스스로 언급. Air AI는 FTC 조치 때문에 비교 대상에서 뺐다고 명시
- 코드에 있는 것: PostgreSQL RLS(FORCE), 동의 기록 append-only + 증거(문구, 폼, IP, 시각), 수신거부 키워드, 국가별 통화 가능 시간(미국 08~21시 TCPA 등), 마케팅은 기록된 동의만, 첫 답장에 AI 고지 문장, 카드 번호 감지 시 녹음 일시정지 코드, 결제 링크만 사용, Azure Content Safety Prompt Shields 클라이언트, Entra 인증
- 코드에 없는 것: HIPAA, SOC 2, ISO 27001는 plans.py의 플랜 설명 문자열뿐. 데이터 삭제 요청 자동화와 처리 기록 미구현(README). 인증 취득 사실 없음
- 의료(치과·클리닉) 대상인데 의료 정보 처리 국가별 확인은 "열린 질문"(Concept 11장)

#### 코드 실제 상태
- 스택: Python 3.12, FastAPI, SQLAlchemy + Alembic(마이그레이션 4개), PostgreSQL(RLS) 또는 오프라인 SQLite, Redis, Azure Service Bus(로컬은 프로세스 내 버스), Bicep으로 Azure 전체(Container Apps, PostgreSQL, Redis, Service Bus, Key Vault, Blob, ACS, Azure OpenAI, Speech, Search, Content Safety, Front Door, Bot), GitHub Actions(ci, deploy)
- **테스트 개수**: `def test_` / `async def test_` 직접 셈 = **158개**. `@pytest.mark.parametrize` 2곳(각 3개 케이스)이 있어 실제 수집은 **162개**. 이 중 integration 4개는 PostgreSQL 전용, e2e 1개는 Playwright 있을 때만. README 주장 "`pytest -q` ~170 tests" → SQLite에서 도는 건 약 157개라 **README가 약간 많게 적음**(근사치 표기). 실행 안 함(규칙)이라 통과 여부는 README 주장만
- **실제 로직이 있는 것**: 테넌트·인증·RLS, 표시 토글 해석(36개 카탈로그), 연결 상태 머신·자가 복구·재연결 링크, 스킬 상태 머신 대화 엔진, 예약(홀드 후 확정, 멱등키), 가드레일(가격표 밖 금액 차단 등), 컴플라이언스 레일, 캠페인 A/B z-검정, 결정론적 QA 7개 체크, 온보딩 크롤러(최대 8페이지), 평문 명령 해석(규칙 기반)
- **외부 연동은 전부 가짜 상대로만 테스트**: README "tested against faithful fakes, not yet against live accounts". `CONNECTOR_MODE` 기본값 `simulated`(보내는 메시지를 메모리에 기록만), SimulatedSpeech, SimulatedCallControl, SimulatedPayments, SimulatedProvider. 실제 ACS, Graph, Meta, Stripe 클라이언트 코드는 있으나 실계정 검증 0
- **AI 모델**: AzureOpenAIClient 코드(서킷 브레이커, 2단계 모델)는 있음. 설정이 없으면 규칙 기반 해석기(RuleInterpreter) + 문장 추출형 답변기(ExtractiveComposer)로 돎. 즉 오프라인 데모·테스트에서는 LLM 호출 0
- 음성: cascaded(STT → 엔진 → TTS) 경로만 구현. Speech-to-speech(Voice Live)는 설정만 있고 같은 경로로 돎(DECISIONS 30)
- 미구현(README 명시): Stripe 구독 청구, 데이터 삭제 자동화, 번호 구매·이식 자동화(로컬은 가짜 번호), Enterprise 전용 테넌시 프로비저닝, LLM QA 판정자, 모바일 앱
- 사소한 흔적: 최종 pyproject.toml과 apps.py 설명이 아직 "Phase 1: platform foundation". phase3부터 `dump.rdb`(89바이트 빈 Redis 덤프 파일)가 실수로 포함됨
- 배포: Bicep과 deploy 워크플로는 있으나 배포 흔적·실고객·실통화 0
- 판정: **코드 일부 동작** (테스트 158개 함수/162 수집, 로컬 오프라인 모드에서 전 흐름이 돌도록 설계. 핵심 로직은 실제 코드지만 AI 모델, 전화망, 메신저, 결제는 전부 시뮬레이션. 실계정·배포·고객 검증 0). 이번 13개 중에서도 규모가 큰 편이고 README의 "미구현" 목록이 정직함

#### 디자인 시각 자료
- **로고 시안 9장** (`logos/`, 같은 사본 A~D가 `code/reception/logos/`에도 있음). 전부 AI 이미지 생성 결과로 보이며, 이름 표기가 "Reception247"과 "Reception 24/7" 두 가지로 섞여 있음
  - A_minimal_wordmark: "LOGO CONCEPT BOARD, Direction A". 얇은 산세리프 "Reception" + 회색 "247", i 점을 빛나는 청록 점으로. 팔레트 3안(딥네이비 #0B1F3A + 청록 #00C5B8 / 차콜 #2C2C2E + 골드 #D4AF37 / 미드나이트 #0B132B 배경 흰 글자)
  - B_bell_bubble: 글자 없음. 말풍선과 호텔 벨을 합친 선 아이콘 + 위에 신호 파동. 앱 아이콘 3색(청록 배경 남색 선 / 보라 배경 코랄 선 / 초록 배경 크림 선)
  - C_headset_clock: "Direction C". 원형 시계 눈금 안에 벨, 헤드셋이 시계를 감쌈. 3색(로열블루+시안 / 검정+라임 / 버건디+연분홍). 글자 없음
  - D_desk_bell: "Direction D: Combination mark, Professional AI reception & concierge SaaS". 리셉션 서랍장 위 빛나는 벨 아이콘 + "Reception247" + 태그라인 "Always at the front desk". 3안(남색+청록 / 차콜+주황 / 짙은 청록 배경 흰색)
  - E_R_shield_monogram: 남색 방패 안 R 모노그램(다리 부분 청록) + R 위 벨, 아래 굵은 "RECEPTION 24/7"(24/7만 청록)
  - F_stacked_type: 아주 굵은 압축 글꼴 "RECEPTION"(검정) / "24/7"(머스터드 골드) 2단 + 아래 청록 굵은 줄
  - G_open_door_lineart: 남색 선으로 그린 열린 아치형 문 + 문 안쪽 청록 점, 옆에 얇은 "Reception 24/7"
  - H_clock_badge: 원형 배지(남색 테두리 + 골드 안쪽 선), 위 "RECEPTION 24/7" 아래 "ALWAYS ANSWERED" 세리프 대문자, 가운데 시계 + 골드 리셉션 데스크와 남색 벨
  - I_infinity_chat: 무한대 기호의 왼쪽 고리가 말풍선, 오른쪽 고리에 헤드셋, 남색에서 청록 그라데이션 + "Reception 24/7"(24/7 청록)
  - 공통: 남색·청록 계열이 가장 많음(A, D, E, G, I). 태그라인 후보 2개 "Always at the front desk", "Always answered"
- **Concept Design 와이어프레임 5장** (docx `word/media/`, 웹 앱 사장 화면, 전부 "Concierge" 표기, 왼쪽 짙은 청록 사이드바 + 코랄 선택 메뉴 + 우상단 "Ask Concierge to change anything..." 명령줄 + 주황 아바타)
  - Figure 3 Home: KPI 4칸(Calls answered 412, Bookings 96, Messages 57, Revenue booked RM 21.4k), 시간대별 막대(코랄 = 영업시간 외), Needs your attention 3건, Live now 3건
  - Figure 4 Conversations: 받은편지함(Booked, Message, Spam, Paid deposit, Lead: hot, Callback 칩) + 통화 기록(AI 이름 Ava, Bright Smile Dental) + AI 요약(QA 96/100)
  - Figure 5 Agent Studio: 페르소나·음성(Ava, 말레이시아 영어), Skills 토글 6개, 평문 변경 대화, 테스트 결과(18/18, 97%, 9/9, p95 780ms)
  - Figure 6 Channels: 채널 카드 12개(Phone, WhatsApp, SMS, Website chat, Outlook, Teams, Facebook, Instagram, TikTok, X, LinkedIn, Outbound calling), 전부 초록 연결 점. 일부 카드는 글자와 Details 버튼이 겹침(시안 품질 문제)
  - Figure 7 Settings > Feature visibility: 토글 3열(대시보드·대화 / 리드·예약·분석 / Always connected 읽기 전용 목록). 여기도 "Teams)Connected" 같이 글자 겹침
  - 그 외 Concept 그림: Figure 1 채널 허브 다이어그램(가운데 "One AI brain"과 채널 10개), Figure 1b 에이전트 3개 구조, Figure 2 셀프 온보딩 5단계 와이어프레임(Sign up, Your business, 5-minute interview, Connect, Test & go live)
- **Stakeholder Deck 그림**: 슬라이드 10 자율 운영 루프 흐름도(가입 → AI 온보딩 → 자동 테스트 → 24/7 응대 → QA → 자동 개선), 슬라이드 12 에이전트 감독자 + 3개 에이전트 + 공유 코어 구조도, 기능 표시 변경 전파 흐름도, 채널·기능 아이콘 35개(청록 선 아이콘, Instagram 등)
- **Benchmarking 그림 1장**: 동일 업무량 월 비용 막대 차트(Concierge Growth $129 코랄 강조, Smith.ai $500 최고)
- **Architecture 그림 10장**: 시스템 컨텍스트, 5계층 논리 구조(직접 확인: 채널 커넥터 10개 → 수집 → AI 코어 → 액션 서비스, 자율 운영), 에이전트 구조, 기능 표시 전파, 리드 생성 루프, 인바운드 통화 시퀀스, 테넌트 격리, 멀티 리전 배포, 자율 서비스 루프(나머지는 캡션 기준)
- **실행하면 볼 수 있는 화면 (코드, 실행 안 함)**: `src/concierge/web/` 빌드 없는 바닐라 ES 모듈 SPA, `/app/`에서 서빙
  - 화면: 로그인/가입(왼쪽 남색 패널 "Every call, message and comment answered, day and night." + 오른쪽 가입 폼: 업체명, 이름, 이메일, 웹사이트, 국가 MY/SG/AU/GB/US, 플랜), Home, Conversations, Calendar, Contacts & Leads(4열 리드 보드), Agent Studio(시뮬레이터 "Try your assistant"), Channels, Integrations, Campaigns, Analytics, Billing(플랜 가격 표), Settings(토글 스위치)
  - 디자인 시스템(styles.css 토큰): night #1E2557(영업시간 외, 사이드바), marigold #F2B544(영업시간·선택·AI 태그), ink #1D2433, paper #F4F6FA, urgent #B93D12, ok #2F7D5B, focus #3B5BDB. 글꼴 Bricolage Grotesque(제목) + Atkinson Hyperlegible(본문, Google Fonts). 라이트·다크 자동, 반경 6/12px, 카드 그리드 대신 구분선 섹션
  - 대표 요소: Home의 24시간 "desk clock" 막대(마리골드 = 영업시간, 남색 = 영업시간 외)와 "In the last 24 hours your desk handled N conversations..." 문장 헤드라인. 파비콘은 남색 사각형 + 마리골드 원
  - 주의: **와이어프레임(짙은 청록 + 코랄)과 실제 코드 UI(남색 + 마리골드)의 색이 다르고, 로고 9장의 색(남색 + 청록 위주)과도 다름.** 세 벌 모두 확정 아님
- Figma 링크, 영상, 스크린샷: 없음

#### 근거 없거나 문서끼리 안 맞는 부분
- 제품 이름: 문서·코드 "Project Concierge(임시)" vs 폴더·로고 "Reception 24/7". 로고 안에서도 "Reception247"(A, D)과 "Reception 24/7"(E~I) 혼용
- 기능 개수: 덱 "77 features" vs Benchmarking "master inventory of 78 features"
- 시장 수치 연도: 덱 "CAGR 2026-2033", "2026-2032" vs 출처 표기 2025 → 2033, 2025 → 2032
- 언어: Benchmarking 10장 "30+ at launch" vs Concept "BM, 영어, 중국어, 광둥어, 타밀어 at launch" vs 덱 로드맵 MVP "BM/EN/ZH/TA" vs 코드 4개 로케일(en-SG, ms-MY, zh-CN, ta-IN, 광둥어 없음)
- AI 이름: 와이어프레임 "Ava" vs 코드 기본 페르소나 "Aria"
- "Tiers by volume, not by core features"(덱 14) vs 실제 티어 차이: Starter는 아웃바운드 전화 0, 결제 링크 없음, 네이티브 CRM 없음. Growth 이상만 60초 콜백. 사실상 기능 차이가 있음
- "스위치 없음, 표시 토글만" 원칙 vs Agent Studio 와이어프레임의 "Skills (toggle)"(따뜻한 연결 OFF 등 행동 토글)
- 아키텍처 vs 코드(의도된 차이, DECISIONS에 기록): 대화 저장 Cosmos DB → PostgreSQL, 미디어 AKS → Container Apps(Bicep에 AKS 없음), Speech-to-speech 미구현
- "AI QA Agent scores 100% of conversations"(덱 7) vs 코드: 결정론적 7개 체크만, LLM 판정자 미구현
- "Zero-human billing, refunds, number porting, data requests" vs README: 청구, 번호 이식, 삭제 자동화 모두 미구현
- "~170 tests"(README) vs 직접 센 158 함수(SQLite 실행 약 157)
- 최종 코드의 pyproject/apps.py 설명이 "Phase 1"로 남아 있음, `dump.rdb` 포함
- 커버리지 "Concierge 99%"는 목표 기능표를 그대로 점수로 낸 것(구현 기준 아님)
- 성과 숫자(QA 96/100, 18/18, RM 21.4k, 412 calls 등)는 와이어프레임 연출용 가짜 데이터
- 경쟁사 비교에서 Concierge만 "목표가"로 넣고 나머지는 실제 공시가. 차트 범례에 "(target)" 표기는 있음

#### 업종
- 문서 대상: 클리닉, 치과, 미용실·스파, 현장 기술업(배관·에어컨), 부동산, 법률·전문 서비스, 교육 센터, 숙박·외식. 테스트 시나리오는 치과(dental), 법률(legal), 미용(facial) 위주
- 결론: **업종 횡단 제품.** 허브 8개 산업 중 하나에 넣는다면 Sales and Marketing(리드 생성·고객 응대)이 가장 가깝고, 치과·클리닉 비중으로 Health에 cross-link. 다만 이번 13개 중 Pulse 계열 CRM 6개, ClinicOS, Hospitalitypulse가 업종별 고객 응대를 다루는 것으로 보여(이름 기준) "Customer engagement / Front office" 같은 새 산업 묶음을 만들고 여기에 넣는 안도 제안

#### 겹침
- **Crew OS의 Receptionist 에이전트(허브 `crew-os`)**: 가장 직접적인 겹침. Crew OS는 22개 역할 라이브러리에 Receptionist가 있고, 허브 Crew OS 페이지 AI 카드에도 "Reception · Answers enquiries and books tours and appointments."가 있음. 차이: Crew OS는 백오피스 AI 팀 전체(사람 승인, Suggest only부터 시작, 오픈웨이트 모델, 도구 연동은 mock, 전화 없음)이고, Reception 24/7은 리셉션 하나에 집중한 **전화·메신저·소셜 실채널 응대 + 사람 없는 운영**(Azure OpenAI·ACS). 철학도 반대: Crew OS = "예외는 사람에게", Reception 24/7 = "사람에게 절대 안 넘김(사장 연결은 선택)". 같은 사이트에 두면 "리셉션 AI가 왜 두 개인지"와 "사람이 결정한다 vs 사람 없이"가 충돌해 보임
- BlueGen: 리드 수집·점수·아웃리치가 Lead Generation AI Agent와 겹침. 다만 BlueGen은 "사람 두 명 승인 후 발송", Reception은 "60초 안 AI 자동 전화"라 원칙이 반대
- Pulse(우리 제품, AI 소셜미디어): Pulse는 SNS 콘텐츠 **제작·게시**, Reception은 SNS 댓글·DM **응대**. 같은 Instagram·TikTok·Facebook 계정을 다루므로 기능이 이어질 수 있음(문서 근거 없음). 이름은 겹치지 않음
- Watchdog: AI 에이전트 감독 개념. Reception의 "결정론적 레일, 허용 목록, 감사 로그"와 비슷한 장치. 직접 겹침은 아님
- HR Module, LMS, SMS 등: SMS의 문의 응대(enquiry)와 Reception의 교육 센터 문의 응대가 일부 겹칠 수 있음(약함)
- 이번 새 13개 (전부 이름만 보고 판단, **내용 확인 안 함**)
  - CRM_BuildPulse, CRM_CarePulse, CRM_EduPulse, CRM_EstatePulse, CRM_RetailPulse, CRM_kinderpulse, Hospitalitypulse(+ Hospitalitypulse 2): 이름상 업종별 CRM으로 보여 Reception의 리드·연락처·캠페인 기능과 겹칠 수 있음(확인 안 함). 또 "~Pulse" 이름이 **우리 팀 제품 Pulse(AI 소셜미디어)와 이름이 겹침**. Reception의 대상 업종(현장 기술업, 요양·의료, 교육, 부동산, 리테일, 어린이집, 숙박)이 이 CRM 이름들과 거의 그대로 대응
  - ClinicOS: 이름상 클리닉 운영 시스템. Reception의 치과·클리닉 예약·문의 응대와 겹칠 수 있음(확인 안 함)
  - Iceman, Picker, SoloPilot: 이름만으로 판단 불가(확인 안 함). SoloPilot은 이름상 1인 사업자용일 수 있어 Reception의 "사장 혼자 운영하는 업체" 대상과 겹칠 수 있음(확인 안 함)

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing, Health 교차 노출. 아래 업종 제안은 12/05 검토 기록
- **12/16 변경:** 사이트(formee.com 메뉴)처럼 **Across Industries**(업종 공통)로 옮김(사용자 결정). Health 교차 노출은 그대로. 12/08 결정은 기록으로 남김
##### Tool row (업종 페이지)
- name: Reception 24/7 (이름 확정 전이면 확인 필요. 코드·문서는 Concierge)
- short-name chip: Reception 24/7
- summary: An AI front desk that answers every call and message, day and night.
- desc: Reception 24/7 answers your phone, WhatsApp, email, website chat and social comments with one AI that knows your business. It books appointments, takes messages and follows up new enquiries, and lets you choose which parts of the app you see.
- highlights
  - [Every channel, one assistant, "Calls, texts, WhatsApp, email and social comments are answered with the same knowledge and rules.", headset]
  - [Books while you work, "Checks your calendar, holds a slot and sends a confirmation in the customer's channel.", calendar-check]
  - [Rules the AI cannot break, "Consent, calling hours, payments and price lists are checked in code, not left to the AI.", shield-check]

##### Tool page
- hero desc: Missed calls and slow replies cost bookings. Reception 24/7 answers every call, message and comment for your business around the clock, books appointments, takes messages and follows up new enquiries, in your customer's language.
- journey (flow): Call comes in · "Answers with a greeting that says it is an AI assistant" → Understands · "Detects the language and checks the caller's history" → Acts · "Checks your calendar, holds a slot, takes a deposit link if you use one" → Confirms · "Sends a WhatsApp, text or email confirmation and a reminder" → Reports · "Adds a summary to your morning digest"
- features
  1. One assistant on every channel · "Phone, text, WhatsApp, website chat, Outlook email, Teams and social comments share one knowledge base." · Recognises returning customers · Moves public comments to private messages · Platform limits shown clearly · 시각: 채널 아이콘이 하나의 받은편지함으로 모임
  2. Bookings and messages · "Checks free times, holds a slot while the caller decides and sends the confirmation." · Outlook and Google calendars · Reschedules and cancels · Takes a message when it cannot help · 시각: 통화 기록 + 예약 확인 카드
  3. New enquiries followed up · "Captures enquiries from forms, ads, missed calls and comments and follows up by call, text and email." · Score from 0 to 100 with reasons · Stops on reply, booking or opt-out · Contacts only with consent for marketing · 시각: 리드 카드 + 연락 순서 타임라인
  4. Your screens, your way · "Hide the parts of the app you do not use. The assistant keeps working and nothing is lost." · Show or hide any feature · Settings for each role and user · Change it back at any time · 시각: 토글 목록
  5. Changes tested before they go live · "Tell it what to change in plain words. It runs practice calls first and only publishes if they pass." · Practice scenarios before go-live · Roll back in one step · Morning digest · 시각: 명령줄 + 테스트 결과
- ai cards: [headset, "Calls", "Answers, books and takes messages, day and night."] [message-circle, "Messages", "Replies on WhatsApp, text, chat and email."] [users, "Enquiries", "Scores new leads and follows them up."] [shield-check, "Safety rules", "Consent, calling hours and payments checked in code."]
- audience cards: [Clinics and dental practices, "Bookings and reminders handled while you are with patients."] [Trades and field services, "Jobs captured and booked while you are on site."] [Salons, legal and professional services, "Enquiries from every channel answered in one place."]
- FAQ
  - Q: Will callers know they are talking to an AI? A: Yes. The assistant says it is an AI assistant in its greeting, and recording notices are given where required.
  - Q: What if a caller asks for a person? A: It answers what it can. If you turn on transfers, it can pass the call to you, and if nobody answers it takes a message and books a call-back.
  - Q: Which languages does it speak? A: English, Bahasa Malaysia, Chinese and Tamil, with more planned. (언어 범위 확인 후)
  - Q: Does it take card payments on the call? A: No. It sends a secure payment link, and card details never go to the AI.
  - Q: How can I try Reception 24/7? A: Request a demo on this page and the Formee team will walk you through it.
- 빼야 할 주장: "no humans at all" "zero vendor staff"를 보장처럼 쓰는 것, 99.5% 응답·90% AI 해결·900ms·15분 개통·QA 92점 등 목표 숫자를 성과처럼, "30+ languages", HIPAA·SOC 2·ISO 27001 준수 표현, "99% feature coverage"와 경쟁사 비교 차트(목표가 vs 실가), Microsoft 365·WhatsApp·Meta·TikTok·X·LinkedIn을 "연결된" 것처럼 표기(전부 시뮬레이션), "number porting handled in app"(미구현), 와이어프레임의 가짜 숫자(RM 21.4k 등), "AI QA scores 100%"
- 필요 아이콘: headset, calendar-check, shield-check, message-circle, users는 기존에 있음. phone-call(Lucide)은 추가 필요할 수 있음

#### CEO에게 확인할 것
- 공개 이름: "Reception 24/7"로 확정인지, "Concierge"와의 관계(같은 제품 맞는지). 로고 9장 중 어느 방향인지, 표기를 "Reception 24/7"과 "Reception247" 중 무엇으로 할지
- Crew OS의 Receptionist 에이전트와의 관계: 별개 제품으로 둘지, Crew OS의 리셉션 역할을 이 제품이 대신하는지. "사람이 최종 결정"(Crew OS, Watchdog) 메시지와 "사람 없이 운영"을 한 사이트에 같이 둘지
- 가격: US$39/129/299와 초과 요금이 확정인지(문서는 "검증용 제안"). 허브 공통 US$29/79/199와 다른데 이 제품 가격을 따로 쓸지
- 허브 산업: Sales and Marketing에 둘지, 새 Pulse 계열 CRM과 묶어 새 산업(고객 응대)을 만들지
- 출시 시장: 말레이시아 1순위 맞는지, 호주 사이트(formee.com)에서 팔 때 말레이시아 페르소나·RM 금액·언어 구성을 바꿀지
- 개발 상태: 실계정 연동(ACS 번호, Meta, Graph) 시험 계획과 2027 Q1 디자인 파트너 일정이 실제인지

#### 가장 큰 리스크
- "사람 없이 AI가 모든 전화·메시지를 처리한다"는 핵심 약속이 실제로는 전화망·메신저·결제·AI 모델 모두 시뮬레이션 위에서만 검증된 상태이고, 치과·클리닉 대상에 HIPAA·SOC 2 같은 인증과 99.5%, 90% 같은 목표 숫자를 문서가 이미 쓰고 있음. 덱 스스로 Air AI(FTC 조치) 사례를 위험으로 들 만큼 과장 광고 위험이 큰 카테고리인데, 같은 사이트의 Crew OS 리셉션 에이전트와 "사람이 결정한다" 메시지와도 정면으로 충돌함. 이름(Concierge vs Reception 24/7)도 미확정

### 2-29. RetailPulse (CRM_RetailPulse)

#### 12/08 업데이트 (Others_CRM_261208)
- 새 폴더: `Others_CRM_261208/Retail (RetailPulse_/` (파일 81개, 폴더 이름의 괄호가 `_`로 끝나는 것은 원본 그대로). 아래는 이 폴더 기준이고, 12/05에 적은 내용은 "1.0 빌드"로 남겨 둠
- **이전 파일 31개(README + zip 30개)는 `Archive/code/`로 그대로 옮겨짐** (md5 31개 전부 일치)
- **1.0의 근거 문서와 로고가 새로 들어옴:** `Archive/docs/`(01 Benchmark, 02 System Architecture 2벌, 03 Concept 2벌, 04 Stakeholder Deck 2벌, Benchmark Template, Benchmark and AI Features, Feature Matrix xlsx), `Archive/logos/`(아이콘·로고·흰색 로고 png·svg 6개). 12/05에 "디자인 시각 자료 없음", "근거 문서 없음"이라고 적었던 부분
- **코드를 다시 새로 짬 (세 번째 코드베이스).** `Latest Build/code/RetailPulse-Phase0~13.zip` 14개. 1.0 최종본(`AllPhases_Complete`)과 공통 경로 13개뿐. `Latest Build/code/Archive/`의 `RP_Phase0_Platform`, `RP_Phase1_Customer360...` 2개는 또 다른 중간 시도(1.0과 공통 10개, 최신과 공통 15개)
- **2.0 문서 세트(12/05, "@Formee Express"):** 01 Benchmark Analysis, 02 Concept Design, 03 Stakeholder Deck, 04 System Architecture(각각 일반판과 Branded판), **05 Interface Design**(HTML·PDF + 목업 PNG 5장), 2.0 Benchmark and AI Features, Feature Matrix
- **방향 변화:** 1.0 = 온라인 쇼핑몰·소셜 중심 백엔드(183개 기능, 4개 리전) → 2.0 = **매장(POS)·클라이언텔링 중심 리테일 CRM**(기능 스위치 120개, 에이전트 5개 + 규칙 기반 대체), 웹 화면 있음
- **파일럿 준비 단계까지 옴:** Phase12 "production readiness"(PostgreSQL 운영, SSO, 보안 점검, 부하 테스트), Phase13 "one-store pilot"(가상 매장 "Teratai Bangsar", 쿠알라룸푸르 패션 부티크 데이터, UAT 보고서, 4주 파일럿 운영 매뉴얼)
- **시장:** 데모·파일럿 데이터가 말레이시아(RM). 동의 규정은 GDPR, 말레이시아 PDPA, 호주 Privacy Act
- **AI:** 기본 `RP_AI_PROVIDER=none`(규칙 기반), 켜면 Anthropic API(`AI_KEY_SETUP.md`, 기본 모델 이름 `claude-haiku-5-5`). 1.0은 Azure OpenAI만이었음
- **가격:** 여전히 금액 없음
- 클라우드 전용 문제 없이 폴더 전체를 읽음

#### 읽은 파일
- **12/08 폴더 구성:** `Archive/code/`(1.0 zip 30개 + README), `Archive/docs/`(1.0 문서 11개 + Benchmark Template png), `Archive/logos/`(6개), `Latest Build/code/`(2.0 Phase0~13 zip 14개 + `Archive/` 중간 시도 zip 2개), `Latest Build/docs/`(2.0 문서 docx·pptx 8개, 05 Interface Design html·pdf, 목업 png 5장, Benchmark and AI Features, Feature Matrix, `AI_KEY_SETUP.md`(= Phase13 zip 안 파일, md5 일치))
- **2.0 zip 관계:** 누적 스냅샷(파일 39 → 50 → 60 → 65 → 73 → 79 → 84 → 92 → 98 → 103 → 112 → 118 → 138 → 143, 지운 파일 0). 최종본 = `RetailPulse-Phase13.zip`
- 테스트 개수(직접 셈, Phase13): 테스트 함수 186개(앱 코드 안 `test_` 이름 함수 2개 제외) + parametrize 1곳 5케이스(+4) = **190**. README·문서에 전체 개수 주장 없음(UAT 역할 시나리오 "10 tests" 등 부분 숫자만)
- 정독: Phase13 README(Phase 0·1·2·12·13 표), UAT_REPORT 머리말, AI_KEY_SETUP, `.env.example` AI 설정, `app/services` 목록과 메시징·연동 클래스, 웹 파일 크기, 2.0 Concept 머리말·범위, 2.0 Deck 가격 질문, 1.0 Concept 14장(요금제), 경쟁사 가격 줄, 목업 Screen 1 직접 확인
- 규모(2.0 Phase13): 파이썬 116개, 웹 HTML·JS·CSS 약 1,860줄
- **이하 12/05에 쓴 내용 (1.0 빌드, 지금은 `Archive/code/`)**
- 경로: `Others_261204/CRM_RetailPulse/` (읽기만 함. 실행, 설치, 빌드, 테스트 안 함)
- 폴더 구성: `README.md`(735바이트) + zip 30개 + `Archive/`(비어 있음, 확인). 문서(docx, pptx, pdf, xlsx)와 이미지 파일은 **하나도 없음**.
- 폴더 맨 위 `README.md`: "RetailPulse code. 네 개의 설계 문서(`../docs`)가 승인된 뒤 코딩 시작" + 계획 폴더 구조(app/ml, app/adapters 등) + 스택(Python 3.12, FastAPI, PostgreSQL 16, Redis, Azure Australia East). 이 README가 말하는 설계 문서 4개(코드 주석상 "02 System Architecture", "03 Concept" 등)는 **폴더에 없음**.
- zip 30개, 각각 따로 풀어서 비교 (모두 `retailpulse/` 한 폴더, 중첩 zip 없음). 파일 수:
  - Phase0_MultiRegion 53 · Phase1 Slice1 59 · Slice2 64 · Slice3 71 · Slice4 76 · Slice5 82 · Slice6a 87 · Slice6b 92 · Slice7 98 · Slice8 103 · Slice9 108 · Slice10 114 · Slice11 120 · Slice12a 129 · Phase1_Complete 139
  - Phase2 SliceP2-1 145 · P2-2 151 · P2-3 155 · P2-4 160 · P2-5 164 · P2-6 170 · P2-7 176 · P2-8 181 · P2-9 186 · P2-10a 191 · Phase2_Complete 196
  - Phase3 SliceP3-1 202 · P3-2 207 · P3-3 212 · AllPhases_Complete 217
- **zip끼리 관계 (diff -rq로 순서대로 29쌍 비교):** 전부 **누적 스냅샷**(증분 아님). 앞 단계 zip의 파일이 다음 zip에서 사라진 경우가 29쌍 모두 **0건**("Only in 앞 zip" 0줄). 그래서 **AllPhases_Complete가 나머지 29개 zip의 파일을 전부 포함**하고, 공통 파일(main.py, registry, config, worker, PLAN 문서 등)은 단계마다 갱신된 최신판. 이름에 "Complete"가 붙은 zip은 마지막 slice를 하나 더 담고 있음: Phase1_Complete = Slice12b, Phase2_Complete = P2-10b, AllPhases_Complete = P3-4 (이 세 slice는 따로 된 zip이 없음).
- 정독: 최종본(AllPhases_Complete) 기준 README.md, docs 7개 전부(DECISIONS, PHASE1_PLAN, PHASE1_STATUS, PHASE2_PLAN, PHASE3_PLAN, PLATFORM_ACCESS, REGIONS), core 전부(config, registry, registry_data 183개 기능 목록, toggles, regions, models, security, hooks), ai/gateway·guardrails·agents, platformx/data_router(웹 앱 셸), ops/payments, agentic/service 앞부분, customers/service 앞부분, CI(.github/workflows/ci.yml), tests/conftest, test_phase3_agentic 일부. 나머지 모듈은 docstring과 Fake/stand-in, 가격·규정 키워드 위주로 grep 확인.
- 단계별 비교용: Phase0 zip의 DECISIONS, REGIONS, README를 최종본과 diff.
- 규모(최종본): app 파이썬 약 22,000줄(모듈 31개 폴더 약 18,600줄), 테스트 약 5,570줄(파일 31개), 생성된 SDK(Python 1,071줄 + TypeScript 542줄), Alembic 마이그레이션 30개, Bicep(스탬프 262줄 + 엣지 34줄 + 지역 파라미터 4개), 엔드포인트 데코레이터 약 338개
- 단계별로 추가된 것 (diff의 새 파일 + PLAN 문서 기준)
  - Phase0_MultiRegion: 기반(테넌시·지역 스탬프, 역할·API 키, 기능 토글·프리셋, 훅 8개, 감사 로그, 잡 큐·아웃박스, AI 게이트웨이, Shopify 커넥터, 엣지 릴레이, Bicep, CI). 테스트 18
  - Slice1 고객·동의(customers) · 2 메시징(messaging: 이메일·SMS·WhatsApp) · 3 여정·세그먼트(journeys, segments) · 4 소셜 허브(social) · 5 리드 에이전트(leadgen, ai/agents.py) · 6a 대화형 커머스·상담(support) · 6b 방문자·퀴즈(tracking) · 7 협상·쿠폰(offers, support/deals.py) · 8 음성 접수(voice) · 9 예측·매출 예측(insights) · 10 로열티·리뷰·추천(loyalty, PHASE1_STATUS.md 추가) · 11 캠페인(campaigns) · 12a 데이터·가드레일·코파일럿(data, workspace, ai/guardrails.py) · Phase1_Complete(=12b) 커넥터·영업 파이프라인·SSO·SDK(commerce/connectors.py, sales, sdk/, scripts/gen_sdk.py). 테스트 24 → 110
  - P2-1 반품·스토어 크레딧(returns) · P2-2 매장·POS·픽업·구독(store) · P2-3 예측 2(insights/predict) · P2-4 VIP 티어·검색·번들(experience) · P2-5 음성·서비스 2(voice/outbound, support/quality) · P2-6 결제·회계·배송(ops) · P2-7 마켓플레이스·피드·AI 검색(channels) · P2-8 소셜 리스닝·크리에이터(creators) · P2-9 B2B(b2b) · P2-10a MCP 서버·에이전트 스튜디오(platformx) · Phase2_Complete(=P2-10b) 데이터웨어하우스·이메일 전달성·모바일 웹앱(platformx/data*.py, scripts/test_pg.sh). 테스트 117 → 186
  - P3-1 매장 클라이언텔링·사이즈·사진 검색(instore) · P3-2 머천다이징·재고 예측(merch) · P3-3 콘테스트·샘플·B2B 재주문(engage) · AllPhases_Complete(=P3-4) AI 에이전트 결제(ACP/UCP)·앱 마켓·디지털 직원·샌드박스(agentic). 테스트 193 → 214

#### 무엇인지
- **12/08 기준 (2.0):** "계산대, 매장, 온라인 몰, 마케팅팀을 위한 하나의 리테일 CRM"(2.0 Concept). 대상은 매장 1개 이상 + 온라인 몰을 운영하며 POS, 로열티, 이메일, 헬프데스크를 따로 쓰는 소매점. 고객 360, POS·재고·주문·반품, 오프라인 계산대 동기화, 로열티·쿠폰·기프트카드, 클라이언텔링(단골 관리), 캠페인·세그먼트, 상담 티켓, 분석
- 기능 스위치 120개(사업장·브랜드·매장 단위), AI 에이전트 5개와 규칙 기반 대체("AI-first, automation always")
- 대표님 결정(12/05)으로 **브랜드별 고객 분리**: 고객은 처음 관계를 맺은 브랜드에 속하고, 다른 브랜드 매장 판매는 "cross-brand"로 표시
- 아래 12/05 내용은 1.0 설명
- **"AI-first retail CRM in the Pulse family"** (README 첫 줄). 리테일 브랜드(온라인 쇼핑몰, 매장, 마켓플레이스, B2B 도매)를 위한 올인원 CRM + 마케팅 + 상담 + 커머스 백엔드 API. 고객 데이터, 메시지 발송, 소셜, AI 상담·쇼핑 에이전트, 협상, 음성, 로열티, 예측, POS, 결제, 마켓플레이스, B2B까지 한 코드베이스에 모음.
- 기능 카탈로그 = **183개 기능 토글**(21개 모듈 A~U, Phase 1 90개 · Phase 2 71개 · Phase 3 22개). 기능마다 조직·브랜드·매장 단위로 켜고 끔. 모드는 AI 109 · Auto 63 · Core 11 (registry_data.py를 직접 셈).
- 구조: 지역별 "스탬프"(us, uk, asia, au 4개 Azure 리전)에 데이터·AI·음성을 두고, 전역 "엣지"는 라우팅과 플랫폼 웹훅 중계만(개인정보 없음). 조직은 판매 지역의 스탬프에 저장.
- "Pulse family / shared Pulse core": 훅 세트 `pulse-hooks/2.0`(lead.created, message.received, deal.stage_changed, voice.intake_completed, order.placed, cart.abandoned, return.requested, review.posted)를 다른 Pulse 제품도 써야 한다고 DECISIONS D-2에 적음. 즉 업종별 "~Pulse" CRM 시리즈의 리테일판.
- 원칙(문서 반복): 돈이 걸린 결정(할인, 환불, 가격)은 결정론적 코드가 정하고 AI는 문장만 씀. 모든 에이전트 행동은 행동 로그 + 승인 대기열(자율 수준 L0~L3). 소비자 법적 권리(불량품 환불)는 리텐션 오퍼로 막지 않음.
- 용어
  - 스탬프(stamp): 한 지역에 통째로 배포되는 앱·DB·AI 묶음
  - RLS(row-level security): PostgreSQL에서 테넌트별로 행 접근을 막는 기능. 테스트를 PostgreSQL RLS로도 돌리게 CI에 적혀 있음
  - ACP / UCP: AI 쇼핑 에이전트(ChatGPT 등)가 가게에서 바로 결제하게 하는 프로토콜(코드에 ACP 2026-01-30, UCP 2026-04-08 버전 기록)
  - MCP 서버: 외부 AI 클라이언트가 RetailPulse 데이터를 읽고 "제안"만 쓰게 하는 연결점
  - 10DLC: 미국 기업 문자 발신 번호 등록 제도

#### 누구를 위한 것인지
- 리테일 브랜드 5가지 프리셋: DTC(자사몰 브랜드), OMNI(온·오프라인 리테일러), SOC(소셜·마켓플레이스 셀러), B2B(도매), ENT(멀티 브랜드 그룹)
- 지역: 미국, 영국·유럽, 아시아(싱가포르·말레이시아), 호주·뉴질랜드. 중동은 서비스 안 함(D-3d). 통화 USD, GBP, EUR, SGD, MYR, AUD 등, 언어 영어·말레이어·중국어
- 파일럿(D-4, "Approved by owner"): 말레이시아 DTC 브랜드(asia), 호주 옴니채널 리테일러(au), 미국 브랜드 1곳(us, 프리셋 미정). 실명은 없음. 코드에는 organisations.pilot 플래그만 있음
- 사용자: 브랜드의 운영자·마케터·상담원·매장 직원·매니저(역할·스코프), 플랫폼 운영자는 Formee(config 주석 "Platform operator (Formee) provisions tenants")
- 외부 판매 SaaS 전제(요금제 entitlement, 테넌트 프로비저닝, 앱 마켓)

#### 핵심 특징
- 기능 183개를 전부 스위치로: 프리셋, 의존성, 요금제 상한, 조직·브랜드·매장 단위 덮어쓰기
- 지역 데이터 보관: 판매 지역 스탬프 안에 데이터·AI 호출·음성. 허용된 AI 리전 밖이면 시작 거부, 잘못 설정되면 오프라인 대체로 떨어짐
- AI는 Azure OpenAI 하나(같은 지역), 장애 시 결정론적 "offline stand-in". 브랜드별 월 AI 예산
- 에이전트 안전장치: 자율 수준 L0~L3, 승인 대기열, append-only 행동 로그, 프롬프트 인젝션 차단·카드번호 제거, 가격·할인 하한 검증(AI가 말한 가격이 카탈로그와 다르면 차단)
- 동의 중심 메시징: 채널·목적별 동의 원장, 지역별 조용한 시간(보류 후 발송), 주간 발송 상한, STOP/START/HELP, 마켓플레이스 구매자는 마케팅 대상 아님(D-13)
- 리테일 특화: 협상 에이전트(하한가 비공개, 양보 순서), 장바구니 회수 최소 인센티브 학습, 반품 포털(법정 권리 우선), POS 3종(Shopify POS, Square, Lightspeed), 마켓플레이스 5종, AI 검색 노출(ChatGPT·Gemini 등 유입 집계), AI 에이전트 결제(ACP/UCP)

#### 주요 기능
- 모듈 21개(registry_data.py): A 플랫폼·관리, B 고객 데이터·ID, C 커머스 커넥터·카탈로그, D AI 리드 생성 에이전트, E 소셜 허브(Facebook, Instagram, TikTok, LinkedIn), F 대화형 커머스·AI 쇼핑 에이전트, G 음성 접수·음성 에이전트, H 협상·오퍼·프로모션, I 마케팅 자동화·여정, J 세그먼트·예측, K 개인화·검색·추천, L 로열티·리뷰·추천인, M 고객 서비스·헬프데스크, N 영업 파이프라인·B2B, O 매출 인텔리전스·예측, P 옴니채널·POS, Q 주문·배송·구독, R 에이전틱 커머스·AI 노출, S 컴플라이언스·개인정보·신뢰, T 연동·확장, U AI 워크스페이스·코파일럿
- 대표 기능 (PHASE 문서 기준)
  - 고객: 통합 프로필 + AI 요약, ID 매칭·되돌릴 수 있는 병합, 동의 원장, 개인정보 요청(지역별 법정 기한), 가져오기 미리보기, 커스텀 필드, 데이터 품질 에이전트
  - 메시징·마케팅: 이메일·SMS·WhatsApp 한 파이프라인, 환영·장바구니·구매 후·윈백 여정, 자연어 세그먼트, RFM, 프롬프트로 캠페인 초안(승인 필요), 개인별 발송 시각, A/B(z-test), 브랜드 보이스 검사기
  - 소셜: 계정 연결, 플랫폼별 AI 초안, 승인·최적 시간 예약 게시, 통합 인박스, 스팸 숨김·답글 제안, 소셜 리스닝, 크리에이터 발굴·커미션, UGC 사용권
  - 상담·커머스: AI 쇼핑 에이전트(재고 있는 것만), AI 상담 에이전트(주문 소유자에게만 주문 정보), 상담 인박스·분류·SLA, 협상(채팅·WhatsApp), 쿠폰, 채팅 결제 링크
  - 음성: 동의 먼저 받는 AI 전화 접수(영어, 말레이어, 중국어), WhatsApp 음성 메모, 착불(COD) 확인 전화·문자(CONFIRM/DECLINE)
  - 로열티·리뷰: 포인트, 추천인(사기 검사), 검증 리뷰, 부정 리뷰 숨기지 않는 모더레이션, VIP 티어·유료 멤버십, 콘테스트·스핀(확률 공개)
  - 예측: CLV·이탈 기준선, 13주 매출 예측(80/95% 구간, 백테스트 MAPE), 다음 주문일, 할인 민감도, 이상 감지, 재고 소진일·재주문량
  - 운영: POS 3종, 픽업, 구독, 결제(Stripe, Billplz, iPay88 호스팅 페이지), 회계 일지(Xero, MYOB, NetSuite, SAP B1), 택배(J&T, Ninja Van, Pos Laju, DHL, Australia Post, Sendle), 마켓플레이스(Shopee, Lazada, TikTok Shop, Zalora, Amazon), 상품 피드(Google, Meta, TikTok)
  - B2B: 회사·신용 한도·가격표, 견적(정책 내 가격 설명), 결제 조건 협상, 영업 시퀀스(근거 기록 필수), WhatsApp 재주문
  - 플랫폼: REST API + OpenAPI 생성 SDK(Python, TS), 서명된 웹훅, Zapier/Make, MCP 서버, 에이전트 스튜디오, 디지털 직원, 앱 마켓, 샌드박스, 모바일 웹 앱(PWA 셸)
- Phase·Slice는 **개발 단계**이지 제품 모듈이 아님. 사이트에는 "183 features"보다 위 기능 묶음으로 보여야 함

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (1.0·2.0 문서 모두 금액 없음)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품), **폴더에 가격이 없어 대표님 12/07 메일 CRM 출시가(A)를 임시 표기**

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **RetailPulse** | Starter | $49 | $39 | $468 | Save 20% | 폴더 가격 없음, 12/07 메일 출시가 임시 |
|  | Growth | $99 | $79 | $948 |  |  |
|  | Scale | $199 | $159 | $1,908 |  |  |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | |  |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 없음 (12/08 폴더 81개 파일 전체 확인)
  - 1.0 Concept(`Archive/docs/RetailPulse_03_Concept.docx`) 14장 "Packaging concept": Starter / Growth / Scale / Enterprise와 포함 기능만, "Indicative only", 금액 없음
  - 2.0 Concept: "Out of scope for this concept: ... pricing figures". 2.0 Deck: "Pricing model: per location, per seat or both, with AI usage metered on top?"(결정 요청 질문)
  - 금액은 경쟁사 공개 가격뿐(2.0 Benchmark: Shopify POS, Lightspeed, Klaviyo, Dynamics 365 등)
  - 12/07 출시 임시가(CRM 툴 US$49 / 99 / 199)와 비교할 자사 가격 없음
- 참고(판매 가격 아님): 2.0 파일럿 데이터 3,300건 매출 RM 800,000, 목업 "Sales today RM 18,420" 등은 가상 데이터
- 이하 12/05 기록 (1.0): 판매 가격 금액 없음. `app/core/registry.py`에 요금제 이름 4개 Starter / Growth / Scale / Enterprise와 요금제별 포함 모듈만 정의, 금액 없음)
  - 요금제별 모듈: starter = A B C E F I J L M S T, growth = starter + D G H K O Q U, scale = growth + N P R, enterprise = 전부, A8(샌드박스)는 Enterprise 전용. 주석 "Plans (Concept section 14, indicative)": 금액이 있을 수 있는 Concept 문서는 폴더에 없음. 새 조직 기본 요금제는 growth(models.py)
  - DECISIONS D-7: "POS is a Scale-plan feature"
  - grep 범위: 폴더 README, 30개 zip 전부(md, py, json, ts, bicep, yml, 테스트)에서 price, pricing, $숫자, AUD, USD, per month, subscription, plan, tier, billing, stripe, seat, licen, fee, cost 등
- 참고가만 (판매 가격 아님)
  - AI 토큰 단가 설정(config.py, "verify against Azure pricing"): 1k 토큰당 마이크로달러 입력 fast 150 · standard 2,500 · reasoning 1,100 · embed 130, 출력 600 · 10,000 · 4,400 · 0 (클라우드 비용 추적용)
  - 브랜드별 AI 월 예산 기본 US$500(registry.py `monthly_limit_usd`)
  - 고객사 설정 기본값: 로열티 Silver 500.00, Gold 1,500.00(통화 단위 minor 50000/150000), 최소 마진 45%
  - 기능 설명 속 예시: "cost per lead under RM8"
  - 테스트 데이터: Linen shirt 90.00 AUD, 원가 27.00 등
- 문서에 나오는 숫자(전부 기능 범위·설계값, 실측 성과 아님): 183 features(90/71/22), 4 regions, 8 hook points, 13주 예측 80/95% 구간, 28일 백테스트, 협상 최대 3라운드, 에이전트 오퍼 토큰 30분, 결제 재시도 1/3/5일, 리뷰 후 추천 초대 90일에 1회
- 성과 KPI, 고객 수, 매출 효과 같은 마케팅 숫자는 **없음**

#### 규정/컴플라이언스 주장
- 인증(ISO, SOC 2 등)이나 "compliant" 주장은 **없음**. 대신 지역별 법률 이름을 코드에 목록으로 둠(regions.py)
  - 미국: CAN-SPAM, TCPA·FCC, 주 개인정보법(CCPA/CPRA)
  - 영국·유럽: UK GDPR·Data Protection Act 2018, PECR, EU GDPR
  - 아시아: 싱가포르 PDPA·DNC, 말레이시아 PDPA(2024 개정)
  - 호주: Privacy Act 1988·APPs, Spam Act 2003, Do Not Call Register Act 2006
- 기능 설명 S2: "Malaysia PDPA, Australia Privacy Act and Spam Act, GDPR: access, correction and deletion requests"
- 결제: 호스팅 결제 페이지만 써서 "PCI SAQ A" 범위(카드번호 미저장, 토큰만)
- 이메일: RFC 8058 원클릭 수신거부, SPF/DKIM/DMARC 검사, 하드 바운스 억제
- 미국 AI 전화는 사전 동의(TCPA), 영국은 분석 쿠키 동의 필요, 미국 콘테스트는 구매 불필요 추첨, 호주는 주별 경품 허가 번호
- 반품: 불량·파손·오배송은 환불·교체를 분명히 제시(호주 소비자법을 이름으로 쓰지는 않음, "statutory-rights rules")
- PHASE1_STATUS가 스스로 "Legal review: Counsel" 미완료로 적음(동의 문구, 리뷰 인센티브, 협상 고지, 녹음 고지, UK 분석 동의, 데이터 처리 약관)
- 상표: "RetailPulse" 상표 확인 미완(D-6), 제품명·도메인은 설정값(`RP_PRODUCT_NAME`, 기본 도메인 retailpulse.example)

#### 코드 실제 상태
- **12/08 기준 (2.0 Phase13)**
  - 스택: FastAPI, SQLite(개발)·PostgreSQL(운영, psycopg 3), Alembic, OIDC SSO(Entra ID, Google Workspace, Okta), 작업 실행기(일정 16개), 웹 화면은 프레임워크 없는 HTML·JS·CSS(`app/web/`, 약 1,860줄)를 FastAPI가 서빙. 운영 문서 `DEPLOYMENT.md`, `SECURITY_REVIEW.md`, `LOAD_TEST.md`, `UAT_REPORT.md`, `PILOT_RUNBOOK.md`
  - 테스트: 190개(직접 셈). 문서에 전체 개수 주장 없음. UAT 보고서는 역할별 자동 시나리오 10개 + 브라우저로 화면 점검했다고 씀(실행 안 함, 확인 불가)
  - **AI:** 기본 `none`(규칙 기반 "automation twin"이 모든 에이전트 응답). Anthropic 키를 넣으면 AI 사용. 실제 호출 기록 없음
  - **메시지:** 기본 `OutboxProvider`(발송함에 기록만). 일반 SMTP 발송기와 HTTP 문자 발송기 코드는 있음. WhatsApp(파일 11곳), B2B(8곳), 마켓플레이스 주문(4곳)은 코드에 있음. 1.0에 있던 Shopify 커넥터, 소셜(Instagram·TikTok·Facebook), Lazada·Shopee는 2.0 코드에 이름이 나오지 않음(grep 0)
  - **UAT는 가상 데이터:** "Teratai Bangsar"는 `seed_pilot.py`가 만든 가상 매장(직원 7, 상품 101, 고객 650, 91일 매출 약 3,300건). UAT 보고서 스스로 "실제 매장 직원의 승인 테스트를 대신하지 않음, 파일럿 1주차에 진행"
  - 배포·실제 고객: 0
  - **판정: 코드 일부 동작** (테스트 190개, 웹 화면, 운영·보안·파일럿 문서까지 있음. 그러나 AI 기본 꺼짐, 메시지는 기록만, 실제 매장·배포 0)
- 이하 12/05 기록 (1.0)
- 스택: Python 3.12, FastAPI, SQLAlchemy async, PostgreSQL 16(RLS) / 테스트는 SQLite, Alembic, Redis, PyJWT, Azure Container Apps·Key Vault Bicep, GitHub Actions(테스트 → Bicep 컴파일 → main 브랜치면 4개 스탬프 배포)
- **테스트 개수: 직접 센 값 214개**(`def test_`, 31개 파일, parametrize 0개). README나 문서에는 테스트 개수 주장이 **없음**(대신 "each slice ships with tests on SQLite and PostgreSQL"). 단계별 직접 센 값은 위 "읽은 파일" 참고(18 → 110 → 186 → 214). 테스트는 함수 하나가 여러 API 호출을 이어 가는 긴 시나리오형(예: ACP 결제 테스트는 카탈로그 가격 강제, 멱등성, 결제 수단 없으면 409, 권한 없는 키 403까지 확인). 실행은 안 했으므로 통과 여부는 확인 못 함(문서도 "통과했다"고 쓰지는 않음)
- 실제로 동작할 로직(코드로 읽힘): 테넌시, 역할·스코프, 토글 해석, 훅, 감사 로그, 잡 큐·아웃박스, 동의·조용한 시간·발송 상한, 세그먼트 규칙, 협상 정책 엔진, 쿠폰, 로열티 원장, 예측(통계 기준선), 웹훅 서명 검증(Shopify, Meta, Stripe, Billplz, iPay88 HMAC), ACP/UCP 결제 흐름, 엣지 라우팅
- **외부 연동은 거의 전부 가짜(Fake) 또는 미구현**: `FakeShopify`(실제 토큰 교환은 `NotImplementedError`, "wired when the app is approved"), `FakeProvider`(이메일·SMS·WhatsApp), `FakeSocial`, `FakeSpeech`, `FakeDialer`, `FakeCalendar`, `FakeAds`, `FakeBigCommerceAPI`, `FakeLeadSource`, `FakeProspectSource`, `FakeListening`, `FakeEnrichment`, `FakeDNS`, `FakePush`. 결제 링크는 `https://pay.<provider>.example/...` 가짜 주소, Stripe charge는 가짜 `pi_` id 반환. 비밀값 저장은 "development stand-in for Key Vault"(메모리 dict)
- 실제 바깥으로 HTTP를 보내는 코드는 Azure OpenAI 호출(채팅, 임베딩, 비전), 엣지 ↔ 스탬프 중계, 고객사 아웃바운드 웹훅 정도. 테스트는 `RP_AI_PROVIDER=offline` + 모의 transport
- PHASE1_STATUS 스스로 "Feature-complete is not the same as pilot-ready"라고 하고, 라이브 연동(ACS 이메일·SMS·음성, Azure Speech, WhatsApp Cloud API, Shopify 쓰기, 캘린더, 광고 플랫폼), Meta/TikTok/LinkedIn 앱 심사, 발신 번호 등록, 부하·보안 테스트, 법률 검토를 미완으로 나열
- "183개 기능 전부 코드와 테스트 있음" 주장(PHASE3_PLAN): 기능 코드명을 grep하면 180개는 모듈 코드에 이름이 나오고, A6(다국어·통화)·C6(주문 동기화)·T1(SDK)은 "스위치 없는 기본 기능"으로 설명됨. 다만 상당수 기능은 위 가짜 어댑터 위에서만 돌아감
- 배포: Bicep과 배포 워크플로는 있지만 배포 기록, 실제 고객, 실제 데이터 흔적 **없음**. 파일럿 3곳은 "approved" 결정만 있고 이름·계약 없음
- 판정: **코드 일부 동작** (테스트 214개, 문서는 개수 주장 없음. 핵심 비즈니스 로직과 데이터 모델은 실제 코드이고 규모가 매우 큼. 그러나 AI는 테스트에서 오프라인 대체, 커머스·메시징·소셜·음성·결제 연동은 전부 Fake, UI 없음, 배포·실고객 0)

#### 디자인 시각 자료
- **12/08 기준: 있음**
  - **로고** (`Archive/logos/`, 1.0 시기): 아이콘, 로고, 흰색 로고 각각 png·svg(svg 코드로 확인). **분홍(#FF3D7F)→보라(#6A4FE0) 그라데이션** 둥근 사각형 안에 흰 쇼핑백 + 맥박선, 글자 "Retail"은 진남색(#1F1147), "Pulse"는 분홍. 2.0 목업 왼쪽 위 로고(파란 사각형 + 흰 맥박선)와 **색·모양이 다름**. 분홍·보라 그라데이션은 우리 Pulse 계열 색으로 오해될 수 있음
  - **2.0 화면 목업 PNG 5장** (`RetailPulse 05 Interface Mockup Screen 1~5.png`, 1125px 폭) + **05 Interface Design** 문서(HTML 0.9MB, PDF 3.5MB)
  - 직접 본 것(Screen 1 "Today at Central flagship"): 흰 배경 + 파란 강조, 왼쪽 메뉴(Sales, Support, Marketing, Analytics, Operations, Admin), 상단 "Ask RetailPulse" AI 질문창, KPI 4개(오늘 매출 RM 18,420, 재방문 고객, 로열티 사용, 열린 상담), "What changed today"(Analytics Agent 요약 + Show working·Undo), 승인 대기 카드 3개(Approve·Edit), 오늘 연락할 고객, 재고 주의 표. "Sample data" 표시
  - 프론트엔드 코드: `app/web/`(HTML·JS·CSS). 실행하면 볼 수 있음. Figma 링크 없음
  - 1.0 `Archive/docs/RetailPulse_Benchmark_Template.png`는 벤치마크 표 그림(화면 아님)
- 이하 12/05 기록 (1.0)
- **이미지, 로고 시안, 스크린샷, 목업, pptx/docx, Figma 링크, 영상: 없음** (30개 zip과 폴더 전체에 png/jpg/svg/css/html 파일 0개)
- 코드 안 인라인 화면(실행하면 볼 수 있는 화면, 실행 안 함)
  - 직원용 설치형 웹 앱 셸 `/app` (`app/modules/platformx/data_router.py`의 SHELL 문자열): "Today" 제목, 카드 하나("Sign in to see your inbox, approvals and alerts." 로그인 후 열린 티켓·승인 수), "Hold to speak a note" 버튼 하나. system-ui 글꼴, 흰 배경 + 회색 카드(#f4f5f7, radius 12), 다크 모드 지원. 로그인 화면은 없고(localStorage 토큰 전제), 음성 버튼에 동작 코드 없음
  - 앱 아이콘 `/app/icon.svg` (같은 파일 인라인 SVG): 남색(#1F3A5F) 둥근 사각형 위에 흰색 상승 꺾은선. 매니페스트 theme_color #1F3A5F. 사실상 유일한 브랜드 색
  - 수신거부 확인 페이지(`messaging/router.py` `/u/{token}`), 설문 감사 페이지(`support/router.py` `/s/{token}`): 문장 한 줄짜리 HTML
- 프론트엔드 프레임워크, 디자인 토큰, 컴포넌트 라이브러리 **없음**. API(OpenAPI)와 SDK 중심 백엔드 제품
- 결론: 사이트용 시각 자료는 직접 만들어야 함

#### 근거 없거나 문서끼리 안 맞는 부분
- **12/08 기준**
  - 근거 문서 문제(4장 34번)는 해소: 1.0 문서(`Archive/docs/`)와 2.0 문서 세트가 모두 있음
  - **코드베이스가 셋:** 1.0(183개 기능, 테스트 214), 중간 시도 RP_Phase0~1, 2.0(120개 스위치, 테스트 190). 2.0 Concept가 "Nothing from any other project is reused"라고 명시. 이전 빌드를 버린 이유는 문서에 없음
  - 2.0 Deck: "No code, phases or packaged builds until Zubair approves all five documents". 같은 폴더에 Phase0~13 코드가 있음(문서 승인 여부는 폴더로 확인 불가)
  - Phase12 README "RetailPulse is now ready to run in production"과 Phase13 UAT의 "실제 직원 승인 테스트는 파일럿 1주차"가 함께 있음. "production ready"는 소프트웨어 설정 기준
  - 1.0 Concept 두 벌: `RetailPulse_03_Concept.docx`는 v1.4(11/29, "Approved for build"), `(1)`은 v1.1. 이름만 보면 반대로 오해할 수 있음
  - 1.0은 Azure OpenAI만, 2.0은 Anthropic API. AI 공급자 방침이 바뀌었는데 이유 설명 없음
  - 2.0 기능 스위치 120개 vs 1.0 기능 183개. 같은 이름 제품의 범위가 줄었음(2.0 코드에 Shopify, 소셜 채널, Lazada·Shopee 이름 없음)
  - 로고: 1.0 로고 파일(분홍·보라)과 2.0 목업 속 로고(파랑)가 다름
- 이하 12/05 기록 (1.0)
- 최종 zip README 제목이 "Phase 0 complete, Phase 1 in progress"로 **Slice1 이후 한 번도 안 바뀜**(30개 zip 중 29개 README 동일). 실제 문서는 Phase 3까지 완료라고 함
- 폴더 맨 위 README는 "설계 문서 승인 후 코딩 시작", "Azure Australia East", 계획 폴더 `app/ml/`, `app/adapters/`를 말하지만 zip 코드에는 `app/ml`, `app/adapters` 없음(가짜 어댑터는 각 모듈 안에 있음). 설계 문서 4개(02 System Architecture, 03 Concept 등)도 폴더에 없음
- 기능 개수: PHASE1_PLAN 제목 "89 features", PHASE1_STATUS·레지스트리 90개. PHASE2_PLAN이 "earlier documents said 89 and 72; the registry is correct"라고 스스로 인정(레지스트리 직접 셈 90/71/22 = 183 일치)
- 지역 결정이 하루(29 Nov 2026) 안에 D-3a → 3b → 3c(UAE 포함 5개) → 3d(4개, 호주 Melbourne → Sydney)로 네 번 바뀜. Phase0 zip의 REGIONS.md는 호주 호스팅 Melbourne + AI Sydney였고 최종은 Sydney 단일
- PHASE1_PLAN의 slice 12b, PHASE2_PLAN의 P2-10b, PHASE3_PLAN의 P3-4는 개별 zip이 없고 "Complete" zip에만 있음(문제는 아니지만 파일 이름만 보면 빠진 것처럼 보임)
- 요금제 이름(Starter/Growth/Scale/Enterprise)은 Concept 문서 14장 기반 "indicative"라고만 있고 금액·근거 문서가 없음. POS를 Scale 전용으로 정했는데 호주 파일럿(POS 필요) 요금제는 미확정(D-7)
- "Pulse family", "shared Pulse core", "Other Pulse products must adopt 2.0"(D-2): 다른 Pulse 제품 코드와 실제로 공유되는 패키지는 이 폴더에 없음(훅 이름만 같은 문자열). 우리 팀 제품 Pulse(AI 소셜미디어)와의 관계 설명 없음
- "Approved by owner" 결정(파일럿, 지역, POS) 근거 문서·회의록은 폴더에 없음

#### 업종
- 리테일·이커머스 전용(온라인 브랜드, 옴니채널 매장, 소셜·마켓플레이스 셀러, B2B 도매, 멀티 브랜드 그룹)
- 허브 산업 8개(HR, Sales and Marketing, Security, Education, Health, Childcare, Real Estate, Sports) 중 딱 맞는 곳 없음. 가장 가까운 것은 **Sales and Marketing**(CRM, 메시징, 소셜, 리드 생성). 다만 POS, 반품, 재고, 결제, 마켓플레이스까지 포함해 "리테일 운영 플랫폼"에 가까움
- 제안: 새 산업 **"Retail"**(또는 "Retail and eCommerce") 추가 후 RetailPulse를 넣고, Sales and Marketing에서 cross-link. 새 폴더 중 Picker도 파일 이름에 "Retail Benchmark", "Catalogue Taxonomy"가 있어 리테일일 수 있음(내용 확인 안 함)

#### 겹침
- **Pulse(우리 팀 AI 소셜미디어 제품)**: 이름 충돌이 가장 큼. "RetailPulse"가 스스로 "Pulse family"라고 부르고, 다른 "~Pulse" CRM 6개(BuildPulse, CarePulse, EduPulse, EstatePulse, Hospitalitypulse, kinderpulse)와 함께 허브에 올리면 우리 Pulse의 업종판처럼 읽힘. 기능도 겹침: RetailPulse 모듈 E(AI 콘텐츠 스튜디오 E2, 최적 시간 예약 게시 E3, 소셜 인박스 E4, 댓글 관리 E5)와 I9(AI 광고 크리에이티브)는 Pulse의 "AI로 SNS 콘텐츠 만들고 게시"와 같은 영역. 단 RetailPulse의 소셜 연동은 전부 FakeSocial
- 다른 "~Pulse" 새 폴더(CRM_BuildPulse, CarePulse, EduPulse, EstatePulse, Hospitalitypulse, Hospitalitypulse 2, kinderpulse): 같은 "Pulse family" 업종 CRM 시리즈로 보임. 근거: RetailPulse D-2가 공통 훅 2.0 채택을 "other Pulse products"에 요구, 훅 이름 lead.created 등이 CarePulse 코드와 EduPulse 문서에도 나옴(grep). 구조·코드가 같은지는 확인 안 함
- BlueGen(리드 운영, 사람 승인 발송): RetailPulse 모듈 D(리드 에이전트, 댓글 → DM, 리드 광고, 웨이팅리스트)와 N6(근거 있는 영업 시퀀스), D10(공개 자료로 잠재 고객, 초안만)이 겹침. 둘 다 "승인 후 발송"
- Watchdog(AI 에이전트 감독): RetailPulse 내부의 승인 대기열(S5), 행동 로그(S6), 자율 수준, 디지털 직원(U4)이 Watchdog의 "에이전트 행동을 사람이 승인·정지" 개념과 겹침(RetailPulse는 자기 에이전트만)
- Crew OS: U4 "digital employees"(이름 있는 사용자로 일하는 에이전트, 일일 한도, 일시정지)와 U2 에이전트 스튜디오가 Crew OS의 AI 역할 팀 개념과 일부 겹침
- Reception 24:7: 이름상 겹칠 수 있음(확인 안 함). RetailPulse G1 AI 전화 접수, F2 상담 에이전트와 같은 영역일 가능성. 그 폴더에 "02_System_Architecture_Design", "03_Concept_Design" 문서가 있어 RetailPulse가 참조하는 설계 문서 이름 체계와 같음(내용 비교 안 함)
- Picker: 이름·파일명상 리테일 카탈로그 관련일 수 있음(확인 안 함)
- Plotara, Primeform 등 다른 기존 제품과는 겹침 없음

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing의 AI CRM 에디션 (Retail 새 산업은 만들지 않음). 아래 업종 제안은 12/05 검토 기록
##### Tool row (업종 페이지)
- name: RetailPulse (상표 확인 D-6과 Pulse 이름 정리 전이면 이름 확정 필요)
- short-name chip: RetailPulse
- summary: An AI-first CRM for retail brands, online and in store.
- desc: RetailPulse brings shopper profiles, consent, messaging, social, service and loyalty into one place, with AI agents that draft, answer and recommend inside the limits you set.
- highlights
  - [One view of every shopper, "Profiles, orders, consent and preferences from your store, social and marketplaces in one record.", users]
  - [AI that works inside your rules, "Shopping, support and offer agents follow your price floors and send risky actions for approval.", shield-check]
  - [Hosted in your region, "Data and AI stay in the region you sell in: USA, UK, Southeast Asia or Australia.", globe]

##### Tool page
- hero desc: Retail teams juggle a store platform, an email tool, a social inbox, a helpdesk and a loyalty app. RetailPulse puts shoppers, messages and orders in one place, and adds AI agents that answer, recommend and follow up, always within your pricing rules and with a person approving anything out of policy.
- journey (flow 5단계)
  1. Connect · "Bring in your store, point of sale and marketplaces." · Shopify, WooCommerce, BigCommerce, Adobe Commerce
  2. Understand · "Every shopper becomes one profile with consent and history."
  3. Engage · "Welcome, abandoned cart and win-back journeys across email, SMS and WhatsApp."
  4. Serve and sell · "AI answers order questions and recommends in-stock products."
  5. Keep them coming back · "Points, reviews, referrals and VIP tiers."
- features
  1. Shopper profiles and consent · "One record per shopper, with every consent and its source." · Matching across email, phone and social · Consent by channel and purpose · Quiet hours and weekly caps · 시각: 프로필 카드 + 동의 원장 줄
  2. Messages that respect the rules · "Email, SMS and WhatsApp through one pipeline that checks consent before every send." · Held in quiet hours, not dropped · Unsubscribe and STOP handled · Brand-voice check before approval · 시각: 메시지 초안 + "Held until 8:00" 칩
  3. AI agents with limits · "Shopping and support agents answer from your catalogue and policies." · In-stock recommendations only · Order details only for the order's owner · Offers never go below your floors · 시각: 채팅 + 정책 카드(Floor hidden)
  4. Social in one inbox · "Comments and messages from your pages in one place, with drafted replies." · Drafts per platform · Approval before posting · Spam hidden for review · 시각: 인박스 목록
  5. Returns and loyalty · "A returns portal that always shows the refund, plus points, tiers and reviews." · Refund shown alongside any offer · Points reversed on refunds · Negative reviews never hidden · 시각: 반품 옵션 카드
- ai cards
  - [shopping-bag, "Shopping agent", "Suggests in-stock products within the shopper's budget."]
  - [headset, "Support agent", "Answers order and policy questions from your help articles."]
  - [tag, "Offer agent", "Negotiates within your discount and margin limits."]
  - [chart-line, "Daily brief", "Flags unusual days and explains what changed."]
- audience cards
  - [Direct-to-consumer brands, "Own the relationship with every shopper, from first visit to repeat order."]
  - [Omnichannel retailers, "Connect online orders and in-store sales in one shopper record."]
  - [Social and marketplace sellers, "Answer comments and messages fast, and keep marketplace buyers separate from your marketing list."]
- FAQ
  - Q: Which store platforms does RetailPulse work with? A: RetailPulse is designed for Shopify, WooCommerce, BigCommerce and Adobe Commerce, with point-of-sale and marketplace connectors planned alongside. Talk to the Formee team about your setup.
  - Q: Can the AI give away discounts on its own? A: No. Every offer is checked against the price floors and limits you set, and anything outside them goes to a person.
  - Q: Where is my data stored? A: In the region you sell in. RetailPulse is designed to run in the USA, the UK, Southeast Asia or Australia.
  - Q: Does RetailPulse message shoppers without consent? A: It is designed to check consent, quiet hours and frequency limits before every message.
- 빼야 할 주장: "183 features", "all features built", 테스트 개수, 연동 이름(Shopee, Lazada, Xero, Stripe, Meta 등)을 연결된 것처럼, "PCI compliant", "GDPR compliant" 같은 준수 표현, "ChatGPT checkout", 파일럿 브랜드가 쓰는 것처럼 보이는 문구, 확정 가격
- 필요 아이콘: shopping-bag, tag, chart-line, globe, store (Lucide, icons.js에 없으면 추가)

#### CEO에게 확인할 것
- (12/08) 기준 코드: 1.0(온라인·소셜 중심)과 2.0(매장·POS 중심) 중 2.0을 제품으로 보면 되는지
- (12/08) 파일럿: "Teratai Bangsar" 1개 매장 파일럿이 실제 계획인지(데이터는 가상). 첫 시장이 말레이시아인지
- (12/08) 가격: 금액이 어디에도 없음. Deck 질문(매장당 / 좌석당 / AI 사용량 별도)에 대한 결정, 또는 12/07 출시 임시가 US$49 / 99 / 199 적용 여부
- (12/08) 로고: `Archive/logos`의 분홍·보라 로고(1.0)와 2.0 목업의 파란 로고 중 어느 것인지
- (12/08) 범위: 1.0의 Shopify, 소셜 채널, Lazada·Shopee 연동이 2.0에서 빠진 것이 의도인지
- 이름: "RetailPulse"와 "Pulse family"를 공개해도 되는지. 우리 Pulse(AI 소셜미디어)와 어떤 관계인지(같은 브랜드 시리즈, 별개 제품, Pulse 소셜 기능을 RetailPulse가 대체하는지). 상표 확인(D-6) 결과
- 허브 산업: 새 "Retail" 산업을 만들지, Sales and Marketing에 둘지. 다른 "~Pulse" CRM 6개도 각 업종(Real Estate, Childcare, Health 등)에 둘지 "CRM" 묶음으로 둘지
- 가격: Starter / Growth / Scale / Enterprise 금액과 근거 문서(Concept 14장). 허브 공통 $29/79/199에 맞출지
- 설계 문서 4개(02 System Architecture, 03 Concept 등): 폴더에 없음. 받을 수 있는지
- 파일럿 3곳(말레이시아 DTC, 호주 옴니채널, 미국 브랜드)이 실제 계약된 고객인지, 시작 시점
- 라이브 연동·플랫폼 심사(Meta, TikTok, Shopify 앱) 진행 상황과 출시 목표일

#### 가장 큰 리스크
- (12/08) 2.0은 "production ready", "pilot" 문서까지 갖춰 바로 쓸 수 있는 제품처럼 보이지만 파일럿 매장·데이터는 가상이고 AI·메시지 연동은 꺼져 있음. 같은 이름으로 코드베이스가 세 번 바뀌어 범위(1.0 183개 → 2.0 120개)와 AI 공급자까지 달라졌는데, 가격은 여전히 없음
- (12/05 기록) 규모가 매우 큰 진짜 백엔드 코드(약 22,000줄, 테스트 214개)라 "완성된 리테일 CRM"처럼 소개하기 쉽지만, 쇼핑몰·메시지·소셜·음성·결제 연동은 전부 가짜이고 UI도 배포도 고객도 없음. 여기에 "RetailPulse / Pulse family" 이름이 우리 팀의 실제 운영 제품 Pulse와 겹치고 기능(소셜 콘텐츠·게시)까지 겹쳐, 허브에서 두 제품의 정체가 섞이고 상표 문제까지 생길 수 있음.

### 2-30. SMS (SMS Build)


#### 읽은 파일
- 소스: `Others/SMS Build/` 의 zip 7개 (sms_part1..6.zip, sms_part3_testfix.zip). 별도 docx/PDF/기획서 없음.
- 압축 해제: `<scratch>/x/sms/sms_part1` ~ `sms_part6`, `sms_part3_testfix` (각각 별도 폴더, 7개 모두 풀었음).
- 정독: README_PART1~5.md, part6 README.md, backend/docs/DECISIONS.md, DECISIONS_PART2/3/4/5.md (일부), platform/tcsi.py, platform/mail.py, reports.py 목록, enums.py 일부, staff/student 포털 layout.tsx 메뉴, leads/page.tsx, testfix 파일.
- grep 으로만 확인: 나머지 모델/서비스 코드, 테스트 파일.
- 못 읽은 것: 문서들이 근거로 드는 원본 기획서 "SMS Portal Design Report v3", "Module Business Guide", "Frontend guide", Figma, staging. 폴더에 없음.
- 비교용으로 `Others/LMS Build/lms_part1.zip`, `lms_part6.zip` 은 `unzip -l` 과 part1 README 앞부분만 봤음 (overlap 확인용).

#### 파트 구조: 누적인가, 분리 조각인가
- **분리 조각 (additive slice)**. 각 zip 은 이전 파트 위에 "덮어 풀기"하는 추가 파일만 담음. "No earlier file is replaced" (README_PART2~5). part6 README: "Built in six parts; each part only added files."
- 즉 최종 제품 = part1 + part2 + part3 + testfix + part4 + part5 + part6 를 순서대로 합친 것. part6 만 단독으로는 백엔드가 없음.
- sms_part3_testfix.zip (788 bytes): `backend/tests/part3/test_addons.py` 한 파일. Part 3 테스트가 "add-on 은 part3 하나뿐"이라고 가정해서 Part 4 설치 후 2개 실패하던 것을 고친 패치 (README_PART4 끝부분).
- 파트는 **빌드 단계**이자 대략 모듈 묶음:
  - Part 1: 코어, 설정, DB 모델 66개 테이블, 마이그레이션, 로그인(JWT), 역할/권한(RBAC 7개 역할, 120개 권한)
  - Part 2: 학생 리드(마케팅 CRM), 입학 제안서(Offer letter, 전자서명), 학생 기록, 온라인 지원서, 서류 업로드 링크
  - Part 3: 학사: 과정/유닛, 캠퍼스/강의실, 학사 일정, 반 편성과 세션 자동 생성, 시간표, 수강 등록, 출석
  - Part 4: 학비 청구서/수납, 장학금/분납, 학생 요청(티켓), 문서 템플릿/발급, 현장실습(placement), 사고(incident) 기록
  - Part 5: 리포트/알림 규칙, 감사 로그, 알림·이메일(발송은 stub), TCSI 읽기 전용 stub, 스케줄러
  - Part 6: Next.js 포털 2개(교직원/학생), Docker Compose, nginx, gunicorn, 통합 README

#### 무엇인지 / 누구를 위한 것인지
- **SMS = Student Management System** (학생 관리 시스템). 문자 메시지(SMS) 아님. 확인 근거: 모든 README 제목 "SCEI-HE Student Management System", DB 이름 `student_management_db`.
- 특정 기관 1곳을 위해 만든 맞춤형 시스템: **SCEI-HE**. 리드 번호 `SCEI-2026-00001`, `INSTITUTION_NAME` 기본값 `SCEI-HE`, 포털 이름 "SCEI-HE Staff Portal / Student Portal".
  - "HE" = Higher Education (고등교육). SCEI 의 풀네임은 파일 어디에도 없음.
- 대상: **호주 고등교육기관 (사립 HE provider, 유학생 받는 곳)**. 근거: TCSI(호주 고등교육 학생 데이터 정부 보고), EFTSL(학업 부하 단위), CRICOS 코드, CoE/VOE, OSHC(유학생 건강보험), 비자 만료, USI, TFN, BSB/BPAY, 테스트 캠퍼스 "Sydney", 과정 "Bachelor of IT". LMS README 에는 "04:00 Melbourne" 시간대.
  - RTO(직업교육기관) 나 초중고(school) 대상 흔적 없음. AVETMISS 언급 0건. 대학급 고등교육 사립기관 1곳용.
- 구매자: 교육기관 경영진/운영팀. 사용자: 입학·마케팅 담당(admissions, BD, lead tracking), 교직원/강사(teacher), 관리자, 학생(학생 포털).
- 용어:
  - Lead: 문의한 예비 학생. 유학원(Agent) 경유 또는 개인 문의. 출처: Agent, Meta Ads, Website, Enquiry Form, BDO Link 등.
  - Offer letter: 입학 제안서. 학생이 온라인으로 서명하고 수락.
  - CoE (Confirmation of Enrolment): 호주 유학생 비자용 입학 확인서. VOE 는 등록 확인서.
  - TCSI (Tertiary Collection of Student Information): 호주 정부에 고등교육 학생 데이터를 보고하는 시스템. PRODA 는 그 인증 수단.
  - EFTSL: 정규 1년 학업량 대비 수강 부하.
  - CRICOS: 유학생 대상 과정 등록 코드.
  - USI: 호주 학생 고유 번호. TFN: 세금 번호.
  - Placement: 외부 기관 현장실습.

#### 핵심 특징 / 주요 기능
- 한 학생의 전체 생애주기를 한 기록에: 리드 → 지원 → 제안서 → 등록 → 수업·출석 → 학비 → 실습 (part6 README 첫 줄).
- 리드 CRM: 20개 상태, 4단계 파이프라인, 자동 배정(옵션), 일괄 처리, 대시보드(퍼널, 단계별 소요 시간, 출처 품질), 서류 요청 링크.
- 입학 제안서: 초안 → 발송 → 만료/연장/철회, PDF, 학생 전자서명 수락, 만료 전 리마인더.
- 학생 기록: 국내/유학생 구분, 필수 18개 항목 "Ready / Missing Information" 상태, 여권·비자·OSHC 만료 알림, TFN·여권번호 암호화 저장, CSV 내보내기.
- 학사: 과정/유닛, 캠퍼스/강의실, 학기·방학, 반 편성 시 세션 자동 생성, 강의실/강사 시간 충돌 검사, 시간표, 출석(80% 미만 경고).
- 학비: 학비 구조(버전 관리), 분납·할인·장학금, 청구서 일괄 발행, 납부 증빙 업로드 후 직원 승인, 연체 리마인더, 학생별 원장.
  - 카드 결제는 외부 URL 링크 옵션뿐, PG 연동 없음. 계좌이체/BPAY 는 안내 정보만 표시.
- 요청(티켓): 학생 요청 접수, 유료 요청은 청구서 자동 생성.
- 문서: 템플릿 버전·검토 주기, PDF 발급, 만료/폐기 워터마크, ZIP 다운로드.
- 실습: 실습처(host) 관리, 가능 인원 요청 링크, 학생 체크인/아웃, 실습 시간 집계. 사고 기록 10종, 심각도별 알림.
- 리포트 18종 내외 (리드, 제안서, 등록·EFTSL, 출석 위험, 비자 만료, 서류 만료, 청구·수납, 실습 시간, 사고, 요청, 강의 부하). CSV/XLSX, 예약 리포트, 알림 규칙.
- 감사 로그, 인앱 알림, 이메일 아웃박스, 스케줄러(중복 실행 방지).
- 교직원 포털 메뉴: Dashboard, Student leads, Offer letters, Students, Courses & units, Campuses, Academic calendars, Timetable & attendance, Student finance, Requests, Document library, Placements, Incidents, Reports, Audit log, Staff users.
- 학생 포털 메뉴: Dashboard, My details, Units & classes, Timetable, Attendance, Account, Requests, Documents, Placement (+ 공개 페이지: Apply, 제안서 수락, 서류 업로드, 실습처 응답).

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (학비 청구 데이터만)
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 공통 요금제 Basic / Standard / Premium(12/07 출시 임시가), 연간 20% 할인, 14일 무료 체험, Education bundle(25% 할인)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **SMS** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **Education bundle (이 제품 포함)** | Basic | $87 (was $116) | $69 (was $92) | $828 | Save 20% | 4 tools, 25% off |
|  | Standard | $237 (was $316) | $189 (was $252) | $2,268 |  |  |
|  | Premium | $597 (was $796) | $477 (was $636) | $5,724 |  |  |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **없음.** 판매 가격 없음. 코드의 금액은 학생 학비 청구(수납 기능) 데이터
- 가격: 어디에도 없음.
- 숫자 (모두 README 자기 주장):
  - 테스트: 백엔드 338개 통과 주장 (part6 README), 프론트 25개. 파트별 94 / 112 / 49 / 34 / 39 / 10.
  - 66개 DB 테이블, 7개 역할, 24개 모듈 × 5개 동작 = 120개 권한 (README_PART1, DECISIONS D10).
  - JWT 액세스 1시간, 리프레시 24시간.
- 보안 소구점 (README_PART1): 1인 1세션, 비활성화 즉시 차단, 초대/재설정 링크 1회용·해시 저장, bcrypt, 로그인 속도 제한, TFN/여권번호 암호화, httpOnly 쿠키.
- AI: **없음**. "Out of scope: ... AI functions" (DECISIONS.md), "Not built: ... AI features" (part6 README). DB 에 AI Notes 컬럼만 있고 비어 있음 (DECISIONS_PART2 L12). AI 는 별도 LMS Build 쪽 AI gateway 에 있음.

#### 규정/컴플라이언스 주장
- **TCSI**: 읽기 전용 **stub** 만. `TCSI_MODE=stub` 은 정부 시스템이 아니라 "this system's own data shaped as TCSI elements" 로 응답. "Live PRODA/TCSI exchange is not implemented and cannot be selected." (platform/tcsi.py 상단). 제출(submission) 은 "next phase, not built".
- TCSI 코드 검증 일부: E315 성별, E316 원주민 여부, E358 시민권, USI 형식, TFN 체크섬만. 나머지 코드는 길이만 검사 (DECISIONS_PART2 S4).
- **CRICOS**: 과정에 `cricos_code` 필드 하나, 리포트 그룹 이름 "Compliance/CRICOS" (비자 만료, 서류 만료 리포트 2개). ESOS/National Code 준수 로직 없음.
- **PRISMS** (유학생 CoE 발급 정부 시스템): 언급 0건, 연동 없음. CoE 번호는 수기 입력 필드.
- **AVETMISS / RTO / ASQA**: 언급 0건. VET 보고 기능 없음.
- **TEQSA**: 언급 0건.
- **개인정보 (Privacy Act / APPs)**: "privacy" 단어 0건. 기술적 보호(암호화, 마스킹, 감사 로그)는 있지만 법 준수 주장은 없음.
- 백업: "None of these is automated here (the spec notes there are no backups yet)" (part6 README).
- 인증/감사/외부 검증 언급 없음.

#### 코드 실제 상태
- 스택: Flask 3 + SQLAlchemy + Alembic + MySQL 8 (테스트는 SQLite), JWT, Redis(rate limit), Next.js 15 포털 2개 + 공유 패키지, Docker Compose + nginx + gunicorn + 스케줄러 컨테이너.
- 백엔드 코드는 실제로 꽤 상세함 (서비스, 검증, 상태 전이, 권한 검사). stub 표시(TODO 등)는 거의 없음.
- 테스트 함수 개수 (`def test_` grep): part1 90, part2 111, part3 49, part4 34, part5 34, part6 10, 프론트 it/test 25. 주장 수(94/112/49/34/39/10)와 거의 일치. part1·part5 차이는 parametrize 일 가능성 (확인 안 함, 실행 금지라 통과 여부는 미검증).
- stub/미구현 (문서 스스로 인정):
  - 이메일: `MAIL_BACKEND=log` 기본, "No real email is sent." (README_PART5). `send_one` 이 로그만 남김 (platform/mail.py:52-62).
  - TCSI: 위와 같이 자체 데이터를 TCSI 모양으로 돌려주는 stub.
  - 카드 결제: URL 링크 설정만.
  - 미구축: 성적·졸업(results/graduation, ITG), 이벤트, 코호트, QA 정책, AI, 예약 청구서 발행(F10), 실습 반복 일정(P4), 장학금 인원 제한 미적용(F3).
  - 알려진 버그: 리프레시 토큰 재사용 시 세션 종료가 안 됨. "not changed, because Part 1 is frozen" (part6 README Known limitations).
- 배포: "Not run here: the Docker images. The build environment had no Docker." (part6 README). 실서버 배포 흔적 없음. 실제 기관 운영 데이터 없음 (테스트 데이터는 a@x.test 등).
- 프론트엔드는 얇음: staff 페이지들 합계 약 575줄, 공통 `ResourceList` 로 목록/필터 위주 화면. 백엔드에 비해 UI 완성도는 낮을 가능성.
- 판정: **코드 일부 동작** (실제 백엔드 + 다수 테스트, 문서는 전부 통과 주장. 단 이메일·TCSI·결제는 stub, 배포·실사용 없음, 테스트도 직접 실행해 검증하지 않음).

#### 근거 없거나 문서끼리 안 맞는 부분
- 테스트 수: README 는 part1 94, part5 39 라고 하지만 `def test_` 는 90, 34. parametrize 로 늘어날 수 있으나 파일당 1회만 사용해서 차이를 다 설명하는지 불확실.
- README_PART1 은 "replaying a used refresh token ends the session" 이라고 쓰지만 part6 README 는 실제로는 그렇게 동작하지 않는다고 인정. 보안 문구 그대로 쓰면 안 됨.
- 허브 현재 desc "for running a school or college": 코드는 호주 고등교육(HE) 사립기관 1곳 맞춤. school(초중고) 기능(학부모, 학년, 성적표) 없음. "college" 는 호주식 사립 HE college 의미라면 맞음.
- 허브에 "Enrolments, attendance and student records" 만 있는데 실제 강점은 입학 CRM(리드·제안서)과 유학생 서류 관리. 이 부분이 빠져 있음.
- RBAC 카탈로그 BD 역할 설명에 "AI Notes" 가 있지만 AI 기능은 미구축 (rbac/catalogue.py:123 vs DECISIONS L12).
- 원본 기획서(Design Report v3, Business Guide, Figma, staging) 는 폴더에 없어서 주장 대조 불가.
- 성적/졸업이 빠져 있는데 "whole lifecycle" 이라고 표현 (part6 README). 성적은 LMS Build(c3_results_batch) 쪽에 있음.

#### 다른 Formee 제품과의 겹침
- **LMS Build 와 한 세트**. LMS README: "Part 1 of the six-part build in the SCEI-HE LMS Design Report v1". 같은 기관(SCEI-HE), 같은 스택, LMS 가 SMS 의 로그인 토큰·RBAC 테이블을 그대로 쓰고(SMS identity DB read-only bind), SMS 와 웹훅 동기화. `lms/sms_changes/` 에 SMS 패치 키트(C1~C8: 연동 아웃박스, API 클라이언트, 성적 배치, LMS 이벤트, 유닛 자가 등록, RBAC).
  - 역할 분담: SMS = 행정/기록(입학, 등록, 학비, 출석, 보고). LMS = 수업/학습 + AI gateway + 성적.
  - 허브에서는 같은 Education 산업 안에 나란히 두고 "SMS 와 연결되는 LMS" 로 서로 링크 추천. 허브에서 같은 기능(시간표, 수강 등록)을 두 번 소구하지 않도록 주의.
- Lumina 등 다른 교육 제품과의 관계는 이 폴더에서 근거 없음.
- 현장실습/사고 기록은 Aged care, Childcare 실습 기관과 연결될 여지가 있으나 근거 없음.

#### 사이트 배치안

##### Tool row (Education 산업 페이지)
- name: Student Management System
- chip: SMS
- summary: One student record from first enquiry to placement.
- desc: Admissions, enrolments, timetables, attendance, fees and student documents for higher education providers.
- highlights:
  - [Admissions pipeline, Track enquiries and agents through to a signed offer., megaphone]
  - [Classes and attendance, Build timetables and mark attendance by session., calendar-clock]
  - [Student finance, Issue fee invoices and verify payments in one place., receipt]

##### Tool page
- hero desc: Run admissions, enrolment, classes, fees and placements from one student record, with a staff portal and a student portal that share the same data.
- journey: **flow** (생애주기가 명확함)
  1. Enquiry and lead · chips: Student leads
  2. Offer and acceptance · chips: Offer letters
  3. Enrolment and student record · chips: Students, Courses & units
  4. Classes and attendance · chips: Timetable & attendance, Academic calendars
  5. Fees, requests and placement · chips: Student finance, Placements
- features (4):
  1. Admissions CRM
     - text: Every enquiry becomes a lead you can assign, follow up and move through a clear pipeline.
     - checks: Agent and direct enquiries in one list · Document requests by secure upload link · Funnel and time-in-stage dashboard
     - visual: 리드 칸반/퍼널 화면, 단계별 카운트 카드
  2. Offers students can sign online
     - text: Send offer letters as PDFs that applicants review, sign and accept from a single link.
     - checks: Draft, send, extend or withdraw · Typed or drawn signature · Expiry reminders
     - visual: 제안서 PDF 미리보기 + 서명 박스
  3. Timetables and attendance
     - text: Set up calendars and classes once, and sessions are generated for the whole semester.
     - checks: Room and teacher clash checks · Mark attendance per session · Flag students below the attendance threshold
     - visual: 주간 시간표 그리드 + 출석 체크 리스트
  4. Fees, documents and placements
     - text: Issue invoices, track payments, issue letters from templates and manage work placements.
     - checks: Fee structures, payment plans and scholarships · Document templates with expiry · Placement hosts and logged hours
     - visual: 학생 원장(statement) + 문서 카드 + 실습 시간 바
- ai cards (4): **주의: SMS 에는 AI 기능이 없음.** AI 카드를 넣어야 한다면 "자동화" 카드로 대체하거나, LMS 와 묶어서 "with LMS" 라고 표시. 대체안 (자동화, 사실 기반):
  - [calendar-clock, Sessions generated for you, Classes turn into a full semester of sessions automatically.]
  - [shield-alert, Expiry alerts, Visa, passport and document expiry flagged before it is due.]
  - [list-checks, Profile readiness, Shows which student profiles are missing required details.]
  - [clock, Scheduled reports, Reports and reminders run on a schedule and land in the inbox.]
- extra audience cards (3):
  - Admissions and marketing teams: Work agent and direct leads from first contact to accepted offer. · photo: 상담 데스크에서 노트북 보는 입학 담당자
  - Teaching staff: See your timetable and mark attendance for each class. · photo: 강의실에서 태블릿으로 출석 체크하는 강사
  - Students: Check classes, attendance, fees and requests in their own portal. · photo: 캠퍼스에서 휴대폰 보는 대학생 (유학생 느낌)
- FAQ (5, 솔직하게):
  1. Q: Is SMS a text messaging tool? A: No. SMS here stands for Student Management System.
  2. Q: Who is it built for? A: Higher education providers that manage domestic and international students, admissions and placements.
  3. Q: Does it report to government systems? A: It holds the data fields needed for reporting. Direct government submission is planned for a later phase.
  4. Q: Is there a student portal? A: Yes. Students can view their units, timetable, attendance, fees and documents, and raise requests.
  5. Q: Does it work with the Formee LMS? A: It is designed to share sign-in and student data with the Formee LMS.
- 빼야 할 주장:
  - "TCSI integrated / TCSI compliant / CRICOS compliant / ESOS compliant / PRISMS integration": 모두 미구현 또는 stub.
  - AVETMISS, RTO, ASQA, TEQSA: 근거 0.
  - "338 tests passed" 같은 테스트 수치, 보안 세부(리프레시 토큰 재사용 차단은 실제로 버그 있음).
  - 온라인 카드 결제(PG 없음), 자동 이메일 발송(현재 stub), 성적·졸업 관리(미구축), AI 기능.
  - "Used by SCEI-HE" 등 고객명·실적 (실운영 증거 없음, 기관명 공개 동의 확인 필요).
  - "for schools" (초중고 기능 없음).

#### CEO에게 확인할 것
- SCEI-HE 가 실제 고객(계약/운영 중)인지, 아니면 기획용 가상 기관인지. 허브에 기관명 노출 가능 여부.
- 판매 대상: SCEI-HE 전용 맞춤인지, 다른 호주 HE/사립 college 에 파는 제품인지. RTO(VET) 까지 넓힐 계획인지 (현재 AVETMISS 없음).
- 허브 desc 의 "school or college" 를 "higher education providers" 로 바꿔도 되는지.
- TCSI 실연동, PRISMS, 실제 이메일 발송, 카드 결제 연동 일정.
- 성적/졸업이 LMS 에 있는 것이 맞는지, SMS 와 LMS 를 허브에서 하나의 세트로 소개할지 따로 둘지.
- 원본 "SMS Portal Design Report v3", Figma, staging 위치 (staging 이 있다면 실제 배포된 것인지).
- 가격 정책 유무.

#### 가장 큰 리스크
- 호주 고등교육 규제 보고(TCSI, CRICOS, PRISMS)를 지원하는 것처럼 보이지만 실제로는 stub 과 필드뿐이라, 허브에서 "compliance" 를 소구하면 사실과 다른 약속이 된다.

### 2-31. SoloPilot (SoloPilot)

#### 읽은 파일
- 경로: `Others_261204/SoloPilot/` (작업 사본에서 읽기만 함, 실행, 설치, 빌드, 테스트 안 함)
- 폴더 구성: `Docs/` (docx 3개 + pptx 1개), `Logo/` (png 5장), `Code/SoloPilot-Code.zip`, `Code/SoloPilot-Code-v2.zip`, 폴더 맨 위 `SoloPilot-Code-v2.zip`. Archive 폴더 없음
- 문서 4개, 전부 "Dec 2, 2026 · @Formee Express"
  - `Docs/SoloPilot - Benchmarking.docx`: 대안 비교(채용, 에이전시, 올인원 플랫폼), 툴 스택 가격, 월 운영비 시나리오, KPI, 런칭 릴 비교. 전부 정독
  - `Docs/SoloPilot - Concept Design Document.docx`: 개념, 페르소나 3명, 원칙, 오너의 한 주, 컨트롤 파일 3개, Slack 승인 카드, 런칭 릴 대본, 리스크. 전부 정독
  - `Docs/SoloPilot - System Architecture.docx`: 3개 루프, 데이터 모델, 에이전트 56개 목록, 연동표, 보안·컴플라이언스, 배포·단계. 전부 정독
  - `Docs/SoloPilot - Stakeholder Deck.pptx`: 12장. 텍스트 전부 확인. 이미지 파일 없음(`ppt/media` 없음, 도형·표만)
- 코드 zip 3개를 각각 따로 풀어서 비교
  - `SoloPilot-Code-v2.zip`(폴더 맨 위)와 `Code/SoloPilot-Code-v2.zip`: **완전히 같은 파일** (md5 동일 f2afd1c2..., 크기 487,854바이트, 풀어서 `diff -rq` 차이 없음). 저장 시각만 22:24 / 22:40
  - `Code/SoloPilot-Code.zip`(v1, 0.1): 105개 파일. `Code/SoloPilot-Code-v2.zip`(0.2.0): 440개 항목 중 `.git` 제외 125개 파일
  - **v2 = v1을 모두 포함한 상위 버전** (`diff -rq`에서 "Only in V1" 없음). v2에서 추가: CHANGELOG, `.github/workflows/ci.yml`, fly.toml, `.dockerignore`, deploy/README-deploy.md, slack-manifest.yml, scripts/sync-secrets.sh, src/callnotes.ts, cron.ts, secrets.ts, tracking.ts, tz.ts, cli/hubspot-setup·migrate·scheduler, vendors/hubspot·stripe·transcribe, tests/db.test.ts·v02.test.ts. 변경: 에이전트 12개, README, CLAUDE.md, schema.sql, MCP 서버(도구 25 → 30개), Slack 앱, 웹훅, worker 등
  - v2에는 Git 저장소 포함. 커밋 1개 "SoloPilot 0.2.0: hosting, call notes, click tracking, fixes" (2026-12-02 14:17, +0800, 작성자명 "SoloPilot")
- 정독: README.md(v1, v2), CHANGELOG.md, control/offer.md·rules.md·voice.md, learning/latest.md, .mcp.json, .env.example(가격 관련 줄), src/runner.ts(앞부분), src/slack/cards.ts, src/mcp/solopilot-tools.ts(Trends·SparkToro 부분), .claude/agents/quote-drafter.md, render/ 전체(Root.tsx, ShortVideo.tsx, schema.ts, sample-props.json, package.json), tests 전체(개수 셈)
- 규모(v2, .git 제외): TypeScript 앱 약 2,440줄 + 테스트 약 530줄 + Remotion 약 110줄 + DB 스키마 213줄 + 에이전트 Markdown 56개 약 1,520줄(scripts/gen_agents.py 298줄로 생성)
- 가격 검색: 문서 4개 + 코드 전체를 `price|pricing|$숫자|AUD|USD|US$|A$|per month|subscription|plan|tier|billing|stripe|seat|licen|fee|cost` 로 검색, 결과 하나씩 확인

#### 무엇인지
- **1인 사업자를 위한 AI 영업·마케팅 팀.** 좁은 일을 하나씩 맡은 AI 에이전트 56개를 Claude Code가 조율하고, 오너는 주 3~5시간 Slack에서 승인만 함.
- 세 개의 루프
  - Marketing loop(매일): 주제 조사(Google Trends, Semrush, SparkToro) → 브리프 → 글·이미지·숏폼 영상 제작(Higgsfield, Remotion) → 브랜드 톤·규정 검사 → Slack 승인 → Metricool 예약 게시 → ManyChat DM 응대
  - Sales loop(리드가 올 때마다): 전화·DM·폼 접수(CallRail, ManyChat) → 정보 보강·점수(HubSpot) → 예약 링크(Calendly) → SMS 확인·리마인더(Twilio) → 통화 전 브리프 → 통화 후 음성 메모로 견적 초안 → Slack 승인 → Stripe 계약금 링크
  - Learning loop(매주 일요일): 계약금이 어느 게시물에서 왔는지 추적 → Looker Studio 리포트 → 다음 주 주제 선정에 반영, 컨트롤 파일 수정 제안(승인 필요)
- 오너가 조종하는 방법: 평범한 텍스트 파일 3개(voice.md = 말투, offer.md = 상품·가격 범위·리드 점수 규칙, rules.md = 승인 대상·한도). 설정 대시보드 없음
- 오너가 손대는 곳은 거래당 3번: 콘텐츠 승인, 통화, 견적 승인
- 출발점: 문서가 "ReStructure AI 릴"(다른 회사의 인스타그램 릴 영상 "The One-Person Sales & Marketing Team")의 3루프 패턴을 "안전하게 돌게" 옮겼다고 직접 밝힘
- 용어 설명
  - Claude Code: Anthropic의 코딩·에이전트 도구. 여기선 서버에서 `claude -p`(헤드리스)로 실행해 에이전트를 돌림
  - MCP: AI가 외부 툴(HubSpot, Stripe 등)을 쓰게 하는 연결 규격
  - SDR: 리드에 먼저 연락해 미팅을 잡는 영업 담당
  - Speed to lead: 리드가 들어온 뒤 첫 응답까지 걸린 시간
  - A2P 10DLC: 미국에서 기업이 SMS를 보내려면 해야 하는 번호 등록

#### 누구를 위한 것인지
- 1차: 고가 서비스를 통화로 파는 오너 운영 사업자(1~3명), 거래 단가 약 US$1,000~20,000
- 페르소나: Maya(1인 B2B 컨설턴트, US$5,000~20,000), Dan(3인 리모델링 업체, US$3,000~40,000), Aisha(1~2인 온라인 코칭, US$1,000~5,000)
- v1 대상 아님: 대량 이커머스, 영업 부서가 있는 팀, 모든 메시지를 사전 승인받아야 하는 규제 업종
- 시장: 미국 먼저 또는 말레이시아·싱가포르 포함(미정). offer.md 예시는 US, MY, SG, GB, AU, CA 외 국가에 감점
- **내부용인지 판매용인지 미정**: Concept 문서 Open questions에 "Is SoloPilot an internal system first, or a product sold to other solo operators?"가 그대로 남아 있음. 다음 단계도 "첫 번째 사업의 컨트롤 파일 채우기"라서 한 사업자(아마 내부 또는 대표님 본인 사업)용 시스템으로 읽힘
- 코드도 1인 1설치 구조(Slack 오너 1명, 컨트롤 파일 1벌). 여러 고객을 받는 멀티테넌트 SaaS 구조 아님(문서도 멀티 오퍼레이터는 v2라고 함)

#### 핵심 특징
- 에이전트 56개, 하나에 일 하나: Control 6, Marketing Research 6, Create 10, Distribute 8, Sales 16, Learning 10
- 사람 승인 게이트: 콘텐츠 묶음, 모든 견적·할인, 템플릿 밖 DM·SMS, 컨트롤 파일 수정은 Slack 승인. 환불·취소·계약 변경, 불만 응대는 자동화 안 함
- 5분 안 리드 응답(목표), 24시간
- 돈에서 배우기: 좋아요가 아니라 계약금 기준으로 주제 순위
- 비용 상한: 마케팅·러닝 작업은 하루 모델 비용 상한(기본 US$10)에서 멈추고 영업 응답은 계속
- 전체 정지: Slack `/solopilot pause`
- 모든 결과물이 실행 기록, 에이전트, 컨트롤 파일 버전(Git)으로 추적됨

#### 주요 기능
- Slack 승인 카드 5종: 콘텐츠 묶음(매일 08:00, 게시물 최대 6개 + 짧은 영상 1개, Approve all/Edit/Reject), 견적(통화 후 30분 안, Send/Edit/Hold), 핫 리드(점수 85 이상, Call now/Let agent book), 컨트롤 파일 수정 제안(월요일, diff + 근거, Accept/Reject), 일일 요약(18:00, Pause all/Open log). 미응답 시 2시간·6시간 후 재알림
- 리드 점수와 라우팅: offer.md 규칙으로 0~100점, 85 이상 핫 리드 알림, 60 이상 예약 링크, 30~59 육성, 30 미만 기록만
- 견적 가드: 견적 가격이 offer.md 범위 밖이거나 최대 할인율 초과면 거부, 계약금은 코드가 퍼센트로 계산(모델이 정하지 않음)
- SMS 가드: 동의 필수, STOP 수신거부, 받는 사람 시간대 기준 조용한 시간(21:00~08:00), 하루 상한
- 클릭 추적과 첫 접점 귀속(v2): 게시물마다 짧은 링크, 클릭 → 폼·예약·통화 → 계약금까지 연결
- 통화 메모(v2): 통화 전 브리프 스레드에 오너가 음성 메모를 남기면 전사해서 HubSpot 딜에 저장
- 숏폼 영상 렌더(Remotion): 장면 JSON → 1080x1920 MP4
- 런칭 릴 계획: 75초, "Comment PILOT" CTA를 SoloPilot 자신이 DM으로 처리
- 롤아웃 Phase 1~4(8주: 기반 → 영업 → 마케팅 → 러닝)는 **일정 단계**이지 제품 모듈 아님

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (운영비 추정만: 월 약 US$389 / 754 / 1,669)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품), **폴더에 가격이 없어 대표님 12/07 메일 SoloPilot 출시가(A)를 임시 표기**

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **SoloPilot** | Starter | $97 | $78 | $936 | Save 20% | 14-day free trial |
|  | Pro | $297 | $238 | $2,856 |  |  |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 없음 (SoloPilot 자체 판매 가격·요금제 없음. 문서·덱·코드 v1·v2 모두 확인. 문서의 금액은 운영 비용 추정, 대안·툴 가격, 예시 고객의 상품 가격뿐)
  - 참고가만 (판매 가격 아님)
    - 월 운영 비용 추정(툴 + 모델 사용량, 오퍼레이터 1명): Lean 약 US$389(덱 $390), Standard 약 US$754(덱 $750), Scale 약 US$1,669(덱 $1,670). 모델·SMS·영상·호스팅 줄은 추정, 결제 수수료 별도. Phase 1 예산 요청 "월 약 $390 + 2주 셋업"
    - 비교 대안: 마케터 + SDR 채용 기본급 월 약 US$10,800(BLS·Payscale), 소상공인 소셜 에이전시 월 US$500~2,000, GoHighLevel Starter 월 US$97 + 사용료
    - 툴 정가: HubSpot Starter 좌석당 $20, Metricool Advanced $53, ManyChat Pro $39, CallRail $45, Calendly Standard $12, Semrush Pro $139.95, SparkToro $50~150, Twilio 세그먼트당 약 $0.0083, HubSpot Pro 온보딩 $1,500 등
    - 코드 control/offer.md 예시: 오너가 파는 상품 가격 범위 USD 3,000~15,000, 계약금 30%, 최대 할인 10% (SoloPilot 고객의 고객에게 받는 가격, 템플릿 값)
    - 비용 상한 기본값 하루 US$10(rules.md, .env.example `DAILY_SPEND_CAP_USD=10`), 목표 "예약 1건당 모델+툴 비용 US$25 미만"
- 소구 숫자
  - "평균 B2B 리드 응답 42시간"(Qualified, HBR 인용), "5분 안 응답 시 30분 대비 21배 더 잘 성사"(MIT/InsideSales via Guideflow), "114개 B2B 회사 중 5분 안 응답 1% 미만"(Workato), 소기업 평균 48분(Chili Piper): 전부 외부 자료 인용
  - "채용 대비 약 1/14 비용"(US$750 vs US$10,800 기본급만 비교, 세금·복리후생·툴 제외라고 문서가 명시)
  - 목표치(실측 아님): 리드 응답 중앙값 5분 미만, 예약 통화 노쇼 없이 참석 80% 이상, 수정 1번 이하로 승인되는 콘텐츠 6주차 80% 이상, 주 10~15개 게시, 오너 주 3~5시간(추정)

#### 규정/컴플라이언스 주장
- 인증(ISO, SOC 2 등) 주장 없음
- SMS: 미국 A2P 10DLC 등록, 번호를 준 리드에게만, STOP 즉시 처리. 코드에 동의 플래그, 수신거부 목록, 조용한 시간(받는 사람 시간대), 일일 상한 구현
- DM·게시: 플랫폼 자동화 규칙 준수, ManyChat이 Meta 메시지 시간창 제한 처리, Metricool·ManyChat 공식 API만 사용
- 개인정보: 최소 수집, 24개월 보관 규칙, 처리자 목록을 담은 개인정보 고지 게시(문서상 할 일, 코드·문서에 실제 고지문 없음). 클릭 IP는 솔트 해시로만 저장
- AI 공시·광고 문구: rules.md에 금지 주장(수익 보장, 가짜 희소성) 목록, Compliance Checker 에이전트가 검사. voice.md "승인된 실적만 인용"
- 결제: Stripe 제한 키(Prices·Payment Links 쓰기, Checkout Sessions 읽기), 환불은 오너만
- 라이선스 주의: Remotion은 "직원 3명 이하 회사 무료" 조건. 여러 고객에게 파는 제품이 되거나 Formee 규모에서 쓰면 회사 라이선스가 필요할 수 있음(문서·README가 무료 조건만 언급)
- 출처: 다른 회사(ReStructure AI)의 릴 구성을 그대로 옮긴다고 문서가 명시하고, 런칭 릴도 "source reel's format을 미러링"한다고 함. 표현 방식 차용이라 법적 문제는 아닐 수 있으나 공개 홍보 시 확인 필요

#### 코드 실제 상태
- 스택: Node.js + TypeScript(tsx), PostgreSQL(작업 큐, 승인, 실행 기록, 발송 기록, 수신거부, 웨어하우스 테이블과 Learning 뷰), Slack Bolt 앱, 자체 MCP 서버(stdio, 도구 30개), Remotion(React) 영상 렌더, Docker Compose, Fly.io 설정(web, worker, slack, scheduler 4개 프로세스), GitHub Actions CI + 배포 작업
- 에이전트: `.claude/agents/`에 Markdown 56개 실제로 있음(개수 문서와 일치). 모델 지정 haiku 28, sonnet 27, opus 1. 각 파일에 허용 도구 목록과 "컨트롤 파일 3개 먼저 읽기" 지시. 에이전트의 실제 판단·글쓰기는 전부 Claude 모델 프롬프트
- 실행 방식: 웹훅·크론 → Postgres 큐 → worker가 `claude -p`(헤드리스 Claude Code)를 띄워 에이전트 하나에 일을 넘김. 영업 작업 우선, 일시정지·비용 상한 적용, 3번 재시도 후 dead-letter
- 테스트 개수: v2 README "npm test runs **41 tests**. The 13 database integration tests need TEST_DATABASE_URL". 직접 세어 보니 core.test.ts 12 + v02.test.ts 16 + db.test.ts 13 = **41개 정확히 일치**. db 13개는 Postgres 없으면 skip. `.each`류 확장 없음. v1 README "12 unit tests"도 core.test.ts 12개와 일치. 실행은 안 함(규칙)이라 통과 여부는 README 주장만 있음
- 실제 로직(테스트 있음): 컨트롤 파일 파싱(pricing, scoring, limits 블록), 리드 점수 계산, 견적 범위·할인 검사, 계약금 계산, 템플릿 검사, 웹훅 서명 검증(Calendly HMAC + 재전송 방지, Stripe, Twilio, 공유 토큰), 작업 큐 멱등성과 우선순위, 추적 링크(허용 호스트만 리다이렉트), 첫 접점 귀속, 통화 메모 저장, 시간대 계산
- **외부 연동은 실제로 호출된 적 없음.** README "Not tested: live calls to vendor APIs (HubSpot, Stripe, Slack, Twilio, transcription, Calendly, CallRail, ManyChat, Metricool, Higgsfield, Semrush) or a real Claude Code run". 즉 56개 에이전트가 실제로 한 번도 돌아 본 근거 없음
- Google Trends, SparkToro 도구는 stub("not configured" 안내만 돌려줌)
- HubSpot·Metricool 공식 MCP 서버 주소, ManyChat·CallRail·Higgsfield·Semrush API 필드는 "go-live 전 확인 필요" 목록으로 남아 있음
- 컨트롤 파일은 `<Offer name>` 같은 빈칸 템플릿, learning/latest.md는 "(none yet)". 실제 사업자 데이터 0
- 배포: fly.toml과 CI 배포 작업은 있으나 배포한 기록 없음. 실고객 0
- 판정: **코드 일부 동작** (테스트 41개, 개수 정확. 큐·가드레일·웹훅·귀속 같은 배관은 실제 로직. 그러나 에이전트 실행, 외부 툴 연동, 실제 사업 데이터, 배포는 검증 0)

#### 디자인 시각 자료
- 로고 시안 5장 (`Others_261204/SoloPilot/Logo/`, 전부 직접 열어 봄). 5장의 방향이 서로 완전히 다름(통일된 브랜드 없음)
  - `SoloPilot-Logo-1-Wordmark-Flight.png` (1836x520): 남색 굵은 "SoloPilot" 글자, 마지막 t에서 파란 종이비행기 화살표가 오른쪽 위로 날아감
  - `SoloPilot-Logo-2-Geometric-Icon.png` (1939x600): 청록 → 보라 그라데이션 사각형에 V자(접힌 봉투 또는 체크 모양) 심볼 + 검정 "SoloPilot"
  - `SoloPilot-Logo-3-Bold-Lockup.png` (2338x574): 각진 굵은 대문자 "SOLO"(검정) + "PILOT"(주황), 아래 주황 밑줄
  - `SoloPilot-Logo-4-Abstract-Symbol.png` (1233x1530): 보라 → 파랑 그라데이션 원 고리, 안쪽에 호(arc)와 점(궤도 또는 레이더 느낌), 아래 회색 얇은 "SoloPilot"
  - `SoloPilot-Logo-5-Light-Dark.png` (2560x1440): 나침반 별(4방향 침 + 대각 바늘) 심볼 + "SoloPilot", 왼쪽 흰 배경 남색 버전과 오른쪽 남색 배경 흰 버전을 나란히
  - 전부 AI 생성 이미지로 보이는 래스터 PNG(벡터 없음)
- 문서 안 그림 2장 (docx 원본을 풀어서 확인, 추출본: scratchpad `media-extract/SoloPilot/`)
  - Concept Design `image1.png`: "The owner touches each deal three times; agents do the rest" 3줄 스윔레인(Lead / SoloPilot agents / Owner), 11단계, "Reply, score under 5 min"만 파란 강조. 회색 톤의 깔끔한 다이어그램
  - System Architecture `image1.png`: "Claude Code runs three loops; you approve in Slack" 층 구조도(Operator, Control files → Orchestrator(파란 강조) → Marketing/Sales/Learning loop 3칸 → Tool layer → Data)
  - Stakeholder Deck pptx: 이미지 파일 없음(텍스트·도형·표로만 구성)
- 프론트엔드 코드 (실행하면 볼 수 있는 화면, 빌드·실행 안 함)
  - 웹 화면·대시보드 **없음**(문서 원칙 "No dashboard of settings"). 사용자 화면은 Slack 승인 카드뿐
  - `render/` Remotion 프로젝트(React tsx): 화면 = 1080x1920 세로 숏폼 영상 컴포지션 `ShortVideo` 1개. 장면마다 큰 굵은 글자(Inter/Arial 700, 76px) + 주황 밑줄 막대가 스프링으로 올라옴, 배경은 미색 #F7F6F2와 남색 #14213D를 번갈아, 이미지가 있으면 35% 투명도로 천천히 확대. 색 상수 NAVY #14213D, PAPER #F7F6F2, ORANGE #E8833A. 샘플 대본(sample-props.json)은 "This deposit came in at 23:40. I was asleep." 등 4장면
  - `src/slack/cards.ts`: Slack Block Kit 승인 카드 레이아웃(헤더 이모지 + 제목, 미리보기, "Requested by", Approve/Edit/Reject 버튼). Slack 안에서 보이는 화면
  - 디자인 시스템·컴포넌트 라이브러리·CSS 없음
- 스크린샷, 목업, Figma 링크, 영상 파일: 없음 (런칭 릴은 대본만)

#### 근거 없거나 문서끼리 안 맞는 부분
- 문서 "Next steps: Build Phase 1 from the System Architecture document"(Phase 1 = 기반만) vs 코드 0.2.0은 4개 루프 전부의 코드와 호스팅까지 이미 있음. 문서가 코드보다 뒤처짐
- 덱 6번 "Five layers" vs Architecture "six layers stacked on one orchestrator". 사소함
- Architecture 그림 "BigQuery or Sheets warehouse" vs 코드는 Postgres 안 웨어하우스 테이블·뷰
- Benchmarking "SoloPilot ≈ US$750 ... the only option ... with sub-5-minute lead response around the clock": 5분은 목표이고 실측 0. "only option"은 비교한 4개 안에서의 비교
- "오너 주 3~5시간"은 문서 스스로 "by our estimate". 실측 0
- 운영비 Lean/Standard/Scale이 문서마다 반올림 다름($389 vs $390 등). 사소함
- "56 agents"는 파일 개수로는 사실이지만, 실제로 돌려 본 적 없는 프롬프트 파일. 일부 에이전트가 쓰는 도구(Trends, SparkToro)는 stub
- 판매 제품처럼 쓴 문서(경쟁 비교, 런칭 릴, "Comment PILOT")와 "내부 시스템인지 판매 제품인지 미정"이라는 열린 질문이 같은 문서 안에 공존
- 런칭 릴의 "This deposit came in while I was asleep", "Three minutes later they're booked"는 연출 대본. 실제 사례 아님(문서도 Stripe test mode와 가짜 연락처로 촬영한다고 명시)

#### 업종
- 업종 횡단(1인·소규모 서비스업: 컨설팅, 코칭, 리모델링·시공 등 고가 서비스 판매자). 특정 산업 전용 아님
- 허브 산업 제안: **Sales and Marketing** (Pulse, BlueGen과 같은 곳). slug 제안 `solopilot`. **새로 추가 필요**
- 단, 내부용으로 결정되면 허브에 올리지 않는 것이 맞음

#### 겹침
- **Pulse (우리 제품, Sales and Marketing)**: Marketing loop(주제 조사, 글·이미지·숏폼 영상 생성, 예약 게시)가 Pulse의 핵심(브랜드 맞춤 SNS 콘텐츠 생성·게시)과 직접 겹침. SoloPilot은 그 위에 영업·결제·귀속까지 붙인 구조. 같은 산업에 나란히 두면 "콘텐츠 만들고 게시"가 두 번 나옴. Pulse는 실제 운영 중, SoloPilot은 미검증이라 무게가 다름
- **BlueGen (기존, Sales and Marketing)**: 리드 정리·점수·사람 승인 후 발송이 SoloPilot Sales loop(점수, 라우팅, 승인된 템플릿만 발송)와 겹침. 둘 다 "사람 승인 게이트"를 핵심으로 내세움. 차이: BlueGen은 구매·CRM 명단을 고객사별로 나누는 리드 운영팀용, SoloPilot은 인바운드 리드에 바로 응답하는 1인 사업자용
- **Crew OS (기존)**: "AI 에이전트 팀이 반복 업무를 하고 사람은 예외만 승인"이라는 개념이 거의 같음(역할 에이전트, 승인 게이트, 킬 스위치, 비용 상한, 감사 추적). 차이: Crew OS는 백오피스 전반 + 오픈웨이트 자체 서버, SoloPilot은 영업·마케팅 전용 + Claude(상용 API). 같은 회사 안에서 "AI 팀" 제품이 두 개가 됨
- **Reception 24:7 (새 폴더, Project Concierge)**: 첫 부분만 확인한 범위에서 Calling·Communication·**Lead Generation** 에이전트 3개로 모든 채널을 받고 리드를 육성하는 AI 프런트 데스크. SoloPilot의 리드 응답·예약·육성과 겹침
- **ClinicOS (새 폴더, 같은 담당)**: 5분 안 응답·SMS 확인·예약 흐름이 비슷하나 대상(병원 환자 예약)이 달라 실질 겹침은 작음
- **"~Pulse" CRM 새 폴더들(CRM_BuildPulse, CRM_CarePulse, CRM_EduPulse, CRM_EstatePulse, CRM_Hospitalitypulse 2, CRM_RetailPulse, CRM_kinderpulse, Hospitalitypulse)**: 폴더 이름(CRM)과 일부 문서 제목(Growth Engine, Growth AI, Growth Social 등)상 업종별 CRM + 마케팅·리드 기능일 가능성이 있어 SoloPilot과 겹칠 수 있음(확인 안 함). 또 "~Pulse" 이름은 우리 팀 제품 Pulse(AI 소셜미디어)와 이름이 겹쳐, 같은 Sales and Marketing 산업에 SoloPilot·Pulse·~Pulse가 섞이면 혼동이 커짐
- Iceman, Picker: 이름상 겹치지 않음(확인 안 함)

#### 사이트 배치안
##### Tool row (업종 페이지)
- name: SoloPilot
- short-name chip: SoloPilot
- summary: A sales and marketing team for one-person businesses.
- desc: SoloPilot prepares your posts, replies to new leads within minutes, books calls and drafts quotes. You approve every post, quote and price in Slack before anything goes out.
- highlights
  - [Replies while you work, "New calls, messages and form leads get a reply and a booking link within minutes.", send]
  - [You approve what goes out, "Posts, quotes and discounts wait for one tap from you in Slack.", shield-check]
  - [Learns what sells, "Each week it shows which posts led to paid deposits and plans more of those.", chart-line (아이콘 확인 필요)]

##### Tool page
- hero desc: Solo service businesses lose deals in two places: marketing stops when client work gets busy, and new leads wait hours for a reply. SoloPilot keeps both going. It plans and prepares your content, answers every lead quickly, books the call and drafts the quote, and asks you before anything goes out.
- journey: 3단계 루프 (Marketing → Sales → Learning)
  1. Prepare content · "Topics, posts and short videos are drafted in your voice each morning."
  2. Approve in one tap · "You review the day's batch in Slack and approve, edit or reject."
  3. Reply to every lead · "Calls, messages and forms get a reply and a booking link within minutes."
  4. Quote after the call · "Your voice note becomes a quote inside your price range, ready for your approval."
  5. Learn from deposits · "Each week, paid deposits are traced back to the posts that started them."
- features
  1. Content, prepared daily · "Research, posts and short videos drafted in your voice, scheduled once you approve." · Written to your own voice file · Checked against your rules · Up to 3 posts a day per channel · 시각: Slack 콘텐츠 묶음 카드(게시물 3개 미리보기 + Approve all)
  2. Every lead answered fast · "New leads are scored and sent a booking link, with SMS confirmations and reminders." · Hot leads sent to you straight away · Quiet hours respected · STOP honoured at once · 시각: 리드 타임라인(Call → Scored 82 → Booked → SMS)
  3. Quotes inside your prices · "Quotes are drafted from your notes and checked against your price range." · Discounts capped by your rules · Deposit worked out automatically · Sent only after you tap Send · 시각: 견적 카드 + "Within range" 칩
  4. See what earns money · "A weekly report links paid deposits to the posts and channels behind them." · Revenue by topic and channel · Suggested changes, never applied without you · 시각: 주제별 막대 + 제안 diff 카드
- ai cards
  - [search, "Finds topics", "Spots what your buyers are searching for."]
  - [pen-line, "Drafts posts", "Writes in the voice you set in plain English."]
  - [send, "Replies to leads", "Answers new leads and books the call."]
  - [file-text, "Drafts quotes", "Turns your call notes into a quote for approval."]
- audience cards
  - [Consultants, "Steady content and fast replies, even in delivery weeks.", 사진: 노트북으로 일하는 1인 컨설턴트]
  - [Trades owners, "Missed calls captured and quotes sent the same day.", 사진: 현장에서 휴대폰을 보는 시공 업체 오너]
  - [Coaches, "DMs sorted and a clear view of which posts sell.", 사진: 온라인 코치]
- FAQ
  - Q: Does SoloPilot post or send anything on its own? A: Only the message templates you approve in advance. Every content batch, quote and discount waits for your approval in Slack.
  - Q: How do I tell it how to work? A: Through three short text files: your voice, your offer and price range, and your rules. Change them in plain English.
  - Q: Can it change my prices? A: No. Quotes must stay inside the range you set, and refunds and contract changes are never automated.
  - Q: Can I stop it? A: Yes. One Slack command pauses all marketing and outbound work at once.
- 빼야 할 주장: "56 AI agents"를 성과처럼 내세우는 것(실행 검증 0), "replies in under 5 minutes, 24/7"을 확정 성능처럼(목표치), "1/14 of the cost of hiring"(기본급만 비교한 추정), "3 to 5 hours a week"(추정), 21배·42시간 같은 외부 통계를 우리 결과처럼, "This deposit came in while I was asleep" 같은 연출 사례, 특정 툴(HubSpot, Stripe, CallRail 등)과 연결된 것처럼 보이는 표기(실제 호출 0), 월 US$750을 판매 가격처럼 보이게 하는 것(운영비 추정), "Claude Code" 이름을 제품 카피에 넣는 것(타사 상표)
- 필요 아이콘: send, shield-check, search, file-text, pen-line, chart-line. icons.js에 send·shield-check는 있음, 나머지는 확인 후 Lucide에서 추가

#### CEO에게 확인할 것
- 내부 시스템인지 판매 제품인지 (문서의 열린 질문). 내부용이면 허브에 올리지 않음
- 판매한다면 가격 구조: 문서에는 운영비(월 약 $390~1,670)만 있고 판매가 없음. 고객이 툴 계정(HubSpot, Stripe 등)을 직접 여는 설치형인지, Formee가 운영해 주는 서비스인지
- Pulse와의 관계: Marketing loop가 Pulse 기능과 겹침. Pulse를 콘텐츠 엔진으로 쓸지, 별개로 둘지
- Crew OS와의 관계: "AI 팀" 제품이 두 개(오픈웨이트 vs Claude). 하나로 정리할지
- 런칭 시장(미국만 vs 말레이시아·싱가포르)과 첫 채널(LinkedIn, Instagram)
- ReStructure AI 릴 구성을 그대로 따른 런칭 릴을 공개해도 되는지

#### 가장 큰 리스크
- 판매용인지 내부용인지 정해지지 않은 1인 1설치 시스템을 허브에 완성 SaaS처럼 올릴 위험. 코드 배관과 가드레일은 꼼꼼하지만 56개 에이전트와 외부 툴 연동은 한 번도 실제로 돌아간 적이 없고, 핵심 마케팅 기능은 실제 운영 중인 우리 Pulse와 겹치며, "AI 팀" 개념은 Crew OS와 겹쳐 같은 회사 안에서 제품 메시지가 서로 부딪힘.

### 2-32. Sportsman (Sportsman)


#### 읽은 파일
- Docs/
  - Sportsman Humanoid Field Concept Note - 26 Nov 2026.docx (전체, Zubair 음성통화 메모)
  - six-zone-field-sketch-26-Nov-2026.jpg (이미지 직접 확인)
  - Sportsman - Concept Document.docx (전체) / .pdf (같은 이름, docx로 대체)
  - Sportsman - Stakeholder and Customer Stack.docx (전체) / .pdf (대체)
  - Sportsman - Stakeholder Deck.pdf (전체 22장) / .pptx (PDF와 동일 내용으로 보고 열지 않음)
  - Sportsman - System Architecture.docx (핵심 섹션 1-3, 5, 7-10, 12-16 정독, 나머지 grep) / .pdf (대체)
- 최상위 매뉴얼 4종 (docx, 모두 표지·이슈 목록·요약 위주로 읽음)
  - Sportsman_Complete_Installer_Manual (SPM-INST-00 v0.2, 3,359줄, 2장 "Issues found in release 1.6" 정독)
  - Sportsman_Security_Settings_and_Roles_Manual (SPM-OPS-02 v0.1)
  - Sportsman_Azure_Installation_and_Deployment_Manual (SPM-OPS-01 v0.1)
  - Sportsman_Hardware_Chip_and_Board_Selection_Guide (SPM-HW-03 v0.1, 추천표·로봇 섹션)
- Code/
  - sportsman-2.2.zip 전체 압축 해제 (x/sportsman/sportsman-2.2/): README, pyproject, docs/phase-5.md, docs/humanoid-adapter.md, src grep, tests 개수
  - phase-1..5, 1.1..1.6 (1.5.1 포함), 2.1: unzip -l 만 (파일 수, 테스트 파일 수, 버전)
  - 벤더 문의서 PDF 3종 (Agility, Unitree, Booster) 전체
  - Code/Archive/ : 비어 있음
- Logos/ (목록만, 16개): Logo-1-Shield, 2-Runner, 3-Badge, 4-Monogram, 5-Coach, v2-01 Humanoid-Swoosh, v2-02 Six-Zone-Hex, v2-03 Mascot-Emblem, v2-04 Stadium-Monogram, v2-05 Victory-Rings, v2-06 Tech-Shield, v3-01 Sprinter-Silhouette, v3-02 S-Runner-Stroke, v3-03 Locked-SM-Monogram, v3-04 League-Badge, v3-05 Podium-Stripes. 최종안 표시 없음.
- 비교용: Primeform_Blueprint.pdf 첫 페이지만 훑음 (중복 판단용)
- 컨셉 노트가 언급한 "Home Ground (AAS) / Ironbark Fields" 원본 PDF와 17장 클럽 플랜은 이 폴더에 없음 (노트는 "같은 폴더에 있다"고 적었지만 없음)

#### 무엇인지 / 누구를 위한 것인지
- 한 줄: 지역 스포츠 경기장(커뮤니티 구장)의 "필드 운영"을 돕는 시스템. 카메라·센서 스테이션·웨어러블·AI 소프트웨어 + 사이드라인 휴머노이드 로봇.
- 질문에 대한 답: "로봇이 직접 운동 경기를 뛰는 것"이 아님. "트레이닝 필드(장소) 자체"도 아님.
  - 정확히는: 구장에 설치하는 운영 플랫폼. 선수 기술 코칭 신호, 피로 감지, 의료진 호출, 교체 권고, 스코어보드 연동, 3심(비디오 판정) 증거 자료 제공.
  - 로봇 역할은 문서마다 다름. 컨셉 문서는 "휴머노이드 팀이 필드 전체를 운영"이라고 크게 말하지만, 아키텍처·벤더 문의서는 "경기 중엔 로봇이 스테이션/사이드라인에만 있고 실제 감시는 카메라가 함", "라이브 플레이에는 절대 들어가지 않음"이라고 함. 로봇 = 사이드라인 보조(기술 시연, 음성 큐, 장비·제세동기 운반, 의료진 안내).
  - 실질은 "센서 + 소프트웨어 플랫폼"이고 로봇은 그 위의 눈에 띄는 얼굴. 아키텍처 로드맵 Phase 1도 "로봇 없이 센싱 파일럿"부터 시작.
- 기원: CEO(Zubair)가 2026-11-26 음성통화로 낸 아이디어. "Sportsman이라는 휴머노이드가 필드 전체 운영, 코치 역할, 간호사 호출, 지친 선수 감지, 스코어보드·3심 연결". 노트 원문 의도: 어떤 스포츠든 그 기술을 휴머노이드 안에 넣는다.
- 6구역 필드 스케치: 축구장(럭비·풋볼 겸용)을 6구역 P1-P6로 나눔 (왼쪽 아래→위 P1, P2, P3 / 오른쪽 위→아래 P4, P5, P6), 양옆에 원 3개씩. 문서들은 이 원을 "스테이션 S1-S6"로 해석했지만 CEO 확인 안 됨.
- 구매자(buyer): 구장 운영자/소유자(아카데미, 민간 멀티스포츠 센터, 지자체 시설팀), 클럽, 리그, 학교·주니어 아카데미. 지자체·스폰서·보험사는 자금/조력자.
- 사용자(user): 코치, 의료진(간호사·트레이너·응급처치요원), 심판·3심, 부모, 선수, 구장 관리자. 앱 5종: coach, medical, referee/third-umpire, parent, admin.
- 첫 타깃 장소: 호주 멜버른 Tarneit의 Ironbark Fields (Wyndham City Council 소유, Australian Academy of Sports의 "Home Ground" 지역사회 계획과 연결). 파일럿 후보일 뿐 합의 없음.
- 용어
  - third umpire (3심): 리플레이 영상으로 판정하는 비디오 심판 (크리켓 등).
  - triage L0-L4: 의료 경보 5단계 (정상 → 응급).
  - rPPG: 카메라로 얼굴 색 변화를 보고 맥박 추정. mmWave radar: 가슴 미세 움직임으로 호흡·심박 추정.
  - WWCC: Working with Children Check, 호주 아동 관련 업무 신원 조회.
  - edge: 구장 현장 서버. 시간이 중요한 처리는 인터넷 없이 현장에서.

#### 핵심 특징 / 주요 기능
- 6가지 기능 (컨셉 문서 2장, 덱 5장)
  1. 기술 관찰 + 코칭: 카메라 포즈 분석, 한 번에 한 가지 긍정 큐, 저속 시연, 선수별 진도 카드
  2. 주니어 코칭 + 아동 보호: WWCC 코치가 항상 책임자, 1:1 대화 금지, 동의 없으면 영상 얼굴 블러, 부모 앱
  3. 피로 감지: 움직임·작업량·바이탈 결합 피로 점수. 경기 중엔 가슴 스트랩(선택), 정지 시 레이더·열화상·rPPG
  4. 의료진 호출: L0-L4, 스테이션 비콘 색 변경, 제세동기 위치 안내
  5. 교체 권고: 로봇이 직접 빼지 않음. 의료진 승인 → 심판 허용 → 코치 교체
  6. 스코어보드 + 3심: 다중 센서 합의, 신뢰도 임계값, 사람이 최종 판정, 위변조 방지 감사 로그
- 30개 종목 "스킬 모듈" 토글: 축구, 럭비 유니온/리그, AFL, 크리켓, 넷볼, 테니스, 피클볼, 카바디, 워킹 풋볼, 휠체어 농구 등. "제안 목록"이라 명시.
- 6구역 = 한 필드에서 6개 훈련 그룹 동시 운영.
- 아키텍처 4계층: Field(로봇·스테이션·카메라·웨어러블) / Venue edge(GPU 서버) / Azure cloud(Python FastAPI, PostgreSQL, Event Hubs, IoT Hub) / Apps.
- 단계 구분 (두 가지가 섞여 있음, 모두 "빌드 단계"이지 제품 모듈 아님)
  - 아키텍처 문서 로드맵 (Phase 0-4)
    - 0 설계·파트너 확정
    - 1 센싱 파일럿: 카메라·스테이션·앱, 3종목, 로봇 없음
    - 2 사이드라인 휴머노이드 + 의료 경보
    - 3 판정·스코어보드
    - 4 확장: 30종목, 멀티 구장, 리그 대시보드
  - 코드 zip (모두 2026-11-25~26 이틀 사이 생성)
    - phase-1: 플랫폼 코어 + 센싱 파일럿 (shadow 모드 트리아지)
    - phase-2: 로봇 어댑터·안전 감독, 의료 경보 라이브 라우팅, 앱
    - phase-3: 판정 합의 엔진, 심판 콘솔, 스코어보드
    - phase-4: 나머지 27종목 매니페스트, 서명 배포, 멀티 구장 (= 릴리스 1.0)
    - 1.1: 구장 네트워크, 카메라 계획, 종목별 인증 경로(FIFA 등)
    - 1.2: 얼굴 가린 클립, 다국어 큐 검수
    - 1.3: 발 라인 판정 (크리켓 노볼, 멀리뛰기 파울, 피클볼, 테니스)
    - 1.4: 크리켓 런아웃
    - 1.5 / 1.5.1: 구장 실증(trial) 툴킷, 통계 보고서
    - 1.6: 트라이얼 리허설 (시뮬레이션)
    - phase-5 (= 릴리스 2.0): 실제 인식(perception) 코드, 아키텍처에 없는 단계
    - 2.1: 휴머노이드 어댑터 (Unitree, Booster, Digit 백엔드)
    - 2.2: 로봇 브리지 별도 프로세스 + 커미셔닝(정지거리 측정 기록)

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (지불 방식 아이디어만)
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 문의형(Talk to Our Team)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Sportsman** | All plans | Talk to Our Team | Talk to Our Team | - | - | Priced per venue with the Formee team |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **없음 (숫자 없음).** Stakeholder and Customer Stack이 "ways they might pay are indicative options... not quotes"라고 명시 (팀 수 기준 클럽 구독, 구장 단위 가격 등 방식만). 로봇 구매가 참고(Agility 약 US$200,000, 1X NEO US$20,000 등)만 있음
- 슬로건: "The best sportsman in the market", "One humanoid team. Thirty sports. Every player seen, coached and kept safe, and every close call made right." (Concept, Deck)
- "30 sports, 30 toggles", "New sport = software release, not a new robot" (Deck 7장)
- "Target decision time under 30 seconds for urgent cases" (Concept 2.5, 목표치)
- "Machine evidence ready in about a second (design target)" (Concept, Deck)
- "drives false calls towards zero" / Deck은 "driving false calls to zero" (과장 주의)
- 지역 수요 숫자 (Deck 3장, 출처 AAS Home Ground 인용 ABS/Football Victoria): Wyndham 인구 347,830 (2025), Tarneit 14세 이하 29.0%, 빅토리아 구장 1:7,000 (기준 1:5,000), 빅토리아 클럽 축구 등록 127,362 (2021 대비 60% 증가). 원본 PDF 폴더에 없음.
- 코드 README 성능: 인제스천 초당 약 7,000건, 합의 p95 0.1ms 미만. README 스스로 "회귀 체크일 뿐 구장 결과 아님".
- 가격: Sportsman 자체 가격 없음. Stakeholder Stack: "indicative options for discussion, not quotes, no market sizes or revenue figures" (구장 필드당 구독, 하드웨어 리스, 클럽 팀 수별 구독, 리그 라이선스, 부모 앱 무료 + 프리미엄 등).
- 하드웨어 가격 (USD, 출처 문서): Unitree G1 US$13,500 (Concept), G1 EDU-U2 US$53,900 · H2 EDU US$68,900 · Digit 5 illustrative US$200,000 · Jetson Orin NX US$999 · HITIQ 마우스가드 A$399 (Hardware Guide). 파일럿 구매 제안: G1 EDU U2 2대, K1 Pro 1대, T1 1대 (Hardware Guide).

#### 규정/컴플라이언스 주장
- 모두 "준수 예정/설계 목표"로 적혀 있음. 인증 받은 것 없음.
- Privacy Act 1988 (Cth) + APPs, Victorian Health Records Act 2001, Children's Online Privacy Code (2024 개정법) "should be designed to meet it" (Architecture 12.1)
- TGA: 의료 진단으로 팔면 의료기기 규제 대상 가능. "웰빙 스크리닝·의사결정 보조"로 포지셔닝, TGA 자문 전 진단 주장 금지 (Concept, Architecture)
- FIFA Quality Programme (골라인 기술): 공식 경기 사용엔 인증 필요. 코드 1.1은 "FIFA 인증 전 축구 증거는 advisory"로 처리. ITF, World Rugby, FIBA 경로도 언급.
- 로봇 안전: ISO 13482, ISO 10218 "design against", 빅토리아 산업안전법 현장 위험평가 (Architecture 13)
- 데이터 호주 내 보관 (Azure Australia East)
- 매뉴얼 4종 모두 "Draft for review. Documentation only: nothing has been executed or deployed."

#### 코드 실제 상태
- 스택: Python 3.12, FastAPI, SQLAlchemy, SQLite(로컬)/PostgreSQL, Azure Bicep, k3s/AKS, ONNX Runtime(perception 옵션). pyproject version 2.2.0.
- 규모 (2.2): src .py 160개, 약 15,158줄. 종목 패키지 폴더 31개(30종목). 테스트 파일 34개, `def test_` 309개 + parametrize 13곳. README 주장 "420 tests (plus 3 live tests)". 파라미터화 포함하면 가능한 수치, 실행 검증은 안 함(규칙상).
- 테스트 증가: phase-1 README "89 tests" → 2.2 "420 tests".
- 시뮬레이션/가짜 데이터 근거
  - docs/phase-5.md: "Everything below is tested on synthetic data with known answers ... none of it has yet run on venue footage, venue hardware or a real Azure subscription."
  - docs/phase-5.md "Not done: Phase 5 exit gate still open": 구장 영상 없음, RTMPose 모델 해시 미기록(로드 안 됨), "the hardware is not bought yet", 휴머노이드 벤더 미정, Azure 9단계 미실행.
  - src/sportsman/robots/vendor.py: 모든 메서드가 `raise NotImplementedError("bind to the selected vendor SDK after the venue trial")`
  - src/sportsman/robots/bridge/fakes.py `class FakeRobot`, cli.py 의 robot 명령이 FakeRobot 사용
  - docs/humanoid-adapter.md: Digit "a real Digit will not move until Agility's API is in hand". Unitree는 walk/stand 등 일부만 "verified"(공개 API 문서 기준, 실기 아님).
  - Phase 1 트리아지 shadow 모드: 아무도 호출 안 됨. 1.6 리허설 리포트는 "REHEARSAL" 도장.
  - 종목별 작업량 한도 `TO CONFIRM` 26곳 (src). 힌디어 큐는 미검수.
  - README Dev 대시보드 "Run simulated session".
  - 매뉴얼 기준 GPU 인식 소프트웨어는 1.6에 "not in this repo" (2.0에서 추가됐지만 합성 데이터만).
- 보안 이슈 (Installer Manual 2장, release 1.6 기준, High 6건): DB 관리자 계정으로 접속해 RLS 무력화 가능, 토큰 issuer/tenant 미검증, 비밀번호가 Key Vault 아닌 앱 설정에, WAF 우회 가능, 동의 철회가 구장에 전달 안 됨, 오프라인 시 직원 로그인 불가 등. 2.2에서 고쳐졌는지는 미확인 (infra/sql/002_app_role.sql 이 추가돼 1번은 일부 대응 가능성).
- 실기·실배포: 로봇 0대, 구장 0곳, Azure 배포 0. 모든 매뉴얼은 1.6 기준이라 2.x와 버전 어긋남.
- 판정: **코드 일부 동작** (테스트 다수 + README가 통과 주장, 시뮬레이터로 로컬 실행 가능한 구조). 단, 실제 하드웨어·영상·로봇 연동은 0. 제품으로선 "문서 + 시뮬레이션 프로토타입".

#### 벤더 문의서 3종 (Code/ 폴더)
- 발신: Azeezur (Zubair) Rahaman, Director, SCEI education group and Formee Holdings, zubair@scei.edu.au
- 공통: Ironbark Fields 4주 구장 트라이얼 제안. "We have chosen X as one of three humanoid vendors". 안전 우선(아동 근처): e-stop 시 넘어지는지, 안정적 저자세, 정지 시간·거리, 온보드 속도 제한. 보안: 클라우드·원격·OTA 끌 수 있는지. 실외 등급, 배터리, 호주 지원·리드타임.
- Unitree (G1, H1): 이후 최대 6대. unitree_sdk2_python/DDS 상태 ID, 스쿼트 호출, TTS 언어, 커스텀 팔 동작. 가격·시뮬레이션 모델 요청.
- Booster (T1): 킥 시연 포함(정리된 구역). C++ SDK 공식 Python 바인딩 유무, 궤적 검증, 상태 피드. 가격 요청.
- Agility (Digit): 코치 아님, 장비·제세동기 운반, 스테이션 커버. "물류용인데 이 용도 지원하나?"가 첫 질문. API·Python SDK·시뮬레이터 접근 조건(구매/RaaS/파트너), 음성 출력, 자동 충전.
- 발송 여부: **발송 증거 없음**. 날짜·수신 주소·서명 없음, PDF 메타 Creator "Sportsman vendor enquiry"(생성 문서), 2026-11-26 05:37 UTC 생성, Code 폴더에 초안으로 보관. 답신·견적 언급도 어디에도 없음. 2.1 문서도 "Agility's API is in hand"를 미래형으로 씀 → 아직 응답 없음 또는 미발송으로 보는 게 안전.

#### 근거 없거나 문서끼리 안 맞는 부분
- 로봇 역할: Concept "a team of humanoids that runs the whole field operation" vs Architecture/문의서 "로봇은 라이브 플레이 진입 금지, 카메라가 감시". 사이트 카피는 후자 기준으로.
- "Every close call made right", "false calls to zero": 근거 없음, 사람 최종 판정이라는 본문과도 톤 불일치.
- 벤더: Concept 다음 단계 "two humanoid bases (one bipedal, one wheeled)" vs 문의서·Hardware Guide "three vendors fixed: Unitree, Booster, Agility" (바퀴형 없음). Booster는 Concept 시장 비교표에 아예 없음. Architecture 후보(UBTech, Fourier, Apptronik)는 문의서에서 빠짐.
- 가격: Concept "US$13,500 Unitree G1 for junior coaching" vs Hardware Guide SDK 가능한 G1 EDU-U2 US$53,900. Digit도 Concept "RaaS 약 US$8,500/월 + US$25,000" vs Guide "illustrative US$200,000".
- "first sports: soccer, rugby, football": 코드는 축구·럭비 유니온·AFL로 해석 (football 의미 미확정).
- 단계: Architecture는 Phase 0-4, 코드는 Phase 1-5 + 1.x/2.x. Phase 5는 문서에 없음. 코드 Phase 1-4가 하루 저녁(11/25 17:20~18:45 파일시간)에 "Done".
- 매뉴얼 4종은 release 1.6 기준, 최신 코드는 2.2.
- 컨셉 노트: "Home Ground 파일이 같은 폴더에 있다" → 없음. 노트 제목은 26 Nov인데 파일 수정시각은 11/25 (시간대 차이일 수 있음, 사소).
- 6개 원 = 스테이션: 전 문서가 가정, CEO 미확인.
- 30종목: 목록이 "제안"이라 명시됨. Primeform의 30종목 목록과 다름 (Primeform은 F1, e스포츠, 스키 등 포함; Sportsman은 카바디, 피클볼, 워킹 풋볼 등).
- 지역 통계·AAS 연계: 원본 없음, AAS·Wyndham 합의 없음 ("if they agree").

#### 이름 / 브랜딩
- 이름: "Sportsman", 대문자 "SPORTSMAN"(덱·매뉴얼 헤더). 코드 패키지 `sportsman`. 문서 번호 SPM-*.
- 회사: SCEI education group and Formee Holdings (문의서·덱). Formee / SCEI technical lead (Architecture).
- 인물: Azeezur (Zubair) Rahaman, Director. 이메일 도메인 scei.edu.au (formee 도메인 아님).
- 연계 조직: Australian Academy of Sports (AAS), Wyndham City Council, Ironbark Fields (Tarneit, VIC). 파트너 관계 아님.
- 로고 16안, 테마: 방패, 러너, 휴머노이드 스우시, 6구역 육각형, 경기장 모노그램. 확정안 없음.

#### Primeform과의 중복
- Primeform (허브 등록됨): "All-in-one AI sports app covering 30 sports" = 선수/팀이 쓰는 앱 (훈련 부하, 회복, 성과, 스쿼드 선정, 상대 분석, 커머스). Blueprint 자체가 "no software code" 설계 문서 (v1.1, 22 Nov 2026).
- Sportsman = 구장에 설치하는 하드웨어+소프트웨어 운영 시스템 (카메라, 스테이션, 로봇, 의료 경보, 판정). 구매자는 구장·클럽·리그.
- 겹치는 부분: "30 sports" 동일 문구, 종목 플러그인 구조(Primeform Sport Pack vs Sportsman skill module), 기술 분석·피로/부상 예방·주니어 코칭, 둘 다 Python FastAPI + Azure. 서로 언급 전혀 없음.
- 구분 제안: Primeform = 선수 손안의 앱 (anywhere), Sportsman = 구장 위의 시스템 (on the field). 장기적으로 Sportsman 진도 카드/피로 데이터가 Primeform 앱으로 가는 연결이 자연스러움 (문서 근거 없음, 아이디어).
- 같은 Sports 산업 페이지에 두 번째 툴로 배치 가능. "30 sports" 문구는 두 제품 중 하나에서만 강조하거나 의미 차이를 분명히 (Primeform: 앱 커버리지, Sportsman: 구장 모듈).

#### 사이트 배치안
##### Tool row (Sports 산업 페이지)
- name: Sportsman
- short chip: Sportsman
- summary: AI field operations for community sports venues.
- desc: Cameras, field stations and sideline humanoids that help coaches, medical crews and officials run every session safely.
- highlights
  - [Coaching cues, "One clear cue for every player, with progress cards.", `pencil-ruler`]
  - [Medical alerts, "Fatigue signals and staged alerts to the right person.", `heart-pulse`]
  - [Evidence for officials, "Multi-angle review packs, with a human final call.", `cctv`]

##### Tool page
- hero desc: Sportsman gives a community venue extra eyes on every zone. Cameras and field stations watch each session, sideline humanoids demonstrate and guide, and coaches, medics and officials stay in charge of every decision.
- journey: "flow" (경기장 하루)
  1. Set up the field: zones, sport modules on · chips: `Zones`, `Sport modules`
  2. Coach the session: live cues and demos · chips: `Coach app`, `Progress cards`
  3. Watch wellbeing: fatigue and heat signals · chips: `Fatigue score`, `Medical app`
  4. Review close calls: evidence pack to the official · chips: `Referee console`, `Scoreboard`
  5. Review the day: use, alerts, decisions · chips: `Venue console`, `Audit log`
- features (4)
  1. Six-zone field
     - text: Split one field into six zones, each with its own sport module and station.
     - checks: Six groups at once · Station per zone with signal light · Zone states (play, drill, stoppage, medical)
     - visual: 탑뷰 축구장 6구역 P1-P6 + 양옆 스테이션 점, 구역별 다른 종목 칩
  2. Coaching that stays positive
     - text: Pose-based skill checks turn into one short cue, a safe demonstration and a progress card.
     - checks: Drill library by age band · Coach can override any cue · Parent-friendly progress cards
     - visual: 선수 스켈레톤 오버레이 + "Plant foot closer to the ball" 큐 카드
  3. Wellbeing and medical alerts
     - text: Movement, workload and optional wearables feed a fatigue signal, and staged alerts reach the right person.
     - checks: Five alert levels · Every reading shows its confidence · Removal only with medical sign-off
     - visual: 의료 앱 알림 카드 (Level 1 → Level 3), Approve / Dismiss 버튼
  4. Evidence for officials and the scoreboard
     - text: Synchronised angles and a confidence value go to the official, who makes the final call.
     - checks: Several sensors must agree · Human confirms before the score changes · Tamper-evident decision log
     - visual: 크리켓 런아웃 4분할 앵글 + Confirm / Overturn
- ai cards (4)
  - `activity` · Pose analysis · Reads body position frame by frame against good technique.
  - `heart-pulse` · Fatigue signal · Combines speed, strides and workload against each player's baseline.
  - `radar` · Contactless checks · Radar and thermal screening when a player is still.
  - `scale` · Sensor consensus · Close calls go to a person when sensors disagree.
- extra audience cards (3)
  - Venue operators · One console for zones, stations and every sport on site. · 사진: 지역 구장 전경, 저녁 조명
  - Schools and junior academies · Patient, safeguarded coaching support for large groups. · 사진: 아이들 패스 훈련, 코치 옆
  - Leagues and officials · Consistent review evidence for community competitions. · 사진: 심판이 태블릿 확인
- FAQ (5)
  - Q: Do the robots play or run on the field during matches? A: No. During live play humanoids stay at their stations or on the sideline. Cameras do the watching.
  - Q: Does Sportsman replace coaches, medics or referees? A: No. It suggests and gathers evidence. People make every call.
  - Q: Do players need to wear devices? A: No. Wearables are optional and consent-based; they improve heart-rate readings in hard play.
  - Q: Which sports are supported? A: Sport modules are planned across many field, court and athletics sports, starting with football codes.
  - Q: Can it be used for official competition calls? A: Not by default. Official use needs each league's approval and any required certification.
- 빼야 할 주장
  - "best sportsman in the market", "every close call made right", "false calls to zero"
  - "runs the whole field operation" (로봇이 다 한다는 인상)
  - "evidence in about a second", "decision under 30 seconds" (설계 목표)
  - 30 sports 숫자 강조 (Primeform과 충돌, 그리고 제안 목록)
  - Ironbark Fields / AAS / Wyndham 이름 (합의 없음)
  - 로봇 벤더 이름(Unitree, Booster, Agility), 하드웨어 가격
  - 의료 진단, 개인정보·FIFA·ISO 준수 확정 표현
  - 지역 통계 숫자

#### CEO에게 확인할 것
- 스케치 양옆 원 6개가 정말 Sportsman 스테이션인지
- "football"이 AFL인지, 첫 3종목 확정
- 로봇 역할 범위: 컨셉("필드 전체 운영") vs 아키텍처("사이드라인 보조") 중 공식 메시지
- 벤더 문의서 3통 실제 발송 여부, 답장/견적 있는지
- 바퀴형 휴머노이드 계획이 빠진 이유 (Concept는 이족 1 + 바퀴 1)
- Ironbark Fields / AAS / Wyndham과 실제 대화가 있는지, 이름을 사이트에 써도 되는지
- Primeform과의 관계: 별도 제품인지, 연결(데이터 공유)인지, "30 sports"를 어느 쪽 문구로 쓸지
- 브랜드 주체 SCEI vs Formee, 허브에 올릴 로고 선택
- 1.6 보안 High 이슈가 2.2에서 해결됐는지

#### 가장 큰 리스크
- 아이들 근처에서 움직이는 로봇 + 건강·판정 기능을 내세우지만 실제 로봇·구장·영상·배포는 0이고 벤더 답신도 없어, 사이트 카피가 과장되면 안전·의료·판정 신뢰 문제가 바로 생김.

### 2-33. Watchdog (watchdog)


#### 읽은 파일
- 경로: `Others/watchdog/` (zip 아님, 일반 소스 트리 103개 파일, 코드 약 6,250줄). 원본에서 읽기만 함, 실행 안 함.
- 문서: README.md, docs/decisions.md, docs/roadmap.md, docs/threat-model.md
- 백엔드: backend/watchdog/ 전체 목록 확인. 정독: connectors/xero.py, hr.py, endpoint.py, detection/judge.py, seed.py, actuators/levers.py(일부), masking.py(일부), industry/templates.yaml(일부 + 33개 목록 전부)
- 테스트: backend/tests/*.py, minis/tests/test_mcp_proxy.py, policy/rego/watchdog_test.rego (테스트 함수 개수 셈)
- 기타: config/checklists/*.yaml, frontend/index.html(nav), frontend/app.js(grep), .github/workflows/ci.yml, docker-compose.yml(grep)
- 못 읽은 것: README가 근거로 삼는 "Watchdog technical proposal v2 (15 November 2026)" 원문은 폴더에 없음. Section 번호(Section 4, 6, 7, 9.7, 10, 11, Appendix A)가 계속 인용되지만 확인 불가.

#### 무엇인지 / 누구를 위한 것인지
- 카메라 보안 제품 아님. **AI 에이전트 감시·통제(oversight) 플랫폼**이 맞음. README 제목: "Watchdog: AI Agent Oversight Platform".
- 회사 안에서 돌아가는 AI 에이전트(인보이스 봇, HR 어시스턴트 등)가 위험한 행동(공급업체 계좌 변경, 급여 수정, 대량 내보내기, 개인정보 외부 전송)을 하면 멈추고(pause), 사람에게 알리고(SMS, 푸시, 이메일, Teams/Slack, 전화), 사람이 승인/재개/종료(kill)를 결정하게 함. 매일 07:00 시드니 시간 일일 리포트.
- 구조: **Super Watchdog**(중앙 허브) 1개 + **mini Watchdog** 여러 개(소프트웨어/기기마다 하나).
- 용어 설명
  - MCP(Model Context Protocol): AI 에이전트가 외부 도구(Xero 등)를 호출하는 표준. 여기서는 MCP 프록시가 도구 호출을 중간에서 허용/보류/차단.
  - AI gateway(LiteLLM): 모든 모델 호출이 지나가는 관문. 에이전트별 키를 막으면 즉시 정지.
  - Shadow mode: 차단 없이 기록만 하며 "정상" 기준선을 학습. Enforce mode: 실제로 막음.
  - Kill switch: 에이전트 권한 전부 회수, 재개 불가.
  - Fail-safe: mini가 300초 이상 조용하면 고위험 에이전트 자동 정지. 허브 장애 시 fail closed(막는 쪽).
- 첫 고객/파일럿: README "for SCEI / SCEI-HE and Formee Holdings". judge 프롬프트에 "an Australian education and finance group". 즉 우선 사내/관계사 파일럿(재무 Xero + HR).
- 구매자: IT 매니저, CISO, 재무·HR 책임자, MSP(IT 관리 업체). 사용자: 승인자(Approver), 관리자(Admin), 조회자(Viewer).

#### 핵심 특징 / 주요 기능
- 에이전트 등록 + 체크리스트(allowed / needs_approval / never / limits): config/checklists 재무·HR 초안 2개
- 탐지 파이프라인: 정책 규칙(OPA Rego + 동일한 Python 엔진), 개인정보/시크릿/프롬프트 인젝션 정규식, 기준선(baseline), 선택형 AI judge(Llama Guard 등, P3 보류만 추가 가능)
- 심각도 P1~P4 + 에스컬레이션(P1 10분 후 다음 사람, 이후 Director 등)
- Pause 레버: LiteLLM 키 차단, MCP 보류, Entra 서비스 주체 비활성화, Xero 연결 해제(되돌릴 수 없음, P1/Kill 전용), HR 벤더 API, Wazuh 엔드포인트(SIGSTOP/격리)
- 알림 채널: Twilio SMS/음성, Firebase 푸시, Graph 메일, Teams Workflows, Slack, PagerDuty (미설정 시 콘솔 outbox)
- 감사 로그: 해시 체인, `/audit/verify`, Postgres 트리거로 UPDATE/DELETE 차단, CSV 내보내기
- 개인정보 마스킹: 호주형 패턴(TFN, Medicare, ABN, BSB, 전화) + 선택적 Presidio
- 대시보드 메뉴(frontend/index.html): Control, Approvals, Agents, Watchdogs, Set up, Alert people, Severity rules, Daily reports, Audit log, 상단 "Pause all agents"
- 설정 마법사: 업종 템플릿 선택 → 쓰는 소프트웨어/기기 체크 → mini 생성 → 알림 받을 사람 → 스타터 규칙(모두 Shadow로 시작)
- Phase 0~4는 **빌드/도입 단계**(제품 모듈 아님). docs/roadmap.md
  - Phase 0 기술 계획(주 0-2, 2026-11-29까지): 결정 문서, 위협 모델, 체크리스트 초안
  - Phase 1 코어 빌드(주 3-6): 허브, 게이트웨이 가드, 감사 로그, 대시보드 MVP, 알림, 리포트. 종료 조건: 가짜 rogue agent를 60초 안에 정지+알림
  - Phase 2 파일럿 재무+HR(주 7-10): Xero/HR mini, shadow 2주, 훈련 2회
  - Phase 3 확장(주 11-16): M365 발견, Entra 레버, CRM/Slack/Teams 전용 커넥터(미구현)
  - Phase 4 기기와 확장(17주~): Wazuh/osquery/Falco, 네이티브 앱(미구현), 레드팀

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음
- **사이트 표기:** 피그마 Pricing reference(223:90754)와 같음. 공통 요금제 Basic / Standard / Premium(12/07 출시 임시가), 연간 20% 할인, 14일 무료 체험

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Watchdog** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **없음.** 문서와 코드에 판매 가격 없음 (코드의 price 단어는 고객사 AI가 가격을 바꿀 때 승인받게 하는 규칙 예시)
- "rogue call refused in 0.04 s, upstream never executed it" (README, 빌드 환경 로컬 3프로세스 시연 1회)
- 파일럿 목표치(roadmap.md, 목표일 뿐 실측 아님): 탐지→정지 < 60초, 알림 < 2분, P1 확인 < 10분, 미승인 결제/계좌/급여 변경 0건, 오탐 < 10%, 재무/HR 에이전트 100% 경유
- 33개 업종 템플릿 (README, templates.yaml 실제 33개 확인)
- 체크리스트 초안 숫자: 재무 결제 상한 5000 AUD, 내보내기 50건, 시간당 모델 비용 5/25 AUD, 일 예산 40 AUD. HR 내보내기 10건 등. (설정 예시일 뿐 가격 아님)
- **가격 정보 없음.**

#### 규정/컴플라이언스 주장
- README 운영 체크리스트: "Confirm obligations with the privacy officer (Privacy Act, NDB scheme, automated-decision disclosure from 10 December 2026, workplace-surveillance notices)": 확인하라는 할 일이지 준수 주장 아님.
- roadmap: NSW workplace surveillance 직원 고지 필요(노트북 mini 전). threat-model: 재무 7년 보존 "proposed", privacy officer sign-off 필요.
- templates.yaml 광산/에너지: "SOCI Act obligations" 언급(리스크 설명).
- 인증(ISO, SOC 2, Essential Eight 등) 주장 없음. 검증됐다는 표현 없음. 좋음: 정직한 편.

#### 코드 실제 상태
- 스택: Python 3.12 FastAPI, SQLAlchemy + Alembic(SQLite/Postgres), OPA Rego, LiteLLM, 바닐라 JS 대시보드, Docker Compose, Azure Bicep(Australia East), OpenTelemetry → OpenSearch, Langfuse 옵션, GitHub Actions CI.
- 테스트 개수: README "31 backend tests + 4 MCP proxy tests", "8 OPA policy tests". **세어보니 정확히 일치**.
  - backend/tests: test_policy 12, test_rogue_agent 6, test_escalation_failsafe_report 4, test_masking_audit 4, test_webhooks 3, test_templates 2 = 31
  - minis/tests/test_mcp_proxy.py 4 (respx로 HTTP 모킹)
  - policy/rego/watchdog_test.rego 8
  - 실행은 안 함(규칙). 통과 여부는 README 주장만 있음: "Verified in the build environment: all Python tests, the Rego tests in OPA 0.70.0..."
- 커넥터 실상
  - Xero (connectors/xero.py): **실제 코드**. 웹훅 HMAC 검증, History API로 누가 바꿨는지 추적, 연락처 계좌 스냅샷 비교로 계좌 변경 탐지, 인보이스 승인/금액. 단 실제 Xero 계정 연결 테스트 안 됨(README "Not verified here... live calls to ... Xero").
  - HR (connectors/hr.py): **범용 어댑터**. 특정 HR 제품 없음, "The HR product is to be confirmed in Phase 0". field_map으로 아무 벤더 웹훅을 매핑. 실제 벤더 연동 0.
  - Endpoint (connectors/endpoint.py): Wazuh/Falco/osquery 이벤트 정규화만(34줄). infra/wazuh 스크립트 있음. 실 기기 테스트 안 됨.
  - Discovery (connectors/discovery.py): Entra/LiteLLM 에이전트 발견. 실 테넌트 테스트 안 됨.
  - 알림 채널 전부: 문서 API 기준 작성, 실 호출 미검증, 미설정 시 콘솔 outbox.
- 스텁/모의: actuators/levers.py 기본 Lever 클래스의 `raise NotImplementedError`는 추상 베이스일 뿐(하위 클래스 구현됨). simulator/fake_mcp_server.py, rogue_agent.py는 시연용 가짜 서버/에이전트. TODO 주석 없음.
- 미검증(README 명시): Docker 이미지 빌드, docker-compose 실행, Bicep 컴파일, Postgres 전용 감사 트리거, 모든 외부 제공자 실호출. 즉 **배포된 적 없음, 실제 고객 데이터로 돈 적 없음.**
- 미구현(decisions.md 6): Google Workspace/CRM/Slack/Teams 전용 mini, 네이티브 모바일 앱, Microsoft Agent Framework 어댑터. LangGraph는 허브 워크플로에 안 씀(DB 상태머신으로 대체, 제안서와 다름).
- 판정: **코드 일부 동작** (테스트 43개가 실제 존재, 문서상 통과. 로컬 시연 1회 주장. 외부 연동/배포는 전부 미검증). 다른 CEO 폴더 대비 가장 실체가 있고 정직하게 쓰인 편.

#### 근거 없거나 문서끼리 안 맞는 부분
- 허브 현재 항목과 불일치: Security 업종, "AI watchdog for your security", "flags unusual activity as it happens" → 실제는 카메라/물리 보안이 아니라 **AI 에이전트 감독**. "unusual activity" 탐지는 일부(기준선)이고 핵심은 "위험 행동 전 보류 + 사람 승인 + kill".
- 제안서 v2 원문 부재: Section 인용은 검증 불가.
- 제안서는 LangGraph 권장, 빌드는 DB 상태머신 (decisions.md 1에 스스로 명시, 모순이라기보다 의도된 차이).
- "Every mini should send a heartbeat" 등 운영 전제는 문서 규칙일 뿐 강제 수단은 fail-safe뿐.
- 0.04초 수치: 로컬, 가짜 서버, 1회. 마케팅에 쓰면 안 됨.
- 업종 템플릿 33개는 YAML 설정(소프트웨어 이름, 수신자, 스타터 규칙 1~2개)일 뿐. 업종별 전용 커넥터는 Xero 외에 없음(Best Practice, Epic, Xplor 등은 목록 이름만, "naming a product is not an endorsement").
- 이름: judge 프롬프트는 "education and finance group"(SCEI 전제)인데 템플릿은 범용 33개 업종. 사내용 vs 외부 판매용 포지션이 정해지지 않음.

#### 업종 / 겹침
- 템플릿 33개, 5개 family: health(GP, 병원, 노인요양, 보육, 치과, allied health, 약국, 수의) · hospitality(식당, 호텔, 리테일, 이커머스, 피트니스, 뷰티, 자동차) · education(학교, 고등교육/RTO) · industry(부동산, 건설, 제조, 물류, 농업, 광산/에너지) · professional(법률, 회계, 은행, 보험, 정부, NFP, 채용/HR, 컨설팅, MSP, 미디어/마케팅). **Security 업종 템플릿은 없음.**
- 결론: 업종 횡단 제품. 허브에서 한 업종에 묶기보다 "AI governance / 모든 업종" 또는 IT·보안 운영 카테고리가 맞음. 여러 업종 페이지에 cross-link 가능.
- BigBrother(AI 카메라 보안, 주유소 안전 제안서): 겹침 거의 없음. Watchdog 템플릿에 기기로 "CCTV / NVR"이 17번 나오지만 엔드포인트 기기 목록일 뿐, 영상 분석 없음. 두 폴더 서로 언급 없음(grep 확인).
- Iron Man / Aegis(휴머노이드 보안 로봇): 겹침 없음. 이름의 "security"만 공통. 다만 미래에 로봇이 AI 에이전트라면 Watchdog이 감독 대상이 될 수 있다는 개념적 연결 정도(문서 근거 없음).
- 오히려 겹침 큰 쪽: 이 repo의 `governance-platform` 제품 폴더(CLAUDE.md 제품 목록), HR 제품(HR mini/체크리스트), 재무(Xero). 보육(Childcare)·노인요양(Aged care)·교육(LMS/SMS) 제품이 AI를 쓴다면 Watchdog 템플릿 4, 3, 16, 17이 그 감독 레이어.

#### 사이트 배치안
##### Tool row (업종 페이지)
- name: Watchdog
- short-name chip: Watchdog (또는 "AI Oversight")
- summary: Oversight for the AI agents running your business.
- desc: Watchdog watches every AI agent you use, holds risky actions for a person to approve, and can pause or stop an agent at any time.
- highlights
  - [Hold before it happens, "Risky tool calls wait for a person to approve.", shield-alert]
  - [One switch to stop, "Pause one agent or every agent from the dashboard.", shield-x]
  - [Tamper-evident record, "Every event, alert and decision in a chained audit log.", file-check]

##### Tool page
- hero desc: Your AI agents are fast. Watchdog keeps them in check: it routes their model and tool calls through one checkpoint, holds anything that touches money, staff records or personal data, and alerts the right person to decide.
- journey: flow
  1. Pick your industry, tick your software (chips: Set up)
  2. Set what each agent may do (chips: Agents, Severity rules)
  3. Watch quietly first (chips: Watchdogs) : shadow mode learns normal activity
  4. Hold and alert (chips: Approvals, Alert people)
  5. Review every morning (chips: Daily reports, Audit log)
- features
  1. Agent checklists · "Write down what each agent may do, what needs approval and what it must never do." · Allowed / needs approval / never · Spend and export limits · Changes versioned and logged · 시각: 3열 체크리스트 카드(allowed/needs approval/never)
  2. Approvals and kill switch · "When an agent steps outside its checklist, it is paused and a person chooses what happens next." · Approve once, resume or keep paused · Kill revokes all access · Pause all agents in one click · 시각: 승인 카드 + 빨간 Kill 버튼
  3. Alerts that escalate · "The right people hear about it by SMS, push, email or Teams and Slack, and it moves up the chain if no one answers." · P1 to P4 levels · Escalation timers · Critical alerts ignore quiet hours · 시각: 휴대폰 알림 + 에스컬레이션 타임라인
  4. Daily report and audit log · "A morning summary of what your agents did, with a record that shows if anything was edited." · 7 am daily report · Hash-chained audit log · CSV export · 시각: 리포트 카드 + "Chain verified" 배지
- ai cards
  - [bot, "Gateway check", "Every model call passes one checkpoint before it leaves."]
  - [lock, "Personal data masking", "Names, phone numbers and IDs are masked in alerts and evidence."]
  - [radar, "Learns normal", "Shadow mode builds a baseline before anything is blocked."]
  - [scale, "Second opinion", "An optional AI reviewer can flag unclear cases for a person, never clear them."]
- audience cards
  - [IT and security leads, "See every AI agent in one place and stop any of them fast.", 사진: IT 담당자가 대시보드 보는 모습]
  - [Finance and HR owners, "Payments, bank details and payroll changes wait for your approval.", 사진: 재무 담당자가 휴대폰 승인]
  - [Managed service providers, "Set up oversight for each client from an industry template.", 사진: MSP 팀 모니터 여러 대]
- FAQ
  - Q: What does Watchdog watch? A: AI agents that call models through the AI gateway or tools through the Watchdog proxy, plus activity reported by connected systems such as Xero.
  - Q: Can it stop an action before it happens? A: Yes, for actions routed through the gateway or tool proxy. For changes seen only in a system's audit log, it pauses the agent and alerts you after the fact.
  - Q: Will it block things on day one? A: No. New rules start in shadow mode, which only records, until you switch them on.
  - Q: Which systems does it connect to? A: The pilot covers Xero, a generic HR connection, Microsoft 365 and endpoint tools. Others connect through the event API.
  - Q: What if Watchdog itself goes down? A: High-risk agents are paused rather than left running unwatched.
- 빼야 할 주장: "0.04 s" 수치, < 60초/< 2분/오탐 < 10% 목표치를 성과처럼 쓰는 것, Privacy Act/NDB/SOCI 준수 보장, "33 industries supported"를 업종별 연동처럼 표현, 특정 벤더(Epic, Best Practice, Xplor 등) 연동 표기, 네이티브 앱, CRM/Slack/Teams 전용 커넥터, "flags unusual activity as it happens"(현재 문구, 카메라 보안처럼 읽힘), Security 업종 배치.
- 필요 아이콘: 현재 목록으로 충분. 선택적으로 "octagon-pause" 또는 "hand"(추가 필요) Pause 표현용.

#### CEO에게 확인할 것
- 허브 카테고리: Security 대신 AI governance(또는 IT/Operations)로 옮겨도 되는지. slug `security-watchdog` 변경 여부.
- 외부 판매 제품인지, SCEI/Formee 사내 파일럿용인지.
- `governance-platform` 제품과 같은 제품인지, 관계는 무엇인지.
- HR 시스템 제품 확정 여부(Employment Hero? 등), Xero 접근 확보 여부.
- 가격 모델(에이전트당, mini당, 조직당).
- 제안서 v2 원문 공유 가능 여부.
- Docker/Azure 배포 및 실 Twilio/Graph 연동 테스트 진행 여부.

#### 가장 큰 리스크
- 허브가 "카메라형 보안 감시"로 소개하고 있어 제품 정체(AI 에이전트 감독)와 정반대로 읽히며, 실제 연동·배포는 아직 한 번도 검증되지 않음.

### 2-34. Well-being & Fitness CRM (Well-being & Fitness (Harbour Fitness))

#### 12/09 정리 방향 (사용자 결정)
- **Recreation CRM(Kinetic, 2-18)과 별개 에디션.** 대표님 CRM 목록 표기 "Well-being & Fitness CRM"(제품 이름 없음), 구글 드라이브 폴더 well-being & fitness
- 이 폴더(`Others_CRM_261208`, 12/06)를 최종으로 봄. Kinetic에서 가져올 정보 없음: 벤치마크, Concept v1·v2, Deck, Architecture, 가격 보고서, 관리자 매뉴얼, 코드 v5.1, 화면 캡처가 모두 이 폴더 안에 있음
- 헬스장·PT·스튜디오·웰니스는 이 에디션이 맡고, Kinetic은 레크리에이션 중심으로 소개

#### 읽은 파일
- 경로: `Others_CRM_261208/Well-being & Fitness (Harbour Fitness)/` (12/08 새로 받은 폴더, 파일 34개. 읽기만 함. 실행, 설치, 빌드, 테스트 안 함)
- `code/`: zip 6개(`Phase 1 - Multi-tenant foundation`, `Phase 2 - Fitness operations`, `Phase 3 - AI agents`, `Phase 4 - Channels and integrations`, `Phase 5 - Complete CRM (hardening and Azure)`, `Complete CRM v5.1 - per-tenant integrations`)
- `docs/`: Benchmarking and AI Features Document, Well-being & Fitness CRM Benchmark (15 Platforms, 6 Dec 2026), Concept and Design Document(v1), **Concept and Design Document v2 (with mockups)**, Stakeholder Deck, System Architecture Document, **Price Benchmark Report**, **Administrator Manual**. 대부분 docx·pdf 두 형식
- **사본 정리:** Administrator Manual, Concept v2, Price Benchmark Report는 원본 + "- Copy 1" + "- Copy 2" 3벌. pdf 3벌은 md5 같고, docx 3벌은 md5만 다르고 **텍스트 같음**(직접 비교). Concept v1과 v2는 다른 판(v2에 실제 화면 캡처 목업 추가)
- **zip 관계:** 누적(파일 72 → 107 → 127 → 137 → 167). v5.1은 Phase 5와 같은 구조에 고객사별 연동 설정 파일 6개(`integrations.py`, `providers.py`, `service.py`, 연동 설정 화면 등)와 테스트 1개만 바뀐 **최종본**
- 정독: v5.1 README·`docs/ASSUMPTIONS.md` 1~3단계, `catalog.json` 요금제, `providers.py` 외부 호출, `.env.example`, 테스트(parametrize 펼침), Concept v2 머리말·1장, Price Benchmark 머리말·9장, 규정 이름 언급 횟수, Concept v2 목업 1장 직접 확인
- 규모(v5.1): 파이썬 92개, Jinja2 HTML 템플릿 44개

#### 무엇인지
- **헬스장, 퍼스널 트레이너, 그룹 수업 스튜디오, 웰니스 사업자용 AI-first 멀티테넌트 CRM.** Concept v2 한 줄: "An AI-first, multi-tenant CRM for gyms, personal trainers, class studios and wellness businesses, where every feature and every one of 13 AI agents is a switch the business controls"
- README 제목은 **"Recreational CRM · Well-being & Fitness module"**, Concept 표지는 "Part of Unified, multi-tenant Recreational CRM". 즉 2-18 Kinetic과 같은 "레크리에이션 CRM" 묶음의 **웰빙·피트니스 모듈을 별도 코드로 만든 것**
- **"Harbour Fitness"는 제품 이름이 아니라 가상의 데모 고객 이름**(Concept v2: "a fictional tenant, 'Harbour Fitness'", `python -m app.demo`가 회원 84명짜리 "Harbour Fitness"를 만듦). 제품 자체 이름은 없음(문서·코드 모두 "Well-being & Fitness module", 데모 주소 `harbour.ourcrm.app`)
- 기능 74개 스위치(일반 기능 56개 + AI 기능 18개)와 AI 에이전트 13개를 고객사·지점 단위로 켜고 끔
- 용어 설명
  - 테넌트: 이 시스템을 쓰는 사업자 하나. 지점(location)을 여러 개 둘 수 있음
  - 자율 수준 L0~L3: L4는 "평가 근거가 생길 때까지 거부"(ASSUMPTIONS)
  - 키오스크: 회원이 직접 체크인하는 매장 화면. 회원 앱은 설치형 웹 앱(PWA)

#### 누구를 위한 것인지
- 1인 PT, 소형 스튜디오, 단일 헬스장, 다지점 헬스장, 프랜차이즈 본사(요금제 대상 구분)
- 사용자: 대표, 매니저, 코치, 프런트, 회원(회원 앱, 키오스크), 플랫폼 관리자
- 시장: **호주·뉴질랜드와 말레이시아·동남아 출시**, EU·UK 고객도 지원(Concept v2). 리전 Australia East(주), Southeast Asia(싱가포르). 데모 지점 "Harbour Fitness Barangaroo"(시드니)
- 실제 고객 없음

#### 핵심 특징
- 처음부터 멀티테넌트: ORM 필터 + PostgreSQL 강제 RLS(소유자 아닌 역할로 테스트), 고객사별 사용자·역할·브랜딩(로고, 색 토큰, 고객 도메인, 앱 아이콘)·설정
- 브랜드 색은 흰 버튼 글자가 WCAG AA(4.5:1)를 만족할 때까지 자동으로 어둡게
- AI 안전장치: 채널·목적별 동의, 모든 에이전트 합산 주간 연락 상한, 조용한 시간(그 밖에는 승인 대기열), 금지 표현 목록, **의료 조언 감지**, 건강 메모는 권한자만 보고 에이전트에는 "표시(flag)"만 전달
- 승인은 저장된 행동을 그대로 실행(모델을 다시 부르지 않음), 문구만 수정 가능
- AI 없이도 동작: Azure OpenAI가 없거나 월 AI 예산을 다 쓰면 결정론적 오프라인 대체

#### 주요 기능
- 운영: 회원, 멤버십·체험, 수업 일정·예약(정원, 대기, 지각 취소 수수료), 체크인(키오스크), 결제·정기 청구(Stripe), 판매 시점(POS), 코칭, 리드, 받은편지함, 캠페인, 보고서
- 에이전트 13개: 표준 5개(Lead Generation, Email, WhatsApp, Negotiation, Voice) + Churn Prediction, Member Retention, Class Recommendation, Automated Marketing, Intake 등(README 목록)
- 작업: 야간 작업, 리드 후속, 주간 일정, 주간 마케팅, 주간 계획, 일일 브리핑, 개인정보 삭제
- 화면: 직원 웹 앱, 회원 PWA(`/m`), 키오스크(`/kiosk`), 플랫폼 콘솔(`/platform`)
- v5.1: 고객사별 연동 설정(자기 키 사용 또는 관리형 발송)

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (두 벌: 코드 지점당 $79 / 199 / 399(placeholder), 보고서 $149 / 329 / 549. 보고서 사용)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 통화·단위는 문서 그대로. 출처: `Price Benchmark Report` 9장(12/06, "benchmark-derived" 추천). 코드 `catalog.json`의 $79 / 199 / 399는 스스로 placeholder라 제외

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Well-being & Fitness CRM** | Essentials | $149 / 지점 | - | - | Annual 10~20% off | 2번째 지점부터 20% 할인, 30일 체험(sandbox) |
| | Growth | $329 / 지점 | - | - | | AI 행동 2,000 |
| | Pro | $549 / 지점 | - | - | | AI 행동 6,000, 브랜드 앱 포함 |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 기준 $700+ |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (두 벌, 서로 다름)
  - **코드 `app/core/toggles/catalog.json` `plans`:** 지점당 월 **Starter $79 / Growth $199 / Pro $399**, Enterprise 금액 없음. ASSUMPTIONS 6번: "indicative per-location prices are placeholders for commercial confirmation"
  - **`docs/Price Benchmark Report`(12/06) 9장 "Recommended pricing model (benchmark-derived)":** 지점당 월 **Essentials $149 / Growth $329 / Pro $549**, Enterprise 견적($700+ 기준). 두 번째 지점부터 20% 할인, 연간 결제 10~20% 할인, AI 행동 허용량(Growth 2,000, Pro 6,000) 초과 시 행동당 $0.05, 상담 챗봇 해결 건당 $0.99(선택), 채널 자기 키 무료 또는 관리형 발송 원가 + 15%, Pro부터 브랜드 앱 포함, 무료 요금제 없음 + 30일 체험
  - 통화: 보고서 기준 "USD per month unless stated"(AUD는 × 0.66으로 환산)
  - **요금제 이름도 다름:** 코드 Starter / Growth / Pro / Enterprise vs 보고서 Essentials / Growth / Pro / Enterprise
  - **12/07 출시 임시가(CRM 툴 US$49 / 99 / 199)와 비교:** 코드 placeholder US$79 / 199 / 399는 임시가와 단위(지점당)가 다르고 금액은 Growth·Scale 근처. 보고서 추천가 US$149 / 329 / 549는 임시가보다 높음
- 참고가(판매 가격 아님): 경쟁사 15곳 + 비교 5곳(Mindbody, PushPress, Zen Planner, Walla, Momence, Wodify, TeamUp, Virtuagym, Trainerize, WellnessLiving, Clubworx, PerfectGym, ABC Ignite 등)
- 숫자 소구점: 기능 74개, 에이전트 13개, 테스트 57개. 보고서의 "250명 회원 기준 경쟁사보다 $19~283 저렴"은 문서 계산

#### 규정/컴플라이언스 주장
- 문서 언급 횟수: GDPR(35), PDPA(25), 의료 조언(15), Privacy Act(17), Spam Act(12), SOC 2(1), PCI DSS(1). 인증 주장 없음
- 건강 정보: 접수 답변은 따로 저장, 건강 메모는 `coaching.manage` 권한만, 에이전트는 답변이 아닌 표시만 받음. AI가 의료 조언을 하지 않도록 감지기
- 개인정보 삭제 작업(`privacy_purge`), 지역별 데이터 위치(Australia East, Southeast Asia)

#### 코드 실제 상태
- 스택: Python FastAPI("never Flask"), SQLite(개발)·PostgreSQL(RLS), Alembic 0001~0005, Redis, Azure(Container Apps api·worker·jobs, PostgreSQL Flexible Server, Service Bus, Blob, Key Vault, Azure OpenAI, Front Door + WAF, Entra ID), Bicep. 화면은 Jinja2 + HTMX(SPA 없음)
- **테스트(직접 셈):** 함수 Phase1 18 → 25 → 36 → 47 → Phase5 56 → **v5.1 57**(parametrize 펼쳐도 57). README·문서에 개수 주장 없음(비교 대상 없음). 실행 안 함
- **AI:** Azure OpenAI(관리 ID 또는 키). 엔드포인트가 없거나 예산 소진 시 오프라인 대체. 실제 호출 기록 없음
- **연동:** WhatsApp Cloud API(`graph.facebook.com`), Twilio SMS 실제 호출 코드. 결제는 `CRM_STRIPE_API_KEY`가 없으면 `FakeProvider`, 있으면 Stripe PaymentIntent. 인증은 개발용 이메일·비밀번호 + JWT, 운영은 Entra External ID로 교체 예정
- 배포·고객: 0
- **판정: 코드 일부 동작** (테넌시·스위치·에이전트 13개·안전장치·결제 흐름 실제 로직, 화면 템플릿 44개, 테스트 57. 그러나 AI 기본 오프라인, 결제 기본 가짜, 배포·고객 0)

#### 디자인 시각 자료
- **실제 화면 캡처 목업:** Concept v2 docx 안 그림 28장("rendered from the built product (demo workspace 'Harbour Fitness') and framed as browser and phone screens"), Administrator Manual docx 안 그림 46장, Concept v1 안 그림 6장. 별도 이미지 파일은 없음(문서 안에만)
- 직접 본 것(Concept v2 가장 큰 그림, 승인 화면): 브라우저 틀 안 `harbour.ourcrm.app/app/approvals`, 흰 배경 + 청록(진한 초록) 버튼, 왼쪽 메뉴(Home, Members, Leads, Schedule, Inbox, Coach, Point of sale, Campaigns, Approvals, AI agents, Reports, Settings), Member Retention 에이전트의 회원 안부 메시지 초안 카드(Approve / Dismiss, "Guardrails re-check your edit"), 오른쪽 인사이트(수업 브리핑, 해지 위험 회원에게 할인 제안)
- 디자인 언어: "generous white space, Inter in four sizes", 토큰 기반, 화면당 주요 버튼 1개, 고객사 브랜드 색 적용
- 로고 시안·Figma 링크 없음. 프론트엔드 코드(템플릿 44개): 실행하면 볼 수 있음

#### 근거 없거나 문서끼리 안 맞는 부분
- **가격 두 벌:** 코드 placeholder $79 / 199 / 399(Starter / Growth / Pro)와 가격 보고서 추천 $149 / 329 / 549(Essentials / Growth / Pro). 요금제 이름과 금액 모두 다름
- **Kinetic(2-18)과의 관계(문서에 직접 설명 없음, 12/09 별개 에디션으로 정리):** 둘 다 "Recreational CRM"의 일부라고 하는데 코드베이스가 완전히 다름(Kinetic `kinetic/`, 이 폴더 `crm/`), 에이전트 수(15 vs 13), 자율 수준(L0~L4 vs L0~L3), 가격(사이트당 $149 / 349 / 699 vs 지점당 $149 / 329 / 549 또는 $79 / 199 / 399)도 다름. 같은 날(12/06) 같은 대상(웰빙·피트니스)을 두 번 만든 것으로 보임
- 폴더 이름 "Harbour Fitness"는 데모 고객 이름. 제품 이름으로 쓰면 안 됨
- 가격 보고서 스스로 "Wodify가 11월에 입문가를 두 배 이상 올림", "공개 전 모든 숫자 재확인"이라고 경고
- "AI-first"와 달리 기본 AI는 오프라인 대체

#### 이름
- 제품 이름 없음. 문서·코드: "Well-being & Fitness module", "Recreational CRM". 데모 주소 `ourcrm.app`
- 폴더 이름의 "Harbour Fitness"는 데모 고객(가상). "~Pulse" 이름 체계도 아님

#### 브랜딩
- 로고 없음. 화면은 고객사 브랜드(데모: 청록 "H" 아이콘 + "Harbour Fitness")로 바뀌는 구조
- 기본 디자인: 흰 배경, 청록 강조, Inter

#### 업종
- 피트니스·웰니스(헬스장, PT, 스튜디오)
- 12/08 결정: **Sales and Marketing의 AI CRM 에디션**, 허브 **Sports 산업 교차 노출 검토**(CEO 확인)

#### 겹침
- **Kinetic Recreation Cloud (2-18): 가장 큰 겹침.** Kinetic의 모듈 1 Well-being & Fitness와 같은 대상·같은 기능(회원, 수업 예약, 체크인, 결제, 이탈 방지). 12/09 결정으로 별개 에디션: 피트니스는 이 에디션, 레크리에이션은 Kinetic
- **Primeform (허브 Sports):** 클럽 회원·일정 관리가 일부 겹침(Primeform은 선수 기록·훈련 중심)
- **Sportsman (허브 Sports):** 지역 경기장 장비 중심이라 겹침 적음
- **다른 12/08 CRM 공통 뼈대:** 표준 에이전트 5개(Lead Generation, Email, WhatsApp, Negotiation, Voice), 스위치, 승인 대기열, 오프라인 대체
- **MarketPulse (2-22):** Automated Marketing 에이전트·캠페인이 겹침
- **AI Human Rights Stack, CarePulse(2-6):** 건강 정보·의료 조언 금지 원칙이 비슷(업종 다름)
- Pulse(우리 제품): 캠페인 기능 일부만 겹침, 이름 충돌 없음

#### 사이트 배치안

- **12/08 결정:** Sales and Marketing의 AI CRM 에디션. Sports 교차 노출 검토. 
- **12/09:** Recreation CRM(Kinetic)과 별개 에디션으로 올림. 이 에디션은 헬스장·PT·스튜디오·웰니스 중심
##### Tool row
- name: Well-being & Fitness CRM (대표님 목록 표기 그대로, 제품 이름 없음. "Harbour Fitness"는 쓰지 않음)
- short-name chip: Fitness CRM
- summary: A CRM for gyms, personal trainers and studios.
- desc: Bookings, memberships, check-in, payments and member messages in one place, with AI agents that spot members at risk of leaving and draft a check-in for your team to approve.
- highlights
  - [Members who stay, "Spot members who are fading and send a check-in you approve.", heart-pulse]
  - [Classes and check-in, "Class bookings, waitlists and a self check-in kiosk.", calendar-check]
  - [Your brand, "Your logo, colours and web address on the member app.", palette]

##### Tool page
- hero desc: Gyms and studios run on thin margins and lose members quietly. This CRM keeps bookings, memberships, payments and messages together, and its AI agents flag members at risk and draft a check-in, while your team approves what goes out.
- journey: Enquiry → Trial → Member → Check-in → Retention
- 섹션 4개
  1. Approvals you can edit · "Every AI draft can be edited and is checked again before it goes." · 시각: 승인 카드
  2. Class schedule and kiosk · "Capacity, waitlists and late-cancel rules per class." · 시각: 일정 + 키오스크
  3. Member app · "Members book, pay and update their details on their phone." · 시각: 휴대폰 화면
  4. Health notes kept private · "Only coaches with permission see health notes. AI never gives medical advice." · 시각: 권한 칩
- FAQ
  - Q: Does the AI message members on its own? A: Only within the limits you set. Drafts wait for approval outside quiet hours and contact limits.
  - Q: Can I run more than one location? A: Yes. Each location has its own settings, and later locations are priced lower.
  - Q: Does it handle courts, trails or tours? A: For courts, parks and activities, see Recreation CRM.
  - Q: How can I try it? A: Request a demo and the Formee team will walk you through it.
- 쓰면 안 되는 주장: "Harbour Fitness"를 제품명으로, 경쟁사보다 "$283 cheaper" 등 문서 계산, 결제·SMS 연동이 연결된 것처럼, "GDPR / PDPA compliant", "13 AI agents"를 모두 실제 AI로 동작하는 것처럼
- 필요 아이콘(lucide): heart-pulse, calendar-check, palette, dumbbell, shield-check

#### CEO에게 확인할 것
- **Kinetic(2-18)과의 관계:** 12/09 별개 에디션으로 정리(피트니스는 이 폴더, 레크리에이션은 Kinetic). Kinetic 안의 피트니스 모듈을 이 제품으로 대체하는지만 확인
- 이름: 폴더 이름 "Harbour Fitness"는 데모 고객 이름. 실제 제품 이름(가칭 포함)
- 가격: 코드 $79 / 199 / 399, 보고서 $149 / 329 / 549, 12/07 출시 임시가 US$49 / 99 / 199 중 무엇을 쓸지. 요금제 이름(Starter vs Essentials)
- 허브 배치: Sports 교차 노출 여부
- 출시 시장: 호주·뉴질랜드와 말레이시아·동남아 동시인지

#### 가장 큰 리스크
- Kinetic 안에도 피트니스 모듈이 있어 범위가 겹치고, 이 폴더는 제품 이름 없이 데모 고객 이름("Harbour Fitness")으로 불리고 있어 이름·가격이 정해지지 않은 상태. 화면 캡처는 실제 화면이지만 AI·결제 기본값은 오프라인·가짜

### 2-35. Financial and Accounting CRM · Pulse Ledger (Accounting & Finance)

#### 읽은 파일
- 경로: 사용자가 12/09 대화에 올린 zip 2개(`docs.zip` 문서 11개, `code.zip` 코드 zip 14개). 대표님 공유 폴더 안 위치는 아직 확인 안 함. 읽기만 함(실행, 설치, 빌드, 테스트 안 함)
- 문서 11개 (모두 8 Dec 2026, "Prepared for Azeezur "Zubair" Rahaman")
  - `CRM Benchmarking - Financial and Accounting.docx` + `… Feature Matrix.xlsx`: 마스터 문서. 세계 회계 소프트웨어 15개를 기능 112개(모듈 23개)로 비교
  - `Concept Design Document.docx`: 비전, 페르소나 5명, 모듈 범위, AI 에이전트 17개, 핵심 화면 17개 설명, 단계별 로드맵. "No interface has been built"라고 적음
  - `System Architecture Document.docx`: 멀티테넌트 구조, AU/MY 데이터 위치. "No application code is included"
  - `Stakeholder Deck.pptx`(14장 안팎): 시장, 경쟁 비교, 제품 소개
  - `Price Benchmark.docx` + `.xlsx`: 경쟁사 15개 가격(19개 지역 가격표) + 우리 요금제 제안
  - `Administrative Manual.docx`(v1.0): 제품 이름 **Pulse Ledger**. "기능 112개 중 98 완성, 14 일부"
  - `Admin Manual (Claude Phase 7).docx` + `.pdf`(v1.7): 같은 매뉴얼의 Phase 7판. PDF는 docx를 내보낸 것(줄바꿈만 다름)
  - `Compliance Sign-off Register.xlsx`: 세법·급여·전자세금계산서 규칙 29개, **29개 모두 "PENDING SIGN-OFF"**
- 코드 zip 14개: `phase1~6`(각각 `_refreshed` 판 포함, 단계별 조각이라 누적 아님), `accounting-crm_full.zip`(1~6단계 합본, 파일 214개), `phase7.zip`, **`accounting-crm_full_phase7.zip`(최종 합본, 파일 410개)**. 정독은 최종 합본 기준: README, `docs/PHASE7.md`, `docs/TESTING.md`, `app/core/config.py`(AI 설정), `app/seed.py`(데모 데이터·요금), `app/services/pricing.py`, 테스트 폴더, 화면 캡처 일부(대시보드, 은행 대사) 직접 확인

#### 무엇인지
- **호주·말레이시아 중소기업과 회계사무소용 클라우드 회계 소프트웨어 + 내장 CRM.** 복식부기 장부, 청구서, 매출·매입, 은행 연동·대사, 세금(GST/BAS, SST), 전자세금계산서(MyInvois, Peppol), 급여(AU STP, MY 법정 급여)에 영업 파이프라인과 고객 기록을 한 제품에 묶음
- Concept 표현: "a complete double-entry accounting system with a built-in CRM, native Australian and Malaysian compliance, and 17 AI agents"
- "Pulse CRM family"의 새 에디션으로 소개(EduPulse, RetailPulse 등과 같은 계열). 코드·매뉴얼 이름은 **Pulse Ledger**, 문서 제목은 "Financial and Accounting CRM"
- 다른 12/08 CRM들과 성격이 다름: 영업·고객 관리가 중심이 아니라 **회계 장부가 중심**이고 CRM은 부가 기능. 경쟁 상대도 Salesforce류가 아니라 Xero, QuickBooks, MYOB, AutoCount
- 용어 설명
  - 대사(reconciliation): 은행 거래 내역과 장부 기록을 하나씩 맞추는 일
  - BAS: 호주 사업자가 국세청(ATO)에 내는 분기·월별 부가세 신고서. STP: 호주 급여 신고 방식
  - SST: 말레이시아 판매·서비스세. MyInvois: 말레이시아 국세청(LHDN) 전자세금계산서. Peppol: 호주 전자 청구서 네트워크
  - EPF / SOCSO / EIS / PCB: 말레이시아 퇴직연금, 사회보험, 고용보험, 월 원천징수
  - 테넌트(tenant): 이 시스템을 쓰는 고객 회사 하나. 회계사무소는 여러 고객 회사를 한 로그인으로 관리

#### 누구를 위한 것인지
- 대상 4개(Concept 3장)
  - 호주·말레이시아 소규모 사업자(서비스업, 시공업, 소매, 요식)
  - 회계·장부 대행 사무소(여러 고객사를 관리)
  - 여러 법인을 운영하는 성장 기업(호주·말레이시아 양쪽 법인 등)
  - 영업 파이프라인이 있는 서비스 기업(에이전시, 컨설팅)
- 페르소나 5명(문서 스스로 "illustrative composites, to be validated"): Mei Ling(쿠알라룸푸르 회계사무소 파트너, 고객사 약 60곳), Daniel(멜버른 12명 서비스 회사 대표), Priya(호주·말레이시아 그룹 재무 매니저), Aiman(장부 담당), Sarah(회계사무소 고객, 카페 운영)
- 데모 데이터의 회사·사람(Harbour & Co Creative, Brightline, Meridian Group, Kopi Kita)은 모두 가상
- 실제 고객·파일럿: 없음. Concept 다음 단계에 "pilot practice in each country"를 찾는 계획만 있음

#### 핵심 특징
- 회계 엔진은 엄격하게: 차변 = 대변, 기록 후 수정 불가(역분개만), 마감일 잠금, 번호 건너뛰기 없음
- 호주·말레이시아 규정 기본 탑재: GST/BAS, SST, MyInvois, Peppol, STP, 말레이시아 법정 급여를 한 제품에서(문서 주장: 15개 경쟁사 중 이 4가지를 모두 기본 지원하는 곳 없음)
- 장부 + CRM 한곳: 영업 파이프라인, 대화 기록(이메일·WhatsApp·전화), 견적, 청구서, 결제가 같은 고객 기록에
- AI는 제안·설명·승인: 모든 제안에 확신도와 쉬운 영어 이유. **AI는 장부 기록, 세금·급여 계산, 신고, 송금, 권한 변경을 직접 하지 않음**(Concept "What AI never does"). 에이전트마다 끄기 가능
- 회계사무소용: 한 로그인으로 고객사 전체 현황(마감 상태, 미대사 건수, 빠진 영수증, 다음 신고 기한)
- 데이터 위치: 호주 고객사는 Azure Australia East, 말레이시아 고객사는 말레이시아 리전, 가입 때 고정

#### 주요 기능
- 모듈 23개, 기능 112개(마스터 매트릭스 기준): 총계정원장, 계정과목, 청구서, 견적·수주, 매출채권, 매입·지급, 은행 연동·대사, 경비·영수증, 급여, 재고, 프로젝트·시간, 다중 통화, 세금·전자세금계산서, 보고서·대시보드, 예산·예측, 고정자산, 연결 결산·다법인, CRM, 결제, 앱 마켓·API, 모바일, 권한·보안·감사, AI 기능
- Concept 일정: MVP 62개, Phase 2 31개, Phase 3 9개, Phase 4 5개, 계획 없음 5개(영국 MTD, 미국 판매세, 인도 GST, 설치형, 근무표)
- AI 에이전트 17개(4묶음)
  - 재무 운영: 1 미수금 독촉, 2 영수증 매칭(거래처 패턴 학습), 5 은행 대사 제안, 7 계정 자동 분류(고객사별 학습), 9 환율 처리
  - 분석·계획: 3 현금흐름 예측(13주·12개월), 10 고객사별 월간 재무 요약 초안, 12 장부 전체 자연어 검색
  - 위험·통제: 4 경비 이상 감지, 8 세금 기한 알림, 11 중복·이상 송금 보류
  - 고객·채널: 6 고객용 AI 도우미, 13 리드 생성, 14 이메일, 15 WhatsApp, 16 협상(조건 제안, 사람 승인 전 확정 안 함), 17 음성
- 핵심 화면 17개(Concept 9장): 로그인·고객사 선택, 온보딩 체크리스트, 홈 대시보드, 회계사무소 콘솔, 청구서 목록·편집, 견적 온라인 수락, 은행 대사, 매입 받은편지함·승인, 모바일 영수증 촬영, 계정과목·분개, 보고서 + AI 요약, 세금 센터, 급여 실행, CRM 파이프라인·고객 360, AI 도우미·검토 대기열, 설정(권한·모듈·AI), 고객 포털
- Phase 7에서 추가(코드 기준): 가격 관리(원가 기반 마크업 규칙 + 경쟁사 가격 비교 화면), 앱 마켓·개발자 포털, SAML SSO, 설치형 서버판·데스크톱판, iOS·Android 앱 프로젝트, 영국 VAT·미국 판매세·인도 GST 모듈(기본 꺼짐)

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (문서 제안가: 회사당 월 A$33 / 75 / 99 / 459, RM69 / 159 / 269 / 949)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 통화·단위는 문서 그대로. 출처: `Financial and Accounting CRM - Price Benchmark`(8 Dec 2026) 9장. 문서 스스로 "Proposed prices are not yet in the product"

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Financial and Accounting CRM (Pulse Ledger)** | Starter | A$33 | A$27.50 | A$330 | 2 months free | 사용자 1명, 법인 1개, 에이전트 5개. 말레이시아 RM69 |
| | Growth | A$75 | A$62.50 | A$750 | | 사용자 3명, 급여 2명 포함, 에이전트 11개. RM159 |
| | Practice | A$99 | A$82.50 | A$990 | | 사용자 5명, 급여 5명 포함, 에이전트 14개. RM269 |
| | Group | A$459 | A$382.50 | A$4,590 | | 사용자 10명, 법인 3개, 급여 25명, 에이전트 17개 전부. RM949 |
| | Engage pack | A$49 | - | - | | 에이전트 13·15·17(리드, WhatsApp, 음성). RM129, Group은 포함 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (`Price Benchmark.docx`·`.xlsx`, 8 Dec 2026, 9장 "Recommended pricing")
  - 회사당 고정 월 요금, 사용자 포함(Xero, QuickBooks처럼 사용자당 과금 아님): **Starter A$33 / Growth A$75 / Practice A$99 / Group A$459**, 말레이시아 **RM69 / 159 / 269 / 949**
  - 추가: 사용자 A$12 / RM20, 법인 A$99 / RM199, 급여 직원 A$5(Growth 2명, Practice 5명, Group 25명 포함), Engage pack(에이전트 13·15·17) A$49 / RM129(Group 포함, 채널 사용료는 원가 그대로)
  - 연간 선결제: 2개월 무료
  - 근거: 각 요금제가 시장 중간값의 ±15% 안(호주 +7~+14%, 말레이시아 −9~−15%, Group은 −13%). 말레이시아 급여 요금은 비교 가격이 없어 정하지 않음
  - **코드에는 판매 가격이 없음.** `app/seed.py`의 "Pulse Ledger Starter/Growth/Practice/Group"은 가격 관리 기능 시연용 데이터로, 원가(A$14 / 29 / 48 / 92, 코드 주석 "Illustrative … Replace with real costs") + 마크업 규칙(원가 + 160%, Group은 원가 + A$140 승인 대기)이라 문서 제안가와 다름. 결제·과금 화면 없음(매뉴얼 v1.0 "no billing or usage screen")
  - **12/07 출시 임시가(CRM 툴 US$49 / 99 / 199)와 비교:** 통화(A$/RM)와 요금제 수(4개 + 팩)가 다름. 금액은 Starter가 더 낮고 Group이 훨씬 높음
- 참고가(판매 가격 아님): Xero A$37~250, QuickBooks A$35.99~138, MYOB A$99/년~A$210/월, Zoho Books A$0~385·RM0~1,120, AutoCount RM70~180, Business Central 사용자당 A$119.70~, Sage Intacct A$1,250~(호주 Essentials). 시나리오 비교에서 "호주 단일 법인은 Xero의 84~89%", "3법인 그룹은 Sage Intacct·Business Central보다 61~63% 저렴" 등(모델 계산)
- 숫자 소구점(문서 주장, 실측 아님)
  - 시장: QuickBooks Online 유료 고객 890만, Xero 492만(호주 210만) 등 출처 표기된 시장 숫자
  - "112개 기능 100% 커버"는 **계획 범위 기준**. Price Benchmark 스스로 "Until the features ship, sales material should compare features we have actually delivered"라고 경고
  - 코드 숫자: 기능 112개 매핑, 에이전트 17개, 화면 캡처 43장, 테스트(아래 코드 실제 상태)

#### 규정/컴플라이언스 주장
- 언급: 호주 GST/BAS, PAYG, STP Phase 2, 퇴직연금(SG 12%, Payday Super), Peppol PINT A-NZ / 말레이시아 SST, MyInvois, EPF, SOCSO, EIS, PCB, 최저임금 / (Phase 7) 영국 MTD VAT, 미국 판매세, 인도 GST
- **규칙 29개 모두 승인 전("PENDING SIGN-OFF").** 승인자는 Zubair + 세무사·급여 전문가로 지정, 승인 파일(`approvals.json`)은 비어 있음. README도 "must be confirmed by the AU and MY compliance owners … before production use"
- 신고·제출은 전부 TEST 모드(내장 시뮬레이터): ATO BAS·STP, LHDN MyInvois, Peppol, HMRC, 인도 IRP. 실제 제출에 필요한 등록(ATO DSP, LHDN 중개자, Peppol 액세스 포인트 계약, 서명 인증서)은 0
- 보안: WCAG 2.2 AA 목표, MFA, SSO, RLS 테넌트 분리, 감사 기록. ISO 27001·SOC 2 같은 인증 주장은 없음
- AI가 세금 신고·송금을 하지 않는다는 원칙은 문서와 코드 매뉴얼이 일관됨

#### 코드 실제 상태
- 스택: Python FastAPI, SQLAlchemy 2, Alembic, PostgreSQL 16(강제 RLS) · 개발은 SQLite, 서버 렌더 웹 화면(라이트·다크), Azure Bicep(AU·MY 리전 각각), 설치형 서버(Docker Compose + Caddy), 데스크톱판(PyInstaller), Capacitor iOS·Android 프로젝트
- **단계:** 1~6단계(합본 `full.zip`)에서 핵심 회계·AI·화면, Phase 7에서 "일부 기능 14개 완성"(은행 피드, STP, 근무표·수당, 환율, BAS 제출, 영국·미국·인도 세금, 카드 결제, 자동이체, 앱 마켓, 모바일 앱, 설치형·데스크톱, SAML)
- **기능 완성도 주장이 문서마다 다름:** 매뉴얼 v1.0 "98 완성 + 14 일부" → README·PHASE7 "102 완성 + 10 TEST 모드로 완성, 일부 0"
- **테스트 개수(직접 셈):** 1~6단계 합본 테스트 함수 100개, parametrize를 펼치면 126 → `docs/TESTING.md` "126 passed with PostgreSQL 16 (118 + 8 skipped without it)"와 **일치**. 최종 합본은 함수 148개(Phase 7 테스트 40개 등 추가), 펼치면 약 174인데 **TESTING.md는 126 그대로이고 PHASE7.md에도 숫자가 없음**(갱신 안 됨). 실행 안 함
- **PHASE7.md가 직접 밝힌 "실행한 것 / 안 한 것":** 테스트, 마이그레이션, 모든 화면 크롤링, 데스크톱 빌드(Linux)는 실행. Docker 이미지 빌드, Azure 배포 검사, Android·iOS·Windows·macOS 빌드는 **실행 못 함**(샌드박스 제한, CI에만 작성)
- **AI:** 기본 `PULSE_LLM_PROVIDER = "local"`(결정론적 내장 모델). 외부 LLM은 설정하면 사용. 실제 호출 기록 없음
- **연동:** 모든 외부 연동(은행 피드 Basiq·Finverse, MyInvois, Peppol, Stripe·Curlec 결제, ATO, HMRC, TaxJar, 인도 IRP, 푸시, WhatsApp·Twilio)이 **TEST 모드 기본**. 실제로 켜려면 자격 증명 + 규칙 승인 + `PULSE_GO_LIVE_AUTHORISED_BY`(Zubair 서면 승인)가 모두 필요하고, 하나도 켜지지 않음
- 배포·실제 고객: 0. 앱스토어 제출, 코드 서명 인증서도 없음
- **판정: 코드 일부 동작** (규모가 매우 크고 화면·매뉴얼·테스트가 갖춰졌지만, AI 기본 로컬, 모든 외부 연동 TEST 모드, 규칙 29개 미승인, 배포·고객 0)

#### 디자인 시각 자료
- **실제 화면 캡처 43장**(`docs/screens/`, 1440폭 PNG): 로그인, 고객사 선택, 온보딩, 대시보드(라이트·다크), 회계사무소 콘솔, 청구서, 견적, 은행 대사, 매입함, 모바일 촬영, 계정과목, 분개, 보고서·손익·연결, 세금 센터, 급여, 파이프라인, 고객 360, 검토 대기열, AI 도우미, 설정, 고객 포털, 가격 관리 4장, 연동 스위치, 규정 승인 목록, 앱 마켓, SSO, 근무표, 은행 피드, 자동이체, 영국 VAT, 미국 판매세
- 직접 본 2장: 흰 배경 + 연회색 사이드바, 파란 메인 버튼, AI 부분만 연보라(Assistant 버튼, "Needs your review" 띠, 확신도 칩), 금액은 큰 숫자. Concept 디자인 방향("one confident brand blue, a single AI accent")과 같음
- 로고: 없음. 앱 아이콘 PNG(웹 192·512, Android·iOS 아이콘·스플래시)만, 화면 왼쪽 위는 고객사 이니셜 칸("HC")
- 디자인 문서: `docs/DESIGN_SYSTEM.md`, `docs/SCREENS.md`, Concept 8장(Inter 글꼴, 8pt 그리드, 다크 모드, WCAG 2.2 AA). Figma 링크 없음
- 사이트 비주얼 참고로 쓸 만함(실제 코드 화면). 단 캡처 속 회사·금액은 데모 데이터

#### 근거 없거나 문서끼리 안 맞는 부분
- **"계획 없음"이었던 것이 Phase 7에서 만들어짐:** Concept은 설치형("multi-tenant SaaS website라서 제공 안 함"), 영국·미국·인도 세금("AU/MY 밖")을 Not planned로 적었는데 Phase 7 코드와 매뉴얼 v1.7에는 설치형 서버판·데스크톱판과 세 나라 세금 모듈이 있음
- **완성도 숫자 세 가지:** Concept "No interface has been built" → 매뉴얼 v1.0 "98 + 14 partly" → Phase 7 "102 + 10 TEST, 0 partial". 같은 날짜(12/08) 문서 묶음 안에서 상태가 계속 바뀜
- **테스트 숫자 갱신 안 됨:** 최종 코드 약 174 vs TESTING.md 126(1~6단계 기준)
- **가격 두 벌:** 문서 제안가(A$33~459)와 코드 데모 가격(원가 + 마크업, 약 A$37~232)이 다름. 코드 쪽은 기능 시연용이라 판매가로 보면 안 됨
- **이름:** 문서는 "Financial and Accounting CRM", 코드·매뉴얼은 "Pulse Ledger". 다른 CRM의 "~Pulse" 뒤붙임 방식과도 다름("Pulse" 앞붙임)
- "15개 경쟁사 중 아무도 4가지 규정을 모두 기본 지원하지 않음"은 마스터 문서의 매트릭스 판단(문서 스스로 "cells are indicative, re-verify before external publication")
- 코드 zip 이름에 `_refreshed`가 붙은 판과 안 붙은 판이 단계마다 있음. 차이는 확인 안 함(최종 합본 기준으로 정리)

#### 이름
- "Pulse Ledger"(코드·매뉴얼) vs "Financial and Accounting CRM"(문서 제목). 공개 이름 미정
- "Pulse"가 앞에 붙어 **우리 Pulse(AI 소셜미디어)의 회계판처럼 읽힘**. 다른 에디션(BuildPulse 등)보다 혼동이 큼

#### 브랜딩
- 로고 없음. 화면은 흰 배경 + 파랑 + AI 연보라, 글꼴 Inter

#### 업종
- 회계·재무: 허브 8개 산업 중 딱 맞는 곳 없음. 모든 업종의 사업자가 쓰는 업종 공통 제품
- 12/08 결정(새 산업 안 만듦)에 따르면 Sales and Marketing의 AI CRM 에디션. 다만 성격이 CRM보다 회계 소프트웨어라 **AI CRM 안에 두면 어색함** → 12/09 v4 메뉴 시안의 "Across industries" 줄(AI CRM, Reception 24/7)에 따로 두는 안이 더 맞음(제안)

#### 겹침
- **Pulse(우리 제품):** 이름 "Pulse Ledger", "Pulse CRM family". 기능 겹침은 적음(회계)
- **다른 CRM 에디션 12개:** 같은 틀(멀티테넌트, 에이전트 + 승인 대기열, 기능 스위치, 표준 에이전트 Lead Generation·Email·WhatsApp·Negotiation·Voice). 고객사 입장에서는 "업종 CRM + 회계"를 둘 다 사야 하는지 헷갈릴 수 있음(예: BuildPulse·Logistics CRM도 청구·Xero 연동을 가짐)
- **Crew OS:** Accounts(회계) 에이전트 역할과 겹침
- **HR Module:** 급여·근무표·수당 계산이 겹침(HR Module은 급여 계산 없음, 근무·휴가 중심)
- **Reception 24/7:** 음성·WhatsApp 에이전트 구조가 같음
- **Watchdog:** 송금 보류·승인·감사 개념이 겹침(여기는 자체 내장)

#### 사이트 배치안

- **제안:** 메뉴 "Across industries" 줄(또는 12/08 결정대로 Sales and Marketing의 AI CRM 에디션). 교차 노출 없음
##### Tool row
- name: Pulse Ledger (공개 이름 확정 전, 문서 제목은 Financial and Accounting CRM)
- short-name chip: Accounting
- summary: Cloud accounting with a built-in CRM for Australian and Malaysian businesses.
- desc: Pulse Ledger keeps the books, invoices, bank reconciliation, GST, SST and e-invoicing in one place, with the sales pipeline on the same customer record. AI suggests matches and categories with a reason, and people approve before anything is posted or paid.
- highlights
  - [Built for Australia and Malaysia, "GST and BAS, SST, MyInvois and Peppol in one product.", receipt]
  - [Books and clients together, "Pipeline, quotes, invoices and payments on the same contact.", users]
  - [AI that shows its working, "Every suggestion comes with a confidence score and a reason.", sparkles]

##### Tool page
- hero desc: Small businesses keep their books in one tool and their clients in another, and e-invoicing rules keep changing. Pulse Ledger brings accounting, compliance and a CRM together for Australia and Malaysia. AI prepares matches, drafts and reminders, and a person approves anything that is posted, paid or lodged.
- 섹션 4개
  1. Reconcile in minutes · "Proposed matches come with a confidence score and a one-line reason." · 시각: 은행 대사 화면(왼쪽 은행 내역, 오른쪽 제안, 확신도 칩)
  2. Compliance built in · "GST and BAS, SST, MyInvois and Peppol are prepared in the same place." · 시각: 세금 센터 기한 목록 + 준비도 막대
  3. One place for practices · "See every client's period, missing receipts and next deadline at once." · 시각: 회계사무소 콘솔 표
  4. Clients and books together · "Pipeline, conversations, quotes and invoices on one contact." · 시각: 고객 360 타임라인
- FAQ
  - Q: Does it lodge my BAS or e-invoices for me? A: It prepares the figures and the e-invoice, and a person reviews and submits. AI never lodges a return.
  - Q: Which countries is it for? A: It is designed for Australia and Malaysia.
  - Q: Where is my data kept? A: Australian businesses are hosted in Australia and Malaysian businesses in Malaysia.
  - Q: How can I try it? A: Request a demo and the Formee team will walk you through it.
- 쓰면 안 되는 주장: "all 112 features"·"100% coverage"(계획 범위), "native MyInvois / Peppol / STP"를 연결된 것처럼(전부 TEST 모드, 등록 0), "compliant"·"ATO / LHDN approved"(규칙 29개 미승인), 시나리오 절감률(Xero의 84~89% 등)을 실적처럼, 음성·WhatsApp 에이전트가 이미 응대하는 것처럼, 설치형·데스크톱·앱스토어 앱(제출 안 됨), 영국·미국·인도 세금 지원
- 필요 아이콘(lucide): receipt, landmark, users, sparkles, calculator, shield-check

#### CEO에게 확인할 것
- 공개 이름: "Pulse Ledger"로 갈지. 우리 Pulse와 혼동 문제
- 허브 위치: AI CRM 에디션(12/08 결정)인지, 회계 소프트웨어로 따로(Across industries)인지
- 가격: 문서 제안가 A$33 / 75 / 99 / 459(RM69 / 159 / 269 / 949) + Engage pack과 12/07 출시 임시가 US$49 / 99 / 199 중 무엇을 쓸지. 호주 달러·링깃 표기를 허브(US$ 중심)에 그대로 쓸지
- 범위: Concept의 "계획 없음"(설치형, 영국·미국·인도)이 Phase 7에서 만들어졌는데 판매 범위에 넣을지
- 규정 승인: 규칙 29개를 승인할 세무사·급여 전문가, ATO DSP·LHDN 중개자·Peppol 액세스 포인트 등록 계획과 일정
- 원본 폴더 위치: 대표님 공유 폴더 안 어디에 있는지(이번 정리는 대화에 올린 zip 기준)

#### 가장 큰 리스크
- 세금·급여·전자세금계산서는 틀리면 고객이 과태료를 무는 영역인데, 규칙 29개가 전부 미승인이고 국세청 제출·은행 연동·결제가 모두 시뮬레이터 위에서만 돌아감. 그런데 화면 43장·매뉴얼·"112 features built" 문구가 갖춰져 출시된 회계 소프트웨어처럼 보이고, Xero·MYOB·AutoCount와 정면 비교하는 자료까지 있어 과장 광고·책임 위험이 큼. 이름 "Pulse Ledger"는 우리 Pulse와 혼동됨


### 2-36. AgriCore CRM (Agriculture)

#### 읽은 파일
- 경로: 사용자가 12/09 대화에 올린 zip 2개(`docs.zip` 문서 6개, `code.zip` 코드 zip 6개). 대표님 공유 폴더 위치는 확인 안 함. 읽기만 함(실행, 설치, 빌드, 테스트 안 함)
- 문서 6개(9 Dec 2026, "Prepared for Zubair"): Benchmark and AI Features, Concept Design, System Architecture, Stakeholder Deck(첫 장 "Scoping only, no application code"), Administrator Manual(release 0.5.1), Pricing Benchmark
- 코드 zip: `Phase 1`, `2`, `3`, `4`, `5`, `5.1`(누적 스냅샷, 파일 100 → 134 → 164 → 180 → 203 → 218). 최종본 = `Phase 5.1`
- 정독: Concept 1~7장, Pricing Benchmark 추천안·가격표, Stakeholder Deck 앞부분, 최종 README 전체, `backend/app/core/config.py`(AI 설정), 테스트 수

#### 무엇인지
- **호주·말레이시아 농장과 농업 기업용 AI CRM 겸 운영 플랫폼.** 농장 기록(구획, 작물, 가축, 장비), 규정(농약 살포 기록, 인증), 영업·계약·정산, 재무를 한 시스템에 묶음. Concept 표현: "joins what the market splits across three or four tools"
- 이름이 "~Pulse"가 아닌 **AgriCore**. 다른 CRM과 같은 멀티테넌트 + 기능 스위치 + 에이전트 구조
- 용어: WHP/ESI = 가축 약 투여 후 출하 금지 기간, NLIS/eNVD = 호주 가축 이력·이동 신고, MSPO = 말레이시아 팜유 인증, EUDR = EU 산림 파괴 방지 규정(팜유 수출에 필요), NDVI = 위성 식생 지수

#### 누구를 위한 것인지
- 호주 목축·곡물 농장, 말레이시아 팜유 농장·소농 협동조합·수집상(aggregator), 농업 기업. 가입 때 업종 프리셋(AU grazier, AU broadacre, MY estate, MY aggregator, Agribusiness)
- 언어: 영어, 말레이어, 중국어(화면 문구 약 1,860개 번역). 실제 고객·파일럿: 없음(가격 문서가 호주 농장 10~15곳, 말레이시아 농장·협동조합 10곳 검증을 제안)

#### 핵심 특징
- AI 에이전트 10개, 각각 끄기 가능: 리드 생성, 이메일, WhatsApp, 협상, 음성, 작물 자문, 시세 정보, 규정 점검, IoT·센서 감시, 문서 처리
- 자율 수준 0~4(제안 → 초안 → 승인 후 실행 → 한도 안 실행), 에이전트 승인함, 감사 기록, 그림자 모드, 에이전트별 월 비용 상한
- 기능 스위치 94개(Concept 93 + Phase 4 `livestock.nlis`). 끄면 메뉴·API·자동화·에이전트에서 모두 사라짐
- 현장 우선: 오프라인 현장 앱(PWA), 음성으로 기록 초안("Sprayed Block 7 with Roundup at 1.5 litres a hectare…")
- 한 번 기록: 살포 기록 하나가 재고·규정·원가·이력 추적에 함께 반영

#### 주요 기능
- 모듈 20개(Concept). 코드 단계: 1 핵심·멀티테넌시·에이전트 3개(이메일, 문서, 규정) → 2 가축, 장비, 직원·근무표, 재고, IoT, 시세, WhatsApp, 오프라인 앱 → 3 견적·주문·계약, 계량 전표, 재무(청구서, MyInvois), 소농 등록·수매, 바이어·재배자 포털, 음성, 리드·협상 에이전트(10개 모두 동작) → 4 인증(LPA, Freshcare, GLOBALG.A.P., MSPO), 이력 추적·리콜, EUDR 실사 자료, 방역(QR 출입 기록), NLIS·eNVD, 텔레매틱스, 위성 NDVI, 변량 시비 구역, 용수(호주) → 5 수확량 예측, 컴퓨터 비전(병해충, 팜 열매 등급, Enterprise), 탄소·ESG, 질소 권장, 파트너 API·마켓, 고객 관리 키, SMS, 전체 번역

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (문서 제안가: 조직당 Standard A$89 / Pro A$299 / Enterprise A$1,190~ 월)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 출처: `AgriCore CRM Pricing Benchmark.docx` 4장

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **AgriCore CRM** | Standard | A$89 | 약 A$74 | A$890 | 2 months free | 사용자 3명. 말레이시아 RM149 / 연 RM1,490 |
| | Pro | A$299 | 약 A$249 | A$2,990 | | 사용자 10명, "the plan to sell". RM549 / 연 RM5,490 |
| | Enterprise | A$1,190부터 | 약 A$992부터 | A$11,900부터 | | 사용자 25명. RM2,490부터 / 연 RM24,900부터 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음 (`AgriCore CRM Pricing Benchmark.docx`, December 2026). 조직당 구독 + 정해진 사용자 수(1인당·두당·헥타르당 아님), 연간 결제 2개월 무료, 추가 사용자 월 Standard A$15 / RM25, Pro A$25 / RM39, Enterprise A$29 / RM49. 부가 기능은 4장. 문서 스스로 "Validate with buyers … before publishing"
- **코드에는 판매 가격 없음**(직접 검색)
- **12/07 출시 임시가(US$49 / 99 / 199)와 비교:** 통화·플랜 수가 다르고 Pro·Enterprise가 훨씬 높음
- 참고가(판매 가격 아님): AgriWebb 연 A$1,030~1,854, Agworld 연 A$1,495~3,995, Figured 월 A$90, Croptracker 약 A$4,700 등. "Pro는 Agworld + Figured 조합보다 약 40% 저렴"(모델 계산)
- 숫자 소구점(문서 주장): 플랫폼 20개 비교, 기능 61개 중 38개는 시장에 AI가 없음, 에이전트 10개, 스위치 93개

#### 규정/컴플라이언스 주장
- 언급: 호주 GST, NLIS/eNVD, LPA, Freshcare, GLOBALG.A.P., 용수 허가 / 말레이시아 SST, MyInvois, MSPO, 개인정보 / EU EUDR
- 인증 체크리스트는 "summaries in our own words"(공식 기준서 원문 아님). 인증 취득 주장 없음
- 데이터 위치: 호주·말레이시아 각 리전(문서). 단 고객 관리 키는 **AWS KMS** 예시라 다른 CRM(Azure)과 클라우드가 섞여 있음
- MyInvois는 sandbox, pre-production, production 모드가 코드에 있음. 실제 제출 기록 없음

#### 코드 실제 상태
- 스택: Python FastAPI 백엔드 + PostgreSQL(PostGIS, RLS) + Redis, 프론트엔드(TypeScript, 번역 파일 포함), Docker Compose
- **테스트(직접 셈): 백엔드 테스트 함수 136개 = README "136 backend tests"와 일치.** 프론트 테스트·빌드는 README 주장만. 실행 안 함
- **AI:** 기본 `llm_default_provider = "mock"`. Anthropic·OpenAI·호환 엔드포인트 설정 가능. 실제 호출 기록 없음
- 연동: WhatsApp(Meta), Twilio 음성·SMS, ABN Lookup("GUID 설정 전에는 sample data로 표시"), Copernicus 위성, 텔레매틱스, MyInvois. 실연결 기록 없음
- 배포·실제 고객: 0. 화면 캡처·목업 없음
- **판정: 코드 일부 동작** (기능 범위가 넓고 테스트 수가 정확하지만, AI 기본 mock, 외부 연동 실연결 0, 배포·고객 0)

#### 디자인 시각 자료
- **목업, 화면 캡처, 로고: 없음**(zip 안 png·jpg 0개). Concept에 와이어프레임 설명(홈 대시보드, 모바일 살포 기록, 고객 360, 에이전트 승인함, 기능 설정)만 글로 있음
- 디자인 방향: "clean, Western SaaS", 한 가지 강조색, 여백 넉넉, 장식 없음. 프론트엔드 코드는 실행하면 볼 수 있음

#### 근거 없거나 문서끼리 안 맞는 부분
- Stakeholder Deck "Scoping only, no application code" vs 같은 묶음의 코드 Phase 5.1("every one of the 94 toggles now has a working feature behind it")
- 스위치 수: 문서 93개 vs 코드 94개(Phase 4에서 1개 추가, README가 설명)
- 경쟁사 가격 일부는 "historical or not vendor-sourced"라고 문서 스스로 표시
- 클라우드: 다른 CRM 문서는 Azure 리전 중심인데 AgriCore 코드 예시는 AWS KMS

#### 업종
- 농업: 허브 8개 산업 중 맞는 곳 없음 → 12/08 결정대로 **Sales and Marketing의 AI CRM 에디션**, 교차 노출 없음

#### 겹침
- 다른 CRM 에디션과 같은 뼈대(에이전트 이름 Lead Generation·Email·WhatsApp·Negotiation·Voice)
- Financial and Accounting CRM(2-35): 청구서·MyInvois·재무가 겹침
- HR Module: 직원·근무표·시간표가 일부 겹침
- Pulse: 이름 충돌 없음(AgriCore)

#### 사이트 배치안
- **12/08 결정:** Sales and Marketing의 AI CRM 에디션
##### Tool row
- name: AgriCore CRM
- short-name chip: Agriculture
- summary: Farm records, compliance and sales in one system for farms and agribusinesses.
- desc: AgriCore brings paddocks, crops, livestock, spray records, contracts and invoices together, with AI that drafts records and advice while your team decides what is saved or sent.
- highlights
  - [Record once, "A spray record updates stock, compliance and traceability together.", sprout]
  - [Works in the field, "Record with no signal and sync when you are back in range.", smartphone]
  - [Ready for audits, "Certification checklists fill from the records you already keep.", clipboard-check]
- 쓰면 안 되는 주장: "38 of 61 features have no AI anywhere"(문서 판단), 인증·EUDR "준수"·"승인", 수확량·탄소 숫자를 실측처럼, "40% cheaper"(모델 계산), 위성·텔레매틱스·NLIS가 연결된 것처럼

#### CEO에게 확인할 것
- 이름 "AgriCore" 확정 여부, AI CRM 에디션으로 둘지
- 가격: 문서 제안가(A$89 / 299 / 1,190~, RM149 / 549 / 2,490~)와 출시 임시가 중 무엇을 쓸지
- 클라우드: AWS 사용 여부(다른 제품은 Azure), 원본 폴더 위치

#### 가장 큰 리스크
- 인증(LPA, MSPO, EUDR)과 출하 금지 기간처럼 틀리면 출하·수출이 막히는 기능이 많은데, 체크리스트는 자체 요약이고 외부 연동·실제 농장 검증이 0. 기능 범위가 매우 넓어(위성, 비전, 탄소까지) 완성 제품처럼 보이기 쉬움

### 2-37. AutoPulse (Automotive)

#### 읽은 파일
- 경로: 사용자가 12/09 대화에 올린 zip 2개(`docs.zip` 문서 8개, `code.zip` 코드 zip 8개). 대표님 공유 폴더 위치는 확인 안 함. 읽기만 함
- 문서 8개(December 2026): Automotive CRM - Benchmark, Feature Specification, AI Agents Recommendation, AutoPulse System Architecture, Stakeholder Deck, Administrative Manual, User Guide, Data Entry Guide
- 코드 zip: `Phase0_Foundation` ~ `Phase6_Hardening_and_Docs`(단계별) + **`AutoPulse_v1.0_Complete.zip`(최종, 파일 202개)**
- 정독: Stakeholder Deck, 가격·연동 관련 문장(전 문서 검색), 최종 README, 테스트 수

#### 무엇인지
- **말레이시아·동남아 자동차 딜러와 정비소용 AI CRM.** 영업(리드, 시승, 계약), 재고(신차·중고·재조립·위탁), 할부 서류, 정비·부품, 마케팅, 분석을 한 고객 기록에. Deck 표현: "one platform for sales, service, parts and finance, with 18 AI agents built in"
- "Pulse CRM family" 소속, 이름도 **AutoPulse**("~Pulse" 계열)
- 용어: JPJ = 말레이시아 도로교통국(명의 이전), Puspakom = 차량 검사, 할부(hire-purchase) = 은행 자동차 대출

#### 누구를 위한 것인지
- 말레이시아 딜러, 딜러 그룹, 수입사, 독립 정비소(데모: Enterprise 딜러 그룹 + Starter 정비소). 이후 동남아(LINE, Zalo 채널 포함)
- 실제 고객·파일럿: 없음

#### 핵심 특징
- AI 에이전트 18개(핵심 A1~A13 + 현지 보완 X1~X5), 자율 수준(L1 먼저 승인 ~ L2 한도 안 실행), 승인 매트릭스(할인, 보상 판매가, 환불, 가격 변경을 금액·지점별로)
- WhatsApp 우선 응대(WhatsApp, SMS, 이메일, Facebook, Instagram, LINE, Zalo)
- 말레이시아 서류: 여러 은행 할부 서류 묶음, JPJ 명의 이전, Puspakom, MyInvois, SST, PDPA 2024(DPO, 유출 통지, 데이터 이동)
- 멀티테넌트 화이트라벨(딜러 그룹, 수입사, 리셀러). Deck 주장: 벤치마크 15개 중 이를 기본 제공하는 곳 0

#### 주요 기능
- 기능 110개, 모듈 15개(Feature Specification). 코드 단계: 0 기반 → 1 영업·고객 → 2 재고·계약·금융 → 3 정비·부품 → 4 마케팅·분석·워크플로 → 5 플랫폼·포털·위젯 → 6 보안 강화·문서
- 예: 에이전트 A7 Merchandising & Pricing(다국어 매물 글, 사진 점검, 범위 안 가격 변경, 30/60/90일 재고 알림), X5 데이터 이전(엑셀을 시험 가져오기 후 승인)

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (금액 없음. Deck에 과금 구조만: Starter·Growth·Enterprise 공개 요금제, 기본료 + 사용자당 + 지점당, AI 크레딧·메시지 포함 + 초과 요금, 리셀러 가격표)
- **사이트 표기:** 피그마에 없음, 폴더 가격도 없음 → 12/07 메일 CRM 출시 임시가($49 / $99 / $199, 연간 20%)를 임시로 쓰거나 문의형. 대표님 확인 필요

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **AutoPulse** | Starter | $49 | $39 | $468 | Save 20% | 폴더 가격 없음, 12/07 메일 출시가 임시 |
| | Growth | $99 | $79 | $948 | | |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 폴더 요금제 이름은 Starter·Growth·Enterprise(Scale 없음) |

#### 소구점 · 숫자 · 가격
- 폴더 안 가격 정보: 없음(위). 문서 속 US$7, US$150, US$399 등은 **경쟁사 가격**(판매 가격 아님). Deck: 10석 딜러가 Dynamics 365·Salesforce에 연 US$7.8k~87k
- 숫자 소구점(문서 주장): CRM 15개 × 기능 34개 비교, 기능 110개 "all built in version 1.0", 에이전트 18개, 화이트라벨 제공 경쟁사 0

#### 규정/컴플라이언스 주장
- 언급: PDPA 2024, MyInvois, SST, JPJ, Puspakom, 할부 서류. 개인정보는 IC 번호 테넌트별 키 암호화·마스킹, TOTP 2단계, OIDC SSO, 감사 기록
- 모든 외부 연동이 sandbox 기본(`AP_WHATSAPP_MODE`, `AP_MYINVOIS_MODE`, `AP_PAYMENT_GATEWAY_MODE` 등), JPJ·Puspakom·차량 이력은 "Sandbox adapters". 인증 취득 주장 없음

#### 코드 실제 상태
- 스택: Python 3.12 FastAPI, async SQLAlchemy, PostgreSQL 16(RLS), Redis·Arq 작업, Alembic, 프론트엔드(Vitest), Azure Bicep(`malaysiawest`)
- **테스트:** README 백엔드 91 + 프론트 42. 직접 센 수 백엔드 함수 96, 프론트 `it/test(` 약 45로 **README보다 조금 많음**(문서가 최신 수로 갱신 안 된 것으로 보임). 실행 안 함
- **AI:** Azure OpenAI 또는 결정론적 로컬 제공자, 설정 안 하면 로컬. 실제 호출 기록 없음
- **배포:** README가 "Bicep templates … have not been compiled in this build environment"라고 직접 밝힘. 배포·고객 0
- 연동(WhatsApp, SMS, 결제 FPX·DuitNow, MyInvois, 은행 할부 포털, 보험사, JPJ, Puspakom, Carlist·Mudah·Carsome 매물 게시): 전부 sandbox
- **판정: 코드 일부 동작**

#### 디자인 시각 자료
- **목업, 화면 캡처, 로고: 없음**(zip 안 png·jpg 0개). 사용자 가이드·데이터 입력 가이드에 화면 설명은 글로만. 프론트엔드 코드는 실행하면 볼 수 있음

#### 근거 없거나 문서끼리 안 맞는 부분
- "110 features, all built in version 1.0" vs 모든 연동 sandbox, Bicep 미컴파일, 고객 0
- 테스트 수 README(91 / 42)와 직접 센 수(96 / 약 45)가 조금 다름
- 요금제 이름(Starter·Growth·Enterprise)은 있지만 금액 없음

#### 업종
- 자동차 딜러·정비: 허브 8개 산업 중 맞는 곳 없음 → 12/08 결정대로 **Sales and Marketing의 AI CRM 에디션**, 교차 노출 없음

#### 겹침
- **Pulse(우리 제품):** "AutoPulse", "Pulse CRM family" 이름 겹침
- 다른 CRM 에디션과 같은 뼈대. MarketPulse와 마케팅·캠페인, Financial and Accounting CRM과 청구서·MyInvois가 겹침
- Reception 24/7: WhatsApp·전화 응대가 겹침

#### 사이트 배치안
- **12/08 결정:** Sales and Marketing의 AI CRM 에디션
##### Tool row
- name: AutoPulse
- short-name chip: Automotive
- summary: One CRM for car sales, service and parts, with WhatsApp built in.
- desc: AutoPulse keeps leads, test drives, stock, finance paperwork and workshop bookings on one customer record. AI drafts replies, listings and follow-ups, and managers approve discounts, prices and anything outside the limits they set.
- highlights
  - [Sales to service, "Every enquiry, deal and service visit on one customer record.", car]
  - [WhatsApp first, "Reply where your customers already message you.", message-circle]
  - [Approvals you set, "Discounts, trade-in values and price changes follow your approval rules.", shield-check]
- 쓰면 안 되는 주장: "all 110 features built"을 출시 상태처럼, JPJ·Puspakom·은행 할부·MyInvois·매물 사이트가 연결된 것처럼, "no competitor offers white-label"(문서 판단), PDPA "준수"

#### CEO에게 확인할 것
- 가격: 금액이 없음. 출시 임시가를 쓸지, 기본료 + 사용자 + 지점 구조로 따로 정할지
- 시장: 말레이시아 먼저 확정인지(허브는 호주 중심 제품이 많음), 이름 AutoPulse 확정, 원본 폴더 위치

#### 가장 큰 리스크
- 할부 서류·명의 이전·전자세금계산서처럼 거래 성사에 직결되는 연동이 모두 sandbox인데 문서가 "all built in version 1.0"이라고 써 출시품처럼 보임. 가격이 없어 허브 표기 기준이 없고, 이름이 우리 Pulse와 겹침

### 2-38. Tessera IT CRM (Information Technology)

#### 읽은 파일
- 경로: 사용자가 12/10 대화에 올린 zip 3개(`docs.zip` 문서 5개, `code.zip` 코드 zip 6개, `Archive.zip` 문서 3개). 대표님 공유 폴더 위치는 확인 안 함. 읽기만 함(실행, 설치, 빌드, 테스트 안 함)
- `docs.zip`(모두 9 Dec 2026, "Prepared for Zubair"): IT CRM Benchmark(20 Platforms + Multi-tenant Toggles + 8 AI Agents, 첫 줄 "Research and design document only: no code has been written"), Concept Design, Stakeholder Deck(14장), System Architecture, Front-end Design Concept(zip, 클릭 가능한 HTML 목업 + PNG 18장)
- `Archive.zip`: Administration Manual(Tessera 1.0, phases 1-6), Price Benchmark Summary(docx), Price Benchmark(xlsx). 이름은 Archive지만 파일 작성 시각은 docs.zip 문서보다 약 2시간 뒤
- 코드 zip: `Phase 1` ~ `Phase 5`(누적, 파일 60 → 75 → 85 → 94 → 103) + **`Final Build (Phases 1-6)`(최종, 파일 136개)**
- 정독: Concept 전체(요금제·에이전트 카드·로드맵·리스크), Stakeholder Deck 전체, Price Benchmark Summary 전체, Administration Manual 앞부분과 AI 설정, 최종 README 전체, Front-end Design Concept README, 테스트 수, AI 설정 코드

#### 무엇인지
- **MSP(IT 관리 서비스 회사)와 IT 서비스 회사용 CRM + PSA + AI 에이전트 8개.** 영업(파이프라인, 견적), 서비스 데스크(티켓, SLA), 업무 수행(프로젝트, 시간 기록, 배차), 청구(정기 청구, Xero·QuickBooks 연동), 자산을 한 고객 기록에 묶음. Deck 표현: "One platform to sell, deliver and bill IT services"
- **이름 "Tessera"는 working name**(모든 문서에 표기). 다른 CRM과 같은 멀티테넌트 + 기능 스위치 + 에이전트 구조
- Concept: 대표님의 **CloseBird 플랫폼**(release 1.0, December 2026)의 멀티테넌시, 규정 엔진, 승인함, 이메일·WhatsApp·음성 채널, 협상 엔진, MCP 서버를 재사용한다고 가정. CloseBird는 12/10에 2-42로 추가(나열한 기능이 코드에 실제로 있음, 단 sandbox)
- 용어: MSP = 고객사 IT를 월정액으로 관리하는 회사, PSA = 티켓·시간·계약·청구를 관리하는 MSP 업무 소프트웨어, RMM = 원격 장비 관리 도구(직접 만들지 않고 연동), SLA = 응답·해결 시간 약속

#### 누구를 위한 것인지
- 1순위 MSP(기술자 10~100명), 2순위 IT 서비스 회사·SI, 3순위 SaaS·IT 영업팀(같은 제품에서 PSA 기능을 끄고 사용)
- 출시 시장 가정: 영어권 아시아·태평양 먼저(말레이시아, 싱가포르, 호주), 이후 영국·EU·미국. 가격은 USD + 현지 통화 청구
- 페르소나 예: 쿠알라룸푸르 기술자 25명 MSP 대표 Maya, 서비스 데스크 리드, 영업, 재무, 테넌트 관리자, 리셀러 파트너
- 실제 고객·파일럿: 없음(Deck "Next 30 days: recruit 10-15 design-partner MSPs")

#### 핵심 특징
- AI 에이전트 8개: 리드 생성, 이메일, WhatsApp, 협상, 음성(이상 "Zubair's agent"), 일정, 문서·계약, 보고(이상 "Zee's agent"). 모두 기본 꺼짐
- 외부로 나가는 모든 것(이메일, 메시지, 통화 목록, 역제안, 문서)은 승인함에서 사람이 승인. `ai.require_approval`은 잠금(끌 수 없음). 예외는 관리자가 만드는 좁은 자동 발송 규칙(하루 한도, 최대 90일). 통화·역제안·문서는 예외 불가
- 기능 스위치 76개, 모듈 14개. 요금제는 "기본값"일 뿐이고 테넌트·파트너별로 켜고 끔. 끄면 데이터는 지우지 않고 숨김, 모든 변경은 사유와 함께 감사 기록
- 파트너(리셀러) 층: 파트너 콘솔, 고객 테넌트 지원 모드(배너 + 감사 기록), 화이트라벨 브랜딩
- AI 크레딧: 에이전트별 월 상한에 닿으면 추가 요금 대신 멈춤

#### 주요 기능
- 모듈 14개: 핵심 CRM, 영업 파이프라인, 커뮤니케이션, 견적·계약, 서비스 데스크, 업무 수행(PSA), 청구, 자산, 자동화·연동, 보고, 마케팅, AI 에이전트, 플랫폼·보안, 멀티테넌시
- 코드 단계(README, 6단계 모두 "Done"): 1 테넌시·권한·기능 스위치·감사 → 2 CRM·영업·커뮤니케이션 → 3 서비스 데스크·업무 수행 → 4 견적·계약·청구·자산 → 5 AI 에이전트 → 6 보고·자동화·마케팅·SSO·SCIM·MCP 서버·웹 앱
- 웹 앱(`/app`, 빌드 없는 HTML·CSS·JS): 로그인·테넌트 전환, 홈, 승인함, 파이프라인, Account 360, 티켓·SLA, 견적, 에이전트 허브, 기능 스위치, KPI 보고, 설정. 760px 아래는 모바일 화면

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (문서 제안가 2벌이 서로 다름: Concept·Deck $15 / 39 / 69 / 109~ vs Price Benchmark $19 / 49 / 89 / 139~, 사용자당 월, 연간 결제)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 가격 전용 문서이고 더 늦게 작성된 `Tessera IT CRM - Price Benchmark Summary.docx` 3장을 씀. Concept·Deck 가격과 다르므로 대표님 확인 필요

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Tessera IT CRM** | Starter | $23 | $19 | $228 | Save about 17% | 사용자당, 최소 3명. AI 어시스턴트 꺼짐 |
| | Growth | $59 | $49 | $588 | | 최소 3명. 에이전트 4개, 사용자당 월 300 크레딧 |
| | Scale | $107 | $89 | $1,068 | | 최소 5명. 에이전트 8개, 600 크레딧 |
| | Enterprise | $167부터 | $139부터 | $1,668부터 | | 최소 25명. 에이전트 8개, 1,000 크레딧 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음, 단 두 벌
  - `Concept Design.docx` 6.1장·`Stakeholder Deck.pptx` 11장: 사용자당 월(연간) Starter $15 / Growth $39 / Scale $69 / Enterprise $109부터, 월 결제 $19 / 49 / 85. 포함 크레딧 테넌트당 월 Growth 2,000, Scale 8,000, Enterprise 25,000. 추가 크레딧 1,000당 $10
  - `Price Benchmark Summary.docx`·`Price Benchmark.xlsx`(Archive.zip): 사용자당 월(연간) $19 / 49 / 89 / 139부터, 월 결제 $23 / 59 / 107 / 167. 크레딧은 사용자당 월 300 / 600 / 1,000, 1크레딧 $0.01, 팩 5,000개 $50 ~ 500,000개 $2,750. 파트너 할인 50~199석 15%, 200~499석 25%, 500석 이상 30%
  - 두 문서 모두 "proposed"이고 "validate with 10-15 design partners"라고 씀
- **코드에는 판매 가격 없음**(요금제 이름 Starter·Growth·Scale·Enterprise만, 직접 검색)
- **12/07 출시 임시가(US$49 / 99 / 199)와 비교:** 단위가 사용자당이고 요금제가 4개라 다름. Growth $49는 우연히 같음
- 참고가(판매 가격 아님): Kaseya 365 Ops 약 $129, Syncro $129~179(기술자당), HubSpot Sales Hub Pro $90, Pipedrive Growth $39, HaloPSA 약 $89~109
- 숫자 소구점(문서 주장): 플랫폼 20개 비교, 기능 32개 매트릭스, 스위치 76개, 에이전트 8개, "기술자 10명 MSP 기준 Scale 연 $10,680, 비교 조합 중간값보다 약 $4,700 저렴"(모델 계산)

#### 규정/컴플라이언스 주장
- 언급: 말레이시아·싱가포르 PDPA, 호주 Privacy Act, Spam Act, GDPR, WhatsApp 정책, 통화 녹음 동의. 규칙 묶음은 "[LEGAL REVIEW]" 표시(법률 검토 전)
- 보증: "SOC 2 Type II readiness from release 1.1; ISO 27001 later". 인증 취득 주장 없음
- 데이터 위치: 싱가포르 리전 먼저, 시드니·EU 다음("a major provider", 클라우드 이름 없음). 테넌트 격리는 PostgreSQL 강제 RLS

#### 코드 실제 상태
- 스택: Python 3.12 FastAPI + PostgreSQL 16(강제 RLS, DB 역할 3개) + Redis·워커, 웹 앱은 빌드 없는 HTML·JS, Docker Compose. Python 코드 약 13,000줄
- **테스트(직접 셈): 테스트 함수 73개**(파일 6개, parametrize 없음). README·매뉴얼에 테스트 수 주장 없음. 실행 안 함(테스트에 PostgreSQL 슈퍼유저 필요)
- **AI:** 기본 `TX_LLM_PROVIDER = "sandbox"`(오프라인 고정 응답). Anthropic·OpenAI 선택 가능. 실제 호출 기록 없음
- **연동:** `TX_SANDBOX=true` 기본, 이메일·WhatsApp·음성·AI·회계 연동 모두 시뮬레이션. 실연결 기록 없음
- 화면: `docs/screens`에 실제 웹 앱 캡처 10장(데모 테넌트 Northwind Managed IT, 데이터 적음)
- 배포·실제 고객: 0
- **판정: 코드 일부 동작** (6단계 모두 "Done"이고 범위가 넓지만, AI·연동 모두 sandbox, 배포·고객 0)

#### 디자인 시각 자료
- **Front-end Design Concept:** 클릭 가능한 HTML 목업 17화면 + 스타일 가이드, PNG 18장(2160×1350). 흰 배경 + 청록 강조색, AI 부분 보라, 라이트·다크. 데모 테넌트 Northwind Managed IT(청록), Kestrel Cloud(남색), Harbour Systems(호박색)
- **실제 웹 앱 캡처 10장**(코드 `docs/screens`, 1440×900, 모바일 1장). 목업보다 데이터가 적음
- Administration Manual 안 그림 6장. 로고 파일 없음

#### 근거 없거나 문서끼리 안 맞는 부분
- **가격 두 벌:** Concept·Deck $15 / 39 / 69 / 109 vs Price Benchmark $19 / 49 / 89 / 139. 크레딧도 테넌트당(2,000 / 8,000 / 25,000) vs 사용자당(300 / 600 / 1,000), 추가 크레딧 1,000당 $10 vs 1크레딧 $0.01(팩 할인)
- Benchmark "no code has been written", Deck "MVP in seven months"(6~8명 기준) vs 같은 묶음의 코드 Final Build(6단계 모두 "Done")
- Concept "MVP는 에이전트 4개" vs 코드는 8개 모두 구현
- "Zee's agent": 이 묶음에는 Zee 설명 없음. 다른 폴더(2-16 Iceman, 2-18 Kinetic)에서는 Zubair 대신 Claude 채팅을 운영한 사람으로 나옴. 에이전트 3개(일정, 문서·계약, 보고)를 Zee가 요청한 것으로 보임
- CloseBird 재사용 가정: 코드에는 CloseBird가 주석 1곳(`app/agents/voice.py`)에만 나옴. 가져온 코드인지는 확인할 수 없음(재사용 여부는 문서 주장)

#### 업종
- IT 서비스: 허브 8개 산업 중 맞는 곳 없음 → 12/08 결정대로 **Sales and Marketing의 AI CRM 에디션**, 교차 노출 없음

#### 겹침
- 다른 CRM 에디션과 같은 뼈대(에이전트 이름 Lead Generation·Email·WhatsApp·Negotiation·Voice)
- BlueGen: 리드 찾기·승인 후 발송이 겹침
- Reception 24/7: 음성·WhatsApp 응대, 예약이 겹침
- Financial and Accounting CRM(2-35): 청구서·Xero 연동이 겹침
- MarketPulse: 이메일 캠페인·랜딩 페이지가 겹침
- Pulse: 이름 충돌 없음(Tessera)

#### 사이트 배치안
- **12/08 결정:** Sales and Marketing의 AI CRM 에디션
##### Tool row
- name: Tessera IT CRM (공개 이름 확정 전, working name)
- short-name chip: IT services
- summary: Sell, deliver and bill IT services from one system, built for MSPs.
- desc: Tessera keeps deals, tickets, SLAs, time, contracts and invoices on one client record. AI agents draft outreach, replies, proposals and reports, and a person approves anything that leaves the company.
- highlights
  - [Lead to invoice, "A won deal becomes the agreement, the tickets and the recurring bill.", workflow]
  - [Approval first, "Every email, message and document an agent drafts waits for a person.", shield-check]
  - [Switch features per client, "Turn modules on or off for each tenant without losing data.", toggle-right]
- 쓰면 안 되는 주장: "no platform combines all four"(문서 판단), "$4,700 cheaper"(모델 계산), SOC 2·ISO 27001, PDPA·Spam Act "준수", CloseBird 기반이라 검증된 것처럼, Xero·QuickBooks·RMM·WhatsApp이 연결된 것처럼

#### CEO에게 확인할 것
- 가격: Concept·Deck($15 / 39 / 69 / 109)와 Price Benchmark($19 / 49 / 89 / 139) 중 무엇이 최신인지
- 이름: "Tessera"는 working name. 공개 이름
- CloseBird가 무엇인지(허브에 올릴 제품인지, 내부 플랫폼인지), Zee의 에이전트 3개가 확정 범위인지
- 출시 시장(말레이시아·싱가포르·호주 먼저), 원본 폴더 위치

#### 가장 큰 리스크
- CRM + PSA + 청구 + 에이전트 8개로 범위가 매우 넓고, 목업이 완성 제품처럼 보이는데 AI·연동이 모두 sandbox이고 고객 0. 가격 문서가 두 벌이라 허브 가격 기준이 흔들림

### 2-39. LegalCRM (Legal)

#### 읽은 파일
- 경로: 사용자가 12/10 대화에 올린 `legal.zip`(폴더 `docs/` 문서 4개, `code/` 코드 zip 4개, 빈 `logos/` 폴더). 대표님 공유 폴더 위치는 확인 안 함. 읽기만 함(실행, 설치, 빌드, 테스트 안 함)
- `docs/`(모두 "Version 1.0 | 9 December 2026", "Prepared for: Zubair, Director, SCEI / Formee Holdings", 문서 속성 작성 9 Dec 2026): LegalCRM Benchmarking(법률 CRM 15개 비교), Concept Design, System Architecture, Stakeholder Deck(13장, "December 2026")
- 코드 zip: `legalcrm-phase1` ~ `phase3`(누적, 파일 34 → 50 → 64, 폴더 항목 포함 시 42 → 60 → 77) + **`legalcrm-v1.0-final.zip`(최종, 파일 74개, 폴더 항목 포함 88)**
- 정독: Concept 전체(모듈 24개, 에이전트 12개, 여정, 권한, 규정, 릴리스 계획), Stakeholder Deck 전체, Benchmarking 요약·매트릭스·갭 분석, Architecture 전체, 최종 README·`docs/AGENT_PLAN.md`, `app/config.py`, `app/ai/gateway.py`, `app/integrations/__init__.py`, `app/features.py`, 테스트 수

#### 무엇인지
- **말레이시아 법률사무소용 AI CRM + 업무 관리(practice management) + AI 에이전트 12개.** 의뢰 접수·이해충돌 확인, 사건(matter), 문서, 시간 기록, 청구, 의뢰인 예치금 계정(clients' account), 법원 기일 달력, 고객 포털, PDPA를 한 시스템에. Deck 표현: "One platform to win, run and bill legal work"
- 이름은 **LegalCRM**(코드·문서 모두 같은 이름, 일반명사형). "~Pulse" 아님. 다른 CRM과 같은 멀티테넌트 + 기능 스위치 + 에이전트 구조
- 용어: matter = 사건·수임 건, clients' account = 의뢰인 예치금(신탁) 계정, 이해충돌 확인(conflict check) = 상대방·관련인과 기존 의뢰인이 겹치는지 확인, SST = 말레이시아 서비스세, LEDES = 법률 청구서 표준 형식

#### 누구를 위한 것인지
- 말레이시아 법률사무소(문서 일부는 "Malaysian and ASEAN law firms"). Benchmarking 순위 기준은 "Malaysian multi-practice firm group"
- 페르소나: 대표 파트너 Puan Aisyah, 소송 시니어 어소시에이트 Mr Tan, 법률 사무원 Encik Hafiz, 회계 Ms Lim, 의뢰인(포털), 그룹 IT·Formee 관리자
- 언어: 영어, 말레이어, 중국어(간체). 통화 MYR, SST, 시간대 쿠알라룸푸르
- 실제 고객·파일럿: 없음(Deck 마지막 장 "Confirm the pilot firm")

#### 핵심 특징
- AI 에이전트 12개, 각각 스위치: 문서 검토, 법률 리서치, 초안 작성, 기일·규정, 의뢰 접수, 청구, 지식 베이스, 리드 생성, 이메일, WhatsApp, 협상, 음성
- 사람 승인 원칙: 에이전트는 제안만 하고 의뢰인에게 가는 메시지, 청구서, 돈 이동은 항상 사람이 승인. 낮은 위험의 내부 작업(작업 생성 등)만 사무소별 자동 승인 가능. "Agents never give legal advice directly to a client without a lawyer's approval"
- "Cite or stay silent": AI 답변마다 근거 기록을 표시하고, 확인 안 되는 인용은 버림(citation verifier)
- 기능 스위치: 모듈 24개 + 에이전트 12개, 사무소별 켜고 끔, 의존 관계 검사(예: 청구 에이전트는 청구 모듈 필요). 끄면 메뉴에서 사라지고 API는 "feature disabled"
- 현지화: 말레이·중국 이름 표기 차이를 고려한 이해충돌 이름 매칭, 말레이시아 법원 규칙식 기일 계산, SST 8%, 예치금 계정 마이너스 금지
- 테넌트 격리: PostgreSQL 강제 RLS + 우회 불가 앱 DB 역할

#### 주요 기능
- 모듈 24개(Concept M01~M24): 테넌시·사무소 설정, 사용자·권한, 기능 스위치, 연락처, 의뢰 접수·리드, 이해충돌 확인, 사건 관리, 문서 관리, 시간 기록, 청구(LEDES), 예치금 계정, 법원·기일 달력, 작업·워크플로, 이메일, WhatsApp, 음성, 고객 포털(전자서명 sandbox), 지식 베이스, 리서치·협상, 리드 생성·BD, 전자 제출(e-Filing), 보고, PDPA, 다국어
- 주요 여정(Concept): 밤 11시 WhatsApp 문의 → 말레이어 응답, 이해충돌 확인, 점수, 상담 예약 / 이메일로 온 법원 명령 → 기일 3개와 7·3·1일 전 알림 / 활동 기록 → 시간 기록 제안 → 청구서 초안 → 파트너 승인 → 포털 결제(sandbox)
- 코드 단계: 1 핵심(테넌시, RLS, 로그인, 권한, 스위치, 감사, 연락처, 사건, 다국어) → 2 업무(접수, 이해충돌, 문서, 시간, 청구, 예치금, 달력, 워크플로, 채널, 포털, PDPA, 보고) → 3 AI(게이트웨이, 에이전트 12개, 승인함, 모듈별 AI) → v1.0 최종(반응형 웹 앱, 패키징)
- 웹 앱(빌드 없는 HTML·CSS·JS, 약 600줄): 홈, 접수, 사건, 연락처, 달력, 작업, 문서, 청구, 받은편지함, 지식, 보고, 포털, 에이전트, 승인함, 설정. 화면 문구 100개 × 3개 언어

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (문서·코드 모두 판매 금액 없음. 요금제 이름도 없음. Benchmarking에 "pricing accessibility" 평가 항목만)
- **사이트 표기:** 피그마에 없음, 폴더 가격도 없음 → 12/07 메일 CRM 출시 임시가($49 / $99 / $199, 연간 20%)를 임시로 쓰거나 문의형. CEO 확인 필요

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **LegalCRM** | Starter | $49 | $39 | $468 | Save 20% | 폴더 가격 없음, 12/07 메일 출시가 임시 |
| | Growth | $99 | $79 | $948 | | |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 폴더에 요금제 이름도 없음 |

#### 소구점 · 숫자 · 가격
- 폴더 안 가격 정보: 없음(위). 경쟁사 가격도 문서에 금액으로는 없음(Filevine "metered AI usage", HubSpot "credit-based pricing", Intapp "enterprise pricing" 같은 말만)
- **코드에는 판매 가격 없음**(직접 검색). 코드 속 금액은 청구서·SST 계산용
- 숫자 소구점(문서 주장): 플랫폼 15개 비교(가중 점수 100점: 핵심 기능 40, AI 40, 말레이시아 적합도 20, 1위 Clio 83점), 모듈 24개, 에이전트 12개, 언어 3개, "0 live connections in v1.0: all sandboxed"
- 차별점 주장(문서 판단): "No benchmarked vendor offers a negotiation agent", "None of the 15 benchmarked products offers a Malay or Chinese practice-management interface", 상위 제품도 말레이시아 적합도 20점 중 12점 이하
- 목표 지표(Concept, 실측 아님): 새 리드 첫 응답 중앙값 5분 이하 24/7, 법원 기일 누락 0, 30일 넘은 미청구 시간 절반, 에이전트 초안 60% 이상 가벼운 수정 후 승인

#### 규정/컴플라이언스 주장
- 언급: 말레이시아 PDPA(2024 개정: 동의 기록, 목적 기록, 데이터 이동 내보내기, 유출 대장·통지, DPO 역할), 의뢰인 예치금 규정(Solicitors' Account Rules 언급, 마이너스 금지, 수정 대신 반대 기록, 3자 대사), 직업윤리(사건 개시 전 이해충돌 확인, AI 결과물은 초안 표시, 의뢰인에게 자동 법률 자문 금지), Rules of Court 2012 방식 기일 계산, Evidence Act 1950 s.126 "style" 특권 표시, SST 8%
- README가 직접 "Before going live (not done in v1.0)"에 적음: 공휴일·기일 규칙을 공식 자료로 확인하고 소송 파트너 승인 필요, 보안 검토·침투 테스트, PDPA DPIA와 DPO 등록. 코드 주석도 "Lunar/Islamic dates move each year and MUST be confirmed against the official federal gazette"
- 인증(SOC 2, ISO 등) 취득 주장 없음
- 데이터 위치: "Hosting in a Malaysian region is recommended"(클라우드 이름 없음). Deck: 실제 LLM 제공자와 호스팅 리전은 "Decisions for stakeholders"(미정)

#### 코드 실제 상태
- 스택: Python 3.12 FastAPI + PostgreSQL 16(강제 RLS, `legalcrm_owner`·`legalcrm_app` 역할, 앱 역할 NOBYPASSRLS) + SQLAlchemy 2.0, 웹 앱은 빌드 없는 HTML·JS, Dockerfile·docker-compose("not deployed", "evaluation only"). 앱 Python 약 6,200줄. Redis·작업 큐 없음(자동화는 요청 시 실행)
- **테스트(직접 셈): 테스트 함수 119개**(파일 4개: phase1 40, phase2 37, phase3 35, phase4 7) + parametrize 1곳(이름 매칭 5건) → 수집 기준 **123개 = README "123 tests"와 일치**. 실행 안 함(로컬 PostgreSQL 필요)
- **AI:** 기본 제공자 `sandbox`(모델 이름 `legalcrm-sandbox-1`, 결정론적 오프라인 응답). Anthropic·OpenAI는 이름만 있는 stub이고 sandbox 모드에서는 실행 거부. 실제 호출 기록 없음
- **연동:** `LEGALCRM_INTEGRATIONS_MODE` 기본 `sandbox`, 이메일·WhatsApp·음성·결제(FPX 형식)·전자 제출 모두 sandbox 구현만 있고 live 어댑터는 만들기를 거부(설계상). 테스트 `test_sandbox_is_default`가 이를 확인
- 데모 로그인: 사무소 `demo-firm`, 사용자 5명(파트너, 어소시에이트, 사무원, 회계, 의뢰인)
- 배포·실제 고객: 0
- **판정: 코드 일부 동작** (4단계 모두 코드와 테스트가 있고 테스트 수가 README와 정확히 맞지만, AI·연동 모두 sandbox, 배포·고객 0)

#### 디자인 시각 자료
- **목업, 화면 캡처, 로고: 없음.** 코드 zip 4개 안 png·jpg·svg·pdf 0개, 문서 4개 안 이미지 0개(Deck은 PptxGenJS로 만든 글·도형 슬라이드), `logos/` 폴더는 비어 있음
- Concept에 화면 설명(홈, 사건, 접수 칸반, 달력, 청구, 승인함, 설정 → 기능)과 내비게이션 구조(왼쪽 메뉴 + 오른쪽 에이전트 패널, 360px 휴대폰부터)만 글로 있음. 웹 앱은 실행하면 볼 수 있음

#### 근거 없거나 문서끼리 안 맞는 부분
- **모듈 24개의 구성이 문서마다 다름:** Concept M01~M24에는 테넌시·권한·기능 스위치가 모듈로 들어 있고 "Every module is a feature toggle"이라고 씀. Architecture의 모듈 스위치 키는 23개. 코드 `features.py`는 24개인데 Concept에 없는 `payments`, `tasks`·`workflows` 분리가 들어 있고 테넌시·권한·스위치는 없음
- Benchmarking 요약 "None offers Malay and Chinese interfaces" vs 같은 문서 매트릭스에서 HubSpot·Salesforce는 "Multi-language UI (incl. Malay/Chinese)" ●(완전 지원). Deck은 "practice-management interface"로 범위를 좁혀 씀
- 경쟁사 점수·매트릭스는 문서 스스로 "analyst assessment … directional and should be re-checked before procurement or marketing use"
- 문서는 9 Dec 2026 작성인데 코드는 이미 v1.0 최종까지 있음. 문서와 코드가 서로 "sandbox only"로 일치하고, "no code" 같은 모순 문장은 없음
- 요금제·가격이 전혀 없음

#### 업종
- 법률: 허브 8개 산업 중 맞는 곳 없음 → 12/08 결정대로 **Sales and Marketing의 AI CRM 에디션**, 교차 노출 없음

#### 겹침
- 다른 CRM 에디션과 같은 뼈대(에이전트 이름 Lead Generation·Email·WhatsApp·Negotiation·Voice)
- Reception 24/7: 밤사이 WhatsApp·전화 응대, 의뢰 접수, 상담 예약이 겹침
- BlueGen: 리드 생성 에이전트의 휴면 관계 찾기·승인 후 발송 초안이 일부 겹침
- Financial and Accounting CRM: 청구서·SST·결제, 예치금(신탁) 원장·대사가 겹침
- MarketPulse: 캠페인 모듈이 가볍게 겹침
- Pulse: 이름 충돌 없음(LegalCRM)

#### 사이트 배치안
- **12/08 결정:** Sales and Marketing의 AI CRM 에디션
##### Tool row
- name: LegalCRM (공개 이름 확정 전)
- short-name chip: Legal
- summary: Win, run and bill legal work in one system, built for Malaysian law firms.
- desc: LegalCRM keeps intake, conflict checks, matters, documents, time, invoices and the clients' account in one place, in English, Bahasa Malaysia and Chinese. AI agents draft replies, deadlines and invoices with sources, and a lawyer approves anything that reaches a client or moves money.
- highlights
  - [Intake to invoice, "A new enquiry becomes a conflict-checked matter, then time and a draft bill.", workflow]
  - [Lawyer approves, "Client messages, invoices and money movements always wait for a person.", shield-check]
  - [Three languages, "Work and reply in English, Bahasa Malaysia or Chinese.", languages]
- 쓰면 안 되는 주장: "no vendor offers a negotiation agent"·"no product built for Malaysia"(문서 판단), "zero missed court deadlines" 같은 목표 지표를 실적처럼, PDPA·Solicitors' Account Rules "준수", 법원 기일 계산이 검증된 것처럼(README가 파트너 승인 필요라고 씀), WhatsApp·이메일·결제·e-Filing·LLM이 연결된 것처럼, 법률 자문을 하는 것처럼

#### CEO에게 확인할 것
- 가격: 폴더에 금액도 요금제 이름도 없음. 출시 임시가를 쓸지, 법률사무소용으로 따로 정할지
- 이름 "LegalCRM" 확정 여부, 파일럿 사무소와 실제 LLM 제공자·호스팅 리전(Deck의 미결 항목), 원본 폴더 위치

#### 가장 큰 리스크
- 법원 기일 계산, 예치금 계정, 이해충돌 확인처럼 틀리면 사무소가 징계·손해배상 위험을 지는 기능이 핵심인데, 규칙은 공식 확인·파트너 승인 전이고 AI·연동은 모두 sandbox, 고객 0. 가격이 없어 허브 표기 기준도 없음

### 2-40. Marine and Aquatic CRM (Marine and Aquatic)

#### 읽은 파일
- 경로: 사용자가 12/10 대화에 올린 `marine_and_aquatic.zip`(`docs/` 문서 5개, `code/` 코드 zip 5개). 대표님 공유 폴더 위치는 확인 안 함. 읽기만 함(실행, 설치, 빌드, 테스트 안 함)
- 문서 5개: 01 Benchmarking Report, 02 Concept Design, 03 System Architecture(docx 3개, 본문 날짜 "10 December 2026", 파일 속성 12/09 21:25 UTC, 상태 "Final, approved under standing authority"), 04 Stakeholder Deck(15장, 12/09 21:27 UTC), 04 Stakeholder Deck_v2(15장, 12/09 22:01 UTC). 모두 "Prepared for / Owner: Zubair Rahaman, Director"
- 코드 zip(누적 스냅샷, `unzip -l` 항목 수 기준): `v1.0` 49 → `v1.1` 60 → `v1.2` 65 → `v1.3` 70 → **`FINAL` 70(최종)**. `FINAL.zip`과 `v1.3.zip`은 md5가 같은 **완전히 같은 파일**(실제 파일 60개, 버전 1.3.0)
- 정독: Deck v1·v2 전체와 차이, Concept 전체(원칙, 페르소나, 프리셋, 에이전트, 개인정보, 릴리스 계획, 결정 기록), Architecture 품질·테스트 표, Benchmark 목차·가격 행, 최종 README·CHANGELOG·DECISIONS 전체, `app/config.py`, 테스트 수

#### 무엇인지
- **마리나, 보트야드, 보트 딜러·브로커, 요트 차터, 다이브 센터, 아쿠아리움, 양식·수산 업체용 멀티테넌트 AI CRM.** 고객과 선박(vessel) 기록 하나에 정박지(berth) 예약·계약, 정비 작업지시, 판매, 차터, 강습·투어, 입장권·회원, 양식 배치·수질, 공급·선박 일정, 청구를 묶음. Deck 표현: "One intelligent platform for every business on the water"
- 별도 브랜드 이름 없음(문서·코드 모두 "Marine and Aquatic CRM"). 다른 CRM과 같은 멀티테넌트 + 기능 스위치 + 에이전트 구조
- 용어: berth·slip·mooring = 배를 대는 자리, LOA·beam·draft = 배 길이·폭·흘수, haul and launch = 배를 육상으로 올리고 내리기, APA = 차터 선지급 경비, F&I = 보트 구매 금융·보험

#### 누구를 위한 것인지
- 페르소나(Concept 2장): 마리나 관리자·항만장, 독 직원, 정비 책임자, 딜러·차터 영업 관리자, 차터 운영, 다이브 센터 대표, 아쿠아리움 방문객 서비스·후원 담당, 양식장 관리자, 구매·물류, 테넌트 관리자
- 가입 프리셋 7개: Marina & harbour, Boatyard & dealer, Charter & rental, Dive & aquatic, Aquarium, Aquaculture, Full suite
- 출시 시장: 문서에 명시 없음. 데모 데이터는 호주 느낌(Airlie Beach 차터, 12~2월 여름 성수기, +61 전화)이지만 코드 기본 통화는 USD. 개인정보는 "GDPR / PDPA" 언급
- 실제 고객·파일럿: 없음(Deck 마지막 장 "Next: pilots with three marine businesses")

#### 핵심 특징
- 기능 130개, 모두 테넌트별 스위치(끄면 화면에서 숨고 API가 403으로 거절, 변경은 감사 기록). 코드 `features.json`도 130개(모듈 16개)
- AI 기능 25개(필수 10 + 추가 15), 각각 규칙 기반 대체(fallback)가 있어 AI를 꺼도 자동화로 동작
- AI 에이전트 8개: 필수 5개(리드 생성, 이메일, WhatsApp, 협상, 음성) + 추가 3개(Booking Concierge, Collections, Operations Monitor는 내부 전용)
- 고객에게 나가는 모든 행동(발송, 전화, 제안, 예약 확정)은 승인함에서 사람이 승인. 72시간 만료, 한 번만 실행, 마진 하한·WhatsApp 24시간 창·수신 동의를 실행 직전에 다시 확인
- 해양 특화: 선박 크기(길이·폭·흘수)에 맞춘 정박지 배정과 중복 예약 방지, 마리나 지도, QR 게이트 패스, 날씨·조석, 폭풍 대비 계획

#### 주요 기능
- 모듈 14개(Concept·Deck): 핵심 CRM, 마리나·정박지, 정비·보트야드, 보트 판매·중개, 차터·렌탈, 다이브·수상 센터, 아쿠아리움·관광지, 양식·수산, 공급·선적·선박 일정, 청구·결제·POS, 커뮤니케이션·포털, 운영·안전·규정, 분석, 플랫폼·자동화
- 코드 단계(CHANGELOG): v1.0 테넌시·인증·역할·스위치·감사·핵심 CRM·스키마 엔진(엔티티 67개) → v1.1 선박, 정박지 예약·계약(sandbox 전자서명), 마리나 지도, 작업지시, 재고, 선적·선박 일정, 청구서·sandbox 결제, 메시징, 날씨·조석 → v1.2 AI 기능 25개 + AI 실행 기록 → v1.3 승인함, 에이전트 8개, 후속 연락 시퀀스, 워크플로, 웹훅, API 키, 코파일럿(읽기 전용)
- 웹 앱: 빌드 없는 HTML·JS 한 페이지(대시보드, CRM, 모듈 화면, 승인함, 에이전트, AI studio, 코파일럿, 기능 스위치, 감사 기록). 다이브 강습·후원·급이 기록 같은 나머지 모듈은 스키마로 자동 생성되는 표·폼 화면

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (문서·코드 어디에도 판매 금액, 요금제 이름 없음)
- **사이트 표기:** 피그마에 없음, 폴더 가격도 없음 → 12/07 메일 CRM 출시 임시가($49 / $99, 연간 20%, Enterprise 문의형)를 임시로 씀. 대표님 확인 필요

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Marine and Aquatic CRM** | Starter | $49 | $39 | $468 | Save 20% | 폴더 가격 없음, 12/07 메일 출시가 임시 |
| | Growth | $99 | $79 | $948 | | |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 폴더에 요금제 이름도 없음 |

#### 소구점 · 숫자 · 가격
- 폴더 안 가격 정보: 없음(위). Benchmark의 US$200(기능당 월), US$299·249(월, 약 100석), €4·€8(정박지당 연), 약 US$100(사용자당 월) 등은 **경쟁사 가격**(판매 가격 아님). 대부분 "Quote"
- 코드의 금액(PADI Open Water 강습 690, 차터 주간 9,800 등)은 데모 데이터일 뿐
- 숫자 소구점(문서 주장): 플랫폼 15개 비교(7개 분야), "0 offer AI agents with human approval", 기능 130개, AI 기능·에이전트 33개, "Our design covers 100% of the matrix"
- 첫 시즌 목표(Concept 11장, Deck 14장, "to be confirmed with pilot tenants"): 정박 점유율 +5~10포인트, 리드 응답 15분 이내, 견적 작성 시간 -60%, 연체 -25%, 이탈 위험 고객 이탈 -20%, 승인 중간값 30분 이내

#### 규정/컴플라이언스 주장
- 언급: "GDPR / PDPA"(개인정보 내보내기·삭제 요청 지원), WhatsApp Business 정책(24시간 창, 승인 템플릿), 채널별 수신 동의·조용한 시간, 면책 동의서·의료 양식은 접근 제한 문서로 보관, WCAG 2.2 AA(디자인 목표)
- 인증 취득 주장 없음(SOC 2, ISO 등 언급 없음). 해양 규정(선박 등록, 보험 만료)은 "Compliance documents" 만료 추적 기능 수준
- 데이터 위치: "Region per tenant group (production target)", 클라우드 이름 없음. 테넌트 격리는 ORM 자동 필터, PostgreSQL RLS는 "production에서 추가" 예정

#### 코드 실제 상태
- 스택: Python 3.12 FastAPI + SQLAlchemy 2.0, **개발·테스트 DB는 SQLite**(PostgreSQL은 운영 목표), 표준 라이브러리 JWT·PBKDF2, 빌드 없는 JS 웹 앱, Dockerfile 1개. Python·정적 파일 약 5,600줄
- **테스트(직접 셈): 테스트 함수 96개**(파일 4개), parametrize 6곳(프리셋 7, 핵심 CRUD 6, 엔티티 67, 모듈 게이트 9, AI 기능 25, 에이전트 8)으로 펼치면 **212개 = `TEST_RESULTS_v1.3.txt` "212 passed"와 일치**. 단계별 결과 파일: v1.0 101, v1.1 130, v1.2 176, v1.3 212 passed. 실행 안 함
- **AI:** 기본 `AI_PROVIDER = "sandbox"`(결정론적 모델 `mock-marine-1`, 통계·패턴·템플릿). **다른 값이면 앱이 시작을 거부**(`config.py`). Anthropic·OpenAI 등 실제 제공자 구현 없음
- **연동:** `SANDBOX_MODE=true` 기본이고 false면 시작 거부. 결제, 이메일, SMS, WhatsApp, 음성, 지도, 날씨·조석, 전자서명, 대출 심사, 웹훅 모두 sandbox(웹훅은 서명만 하고 보내지 않음). README "Nothing is sent outside the system"
- 배포·실제 고객: 0(배포 설정은 Dockerfile뿐)
- **판정: 코드 일부 동작** (4단계 모두 테스트 결과 파일이 있고 수가 맞지만, AI·연동이 코드상 sandbox로 잠겨 있고 SQLite, 배포·고객 0)

#### 디자인 시각 자료
- **목업 이미지, 화면 캡처, 로고 파일: 없음**(코드 zip 안 png·jpg·svg 0개, docx 3개 안 이미지 0개)
- Deck(v1·v2 같음) 안 이미지 18장: 모두 256×256 흰색 아이콘 PNG(닻 등, 투명 배경). 화면처럼 보이는 그림은 Deck 12장 하나로, 이미지가 아니라 도형으로 그린 UI 목업(남색 사이드바 Dashboard·Contacts·Leads·Marina map·Work orders·Approvals·Agents·Copilot, KPI 타일 Occupancy 87%·Pipeline $1.42M·Pending approvals 6, 청록·주황 정박지 격자)
- 디자인 방향(문서): "Navy and ocean teal on white", 여백 넉넉, AI 결과에 'AI'·'Automation' 표시, 미터·피트 선택. 웹 앱은 실행하면 볼 수 있음(앱 아이콘은 청록 원 안 닻 SVG)

#### 근거 없거나 문서끼리 안 맞는 부분
- **Deck v1 → v2 차이(약 34분 뒤 저장):** 6장 프리셋 막대그래프에 숫자를 붙임(Marina 96, Boatyard & dealer 90, Charter 88, Dive 85, Aquarium 81, Aquaculture 86, Full suite 130)과 각주를 "Preset counts are indicative"에서 "Counts from the built presets"로 바꿈. 나머지 14장 글과 이미지는 같음
- Deck 3장 제목 "seven kinds of marine and aquatic business" vs 카드 8개(Supply & logistics 포함). 모듈 수도 문서 14개 vs 코드 16개(AI·에이전트 모듈 포함으로 보임)
- 문서 본문 날짜 "10 December 2026"이고 "brief and updates of 10 December 2026"를 입력으로 적음 vs 파일 속성은 12/09 21:25 UTC(아시아 시간으로는 12/10 새벽이라 모순은 아님)
- 결정 기록: 승인함을 "programme's Legal CRM" 방식으로 맞췄다고 씀. 같은 날 받은 LegalCRM(2-39)을 가리키는 것으로 보임(LegalCRM도 에이전트 결과를 사람이 승인한 뒤 내보냄). DECISIONS "Questions would go to Zee; none needed raising"
- "0 offer AI agents with human approval", "covers 100% of the matrix"는 자체 벤치마크 판단(문서 스스로 ○는 "no public evidence"일 뿐 부재 증명 아님이라고 씀)
- Architecture "RLS added in production" vs 코드는 SQLite + ORM 필터만

#### 업종
- 해양·수산: 허브 8개 산업 중 맞는 곳 없음 → 12/08 결정대로 **Sales and Marketing의 AI CRM 에디션**
- Sports 교차 노출: 권하지 않음. "Dive & aquatic centres"는 다이빙 강습·투어·장비·면책서이고 수영 강습·수영장 운영 기능은 없음(코드에 swim·pool 없음). 기존 Kinetic Recreation Cloud(2-18, 코트·트레일·공원·활동), Well-being & Fitness CRM(2-34, 체육관·스튜디오)과 대상이 다름

#### 겹침
- 다른 CRM 에디션과 같은 뼈대(에이전트 이름 Lead Generation·Email·WhatsApp·Negotiation·Voice, 승인함, 기능 스위치)
- Kinetic Recreation Cloud(2-18): 시설 예약·회원·입장 관리가 일부 겹침(정박지·다이브 투어·아쿠아리움 시간 지정 입장권)
- Reception 24/7: WhatsApp·전화 응대, Booking Concierge 에이전트의 예약 응대가 겹침
- HospitalityPulse: 차터·관광지 예약, 리뷰 답변 초안이 조금 겹침
- Financial and Accounting CRM(2-35): 청구서·연체 독촉(Collections 에이전트)·정기 청구가 겹침
- Pulse: 이름 충돌 없음

#### 사이트 배치안
- **12/08 결정:** Sales and Marketing의 AI CRM 에디션
##### Tool row
- name: Marine and Aquatic CRM (브랜드 이름 없음, 확정 필요)
- short-name chip: Marine
- summary: One CRM for marinas, boatyards, charters, dive centres and aquaculture.
- desc: Marine and Aquatic CRM keeps customers and their vessels on one record, with berth bookings, service work, sales, charters and invoices in the same place. AI drafts quotes, replies and follow-ups, and a person approves anything that reaches a client.
- highlights
  - [Built around the vessel, "Berths, service, charters and invoices link to each boat and its owner.", anchor]
  - [Turn on what you run, "Switch features on or off for a marina, a dive centre or a fish farm.", toggle-right]
  - [Approval first, "Every email, message, call and offer an agent drafts waits for a person.", shield-check]
- 쓰면 안 되는 주장: "no vendor offers AI agents with human approval", "covers 100% of the matrix"(문서 판단), 점유율 +5~10포인트·견적 시간 -60% 등 목표치를 실적처럼, GDPR·PDPA "준수", 결제·WhatsApp·날씨·전자서명·대출 심사가 연결된 것처럼, 수영장·수영 강습 지원

#### CEO에게 확인할 것
- 가격: 폴더에 금액이 없음. 출시 임시가를 쓸지, 마리나(정박지 수)·양식장처럼 업종별로 따로 정할지
- 이름과 시장: "Marine and Aquatic CRM"을 공개 이름으로 쓸지, 첫 시장(데모는 호주, 통화는 USD), 7개 분야를 한 제품으로 낼지 일부 분야부터 낼지
- 결정 기록의 "Legal CRM"이 LegalCRM(2-39)이 맞는지, 원본 폴더 위치

#### 가장 큰 리스크
- 마리나부터 양식장까지 7~8개 분야를 한 제품에 담아 범위가 매우 넓고, 테스트 212개가 통과해도 AI·결제·메시징·날씨가 코드상 sandbox로 잠겨 있고 DB도 SQLite라 실제 운영까지 거리가 멂. 가격이 없어 허브 표기 기준이 없음

### 2-41. Sports CRM (Sports)

#### 읽은 파일
- 경로: 사용자가 12/10 대화에 올린 `sports.zip`(문서 4개 `docs/`, 코드 zip 5개 `code/`). 대표님 공유 폴더 위치는 확인 안 함. 읽기만 함(실행, 설치, 빌드, 테스트 안 함)
- 문서 4개(본문 표기 모두 "Version 1.0 · 10 December 2026", "Prepared for Zubair (via Zee)", 파일 속성 작성 시각 2026-12-09 22:14~22:16 UTC): 01 Benchmarking Report(SCRM-01, 경쟁 15개), 02 Concept Design(SCRM-02), 03 System Architecture(SCRM-03, 그림 2장), 04 Stakeholder Deck(12장)
- 코드 zip: `SportsCRM_v1.0`(파일 47) → `v1.1`(62) → `v1.2`(92) → `v1.3`(122) + **`SportsCRM_Final_v1.4.zip`(최종, 파일 93개)**. 최종본이 v1.3보다 파일이 적은 이유는 테스트가 남긴 `media/` 샘플 jpg가 22개 → 3개로 줄었기 때문(코드는 v1.3보다 늘어남)
- 정독: Concept 전체(기능 97개 표, AI 기능·에이전트, 요금제, 로드맵), Stakeholder Deck 전체, Architecture 전체, Benchmark 요약·가격 비교, 최종 README·CHANGELOG·FEATURES.md, `app/ai/providers.py`, `.env.example`, 테스트 수, `test-results/`

#### 무엇인지
- **스포츠 클럽·아카데미·리그·협회·경기장·프로팀·스포츠 사업체용 멀티테넌트 AI CRM.** 운영(회원, 가입, 팀·명단, 일정·경기 편성, 경기장 대관, 청구, 장비 재고)과 영업(리드, 파이프라인, 견적, 스폰서십, 계약)을 한 시스템에 묶음. Concept 표현: "the one platform that unifies operations and commercial CRM, with governed AI"
- **이름은 그냥 "Sports CRM"**(문서·코드 모두 브랜드 이름 없음). 다른 CRM과 같은 멀티테넌트 + 기능 스위치 + 에이전트 + 승인함 구조
- 용어: 스폰서 fulfilment = 스폰서 계약에서 약속한 노출(간판, 유니폼, 디지털 등) 이행 기록, dunning = 미납 회비 단계별 독촉, DSAR = 개인정보 열람·삭제 요청

#### 누구를 위한 것인지
- 7개 고객층(Concept·Deck): 풀뿌리 클럽(회원 50~1,500명), 아카데미·코칭 사업(선수 100~5,000명), 리그·협회(클럽 10~500개), 국가 협회(federation), 경기장·시설(1~50곳), 프로·세미프로팀(영업 인력 5~100명), 스포츠 사업체(소매, 대회 운영, 에이전시)
- 페르소나 8명: 자원봉사 클럽 총무 Sarah, 아카데미 대표 Marcus, 프로 클럽 영업 매니저 Priya, 리그 운영 Daniel, 경기장 매니저 Aisha, 코치 Tom, 재무 Lena, 테넌트 관리자 Raj
- 출시 순서 제안(Deck "Decisions for Zubair"): 아카데미, 경기장, 프로 클럽 영업팀 먼저. 시장 국가는 정하지 않음(개인정보 법은 GDPR, 영국, 말레이시아, 호주, COPPA 언급)
- 실제 고객·파일럿: 없음(Deck "Nominate three pilot organisations for a 90-day trial")

#### 핵심 특징
- 기능 97개, 모듈 16개, 모두 테넌트별 스위치(티어 자격 + 의존 관계 검사). AI 기능은 AI / Rules / Off 3단 모드, 테넌트 전체 AI 끄기 스위치
- AI 기능 11개 + 추가 3개(다음 행동 추천, 스폰서-자산 매칭, 데이터 품질). 모두 규칙 기반 대체 동작이 있고, 결과마다 AI인지 규칙인지·신뢰도·이유 표시(신뢰도 0.6 미만이면 규칙)
- 에이전트 5개(리드 생성, 이메일, WhatsApp, 협상, 음성) + 추가 4개(갱신, 미납 독촉, 스폰서 이행, 일정 조정). 고객에게 나가는 모든 것은 승인함을 거치고 승인 후에도 **sandbox outbox**에만 기록
- 청소년 보호: 미성년자에게 가는 메시지는 보호자에게 돌림(guardian copy), 사진 동의 없는 사람 사진 게시 차단
- 해시 체인 감사 기록(변조 탐지, `/audit/verify`)

#### 주요 기능
- 모듈 16개: 연락처·관계, 회원·가입, 영업 파이프라인, 스폰서십, 계약·문서, 팀·선수·코칭, 일정·경기 편성·경기장, 결제·재무, 재고·용품, 커뮤니케이션, 미디어, 분석, 거버넌스·안전, 회원 포털·연동, AI 기능, AI 에이전트
- 코드 단계(CHANGELOG): v1.0 플랫폼 핵심(테넌시, 권한 7개, 스위치, 연락처·가구, 회원·가입, 리드·딜·견적, 스폰서 자산, 팀·경기장·일정, 청구, 재고, 승인함·감사) → v1.1 AI 층(리드 점수, 이탈 위험, 견적 초안, 계약 조항 추출, 관리자 copilot) → v1.2 운영 AI(일정 예측·경기 편성, 재고 이상, 후속 메시지, 통화 요약, 스포츠 사진 인식(유니폼 색 매칭), 협상) → v1.3 에이전트 9개, 다음 행동 추천, 분석 → v1.4 개인정보 요청, 보존 기간, 분할 납부, 환불, 선수 평가, 코치 자격, 심판 배정, 스폰서 ROI 보고, 보안 헤더, Dockerfile
- 화면(Jinja2 서버 렌더링): 홈(KPI, 다음 행동, 이탈 위험), 승인함, 연락처, 리드, 딜, 견적, 협상, 계약, 스폰서십, 통화, 팀, 일정, 미디어, 청구, 재고, 에이전트, 분석, outbox, 감사, 기능 설정
- 코드 자체 표기 **97개 중 85개 delivered, 12개 planned**(`FEATURES.md`): 협회 등록·이적, 가격표, 문서 템플릿, 전자서명, 선수 개발 계획, 의료·부상 기록, 용품 쇼핑몰, 자동 여정(journeys), 보고서 빌더, KPI 목표, 회원 셀프 포털, 웹훅

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음 (문서 제안가 "Indicative price": Starter 회원 150명까지 무료 + 결제 수수료 / Pro 월 $99~$299 / Enterprise 연간 계약)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 출처: `02_Sports_CRM_Concept_Design.docx` 10장, `04_Sports_CRM_Stakeholder_Deck.pptx` 10장(두 문서 금액 같음). 단 Pro가 한 금액이 아니라 범위이고, 연간 결제·할인은 문서에 없어 연간 칸은 비움. 대표님 확인 필요

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Sports CRM** | Starter | Free | 문서에 없음 | 문서에 없음 | - | 회원 150명까지 무료, 결제 수수료로 수익(수수료율 문서에 없음). 풀뿌리 클럽용 |
| | Pro | $99~$299 | 문서에 없음 | 문서에 없음 | | 범위만 있음(무엇으로 금액이 정해지는지 없음). WhatsApp, 스폰서십, 계약, 재고, AI 기능 전체, 에이전트 대부분 |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 문서 "Annual contract". 음성·스폰서 이행 에이전트, 보존 정책, 웹훅, SSO, SLA |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음(위). Concept 10장 "Prices are indicative positioning against the benchmark … should be validated with pilot customers. Zubair has final say." Deck 12장도 "Approve indicative Starter / Pro / Enterprise packaging for pilot testing"
- **코드에는 판매 가격 없음**(직접 검색. 티어 이름 starter·pro·enterprise와 데모 계약서 금액만 있음)
- **12/07 출시 임시가(US$49 / 99 / 199)와 비교:** Starter가 무료라 크게 다름. Pro 하한 $99는 Growth $99와 같음. Enterprise는 문서가 금액 없이 연간 계약. 연간 20% 할인 규칙을 Pro에 그대로 적용하면 연간 · 월 $79~$239, 연간 · 년 $948~$2,868이 되지만 문서 근거는 없음
- 참고가(판매 가격 아님, Benchmark 5장): Jersey Watch $29 / 49 / 89(연간), TeamSnap 팀당 $9.99, SportsEngine HQ $69~79부터, Pitchero 약 $50, TeamLinkt 연 $425 / 795, Hudl 연 $400~4,000, Spond·TeamLinkt 핵심 무료. 문서 판단 "Mid-market clubs and academies accept $49-$299/month"
- 숫자 소구점(문서 주장): 경쟁 15개, 기능 비교 74줄, "0 of 15 offer native WhatsApp", "0 of 15 put AI actions behind a human approval queue", "4 of 15 ship any meaningful AI", "3 of 15 offer sponsorship or pipeline CRM", 기능 97개, AI 기능 11 + 3, 에이전트 9개

#### 규정/컴플라이언스 주장
- 언급(Architecture 7장): GDPR / UK GDPR, 말레이시아 PDPA 2010(2024 개정), 호주 Privacy Act, COPPA 고려, DSAR 열람·삭제. OWASP ASVS L2 목표
- 보증: "SOC 2 Type II and ISO 27001 within 12-18 months of commercial launch". 인증 취득 주장 없음
- 미성년자: 생년월일로 나이 계산, 보호자 사본, 사진 동의 차단, 의료 기록 제한(의료·부상 기록 기능은 코드에서 planned)
- 데이터 위치: Enterprise·협회는 전용 DB, 지역 선택(EU, UK, APAC, US) "production target". 클라우드 이름 없음. 코드의 PostgreSQL RLS는 미구현(README "add row-level security policies as described in the architecture document")

#### 코드 실제 상태
- 스택: Python FastAPI + SQLAlchemy 2 + **SQLite**(기본 `sqlite:////data/sportscrm.db`), Jinja2 서버 렌더링 화면 + 손으로 쓴 CSS, Pillow, Dockerfile + docker-compose(컨테이너 1개). Redis·워커·Postgres 없음. Python 약 7,200줄(테스트 포함, 앱 약 5,800줄)
- **테스트(직접 셈): 테스트 함수 156개(파일 7개), 그중 1개가 parametrize로 화면 12개 → 실행 단위 167개.** README는 숫자 주장 없이 `test-results/`를 가리킴. 동봉 결과 `pytest_v1.4.txt` "167 passed"(junit 시각 2026-12-10 06:48 +08:00, 실패 0)와 **일치**. 단계별 동봉 결과 71 → 101 → 127 → 150 → 167 passed. 직접 실행 안 함
- **AI:** 기본 제공자 없음. `ANTHROPIC_API_KEY`가 비어 있으면 생성형 기능(제안서 문장, 후속 메시지, 조항 추출, copilot, 사진 인식)은 규칙 기반으로 동작하고 `fallback_reason` 표시. 키를 넣으면 Claude(`ANTHROPIC_MODEL=claude-sonnet-5-5`). 음성은 `SPEECH_API_URL` 필요. 점수·이탈·이상 탐지는 네트워크 없는 자체 계산. 테스트는 가짜 제공자(`tests/fakes.py`), README "the real Claude/speech HTTP calls are not exercised"
- **연동:** 이메일·WhatsApp·SMS·웹훅 모두 sandbox outbox, 결제는 sandbox gateway. Xero·QuickBooks, Hudl·YouTube·Veo, 협회 등록 시스템은 "Planned". iCal 피드만 실제 제공
- 인증: 데모 API 키(`demo-riverside-owner` 등). OIDC·SSO는 문서 계획
- 데모 테넌트: Riverside Football Club(Pro), Apex Tennis Academy(Starter), Metro Sports Arena(Enterprise)
- 배포·실제 고객: 0
- **판정: 코드 일부 동작** (테스트 167개 통과 기록이 있고 범위가 넓지만, AI 기본 규칙 모드, 모든 발송 sandbox, SQLite, 12개 기능 planned, 배포·고객 0)

#### 디자인 시각 자료
- **목업, 화면 캡처, 로고: 없음.**
- 문서 안 그림: Architecture docx 그림 2장(논리 구조도 2316×1002, 핵심 엔티티도 2787×781, 흰 배경 남색 선 + 청록 테두리 도식). Deck 이미지 21장 중 1장은 같은 구조도(2316×1002), 나머지 20장은 256×256 아이콘
- 코드 `media/` jpg 3개(200×200, 초록 사각형): 유니폼 색 인식 테스트가 남긴 샘플이라 시각 자료로 못 씀(v1.3 zip에는 22개)
- 디자인 방향(Concept 9장, 글만): 흰·회색 바탕, 남색 기본, 청록 강조, Inter, 둥근 카드, 왼쪽 메뉴 + 상단 "Ask copilot" 명령줄, AI 결과마다 AI·Rules 배지. 화면은 코드를 실행해야 볼 수 있음

#### 근거 없거나 문서끼리 안 맞는 부분
- 문서는 "Every one of the 97 features is a per-tenant toggle"이고 기능 표에 의료·부상 기록, 회원 포털, 쇼핑몰, 전자서명 등을 넣었지만, 코드 `FEATURES.md`는 **12개가 planned**(스위치만 있고 기능 없음). Deck 11장 "Final: Hardened release … full test suite"는 이 점을 말하지 않음
- Architecture "Shared schema + tenant_id + Postgres row-level security", 구조도 "Auth (JWT/API key)" vs 코드는 SQLite + API 키만, RLS 없음(README가 production notes로 인정)
- Deck 11장 "Final: Docker deployment" vs Dockerfile·compose 파일만 있고 배포 기록 없음
- Python 버전: Architecture "3.12+" vs README "3.11+"
- 문서 날짜는 본문 "10 December 2026"인데 파일 속성은 12/09 22시 UTC(시간대 차이로 보임). 코드 테스트 결과 시각도 12/10 오전(+08:00)이라 문서와 코드가 같은 날 함께 만들어진 묶음. 다른 폴더와 달리 "no code has been written" 같은 모순 문장은 없음
- 스폰서·WhatsApp·승인함 관련 "0 of 15"는 공개 자료 기준 분석(Benchmark 스스로 "analyst assessment from public sources, not a vendor-certified audit")
- Pro $99~$299: 범위가 무엇(회원 수, 기능, 에이전트)에 따라 달라지는지 문서에 없음. Starter 결제 수수료율도 없음
- "Zee": 모든 문서 "Prepared for Zubair (via Zee)". 이 묶음에는 Zee 설명 없음

#### 업종
- 스포츠: 12/08 결정대로 새 CRM은 **Sales and Marketing의 AI CRM 에디션**에 두되, 허브에 이미 **Sports 산업**이 있으므로 **Sports 교차 노출 검토**
- 교차 노출 찬성: 대상(클럽, 아카데미, 리그, 경기장)이 Sports 방문자와 정확히 같음. AI CRM 에디션에만 두면 스포츠 고객이 못 찾음
- 교차 노출 주의: Sports에는 이미 Primeform(클럽 운영)이 있어 같은 페이지에서 두 제품이 "클럽 운영"을 함께 말하면 혼란. 교차 노출한다면 "스폰서·회원 갱신·미납 독촉 같은 영업·수익 쪽 CRM"으로 역할을 좁혀 설명해야 함

#### 겹침
- **Primeform(Sports, 우리 제품):** 가장 크게 겹침
  - 겹치는 부분: 클럽 운영(회원·가입, 팀·명단, 출석, 선수 평가·트라이아웃, 코치 자격), 대상 고객(풀뿌리 클럽, 아카데미, 리그). Sports CRM의 planned 기능(선수 개발 계획, 의료·부상 기록)이 들어가면 Primeform의 선수 기록과 더 겹침
  - 다른 부분: Sports CRM은 영업·수익 쪽(리드, 딜 파이프라인, 견적, 스폰서 자산·이행·ROI, 계약 조항 추출, 경기장 대관 판매, 미납 독촉, 용품 재고, WhatsApp 에이전트). 훈련 부하, 선발(selection) 분석, 유소년~시니어 선수 경력 기록은 없음. 티켓 판매는 둘 다 아님(Sports CRM은 팬을 연락처 종류로만 둠)
  - 가격도 부딪힘: Primeform Grassroots $29 / Club $79 / Pro-Academy $199 / Elite-League $999 vs Sports CRM Starter 무료(150명) / Pro $99~$299 / Enterprise 연간 계약. 같은 클럽에게 무료와 $29를 동시에 보여주게 됨
- **Sportsman(Sports):** 겹침 작음. Sports CRM의 사진 인식(유니폼 색 매칭)과 경기장·자원 관리가 현장 운영과 조금 닿지만, 카메라·현장 장비·의료는 없음
- **Kinetic Recreation Cloud(AI CRM 에디션):** 경기장·코트 예약, 대관 가격 규칙, 충돌 검사가 겹침
- **Well-being & Fitness CRM(AI CRM 에디션):** 회원권 플랜, 갱신, 시간표·출석이 겹침
- 다른 CRM 에디션과 같은 뼈대(에이전트 이름 Lead generation·Email·WhatsApp·Negotiation·Voice, 승인함, 기능 스위치)
- Reception 24/7: WhatsApp 답장·통화 기록이 겹침
- MarketPulse: 이메일 템플릿·자동 여정(여정은 planned)이 겹침
- Financial and Accounting CRM(2-35): 청구서, 분할 납부, 미납 독촉이 겹침
- Pulse: 이름 충돌 없음("Sports CRM", 문서·코드에 Pulse 없음)

#### 사이트 배치안
- **12/08 결정:** Sales and Marketing의 AI CRM 에디션 + Sports 교차 노출 검토(Primeform과 역할 구분 문구 필요)
##### Tool row
- name: Sports CRM (공개 이름 없음, 문서·코드 모두 일반 이름)
- short-name chip: Sports clubs
- summary: Members, sponsors and club revenue in one CRM for clubs, academies, leagues and venues.
- desc: Sports CRM keeps members, families, teams, fixtures, venue hire, invoices and sponsor deals on one record. AI drafts renewals, reminders and proposals, and a person approves every message before it goes out.
- highlights
  - [Sponsors in one place, "Track sponsor assets, deliverables and renewals next to every deal.", handshake]
  - [Approval before sending, "Every email, WhatsApp and quote an agent drafts waits for a person.", shield-check]
  - [Safe for youth sport, "Messages to minors copy a guardian, and photos need consent.", users]
- 쓰면 안 되는 주장: "0 of 15 competitors"(문서 판단), "the one platform that unifies operations and commercial CRM", 97개 기능 모두 제공(12개 planned), WhatsApp·결제·Xero·Hudl이 연결된 것처럼, AI가 늘 동작하는 것처럼(키 없으면 규칙), GDPR·PDPA·COPPA "준수", SOC 2·ISO 27001, Kubernetes·RLS 운영 중인 것처럼

#### CEO에게 확인할 것
- Primeform과의 관계: 둘 다 Sports에 둘지, Sports CRM을 Primeform의 영업·스폰서 모듈로 합칠지, AI CRM 에디션에만 둘지
- 가격: Starter 무료 + Pro $99~$299 범위를 그대로 쓸지, 출시 임시가($49 / $99 / $199)로 맞출지, 연간 할인 여부. Primeform 가격($29 / 79 / 199 / 999)과 정리
- 이름: "Sports CRM"은 일반 이름. 공개 이름, 출시 국가, 원본 폴더 위치

#### 가장 큰 리스크
- 허브 Sports에 이미 있는 Primeform과 클럽 운영·대상 고객·가격이 정면으로 겹쳐(무료 vs $29) 같은 고객에게 두 제품이 경쟁함. 테스트 167개 통과 기록은 있지만 AI는 키 없으면 규칙, 모든 발송 sandbox, SQLite, 97개 중 12개 planned라 완성 제품처럼 보이기 쉬움

### 2-42. CloseBird (Sales)

#### 읽은 파일
- 경로: 사용자가 12/10 대화에 올린 `Closebird.zip`(`docs/` 문서 10개, `Code/` 코드 zip 11개, 빈 `logs/` 폴더, Mac `.DS_Store`). 대표님 공유 폴더 위치는 확인 안 함. 읽기만 함(실행, 설치, 빌드, 테스트 안 함)
- 문서 10개(모두 docx, 그림 0장)
  - 이름 "AI Sales Agent" 묶음(파일 속성 날짜 없음, 본문 "December 2026"): `[For System Architect Review] Sellbird Benchmark & AI Features Catalogue`(경쟁 15개), `Concept Design - AI Sales Agent`, `Stakeholder Deck - AI Sales Agent`(docx로 쓴 12장 슬라이드 개요). 파일 이름의 대시는 여기서 "-"로 바꿔 적음, `System Architect Benchmark - AI Sales Agent`(참고 구조, FastAPI), `[For System Architect Build] AI Sales Agent - Feature & AI Functionality Spec`
  - `CloseBird - Feature & AI Functionality Spec [For System Architect Build]`: 위 Spec과 본문 같고 3곳만 다름(제목, 이름 결정 문장 "CloseBird, chosen by Zubair on 9 Dec 2026", 열린 결정 목록)
  - `CloseBird Administrative Manual`(release 0.7 + Phase 8 추가분, 속성 2026-12-09 01:37 UTC) → `CloseBird Administrative Manual (Final)`(release 1.0, 03:07 UTC). 둘 다 본문 "9 December 2026"
  - `CloseBird Price Benchmarking Clause`(01:37 UTC) → `... v2 (clause 7.4 updated)`(01:54 UTC). 본문 둘 다 "Version 1.0, 9 December 2026"
- 코드 zip 11개(누적, 파일 수 `unzip -l`): `salesagent-phase1`(39) → `phase2`(64) → `phase3`(76) → `phase4`(83) → `closebird-phase5`(92) → `phase6`(103) → `phase7`(111) → `phase8`(131) → `closebird-final`(142, release 1.0) → `closebird-v1.1-interim`(165) → **`closebird-v1.1-final`(최종, 파일 186개, release 1.1)**
- 최종본 판단: `closebird-final`과 `v1.1-final`은 md5가 다른 별개 파일. v1.1-final은 final의 파일을 하나도 빼지 않고 44개를 더한 상위 버전(README "CloseBird 1.1", API `version="1.1.0"`). v1.1-interim은 v1.1-final의 중간본(빠진 파일 없음). zip 안 시각은 12-08 23:04(phase1) ~ 12-09 12:44(v1.1), 시간대 표시 없음
- 코드 안 `docs/`의 매뉴얼·Clause는 폴더의 `Manual (Final)`·`Clause v2`와 내용이 같음(파일 md5는 다름)
- 정독: Concept 전체, Deck 전체, Sellbird 카탈로그 요약·이름 후보, Architect Benchmark Part B, Spec 전체(특히 11장 멀티테넌시, 12장 UI, 14~15장), Clause 두 판 전체와 diff, 매뉴얼 두 판 diff, 최종 README 전체, `.env.example`, `docker-compose.yml`, CI 설정, 테스트 수, 화면 캡처 3장

#### 무엇인지
- **회사(테넌트)용 AI 영업 에이전트.** 잠재 고객 찾기·조사 → 맞춤 메시지 초안 → 이메일·전화·WhatsApp·SMS·Instagram·Messenger·TikTok·Telegram·LinkedIn 대화 → 미팅 예약 → 정해진 규칙 안에서 가격 협상 → CRM 갱신까지 한 흐름으로 처리. 매뉴얼 표현: "an AI sales agent that finds and researches prospects, drafts personalised outreach, holds conversations ... books meetings, discusses price within rules you set, and keeps your CRM up to date"
- 핵심 차별점(문서 주장): AI와 모든 발송 사이에 **규정 엔진**(모델이 아니라 코드가 허용·차단·보류 결정)과 **협상 규칙 엔진**(할인 상한, 최저가, 사람 승인)을 둠. 사람 한 명당 채널을 합친 대화 하나
- **AI CRM 에디션이 아님.** 업종 CRM이 아니라 영업 에이전트 단독 제품. 다만 1.1에서 리드·연락처·파이프라인 칸반·CRM 연결이 추가돼 CRM 기능도 일부 가짐
- **이름 변천(파일 근거)**
  - **Sellbird는 우리 이름이 아님.** 오픈소스 외부 영업 에이전트(sellbird.ai, AGPL v3.0, 예전 이름 "Harvey")로, 벤치마크의 기준 제품. 우리 제품은 "Sellbird에서 영감을 받은(inspired by Sellbird)" AI 영업 에이전트
  - Concept·Deck·카탈로그: 일반 이름 "AI Sales Agent", working title **Pulsebird**(후보 PulseSDR, ConversaPulse). 카탈로그 설명 "Joins the 'Pulse' product family to Sellbird's bird theme"
  - Spec(AI Sales Agent판): "later ranked shortlist put **Closlyn** first (runners-up Talqvo, Closnexa). Final name not decided"
  - Spec(CloseBird판): "Final product name: **CloseBird** (chosen by Zubair on 9 Dec 2026)"
  - 코드: phase1~4 폴더 `salesagent/`(README "working name Pulsebird / Closlyn") → phase5부터 `closebird/`. 설정 변수 접두어는 지금도 `SA_`(Sales Agent 흔적)
  - 정리: AI Sales Agent(Pulsebird) → Closlyn 후보 → CloseBird. "Sellbird → CloseBird"가 아니라 Sellbird를 본뜬 새 제품
- 용어: SDR = 잠재 고객에게 먼저 연락해 미팅을 잡는 영업 담당, DNC = 전화 권유 거부 명단(호주 Do Not Call Register), MCP = Claude·ChatGPT 같은 AI 비서가 외부 도구를 쓰게 하는 연결 규격, RLS = DB가 행 단위로 테넌트 데이터를 막는 기능

#### 누구를 위한 것인지
- Concept 4개 고객층: B2B 기업(창업자, 작은 영업팀, 에이전시, 유학원·채용 담당), 지역·서비스 사업(클리닉, 시공, 부동산, 교육 기관: "Answer every lead and call, book jobs"), 개인(1인 컨설턴트, 프리랜서, 구직자, 크리에이터), 에이전시(고객사별 워크스페이스)
- 첫 사용자 후보: "our own sales teams, or agencies?"(열린 질문). Deck 권고 "6-8 week pilot with our own sales teams"
- 시장: 호주·말레이시아 중심(규정 묶음 Spam Act, DNC, PDPA + GDPR). 첫 시장(호주, 말레이시아, 걸프, 인도) 미정. 언어 영어·말레이어·중국어·아랍어(1.1에서 한국어·일본어·중국어 번체 추가)
- 실제 고객·파일럿: 없음

#### 핵심 특징
- **승인 기본값:** 모든 발송은 사람이 승인. 자동 발송(autopilot)은 채널별로 켜야 하고 9개 채널 모두 기본 꺼짐. 자동 발송도 규정 검사는 통과해야 함
- **규정 엔진:** 규칙 묶음이 JSON 데이터(`universal`, `au_spam_act`, `au_dnc`, `gdpr`, `my_pdpa`). 수신 거부, 동의 기록, 조용한 시간, 발신자 표시, DNC 확인, 일일 한도를 검사하고 결정마다 규칙 id·사유 기록. 한 채널에서 거부하면 모든 채널 중단
- **협상 엔진:** 테넌트별 할인 규칙(최대 %, 최대 금액, 최저가, 단계 폭, 역제안 횟수, 비가격 양보). 상한을 넘는 요청은 "팀에 확인하겠다" + 사람 승인 요청(앱, Slack·Teams·Telegram 알림 또는 서명된 웹훅). AI는 승인 불가. 상한·최저가는 고객에게 절대 말하지 않음
- **가격 벤치마크 모듈:** 고객사가 경쟁사 공개 가격을 기록해 자기 가격·상한을 점검하는 기능(AI와 고객에게는 숨김). 운영 규칙이 `Price Benchmarking Clause`
- **멀티테넌트:** 테넌트별 데이터·사용자·역할 8개·채널 연결·비밀값 금고(봉투 암호화). PostgreSQL 강제 RLS
- **하이브리드:** 사용자 자신의 Claude·Codex 요금제로 초안을 쓰는 로컬 에이전트(`llm_mode = local`) + 클라우드 상시 작업
- MCP 서버: Claude·ChatGPT에서 "What needs me?", 리드 목록, 초안 작성 가능. 승인 도구는 없음

#### 주요 기능
- Spec 기능 12개(F1~F12): AI 음성 에이전트(수신·발신), 실시간 가격 협상, WhatsApp 에이전트 + 감정 분석, 채널 공통 반론 대응, 리드 점수, 다국어, 지역 규정, CRM 양방향 동기화 + Google Sheets, 소셜 리드 생성, 채널 통합 대화, 소셜 DM 시퀀스, AI 소셜 워밍업. AI 기능 목록 AI-01~AI-30, 화면 18개
- 코드 단계(README, 모두 "Done"): 1 테넌시·RLS·권한·큐·감사·사용량 → 2 이메일·조사·승인함·규정 엔진 → 3 통합 대화·답장 분류·캘린더 예약 → 4 WhatsApp·감정·다국어·리드 점수 → 5 CRM 연결(HubSpot, Salesforce, Pipedrive, Zoho, Dynamics, Sheets)·지식 베이스 → 6 음성(Twilio·Vapi)·협상 → 7 Instagram·Messenger·TikTok·Telegram·LinkedIn 작업·시퀀스 → 8 웹 앱 18화면·MCP·로컬 에이전트·가격 벤치마크 → 완성 패스(release 1.0: 개인정보 열람·삭제, 보존 기간, 답장으로 예약, 열람 추적, 메일 워밍업)
- 1.1 추가(README 표 12줄): 리드 레코드·배정, 연락처 360, Microsoft 365 연락처·캘린더·Teams 통화, CRM 6개 추가(vTiger, SuiteCRM, EspoCRM, Odoo, Zoho Bigin, 일반 REST), 핫 리드 큐, 칸반 파이프라인, 통화 후 분석, 시퀀스 개선, 지식 베이스 버전·가격 문서, 일일 요약 메일, 소셜 게시·예약·Lead Ads·X·통합 소셜 inbox, 한국어·일본어·중국어 번체
- 화면(빌드 없는 HTML·JS, `/app`): What needs me?, Inbox, Approvals, Calls, Meetings, Prospects, Research, Campaigns, Pipeline, Analytics, Negotiation rules, Compliance centre, Onboarding, Setup, Channels, Integrations & API, Team & usage, Platform admin

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (CloseBird 판매 가격·요금제 없음. `Price Benchmarking Clause`는 고객사가 경쟁사 가격을 기록하는 기능의 규칙이고, 그 안의 "Pro plan A$1,000"은 예시 고객의 가격표)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → 가격 미정 / Talk to Our Team. CRM이 아니므로 CRM 출시 임시가($49 / $99)는 쓰지 않음

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **CloseBird** | 가격 미정 | Talk to Our Team | Talk to Our Team | - | - | 폴더 가격 없음, 12/07 메일에도 이 제품 가격 없음 → Zubair 확인 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** CloseBird 판매가 없음. 코드에도 없음(플랫폼 관리의 `plan` 기본값 "standard"뿐, 결제 화면 없음)
- **Price Benchmarking Clause(두 판):** CloseBird 안 협상·벤치마크 기능의 운영 규칙(출처 허용 범위, 30일·7일 유효, 제품 매칭 exact·close·indicative, 통화·세금 정규화, 할인 상한 계산, 비공개, 7년 기록 보존). 예시: Pro A$1,000, 최대 15%, 최저가 A$880 → 상한 12%
  - **v2에서 바뀐 것(7.4 이상치 규칙만):** v1 "다른 유효 벤치마크 중간값에서 50% 넘게 벗어나면 항상 이상치로 보고 중간값 계산에서 뺌" → v2 "같은 제품에 exact·close 벤치마크가 **3개 이상일 때만**, 그 **전체** 중간값에서 50% 넘게 벗어나면 이상치로 보고 **요약에서** 뺌". 나머지 문장은 같고 판 번호는 둘 다 "Version 1.0"
  - 코드(`app/api/benchmarks.py`)는 v2 규칙(3개 이상일 때만)을 구현
- 참고가(판매 가격 아님, Deck 8장): Instantly 월 $47부터, Smartlead $39~$379, Apollo 좌석당 $49, Respond.io $79~$279, Bland 분당 $0.12~$0.14, 11x 연 $36,000부터
- 숫자 소구점(문서 주장): 경쟁 15개 비교, 채널 9개, 기능 12개, AI 기능 30개, 화면 18개, 언어 4개(1.1에서 7개), "No tool combines prospecting, multi-channel conversation, live voice, native CRM sync and Australia/Malaysia/EU compliance"(문서 판단, 일부 "unv."), Spec 목표치(수신 전화 2번 울리기 전 응답, 음성 지연 중앙값 1.5초 이하, 감정 라벨 95% 이상)

#### 규정/컴플라이언스 주장
- 언급: 호주 Spam Act 2003, Do Not Call Register, Privacy Act(APP 8), Competition and Consumer Act, Australian Consumer Law, 말레이시아 PDPA 2010, Competition Act 2010, EU·영국 GDPR·e-privacy, WhatsApp·Meta·TikTok 플랫폼 정책, 통화 녹음 고지
- 모든 규정 내용은 "[LEGAL REVIEW]" 표시(법률 검토 전). Concept "not web-verified". 매뉴얼 부록에 법률 검토 목록
- 인증(SOC 2, ISO 27001 등) 주장 없음
- 데이터 위치: "Australian or Malaysian region is usually preferred"(권고만). 고객이 직접 서버에 설치하는 방식이라 위치는 설치자가 정함
- 라이선스: Sellbird가 AGPL이라 코드 재사용 전 법률 자문 필요(문서). 코드에 Sellbird 이름·코드 흔적 없음(직접 검색)

#### 코드 실제 상태
- 스택: Python 3.12 FastAPI + PostgreSQL 16(강제 RLS, DB 역할 3개) + Redis + 워커, 웹 앱은 빌드 없는 HTML·CSS·JS, Docker Compose(서비스 db, redis, api, worker). GitHub Actions CI 설정 있음(결과 기록 없음). Python 약 24,000줄(테스트 약 4,900줄)
- **테스트(직접 셈): 최종 1.1 테스트 함수 226개(파일 19개), parametrize 3곳(+1, 언어 +7, CRM 연결 6종 +5) → 실행 단위 239개.** README "239 passing: the 170 from 1.0 ... plus 69 for 1.1"와 **일치**. 1.0(`closebird-final`)은 함수 169개 → 실행 단위 170개, README "170 passing"과 일치. 통과 결과 파일은 없고 직접 실행 안 함(테스트에 PostgreSQL 슈퍼유저 필요)
- **AI:** 기본 `SA_LLM_PROVIDER=sandbox`("deterministic offline responses"). Anthropic(`claude-sonnet-5-5` 주석)·OpenAI 선택 가능. 임베딩·음성 인식도 기본 sandbox. 실제 호출 기록 없음
- **연동:** `SA_SANDBOX=true` 기본("nothing is actually sent or called"). Gmail·Microsoft Graph·SMTP, Meta WhatsApp Cloud API, Twilio·Vapi 음성, 소셜, CRM 11종, Google·Outlook 캘린더 어댑터 코드는 있으나 모두 sandbox로 시작. 실연결 기록 없음
- **Tessera IT CRM(2-38) 주장 확인:** 아래 항목은 코드에 **실제로 있음**
  - 강제 RLS 멀티테넌시: `migrations/migrate.py`가 모든 테넌트 테이블에 `FORCE ROW LEVEL SECURITY`, CI 검사(`test_schema_guard.py`), Spec 11.8 격리 시험 11항목(README "all 11 tests ... are in the suite")
  - 규정 엔진(`app/compliance/engine.py`, 약 500줄 + JSON 규칙 5개), 승인함(`app/api/outbox.py`)
  - 이메일·WhatsApp·음성 채널(`app/channels/`, `app/voice/`), 협상 엔진(`app/negotiation/engine.py`), 예약(`app/integrations/calendar.py`), MCP 서버(`app/api/mcp.py`, OAuth 2.1)
  - 단 "release 1.0"은 코드 기준 맞지만 **이미 1.1이 있음**. 그리고 "구현됨"은 코드와 테스트 수준이며 sandbox 기본, 운영 배포·고객 0. 실제 메일·WhatsApp·전화가 나간 기록 없음
- 배포 방식: 매뉴얼은 고객사(또는 그 IT 업체)가 Linux 서버에 Docker로 직접 설치하는 방식. 호스팅 SaaS 계획은 Deck 5단계 "hosted tier"뿐
- 화면: `docs/screenshots` 실제 웹 앱 캡처 10장(데모 워크스페이스 "Pulse Labs", 음성은 sandbox 시뮬레이터 대화)
- 배포·실제 고객: 0. `logs/` 폴더 비어 있음
- **판정: 코드 일부 동작** (12개 기능과 18화면이 1.0·1.1로 구현돼 있고 테스트 수가 README와 일치하지만, AI·모든 채널 sandbox 기본, 실연결·배포·고객 0)

#### 디자인 시각 자료
- **문서 10개 안 그림: 0장**(UI 방향은 Spec 12장에 글로만: 흰 바탕, Inter, Lucide 스타일 아이콘, 상태색 호박·초록·빨강·보라, 라이트 기본·다크 선택, 아랍어 RTL)
- **실제 웹 앱 캡처 10장**(코드 `docs/screenshots`, 1.0과 1.1이 같은 파일): home, home_dark_rtl, inbox, outbox, mobile_outbox(390×844), negotiation, call_drawer, person_drawer, pipeline(1440×900), setup_full(1440×2409). 흰 바탕 + 인디고 #2F5BFF + 청록 #14B8A6. 1.1에서 추가된 칸반·소셜 inbox 화면은 캡처 없음
- 목업·로고 이미지 파일: 없음

#### 근거 없거나 문서끼리 안 맞는 부분
- **이름 여러 개:** 문서 제목 "AI Sales Agent", working title Pulsebird, 후보 Closlyn·Talqvo·Closnexa, 최종 CloseBird. 같은 Spec이 두 이름으로 따로 있음. 코드 변수는 `SA_`, 데모 워크스페이스는 "Pulse Labs"(우리 Pulse 계열 이름과 헷갈림). CloseBird 이름 충돌 검사는 파일에 없음(카탈로그는 Pulsebird 후보만 검사, "DealBird, LeadBird"는 이미 사용 중이라 피하라고 적음). Sellbird와 이름이 비슷함
- Spec 두 판 모두 "Status. Spec only (no code)" vs 같은 폴더에 1.1까지 코드
- Deck "6-8 week pilot", 단계별 약 6~8주씩 로드맵 + "email + WhatsApp + inbound voice 먼저" vs Spec "ALL features ... are to be coded, not a subset" vs 코드는 zip 시각 기준 약 하루 안에 1.1까지 생성
- 채널 수: Concept 6개 → Spec·매뉴얼 9개 → 1.1에 X·Threads 추가. 언어: Spec 4개 → 1.1 README "six-language support"인데 코드는 en·ms·ko·ja·zh·zh-Hant + 아랍어 유지(7개)
- `Price Benchmarking Clause` 1.4 "clauses 9 to 11 describe behaviour implemented in CloseBird release 0.7 ... module delivered in build phase 8" vs 매뉴얼(Final) "release 1.0". v2는 내용이 바뀌었는데 판 번호 그대로 "Version 1.0"
- 매뉴얼(Final)이 release 1.0용인데 설치 예시 파일 이름은 "closebird-phase7.zip"
- 11x·Respond.io 등 경쟁 사실 일부 "unv."(검증 안 됨). "None documents Australian or Malaysian checks"는 문서 스스로 unverified
- NECRM: 무엇을 뜻하는지 모름(중국 WeChat CRM이거나 NeoCRM 오타 추정), Zubair 확인 대상으로 남음
- "Zubair's CloseBird platform"(Tessera 문서) 재사용: CloseBird 코드에는 Tessera 언급 없음. 재사용은 Tessera 쪽 계획일 뿐

#### 업종
- 판매·영업 도구: 허브 8개 산업 중 **Sales and Marketing**. AI CRM 에디션 목록이 아니라 **단독 제품(standalone tool)**으로 배치 권장. 파일에 다른 업종 지정 없음
- Concept 고객층에 클리닉·부동산·교육 기관이 있지만 업종 전용 기능은 없어 교차 노출 불필요

#### 겹침
- **AI CRM 에디션:** 가장 깊게 겹침. 에디션들의 에이전트 뼈대(Lead generation·Email·WhatsApp·Negotiation·Voice, 승인함, 규정, MCP)가 CloseBird와 같은 구성이고, Tessera IT CRM은 CloseBird 재사용을 명시. 1.1의 리드·파이프라인 칸반·CRM 연결로 CloseBird 자체도 CRM처럼 보여 "AI CRM과 무엇이 다른가"를 설명해야 함
- **BlueGen:** 리드 목록 만들기·조사, 사람이 승인한 뒤 발송이 겹침. CloseBird는 여기에 음성·WhatsApp·협상·예약까지 더함
- **Reception 24/7:** AI 전화 수신(24/7), WhatsApp·이메일 답장, 예약이 겹침. Reception은 응대 중심, CloseBird는 먼저 연락하는 영업 + 협상
- **SoloPilot:** 리드 답장, 예약, (1.1) 소셜 게시가 겹침. Concept 고객층 "Individuals: solo consultants, freelancers"도 같음. 견적은 CloseBird에선 협상 후 확인 메일 수준
- **MarketPulse:** 이메일 시퀀스, 1.1 소셜 게시·예약·Lead Ads가 겹침
- **Pulse:** 지금 이름 CloseBird는 충돌 없음. 다만 working title "Pulsebird"는 Pulse 계열에 넣으려던 이름이고, 데모 데이터 "Pulse Labs"가 화면 캡처에 보임

#### 사이트 배치안
- **권장:** Sales and Marketing의 단독 제품(AI CRM 에디션 목록 밖). 허브에 **새로 추가 필요**
##### Tool row
- name: CloseBird
- short-name chip: AI sales agent
- summary: An AI sales agent that finds leads, talks to them on every channel and books the meeting.
- desc: CloseBird researches prospects, drafts outreach and handles replies across email, phone, WhatsApp and social messages in one conversation per person. A rules engine checks every send and caps every discount, and a person approves before anything goes out.
- highlights
  - [One conversation per person, "Email, calls, WhatsApp and social messages land in a single thread.", messages-square]
  - [Discounts within your rules, "The agent can discuss price but never goes past the cap you set.", handshake]
  - [Checks before every send, "Opt-outs, quiet hours and consent are checked before a message or call goes out.", shield-check]
- 쓰면 안 되는 주장: "No tool combines ..."(문서 판단, 일부 미검증), Spam Act·DNC·PDPA·GDPR "준수"(모두 [LEGAL REVIEW]), SOC 2·ISO 27001, WhatsApp·Twilio·HubSpot 등이 연결돼 운영 중인 것처럼(모두 sandbox 기본), 실제 고객·미팅 성과, 음성 응답 1.5초·"2 rings"(Spec 목표치), 11개 채널·7개 언어가 검증된 것처럼, Sellbird와 관계가 있는 것처럼

#### CEO에게 확인할 것
- CloseBird를 허브에 판매 제품으로 올릴지, AI CRM 에디션들이 쓰는 내부 플랫폼으로 둘지. 올린다면 가격(폴더·12/07 메일 모두 없음)과 판매 방식(고객 서버 설치형 vs 호스팅)
- 이름 확정 여부(CloseBird 이름 충돌 검사 없음, Sellbird와 비슷함), 첫 시장(호주·말레이시아 등), 원본 폴더 위치

#### 가장 큰 리스크
- 코드 범위와 테스트 수는 크지만 AI·모든 채널이 sandbox 기본이고 배포·고객 0인데, 다른 제품(Tessera)이 이미 "구현된 플랫폼"으로 재사용을 전제하고 있음. 규정 내용 전부 법률 검토 전이고 가격·이름 검사도 없어 허브에 올리면 완성·검증된 제품처럼 보이기 쉬움

### 2-43. PostHub (Social Media Publishing, Desktop App)

#### 읽은 파일
- 경로: 사용자가 12/10 대화에 올린 `PostHub.zip`(`docs/` 문서 5개, `code/` 코드 zip 8개, `logos/` 빈 폴더). 대표님 공유 폴더 위치는 확인 안 함. 읽기만 함(실행, 설치, 빌드, 테스트 안 함)
- 문서 5개(파일 속성 작성 시각 2026-12-03 02:14~04:18 UTC, 작성자 "PostHub"/Deck "Zubair"): Benchmarking Report(3 December 2026, Draft v1.0, 경쟁 10개 + 지역 2개), Features and Concept(3 December 2026, Draft v1.0, Owner Zubair), System Architecture(3 December 2026, Draft v1.0, 그림 1장), Stakeholder Deck(11장, December 2026), User Manual("PostHub version 1.0.0 (Module 8, all eight modules complete)", 가장 늦게 작성, 코드 기준으로 씀)
- 코드 zip(모듈 순서, 누적 스냅샷, 앞 모듈 파일이 모두 뒤 모듈에 들어 있음): `module-1`(파일 36) → `2-desktop-shell`(73) → `3-connectors`(85) → `4-reel-editor`(91) → `5-subtitles`(100) → `6-voice`(108) → `7-reach`(110) → **`8-polish-complete`(최종, 파일 133개)**
- 정독: Features and Concept 전체, Stakeholder Deck 전체, Architecture 전체, Benchmark 요약·가격 표, User Manual 전체, 최종 README·MODULES.md·DECISIONS.md 앞부분·HOMEREEL_PROVENANCE.md, connectors 엔드포인트, `planner.py`, `build.yml`, `tauri.conf.json`, 테스트 수

#### 무엇인지
- **영상·이미지 1개를 여러 SNS에 올리는 로컬 데스크톱 앱(Windows, macOS, Linux).** 파일을 끌어다 놓고 말이나 글로 지시하면 릴 편집(무음·군말 제거, 세로 전환, 커버), 플랫폼별 화면 비율 버전, 플랫폼별 캡션, 자막(영어·중국어 간체/번체/이중·일본어·한국어)을 만들고, 사용자가 승인하면 게시. 문서 표현: "Post once. PostHub publishes everywhere, from your own computer."
- Zubair의 기존 데스크톱 앱 **HomeReel**을 넓힌 제품(문서 주장). 코드의 AI 토큰 계층은 HomeReel 파일을 이름만 바꿔 복사했다고 적혀 있음(`HOMEREEL_PROVENANCE.md`). HomeReel은 12/16 폴더를 받아 2-45로 추가(문서 12-02, PostHub 문서 12-03보다 하루 앞섬)
- CRM이 아님. 고객 기록·파이프라인 없음
- 용어: Direct publish = 공식 API로 바로 게시, Assisted publish = API가 없는 플랫폼은 파일·캡션을 준비하고 업로드 페이지를 열어 사용자가 직접 올림, CJK = 중국어·일본어·한국어, free-token AI = 무료 등급 AI 키만 쓰는 방식

#### 누구를 위한 것인지
- Concept: 서양·아시아 플랫폼에 같이 올리는 크리에이터(TikTok + Douyin, Instagram + Xiaohongshu), Google Business·LINE·Naver가 필요한 아시아 소상공인, 월 AI 비용을 원하지 않는 1인 크리에이터, 미디어·토큰을 자기 컴퓨터에 두려는 사용자
- Deck 베타 모집 대상: 말레이시아, 대만, 일본, 한국의 국경 넘는 크리에이터
- 팀·에이전시 기능 없음(팀 계정은 "Later versions")
- 실제 고객·베타: 없음(Deck "Recruit beta users")

#### 핵심 특징
- **로컬 우선:** 편집, 자막, 음성 인식, 저장, 백업 AI가 모두 사용자 컴퓨터에서 동작. 밖으로 나가는 것은 AI 호출과 최종 게시뿐(문서 주장, 코드 구조도 같음)
- **승인 후 게시:** 클릭 또는 음성 "Yes" 전에는 아무것도 게시 안 됨. 승인 뒤 편집하면 다시 검토로 돌아감(DECISIONS D19)
- **무료 AI만:** Gemini 무료 → Groq 무료 → OpenRouter `:free` → 로컬 Ollama. 코드가 유료 키를 거부함(D3·D4). Concept의 "유료 키 선택 가능"은 코드에서 빠짐
- **음성 명령:** 누르고 말하기(Ctrl+Space), 영어·중국어·일본어·한국어와 섞인 말. 음성은 업로드 안 함
- **CJK 자막:** 번체는 AI 번역이 아니라 OpenCC 변환(대만·홍콩 표현), 이중 자막, SRT/VTT/ASS, 화면에 입히는 자막

#### 주요 기능
- 모듈 8개(MODULES.md, 모두 "Done"): 1 기반(작업 폴더, 키체인, HomeReel 무료 AI, 로컬 API) → 2 데스크톱 셸(5탭 Create·Edit·Subtitles·Publish·Calendar, Ctrl/Cmd+K 명령창, 첫 실행 3단계) → 3 HomeReel 연결(YouTube·Instagram·Facebook Pages·LinkedIn 직접, X·TikTok 파일 준비, 승인함) → 4 릴 편집기 → 5 자막 엔진 → 6 음성 → 7 Reach(플랫폼 추가) → 8 마무리(캘린더, 추천 시간, 템플릿, 저사양 모드, 업데이트 확인, 설치 파일 CI)
- 플랫폼 26개(README): 직접 12개(YouTube, Instagram Reels, Facebook Pages, LinkedIn, Pinterest, Discord, Telegram, Reddit, Google Business, LINE Official Account 텍스트, Bluesky, Mastodon), 보조 14개(TikTok, X, Xiaohongshu, Douyin, Naver, Threads, WhatsApp Channels, Weibo, Bilibili, Kuaishou, WeChat, KakaoTalk, Zalo, VK) + Instagram 사진·LINE VOOM
- 릴 편집: 자르기·나누기·순서·속도·음소거·되돌리기, 무음·군말 제거, AI 편집 계획, 플랫폼별 비율(IG 4:5, YT 16:9, TikTok 9:16 등), 얼굴 기준 자동 리프레임(OpenCV 선택), 커버, 로고, 음악 자동 덕킹
- 캘린더: 월·주 보기, 끌어서 일정 변경, 추천 시간(코드 주석 "suggestions, not measurements: PostHub has no audience analytics")
- 화면 언어 5개(영어, 간체, 번체, 일본어, 한국어)
- **없는 것:** 이미지·영상을 AI로 새로 만드는 기능, 성과 분석(조회·반응 수), 팀·승인 권한, 모바일 앱

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (Concept "PostHub's own pricing is not yet decided", Deck "Free core plus optional Pro; no figure set yet", Benchmark "no figure is proposed here", Manual 부록도 "not yet decided")
- **사이트 표기:** 피그마에 없음(새로 추가할 제품), 금액 근거 없음 → 문의형

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **PostHub** | 가격 미정 | Talk to Our Team | Talk to Our Team | - | | 폴더 가격 없음, 12/07 메일에도 이 제품 가격 없음 → Zubair 확인. 문서 방향은 "무료 코어 + 선택형 Pro"(금액 없음) |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 없음. 방향만 있음: Deck 11장 "Choose a pricing model: Free core plus optional Pro", Benchmark 5장 "A free core plus an optional one-time or low monthly Pro licence would undercut both"(makerzz·Blotato $29 기준)
- **코드에는 판매 가격 없음**(직접 검색. 라이선스 키·결제·구독 코드 없음). 오히려 코드 규칙은 "Nothing you do in PostHub costs money"
- CRM 임시가(12/07 메일)는 CRM용이라 쓰지 않음
- 참고가(판매 가격 아님, Benchmark·Deck 3장): makerzz $29 / 49 / 99, Buffer 채널당 $5~6, Hootsuite 사용자당 $99~399, Later $25 / 50 / 110, Metricool $20부터, Publer $5부터, Postiz $29 / 39 / 49 / 99, Mixpost $299·$1,199 1회, Blotato $29 / 97 / 197
- 숫자 소구점(문서 주장): 경쟁 10개 비교, "10개 중 0개가 음성 명령", "일반 도구 0개가 Xiaohongshu·Douyin·Naver·LINE 지원", 핵심 플랫폼 15개(코드는 26개), 언어 4개, "Zero AI cost", 테스트 166개(README)

#### 규정/컴플라이언스 주장
- 인증·법 준수 주장 없음(GDPR·PDPA 등 언급 없음)
- 플랫폼 약관: "official APIs or user-driven assisted publish only; no scraping and no password storage", "within platform terms"(문서 주장). 코드도 보조 게시는 업로드 페이지 URL만 열고 로그인 세션을 조작하지 않음
- 보안 설명: 로컬 서비스는 127.0.0.1만, 실행마다 토큰, 키·OAuth 토큰은 OS 키체인(D8, D13). SQLCipher 암호화는 Architecture에 "optional"로만 있음
- 플랫폼 앱 심사(TikTok Content Posting API, Pinterest, Google Business 등)는 아직 안 받음(문서 "Review needed")

#### 코드 실제 상태
- 스택: **Tauri 2 데스크톱 셸(Rust) + Python 3.11+ FastAPI 코어(PyInstaller 사이드카) + 빌드 없는 HTML·JS UI**, SQLite. Python 약 11,900줄, JS 약 1,400줄. Architecture가 제안한 React·Rust/Node 코어 대신 Python·순수 JS로 바꿈(D11, D12)
- **테스트(직접 셈): 테스트 함수 130개, parametrize 포함 166건**(파일 10개). README "166 tests, no network"와 일치. 실행 기록(결과 파일) 없음, 직접 실행 안 함
- **AI:** 기본은 로컬만(D9: 키를 넣고 클라우드 폴백을 켜야 Gemini → Groq → OpenRouter free 사용). 로컬은 Ollama(설치 파일에 미포함, 따로 설치). 음성 인식·자막은 로컬 whisper.cpp 또는 faster-whisper, 번체는 OpenCC. 음성 답변(TTS)은 브라우저 내장 `speechSynthesis`. 유료 AI 업체 없음
- **SNS 연결:** sandbox·mock 아님. 코드가 실제 공식 API 주소(YouTube Data API, Graph API, LinkedIn REST, Pinterest v5, Reddit OAuth, Google Business, Telegram, LINE, Bluesky)를 호출하도록 작성됨. 단 사용자가 플랫폼마다 **자기 개발자 앱(Client ID·secret)을 직접 만들어야 함**(D16). 실제 게시 성공 기록은 없음. 보조 게시 14개는 업로드 페이지 열기 + 캡션 복사뿐
- 필요한 키: Gemini·Groq·OpenRouter 무료 키(선택), 플랫폼별 개발자 앱, Discord 웹훅, Telegram 봇 토큰, LINE 채널 토큰, Bluesky 앱 비밀번호, Mastodon 토큰
- 배포: GitHub Actions가 버전 태그 때 Windows x64·macOS arm64/x64·Linux x64 설치 파일을 만듦. **코드 서명은 비밀값이 있을 때만**(선택), 다운로드 링크 없음, 업데이트 피드 주소 비어 있음(`update_url: ""`). D14 "Tauri 셸을 Module 8에서 Linux로 컴파일·실행"(코드 측 주장)
- 실제 사용자: 0
- **판정: 코드 있음** (8개 모듈 모두 "Done", 공식 API 연결 코드와 테스트 166건이 있지만 게시 실적·서명된 배포본·플랫폼 심사가 없음)

#### 디자인 시각 자료
- **실제 앱 화면 캡처·목업: 없음**(문서·코드 모두)
- Architecture 그림 1장(3511×1508): 구성 요소·데이터 흐름도. 흰 바탕, 남색 테두리 상자, 청록 외곽선, "User's computer"와 "Internet" 두 영역
- Stakeholder Deck 아이콘 PNG 11개(5·6장, 각 2~5KB 작은 아이콘). Benchmark·Concept·Manual 그림 0
- 코드 앱 아이콘(`packaging/icon.png` 1024×1024 + Tauri 아이콘 세트 png 4·ico·icns): 짙은 남색 둥근 사각형 안 청록 사각형, 흰 "P", 오른쪽 위 주황 점
- `logos/` 폴더는 비어 있음

#### 근거 없거나 문서끼리 안 맞는 부분
- **모듈 이름 "Reach"는 도달·성과 분석이 아님:** 플랫폼 추가 단계(Deck phase 4). 코드는 "PostHub has no audience analytics". 사이트에서 "reach analytics"로 읽히지 않게 해야 함
- 단계 수: Deck·Architecture 5단계 vs 코드 8개 모듈(같은 내용을 쪼갬)
- 플랫폼 수: Deck·Concept "15 core" vs README 26개(지역 플랫폼까지 카탈로그에 넣음). 26개 중 14개는 보조 게시(파일 준비만)
- TikTok·X: Architecture "assisted, then direct" vs 코드 둘 다 보조(TikTok 심사 전, X API 유료라서)
- Concept "유료 키 선택 가능" vs 코드 유료 키 거부(D4)
- Architecture React + Rust/Node 코어 vs 코드 순수 JS + Python
- Ollama: 코드의 한 오류 메시지는 "ships with the PostHub installer", 빌드·README·라이선스 목록은 미포함(Manual이 지적)
- "Zero AI cost", "10개 중 0개" 등은 문서 판단. HomeReel 기능("proven in Zubair's desktop app")은 이 묶음에 HomeReel 코드가 일부만 있어 확인 못 함
- D10: AI 모델 이름(`gemini-3.8-flash` 등)은 HomeReel 설정 그대로이고 "not re-verified"
- 모든 문서·코드 날짜가 12/03 하루(몇 시간 안에 문서 + 8개 모듈)

#### 업종
- 허브 8개 산업 중 맞는 곳: **Sales and Marketing의 단독 도구**(AI CRM 에디션 목록 아님). 교차 노출 없음

#### 겹침
- **Pulse(우리 제품, AI Social Media, 라이브, Basic $49 / Standard $129 / Premium $299): 많이 겹침.** 둘 다 "만든 콘텐츠를 여러 SNS에 게시"가 핵심
  - 제작 vs 편집: Pulse는 AI로 브랜드 이미지·캐러셀·영상을 **새로 만듦**. PostHub는 사용자가 찍은 영상·이미지를 **편집**(컷, 비율, 자막, 커버)하고 AI는 글(캡션·번역·편집 계획)만 씀. 이미지 생성 없음
  - 게시: 둘 다 여러 플랫폼 게시. PostHub는 아시아 플랫폼(Douyin, Xiaohongshu, Naver, LINE 등)을 보조 게시로 추가, 서양 플랫폼은 겹침
  - 일정: 둘 다 예약·캘린더. PostHub 예약은 로컬 앱이 보냄(Concept "posts go out while the app runs, or are handed to a lightweight background service")
  - 분석: PostHub는 성과 분석 없음
  - 형태: Pulse 웹 SaaS vs PostHub 설치형 데스크톱(로컬 저장, 사용자 본인 API 키·개발자 앱 필요)
  - 가격: Pulse 월 $49~$299 vs PostHub 미정(문서 방향 "무료 코어 + Pro", 코드 "costs nothing"). 같은 페이지에 두면 무료 데스크톱 앱이 Pulse를 깎아 먹을 수 있음
  - 결론: **기능 축은 다르지만(편집·자막·음성·아시아 vs AI 생성) 대상(소상공인·크리에이터)과 "한 번에 여러 SNS 게시" 약속이 Pulse와 중복.** 별도 제품으로 올리려면 차별점(데스크톱, CJK 자막, 음성, 아시아 플랫폼)을 앞에 세워야 함
- **MarketPulse(마케팅 CRM 에디션, SNS 콘텐츠 캘린더):** 콘텐츠 캘린더·예약이 겹침(이미 Pulse와 겹친다고 표시된 제품이라 세 제품이 같은 캘린더 기능을 가짐)
- **SoloPilot(1인 사업자 콘텐츠 준비):** 1인 크리에이터·소상공인 대상, 게시물 캡션 준비가 일부 겹침
- **BlueGen:** 실질 겹침 없음(리드 찾기·발송 중심)
- 이름: "~Pulse" 아님, 이름 충돌 없음

#### 사이트 배치안
- **추천:** Sales and Marketing의 단독 도구. 단 Pulse와의 관계 결정 후
##### Tool row
- name: PostHub
- short-name chip: Desktop posting
- summary: Edit one video on your own computer and post it to every platform after you approve.
- desc: PostHub is a desktop app for Windows, macOS and Linux. Drop in a video, say or type what you want, and it trims the reel, makes a version for each platform's frame, writes captions and adds English, Chinese, Japanese and Korean subtitles. Nothing is posted until you approve it.
- highlights
  - [Runs on your computer, "Editing, subtitles and drafts stay on your machine, with keys in your system keychain.", monitor]
  - [Speak your edits, "Hold a key and give commands in English, Mandarin, Japanese or Korean.", mic]
  - [CJK subtitles, "Simplified, Traditional and bilingual Chinese, plus Japanese and Korean, in SRT, VTT or burned in.", languages]
- 쓰면 안 되는 주장: "publishes everywhere"를 모두 자동 게시처럼(14개는 보조 게시), Douyin·Xiaohongshu·Naver 직접 게시, "26 platforms"를 직접 연결처럼, "Zero AI cost"·"free forever"(무료 등급 정책은 바뀔 수 있음), "nobody combines all five"·"first tool"(문서 판단), 성과·도달 분석, 플랫폼 공식 승인·파트너, 서명된 설치 파일·다운로드 가능, 테스트 166건 통과(실행 기록 없음)

#### CEO에게 확인할 것
- Pulse와의 관계: PostHub를 허브에 별도 제품으로 올릴지, Pulse의 데스크톱·아시아 확장판으로 묶을지(대상과 "여러 SNS 게시"가 겹침)
- 가격: 문서 방향 "무료 코어 + 선택형 Pro"의 금액(또는 무료 배포인지). HomeReel이 허브에 올릴 제품인지, 원본 폴더 위치

#### 가장 큰 리스크
- Pulse와 같은 고객에게 "여러 SNS에 한 번에 게시"를 약속하는데 가격은 미정(코드는 "무료"를 규칙으로 함)이라 유료 Pulse와 충돌할 수 있고, 26개 플랫폼 중 14개는 파일 준비만 하며 나머지도 사용자가 플랫폼마다 개발자 앱을 직접 만들어야 해 일반 사용자에게 설치·연결 장벽이 큼. 서명된 설치 파일·다운로드·게시 실적이 없음

### 2-44. Zira (Zira)

#### 읽은 파일
- **최신(12/22):** 사용자가 12/22 대화에 올린 `zira-ai.zip`(코드 폴더 `zira-ai` 하나, 파일 581개, zip 안 시각 12-20). `pyproject.toml` version "3.2.0", README "Zira AI v3.2.0", CHANGELOG 최신 항목 "3.2.0 ... (2026-12-20)". 읽기만 함(실행, 설치, 빌드, 테스트 안 함)
  - 정독: README 전체, CHANGELOG 3.0~3.2 전체, `REQUIREMENTS_CHECKLIST.md` 전체(대표님 요구사항 20개 + 이메일 5개와 대조한 표), `docs/IMPLEMENTATION_PLAN.md`, `docs/PILOT_PLAN.md`, 가격 코드, 화면 메뉴 코드, 테스트 수, 디자인 이미지 15장
  - 목록·일부만: `docs/VAULT_AND_CASCADE.md`, `ROLE_PACKS.md`, `MCP_TOOLS.md`, `FINE_TUNING.md`, `WINDOWS_INSTALL.md`, `eval/reports/cascade_eval_report.md`(111KB, 예시별 표)
  - 이번 zip에는 **기획 문서가 없음**: Concept Design, System Architecture, Stakeholder Deck, Master Benchmark, 매뉴얼 2개, Pricing Benchmark Report, 로고는 12/16 zip에만 있음. 아래에서 이 문서들을 인용한 내용은 12/16 기준(v1.0 문서)
- **이전(12/16):** `Zira-20261216T034702Z-1-001.zip`(`Zira/docs` 6개, `Zira/code` docx 3개 + 코드 zip 9개 phase1 ~ `Zira Final`(v2.0.0, 12/12), `Zira/logos` jpg 5장). 이번 v3.2는 CHANGELOG 스스로 "an in-place rebuild of Zira Final (v2.0.0)"이라고 적어 v2.0 위에 쌓은 상위 버전
- 버전 흐름: v1.0(12/10, 6단계) → v1.0.1 → v2.0(12/12, 판단 계층) → **v3.0 · v3.1 · v3.2(모두 12/20)**

#### 무엇인지
- **업종을 고르고 쓰는 범용 AI 명령 센터(멀티테넌트, 화이트라벨).** 음성 버튼과 입력창으로 일을 시키면 AI 에이전트 12개가 처리(이메일, WhatsApp, SNS 게시, 리드 찾기, 협상, 코딩·배포 등). 보내는 일은 사람이 승인. v1~v2의 이 뼈대는 그대로 유지
- **v3에서 성격이 넓어짐:** "AI를 싸게 쓰는 명령 센터"에 더해, 회사가 쓰는 **여러 AI 제공사의 키·비용·라우팅을 관리하는 관리 콘솔** 성격이 커짐. 화면 첫 페이지도 명령창이 아니라 **토큰 사용량 대시보드**로 바뀜
- v3에서 더해진 것(CHANGELOG)
  - **3.0:** API Key Vault(키를 Azure Key Vault에 보관, 키 추가 팝업), 무료 우선 **Cascade 라우팅**(작업 종류·크기·개인정보 여부로 모델 고르기, 플레이북 예시 100개로 규칙 작성), 작업 전 비용 예측·작업당 지출 상한, **Role Packs** 2개
  - **3.1:** AI 제공사 20개 프리셋 + OpenAI 호환 주소 직접 추가, 크레딧 소진·키 거부·장애 때 다음 제공사로 자동 전환, 전부 실패하면 대기열에 넣고 재시도(1·2·5·15·30·60분), 토큰 사용량 대시보드(승인된 목업대로), 사용 기록(CSV), 예산·알림 센터, Dry run(보내지 않고 미리 돌려 보기), SSO(OIDC·SAML)·MFA, 워크스페이스·프로젝트, 새 디자인(사이드바 + 상단 바, 다크 모드)
  - **3.2:** **MCP 서버**를 에이전트 도구로 사용. 다른 관리자가 2차 승인, 도구별 켜기, 승인 뒤 도구 정의가 바뀌면 막힘, 쓰기 도구는 승인 대기열, 모든 호출 감사 기록
- **Role Pack:** 업종별 역할 묶음. 역할마다 보고 라인, 쓰는 시스템, 매일·주기 업무, AI 단계, 쓸 모델 등급, 권한, "Zira must NEVER" 목록(사람 승인 단계로 강제), 승인자, KPI. 지금 2개
  - `EDU-VET-HE-v1`: 교육(VET/RTO·고등교육) 14개 역할
  - `AI-TOOLS-v1`: AI 도구 설계·코딩 회사 16개 역할
  - 기본은 "Draft-only pilot"(초안만), 소유자(Director)가 서명해야 워크플로를 켤 수 있음
- **AI CRM 에디션이 아님.** 사이트 메뉴의 "Across Industries"에 둠(12/16 사용자 결정)
- 용어: BYO key = 고객이 자기 AI 제공사 키를 넣는 것, 테넌트 = Zira를 쓰는 회사 하나, RLS = DB가 행 단위로 테넌트 데이터를 막는 기능, MCP = AI가 외부 도구를 부르는 표준 연결 방식, SSO = 회사 계정(Microsoft Entra 등)으로 로그인

#### 누구를 위한 것인지
- 12/16 문서(Concept·Deck) 기준: 동남아·호주뉴질랜드 중소기업, 화이트라벨 에이전시·리셀러, 규제 업종(어린이집, 요양, NDIS, RTO). 페르소나 5명(어린이집 원장, 에이전시 대표, 영업 리드, NDIS 운영 담당, 개발자)
- **v3.2 코드·계획 기준으로는 그룹 내부 사용 쪽으로 기울어짐:** Role Pack 2개가 교육(VET/RTO·HE)과 AI 도구 회사이고, `PILOT_PLAN.md`의 파일럿 테넌트가 **SCEI / SCEI-HE**(교육 Pack: Director, 입학, 재무, 학생 지원, 컴플라이언스)와 **Formee AI**(AI 도구 Pack: CTO, 프롬프트 엔지니어, 고객 성공), 사용자 8명
- 실제 고객·파일럿: 없음. 파일럿은 계획만(성공 기준 "테넌트 간 데이터 노출 0", "승인 없이 실행된 작업 0", "수정 없이 승인된 초안 70% 이상" 등)

#### 핵심 특징
- **사람 승인 기본값:** 이메일, WhatsApp, SNS 게시, 협상 제안은 사람이 승인해야 나감. Role Pack의 금지 항목과 MCP 쓰기 도구도 같은 승인 대기열을 씀. 다른 사람이 승인해야 하는 건(작성자 본인 승인 불가)도 있음
- **무료 우선 라우팅 + 자동 전환:** 로컬 모델 → 무료 클라우드 → 고객 본인 키 → 유료 풀 순서. 제공사가 실패하면 다음으로 넘어가고, 다 실패하면 대기열 재시도. 작업 전에 예상 비용 표시, 작업당 상한 기본 $0.10(넘으면 승인 요청)
- **비용 관리 화면:** 토큰 사용량 대시보드(총 토큰, 비용, 요청 수, 남은 예산, 기간별 그래프, 제공사별 도넛, 테넌트×모델 표), 호출 하나하나의 사용 기록, 월 예산과 50·80·90·100% 알림, 키 만료 알림(30·14·7·1일)
- **안전 검토(Safety Reviewer), 학습 금지 제공사만 쓰기(규제 업종 기본), 테넌트 격리(Postgres RLS)**는 v2.0과 같음
- **설치 방식:** README는 여전히 "Local-first: Windows PC 한 대". 단 v3.1부터 "로컬 개발이 아니면 Azure Key Vault 없이는 시작하지 않음", 구현 계획은 Azure(시드니) 스테이징 배포가 1주차
- **화이트라벨:** 에이전시 → 테넌트 → 워크스페이스 → 프로젝트. 색 구성 5개(Lavender Mint, Ocean Calm, Sage Linen, Coral Sky, Graphite Gold)

#### 주요 기능
- 에이전트 12개: Intake, Routing, Lead Generation, Email, WhatsApp, Negotiation, Voice, Coding, Social Publisher, Memory, Safety Reviewer, Industry Template(v1부터 같음)
- 화면(v3.2 코드 `web/src/App.jsx` 사이드바)
  - 위: Dashboard(토큰 사용량 대시보드), Token Usage, API Key Vault, Cascade Routing, Role Packs, Tenants, Settings
  - WORKSPACE: Command Centre(음성·명령창, 업종 템플릿, 기능 스위치), Approvals, Notifications
  - Settings 탭: Budget & alerts, Security(SSO·MFA), MCP servers, People, Contacts(CSV), Usage report, Features, Industries, Routing & keys, Integrations, API keys, Usage limits, Branding, Activity log
  - Cascade Routing 안: 요청 시험, Dry run, 비용·토큰, $10 가이드, 라우팅 표, 학습 예시
  - Role Packs 안: Roles, Try a request, Reviews, Triggers, Evaluation, Setup
- 연동: README "Live connectors"는 v2.0과 같음(Gmail, Microsoft 365 메일, IMAP/SMTP, HubSpot 연락처, WhatsApp Cloud API, Facebook Page, Telegram). 나머지 CRM·SNS는 sandbox
- 업종 121개 + General Business, 기능 스위치(README "60+", 테스트 서버 Features 탭은 89개), 언어 선택 13개(번역은 안 됨, README Known gaps "UI text is English")
- 이메일로 명령하기, 내보내기(MD·HTML·DOCX·PDF), 빌드·배포·되돌리기, 음성(로컬 Whisper·TTS 주소 필요)은 v1~v2 그대로

#### 가격 한눈에 보기
- **폴더 안 가격:** 있음. v3.2 코드 가격은 v2.0과 **같음**(`app/integrations/payments.py` `PLAN_PRICES_MYR`). 이번 zip에 새 가격 문서는 없음. 12/16 문서 2벌(가격 보고서, Deck)과 합쳐 여전히 3벌. 사이트(hub v4)에는 아직 Zira 없음
- 문서 표에는 코드 가격을 먼저 적음. 3벌 중 무엇을 쓸지는 Zubair 확인

| 출처 | 플랜 | 가격 | 단위 | 메모 |
|---|---|---|---|---|
| **코드** (`app/integrations/payments.py`, v3.2도 같음) | Starter / Pro / Business / Enterprise | RM0 / RM99 / RM299 / RM999 | 회사(테넌트)당 월 | 사용자 수 제한 없음. 결제는 sandbox만(실제 Stripe·Billplz·FPX 없음) |
| **Pricing Benchmark Report 권장안** (12/16 zip) | Starter / Pro / Business | RM0 / RM149 / RM449 | 회사당 월 | Pro 10명, Business 25명, 추가 사용자 RM15 |
| | Agency | RM1,290 | 월 | 고객 워크스페이스 10개 포함, 추가 1개 RM79 |
| | Enterprise | RM3,000부터 | 월 | 규제 업종용 전용 설치, 지원 조건 |
| **Deck 9장 "Proposed pricing"** (12/16 zip) | Free / Pro / Business | $0 / $19 / $49 | Pro·Business는 좌석당 월 | Free 1좌석·업종 팩 3개 |
| | Agency | $499 + 테넌트당 $5 | 월 | 화이트라벨, 맞춤 도메인 |
| | Enterprise | Custom | - | 무료 쿼터를 넘는 유료 토큰은 제공사 원가 + 20%, 본인 키 사용은 마진 없음 |

- v3에 새로 생긴 금액은 **판매가가 아님:** 작업당 지출 상한 $0.10, 파일럿 예산 예시(테넌트당 월 US$50, 지출 알림 US$25), "$10 Token Output Guide"(AI 모델 요금표 데이터), 대시보드 예시 금액($12,432.71 등 목업 숫자)

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 있음(위 3벌). 이번 zip은 코드 가격만, 문서 2벌은 12/16 zip
- 숫자 소구점(문서 주장): 업종 121개, 에이전트 12개, Role Pack 2개·역할 30개, AI 제공사 프리셋 20개, 라우팅 예시 200개(100 + 60 + 보류 40), 연동(SNS 17·이메일 8·CRM 11, 12/16 Concept), 언어 13개
- **평가 숫자는 제품 성과가 아님:** "A 100/100", "E 277/277", "F 200/200", "G 155/155" 등은 전부 sandbox 어댑터로 돌린 결과. CHANGELOG 스스로 "A is in-sample"(규칙을 만든 예시로 시험), 보류 40개도 "by Claude, so not fully independent", 끝까지 실행한 테스트도 "not the quality of live answers"라고 적음
- 12/16 문서의 "45 of 63", 경쟁 대비 "100%"(비교 항목이 Zira 기능 목록), 무료 토큰 비율 70%(목표)는 그대로 쓰면 안 됨

#### 규정/컴플라이언스 주장
- 12/16 문서: 말레이시아 PDPA, 호주 Privacy Act, GDPR 언급, SOC 2 Type I은 "targeted after launch"(목표). 현재 인증 주장 없음
- v3.2: 교육 Role Pack의 "Global Education Guardrail"(규제 기관 제출, 입학 허가·CoE, 성적 변경, 결제, 외부 발송은 AI가 하지 않음, Privacy Act). RTO/CRICOS 코드 입력란. 이것은 **기능 설계**이고 인증·준수 주장이 아님
- 법률 검토 표시나 법률 의견은 없음

#### 코드 실제 상태
- 스택: Python 3.12 FastAPI + SQLite(로컬) 또는 PostgreSQL 16 + RLS, Redis·Arq(선택), React + Vite(빌드본 `app/ui_dist` 포함), Ollama 등 로컬 모델, Azure Key Vault(REST). GitHub Actions CI 설정 있음(평가 단계 포함, 실행 기록은 없음)
- 규모(직접 셈): Python 앱 약 16,400줄, 테스트 약 5,600줄, **테스트 함수 335개**(tests 폴더 파일 47개). v2.0(247개, 앱 약 10,500줄)에서 늘어남
- 테스트(CHANGELOG 주장, 직접 실행 안 함): 3.2.0 "pytest SQLite 393 passed, 4 skipped", "PostgreSQL 16 with RLS 396 passed", "Vitest 15 passed". 함수 335개에 parametrize 확장을 더하면 나올 수 있는 규모
- **AI 제공사:** 전부 시뮬레이션. 체크리스트 Part 7 "No real API key was called while building", 첫 실제 호출은 파일럿 1주차. Azure Key Vault도 모의 REST로만 테스트. DeepSeek direct·Azure OpenAI·이미지·3D 가격은 `assumption: true`
- **SSO:** 모의 IdP로만 테스트("Test it with your Microsoft Entra / Google Workspace tenant before the pilot")
- **MCP:** Zira 자체 데모 서버로만 시험. "not yet with a third-party MCP server". stdio, MCP OAuth, resources·prompts·sampling 미지원
- 연동: v2.0과 같음(일부만 실제 어댑터, 나머지 sandbox), 실제 연결 기록 없음
- 결제: sandbox만. 음성은 앱 안 음성만, 전화·SIP 없음
- 멀티 리전(SG, 시드니, EU, US)과 맞춤 도메인 TLS는 "deployment steps, not part of the zip"
- 배포·실제 고객: 0(zip 기준). 다만 테스트 서버 zira-dev.formee.com이 실제로 떠 있음(12/22 팀 화면 점검에서 확인, 아래 "안 맞는 부분")
- **판정: 코드 일부 동작** (v3.2까지 구현, 화면과 테스트가 있고 테스트 서버도 있지만, AI 제공사·Key Vault·SSO·MCP는 모의 환경에서만, 결제 sandbox, 실제 고객 0)

#### 디자인 시각 자료
- **12/22 zip(`docs/design/`)**
  - **승인된 대시보드 목업 1장**(`Zira_Token_Usage_Dashboard_Mockup.jpg`, 1280×720): "Zira · Token Usage Dashboard", 흰 배경 + 초록 강조, 왼쪽 사이드바(Dashboard, Token Usage, API Key Vault, Cascade Routing, Role Packs, Tenants, Settings), KPI 카드 4개, 기간별 선 그래프, 제공사 도넛, 테넌트×모델 표, "How Tokens Work" 패널. 예시 데이터(가상 회사 Acme Corp 등)
  - **실제 빌드 캡처 14장**(1440×1000, 일부 세로로 김): dashboard, dashboard_example, usage, vault, cascade, dryrun, rolepacks, tenants, settings, notifications, bell, mcp_settings, mcp_approvals, mcp_edit. 목업과 거의 같은 모양으로 구현됨(사이드바에 WORKSPACE 줄 추가)
- **12/16 zip:** Concept 디자인 시안 2장(1280×720, 보라·민트, 메인 화면·관리자 Tenants), User Manual 앱 캡처 2장(1440×900, Sage Linen 초록), 로고 5종(최종안 표시 없음). v3 화면과 모양이 많이 다름(v3.1에서 디자인 시스템을 새로 만듦)
- 사이트 이미지로는 v3 빌드 캡처가 가장 최신. 단 예시 숫자·가상 회사 이름이 들어 있어 그대로 쓰면 실제 사용 실적처럼 보일 수 있음

#### 근거 없거나 문서끼리 안 맞는 부분
- **테스트 서버가 zip보다 앞서 있음:** 12/22 팀이 zira-dev에서 본 사이드바는 "Usage & costs", "AI routing", "WhatsApp", "Builds", "What Zira remembers"가 있고 주소도 `/dashboard`, `/usage` 형식. v3.2 zip 코드는 "Token Usage", "Cascade Routing", WhatsApp·Builds·Memory 메뉴 없음, 주소는 `#/usage` 형식. 서버에 올라간 빌드가 zip보다 새 버전(또는 다른 빌드)으로 보임. 최신본 위치 확인 필요
- **설치 방식:** README "Local-first, Windows PC 한 대" vs v3.1 "Azure Key Vault 없이는 시작 안 함(로컬 개발 제외)", 구현 계획 "Azure 시드니 스테이징", 12/16 Architecture "클라우드 4개 리전". v2.0 때보다 더 엇갈림
- **가격 3벌:** 코드 RM99/299/999(회사당) vs 가격 보고서 RM149/449 + Agency RM1,290 vs Deck $19/$49 좌석당 + Agency $499. 이번 zip도 해결 안 됨
- **대상 고객:** 12/16 문서는 외부 중소기업·에이전시 판매, v3.2 Role Pack·파일럿은 SCEI·Formee AI 내부 사용
- **완성도 표현:** 체크리스트 요구 8번 "100% complete against every requirement"는 스스로 ◐(일부)로 표시. Part 7 한계(모의 호출, 배포는 zip 밖)를 함께 봐야 함
- 기획 문서(Concept, Architecture, 매뉴얼)는 v1.0 기준 그대로라 v2·v3 기능(판단 계층, Vault, Role Packs, 대시보드, MCP)이 문서에 없음
- 체크리스트가 산출물 이름을 "`New Build.zip`"으로 적었는데 받은 파일 이름은 `zira-ai.zip`(내용 차이는 확인 못 함)

#### 업종
- **Across Industries**(사이트 메뉴의 업종 공통 줄, Reception 24/7과 같은 자리). 12/16 사용자 결정 유지
- v3.2 Role Pack이 교육(VET/RTO·HE)과 AI 도구 회사라 Education과도 닿지만, 업종 121개 팩은 그대로라 한 산업에 넣기 어려움

#### 겹침
- **CloseBird(2-42):** Lead generation·Email·WhatsApp·Negotiation·Voice 에이전트, 사람 승인, 협상 상한이 같은 구성. Zira가 이것을 업종 121개와 무료 우선 라우팅 위에 올린 범용판에 가까움
- **AI CRM 에디션:** 에디션들의 에이전트 뼈대(리드, 이메일, WhatsApp, 협상, 음성, 승인함)와 같은 이야기
- **Crew OS(2-10):** "역할별 AI 팀에게 백오피스 일을 맡기고 예외만 사람에게"가 v3 Role Pack(역할별 업무·금지 항목·승인자)과 더 크게 겹치게 됨
- **HR Module(2-15)·LMS·SMS:** 교육 Role Pack과 파일럿 테넌트가 SCEI·SCEI-HE(HR Module과 같은 고객 그룹). 입학·학생 지원·컴플라이언스 역할이 SMS·LMS 영역과 닿음
- **Reception 24/7(2-28):** WhatsApp·이메일 응대, 음성 에이전트가 겹침. 같은 Across Industries 줄
- **Pulse(2-27)·PostHub(2-43):** SNS 게시(Social Publisher)가 겹침
- **BlueGen(2-4):** 리드 찾기와 승인 후 발송이 겹침
- **Watchdog(2-33):** Safety Reviewer·감사 기록·MCP 호출 승인과 기록이 "AI 행동 감독"과 겹침

#### 사이트 배치안
- **권장:** Across Industries 줄(AI CRM, Reception 24/7 옆). 허브에 **새로 추가 필요**
##### Tool row
- name: Zira
- short-name chip: AI command centre
- summary: Say it or type it. Zira picks the right AI agent and the lowest-cost model for the job.
- desc: Zira is one voice button and one text box for writing, email, CRM updates, social posts and lead lists. Pick your industry to load ready-made prompts, see the cost before each job runs, and track tokens and spend by provider on one dashboard. Anything that goes out waits for a person to approve it.
- highlights
  - [Cost shown before it runs, "Each job shows its estimated cost and model before you press Run.", receipt]
  - [See where tokens go, "Track tokens, cost and budget by provider and by client on one dashboard.", chart-pie]
  - [You approve what goes out, "Emails, messages and posts wait for a person to approve them.", shield-check]
- 쓰면 안 되는 주장
  - 평가 결과 숫자("100/100", "277/277", "never fails" 등). sandbox 결과이고 일부는 in-sample
  - AI 제공사 20개·Azure Key Vault·SSO·MCP가 실제로 연결돼 운영 중인 것처럼(모두 모의 환경에서만 시험)
  - SCEI·Formee AI를 고객이나 파일럿 사례처럼(계획만)
  - "Launch"·"50 tenants"·에이전시 파트너(목표만), 경쟁 대비 "100%"·"45 of 63", SOC 2(목표), PDPA·Privacy Act·GDPR "준수", 무료 토큰 비율 70%(목표), 클라우드 4개 리전 운영, Salesforce·LinkedIn·TikTok 연결 운영(sandbox), 특정 AI 모델 이름

#### CEO에게 확인할 것
- 가격 3벌(코드 RM 회사당, 가격 보고서 권장 RM, Deck USD 좌석당) 중 무엇을 쓸지, 사이트 통화(RM vs USD)
- 대상: 외부 판매 제품인지, SCEI·Formee AI 내부용(Role Pack 파일럿)이 먼저인지
- 판매 방식: 고객 PC 설치형(README) vs Azure 호스팅(v3.1·구현 계획)
- 최신본: zira-dev 테스트 서버에 올라간 빌드(WhatsApp·Builds·Memory 메뉴가 있음)가 v3.2 zip보다 새것인지, 그 코드는 어디 있는지
- CloseBird·AI CRM 에디션·Crew OS와의 관계(Zira가 공통 기반인지 별도 판매인지)
- 원본 폴더 위치

#### 가장 큰 리스크
- 범용 AI 명령 센터에 v3에서 AI 비용 관리 콘솔·역할별 업무 자동화(Role Pack)·MCP까지 더해져 범위가 더 넓어졌고, Crew OS·CloseBird·Reception 24/7·AI CRM 에디션과 겹침이 커짐. 그런데 가격 3벌, 설치 방식, 대상 고객(외부 판매 vs 그룹 내부)이 정해지지 않았고, 핵심 연결(AI 제공사, Key Vault, SSO, MCP)이 모두 모의 환경에서만 시험돼 사이트에서 무엇을 약속할지 정하기 어려움. 테스트 서버와 zip 버전이 달라 "어느 것이 최종인지"도 먼저 정해야 함

### 2-45. HomeReel (HomeReel)

#### 읽은 파일
- 경로: 사용자가 12/16 대화에 올린 `HomeReel-20261216T232253Z-1-001.zip`(`HomeReel/Docs` 문서, `HomeReel/Code` 코드 zip·풀린 코드·코드 미리보기 txt, `HomeReel/Logos` png 10장). 대표님 공유 폴더 위치는 확인 안 함. 읽기만 함(실행, 설치, 빌드, 테스트 안 함)
- 문서(Docs, 모두 "FINAL, ready for coding", 파일 속성 12-02): Concept, System Architect, Benchmarking, Stakeholder Deck(각 docx + pdf, `Archive/`에 md), Hardware Compatibility(docx + md), User Manual(docx + pdf 2개 + md). 문서 안 그림 0장
- 코드: zip 11개(세션 순서, 누적) `HomeReel_S1`(파일 30) → ... → **`HomeReel_S11`(최종, 파일 207개, README "complete build (sessions S1–S11 of 11)", `pyproject.toml` version 1.0.0)**. 같은 내용이 `S1_Foundation_code` ~ `S11_Final_Audit_code` 폴더로도 풀려 있음. zip 안 시각 12-02 ~ 12-03(시간대 표시 없음)
- 중복·참고 파일: `HomeReel_S7.zip`과 `HomeReel_S7(1).zip`은 md5가 같은 파일. `*_code_preview_*.txt`는 코드를 글로 펼친 사본(일부 "(1)" 중복). `Code/README.md`는 코드 시작 전 뼈대 안내("It contains no application code")라 최종 상태가 아님
- 정독: Concept 전체, Stakeholder Deck 전체, Benchmarking 앞부분, Hardware Compatibility, User Manual 가격·제공사 부분, S11 README 전체(상태, 층별 설명, 설치, 테스트, 미구현, 알려진 한계), DECISIONS 마지막(D258), 테스트 수

#### 무엇인지
- **폰·카메라로 찍은 짧은 영상 여러 개를 내 컴퓨터에서 한 편으로 잇고 편집해, 자막을 달아 SNS에 올리는 로컬 데스크톱 앱(Windows, Linux, macOS).** 문서 한 줄: "From phone to published, on your own computer, at zero cost."
- 흐름: 폰에서 QR 코드로 같은 Wi-Fi 업로드(일회용 PIN) → HEVC·HDR·옆으로 찍은 영상 자동 보정 → 여러 기기 클립 자동 이어 붙이기(이음매마다 검사) → Whisper로 받아쓰기 → 말로 편집 지시("60초 릴로, 쉬는 부분 빼고, 말레이어 자막") → AI가 편집 계획(JSON)을 쓰고 코드가 검사 → 내보내기 → 미리보기·승인 → 게시
- 구조(README): "Whisper hears, a swappable brain decides (a JSON edit list that code validates), FFmpeg acts"
- **PostHub(2-43)의 바탕 앱.** PostHub 문서가 "Zubair의 기존 데스크톱 앱 HomeReel을 넓힌 제품"이라고 하고, PostHub 코드의 무료 AI 계층은 HomeReel 파일을 이름만 바꿔 복사(PostHub `HOMEREEL_PROVENANCE.md`). 날짜도 HomeReel 문서 12-02, PostHub 문서 12-03
- CRM이 아님. 고객 기록·파이프라인 없음
- 용어: Whisper = 음성 받아쓰기 모델, FFmpeg = 영상 처리 도구, Ollama = 내 컴퓨터에서 AI 모델을 돌리는 프로그램, brain = 편집 계획을 쓰는 AI 모델

#### 누구를 위한 것인지
- Concept: 소상공인(제품 클립 여러 개 → 3개 언어 자막 릴), 1인 크리에이터·팟캐스터, 마케팅팀·에이전시(브랜드 키트, 템플릿, 일괄 처리), 교육자, 영상을 밖에 올리기 어려운 팀, 개발자
- 시장: 말레이시아·싱가포르 중심(Deck "Reach customers across Malaysia, Singapore and the region"), 자막·메뉴 언어 영어·중국어·말레이어
- 실제 고객·베타: 없음

#### 핵심 특징
- **비용 0(문서의 "hard promise"):** 무료 클라우드 3곳(Gemini → Groq → OpenRouter `:free`)을 사용자 본인 무료 키로 돌려 쓰고, 다 막히면 내 컴퓨터의 로컬 AI(Ollama)가 계속 처리. 유료 키·구독·선불 크레딧 없음. 유료 제공사는 "Free-only" 모드를 끄면 보이는 선택 사항
- **로컬 전용:** "No HomeReel servers, no HomeReel account". 영상·자막·설정은 내 컴퓨터에만. 밖으로 나가는 것은 연결한 무료 AI로 보내는 글과 승인한 게시뿐. 앱 API는 이 컴퓨터(loopback)에서만 접속 가능
- **승인 후 게시:** 기본으로 켜짐. 승인은 그 파일·문구·계정에 묶이고, 고치면 승인이 풀림
- **자동 이어 붙이기:** 다른 폰·카메라·크기·프레임 속도의 클립을 한 편으로. 이음매마다 5가지 검사(길이, 소리 끊김, 검은 화면, 멈춤, 싱크), 실패하면 전체 다시 인코딩
- **쉬운 설치 목표:** 한 번에 설치, 첫 실행 때 컴퓨터를 보고 AI 모델 자동 선택, 명령줄·설정 파일 없음. 목표 "16 GB 노트북에서 내려받기부터 첫 영상까지 10분 안"

#### 주요 기능
- 가져오기: QR Wi-Fi 업로드(주 방법), USB·SD 카드(GoPro, AVCHD, Sony XAVC), 감시 폴더, 사무실 공유 드라이브(SMB), 내 Instagram 릴(데이터 내보내기 또는 공식 API, 남의 릴 다운로드 없음)
- 편집: 쉬는 부분·군말 제거, 하이라이트, 줌, 내 B-roll, 브랜드 키트(로고, 인트로·아웃트로, 글꼴), Piper 음성 내레이션, 소리 정리, 음악 자동 볼륨 낮춤
- 내보내기: MP4, MOV, HEVC, WebM, ProRes, GIF, MP3/WAV. 9:16, 1:1, 4:5, 16:9, 최대 4K. GPU 인코딩(없으면 CPU)
- 자막: 영어, 중국어 간체·번체, 말레이어. 파일(SRT/VTT), 켜고 끄는 자막 트랙, 화면에 입히는 자막
- 게시: YouTube, Instagram, Facebook Pages, LinkedIn은 공식 API로 승인 후 게시·예약. X·TikTok은 올릴 파일만 준비(X API는 유료, TikTok 공개 게시는 심사 필요). 로컬 달력 + `.ics` 내보내기
- 분석(로컬): AI 모델별 성공률·속도·쿼터 사용, 게시 결과. 밖으로 보내지 않음
- 코드 세션(README, 모두 완료): S1 기반·규칙 → S2 가져오기 → S3 보정 → S4 이어 붙이기 → S5 받아쓰기 → S6 AI(무료 3곳 + 로컬) → S7 편집·내보내기·자막 → S8 게시 → S9 분석 → S10 화면·하드웨어 감지·설치 파일 준비·로그인 → S11 최종 점검

#### 가격 한눈에 보기
- **폴더 안 가격:** 없음 (HomeReel 판매 가격·요금제 없음. 문서는 "zero cost", "no subscriptions"만 강조하고, 사용자가 유료 AI를 켤 때의 제공사 요금 안내만 있음)
- **사이트 표기:** 피그마에 없음(새로 추가할 제품) → 가격 미정 / Talk to Our Team. CRM이 아니므로 CRM 출시 임시가는 쓰지 않음

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **HomeReel** | 가격 미정 | Talk to Our Team | Talk to Our Team | - | - | 폴더 가격 없음. 문서는 무료 앱처럼 설명 → 판매할지, 무료 배포할지 Zubair 확인 |

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보:** 없음. Benchmarking "Monthly cost of the default setup: $0"(사용자 쪽 AI 비용)
- 숫자 소구점(문서 주장): 무료 AI 3곳 + 로컬 1곳, 자막 언어 4개, 게시 플랫폼 4개 + 파일 2개, 최대 4K, 16 GB 노트북 기준, 디스크 약 20 GB, "10분 안에 첫 영상"(목표, README도 "needs a real non-technical tester"라고 적음), Concept 성공 기준 "8개 폰 클립 → 한 편의 9:16 릴, 3개 언어 자막, 수동 편집 없음"
- Deck 문구 "Three free logins, run as much as you want, forever free."(무료 등급은 제공사가 바꿀 수 있다는 단서 같이 있음)

#### 규정/컴플라이언스 주장
- 플랫폼 약관: Instagram은 내 릴만(스크래핑·제3자 다운로더 없음), TikTok 공개 게시는 심사 필요해 파일 내보내기, X API 유료라 파일 내보내기
- 무료 등급 공정 사용: 제공사마다 한 사람 한 계정, 무료 한도를 늘리려 계정을 여러 개 만들지 않음
- 개인정보: Gemini 무료 등급은 보낸 내용을 Google 제품 개선에 쓸 수 있어 앱이 알림(문서 주장)
- 음악·B-roll 저작권: 내 자료만, 라이선스 검사(Chromaprint)는 로드맵
- 법률 검토 표시, 인증 주장 없음. 접근성(키보드, 스크린 리더, 48 px 버튼)은 목표·코드 항목으로만

#### 코드 실제 상태
- 스택: Python FastAPI(내 컴퓨터 안에서만 접속) + 로컬 화면(GUI 정적 파일), FFmpeg, whisper.cpp, Ollama, SQLite. 설치 파일 준비 스크립트(Windows `.exe`·`.msix`, Linux AppImage·Flatpak, macOS `.dmg`)는 있으나 서명된 설치 파일은 폴더에 없음. Python 앱 약 26,000줄 + 테스트 약 11,600줄
- **테스트(직접 셈): 테스트 함수 685개(파일 60개), parametrize 38곳.** README "874 tests ... 873 passed, 1 skipped, 0 failed"(Linux, FFmpeg 6.1.1, whisper.cpp 직접 빌드). parametrize로 늘어나는 수를 더하면 이 정도 규모(정확한 확장 수는 따로 세지 않음). 직접 실행 안 함
- README 스스로: 기능 25개 중 **17개 완료, 2개 일부, 6개 미구현**(스마트 리프레이밍은 가운데 자르기로 대신, 실시간 미리보기, 타임라인 편집 화면, AI 2개 나란히 비교, 플러그인, 음성 명령, 음악 라이선스 검사, 여러 사용자). 최종 점검 11항목 중 9개 충족, 2개 일부(그중 하나는 "10분 테스트는 실제 비전문 사용자 필요")
- 게시: API 테스트는 "scripted brain and platforms"(가짜 AI·가짜 플랫폼)로 돌림. 실제 계정으로 게시한 기록 없음
- FFmpeg 7.x에서는 확인 안 됨(README "should be confirmed on a 7.x machine")
- 테스트 서버: 있음, `home-reel-dev.formee.com`(12/16 받음, 1장 표, 열어 보지 않음)
- 실제 고객: 0
- **판정: 코드 일부 동작** (11세션 완료, 테스트 수가 README와 비슷한 규모, 실제 FFmpeg·Whisper 테스트 포함. 단 기능 6개 미구현, 게시는 가짜 플랫폼으로만 테스트, 서명된 설치 파일·실제 게시·고객 0)

#### 디자인 시각 자료
- **화면 캡처·목업 없음.** 문서 docx·pdf 안 그림 0장. 화면은 GUI 코드(`src/homereel/gui/static`)를 실행해야 볼 수 있음
- **로고 5장**(`Logos/`): Combined_A(1280×720, 집 모양 안에 필름 릴 + "HomeReel" 글자, 분홍→보라 그라데이션), Icon_A·B(1024×1024), Wordmark_A·B(1280×720). 최종안 표시 없음
- **SNS용 그래픽 5장**: Cover_Wide(2400×800), Post_Square·Profile_Background·Profile_Circle(1080×1080), Story_Vertical(1080×1920)
- 분홍·보라 색은 우리 Pulse 계열 색과 혼동될 수 있음

#### 근거 없거나 문서끼리 안 맞는 부분
- `Code/README.md`(뼈대, "no application code")와 S11 README("complete build")가 같은 폴더에 있음. 최종은 S11
- AI 모델 이름(예: "Nemotron 3.5 Bolt E4B", "Gemma 4", "NVIDIA Muse Glimmer 30B")과 무료 한도는 문서 기준, 여기서 검증 안 함
- "complete build"지만 스스로 기능 6개 미구현, 10분 테스트 미실시라고 적음
- PostHub와 같은 무료 AI 계층·같은 게시 방식(4개 직접 + X·TikTok 파일)을 쓰는데 이름·폴더가 따로 있음. 둘의 관계(HomeReel이 계속 팔릴 제품인지, PostHub로 대체되는지) 문서에 없음

#### 업종
- SNS 영상 편집·게시 도구: 허브 8개 산업 중 **Sales and Marketing** 단독 제품(AI CRM 에디션 아님). 12/16 사용자 결정

#### 겹침
- **PostHub(2-43):** 가장 깊게 겹침. PostHub가 HomeReel을 넓힌 제품이라 무료 AI 계층(Gemini → Groq → OpenRouter → Ollama), 승인 후 게시, YouTube·Instagram·Facebook·LinkedIn 직접 게시와 X·TikTok 파일 준비가 같음. 차이: HomeReel은 **여러 클립 이어 붙이기·편집**이 중심이고 자막 4개 언어(EN·ZH·MS), PostHub는 **파일 1개를 여러 SNS(아시아 플랫폼 포함)에 올리기**가 중심이고 CJK 자막·음성 명령이 있음
- **Pulse(2-27):** "SNS 영상 만들어 게시"가 겹침. Pulse는 AI로 콘텐츠를 생성하는 클라우드 서비스, HomeReel은 내가 찍은 영상을 내 컴퓨터에서 편집
- **Zira(2-44):** 무료 AI 먼저 쓰고 로컬 모델로 넘어가는 방식, SNS 게시 에이전트가 비슷함

#### 사이트 배치안
- **권장:** Sales and Marketing 단독 제품(PostHub, Pulse 옆). 허브에 **새로 추가 필요**. PostHub와 둘 다 올리면 차이(이어 붙이기·편집 vs 여러 SNS 게시)를 문구로 나눠야 함
##### Tool row
- name: HomeReel
- short-name chip: Video editor
- summary: Turn phone clips into one captioned video on your own computer.
- desc: HomeReel joins clips from different phones and cameras into one video, cuts pauses, adds English, Chinese and Malay subtitles, and exports every shape. You approve each version before it is posted to YouTube, Instagram, Facebook Pages or LinkedIn.
- highlights
  - [Clips joined into one video, "Clips from different phones and cameras are matched and joined, with a check at every join.", film]
  - [Subtitles in four scripts, "English, Simplified and Traditional Chinese, and Malay, as files or burned in.", languages]
  - [Nothing posts without you, "Each version waits for your approval before it goes out.", shield-check]
- 쓰면 안 되는 주장: "forever free"·"zero cost"를 보장처럼(무료 등급은 제공사가 바꿀 수 있음), "10분 안에 첫 영상"(목표, 실제 테스트 전), 특정 AI 모델 이름, TikTok·X 자동 게시(파일만), 실제 고객·게시 성과, 스마트 리프레이밍·음성 명령 등 미구현 기능

#### CEO에게 확인할 것
- HomeReel과 PostHub를 따로 팔지, PostHub가 HomeReel을 대체하는지(또는 HomeReel을 PostHub의 편집 기능으로 합칠지)
- 가격(폴더에 없음) 또는 무료 배포인지
- 로고 최종안, 원본 폴더 위치

#### 가장 큰 리스크
- PostHub와 기반·게시 방식이 같고 이름만 다른 두 제품이 같은 Sales and Marketing 줄에 놓이면 방문자가 차이를 알기 어려움. 실제 게시·서명된 설치 파일·고객은 아직 0

## 3. 사이트 구성 제안 (제품 전체)

### 3-1. 산업별 묶음 제안

| 산업 | 지금 data.js | 제안 |
|---|---|---|
| Security | bigbrother, security-watchdog | BigBrother(카메라 AI) + **Aegis 추가**(로봇 + 관제). Watchdog은 빼서 따로 (아래) |
| AI governance (새 산업, 이름 CEO 확인) | 없음 | Watchdog. 업종과 상관없는 제품이라 한 산업에 묶기 어려움. 새 산업을 안 만들면 Security에 두되 문구는 반드시 수정 |
| Health | aged-care-platform, ai-human-rights-stack | **하나로 합치기.** Aged Care Build의 실제 내용이 곧 AI Human Rights Stack. `aged-care-platform`은 내용이 없는 자리 표시용이라 삭제 또는 Human Rights Stack으로 통합 |
| Childcare | childcare-humanoid-robotics | 유지. 이름을 "Childcare Support Robot"처럼 쉬운 말로 바꾸는 안 |
| Education | lms, sms, lumina-for-kids, grading, course-design | LMS와 SMS는 같은 기관용 한 쌍이라 **세트로 소개**(번들 이미 있음). Marking & Grading, Course Design은 별도 폴더가 없고 LMS 안 기능과 겹침: LMS 하위 기능으로 합칠지 CEO 확인 |
| Sports | primeform | Primeform(선수 손안의 앱) + **Sportsman 추가**(구장 위의 시스템) |
| Real Estate | plotara | 유지, 설명 전면 교체 |
| Sales and Marketing | bluegen, pulse | 유지, BlueGen 설명 교체. Pulse는 우리 제품이라 외부 링크 + 자체 가격 유지 (2-27) |
| HR | hr-module, crew-os | HR Module은 유지 (실제로는 SCEI 사내 HR 포털 재구축 빌드, 2-15). **Crew OS는 업종 횡단 제품** (HR Manager는 22개 역할 중 하나)이라 HR과 HR bundle에 둘지, Operations 같은 별도 자리로 옮길지 확인 (2-10). 참고: Watchdog의 HR 감독, Childcare 노동권 매뉴얼이 HR과 연결될 수 있음 |

12/08 결정 (새 13개 폴더, 전부 허브에 없음): **새 산업은 만들지 않음.** 허브 산업 8개 유지

| 산업 | 새 제품 | 배치 |
|---|---|---|
| Sales and Marketing | **AI CRM 에디션 7개** (BuildPulse, CarePulse, EduPulse CRM, EstatePulse, HospitalityPulse, RetailPulse, KinderPulse CRM), Reception 24/7, SoloPilot, Picker(임시) | CRM은 툴 7개를 따로 늘어놓지 않고 "AI CRM" 툴 하나 안에서 업종 에디션을 고르는 방식. Retail, Hospitality, Construction 에디션은 여기에만 있음. Reception 24/7은 업종 횡단 AI 프런트 데스크(Health 교차 노출). SoloPilot은 내부용으로 결정되면 제외. Picker는 소비자 마켓플레이스라 Pulse처럼 외부 링크형 검토 |
| Health | ClinicOS (+ CarePulse 교차 노출) | ClinicOS(클리닉 AI 접수)는 Health 소속. CarePulse는 기본 위치 Sales and Marketing, Health 페이지에도 표시. ClinicOS와 Reception 24/7은 정체가 거의 같아 하나만 올리거나 역할을 나눠야 함 |
| Education | (EduPulse CRM 교차 노출) | 학생모집 CRM. 허브 SMS와 문의·입학·수납 업무가 겹쳐 경계 결정 필요 |
| Childcare | (KinderPulse CRM 교차 노출) | Childcare의 첫 소프트웨어 툴 (지금은 로봇 1개뿐). 성격은 CRM보다 운영 시스템(CCS 수납, 출석, 비율)에 가까움 |
| Real Estate | (EstatePulse 교차 노출) | Plotara(사는 사람 쪽) 옆에 중개사무소 쪽 CRM으로 표시 |
| Security | Iceman | 도로공사 현장 휴머노이드. Aegis(경비 로봇 + 관제)와 "work-zone safety"로 구분 |

- 결과: Sales and Marketing 툴이 2개(BlueGen, Pulse)에서 최대 7개 자리(BlueGen, Pulse, AI CRM, Reception 24/7, SoloPilot, Picker)로 늘어남. CRM 에디션을 툴 7개로 따로 펼치면 13개가 되므로 "AI CRM" 하나로 묶는 것이 전제
- 허브 반영 시 필요: 한 툴을 여러 산업 페이지에 보여주는 교차 노출(지금 `data.js`는 툴 하나가 산업 하나에만 속함), AI CRM 툴 페이지 안 에디션 선택
- 이름: "~Pulse" 이름은 대표님이 만든 그대로 씀 (12/08). 우리 Pulse와 이름이 겹치는 점은 Sales and Marketing 안에서 설명 문구로 구분
- (참고) 12/05 안: Retail, Hospitality, Construction 새 산업 3개를 만들고 CRM을 업종별로 흩는 안이었음. 12/08 결정으로 대체

12/08 CRM 폴더 반영 (`Others_CRM_261208`, CRM 12개)

| 산업 | AI CRM 에디션 / 교차 노출 | 메모 |
|---|---|---|
| Sales and Marketing | **AI CRM 에디션 12개**: BuildPulse, CarePulse(의료), EduPulse CRM, EstatePulse, HospitalityPulse, RetailPulse, KinderPulse(폴더·코드 이름은 "CarePulse", 12/09 표기 결정), **Logistics CRM, Kinetic Recreation Cloud, MarketPulse, Well-being & Fitness CRM, Defence CRM** | 새 산업 없음(12/08 결정 유지). MarketPulse는 업종 없는 기본형이라 에디션 목록의 "General" 자리. **MarketPulse는 우리 Pulse와 이름·SNS 콘텐츠 기능이 겹쳐 Pulse 관계 확정 전 공개 보류 권장** |
| Health | CarePulse(의료) 교차 노출 | 12/08 새 빌드는 요양이 빠지고 병원·GP·치과·allied health 중심 |
| Education | EduPulse CRM 교차 노출 | 변동 없음 |
| Childcare | KinderPulse CRM 교차 노출 | 12/09 결정으로 표기는 KinderPulse(대표님 폴더·코드 이름은 "CarePulse"). 의료 CarePulse(Health)와 표기상 구분됨 |
| Real Estate | EstatePulse 교차 노출 | 변동 없음 |
| Sports | **Recreation CRM(Kinetic), Well-being & Fitness CRM 교차 노출 검토** | 12/09 결정: 두 개를 별개 에디션으로 둠(대표님 목록·구글 폴더도 따로). Recreation = 코트·트레일·공원·액티비티, Fitness = 헬스장·PT·스튜디오 |
| Security | **Defence CRM 교차 노출 검토** | 방산 판매 자격·법률 검토 전에는 "Talk to our team" 문의형 권장 |
| (교차 노출 없음) | Logistics CRM, HospitalityPulse, RetailPulse, MarketPulse | 허브에 물류·숙박·리테일 산업 없음 |

- 에디션 12개를 툴 12개로 펼치지 않고 "AI CRM" 툴 하나 안에서 고르는 12/08 전제 유지
- 툴 페이지(`tool.html?id=...`)를 에디션마다 만들 경우, 각 섹션 "사이트 배치안"의 Tool row·Tool page를 그대로 쓸 수 있음(카피는 영어)
- 12/09 추가 **Financial and Accounting CRM(Pulse Ledger, 2-35)**: 12/08 결정대로면 AI CRM 13번째 에디션. 다만 회계 소프트웨어라 v4 메뉴 시안의 "Across industries"(업종 공통) 줄에 따로 두는 안을 제안
- 12/09 추가 **AgriCore CRM(2-36), AutoPulse(2-37)**: 12/08 결정대로 AI CRM 에디션(농업, 자동차). 허브에 맞는 산업이 없어 교차 노출 없음
- 12/10 추가 **Tessera IT CRM(2-38)**: 12/08 결정대로 AI CRM 에디션(IT 서비스). 교차 노출 없음
- 12/10 추가 **LegalCRM(2-39), Marine and Aquatic CRM(2-40)**: AI CRM 에디션(법률, 해양·수산). 교차 노출 없음(Marine의 다이브 센터는 수영장·수영 강습이 아니라 Sports에 맞지 않음)
- 12/10 추가 **Sports CRM(2-41)**: AI CRM 에디션 + Sports 교차 노출 검토. 단 Primeform과 클럽 운영·고객·가격이 겹쳐, 교차 노출하면 스폰서·갱신·미납 독촉 같은 영업·수익 쪽으로 역할을 좁혀 설명해야 함(2-41 겹침)
- 12/10 추가 **CloseBird(2-42), PostHub(2-43)**: CRM이 아닌 단독 제품. Sales and Marketing의 단독 도구로(AI CRM 에디션 목록 아님). PostHub는 Pulse와 겹침(2-43 겹침), CloseBird는 AI CRM 에디션들의 공통 기반일 수 있음
- 12/16 결정 **Across Industries**(업종 공통): 사이트 메뉴의 "ACROSS INDUSTRIES" 줄과 같게, **Reception 24/7(2-28)**을 Sales and Marketing에서 옮기고 새 제품 **Zira(2-44)**를 넣음. 둘 다 특정 산업 전용이 아님. Zira는 업종 121개 중에서 골라 쓰는 범용 AI 명령 센터
- 12/16 추가 **HomeReel(2-45)**: CRM이 아닌 단독 제품. Sales and Marketing의 단독 도구로(사용자 결정). PostHub(2-43)의 바탕 앱이라 둘을 나란히 둘지, 하나로 합칠지 CEO 확인(2-45 겹침)

### 3-2. 겹치거나 중복되는 제품

- **BigBrother vs Watchdog vs Aegis(Iron Man):** 이름에 "보안"만 같고 실제로는 셋 다 다름
  - BigBrother: 고정 CCTV 영상을 AI로 분석 (주유소)
  - Aegis: 움직이는 로봇 + 사람 관제센터 서비스. 단 Aegis의 "Platform only" 플랜(고객 카메라에 AI 분석, A$25/카메라/월)은 BigBrother와 거의 같은 제안이라 경계를 정해야 함 (카메라 AI는 BigBrother로 넘기는 안 추천)
  - Watchdog: 카메라나 물리 보안이 아니라 **AI 에이전트 감독**. 셋 중 겹침이 가장 적음
- **Primeform vs Sportsman:** 둘 다 "30 sports"를 내세우지만 종목 목록이 다르고 서로 언급이 없음. Primeform = 선수, 코치가 어디서나 쓰는 앱, Sportsman = 구장에 설치하는 장비 + 소프트웨어. "30 sports" 문구는 Primeform에서만 쓰고(그것도 "built for 30 sports"로), Sportsman은 구장 운영으로 소개
- **Lumina vs Childcare Robot:** 연령대(3~6세)와 부모 보고, 아동 개인정보 법이 겹침. 하지만 앱 vs 로봇 서비스라 별도 유지. 아동 개인정보 문구(동의, 부모 확인)는 두 페이지가 같은 말을 쓰게 맞출 것
- **Aged Care platform vs AI Human Rights Stack:** 같은 제품. 위 표대로 하나로
- **LMS/SMS vs 기존 Education 툴:** LMS 안에 AI 채점(두 번 검토), 채점 대기열, 루브릭, 과목 13주 초안 생성이 들어 있어 허브의 Marking & Grading, Course Design과 중복. 별도 툴로 계속 팔지, LMS 기능으로 보여줄지 결정 필요
  - 12/04 확인: Marking & Grading은 **LMS Part 3 채점 기능 그 자체**라 LMS 없이 못 돎 (과제, 제출, 루브릭, 공개가 모두 LMS와 SMS에 있음). 지금 허브는 LMS 툴 페이지의 "Marking assist"와 Grading 툴 페이지가 같은 내용을 두 번 말함
  - Course Design은 별도 폴더(`Course guide`, 단일 HTML 프로토타입)가 있어 Grading보다 독립성이 큼. 다만 LMS의 과목 초안(unit_draft, assessment_generate)과 같은 엔진인지는 확인 필요
- **Crew OS vs Watchdog:** 개념이 가장 많이 겹침 (사람 승인, 킬 스위치, 해시 체인 감사 로그, 업종 템플릿). Crew OS = AI 팀을 만들어 일을 시킴, Watchdog = 그런 AI 에이전트를 감독. Watchdog을 Crew OS의 감독 레이어로 붙일 계획인지 확인
- **Crew OS vs BlueGen:** 같은 스택(자체 서버 오픈웨이트 모델), 같은 고객 업종(어린이집, 요양, 리테일, 칼리지). 제안서상 Crew OS는 BlueGen 다음 프로젝트
- **HR Module vs Crew OS:** HR bundle로 묶여 있지만 성격이 다름 (사내 HR 포털 vs AI 백오피스 팀)
- **Pulse 플랜 이름:** Pulse도 Basic / Standard / Premium을 쓰지만 가격과 내용이 허브 공통 플랜과 다름. 가격표에서 "Own plans on the Pulse site" 안내 유지
- **휴머노이드 로봇 3형제 (Childcare, Aegis, Sportsman):** 같은 업체 후보(Unitree 등), 같은 "아이·사람 근처 안전" 문제, 셋 다 실제 로봇 0대. 사이트에서 로봇 사진, 업체명, 성능 숫자는 셋 다 빼고 같은 원칙("people stay in charge")으로 쓰기
- **카메라 AI 공통:** Human Rights Stack(현장 블러), BigBrother, Aegis, Sportsman 모두 카메라 영상 AI. "얼굴 인식 안 함", "영상은 현장에 남음" 같은 약속을 제품마다 다르게 쓰지 않도록 정리
- **SCEI:** LMS, SMS의 실제 대상이고 Watchdog 첫 파일럿, Aegis 시험 감독, Lumina 파일럿 학교로 반복 등장. 사이트에 SCEI 이름을 쓸지 한 번에 정하기

12/05 추가 (새 13개 폴더)
- **"~Pulse" CRM 7개 vs 우리 Pulse:** BuildPulse, CarePulse, EduPulse, EstatePulse, HospitalityPulse, RetailPulse, KinderPulse 모두 이름이 우리 팀 실제 운영 제품 Pulse(AI 소셜미디어)와 겹치고, 7개 모두 소셜 콘텐츠 생성·예약 게시 모듈이 있어 기능도 겹침. 가장 큰 공통 문제
  - 같은 시리즈 근거: HospitalityPulse 코드 `hookset.py`가 Retail·Estate·Edu·Kinder·Care·Build Pulse 기본값을 함께 정의, RetailPulse 코드가 스스로 "Pulse family", BuildPulse 안에 EstatePulse·EduPulse·CarePulse 업종 팩이 들어 있음
  - 결정 필요: Pulse 패밀리 브랜드로 공식화할지, 이름을 바꿀지, 소셜 기능은 Pulse 연동으로 대체할지
- **EduPulse 정본:** `CRM_EduPulse` 폴더 앱과 BuildPulse 안 `app/verticals/education.py` "EduPulse pack"이 따로 있음
- **EduPulse vs SMS:** 문의·입학·수납 앞단 업무가 크게 겹침
- **EstatePulse vs Plotara:** 같은 Real Estate, 반대 쪽 사용자(중개사무소 vs 구매자). 시세 추정, 투자자 지표, 매물 데이터가 겹치고 둘 다 중개사무소에 팔려 함
- **KinderPulse vs Childcare Support Robot:** 같은 어린이집 고객. 소프트웨어 vs 로봇 서비스라 별도 유지 가능. 아동 사진·개인정보 문구는 Lumina, Childcare Robot과 맞출 것
- **ClinicOS vs Reception 24/7 vs Crew OS Receptionist:** 셋 다 "24시간 AI 접수". ClinicOS = 의료 전용 + 사람 콘솔, Reception 24/7(코드명 Project Concierge) = 업종 횡단 + "사람에게 안 넘김", Crew OS = "예외는 사람에게". 한 사이트에 두면 메시지가 충돌. CarePulse(병원 CRM)도 같은 Health
- **Iceman vs Aegis:** Iceman은 Aegis 코드(`aegis_common`)를 옮겨 만든 형제 프로젝트. Aegis = 경비·시험 감독, Iceman = 도로공사 현장 노동. 둘 다 마블 영웅 이름이라 상표 문제도 같음. 예전 허브 시안의 Iceman 장면(냉동창고 온도 감시)은 틀린 추측
- **SoloPilot vs Crew OS, Pulse, BlueGen:** "AI 에이전트 팀 + 사람 승인"은 Crew OS와, Marketing loop는 Pulse와, Sales loop는 BlueGen과 겹침
- **AI 디지털 직원 개념:** RetailPulse·HospitalityPulse의 디지털 직원, Reception 24/7의 AI 3개, SoloPilot 에이전트 56개가 Crew OS와 같은 이야기. 허브에서 "AI team" 표현을 어느 제품의 것으로 쓸지 정리
- **Picker:** 기존 제품과 직접 겹침 없음. 유일한 소비자 마켓플레이스라 허브 B2B 툴과 성격이 다름

12/08 추가 (Others_CRM_261208, CRM 12개)
- **MarketPulse vs 우리 Pulse (가장 큼):** 이름("Pulse CRM family"), 분홍 "Pulse" 워드마크, 에이전트 7 Campaign Content Generator(FB·IG·TikTok·LinkedIn 게시물·릴스 대본·캡션), 콘텐츠 캘린더 + 승인 후 예약 게시. Pulse의 핵심과 같은 일. 차이는 MarketPulse가 CRM 중심이고 이미지·영상 생성 코드는 없음(2-22)
- **MarketPulse vs BlueGen vs SoloPilot:** 리드 수집·점수·배정·승인 발송(BlueGen), 1인 사업자 콘텐츠·리드·예약·견적(SoloPilot)과 기능 묶음이 거의 같음. 대상 규모만 다름(SoloPilot 1인, MarketPulse 3~25명)
- **CarePulse(의료) vs KinderPulse(어린이집):** 대표님 폴더·코드에서는 둘 다 "CarePulse"인 다른 제품. 12/09 결정으로 문서·허브 표기는 어린이집 = KinderPulse(2-6, 2-17)
- **Kinetic vs Well-being & Fitness CRM:** 둘 다 "Recreational CRM"의 웰빙·피트니스 모듈을 다루지만 코드·에이전트 수(15 vs 13)·자율 수준(L0~L4 vs L0~L3)·가격이 모두 다름(2-18, 2-34). (12/09 추가 확인) Fitness Concept v2가 스스로를 "Unified, multi-tenant Recreational CRM"의 한 모듈로, 레크리에이션 모듈을 "Recreational module (sister)"로 부르고, Kinetic Concept는 "Module 1 Well-being & Fitness · Module 2 Recreation"를 함께 다룸. 즉 같은 제품 설계(코어 + 모듈 2개) 아래 Kinetic = 전체를 넓고 얕게, Fitness CRM = 모듈 1만 깊게 만든 **병렬 빌드**로 보임(둘 다 12/06 저녁 생성, Fitness가 Kinetic 코드를 가져다 쓴 흔적 없음). 한쪽이 다른 쪽의 업데이트판이라는 근거는 없음. **12/09 결정: 별개 에디션으로 정리**(Recreation = Kinetic, 레크리에이션 중심 / Fitness = 2-34) Primeform(선수·클럽), Sportsman(구장 장비)과도 Sports 안에서 구분 필요
- **Defence vs Aegis·BigBrother·Iceman:** 같은 Security 후보. Defence는 방산 업무 소프트웨어(수출 통제, 탄약, 정비), 나머지 셋은 하드웨어·카메라. 기능 겹침은 적고 고객층이 겹칠 수 있음
- **Logistics vs Defence:** 같은 날(12/07) 같은 틀의 가격 문서(환율 USD 1 = RM 4.10, 사용자당 3단계 + 최소 10명 + 구축 US$30,000부터 + 격리 수준 유료). 통관·위험물과 수출 통제·탄약이 일부 겹침
- **CRM 12개 공통 뼈대:** 기능 스위치(고객사·지점·역할·사용자), 자율 수준 + 승인 대기열, AI 예산 상한, AI 없이 규칙 기반 대체, 테넌트 격리(PostgreSQL RLS), 감사 기록. 표준 에이전트 이름(Lead Generation, Email, WhatsApp, Negotiation, Voice)이 BuildPulse·EstatePulse·KinderPulse·Logistics·Kinetic·MarketPulse·Fitness에 반복. 같은 지시문으로 업종만 바꿔 만든 시리즈로 보임
- **코드베이스 교체:** BuildPulse, CarePulse(의료), HospitalityPulse(v1.3), RetailPulse(2.0, 세 번째), KinderPulse(12/05 빌드 이름 "CarePulse")는 12/04 이후 코드를 새로 짬. EstatePulse만 1.0 확장, EduPulse는 코드 변경 없음
- **Zira vs CloseBird vs AI CRM 에디션 vs Reception 24/7 (12/16):** Zira의 Lead generation·Email·WhatsApp·Negotiation·Voice 에이전트와 사람 승인은 CloseBird·AI CRM 에디션과 같은 구성. Reception 24/7과는 WhatsApp·이메일 응대와 음성이 겹치고, 둘 다 Across Industries 줄에 놓임. Pulse·PostHub(SNS 게시), Crew OS(말로 시키는 AI 백오피스)와도 겹침. Zira가 이들의 공통 기반인지, 따로 파는 범용판인지 CEO 확인 (2-44)
- **HomeReel vs PostHub vs Pulse (12/16):** PostHub는 HomeReel을 넓힌 제품(PostHub 문서 주장, 무료 AI 계층 코드 복사). 무료 AI 4단계, 승인 후 게시, YouTube·Instagram·Facebook·LinkedIn 직접 게시와 X·TikTok 파일 준비가 같음. HomeReel은 여러 클립 이어 붙이기·편집, PostHub는 파일 1개를 여러 SNS에 올리기가 중심. Pulse는 AI로 콘텐츠를 만드는 클라우드 서비스. HomeReel을 따로 팔지, PostHub로 대체·통합할지 CEO 확인 (2-45)

### 3-3. data.js 수정 목록 (제안만, 아직 수정 안 함)

추가
- `aegis` (Security): Aegis. "Iron Man"은 코드네임이라 절대 노출 금지
- `sportsman` (Sports): Sportsman

합치기 / 삭제
- `aged-care-platform` → `ai-human-rights-stack`으로 통합 (Aged Care 산업 카피는 Human Rights Stack 기준)

이름, 위치 변경
- `security-watchdog` → 새 산업(AI governance 등)으로 옮기고 slug `watchdog` 검토. 이름 "Watchdog"
- `bigbrother`: 대외 이름 CEO 결정 전까지 짧은 이름 칩은 "Site Safety AI" 등 중립 표현 안
- `childcare-humanoid-robotics`: 표시명 "Childcare Support Robot" 안
- `grading`, `course-design`: LMS와 관계 결정 후 유지 또는 LMS 하위로

문구 교체 (지금 문구가 사실과 다름, 가장 급함)
- `security-watchdog`: "AI watchdog for your security / flags unusual activity" → "Oversight for the AI agents running your business."
- `plotara`: "see what can be built on it and spot the risks" (부지 개발 분석, 기능 없음) → 구매자용 부동산 정보 플랫폼 설명
- `bluegen`: "only spends time on real, reachable leads" (실제 검증 없음) → 리드 정리 + 사람 승인 아웃리치
- `sms`: "school or college" → "higher education providers"
- `lms`: 너무 얇음 → 고등교육 LMS + AI 채점·튜터 (사람 승인)
- `primeform`: "covering 30 sports" → "built for 30 sports"
- `bigbrother`: "AI video security and monitoring" → "AI camera safety for service stations."
- 산업 desc 숫자: Plotara 하이라이트의 "One of 15 AI tools across eight industries"는 추가, 삭제 후 숫자가 바뀌므로 숫자 없이 쓰거나 다시 셀 것

12/04 추가 (허브에 이미 툴 페이지가 있는 4개, 코드에 없는 기능을 말하는 문구)
- `hr-module`: AI 메일 작성, 행사·교육 AI 제안, 리뷰 어시스턴트, 계정 간 회사 전환은 코드에 없음. Yejin의 FME_HR-Tool 디자인(미래 화면)에서 온 문구로 보여 출처 구분 필요. 맞는 문구: match score 0~100, 지각·초과 근무 표시, 휴가·출장·초과근무·경비 결재, 리뷰 리마인더
- `crew-os`: 조직도와 업종 표의 역할(Compliance, Room leader, Aged care Accountant, Colleges Timetabling·Accountant)을 템플릿에 있는 이름으로 교체. "Weak areas retrained"(미구현), "Limits per agent"(실제는 워크스페이스 단위), "Approve in a tap"(UI 없이 CLI만) 수정
- `course-design`: 승인 게이트, "Accreditation package ready to submit", Word 내보내기, "live job ads"는 원본에서 목업이거나 삭제된 기능. AI 예시 답변의 "SCEI-HE"와 인가 문장 제거. `hub.js` 구 문구("lessons") 정리
- `grading`: "checked twice" → "drafted twice and compared", "checked by teachers" → "checked by markers" (고등교육용), `hub.js`의 "Mark faster and more consistently"는 근거 없어 삭제. `NOTIFY = ['grading']`(이 툴에만 Get notified) 유지 여부 확인
- `PULSE_URL`: 지금 디자인 프로토타입 랜딩으로 연결됨. 출시 전 실제 서비스 주소(ai.formeeholdings.com)로 바꿀지 확인

12/05 추가 (새 13개 폴더, 전부 새 항목. 이름은 대부분 working name이라 CEO 확인 후)
- (12/08) CRM 7개는 slug 7개를 따로 만들지 `ai-crm` 툴 하나 + 에디션 7개로 둘지는 허브 구조 작업 때 결정. 아래 한 줄 설명은 에디션 설명으로 그대로 쓸 수 있음
- `buildpulse` (Sales and Marketing · AI CRM 에디션): "An AI-first CRM for builders, trades and engineering firms."
- `carepulse` (Sales and Marketing · AI CRM 에디션, Health 교차 노출): "A CRM for health and aged care, from first enquiry to follow-up."
- `edupulse` (Sales and Marketing · AI CRM 에디션, Education 교차 노출): "A student recruitment CRM with an AI team you supervise."
- `estatepulse` (Sales and Marketing · AI CRM 에디션, Real Estate 교차 노출): "A CRM for Australian real estate agencies, with compliance checks on every message."
- `hospitalitypulse` (Sales and Marketing · AI CRM 에디션): "One guest record for hotels, restaurants and venues, with AI that answers and books."
- `retailpulse` (Sales and Marketing · AI CRM 에디션): "An AI-first CRM for retail brands, online and in store."
- `kinderpulse` (Sales and Marketing · AI CRM 에디션, Childcare 교차 노출): "Enquiries, enrolments, billing and safety for childcare centres in one place."
- `clinicos` (Health): "An AI front desk for clinics that never closes."
- `iceman` (Security): "A work-zone robot that switches between road-work roles."
- `picker` (Sales and Marketing 임시, 외부 링크형 검토): "One cart for groceries, meals and everyday goods, ordered by text, photo, handwriting or voice."
- `reception-24-7` (Sales and Marketing, Health 교차 노출): "An AI front desk that answers every call and message, day and night."
- `solopilot` (Sales and Marketing, 내부용이면 제외): "A sales and marketing team for one-person businesses."
- 가격: 폴더에 가격이 있는 ClinicOS, Reception 24/7, Picker도 전부 제안가·임시값. 나머지 9개는 금액 없음. CEO 결정 전까지 `pricing: "contact"` 권장 (3-4)

12/08 추가 (Others_CRM_261208, 제안만. 허브 코드는 수정하지 않음)
- `ai-crm` 툴 하나 + 에디션 12개 전제. 에디션 한 줄 설명(영어, 각 섹션 Tool row summary)
  - `logistics-crm` (교차 노출 없음): "A CRM and operations system for forwarders, carriers and 3PLs."
  - `kinetic` (Sports 교차 노출 검토, 대표님 표기 Recreation CRM): "A CRM for courts, trails, parks and activity operators."
  - `marketpulse` (업종 없는 기본형, Pulse 관계 확정 전 보류): "A marketing and sales CRM with AI agents for small teams."
  - `fitness-crm` (Sports 교차 노출 검토, "Harbour Fitness"는 데모 고객 이름이라 slug에 쓰지 않음): "A CRM for gyms, personal trainers and studios."
  - `defence-crm` (Security 교차 노출 검토, 문의형): "A CRM for defence contractors with export control and need-to-know built in."
- 기존 7개 에디션 설명 갱신
  - `carepulse`: 12/08 새 빌드는 요양이 없음 → "A CRM for hospitals, GP clinics, dental and allied health, from first enquiry to follow-up."
  - `kinderpulse`: 12/09 결정으로 표기·slug 모두 KinderPulse 유지(12/05 빌드의 폴더·코드 이름은 "CarePulse")
  - `retailpulse`: 2.0은 매장·POS 중심 → "A CRM for retailers with stores and an online shop, from the till to the inbox."
  - `hospitalitypulse`: v1.4.0은 호텔 운영 화면·투숙객 포털·예약 위젯까지 → "Bookings, guests, rooms and tours in one system, with a guest portal and booking widget."
- **`PRICING.launchPricing.crm.tools`에 새 CRM 5개 추가 필요**(지금은 BuildPulse, CarePulse, EduPulse CRM, EstatePulse, HospitalityPulse, RetailPulse, KinderPulse CRM 7개만): Logistics CRM, Kinetic Recreation Cloud, MarketPulse, Well-being & Fitness CRM, Defence CRM. 단 폴더 가격이 출시 임시가와 크게 달라(3-4) CEO 확인 후
- 교차 노출 구현 필요(툴 하나를 여러 산업 페이지에): Health, Education, Childcare, Real Estate, Sports(검토), Security(검토)

### 3-4. 가격
#### 3-4-0. 사이트 가격 한눈에 보기 (12/09, 피그마 Pricing reference 기준)

- **피그마 Pricing reference(ZwCJ 223:90754)에 있는 제품은 피그마와 같은 값**(12/09 대조 완료). 피그마에 없는 제품(새로 추가할 제품: AI CRM 12개, Reception 24/7, ClinicOS, Picker, SoloPilot, Iceman)은 **대표님 폴더 문서 제안가(B)**(12/09 결정). 폴더에 가격이 없으면 12/07 메일 출시가(A)를 임시 표기하고 표시함(HospitalityPulse, RetailPulse, SoloPilot), 하드웨어는 Talk to Our Team(Iceman). 허브 `data.js` PRICING·page.plans와도 같음. 미국 달러, 세금 별도. 연간 · 월은 허브에 적힌 값(반올림), 연간 · 년은 연간 · 월 × 12(2개월 무료 플랜은 월 × 10). 2개월 무료 플랜(Plotara, Primeform, Reception 24/7)은 연 = 월 × 10, Pulse는 연 = 월 × 12 × 0.85. 빈칸은 "-"(피그마와 같음)
- "폴더 가격" 열: 대표님 폴더에 판매 가격이 있었는지. 사이트 가격과 다를 수 있음(자세한 값은 아래 기존 표와 각 2-N 섹션 "가격 한눈에 보기")
- 제품마다 같은 표가 2-N 섹션 "가격 한눈에 보기"에 있음

##### HR
Bundle = HR Module + Crew OS, 25% off

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **HR bundle** | Basic | $43.50 (was $58) | $34.50 (was $46) | $414 | Save 20% | 2 tools, 25% off |
|  | Standard | $118.50 (was $158) | $94.50 (was $126) | $1,134 |  |  |
|  | Premium | $298.50 (was $398) | $238.50 (was $318) | $2,862 |  |  |
| **HR Module** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **Crew OS** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |

폴더 가격: HR Module 없음 · Crew OS 없음

##### Sales and Marketing
No bundle. Pulse has its own plans on the Pulse site. (피그마: BlueGen, Pulse까지. Picker는 폴더 문서 가격(B), SoloPilot은 폴더 가격이 없어 12/07 메일 가격(A) 임시)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **BlueGen** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **Pulse** | Free Trial | $0 once | - | - | Save 15% | 40 credits, one time |
| | Basic | $49 | $42 | $500 | | Own plans, 15% off yearly. Button: Visit Pulse |
| | Standard | $129 | $110 | $1,316 | | |
| | Premium | $299 | $254 | $3,050 | | |
| **SoloPilot** | Starter | $97 | $78 | $936 | Save 20% | 14-day free trial |
|  | Pro | $297 | $238 | $2,856 |  |  |
| **Picker** | 고객 서비스 수수료 | 주문액의 6% (최소 3.00) | - | - | - | 구독 없음 |
| | 도매업체 수수료 | 0~40% (기본 0) | - | - | | |
| **CloseBird** | 가격 미정 | Talk to Our Team | Talk to Our Team | - | - | 폴더 가격 없음, 12/07 메일에도 이 제품 가격 없음 → Zubair 확인 |
| **PostHub** | 가격 미정 | Talk to Our Team | Talk to Our Team | - | - | 폴더 가격 없음, 12/07 메일에도 없음 → Zubair 확인. 문서 방향 "무료 코어 + 선택형 Pro"(금액 없음) |
| **HomeReel** | 가격 미정 | Talk to Our Team | Talk to Our Team | - | - | 폴더 가격 없음(문서는 "zero cost", "no subscriptions"만) → 판매할지 무료 배포할지 Zubair 확인 |

폴더 가격: BlueGen 없음 · Pulse 있음 · SoloPilot 없음 · Picker 있음 · CloseBird 없음 · PostHub 없음 · HomeReel 없음

##### Across Industries
No bundle. (12/16 사용자 결정으로 Reception 24/7을 Sales and Marketing에서 옮김, 가격은 그대로. Reception 24/7은 폴더 문서 가격(B). Zira는 폴더 가격이 3벌이라 코드 가격을 먼저 적음, 사이트에는 아직 없음)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Reception 24/7** | Starter | $39 | $33 | $390 | 2 months free | overage per minute $0.18 / $0.12 / $0.10 |
|  | Growth | $129 | $108 | $1,290 |  |  |
|  | Pro | $299 | $249 | $2,990 |  |  |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | Custom |
| **Zira** | Starter | RM0 | - | - | - | 코드 가격, 회사(테넌트)당 월, 연간 결제 없음 |
|  | Pro | RM99 | - | - |  |  |
|  | Business | RM299 | - | - |  |  |
|  | Enterprise | RM999 | - | - |  | 12/22 v3.2 코드도 같음. 가격 보고서 권장안(RM149 / 449 / Agency 1,290 / Enterprise 3,000~)과 Deck 안($19 / 49 좌석당, Agency $499)이 따로 있음 → Zubair 확인 |

폴더 가격: Reception 24/7 있음 · Zira 있음(3벌)

##### Sales and Marketing · AI CRM 에디션 (12개)
피그마에 없음(새로 추가할 제품) → 12/09 결정: **대표님 폴더 문서 제안가(B)**. 폴더에 가격이 없는 HospitalityPulse, RetailPulse는 12/07 메일 CRM 출시가(A)를 임시 표기. 통화·단위가 제품마다 다름(회사당, 사용자당, 사이트당, 학생당, 아동당, 지점당)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **BuildPulse** | Starter | A$344 | A$299 | A$3,588 | Monthly +15% | 회사당, 사용자 5명 포함(추가 A$35), AI 사용액 월 A$50 |
| | Builder | A$861 | A$749 | A$8,988 | | 사용자 15명 포함(추가 A$39), AI 월 A$150 |
| | Complete | A$1,944 | A$1,690 | A$20,280 | | 사용자 40명 포함(추가 A$45), AI 월 A$400 |
| | Enterprise | - | - | from A$45,000 | | 연간만, 견적 |
| | 말레이시아 | - | RM690 / RM1,690 / RM3,890 | - | | Starter / Builder / Complete, 연간, SST 별도 |
| **CarePulse** | Essentials | A$299 | - | - | - | 사이트당, illustrative(11/28 빌드 문서) |
| | Growth | A$699 | - | - | | 사이트당 |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 병원·그룹, 요양 병상당 옵션(11/28 빌드) |
| **EduPulse CRM** | Core | A$0.75~1.00 / 학생 | - | - | Annual 10~15% off | 활성 학생당 월, 사이트당 최저 약 A$149, 직원 무제한 |
| | Growth + AI | + A$0.40~0.60 / 학생 | - | - | | 합계 약 A$1.15~1.60 |
| | 호주 규정 팩 | + A$0.25 / 학생 | - | - | | 또는 사이트당 A$99 |
| | Agency edition | A$15~25 / 상담사 | - | - | | 유학원판 |
| | Enterprise | 학생당 공개 단가 | - | - | | 물량 할인 |
| | 말레이시아 | RM2.00~2.75 / 학생 | - | - | | 최저 약 RM399, SST 별도 |
| **EstatePulse** | Starter | A$99 / 사용자 | - | - | - | 사용자당 월 + 사용량 크레딧, illustrative |
| | Growth | A$249 / 사용자 | - | - | | 광고비는 직접 결제(마크업 없음) |
| | Pro | A$399 / 사용자 | - | - | | |
| **HospitalityPulse** | Starter | $49 | $39 | $468 | Save 20% | 폴더 가격 없음, 12/07 메일 출시가 임시 |
|  | Growth | $99 | $79 | $948 |  |  |
|  | Scale | $199 | $159 | $1,908 |  |  |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | |  |
| **RetailPulse** | Starter | $49 | $39 | $468 | Save 20% | 폴더 가격 없음, 12/07 메일 출시가 임시 |
|  | Growth | $99 | $79 | $948 |  |  |
|  | Scale | $199 | $159 | $1,908 |  |  |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | |  |
| **KinderPulse CRM** | Core | A$2.00~2.50 / 아동 | - | - | Annual 10~15% off | 아동당 월, 센터당 최저 약 A$79·상한 약 A$299 |
| | Growth + AI | + A$1.00~1.50 / 아동 | - | - | | 합계 약 A$3.00~4.00 |
| | Group / Enterprise | 아동당 공개 단가 | - | - | | 물량 할인 |
| | 말레이시아 | RM5~7 / 아동 | - | - | | 최저 약 RM199 |
| **Logistics CRM** | Starter (Base) | - | US$95 / 사용자 | US$1,140 / 사용자 | 3-yr 10%, 5-yr 15% | 연간, 최소 10명, + 회사당 플랫폼 US$300/월 |
| | Professional (Mid) | - | US$150 / 사용자 | US$1,800 / 사용자 | | + 플랫폼 US$750/월 |
| | Full | - | US$220 / 사용자 | US$2,640 / 사용자 | | + 플랫폼 US$1,500/월 |
| | Field user | - | US$20 / 사용자 | US$240 / 사용자 | | 기사·창고 |
| | 말레이시아 | - | RM390 / 615 / 900 | - | | 현장 사용자 RM80 |
| **Kinetic Recreation Cloud** | Starter | - | ~US$149 / 사이트 | ~US$1,788 / 사이트 | - | 연간, v1 에이전트 L3까지 |
| | Growth | - | ~US$349 / 사이트 | ~US$4,188 / 사이트 | | 에이전트 L4 |
| | Enterprise | - | from ~US$699 / 사이트 | - | | 모듈(Fitness, Recreation) 별도 라이선스, AI 행동 허용량 + 초과 과금 |
| **MarketPulse** | Starter | A$286 | A$249 | A$2,988 | Monthly +15% | 사용자 3명·연락처 2,500, AI 월 A$40 |
| | Growth | A$793 | A$690 | A$8,280 | | 사용자 10명·연락처 10,000, AI 월 A$140 |
| | Complete | A$1,828 | A$1,590 | A$19,080 | | 사용자 25명·연락처 50,000, AI 월 A$360 |
| | Enterprise | - | - | from A$36,000 | | 견적 |
| | 말레이시아 | - | RM549 / 1,490 / 3,490 | - | | Enterprise RM78,000/년부터 |
| **Well-being & Fitness CRM** | Essentials | $149 / 지점 | - | - | Annual 10~20% off | 2번째 지점부터 20% 할인, 30일 체험(sandbox) |
| | Growth | $329 / 지점 | - | - | | AI 행동 2,000 |
| | Pro | $549 / 지점 | - | - | | AI 행동 6,000, 브랜드 앱 포함 |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 기준 $700+ |
| **Defence CRM** | Core | - | US$110 / 사용자 | US$1,320 / 사용자 | - | 연간, 최소 정사용자 10명 |
| | Professional | - | US$165 / 사용자 | US$1,980 / 사용자 | | |
| | Enterprise | - | US$225 / 사용자 | US$2,700 / 사용자 | | |
| | Light user | - | US$30 / 사용자 | US$360 / 사용자 | | 읽기·승인·현장 메모 |
| | 말레이시아 | - | RM450 / 680 / 920 | - | | Light RM125 |
| **Financial and Accounting CRM (Pulse Ledger)** | Starter | A$33 | A$27.50 | A$330 | 2 months free | 회사당 월, 사용자 1명. 말레이시아 RM69 |
| | Growth | A$75 | A$62.50 | A$750 | | 사용자 3명, 급여 2명. RM159 |
| | Practice | A$99 | A$82.50 | A$990 | | 사용자 5명, 급여 5명. RM269 |
| | Group | A$459 | A$382.50 | A$4,590 | | 사용자 10명, 법인 3개. RM949 |
| | Engage pack | A$49 | - | - | | 리드·WhatsApp·음성 에이전트. RM129 |
| **AgriCore CRM** | Standard | A$89 | 약 A$74 | A$890 | 2 months free | 조직당 월, 사용자 3명. 말레이시아 RM149 |
| | Pro | A$299 | 약 A$249 | A$2,990 | | 사용자 10명. RM549 |
| | Enterprise | A$1,190부터 | 약 A$992부터 | A$11,900부터 | | 사용자 25명. RM2,490부터 |
| **AutoPulse** | Starter | $49 | $39 | $468 | Save 20% | 폴더 가격 없음, 12/07 메일 출시가 임시 |
| | Growth | $99 | $79 | $948 | | |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 폴더 요금제 이름은 Starter·Growth·Enterprise(Scale 없음) |
| **Tessera IT CRM** | Starter | $23 | $19 | $228 | Save about 17% | 사용자당, 최소 3명. Concept·Deck는 $15 / 39 / 69 / 109 |
| | Growth | $59 | $49 | $588 | | 최소 3명. 에이전트 4개 |
| | Scale | $107 | $89 | $1,068 | | 최소 5명. 에이전트 8개 |
| | Enterprise | $167부터 | $139부터 | $1,668부터 | | 최소 25명 |
| **LegalCRM** | Starter | $49 | $39 | $468 | Save 20% | 폴더 가격 없음, 12/07 메일 출시가 임시 |
| | Growth | $99 | $79 | $948 | | |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 폴더에 요금제 이름도 없음 |
| **Marine and Aquatic CRM** | Starter | $49 | $39 | $468 | Save 20% | 폴더 가격 없음, 12/07 메일 출시가 임시 |
| | Growth | $99 | $79 | $948 | | |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 폴더에 요금제 이름도 없음 |
| **Sports CRM** | Starter | Free | 문서에 없음 | 문서에 없음 | - | 회원 150명까지, 결제 수수료(율 없음) |
| | Pro | $99~$299 | 문서에 없음 | 문서에 없음 | | 범위만, 연간 할인 문서에 없음 |
| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 문서 "Annual contract" |

##### Security
No bundle. (피그마: Watchdog, BigBrother, Aegis. Iceman은 피그마에 없음 → 문의형. Defence CRM은 AI CRM 에디션)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **BigBrother** | All plans | Talk to Our Team | Talk to Our Team | - | - | Priced per site with the Formee team |
| **Watchdog** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **Aegis** | All plans | Talk to Our Team | Talk to Our Team | - | - | Robots, software and operations team. Folder proposal from A$4,900 a month, not shown |
| **Iceman** | All plans | Talk to Our Team | Talk to Our Team | - | - | 허브에 아직 없음. 현장 서비스 |

폴더 가격: BigBrother 없음 · Watchdog 없음 · Aegis 있음 · Iceman 없음

##### Education
Bundle = LMS + SMS + Course Design + Marking & Grading (Lumina not included), 25% off

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Education bundle** | Basic | $87 (was $116) | $69 (was $92) | $828 | Save 20% | 4 tools, 25% off |
|  | Standard | $237 (was $316) | $189 (was $252) | $2,268 |  |  |
|  | Premium | $597 (was $796) | $477 (was $636) | $5,724 |  |  |
| **LMS** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **SMS** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **Course Design** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **Marking & Grading Tool** | Basic | $29 | $23 | $276 | Save 20% | 14-day free trial |
|  | Standard | $79 | $63 | $756 |  |  |
|  | Premium | $199 | $159 | $1,908 |  |  |
| **Lumina for Kids** | Family | - | - | $129 | - | Up to 5 children. Yearly only, paid today, no trial |
| | Student (one child) | - | - | $59 | | |
| | Teacher | - | - | Free | | |
| | Teacher Pro | - | - | $79 | | |
| | School | - | - | $2,990 | | 10 teachers. Larger plans on request |

폴더 가격: LMS 없음 · SMS 없음 · Course Design 없음 · Marking & Grading Tool 없음 · Lumina for Kids 있음

##### Health
One tool, no toggle. (피그마: AI Human Rights Stack. ClinicOS는 피그마에 없음 → 대표님 폴더 문서 가격. CarePulse는 AI CRM 에디션)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **AI Human Rights Stack** | All plans | Talk to Our Team | Talk to Our Team | - | - | Priced per site with the Formee team |
| **ClinicOS** | Reception | $499 / 지점 | - | - | - | AI 1,500분 포함, 초과 분당 약 $0.12 |
| | Practice | + $149 / 의사 | - | - | | Reception에 추가 |
| | Growth | $199 / 지점 | - | - | | |
| | Network | Talk to Our Team | Talk to Our Team | - | - | 맞춤 |

폴더 가격: AI Human Rights Stack 없음 · ClinicOS 있음

##### Childcare
One tool, no toggle. (KinderPulse CRM은 AI CRM 에디션)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Childcare Humanoid Robotics** | All plans | Talk to Our Team | Talk to Our Team | - | - | Managed service, planned per centre |

폴더 가격: Childcare Humanoid Robotics 없음

##### Real Estate
Plotara only, its own plans. Annual = monthly × 10 (2 months free), Trades yearly only. (EstatePulse는 AI CRM 에디션)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Plotara** | Owners and buyers | $15 | $13 | $150 | 2 months free | 30-day free trial |
| | Agent Professional | $149 per seat | $124 per seat | $1,490 per seat | | Agency seat prices on request |
| | Trades | - | - | $500 | | Yearly only. A fee applies to jobs won |
| | Trades · Priority listing | - | - | $1,000 | | |

폴더 가격: Plotara 있음

##### Sports
No bundle. Primeform annual = monthly × 10 (2 months free). (Recreation CRM, Well-being & Fitness CRM은 AI CRM 에디션)

| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |
|---|---|---|---|---|---|---|
| **Primeform** | Grassroots | $29 | $24 | $290 | 2 months free | 14-day free trial |
| | Club | $79 | $66 | $790 | | |
| | Pro / Academy | $199 | $166 | $1,990 | | |
| | Elite / League | $999 | $833 | $9,990 | | Talk to Our Team |
| **Sportsman** | All plans | Talk to Our Team | Talk to Our Team | - | - | Priced per venue with the Formee team |

폴더 가격: Primeform 있음 · Sportsman 없음


- **대표님 확정 (2026-12-07 메일, 출시용 임시 가격, 1분기 후 재검토)**
  - 소프트웨어 툴 (Watchdog, BlueGen, LMS, SMS, HR Module, Course Design, Marking & Grading Tool, Crew OS): Basic US$29 / Standard US$79 / Premium US$199 /월, 연간 20% 할인, 업종 번들 25% 할인
  - CRM 툴 (BuildPulse, CarePulse, EduPulse CRM, EstatePulse, HospitalityPulse, RetailPulse, KinderPulse CRM): Starter US$49 / Growth US$99 / Scale US$199 /월, Enterprise는 Talk to Our Team. 할인은 소프트웨어 툴과 같음
  - SoloPilot: Starter US$97 / Pro US$297 /월
  - 대표님이 CRM 벤치마크 리포트를 따로 보내주기로 함
  - 폴더에 가격이 있던 제품(Aegis, Lumina for Kids, Primeform, Plotara, Pulse, ClinicOS, Picker, Reception 24/7)은 폴더 가격을 그대로 사용. 이 가격들도 2026-12-07에 임시로 합의한 출시 가격 (1분기 후 재검토)
  - 위 가격 전부: **2026-12-07 대표님과 임시 합의한 출시 가격**, 최종 가격 아님
  - 하드웨어·현장 서비스(BigBrother, AI Human Rights Stack, Childcare Humanoid Robotics, Sportsman, Iceman): 대표님 답변 없음(12/07 기준). 기존처럼 "Talk to Our Team" 유지
  - HTML 반영: `data.js` PRICING.launchPricing (CRM·SoloPilot은 허브에 아직 제품 페이지 없음)

- 폴더 안 가격 정보 한눈에 보기 (12/04, 17개 폴더 전체를 문서·PDF·pptx·코드 zip 안까지 검색)

| 제품 (폴더) | 폴더 안 가격 | 어디에, 얼마 |
|---|---|---|
| AI Human Rights Stack (Aged Care Build) | 없음 | 아키텍처 문서에 하드웨어 참고가(US$249 개발 키트, US$3,499 등)만 |
| BigBrother | 없음 | 모든 문서가 "No prices are quoted"라고 명시 |
| Watchdog | 없음 | |
| Aegis (Iron Man) | 있음 (제안가) | Patrol A$4,900/월~, Invigilate A$690/회, Platform A$25/카메라/월 (Product Concept 6장, 코드 pricebook) |
| BlueGen | 없음 | |
| Childcare Support Robot | 없음 | 칩·보드 부품 참고가만 |
| Lumina (Kids Build) | 있음 (suggested) | 학생 US$59/년, 가족 US$129/년, 학교 US$2,990~ (Pitch Deck, Benchmark) |
| LMS | 없음 | AI 토큰 단가 설정칸만 |
| SMS | 없음 | 학비 청구 데이터만 |
| Primeform (+ Shared) | 있음 (두 벌) | 덱 $49~$1,999/월 vs 코드 $29/79/199/999 |
| Sportsman | 없음 | 지불 방식 아이디어만, 숫자 없음 |
| Plotara (Property Build) | 있음 (LOCKED + 권장가) | Consumer US$15/월, US$150/년 + 사업자·은행·시공 가격 |
| HR Module (HR Build) | 없음 | |
| Crew OS (CrewOS Build) | 없음 | 경쟁사 crewos.ai US$49/월만 |
| Course Design (Course guide) | 없음 | 대학 학비 샘플만 |
| Marking & Grading (LMS Build 안) | 없음 | |
| Pulse (우리 제품) | 있음 | 실제 사이트 $49 / $129 / $299 /월, 연간 15% 할인 |
| BuildPulse (CRM_BuildPulse) | 없음 | 요금제 이름 4개(starter/growth/pro/enterprise)만, 금액은 "placeholders". AI 토큰 단가 가정·회사별 AI 비용 상한 A$200/월은 운영 비용 설정 |
| CarePulse (CRM_CarePulse) | 없음 | 샌드박스 진료비표(A$180~3,900, illustrative), 광고 예약당 비용 사전값(A$60~600), 테스트 데이터 $199, 요양 MPIR 7.61% placeholder만 |
| EduPulse CRM (CRM_EduPulse) | 없음 | 플랜 이름(Starter/Growth/Enterprise)과 크레딧 단가만, 금액 없음. 참고가: 경쟁사 Slate 약 US$30,000/년, 샘플 학비 A$14,000~40,000 |
| EstatePulse (CRM_EstatePulse) | 없음 | 코드 zip 6개 전체 검색. 요금제·Stripe·좌석 가격 없음. 우편 1통 1.6, 광고 시뮬레이션 리드당 비용 등 참고가만 |
| HospitalityPulse (Hospitalitypulse, CRM_Hospitalitypulse 2) | 없음 | 요금제 이름만(catalogue.py PLANS: starter/growth/scale/enterprise, 금액 없음). AI 비용 단가·브랜드당 월 AI 예산 US$200, 샘플 객실가 MYR 520/890은 참고가만 |
| RetailPulse (CRM_RetailPulse) | 없음 | 요금제 이름만(Starter/Growth/Scale/Enterprise, registry.py의 모듈 포함 범위, 금액 없음). Azure AI 토큰 단가·AI 월 예산 US$500 기본값만(참고가) |
| KinderPulse CRM (CRM_kinderpulse) | 없음 | 요금제 이름만(Starter, Growth, Group). 학부모 보육료 예시 $140~150/일, 늦은 픽업 $15/15분 등 참고가만 |
| ClinicOS | 있음 (제안가, hypotheses) | Reception US$499/지점/월(AI 1,500분 포함), Practice +US$149/의사/월, Growth US$199/지점/월, Network 맞춤, 추가 분당 약 US$0.12 (Concept Design 7장, 덱 14번). 코드에 요금제 없음. 경쟁사 가격(healow Genie US$199 등)은 참고가만 |
| Iceman (Iceman) | 없음 | 가격 모델 6가지만 결정(톤당, 건당 대응, 월 구독, 로봇-시간, 차로 폐쇄 교대당, 가동률 보장 리스), 요금표는 placeholder. 참고가만: 테스트 MYR 요금표, 시나리오 예시(MYR 목표 20,000), 휴머노이드 공개가(Unitree G1 US$21.6k 등) |
| Picker (Picker) | 있음 (임시값, 거래 수수료형) | business.yaml: 고객 서비스 수수료 6%, 최소 3.00(통화 단위 그대로), 도매업체 수수료 0~40%(기본 0), 전부 TODO-CONFIRM. 구독 가격 없음. 경쟁사 IKEA USD 52/69는 참고가만 |
| Reception 24/7 (Reception 24:7) | 있음 (제안가) | Starter US$39 / Growth US$129 / Pro US$299 /월, Enterprise Custom, 초과 분당 $0.18/0.12/0.10, 연간 2개월 무료 (Concept Design 9장, Deck 14장, 코드 shared/plans.py. "proposals for validation") |
| SoloPilot | 없음 | 운영비 추정만(월 약 US$389/754/1,669, 툴+모델), 대안 비교(채용 US$10,800, 에이전시 500~2,000, GoHighLevel 97), 예시 고객 상품가 offer.md USD 3,000~15,000은 참고가만 |

- 정리: 폴더에 가격이 있는 건 17개 중 5개(Aegis, Lumina, Primeform, Plotara, Pulse). 나머지 12개는 허브의 US$29/79/199가 근거 없는 임시값이거나 상담 가격
- 공통 가격(US$29/79/199)과 맞는 제품: Watchdog, BlueGen, LMS, SMS 정도(문서에 가격이 없고 소프트웨어 구독형)
- 공통 가격과 안 맞는 제품 (Contact sales 또는 별도 결정 필요)
  - Aegis: 로봇 + 관제 서비스, 제안가 A$4,900~16,500/월, 시험 1회 A$690 (전부 proposal)
  - Childcare Robot, Sportsman: 하드웨어 서비스, 가격 없음
  - BigBrother: "가격은 견적 시 산정", 가격 없음
  - Plotara: 소비자 USD 15/월 (확정 LOCKED 표기) + 사업자 성과 수수료
  - Primeform: 덱 $49~$1,999 vs 코드 $29/79/199/999 (두 벌)
  - Lumina: 덱 학생 US$59/년, 가족 US$129/년, 학교 US$2,990~ (전부 suggested)
- 12/04 추가
  - HR Module, Crew OS, Course Design, Marking & Grading: 원본 폴더 어디에도 가격 없음. 허브의 US$29/79/199는 공통 임시값 그대로. Crew OS는 경쟁사 crewos.ai가 US$49/월(early access)이라는 조사 내용만 있음
  - Pulse (실제 서비스, 12/04 확인): Basic $49 · Standard $129 · Premium $299 /월, 연간은 월 $42 · $110 · $254 (15% 할인), Free Trial 40크레딧 1회. **허브 공통 연간 할인은 20%라 숫자가 다름**. 가격표에선 Pulse를 "Own plans on the Pulse site"로 따로 두는 지금 방식 유지
- 제안: 하드웨어·서비스형 4개(Aegis, Childcare, Sportsman, BigBrother)는 가격 섹션 대신 "Request a demo / Talk to sales" 카드. 나머지는 공통 가격 유지하되 Plotara, Primeform, Lumina는 CEO가 정한 가격으로

- 12/05 추가 (Others_261204 13개 폴더, docx·pptx·xlsx·md·코드 zip 안 README·config·seed·테스트까지 검색. PDF는 없음)
  - 폴더에 가격이 있는 건 12개 제품 중 3개, 셋 다 **확정가 아님**
    - Reception 24/7: Starter US$39 / Growth US$129 / Pro US$299 /월, Enterprise Custom, 초과 분당 $0.18/0.12/0.10, 연간 2개월 무료. Concept Design 9장, 덱 14장, 코드 `shared/plans.py` 세 곳 값이 같음. 문서 표현은 "proposals for validation". 허브 공통 US$29/79/199와 다름
    - ClinicOS: Reception US$499/지점/월(AI 1,500분 포함), Practice +US$149/의사/월, Growth US$199/지점/월, Network 맞춤. 문서 표현은 "hypotheses", 코드에는 요금제 없음
    - Picker: 구독이 아니라 거래 수수료형. 고객 수수료 6%(최소 3.00), 도매업체 수수료 0~40%. 전부 `TODO-CONFIRM`
  - 나머지 9개(~Pulse CRM 7개, Iceman, SoloPilot)는 금액 없음. ~Pulse CRM은 요금제 **이름만** 있음(Starter/Growth/Scale/Enterprise 등), BuildPulse 매뉴얼은 "Plan prices ... are placeholders", Iceman은 가격 모델 6가지만 정하고 요금표는 "PLACEHOLDER"
  - 판매 가격이 아닌 참고가: AI 토큰 단가와 회사별 AI 월 예산(A$200, US$200, US$500), 병원 진료비·보육료·학비·객실가 샘플, 경쟁사 가격(Slate, IKEA, healow 등), 휴머노이드 공개가, SoloPilot 운영비 추정
  - 제안: 12개 모두 허브에 올리기 전까지 가격은 "Talk to us". Reception 24/7을 올릴 때 문서가 같이 내세우는 $39/$129/$299를 쓸지, 허브 공통가를 쓸지 결정 필요 (Pulse처럼 별도 가격)

- **12/08 추가 (Others_CRM_261208, CRM 12개 폴더 전체 검색: docx·pptx·xlsx·pdf·md·코드 zip 안 config·catalog·seed까지)**
  - **12개 중 11개에 가격 정보 있음**(HospitalityPulse만 금액 전부 TBC). 대부분 "proposal", "indicative", "illustrative" 표기. 코드에 금액이 들어 있는 것은 Logistics, MarketPulse, Well-being & Fitness(placeholder) 3개

| 제품 (12/08 폴더) | 폴더 안 가격 | 어디에, 얼마 | 12/07 출시 임시가(CRM US$49/99/199)와 비교 |
|---|---|---|---|
| BuildPulse (Construction) | 있음 (두 벌) | 12/06 Pricing Benchmark: Starter A$299 / Builder A$749 / Complete A$1,690 회사당 월(연간), Enterprise A$45,000/년~, 말레이시아 RM690 / 1,690 / 3,890. 11/28 문서(Archive): 사용자당 A$79 / 149 / 249 | 약 4배 높음, 단위도 다름 |
| CarePulse 의료 (Healthcare) | 있음 (11/28 문서만) | Archive 11/28 Concept·Customer Deck: Essentials A$299 / Growth A$699 사이트당 월(illustrative). 12/05 새 문서·코드는 없음 | A$299는 Scale 수준, A$699는 더 높음 |
| EduPulse CRM (Education) | 있음 | 12/06 Price Benchmark: 활성 학생당 월 A$0.75~1.00(사이트당 최저 약 A$149), Growth + AI 학생당 +A$0.40~0.60, 유학원판 상담사당 A$15~25 | 단위(학생당)가 다름 |
| EstatePulse (Real Estate) | 있음 (1.0 문서만) | Archive 1.0 Concept·Deck: Starter A$99 / Growth A$249 / Pro A$399 사용자당 월(illustrative). v2 문서·코드 없음 | 단위(사용자당)가 다름 |
| HospitalityPulse (Hospitality) | 없음 | 12/06 Pricing and Subscription Benchmark는 틀만, 금액 전부 "[TBC - proposed for approval]", 단위는 숙소당 월 | 비교 불가 |
| RetailPulse (Retail) | 없음 | 1.0·2.0 문서 모두 금액 없음, 2.0 Deck은 과금 단위(매장당·좌석당)를 질문으로 남김 | 비교 불가 |
| KinderPulse (Childcare, 빌드 이름 "CarePulse") | 있음 (두 벌) | 11/27 KinderPulse 문서: 센터당 월 A$149 / 299 / 499(illustrative). 12/06 Price Benchmark: 아동당 월 A$2.00~2.50(센터당 최저 약 A$79) | 단위가 다름, 센터당이면 높음 |
| Logistics CRM | 있음 (문서 + **코드**) | 사용자당 월 US$95 / 150 / 220 + 현장 사용자 US$20, 회사당 플랫폼 US$300 / 750 / 1,500, **최소 10명**(최소 월 약 US$1,250), 구축 US$30,000~180,000 | 수십 배 차이 |
| Kinetic Recreation Cloud | 있음 | 06 Price Benchmark 7장: 사이트당 월 약 US$149 / 349 / 699~(proposal) | 높음, 단위(사이트당) |
| MarketPulse | 있음 (문서 + **코드**) | A$249 / 690 / 1,590 회사당 월(연간), Enterprise A$36,000/년~, 말레이시아 RM549 / 1,490 / 3,490, BuildPulse와 함께 15% 할인 | Starter는 Scale 근처, 나머지는 높음 |
| Well-being & Fitness CRM | 있음 (두 벌, 서로 다름) | 코드 `catalog.json`: 지점당 월 $79 / 199 / 399(placeholder). Price Benchmark 9장: $149 / 329 / 549 | 코드값은 Growth·Scale 근처, 보고서값은 높음 |
| Defence CRM | 있음 | 사용자당 월 US$110 / 165 / 225 + Light US$30, **최소 10명**, 격리 T2 US$3,000/월, 구축 US$30,000~ | 수십 배 차이 |
| Financial and Accounting CRM (12/09) | 있음 (문서만, 코드는 데모 원가 + 마크업) | Price Benchmark 9장: 회사당 월 A$33 / 75 / 99 / 459, RM69 / 159 / 269 / 949, 사용자 A$12, 법인 A$99, 급여 직원 A$5, Engage pack A$49, 연간 2개월 무료 | 통화·요금제 수가 다름. Starter는 낮고 Group은 훨씬 높음 |
| AgriCore CRM (12/09) | 있음 (문서만, 코드에는 없음) | Pricing Benchmark 4장: 조직당 월 Standard A$89 / Pro A$299 / Enterprise A$1,190~, RM149 / 549 / 2,490~, 사용자 3 / 10 / 25명, 추가 사용자 A$15 / 25 / 29, 연간 2개월 무료 | 통화·단위가 다르고 Pro·Enterprise가 훨씬 높음 |
| AutoPulse (12/09) | 없음 (금액 없음) | Stakeholder Deck에 구조만: Starter·Growth·Enterprise, 기본료 + 사용자당 + 지점당, AI 크레딧·메시지 포함 + 초과 요금, 리셀러 가격표 | 비교 불가. 출시 임시가를 임시 표기 |
| Tessera IT CRM (12/10) | 있음, 2벌 (문서만, 코드에는 없음) | Concept 6.1장·Deck 11장: 사용자당 월 $15 / 39 / 69 / 109~ (월 결제 $19 / 49 / 85). Price Benchmark(Archive.zip): $19 / 49 / 89 / 139~ (월 결제 $23 / 59 / 107 / 167), 최소 3 / 3 / 5 / 25명, 크레딧 팩, 파트너 할인 15~30% | 단위가 사용자당이고 요금제 4개. Growth $49만 같음 |
| LegalCRM (12/10) | 없음 (금액·요금제 이름 모두 없음) | 문서 4개·코드 모두 없음 (Benchmarking에 "pricing accessibility" 평가 항목만) | 비교 대상 없음, 출시 임시가 US$49/99/199를 임시 사용 |
| Marine and Aquatic CRM (12/10) | 없음 (금액·요금제 이름 없음, 경쟁사 가격만) | - | 비교 대상 없음, 출시 임시가 US$49/99/199를 임시 사용 |
| Sports CRM (12/10) | 있음 (indicative, Concept·Deck 같음) | Concept 10장·Deck 10장: Starter 무료(회원 150명) / Pro 월 $99~$299 / Enterprise 연간 계약 | Starter 무료라 $49와 다름, Pro 하한 $99는 Growth $99와 같음, Enterprise 금액 없음 |
| CloseBird (12/10) | 없음 (판매가·요금제 없음) | Price Benchmarking Clause의 Pro A$1,000은 고객 가격표 예시(데모), 판매가 아님 | Deck 참고가(Instantly $47, Apollo $49, Respond.io $79~279, 11x 연 $36k)는 경쟁사 가격 |
| PostHub (12/10) | 없음 (방향만) | Concept "pricing is not yet decided", Deck 11장 "Free core plus optional Pro; no figure set yet" | 코드에 결제 없음("costs nothing" 규칙). Pulse $49 / 129 / 299와 충돌 가능 |
| Zira (12/16, 12/22 갱신) | 있음, 3벌 (코드 + 문서 2개) | 코드 `payments.py`: 회사당 월 RM0 / 99 / 299 / 999(12/22 v3.2도 같음). Pricing Benchmark Report 권장: RM0 / 149(10명) / 449(25명) + 사용자 RM15, Agency RM1,290(워크스페이스 10개) + RM79, Enterprise RM3,000~. Deck 9장: Free $0 / Pro $19 / Business $49 좌석당 월, Agency $499 + 테넌트당 $5, 유료 토큰 원가 + 20% | CRM이 아님. 출시 임시가와 비교 대상 아님. 통화(RM vs USD)와 단위(회사당 vs 좌석당)가 문서마다 다름 |
| HomeReel (12/16) | 없음 (판매가·요금제 없음) | 문서는 "zero cost", "no subscriptions". Benchmarking "Monthly cost of the default setup: $0"(사용자 쪽 AI 비용), 유료 AI 제공사 요금 안내만 | CRM이 아님. 출시 임시가와 비교 대상 아님 |

  - **(12/09 결정)** 피그마에 없는 새 CRM은 위 폴더 가격(B)으로 문서에 기록(3-4-0 표). 아래 문장은 12/08 판단 기록
  - **허브 반영 판단:** 12/07 출시 임시가(US$49 / 99 / 199)는 위 폴더 가격과 거의 다 다름(단위: 회사당·사용자당·사이트당·학생당·아동당이 섞여 있음). 툴 페이지에 가격을 넣기 전에 CEO에게 "CRM 12개 모두 출시 임시가로 통일할지, 폴더 가격을 쓸지, Logistics·Defence처럼 최소 인원이 있는 것은 문의형으로 둘지"를 확인해야 함(4장 48번)
  - 경쟁사 가격(벤치마크 문서마다 15곳 내외)은 판매 가격으로 치지 않음

### 3-5. 일관된 말투 (voice)

- 공통 약속 한 줄: **"AI suggests, people decide."** 대부분의 제품이 "사람이 최종 승인"을 핵심 안전장치로 씀 (Human Rights Stack, Watchdog, LMS H1~H7 게이트, Aegis 관제사, BlueGen 발송 승인, Sportsman 의료진 확인, Childcare 교사 책임). 허브 전체 Safe AI 메시지와도 맞음
- 숫자 쓰지 않기: 테스트 개수, 응답 시간(0.04 s, 3 s, under 30 s), 가용성 99.9%, KPI 목표, 업계 통계를 제품 성과처럼 쓰지 않기
- 규정은 "designed to support" 수준까지만, "compliant", "certified" 금지 (Pulse 외 모두 법률 검토 전)
- 상태 문구: "In design" 금지. 대신 CTA를 "Request a demo", "Join the pilot", "Talk to us" 중 CEO가 고른 것으로 통일
- 로봇 제품: 로봇 업체명, 실제 로봇 사진, "replaces staff" 류 표현 금지. 사람 옆에서 돕는다는 표현으로
- 고객사, 장소 이름(SCEI-HE, Ironbark Fields, Wyndham 등)은 허락 전까지 안 씀

### 3-6. 페이지 만드는 순서 (추천)

1. **문구 긴급 수정 (작은 수정, 바로 가능):** Watchdog, Plotara, BlueGen, SMS, BigBrother 한 줄 설명 교체. 지금 사이트가 사실과 다른 말을 하고 있어서 가장 먼저
2. **Health 정리:** aged-care-platform 통합 (Human Rights Stack 페이지는 이미 있음)
3. **Watchdog 상세 페이지:** 코드와 문서가 가장 정직하고 흐름(설정 → 규칙 → 조용히 관찰 → 보류·알림 → 매일 리포트)이 분명. 산업 위치만 정하면 바로 가능
4. **LMS + SMS 상세 페이지 (한 쌍):** 기능이 실제로 많고 흐름이 분명. SCEI 이름 노출 여부만 확인
5. **Primeform 상세 페이지:** 기존 항목 보강. 가격 두 벌 정리 필요
6. **Lumina 상세 페이지:** 코드에 있는 기능만으로 구성. 아동 개인정보 문구 신중히
7. **Plotara 상세 페이지:** 제품 정의 확인 후 (부지 분석 vs 구매자 플랫폼)
8. **BigBrother 상세 페이지:** 대외 이름 결정 후
9. **Aegis 추가 + 상세 페이지:** 새 항목, 가격 방식 결정 필요
10. **BlueGen 상세 페이지:** 제품 정체(검증 / 리드 납품 / 아웃리치) 결정 후
11. **Childcare Robot 상세 페이지:** 로봇 실물 여부, 순찰 기능 포함 여부 확인 후
12. **Sportsman 추가 + 상세 페이지:** 로봇 역할, 첫 구장, 스케치 해석이 아직 정해지지 않아 마지막

13. **(12/04) 이미 있는 툴 페이지 4개 문구 정리:** HR Module, Crew OS, Course Design, Marking & Grading은 페이지가 있으므로 새로 만들기보다 3-3의 "코드에 없는 기능" 문구부터 고치기. Grading은 LMS와 합칠지 결정 후

### 3-7. 디자인 시각 자료 모아 보기 (12/05, Others_261204)

폴더마다 화면을 눈으로 볼 수 있는 것을 찾은 결과. 이미지는 전부 직접 열어 봄. 프론트엔드 코드는 실행·빌드하지 않았으므로 "실행하면 볼 수 있음"으로 표기. 경로는 `Others_261204/` 기준

| 제품 (폴더) | 자료와 종류 | 위치 |
|---|---|---|
| EduPulse CRM (CRM_EduPulse) | **있음**: (가장 많음) 실제 앱 스크린샷 8장(데스크톱 7 + 폰 1), 로고 시안 20장(A~J 10장 + 이전 시안 10장, 최종안 없음, 앱 속 로고와 다름), React 19 화면 13개 라우트·디자인 토큰(ink navy, eucalyptus, wattle gold, Atkinson Hyperlegible). **12/22:** 새 디자인(Frosted Arc + Nunito) HTML 시안 1개(화면 6개 + AI 패널 + 토큰 창), 스크린샷 8장은 예전 디자인 | `CRM_EduPulse/code/` zip 안 `frontend/screenshots/`, `frontend/src/`, `CRM_EduPulse/logos/` |
| Reception 24/7 (Reception 24:7) | **있음**: 로고 시안 9장(남색·청록 위주, "Reception247"/"Reception 24/7" 표기 섞임, `code/reception/logos/` 4장은 같은 파일), Concept Design 와이어프레임 5장(Home, Conversations, Agent Studio, Channels, Feature visibility, 화면 표기는 "Concierge"), 덱·아키텍처 다이어그램, 사장용 웹 앱 11화면(바닐라 JS, 남색 #1E2557 + 마리골드 #F2B544, 실행하면 볼 수 있음). 와이어프레임·코드 UI·로고 색이 세 벌 다 다름 | `Reception 24:7/logos/`, `docs/` docx·pptx 안 그림, `code/concierge-full.zip` 안 `src/concierge/web/` |
| ClinicOS | **있음**: 로고 시안 PNG 5장(남색·청록·연두, 십자가 + 심전도 + C 모양), 문서 그림 2장(리셉션 6단계 흐름도, 아키텍처 층 구조도). 프론트엔드 없음 | `ClinicOS/Logos/`, `Docs/` docx·pptx 안 그림 |
| SoloPilot | **있음**: 로고 시안 PNG 5장(종이비행기, V자 그라데이션, 주황 굵은 글자, 궤도 원, 나침반 별: 방향 제각각), docx 그림 2장(오너 3번 터치 흐름도, 3루프 아키텍처), Remotion 숏폼 영상 tsx 1개, Slack 승인 카드 레이아웃. 웹 화면 없음, 덱에 이미지 없음 | `SoloPilot/Logo/`, `Docs/`, 코드 zip 안 `render/src/ShortVideo.tsx` |
| Picker | **코드만**: 이미지·시안 없음. Next.js 웹 8화면 + Expo 모바일 8화면(실행하면 볼 수 있음), 토큰 ink #12453F · citrus #F2B33D · Atkinson Hyperlegible, 장바구니를 "줄 공책 쇼핑 목록"으로 그린 디자인, `docs/DESIGN.md` | `Picker/` phase4.1 zip 안 `clients/web/app/`, `clients/mobile/src/` |
| Iceman | **코드만**: 이미지 없음. Next.js 관제 콘솔 10화면(Fleet 지도·로봇 표, 역할 전환, 작업 구역·콘 지도, STOP/SLOW 패들, 사건, 모듈 토글, 명세서, 로그인), 순수 CSS 변수(강조 #0b5cd5, 비상 정지 #c4161c, 라이트/다크) | `Iceman/iceman/console/` (최신은 `iceman-phase-10-sim.zip` 안 같은 경로) |
| KinderPulse CRM (CRM_kinderpulse) | **일부**: 이미지 없음. 정적 HTML 2개(설치 마법사, 기능 스위치 화면) + `kp.css`(녹색 #2F5D50, 노랑 #E2B33C, Atkinson Hyperlegible). (12/08 정정: `kp.js`도 있었음, 12/05 "없음"은 기록 오류) | `CRM_kinderpulse/app/static/` |
| RetailPulse (CRM_RetailPulse) | **거의 없음**: 코드 안 인라인 직원용 화면 1개("Today" 카드)와 앱 아이콘 SVG(남색 #1F3A5F 위 흰 상승선)만 | 최종 zip 안 `app/modules/platformx/data_router.py` |
| BuildPulse (CRM_BuildPulse) | **없음**: 스타일 없는 랜딩 페이지 HTML 생성 함수만, 매뉴얼에 "no user interface yet" |  |
| CarePulse (CRM_CarePulse) | **없음**: API 문서(/docs)와 코드 속 최소 HTML 2개(랜딩 폼, 수신거부)만 |  |
| EstatePulse (CRM_EstatePulse) | **없음**: API 문서와 서버가 만드는 단순 HTML(브로슈어, 동네 페이지, 매물 페이지)만 |  |
| HospitalityPulse (2개 폴더) | **없음**: API 문서(/docs)만 |  |

- 사이트 비주얼로 바로 참고할 만한 것: EduPulse 스크린샷 8장, Reception 24/7 와이어프레임 5장. 로고는 EduPulse, Reception 24/7, ClinicOS, SoloPilot 모두 **최종안 없이 시안만** 있음
- 새 폴더 어디에도 Figma 링크와 영상 파일은 없음
- 디자인 토큰이 제품마다 다름(남색 계열이 많고 글꼴은 Atkinson Hyperlegible이 4곳). 허브에 올릴 때는 허브 공통 스타일로 다시 그리는 것을 전제로

12/08 추가 (Others_CRM_261208): CRM 12개 시각 자료

| 제품 (12/08 폴더) | 자료와 종류 | 위치 |
|---|---|---|
| BuildPulse | **목업 PNG 8장**(3200×2000, 네이비 사이드바 + 주황, 대시보드·프로젝트·RFI·현장·조달·장비·품질·AI 에이전트) + React 웹 앱 | `latest build/Interface Design/` |
| CarePulse 의료 | **목업 6화면 × 4벌**(원본, v2, FINAL 승인본, SUPERSEDED) + **실제 웹 앱 화면 캡처 13장**(흰 배경 + 파랑) | `latest build/docs/`, `carepulse_complete.zip/screenshots/` |
| EduPulse CRM | 변경 없음(로고 20장, 스크린샷 8장) | 12/05와 같음 |
| EstatePulse | **v2 목업 8화면**(HTML 8 + PNG 8, 흰 배경 + 남색, Inter) + 웹·모바일 앱 코드 | `latest build/docs/latest/` |
| HospitalityPulse | **실제 화면 캡처 56장**(직원 앱, 설정, 플랫폼, 투숙객 포털, 예약 위젯. 진남색 + 베이지, 세리프 제목) | `v1.4.0_Complete/docs/new_v1.4.0/screenshots/` |
| RetailPulse | **로고 png·svg 6개**(분홍→보라, 1.0) + **2.0 목업 PNG 5장**(파랑) + Interface Design HTML·PDF. 로고와 목업 로고가 다름 | `Archive/logos/`, `Latest Build/docs/` |
| KinderPulse (빌드 이름 "CarePulse") | **목업 7장**(크림 + 파스텔, 해 로고 "CarePulse", 날짜 2025년 5월) + **KinderPulse 로고 시안 5장** | `Latest Build/Interface Design/`, `Latest Build/logos/` |
| Logistics CRM | **목업·캡처 없음.** 앱 아이콘 SVG 1개(진남색 + 금색 L), 아키텍처 흐름도 4장 | `phase12.zip`, System Architecture docx |
| Kinetic Recreation Cloud | **목업 PNG 21장**(직원 14 + 회원 모바일 7, 진남색 + 에메랄드) + Mockup Pack PDF | `docs/... UI Mockup Screens PNG.zip` |
| MarketPulse | **목업 PNG 10장**(진보라 + 분홍 "Pulse", 콘텐츠 캘린더 포함) | `docs/MarketPulse_Client_Mockups.zip` |
| Well-being & Fitness CRM | **실제 화면 캡처**(docx 안 그림: Concept v2 28장, Administrator Manual 46장. 흰 배경 + 청록). 별도 이미지 파일 없음 | `docs/Concept and Design Document v2 (with mockups).docx` |
| Defence CRM | **실제 화면 캡처 영어 37 + 말레이어 36장**(1440×900, 진남색 + 노란 등급 띠) + 같은 화면 HTML. `logos/`는 빈 폴더 | `docs/Defence CRM v2 Interface Mockups.zip` |
| Financial and Accounting CRM (12/09) | **실제 화면 캡처 43장**(1440폭, 흰 배경 + 파랑, AI 부분만 연보라, 라이트·다크). 로고 없음, 앱 아이콘만 | `accounting-crm_full_phase7.zip` 안 `docs/screens/` |
| AgriCore CRM (12/09) | **목업·화면 캡처·로고 없음**(zip 안 이미지 0개). Concept에 와이어프레임 설명만 글로 | - |
| AutoPulse (12/09) | **목업·화면 캡처·로고 없음**(zip 안 이미지 0개). 사용자 가이드에 화면 설명만 글로 | - |
| Tessera IT CRM (12/10) | **클릭 가능한 HTML 목업 17화면 + PNG 18장**(2160×1350, 흰 배경 + 청록, AI 부분 보라, 라이트·다크) + **실제 웹 앱 캡처 10장**(1440×900, 데이터 적음). 로고 없음 | `docs/Tessera IT CRM - Front-end Design Concept.zip` › `screens/`, 코드 `docs/screens/` |
| LegalCRM (12/10) | **목업·캡처·로고 없음.** Deck은 글·도형만, 화면은 Concept에 글로만 설명. `logos/` 빈 폴더 | - |
| Marine and Aquatic CRM (12/10) | **목업·캡처·로고 없음.** Deck 안 흰색 아이콘 PNG 18장(256×256), 12장에 도형으로 그린 UI 목업 1개 | `docs/04 Stakeholder Deck`(v1·v2) |
| Sports CRM (12/10) | **목업·캡처·로고 없음.** 구조도 2장(2316×1002, 2787×781), Deck 아이콘 20장(256×256), 테스트 샘플 jpg 3장(200×200 초록 사각형) | 03 Architecture docx, 04 Deck pptx, 코드 `media/` |
| CloseBird (12/10) | **실제 웹 앱 캡처 10장**(1440×900, 데모 워크스페이스 "Pulse Labs", 흰 배경 + 파랑, 다크·아랍어 RTL 포함). 문서 그림 0장, 로고 없음 | `closebird-v1.1-final.zip` › `closebird/docs/screenshots/` |
| PostHub (12/10) | **화면 캡처·목업 없음.** Architecture 구성도 1장(3511×1508), Deck 작은 아이콘 11개, 앱 아이콘(1024×1024, 남색·청록·흰 P·주황 점) | `docs/PostHub System Architecture.docx`, Deck 5·6장, 코드 `packaging/icon.png` (`logos/` 빈 폴더) |
| Zira (12/16, 12/22 갱신) | **12/22 v3.2: 승인된 토큰 사용량 대시보드 목업 1장**(1280×720, 흰 배경 + 초록) + **실제 빌드 캡처 14장**(1440×1000, 대시보드·Vault·Cascade·Role Packs·Tenants·Settings·알림·MCP, 목업과 거의 같은 모양). 12/16: 디자인 시안 2장(Concept, 보라·민트) + 앱 캡처 2장(User Manual, Sage Linen 초록) + 로고 5종(최종안 표시 없음) | 12/22 `zira-ai/docs/design/`, 12/16 `docs/02_Zira_Concept_Design.docx`, `code/Zira AI v1.0 - User Manual.docx`, `logos/` |
| HomeReel (12/16) | **화면 캡처·목업 없음.** 문서 그림 0장. 로고 5장(집 + 필름 릴, 분홍→보라, 최종안 표시 없음) + SNS용 그래픽 5장(커버 2400×800, 정사각 3장, 세로 1080×1920) | `Logos/` |

- 12/04 폴더에서 "없음"이던 BuildPulse, CarePulse, EstatePulse, HospitalityPulse가 12/08에는 모두 목업이나 실제 화면 캡처를 가짐
- 툴 페이지 비주얼 참고로 가장 쓸 만한 것: 실제 코드 화면 캡처(HospitalityPulse 56장, Defence 73장, CarePulse 의료 13장, Fitness docx 안 캡처). 목업 중에는 AI 생성으로 보이는 것(CarePulse 의료 승인본, KinderPulse 목업)이 있어 "시안" 표기 필요
- 로고: 최종안이 있는 제품 없음. RetailPulse·MarketPulse의 분홍·보라 계열은 우리 Pulse 색과 혼동될 수 있음
- Figma 링크·영상: 12개 폴더 모두 없음

## 4. CEO 확인 사항 전체 목록 (중복 정리)

### 공통
1. 상태 표기와 CTA: 실제 고객이 없는 제품들을 "Request a demo", "Join the pilot", "Talk to us" 중 무엇으로 보여줄지 (In design은 안 씀)
2. 쓸 수 있는 주장 범위: 규정 준수, 성능 숫자, 효과(시간 절약, 사고 감소)를 어디까지 쓸지. 법률 검토 전 문구 수준
3. 가격: 공통 US$29/79/199를 어느 제품에 쓰고, 어느 제품을 Contact sales로 할지. Primeform, Lumina, Plotara, Aegis의 문서 가격이 최종인지
4. 브랜드 주체: 모든 제품을 Formee 이름으로 소개해도 되는지 (문서 대부분이 SCEI / Formee Holdings, 연락처는 scei.edu.au)
5. SCEI, SCEI-HE 이름: 고객이나 파일럿으로 사이트에 써도 되는지
6. 상표: BigBrother, Aegis, Lumina, Primeform, Sportsman, Plotara, Watchdog 상표 검색을 했는지
7. 데이터 위치: 제품마다 Azure 호주 / 나라별 / AWS가 섞여 있음. 사이트에 데이터 보관 위치를 쓸 수 있는지

### 산업과 구성
8. Watchdog을 위한 새 산업(AI governance 등)을 만들지, Security에 둘지. 이 repo의 governance-platform 제품과 같은 것인지
9. Aged Care platform과 AI Human Rights Stack을 하나로 합쳐도 되는지
10. Marking & Grading, Course Design을 LMS 안 기능으로 합칠지, 별도 툴로 둘지
11. LMS와 SMS를 한 세트로 소개할지
12. Aegis를 Security에 추가하고, 시험 감독 때문에 Education에도 보여줄지
13. Sportsman을 Sports에 추가하고, Primeform과 관계(별도 / 연동)는 무엇인지
14. Aegis "Platform only"(카메라 AI)와 BigBrother의 경계

### 제품별
15. BigBrother: 대외 이름(감시 상징 문제), 주유소 특화 소개로 바꿔도 되는지, 카메라를 공급하는지 기존 카메라를 쓰는지, Dahua 하드웨어 고정 여부, 50+ 기능 중 사이트에 쓸 범위, 로고 선택
16. Watchdog: 외부 판매 제품인지 사내 파일럿용인지, HR 시스템 확정, 가격 기준(에이전트당 / 조직당), 근거 문서인 제안서 v2 공유
17. Aegis: 이름 "Aegis" 확정과 "Iron Man" 비노출, 미국 판매세 플러그인을 요청한 이유(미국 진출 계획), 클라우드(AWS 문서 vs Azure 코드), 정부·시험기관용 비중국산 휴머노이드가 있는지, 경비업 면허 파트너
18. BlueGen: 제품 정체(검증 도구 / 리드 납품 / 아웃리치), 구매 명단과 LinkedIn 레퍼런스 데이터의 출처, 실제 이메일·전화 검증 계획, 문화 배경·건강·할랄 필터 유지 여부, KPI 17% vs 85%, 법률 검토
19. Childcare Robot: 실제 로봇을 사거나 시험했는지, 퇴근 후 순찰을 넣을지, 로봇이 아이에게 직접 말하는 학습 활동과 아이별 점수를 공개할지, 시범 주와 파트너 어린이집, 말레이시아 대상 여부
20. Lumina: 이름 확정(옛 이름 Sprout to Scholar 폐기?), 마스코트(Lumi vs Pip), 대상 연령(3세 / 4세), 호스팅(나라별 vs 한 리전), 말레이어·타밀어·체육 코치 일정, 법률 검토, 결제 방식(PayPal, WeChat Pay)
21. LMS / SMS: 다른 고등교육기관에도 팔 제품인지, 직업교육기관(RTO)까지 넓힐지, 정부 보고(TCSI), PRISMS, 실제 이메일·카드 결제 연동 일정, 원본 설계 보고서 공유
22. Primeform: 공식 가격(덱 vs 코드), "built for 30 sports, 5 first" 표현, LLM 공급자, 파일럿 클럽, 선수 이적 마켓 노출 여부(미성년 이적 위험)
23. Sportsman: 스케치의 원 6개가 스테이션이 맞는지, "football"이 AFL인지, 로봇 역할(필드 전체 운영 vs 사이드라인 보조), 로봇 업체 문의서 3통 발송 여부, Ironbark Fields·AAS·Wyndham과 실제 대화 여부
24. Plotara: 제품 정의(부지 개발 분석 vs 구매자 부동산 플랫폼), PropertyHub → Plotara 이름 변경, 첫 출시 국가, 부동산 데이터 라이선스 계약, 권장 매입가·성장 예측의 금융 조언 규제 검토

### 이미지와 자료
25. 실제 대시보드 화면(BigBrother 스크린샷 13장, Lumina, LMS 화면 등)을 사이트 비주얼로 써도 되는지
26. 로봇 제품(Aegis, Childcare, Sportsman)에 어떤 이미지를 쓸지 (실물 로봇이 없어 일러스트 권장)

### 12/04 추가 제품
27. HR Module: 외부 판매 제품인지 SCEI·SCEI-HE·Formee Express 사내 포털인지 (판매라면 교육기관 전용 / 일반 기업), 허브의 AI 메일·행사 AI·리뷰 어시스턴트를 "coming" 없이 써도 되는지, LinkedIn API 승인 현황, 새 빌드가 기존 백엔드를 대체하는지, 가격 모델(직원 수당 / 기관당)
28. Crew OS: 상표 검색 전 "Crew OS" 공개 사용 여부와 백업 이름 (crewos.ai가 같은 카테고리), HR·HR bundle 배치가 맞는지, 가격과 과금 단위(워크스페이스 / 에이전트 / 작업량), 착수 시점(BlueGen 이후?), Watchdog과의 관계, 파일럿 업종(어린이집, 요양, 리테일)
29. Course Design: V3_17이 최신본인지와 개발 출처, 승인 게이트를 실제 기능으로 만들지, Accreditation Report와 Unit Outlines를 뺀 이유와 재도입 여부, 구인 데이터 출처(SEEK, LinkedIn, Indeed), 실존 대학 데이터와 SCEI-HE 노출, LMS 과목 초안과 같은 엔진인지, 대상(호주 HE / VET / NZ), 가격 모델
30. Marking & Grading: LMS 하위 기능인지 단독 판매인지 (단독이면 과제·제출·루브릭은 어디서), 허브에서 LMS와 합칠지, 대상(고등교육만 / K-12, VET), 실제 AI 채점 UAT(Shreyas, Infanta) 일정, 가격 모델(LMS 포함 / 별도 / 건당), Get notified를 이 툴에만 둔 이유
31. Pulse: 허브 링크를 실제 서비스 주소로 바꿀지, Formee 계정과 Pulse 계정을 합칠 시점, Sales and Marketing 번들에 넣을지 따로 팔지

### 12/05 추가 제품 (Others_261204)
32. "~Pulse" CRM 7개(Build, Care, Edu, Estate, Hospitality, Retail, Kinder): 우리 Pulse와 같은 패밀리 브랜드로 공식화할지 이름을 바꿀지, 7개 모두에 있는 소셜 콘텐츠 기능을 Pulse 연동으로 대체할지, 업종별로 흩을지 "AI CRM" 한 묶음으로 보여줄지 → **12/08: 이름은 대표님이 만든 그대로 씀.** 7개가 한 제품의 에디션인지 각각 따로 파는 제품인지는 아직 확인 필요
33. 새 산업: Retail, Hospitality, Construction을 만들지 (만들면 8개에서 11개), 아니면 기존 산업(Sales and Marketing, Real Estate, Security)에 넣을지 → **12/08 결정: 새 산업 안 만듦.** CRM 7개는 Sales and Marketing(AI CRM 에디션, 업종 페이지 교차 노출), Iceman은 Security, Picker는 Sales and Marketing(임시)
34. 근거 문서: 여러 폴더 README가 근거로 드는 System Architecture, Concept, Benchmarking, Stakeholder Deck 문서가 ~Pulse 폴더와 Iceman 폴더에는 없음. 받을 수 있는지
35. BuildPulse: 화면 없는 API 백엔드인데 UI 계획과 공개 시점, 요금제 4단계 금액, 코드 안 EstatePulse·EduPulse·CarePulse 팩과 각 폴더 제품의 관계
36. CarePulse: Health 배치와 ClinicOS·Reception 24/7과의 구분, 의료 광고·개인정보 법률 검토와 트리아지 파트너 일정
37. EduPulse CRM: 이 폴더 앱과 BuildPulse 안 "EduPulse pack" 중 정본, 허브 SMS와 역할 경계(지원서·입학 제안·결제), SCEI 파일럿용인지 외부 판매용인지, 로고 최종안, (12/22) HTML 디자인 시안 메뉴와 실제 앱 메뉴 중 최종, 새 디자인 실제 앱 캡처
38. EstatePulse: Plotara와 한 쌍(구매자 쪽 + 중개사무소 쪽)으로 보여도 되는지, 중개인 요금 기준, Phase4_Complete_v2가 최종본인지
39. HospitalityPulse: 두 폴더가 완전히 같은데 최신본이 따로 있는지, 파일럿 목록의 실존 회사 이름(Hoshino Resorts 등)을 데모에 써도 되는지
40. RetailPulse: "Pulse family" 이름 공개 여부, 요금제 금액과 근거 문서(Concept 14장), 파일럿 3곳(말레이시아·호주·미국)이 실제 고객인지
41. KinderPulse CRM: 이름이 임시(placeholder)인데 공개 이름, 빠진 의존성(OpenCV 등)이 들어 있는 최신 전체본(12/08: v1.0·v1.1에서 해결, kp.js 누락은 12/05 기록 오류), 아동 사진 얼굴 흐림과 "onshore data" 법률 검토·실제 검증, CCS 소프트웨어 등록 계획
42. ClinicOS: working name 공개 여부, 문서의 US$499/지점 등 가격이 확정인지, Reception 24/7과 같은 제품인지(합칠지), Architecture 문서는 "코드 없음"인데 코드가 있어 현재 단계는
43. Iceman: 마블 캐릭터 이름 유지와 상표, Construction 새 산업 vs Security, 원본 기획서 Draft v1 공유, 휴머노이드 벤더와 파일럿 파트너 실제 접촉 여부, 최신본 = phase-10-sim 확인
44. Picker: Formee 허브 제품인지 별도 사업인지(허브라면 새 산업 vs 외부 링크), 주문 상한 RM 20,000(docx) vs 시장별 현지 통화 20,000(최종 코드), 수수료 6%·최소 3.00과 도매업체 0~40% 확정 여부, 할랄·코셔 방향
45. Reception 24/7: Concierge(문서·코드 이름)와 같은 제품인지, 공개 이름과 로고(9안 중), Crew OS Receptionist와 별개인지, "사람 없이 운영" 메시지를 써도 되는지, US$39/129/299 확정 여부, 1차 시장 말레이시아
46. SoloPilot: 내부 시스템인지 판매 제품인지, 판매라면 가격과 방식(설치형 vs 운영 서비스), Pulse·Crew OS와 겹치는 부분 정리
47. 디자인 자료: EduPulse 스크린샷과 Reception 24/7 와이어프레임을 허브 비주얼 참고로 써도 되는지, 로고 시안(EduPulse 20장, Reception 9장, ClinicOS 5장, SoloPilot 5장) 중 최종안이 정해진 것이 있는지

### 12/08 CRM 폴더 (Others_CRM_261208)
48. **CRM 가격(12/09 사용자 결정 반영):** 피그마 Pricing reference에 있는 제품은 피그마 값(12/07 출시가), 피그마에 없는 새 제품(AI CRM 12개, ClinicOS, Reception 24/7, Picker, SoloPilot, Iceman)은 대표님 폴더 문서 제안가로 문서에 기록함. 대표님께 확인할 것: (1) 이 기준이 맞는지(12/07 메일의 CRM US$49 / 99 / 199 대신 폴더 제안가), (2) 폴더 가격이 없는 HospitalityPulse·RetailPulse·SoloPilot 가격, (3) 통화(A$·US$·RM)와 과금 단위(회사·사용자·사이트·학생·아동·지점)를 사이트에서 통일할지
49. **CarePulse 이름 충돌:** 의료(Healthcare 폴더)와 어린이집(Childcare 폴더) 빌드가 둘 다 "CarePulse". (12/09: 문서·허브에서는 어린이집을 KinderPulse로 표기하기로 함. 대표님께는 어린이집 빌드 이름을 KinderPulse로 되돌려도 되는지만 확인) 의료 CarePulse에서 요양을 뺀 것이 의도인지, 11/28 빌드와 12/05 HC 빌드 중 기준
50. **MarketPulse와 Pulse:** MarketPulse가 우리 Pulse의 CRM판인지 별개인지. SNS 콘텐츠 생성·게시를 어느 제품이 맡을지. 정해지기 전 허브 공개 보류 동의
51. **Kinetic과 Well-being & Fitness:** (12/09 별개 에디션으로 정리) Kinetic 안의 피트니스 모듈을 Well-being & Fitness CRM으로 대체하고 Kinetic은 레크리에이션만 파는지. Fitness CRM의 제품 이름("Harbour Fitness"는 데모 고객 이름)
52. **교차 노출:** Kinetic·Fitness → Sports, Defence → Security 교차 노출 여부
53. **Defence 판매 자격:** 방산 소프트웨어 판매에 필요한 업체 보안 인가·국가 인증 계획, 탄약 모듈 공개 여부, 첫 시장(말레이시아로 보임)
54. **Logistics 이름·시장:** "Logistics CRM" 일반 명칭 유지 여부, 말레이시아 먼저가 확정인지, uCustoms·MyInvois·운송사 연동 계획, Defence와 같은 시리즈인지
55. **코드베이스 교체:** BuildPulse·CarePulse·HospitalityPulse·RetailPulse·KinderPulse(빌드 이름 "CarePulse")가 12/04 이후 코드를 새로 짬. 허브 설명은 최신 빌드 기준으로 하면 되는지, 이전 빌드는 폐기인지
56. **출시 상태 표기:** 여러 문서가 "complete", "BUILT", "production ready"라고 쓰지만 실제 연결·배포·고객 0. 허브에서 "Available now" 대신 "Request a demo"·파일럿 모집으로 표기할지
57. **공유 폴더 정리:** Defence 빈 `logos/`, 깨진 iMac 충돌 사본, Kinetic의 "Authorship Verdict"(내부 작성 경위 문서), 폴더마다 많은 "- Copy 1·2" 사본

### 12/09 Financial and Accounting CRM
58. **Pulse Ledger:** 공개 이름(우리 Pulse와 혼동), 허브 위치(AI CRM 에디션 vs 업종 공통), 가격(문서 제안 A$33 / 75 / 99 / 459 vs 출시 임시가 US$49 / 99 / 199, 통화 표기)
59. **회계 규정 승인:** 세금·급여·전자세금계산서 규칙 29개 승인자(세무사·급여 전문가), ATO DSP·LHDN 중개자·Peppol 액세스 포인트 등록 계획. Concept에서 "계획 없음"이던 설치형·영국·미국·인도 기능을 판매 범위에 넣을지. 원본 폴더 위치

### 12/09 AgriCore CRM, AutoPulse
60. **AgriCore CRM:** 이름 확정, 가격(문서 제안 A$89 / 299 / 1,190~ vs 출시 임시가 US$49 / 99 / 199), 클라우드(코드 예시 AWS KMS, 다른 제품은 Azure), 인증 체크리스트(LPA, MSPO, EUDR) 검토자, 원본 폴더 위치
61. **AutoPulse:** 가격 금액 없음(출시 임시가 vs 기본료 + 사용자 + 지점 구조), 말레이시아 먼저 출시 확정 여부, 이름(우리 Pulse와 겹침), 원본 폴더 위치

### 12/10 Tessera IT CRM
62. **Tessera IT CRM:** 가격 두 벌(Concept·Deck $15 / 39 / 69 / 109 vs Price Benchmark $19 / 49 / 89 / 139) 중 최신, 공개 이름(Tessera는 working name), 출시 시장(말레이시아·싱가포르·호주 먼저)
63. **CloseBird와 Zee:** Concept가 재사용한다는 대표님의 CloseBird 플랫폼(release 1.0)이 무엇인지, 허브에 올릴 제품인지. "Zee's agent" 3개(일정, 문서·계약, 보고)가 확정 범위인지. 원본 폴더 위치 (12/10: CloseBird는 2-42로 추가. 허브 판매 여부는 67번)

### 12/10 LegalCRM, Marine and Aquatic CRM, Sports CRM
64. **LegalCRM:** 폴더에 금액도 요금제 이름도 없음. 출시 임시가를 쓸지, 법률사무소용으로 따로 정할지. 이름 확정, 파일럿 사무소, 실제 AI 제공자·호스팅 리전(Deck의 미결 항목)
65. **Marine and Aquatic CRM:** 가격 없음(출시 임시가 vs 정박지 수·업종별). 공개 이름, 첫 시장(데모는 호주, 통화 USD), 7개 분야를 한 번에 낼지
66. **Sports CRM과 Primeform:** 둘 다 Sports에 둘지, Sports CRM을 Primeform의 영업·스폰서 모듈로 합칠지, AI CRM 에디션에만 둘지. 가격(Starter 무료 + Pro $99~$299 vs 출시 임시가 vs Primeform $29 / 79 / 199 / 999), 공개 이름

### 12/10 CloseBird, PostHub (CRM 아닌 단독 제품)
67. **CloseBird:** 허브 판매 제품으로 올릴지, AI CRM 에디션들이 쓰는 내부 플랫폼으로 둘지. 올린다면 가격과 판매 방식(고객 서버 설치형 vs 호스팅). 이름 CloseBird 확정 여부(이름 충돌 검사 없음, 비교 대상 오픈소스 Sellbird와 비슷함)
68. **PostHub:** 허브에 단독 제품으로 올릴지, Pulse의 데스크톱·아시아 플랫폼 확장으로 합칠지. 가격(문서 방향 "무료 코어 + Pro", 금액 없음), 무료 배포 여부. 바탕 앱 HomeReel도 허브 제품인지

### 12/16 Zira (Across Industries, 12/22 갱신)
69. **Zira:** 가격 3벌(코드 RM 회사당 99 / 299 / 999, 가격 보고서 권장 RM149 / 449 / Agency 1,290, Deck USD 좌석당 $19 / $49 / Agency $499) 중 무엇을 쓸지. 판매 방식(PC 설치형 vs 호스팅), 대표님이 보여준 화면의 주소(인터넷 주소가 있는지), 최종 버전 확인(12/22 받은 v3.2 zip보다 zira-dev 테스트 서버가 새 빌드로 보임), 외부 판매인지 SCEI·Formee AI 내부용(Role Pack 파일럿)이 먼저인지, CloseBird·Crew OS·AI CRM 에디션과의 관계(공통 기반인지 별도 판매인지)

### 12/16 HomeReel (Sales and Marketing)
70. **HomeReel:** PostHub와의 관계(HomeReel을 따로 팔지, PostHub가 대체하는지, 하나로 합칠지). 가격 또는 무료 배포인지. 로고 최종안, 원본 폴더 위치

## 5. 문서 히스토리와 기록

제품 기록 표(예전 5장 기록 표), 업데이트 기록(날짜순), 이 문서를 읽는 법, 실제 상태 표기. 12/15에 문서 맨 위에서 이곳으로 옮김.

### 5-1. 제품 기록 표 (예전 1장 표)

12/15에 1장 표를 테스트 서버·가격 표와 합치면서, 폴더 이름·slug·대상·가장 큰 리스크가 있는 원래 표를 이곳으로 옮김. 문서 곳곳의 "5장 기록 표 N행"은 이 표의 행 번호.

| # | 제품 (폴더) | 허브 산업 · 현재 slug | 한 줄로 | 대상 | 실제 상태 | 가장 큰 리스크 |
|---|---|---|---|---|---|---|
| 1 | AI Human Rights Stack (Aged Care Build) | Health · `ai-human-rights-stack` (같은 산업의 `aged-care-platform`과 중복) | 동의, 사생활, 사람의 최종 결정을 매번 먼저 검사하는 요양원·병원·치과용 AI 플랫폼 | 요양원, 병원, 치과 운영자 | 코드 일부 동작 (테스트 461, 낙상 감지는 규칙 기반, 편향 데이터는 가짜) | 실제 시설 검증 없음. 규정 준수, 공정성 테스트 주장 근거 없음 |
| 2 | BigBrother (BigBrother Build) | Security · `bigbrother` | 주유소·편의점 체인용 AI CCTV 안전·보안 플랫폼 | 여러 매장을 운영하는 주유소 네트워크 오너 | 코드 일부 동작 (로컬 데모, 감지 플러그인 17개) | "Big Brother"(감시 상징) 이름. 문서는 50+ 기능, 코드는 17개, 무기 감지 모델 없음 |
| 3 | Watchdog (watchdog) | Security · `security-watchdog` (산업, 문구 둘 다 틀림) | 회사 안 AI 에이전트의 위험한 행동을 멈추고 사람이 승인·정지하게 하는 감독 플랫폼 | IT·보안 책임자, 재무·HR 책임자, IT 관리 업체(MSP) | 코드 일부 동작 (테스트 개수 문서와 정확히 일치, 가장 정직한 폴더) | 허브가 카메라 보안처럼 소개해 제품 정체와 정반대로 읽힘 |
| 4 | Aegis (Iron Man) | Security · **새로 추가 필요** | 휴머노이드 안내 로봇·순찰 로봇 + 원격 관제팀을 월 구독으로 파는 경비 서비스 | 대학 캠퍼스, 시험장, 오피스, 현장 | 코드 일부 동작 (규모 큼, 전부 시뮬레이션) | 실제 로봇, AI 모델, 배포, 벤더 접근 모두 0. 경비업 면허, 과장 광고 |
| 5 | BlueGen (BlueGen Build) | Sales and Marketing · `bluegen` | 구매하거나 CRM에서 뽑은 잠재고객 명단을 정리해 고객사별로 나눠 주고, 사람이 승인한 메시지만 보내는 리드 운영 도구 | 리드 운영팀 (고객사: 어린이집, 요양, 리테일, 치과, 칼리지) | 코드 일부 동작 (AI와 발송은 전부 mock) | 허브의 "verified, reachable leads"는 근거 없음. 스팸·개인정보 법 위험 |
| 6 | Childcare Support Robot (Childcare Build) | Childcare · `childcare-humanoid-robotics` | 어린이집에 휴머노이드 보조 로봇을 사 주고 관리해 주는 서비스 (정리, 물건 가져오기, 학습 프롬프트) | 호주 어린이집 운영자 | 코드 일부 동작 (시뮬레이션에서만) | 실제 로봇 없이 아이 곁에서 일하는 로봇처럼 보이는 것 |
| 7 | Lumina (Kids Build) | Education · `lumina-for-kids` | Prep부터 Year 12까지 아이용 AI 학습 앱 (AI 튜터, 책 읽기, 교사 도구) | 부모, 학생, 교사, 학교 | 코드 일부 동작 (AI·결제 시뮬레이션, 과목 레슨 미구현) | 아동 개인정보 법률 검토 없음. 피치 덱의 차별점 대부분이 코드에 없음 |
| 8 | LMS (LMS Build) | Education · `lms` | 호주 고등교육기관용 학습관리시스템 (AI 채점, 과목 초안, 학업 위험 학생, AI 튜터) | 기관 한 곳 (SCEI-HE) | 코드 일부 동작 | 한 기관 맞춤 빌드, SMS 없이 안 돎, Marking & Grading과 크게 중복 |
| 9 | SMS (SMS Build) | Education · `sms` | 호주 고등교육기관용 학생관리시스템 (문의, 입학, 시간표, 출석, 수납) | 기관 한 곳 (SCEI-HE) | 코드 일부 동작 (이메일, 정부 보고 TCSI는 stub) | 정부 보고, 유학생 규정을 지원하는 것처럼 보일 위험 |
| 10 | Primeform (Primeform) | Sports · `primeform` | 유소년부터 시니어까지 선수 기록, 훈련 부하, 선발, 클럽 운영을 묶은 AI 스포츠 클럽 플랫폼 | 아카데미, 클럽, 학교, 리그 | 코드 일부 동작 (AI, 웨어러블, 소셜, 결제 전부 가짜) | 30종목 팩은 전부 초안, 가격표가 두 벌, 과장되기 쉬움 |
| 11 | Primeform Build - Phases 1-9 (Shared) | Sports · `primeform` (같은 제품) | Primeform 코드 phase1~9의 공유용 복사본 | 위와 같음 | 위와 같음 (파일 완전 동일) | 별도 제품으로 오해하지 않기 |
| 12 | Sportsman (Sportsman) | Sports · **새로 추가 필요** | 지역 경기장에 설치하는 운영 시스템 (카메라, 필드 스테이션 6개, 사이드라인 휴머노이드, 의료 호출, 비디오 판정 자료) | 구장 운영자, 클럽, 리그, 주니어 아카데미 | 코드 일부 동작 (합성 데이터만, 로봇 연결부는 비어 있음) | 아이 근처 로봇 + 건강·판정 기능인데 실제 로봇, 구장, 영상 0. 로봇 업체 문의서도 미발송 |
| 13 | Plotara (Property Build) | Real Estate · `plotara` | 집 사는 사람용 부동산 정보와 거래 마켓플레이스 (검색, 시세, 대출, 보험, 시공 견적) | 구매자, 집주인, 투자자 + 중개인, 은행, 보험사 | 코드 있음 (데이터, 분석 전부 합성) | 허브 문구(부지 개발 분석)가 실제 제품과 다름. 권장 매입가가 금융 조언처럼 읽힘 |
| 14 | HR Module (HR Build) | HR · `hr-module` | SCEI·SCEI-HE·Formee Express 사내 HR 포털을 다시 만든 빌드 (채용 + AI 스크리닝, 휴가·결재 6종, 직원 기록, 근무표·출퇴근, HR 문서, 교원 비율) | 교육기관 HR팀, 채용 담당, 결재권자, 직원 (1차는 사내) | 코드 일부 동작 (테스트 110 + E2E 31, 문서와 정확히 일치. AI는 규칙 기반, LinkedIn은 가짜 클라이언트로 꺼 둠, 실제 DB 대조·배포 0) | 허브가 코드에 없는 AI 기능(메일 작성, 행사 AI, 어시스턴트)을 소개 중이고 사내용 빌드를 출시된 SaaS처럼 보이게 함 |
| 15 | Crew OS (CrewOS Build) | HR · `crew-os` | 회사를 말로 설명하면 AI 역할 팀(CEO agent, 회계, HR, 리셉션 등)을 설계·훈련해 반복 백오피스 업무를 맡기고 예외만 사람에게 올리는 플랫폼 | 어린이집, 요양원, 리테일, 클리닉, 칼리지 등 반복 업무가 많은 중소 조직의 사업주 | 코드 일부 동작 (테스트 58, 개수 정확. AI 모델·연동·UI 전부 없음 또는 mock, 평가 점수는 placeholder 위 결과) | 허브는 완성 제품처럼 가격까지 표기했지만 실체는 뼈대. "CrewOS" 상표가 같은 카테고리 경쟁사와 충돌 |
| 16 | Course Design (Course guide) | Education · `course-design` | 새 과정을 사업 제안서부터 인가 매핑, 과목, 수업 자료까지 AI 초안 + 사람 검토로 만드는 4단계 커리큘럼 설계 도구 | 호주/NZ 고등교육(일부 VET) 기관의 과정 개발 책임자, 학술 교원, 학사위원회, 품질/인가 담당 | 단일 HTML React 프로토타입. 백엔드·저장·연동 없음, AI 3곳만 Claude 아티팩트 안에서 실제 호출, 나머지 스캔·벤치마크·내보내기·승인은 목업 | 허브가 승인 게이트·실시간 구인 데이터·인가 패키지·Word 내보내기를 약속하지만 원본에선 목업이거나 삭제된 기능 |
| 17 | Marking & Grading Tool (LMS Build 안) | Education · `grading` | 루브릭 기준별로 AI가 점수와 피드백 초안을 쓰고 채점자가 수락·수정·거절, 코디네이터가 공개하는 채점 보조 기능 | 고등교육기관의 채점자, 과목 코디네이터, 학생 | 코드 일부 동작 (LMS 안에서만, 채점 흐름 실코드 + 테스트, AI는 가짜 모델로만 테스트, 실제 제출물 UAT 0) | 단독 제품처럼 보이지만 LMS 없이 안 돎. 검증 안 된 속도·일관성 문구 |
| 18 | Pulse (AI Social Media, 우리 제품) | Sales and Marketing · `pulse` (외부 링크) | 브랜드에 맞는 SNS 이미지·캐러셀·영상을 AI로 만들고 게시까지 하는 콘텐츠 플랫폼 | 브랜드, 마케팅 담당자, 여러 브랜드 운영 팀 | 실제 운영 중 (자체 사이트에서 결제·로그인) | 허브 공통 플랜과 같은 이름, 다른 가격 (연간 15% vs 20%) |
| 19 | BuildPulse (12/08 `Construction (BuildPulse)`, 이전 CRM_BuildPulse) | Sales and Marketing · AI CRM 에디션 (12/08 결정) · **새로 추가 필요** | 호주·말레이시아 빌더용 건설 CRM + 공사 관리(프로젝트, 견적, 현장, 안전, 품질, 장비), AI 에이전트 16개를 하나씩 켜는 구조. 12/08에 코드를 새로 짬(B0~B5.1) | 주거·상업 빌더, 전문 시공업체 (호주, 말레이시아) | 코드 일부 동작 (12/08: 테스트 172, React 웹 앱, Foundry·메일·WhatsApp·Xero 실제 어댑터 코드 있으나 기본 가짜, 배포·고객 0). 가격 제안 있음 A$299/749/1,690 | 목업·웹 앱·가격표까지 있어 완성품처럼 보이지만 실연결 0. Concept는 2027~2028 로드맵인데 코드는 전부 완료라고 함. 문서 가격이 출시 임시가의 약 4배. "~Pulse" 이름 겹침 |
| 20 | CarePulse · 의료 (12/08 `Healthcare (CarePulse)`, 이전 CRM_CarePulse) | Sales and Marketing · AI CRM 에디션 (12/08 결정, 교차 노출: Health) · **새로 추가 필요** | 병원·GP·치과·allied health용 진료·수납 CRM(접수, 청구, 진료 기록, 케어 코디네이션, 분석), 기능 184개, AI 에이전트 5개 + 규칙 대체. 12/05에 새로 짬(CarePulse HC), **요양 빠짐** | 병원, GP·클리닉, 치과, allied health (호주 + HIPAA·GDPR 팩) | 코드 일부 동작 (12/08: 테스트 318 계산 일치, 웹 앱 + 화면 캡처 13장, AI·메시지·청구 전부 샌드박스, DB 기본 SQLite, 배포 0). 가격: 11/28 문서 사이트당 A$299/699만 | 같은 이름으로 대상·시장·가격이 다른 두 빌드. 어린이집 제품의 폴더·코드 이름도 "CarePulse"(문서 표기는 12/09부터 KinderPulse, 25행) |
| 21 | EduPulse CRM (12/08 `Education (EduPulse)`, 이전 CRM_EduPulse) | Sales and Marketing · AI CRM 에디션 (12/08 결정, 교차 노출: Education) · **새로 추가 필요** | 소셜·WhatsApp 문의를 학생 한 명 기록으로 모으고 AI 에이전트가 응대, 학비·입학 제안·대량 발송은 사람이 승인하는 학생모집 CRM. 12/08 코드 변경 없음, 관리자 매뉴얼·가격 벤치마크 추가. 12/22 새 디자인(Frosted Arc + Nunito) 확정, 기능·테스트 변경 없음 | 칼리지·대학 입학·마케팅팀, 상담사 (+ 학생·유학원 포털). 파일럿 SCEI | 코드 일부 동작 (테스트 80, 문서와 일치. AI 기본 규칙 기반 가짜, 채널·결제·음성 샌드박스, 새 에이전트 5개·포털 화면 없음, 배포 0). 가격 제안 있음: 학생당 월 A$0.75~1.00 | 허브 SMS와 업무 중복, "Pulse" 이름 충돌, 팀 공지 메일 "BUILT, Ready for Azure"와 실제 상태 차이 |
| 22 | EstatePulse (12/08 `Real Estate (EstatePulse)`, 이전 CRM_EstatePulse) | Sales and Marketing · AI CRM 에디션 (12/08 결정, 교차 노출: Real Estate) · **새로 추가 필요** | 호주 중개사무소용 AI CRM. 12/08 v2: 1.0(기능 176)을 확장해 227개, AI 에이전트 5개, 기능마다 AI/자동화 전환, 웹·모바일 앱 | 호주 부동산 중개사무소(주거, 임대 관리, 상업, 분양) | 코드 일부 동작 (12/08: 테스트 백엔드 170·웹 15·모바일 10 일치, WhatsApp·Twilio·Graph 실제 어댑터 코드 있으나 기본 standin, 출시 전 계약 13개 필요, 배포 0). 가격: 1.0 문서 사용자당 A$99/249/399 | 가장 완성도 높아 보이지만 포털·전화·신분 확인·신탁 감사 계약 0. 신탁·AML 법적 위험. 이름·소셜 기능이 Pulse와 겹침 |
| 23 | HospitalityPulse (12/08 `Hospitality (HospitalityPulse)`, 이전 두 폴더는 동일 사본) | Sales and Marketing · AI CRM 에디션 (12/08 결정) · **새로 추가 필요** | 숙박·관광 CRM. 12/08 v1.4.0: 새로 짠 코드로 호텔 운영 화면(예약, 객실, 요금, 야간 감사) + 투숙객 포털 + 예약 위젯, 기능 스위치 227개 | 호텔·리조트, 레스토랑, 이벤트 장소, 투어 운영자 (데모 말레이시아) | 코드 일부 동작 (12/08: 테스트 백엔드 106·프론트 27 일치, 화면 캡처 56장, Mews·Rezdy·Stripe 어댑터 실연결 시험 0, OTA·PMS 계약 0, 배포 0). 가격 문서는 전부 TBC | v1.2(UI 없음)와 v1.4.0 두 코드 공존. 핵심 OTA 연동 없음, 가격 미정 |
| 24 | RetailPulse (12/08 `Retail (RetailPulse_`, 이전 CRM_RetailPulse) | Sales and Marketing · AI CRM 에디션 (12/08 결정) · **새로 추가 필요** | 12/08 2.0: 매장 POS·클라이언텔링 중심 리테일 CRM(고객 360, 재고·주문·반품, 로열티, 캠페인, 상담), 기능 스위치 120개, 세 번째 코드베이스 | 매장 + 온라인 몰 운영 소매점 (데모·파일럿 말레이시아) | 코드 일부 동작 (12/08: 테스트 190 직접 셈·문서 주장 없음, 웹 화면, 운영·보안·파일럿 문서, 파일럿 매장은 가상, AI 기본 꺼짐, 메시지 기록만). 가격 없음 | 코드가 세 번 바뀌며 범위 축소(183 → 120). 로고(분홍·보라)와 목업 로고(파랑) 다름. 가격 없음 |
| 25 | KinderPulse CRM (12/08 `Childcare (CarePulse)`, 이전 CRM_kinderpulse. 12/05 빌드의 폴더·코드 이름은 "CarePulse"지만 12/09 결정으로 표기는 KinderPulse) | Sales and Marketing · AI CRM 에디션 (12/08 결정, 교차 노출: Childcare) · **새로 추가 필요** | 호주 어린이집 CRM(문의·대기자·입학, 출석·비율·수면 체크, CCS 수납, 부모 소통, 근무표). 12/05 KinderPulse v1.1 기반으로 "CarePulse" 이름으로 새로 짬, 기능 95개 | 호주 어린이집 원장·교사·부모 (말레이시아·싱가포르 준비) | 코드 일부 동작 (12/08: CarePulse 테스트 54 일치, 웹 화면 10개, 규정 값 "unverified", AI 오프라인, 배포 0. KinderPulse v1.0·v1.1 테스트 139·154 일치, 의존성 v1.0에서 해결. 12/05 "kp.js 누락"은 기록 오류). 가격: 센터당 A$149/299/499(11/27), 아동당 A$2.00~2.50(12/06) | 폴더·코드 이름이 Healthcare CarePulse(20행)와 같은 다른 제품(문서 표기는 KinderPulse로 구분). 아동 안전·CCS 규정 값 미검증 |
| 26 | ClinicOS (ClinicOS) | Health · **새로 추가 필요** (slug 제안 clinicos) | 전화·WhatsApp·이메일·SMS를 24시간 받고 환자와 시간을 맞춰 바로 예약하는 클리닉용 AI 접수 + 진료 관리 시스템 | 의사 2~15명 GP·가정의학 클리닉, 다지점 의료 그룹, 전문의·allied health | 코드 일부 동작 (테스트 133, 개수 정확. AI 모델 호출 0, 규칙 파서·영어만, 실시간 음성·UI·PMS 연동·배포 0) | 의료 AI 접수를 완성 제품처럼 보이게 할 위험 + 규정 목록·자기 채점 과장, Reception 24:7과 정체 중복 |
| 27 | Iceman (Iceman) | Security (12/08 결정, 새 산업 안 만듦. Aegis와 "work-zone safety"로 구분) · **새로 추가 필요** (`iceman`) | 도로공사·건설 현장에서 신호수(STOP/SLOW), 콘 설치, 자재 운반, 결빙 제거, 현장 차량 운전 5가지 역할을 바꿔 가며 하는 휴머노이드 + 클라우드 관제 플랫폼 (스키장 정설 플러그인은 장기) | 도로·건설 공사 회사 (파일럿 후보: 말레이시아 대형 건설사 6곳, 접촉 근거 없음) | 코드 일부 동작 (테스트 Python 239 + 콘솔 14, 전체 개수 주장 없음. 로봇·센서·안전 펌웨어·배포 0, 전부 시뮬레이션. 풀린 폴더는 중간본, 최신은 phase-10-sim.zip) | 생명 안전 핵심 기능인데 실제 하드웨어·안전 평가 0, 교통 통제원 자격 OPEN. "Iceman" 마블 이름, Aegis와 같은 구조라 혼동 |
| 28 | Picker (Picker) | Sales and Marketing (12/08 임시, 새 산업 안 만듦. 소비자 앱이라 외부 링크형 검토) · **새로 추가 필요** | 타이핑·사진·손글씨·음성으로 여러 도매업체 상품을 한 장바구니에 주문하는 소비자 마켓플레이스 (판매 금지 6개 카테고리, 미성년자 결제마다 보호자 승인) | 가족 단위 소비자 + 도매업체 + Picker 운영 직원 (9개 시장) | 코드 일부 동작 (테스트 210, 개수 정확. 결제·AI·택배·서명 전부 mock, 도매업체·고객·배포 0) | 공급업체 0인데 "9개 시장 live" 설정. 주문 상한이 문서와 코드에서 4배 넘게 다름, 소비자 결제·미성년자·총액 표시 규정 미검토 |
| 29 | Reception 24/7 (Reception 24:7, 코드명 Project Concierge) | Across Industries (12/16 결정, 12/08에는 Sales and Marketing) · Health 교차 노출 · **새로 추가 필요** | 전화·WhatsApp·이메일·웹 채팅·소셜 댓글을 AI 3개(Calling, Communication, Lead Generation)가 24시간 받아 예약·메시지·리드 후속까지 하는 사람 없는 AI 프런트 데스크 | 클리닉·치과·미용실·현장 기술업·법률·교육 센터 등 사장이 직접 운영하는 서비스업 (1차 말레이시아) | 코드 일부 동작 (테스트 158 함수/162 수집, README는 ~170. 핵심 로직 실코드, 전화·메신저·결제·AI는 전부 시뮬레이션, 배포·고객 0) | "사람 없이 다 처리" 약속 + HIPAA·SOC 2·99.5% 같은 목표를 쓰는데 실연동 0. Crew OS 리셉션 에이전트와 겹치고 "사람이 결정" 메시지와 충돌. 이름 미확정 |
| 30 | SoloPilot (SoloPilot) | Sales and Marketing · **새로 추가 필요** (slug 제안 solopilot, 내부용이면 제외) | 1인 서비스 사업자의 콘텐츠 준비, 리드 응답·예약, 견적·계약금, 성과 학습을 AI 에이전트 56개가 하고 오너는 Slack에서 승인만 하는 영업·마케팅 시스템 | 고가 서비스를 통화로 파는 1~3인 사업자(컨설턴트, 시공업체, 코치) | 코드 일부 동작 (테스트 41, 개수 정확, 13개는 Postgres 필요. 에이전트 실제 실행·외부 툴 연동·배포 0, 컨트롤 파일은 빈 템플릿) | 내부용/판매용 미정 시스템을 완성 SaaS처럼 보이게 할 위험, Pulse(콘텐츠)·Crew OS(AI 팀)와 메시지 충돌 |
| 31 | Logistics CRM (12/08 `Logistics`) | Sales and Marketing · AI CRM 에디션 (12/08 결정, 교차 노출 없음) · **새로 추가 필요** | 말레이시아 물류(포워더, 운송사, 3PL)용 CRM 겸 운영 시스템: 견적·예약·추적·배차·창고·통관·청구·클레임, 모듈 15·기능 103·에이전트 8, 오프라인 기사 앱 | 포워더, 운송사, 3PL (말레이시아 먼저) | 코드 일부 동작 (테스트 103 문서 일치, 웹·포털·기사 앱, AI 기본 local, uCustoms·운송사·전화 연결 0, MyInvois 테스트 서버, 배포 0). **가격이 코드에도 있음:** 사용자당 US$95/150/220 + 플랫폼 요금, 최소 10명 | 출시 직전처럼 보이지만 핵심 연동 0. 최소 월 약 US$1,250으로 출시 임시가와 수십 배 차이. 제품 이름 없음 |
| 32 | Kinetic Recreation Cloud (12/08 `Recreation (Kinetic)`) | Sales and Marketing · AI CRM 에디션 (12/08 결정, Sports 교차 노출 검토) · **새로 추가 필요** | 헬스장·클럽·지자체 체육시설·공원·액티비티 운영사용 AI-first CRM: 공통 코어 + 모듈 1 Well-being & Fitness + 모듈 2 Recreation(코트, 트레일, 공원), 에이전트 15개 | 헬스장, 패들·테니스 클럽, 지자체, 공원, 액티비티 운영사, 프랜차이즈 | 코드 일부 동작 (기초 빌드 약 4,500줄, 테스트 37 일치, AI 기본 꺼짐, WhatsApp 외 연동 스텁, 목업 PNG 21장, 배포 0). 가격 제안: 사이트당 약 US$149/349/699+ | 목업은 완성품, 코드는 기초. 대표님 표기 "Recreation CRM". 12/09: 34행 Fitness CRM과 별개 에디션, 허브는 레크리에이션 중심. 이름 가칭 |
| 33 | MarketPulse (12/08 `Sales & Marketing (MarketPulse)`) | Sales and Marketing · AI CRM 에디션(업종 없는 기본형) · **새로 추가 필요, Pulse 관계 확정 전 공개 보류 권장** | 호주·말레이시아 중소기업용 마케팅·영업 CRM: 받은편지함, 리드, 파이프라인, 견적, 예측, **SNS 게시 캘린더·콘텐츠 생성 에이전트**, 에이전트 16개 | 호주·말레이시아 중소·중견기업 마케팅·영업팀 | 코드 일부 동작 (테스트 85 직접 셈·주장 없음, 채널 기본 sandbox, AI 기본 오프라인 대체, 웹 화면 약 415줄, 목업 10장, 배포 0). **가격이 코드에도 있음:** A$249/690/1,590, RM549/1,490/3,490 | **우리 Pulse와 이름("Pulse CRM family")·SNS 콘텐츠 생성·승인 게시 기능이 정면으로 겹침** |
| 34 | Well-being & Fitness CRM (12/08 `Well-being & Fitness (Harbour Fitness)`) | Sales and Marketing · AI CRM 에디션 (12/08 결정, Sports 교차 노출 검토) · **새로 추가 필요** | 헬스장·PT·스튜디오·웰니스용 AI-first CRM("Recreational CRM"의 웰빙·피트니스 모듈을 별도 코드로): 회원, 수업 예약, 체크인, 결제, 회원 앱, 에이전트 13개. **"Harbour Fitness"는 가상 데모 고객 이름** | 1인 PT부터 다지점 헬스장·프랜차이즈 (호주·뉴질랜드, 말레이시아·동남아) | 코드 일부 동작 (테스트 57 직접 셈·주장 없음, 화면 템플릿 44개, 실제 화면 캡처 docx 안 28장, AI 기본 오프라인, 결제 기본 가짜, 배포 0). 가격 두 벌: 코드 지점당 $79/199/399, 보고서 $149/329/549 | 12/09: 32행 Kinetic과 별개 에디션(피트니스 담당). 제품 이름 없음, 가격 두 벌 |
| 35 | Defence CRM (12/08 `Defence`) | Sales and Marketing · AI CRM 에디션 (12/08 결정, Security 교차 노출 검토) · **새로 추가 필요, 문의형 공개 권장** | 방산업체·군 고객·탄약 공급망용 CRM: 입찰·계약, 수출 통제(제한 당사자 심사, 분류, 허가), 절충교역, 사이버 증거, 탄약(로트, 저장 거리, 리콜), 정비, 오프라인 현장 앱, 보안 등급별 열람 제한, 에이전트 17개 | 방산업체 수주·계약·규정·정비팀 (말레이시아 중심으로 보임) | 코드 일부 동작 (v2 테스트 164 일치, React UI, 화면 캡처 영어 37·말레이어 36장, AI 기본 echo 가짜, Keycloak·OPA·Temporal·Vault 실서버 없이 시험, 배포 0). 가격 제안: 사용자당 US$110/165/225 + Light $30, 최소 10명 | 법적 책임이 가장 큰 영역(수출 통제, 탄약)인데 인증·판매 자격 없음. 규정 이름이 많아 "준수 제품"으로 읽힐 위험 |
| 36 | Financial and Accounting CRM · Pulse Ledger (12/09 대화로 받은 zip) | Sales and Marketing · AI CRM 에디션(12/08 결정 적용 시) 또는 업종 공통(Across industries, 제안) · **새로 추가 필요** | 호주·말레이시아 중소기업과 회계사무소용 클라우드 회계 + 내장 CRM: 복식부기, 청구서, 은행 대사, GST/BAS·SST, MyInvois·Peppol, AU STP·MY 법정 급여, 에이전트 17개 | 호주·말레이시아 소규모 사업자, 회계·장부 대행 사무소, 다법인 그룹, 서비스 기업 | 코드 일부 동작 (테스트 1~6단계 126 문서와 일치, 최종 약 174는 문서 갱신 안 됨. 화면 캡처 43장, AI 기본 local, 모든 연동 TEST 모드, 규칙 29개 미승인, 배포·고객 0). 가격 제안: 회사당 월 A$33 / 75 / 99 / 459 | 세금·급여 규칙 미승인인데 출시된 회계 소프트웨어처럼 보임. 이름 "Pulse Ledger"가 우리 Pulse와 혼동 |
| 37 | AgriCore CRM (12/09 대화로 받은 zip) | Sales and Marketing · AI CRM 에디션 (12/08 결정) · **새로 추가 필요** | 호주·말레이시아 농장과 농업 기업용 AI CRM 겸 운영 플랫폼: 구획·작물·가축·장비 기록, 살포 기록·인증(LPA, MSPO, EUDR), 계약·정산·재무, 에이전트 10개, 기능 스위치 94개 | 호주 목축·곡물 농장, 말레이시아 팜유 농장·소농 협동조합·수집상, 농업 기업 | 코드 일부 동작 (백엔드 테스트 136 README와 일치, AI 기본 mock, 외부 연동 실연결 0, 화면 캡처 없음, 배포·고객 0). 가격 제안: 조직당 월 A$89 / 299 / 1,190~ | 인증·출하 금지 기간처럼 틀리면 출하·수출이 막히는 기능인데 체크리스트가 자체 요약이고 실제 농장 검증 0 |
| 38 | AutoPulse (12/09 대화로 받은 zip) | Sales and Marketing · AI CRM 에디션 (12/08 결정) · **새로 추가 필요** | 말레이시아·동남아 자동차 딜러와 정비소용 AI CRM: 리드·시승·계약, 재고, 할부 서류, JPJ·Puspakom, 정비·부품, WhatsApp 우선, 에이전트 18개, 기능 110개 | 말레이시아 딜러, 딜러 그룹, 수입사, 독립 정비소 | 코드 일부 동작 (테스트 README 91 + 42, 직접 센 수 96 + 약 45, 모든 연동 sandbox, Bicep 미컴파일, 화면 캡처 없음, 배포·고객 0). 폴더에 가격 금액 없음 | 거래 성사에 직결되는 연동이 모두 sandbox인데 "all built in version 1.0"으로 출시품처럼 보임. 이름이 우리 Pulse와 겹침 |
| 39 | Tessera IT CRM (12/10 대화로 받은 zip, working name) | Sales and Marketing · AI CRM 에디션 (12/08 결정) · **새로 추가 필요** | MSP·IT 서비스 회사용 CRM + PSA + AI 에이전트 8개: 파이프라인·견적, 티켓·SLA, 프로젝트·시간 기록, 정기 청구·Xero 연동, 자산, 기능 스위치 76개, 파트너(리셀러) 콘솔 | MSP(기술자 10~100명), IT 서비스 회사·SI, SaaS 영업팀 | 코드 일부 동작 (6단계 모두 Done, 테스트 함수 73개(문서에 수 주장 없음), AI·연동 기본 sandbox, 목업 18장 + 실제 캡처 10장, 배포·고객 0). 가격 제안 2벌: 사용자당 월 $19 / 49 / 89 / 139 (Concept는 $15 / 39 / 69 / 109) | 범위가 매우 넓고 목업이 완성품처럼 보이는데 AI·연동이 모두 sandbox. 가격 문서가 두 벌 |
| 40 | LegalCRM (12/10 대화로 받은 zip) | Sales and Marketing · AI CRM 에디션 (12/08 결정) · **새로 추가 필요** | 말레이시아 법률사무소용 AI CRM + 업무 관리(접수·이해충돌 확인, 사건, 문서, 시간·청구, 예치금 계정, 법원 기일, 포털, PDPA, EN/BM/中文)와 사람 승인형 AI 에이전트 12개 | 말레이시아 법률사무소 | 코드 일부 동작 (테스트 123개 README와 일치, AI·연동 모두 sandbox, 배포·고객 0). 폴더 가격 없음 → 12/07 출시 임시가 $49 / $99 / 문의 | 법원 기일·예치금·이해충돌처럼 틀리면 사무소가 책임지는 기능이 핵심인데 규칙 공식 확인 전이고 연동·고객 0 |
| 41 | Marine and Aquatic CRM (12/10 대화로 받은 zip) | Sales and Marketing · AI CRM 에디션 (12/08 결정) · **새로 추가 필요** | 마리나·보트야드·딜러·차터·다이브 센터·아쿠아리움·양식장용 멀티테넌트 AI CRM: 선박 중심 고객 기록, 정박지 예약·지도, 작업지시, 청구, 기능 130개 테넌트별 스위치, AI 기능 25개(대체 자동화 포함), 에이전트 8개 + 승인함 | 해양·수상·수산 사업자 7개 분야(고객·파일럿 없음) | 코드 일부 동작 (테스트 212개 통과 기록과 직접 센 수 일치, AI·연동은 코드상 sandbox로 잠김, SQLite, 배포·고객 0). 폴더 가격 없음 → 12/07 출시 임시가 | 7~8개 분야를 한 제품에 담아 범위가 매우 넓은데 실제 연동·AI·운영 DB가 없어 완성품처럼 보일 위험 |
| 42 | Sports CRM (12/10 대화로 받은 zip) | Sales and Marketing · AI CRM 에디션 (12/08 결정, Sports 교차 노출 검토) · **새로 추가 필요** | 스포츠 클럽·아카데미·리그·경기장용 멀티테넌트 AI CRM: 회원·가입, 팀·일정, 경기장 대관, 청구와 리드·견적·스폰서십·계약을 한 기록에, AI 기능 14개·에이전트 9개, 모든 발송은 승인함 | 풀뿌리 클럽, 아카데미, 리그·협회, 경기장, 프로팀 영업팀 | 코드 일부 동작 (테스트 167개 통과 기록과 직접 센 수 일치, AI 기본 규칙 모드, 발송 sandbox, SQLite, 97개 중 12개 planned, 고객 0). 문서 제안가 Starter 무료(150명) / Pro $99~$299 / Enterprise 연간 계약 | Sports의 Primeform과 클럽 운영·고객·가격이 정면으로 겹쳐 같은 고객에게 두 제품이 경쟁함 |
| 43 | CloseBird (12/10 대화로 받은 zip) | Sales and Marketing · 단독 제품 (AI CRM 에디션 아님) · **새로 추가 필요** | 잠재 고객을 찾아 이메일·전화·WhatsApp·소셜로 대화하고 미팅 예약과 규칙 안 가격 협상까지 하는 AI 영업 에이전트 | B2B 영업팀·에이전시·지역 서비스 사업·1인 사업자(호주·말레이시아 중심) | 코드 일부 동작 (1.1까지 구현, 테스트 239개로 README와 일치, AI·채널 sandbox 기본, 실제 화면 캡처 10장, 배포·고객 0). 가격 없음 → Talk to Our Team | sandbox 상태인데 Tessera 등 다른 제품이 이미 "구현된 플랫폼"으로 재사용을 전제함 |
| 44 | PostHub (12/10 대화로 받은 zip) | Sales and Marketing · 단독 제품 · **새로 추가 필요** | 영상·이미지 1개를 편집하고 CJK 자막·플랫폼별 캡션을 붙여 승인 후 여러 SNS에 올리는 로컬 데스크톱 앱(Windows·macOS·Linux) | 서양·아시아 플랫폼에 같이 올리는 크리에이터, 아시아 소상공인 | 코드 있음 (Tauri + Python, 모듈 8개 "Done", 테스트 166건 직접 셈, 공식 API 12개 연결 코드, 14개는 보조 게시, 게시 실적·서명 배포 없음). 가격 미정(문서 방향 "무료 코어 + Pro", 금액 없음) → Talk to Our Team | Pulse와 "여러 SNS 한 번에 게시"가 겹치는데 가격 미정·무료 규칙이라 유료 Pulse와 충돌할 수 있음 |
| 45 | Zira (12/16 대화로 받은 zip, 12/22 v3.2로 갱신) | Across Industries (12/16 결정) · 단독 제품 (AI CRM 에디션 아님) · **새로 추가 필요** | 음성 버튼 하나와 입력창 하나로 이메일·CRM·SNS 게시·리드 찾기·코딩을 AI 에이전트 12개가 처리하고, 무료 AI 모델부터 쓰는 라우팅·API 키 보관·토큰 비용 대시보드·업종별 Role Pack을 갖춘 업종 121개용 범용 AI 명령 센터 | 중소기업(동남아·호주), 화이트라벨 에이전시, 규제 업종(어린이집, 요양, NDIS, RTO). v3.2 파일럿 계획은 SCEI·Formee AI 내부 | 코드 일부 동작 (v3.2까지 구현, 테스트 함수 335개·CHANGELOG 393 통과, AI 제공사·Key Vault·SSO·MCP는 모의 환경에서만, 연동 일부만 실제 어댑터, 결제 sandbox, 고객 0) | 기능 범위가 넓고 CloseBird·Crew OS·AI CRM·Reception 24/7 등과 겹치는데, 가격 3벌·설치 방식·대상 고객(외부 판매 vs 내부)이 정해지지 않았고 테스트 서버와 zip 버전이 다름 |
| 46 | HomeReel (12/16 대화로 받은 zip) | Sales and Marketing (12/16 결정) · 단독 제품 · **새로 추가 필요** | 폰·카메라 클립 여러 개를 내 컴퓨터에서 한 편으로 잇고 말로 편집해 3개 언어 자막을 달고 승인 후 SNS에 올리는 로컬 데스크톱 앱 | 소상공인, 1인 크리에이터, 마케팅팀·에이전시, 교육자(말레이시아·싱가포르 중심) | 코드 일부 동작 (S11까지 구현, 테스트 함수 685개·README 873 통과, 기능 25개 중 17개 완료, 게시는 가짜 플랫폼으로만 테스트, 서명된 설치 파일·고객 0) | PostHub의 바탕 앱이라 기반·게시 방식이 같아 차이를 알기 어려움 |

### 공통으로 보이는 것
- 거의 모든 폴더가 **같은 방식**으로 만들어짐: AI 코딩 도구로 단계별(Phase, Part, Build, M) 코드를 만들고, 각 단계 README에 "테스트 N개 통과"를 적음. 세어 보면 개수는 대체로 맞지만, 외부 연동(AI 모델, 결제, 문자, 로봇, 카메라, 정부 시스템)은 전부 가짜이고 배포된 적이 없음.
- 단계 번호(M1~Mn, Phase, Part, Build)는 **전부 개발 단계**이지 제품 모듈이 아님. 사이트에는 "N개 모듈"로 쓰지 말고, 아래 각 제품의 기능 묶음으로 보여줄 것. 예외: Plotara 문서의 M1~M27, Primeform Blueprint의 M1~M16은 제품 기능 목록.
- 연락처와 주체: 대부분 "Azeezur (Zubair) Rahaman, Director, SCEI / Formee Holdings", 이메일은 scei.edu.au 도메인. SCEI-HE가 LMS, SMS의 실제 고객이고 Watchdog, Aegis 시험 감독, Lumina 파일럿에도 등장.

### 업데이트 기록

대표님 폴더 `03. UI UX/Others/`의 제품 폴더 12개를 하나씩 읽고 정리한 문서 (11/28). Aged Care Build(AI Human Rights Stack)는 11/27 정리본(`aged-care-ai-human-rights-stack-summary.md`)을 그대로 쓰고, 표에만 넣음.

12/04 보강: 허브의 17개 제품을 모두 다루도록 5개를 추가 (2-9, 2-10, 2-15, 2-23, 2-27).
- HR Module (`HR Build`), Crew OS (`CrewOS Build`), Course Design (`Course guide` 폴더)
- Marking & Grading Tool: 전용 폴더가 없어 `LMS Build` 안의 채점 기능(Part 3, Part 6)을 떼어 정리
- Pulse: 대표님 폴더가 아니라 **우리 팀 제품**. 실제 서비스 가격 페이지(ai.formeeholdings.com/pricing) 기준
- 새로 생긴 `Kids Build-scei.admin’s iMac (2)` 폴더는 Kids Build와 같은 파일의 동기화 사본 (2-21 참고)

12/05 추가: 대표님이 12/04에 올린 새 폴더 `03. UI UX/Others_261204/`의 13개 폴더(제품 12개)를 2-5, 2-6, 2-8, 2-12, 2-13, 2-14, 2-16, 2-17, 2-24, 2-28, 2-29, 2-31로 추가. 전체 29개 제품
- 새 13개 폴더는 **허브 data.js에 아직 하나도 없음** (5장 기록 표의 "새로 추가 필요")
- `Hospitalitypulse`와 `CRM_Hospitalitypulse 2`는 파일 182개 md5가 모두 같은 사본이라 한 섹션(2-14)으로 정리
- 이름이 "~Pulse"인 CRM 폴더 7개(Build, Care, Edu, Estate, Hospitality, Retail, Kinder)는 같은 틀로 만든 업종별 AI CRM 시리즈. 우리 팀 제품 **Pulse(AI 소셜미디어)와 이름이 겹치고, 7개 모두 소셜 콘텐츠 기능까지 겹침** (3-2)
- 이번부터 각 섹션에 **"디자인 시각 자료"** 제목을 새로 둠 (로고 시안, 스크린샷, 와이어프레임, 프론트엔드 코드 등. 모아 보기는 3-7)

12/08 산업 배치 결정: 새 산업은 만들지 않음(허브 8개 유지). "~Pulse" CRM 7개는 모두 **Sales and Marketing의 "AI CRM" 에디션**으로 두고, 맞는 업종 페이지(Health, Education, Childcare, Real Estate)에 교차 노출. Iceman은 Security, Picker는 Sales and Marketing(임시). 이름은 대표님이 만든 그대로 씀

12/08 CRM 폴더 반영: 대표님이 12/08에 올린 `03. UI UX/Others_CRM_261208/`의 CRM 폴더 12개를 반영. 전체 34개 제품
- **기존 섹션 7개 업데이트**(각 섹션 맨 위 "12/08 업데이트" 단락, 12/05 내용은 이전 빌드 기록으로 남김): 2-5 BuildPulse(Construction), 2-6 CarePulse(Healthcare), 2-12 EduPulse(Education), 2-13 EstatePulse(Real Estate), 2-14 HospitalityPulse(Hospitality), 2-29 RetailPulse(Retail), 2-17 KinderPulse(Childcare)
  - 이전 `Others_261204` CRM 폴더 8개의 파일은 전부 새 폴더(주로 `Archive/`)에 그대로 있음(md5 일치, docx 15개는 텍스트 동일, 풀린 코드는 zip과 동일)
  - BuildPulse, CarePulse, HospitalityPulse, RetailPulse, 어린이집(KinderPulse)은 **코드를 새로 짬**. EstatePulse는 1.0 확장(v2), EduPulse는 코드 변경 없음
  - 근거 문서(Concept, Architecture, Benchmark, Deck)가 거의 모든 폴더에 생겨 4장 34번 질문은 대부분 해결
  - 어린이집 제품은 대표님 폴더·코드에서 "CarePulse"로 이름이 바뀌어 의료 CarePulse와 같아졌으나, **12/09 결정으로 문서·허브 표기는 KinderPulse로 둠**(2-17)
- **새 섹션 5개 추가:** 2-20 Logistics CRM, 2-18 Kinetic Recreation Cloud(Recreation), 2-22 MarketPulse(Sales & Marketing), 2-34 Well-being & Fitness CRM(폴더 이름 "Harbour Fitness"는 데모 고객 이름), 2-11 Defence CRM
- **가격:** 12개 중 11개 폴더에 가격 정보가 생김(대부분 제안가, 단위가 제각각). 12/07 출시 임시가 US$49/99/199와 대부분 다름 → 3-4 표, 4장 48번
- **MarketPulse는 우리 Pulse와 이름·SNS 콘텐츠 기능이 정면으로 겹쳐 공개 보류 권장**(2-22, 3-2)
- 12/05 기록 정정 1건: KinderPulse "kp.js 누락"은 기록 오류(2-17)
- 3장(3-1 에디션 12개, 3-2 겹침, 3-3 slug·launchPricing 제안, 3-4 가격 표, 3-7 시각 자료), 4장 48~57번 추가

12/09 추가: 회계·재무 CRM(Financial and Accounting CRM, 코드 이름 **Pulse Ledger**)을 2-35로 추가. 사용자가 대화에 올린 zip 2개(문서 11개, 코드 zip 14개) 기준. 전체 35개 제품
- 섹션 번호를 바꾸지 않으려고 A→Z 순서 대신 맨 뒤(2-35)에 둠
- 다른 CRM과 달리 영업 CRM이 아니라 **회계 소프트웨어 + 내장 CRM**(Xero, MYOB, AutoCount가 경쟁 상대). 가격 제안 회사당 월 A$33 / 75 / 99 / 459(RM69 / 159 / 269 / 949)

12/09 추가 2: 농업 CRM **AgriCore CRM**(2-36)과 자동차 CRM **AutoPulse**(2-37) 추가. 사용자가 대화에 올린 zip 4개(AgriCore 문서 6개·코드 zip 6개, AutoPulse 문서 8개·코드 zip 8개) 기준. 전체 37개 제품
- 2-35와 같은 이유로 맨 뒤(2-36, 2-37)에 둠. 둘 다 12/08 결정대로 AI CRM 에디션
- 가격: AgriCore는 폴더 문서 제안가 조직당 월 A$89 / 299 / 1,190~. AutoPulse는 폴더에 금액이 없어 12/07 메일 출시 임시가 표기
- 둘 다 화면 캡처·목업·로고 없음

12/10 추가: IT 서비스 CRM **Tessera IT CRM**(2-38, Tessera는 working name) 추가. 사용자가 대화에 올린 zip 3개(문서 5개, 코드 zip 6개, Archive 문서 3개) 기준. 전체 38개 제품
- 같은 이유로 맨 뒤(2-38)에 둠. 12/08 결정대로 AI CRM 에디션
- 가격 문서가 두 벌(Concept·Deck 사용자당 월 $15 / 39 / 69 / 109 vs Price Benchmark $19 / 49 / 89 / 139). 사이트 표는 가격 전용 문서인 Price Benchmark 기준
- 목업 PNG 18장 + 실제 웹 앱 캡처 10장 있음

12/10 추가 2: 법률 **LegalCRM**(2-39), 해양·수산 **Marine and Aquatic CRM**(2-40), 스포츠 **Sports CRM**(2-41) 추가. 사용자가 대화에 올린 zip 3개(legal, marine_and_aquatic, sports) 기준. 전체 41개 제품
- 같은 이유로 맨 뒤에 둠. 셋 다 12/08 결정대로 AI CRM 에디션. Sports CRM은 Sports 교차 노출 검토(Primeform과 크게 겹침)
- 가격: LegalCRM·Marine and Aquatic CRM은 폴더에 금액이 없어 12/07 메일 출시 임시가. Sports CRM은 문서 제안가 Starter 무료(회원 150명) / Pro 월 $99~$299 / Enterprise 연간 계약
- 셋 다 화면 캡처·목업·로고 없음

12/10 추가 3: CRM이 아닌 단독 제품 **CloseBird**(2-42, AI 영업 에이전트)와 **PostHub**(2-43, SNS 게시 데스크톱 앱) 추가. 사용자가 대화에 올린 zip 2개 기준. 전체 43개 제품
- 둘 다 Sales and Marketing의 단독 도구(AI CRM 에디션 목록 아님)
- CloseBird는 Tessera IT CRM(2-38)이 재사용한다고 한 그 플랫폼. 코드에 해당 기능이 실제로 있음(단 sandbox)
- PostHub는 우리 Pulse와 "여러 SNS에 한 번에 게시"가 겹침
- 가격: 둘 다 폴더에 판매가 없음 → 가격 미정(Talk to Our Team)

12/16 추가: 범용 AI 명령 센터 **Zira**(2-44) 추가. 사용자가 대화에 올린 zip 1개(문서 6개, docx 3개, 코드 zip 9개, 로고 5장) 기준. 전체 44개 제품
- 같은 이유로 맨 뒤(2-44)에 둠. 업종 공통 제품이라 사이트 메뉴처럼 **Across Industries**에 둠(사용자 결정)
- 같은 결정으로 **Reception 24/7**(2-28)을 Sales and Marketing에서 Across Industries로 옮김(1장 표, 3-4 가격, 5-1 기록 표, 왼쪽 목록, 산업 필터). 내용은 그대로
- 가격: 폴더에 3벌(코드 RM 회사당, 가격 보고서 권장안 RM, Deck USD 좌석당). 1장 표에는 코드 가격을 적고 나머지는 2-44에
- 디자인 시안 2장 + 실제 앱 캡처 2장 있음. 인터넷 주소·테스트 서버 링크 없음(매뉴얼 주소는 전부 localhost). 테스트 서버 zira-dev.formee.com은 같은 날 따로 받음

12/16 추가 2: 1장 표 테스트 서버 링크 7개 추가(제품 6개: Watchdog, Primeform, AgriCore CRM, LegalCRM, Marine and Aquatic CRM, Sports CRM Staff·Member). 사용자 확인으로 bigbrother-dev는 Sports CRM 서버(BigBrother 제품 아님), sports-dev는 Primeform. 같은 날 Lumina for Kids(lumina-dev), CloseBird(closebird-dev), Zira(zira-dev) 추가. HomeReel(home-reel-dev)은 폴더를 받은 뒤 제품 줄과 함께 추가 예정. 링크는 열어 보지 않음

12/16 추가 3: SNS 영상 편집·게시 데스크톱 앱 **HomeReel**(2-45) 추가. 사용자가 대화에 올린 zip 1개(문서 6종, 코드 zip 11개 + 풀린 폴더, 로고·SNS 그래픽 10장) 기준. 전체 45개 제품
- Sales and Marketing 단독 제품(사용자 결정). 1장 표는 PostHub 다음(9행)에 넣고 뒤 번호를 하나씩 밀었음
- PostHub(2-43)의 바탕 앱: HomeReel 문서 12-02, PostHub 문서 12-03, PostHub 코드의 무료 AI 계층은 HomeReel에서 복사. 그래서 PostHub가 HomeReel을 넓힌 쪽. 둘 다 제품으로 둘지는 CEO 확인(4장 70)
- 가격: 폴더에 없음 → Talk to Our Team. 테스트 서버 home-reel-dev를 1장 표에 넣음(열어 보지 않음)

12/17 추가: 1장 표 Crew OS(2-10) 줄에 테스트 서버 링크 crewos-dev.formee.com 추가(사용자). 모두 29개(제품 27개). 링크는 열어 보지 않음

12/17 추가 2: 1장 표 테스트 서버 링크 3개 추가(사용자): AI Human Rights Stack(2-1) 대시보드 aihr-dev…sslip.io/app/login, PostHub(2-43) posthub-dev.formee.com, Aegis(2-2) 원격 관제 콘솔 aegis-dev.formee.com. 모두 32개(제품 30개). 링크는 열어 보지 않음

12/22 업데이트: **Zira**(2-44)를 v3.2.0 기준으로 다시 씀. 사용자가 대화에 올린 `zira-ai.zip`(코드 폴더 하나, 파일 581개, 12/20) 기준. 제품 수는 그대로 45개
- v2.0(12/12) 위에 v3.0·3.1·3.2(모두 12/20)가 쌓임: API Key Vault, 무료 우선 Cascade 라우팅, 토큰 사용량 대시보드·사용 기록·예산 알림, 제공사 자동 전환, SSO·MFA, Role Packs(교육 14개·AI 도구 회사 16개 역할), MCP 서버 도구
- 테스트 함수 247개 → 335개(직접 셈), CHANGELOG 393 통과. AI 제공사·Key Vault·SSO·MCP는 모의 환경에서만 시험(체크리스트 Part 7). 평가 숫자는 sandbox 결과라 사이트 숫자로 쓰지 않음
- 가격: 코드 가격 그대로(RM0 / 99 / 299 / 999), 새 가격 문서 없음 → 3벌 그대로
- 이번 zip에는 기획 문서·매뉴얼·로고가 없음. 해당 인용은 12/16 zip 기준으로 표시
- 새로 알게 된 것: 파일럿 계획 테넌트가 SCEI·SCEI-HE·Formee AI(내부), zira-dev 테스트 서버 메뉴(WhatsApp, Builds, What Zira remembers)가 zip 코드에 없어 서버가 더 새 빌드로 보임
- 같이 고친 곳: 1장 표 26행, 3-4 가격 표 메모, 3장 가격 출처 표, 시각 자료 표, 4장 69번, 5-1 표 45행


12/22 업데이트 2: **EduPulse CRM**(2-12) 섹션 맨 위에 "12/22 업데이트" 추가. 사용자가 대화에 올린 `EduPulse_CRM_Phase0-4_Frosted_Arc_Nunito.zip`(파일 200개)과 `EduPulse-CRM-Final-Frosted-Arc-Nunito.html` 기준
- 바뀐 것은 디자인뿐: "Frosted Arc + Nunito" 확정(12/22). 연한 유칼립투스 배경, 유리 카드, 숲 초록 버튼, 검토 대기 = 아쿠아(이전 노랑), AI = 전기 파랑(이전 초록), Nunito·Geist·Geist Mono
- 백엔드·테스트 80개·메뉴·화면 상태·가격 그대로, 판정 그대로 코드 일부 동작
- HTML 시안은 가상 데이터 미리보기이고 메뉴가 실제 앱과 다름(Students, Enrolments, 유학원 Agents 등). zip 스크린샷 8장은 예전 디자인
- 같이 고친 곳: 1장 표 29행, 5-1 표 21행, 2-12 디자인 시각 자료·사이트 배치안·CEO 확인, 시각 자료 표, 4장 37번

### 읽는 법
- 문서(docx, PDF, pptx)는 전부 텍스트로 읽고, 코드 zip은 각각 따로 풀어서 **읽기만** 함 (실행, 설치, 빌드, 테스트 안 함). 그래서 "테스트 통과"는 전부 문서의 주장이고, 테스트 개수는 코드에서 직접 세어 비교함.
- 각 제품 폴더의 Archive/, Superseded/는 목록만 보고, 필요한 곳(가격 문서 등)만 확인함.
- **가격 규칙 (12/04부터):** 제품마다 폴더 전체(문서, PDF, pptx, 코드 zip 안까지)에서 가격 정보를 따로 찾고, 각 섹션 "소구점 · 숫자 · 가격" 첫 줄에 "폴더 안 가격 정보: 있음 (어디, 얼마) / 없음"으로 적음. 경쟁사 가격, 부품·클라우드 비용, 샘플 데이터 금액은 판매 가격으로 치지 않음. 한눈에 보기는 3-4 표
- "Primeform Build - Phases 1-9 (Shared)" 폴더는 Primeform/Code의 phase1~9와 **파일이 완전히 같음**(md5 확인). 내용은 Primeform 한 곳에 정리.
- 사이트 카피 제안은 영어, 나머지는 한국어. 어떤 제품에도 "In design" 표기는 쓰지 않음.

### 실제 상태 표기
- 문서만: 코드 없음
- 코드 있음: 코드는 있으나 핵심이 뼈대나 가짜 데이터
- 코드 일부 동작: 테스트와 로컬에서 돌아가는 부분이 있고 문서가 테스트 통과를 주장. 단 **Pulse(실제 운영 중)를 뺀 나머지는 모두 실제 고객, 실제 배포, 실제 장비 검증이 0**
