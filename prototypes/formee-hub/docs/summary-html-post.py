"""Run after md2html (12/08): keeps the 12/05 HTML-only changes in all-products-summary.html.
1) product nav "제품 한눈에 보기" at the top of the left nav (summary-nav.html), 2) the 11/28 intro paragraph removed,
3) 대표님 -> Zubair. Usage: python3 summary-html-post.py all-products-summary.html"""
import sys, re, os
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
snip = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'summary-nav.html'), encoding='utf-8').read()
css = re.search(r'<style id="pn-css">.*?</style>', snip, re.S).group(0); nav = snip.split('<!--NAV-->\n', 1)[1]
if 'id="pn-css"' not in s:
    s = s.replace('</style>', '</style>\n' + css, 1)
if 'class="pn"' not in s:
    i = s.index('<a class="l1"'); i = s.index('</a>', i) + 4
    s = s[:i] + nav + s[i:]
s = re.sub(r'<p>대표님 폴더 <code>03\. UI UX/Others/</code>의 제품 폴더 12개를.*?</p>\n?', '', s, count=1, flags=re.S)
for a, b in [('대표님과', 'Zubair와'), ('대표님이', 'Zubair가'), ('대표님은', 'Zubair는'), ('대표님을', 'Zubair를'), ('대표님께', 'Zubair에게'), ('대표님의', 'Zubair의'), ('대표님', 'Zubair')]:
    s = s.replace(a, b)
open(p, 'w', encoding='utf-8').write(s)
missing = [h for h in re.findall(r'class="pi" href="#([^"]+)"', s) if f'id="{h}"' not in s]
print('ok', 'missing anchors:', missing)
