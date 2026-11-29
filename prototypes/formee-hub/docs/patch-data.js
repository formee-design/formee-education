// Patch formee-hub data.js BUSINESSES from a JSON/JS patch file, archiving whatever gets replaced.
// usage: node patch-data.js <data.js> <patch.js>
// patch.js exports { date, reason, industries: { id: {fields} }, products: { slug: {fields} },
//   moveProduct: [{ slug, to, index }], archiveProduct: [slug], addProduct: [{ industry, index, product }], addIndustry: [{ index, industry }] }
// Replaced values go to `archived` (array of { date, reason, ...oldFields }) on the same object; removed products go to
// the industry's `archivedProducts`. Nothing in pages.js reads these fields, so they stay hidden but can be restored.
const fs = require('fs');
const [file, patchFile] = process.argv.slice(2);
const src = fs.readFileSync(file, 'utf8');
const startTok = 'const BUSINESSES = [';
const s = src.indexOf(startTok);
const e = src.indexOf('\n];\n', s);
if (s < 0 || e < 0) throw new Error('BUSINESSES array not found');
const arrText = src.slice(s + startTok.length - 1, e + 2);
const B = eval('(' + arrText + ')');
const P = require(require('path').resolve(patchFile));
const stamp = { date: P.date, reason: P.reason };
const archive = (obj, keys) => {
  const old = {};
  keys.forEach(k => { if (obj[k] !== undefined) old[k] = obj[k]; });
  if (Object.keys(old).length) (obj.archived = obj.archived || []).push({ ...stamp, ...old });
};
const findP = slug => { for (const b of B) { const i = b.products.findIndex(p => p.slug === slug); if (i >= 0) return [b, i]; } return [null, -1]; };
for (const [id, f] of Object.entries(P.industries || {})) {
  const b = B.find(x => x.id === id); if (!b) throw new Error('no industry ' + id);
  const keys = Object.keys(f).filter(k => JSON.stringify(b[k]) !== JSON.stringify(f[k]));
  archive(b, keys); keys.forEach(k => { if (f[k] === null) delete b[k]; else b[k] = f[k]; });
}
for (const [slug, f] of Object.entries(P.products || {})) {
  const [b, i] = findP(slug); if (!b) throw new Error('no product ' + slug);
  const p = b.products[i];
  const keys = Object.keys(f).filter(k => JSON.stringify(p[k]) !== JSON.stringify(f[k]));
  archive(p, keys); keys.forEach(k => { if (f[k] === null) delete p[k]; else p[k] = f[k]; });
}
for (const slug of P.archiveProduct || []) {
  const [b, i] = findP(slug); if (!b) continue;
  const [p] = b.products.splice(i, 1);
  (b.archivedProducts = b.archivedProducts || []).push({ ...stamp, product: p });
}
for (const { slug, to, index } of P.moveProduct || []) {
  const [b, i] = findP(slug); if (!b) throw new Error('no product ' + slug);
  const [p] = b.products.splice(i, 1);
  (p.archived = p.archived || []).push({ ...stamp, movedFrom: b.id });
  const t = B.find(x => x.id === to); t.products.splice(index ?? t.products.length, 0, p);
}
for (const { index, industry } of P.addIndustry || []) B.splice(index ?? B.length, 0, industry);
for (const { industry, index, product } of P.addProduct || []) {
  const b = B.find(x => x.id === industry); if (findP(product.slug)[0]) throw new Error('exists ' + product.slug);
  b.products.splice(index ?? b.products.length, 0, product);
}
for (const [slug, fn] of Object.entries(P.edit || {})) { const [b, i] = findP(slug); if (!b) throw new Error('no product ' + slug); fn(b.products[i], b); }
for (const fn of P.editAll || []) fn(B);
const out = src.slice(0, s + startTok.length - 1) + JSON.stringify(B, null, 2) + src.slice(e + 2);
fs.writeFileSync(file, out);
console.log('ok:', B.map(b => `${b.id}(${b.products.map(p => p.slug).join(',')})`).join(' '));
