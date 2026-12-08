"""Rebuild docs/all-products-summary.html from the .md, keeping the existing page head/style.
Usage: python3 md2html.py <md> <html>"""
import re, sys, html

md_path, html_path = sys.argv[1], sys.argv[2]
old = open(html_path, encoding='utf-8').read()
head = old[:old.index('</style></head>') + len('</style></head>')]
lines = open(md_path, encoding='utf-8').read().split('\n')

def slug(t):
    t = t.lower()
    t = re.sub(r'[`*()\[\],.:/·]', ' ', t)
    t = re.sub(r'[^\w\s-]', '', t)
    return re.sub(r'\s+', '-', t.strip())

def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    t = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', t)
    t = re.sub(r'(?<![\w*])\*([^*\n]+)\*(?![\w*])', r'<em>\1</em>', t)
    t = re.sub(r'\[([^\]]+)\]\((https?://[^)\s]+)\)', r'<a href="\2">\1</a>', t)
    t = re.sub(r'(?<!href=")(https?://[^\s<)]+)', r'<a href="\1">\1</a>', t)
    return t

out, nav = [], []
i = 0
def flush_list(stack):
    while stack:
        out.append('</li></%s>' % stack.pop()[1])

list_stack = []  # (indent, tag)
para = []
def flush_para():
    global para
    if para:
        out.append('<p>%s</p>' % inline(' '.join(para)))
        para = []

while i < len(lines):
    ln = lines[i]
    m = re.match(r'^(#{1,6})\s+(.*)$', ln)
    if m:
        flush_para(); flush_list(list_stack)
        lvl, txt = len(m.group(1)), m.group(2).strip()
        sid = slug(txt)
        out.append('<h%d id="%s">%s</h%d>' % (lvl, sid, inline(txt), lvl))
        if lvl <= 3:
            nav.append('<a class="l%d" href="#%s">%s</a>' % (lvl, sid, html.escape(txt)))
        i += 1; continue
    if ln.startswith('```'):
        flush_para(); flush_list(list_stack)
        j = i + 1; buf = []
        while j < len(lines) and not lines[j].startswith('```'):
            buf.append(lines[j]); j += 1
        out.append('<pre><code>%s</code></pre>' % html.escape('\n'.join(buf)))
        i = j + 1; continue
    if ln.strip().startswith('|') and i + 1 < len(lines) and re.match(r'^\s*\|[\s:|-]+\|\s*$', lines[i + 1]):
        flush_para(); flush_list(list_stack)
        cells = lambda r: [c.strip() for c in r.strip().strip('|').split('|')]
        hdr = cells(ln); rows = []
        j = i + 2
        while j < len(lines) and lines[j].strip().startswith('|'):
            rows.append(cells(lines[j])); j += 1
        out.append('<table><thead><tr>%s</tr></thead><tbody>%s</tbody></table>' % (
            ''.join('<th>%s</th>' % inline(c) for c in hdr),
            ''.join('<tr>%s</tr>' % ''.join('<td>%s</td>' % inline(c) for c in r) for r in rows)))
        i = j; continue
    m = re.match(r'^(\s*)([-*]|\d+\.)\s+(.*)$', ln)
    if m:
        flush_para()
        ind = len(m.group(1).replace('\t', '  ')); tag = 'ol' if m.group(2)[0].isdigit() else 'ul'
        if not list_stack or ind > list_stack[-1][0]:
            out.append('<%s><li>' % tag); list_stack.append((ind, tag))
        else:
            while list_stack and ind < list_stack[-1][0]:
                out.append('</li></%s>' % list_stack.pop()[1])
            out.append('</li><li>')
        out.append(inline(m.group(3)))
        i += 1; continue
    if not ln.strip():
        flush_para()
        # a blank line ends a list only if the next non-blank line is not a list item
        k = i + 1
        while k < len(lines) and not lines[k].strip(): k += 1
        if k >= len(lines) or not re.match(r'^\s*([-*]|\d+\.)\s+', lines[k]):
            flush_list(list_stack)
        i += 1; continue
    if list_stack and ln.startswith('  '):
        out.append(' ' + inline(ln.strip())); i += 1; continue
    flush_list(list_stack)
    para.append(ln.strip()); i += 1
flush_para(); flush_list(list_stack)

page = head + '<body><nav>%s</nav><main>%s</main></body></html>' % (''.join(nav), '\n'.join(out))
open(html_path, 'w', encoding='utf-8').write(page)
print('ok', len(page), 'nav', len(nav))
