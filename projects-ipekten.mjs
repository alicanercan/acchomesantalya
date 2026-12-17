// İpekten Mimarlık | İnşaat projeleri (TR + EN + RU) ve İpekten Mimarlık hub sayfası. 17.12.2026
// Kaynak: İpekten Mimarlık'ın ACC HOMES ile paylaştığı OneDrive klasörü — Berra Port 05.12.2026 fiyat listesi ve broşürü,
// Berra City broşürü (fiyat listesi 22.07.2025 tarihli olduğu için sitede fiyat yazılmaz). Şantiye fotoğrafları İpekten'in paylaşımıdır.
// Telefon, ada/parsel, tam adres yazılmaz. RU proje metinleri çeviri belleğine IPK_RU'dan yazılır.
import fs from 'node:fs';

const IMGS = JSON.parse(fs.readFileSync(new URL('./data/ipekten-imgs.json', import.meta.url), 'utf8'));
const DEV = 'İpekten Mimarlık';
const tl = (n, sep) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep);
const F = [(n) => tl(n, '.') + ' TL', (n) => 'TRY ' + tl(n, ','), (n) => tl(n, ' ') + ' TL'];

// units: [tip TR, tip EN, tip RU, min TL, max TL, min m², max m², müsait adet]  (fiyat 0 = danışın)
const P = {
  ipberraport: {
    slug: 'berra-port-sarisu-konyaalti', name: 'Berra Port', list: '05.12.2026',
    reg: 'konyaalti', place: ['Sarısu, Konyaaltı', 'Sarısu, Konyaaltı', 'Сарысу, Коньяалты'], map: 'Sarısu, Konyaaltı, Antalya',
    st: ['İnşaatı süren proje', 'Under construction', 'Строится'],
    units: [['2+1 daire', 'two-bedroom flat', 'квартира 2+1', 8750000, 8750000, 64, 85, 4], ['3+1 dubleks', 'three-bedroom duplex', 'дуплекс 3+1', 14850000, 14850000, 136, 136, 1], ['4+1 dubleks', 'four-bedroom duplex', 'дуплекс 4+1', 15850000, 15850000, 143, 150, 2], ['4+1 çatı dubleksi', 'four-bedroom penthouse duplex', 'пентхаус-дуплекс 4+1', 15850000, 15850000, 143, 143, 1]],
    note: ['Konyaaltı Sarısu’da, 2.089 m² arsa üzerinde 40 daire ve 2 mağazadan oluşan konut projesi. Yeni hastaneye yaklaşık 100 m, denize yaklaşık 2 km mesafede; 1+1’den 4+1’e daireler, dubleks loft ve çatı dubleksleri bulunuyor.', 'A residential project of 40 flats and 2 shops on a 2,089 m² plot in Sarısu, Konyaaltı. About 100 m from the new hospital and about 2 km from the sea, with flats from one to four bedrooms, loft duplexes and penthouse duplexes.', 'Жилой проект из 40 квартир и 2 магазинов на участке 2 089 м² в районе Сарысу (Коньяалты). Около 100 м до новой больницы и около 2 км до моря; квартиры от 1+1 до 4+1, лофт-дуплексы и пентхаусы-дуплексы.'],
    ol: ['Yeni hastaneye yaklaşık 100 m', 'Denize yaklaşık 2 km', 'Yüzme havuzu', 'Kapalı otopark', 'Yerden ısıtma', '3’lü ankastre set', 'Elektrikli panjur', 'Lake iç kapılar', 'Kazıklı temel', 'Dubleks loft ve çatı dubleksi seçenekleri'],
    olEn: ['About 100 m to the new hospital', 'About 2 km to the sea', 'Swimming pool', 'Covered car park', 'Underfloor heating', 'Built-in appliance set (oven, hob, extractor)', 'Electric shutters', 'Lacquered interior doors', 'Pile foundation', 'Loft duplex and penthouse duplex options'],
    olRu: ['Около 100 м до новой больницы', 'Около 2 км до моря', 'Бассейн', 'Крытый паркинг', 'Тёплый пол', 'Встроенная техника (духовка, варочная панель, вытяжка)', 'Электрические ставни', 'Лакированные межкомнатные двери', 'Свайный фундамент', 'Лофт-дуплексы и пентхаусы-дуплексы'],
    prog: ['Şantiye fotoğrafları İpekten Mimarlık’ın Aralık 2026’da paylaştığı görsellerdir; kaba inşaat ve cephe büyük ölçüde tamamlanmış durumda. Teslim tarihi için ACC HOMES’a danışın.', 'Site photos were shared by İpekten Mimarlık in December 2026; the structure and façade are largely complete. Ask ACC HOMES for the delivery date.', 'Фотографии стройки предоставлены İpekten Mimarlık в декабре 2026; каркас и фасад в основном завершены. Срок сдачи уточняйте в ACC HOMES.'],
  },
  ipberracity: {
    slug: 'berra-city-altintas', name: 'Berra City', list: '',
    reg: 'aksu', place: ['Altıntaş, Aksu', 'Altıntaş, Aksu', 'Алтынташ, Аксу'], map: 'Altıntaş, Aksu, Antalya',
    st: ['İnşaatı süren proje · teslim Mayıs 2027', 'Under construction · delivery May 2027', 'Строится · сдача в мае 2027'],
    units: [['2+1 daire', 'two-bedroom flat', 'квартира 2+1', 0, 0, 80, 82, 0], ['3+1 daire', 'three-bedroom flat', 'квартира 3+1', 0, 0, 106, 155, 0], ['4+1 bahçeli loft dubleks', 'four-bedroom garden loft duplex', 'лофт-дуплекс 4+1 с садом', 0, 0, 170, 170, 0]],
    note: ['Altıntaş’ta, 40 metrelik yola cepheli, 8.288 m² arsa üzerinde 80 daire ve 10 mağazadan oluşan site. Özel bahçeli loft daireler; açık havuz ve çocuk havuzu, spor salonu ve spa, basketbol sahası, yürüyüş yolu ve elektrikli araç şarj istasyonu bulunuyor. Planlanan teslim Mayıs 2027.', 'A complex of 80 flats and 10 shops on an 8,288 m² plot facing a 40-metre road in Altıntaş. Loft flats with private gardens; an outdoor pool and children’s pool, gym and spa, basketball court, walking path and electric vehicle charging. Planned delivery May 2027.', 'Комплекс из 80 квартир и 10 магазинов на участке 8 288 м² на 40-метровой дороге в Алтынташе. Лофт-квартиры с собственным садом; открытый и детский бассейны, фитнес и спа, баскетбольная площадка, прогулочная дорожка и зарядка для электромобилей. Плановая сдача — май 2027.'],
    ol: ['40 metrelik yola cephe', 'Özel bahçeli loft daireler', 'Açık havuz ve çocuk havuzu', 'Spor salonu ve spa', 'Basketbol sahası ve çocuk oyun alanı', 'Yürüyüş yolu, peyzaj alanı ve ateş çemberi', 'Kapalı ve açık otopark', 'Elektrikli araç şarj istasyonu', 'Yerden ısıtma'],
    olEn: ['Facing a 40-metre road', 'Loft flats with private gardens', 'Outdoor pool and children’s pool', 'Gym and spa', 'Basketball court and children’s playground', 'Walking path, landscaping and fire pit', 'Covered and open parking', 'Electric vehicle charging station', 'Underfloor heating'],
    olRu: ['Фасад на 40-метровую дорогу', 'Лофт-квартиры с собственным садом', 'Открытый и детский бассейны', 'Фитнес-зал и спа', 'Баскетбольная и детская площадки', 'Прогулочная дорожка, озеленение и костровая зона', 'Крытая и открытая парковка', 'Зарядка для электромобилей', 'Тёплый пол'],
    prog: ['Görsel İpekten Mimarlık’ın tanıtım çalışmasıdır. Güncel fiyat listesi ve müsait daireler için ACC HOMES’a danışın.', 'The visual is İpekten Mimarlık’s marketing material. Ask ACC HOMES for the current price list and available flats.', 'Изображение — рекламный материал İpekten Mimarlık. Актуальный прайс-лист и свободные квартиры уточняйте в ACC HOMES.'],
  },
};

const DEVT = ['İpekten Mimarlık | İnşaat, Konyaaltı merkezli bir mimarlık ve inşaat firmasıdır. Antalya’da Berra ve Myra markalı konut projeleri geliştirir: Berra Port (Sarısu), Berra City (Altıntaş), Berra Life (Hurma), Myra Park (Döşemealtı), Myra Taş (Altıntaş) ve Myra Port Villa (Side). ACC HOMES International Real Estate, İpekten projelerinde alıcılara fiyat listesi, daire seçimi, yerinde gösterim ve tapu sürecinde destek verir.', 'İpekten Mimarlık | İnşaat is an architecture and construction firm based in Konyaaltı, Antalya. It develops residential projects under the Berra and Myra names: Berra Port (Sarısu), Berra City (Altıntaş), Berra Life (Hurma), Myra Park (Döşemealtı), Myra Taş (Altıntaş) and Myra Port Villa (Side). ACC HOMES International Real Estate supports buyers with price lists, unit selection, viewings and the title deed process for İpekten projects.', 'İpekten Mimarlık | İnşaat — архитектурно-строительная компания из Коньяалты (Анталья). Развивает жилые проекты под марками Berra и Myra: Berra Port (Сарысу), Berra City (Алтынташ), Berra Life (Хурма), Myra Park (Дёшемеалты), Myra Taş (Алтынташ) и Myra Port Villa (Сиде). ACC HOMES International Real Estate помогает покупателям с прайс-листами, выбором квартиры, показом и оформлением тапу.'];
const REG = {
  konyaalti: ['Sarısu, Konyaaltı’nın batı ucunda, Antalya Limanı ile Sarısu sahili arasında gelişen bir bölgedir. Yeni hastane, Tünektepe teleferiği ve Konyaaltı sahiline kısa mesafededir; şehir merkezine ana yol bağlantısı vardır.', 'Sarısu is a growing area at the western end of Konyaaltı, between Antalya Port and Sarısu beach. The new hospital, the Tünektepe cable car and Konyaaltı beach are close by, with a main-road link to the city centre.', 'Сарысу — развивающийся район на западе Коньяалты, между портом Антальи и пляжем Сарысу. Рядом новая больница, канатная дорога Тюнектепе и пляж Коньяалты; удобный выезд к центру города.'],
  aksu: ['Altıntaş, Aksu ilçesinde, Lara sahili ile Antalya Havalimanı arasında yeni konut projeleriyle hızla gelişen bir bölgedir. Lara plajlarına ve havalimanına kısa sürede ulaşılır.', 'Altıntaş, in the Aksu district between Lara beach and Antalya Airport, is a fast-growing area of new residential projects, with quick access to the Lara beaches and the airport.', 'Алтынташ (район Аксу) между пляжем Лара и аэропортом Антальи — быстро развивающийся район новых жилых проектов; пляжи Лары и аэропорт совсем рядом.'],
};
const REGN = { konyaalti: ['Konyaaltı · Sarısu', 'Konyaaltı · Sarısu', 'Коньяалты · Сарысу'], aksu: ['Aksu · Altıntaş', 'Aksu · Altıntaş', 'Аксу · Алтынташ'] };
const FOREIGN = ['Evet, yabancı alıcılar Türkiye’de tapu alabilir. İkamet izni ve vatandaşlık uygunluğu tapu ve lisanslı değerleme raporuna göre belirlenir. ACC HOMES, 12 dilde danışmanlık ve tapu sürecinde destek verir.', 'Yes, foreign buyers can take a title deed in Turkey. Residence permit and citizenship eligibility depend on the title deed and a licensed valuation report. ACC HOMES advises in 12 languages and supports the title deed process.', 'Да, иностранцы могут оформить тапу в Турции. Право на ВНЖ и гражданство зависит от тапу и лицензированного отчёта об оценке. ACC HOMES консультирует на 12 языках и сопровождает оформление тапу.'];

const img = (key, n) => `/img/${key}/${n}.webp`;
const range = (u) => (u[5] === u[6] ? `${u[5]}` : `${u[5]}–${u[6]}`);
const tagOf = (u) => u[0].match(/^\d\+\d/)[0];

export const IPK_TR = [];
export const IPK_EN = {};
export const IPK_RU = {};

for (const [key, p] of Object.entries(P)) {
  const U = p.units; const priced = U.filter((u) => u[3]); const min = priced.length ? Math.min(...priced.map((u) => u[3])) : 0; const cnt = U.reduce((a, u) => a + u[7], 0);
  const imgs = IMGS[key] || []; const hero = imgs.length ? img(key, imgs[0]) : undefined; const gal = imgs.slice(1).map((i) => img(key, i));
  const prc = (u, L) => (!u[3] ? ['Fiyat için danışın', 'Price on request', 'Цена по запросу'][L] : u[3] === u[4] ? F[L](u[3]) : `${F[L](u[3])} – ${F[L](u[4])}`);
  const fromTr = min ? `${F[0](min)}’den` : 'fiyat için danışın';
  const R = [...new Set(U.map(tagOf))].join(', ');
  const unitsTr = U.map((u) => `${u[0]} (${range(u)} m²)`).join(', ');
  const rg = REGN[p.reg];
  IPK_TR.push({
    key, slug: p.slug, name: p.name, area: p.place[0], developer: DEV,
    card: `${p.name}, İpekten Mimarlık’ın ${p.place[0]} projesi. ${R} daireler${min ? `, fiyatlar ${fromTr}` : ', fiyat için danışın'}.`,
    cardEn: `${p.name} by İpekten Mimarlık in ${p.place[1]}. ${R} flats${min ? ` from ${F[1](min)}` : ', price on request'}.`,
    cover: hero, media: { hero, gallery: gal },
    title: `${p.name} ${p.place[0]}: Satılık ${R} Daireler`,
    eyebrow: `${p.place[0]} · İpekten Mimarlık`,
    sub: `${p.name}, İpekten Mimarlık tarafından Antalya ${p.place[0]} bölgesinde geliştirilen konut projesidir. ${p.note[0]}${min ? ` ${p.list} tarihli fiyat listesine göre ${cnt} daire satışta ve fiyatlar ${fromTr} başlıyor.` : ''}`,
    desc: `${p.name} ${p.place[0]} (İpekten Mimarlık): satılık ${R} daireler${min ? `, ${fromTr}` : ''}. Fiyat listesi, özellikler ve yerinde gösterim: ACC HOMES.`,
    badges: [['💵', min ? fromTr : 'Fiyat için danışın', min ? `${p.list} fiyat listesi` : 'Güncel liste için danışın'], ['🏗️', p.st[0], 'İpekten Mimarlık'], ['🔑', `${R} daireler`, `${Math.min(...U.map((u) => u[5]))}–${Math.max(...U.map((u) => u[6]))} m²`]],
    badgeNote: min ? `Fiyatlar İpekten Mimarlık’ın ${p.list} tarihli fiyat listesinden alınmıştır (Türk lirası); stok ve fiyatlar değişebilir. Güncel stok, ödeme seçenekleri ve yerinde gösterim için ACC HOMES’a danışın.` : 'Güncel fiyat listesi, müsait daireler, ödeme seçenekleri ve yerinde gösterim için ACC HOMES’a danışın.',
    seoTitle: `${p.name} ${p.place[0]} | İpekten Mimarlık Satılık ${R}`,
    faq: [
      [`${p.name} nerede?`, `Antalya’da, ${p.place[0]} bölgesindedir. ${REG[p.reg][0]}`],
      [`${p.name} hangi firmanın projesi?`, `${p.name}, Konyaaltı merkezli İpekten Mimarlık | İnşaat’ın projesidir.`],
      [`${p.name} projesinde hangi daireler var?`, `${unitsTr}.`],
      [`${p.name} fiyatları ne kadar?`, min ? `${U.map((u) => `${u[0]} ${prc(u, 0)}`).join('; ')}. Fiyatlar ${p.list} tarihli listedendir; güncel liste için ACC HOMES’a danışın.` : 'Güncel fiyat listesi ve müsait daireler için ACC HOMES’a danışın.'],
      [`${p.name} projesinde hangi özellikler var?`, `${p.ol.join(', ')}.`],
      ['Yabancılar satın alabilir mi?', FOREIGN[0]],
    ],
    tabs: [
      { id: 'konum', name: 'Konum', kicker: p.place[0], text: REG[p.reg][0], units: [p.place[0], p.ol[0], p.ol[1]], feats: [] },
      { id: 'daire', name: 'Daireler', kicker: R, text: `Daire seçenekleri: ${unitsTr}.`, units: U.map((u) => `${u[0]} · ${range(u)} m²${u[7] ? ` · ${u[7]} adet` : ''}`), feats: [] },
      { id: 'yasam', name: 'Özellikler', kicker: p.st[0], text: p.note[0], units: p.ol.slice(0, 3), feats: p.ol.slice(3, 7) },
    ],
    featuresTitle: 'Proje ve Daire Özellikleri', features: p.ol.map((t) => ['✓', t]),
    phasesTitle: 'Daire Tipleri ve Fiyatlar',
    phases: U.map((u, i) => ({ tag: tagOf(u), name: u[0].replace(/^./, (c) => c.toUpperCase()), status: `${range(u)} m²${u[7] ? ` · ${u[7]} satışta` : ''}`, items: [u[3] ? 'Kat ve cepheye göre' : 'Güncel liste için danışın'], price: prc(u, 0), hot: i === 0 })),
    progress: { title: 'Proje Durumu', text: `${p.name}: ${p.st[0]}. ${p.prog[0]}` },
    devTitle: 'İpekten Mimarlık × ACC HOMES', devText: DEVT[0],
    locTitle: 'Konum', locText: `${p.place[0]} / Antalya.`, mapQuery: p.map,
    cta: `${p.name} projesinde daire seçenekleri, güncel fiyat ve yerinde gösterim için ACC HOMES ile iletişime geçin.`,
    contacts: [],
  });
  const build = (L) => {
    const en = L === 'en'; const li = en ? 1 : 2; const t = (u) => u[li]; const ol = en ? p.olEn : p.olRu; const m = en ? 'm²' : 'м²';
    const list = U.map((u) => `${t(u)} (${range(u)} ${m})`).join(', ');
    const from = min ? (en ? `from ${F[1](min)}` : `от ${F[2](min)}`) : (en ? 'price on request' : 'цена по запросу');
    return {
      area: p.place[li],
      title: en ? `${p.name} ${p.place[1]}: ${R} Apartments for Sale` : `${p.name} ${p.place[2]}: квартиры ${R} в продаже`,
      eyebrow: `${p.place[li]} · İpekten Mimarlık`,
      sub: en ? `${p.name} is a residential project by İpekten Mimarlık in ${p.place[1]}, Antalya. ${p.note[1]}${min ? ` According to the price list of ${p.list}, ${cnt} flats are available and prices start ${from}.` : ''}` : `${p.name} — жилой проект İpekten Mimarlık в районе ${p.place[2]} (Анталья). ${p.note[2]}${min ? ` По прайс-листу от ${p.list} в продаже ${cnt} квартир, цены ${from}.` : ''}`,
      desc: en ? `${p.name}, ${p.place[1]} (İpekten Mimarlık): ${R} apartments for sale, ${from}. Prices, features and viewings with ACC HOMES.` : `${p.name}, ${p.place[2]} (İpekten Mimarlık): квартиры ${R}, ${from}. Цены, характеристики и показ — ACC HOMES.`,
      badges: en ? [['💵', min ? `From ${F[1](min)}` : 'Price on request', min ? `Price list ${p.list}` : 'Ask for the current list'], ['🏗️', p.st[1], 'İpekten Mimarlık'], ['🔑', `${R} flats`, `${Math.min(...U.map((u) => u[5]))}–${Math.max(...U.map((u) => u[6]))} m²`]] : [['💵', min ? `От ${F[2](min)}` : 'Цена по запросу', min ? `прайс-лист ${p.list}` : 'актуальный список по запросу'], ['🏗️', p.st[2], 'İpekten Mimarlık'], ['🔑', `квартиры ${R}`, `${Math.min(...U.map((u) => u[5]))}–${Math.max(...U.map((u) => u[6]))} м²`]],
      badgeNote: en ? (min ? `Prices are taken from İpekten Mimarlık’s price list of ${p.list} (Turkish lira); availability and prices may change. Ask ACC HOMES for current availability, payment options and viewings.` : 'Ask ACC HOMES for the current price list, available flats, payment options and viewings.') : (min ? `Цены взяты из прайс-листа İpekten Mimarlık от ${p.list} (турецкие лиры); наличие и цены могут меняться. Наличие, условия оплаты и показ уточняйте в ACC HOMES.` : 'Актуальный прайс-лист, свободные квартиры, условия оплаты и показ — в ACC HOMES.'),
      seoTitle: en ? `${p.name} ${p.place[1]} | İpekten Mimarlık ${R} for Sale` : `${p.name} ${p.place[2]} | İpekten Mimarlık ${R}`,
      faq: en ? [
        [`Where is ${p.name}?`, `In ${p.place[1]}, Antalya. ${REG[p.reg][1]}`],
        [`Who is the developer of ${p.name}?`, `${p.name} is a project by İpekten Mimarlık | İnşaat, based in Konyaaltı.`],
        [`Which flats does ${p.name} offer?`, `${list}.`],
        [`What are the prices at ${p.name}?`, min ? `${U.map((u) => `${t(u)} ${prc(u, 1)}`).join('; ')}. Prices are from the list of ${p.list}; ask ACC HOMES for the current list.` : 'Ask ACC HOMES for the current price list and available flats.'],
        [`What features does ${p.name} have?`, `${ol.join(', ')}.`],
        ['Can foreigners buy?', FOREIGN[1]],
      ] : [
        [`Где находится ${p.name}?`, `${p.place[2]}, Анталья. ${REG[p.reg][2]}`],
        [`Кто застройщик ${p.name}?`, `${p.name} — проект İpekten Mimarlık | İnşaat из Коньяалты.`],
        [`Какие квартиры есть в ${p.name}?`, `${list}.`],
        [`Какие цены в ${p.name}?`, min ? `${U.map((u) => `${t(u)} ${prc(u, 2)}`).join('; ')}. Цены по прайс-листу от ${p.list}; актуальный список уточняйте в ACC HOMES.` : 'Актуальный прайс-лист и свободные квартиры уточняйте в ACC HOMES.'],
        [`Какие особенности у ${p.name}?`, `${ol.join(', ')}.`],
        ['Могут ли иностранцы купить?', FOREIGN[2]],
      ],
      tabs: [
        { id: 'konum', name: en ? 'Location' : 'Расположение', kicker: p.place[li], text: REG[p.reg][li], units: [p.place[li], ol[0], ol[1]], feats: [] },
        { id: 'daire', name: en ? 'Apartments' : 'Квартиры', kicker: R, text: en ? `Options: ${list}.` : `Варианты: ${list}.`, units: U.map((u) => `${t(u)} · ${range(u)} ${m}${u[7] ? ` · ${u[7]}` : ''}`), feats: [] },
        { id: 'yasam', name: en ? 'Features' : 'Особенности', kicker: p.st[li], text: p.note[li], units: ol.slice(0, 3), feats: ol.slice(3, 7) },
      ],
      featuresTitle: en ? 'Project and Apartment Features' : 'Особенности проекта и квартир', features: ol.map((x) => ['✓', x]),
      phasesTitle: en ? 'Flat Types and Prices' : 'Типы квартир и цены',
      phases: U.map((u, i) => ({ tag: tagOf(u), name: t(u).replace(/^./, (c) => c.toUpperCase()), status: `${range(u)} ${m}${u[7] ? (en ? ` · ${u[7]} available` : ` · в продаже: ${u[7]}`) : ''}`, items: [u[3] ? (en ? 'Depending on floor and aspect' : 'В зависимости от этажа и стороны') : (en ? 'Ask for the current list' : 'Актуальный список по запросу')], price: prc(u, li), hot: i === 0 })),
      progress: { title: en ? 'Project Status' : 'Статус проекта', text: `${p.name}: ${p.st[li]}. ${p.prog[li]}` },
      devTitle: 'İpekten Mimarlık × ACC HOMES', devText: DEVT[li],
      locTitle: en ? 'Location' : 'Расположение', locText: en ? `${p.place[1]}, Antalya.` : `${p.place[2]}, Анталья.`, mapQuery: p.map,
      cta: en ? `Contact ACC HOMES for available flats, current prices and a viewing at ${p.name}.` : `Свяжитесь с ACC HOMES, чтобы узнать о свободных квартирах, актуальных ценах и показе в ${p.name}.`,
    };
  };
  IPK_EN[key] = build('en');
  IPK_RU[key] = build('ru');
}

const minOf = (k) => { const m = Math.min(...P[k].units.filter((u) => u[3]).map((u) => u[3])); return isFinite(m) ? m : 0; };
const pr = (L) => Object.fromEntries(Object.keys(P).map((k) => [k, minOf(k) ? [`${F[0](minOf(k))}’den`, `from ${F[1](minOf(k))}`, `от ${F[2](minOf(k))}`][L] : ['Fiyat için danışın', 'Price on request', 'Цена по запросу'][L]]));
export const IPK_HUB = {
  slug: 'ipekten-mimarlik-projeleri', dev: 'İpekten Mimarlık',
  cover: '/img/ipberracity/berra-city-altintas-render.webp',
  groups: [{ k: 'konyaalti', keys: ['ipberraport'] }, { k: 'aksu', keys: ['ipberracity'] }],
  regName: REGN, regText: REG,
  price: { tr: pr(0), en: pr(1), ru: pr(2) },
  ruCard: Object.fromEntries(Object.entries(P).map(([k, p]) => [k, p.note[2]])),
  st: Object.fromEntries(Object.entries(P).map(([k, p]) => [k, p.st])),
  t: {
    tr: {
      title: 'İpekten Mimarlık Projeleri | Berra Port, Berra City',
      desc: 'İpekten Mimarlık | İnşaat projeleri: Berra Port (Sarısu, Konyaaltı) ve Berra City (Altıntaş). Fiyatlar, daire tipleri ve yerinde gösterim için ACC HOMES.',
      crumb: 'Projeler', h1: 'İpekten Mimarlık Projeleri',
      lead: DEVT[0],
      see: 'Projeyi incele',
      note: 'Berra Port fiyatları İpekten Mimarlık’ın 05.12.2026 tarihli fiyat listesinden alınmıştır. Berra City için güncel liste ACC HOMES’tan istenebilir.',
      buyT: 'Diğer İpekten projeleri', buy: 'Berra Life (Hurma, Konyaaltı), Myra Park (Döşemealtı), Myra Taş (Altıntaş) ve Myra Port Villa (Side) projeleri hakkında bilgi ve müsaitlik için ACC HOMES’a danışın.', pay: '',
      faqT: 'Sık sorulan sorular',
      faq: [
        ['İpekten Mimarlık’ın satıştaki projeleri hangileri?', 'Berra Port (Sarısu, Konyaaltı) ve Berra City (Altıntaş). Diğer projelerdeki müsaitlik için ACC HOMES’a danışın.'],
        ['Berra Port fiyatları ne kadar?', '05.12.2026 tarihli listeye göre 2+1 daireler 8.750.000 TL, 3+1 dubleks 14.850.000 TL, 4+1 dubleks ve çatı dubleksi 15.850.000 TL.'],
        ['Berra City ne zaman teslim edilecek?', 'İpekten Mimarlık’ın paylaştığı bilgiye göre planlanan teslim Mayıs 2027.'],
        ['Projeleri ACC HOMES ile nasıl gezebilirim?', 'Formu doldurun ya da WhatsApp’tan yazın; iş ortaklarımız projeleri sizinle birlikte yerinde gezer, güncel fiyat ve ödeme seçeneklerini paylaşır.'],
      ],
      cta: 'İpekten Mimarlık projelerinde müsait daireler ve güncel fiyatlar için ACC HOMES ile iletişime geçin.', ctaB: 'WhatsApp’tan yazın',
    },
    en: {
      title: 'İpekten Mimarlık Projects | Berra Port, Berra City',
      desc: 'İpekten Mimarlık | İnşaat projects in Antalya: Berra Port (Sarısu, Konyaaltı) and Berra City (Altıntaş). Prices, flat types and viewings with ACC HOMES.',
      crumb: 'Projects', h1: 'İpekten Mimarlık Projects',
      lead: DEVT[1],
      see: 'View the project',
      note: 'Berra Port prices are from İpekten Mimarlık’s price list of 05.12.2026. Ask ACC HOMES for the current Berra City list.',
      buyT: 'Other İpekten projects', buy: 'Ask ACC HOMES for information and availability at Berra Life (Hurma, Konyaaltı), Myra Park (Döşemealtı), Myra Taş (Altıntaş) and Myra Port Villa (Side).', pay: '',
      faqT: 'Frequently asked questions',
      faq: [
        ['Which İpekten Mimarlık projects are on sale?', 'Berra Port (Sarısu, Konyaaltı) and Berra City (Altıntaş). Ask ACC HOMES about availability in other projects.'],
        ['What are the prices at Berra Port?', 'According to the list of 05.12.2026: two-bedroom flats TRY 8,750,000, three-bedroom duplex TRY 14,850,000, four-bedroom duplexes and the penthouse duplex TRY 15,850,000.'],
        ['When will Berra City be delivered?', 'According to İpekten Mimarlık, delivery is planned for May 2027.'],
        ['How can I visit the projects with ACC HOMES?', 'Fill in the form or message us on WhatsApp; our partners will show you the projects on site and share current prices and payment options.'],
      ],
      cta: 'Contact ACC HOMES for available flats and current prices in İpekten Mimarlık projects.', ctaB: 'Message us on WhatsApp',
    },
    ru: {
      title: 'Проекты İpekten Mimarlık | Berra Port, Berra City',
      desc: 'Проекты İpekten Mimarlık | İnşaat в Анталье: Berra Port (Сарысу, Коньяалты) и Berra City (Алтынташ). Цены, типы квартир и показ — ACC HOMES.',
      crumb: 'Проекты', h1: 'Проекты İpekten Mimarlık',
      lead: DEVT[2],
      see: 'Смотреть проект',
      note: 'Цены Berra Port — по прайс-листу İpekten Mimarlık от 05.12.2026. Актуальный список Berra City — по запросу в ACC HOMES.',
      buyT: 'Другие проекты İpekten', buy: 'Информацию и наличие в проектах Berra Life (Хурма, Коньяалты), Myra Park (Дёшемеалты), Myra Taş (Алтынташ) и Myra Port Villa (Сиде) уточняйте в ACC HOMES.', pay: '',
      faqT: 'Частые вопросы',
      faq: [
        ['Какие проекты İpekten Mimarlık в продаже?', 'Berra Port (Сарысу, Коньяалты) и Berra City (Алтынташ). О наличии в других проектах спрашивайте ACC HOMES.'],
        ['Какие цены в Berra Port?', 'По списку от 05.12.2026: квартиры 2+1 — 8 750 000 TL, дуплекс 3+1 — 14 850 000 TL, дуплексы 4+1 и пентхаус-дуплекс — 15 850 000 TL.'],
        ['Когда сдача Berra City?', 'По данным İpekten Mimarlık, сдача планируется в мае 2027.'],
        ['Как посмотреть проекты с ACC HOMES?', 'Заполните форму или напишите в WhatsApp; наши партнёры покажут проекты на месте и пришлют актуальные цены и условия оплаты.'],
      ],
      cta: 'Свяжитесь с ACC HOMES, чтобы узнать о свободных квартирах и актуальных ценах в проектах İpekten Mimarlık.', ctaB: 'Написать в WhatsApp',
    },
  },
};
