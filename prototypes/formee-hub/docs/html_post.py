"""Post-process all-products-summary.html after md2html.py (HTML-only changes, md stays as is).
1) drop the 11/28 intro paragraph  2) 대표님 -> Zubair in the body (with particle fixes)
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

# 3) nav panel
ids = re.findall(r'<h3 id="(2-(\d+)-[^"]*)"', body)
sec = {n: sid for sid, n in ids}
OVERVIEW = '1-전체-한눈에-보기'
NEW = set(range(17, 34))
# (label, section number or None) · 'x' = shown here as a cross-listed AI CRM edition
GROUPS = [
    ('HR', [('HR Module', 12), ('Crew OS', 13)]),
    ('Sales and Marketing', [('BlueGen', 4), ('Pulse', 16), ('Reception 24/7', 27), ('SoloPilot', 28), ('Picker', 26),
        ('#AI CRM 에디션', None),
        ('BuildPulse', 17), ('CarePulse', 18), ('EduPulse CRM', 19), ('EstatePulse', 20),
        ('HospitalityPulse', 21), ('RetailPulse', 22), ('KinderPulse CRM', 23),
        ('Logistics CRM', 29), ('Kinetic Recreation Cloud', 30), ('MarketPulse', 31),
        ('Well-being &amp; Fitness CRM', 32), ('Defence CRM', 33)]),
    ('Security', [('BigBrother', 1), ('Watchdog', 2), ('Aegis', 3), ('Iceman', 25), ('Defence CRM', '33x')]),
    ('Education', [('Learning Management System', 7), ('Student Management System', 8), ('Lumina for Kids', 6),
        ('Course Design', 14), ('Marking &amp; Grading Tool', 15), ('EduPulse CRM', '19x')]),
    ('Health', [('AI Human Rights Stack', None), ('ClinicOS', 24), ('CarePulse', '18x')]),
    ('Childcare', [('Childcare Humanoid Robotics', 5), ('KinderPulse CRM', '23x')]),
    ('Real Estate', [('Plotara', 11), ('EstatePulse', '20x')]),
    ('Sports', [('Primeform', 9), ('Sportsman', 10), ('Kinetic Recreation Cloud', '30x'), ('Well-being &amp; Fitness CRM', '32x')]),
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
out.append('<div class="ps">12/08: 새 산업 없이 8개 산업 유지. AI CRM 에디션 12개는 Sales and Marketing 소속. "AI CRM" 표시는 업종 페이지에도 보여줄 에디션(Sports, Security는 교차 노출 검토)</div>')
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
LAYOUT = {'2-%d' % i for i in range(1, 34)}   # batches 1~5 (2-1~2-33)
GORDER = [('understand', '제품 이해'), ('price', '가격'), ('facts', '사실 확인'), ('extra', '추가 메모'), ('site', '사이트 반영'), ('decide', '결정 필요')]
GROUPS7 = [
    ('understand', '제품 이해', ['무엇인지', '누구를 위한 것인지', '핵심 특징', '주요 기능']),
    ('price', '가격', ['가격 한눈에 보기', '소구점 · 숫자 · 가격']),
    ('facts', '사실 확인', ['코드 실제 상태', '디자인 시각 자료', '규정/컴플라이언스 주장', '근거 없거나 문서끼리 안 맞는 부분', '업종', '겹침', '이름', '브랜딩']),
    ('site', '사이트 반영', ['사이트 배치안']),
    ('decide', '결정 필요', ['CEO에게 확인할 것']),
]
HALF_KEYS = ('누구를 위한', '핵심 특징', '규정', '업종', '겹침', '중복', '이름', '브랜딩', '차이')
def _group(t, multi_risk=False):
    if t.startswith('12/0'): return 'pre'
    if t == '가장 큰 리스크': return 'decide' if multi_risk else 'risk'
    if any(k in t for k in ('무엇인지', '누구를', '핵심 특징', '주요 기능')): return 'understand'
    if '가격' in t or '소구점' in t: return 'price'
    if '사이트 배치안' in t: return 'site'
    if 'CEO' in t: return 'decide'
    if any(k in t for k in ('코드 실제', '디자인 시각', '규정', '근거 없거나', '업종', '겹침', '중복', '차이', '이름', '브랜딩')): return 'facts'
    return 'extra'
FOLD = 1800   # longer cards start folded, with the first point as a preview
_txt = lambda x: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', x)).strip()

# "화면" chip (12/09): can you see something? Taken only from each section's own text ("디자인 시각 자료", code state).
# kind: live / shot (captures of the built screens) / both (screen code + mockups) / code (screen code, no images) / mock / none / unk
SCREEN = {
    '2-1': ('shot', '대시보드 React 코드 + 스크린샷 13장(존재만 확인)'),
    '2-2': ('code', '바닐라 JS 대시보드(frontend/index.html)'),
    '2-3': ('code', 'Next.js 관제 콘솔(console/, TS 약 2,400줄)'),
    '2-4': ('code', 'CLI + 읽기 전용 웹 대시보드(표준 라이브러리 http.server)'),
    '2-5': ('code', 'v0.4 교실 표시 화면(웹 브라우저용 카드)'),
    '2-6': ('shot', 'React + TS PWA, 스크린샷(phase5-ask-lumi.png 등)'),
    '2-7': ('code', 'Next.js 스태프 /lms 화면, Part 6 학생 포털'),
    '2-8': ('code', 'Next.js 포털 2개(교직원/학생), 목록·필터 위주로 얇음'),
    '2-9': ('code', 'Next.js 15 웹 + Expo 모바일 앱 shell'),
    '2-10': ('unk', 'README에 개발용 대시보드("Run simulated session") 언급만. 화면 코드 확인 안 됨'),
    '2-11': ('both', 'Next.js 14 웹(데모 데이터) + 홈 목업'),
    '2-12': ('code', 'Next.js 포털 + 우리 팀 FME_HR-Tool 디자인(Figma, HTML 프로토타입)'),
    '2-13': ('mock', '제안서 UI 목업 25개, 코드에는 화면 없음(읽기 전용 JSON, CLI)'),
    '2-14': ('code', '단일 HTML React 프로토타입(브라우저에서 바로 열림)'),
    '2-15': ('code', 'LMS 안 채점 큐·학생 성적 화면(Next.js)'),
    '2-16': ('live', '실제 운영 중인 서비스 화면(ai.formeeholdings.com)'),
    '2-17': ('both', '목업 PNG 8장 + React 웹 앱(B5.1)'),
    '2-18': ('shot', '실제 웹 앱 화면 캡처 13장 + 목업 6화면 × 4벌'),
    '2-19': ('shot', '앱 스크린샷 8장 + React 화면 코드'),
    '2-20': ('both', 'v2 목업 8화면(HTML·PNG) + 웹·모바일 코드'),
    '2-21': ('shot', '실제 웹 앱 화면 캡처 56장(v1.4.0)'),
    '2-22': ('both', '2.0 목업 PNG 5장 + 웹 화면 코드(HTML·JS)'),
    '2-23': ('both', '목업 7장 + 어린이집 CarePulse 웹 화면 10개(HTML)'),
    '2-24': ('none', 'UI 없음(FastAPI 문서와 터미널 시뮬레이터), 로고 시안만'),
    '2-25': ('code', 'Next.js 관제 콘솔(console/, 10화면)'),
    '2-26': ('code', 'Next.js 웹 8화면 + Expo 모바일 8화면'),
    '2-27': ('both', '바닐라 JS 웹 앱 + Concept 와이어프레임 5장'),
    '2-28': ('none', '웹 화면 없음(Slack 승인 카드, Remotion 영상 템플릿 코드)'),
    '2-29': ('code', '웹 앱 HTML·JS(직원·포털·기사 앱), 캡처 없음'),
    '2-30': ('both', '목업 PNG 21장 + Jinja2 화면 템플릿 19개'),
    '2-31': ('both', '목업 PNG 10장 + 작은 웹 클라이언트(약 415줄)'),
    '2-32': ('shot', '만든 화면 캡처(Concept v2 안 28장, 매뉴얼 안 46장) + 화면 템플릿 44개'),
    '2-33': ('shot', '실제 UI 캡처 영어 37 + 말레이어 36장 + React UI'),
}
# "화면 자료" strip (12/09): about 5 representative screens per product for look & feel, logos where there is no screen.
# Files are resized copies in docs/img/<2-N>/ (originals stay in the CEO folder, read only). (file, caption)
GALLERY = {
    '2-12': ('HR_Module_Concept_Document_v1.docx 그림 (Yejin의 FME_HR-Tool HTML 프로토타입 화면, 샘플 데이터)', [
        ('1.jpg', 'Jobs Management · Overview (그림 2)'),
        ('2.jpg', '공고 지원자 목록: AI 매치, 단계, 리스크 (그림 4)'),
        ('3.jpg', '지원자 상세: 스크리닝 답변, AI Match Analysis (그림 5)'),
        ('4.jpg', 'Staff List (그림 7)'),
        ('5.jpg', 'Approvals · Requests (그림 12)'),
    ]),
}

SCREEN_LABEL = {'live': '실제 서비스 화면', 'shot': '화면 캡처 있음', 'both': '화면 코드 + 목업', 'code': '화면 코드 있음',
                'mock': '목업만', 'none': '볼 수 있는 화면 없음', 'unk': '화면 확인 안 됨'}

def _row1(name):
    key = lambda x: _txt(x).split(' (')[0].split(' · ')[0].strip()
    for tr in re.findall(r'<tr><td>\d+</td>.*?</tr>', body, re.S):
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
    if monthly: chips.append('<span class="ch">사이트 %s%s</span>' % (' · '.join(monthly), ' …' if len(re.findall(r'<tr>', pr)) > 4 else ''))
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
                                          % (num, f, num, f, c.replace('"', "'"), c) for f, c in shots)))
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
        out.append('<section class="pg" id="%s-%s"><div class="pg-t">%s</div><div class="pg-grid">%s</div></section>' % (num, gid, gname, ''.join(_card(t, blocks[t]) for t in ts)))
    navh = '<div class="pgnav">%s%s</div>' % (''.join(nav), '<a href="#%s-files">읽은 파일</a>' % num if rf else '')
    files = ('<section class="pg" id="%s-files">%s</section>' % (num, rf.group(0))) if rf else ''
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
       'nav .ps{position:relative;margin:10px 0 6px}'
       '.lb{position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;gap:16px;padding:24px}'
       '.lb[hidden]{display:none}'
       '.lb-f{margin:0;flex:1;min-width:0;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}'
       '.lb-f img{max-width:100%;max-height:calc(100% - 40px);object-fit:contain;border-radius:8px;background:#fff;box-shadow:0 10px 40px rgba(0,0,0,.4)}'
       '.lb-f figcaption{display:flex;gap:12px;align-items:baseline;color:#fff;font-size:14px}.lb-n{font-size:12px;opacity:.7}'
       '.lb-b{flex:none;width:44px;height:44px;border-radius:999px;border:0;background:rgba(255,255,255,.14);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}'
       '.lb-b:hover{background:rgba(255,255,255,.28)}.lb-x{position:absolute;top:18px;right:18px}'
       'nav .ps input{width:100%;box-sizing:border-box;font:inherit;font-size:13px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--fg)}'
       'nav .ps input:focus{outline:none;border-color:var(--accent)}'
       'nav .psr{display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);z-index:5;max-height:320px;overflow:auto;background:var(--bg);border:1px solid var(--line);border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.08);padding:4px}'
       'nav .psr a{display:flex;justify-content:space-between;gap:8px;padding:7px 8px;border-radius:6px;font-size:13px;color:var(--fg);text-decoration:none}'
       'nav .psr a span{font-size:11px;color:var(--mute);white-space:nowrap}nav .psr a b{color:var(--accent)}'
       'nav .psr a.on,nav .psr a:hover{background:var(--soft)}nav .psn{padding:8px;font-size:12px;color:var(--mute)}'
       'nav .xl{display:inline-block;margin-left:6px;font-size:10px;font-weight:600;line-height:1;padding:2px 4px;border-radius:4px;border:1px solid var(--line);color:var(--mute);vertical-align:1px}')
head = re.sub(r'h1 \.upd\{.*?(?=</style></head>)', '', head, flags=re.S)
head = re.sub(r'nav \.il2\{.*?(?=</style></head>)', '', head, flags=re.S)
head = head.replace('</style></head>', CSS + '</style></head>', 1)
# 8) product / industry search (12/09): box at the top of the sidebar. Type part of a name ("pri" -> Primeform), Enter or click jumps to the section.
#    Matches the product name first, then the full heading (folder names like "Kids Build", "HR Build"). Name prefix ranks above contains.
SEARCH = ('<div class="ps"><input id="psq" type="search" placeholder="제품 또는 산업 검색 (예: pri, health)" autocomplete="off" aria-label="제품 또는 산업 검색">'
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
body = re.sub(r'<div class="ps">.*?</div></div>', '', body, flags=re.S)
body = re.sub(r'<script>\(function\(\)\{\nvar q=.*?</script>', '', body, flags=re.S)
body = body.replace('<div class="pn"><div class="pt">제품 한눈에 보기', SEARCH + '<div class="pn"><div class="pt">제품 한눈에 보기', 1)
body = body.replace('</body>', JS + '</body>', 1) if '</body>' in body else body + JS

open(p, 'w', encoding='utf-8').write(head + body)
print('post ok, sections', len(sec))
