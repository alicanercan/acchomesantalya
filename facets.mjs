// Mahalle × tip ilan sayfaları (08.12.2026, Caner: Lara bandında güçlü olmak şart; Grand Emlak'ın mahalle-tip sayfalarına karşılık).
// "Fener satılık daire", "Güzeloba kiralık daire", "Lara satılık villa" gibi. Yalnız ≥3 aktif ilanı olan bileşim üretilir (ince sayfa yok).
// Metindeki tüm rakamlar o anki portföyden hesaplanır; fiyat tahmini, getiri vaadi yok.
export const LARA_MAH = ['Yeşilbahçe', 'Fener', 'Şirinyalı', 'Güzeloba', 'Çağlayan', 'Barınaklar', 'Güzeloluk', 'Demircikara', 'Karpuzkaldıran', 'Kundu'];
// Kundu: resmi mahalle küçük; günlük kullanımda Güzeloba'nın altından Kemerağzı'na uzanan turizm yolu (Yaşar Sobutay Bulvarı) bandının adı.
// Bu yüzden Kundu bir bölge olarak toplanır: Kundu + Kemerağzı mahalleleri ve başlığında Kundu / turizm yolu geçen ilanlar (Caner, 08.12.2026).
const titleOf = (l) => (typeof l.baslik === 'string' ? l.baslik : (l.baslik && l.baslik.tr) || '');
export const isKundu = (l) => ['Kundu', 'Kemerağzı'].includes(l.mahalle) || /kundu|turizm yolu|yaşar sobutay|martılı/i.test(titleOf(l));
const KUNDU_DESC = {
  tr: 'Kundu, günlük kullanımda Güzeloba’nın altından Kemerağzı’na kadar uzanan Lara turizm yolu (Yaşar Sobutay Bulvarı) bandının adıdır; eski kullanımda Martılı diye de anılır. Resmi adreste bu bandın bir kısmı Aksu’nun Kundu ve Kemerağzı mahallelerinde yer alır. Bu sayfada iki mahalledeki ve turizm yolu üzerindeki ilanlarımız birlikte listelenir.',
  en: 'In everyday use, Kundu is the Lara tourism road (Yaşar Sobutay Boulevard) strip running from below Güzeloba to Kemerağzı. On official addresses part of it falls in the Kundu and Kemerağzı neighbourhoods of Aksu. This page lists our homes in both neighbourhoods and along the tourism road.',
  ru: 'Кунду в обиходе — полоса туристической дороги Лары (бульвар Яшар Собутай) от Гюзелобы до Кемерагзы. В официальных адресах часть её относится к кварталам Кунду и Кемерагзы района Аксу. Здесь собраны наши объекты в обоих кварталах и вдоль туристической дороги.',
};
export const FC_KIND = {
  'satilik-daire': { kat: 'satilik', g: 'daire', tr: 'Satılık Daire', en: 'Apartments for Sale', ru: 'Квартиры на продажу', enS: 'apartments-for-sale', ruS: 'kvartiry-na-prodazhu' },
  'kiralik-daire': { kat: 'kiralik', g: 'daire', tr: 'Kiralık Daire', en: 'Apartments for Rent', ru: 'Аренда квартир', enS: 'apartments-for-rent', ruS: 'arenda-kvartir' },
  'satilik-villa': { kat: 'satilik', g: 'villa', tr: 'Satılık Villa', en: 'Villas for Sale', ru: 'Виллы на продажу', enS: 'villas-for-sale', ruS: 'villy-na-prodazhu' },
  'kiralik-villa': { kat: 'kiralik', g: 'villa', tr: 'Kiralık Villa', en: 'Villas for Rent', ru: 'Аренда вилл', enS: 'villas-for-rent', ruS: 'arenda-vill' },
};
// ilçe → ana sitedeki ilçe emlakçı sayfası anahtarı (ofis-seo.mjs)
export const FC_ILCE = { 'Muratpaşa': { tr: 'Muratpaşa', en: 'Muratpasa', ru: 'Муратпаша', k: 'muratpasa' }, 'Konyaaltı': { tr: 'Konyaaltı', en: 'Konyaalti', ru: 'Коньяалты', k: 'konyaalti' }, 'Kepez': { tr: 'Kepez', en: 'Kepez', ru: 'Кепез', k: 'kepez' }, 'Döşemealtı': { tr: 'Döşemealtı', en: 'Dosemealti', ru: 'Дёшемеалты', k: 'dosemealti' }, 'Aksu': { tr: 'Aksu', en: 'Aksu', ru: 'Аксу', k: 'altintas' }, 'Serik': { tr: 'Serik', en: 'Serik', ru: 'Серик', k: 'belek' }, 'Kemer': { tr: 'Kemer', en: 'Kemer', ru: 'Кемер', k: 'kemer' } };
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
  // Altıntaş satılık/kiralık daire aramalarının sahibi altintassatilikdaire.com (anahtar kelime haritası, 06.12.2026): ana sitede ayrı sayfa yok
  for (let i = areas.length - 1; i >= 0; i--) if (areas[i].n.tr === 'Altıntaş' && areas[i].ilce === 'Aksu') areas.splice(i, 1);
  for (let i = areas.length - 1; i >= 0; i--) if (['Kundu', 'Kemerağzı'].includes(areas[i].n.tr)) areas.splice(i, 1);
  areas.push({ key: 'kundu', ilce: 'Aksu', n: { tr: 'Kundu', en: 'Kundu', ru: 'Кунду' }, test: isKundu, lara: true, region: true, desc: KUNDU_DESC, locL: { tr: 'Kundu (Lara turizm yolu, Kemerağzı dahil)', en: 'Kundu (Lara tourism road, incl. Kemerağzı)', ru: 'Кунду (туристическая дорога Лары, включая Кемерагзы)' } });
  areas.push({ key: 'lara', ilce: 'Muratpaşa', n: { tr: 'Lara', en: 'Lara', ru: 'Лара' }, test: (l) => LARA_MAH.includes(l.mahalle) || isKundu(l), hub: true });
  // İlçe ve Antalya geneli (08.12.2026, Caner: ilçe ve mahalle bazında satılık/kiralık). Villa aramalarının sahibi accvillas: burada yalnız daire.
  // Mahalle adı ilçe adıyla aynıysa (ör. "Muratpaşa" mahallesi) adres ilçe sayfasına bırakılır
  for (const il of Object.keys(FC_ILCE)) for (let i = areas.length - 1; i >= 0; i--) if (areas[i].key === slugify(il)) areas.splice(i, 1);
  for (const [il, n] of Object.entries(FC_ILCE)) areas.push({ key: slugify(il), ilce: il, n, test: (l) => l.ilce === il, lvl: 'ilce', only: 'daire' });
  areas.push({ key: 'antalya', ilce: null, n: { tr: 'Antalya', en: 'Antalya', ru: 'Анталия' }, test: () => true, lvl: 'top', only: 'daire' });
  const out = [];
  for (const a of areas) for (const [k, f] of Object.entries(FC_KIND)) {
    if (a.only && f.g !== a.only) continue;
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
