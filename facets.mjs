// Mahalle × tip ilan sayfaları (08.12.2026, Caner: Lara bandında güçlü olmak şart; Grand Emlak'ın mahalle-tip sayfalarına karşılık).
// "Fener satılık daire", "Güzeloba kiralık daire", "Lara satılık villa" gibi. Yalnız ≥3 aktif ilanı olan bileşim üretilir (ince sayfa yok).
// Metindeki tüm rakamlar o anki portföyden hesaplanır; fiyat tahmini, getiri vaadi yok.
export const LARA_MAH = ['Yeşilbahçe', 'Fener', 'Şirinyalı', 'Güzeloba', 'Çağlayan', 'Barınaklar', 'Güzeloluk', 'Demircikara', 'Karpuzkaldıran', 'Kundu'];
export const FC_KIND = {
  'satilik-daire': { kat: 'satilik', g: 'daire', tr: 'Satılık Daire', en: 'Apartments for Sale', ru: 'Квартиры на продажу', enS: 'apartments-for-sale', ruS: 'kvartiry-na-prodazhu' },
  'kiralik-daire': { kat: 'kiralik', g: 'daire', tr: 'Kiralık Daire', en: 'Apartments for Rent', ru: 'Аренда квартир', enS: 'apartments-for-rent', ruS: 'arenda-kvartir' },
  'satilik-villa': { kat: 'satilik', g: 'villa', tr: 'Satılık Villa', en: 'Villas for Sale', ru: 'Виллы на продажу', enS: 'villas-for-sale', ruS: 'villy-na-prodazhu' },
  'kiralik-villa': { kat: 'kiralik', g: 'villa', tr: 'Kiralık Villa', en: 'Villas for Rent', ru: 'Аренда вилл', enS: 'villas-for-rent', ruS: 'arenda-vill' },
};
export const FC_LANGS = ['tr', 'en', 'ru'];
const VILLA = ['Villa', 'Müstakil Ev', 'Köşk & Konak', 'Çiftlik Evi'];
const grp = (l) => (VILLA.includes(l.altTip) ? 'villa' : 'daire');
const median = (a) => { const s = [...a].sort((x, y) => x - y); const n = s.length; return n % 2 ? s[(n - 1) / 2] : Math.round((s[n / 2 - 1] + s[n / 2]) / 2); };

// ctx: { LISTINGS, slugify, ruName(trName) }
export function buildFacets({ LISTINGS, slugify, ruName }) {
  const act = LISTINGS.filter((l) => l.emlakTipi === 'konut' && l.durum !== 'Satıldı' && l.mahalle && l.ilce);
  const pairs = [...new Set(act.map((l) => `${l.ilce}|${l.mahalle}`))];
  const multi = (m) => pairs.filter((p) => p.endsWith('|' + m)).length > 1;
  const areas = pairs.map((p) => { const [ilce, m] = p.split('|'); return { key: slugify(multi(m) ? `${m}-${ilce}` : m), ilce, n: { tr: m, en: m, ru: ruName(m) || m }, test: (l) => l.mahalle === m && l.ilce === ilce, lara: LARA_MAH.includes(m) }; });
  areas.push({ key: 'lara', ilce: 'Muratpaşa', n: { tr: 'Lara', en: 'Lara', ru: 'Лара' }, test: (l) => LARA_MAH.includes(l.mahalle), hub: true });
  const out = [];
  for (const a of areas) for (const [k, f] of Object.entries(FC_KIND)) {
    const list = act.filter((l) => a.test(l) && l.kategori === f.kat && grp(l) === f.g);
    if (list.length >= (Number(process.env.FC_MIN) || 3)) out.push({ a, k, f, list, url: { tr: `/${a.key}-${k}/`, en: `/en/${f.enS}-${a.key}/`, ru: `/ru/${f.ruS}-${a.key}/` } });
  }
  return out;
}

export function stats(list) {
  const by = {}; for (const l of list) if (l.fiyat) (by[l.para || 'TL'] ||= []).push(l);
  const [ccy, arr] = Object.entries(by).sort((a, b) => b[1].length - a[1].length)[0] || [];
  if (!arr) return null;
  const p = arr.map((l) => l.fiyat);
  const m2 = arr.filter((l) => l.net || l.brut).map((l) => l.fiyat / (l.net || l.brut));
  const rooms = {}; for (const l of list) if (l.oda) rooms[l.oda] = (rooms[l.oda] || 0) + 1;
  return { ccy, n: arr.length, min: Math.min(...p), max: Math.max(...p), med: median(p), m2: m2.length >= 3 ? Math.round(median(m2)) : null, rooms: Object.entries(rooms).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([r]) => r) };
}
