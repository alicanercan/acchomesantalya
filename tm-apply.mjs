// Çeviri belleği (05.12.2026): çevrilmemiş dil sayfalarındaki İngilizce yedek metinleri data/tm/<dil>.json'daki
// insan-denetimli çevirilerle değiştirir. Birim: iç blok öğelerin (p, li, h1–h6, td, th, summary, figcaption, dt, dd, label, button, blockquote)
// ham iç HTML'i; linkler ve vurgular çeviride korunur. <title> ve meta açıklamalar da çevrilir.
import fs from 'node:fs';
import path from 'node:path';
const BLOCK = 'p|li|h1|h2|h3|h4|h5|h6|td|th|summary|figcaption|dt|dd|label|button|blockquote';
const OPEN = new RegExp(`<(${BLOCK})\\b[^>]*>`, 'g');
const HASBLOCK = new RegExp(`<(?:${BLOCK}|div|ul|ol|table|section|details|form|article|nav|aside|header|footer|figure)\\b`, 'i');
export function segments(h) {
  const out = []; const m0 = h.match(/<main[\s\S]*?<\/main>/); if (!m0) return out; const base = m0.index; const body = m0[0];
  OPEN.lastIndex = 0; let m;
  while ((m = OPEN.exec(body))) {
    const s = m.index + m[0].length; const e = body.indexOf(`</${m[1]}>`, s); if (e < 0) continue;
    const inner = body.slice(s, e);
    if (HASBLOCK.test(inner) || !/[A-Za-z]{2}/.test(inner.replace(/<[^>]+>/g, ''))) continue;
    out.push({ start: base + s, end: base + e, raw: inner });
  }
  return out;
}
export function applyTM(OUT, langs) {
  let n = 0, pages = 0;
  for (const lang of langs) {
    const f = new URL(`./data/tm/${lang}.json`, import.meta.url); if (!fs.existsSync(f)) continue;
    const TM = JSON.parse(fs.readFileSync(f, 'utf8')); const keys = Object.keys(TM).length; if (!keys) continue;
    const dir = path.join(OUT, lang);
    const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name === 'index.html' ? [path.join(d, e.name)] : []));
    if (!fs.existsSync(dir)) continue;
    for (const file of walk(dir)) {
      let h = fs.readFileSync(file, 'utf8'); let changed = 0;
      const segs = segments(h).reverse();
      for (const s of segs) { const t = TM[s.raw.trim()]; if (t) { const lead = s.raw.match(/^\s*/)[0], tail = s.raw.match(/\s*$/)[0]; h = h.slice(0, s.start) + lead + t + tail + h.slice(s.end); changed++; } }
      h = h.replace(/<title>([^<]*)<\/title>/, (a, x) => (TM['@title:' + x] ? (changed++, `<title>${TM['@title:' + x]}</title>`) : a));
      h = h.replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")([^"]*)(")/g, (a, p, x, q) => (TM['@desc:' + x] ? (changed++, p + TM['@desc:' + x] + q) : a));
      h = h.replace(/(<meta (?:property="og:title"|name="twitter:title") content=")([^"]*)(")/g, (a, p, x, q) => (TM['@title:' + x] ? (changed++, p + TM['@title:' + x] + q) : a));
      if (changed) { fs.writeFileSync(file, h); n += changed; pages++; }
    }
  }
  return { n, pages };
}
