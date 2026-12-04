# Formee hub 전체 제품 정리 (2026-11-28, 12-04 보강)

대표님 폴더 `03. UI UX/Others/`의 제품 폴더 12개를 하나씩 읽고 정리한 문서 (11/28). Aged Care Build(AI Human Rights Stack)는 11/27 정리본(`aged-care-ai-human-rights-stack-summary.md`)을 그대로 쓰고, 표에만 넣음.

12/04 보강: 허브의 17개 제품을 모두 다루도록 5개를 추가 (2-12 ~ 2-16).
- HR Module (`HR Build`), Crew OS (`CrewOS Build`), Course Design (`Course guide` 폴더)
- Marking & Grading Tool: 전용 폴더가 없어 `LMS Build` 안의 채점 기능(Part 3, Part 6)을 떼어 정리
- Pulse: 대표님 폴더가 아니라 **우리 팀 제품**. 실제 서비스 가격 페이지(ai.formeeholdings.com/pricing) 기준
- 새로 생긴 `Kids Build-scei.admin’s iMac (2)` 폴더는 Kids Build와 같은 파일의 동기화 사본 (2-6 참고)

읽는 법
- 문서(docx, PDF, pptx)는 전부 텍스트로 읽고, 코드 zip은 각각 따로 풀어서 **읽기만** 함 (실행, 설치, 빌드, 테스트 안 함). 그래서 "테스트 통과"는 전부 문서의 주장이고, 테스트 개수는 코드에서 직접 세어 비교함.
- 각 제품 폴더의 Archive/, Superseded/는 목록만 보고, 필요한 곳(가격 문서 등)만 확인함.
- **가격 규칙 (12/04부터):** 제품마다 폴더 전체(문서, PDF, pptx, 코드 zip 안까지)에서 가격 정보를 따로 찾고, 각 섹션 "소구점 · 숫자 · 가격" 첫 줄에 "폴더 안 가격 정보: 있음 (어디, 얼마) / 없음"으로 적음. 경쟁사 가격, 부품·클라우드 비용, 샘플 데이터 금액은 판매 가격으로 치지 않음. 한눈에 보기는 3-4 표
- "Primeform Build - Phases 1-9 (Shared)" 폴더는 Primeform/Code의 phase1~9와 **파일이 완전히 같음**(md5 확인). 내용은 Primeform 한 곳에 정리.
- 사이트 카피 제안은 영어, 나머지는 한국어. 어떤 제품에도 "In design" 표기는 쓰지 않음.

실제 상태 표기
- 문서만: 코드 없음
- 코드 있음: 코드는 있으나 핵심이 뼈대나 가짜 데이터
- 코드 일부 동작: 테스트와 로컬에서 돌아가는 부분이 있고 문서가 테스트 통과를 주장. 단 **Pulse(실제 운영 중)를 뺀 나머지는 모두 실제 고객, 실제 배포, 실제 장비 검증이 0**

## 1. 전체 한눈에 보기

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

공통으로 보이는 것
- 거의 모든 폴더가 **같은 방식**으로 만들어짐: AI 코딩 도구로 단계별(Phase, Part, Build, M) 코드를 만들고, 각 단계 README에 "테스트 N개 통과"를 적음. 세어 보면 개수는 대체로 맞지만, 외부 연동(AI 모델, 결제, 문자, 로봇, 카메라, 정부 시스템)은 전부 가짜이고 배포된 적이 없음.
- 단계 번호(M1~Mn, Phase, Part, Build)는 **전부 개발 단계**이지 제품 모듈이 아님. 사이트에는 "N개 모듈"로 쓰지 말고, 아래 각 제품의 기능 묶음으로 보여줄 것. 예외: Plotara 문서의 M1~M27, Primeform Blueprint의 M1~M16은 제품 기능 목록.
- 연락처와 주체: 대부분 "Azeezur (Zubair) Rahaman, Director, SCEI / Formee Holdings", 이메일은 scei.edu.au 도메인. SCEI-HE가 LMS, SMS의 실제 고객이고 Watchdog, Aegis 시험 감독, Lumina 파일럿에도 등장.

## 2. 제품별 정리

각 제품의 원본 검토 노트를 그대로 옮김. 순서: Security(BigBrother, Watchdog, Aegis) · Sales(BlueGen) · Childcare · Education(Lumina, LMS, SMS) · Sports(Primeform, Sportsman) · Real Estate(Plotara). 각 항목에 "읽은 파일, 무엇인지, 핵심 기능과 단계, 소구점과 가격, 규정 주장, 코드 실제 상태, 근거 없거나 안 맞는 부분, 사이트 배치안, CEO 확인, 가장 큰 리스크"가 있음.

### 2-1. BigBrother (BigBrother Build)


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

### 2-2. Watchdog (watchdog)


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

### 2-3. Aegis (Iron Man)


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

### 2-5. Childcare Support Robot (Childcare Build)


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

### 2-6. Lumina (Kids Build)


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

### 2-7. LMS (LMS Build)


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

### 2-8. SMS (SMS Build)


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

### 2-9. Primeform (Primeform + Primeform Build - Phases 1-9 (Shared))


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

### 2-10. Sportsman (Sportsman)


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

### 2-11. Plotara (Property Build)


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


### 2-12. HR Module (HR Build)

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

### 2-13. Crew OS (CrewOS Build)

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

### 2-14. Course Design (Course guide)

#### 읽은 파일
- 원본: `00_SharePoint_FORMEE DESIGN TEAM/03. UI UX/Others/Course guide/Formee_Education_Course_Design_V3_17.html` (단일 HTML 1개, 약 478KB, 11/23 수정). 읽기만 함, 실행 안 함.
  - 구성: CSS 약 42KB + React 18.3.1 / Babel standalone (unpkg CDN) + `text/babel` JSX 스크립트 1개 약 6,280줄. base64 이미지 없음.
  - JSX 전체에서 화면 문구와 데이터 상수(PHASES_TEMPLATE, COURSES, FRAMEWORK_LIBRARY, SAMPLE_PROVIDERS_BY_COURSE, UNIT_* 데이터, SECTION_AI_CONFIG)를 추출해 읽고, 라우팅(`App.renderMain`, `SECTION_ORDER`), AI 호출(`window.claude.complete`), 타이머(setTimeout/setInterval), 내보내기/업로드 처리 부분을 정독.
- 허브: `Formee hub (Yejin)/data.js` course-design 항목(1812~2040줄, archived 포함), `education-bundle`, `scenes.js` edCourse(1086줄), `hub.js` 16줄, `site.js` 아이콘 매핑.
- 비교용: `docs/all-products-summary.md` 2-2 Watchdog(형식), 2-7 LMS(겹침).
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

### 2-15. Marking & Grading Tool (LMS Build 안의 채점 기능)

**출처: LMS Build 안의 채점 기능 (별도 제품 폴더 없음)**. `Others/` 아래에 Marking & Grading 전용 폴더, 문서, 가격표, 피치 덱이 없음. 아래 내용은 전부 LMS Build의 Part 3 (제출, 채점, 성적 공개)와 Part 6 (Feedback Explainer)에서 채점에 해당하는 부분만 떼어 읽은 것.

#### 읽은 파일
- 소스: `Others/LMS Build/lms_part6.zip` (누적 최종본, 2-7 LMS 참고)을 `scratchpad/sum/unzip_lms6/`에 풀어서 읽기만 함. 실행, 설치, 빌드, 테스트 안 함.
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

#### 소구점 · 숫자 · 가격
- **폴더 안 가격 정보 (12/04 폴더 전체 재확인):** **없음.** 전용 폴더가 없어 LMS Build 기준. 판매 가격 없음 (AI 월 예산 "grader 1500 AUD/month" 제안은 DECISIONS가 스스로 근거 없다고 적음)
- 가격: **없음**. data.js grading 항목에도 `prices` 필드 없음 (공용 PRICING 티어로 떨어짐). 유일한 금액은 LMS AI 월 예산 제안 "grader 1500 AUD/month"인데 DECISIONS에 "not in any source"라고 스스로 적음.
- 숫자 (전부 설정 기본값, 성과 아님): 2회 채점, 0.5점 반올림, 신뢰도 0.80, 불일치 10%, 경계 ±2점, 등급 경계 85/75/65/50, 제출 파일 최대 10개, 검토 대기 48시간 알림, 품질 샘플 월 200건
- 속도, 정확도, 채점 시간 절감, 교사-AI 일치율 같은 성과 수치: **0건**
- 사실 기반 소구점: 기준별 초안, 불확실한 건은 사람 우선, 일괄 수락 차단, 사람만 공개, 모든 수정 기록, 학생 데이터 가명화 + 승인된 호주 리전 경로 없으면 AI 채점 자체가 막힘 (DECISIONS Q5: "student-data tasks are blocked")

#### 규정/컴플라이언스 주장
- 채점 부분에 규정 준수 주장 없음. TEQSA/HESF는 LMS의 컴플라이언스 모듈 쪽 이야기 (2-7 참고).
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
- **LMS (2-7): 사실상 같은 코드.** LMS 툴 페이지의 "Marking assist" 기능, "Marking queue" 칩, "Marking drafts" AI 카드와 내용이 그대로 겹침. 허브에 두 번 보이는 셈.
- Course Design: 루브릭, assessor guide 생성 (`assessment_generate`)은 LMS Part 2에 있고 Course Design 툴의 marker guide와도 겹침. 채점 자체와는 별개.
- SMS (2-8): 과목 성적 원본은 SMS. 공개 단계가 SMS에 의존.
- Lumina (2-6): 겹침 없음 (아이용, 채점 기능 없음).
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

### 2-16. Pulse (AI Social Media)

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
| Sales and Marketing | bluegen, pulse | 유지, BlueGen 설명 교체. Pulse는 우리 제품이라 외부 링크 + 자체 가격 유지 (2-16) |
| HR | hr-module, crew-os | HR Module은 유지 (실제로는 SCEI 사내 HR 포털 재구축 빌드, 2-12). **Crew OS는 업종 횡단 제품** (HR Manager는 22개 역할 중 하나)이라 HR과 HR bundle에 둘지, Operations 같은 별도 자리로 옮길지 확인 (2-13). 참고: Watchdog의 HR 감독, Childcare 노동권 매뉴얼이 HR과 연결될 수 있음 |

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

### 3-4. 가격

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
