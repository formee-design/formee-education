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
out = ['<div class="pn"><div class="pt">제품 한눈에 보기</div>']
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
       'nav .il2{font-size:11px;font-weight:600;color:var(--mute);padding:8px 8px 2px 8px;margin-left:8px;border-left:2px solid var(--line)}'
       'nav .xc{color:var(--mute)}'
       'nav .xl{display:inline-block;margin-left:6px;font-size:10px;font-weight:600;line-height:1;padding:2px 4px;border-radius:4px;border:1px solid var(--line);color:var(--mute);vertical-align:1px}')
head = re.sub(r'h1 \.upd\{.*?(?=</style></head>)', '', head, flags=re.S)
head = re.sub(r'nav \.il2\{.*?(?=</style></head>)', '', head, flags=re.S)
head = head.replace('</style></head>', CSS + '</style></head>', 1)
open(p, 'w', encoding='utf-8').write(head + body)
print('post ok, sections', len(sec))
