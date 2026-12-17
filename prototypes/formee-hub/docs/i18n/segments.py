"""Split the KO summary HTML into translatable segments (12/16, EN version).
A segment = a run of text plus inline tags (a, strong, em, code, b, i, br, span, small, s, sup, sub, mark) between block tags.
Only segments with Hangul are translated. Attributes (alt, title, placeholder, aria-label, data-*) and script strings are handled separately.
Shared by extract.py and build_en.py so both cut the page the same way."""
import re
HANGUL = re.compile(r'[가-힣ㄱ-ㅎㅏ-ㅣ]')
INLINE = {'a', 'strong', 'em', 'code', 'b', 'i', 'br', 'span', 'small', 's', 'sup', 'sub', 'mark', 'u', 'kbd', 'wbr'}
TOK = re.compile(r'(<!--.*?-->|<script\b.*?</script>|<style\b.*?</style>|<[^>]+>)', re.S)
TAGNAME = re.compile(r'</?\s*([a-zA-Z0-9]+)')

def pieces(html):
    """Yield ('seg', text) for inline runs, ('raw', text) for everything else, in order."""
    run = []
    _open_nav = [False]
    def flush():
        if run:
            s = ''.join(run); run.clear()
            # keep leading/trailing whitespace outside the segment
            m = re.match(r'^(\s*)(.*?)(\s*)$', s, re.S)
            if m.group(1): yield ('raw', m.group(1))
            if m.group(2): yield ('seg', m.group(2))
            if m.group(3): yield ('raw', m.group(3))
    for part in TOK.split(html):
        if not part: continue
        if part.startswith('<') and not part.startswith('<!--'):
            if part.startswith('<script') or part.startswith('<style'):
                yield from flush(); yield ('raw', part); continue
            m = TAGNAME.match(part)
            # nav and list links (class l1/l2/l3/pi) are their own items, not one long run
            navlink = m and m.group(1).lower() == 'a' and re.search(r'class="(l\d|pi)\b', part)
            if navlink or (run and part == '</a>' and _open_nav[0]):
                _open_nav[0] = bool(navlink)
                yield from flush(); yield ('raw', part); continue
            if m and m.group(1).lower() in INLINE:
                run.append(part); continue
            yield from flush(); yield ('raw', part); continue
        if part.startswith('<!--'):
            yield from flush(); yield ('raw', part); continue
        run.append(part)
    yield from flush()

def norm(s):
    return re.sub(r'\s+', ' ', s).strip()
