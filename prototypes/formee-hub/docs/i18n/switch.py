"""EN / KO segment switch at the top right of the summary page (12/16).
Both pages carry the same ids, so the link keeps the reader's place (#hash). Used by html_post.py (ko) and build_en.py (en).
Idempotent: an existing switch is replaced."""
import re

CSS = ('.lang-sw{position:fixed;top:16px;right:24px;z-index:60;display:flex;padding:3px;border-radius:10px;'
       'background:var(--soft);border:1px solid var(--line);box-shadow:0 2px 8px rgba(0,0,0,.06)}'
       '.lang-sw a{min-width:40px;padding:5px 10px;border-radius:7px;font-size:12px;font-weight:600;line-height:1.2;'
       'text-align:center;color:var(--mute);text-decoration:none;letter-spacing:.02em}'
       '.lang-sw a:hover{color:var(--fg)}'
       '.lang-sw a[aria-current="true"]{background:var(--bg);color:var(--fg);box-shadow:0 1px 3px rgba(0,0,0,.12)}'
       # anchor jumps land below the switch so it never covers a heading's date chip
       'main h2[id],main h3[id],main h4[id]{scroll-margin-top:64px}')
FILES = {'en': 'all-products-summary.en.html', 'ko': 'all-products-summary.html'}

def add_switch(page, lang):
    page = re.sub(r'<style id="lang-sw-css">.*?</style>', '', page, flags=re.S)
    page = re.sub(r'<div class="lang-sw".*?</div><script id="lang-sw-js">.*?</script>', '', page, flags=re.S)
    page = page.replace('</head>', '<style id="lang-sw-css">%s</style></head>' % CSS, 1)
    links = ''.join('<a href="%s" hreflang="%s" lang="%s"%s>%s</a>' % (
        FILES[k], k, k, ' aria-current="true"' if k == lang else '', k.upper()) for k in ('en', 'ko'))
    # keep the reader's place: the other page opens at the heading currently at the top of the screen (same ids on both pages)
    js = ('document.querySelectorAll(".lang-sw a").forEach(function(a){a.addEventListener("click",function(e){'
          'if(a.getAttribute("aria-current")){e.preventDefault();return}'
          'var id="";document.querySelectorAll("main h2[id],main h3[id],main h4[id]").forEach(function(h){if(h.getBoundingClientRect().top<120)id=h.id});'
          'a.href=a.getAttribute("href").split("#")[0]+(id?"#"+encodeURIComponent(id):location.hash)})})')
    sw = '<div class="lang-sw" role="group" aria-label="Language">%s</div><script id="lang-sw-js">%s</script>' % (links, js)
    return page.replace('<body>', '<body>' + sw, 1)
