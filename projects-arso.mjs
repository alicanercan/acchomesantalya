// Arso Group projeleri, Altıntaş (TR + EN + RU). 07.12.2026
// Kaynak: pricelist.byarso.com (07.12.2026 itibarıyla satıştaki daireler), byarso.com proje sayfaları (teslim, daire sayısı,
// sosyal olanaklar, All Star mesafeleri, görseller), emlakkulisi.com ve emlakplatform.com.tr (arsa alanı, kat sayısı).
// Telefon, ada/parsel, tam adres yazılmaz. RU metinler çeviri belleğine bu dosyadaki PARSO_RU'dan yazılır.
import fs from 'node:fs';

const IMGS = JSON.parse(fs.readFileSync(new URL('./data/arso-imgs.json', import.meta.url), 'utf8'));
const LIST_DATE = '07.12.2026';
const DEV = 'Arso Group';
const usd = (n) => n.toLocaleString('tr-TR') + ' $';
const usdEn = (n) => '$' + n.toLocaleString('en-US');
const usdRu = (n) => n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' $';

// Satıştaki daire grupları: [tip TR, tip EN, tip RU, adet, min $, max $, net m² min, net m² max]
const P = {
  aallstar: {
    slug: 'all-star-altintas-arso', name: 'All Star', total: 172, done: ['2027’de teslim edilecek', 'handover in 2027', 'сдача в 2027 году'], ready: false,
    units: [['1+1 balkonlu daire', 'one-bedroom flat with balcony', 'квартира 1+1 с балконом', 46, 165000, 215000, 36, 37], ['1+1 bahçe katı', 'one-bedroom garden flat', 'квартира 1+1 с садом', 4, 195000, 195000, 36, 37], ['2+1 balkonlu daire', 'two-bedroom flat with balcony', 'квартира 2+1 с балконом', 20, 250000, 330000, 55, 73], ['1+1 teraslı daire', 'one-bedroom flat with terrace', 'квартира 1+1 с террасой', 6, 310000, 370000, 36, 37], ['2+1 bahçe katı', 'two-bedroom garden flat', 'квартира 2+1 с садом', 3, 320000, 350000, 55, 73], ['2+1 teraslı daire', 'two-bedroom flat with terrace', 'квартира 2+1 с террасой', 2, 380000, 420000, 55, 56]],
    ol: ['Yüzme havuzu ve çocuk havuzu', 'Hamam, sauna, buhar odası ve spa', 'Fitness center', 'Tenis kortu ve basketbol sahası', 'Lobi ve resepsiyon', 'Çocuk oyun alanı', 'Güneşlenme alanları ve kamelyalar', 'Otopark', 'Güvenlik ve kamera sistemi', 'Jeneratör'],
    olEn: ['Swimming pool and children’s pool', 'Turkish bath, sauna, steam room and spa', 'Fitness centre', 'Tennis court and basketball court', 'Lobby and reception', 'Children’s playground', 'Sun terraces and gazebos', 'Parking', 'Security and camera system', 'Generator'],
    olRu: ['Бассейн и детский бассейн', 'Хаммам, сауна, паровая и спа', 'Фитнес-центр', 'Теннисный корт и баскетбольная площадка', 'Лобби и ресепшн', 'Детская площадка', 'Зоны для загара и беседки', 'Парковка', 'Охрана и видеонаблюдение', 'Генератор'],
    note: ['Arso’nun en yeni projesi: amfi tiyatro gibi kavisli tek blok, ortada lagün havuz ve palmiyeli peyzaj. Satışta 80’i aşkın daire var; en geniş seçenek 1+1 ve 2+1’lerde.', 'Arso’s newest project: a single curved block like an amphitheatre around a lagoon pool and palm gardens. More than 80 flats are available, with the widest choice in one- and two-bedroom flats.', 'Новейший проект Arso: изогнутый, как амфитеатр, корпус вокруг бассейна-лагуны и сада с пальмами. В продаже более 80 квартир, больше всего вариантов 1+1 и 2+1.'],
    dist: [['✈️', 'Havalimanı', '4,5 km', 'Airport', 'Аэропорт'], ['🏥', 'Hastane', '6 km', 'Hospital', 'Больница'], ['🏙️', 'Şehir merkezi', '6 km', 'City centre', 'Центр города'], ['🏫', 'En yakın okul', '6 km', 'Nearest school', 'Ближайшая школа'], ['🛍️', 'AVM', '7,5 km', 'Shopping mall', 'Торговый центр'], ['💧', 'Düden Şelalesi', '7,5 km', 'Düden Waterfall', 'Водопад Дюден'], ['🏨', 'Kundu oteller bölgesi', '8 km', 'Kundu hotel zone', 'Отели Кунду'], ['🏰', 'Kaleiçi', '16 km', 'Kaleiçi old town', 'Калеичи']],
  },
  acoolest: {
    slug: 'coolest-altintas-arso', name: 'Coolest', total: 432, done: ['2026’da tamamlandı', 'completed in 2026', 'сдан в 2026 году'], ready: true, pay: ['Ödeme: 6 taksit seçeneği, döviz bazlı (USD).', 'Payment: up to 6 instalments in foreign currency (USD).', 'Оплата: рассрочка до 6 платежей в валюте (USD).'],
    units: [['1+1 teraslı daire', 'one-bedroom flat with terrace', 'квартира 1+1 с террасой', 2, 195000, 350000, 36, 36], ['1+1 balkonlu daire', 'one-bedroom flat with balcony', 'квартира 1+1 с балконом', 2, 200000, 200000, 36, 36], ['2+1 balkonlu daire', 'two-bedroom flat with balcony', 'квартира 2+1 с балконом', 8, 280000, 360000, 57, 71], ['2+1 teraslı daire', 'two-bedroom flat with terrace', 'квартира 2+1 с террасой', 2, 280000, 350000, 57, 69], ['2+1 bahçe katı', 'two-bedroom garden flat', 'квартира 2+1 с садом', 2, 320000, 320000, 57, 57], ['3+1 balkonlu daire', 'three-bedroom flat with balcony', 'квартира 3+1 с балконом', 5, 380000, 420000, 77, 96], ['3+1 bahçe katı', 'three-bedroom garden flat', 'квартира 3+1 с садом', 2, 400000, 420000, 77, 77], ['3+1 teraslı daire', 'three-bedroom flat with terrace', 'квартира 3+1 с террасой', 2, 520000, 1000000, 77, 89]],
    ol: ['Yüzme havuzu ve çocuk havuzu', 'Sauna', 'Fitness center', 'Lobi ve resepsiyon', 'Güneşlenme alanları', 'Otopark', 'Güvenlik ve kamera sistemi', 'Jeneratör'],
    olEn: ['Swimming pool and children’s pool', 'Sauna', 'Fitness centre', 'Lobby and reception', 'Sun terraces', 'Parking', 'Security and camera system', 'Generator'],
    olRu: ['Бассейн и детский бассейн', 'Сауна', 'Фитнес-центр', 'Лобби и ресепшн', 'Зоны для загара', 'Парковка', 'Охрана и видеонаблюдение', 'Генератор'],
    note: ['Arso’nun en büyük projesi: 14.000 m² arsada 17 katlı, 432 daireli site. Akdeniz mimarisi, geniş pencereler ve teraslar; satışta 1+1’den 3+1’e 25 daire kaldı.', 'Arso’s largest project: a 17-storey complex of 432 flats on a 14,000 m² plot, with Mediterranean architecture, large windows and terraces. 25 flats from one to three bedrooms remain.', 'Крупнейший проект Arso: 17-этажный комплекс на 432 квартиры на участке 14 000 м², средиземноморская архитектура, большие окна и террасы. Осталось 25 квартир от 1+1 до 3+1.'],
  },
  aeternia: {
    slug: 'eternia-altintas-arso', name: 'Eternia', total: 227, done: ['2026’da tamamlandı', 'completed in 2026', 'сдан в 2026 году'], ready: true, pay: ['Ödeme: 6 taksit seçeneği, döviz bazlı (USD).', 'Payment: up to 6 instalments in foreign currency (USD).', 'Оплата: рассрочка до 6 платежей в валюте (USD).'],
    units: [['1+1 balkonlu daire', 'one-bedroom flat with balcony', 'квартира 1+1 с балконом', 1, 185000, 185000, 36, 36], ['2+1 balkonlu daire', 'two-bedroom flat with balcony', 'квартира 2+1 с балконом', 4, 280000, 295000, 55, 55], ['1+1 teraslı daire', 'one-bedroom flat with terrace', 'квартира 1+1 с террасой', 5, 310000, 380000, 36, 37], ['2+1 bahçe katı', 'two-bedroom garden flat', 'квартира 2+1 с садом', 2, 350000, 380000, 55, 73], ['2+1 teraslı daire', 'two-bedroom flat with terrace', 'квартира 2+1 с террасой', 4, 450000, 750000, 55, 73], ['3+1 teraslı çatı dairesi', 'three-bedroom top-floor flat with terrace', 'квартира 3+1 с террасой на верхнем этаже', 1, 1000000, 1000000, 93, 93]],
    ol: ['Yüzme havuzu ve çocuk havuzu', 'Hamam, sauna, buhar odası ve spa', 'Havuz manzaralı fitness center', 'Tenis kortu, basketbol sahası ve halı saha', 'Yürüyüş parkuru', 'Lobi ve resepsiyon', 'Çocuk oyun alanı', 'Güneşlenme alanları', 'Otopark', 'Jeneratör'],
    olEn: ['Swimming pool and children’s pool', 'Turkish bath, sauna, steam room and spa', 'Pool-view fitness centre', 'Tennis, basketball and five-a-side football pitches', 'Walking track', 'Lobby and reception', 'Children’s playground', 'Sun terraces', 'Parking', 'Generator'],
    olRu: ['Бассейн и детский бассейн', 'Хаммам, сауна, паровая и спа', 'Фитнес-центр с видом на бассейн', 'Теннисный корт, баскетбольная и футбольная площадки', 'Прогулочная дорожка', 'Лобби и ресепшн', 'Детская площадка', 'Зоны для загара', 'Парковка', 'Генератор'],
    note: ['16.250 m² arsada, 12 katlı, 227 daireli premium site; havuzların çevresinde iki kanat halinde yükselen teraslı bloklar. Satışta 17 daire kaldı.', 'A premium complex of 227 flats over 12 storeys on a 16,250 m² plot, with terraced wings rising around the pools. 17 flats remain.', 'Премиальный комплекс на 227 квартир в 12 этажей на участке 16 250 м², террасные крылья вокруг бассейнов. Осталось 17 квартир.'],
  },
  abeyondall: {
    slug: 'beyond-all-altintas-arso', name: 'Beyond All', total: 239, done: ['2024’te teslim edildi', 'delivered in 2024', 'сдан в 2024 году'], ready: true,
    units: [['1+1 bahçe katı', 'one-bedroom garden flat', 'квартира 1+1 с садом', 16, 228000, 305000, 36, 37], ['1+1 teraslı daire', 'one-bedroom flat with terrace', 'квартира 1+1 с террасой', 4, 386000, 443000, 36, 37], ['3+1 teraslı çatı dairesi', 'three-bedroom top-floor flat with terrace', 'квартира 3+1 с террасой на верхнем этаже', 1, 800000, 800000, 113, 113]],
    ol: ['Yüzme havuzu, çocuk havuzu ve ısıtmalı kapalı havuz', 'Hamam, sauna, buhar odası ve spa', 'Fitness center', 'Tenis kortu ve basketbol sahası', 'Restoran ve fırın', 'Gözlemevi ve kütüphane', 'Lobi ve resepsiyon', 'Çocuk oyun alanı', 'Güvenlik kamera sistemi'],
    olEn: ['Swimming pool, children’s pool and heated indoor pool', 'Turkish bath, sauna, steam room and spa', 'Fitness centre', 'Tennis court and basketball court', 'Restaurant and bakery', 'Observatory and library', 'Lobby and reception', 'Children’s playground', 'Security camera system'],
    olRu: ['Бассейн, детский бассейн и крытый подогреваемый бассейн', 'Хаммам, сауна, паровая и спа', 'Фитнес-центр', 'Теннисный корт и баскетбольная площадка', 'Ресторан и пекарня', 'Обсерватория и библиотека', 'Лобби и ресепшн', 'Детская площадка', 'Видеонаблюдение'],
    note: ['25.000 m² alanda, yarım daire biçimli tek blokta 239 daire; 38 dairede özel havuz ve teras var. Otel konseptli sosyal alanlarında restoran, fırın, gözlemevi ve kütüphane bulunuyor. Satışta 21 daire kaldı.', '239 flats in a single semicircular block on a 25,000 m² site; 38 flats have their own pool and terrace. Hotel-style facilities include a restaurant, bakery, observatory and library. 21 flats remain.', '239 квартир в одном полукруглом корпусе на участке 25 000 м²; у 38 квартир собственный бассейн и терраса. Инфраструктура как в отеле: ресторан, пекарня, обсерватория и библиотека. Осталась 21 квартира.'],
  },
  alabella: {
    slug: 'la-bella-altintas-arso', name: 'La Bella', total: 107, done: ['Temmuz 2024’te teslim edildi', 'delivered in July 2024', 'сдан в июле 2024 года'], ready: true,
    units: [['1+1 balkonlu daire', 'one-bedroom flat with balcony', 'квартира 1+1 с балконом', 1, 220000, 220000, 37, 37]],
    ol: ['Yüzme havuzu ve çocuk havuzu', 'Hamam, sauna ve buhar odası', 'Fitness center', 'Lobi ve resepsiyon', 'Çocuk oyun alanı', 'Güneşlenme alanları ve kamelyalar', 'Otopark', 'Güvenlik ve kamera sistemi', 'Jeneratör'],
    olEn: ['Swimming pool and children’s pool', 'Turkish bath, sauna and steam room', 'Fitness centre', 'Lobby and reception', 'Children’s playground', 'Sun terraces and gazebos', 'Parking', 'Security and camera system', 'Generator'],
    olRu: ['Бассейн и детский бассейн', 'Хаммам, сауна и паровая', 'Фитнес-центр', 'Лобби и ресепшн', 'Детская площадка', 'Зоны для загара и беседки', 'Парковка', 'Охрана и видеонаблюдение', 'Генератор'],
    note: ['9.700 m² alanda 107 daire ve 12 villadan oluşan, teslim edilmiş ve yaşayan bir site. Satışta 7. katta tek bir 1+1 kaldı.', 'A delivered, lived-in complex of 107 flats and 12 villas on 9,700 m². A single one-bedroom flat on the 7th floor remains.', 'Сданный и обжитой комплекс из 107 квартир и 12 вилл на 9 700 м². Осталась одна квартира 1+1 на 7-м этаже.'],
  },
  aallure: {
    slug: 'allure-altintas-arso', name: 'Allure', total: 126, done: ['Ocak 2024’te teslim edildi', 'delivered in January 2024', 'сдан в январе 2024 года'], ready: true,
    units: [['2+1 bahçe katı', 'two-bedroom garden flat', 'квартира 2+1 с садом', 2, 390000, 390000, 91, 91]],
    ol: ['Yüzme havuzu, çocuk havuzu ve aquapark', 'Hamam, sauna ve buhar odası', 'Fitness center', 'Tenis ve basketbol sahası', 'Lobi ve resepsiyon', 'Çocuk oyun alanı', 'Güneşlenme alanları', 'Otopark', 'Güvenlik'],
    olEn: ['Swimming pool, children’s pool and aquapark', 'Turkish bath, sauna and steam room', 'Fitness centre', 'Tennis and basketball court', 'Lobby and reception', 'Children’s playground', 'Sun terraces', 'Parking', 'Security'],
    olRu: ['Бассейн, детский бассейн и аквапарк', 'Хаммам, сауна и паровая', 'Фитнес-центр', 'Теннисный и баскетбольный корт', 'Лобби и ресепшн', 'Детская площадка', 'Зоны для загара', 'Парковка', 'Охрана'],
    note: ['126 daire ve 10 villadan oluşan, aquaparklı ve spor sahalı, teslim edilmiş bir site. Satışta 91 m² net iki adet bahçeli 2+1 kaldı.', 'A delivered complex of 126 flats and 10 villas with an aquapark and sports courts. Two 91 m² net two-bedroom garden flats remain.', 'Сданный комплекс из 126 квартир и 10 вилл с аквапарком и спортивными площадками. Остались две квартиры 2+1 с садом по 91 м² чистой площади.'],
  },
};

const LOC = ['Altıntaş, Antalya Havalimanı’na ve Lara–Kundu sahillerine birkaç dakika mesafede, şehrin en hızlı büyüyen yeni yaşam bölgesidir. Arso’nun altı projesi de Altıntaş’ta, birbirine yürüme mesafesindedir.', 'Altıntaş is Antalya’s fastest-growing new residential area, a few minutes from Antalya Airport and the Lara–Kundu beaches. All six Arso projects are in Altıntaş, within walking distance of each other.', 'Алтынташ — самый быстрорастущий новый жилой район Антальи, в нескольких минутах от аэропорта и пляжей Лары и Кунду. Все шесть проектов Arso находятся в Алтынташе, в пешей доступности друг от друга.'];
const DEVT = ['Arso Group, Altıntaş’ta All Star, Coolest, Eternia, Beyond All, La Bella ve Allure projelerini geliştiren bir yapı firmasıdır. Projelerinde havuz, spa ve spor alanları gibi sosyal olanakları teslim gününde çalışır halde teslim etmeyi ve teslim sonrası profesyonel site yönetimini taahhüt eder; yabancı alıcılara yasal süreçlerde destek verir. ACC HOMES International Real Estate, Arso projelerinde alıcılara bağımsız danışmanlık ve satış desteği sunar.', 'Arso Group is the developer of All Star, Coolest, Eternia, Beyond All, La Bella and Allure in Altıntaş. It commits to handing over pools, spa and sports facilities in working order on delivery day, to professional site management after handover and to support for foreign buyers with legal procedures. ACC HOMES International Real Estate gives buyers independent advice and sales support on Arso projects.', 'Arso Group — застройщик проектов All Star, Coolest, Eternia, Beyond All, La Bella и Allure в Алтынташе. Компания обещает сдавать бассейны, спа и спортивные площадки работающими в день передачи, обеспечивает профессиональное управление комплексом и помогает иностранным покупателям с юридическими процедурами. ACC HOMES International Real Estate оказывает покупателям независимые консультации и поддержку при покупке в проектах Arso.'];

const rk = (t) => t.match(/^\d\+\d/)[0];
const rooms = (U) => [...new Set(U.map((u) => rk(u[0])))].sort().join(', ');
const m2 = (u, unit = 'm²') => (u[6] === u[7] ? `${u[6]} ${unit}` : `${u[6]}–${u[7]} ${unit}`);
const cnt = (U) => U.reduce((a, u) => a + u[3], 0);
const img = (key, n) => `/img/${key}/${n}.webp`;
const cit = (U) => U.some((u) => u[5] >= 400000);

export const ARSO_TR = [];
export const ARSO_EN = {};
export const ARSO_RU = {};
export const ARSO_STOK = {};

for (const [key, p] of Object.entries(P)) {
  const U = [...p.units].sort((a, b) => a[4] - b[4]); const n = cnt(U); const min = U[0][4];
  const imgs = IMGS[key] || []; const hero = img(key, imgs[0]); const gal = imgs.slice(1).map((i) => img(key, i));
  const R = rooms(U); const area = 'Altıntaş · Aksu';
  ARSO_STOK[key] = { slug: p.slug, name: p.name, units: U, imgs: imgs.map((i) => `https://acchomesantalya.com${img(key, i)}`), done: p.done, ready: p.ready };
  const dTr = p.dist ? p.dist.map(([i, t, v]) => [i, t, v]) : null;
  const citTr = cit(U) ? ' 400.000 $ ve üzeri daireler Türk vatandaşlığı başvurusuna konu olabilir; uygunluk tapu ve SPK lisanslı değerleme raporuna göre belirlenir.' : '';
  const citEn = cit(U) ? ' Flats priced at USD 400,000 or more can qualify for a Turkish citizenship application; eligibility depends on the title deed and a licensed valuation report.' : '';
  const citRu = cit(U) ? ' Квартиры от 400 000 $ могут подходить для заявки на гражданство Турции; соответствие определяется по тапу и отчёту лицензированного оценщика.' : '';
  ARSO_TR.push({
    key, slug: p.slug, name: p.name, area, developer: DEV,
    card: `${p.name}, Arso Group’un Altıntaş’taki ${p.total} daireli havuzlu sitesi; ${p.done[0]}. Satışta ${n} daire: ${R}; fiyatlar ${usd(min)}’dan.`,
    cardEn: `${p.name} by Arso Group: a ${p.total}-flat complex with pools in Altıntaş, ${p.done[1]}. ${n} flats available (${R}) from ${usdEn(min)}.`,
    cover: hero, media: { hero, gallery: gal },
    title: `${p.name} Altıntaş: Arso Group’tan Satılık ${R} Daireler`,
    eyebrow: `Altıntaş · Aksu · Arso Group`,
    sub: `${p.name}, Arso Group’un Antalya Altıntaş’taki ${p.total} daireli projesidir; ${p.done[0]}. ${p.note[0]} ${LIST_DATE} tarihli Arso fiyat listesine göre satışta ${n} daire var; fiyatlar ${usd(min)}’dan başlıyor.`,
    desc: `${p.name} Altıntaş (Arso Group): ${p.total} daireli havuzlu site, ${p.done[0]}. Satışta ${R} daireler, ${usd(min)}’dan. Güncel liste ve yerinde gösterim: ACC HOMES.`,
    badges: [['💵', `${usd(min)}’dan`, `${LIST_DATE} Arso fiyat listesi`], ['🏗️', p.ready ? 'Teslim edildi' : '2027 teslim', p.done[0]], ['🔑', `${n} daire satışta`, `${p.total} dairelik site · ${R}`]],
    badgeNote: `${p.pay ? p.pay[0] + ' ' : ''}Fiyatlar Arso Group’un ${LIST_DATE} tarihli canlı fiyat listesindendir ve dolar cinsindendir; kat, cephe ve bahçe/teras alanına göre değişir. Arso projelerinde satışlar hızlı ilerler; güncel stok, ödeme seçenekleri ve yerinde gösterim için ACC HOMES’a danışın.`,
    walk: dTr || undefined,
    seoTitle: `${p.name} Altıntaş | Arso Group Satılık ${R}`,
    faq: [
      [`${p.name} nerede?`, `Antalya Aksu ilçesi Altıntaş’tadır. ${LOC[0]}`],
      [`${p.name} teslim ne zaman?`, `${p.name} ${p.done[0]}.${p.pay ? ' ' + p.pay[0] : ''}`],
      [`${p.name} projesinde hangi daireler satışta?`, `${LIST_DATE} itibarıyla ${n} daire: ${U.map((u) => `${u[3]} adet ${u[0]} (${m2(u)} net)`).join(', ')}.`],
      [`${p.name} fiyatları ne kadar?`, `${U.map((u) => `${u[0]} ${u[4] === u[5] ? usd(u[4]) : `${usd(u[4])} – ${usd(u[5])}`}`).join('; ')}.${citTr}`],
      [`${p.name} projesinde hangi sosyal olanaklar var?`, `${p.ol.join(', ')}.`],
      ['Yabancılar satın alabilir mi?', `Evet. Yabancı alıcılar Altıntaş’ta tapu alabilir ve uygun koşullarda ikamet izni başvurusu yapabilir.${citTr} ACC HOMES, 12 dilde danışmanlık ve tapu sürecinde destek verir.`],
    ],
    tabs: [
      { id: 'konum', name: 'Konum', kicker: 'Altıntaş, Aksu', text: LOC[0], units: ['Altıntaş, Aksu', 'Havalimanına yakın', 'Lara–Kundu sahillerine yakın'], feats: [] },
      { id: 'daire', name: 'Daireler', kicker: R, text: `Satışta ${n} daire: ${U.map((u) => `${u[3]} adet ${u[0]} (${m2(u)} net)`).join(', ')}.`, units: U.map((u) => `${u[0]} · ${m2(u)} net`), feats: [] },
      { id: 'yasam', name: 'Sosyal Alanlar', kicker: `${p.total} dairelik site`, text: p.note[0], units: p.ol.slice(0, 3), feats: p.ol.slice(3, 6) },
    ],
    featuresTitle: 'Sosyal Olanaklar', features: p.ol.map((t) => ['✓', t]),
    phasesTitle: 'Satıştaki Daireler ve Fiyatlar',
    phases: U.map((u, i) => ({ tag: rk(u[0]), name: u[0][0].toUpperCase() + u[0].slice(1), status: `${m2(u)} net · ${u[3]} daire satışta`, items: [u[4] === u[5] ? 'Listede tek fiyat' : `${usd(u[4])} – ${usd(u[5])}`], price: u[4] === u[5] ? usd(u[4]) : `${usd(u[4])}’dan`, hot: i === 0 })),
    progress: { title: 'Proje Durumu', text: `${p.name}: ${p.total} daire, ${p.done[0]}. Görseller proje sahibinin tanıtım çalışmasıdır.` },
    devTitle: 'Arso Group × ACC HOMES', devText: DEVT[0],
    locTitle: 'Konum', locText: 'Altıntaş, Aksu / Antalya.', mapQuery: 'Altıntaş, Aksu, Antalya',
    cta: `${p.name} projesinde satıştaki daireler, güncel fiyat ve yerinde gösterim için ACC HOMES ile iletişime geçin.`,
    contacts: [],
  });
  const build = (L) => {
    const [i0, t, curr, ol, nt, dn, lc, dv] = L === 'en' ? [1, (u) => u[1], usdEn, p.olEn, p.note[1], p.done[1], LOC[1], DEVT[1]] : [2, (u) => u[2], usdRu, p.olRu, p.note[2], p.done[2], LOC[2], DEVT[2]];
    const en = L === 'en';
    const m2l = (u) => m2(u, en ? 'm²' : 'м²');
    const list = U.map((u) => en ? `${u[3]} × ${t(u)} (${m2l(u)} net)` : `${u[3]} × ${t(u)} (${m2l(u)} нетто)`).join(', ');
    return {
      area: en ? 'Altıntaş · Aksu' : 'Алтынташ · Аксу',
      title: en ? `${p.name} Altıntaş: ${R} Apartments for Sale by Arso Group` : `${p.name} Алтынташ: квартиры ${R} от Arso Group`,
      eyebrow: en ? 'Altıntaş · Aksu · Arso Group' : 'Алтынташ · Аксу · Arso Group',
      sub: en ? `${p.name} is a ${p.total}-flat project by Arso Group in Altıntaş, Antalya, ${dn}. ${nt} According to Arso’s price list of ${LIST_DATE}, ${n} flats are available, from ${curr(min)}.` : `${p.name} — проект Arso Group на ${p.total} квартир в Алтынташе (Анталья), ${dn}. ${nt} По прайс-листу Arso от ${LIST_DATE} в продаже ${n} квартир, цены от ${curr(min)}.`,
      desc: en ? `${p.name} Altıntaş by Arso Group: a ${p.total}-flat complex with pools, ${dn}. ${R} flats for sale from ${curr(min)}.` : `${p.name} в Алтынташе от Arso Group: комплекс на ${p.total} квартир с бассейнами, ${dn}. Квартиры ${R} от ${curr(min)}.`,
      badges: en ? [['💵', `From ${curr(min)}`, `Arso price list ${LIST_DATE}`], ['🏗️', p.ready ? 'Delivered' : 'Handover 2027', dn], ['🔑', `${n} available`, `${p.total}-flat complex · ${R}`]] : [['💵', `От ${curr(min)}`, `прайс-лист Arso ${LIST_DATE}`], ['🏗️', p.ready ? 'Сдан' : 'Сдача в 2027', dn], ['🔑', `В продаже: ${n}`, `комплекс на ${p.total} квартир · ${R}`]],
      badgeNote: en ? `${p.pay ? p.pay[1] + ' ' : ''}Prices are from Arso Group’s live price list of ${LIST_DATE}, in US dollars, and vary by floor, aspect and garden or terrace size. Arso units sell fast; ask ACC HOMES for current availability, payment options and viewings.` : `${p.pay ? p.pay[2] + ' ' : ''}Цены из актуального прайс-листа Arso Group от ${LIST_DATE}, в долларах США; зависят от этажа, стороны и площади сада или террасы. Квартиры Arso продаются быстро; наличие, варианты оплаты и показ уточняйте в ACC HOMES.`,
      walk: p.dist ? p.dist.map((d) => [d[0], en ? d[3] : d[4], en ? d[2].replace(',', '.') : d[2]]) : undefined,
      seoTitle: en ? `${p.name} Altıntaş | Arso Group Apartments for Sale` : `${p.name} Алтынташ | Квартиры Arso Group`,
      faq: en ? [
        [`Where is ${p.name}?`, `In Altıntaş, Aksu, Antalya. ${lc}`],
        [`When is ${p.name} delivered?`, `${p.name} was ${dn}.`.replace('was handover in', 'has handover in') + (p.pay ? ' ' + p.pay[1] : '')],
        [`Which flats are available at ${p.name}?`, `As of ${LIST_DATE}, ${n} flats: ${list}.`],
        [`What are the prices at ${p.name}?`, `${U.map((u) => `${t(u)} ${u[4] === u[5] ? curr(u[4]) : `${curr(u[4])} – ${curr(u[5])}`}`).join('; ')}.${citEn}`],
        [`What facilities does ${p.name} have?`, `${ol.join(', ')}.`],
        ['Can foreigners buy?', `Yes. Foreign buyers can take a title deed in Altıntaş and, where conditions are met, apply for a residence permit.${citEn} ACC HOMES advises in 12 languages and supports the title deed process.`],
      ] : [
        [`Где находится ${p.name}?`, `В Алтынташе, Аксу, Анталья. ${lc}`],
        [`Когда сдача ${p.name}?`, `${p.name}: ${dn}.${p.pay ? ' ' + p.pay[2] : ''}`],
        [`Какие квартиры в продаже в ${p.name}?`, `На ${LIST_DATE}: ${n} квартир: ${list}.`],
        [`Какие цены в ${p.name}?`, `${U.map((u) => `${t(u)} ${u[4] === u[5] ? curr(u[4]) : `${curr(u[4])} – ${curr(u[5])}`}`).join('; ')}.${citRu}`],
        [`Какая инфраструктура в ${p.name}?`, `${ol.join(', ')}.`],
        ['Могут ли иностранцы купить?', `Да. Иностранцы могут оформить тапу в Алтынташе и при соблюдении условий подать на вид на жительство.${citRu} ACC HOMES консультирует на 12 языках и сопровождает оформление тапу.`],
      ],
      tabs: [
        { id: 'konum', name: en ? 'Location' : 'Расположение', kicker: en ? 'Altıntaş, Aksu' : 'Алтынташ, Аксу', text: lc, units: en ? ['Altıntaş, Aksu', 'Close to the airport', 'Close to Lara–Kundu beaches'] : ['Алтынташ, Аксу', 'Рядом с аэропортом', 'Рядом с пляжами Лары и Кунду'], feats: [] },
        { id: 'daire', name: en ? 'Apartments' : 'Квартиры', kicker: R, text: en ? `${n} flats available: ${list}.` : `В продаже ${n} квартир: ${list}.`, units: U.map((u) => `${t(u)} · ${m2l(u)} ${en ? 'net' : 'нетто'}`), feats: [] },
        { id: 'yasam', name: en ? 'Facilities' : 'Инфраструктура', kicker: en ? `${p.total}-flat complex` : `комплекс на ${p.total} квартир`, text: nt, units: ol.slice(0, 3), feats: ol.slice(3, 6) },
      ],
      featuresTitle: en ? 'Facilities' : 'Инфраструктура', features: ol.map((x) => ['✓', x]),
      phasesTitle: en ? 'Available Flats and Prices' : 'Квартиры в продаже и цены',
      phases: U.map((u, i) => ({ tag: rk(u[0]), name: t(u)[0].toUpperCase() + t(u).slice(1), status: en ? `${m2l(u)} net · ${u[3]} available` : `${m2l(u)} нетто · в продаже: ${u[3]}`, items: [u[4] === u[5] ? (en ? 'Single list price' : 'Единая цена по прайсу') : `${curr(u[4])} – ${curr(u[5])}`], price: u[4] === u[5] ? curr(u[4]) : (en ? `From ${curr(u[4])}` : `От ${curr(u[4])}`), hot: i === 0 })),
      progress: { title: en ? 'Project Status' : 'Статус проекта', text: en ? `${p.name}: ${p.total} flats, ${dn}. Visuals are the developer’s marketing material.` : `${p.name}: ${p.total} квартир, ${dn}. Изображения — рекламные материалы застройщика.` },
      devTitle: 'Arso Group × ACC HOMES', devText: dv,
      locTitle: en ? 'Location' : 'Расположение', locText: en ? 'Altıntaş, Aksu, Antalya.' : 'Алтынташ, Аксу, Анталья.', mapQuery: 'Altıntaş, Aksu, Antalya',
      cta: en ? `Contact ACC HOMES for available flats, current prices and a viewing at ${p.name}.` : `Свяжитесь с ACC HOMES, чтобы узнать о свободных квартирах, актуальных ценах и показе в ${p.name}.`,
    };
  };
  ARSO_EN[key] = build('en');
  ARSO_RU[key] = build('ru');
}
