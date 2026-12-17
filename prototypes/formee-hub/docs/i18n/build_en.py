"""Build all-products-summary.en.html from the KO page + i18n/en.json (12/16).
Also: lang="en", English UI strings in the head CSS and scripts, the EN / KO switch, and a report of anything left in Korean.
Usage: python3 -I i18n/build_en.py            (writes the EN page; exits 1 if Korean is left)
       python3 -I i18n/build_en.py --check    (only validates en.json: tags must match the Korean segment)"""
import sys, os, re, json
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from segments import pieces, norm, HANGUL

TAGS = re.compile(r'<[^>]+>')
def tags_ok(ko, en):
    return TAGS.findall(ko) == TAGS.findall(en)

EN = json.load(open(os.path.join(D, 'en.json'), encoding='utf-8'))
bad = [k for k, v in EN.items() if not tags_ok(k, v)]
left = [k for k, v in EN.items() if HANGUL.search(TAGS.sub('', re.sub(r'<code>.*?</code>', '', v)))]   # Korean inside tags (ids, titles) is fine here; titles get their own pass
if bad or left:
    for k in bad[:20]: print('TAGS DIFFER:', k[:120])
    for k in left[:20]: print('KOREAN LEFT:', EN[k][:120])
    print('en.json: %d tag mismatches, %d with Korean left' % (len(bad), len(left)))
if '--check' in sys.argv:
    sys.exit(1 if bad or left else 0)

src = os.path.join(D, '..', 'all-products-summary.html')
h = open(src, encoding='utf-8').read()
i = h.index('<body'); head, body = h[:i], h[i:]

# body: segments, then attribute values
out, missing = [], []
for kind, t in pieces(body):
    if kind == 'seg' and HANGUL.search(t):
        k = norm(t)
        if k in EN: out.append(EN[k]); continue
        missing.append(k)
    out.append(t)
body = ''.join(out)
def attr(m):
    v = m.group(2)
    if not HANGUL.search(v): return m.group(0)
    k = norm(v)
    if k in EN: return '%s="%s"' % (m.group(1), EN[k])
    missing.append(k); return m.group(0)
body = re.sub(r'(\s(?:alt|title|placeholder|aria-label))="([^"]*)"', attr, body)

# fixed UI strings (scripts, CSS content, page title)
UI = [
    ('<html lang="ko">', '<html lang="en">'),
    ('<title>Formee hub 전체 제품 정리</title>', '<title>Formee hub: all products summary</title>'),
    ('content:" 펼치기"', 'content:" Expand"'), ('content:" 접기"', 'content:" Collapse"'),
    ('">결과 없음</div>', '">No results</div>'),
    ('"필터: 전체"', '"Filter: All"'), ('"필터: "', '"Filter: "'), ('"개 선택"', '" selected"'),
    ('(rows.length+"개 중 "+c+"개")', '(c+" of "+rows.length)'), ('"끌어서 너비 조절, 더블클릭으로 원래대로"', '"Drag to resize, double-click to reset"'),
]
page = head + body
for a, b in UI:
    page = page.replace(a, b)

# EN / KO switch (the KO page gets the same one from html_post.py)
from switch import add_switch
page = add_switch(page, 'en')

dst = os.path.join(D, '..', 'all-products-summary.en.html')
open(dst, 'w', encoding='utf-8').write(page)

# report what is still Korean outside <code> and <style>
vis = re.sub(r'<style\b.*?</style>|<code>.*?</code>', '', page, flags=re.S)
vis = re.sub(r'\s(?:href|id|value|data-[\w-]+)="[^"]*"', '', vis)   # ids, anchors and filter values stay as in the KO page
rest = sorted(set(m.strip() for m in re.findall(r'[^<>"]*[가-힣][^<>"]*', vis)))
print('written', dst, len(page), 'bytes; missing segments', len(set(missing)), '; Korean left', len(rest))
for r in rest[:30]: print('  KO:', r[:120])
json.dump(sorted(set(missing)), open(os.path.join(D, 'missing.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
sys.exit(1 if rest or bad else 0)
