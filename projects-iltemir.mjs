// İsmail İltemir Group — Nefes projeleri (TR + EN + RU) ve İsmail İltemir İnşaat hub sayfası. 13.12.2026
// Kaynak: Caner'in 13.12.2026'da ilettiği fiyat listesi, İsmail İltemir kataloğu (Nefes Bahçe) ve ismaililtemir.com (hakkımızda / projeler).
// Telefon, ada/parsel, tam adres yazılmaz. RU proje metinleri çeviri belleğine ILT_RU'dan yazılır; hub RU doğrudan.
import fs from 'node:fs';

const IMGS = JSON.parse(fs.readFileSync(new URL('./data/iltemir-imgs.json', import.meta.url), 'utf8'));
const LIST_DATE = '13.12.2026';
const DEV = 'İsmail İltemir Group';
const F = [(n) => n.toLocaleString('tr-TR') + ' TL', (n) => 'TRY ' + n.toLocaleString('en-US'), (n) => n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' TL'];
const AREA = ['Çankaya · Kepez', 'Çankaya · Kepez', 'Чанкая · Кепез'];
const MAPQ = 'Çankaya Mahallesi, Kepez, Antalya';

// units: [tip TR, tip EN, tip RU, min fiyat, max fiyat, brüt m²]  (fiyat yoksa 0)
const P = {
  nantalya: {
    slug: 'nefes-antalya-kepez-cankaya', name: 'Nefes Antalya',
    st: ['Tamamlanmış site', 'Completed complex', 'Сданный комплекс'],
    units: [['3+1 daire', 'three-bedroom flat', 'квартира 3+1', 18000000, 21000000, 173], ['4+1 daire', 'four-bedroom flat', 'квартира 4+1', 25000000, 25000000, 203], ['3+1 kral dairesi', 'three-bedroom penthouse (king flat)', 'королевская квартира 3+1', 31000000, 31000000, 310], ['4+2 daire', 'four-bedroom flat with two living rooms', 'квартира 4+2', 36000000, 36000000, 346]],
    note: ['Kepez Çankaya’da, yaklaşık 9.900 m² arsa üzerinde kurulu, tamamlanmış bir site. Açık ve kapalı havuzlar, şehir manzaralı fitness, sauna ve geniş sosyal alanlarıyla İltemir’in bölgedeki en kapsamlı projelerinden biri; dairelerde 3,5 m tavan yüksekliği.', 'A completed complex on a plot of about 9,900 m² in Çankaya, Kepez. With indoor and outdoor pools, a fitness room with city views, a sauna and large social areas, it is one of İltemir’s most complete projects in the district; flats have 3.5 m ceilings.', 'Сданный комплекс на участке около 9 900 м² в районе Чанкая (Кепез). Открытый и крытый бассейны, фитнес с видом на город, сауна и большие общественные зоны; высота потолков в квартирах 3,5 м.'],
    ol: ['Açık yüzme havuzu ve çocuk havuzu', 'Kapalı yüzme havuzu', 'Şehir manzaralı fitness salonu', 'Sauna', 'Kapalı ve açık çocuk oyun alanları', 'Kafeterya', 'Kapalı otopark', 'Dairelerde 3,5 m tavan yüksekliği', 'Kral dairelerinde geniş teras ve şehir manzarası'],
    olEn: ['Outdoor swimming pool and children’s pool', 'Indoor swimming pool', 'Fitness room with city views', 'Sauna', 'Indoor and outdoor children’s play areas', 'Café', 'Covered car park', '3.5 m ceiling height in the flats', 'Large terraces and city views in the king flats'],
    olRu: ['Открытый бассейн и детский бассейн', 'Крытый бассейн', 'Фитнес с видом на город', 'Сауна', 'Крытые и открытые детские площадки', 'Кафе', 'Крытый паркинг', 'Высота потолков 3,5 м', 'Большие террасы и вид на город в королевских квартирах'],
  },
  nbahce: {
    slug: 'nefes-bahce-kepez-cankaya', name: 'Nefes Bahçe',
    st: ['Satışı süren site', 'Complex in sales', 'Комплекс в продаже'],
    units: [['4+1 daire', 'four-bedroom flat', 'квартира 4+1', 15000000, 15000000, 190], ['5+2 bahçe dubleksi', 'five-bedroom garden duplex', 'дуплекс 5+2 с садом', 22000000, 22000000, 340], ['4+2 kral dairesi', 'four-bedroom king flat with two living rooms', 'королевская квартира 4+2', 28000000, 28000000, 340]],
    note: ['Kepez Çankaya’da, Mazıdağı yamacında ve Antalya Şehir Hastanesi’ne yakın konumda A–F bloklardan oluşan site. Lagün havuz, aquapark ve mini golf gibi otel konseptli ortak alanlar; dairelerde yerden ısıtma, akıllı ev ve elektrikli panjur standart.', 'A complex of blocks A–F on the Mazıdağı slope in Çankaya, Kepez, close to Antalya City Hospital. Hotel-style shared areas such as a lagoon pool, an aquapark and mini golf; underfloor heating, smart-home systems and electric shutters are standard in the flats.', 'Комплекс из корпусов A–F на склоне Мазыдагы в Чанкае (Кепез), рядом с Городской больницей Антальи. Общие зоны в концепции отеля: бассейн-лагуна, аквапарк, мини-гольф; тёплый пол, «умный дом» и электрические ставни в квартирах стандартно.'],
    ol: ['Açık ve kapalı yüzme havuzu, çocuk havuzu', 'Aquapark ve mini golf', 'Jakuzi, sauna (kadın/erkek), fitness', 'Kafeterya, mescit ve kamelyalar', 'Kapalı ve açık çocuk oyun alanları, bebek bakım ünitesi', 'Yangın söndürme sistemli kapalı otopark', '7/24 güvenlik ve kamera, ortak alan jeneratörü', 'Her daireye depo, merkezi uydu ve su arıtma', 'Dairelerde yerden ısıtma, elektrikli panjur, akıllı ev ve alarm sistemi', 'Ankastre set, 2+1 ve 3+1’lerde ebeveyn banyosu'],
    olEn: ['Outdoor and indoor swimming pools, children’s pool', 'Aquapark and mini golf', 'Jacuzzi, sauna (men/women), fitness room', 'Café, masjid and gazebos', 'Indoor and outdoor play areas, baby-care room', 'Covered car park with fire suppression', '24/7 security and cameras, generator for shared areas', 'Storage room for every flat, central satellite and water treatment', 'Underfloor heating, electric shutters, smart-home and alarm systems in the flats', 'Built-in appliances, en-suite bathroom in 2+1 and 3+1 flats'],
    olRu: ['Открытый и крытый бассейны, детский бассейн', 'Аквапарк и мини-гольф', 'Джакузи, сауна (мужская/женская), фитнес', 'Кафе, мечеть и беседки', 'Крытые и открытые детские площадки, комната ухода за младенцами', 'Крытый паркинг с системой пожаротушения', 'Охрана и видеонаблюдение 24/7, генератор для общих зон', 'Кладовая для каждой квартиры, центральная спутниковая антенна и водоочистка', 'Тёплый пол, электрические ставни, «умный дом» и сигнализация в квартирах', 'Встроенная техника, санузел при спальне в квартирах 2+1 и 3+1'],
  },
  ncadde: {
    slug: 'nefes-cadde-kepez-cankaya', name: 'Nefes Cadde',
    st: ['Satışı süren proje', 'Project in sales', 'Проект в продаже'],
    units: [['1+1 daire', 'one-bedroom flat', 'квартира 1+1', 5500000, 6250000, 60], ['2+1 daire', 'two-bedroom flat', 'квартира 2+1', 8750000, 9500000, 115], ['3+1 daire', 'three-bedroom flat', 'квартира 3+1', 13000000, 13000000, 150]],
    note: ['Kepez Çankaya’da, zemin katında cadde cephesine bakan ticari birimleri ve site içinde havuzu olan konut projesi. 1+1’den 3+1’e kadar daire seçenekleriyle Nefes serisinin en erişilebilir fiyatlı projesi.', 'A residential project in Çankaya, Kepez, with shops on the street-facing ground floor and a pool inside the complex. With flats from one to three bedrooms, it is the most affordable project in the Nefes series.', 'Жилой проект в Чанкае (Кепез) с магазинами на первом этаже вдоль улицы и бассейном на территории. Квартиры от 1+1 до 3+1 — самый доступный проект серии Nefes.'],
    ol: ['Site içinde açık yüzme havuzu', 'Cadde cephesinde ticari birimler', 'Peyzajlı site alanı', '1+1, 2+1 ve 3+1 daire seçenekleri'],
    olEn: ['Outdoor swimming pool inside the complex', 'Shops on the street frontage', 'Landscaped grounds', 'One-, two- and three-bedroom flats'],
    olRu: ['Открытый бассейн на территории', 'Магазины вдоль улицы', 'Ландшафтная территория', 'Квартиры 1+1, 2+1 и 3+1'],
  },
  npremium: {
    slug: 'nefes-premium-kepez-cankaya', name: 'Nefes Premium',
    st: ['Satışı süren proje', 'Project in sales', 'Проект в продаже'],
    units: [['2+1 daire (Amerikan mutfak)', 'two-bedroom flat (open kitchen)', 'квартира 2+1 (открытая кухня)', 15000000, 15000000, 98], ['2+1 daire (ayrı mutfak)', 'two-bedroom flat (separate kitchen)', 'квартира 2+1 (отдельная кухня)', 17000000, 17000000, 138], ['3+1 daire', 'three-bedroom flat', 'квартира 3+1', 19000000, 19000000, 168], ['4+1 daire', 'four-bedroom flat', 'квартира 4+1', 23000000, 0, 186], ['4+2 kral dairesi', 'four-bedroom king flat with two living rooms', 'королевская квартира 4+2', 0, 0, 340]],
    note: ['Kepez Çankaya’da, yamaçta tek blok olarak yükselen ve şehir manzarasına bakan premium konut projesi. Site havuzunun yanında, 340 m² kral dairesinde kendine ait hamam, sauna, jakuzi ve yüzme havuzu bulunuyor.', 'A premium residential project rising as a single block on a hillside in Çankaya, Kepez, facing the city. Besides the shared pool, the 340 m² king flat has its own Turkish bath, sauna, jacuzzi and swimming pool.', 'Премиальный жилой проект — один корпус на склоне в Чанкае (Кепез) с видом на город. Помимо общего бассейна, королевская квартира 340 м² имеет собственные хаммам, сауну, джакузи и бассейн.'],
    ol: ['Açık yüzme havuzu', 'Peyzajlı site alanı ve gece aydınlatması', 'Yamaçta konum, şehir manzarası', '2+1’lerde Amerikan veya ayrı mutfak seçeneği', 'Kral dairesinde özel hamam, sauna, jakuzi ve yüzme havuzu'],
    olEn: ['Outdoor swimming pool', 'Landscaped grounds with night lighting', 'Hillside location with city views', 'Two-bedroom flats with open or separate kitchen', 'Private Turkish bath, sauna, jacuzzi and pool in the king flat'],
    olRu: ['Открытый бассейн', 'Ландшафтная территория с ночной подсветкой', 'Расположение на склоне, вид на город', 'Квартиры 2+1 с открытой или отдельной кухней', 'Собственные хаммам, сауна, джакузи и бассейн в королевской квартире'],
  },
  nvilla: {
    slug: 'nefes-villa-kepez-cankaya', name: 'Nefes Villa', villa: true,
    st: ['Tripleks villa', 'Triplex villa', 'Вилла-триплекс'],
    units: [['4+2 tripleks villa', 'four-bedroom triplex villa with two living rooms', 'вилла-триплекс 4+2', 0, 0, 375]],
    note: ['Kepez Çankaya’da, 485 m² arsa üzerinde 375 m² tripleks villa. Tüm villada yerden ısıtma ve VRF klima, asansör, hamam ve sauna; her odada ebeveyn banyosu, giyinme odası ve sinema/hobi odası.', 'A 375 m² triplex villa on a 485 m² plot in Çankaya, Kepez. Underfloor heating and VRF air conditioning throughout, a lift, a Turkish bath and a sauna; an en-suite bathroom in every bedroom, a dressing room and a cinema/hobby room.', 'Вилла-триплекс 375 м² на участке 485 м² в Чанкае (Кепез). Тёплый пол и VRF-кондиционирование во всей вилле, лифт, хаммам и сауна; санузел при каждой спальне, гардеробная и комната для кино/хобби.'],
    ol: ['485 m² arsa üzerinde 375 m² tripleks', 'Tüm villada yerden ısıtma', 'VRF sistem klima', 'Asansör', 'Hamam ve sauna', 'Tüm odalarda ebeveyn banyosu', 'Giyinme odası', 'Sinema / hobi odası'],
    olEn: ['375 m² triplex on a 485 m² plot', 'Underfloor heating throughout', 'VRF air conditioning', 'Lift', 'Turkish bath and sauna', 'En-suite bathroom in every bedroom', 'Dressing room', 'Cinema / hobby room'],
    olRu: ['Триплекс 375 м² на участке 485 м²', 'Тёплый пол во всей вилле', 'VRF-кондиционирование', 'Лифт', 'Хаммам и сауна', 'Санузел при каждой спальне', 'Гардеробная', 'Комната для кино/хобби'],
  },
};

const DEVT = ['İsmail İltemir Group, 1996’da Özgüneş İnşaat olarak kurulan ve 2007’den bu yana İsmail İltemir Ltd. Şti. adıyla çalışan Antalya merkezli bir inşaat grubudur. Kepez ağırlıklı olarak 1.300’ü aşkın konut üretmiş; İsmail İltemir Konakları, Green Park Konakları, Paşa Konakları, Düden Park Konutları, Rüya Kent ve Güneş Konakları gibi siteleri tamamlamıştır. ACC HOMES International Real Estate, Nefes projelerinde alıcılara bağımsız danışmanlık ve satış desteği sunar.', 'İsmail İltemir Group is an Antalya-based construction group founded as Özgüneş İnşaat in 1996 and operating as İsmail İltemir Ltd. Şti. since 2007. It has built more than 1,300 homes, mainly in Kepez, completing complexes such as İsmail İltemir Konakları, Green Park Konakları, Paşa Konakları, Düden Park Konutları, Rüya Kent and Güneş Konakları. ACC HOMES International Real Estate gives buyers independent advice and sales support on the Nefes projects.', 'İsmail İltemir Group — антальская строительная группа, основанная в 1996 году как Özgüneş İnşaat и работающая с 2007 года как İsmail İltemir Ltd. Şti. Построила более 1 300 квартир, в основном в Кепезе, включая комплексы İsmail İltemir Konakları, Green Park Konakları, Paşa Konakları, Düden Park Konutları, Rüya Kent и Güneş Konakları. ACC HOMES International Real Estate оказывает покупателям независимые консультации и поддержку при покупке в проектах Nefes.'];

const rk = (t) => t.match(/^\d\+\d/)[0];
const rooms = (U) => [...new Set(U.map((u) => rk(u[0])))].sort().join(', ');
const img = (key, n) => `/img/${key}/${n}.webp`;
const LOC = ['Çankaya, Kepez’in şehir merkezine yakın, gelişen konut bölgelerinden biridir. Mazıdağı yamacındaki konumu sayesinde birçok noktadan şehir manzarası görülür; Antalya Şehir Hastanesi, Varsak yolu ve şehir merkezine bağlantı kısa sürededir.', 'Çankaya is one of the growing residential districts of Kepez, close to the city centre. Thanks to its position on the Mazıdağı slope many spots enjoy city views, with quick access to Antalya City Hospital, the Varsak road and the city centre.', 'Чанкая — один из развивающихся жилых районов Кепеза недалеко от центра города. Благодаря расположению на склоне Мазыдагы отсюда часто открывается вид на город; рядом Городская больница Антальи, дорога на Варсак и центр.'];

export const ILT_TR = [];
export const ILT_EN = {};
export const ILT_RU = {};

for (const [key, p] of Object.entries(P)) {
  const U = p.units; const priced = U.filter((u) => u[3]); const min = priced.length ? Math.min(...priced.map((u) => u[3])) : 0;
  const imgs = IMGS[key] || []; const hero = imgs.length ? img(key, imgs[0]) : undefined; const gal = imgs.slice(1).map((i) => img(key, i));
  const R = rooms(U); const villa = !!p.villa;
  const prc = (u, L) => { const f = F[L]; if (!u[3]) return [ 'Fiyat için danışın', 'Price on request', 'Цена по запросу'][L]; if (!u[4]) return [`${f(u[3])}’den`, `from ${f(u[3])}`, `от ${f(u[3])}`][L]; return u[3] === u[4] ? f(u[3]) : `${f(u[3])} – ${f(u[4])}`; };
  const fromTr = min ? `${F[0](min)}’den` : 'fiyat için danışın';
  const unitsTr = U.map((u) => `${u[0]} (${u[5]} m² brüt)`).join(', ');
  const kTr = villa ? 'villa' : 'daire';
  ILT_TR.push({
    key, slug: p.slug, name: p.name, area: AREA[0], developer: DEV,
    card: `${p.name}, İsmail İltemir Group’un Kepez Çankaya’daki ${villa ? 'tripleks villa projesi' : 'konut projesi'}. ${R} ${villa ? 'villa' : 'daireler'}, ${min ? `fiyatlar ${fromTr}` : 'fiyat için danışın'}.`,
    cardEn: `${p.name} by İsmail İltemir Group: a ${villa ? 'triplex villa' : 'residential project'} in Çankaya, Kepez. ${R} ${villa ? 'villa' : 'flats'}${min ? ` from ${F[1](min)}` : ', price on request'}.`,
    cover: hero, media: { hero, gallery: gal },
    title: `${p.name} Kepez Çankaya: Satılık ${R} ${villa ? 'Villa' : 'Daireler'}`,
    eyebrow: `${AREA[0]} · İsmail İltemir`,
    sub: `${p.name}, İsmail İltemir Group tarafından Antalya Kepez’in Çankaya Mahallesi’nde geliştirilen ${villa ? 'tripleks villa projesidir' : 'konut projesidir'}. ${p.note[0]}${min ? ` ${LIST_DATE} tarihli fiyat bilgisine göre fiyatlar ${fromTr} başlıyor.` : ''}`,
    desc: `${p.name} Kepez Çankaya (İsmail İltemir): satılık ${R} ${villa ? 'villa' : 'daireler'}${min ? `, ${fromTr}` : ''}. Fiyat listesi, özellikler ve yerinde gösterim: ACC HOMES.`,
    badges: [['💵', min ? fromTr : 'Fiyat için danışın', `${LIST_DATE} fiyat bilgisi`], ['🏗️', p.st[0], 'İsmail İltemir Group'], ['🔑', `${R} ${kTr}`, villa ? '375 m² · 485 m² arsa' : `${U[0][5]}–${Math.max(...U.map((u) => u[5]))} m² brüt`]],
    badgeNote: `Fiyatlar İsmail İltemir Group’un ${LIST_DATE} itibarıyla ACC HOMES’a ilettiği bilgilerdir (Türk lirası, brüt m²); kat, cephe ve stoka göre değişebilir. Güncel stok, ödeme seçenekleri ve yerinde gösterim için ACC HOMES’a danışın.`,
    seoTitle: `${p.name} Kepez Çankaya | İsmail İltemir Satılık ${R}`,
    faq: [
      [`${p.name} nerede?`, `Antalya’da, Kepez ilçesine bağlı Çankaya Mahallesi’ndedir. ${LOC[0]}`],
      [`${p.name} hangi firmanın projesi?`, `${p.name}, Antalya’da 1996’dan bu yana konut üreten İsmail İltemir Group’un projesidir.`],
      [`${p.name} projesinde hangi ${villa ? 'villa tipi' : 'daireler'} var?`, `${unitsTr}.`],
      [`${p.name} fiyatları ne kadar?`, `${U.map((u) => `${u[0]} ${prc(u, 0)}`).join('; ')}. Fiyatlar ${LIST_DATE} tarihli bilgidir; güncel liste için ACC HOMES’a danışın.`],
      [`${p.name} projesinde hangi özellikler var?`, `${p.ol.join(', ')}.`],
      ['Yabancılar satın alabilir mi?', 'Evet, yabancı alıcılar Türkiye’de tapu alabilir. İkamet izni ve vatandaşlık uygunluğu tapu ve lisanslı değerleme raporuna göre belirlenir. ACC HOMES, 12 dilde danışmanlık ve tapu sürecinde destek verir.'],
    ],
    tabs: [
      { id: 'konum', name: 'Konum', kicker: 'Çankaya, Kepez', text: LOC[0], units: ['Çankaya, Kepez', 'Şehir manzarası', 'Şehir Hastanesi’ne yakın'], feats: [] },
      { id: 'daire', name: villa ? 'Villa' : 'Daireler', kicker: R, text: `${villa ? 'Villa' : 'Daire seçenekleri'}: ${unitsTr}.`, units: U.map((u) => `${u[0]} · ${u[5]} m² brüt`), feats: [] },
      { id: 'yasam', name: 'Özellikler', kicker: p.st[0], text: p.note[0], units: p.ol.slice(0, 3), feats: p.ol.slice(3, 6) },
    ],
    featuresTitle: villa ? 'Villa Özellikleri' : 'Proje ve Daire Özellikleri', features: p.ol.map((t) => ['✓', t]),
    phasesTitle: villa ? 'Villa ve Fiyat' : 'Daire Tipleri ve Fiyatlar',
    phases: U.map((u, i) => ({ tag: rk(u[0]), name: u[0][0].toUpperCase() + u[0].slice(1), status: `${u[5]} m² brüt`, items: [u[3] && u[4] && u[3] !== u[4] ? 'Kat ve cepheye göre' : 'Güncel stok için danışın'], price: prc(u, 0), hot: i === 0 })),
    progress: { title: 'Proje Durumu', text: `${p.name}: ${p.st[0].toLocaleLowerCase('tr-TR')}. ${imgs.length ? 'Görseller proje sahibinin tanıtım çalışmasıdır.' : 'Villanın görselleri için ACC HOMES’a danışın.'}` },
    devTitle: 'İsmail İltemir Group × ACC HOMES', devText: DEVT[0],
    locTitle: 'Konum', locText: 'Çankaya, Kepez / Antalya.', mapQuery: MAPQ,
    cta: `${p.name} projesinde ${villa ? 'villa' : 'daire'} seçenekleri, güncel fiyat ve yerinde gösterim için ACC HOMES ile iletişime geçin.`,
    contacts: [],
  });
  const build = (L) => {
    const en = L === 'en'; const li = en ? 1 : 2; const t = (u) => u[li]; const ol = en ? p.olEn : p.olRu;
    const gr = en ? 'gross' : 'брутто'; const m = en ? 'm²' : 'м²';
    const list = U.map((u) => `${t(u)} (${u[5]} ${m} ${gr})`).join(', ');
    const from = min ? (en ? `from ${F[1](min)}` : `от ${F[2](min)}`) : (en ? 'price on request' : 'цена по запросу');
    const nm = en ? (villa ? 'villa' : 'flats') : (villa ? 'вилла' : 'квартиры');
    return {
      area: AREA[li],
      title: en ? `${p.name} Kepez Çankaya: ${R} ${villa ? 'Villa' : 'Apartments'} for Sale` : `${p.name} Кепез Чанкая: ${nm} ${R} в продаже`,
      eyebrow: `${AREA[li]} · İsmail İltemir`,
      sub: en ? `${p.name} is a ${villa ? 'triplex villa' : 'residential project'} by İsmail İltemir Group in Çankaya, Kepez, Antalya. ${p.note[1]}${min ? ` According to the price information of ${LIST_DATE}, prices start ${from}.` : ''}` : `${p.name} — ${villa ? 'вилла-триплекс' : 'жилой проект'} İsmail İltemir Group в районе Чанкая (Кепез, Анталья). ${p.note[2]}${min ? ` По данным на ${LIST_DATE} цены ${from}.` : ''}`,
      desc: en ? `${p.name} in Çankaya, Kepez (İsmail İltemir): ${R} ${nm} for sale, ${from}. Prices, features and viewings with ACC HOMES.` : `${p.name}, Чанкая, Кепез (İsmail İltemir): ${nm} ${R} в продаже, ${from}. Цены, характеристики и показ — ACC HOMES.`,
      badges: en ? [['💵', min ? `From ${F[1](min)}` : 'Price on request', `Price information ${LIST_DATE}`], ['🏗️', p.st[1], 'İsmail İltemir Group'], ['🔑', `${R} ${nm}`, villa ? '375 m² · 485 m² plot' : `${U[0][5]}–${Math.max(...U.map((u) => u[5]))} m² gross`]] : [['💵', min ? `От ${F[2](min)}` : 'Цена по запросу', `данные на ${LIST_DATE}`], ['🏗️', p.st[2], 'İsmail İltemir Group'], ['🔑', `${nm} ${R}`, villa ? '375 м² · участок 485 м²' : `${U[0][5]}–${Math.max(...U.map((u) => u[5]))} м² брутто`]],
      badgeNote: en ? `Prices are the information İsmail İltemir Group gave ACC HOMES as of ${LIST_DATE} (Turkish lira, gross m²) and may vary by floor, aspect and availability. Ask ACC HOMES for current availability, payment options and viewings.` : `Цены — данные, предоставленные İsmail İltemir Group компании ACC HOMES на ${LIST_DATE} (турецкие лиры, площадь брутто); зависят от этажа, стороны и наличия. Наличие, условия оплаты и показ уточняйте в ACC HOMES.`,
      seoTitle: en ? `${p.name} Kepez Çankaya | İsmail İltemir ${R} for Sale` : `${p.name} Кепез Чанкая | İsmail İltemir ${R}`,
      faq: en ? [
        [`Where is ${p.name}?`, `In Çankaya, Kepez, Antalya. ${LOC[1]}`],
        [`Who is the developer of ${p.name}?`, `${p.name} is a project by İsmail İltemir Group, which has been building homes in Antalya since 1996.`],
        [`Which ${villa ? 'villa type' : 'flats'} does ${p.name} offer?`, `${list}.`],
        [`What are the prices at ${p.name}?`, `${U.map((u) => `${t(u)} ${prc(u, 1)}`).join('; ')}. Prices are as of ${LIST_DATE}; ask ACC HOMES for the current list.`],
        [`What features does ${p.name} have?`, `${ol.join(', ')}.`],
        ['Can foreigners buy?', 'Yes, foreign buyers can take a title deed in Turkey. Residence permit and citizenship eligibility depend on the title deed and a licensed valuation report. ACC HOMES advises in 12 languages and supports the title deed process.'],
      ] : [
        [`Где находится ${p.name}?`, `Чанкая, Кепез, Анталья. ${LOC[2]}`],
        [`Кто застройщик ${p.name}?`, `${p.name} — проект İsmail İltemir Group, строящей жильё в Анталье с 1996 года.`],
        [`Какие ${villa ? 'варианты виллы' : 'квартиры'} есть в ${p.name}?`, `${list}.`],
        [`Какие цены в ${p.name}?`, `${U.map((u) => `${t(u)} ${prc(u, 2)}`).join('; ')}. Цены на ${LIST_DATE}; актуальный список уточняйте в ACC HOMES.`],
        [`Какие особенности у ${p.name}?`, `${ol.join(', ')}.`],
        ['Могут ли иностранцы купить?', 'Да, иностранцы могут оформить тапу в Турции. Право на ВНЖ и гражданство зависит от тапу и лицензированного отчёта об оценке. ACC HOMES консультирует на 12 языках и сопровождает оформление тапу.'],
      ],
      tabs: [
        { id: 'konum', name: en ? 'Location' : 'Расположение', kicker: en ? 'Çankaya, Kepez' : 'Чанкая, Кепез', text: LOC[li], units: en ? ['Çankaya, Kepez', 'City views', 'Near the City Hospital'] : ['Чанкая, Кепез', 'Вид на город', 'Рядом с Городской больницей'], feats: [] },
        { id: 'daire', name: en ? (villa ? 'Villa' : 'Apartments') : (villa ? 'Вилла' : 'Квартиры'), kicker: R, text: en ? `Options: ${list}.` : `Варианты: ${list}.`, units: U.map((u) => `${t(u)} · ${u[5]} ${m} ${gr}`), feats: [] },
        { id: 'yasam', name: en ? 'Features' : 'Особенности', kicker: p.st[li], text: p.note[li], units: ol.slice(0, 3), feats: ol.slice(3, 6) },
      ],
      featuresTitle: en ? (villa ? 'Villa Features' : 'Project and Apartment Features') : (villa ? 'Особенности виллы' : 'Особенности проекта и квартир'), features: ol.map((x) => ['✓', x]),
      phasesTitle: en ? (villa ? 'Villa and Price' : 'Flat Types and Prices') : (villa ? 'Вилла и цена' : 'Типы квартир и цены'),
      phases: U.map((u, i) => ({ tag: rk(u[0]), name: t(u)[0].toUpperCase() + t(u).slice(1), status: `${u[5]} ${m} ${gr}`, items: [u[3] && u[4] && u[3] !== u[4] ? (en ? 'Depending on floor and aspect' : 'В зависимости от этажа и стороны') : (en ? 'Ask for current availability' : 'Наличие уточняйте')], price: prc(u, li), hot: i === 0 })),
      progress: { title: en ? 'Project Status' : 'Статус проекта', text: en ? `${p.name}: ${p.st[1].toLowerCase()}. ${imgs.length ? 'Visuals are the developer’s marketing material.' : 'Ask ACC HOMES for visuals of the villa.'}` : `${p.name}: ${p.st[2].toLowerCase()}. ${imgs.length ? 'Изображения — рекламные материалы застройщика.' : 'Изображения виллы — по запросу в ACC HOMES.'}` },
      devTitle: 'İsmail İltemir Group × ACC HOMES', devText: DEVT[li],
      locTitle: en ? 'Location' : 'Расположение', locText: en ? 'Çankaya, Kepez, Antalya.' : 'Чанкая, Кепез, Анталья.', mapQuery: MAPQ,
      cta: en ? `Contact ACC HOMES for ${villa ? 'the villa' : 'available flats'}, current prices and a viewing at ${p.name}.` : `Свяжитесь с ACC HOMES, чтобы узнать о ${villa ? 'вилле' : 'свободных квартирах'}, актуальных ценах и показе в ${p.name}.`,
    };
  };
  ILT_EN[key] = build('en');
  ILT_RU[key] = build('ru');
}

// İsmail İltemir İnşaat hub sayfası — "ismail iltemir" aramalarını hedefler
const DONE = [['İsmail İltemir Konakları', 7, 120, 9], ['Green Park Konakları', 7, 123, 4], ['Paşa Konakları', 3, 42, 0], ['Düden Park Konutları', 2, 52, 2], ['Rüya Kent 1–2', 5, 80, 0], ['Güneş Konakları', 4, 52, 0], ['Özgüneş Sitesi', 1, 24, 0]];
const doneLine = (L) => DONE.map(([n, b, d, s]) => (L === 0 ? `${n}: ${b} blok, ${d} daire${s ? ` + ${s} dükkan` : ''}` : L === 1 ? `${n}: ${b} block${b > 1 ? 's' : ''}, ${d} flats${s ? ` + ${s} shops` : ''}` : `${n}: корпусов ${b}, квартир ${d}${s ? ` + магазинов ${s}` : ''}`));
const pr = (L) => Object.fromEntries(Object.entries(P).map(([k, p]) => { const m = Math.min(...p.units.filter((u) => u[3]).map((u) => u[3])); return [k, isFinite(m) ? [`${F[0](m)}’den`, `from ${F[1](m)}`, `от ${F[2](m)}`][L] : ['Fiyat için danışın', 'Price on request', 'Цена по запросу'][L]]; }));
export const ILT_HUB = {
  slug: 'ismail-iltemir-insaat',
  cover: '/img/nantalya/nefes-antalya-havuz-ve-bloklar.webp',
  keys: Object.keys(P),
  done: [doneLine(0), doneLine(1), doneLine(2)],
  price: { tr: pr(0), en: pr(1), ru: pr(2) },
  ruCard: Object.fromEntries(Object.entries(P).map(([k, p]) => [k, p.note[2]])),
  t: {
    tr: {
      title: 'İsmail İltemir İnşaat Projeleri | Nefes Kepez, Fiyatlar',
      desc: 'İsmail İltemir İnşaat’ın Kepez Çankaya’daki Nefes projeleri: Nefes Antalya, Nefes Bahçe, Nefes Cadde, Nefes Premium ve Nefes Villa. Fiyatlar ve tamamlanan siteler.',
      crumb: 'Projeler', h1: 'İsmail İltemir İnşaat Projeleri',
      lead: 'İsmail İltemir Group, 1996’da Özgüneş İnşaat olarak kuruldu ve 2007’den bu yana İsmail İltemir Ltd. Şti. adıyla Antalya’da, özellikle Kepez’de konut üretiyor; bugüne kadar 1.300’ü aşkın konut teslim etti. Grubun güncel serisi Nefes, Kepez Çankaya’da beş projeden oluşuyor. ACC HOMES, bu projelerde daire seçimi, yerinde gösterim, fiyat ve tapu sürecinde alıcılara bağımsız destek veriyor.',
      g1: 'Nefes projeleri · Kepez Çankaya', g2: 'Tamamlanan siteler', see: 'Projeyi incele',
      note: 'Fiyatlar İsmail İltemir Group’un 13.12.2026 itibarıyla ACC HOMES’a ilettiği bilgilerdir; kat, cephe ve stoka göre değişir.',
      doneLead: 'İsmail İltemir Group’un Kepez ve çevresinde tamamladığı başlıca siteler:',
      faqT: 'Sık sorulan sorular',
      faq: [
        ['İsmail İltemir İnşaat’ın satıştaki projeleri hangileri?', 'Kepez Çankaya’daki Nefes serisi: Nefes Antalya, Nefes Bahçe, Nefes Cadde, Nefes Premium ve Nefes Villa.'],
        ['İsmail İltemir kaç konut üretti?', 'Firmanın açıkladığı bilgiye göre 1996’dan bu yana 1.300’ü aşkın konut üretildi; İsmail İltemir Konakları, Green Park Konakları ve Paşa Konakları bunlardan bazıları.'],
        ['En uygun fiyatlı Nefes projesi hangisi?', 'Nefes Cadde’de 1+1 daireler 5.500.000 TL’den, 2+1’ler 8.750.000 TL’den başlıyor.'],
        ['İsmail İltemir’in villa projesi var mı?', 'Evet. Nefes Villa, 485 m² arsa üzerinde 375 m² tripleks bir villadır; asansör, hamam, sauna ve VRF klima bulunuyor.'],
        ['Projeleri ACC HOMES ile nasıl gezebilirim?', 'Formu doldurun ya da WhatsApp’tan yazın; iş ortaklarımız Nefes projelerini sizinle birlikte yerinde gezer, güncel fiyat ve ödeme seçeneklerini paylaşır.'],
      ],
      cta: 'Nefes projelerinde müsait daireler ve güncel fiyatlar için ACC HOMES ile iletişime geçin.', ctaB: 'WhatsApp’tan yazın',
    },
    en: {
      title: 'İsmail İltemir Construction Projects | Nefes Kepez, Prices',
      desc: 'İsmail İltemir’s Nefes projects in Çankaya, Kepez: Nefes Antalya, Nefes Bahçe, Nefes Cadde, Nefes Premium and Nefes Villa. Prices and completed complexes.',
      crumb: 'Projects', h1: 'İsmail İltemir Construction Projects',
      lead: 'İsmail İltemir Group was founded as Özgüneş İnşaat in 1996 and has been building homes in Antalya, mainly in Kepez, as İsmail İltemir Ltd. Şti. since 2007; it has delivered more than 1,300 homes. The group’s current Nefes series consists of five projects in Çankaya, Kepez. ACC HOMES gives buyers independent support with unit selection, viewings, prices and the title deed process.',
      g1: 'Nefes projects · Çankaya, Kepez', g2: 'Completed complexes', see: 'View the project',
      note: 'Prices are the information İsmail İltemir Group gave ACC HOMES as of 13.12.2026 and vary by floor, aspect and availability.',
      doneLead: 'Main complexes completed by İsmail İltemir Group in and around Kepez:',
      faqT: 'Frequently asked questions',
      faq: [
        ['Which İsmail İltemir projects are on sale?', 'The Nefes series in Çankaya, Kepez: Nefes Antalya, Nefes Bahçe, Nefes Cadde, Nefes Premium and Nefes Villa.'],
        ['How many homes has İsmail İltemir built?', 'According to the company, more than 1,300 homes since 1996, including İsmail İltemir Konakları, Green Park Konakları and Paşa Konakları.'],
        ['Which Nefes project has the lowest prices?', 'At Nefes Cadde, one-bedroom flats start from TRY 5,500,000 and two-bedroom flats from TRY 8,750,000.'],
        ['Does İsmail İltemir have a villa project?', 'Yes. Nefes Villa is a 375 m² triplex villa on a 485 m² plot, with a lift, Turkish bath, sauna and VRF air conditioning.'],
        ['How can I visit the projects with ACC HOMES?', 'Fill in the form or message us on WhatsApp; our partners will show you the Nefes projects on site and share current prices and payment options.'],
      ],
      cta: 'Contact ACC HOMES for available units and current prices in the Nefes projects.', ctaB: 'Message us on WhatsApp',
    },
    ru: {
      title: 'Проекты İsmail İltemir İnşaat | Nefes, Кепез, цены',
      desc: 'Проекты Nefes от İsmail İltemir в Чанкае (Кепез): Nefes Antalya, Nefes Bahçe, Nefes Cadde, Nefes Premium и Nefes Villa. Цены и завершённые комплексы.',
      crumb: 'Проекты', h1: 'Проекты İsmail İltemir İnşaat',
      lead: 'İsmail İltemir Group основана в 1996 году как Özgüneş İnşaat и с 2007 года строит жильё в Анталье, в основном в Кепезе, под названием İsmail İltemir Ltd. Şti.; сдано более 1 300 квартир. Текущая серия Nefes — пять проектов в Чанкае (Кепез). ACC HOMES помогает покупателям с выбором квартиры, показом, ценой и оформлением тапу.',
      g1: 'Проекты Nefes · Чанкая, Кепез', g2: 'Завершённые комплексы', see: 'Смотреть проект',
      note: 'Цены — данные İsmail İltemir Group для ACC HOMES на 13.12.2026; зависят от этажа, стороны и наличия.',
      doneLead: 'Основные комплексы, построенные İsmail İltemir Group в Кепезе и окрестностях:',
      faqT: 'Частые вопросы',
      faq: [
        ['Какие проекты İsmail İltemir в продаже?', 'Серия Nefes в Чанкае (Кепез): Nefes Antalya, Nefes Bahçe, Nefes Cadde, Nefes Premium и Nefes Villa.'],
        ['Сколько квартир построила İsmail İltemir?', 'По данным компании, более 1 300 с 1996 года, в том числе İsmail İltemir Konakları, Green Park Konakları и Paşa Konakları.'],
        ['В каком проекте Nefes самые доступные цены?', 'В Nefes Cadde квартиры 1+1 от 5 500 000 TL, 2+1 — от 8 750 000 TL.'],
        ['Есть ли у İsmail İltemir вилла?', 'Да. Nefes Villa — триплекс 375 м² на участке 485 м² с лифтом, хаммамом, сауной и VRF-кондиционированием.'],
        ['Как посмотреть проекты с ACC HOMES?', 'Заполните форму или напишите в WhatsApp; наши партнёры покажут проекты Nefes на месте и пришлют актуальные цены и условия оплаты.'],
      ],
      cta: 'Свяжитесь с ACC HOMES, чтобы узнать о свободных квартирах и актуальных ценах в проектах Nefes.', ctaB: 'Написать в WhatsApp',
    },
  },
};
