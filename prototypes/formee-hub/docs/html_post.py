"""Post-process all-products-summary.html after md2html.py (HTML-only changes, md stays as is).
1) drop the 11/28 intro paragraph  2) 대표님 / CEO -> Zubair in the body (with particle fixes; CEO agent and CEO 역할 kept)
3) left nav panel "제품 한눈에 보기" grouped by hub industry (12/08: no new industries, CRM editions in Sales and Marketing).
Usage: python3 md2html.py <md> <html> && python3 html_post.py <html>"""
import re, sys
p = sys.argv[1]; h = open(p, encoding='utf-8').read()

# 1) intro paragraph
h = re.sub(r'<p>대표님 폴더 <code>03\. UI UX/Others/</code>.*?</p>\n?', '', h, count=1, flags=re.S)

# 2) names (body only)
i = h.index('<body')
head, body = h[:i], h[i:]
for a, b in [('대표님이', 'Zubair가'), ('대표님과', 'Zubair와'), ('대표님은', 'Zubair는'), ('대표님을', 'Zubair를'), ('대표님', 'Zubair')]:
    body = body.replace(a, b)
# 12/09: CEO -> Zubair too, except product terms (Crew OS "CEO agent", the AI "CEO 역할")
body = body.replace('CEO(Zubair)', 'Zubair')
body = re.sub(r'CEO(?! agent| 역할)', 'Zubair', body)

# 3) nav panel
ids = re.findall(r'<h3 id="(2-(\d+)-[^"]*)"', body)
sec = {n: sid for sid, n in ids}
OVERVIEW = '1-전체-한눈에-보기'
NEW = {5, 6, 8, 11, 12, 13, 14, 16, 17, 18, 20, 22, 24, 28, 29, 31, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45}   # added 12/05 and 12/08 (old 2-17~2-33), numbers after the 12/09 A-Z renumber
# (label, section number or None) · 'x' = shown here as a cross-listed AI CRM edition
GROUPS = [
    ('HR', [('HR Module', 15), ('Crew OS', 10)]),
    ('Sales and Marketing', [('BlueGen', 4), ('Pulse', 27), ('SoloPilot', 31), ('Picker', 24),
        ('CloseBird', 42), ('PostHub', 43), ('HomeReel', 45),
        ('#AI CRM 에디션', None),
        ('BuildPulse', 5), ('CarePulse', 6), ('EduPulse CRM', 12), ('EstatePulse', 13),
        ('HospitalityPulse', 14), ('RetailPulse', 29), ('KinderPulse CRM', 17),
        ('Logistics CRM', 20), ('Kinetic Recreation Cloud', 18), ('MarketPulse', 22),
        ('Well-being &amp; Fitness CRM', 34), ('Defence CRM', 11),
        ('Financial and Accounting CRM', 35), ('AgriCore CRM', 36), ('AutoPulse', 37),
        ('Tessera IT CRM', 38), ('LegalCRM', 39), ('Marine and Aquatic CRM', 40), ('Sports CRM', 41)]),
    ('Security', [('BigBrother', 3), ('Watchdog', 33), ('Aegis', 2), ('Iceman', 16), ('Defence CRM', '11x')]),
    ('Education', [('Learning Management System', 19), ('Student Management System', 30), ('Lumina for Kids', 21),
        ('Course Design', 9), ('Marking &amp; Grading Tool', 23), ('EduPulse CRM', '12x')]),
    ('Health', [('AI Human Rights Stack', 1), ('ClinicOS', 8), ('CarePulse', '6x')]),
    ('Childcare', [('Childcare Humanoid Robotics', 7), ('KinderPulse CRM', '17x')]),
    ('Real Estate', [('Plotara', 25), ('EstatePulse', '13x')]),
    ('Sports', [('Primeform', 26), ('Sportsman', 32), ('Kinetic Recreation Cloud', '18x'), ('Well-being &amp; Fitness CRM', '34x'), ('Sports CRM', '41x')]),
    ('Across Industries', [('Reception 24/7', 28), ('Zira', 44)]),
]
# total = unique products: skip section headers ('#...') and cross-listed editions ('Nx')
TOTAL = sum(1 for _, items in GROUPS for nm, n in items if not nm.startswith('#') and not isinstance(n, str))
out = ['<div class="pn"><div class="pt">제품 한눈에 보기<span class="tc">총 %d개</span></div>' % TOTAL]
for g, items in GROUPS:
    out.append('<details class="ig"><summary class="il">%s<span class="ic">%d</span></summary>' % (g, sum(1 for nm, _ in items if not nm.startswith('#'))))
    for name, n in items:
        if name.startswith('#'):
            out.append('<div class="il2">%s</div>' % name[1:]); continue
        cross = isinstance(n, str)
        num = int(n[:-1]) if cross else n
        href = sec[str(num)] if num else OVERVIEW
        tag = '<span class="xl">AI CRM</span>' if cross else ('<span class="nw">new</span>' if num in NEW else '')
        out.append('<a class="pi%s" href="#%s">%s%s</a>' % (' xc' if cross else '', href, name, tag))
    out.append('</details>')
out.append('<div class="ps">12/08: 새 산업 없이 8개 산업 유지. AI CRM 에디션 12개(+ 12/09 회계·농업·자동차, 12/10 IT·법률·해양·스포츠 CRM)는 Sales and Marketing 소속. "AI CRM" 표시는 업종 페이지에도 보여줄 에디션(Sports, Security는 교차 노출 검토). 12/16: Reception 24/7과 Zira는 사이트 메뉴처럼 Across Industries(업종 공통)</div>')
out.append('<div class="pt pt2">문서 목차</div></div>')
panel = ''.join(out)
body = re.sub(r'<div class="pn">.*?<div class="pt pt2">문서 목차</div></div>', '', body, flags=re.S)
body = re.sub(r'(<nav><a class="l1"[^>]*>.*?</a>)', lambda m: m.group(1) + panel, body, count=1, flags=re.S)

# 5) price tables (Figma 223:90754): rows of a bundle (first cell "... bundle ...") get a light blue band until the next product
def _band(t):
    out, on = [], False
    for row in re.split(r'(?=<tr>)', t):
        m = re.match(r'<tr><td>(.*?)</td>', row, re.S)
        if m:
            first = re.sub(r'<[^>]+>', '', m.group(1)).strip()
            if first:
                on = 'bundle' in first
            if on:
                row = row.replace('<tr>', '<tr class="bd">', 1)
        out.append(row)
    return ''.join(out)
body = re.sub(r'<table>.*?</table>', lambda m: _band(m.group(0)) if 'bundle' in m.group(0) else m.group(0), body, flags=re.S)

# 6) "읽은 파일" in each product section: an accordion, closed by default (12/09)
body = re.sub(r'<h4 id="[^"]*">읽은 파일</h4>(.*?)(?=<h[2-4][ >])',
              lambda m: '<details class="rf"><summary>읽은 파일</summary>%s</details>' % m.group(1), body, flags=re.S)

# 7) product section layout (12/09 trial: 2-12 only). Summary card on top (from the chapter 1 table row), then the h4 blocks
#    grouped into cards. The md stays as is; only the HTML is rearranged. Add section numbers to LAYOUT to roll it out.
LAYOUT = {'2-%d' % i for i in range(1, 46)}   # batches 1~5 (2-1~2-33)
GORDER = [('understand', '제품 이해'), ('price', '가격'), ('facts', '사실 확인'), ('extra', '추가 메모'), ('site', '사이트 반영'), ('decide', '결정 필요')]
GROUPS7 = [
    ('understand', '제품 이해', ['무엇인지', '누구를 위한 것인지', '핵심 특징', '주요 기능']),
    ('price', '가격', ['가격 한눈에 보기', '소구점 · 숫자 · 가격']),
    ('facts', '사실 확인', ['코드 실제 상태', '디자인 시각 자료', '규정/컴플라이언스 주장', '근거 없거나 문서끼리 안 맞는 부분', '업종', '겹침', '이름', '브랜딩']),
    ('site', '사이트 반영', ['사이트 배치안']),
    ('decide', '결정 필요', ['Zubair에게 확인할 것', 'CEO에게 확인할 것']),
]
HALF_KEYS = ('누구를 위한', '핵심 특징', '규정', '업종', '겹침', '중복', '이름', '브랜딩', '차이')
def _group(t, multi_risk=False):
    if re.match(r'12/[0-3]\d', t): return 'pre'   # dated update blocks (12/08 ~ 12/22)
    if t == '가장 큰 리스크': return 'decide' if multi_risk else 'risk'
    if any(k in t for k in ('무엇인지', '누구를', '핵심 특징', '주요 기능')): return 'understand'
    if '가격' in t or '소구점' in t: return 'price'
    if '사이트 배치안' in t: return 'site'
    if 'CEO' in t or 'Zubair' in t: return 'decide'
    if any(k in t for k in ('코드 실제', '디자인 시각', '규정', '근거 없거나', '업종', '겹침', '중복', '차이', '이름', '브랜딩')): return 'facts'
    return 'extra'
FOLD = 1800   # longer cards start folded, with the first point as a preview
_txt = lambda x: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', x)).strip()

# "화면" chip (12/09): can you see something? Taken only from each section's own text ("디자인 시각 자료", code state).
# kind: live / shot (captures of the built screens) / both (screen code + mockups) / code (screen code, no images) / mock / none / unk
SCREEN = {
    '2-1': ('code', '대시보드 화면 템플릿(Jinja2 HTML)만, 화면 캡처·목업 없음'),
    '2-3': ('shot', '대시보드 React 코드 + 스크린샷 13장(존재만 확인)'),
    '2-33': ('code', '바닐라 JS 대시보드(frontend/index.html)'),
    '2-2': ('code', 'Next.js 관제 콘솔(console/, TS 약 2,400줄)'),
    '2-4': ('code', 'CLI + 읽기 전용 웹 대시보드(표준 라이브러리 http.server)'),
    '2-7': ('code', 'v0.4 교실 표시 화면(웹 브라우저용 카드)'),
    '2-21': ('shot', 'React + TS PWA, 스크린샷(phase5-ask-lumi.png 등)'),
    '2-19': ('code', 'Next.js 스태프 /lms 화면, Part 6 학생 포털'),
    '2-30': ('code', 'Next.js 포털 2개(교직원/학생), 목록·필터 위주로 얇음'),
    '2-26': ('code', 'Next.js 15 웹 + Expo 모바일 앱 shell'),
    '2-32': ('unk', 'README에 개발용 대시보드("Run simulated session") 언급만. 화면 코드 확인 안 됨'),
    '2-25': ('both', 'Next.js 14 웹(데모 데이터) + 홈 목업'),
    '2-15': ('code', 'Next.js 포털 + 우리 팀 FME_HR-Tool 디자인(Figma, HTML 프로토타입)'),
    '2-10': ('mock', '제안서 UI 목업 25개, 코드에는 화면 없음(읽기 전용 JSON, CLI)'),
    '2-9': ('code', '단일 HTML React 프로토타입(브라우저에서 바로 열림)'),
    '2-23': ('code', 'LMS 안 채점 큐·학생 성적 화면(Next.js)'),
    '2-27': ('live', '실제 운영 중인 서비스 화면(ai.formeeholdings.com)'),
    '2-5': ('both', '목업 PNG 8장 + React 웹 앱(B5.1)'),
    '2-6': ('shot', '실제 웹 앱 화면 캡처 13장 + 목업 6화면 × 4벌'),
    '2-12': ('both', '새 디자인 HTML 시안(12/22, 화면 6개) + React 화면 코드. 앱 스크린샷 8장은 예전 디자인'),
    '2-13': ('both', 'v2 목업 8화면(HTML·PNG) + 웹·모바일 코드'),
    '2-14': ('shot', '실제 웹 앱 화면 캡처 56장(v1.4.0)'),
    '2-29': ('both', '2.0 목업 PNG 5장 + 웹 화면 코드(HTML·JS)'),
    '2-17': ('both', '목업 7장 + 어린이집 CarePulse 웹 화면 10개(HTML)'),
    '2-8': ('none', 'UI 없음(FastAPI 문서와 터미널 시뮬레이터), 로고 시안만'),
    '2-16': ('code', 'Next.js 관제 콘솔(console/, 10화면)'),
    '2-24': ('code', 'Next.js 웹 8화면 + Expo 모바일 8화면'),
    '2-28': ('both', '바닐라 JS 웹 앱 + Concept 와이어프레임 5장'),
    '2-31': ('none', '웹 화면 없음(Slack 승인 카드, Remotion 영상 템플릿 코드)'),
    '2-20': ('code', '웹 앱 HTML·JS(직원·포털·기사 앱), 캡처 없음'),
    '2-18': ('both', '목업 PNG 21장 + Jinja2 화면 템플릿 19개'),
    '2-22': ('both', '목업 PNG 10장 + 작은 웹 클라이언트(약 415줄)'),
    '2-34': ('shot', '만든 화면 캡처(Concept v2 안 28장, 매뉴얼 안 46장) + 화면 템플릿 44개'),
    '2-11': ('shot', '실제 UI 캡처 영어 37 + 말레이어 36장 + React UI'),
    '2-35': ('shot', '실제 화면 캡처 43장(docs/screens) + 서버 렌더 웹 화면'),
    '2-36': ('code', '프론트엔드 코드만(TypeScript), 화면 캡처·목업·로고 없음'),
    '2-37': ('code', '프론트엔드 코드만(Vitest 테스트 포함), 화면 캡처·목업·로고 없음'),
    '2-38': ('both', 'HTML 목업 17화면(PNG 18장) + 실제 웹 앱 캡처 10장'),
    '2-39': ('code', '빌드 없는 HTML·JS 웹 앱(약 600줄), 화면 캡처·목업·로고 없음'),
    '2-40': ('code', '빌드 없는 HTML·JS 한 페이지 웹 앱, 화면 캡처·목업·로고 없음'),
    '2-41': ('code', 'Jinja2 서버 렌더 화면 약 20개, 화면 캡처·목업·로고 없음'),
    '2-42': ('shot', '실제 웹 앱 캡처 10장(docs/screenshots, 데모 워크스페이스 Pulse Labs)'),
    '2-44': ('both', 'v3.2 빌드 캡처 14장 + 토큰 대시보드 목업 1장(docs/design), React 화면 코드'),
    '2-45': ('code', 'Python 로컬 앱 화면 코드(GUI), 화면 캡처·목업 없음, 로고·SNS 그래픽만'),
    '2-43': ('code', 'Tauri 데스크톱 앱(HTML·JS 화면), 화면 캡처·목업 없음, 앱 아이콘만'),
}
# "화면 자료" strip (12/09): about 5 representative screens per product for look & feel, logos where there is no screen.
# Files are resized copies in docs/img/<2-N>/ (originals stay in the CEO folder, read only). (file, caption)
GALLERY = {
    '2-1': ('Aged Care Build 문서 안 그림 (화면 캡처·목업 없음, 도식만)', [
        ('1.jpg', '6개 층 (Owner and Investor Booklet)'),
        ('2.jpg', '시스템 구조 (Architecture Specification)'),
    ]),
    '2-5': ('Construction (BuildPulse)/latest build/Interface Design (목업 PNG 8장 중 5장)', [
        ('1.jpg', 'Dashboard (01)'), ('2.jpg', 'Projects (02)'), ('3.jpg', 'Field work (04)'),
        ('4.jpg', 'Procurement (05)'), ('5.jpg', 'AI agents (08)'),
    ]),
    '2-6': ('Healthcare (CarePulse)/carepulse_complete.zip › screenshots (실제 웹 앱 캡처 13장 중 5장, 데모 데이터)', [
        ('1.jpg', 'Dashboard'), ('2.jpg', 'Patient 360'), ('3.jpg', 'Schedule'),
        ('4.jpg', 'Intake'), ('5.jpg', 'AI agents'),
    ]),
    '2-12': ('12/22 받은 EduPulse-CRM-Final-Frosted-Arc-Nunito.html (새 디자인 시안, 가상 데이터)', [
        ('1.jpg', 'Dashboard'), ('2.jpg', 'Pipeline'), ('3.jpg', 'Applications, 보류 배너'),
        ('4.jpg', 'Agents (유학원)'), ('5.jpg', 'Ask EduPulse AI 패널'),
    ]),
    '2-13': ('Real Estate (EstatePulse)/latest build/docs/latest (v2 목업 8장 중 5장)', [
        ('1.jpg', 'Today'), ('2.jpg', 'Lead board'), ('3.jpg', 'Inbox'),
        ('4.jpg', 'Call console'), ('5.jpg', 'Agents'),
    ]),
    '2-14': ('Hospitality (HospitalityPulse)/HospitalityPulse_v1.4.0_Complete.zip › docs/new_v1.4.0/screenshots (실제 웹 앱 캡처 56장 중 5장)', [
        ('1.jpg', 'Home (02)'), ('2.jpg', 'Approvals (03)'), ('3.jpg', 'Reservations (05)'),
        ('4.jpg', 'Rooms, housekeeping (10)'), ('5.jpg', 'Dining floor (23)'),
    ]),
    '2-17': ('Childcare (CarePulse)/Latest Build/Interface Design (목업 7장 중 5장, 화면 안 이름은 CarePulse)', [
        ('1.jpg', 'Director dashboard (01)'), ('2.jpg', 'Enquiry pipeline, agents (02)'), ('3.jpg', 'Educator 모바일 앱 (03)'),
        ('4.jpg', 'Billing (05)'), ('5.jpg', '부모 메시지 모바일 (07)'),
    ]),
    '2-29': ('Retail (RetailPulse)/Latest Build/docs (2.0 Interface Mockup 5장)', [
        ('1.jpg', 'Mockup screen 1'), ('2.jpg', 'Mockup screen 2'), ('3.jpg', 'Mockup screen 3'),
        ('4.jpg', 'Mockup screen 4'), ('5.jpg', 'Mockup screen 5'),
    ]),
    '2-3': ('BigBrother_Full_Build_v1.0.zip › docs/screenshots (웹 대시보드 v1.1 캡처, 데모 데이터)', [
        ('1.jpg', 'Overview (01)'),
        ('2.jpg', 'Incidents 목록 (02)'),
        ('3.jpg', 'Incident 상세 P1 (03)'),
        ('4.jpg', 'Analytics (05)'),
        ('5.jpg', 'Coverage map (07)'),
    ]),
    '2-33': ('watchdog/frontend/logo.svg (화면 캡처 없음, 로고만)', [
        ('logo.svg', 'Watchdog 로고', 'logo'),
    ]),
    '2-21': ('Kids Build/Code/lumina-phase8.zip › web/docs/screenshots (앱 캡처)', [
        ('1.jpg', '홈 · Sprouts 연령대, 태블릿 (phase2)'),
        ('2.jpg', 'Learn · Navigators 연령대, 태블릿 (phase2)'),
        ('3.jpg', 'Ask Lumi AI 질문 (phase5)'),
        ('4.jpg', 'Family dashboard (phase3)'),
        ('5.jpg', '책 읽기 화면, 태블릿 (phase6)'),
    ]),
    '2-32': ('Sportsman/Docs 문서 안 그림 (화면 캡처·목업 없음, 로고와 컨셉 도식만)', [
        ('logo.jpg', 'Stakeholder Deck에 쓰인 로고 (Logos 폴더 16안 중 확정 표시 없음)', 'logo'),
        ('2.jpg', 'Six-zone field map (Concept Document)'),
        ('3.jpg', '30 skill modules (Concept Document)'),
        ('4.jpg', 'Medical escalation workflow (Stakeholder Deck)'),
        ('5.jpg', 'Sportsman system architecture (Concept Document)'),
    ]),
    '2-25': ('Property Build 폴더 PDF (홈 목업 1장 + Stakeholder Presentation Deck 슬라이드, 웹 앱 캡처는 없음)', [
        ('1.jpg', '홈페이지 목업 (Plotara_Homepage_Mockup.pdf)'),
        ('2.jpg', '덱 표지 (슬라이드 1)'),
        ('3.jpg', '플랫폼 기능 한 장 (슬라이드 2)'),
        ('4.jpg', '구매자 여정 (슬라이드 3)'),
        ('5.jpg', '구독 플랜 (슬라이드 5)'),
    ]),
    '2-10': ('CrewOS_Proposal.pdf 14장 Core Interface Mockups (제안서 목업, 코드에는 화면 없음)', [
        ('1.jpg', 'Create Agent wizard (14.1)'),
        ('2.jpg', 'Role assignment, org chart (14.2)'),
        ('3.jpg', 'Industry configuration (14.3)'),
        ('4.jpg', 'Agent training (14.4)'),
        ('5.jpg', 'Workforce operations dashboard (14.5)'),
    ]),
    '2-9': ('Course guide/Formee_Education_Course_Design_V3_17.html을 브라우저에서 열어 찍은 화면 (폴더에 캡처 없음, 샘플 데이터)', [
        ('1.jpg', 'Dashboard (첫 화면)'),
        ('2.jpg', 'Course library (전체 강좌 목록)'),
    ]),
    '2-27': ('실제 운영 중인 Pulse 화면 캡처 (Yejin 제공, 12/09, 데모 계정)', [
        ('1.jpg', 'Home'),
        ('2.jpg', 'New content · Brief & Style'),
        ('3.jpg', 'Content library'),
        ('4.jpg', 'Analytics · Meta Ads'),
        ('5.jpg', 'Characters'),
    ]),
    '2-11': ('Defence/docs/Defence CRM v2 Interface Mockups.zip › English (실제 UI 캡처 영어 37장 중 5장, 데모 데이터)', [
        ('1.jpg', 'Dashboard (en-01)'),
        ('2.jpg', 'Tenders (en-03a)'),
        ('3.jpg', 'Compliance · 제한 당사자 심사 (en-04a)'),
        ('4.jpg', 'Ammunition lots (en-06a)'),
        ('5.jpg', 'Approval queue (en-07b)'),
    ]),
    '2-28': ('Reception 24:7/docs/03_Concept_Design.docx 그림 3~7 (와이어프레임, 화면 안 이름은 Concierge. 코드에 웹 화면 11개가 있지만 캡처 파일은 없음)', [
        ('1.jpg', 'Home (그림 3)'),
        ('2.jpg', 'Conversations, 통합 받은편지함 (그림 4)'),
        ('3.jpg', 'Agent Studio (그림 5)'),
        ('4.jpg', 'Channels (그림 6)'),
        ('5.jpg', 'Settings · Feature visibility (그림 7)'),
    ]),
    '2-8': ('ClinicOS/Docs 문서 안 그림 + ClinicOS/Logos (화면 캡처·목업·프론트엔드 없음, 로고는 시안 5안 중 확정 없음)', [
        ('1.jpg', '가상 리셉션 6단계 흐름 (System Architecture 그림 2, 덱 10번)'),
        ('2.jpg', '논리 아키텍처 (System Architecture 그림 1, 덱 12번)'),
        ('logo1.jpg', '로고 시안 1 · Wordmark', 'logo'),
        ('logo2.jpg', '로고 시안 2 · Badge Emblem', 'logo'),
        ('logo3.jpg', '로고 시안 3 · Lockup', 'logo'),
        ('logo4.jpg', '로고 시안 4 · Abstract Mark', 'logo'),
        ('logo5.jpg', '로고 시안 5 · App Icon', 'logo'),
    ]),
    '2-31': ('SoloPilot/Docs 문서 안 그림 + SoloPilot/Logo (웹 화면·캡처 없음, 로고는 시안 5안 중 확정 없음)', [
        ('1.jpg', '오너가 딜마다 세 번만 손대는 흐름 (Concept Design Document)'),
        ('2.jpg', '3루프 아키텍처 (System Architecture)'),
        ('logo1.jpg', '로고 시안 1 · Wordmark Flight', 'logo'),
        ('logo2.jpg', '로고 시안 2 · Geometric Icon', 'logo'),
        ('logo3.jpg', '로고 시안 3 · Bold Lockup', 'logo'),
        ('logo4.jpg', '로고 시안 4 · Abstract Symbol', 'logo'),
        ('logo5.jpg', '로고 시안 5 · Light / Dark', 'logo'),
    ]),
    '2-22': ('Sales & Marketing (MarketPulse)/docs/MarketPulse_Client_Mockups.zip (클라이언트용 목업 10장 중 5장, 데모 데이터)', [
        ('1.jpg', 'Home dashboard (01)'), ('2.jpg', 'Unified inbox (02)'), ('3.jpg', 'Pipeline (03)'),
        ('4.jpg', 'Approvals · 협상 (04)'), ('5.jpg', 'Campaign · 소셜 캘린더 (09)'),
    ]),
    '2-20': ('logistics/docs/Logistics CRM - System Architecture.docx 그림 1~4 + code/phase12.zip 앱 아이콘 (화면 캡처·목업 없음, logos 폴더 비어 있음)', [
        ('1.jpg', '논리 아키텍처 (그림 1)'), ('2.jpg', '에이전트 실행 흐름 · 정책 확인, 승인, 감사 (그림 2)'),
        ('3.jpg', '테넌트 분리 수준별 라우팅 (그림 3)'), ('4.jpg', '오프라인 동기화 (그림 4)'),
        ('logo1.jpg', '앱 아이콘 (app/web/app/icon.svg)', 'logo'),
    ]),
    '2-18': ('Recreation (Kinetic)/Kinetic Recreation Cloud - UI Mockup Pack.pdf (목업 21화면 중 5장, 데모 테넌트 Harbour Leisure Group, 예시 데이터)', [
        ('1.jpg', 'Staff dashboard (01)'), ('2.jpg', 'Court & facility booking (04)'), ('3.jpg', 'Trails & parks (05)'),
        ('4.jpg', 'AI agents hub (10)'), ('5.jpg', 'Member booking flow · 앱과 WhatsApp (15)'),
    ]),
    '2-35': ('12/09 받은 code.zip › accounting-crm_full_phase7.zip › docs/screens (실제 화면 캡처 43장 중 5장, 데모 데이터)', [
        ('1.jpg', 'Home dashboard (03)'), ('2.jpg', 'Bank reconciliation · 확신도 95% 기준 (07)'),
        ('3.jpg', 'Practice console · 고객사 전체 (04)'), ('4.jpg', 'Tax centre · 신고 기한과 준비도 (12a)'),
        ('5.jpg', 'Contact 360 · 채널별 동의 (14b)'),
    ]),
    '2-38': ('12/10 받은 docs.zip › Tessera IT CRM - Front-end Design Concept.zip › screens (목업 PNG 18장 중 5장, 데모 테넌트 Northwind Managed IT, 예시 데이터)', [
        ('1.jpg', 'Home dashboard (03)'), ('2.jpg', 'Agents hub · 에이전트 8개 (08)'),
        ('3.jpg', 'Approval queue · 승인 전 미리보기 (09)'), ('4.jpg', 'Tickets & SLA (06)'),
        ('5.jpg', 'Account 360 (05)'),
    ]),
    '2-42': ('12/10 받은 Closebird.zip › closebird-v1.1-final.zip › closebird/docs/screenshots (실제 화면 캡처 10장 중 5장, 데모 워크스페이스 Pulse Labs)', [
        ('1.jpg', 'What needs me? · 승인 대기와 답장'), ('2.jpg', 'Calls · AI 통화 기록과 한도 안 할인'),
        ('3.jpg', 'Negotiation rules · 비공개 가격 기준'), ('4.jpg', 'Inbox · 사람별 대화 하나'),
        ('5.jpg', '다크 테마 · 아랍어 오른쪽→왼쪽 화면'),
    ]),
    '2-44': ('12/22 받은 zira-ai.zip (v3.2.0) › docs/design 목업 1장 + 실제 빌드 캡처 14장 중 4장 (예시 데이터)', [
        ('1.jpg', '디자인 목업 · 토큰 사용량 대시보드'), ('2.jpg', '실제 앱 · Dashboard (예시 데이터)'),
        ('3.jpg', '실제 앱 · API Key Vault'), ('4.jpg', '실제 앱 · Cascade Routing'),
        ('5.jpg', '실제 앱 · Role Packs'),
    ]),
    '2-34': ('Well-being & Fitness (Harbour Fitness)/Concept and Design Document v2 (with mockups).docx (목업 22장 중 5장, 데모 스튜디오 Harbour Fitness)', [
        ('1.jpg', 'Home dashboard (Mockup 3)'), ('2.jpg', 'Weekly timetable (Mockup 10)'),
        ('3.jpg', 'AI agents · Insight / Draft / Act (Mockup 17)'), ('4.jpg', 'Approval queue (Mockup 18)'),
        ('5.jpg', 'Member app · 홈, 예약, AI 채팅 (Mockup 21)'),
    ]),
    '2-15': ('HR_Module_Concept_Document_v1.docx 그림 (Yejin의 FME_HR-Tool HTML 프로토타입 화면, 샘플 데이터)', [
        ('1.jpg', 'Jobs Management · Overview (그림 2)'),
        ('2.jpg', '공고 지원자 목록: AI 매치, 단계, 리스크 (그림 4)'),
        ('3.jpg', '지원자 상세: 스크리닝 답변, AI Match Analysis (그림 5)'),
        ('4.jpg', 'Staff List (그림 7)'),
        ('5.jpg', 'Approvals · Requests (그림 12)'),
    ]),
}

# products with nothing to show: one muted line instead of the strip
GALLERY_NONE = {
    '2-45': '받은 zip에 화면 캡처, 목업 없음. 문서 그림 0장, 로고 5장과 SNS용 그래픽 5장뿐',
    '2-43': '받은 zip에 화면 캡처, 목업 없음. 문서 구성도 1장과 앱 아이콘뿐(logos 폴더 비어 있음)',
    '2-39': '받은 zip에 화면 캡처, 목업, 로고 이미지 없음(logos 폴더 비어 있음). 화면은 웹 앱 코드를 실행해야 볼 수 있음',
    '2-40': '받은 zip에 화면 캡처, 목업, 로고 이미지 없음. Deck 안 아이콘과 도형으로 그린 UI 목업 1개뿐',
    '2-41': '받은 zip에 화면 캡처, 목업, 로고 이미지 없음. 문서 안 구조도 2장과 아이콘뿐',
    '2-36': '받은 zip에 화면 캡처, 목업, 로고 이미지 없음. 화면은 프론트엔드 코드를 실행해야 볼 수 있음',
    '2-37': '받은 zip에 화면 캡처, 목업, 로고 이미지 없음. 화면은 프론트엔드 코드를 실행해야 볼 수 있음',
    '2-2': '폴더에 화면 캡처, 목업, 로고 이미지 없음 (문서 안 이미지는 테스트 수 그래프 1장뿐). 화면은 콘솔 코드를 실행해야 볼 수 있음',
    '2-4': '폴더에 이미지 없음 (zip 안에도 화면 캡처 없음)',
    '2-7': '폴더에 이미지 없음 (문서 안에도 그림 없음)',
    '2-19': '폴더에 이미지 없음 (zip 안에도 화면 캡처 없음)',
    '2-30': '폴더에 이미지 없음 (zip 안에도 화면 캡처 없음)',
    '2-23': '전용 폴더 없음 (LMS Build 안의 기능). zip 안에도 화면 캡처 없음',
    '2-26': '폴더에 화면 캡처 없음. 디자인 PDF(Kit Shop, Social Connectors)는 글과 표뿐이고 와이어프레임도 글로 된 설명',
    '2-16': '폴더에 이미지 없음 (zip 19개와 docx 안에도 화면 캡처, 목업, 로고 없음). 화면은 관제 콘솔 코드(Next.js 10화면)를 실행해야 볼 수 있음',
    '2-24': '폴더에 이미지 없음 (zip 7개와 docx·xlsx 안에도 화면 캡처, 목업, 로고 없음). 화면은 웹·모바일 코드(각 8화면)를 실행해야 볼 수 있음',
}

# date chip at the right end of each product title (12/09).
# 추가 = the day the section went into this document (11/28 first review, 12/04 hub gap fill, 12/05 Others_261204, 12/08 CRM folder).
# 업데이트 = latest "MM/DD 업데이트|결정|정리" mark in the section's own text, shown only when later than 추가.
# The 12/09 price tables went into every section, so they do not count.
ADDED = {}
for d, nums in [('12/09', [1]), ('11/28', [2, 3, 4, 7, 19, 21, 25, 26, 30, 32, 33]), ('12/04', [9, 10, 15, 23, 27]),
                ('12/05', [5, 6, 8, 12, 13, 14, 16, 17, 24, 28, 29, 31]), ('12/08', [11, 18, 20, 22, 34])]:
    for n in nums: ADDED['2-%d' % n] = d
assert len(ADDED) == 34

SCREEN_LABEL = {'live': '실제 서비스 화면', 'shot': '화면 캡처 있음', 'both': '화면 코드 + 목업', 'code': '화면 코드 있음',
                'mock': '목업만', 'none': '볼 수 있는 화면 없음', 'unk': '화면 확인 안 됨'}

def _row1(name):
    key = lambda x: _txt(x).split(' (')[0].split(' · ')[0].strip()
    # 12/15: only the chapter 1 table (chapter 0 also has numbered rows)
    _c1 = body[body.find('id="5-1-'):]
    for tr in re.findall(r'<tr><td>\d+</td>.*?</tr>', _c1, re.S):
        c = re.findall(r'<td>(.*?)</td>', tr, re.S)
        if len(c) >= 7 and (_txt(c[1]) == name or key(c[1]) == key(name)):
            return c
    return None

def _status(t):
    # only the fixed labels get a colour; anything else shows its first clause in grey (no judgement added)
    for lab, k in (('코드 일부 동작', 'part'), ('코드 있음', 'code'), ('문서만', 'doc'), ('실제 운영', 'live')):
        if t.startswith(lab):
            return k, t.split(' (')[0]
    return 'other', re.split(r'[.,(]', t)[0].strip()

def _card(title, html):
    t = _txt(html)
    cls = 'pc half' if any(k in title for k in HALF_KEYS) and len(t) < 1400 else 'pc'
    if len(t) > FOLD:
        first = re.search(r'<li>(.*?)(</li>|<ul>)', html, re.S)
        prev = _txt(first.group(1))[:140] + '…' if first else ''
        return '<details class="%s pcd"><summary><span class="pc-t">%s</span><span class="pc-p">%s</span></summary><div class="pc-b">%s</div></details>' % (cls, title, prev, html)
    return '<div class="%s"><div class="pc-t">%s</div><div class="pc-b">%s</div></div>' % (cls, title, html)

# 7b) "제품 이해" at a glance (12/09: trial 2-15, then batches). Same words, laid out by shape, decided per list:
#     - first point of 무엇인지 = lead line; "label + sub points" = tiles (short) or a plain list (long); 용어 설명 = folded glossary
#     - "label: value" lists = label / value rows; 핵심 특징 rows with short values = tiles (bold title, text, D-refs small)
#     - unlabeled short points = 2-column checklist; "1. a 2. b 3. c" in one line = numbered chips
#     - chips only for real lists (4+ short items, no sentences); everything else stays prose (user 12/09)
#     Add section numbers to UND2 to roll out.
UND2 = {'2-%d' % i for i in range(1, 44)}   # all products (trial 2-15 + batches 1~4)
def _tree(html):
    # top-level <li> items of one list: [(own_html, [child_html, ...])]; deeper levels stay inside the child html
    toks = re.split(r'(<ul>|</ul>|<ol>|</ol>|<li>|</li>)', html)
    items, depth, cur, kids = [], 0, None, None
    for t in toks:
        if t in ('<ul>', '<ol>'):
            depth += 1
            if depth > 2 and kids: kids[-1] += t
            continue
        if t in ('</ul>', '</ol>'):
            if depth > 2 and kids: kids[-1] += t
            depth -= 1; continue
        if t == '<li>':
            if depth == 1: cur, kids = [''], []
            elif depth == 2: kids.append('')
            elif kids: kids[-1] += t
            continue
        if t == '</li>':
            if depth == 1 and cur is not None: items.append((cur[0].strip(), [k.strip() for k in kids])); cur = None
            elif depth > 2 and kids: kids[-1] += t
            continue
        if cur is None: continue
        if depth == 1: cur[0] += t
        elif kids: kids[-1] += t
    return items
def _blocks(html):
    # top-level pieces of a card body: ('h', text) for <p>/<h5> captions, ('l', items) for lists, ('x', raw) for the rest
    out, i, n = [], 0, len(html)
    for m in re.finditer(r'<(ul|ol)>|</(ul|ol)>', html):
        pass
    pos = 0
    while pos < n:
        m = re.search(r'<(p|h5)[^>]*>(.*?)</\1>|<(ul|ol)>', html[pos:], re.S)
        if not m:
            if html[pos:].strip(): out.append(('x', html[pos:]))
            break
        if html[pos:pos + m.start()].strip(): out.append(('x', html[pos:pos + m.start()]))
        if m.group(1):
            out.append(('h', m.group(2).strip())); pos += m.end(); continue
        start, d, j = pos + m.start(), 0, pos + m.start()
        for t in re.finditer(r'<(ul|ol)>|</(ul|ol)>', html[start:]):
            d += 1 if t.group(1) else -1
            if d == 0: j = start + t.end(); break
        out.append(('l', _tree(html[start:j]))); pos = j
    return out
def _top(s, seps):
    # split at a separator outside () and <tags>
    # also never inside "quotes" (12/09: "Start from a business case. Formee handles the rest." stays one line)
    out, d, buf, i, q = [], 0, '', 0, False
    while i < len(s):
        c = s[i]
        if c == '<':
            j = s.find('>', i); buf += s[i:j + 1]; i = j + 1; continue
        if c == '(': d += 1
        if c == ')': d = max(0, d - 1)
        if c == '"': q = not q
        if c in '“': q = True
        if c in '”': q = False
        hit = next((x for x in seps if d == 0 and not q and s.startswith(x, i)), None)
        if hit: out.append(buf); buf = ''; i += len(hit); continue
        buf += c; i += 1
    out.append(buf)
    return [x.strip() for x in out if x.strip()]
def _kv(s):
    # "label: value" when the label is short and has no sentence end
    parts = _top(s, [': '])
    if len(parts) >= 2 and len(_txt(parts[0])) <= 40 and '. ' not in _txt(parts[0]):
        return parts[0], s[s.find(parts[0]) + len(parts[0]):].lstrip()[1:].strip()
    return None, s
def _listy(x):
    # a real list: 5+ short items (tighter after 12/09 review: sentences with commas stay prose)
    seg = _top(x, [', '])
    L = [len(_txt(t)) for t in seg]
    verb = any(re.search(r'(지만|하고|하며|함|됨|된다|한다|있다|없다|이다)$', _txt(t)) for t in seg)
    verb = verb or any(re.search(r'[가-힣](가|를|을|는|은)\s', re.sub(r'\([^)]*\)', '', _txt(t))) for t in seg)   # subject/object particles = a sentence
    return len(seg) >= 5 and max(L) <= 45 and sum(L) / len(L) <= 28 and not verb
def _chips(s):
    return '<div class="ux-chips">%s</div>' % ''.join('<span class="ux-c">%s</span>' % x for x in _top(s, [', ']))
def _sents(s):
    # sentences; only a real list becomes chips, the rest stays prose. Periods: only the ones the split took out come back
    parts = _top(s, ['. '])
    out = []
    for k, x in enumerate(parts):
        end = '.' if k < len(parts) - 1 else ''
        out.append(_chips(x.rstrip('.')) + ('' if not x.endswith('.') or end else '') if _listy(x.rstrip('.')) else '<p class="ux-p">%s%s</p>' % (x, end))
    return ''.join(out)
def _numbered(s):
    # "a 2. b 3. c" (one md line of a numbered list) -> numbered chips
    parts = re.split(r'\s(\d{1,2})\.\s', ' ' + s if not re.match(r'\d+\.\s', s) else s)
    if len(parts) < 7: return None
    first, rest = parts[0].strip(), parts[1:]
    items = [('1', first)] + [(rest[k], rest[k + 1].strip()) for k in range(0, len(rest) - 1, 2)]
    return '<div class="ux-chips">%s</div>' % ''.join('<span class="ux-c"><i>%s</i> %s</span>' % it for it in items)
def _dref(s):
    m = re.search(r'\s*\((D-[^)]*)\)\.?\s*$', s)
    return (s[:m.start()], '<span class="ux-ref">%s</span>' % m.group(1)) if m else (s, '')
def _tagsplit(lab):
    # "결재(Phase 1)" / "플랫폼(A, T)" -> name + small tag
    m = re.match(r'(.*?)\s*\(((?:Phase|Part) [^)]*|[A-Z]\d*(?:\s*[,~]\s*[A-Z]?\d*)*)\)$', lab or '')
    return (m.group(1), '<span class="ux-tag">%s</span>' % m.group(2)) if m else (lab or '', '')
def _glossary(kids):
    return '<details class="ux-gl"><summary>용어 설명</summary><dl>%s</dl></details>' % ''.join(
        ('<dt>%s</dt><dd>%s</dd>' % _kv(c)) if _kv(c)[0] else '<dd class="ux-wide">%s</dd>' % c for c in kids)
def _item(own, kids):
    # one point on its own (no list-level shape)
    if kids and _txt(own) == '용어 설명': return _glossary(kids)
    if kids:
        if len(kids) <= 6 and all(len(_txt(c)) <= 240 and '<li>' not in c for c in kids):
            tiles = ''.join(('<div class="ux-t"><b>%s</b><span>%s</span></div>' % _kv(c)) if _kv(c)[0] else '<div class="ux-t"><span>%s</span></div>' % c for c in kids)
            return '<div class="ux-sub"><div class="ux-l">%s</div><div class="ux-tiles n%d">%s</div></div>' % (own, min(len(kids), 3), tiles)
        return '<div class="ux-sub"><div class="ux-l">%s</div><ul class="ux-ul">%s</ul></div>' % (own, ''.join('<li>%s</li>' % c for c in kids))
    nb = _numbered(own)
    if nb: return nb
    if re.match(r'아래 .*(내용|설명)', _txt(own)): return '<div class="ux-h ux-div">%s</div>' % own
    lab, val = _kv(own)
    if lab: return '<div class="ux-row"><div class="ux-l">%s%s</div><div>%s</div></div>' % (_tagsplit(lab)[0], _tagsplit(lab)[1], _sents(val))
    return '<p class="ux-p ux-dot">%s</p>' % own
def _list(items, mode, lead):
    o = []
    if lead and items and not items[0][1] and not _kv(items[0][0])[0] and len(_txt(items[0][0])) <= 400:
        o.append('<p class="ux-lead">%s</p>' % items[0][0]); items = items[1:]
    if not items: return ''.join(o)
    lab = [_kv(own)[0] for own, kids in items]
    nl = sum(1 for x in lab if x)
    vals = [len(_txt(_kv(own)[1])) for own, kids in items]
    if mode == 'feat' and nl == len(items) and len(items) >= 2 and max(vals) <= 320 and not any(k for _, k in items):
        t = []
        for own, kids in items:
            l, v = _kv(own); v, ref = _dref(v)
            t.append('<div class="ux-f"><div class="ux-ft">%s</div><div class="ux-fb">%s %s</div></div>' % (l, v, ref))
        return ''.join(o) + '<div class="ux-feats">%s</div>' % ''.join(t)
    if nl == 0 and len(items) >= 3 and all(len(_txt(own)) <= 80 and not kids for own, kids in items):
        return ''.join(o) + '<ul class="ux-check">%s</ul>' % ''.join('<li>%s</li>' % own for own, _ in items)
    if nl >= max(2, len(items) * .6):
        rows = ''.join(_item(own, kids) for own, kids in items)
        return ''.join(o) + '<div class="ux-rows">%s</div>' % rows
    return ''.join(o) + ''.join(_item(own, kids) for own, kids in items)
def _ucard(title, html):
    if not any(k in title for k in ('무엇인지', '누구를', '핵심 특징', '주요 기능')): return _card(title, html)
    mode = 'feat' if title == '핵심 특징' else 'what' if '무엇인지' in title else 'other'
    o, first = [], True
    for kind, v in _blocks(html):
        if kind == 'h': o.append('<div class="ux-h">%s</div>' % v); continue
        if kind == 'x': o.append(v); continue
        o.append(_list(v, 'feat' if (mode == 'feat' or (o and o[-1].startswith('<div class="ux-h">') and mode == 'other' and False)) else mode, mode == 'what' and first))
        first = False
    return '<div class="pc ux"><div class="pc-t">%s</div><div class="pc-b">%s</div></div>' % (title, ''.join(o))

def _layout(m):
    h3, num, inner = m.group(1), m.group(2), m.group(3)
    if num not in LAYOUT:
        return m.group(0)
    name = re.sub(r'^2-\d+\. ', '', _txt(h3))
    rf = re.search(r'<details class="rf">.*?</details>', inner, re.S)
    rest = inner.replace(rf.group(0), '') if rf else inner
    bits = re.split(r'<h4 id="[^"]*">(.*?)</h4>', rest)
    blocks = {}
    order = []
    for i in range(1, len(bits), 2):
        blocks[_txt(bits[i])] = bits[i + 1]; order.append(_txt(bits[i]))
    row = _row1(name)
    risk = blocks.get('가장 큰 리스크', '')
    pr = blocks.get('가격 한눈에 보기', '')
    folder = re.search(r'폴더 안 가격:</strong> ?(.*?)</li>', pr, re.S)
    folder = _txt(folder.group(1)) if folder else ''
    monthly = []
    for tr in re.findall(r'<tr>.*?</tr>', pr, re.S):
        c = [_txt(x) for x in re.findall(r'<td>(.*?)</td>', tr, re.S)]
        if len(c) >= 3:
            if c[0] and monthly and 'bundle' in c[0]: break
            if 'bundle' in c[0]: break
            val = next((v for v in c[2:5] if v and v != '-'), '')
            if val and len(monthly) < 3:
                monthly.append('%s %s' % (c[1], val))
    st_k, st_t = _status(_txt(row[5])) if row else ('part', '')
    chips = []
    if row: chips.append('<span class="ch">%s</span>' % row[2])
    if st_t: chips.append('<span class="ch st st-%s">%s</span>' % (st_k, st_t))
    if num in SCREEN:
        k, ev = SCREEN[num]
        chips.append('<span class="ch sc sc-%s" title="%s">화면: %s</span>' % (k, ev.replace('"', "'"), SCREEN_LABEL[k]))
    if folder: chips.append('<span class="ch">폴더 가격 %s</span>' % folder.split(' (')[0])
    if monthly and '사이트(hub v4)에는 아직' in _txt(pr):   # 12/16 Zira: not on the site yet, show the code price only
        chips.append('<span class="ch">코드 가격 %s</span>' % monthly[0])
    elif monthly: chips.append('<span class="ch">사이트 %s%s</span>' % (' · '.join(monthly), ' …' if len(re.findall(r'<tr>', pr)) > 4 else ''))
    kf = []
    if row:
        kf.append('<div class="kf"><div class="kf-l">대상</div><div>%s</div></div>' % row[4])
        kf.append('<div class="kf"><div class="kf-l">실제 상태</div><div>%s</div></div>' % row[5])
    risk_lis = re.findall(r'<li>(.*?)</li>', risk, re.S)
    # keep the full risk block as a card when it holds more than its first point (older records, trailing notes)
    risk_full = len(risk_lis) > 1 or (risk_lis and _txt(risk).replace(_txt(risk_lis[0]), '', 1).strip() != '')
    if risk:
        top = _txt(risk_lis[0]) if risk_lis else _txt(risk)
        more = ' <a class="kf-more" href="#%s-decide">이전 기록 포함 전체 보기</a>' % num if risk_full else ''
        kf.append('<div class="kf kf-risk"><div class="kf-l">가장 큰 리스크</div><div>%s%s</div></div>' % (top, more))
    gal = ''
    if num in GALLERY:
        src, shots = GALLERY[num]
        gal = ('<div class="gl"><div class="gl-h"><span class="kf-l">화면 자료 %d장</span><span class="gl-src">출처: %s</span></div><div class="gl-row">%s</div></div>'
               % (len(shots), src, ''.join('<a class="gl-i" href="img/%s/%s" target="_blank"><img src="img/%s/%s" alt="%s" loading="lazy"><span>%s</span></a>'
                                          % (num, f[0], num, f[0], f[1].replace('"', "'"), f[1]) for f in shots))).replace('<a class="gl-i" href="img/%s/logo' % num, '<a class="gl-i logo" href="img/%s/logo' % num)
        gal = re.sub(r'(<a class="gl-i)(" href="img/[^"]+/logo)', r'\1 logo\2', gal)
    elif num in GALLERY_NONE:
        gal = '<div class="gl"><div class="gl-h"><span class="kf-l">화면 자료 없음</span><span class="gl-src">%s</span></div></div>' % GALLERY_NONE[num]
    hero = ('<div class="pv"><div class="pv-chips">%s</div>%s<div class="pv-grid">%s</div>%s</div>'
            % (''.join(chips), ('<p class="pv-one">%s</p>' % row[3]) if row else '', ''.join(kf), gal))
    out = []
    if _txt(bits[0]):   # text before the first h4 (e.g. 2-5 "현재 허브 항목")
        out.append('<div class="pc pc-upd"><div class="pc-t">머리말</div><div class="pc-b">%s</div></div>' % bits[0])
    for t in [t for t in order if _group(t) == 'pre']:   # 12/08 update, 12/09 decision blocks
        out.append('<div class="pc pc-upd"><div class="pc-t">%s</div><div class="pc-b">%s</div></div>' % (t, blocks[t]))
    nav = []
    for gid, gname in GORDER:
        ts = [t for t in order if t in blocks and _group(t, bool(risk_full)) == gid]
        if not ts: continue
        nav.append('<a href="#%s-%s">%s</a>' % (num, gid, gname))
        out.append('<section class="pg" id="%s-%s"><div class="pg-t">%s</div><div class="pg-grid">%s</div></section>' % (num, gid, gname, ''.join((_ucard if num in UND2 and gid == 'understand' else _card)(t, blocks[t]) for t in ts)))
    navh = '<div class="pgnav">%s%s</div>' % (''.join(nav), '<a href="#%s-files">읽은 파일</a>' % num if rf else '')
    files = ('<section class="pg" id="%s-files">%s</section>' % (num, rf.group(0))) if rf else ''
    if num in ADDED:
        marks = re.findall(r'(1[12]/[0-3]\d)\s*(?:업데이트|결정|정리)', re.sub(r'<h4 id="[^"]*">가격 한눈에 보기</h4>.*?(?=<h4 )', '', m.group(3), flags=re.S))
        upd = max(marks, key=lambda d: (int(d[:2]), int(d[3:]))) if marks else ''
        add = ADDED[num]
        later = upd and (int(upd[:2]), int(upd[3:])) > (int(add[:2]), int(add[3:]))
        h3 = h3.replace('</h3>', '<span class="h3d" title="추가: 이 문서에 처음 넣은 날. 업데이트: 본문에 날짜를 적어 고친 내용 중 가장 최근(12/09 가격표 추가는 전 제품 공통이라 제외)">추가 %s%s</span></h3>' % (add, ' · 업데이트 %s' % upd if later else ''), 1)
    return h3 + '<div class="psec">' + hero + navh + ''.join(out) + files + '</div>'

body = re.sub(r'(<h3 id="(2-\d+)-[^"]*">.*?</h3>)(.*?)(?=<h3 |<h2 )', _layout, body, flags=re.S)

# 4) title: "(최종 업데이트 YYYY-MM-DD)" shown small and light, in the h1 and the nav top link
body = re.sub(r'(<h1[^>]*>|<a class="l1"[^>]*>)(.*?) \((최종 업데이트 [0-9-]+)\)(</h1>|</a>)',
              lambda m: '%s%s<span class="upd">%s</span>%s' % (m.group(1), m.group(2), m.group(3), m.group(4)), body)

CSS = ('h1 .upd{display:block;margin-top:6px;font-size:14px;font-weight:400;color:var(--mute)}'
       'nav .l1 .upd{display:block;font-size:11px;font-weight:400;color:var(--mute)}'
       'nav summary.il{cursor:pointer;list-style:none;display:flex;align-items:center;gap:6px;user-select:none}'
       'nav summary.il::-webkit-details-marker{display:none}'
       'nav summary.il::before{content:"";width:6px;height:6px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(-45deg);transition:transform .15s;flex:none}'
       'nav details[open]>summary.il::before{transform:rotate(45deg)}'
       'nav .ic{margin-left:auto;font-size:10px;font-weight:600;color:var(--mute)}'
       'tr.bd td{background:#EEF2FF}'
       '.pv{border:1px solid var(--line);border-radius:12px;padding:18px 20px;margin:12px 0 14px;background:var(--bg)}'
       '.pv-chips{display:flex;flex-wrap:wrap;gap:6px}'
       '.ch{font-size:12px;line-height:1;padding:6px 9px;border-radius:999px;background:var(--soft);border:1px solid var(--line);color:var(--fg)}'
       '.ch code{border:0;background:none;padding:0;font-size:12px}'
       '.st{font-weight:600}.st-part{background:#EEF2FF;border-color:#C7D2FE;color:#3730A3}.st-code{background:#FEF3C7;border-color:#FDE68A;color:#92400E}'
       '.st-other{background:var(--soft);color:var(--mute)}.st-doc{background:#F3F4F6;color:#374151}.st-live{background:#DCFCE7;border-color:#BBF7D0;color:#166534}'
       '.pv-one{font-size:16px;font-weight:600;line-height:1.5;margin:12px 0 14px}'
       '.pv-grid{display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:10px}'
       '.kf{background:var(--soft);border-radius:10px;padding:12px 14px;font-size:13.5px;line-height:1.55}'
       '.kf-l{font-size:11px;font-weight:600;letter-spacing:.04em;color:var(--mute);margin-bottom:4px}'
       '.sc{cursor:help}.sc-live,.sc-shot{background:#DCFCE7;border-color:#BBF7D0;color:#166534}.sc-both,.sc-code{background:#E0F2FE;border-color:#BAE6FD;color:#075985}'
       '.sc-mock{background:#FEF3C7;border-color:#FDE68A;color:#92400E}.sc-none{background:#FEE2E2;border-color:#FECACA;color:#991B1B}.sc-unk{background:var(--soft);color:var(--mute)}'
       'h3:has(.h3d){display:flex;align-items:baseline;gap:16px}.h3d{margin-left:auto;flex:none;font-size:12px;font-weight:400;color:var(--mute);white-space:nowrap;cursor:help}'
       '.gl{margin-top:14px}.gl-h{display:flex;align-items:baseline;gap:10px;margin-bottom:6px}.gl-src{font-size:12px;color:var(--mute)}'
       '.gl-row{display:flex;gap:10px;overflow-x:auto;padding-bottom:8px;scroll-snap-type:x proximity}'
       '.gl-i{flex:none;width:300px;scroll-snap-align:start;text-decoration:none;color:var(--mute);font-size:12px;line-height:1.4}'
       '.gl-i img{display:block;width:100%;height:188px;object-fit:cover;object-position:top left;border:1px solid var(--line);border-radius:8px;margin-bottom:4px;background:var(--soft)}'
       '.gl-i.logo img{object-fit:contain;padding:12px;background:#fff}.gl-i:hover img{border-color:var(--accent)}'
       '.kf-risk{background:#FEF2F2}.kf-risk .kf-l{color:#B91C1C}.kf-more{display:inline-block;margin-top:4px;font-size:12px;color:#B91C1C}'
       '.pgnav{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;gap:4px;padding:8px 0;background:var(--bg);border-bottom:1px solid var(--line);margin-bottom:6px}'
       '.pgnav a{font-size:12.5px;padding:5px 10px;border-radius:999px;color:var(--mute);text-decoration:none}'
       '.pgnav a:hover{background:var(--soft);color:var(--fg)}'
       '.pg{margin:18px 0}'
       '.pg-t{font-size:12px;font-weight:700;letter-spacing:.06em;color:var(--accent);margin:0 0 8px;text-transform:uppercase}'
       '.pg-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}'
       '.pc{grid-column:1/-1;border:1px solid var(--line);border-radius:10px;padding:12px 16px;background:var(--bg)}'
       '.pc.half{grid-column:auto}'
       '.pc-t{font-size:14px;font-weight:700;margin-bottom:4px}'
       '.pc-b{font-size:14px}.pc-b ul{margin:4px 0;padding-left:18px}.pc-b h5{font-size:13px;margin:12px 0 4px;color:var(--mute)}'
       '.pc-upd{background:#FFFBEB;border-color:#FDE68A}'
       'details.pcd>summary{cursor:pointer;list-style:none;display:flex;flex-direction:column;gap:2px}'
       'details.pcd>summary::-webkit-details-marker{display:none}'
       'details.pcd>summary .pc-t::after{content:" 펼치기";font-weight:500;font-size:12px;color:var(--accent)}'
       'details.pcd[open]>summary .pc-t::after{content:" 접기"}'
       '.pc-p{font-size:13px;color:var(--mute)}details.pcd[open] .pc-p{display:none}'
       '.pg details.rf{margin:0}'
       '@media (max-width:900px){.pv-grid,.pg-grid{grid-template-columns:1fr}.pc.half{grid-column:1/-1}}'
       'details.rf{margin:20px 0 8px;border:1px solid var(--line);border-radius:8px;padding:0 14px}'
       'details.rf>summary{cursor:pointer;list-style:none;font-size:15px;font-weight:600;padding:10px 0;display:flex;align-items:center;gap:8px}'
       'details.rf>summary::-webkit-details-marker{display:none}'
       'details.rf>summary::before{content:"";width:7px;height:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(-45deg);transition:transform .15s}'
       'details.rf[open]>summary::before{transform:rotate(45deg)}'
       'details.rf[open]{padding-bottom:10px}'
       'nav .pt .tc{margin-left:8px;font-size:11px;font-weight:500;color:var(--mute)}'
       'nav .il2{font-size:11px;font-weight:600;color:var(--mute);padding:8px 8px 2px 8px;margin-left:8px;border-left:2px solid var(--line)}'
       'nav .xc{color:var(--mute)}'
       'nav .srch{position:relative;margin:10px 0 6px}'
       '.lb{position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;gap:16px;padding:24px}'
       '.lb[hidden]{display:none}'
       '.lb-f{margin:0;flex:1;min-width:0;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}'
       '.lb-f img{max-width:100%;max-height:calc(100% - 40px);object-fit:contain;border-radius:8px;background:#fff;box-shadow:0 10px 40px rgba(0,0,0,.4)}'
       '.lb-f figcaption{display:flex;gap:12px;align-items:baseline;color:#fff;font-size:14px}.lb-n{font-size:12px;opacity:.7}'
       '.lb-b{flex:none;width:44px;height:44px;border-radius:999px;border:0;background:rgba(255,255,255,.14);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}'
       '.lb-b:hover{background:rgba(255,255,255,.28)}.lb-x{position:absolute;top:18px;right:18px}'
       'nav .srch input{width:100%;box-sizing:border-box;font:inherit;font-size:13px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--fg)}'
       'nav .srch input:focus{outline:none;border-color:var(--accent)}'
       'nav .psr{display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);z-index:5;max-height:320px;overflow:auto;background:var(--bg);border:1px solid var(--line);border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.08);padding:4px}'
       'nav .psr a{display:flex;justify-content:space-between;gap:8px;padding:7px 8px;border-radius:6px;font-size:13px;color:var(--fg);text-decoration:none}'
       'nav .psr a span{font-size:11px;color:var(--mute);white-space:nowrap}nav .psr a b{color:var(--accent)}'
       'nav .psr a.on,nav .psr a:hover{background:var(--soft)}nav .psn{padding:8px;font-size:12px;color:var(--mute)}'
       'nav .xl{display:inline-block;margin-left:6px;font-size:10px;font-weight:600;line-height:1;padding:2px 4px;border-radius:4px;border:1px solid var(--line);color:var(--mute);vertical-align:1px}'
       '.ux .pc-b{font-size:14px}.ux-lead{font-size:16px;line-height:1.55;margin:2px 0 12px}'
       '.ux-p{margin:6px 0}.ux-dot{padding-left:14px;position:relative}.ux-dot::before{content:"";position:absolute;left:2px;top:.7em;width:5px;height:5px;border-radius:50%;background:var(--mute)}'
       '.ux-sub{margin:12px 0}.ux-l{font-size:12px;font-weight:600;color:var(--mute);margin-bottom:6px}'
       '.ux-tiles{display:grid;gap:8px}.ux-tiles.n3{grid-template-columns:repeat(3,1fr)}.ux-tiles.n2{grid-template-columns:1fr 1fr}'
       '.ux-t{background:var(--soft);border-radius:8px;padding:10px 12px;font-size:13px;line-height:1.5;display:flex;flex-direction:column;gap:2px}.ux-t b{font-size:13px}'
       '.ux-chips{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0}.ux-c{font-size:12.5px;line-height:1.35;padding:4px 9px;border-radius:6px;background:var(--soft);border:1px solid var(--line)}'
       '.ux-rows{display:flex;flex-direction:column}.ux-row{display:grid;grid-template-columns:160px 1fr;gap:14px;padding:7px 0;border-top:1px solid var(--line)}.ux-rows .ux-row:first-child{border-top:0;padding-top:2px}'
       '.ux-row>.ux-l{font-size:13px;font-weight:700;color:var(--fg);margin:2px 0 0}.ux-row .ux-p{margin:0 0 3px}.ux-div{color:var(--mute);font-weight:600;font-size:12.5px;border-top:1px dashed var(--line)}'
       '.ux-tag{display:inline-block;margin-left:6px;font-size:10.5px;font-weight:600;padding:2px 6px;border-radius:4px;background:#EEF2FF;color:#3730A3;vertical-align:1px}'
       '.ux-feats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:4px}.ux-f{border:1px solid var(--line);border-radius:8px;padding:12px 14px;background:var(--bg)}'
       '.ux-ft{font-size:14px;font-weight:700;margin-bottom:4px}.ux-ft strong{font-weight:700}.ux-fb{font-size:13px;line-height:1.55;color:var(--fg)}.ux-ref{display:inline-block;font-size:11px;color:var(--mute)}'
       '.ux-h{font-size:13px;font-weight:700;margin:16px 0 6px;padding-top:12px;border-top:1px solid var(--line)}.ux .pc-b>.ux-h:first-child{border-top:0;padding-top:0;margin-top:4px}'
       '.ux-check{list-style:none;padding:0;margin:4px 0;display:grid;grid-template-columns:1fr 1fr;gap:4px 18px}.ux-check li{position:relative;padding-left:16px;font-size:13.5px}.ux-check li::before{content:"";position:absolute;left:2px;top:.62em;width:6px;height:6px;border-radius:2px;background:var(--accent);opacity:.55}'
       '.ux-c i{font-style:normal;font-weight:700;color:var(--mute);margin-right:2px}.ux-ul{margin:4px 0;padding-left:18px}.ux-ul li{margin:3px 0}'
       '.ux-gl{margin-top:12px;border-top:1px dashed var(--line);padding-top:8px}.ux-gl summary{cursor:pointer;font-size:12px;font-weight:600;color:var(--mute)}'
       '.ux-gl dl{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;margin:8px 0 0;font-size:13px}.ux-gl dt{font-weight:600}.ux-gl dd{margin:0}.ux-gl .ux-wide{grid-column:1/-1}'
       '@media (max-width:900px){.ux-tiles.n3,.ux-tiles.n2,.ux-feats{grid-template-columns:1fr}.ux-row{grid-template-columns:1fr;gap:4px}}')
head = re.sub(r'h1 \.upd\{.*?(?=</style></head>)', '', head, flags=re.S)
head = re.sub(r'nav \.il2\{.*?(?=</style></head>)', '', head, flags=re.S)
head = head.replace('</style></head>', CSS + '</style></head>', 1)
# 8) product / industry search (12/09): box at the top of the sidebar. Type part of a name ("pri" -> Primeform), Enter or click jumps to the section.
#    Matches the product name first, then the full heading (folder names like "Kids Build", "HR Build"). Name prefix ranks above contains.
SEARCH = ('<div class="srch"><input id="psq" type="search" placeholder="제품 또는 산업 검색 (예: pri, health)" autocomplete="off" aria-label="제품 또는 산업 검색">'
          '<div id="psr" class="psr" role="listbox"></div></div>')
JS = r"""<script>(function(){
var q=document.getElementById('psq'),box=document.getElementById('psr');if(!q)return;
var seen={},items=[];
document.querySelectorAll('nav a.pi').forEach(function(a){var h=a.getAttribute('href'),g=a.closest('details'),gn=g?g.querySelector('summary').firstChild.textContent.trim():'';
 if(seen[h]){if(gn&&seen[h].grps.indexOf(gn)<0)seen[h].grps.push(gn);return}
 var name=a.firstChild.textContent.trim(),t=document.getElementById(h.slice(1)),full=t?t.textContent.trim():name;
 seen[h]={h:h,name:name,full:full,grps:gn?[gn]:[]};items.push(seen[h]);});
items.forEach(function(it){it.grp=it.grps.join(' · ')});
var cur=[],sel=0;
function score(it,k){var n=it.name.toLowerCase(),f=it.full.toLowerCase(),w=n.split(/[\s&\/()-]+/);
 if(n.indexOf(k)===0)return 0;for(var i=0;i<w.length;i++)if(w[i].indexOf(k)===0)return 1;if(n.indexOf(k)>=0)return 2;
 if(f.split(/[\s&\/()·,-]+/).some(function(x){return x.indexOf(k)===0}))return 3;if(f.indexOf(k)>=0)return 4;
 if(it.grps.some(function(g){g=g.toLowerCase();return g.indexOf(k)===0||g.split(/[\s&\/,-]+/).some(function(x){return x.indexOf(k)===0})}))return 5;return 9;}
function esc(s){return s.replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function draw(){var k=q.value.trim().toLowerCase();if(!k){box.innerHTML='';box.style.display='none';cur=[];return}
 cur=items.map(function(it){return[score(it,k),it]}).filter(function(x){return x[0]<9}).sort(function(a,b){return a[0]-b[0]||a[1].name.localeCompare(b[1].name)}).map(function(x){return x[1]});
 sel=0;box.style.display='block';
 box.innerHTML=cur.length?cur.map(function(it,i){var n=esc(it.name),j=it.name.toLowerCase().indexOf(k);if(j>=0)n=esc(it.name.slice(0,j))+'<b>'+esc(it.name.slice(j,j+k.length))+'</b>'+esc(it.name.slice(j+k.length));
  return '<a href="'+it.h+'" class="'+(i===sel?'on':'')+'">'+n+'<span>'+esc(it.grp)+'</span></a>'}).join(''):'<div class="psn">결과 없음</div>';}
function go(it){if(!it)return;location.hash=it.h;q.value='';draw();q.blur()}
q.addEventListener('input',draw);
q.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!cur.length)return;e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:cur.length-1))%cur.length;
  box.querySelectorAll('a').forEach(function(a,i){a.className=i===sel?'on':'';if(i===sel)a.scrollIntoView({block:'nearest'})})}
 else if(e.key==='Enter'){e.preventDefault();go(cur[sel])}else if(e.key==='Escape'){q.value='';draw()}});
box.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();go(cur.filter(function(it){return it.h===a.getAttribute('href')})[0])});
document.addEventListener('keydown',function(e){if(e.key==='/'&&document.activeElement!==q&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();q.focus()}});
})();</script>"""
# 9) gallery modal (12/09): click a "화면 자료" thumbnail -> dark layer (70%) with the image, prev/next within that product, close.
#    Keys: left/right arrows, Esc. Clicking the dark area closes. Links keep href so the image still opens without JS.
SVG = lambda d: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">%s</svg>' % d
LB = ('<div id="lb" class="lb" role="dialog" aria-modal="true" aria-label="화면 자료 크게 보기" hidden>'
      '<button class="lb-b lb-x" type="button" aria-label="닫기">' + SVG('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>') + '</button>'
      '<button class="lb-b lb-p" type="button" aria-label="이전">' + SVG('<path d="m15 18-6-6 6-6"/>') + '</button>'
      '<figure class="lb-f"><img id="lbi" alt=""><figcaption><span id="lbc"></span><span id="lbn" class="lb-n"></span></figcaption></figure>'
      '<button class="lb-b lb-nx" type="button" aria-label="다음">' + SVG('<path d="m9 18 6-6-6-6"/>') + '</button></div>')
JS += r"""<script>(function(){
var lb=document.getElementById('lb');if(!lb)return;var img=document.getElementById('lbi'),cap=document.getElementById('lbc'),num=document.getElementById('lbn'),set=[],i=0;
function show(){var a=set[i];img.src=a.getAttribute('href');img.alt=a.querySelector('img').alt;cap.textContent=a.querySelector('span').textContent;num.textContent=(i+1)+' / '+set.length;
 lb.querySelector('.lb-p').style.visibility=lb.querySelector('.lb-nx').style.visibility=set.length>1?'visible':'hidden'}
function open(a){set=[].slice.call(a.closest('.gl-row').querySelectorAll('a.gl-i'));i=set.indexOf(a);show();lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lb-x').focus()}
function close(){lb.hidden=true;img.removeAttribute('src');document.body.style.overflow=''}
function step(d){i=(i+d+set.length)%set.length;show()}
document.addEventListener('click',function(e){var a=e.target.closest('a.gl-i');if(a){e.preventDefault();open(a)}});
lb.querySelector('.lb-x').onclick=close;lb.querySelector('.lb-p').onclick=function(){step(-1)};lb.querySelector('.lb-nx').onclick=function(){step(1)};
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-f'))close()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')step(-1);else if(e.key==='ArrowRight')step(1)});
})();</script>"""
body = re.sub(r'<div id="lb" class="lb".*?</div>(?=<script|</body>|$)', '', body, flags=re.S)
body = body.replace('</body>', LB + '</body>', 1) if '</body>' in body else body + LB
body = re.sub(r'<div class="srch">.*?</div></div>', '', body, flags=re.S)
body = re.sub(r'<script>\(function\(\)\{\nvar q=.*?</script>', '', body, flags=re.S)
body = body.replace('<div class="pn"><div class="pt">제품 한눈에 보기', SEARCH + '<div class="pn"><div class="pt">제품 한눈에 보기', 1)
body = body.replace('</body>', JS + '</body>', 1) if '</body>' in body else body + JS

# 10) chapter 1 table (12/15, merged with the test server / price table): product cell "Name (2-N)" -> name + link to the section,
#     industry/kind column gets two filters (industry incl. cross-listed pages, kind), price column one plan per line, server links open in a new tab
IND_ORDER = ['HR', 'Sales and Marketing', 'Security', 'Education', 'Health', 'Childcare', 'Real Estate', 'Sports', 'Across Industries']
_i = body.find('id="1-전체-한눈에-보기"')
if _i >= 0:
    _j = body.find('</table>', _i)
    _t = body[_i:_j]
    def _prod(m):
        name, sec = m.group(1), m.group(2)
        sid = re.search(r'<h3 id="(%s-[^"]*)"' % sec, body)
        link = '<a class="t1-sec" href="#%s">%s 정리 보기</a>' % (sid.group(1), sec) if sid else sec
        return '<td><span class="t1-name">%s</span>%s</td>' % (name, link)
    def _row(m):
        tr = m.group(0)
        c = re.findall(r'<td>(.*?)</td>', tr, re.S)
        if len(c) < 3: return tr
        tr = re.sub(r'<td>([^<]*?) \((2-\d+)\)</td>', _prod, tr, count=1)
        parts = [x.strip() for x in c[2].split(' · ')]
        ind, kind = parts[0], parts[1] if len(parts) > 1 else ''
        crm = kind.startswith('AI CRM')
        inds = ['AI CRM'] if crm else [ind]
        tr = tr.replace('<td>' + c[2] + '</td>', ('<td>%s<span class="t1-kind">%s%s</span></td>' % (ind, kind, ''.join('<br>' + q for q in parts[2:])) if kind or parts[2:] else '<td>%s</td>' % ind), 1)
        tr = re.sub(r'(<td>)([^<]*?)(</td></tr>)', lambda n: n.group(1) + n.group(2).replace(' · ', '<br>') + n.group(3), tr)
        return tr.replace('<tr>', '<tr data-ind="%s" data-kind="%s">' % ('|'.join(inds), kind), 1)
    _t = re.sub(r'<tr><td>\d+</td>.*?</tr>', _row, _t, flags=re.S)
    F_OPTS = IND_ORDER[:2] + ['AI CRM'] + IND_ORDER[2:]
    flt = ('<details class="t1-dd" id="t1-dd"><summary>필터: 전체</summary><div class="t1-pop">%s'
           '<button type="button" id="t1-clr">전체 보기</button></div></details>') % ''.join(
        '<label><input type="checkbox" value="%s"> %s</label>' % (x, x) for x in F_OPTS)
    _t = _t.replace('<th>산업 · 종류</th>', '<th>산업 · 종류' + flt + '</th>', 1)
    _t = _t.replace('<table>', '<p class="t1-hint">칸 머리 오른쪽 경계를 끌어서 너비 조절 · 경계를 더블클릭하면 원래 너비</p><div class="t1-wrap" id="t1-wrap"><table class="t1">', 1)
    _t = _t.replace('<a href="https://', '<a target="_blank" rel="noopener" href="https://')
    _t += '</table></div><p class="t1-n" id="t1-n"></p>'
    body = body[:_i] + _t + body[_j + len('</table>'):]
    if 't1-css' not in body:
        body = body.replace('</body>', '<style id="t1-css">.t1-wrap{overflow-x:auto;width:max(100%,calc(100vw - 352px))}table.t1{font-size:13px;table-layout:fixed;margin:0}table.t1 th{position:relative;word-break:keep-all;vertical-align:top}table.t1 td{overflow-wrap:anywhere}.t1-rs{position:absolute;top:0;right:-4px;width:8px;height:100%;cursor:col-resize;z-index:5}.t1-rs:hover,.t1-rs.on{background:linear-gradient(90deg,transparent 3px,#6366f1 3px,#6366f1 5px,transparent 5px)}.t1-hint{font-size:12px;color:var(--mut,#6b7280);margin:4px 0 6px}'
            '.t1-name{display:block;font-weight:600}.t1-sec{font-size:12px;white-space:nowrap}.t1-kind{display:block;font-size:12px;color:var(--mut,#6b7280);margin-top:2px}'
            '.t1-dd{position:relative;margin-top:6px;font-weight:400}.t1-dd summary{list-style:none;cursor:pointer;font-size:12px;padding:3px 8px;border:1px solid #d1d5db;border-radius:6px;background:#fff;max-width:150px;overflow:hidden;text-overflow:ellipsis}.t1-dd summary::-webkit-details-marker{display:none}.t1-dd summary::after{content:" \\25BE"}.t1-dd.on summary{border-color:#6366f1;color:#4338ca}'
            '.t1-pop{position:absolute;z-index:20;top:calc(100% + 4px);left:0;background:#fff;border:1px solid #d1d5db;border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.12);padding:6px;min-width:190px}.t1-pop label{display:flex;gap:6px;align-items:center;font-size:12px;padding:4px 6px;border-radius:4px;cursor:pointer}.t1-pop label:hover{background:#f3f4f6}.t1-pop button{margin-top:4px;width:100%;font:inherit;font-size:12px;padding:4px;border:1px solid #e5e7eb;border-radius:6px;background:#f9fafb;cursor:pointer}'
            '.t1-n{font-size:13px;color:var(--mut,#6b7280);margin-top:6px}</style>'
            '<script>(function(){var d=document.getElementById("t1-dd"),n=document.getElementById("t1-n");if(!d)return;var sm=d.querySelector("summary"),bx=[].slice.call(d.querySelectorAll("input"));'
            'var rows=[].slice.call(document.querySelectorAll("table.t1 tbody tr"));function go(){var v=bx.filter(function(x){return x.checked}).map(function(x){return x.value}),c=0;'
            'rows.forEach(function(r){var t=r.dataset.ind.split("|"),ok=!v.length||v.some(function(x){return t.indexOf(x)>=0});r.hidden=!ok;if(ok)c++});'
            'var lb=v;sm.textContent=v.length?(v.length>2?"필터: "+v.length+"개 선택":"필터: "+lb.join(", ")):"필터: 전체";sm.title=lb.join(", ");d.classList.toggle("on",v.length>0);'
            'n.textContent=v.length?(rows.length+"개 중 "+c+"개"):""}'
            'bx.forEach(function(x){x.onchange=go});document.getElementById("t1-clr").onclick=function(){bx.forEach(function(x){x.checked=false});go()};'
            'document.addEventListener("click",function(e){if(d.open&&!d.contains(e.target))d.open=false});go();'
            'var tb=document.querySelector("table.t1"),wr=document.getElementById("t1-wrap"),th=[].slice.call(tb.querySelectorAll("thead th")),R=[0,10,10,23,21,9,27],def=[];'
            'function tot(){tb.style.width=th.reduce(function(a,h){return a+parseFloat(h.style.width)},0)+"px"}'
            'function init(){var W=Math.max(wr.clientWidth,1000)-48;th.forEach(function(h,i){def[i]=i?Math.floor(W*(R[i]||10)/100):44;h.style.width=def[i]+"px"});tot()}init();'
            'th.forEach(function(h,i){var g=document.createElement("span");g.className="t1-rs";g.title="끌어서 너비 조절, 더블클릭으로 원래대로";h.appendChild(g);'
            'g.addEventListener("pointerdown",function(e){e.preventDefault();var x=e.clientX,w=h.getBoundingClientRect().width;g.classList.add("on");g.setPointerCapture(e.pointerId);'
            'function mv(ev){h.style.width=Math.max(48,w+ev.clientX-x)+"px";tot()}function up(){g.classList.remove("on");g.removeEventListener("pointermove",mv);g.removeEventListener("pointerup",up)}'
            'g.addEventListener("pointermove",mv);g.addEventListener("pointerup",up)});'
            'g.addEventListener("dblclick",function(){h.style.width=def[i]+"px";tot()});g.addEventListener("click",function(e){e.stopPropagation()})})})();</script></body>', 1)

# 11) EN / KO switch at the top right (12/16). The English page is built from this one by i18n/build_en.py.
import os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'i18n'))
from switch import add_switch
page = add_switch(head + body, 'ko')

open(p, 'w', encoding='utf-8').write(page)
print('post ok, sections', len(sec))
