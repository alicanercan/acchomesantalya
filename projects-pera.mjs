// Pera Yapı projeleri (TR + EN). 07.12.2026
// Kaynak: Pera Yapı fiyat listesi (05.12.2026), Pera'nın proje klasörü (render ve iç mimari görselleri),
// Pera Royal kataloğu ve perayapi.com. Fiyatlar listedeki satıştaki dairelerden; satılan daireler yazılmaz.
// Telefon, ada/parsel, tam adres yazılmaz. RU metinler çeviri belleğinden (data/tm/ru.json).
import fs from 'node:fs';

const IMGS = JSON.parse(fs.readFileSync(new URL('./data/pera-imgs.json', import.meta.url), 'utf8'));
const LIST_DATE = '05.12.2026';
const DEV = 'Pera Yapı';
const tl = (n) => n.toLocaleString('tr-TR') + ' TL';
const tlEn = (n) => 'TRY ' + n.toLocaleString('en-US');

// Satıştaki daireler: [tip TR, tip EN, net/brüt m² (listede yazan), fiyat]
const P = {
  proyal: {
    slug: 'pera-royal-altinova-aksu', name: 'Pera Royal', mah: 'Altınova Sinan', ilce: 'Aksu', mapQuery: 'Altınova Sinan, Aksu, Antalya',
    units: [['1+0 stüdyo', 'studio', 35, 2550000], ['1+0 stüdyo', 'studio', 35, 3750000], ['1+0 havuz cepheli stüdyo (Royal 2)', 'pool-facing studio (Royal 2)', 56, 3750000], ['1+1 bahçe cepheli loft (Royal 2)', 'garden-facing loft one-bedroom (Royal 2)', 77, 3250000], ['1+1 daire', 'one-bedroom flat', 55, 5600000], ['2+1 daire (Royal 2)', 'two-bedroom flat (Royal 2)', 89, 6000000], ['2+1 havuz cepheli zemin dubleks (Royal 2)', 'pool-facing garden duplex (Royal 2)', 107, 6750000], ['2+1 loft villa', 'two-bedroom loft villa', 130, 11250000]],
  },
  pnewlife: {
    slug: 'pera-new-life-pinarbasi-konyaalti', name: 'Pera New Life', mah: 'Pınarbaşı', ilce: 'Konyaaltı', mapQuery: 'Pınarbaşı, Konyaaltı, Antalya',
    units: [['2+1 ters dubleks', 'two-bedroom reverse duplex', 105, 8500000], ['3+1 ters dubleks', 'three-bedroom reverse duplex', 110, 10000000], ['3+1 ters dubleks', 'three-bedroom reverse duplex', 110, 10500000], ['2+1 daire', 'two-bedroom flat', 90, 12950000]],
  },
  pstudyo3: {
    slug: 'pera-studyo-3-guvenlik-muratpasa', name: 'Pera Stüdyo 3', mah: 'Güvenlik', ilce: 'Muratpaşa', mapQuery: 'Güvenlik, Muratpaşa, Antalya',
    units: [['1+1 daire', 'one-bedroom flat', 45, 4475000], ['3+1 dubleks', 'three-bedroom duplex', 120, 8950000], ['4+1 dubleks', 'four-bedroom duplex', 130, 9750000]],
  },
  pvista: {
    slug: 'pera-vista-bahcelievler-muratpasa', name: 'Pera Vista', mah: 'Bahçelievler', ilce: 'Muratpaşa', mapQuery: 'Bahçelievler, Muratpaşa, Antalya',
    units: [['3+1 daire', 'three-bedroom flat', 120, 11950000], ['3+1 dubleks', 'three-bedroom duplex', 160, 12500000], ['3+1 dubleks', 'three-bedroom duplex', 180, 14500000]],
  },
  pisiklar: {
    slug: 'pera-isiklar-genclik-muratpasa', name: 'Pera Işıklar', mah: 'Gençlik', ilce: 'Muratpaşa', mapQuery: 'Gençlik, Muratpaşa, Antalya',
    units: [['2+1 daire', 'two-bedroom flat', 95, 10600000], ['3+1 dubleks', 'three-bedroom duplex', 160, 13000000], ['4+1 dubleks', 'four-bedroom duplex', 220, 16000000]],
  },
  pera48: {
    slug: 'pera-48-yuksekalan-muratpasa', name: 'Pera 48', mah: 'Yüksekalan', ilce: 'Muratpaşa', mapQuery: 'Yüksekalan, Muratpaşa, Antalya',
    units: [['2+1 daire', 'two-bedroom flat', 75, 6900000]],
  },
  plikya5: {
    slug: 'likya-park-5-sinan-muratpasa', name: 'Likya Park 5', mah: 'Sinan', ilce: 'Muratpaşa', mapQuery: 'Sinan, Muratpaşa, Antalya',
    units: [['2+1 daire', 'two-bedroom flat', 65, 6250000], ['2+1 daire', 'two-bedroom flat', 75, 6600000], ['2+1 daire', 'two-bedroom flat', 80, 7100000], ['3+1 dubleks', 'three-bedroom duplex', 155, 9550000], ['3+1 dubleks', 'three-bedroom duplex', 170, 9750000], ['4+1 dubleks', 'four-bedroom duplex', 210, 11500000]],
  },
  pbahceli: {
    slug: 'pera-bahceli-bahcelievler-muratpasa', name: 'Pera Bahçeli', mah: 'Bahçelievler', ilce: 'Muratpaşa', mapQuery: 'Bahçelievler, Muratpaşa, Antalya',
    units: [['1+1 daire', 'one-bedroom flat', 45, 5300000], ['4+1 dubleks', 'four-bedroom duplex', 175, 13900000]],
  },
  pvista2: {
    slug: 'pera-vista-2-teomanpasa-bahcelievler', name: 'Pera Vista 2', mah: 'Bahçelievler', ilce: 'Muratpaşa', mapQuery: 'Teomanpaşa Caddesi, Bahçelievler, Muratpaşa, Antalya',
    units: [['2+1 daire', 'two-bedroom flat', 82, 9500000], ['2+1 daire', 'two-bedroom flat', 87, 8500000], ['2+1 daire', 'two-bedroom flat', 87, 9000000], ['2+1 daire', 'two-bedroom flat', 105, 10900000], ['3+1 daire', 'three-bedroom flat', 114, 11250000], ['3+1 daire', 'three-bedroom flat', 114, 11750000], ['3+1 daire', 'three-bedroom flat', 114, 12250000], ['3+1 daire', 'three-bedroom flat', 115, 12250000], ['3+1 daire', 'three-bedroom flat', 115, 12250000]],
  },
  pera38: {
    slug: 'pera-38-yenigun-muratpasa', name: 'Pera 38', mah: 'Yenigün', ilce: 'Muratpaşa', mapQuery: 'Yenigün, Muratpaşa, Antalya',
    units: [['2+1 dubleks', 'two-bedroom duplex', 80, 5800000], ['2+1 dubleks', 'two-bedroom duplex', 95, 6500000], ['2+1 dubleks', 'two-bedroom duplex', 95, 6500000]],
  },
  pera140: {
    slug: 'pera-140-cumhuriyet-muratpasa', name: 'Pera 140', mah: 'Cumhuriyet', ilce: 'Muratpaşa', mapQuery: 'Cumhuriyet, Muratpaşa, Antalya',
    units: [['2+1 daire', 'two-bedroom flat', 87, 7450000], ['2+1 daire', 'two-bedroom flat', 88, 7650000], ['2+1 daire', 'two-bedroom flat', 88, 7650000], ['2+1 daire', 'two-bedroom flat', 87, 7800000], ['2+1 daire', 'two-bedroom flat', 90, 7800000], ['2+1 daire', 'two-bedroom flat', 87, 7950000], ['2+1 daire', 'two-bedroom flat', 88, 7950000], ['2+1 daire', 'two-bedroom flat', 88, 7950000], ['2+1 daire', 'two-bedroom flat', 90, 7950000], ['3+1 dubleks', 'three-bedroom duplex', 171, 10500000], ['4+1 dubleks', 'four-bedroom duplex', 188, 12500000], ['4+1 dubleks', 'four-bedroom duplex', 188, 12500000], ['4+1 dubleks', 'four-bedroom duplex', 192, 12500000]],
  },
};

// Proje metinleri: durum, toplam, konum ve proje notu (TR / EN)
const X = {
  proyal: {
    st: ['Royal 1 %95 tamamlandı, teslim 30.11.2026; Royal 2 %10, teslim 30.08.2028', 'Royal 1 is 95% complete with handover on 30.11.2026; Royal 2 is 10% complete with handover on 30.08.2028'],
    tot: ['Royal 1: 165 daire (160’ı satıldı) · Royal 2: 182 daire (123’ü satıldı)', 'Royal 1: 165 flats (160 sold) · Royal 2: 182 flats (123 sold)'],
    loc: ['Aksu Altınova’da, tramvay durağına 1, Mall of Antalya’ya 2, havalimanı, Agora, IKEA ve metroya 4 dakika; Kaleiçi ve Lara plajları 20, Konyaaltı plajları 25 dakika.', 'In Altınova, Aksu: 1 minute to the tram stop, 2 minutes to Mall of Antalya, 4 minutes to the airport, Agora, IKEA and the metro; 20 minutes to Kaleiçi and Lara beaches, 25 minutes to Konyaaltı beaches.'],
    note: ['Otel konseptli site: 335 m² havuz, aquapark, havuz bar ve kafe, 180 m² lobi, sauna, hamam, buhar odası, fitness, tenis-voleybol-basketbol sahası, 320 m yürüyüş parkuru, çocuk oyun alanı, açık ve kapalı otopark, 7/24 güvenlik. Royal 1, 6.404 m² arsada 50 adet 1+0, 60 adet 1+1, 20 adet 2+1, 20 bahçe dubleks ve 15 villadan oluşur; proje toplam 3 etapta yaklaşık 500 daire olarak planlandı.', 'A hotel-concept complex: a 335 m² pool, aquapark, pool bar and café, 180 m² lobby, sauna, Turkish bath, steam room, gym, tennis-volleyball-basketball court, 320 m walking track, children’s playground, open and covered parking and 24/7 security. Royal 1 has 50 studios, 60 one-bedroom and 20 two-bedroom flats, 20 garden duplexes and 15 villas on a 6,404 m² plot; the whole project is planned as about 500 homes in 3 phases.'],
    feats: [['🏊', 'Havuz (335 m²) ve aquapark', 'Pool (335 m²) and aquapark'], ['🍹', 'Havuz bar ve kafe', 'Pool bar and café'], ['🛎️', '180 m² lobi', '180 m² lobby'], ['🧖', 'Sauna, hamam, buhar odası', 'Sauna, Turkish bath, steam room'], ['💪', 'Fitness', 'Gym'], ['🎾', 'Tenis-voleybol-basketbol sahası', 'Tennis-volleyball-basketball court'], ['🏃', '320 m yürüyüş parkuru', '320 m walking track'], ['🛝', 'Çocuk oyun alanı', 'Children’s playground'], ['🚗', 'Açık ve kapalı otopark', 'Open and covered parking'], ['🛡️', '7/24 güvenlik', '24/7 security'], ['🪟', 'Otomatik panjur, görüntülü diafon', 'Automatic shutters, video intercom'], ['🚋', 'Tramvaya 1 dakika', '1 minute to the tram']],
  },
  pnewlife: {
    st: ['İskanlı, teslime hazır', 'Completed with occupancy permit, ready to move in'],
    tot: ['16 daire', '16 flats'],
    loc: ['Konyaaltı’nın Pınarbaşı Mahallesi’nde; Konyaaltı sahili, üniversite ve şehir merkezine kolay ulaşım.', 'In Pınarbaşı, Konyaaltı, with easy access to Konyaaltı beach, the university area and the city centre.'],
    note: ['Butik bir blok: zemin kattaki ters dubleksler ve üst katta dubleks daireler. Satışta kalan dört daireden üçü ters dubleks.', 'A boutique block with reverse duplexes on the ground floor and duplexes on the top floor. Three of the four remaining flats are reverse duplexes.'],
  },
  pstudyo3: {
    st: ['İskanlı, teslime hazır', 'Completed with occupancy permit, ready to move in'],
    tot: ['25 daire (13 adet 1+1, 7 adet 2+1, 5 dubleks)', '25 flats (13 one-bedroom, 7 two-bedroom, 5 duplexes)'],
    loc: ['Muratpaşa Güvenlik Mahallesi’nde, şehir merkezine, hastanelere, okullara ve toplu taşımaya yakın.', 'In Güvenlik, Muratpaşa, close to the city centre, hospitals, schools and public transport.'],
    note: ['Kiralık yatırıma uygun 1+1’lerin ağırlıkta olduğu merkezi bir proje; en üst katta 3+1 ve 4+1 dubleksler.', 'A central project dominated by one-bedroom flats suited to rental investment, with three- and four-bedroom duplexes on the top floor.'],
  },
  pvista: {
    st: ['%90 tamamlandı, teslim 30.12.2026', '90% complete, handover on 30.12.2026'],
    tot: ['22 daire ve 6 dükkân', '22 flats and 6 shops'],
    loc: ['Muratpaşa Bahçelievler’de, şehrin en merkezi ve en oturmuş mahallelerinden birinde; cadde, okul ve alışverişe yürüme mesafesi.', 'In Bahçelievler, Muratpaşa, one of the most central and established neighbourhoods, within walking distance of shops, schools and main streets.'],
    note: ['Bahçelievler’de 3+1 daireler ve geniş dubleksler; zeminde 6 dükkân.', 'Three-bedroom flats and large duplexes in Bahçelievler, with 6 shops on the ground floor.'],
  },
  pisiklar: {
    st: ['%95 tamamlandı, iskân aşamasında', '95% complete, occupancy permit in progress'],
    tot: ['29 daire', '29 flats'],
    loc: ['Muratpaşa Gençlik Mahallesi’nde, Işıklar Caddesi, Kaleiçi ve Karaalioğlu Parkı’na yakın.', 'In Gençlik, Muratpaşa, close to Işıklar Avenue, Kaleiçi and Karaalioğlu Park.'],
    note: ['Teslime çok yakın, merkezde 2+1 ve geniş dubleks seçenekleri.', 'Nearly finished, with two-bedroom flats and spacious duplexes in the centre.'],
  },
  pera48: {
    st: ['%80 tamamlandı, teslim 30.12.2026', '80% complete, handover on 30.12.2026'],
    tot: ['48 daire (2 blok)', '48 flats (2 blocks)'],
    loc: ['Muratpaşa Yüksekalan Mahallesi’nde, Mevlana bölgesinde; merkeze ve ana ulaşım akslarına yakın.', 'In Yüksekalan, Muratpaşa, in the Mevlana area, close to the centre and main roads.'],
    note: ['İki bloklu, iç avlusunda havuzu olan site; satışta tek 2+1 kaldı.', 'A two-block complex with a courtyard pool; one two-bedroom flat remains.'],
    feats: [['🏊', 'Avluda yüzme havuzu', 'Courtyard swimming pool']],
  },
  plikya5: {
    st: ['%75 tamamlandı, teslim 28.02.2027', '75% complete, handover on 28.02.2027'],
    tot: ['48 daire (2 giriş)', '48 flats (2 entrances)'],
    loc: ['Muratpaşa Sinan Mahallesi’nde, Işıklar bölgesinde; Kaleiçi, Karaalioğlu Parkı ve sahile yakın.', 'In Sinan, Muratpaşa, in the Işıklar area, close to Kaleiçi, Karaalioğlu Park and the coast.'],
    note: ['Likya Park serisinin beşinci projesi; 2+1’ler ve 3+1, 4+1 dubleksler.', 'The fifth project in the Likya Park series, with two-bedroom flats and three- and four-bedroom duplexes.'],
  },
  pbahceli: {
    st: ['%65 tamamlandı, teslim 28.02.2027', '65% complete, handover on 28.02.2027'],
    tot: ['30 daire', '30 flats'],
    loc: ['Muratpaşa Bahçelievler’de, merkezi konumda; okul, market ve toplu taşımaya yakın.', 'In Bahçelievler, Muratpaşa, centrally located near schools, shops and public transport.'],
    note: ['Satışta bir 1+1 ve bir 4+1 dubleks kaldı.', 'One one-bedroom flat and one four-bedroom duplex remain.'],
  },
  pvista2: {
    st: ['%15 tamamlandı, teslim 30.12.2027', '15% complete, handover on 30.12.2027'],
    tot: ['26 daire ve 6 dükkân', '26 flats and 6 shops'],
    loc: ['Bahçelievler’de, Teomanpaşa Caddesi üzerinde; merkez, okullar ve alışverişe yürüme mesafesi.', 'On Teomanpaşa Avenue in Bahçelievler, within walking distance of the centre, schools and shops.'],
    note: ['Erken aşamadaki proje: 2+1 ve 3+1 dairelerde geniş seçenek, kat yükseldikçe fiyat artıyor.', 'An early-stage project with a wide choice of two- and three-bedroom flats; prices rise with the floor.'],
  },
  pera38: {
    st: ['%40 tamamlandı, teslim 30.07.2027', '40% complete, handover on 30.07.2027'],
    tot: ['24 daire (18 adet 1+1, 6 dubleks)', '24 flats (18 one-bedroom, 6 duplexes)'],
    loc: ['Muratpaşa Yenigün Mahallesi’nde, merkeze ve ana caddelere yakın.', 'In Yenigün, Muratpaşa, close to the centre and main avenues.'],
    note: ['1+1’lerin tamamı satıldı; satışta üç adet 2+1 dubleks var.', 'All one-bedroom flats are sold; three two-bedroom duplexes remain.'],
  },
  pera140: {
    st: ['%10 tamamlandı, teslim 30.12.2027', '10% complete, handover on 30.12.2027'],
    tot: ['36 daire ve 4 dükkân', '36 flats and 4 shops'],
    loc: ['Muratpaşa Cumhuriyet Mahallesi’nde, merkeze, hastanelere ve ana caddelere yakın.', 'In Cumhuriyet, Muratpaşa, close to the centre, hospitals and main avenues.'],
    note: ['Satışta üst katlarda 2+1’ler ve en üstte 3+1, 4+1 dubleksler; erken aşama fiyatları.', 'Two-bedroom flats on the upper floors and three- and four-bedroom duplexes at the top, at early-stage prices.'],
  },
};

const DEVTEXT = ['Pera Yapı, Antalya’da kentsel dönüşüm alanında uzmanlaşmış bir yapı firmasıdır. Firmanın açıkladığı rakamlara göre 12 yılda 77 blokta 2.002 daire üretti; tamamlanan projeleri 1.318 daire, devam eden projeleri 684 dairedir. ACC HOMES International Real Estate, Pera projelerinde alıcılara bağımsız danışmanlık ve satış desteği verir.', 'Pera Yapı is an Antalya builder specialising in urban renewal. By its own figures it has produced 2,002 flats in 77 blocks over 12 years: 1,318 flats completed and 684 under construction. ACC HOMES International Real Estate gives buyers independent advice and sales support on Pera projects.'];

const roomKey = (t) => (t.match(/^\d\+\d/) || ['1+0'])[0];
const groupUnits = (units) => {
  const g = new Map();
  for (const [tr, en, m2, price] of units) {
    const k = tr.replace(/\s*\(Royal 2\)/, '');
    const e = g.get(k) || { tr: k, en: en.replace(/\s*\(Royal 2\)/, ''), n: 0, min: Infinity, max: 0, m2min: Infinity, m2max: 0 };
    e.n++; e.min = Math.min(e.min, price); e.max = Math.max(e.max, price); e.m2min = Math.min(e.m2min, m2); e.m2max = Math.max(e.m2max, m2);
    g.set(k, e);
  }
  return [...g.values()].sort((a, b) => a.min - b.min);
};
const m2s = (e) => (e.m2min === e.m2max ? `${e.m2min} m²` : `${e.m2min}–${e.m2max} m²`);
const typesTr = (G) => G.map((e) => e.tr).filter((v, i, a) => a.indexOf(v) === i).join(', ');
const typesEn = (G) => G.map((e) => e.en).filter((v, i, a) => a.indexOf(v) === i).join(', ');
const G_ = (key) => (IMGS[key] || []);
const img = (key, n) => `/img/${key}/${n}.webp`;
const roomsSet = (G) => [...new Set(G.map((e) => roomKey(e.tr)))].join(', ');

export const PERA_TR = [];
export const PERA_EN = {};
export const PERA_STOK = {};

for (const [key, p] of Object.entries(P)) {
  const x = X[key]; const G = groupUnits(p.units); const min = Math.min(...p.units.map((u) => u[3]));
  const imgs = G_(key); const hero = img(key, imgs[0]);
  const n = p.units.length; const area = `${p.mah} · ${p.ilce}`;
  const isRoyal = key === 'proyal';
  PERA_STOK[key] = { slug: p.slug, name: p.name, mah: p.mah, ilce: p.ilce, groups: G, imgs: imgs.map((i) => `https://acchomesantalya.com${img(key, i)}`), st: x.st[0] };
  const phasesTr = G.map((e, i) => ({ tag: roomKey(e.tr), name: e.tr[0].toUpperCase() + e.tr.slice(1), status: `${m2s(e)} · ${e.n} daire satışta`, items: [e.min === e.max ? 'Kat ve cepheye göre tek fiyat' : `${tl(e.min)} – ${tl(e.max)}`], price: `${tl(e.min)}${e.min === e.max ? '' : '’den'}`, hot: i === 0 }));
  const phasesEn = G.map((e, i) => ({ tag: roomKey(e.tr), name: e.en[0].toUpperCase() + e.en.slice(1), status: `${m2s(e)} · ${e.n} available`, items: [e.min === e.max ? 'Single list price' : `${tlEn(e.min)} – ${tlEn(e.max)}`], price: e.min === e.max ? tlEn(e.min) : `From ${tlEn(e.min)}`, hot: i === 0 }));
  const featsTr = [['📍', `${p.mah}, ${p.ilce}`], ['🏗️', x.st[0]], ['🏢', x.tot[0]], ['🔑', `${n} daire satışta`], ...(x.feats || []).map(([i, t]) => [i, t])];
  const featsEn = [['📍', `${p.mah}, ${p.ilce}`], ['🏗️', x.st[1]], ['🏢', x.tot[1]], ['🔑', `${n} homes available`], ...(x.feats || []).map(([i, , t]) => [i, t])];
  const gal = imgs.slice(1).map((i) => img(key, i));
  const lede = isRoyal ? 'Altınova, Aksu' : `${p.mah}, ${p.ilce}`;
  PERA_TR.push({
    key, slug: p.slug, name: p.name, area, developer: DEV,
    card: `${p.name}, Pera Yapı’nın ${p.ilce} ${p.mah} Mahallesi’ndeki projesi. ${x.st[0]}. Satışta ${n} daire: ${typesTr(G)}; fiyatlar ${tl(min)}’den.`,
    cardEn: `${p.name} by Pera Yapı in ${p.mah}, ${p.ilce}. ${x.st[1]}. ${n} homes available: ${typesEn(G)}; prices from ${tlEn(min)}.`,
    cover: hero, media: { hero, gallery: gal },
    title: `${p.name}: ${lede} Satılık ${roomsSet(G)} Daireler`,
    eyebrow: `${area} · Pera Yapı`,
    sub: `${p.name}, Pera Yapı’nın ${p.ilce} ${p.mah} Mahallesi’ndeki projesidir. ${x.st[0]}. Projede ${x.tot[0]} bulunur. ${x.note[0]} ${LIST_DATE} tarihli fiyat listesine göre satışta ${n} daire var; fiyatlar ${tl(min)}’den başlıyor.`,
    desc: `${p.name}, ${p.mah} (${p.ilce}, Antalya): Pera Yapı. ${x.st[0]}. Satışta ${typesTr(G)}; ${tl(min)}’den.`,
    badges: [['💰', `${tl(min)}’den`, `${LIST_DATE} fiyat listesi`], isRoyal ? ['🏗️', 'Royal 1 %95 tamamlandı', 'teslim 30.11.2026 · Royal 2: 2028'] : ['🏗️', x.st[0].split(',')[0], x.st[0].split(',').slice(1).join(',').trim() || 'Pera Yapı'], ['🔑', `${n} daire satışta`, roomsSet(G)]],
    badgeNote: `Fiyatlar Pera Yapı’nın ${LIST_DATE} tarihli fiyat listesindendir; kat ve cepheye göre değişir. Satışlar hızlı ilerliyor, güncel durum ve ödeme seçenekleri için ACC HOMES’a danışın.`,
    seoTitle: `${p.name} ${p.mah} ${p.ilce} | Satılık ${roomsSet(G)}`,
    faq: [
      [`${p.name} nerede?`, `Antalya ${p.ilce} ilçesi ${p.mah} Mahallesi’ndedir. ${x.loc[0]}`],
      ['Teslim ne zaman?', `${x.st[0]}.`],
      ['Satışta hangi daireler var?', `${LIST_DATE} tarihli listeye göre ${n} daire: ${G.map((e) => `${e.n} adet ${e.tr} (${m2s(e)})`).join(', ')}.`],
      ['Fiyatlar ne kadar?', `${G.map((e) => `${e.tr} ${e.min === e.max ? tl(e.min) : `${tl(e.min)} – ${tl(e.max)}`}`).join('; ')}.`],
      ['Projeyi kim yapıyor?', 'Antalya’da kentsel dönüşüm projeleriyle bilinen Pera Yapı.'],
    ],
    tabs: [
      { id: 'konum', name: 'Konum', kicker: `${p.mah}, ${p.ilce}`, text: x.loc[0], units: [`${p.mah}, ${p.ilce}`, 'Antalya'], feats: [] },
      { id: 'daire', name: 'Daireler', kicker: roomsSet(G), text: `Satışta ${n} daire: ${G.map((e) => `${e.n} adet ${e.tr} (${m2s(e)})`).join(', ')}.`, units: G.map((e) => `${e.tr} · ${m2s(e)}`), feats: [] },
      { id: 'yasam', name: 'Proje', kicker: x.tot[0], text: x.note[0], units: [x.st[0]], feats: [] },
    ],
    featuresTitle: 'Proje Özeti', features: featsTr,
    phasesTitle: 'Satıştaki Daireler ve Fiyatlar', phases: phasesTr,
    progress: { title: 'İnşaat Durumu', text: `${x.st[0]}. ${x.tot[0]}. Görseller tanıtım amaçlıdır.` },
    devTitle: 'Pera Yapı × ACC HOMES', devText: DEVTEXT[0],
    locTitle: 'Konum', locText: `${p.mah} Mahallesi, ${p.ilce} / Antalya.`, mapQuery: p.mapQuery,
    cta: `${p.name} projesinde satıştaki daireler ve ödeme seçenekleri için ACC HOMES ile iletişime geçin.`,
    contacts: [],
  });
  PERA_EN[key] = {
    area,
    title: `${p.name}: ${roomsSet(G)} Apartments for Sale in ${lede}, Antalya`,
    eyebrow: `${area} · Pera Yapı`,
    sub: `${p.name} is a Pera Yapı project in ${p.mah}, ${p.ilce}. ${x.st[1]}. The project has ${x.tot[1]}. ${x.note[1]} According to the price list of ${LIST_DATE}, ${n} homes are available, with prices from ${tlEn(min)}.`,
    desc: `${p.name}, ${p.mah} (${p.ilce}, Antalya) by Pera Yapı. ${x.st[1]}. Available: ${typesEn(G)}; from ${tlEn(min)}.`,
    badges: [['💰', `From ${tlEn(min)}`, `price list ${LIST_DATE}`], isRoyal ? ['🏗️', 'Royal 1: 95% complete', 'handover 30.11.2026 · Royal 2: 2028'] : ['🏗️', x.st[1].split(',')[0], x.st[1].split(',').slice(1).join(',').trim() || 'Pera Yapı'], ['🔑', `${n} available`, roomsSet(G)]],
    badgeNote: `Prices are from Pera Yapı’s price list dated ${LIST_DATE} and vary by floor and aspect. Units are selling fast; ask ACC HOMES for current availability and payment options.`,
    seoTitle: `${p.name} ${p.mah} ${p.ilce} | Apartments for Sale`,
    faq: [
      [`Where is ${p.name}?`, `In ${p.mah}, ${p.ilce}, Antalya. ${x.loc[1]}`],
      ['When is handover?', `${x.st[1]}.`],
      ['Which homes are available?', `According to the list of ${LIST_DATE}, ${n} homes: ${G.map((e) => `${e.n} × ${e.en} (${m2s(e)})`).join(', ')}.`],
      ['What are the prices?', `${G.map((e) => `${e.en} ${e.min === e.max ? tlEn(e.min) : `${tlEn(e.min)} – ${tlEn(e.max)}`}`).join('; ')}.`],
      ['Who is the developer?', 'Pera Yapı, known in Antalya for its urban renewal projects.'],
    ],
    tabs: [
      { id: 'konum', name: 'Location', kicker: `${p.mah}, ${p.ilce}`, text: x.loc[1], units: [`${p.mah}, ${p.ilce}`, 'Antalya'], feats: [] },
      { id: 'daire', name: 'Apartments', kicker: roomsSet(G), text: `${n} homes available: ${G.map((e) => `${e.n} × ${e.en} (${m2s(e)})`).join(', ')}.`, units: G.map((e) => `${e.en} · ${m2s(e)}`), feats: [] },
      { id: 'yasam', name: 'Project', kicker: x.tot[1], text: x.note[1], units: [x.st[1]], feats: [] },
    ],
    featuresTitle: 'Project Summary', features: featsEn,
    phasesTitle: 'Available Homes and Prices', phases: phasesEn,
    progress: { title: 'Construction Status', text: `${x.st[1]}. ${x.tot[1]}. Visuals are for illustration.` },
    devTitle: 'Pera Yapı × ACC HOMES', devText: DEVTEXT[1],
    locTitle: 'Location', locText: `${p.mah}, ${p.ilce}, Antalya.`, mapQuery: p.mapQuery,
    cta: `Contact ACC HOMES about available homes and payment options at ${p.name}.`,
  };
}

// ---- RU (yalnız çeviri belleği için; yapı EN ile birebir aynı) ----
const RU_TYPE = {
  'studio': 'студия', 'pool-facing studio': 'студия с видом на бассейн', 'garden-facing loft one-bedroom': 'лофт 1+1 с видом на сад', 'one-bedroom flat': 'квартира 1+1', 'two-bedroom flat': 'квартира 2+1', 'three-bedroom flat': 'квартира 3+1',
  'pool-facing garden duplex': 'дуплекс с садом у бассейна 2+1', 'two-bedroom loft villa': 'лофт-вилла 2+1', 'two-bedroom reverse duplex': 'обратный дуплекс 2+1', 'three-bedroom reverse duplex': 'обратный дуплекс 3+1',
  'two-bedroom duplex': 'дуплекс 2+1', 'three-bedroom duplex': 'дуплекс 3+1', 'four-bedroom duplex': 'дуплекс 4+1',
};
const XR = {
  proyal: { st: 'Royal 1 готов на 95%, сдача 30.11.2026; Royal 2 готов на 10%, сдача 30.08.2028', tot: 'Royal 1: 165 квартир (160 продано) · Royal 2: 182 квартиры (123 продано)', loc: 'В Алтынова (Аксу): 1 минута до остановки трамвая, 2 минуты до Mall of Antalya, 4 минуты до аэропорта, Agora, IKEA и метро; 20 минут до Калеичи и пляжей Лары, 25 минут до пляжей Коньяалты.', note: 'Комплекс в концепции отеля: бассейн 335 м², аквапарк, бар и кафе у бассейна, лобби 180 м², сауна, хаммам, паровая, фитнес, корт для тенниса, волейбола и баскетбола, прогулочная дорожка 320 м, детская площадка, открытая и крытая парковка, охрана 24/7. Royal 1 на участке 6 404 м² включает 50 студий, 60 квартир 1+1, 20 квартир 2+1, 20 дуплексов с садом и 15 вилл; весь проект рассчитан примерно на 500 квартир в 3 очереди.', feats: ['Бассейн (335 м²) и аквапарк', 'Бар и кафе у бассейна', 'Лобби 180 м²', 'Сауна, хаммам, паровая', 'Фитнес', 'Корт для тенниса, волейбола и баскетбола', 'Прогулочная дорожка 320 м', 'Детская площадка', 'Открытая и крытая парковка', 'Охрана 24/7', 'Автоматические рольставни, видеодомофон', '1 минута до трамвая'] },
  pnewlife: { st: 'Сдан, есть разрешение на заселение (искан), можно въезжать', tot: '16 квартир', loc: 'В районе Пынарбаши (Коньяалты), удобный доступ к пляжу Коньяалты, университетскому району и центру города.', note: 'Бутиковый дом: обратные дуплексы на первом этаже и дуплексы на верхнем. Три из четырёх оставшихся квартир — обратные дуплексы.' },
  pstudyo3: { st: 'Сдан, есть разрешение на заселение (искан), можно въезжать', tot: '25 квартир (13 квартир 1+1, 7 квартир 2+1, 5 дуплексов)', loc: 'В районе Гювенлик (Муратпаша), рядом с центром города, больницами, школами и общественным транспортом.', note: 'Центральный проект, где преобладают квартиры 1+1 для сдачи в аренду; на верхнем этаже дуплексы 3+1 и 4+1.' },
  pvista: { st: 'Готов на 90%, сдача 30.12.2026', tot: '22 квартиры и 6 магазинов', loc: 'В Бахчелиэвлер (Муратпаша), одном из самых центральных и устоявшихся районов, в пешей доступности от магазинов, школ и главных улиц.', note: 'Квартиры 3+1 и просторные дуплексы в Бахчелиэвлер, на первом этаже 6 магазинов.' },
  pisiklar: { st: 'Готов на 95%, идёт оформление разрешения на заселение', tot: '29 квартир', loc: 'В районе Генчлик (Муратпаша), рядом с проспектом Ышыклар, Калеичи и парком Караалиоглу.', note: 'Почти готовый дом в центре с квартирами 2+1 и просторными дуплексами.' },
  pera48: { st: 'Готов на 80%, сдача 30.12.2026', tot: '48 квартир (2 блока)', loc: 'В районе Юксекалан (Муратпаша), в районе Мевляна, рядом с центром и главными дорогами.', note: 'Комплекс из двух блоков с бассейном во внутреннем дворе; осталась одна квартира 2+1.', feats: ['Бассейн во внутреннем дворе'] },
  plikya5: { st: 'Готов на 75%, сдача 28.02.2027', tot: '48 квартир (2 подъезда)', loc: 'В районе Синан (Муратпаша), в районе Ышыклар, рядом с Калеичи, парком Караалиоглу и побережьем.', note: 'Пятый проект серии Likya Park: квартиры 2+1 и дуплексы 3+1 и 4+1.' },
  pbahceli: { st: 'Готов на 65%, сдача 28.02.2027', tot: '30 квартир', loc: 'В центральном районе Бахчелиэвлер (Муратпаша), рядом со школами, магазинами и общественным транспортом.', note: 'Осталась одна квартира 1+1 и один дуплекс 4+1.' },
  pvista2: { st: 'Готов на 15%, сдача 30.12.2027', tot: '26 квартир и 6 магазинов', loc: 'На проспекте Теоманпаша в Бахчелиэвлер, в пешей доступности от центра, школ и магазинов.', note: 'Проект на ранней стадии: большой выбор квартир 2+1 и 3+1, цена растёт с этажом.' },
  pera38: { st: 'Готов на 40%, сдача 30.07.2027', tot: '24 квартиры (18 квартир 1+1, 6 дуплексов)', loc: 'В районе Енигюн (Муратпаша), рядом с центром и главными проспектами.', note: 'Все квартиры 1+1 проданы; в продаже три дуплекса 2+1.' },
  pera140: { st: 'Готов на 10%, сдача 30.12.2027', tot: '36 квартир и 4 магазина', loc: 'В районе Джумхуриет (Муратпаша), рядом с центром, больницами и главными проспектами.', note: 'Квартиры 2+1 на верхних этажах и дуплексы 3+1 и 4+1 наверху по ценам ранней стадии.' },
};
const RU_MAH = { 'Altınova Sinan': 'Алтынова Синан', 'Pınarbaşı': 'Пынарбаши', 'Güvenlik': 'Гювенлик', 'Bahçelievler': 'Бахчелиэвлер', 'Gençlik': 'Генчлик', 'Yüksekalan': 'Юксекалан', 'Sinan': 'Синан', 'Yenigün': 'Енигюн', 'Cumhuriyet': 'Джумхуриет' };
const RU_ILCE = { Aksu: 'Аксу', 'Konyaaltı': 'Коньяалты', 'Muratpaşa': 'Муратпаша' };
const rub = (n) => n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' TL';
const DEVRU = 'Pera Yapı — строительная компания из Антальи, специализирующаяся на городской реновации. По её данным, за 12 лет она построила 2 002 квартиры в 77 блоках: 1 318 квартир сданы, 684 строятся. ACC HOMES International Real Estate оказывает покупателям независимые консультации и поддержку при покупке в проектах Pera.';
export const PERA_RU = {};
for (const [key, p] of Object.entries(P)) {
  const x = XR[key]; const G = groupUnits(p.units); const min = Math.min(...p.units.map((u) => u[3])); const n = p.units.length;
  const mah = RU_MAH[p.mah], ilce = RU_ILCE[p.ilce]; const t = (e) => RU_TYPE[e.en];
  const lede = key === 'proyal' ? 'Алтынова, Аксу' : `${mah}, ${ilce}`;
  const m2r = (e) => m2s(e).replace('m²', 'м²');
  const Xe = X[key];
  PERA_RU[key] = {
    area: `${mah} · ${ilce}`,
    title: `${p.name}: квартиры ${roomsSet(G)} на продажу в ${lede}, Анталья`,
    eyebrow: `${mah} · ${ilce} · Pera Yapı`,
    sub: `${p.name} — проект Pera Yapı в районе ${mah} (${ilce}). ${x.st}. В проекте ${x.tot}. ${x.note} По прайс-листу от ${LIST_DATE} в продаже ${n} квартир, цены от ${rub(min)}.`,
    desc: `${p.name}, ${mah} (${ilce}, Анталья), застройщик Pera Yapı. ${x.st}. В продаже: ${[...new Set(G.map(t))].join(', ')}; от ${rub(min)}.`,
    badges: [['💰', `От ${rub(min)}`, `прайс-лист ${LIST_DATE}`], key === 'proyal' ? ['🏗️', 'Royal 1: готов на 95%', 'сдача 30.11.2026 · Royal 2: 2028'] : ['🏗️', x.st.split(',')[0], x.st.split(',').slice(1).join(',').trim() || 'Pera Yapı'], ['🔑', `В продаже: ${n}`, roomsSet(G)]],
    badgeNote: `Цены из прайс-листа Pera Yapı от ${LIST_DATE}, зависят от этажа и стороны. Квартиры продаются быстро; актуальное наличие и варианты оплаты уточняйте в ACC HOMES.`,
    seoTitle: `${p.name} ${mah} ${ilce} | Квартиры на продажу`,
    faq: [
      [`Где находится ${p.name}?`, `В районе ${mah}, ${ilce}, Анталья. ${x.loc}`],
      ['Когда сдача?', `${x.st}.`],
      ['Какие квартиры в продаже?', `По прайс-листу от ${LIST_DATE}: ${n} квартир: ${G.map((e) => `${e.n} × ${t(e)} (${m2r(e)})`).join(', ')}.`],
      ['Какие цены?', `${G.map((e) => `${t(e)} ${e.min === e.max ? rub(e.min) : `${rub(e.min)} – ${rub(e.max)}`}`).join('; ')}.`],
      ['Кто застройщик?', 'Pera Yapı, известная в Анталье проектами городской реновации.'],
    ],
    tabs: [
      { id: 'konum', name: 'Расположение', kicker: `${mah}, ${ilce}`, text: x.loc, units: [`${mah}, ${ilce}`, 'Анталья'], feats: [] },
      { id: 'daire', name: 'Квартиры', kicker: roomsSet(G), text: `В продаже ${n} квартир: ${G.map((e) => `${e.n} × ${t(e)} (${m2r(e)})`).join(', ')}.`, units: G.map((e) => `${t(e)} · ${m2r(e)}`), feats: [] },
      { id: 'yasam', name: 'Проект', kicker: x.tot, text: x.note, units: [x.st], feats: [] },
    ],
    featuresTitle: 'Кратко о проекте', features: [['📍', `${mah}, ${ilce}`], ['🏗️', x.st], ['🏢', x.tot], ['🔑', `В продаже: ${n}`], ...(x.feats || []).map((f, i) => [(Xe.feats || [])[i]?.[0], f])],
    phasesTitle: 'Квартиры в продаже и цены',
    phases: G.map((e, i) => ({ tag: roomKey(e.tr), name: t(e)[0].toUpperCase() + t(e).slice(1), status: `${m2r(e)} · в продаже: ${e.n}`, items: [e.min === e.max ? 'Единая цена по прайсу' : `${rub(e.min)} – ${rub(e.max)}`], price: e.min === e.max ? rub(e.min) : `От ${rub(e.min)}`, hot: i === 0 })),
    progress: { title: 'Ход строительства', text: `${x.st}. ${x.tot}. Изображения носят иллюстративный характер.` },
    devTitle: 'Pera Yapı × ACC HOMES', devText: DEVRU,
    locTitle: 'Расположение', locText: `${mah}, ${ilce}, Анталья.`, mapQuery: p.mapQuery,
    cta: `Свяжитесь с ACC HOMES, чтобы узнать о свободных квартирах и вариантах оплаты в ${p.name}.`,
  };
}
