"""Collect the Korean segments of all-products-summary.html that have no English yet (12/16, EN version).
Writes i18n/todo.json (ordered list of {id, ko}). With --batches N also writes i18n/batches/bNN.json for parallel translation.
Translations live in i18n/en.json ({ko: en}); build_en.py applies them. Usage: python3 -I i18n/extract.py [--batches 14]"""
import sys, os, re, json, hashlib
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from segments import pieces, norm, HANGUL
h = open(os.path.join(D, '..', 'all-products-summary.html'), encoding='utf-8').read()
body = h[h.index('<body'):]
done = json.load(open(os.path.join(D, 'en.json'), encoding='utf-8')) if os.path.exists(os.path.join(D, 'en.json')) else {}
segs = list(dict.fromkeys(norm(t) for k, t in pieces(body) if k == 'seg' and HANGUL.search(t)))
# attribute values (alt, title, placeholder, aria-label) are translated as plain segments too
for a in re.findall(r'\s(?:alt|title|placeholder|aria-label)="([^"]*)"', body):
    if HANGUL.search(a): segs.append(norm(a))
segs = list(dict.fromkeys(segs))
todo = [{'id': hashlib.md5(s.encode()).hexdigest()[:10], 'ko': s} for s in segs if s not in done]
json.dump(todo, open(os.path.join(D, 'todo.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('segments', len(segs), 'translated', len(segs) - len(todo), 'todo', len(todo), 'chars', sum(len(t['ko']) for t in todo))
if '--batches' in sys.argv:
    n = int(sys.argv[sys.argv.index('--batches') + 1]); os.makedirs(os.path.join(D, 'batches'), exist_ok=True)
    total = sum(len(t['ko']) for t in todo); cap = total / n; b, cur, k = [], 0, 1
    for t in todo:
        b.append(t); cur += len(t['ko'])
        if cur >= cap and k < n:
            json.dump(b, open(os.path.join(D, 'batches', 'b%02d.json' % k), 'w', encoding='utf-8'), ensure_ascii=False, indent=0); b, cur, k = [], 0, k + 1
    if b: json.dump(b, open(os.path.join(D, 'batches', 'b%02d.json' % k), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print('batches', k)
