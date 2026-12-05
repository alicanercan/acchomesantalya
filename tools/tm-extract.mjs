// Kullanım: node tools/tm-extract.mjs <dil> <fallback-listesi> [blog|nonblog|all]  → çevrilecek parçalar (JSON) stdout
import fs from 'node:fs'; import path from 'node:path';
import { segments } from '../tm-apply.mjs';
const [lang, list, mode = 'all'] = process.argv.slice(2);
const TMF = `data/tm/${lang}.json`; const TM = fs.existsSync(TMF) ? JSON.parse(fs.readFileSync(TMF, 'utf8')) : {};
const urls = fs.readFileSync(list, 'utf8').split('\n').filter((u) => u.startsWith(`/${lang}/`)).filter((u) => mode === 'all' || (mode === 'blog') === u.includes('/blog/'));
const out = {}; const order = []; const VALS = new Set(Object.values(TM));
for (const u of urls) {
  const h = fs.readFileSync(path.join('dist', u, 'index.html'), 'utf8');
  const t = (h.match(/<title>([^<]*)<\/title>/) || [])[1]; const d = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  const skip = (k) => /<svg/.test(k) || (/^“/.test(k) && k.length > 150) || (lang === 'de' && (k.replace(/<[^>]+>/g, '').match(/\b(und|der|die|das|für|mit|Sie|ist|nicht|Ihre?|wir|auf|zum|zur|nach|Kaufen|Verkaufen)\b/g) || []).length >= 1 && !/\b(the|and|of|in|for|with|you)\b/.test(k.replace(/<[^>]+>/g, ''))) || (lang === 'fa' && /[\u0600-\u06FF]/.test(k)) || (lang === 'ar' && /[\u0600-\u06FF]/.test(k)) || /^[\d\s.,:%+–—\-→·]+$/.test(k.replace(/<[^>]+>/g, ''));
  const add = (k) => { if (k && !TM[k] && !VALS.has(k) && !VALS.has(k.replace(/^@(title|desc):/, '')) && !(k in out) && !skip(k)) { out[k] = ''; order.push([u, k]); } };
  add(t && '@title:' + t); add(d && '@desc:' + d);
  for (const s of segments(h)) add(s.raw.trim());
}
console.error(urls.length, 'sayfa,', Object.keys(out).length, 'yeni parça,', Object.keys(out).reduce((a, k) => a + k.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length, 0), 'kelime');
process.stdout.write(JSON.stringify(Object.fromEntries(order.map(([, k]) => [k, ''])), null, 0));
