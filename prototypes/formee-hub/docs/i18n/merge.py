"""Merge translated batches (out/bNN.json, {id: en}) into en.json ({ko: en}). Only entries whose tags match the Korean go in.
Usage: python3 -I i18n/merge.py"""
import os, re, json, glob
D = os.path.dirname(os.path.abspath(__file__))
T = re.compile(r'<[^>]+>'); H = re.compile(r'[가-힣]')
p = os.path.join(D, 'en.json'); en = json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {}
added = skipped = 0
for f in sorted(glob.glob(os.path.join(D, 'out', 'b*.json'))):
    b = os.path.join(D, 'batches', os.path.basename(f))
    if not os.path.exists(b): continue
    src = {x['id']: x['ko'] for x in json.load(open(b, encoding='utf-8'))}
    for i, v in json.load(open(f, encoding='utf-8')).items():
        ko = src.get(i)
        if ko is None or T.findall(ko) != T.findall(v) or H.search(T.sub('', re.sub(r'<code>.*?</code>', '', v))):
            skipped += 1; print('skip', os.path.basename(f), i); continue
        v = re.sub(r'(\d+-\d+) View summary', r'\1 summary', v)
        if en.get(ko) != v: en[ko] = v; added += 1
json.dump(en, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('en.json', len(en), 'added/changed', added, 'skipped', skipped)
