// BLN Group / Belenli İnşaat projeleri (TR + EN + RU). 07.12.2026
// Kaynak: BLN Group satış klasörü (Google Drive) fiyat listeleri ve Aura Maris kataloğu (2025), Caner'in 07.12.2026'da ilettiği dosyalar.
// Telefon, ada/parsel, tam adres yazılmaz. RU metinler çeviri belleğine BLN_RU'dan yazılır.
import fs from 'node:fs';

const IMGS = JSON.parse(fs.readFileSync(new URL('./data/bln-imgs.json', import.meta.url), 'utf8'));
const LIST_DATE = '07.12.2026';
const DEV = 'BLN Group · Belenli İnşaat';
const CUR = {
  USD: [(n) => n.toLocaleString('tr-TR') + ' $', (n) => '$' + n.toLocaleString('en-US'), (n) => n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' $'],
  EUR: [(n) => n.toLocaleString('tr-TR') + ' €', (n) => '€' + n.toLocaleString('en-US'), (n) => n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' €'],
};

// units: [tip TR, tip EN, tip RU, adet, min, max, brüt m² min, brüt m² max]
const P = {
  bauramaris: {
    slug: 'aura-maris-residence-pinarbasi-konyaalti', name: 'Aura Maris Residence', cur: 'USD', total: 75, kind: 'daire',
    area: ['Pınarbaşı · Konyaaltı', 'Pınarbaşı · Konyaaltı', 'Пынарбашы · Коньяалты'], mapQuery: 'Pınarbaşı, Konyaaltı, Antalya',
    done: ['Aralık 2026 sonunda teslim edilecek', 'handover at the end of December 2026', 'сдача в конце декабря 2026 года'], ready: false, statusShort: ['2026 sonu teslim', 'Handover end-2026', 'Сдача в конце 2026'],
    pay: ['Ödeme: %50 peşinat, kalanı 2026 sonuna kadar vade farksız taksit; peşin alımda özel indirim.', 'Payment: 50% down payment, the balance in interest-free instalments until the end of 2026; special discount for cash purchases.', 'Оплата: 50% первоначальный взнос, остаток беспроцентными платежами до конца 2026 года; скидка при полной оплате.'],
    cit: ['Tüm daireler ikamet iznine uygundur; 3+1 ve 4+1 dubleksler tek başına, 1+1’ler ise iki veya daha fazla dairelik paketle Türk vatandaşlığı başvurusuna konu olabilir. Uygunluk tapu ve lisanslı değerleme raporuna göre belirlenir.', 'All flats are suitable for a residence permit; the three- and four-bedroom duplexes on their own, and one-bedroom flats in packages of two or more, can qualify for a Turkish citizenship application. Eligibility depends on the title deed and a licensed valuation report.', 'Все квартиры подходят для вида на жительство; дуплексы 3+1 и 4+1 по отдельности, а квартиры 1+1 пакетом от двух могут подходить для заявки на гражданство Турции. Соответствие определяется по тапу и отчёту лицензированного оценщика.'],
    units: [['1+1 daire', 'one-bedroom flat', 'квартира 1+1', 18, 220000, 260000, 44, 52], ['3+1 dubleks', 'three-bedroom duplex', 'дуплекс 3+1', 4, 420000, 460000, 109, 141], ['4+1 dubleks', 'four-bedroom duplex', 'дуплекс 4+1', 1, 500000, 500000, 152, 152]],
    ol: ['Açık yüzme havuzu ve çocuk havuzu', 'Fitness', 'Türk hamamı ve sauna', 'Kapalı otopark (sprinkler yangın sistemli)', 'Kamelya ve oturma alanları', '7/24 güvenlik ve kamera', 'Site görevlisi', 'Asansör ve jeneratör', 'Depreme dayanıklı statik', 'Daire içinde yerden ısıtma, klima, kombi ve akıllı ev sistemi'],
    olEn: ['Outdoor swimming pool and children’s pool', 'Fitness room', 'Turkish bath and sauna', 'Covered car park with sprinkler system', 'Gazebos and seating areas', '24/7 security and cameras', 'On-site caretaker', 'Lift and generator', 'Earthquake-resistant structure', 'Underfloor heating, air conditioning, combi boiler and smart-home system in every flat'],
    olRu: ['Открытый бассейн и детский бассейн', 'Фитнес', 'Хаммам и сауна', 'Крытый паркинг со спринклерной системой', 'Беседки и зоны отдыха', 'Охрана и видеонаблюдение 24/7', 'Управляющий комплексом', 'Лифт и генератор', 'Сейсмостойкая конструкция', 'Тёплый пол, кондиционер, котёл и система «умный дом» в каждой квартире'],
    note: ['Konyaaltı Pınarbaşı’nda, Akdeniz Üniversitesi’ne yürüme mesafesinde, iki bloklu 75 daireli butik site. Granit zemin, ankastre set, elektrikli panjur ve akıllı ev sistemi standart; satışta 23 daire kaldı.', 'A boutique two-block complex of 75 flats in Pınarbaşı, Konyaaltı, within walking distance of Akdeniz University. Granite floors, built-in appliances, electric shutters and a smart-home system are standard; 23 flats remain.', 'Бутик-комплекс из двух корпусов на 75 квартир в Пынарбашы (Коньяалты), в пешей доступности от Университета Акдениз. Гранитные полы, встроенная техника, электрические жалюзи и «умный дом» в стандарте; осталось 23 квартиры.'],
    loc: ['Pınarbaşı, Konyaaltı’nın üniversite ve kongre aksında, sahile ve şehir merkezine yakın yerleşik bir mahalledir. Akdeniz Üniversitesi ve Nazım Hikmet Kongre Merkezi 1 dakika, Atatürk Parkı 3 dakika, Konyaaltı sahili ve Cam Piramit 5 dakika mesafededir.', 'Pınarbaşı is an established neighbourhood on Konyaaltı’s university and congress axis, close to the beach and the city centre. Akdeniz University and the Nazım Hikmet Congress Centre are 1 minute away, Atatürk Park 3 minutes, Konyaaltı Beach and the Glass Pyramid 5 minutes.', 'Пынарбашы — обжитой район Коньяалты у университета и конгресс-центров, рядом с пляжем и центром города. До Университета Акдениз и конгресс-центра Назыма Хикмета 1 минута, до парка Ататюрка 3 минуты, до пляжа Коньяалты и Стеклянной пирамиды 5 минут.'],
    locUnits: [['Pınarbaşı, Konyaaltı', 'Akdeniz Üniversitesi’ne 1 dk', 'Konyaaltı sahiline 5 dk'], ['Pınarbaşı, Konyaaltı', '1 min to Akdeniz University', '5 min to Konyaaltı Beach'], ['Пынарбашы, Коньяалты', '1 мин до Университета Акдениз', '5 мин до пляжа Коньяалты']],
    dist: [['🎓', 'Akdeniz Üniversitesi', '1 dk', 'Akdeniz University', 'Университет Акдениз', '1 min', '1 мин'], ['🏛️', 'Nazım Hikmet Kongre Merkezi', '1 dk', 'Nazım Hikmet Congress Centre', 'Конгресс-центр Назыма Хикмета', '1 min', '1 мин'], ['🌳', 'Atatürk Parkı', '3 dk', 'Atatürk Park', 'Парк Ататюрка', '3 min', '3 мин'], ['🛍️', 'Alışveriş merkezi', '4 dk', 'Shopping mall', 'Торговый центр', '4 min', '4 мин'], ['🏥', 'Hastane', '4 dk', 'Hospital', 'Больница', '4 min', '4 мин'], ['🏖️', 'Konyaaltı sahili', '5 dk', 'Konyaaltı Beach', 'Пляж Коньяалты', '5 min', '5 мин'], ['🐠', 'Antalya Aquarium', '6 dk', 'Antalya Aquarium', 'Аквариум Антальи', '6 min', '6 мин'], ['🎡', 'Beach Park', '7 dk', 'Beach Park', 'Бич Парк', '7 min', '7 мин']],
  },
  bveridian: {
    slug: 'veridian-villas-belek', name: 'Veridian Villas', cur: 'EUR', total: 45, kind: 'villa',
    area: ['Belek · Serik', 'Belek · Serik', 'Белек · Серик'], mapQuery: 'Belek, Serik, Antalya',
    done: ['Haziran 2027’de teslim edilecek', 'handover in June 2027', 'сдача в июне 2027 года'], ready: false, statusShort: ['Haziran 2027 teslim', 'Handover June 2027', 'Сдача в июне 2027'],
    pay: ['Ödeme: %50 peşinat, kalanı 6 ay vade farksız taksit; peşin alımda özel indirim.', 'Payment: 50% down payment, the balance in 6 interest-free monthly instalments; special discount for cash purchases.', 'Оплата: 50% первоначальный взнос, остаток 6 беспроцентными платежами; скидка при полной оплате.'],
    cit: ['Satıştaki tüm villalar 460.000 € fiyatıyla Türk vatandaşlığı ve ikamet izni başvurusuna uygundur; uygunluk tapu ve lisanslı değerleme raporuyla kesinleşir.', 'At €460,000 every villa on sale suits a Turkish citizenship or residence permit application; eligibility is confirmed by the title deed and a licensed valuation report.', 'При цене 460 000 € каждая вилла в продаже подходит для заявки на гражданство Турции или ВНЖ; соответствие подтверждается тапу и отчётом лицензированного оценщика.'],
    units: [['4+1 triplex villa', 'four-bedroom triplex villa', 'трёхуровневая вилла 4+1', 20, 460000, 460000, 220, 220]],
    ol: ['Her villaya özel 25 m² yüzme havuzu', 'Her villaya özel 130 m² bahçe', 'Villa içi özel asansör', 'Villaya özel açık otopark', 'Akıllı ev sistemi', 'Yerden ısıtma, klima ve kombi', 'Ankastre set, mutfak dolabı ve tezgâh', 'Granit zemin döşeme', 'Duşakabinli banyolar'],
    olEn: ['Private 25 m² swimming pool for each villa', 'Private 130 m² garden for each villa', 'Private lift inside the villa', 'Private open parking', 'Smart-home system', 'Underfloor heating, air conditioning and combi boiler', 'Built-in appliances, kitchen cabinets and worktops', 'Granite flooring', 'Bathrooms with shower cabins'],
    olRu: ['Собственный бассейн 25 м² у каждой виллы', 'Собственный сад 130 м² у каждой виллы', 'Лифт внутри виллы', 'Собственная открытая парковка', 'Система «умный дом»', 'Тёплый пол, кондиционер и котёл', 'Встроенная техника, кухонные шкафы и столешницы', 'Гранитные полы', 'Ванные с душевыми кабинами'],
    note: ['Belek’te 10.483 m² arsada 45 villadan oluşan proje: her villa 220 m², üç katlı 4+1, özel havuzlu, bahçeli ve asansörlü. Tüm villalar aynı özellikte ve tek fiyatlı; satışta 20 villa kaldı.', 'A project of 45 villas on a 10,483 m² plot in Belek: each villa is a 220 m² four-bedroom triplex with its own pool, garden and lift. All villas share the same specification and a single price; 20 villas remain.', 'Проект из 45 вилл на участке 10 483 м² в Белеке: каждая вилла — трёхуровневая 4+1 площадью 220 м² с собственным бассейном, садом и лифтом. Все виллы одинаковые и по единой цене; осталось 20 вилл.'],
    loc: ['Belek, golf sahaları, beş yıldızlı otelleri ve uzun kumsalıyla Antalya’nın en bilinen tatil ve villa bölgesidir. Antalya Havalimanı’na yaklaşık 30 dakika mesafededir; yıl boyu yaşam ve kiralama talebi yüksektir.', 'Belek is Antalya’s best-known resort and villa area, with golf courses, five-star hotels and a long sandy beach. It is about 30 minutes from Antalya Airport, with strong year-round living and rental demand.', 'Белек — самый известный курортный и виллный район Антальи: гольф-поля, пятизвёздочные отели и длинный песчаный пляж. Около 30 минут до аэропорта Антальи, высокий круглогодичный спрос на жильё и аренду.'],
    locUnits: [['Belek, Serik', 'Golf sahalarına yakın', 'Havalimanına yaklaşık 30 dk'], ['Belek, Serik', 'Close to the golf courses', 'About 30 min to the airport'], ['Белек, Серик', 'Рядом с гольф-полями', 'Около 30 мин до аэропорта']],
  },
  bgreenview: {
    slug: 'green-view-residence-sarisu-konyaalti', name: 'Green View Residence', cur: 'USD', total: 109, kind: 'daire',
    area: ['Sarısu · Konyaaltı', 'Sarısu · Konyaaltı', 'Сарысу · Коньяалты'], mapQuery: 'Sarısu, Konyaaltı, Antalya',
    done: ['2026’da tamamlandı', 'completed in 2026', 'сдан в 2026 году'], ready: true, statusShort: ['Tamamlandı', 'Completed', 'Сдан'],
    pay: ['Ödeme: %70 peşinat, kalanı 3 ay vade farksız taksit; peşin alımda özel indirim.', 'Payment: 70% down payment, the balance in 3 interest-free monthly instalments; special discount for cash purchases.', 'Оплата: 70% первоначальный взнос, остаток 3 беспроцентными платежами; скидка при полной оплате.'],
    cit: ['Daireler ikamet iznine uygundur; Türk vatandaşlığı için üç veya daha fazla dairelik paketlerde teklif alınabilir.', 'The flats are suitable for a residence permit; for Turkish citizenship, offers are available for packages of three or more flats.', 'Квартиры подходят для ВНЖ; для гражданства Турции возможны предложения на пакеты от трёх квартир.'],
    units: [['1+1 daire', 'one-bedroom flat', 'квартира 1+1', 1, 129000, 129000, 48, 48], ['2+1 bahçe dubleksi', 'two-bedroom garden duplex', 'дуплекс 2+1 с садом', 1, 225000, 225000, 105, 105], ['3+1 dubleks', 'three-bedroom duplex', 'дуплекс 3+1', 1, 350000, 350000, 160, 160]],
    ol: ['Açık yüzme havuzu', 'Fitness', 'Türk hamamı ve sauna', 'Çocuk oyun alanı', 'Oturma alanları', 'Otopark', 'Doğalgaz ve klima altyapısı', 'Ankastre set ve mutfak dolapları', 'Seramik ve parke zemin'],
    olEn: ['Outdoor swimming pool', 'Fitness room', 'Turkish bath and sauna', 'Children’s playground', 'Seating areas', 'Parking', 'Natural gas and air-conditioning infrastructure', 'Built-in appliances and kitchen cabinets', 'Ceramic and parquet floors'],
    olRu: ['Открытый бассейн', 'Фитнес', 'Хаммам и сауна', 'Детская площадка', 'Зоны отдыха', 'Парковка', 'Подведённый газ и разводка под кондиционеры', 'Встроенная техника и кухонные шкафы', 'Керамическая плитка и паркет'],
    note: ['Sarısu’da 5.290 m² arsada iki bloklu, 109 daireli site; dağ ve havuz manzaralı daireler ve geniş dubleksler. Projenin büyük bölümü satıldı, satışta son 3 daire var.', 'A two-block complex of 109 flats on a 5,290 m² plot in Sarısu, with mountain- and pool-view flats and spacious duplexes. Most of the project is sold; the last 3 flats are available.', 'Комплекс из двух корпусов на 109 квартир на участке 5 290 м² в Сарысу: квартиры с видом на горы и бассейн, просторные дуплексы. Большая часть продана, в продаже последние 3 квартиры.'],
    loc: ['Sarısu, Konyaaltı’nın batı ucunda, Sarısu plajına ve Toros dağlarına yakın, doğayla iç içe ve hızla gelişen bir konut bölgesidir. Konyaaltı sahili ve Hurma’ya kısa mesafededir.', 'Sarısu is a fast-developing, green residential area at the western end of Konyaaltı, close to Sarısu beach and the Taurus Mountains, a short drive from Konyaaltı Beach and Hurma.', 'Сарысу — зелёный, быстро развивающийся жилой район на западной окраине Коньяалты, рядом с пляжем Сарысу и Таврскими горами, недалеко от пляжа Коньяалты и Хурмы.'],
    locUnits: [['Sarısu, Konyaaltı', 'Sarısu plajına yakın', 'Dağ ve doğa manzarası'], ['Sarısu, Konyaaltı', 'Close to Sarısu beach', 'Mountain and nature views'], ['Сарысу, Коньяалты', 'Рядом с пляжем Сарысу', 'Вид на горы и природу']],
  },
  bheaven: {
    slug: 'heaven-garden-homes-serik', name: 'Heaven Garden Homes', cur: 'USD', total: 202, kind: 'daire',
    area: ['Gedik · Serik', 'Gedik · Serik', 'Гедик · Серик'], mapQuery: 'Gedik, Serik, Antalya',
    done: ['2025’te teslim edildi', 'delivered in 2025', 'сдан в 2025 году'], ready: true, statusShort: ['Teslim edildi', 'Delivered', 'Сдан'],
    pay: ['Ödeme: peşin.', 'Payment: cash purchase.', 'Оплата: единовременно.'],
    cit: ['Daire ikamet iznine uygundur; Türk vatandaşlığı için beş veya daha fazla dairelik paketlerde teklif alınabilir.', 'The flat is suitable for a residence permit; for Turkish citizenship, offers are available for packages of five or more flats.', 'Квартира подходит для ВНЖ; для гражданства Турции возможны предложения на пакеты от пяти квартир.'],
    units: [['2+1 dubleks', 'two-bedroom duplex', 'дуплекс 2+1', 1, 155000, 155000, 115, 115]],
    ol: ['Olimpik açık yüzme havuzu', 'Tenis kortu', 'Fitness', 'Türk hamamı ve sauna', 'Çocuk oyun alanı', 'Oturma alanları', 'Doğalgaz ve klima altyapısı', 'Hazır mutfak ve ankastre set'],
    olEn: ['Olympic-size outdoor pool', 'Tennis court', 'Fitness room', 'Turkish bath and sauna', 'Children’s playground', 'Seating areas', 'Natural gas and air-conditioning infrastructure', 'Fitted kitchen and built-in appliances'],
    olRu: ['Открытый бассейн олимпийского размера', 'Теннисный корт', 'Фитнес', 'Хаммам и сауна', 'Детская площадка', 'Зоны отдыха', 'Подведённый газ и разводка под кондиционеры', 'Готовая кухня и встроенная техника'],
    note: ['Serik Gedik’te 9.368 m² arsada altı bloklu, 202 daireli, olimpik havuzlu ve tenis kortlu teslim edilmiş site. Tapusu hazır; satışta son daire olarak havuz cepheli blokta 115 m² 2+1 dubleks kaldı.', 'A delivered six-block complex of 202 flats with an Olympic-size pool and tennis court on a 9,368 m² plot in Gedik, Serik. Title deeds are ready; the last flat on sale is a 115 m² two-bedroom duplex.', 'Сданный комплекс из шести корпусов на 202 квартиры с бассейном олимпийского размера и теннисным кортом на участке 9 368 м² в Гедике (Серик). Тапу готовы; последняя квартира в продаже — дуплекс 2+1 площадью 115 м².'],
    loc: ['Gedik, Serik ilçesinde, Belek’e ve Antalya–Alanya yoluna yakın, sakin ve uygun fiyatlı bir yaşam bölgesidir.', 'Gedik is a quiet, affordable residential area in Serik, close to Belek and the Antalya–Alanya road.', 'Гедик — тихий и доступный по цене жилой район в Серике, рядом с Белеком и трассой Анталья — Аланья.'],
    locUnits: [['Gedik, Serik', 'Belek’e yakın', 'Antalya–Alanya yoluna yakın'], ['Gedik, Serik', 'Close to Belek', 'Close to the Antalya–Alanya road'], ['Гедик, Серик', 'Рядом с Белеком', 'Рядом с трассой Анталья — Аланья']],
  },
};

const DEVT = ['BLN Group, 2003’te şahıs firması olarak başlayıp 2015’te Belenli İnşaat adıyla kurulan; Belenli İnşaat, Belenka İnşaat, Antbel İnşaat, Belenli Resort Hotel Belek ve Beltay Turizm’i bünyesinde toplayan Antalya merkezli bir gruptur. Konyaaltı (Sarısu, Hurma, Pınarbaşı), Döşemealtı ve Belek’te Troya, Green Valley, Green Life, River Side Villas, Heaven Garden Homes, Green View ve Aura Maris gibi 20’yi aşkın projeyi tamamlamış ya da sürdürmektedir. ACC HOMES International Real Estate, BLN Group projelerinde alıcılara bağımsız danışmanlık ve satış desteği sunar.', 'BLN Group is an Antalya-based group that began as a sole proprietorship in 2003 and was incorporated as Belenli İnşaat in 2015; it brings together Belenli İnşaat, Belenka İnşaat, Antbel İnşaat, Belenli Resort Hotel Belek and Beltay Turizm. It has completed or is building more than 20 projects in Konyaaltı (Sarısu, Hurma, Pınarbaşı), Döşemealtı and Belek, including Troya, Green Valley, Green Life, River Side Villas, Heaven Garden Homes, Green View and Aura Maris. ACC HOMES International Real Estate gives buyers independent advice and sales support on BLN Group projects.', 'BLN Group — антальская группа компаний, начавшая работу как частная фирма в 2003 году и учреждённая как Belenli İnşaat в 2015 году; в неё входят Belenli İnşaat, Belenka İnşaat, Antbel İnşaat, Belenli Resort Hotel Belek и Beltay Turizm. Группа построила или строит более 20 проектов в Коньяалты (Сарысу, Хурма, Пынарбашы), Дёшемеалты и Белеке, среди них Troya, Green Valley, Green Life, River Side Villas, Heaven Garden Homes, Green View и Aura Maris. ACC HOMES International Real Estate оказывает покупателям независимые консультации и поддержку при покупке в проектах BLN Group.'];

const rk = (t) => t.match(/^\d\+\d/)[0];
const rooms = (U) => [...new Set(U.map((u) => rk(u[0])))].sort().join(', ');
const m2 = (u, unit = 'm²') => (u[6] === u[7] ? `${u[6]} ${unit}` : `${u[6]}–${u[7]} ${unit}`);
const cnt = (U) => U.reduce((a, u) => a + u[3], 0);
const img = (key, n) => `/img/${key}/${n}.webp`;

export const BLN_TR = [];
export const BLN_EN = {};
export const BLN_RU = {};
export const BLN_STOK = {};

for (const [key, p] of Object.entries(P)) {
  const U = [...p.units].sort((a, b) => a[4] - b[4]); const n = cnt(U); const min = U[0][4];
  const [cTr, cEn, cRu] = CUR[p.cur];
  const imgs = IMGS[key] || []; const hero = img(key, imgs[0]); const gal = imgs.slice(1).map((i) => img(key, i));
  const R = rooms(U); const villa = p.kind === 'villa';
  const kTr = villa ? 'villa' : 'daire'; const kSz = villa ? 'villalı' : 'daireli'; const bolge = `${p.area[0].replace(' · ', ', ')} bölgesindeki`;
  BLN_STOK[key] = { slug: p.slug, name: p.name, cur: p.cur, kind: p.kind, area: p.area, units: U, imgs: imgs.map((i) => `https://acchomesantalya.com${img(key, i)}`), done: p.done, ready: p.ready };
  const priceTr = (u) => (u[4] === u[5] ? cTr(u[4]) : `${cTr(u[4])} – ${cTr(u[5])}`);
  const unitsTr = U.map((u) => `${u[3]} adet ${u[0]} (${m2(u)} brüt)`).join(', ');
  const fromTr = (v) => `${cTr(v)}’dan`;
  BLN_TR.push({
    key, slug: p.slug, name: p.name, area: p.area[0], developer: DEV,
    card: `${p.name}, BLN Group’un ${bolge} ${p.total} ${kSz} projesi; ${p.done[0]}. Satışta ${n} ${kTr}: ${R}; fiyatlar ${fromTr(min)}.`,
    cardEn: `${p.name} by BLN Group: a ${p.total}-${villa ? 'villa' : 'flat'} project in ${p.area[1].replace(' · ', ', ')}, ${p.done[1]}. ${n} ${villa ? 'villas' : 'flats'} available (${R}) from ${cEn(min)}.`,
    cover: hero, media: { hero, gallery: gal },
    title: `${p.name} ${p.area[0].split(' · ')[0]}: Satılık ${R} ${villa ? 'Villalar' : 'Daireler'}`,
    eyebrow: `${p.area[0]} · BLN Group`,
    sub: `${p.name}, BLN Group (Belenli İnşaat) tarafından Antalya’da ${p.area[0].replace(' · ', ', ')} bölgesinde geliştirilen ${p.total} ${kSz} projedir; ${p.done[0]}. ${p.note[0]} ${LIST_DATE} tarihli fiyat listesine göre fiyatlar ${fromTr(min)} başlıyor.`,
    desc: `${p.name} ${p.area[0].split(' · ')[0]} (BLN Group): ${p.total} ${kSz} proje, ${p.done[0]}. Satılık ${R} ${villa ? 'villalar' : 'daireler'}, ${fromTr(min)}. Güncel liste ve gösterim: ACC HOMES.`,
    badges: [['💵', fromTr(min), `${LIST_DATE} fiyat listesi`], ['🏗️', p.statusShort[0], p.done[0]], ['🔑', `${n} ${kTr} satışta`, `${p.total} ${kSz} proje · ${R}`]],
    badgeNote: `${p.pay[0]} Fiyatlar BLN Group’un ${LIST_DATE} itibarıyla geçerli fiyat listesindendir (${p.cur === 'EUR' ? 'euro' : 'dolar'} cinsinden, brüt m²) ve dönemsel olarak değişebilir. Güncel stok, ödeme planı ve yerinde gösterim için ACC HOMES’a danışın.`,
    walk: p.dist ? p.dist.map((d) => [d[0], d[1], d[2]]) : undefined,
    seoTitle: `${p.name} ${p.area[0].split(' · ')[0]} | BLN Group Satılık ${R}`,
    faq: [
      [`${p.name} nerede?`, `Antalya’da, ${p.area[0].split(' · ')[1]} ilçesine bağlı ${p.area[0].split(' · ')[0]} bölgesindedir. ${p.loc[0]}`],
      [`${p.name} teslim ne zaman?`, `${p.name} ${p.done[0]}. ${p.pay[0]}`],
      [`${p.name} projesinde hangi ${villa ? 'villalar' : 'daireler'} satışta?`, `${LIST_DATE} itibarıyla ${n} ${kTr}: ${unitsTr}.`],
      [`${p.name} fiyatları ne kadar?`, `${U.map((u) => `${u[0]} ${priceTr(u)}`).join('; ')}. Peşin alımda özel indirim uygulanabilir.`],
      [`${p.name} projesinde hangi olanaklar var?`, `${p.ol.join(', ')}.`],
      ['Yabancılar satın alabilir mi? Vatandaşlığa uygun mu?', `Evet, yabancı alıcılar tapu alabilir. ${p.cit[0]} ACC HOMES, 12 dilde danışmanlık ve tapu sürecinde destek verir.`],
    ],
    tabs: [
      { id: 'konum', name: 'Konum', kicker: p.area[0].replace(' · ', ', '), text: p.loc[0], units: p.locUnits[0], feats: [] },
      { id: 'daire', name: villa ? 'Villalar' : 'Daireler', kicker: R, text: `Satışta ${n} ${kTr}: ${unitsTr}.`, units: U.map((u) => `${u[0]} · ${m2(u)} brüt`), feats: [] },
      { id: 'yasam', name: 'Olanaklar', kicker: `${p.total} ${kSz} proje`, text: p.note[0], units: p.ol.slice(0, 3), feats: p.ol.slice(3, 6) },
    ],
    featuresTitle: villa ? 'Villa Özellikleri' : 'Proje ve Daire Özellikleri', features: p.ol.map((t) => ['✓', t]),
    phasesTitle: villa ? 'Satıştaki Villalar ve Fiyat' : 'Satıştaki Daireler ve Fiyatlar',
    phases: U.map((u, i) => ({ tag: rk(u[0]), name: u[0][0].toUpperCase() + u[0].slice(1), status: `${m2(u)} brüt · ${u[3]} ${kTr} satışta`, items: [u[4] === u[5] ? 'Listede tek fiyat' : priceTr(u)], price: u[4] === u[5] ? cTr(u[4]) : fromTr(u[4]), hot: i === 0 })),
    progress: { title: 'Proje Durumu', text: `${p.name}: ${p.total} ${kTr}, ${p.done[0]}. Görseller proje sahibinin tanıtım çalışmasıdır.` },
    devTitle: 'BLN Group × ACC HOMES', devText: DEVT[0],
    locTitle: 'Konum', locText: `${p.area[0].replace(' · ', ', ')} / Antalya.`, mapQuery: p.mapQuery,
    cta: `${p.name} projesinde satıştaki ${villa ? 'villalar' : 'daireler'}, güncel fiyat ve yerinde gösterim için ACC HOMES ile iletişime geçin.`,
    contacts: [],
  });
  const build = (L) => {
    const en = L === 'en'; const li = en ? 1 : 2;
    const t = (u) => u[li]; const curr = en ? cEn : cRu; const ol = en ? p.olEn : p.olRu;
    const m2l = (u) => m2(u, en ? 'm²' : 'м²'); const gr = en ? 'gross' : 'брутто';
    const nm = en ? (villa ? 'villas' : 'flats') : (villa ? 'вилл' : 'квартир');
    const list = U.map((u) => `${u[3]} × ${t(u)} (${m2l(u)} ${gr})`).join(', ');
    const pr = (u) => (u[4] === u[5] ? curr(u[4]) : `${curr(u[4])} – ${curr(u[5])}`);
    const place = p.area[li].split(' · ')[0]; const areaC = p.area[li].replace(' · ', ', ');
    return {
      area: p.area[li],
      title: en ? `${p.name} ${place}: ${R} ${villa ? 'Villas' : 'Apartments'} for Sale` : `${p.name} ${place}: ${villa ? 'виллы' : 'квартиры'} ${R} в продаже`,
      eyebrow: `${p.area[li]} · BLN Group`,
      sub: en ? `${p.name} is a ${p.total}-${villa ? 'villa' : 'flat'} project by BLN Group (Belenli İnşaat) in ${areaC}, Antalya, ${p.done[1]}. ${p.note[1]} According to the price list of ${LIST_DATE}, prices start from ${curr(min)}.` : `${p.name} — проект BLN Group (Belenli İnşaat) на ${p.total} ${nm} в районе ${areaC} (Анталья), ${p.done[2]}. ${p.note[2]} По прайс-листу от ${LIST_DATE} цены от ${curr(min)}.`,
      desc: en ? `${p.name} ${place} by BLN Group: ${p.total}-${villa ? 'villa' : 'flat'} project, ${p.done[1]}. ${R} ${villa ? 'villas' : 'flats'} for sale from ${curr(min)}.` : `${p.name} (${place}) от BLN Group: проект на ${p.total} ${nm}, ${p.done[2]}. ${villa ? 'Виллы' : 'Квартиры'} ${R} от ${curr(min)}.`,
      badges: en ? [['💵', `From ${curr(min)}`, `Price list ${LIST_DATE}`], ['🏗️', p.statusShort[1], p.done[1]], ['🔑', `${n} available`, `${p.total}-${villa ? 'villa' : 'flat'} project · ${R}`]] : [['💵', `От ${curr(min)}`, `прайс-лист ${LIST_DATE}`], ['🏗️', p.statusShort[2], p.done[2]], ['🔑', `В продаже: ${n}`, `проект на ${p.total} ${nm} · ${R}`]],
      badgeNote: en ? `${p.pay[1]} Prices are from BLN Group’s price list valid on ${LIST_DATE} (in ${p.cur === 'EUR' ? 'euros' : 'US dollars'}, gross m²) and may change periodically. Ask ACC HOMES for current availability, payment plans and viewings.` : `${p.pay[2]} Цены из прайс-листа BLN Group, действующего на ${LIST_DATE} (в ${p.cur === 'EUR' ? 'евро' : 'долларах США'}, площадь брутто), и могут периодически меняться. Наличие, условия оплаты и показ уточняйте в ACC HOMES.`,
      walk: p.dist ? p.dist.map((d) => [d[0], en ? d[3] : d[4], en ? d[5] : d[6]]) : undefined,
      seoTitle: en ? `${p.name} ${place} | BLN Group ${villa ? 'Villas' : 'Apartments'} for Sale` : `${p.name} ${place} | ${villa ? 'Виллы' : 'Квартиры'} BLN Group`,
      faq: en ? [
        [`Where is ${p.name}?`, `In ${areaC}, Antalya. ${p.loc[1]}`],
        [`When is ${p.name} delivered?`, `${p.name}: ${p.done[1]}. ${p.pay[1]}`],
        [`Which ${villa ? 'villas' : 'flats'} are available at ${p.name}?`, `As of ${LIST_DATE}, ${n} ${villa ? 'villas' : 'flats'}: ${list}.`],
        [`What are the prices at ${p.name}?`, `${U.map((u) => `${t(u)} ${pr(u)}`).join('; ')}. A special discount may apply to cash purchases.`],
        [`What facilities does ${p.name} have?`, `${ol.join(', ')}.`],
        ['Can foreigners buy? Is it eligible for citizenship?', `Yes, foreign buyers can take a title deed. ${p.cit[1]} ACC HOMES advises in 12 languages and supports the title deed process.`],
      ] : [
        [`Где находится ${p.name}?`, `${areaC}, Анталья. ${p.loc[2]}`],
        [`Когда сдача ${p.name}?`, `${p.name}: ${p.done[2]}. ${p.pay[2]}`],
        [`Какие ${villa ? 'виллы' : 'квартиры'} в продаже в ${p.name}?`, `На ${LIST_DATE}: ${n} ${nm}: ${list}.`],
        [`Какие цены в ${p.name}?`, `${U.map((u) => `${t(u)} ${pr(u)}`).join('; ')}. При полной оплате возможна скидка.`],
        [`Какая инфраструктура в ${p.name}?`, `${ol.join(', ')}.`],
        ['Могут ли иностранцы купить? Подходит ли для гражданства?', `Да, иностранцы могут оформить тапу. ${p.cit[2]} ACC HOMES консультирует на 12 языках и сопровождает оформление тапу.`],
      ],
      tabs: [
        { id: 'konum', name: en ? 'Location' : 'Расположение', kicker: areaC, text: p.loc[li], units: p.locUnits[li], feats: [] },
        { id: 'daire', name: en ? (villa ? 'Villas' : 'Apartments') : (villa ? 'Виллы' : 'Квартиры'), kicker: R, text: en ? `${n} ${villa ? 'villas' : 'flats'} available: ${list}.` : `В продаже ${n} ${nm}: ${list}.`, units: U.map((u) => `${t(u)} · ${m2l(u)} ${gr}`), feats: [] },
        { id: 'yasam', name: en ? 'Facilities' : 'Инфраструктура', kicker: en ? `${p.total}-${villa ? 'villa' : 'flat'} project` : `проект на ${p.total} ${nm}`, text: p.note[li], units: ol.slice(0, 3), feats: ol.slice(3, 6) },
      ],
      featuresTitle: en ? (villa ? 'Villa Features' : 'Project and Apartment Features') : (villa ? 'Особенности вилл' : 'Особенности проекта и квартир'), features: ol.map((x) => ['✓', x]),
      phasesTitle: en ? (villa ? 'Available Villas and Price' : 'Available Flats and Prices') : (villa ? 'Виллы в продаже и цена' : 'Квартиры в продаже и цены'),
      phases: U.map((u, i) => ({ tag: rk(u[0]), name: t(u)[0].toUpperCase() + t(u).slice(1), status: en ? `${m2l(u)} gross · ${u[3]} available` : `${m2l(u)} брутто · в продаже: ${u[3]}`, items: [u[4] === u[5] ? (en ? 'Single list price' : 'Единая цена по прайсу') : pr(u)], price: u[4] === u[5] ? curr(u[4]) : (en ? `From ${curr(u[4])}` : `От ${curr(u[4])}`), hot: i === 0 })),
      progress: { title: en ? 'Project Status' : 'Статус проекта', text: en ? `${p.name}: ${p.total} ${villa ? 'villas' : 'flats'}, ${p.done[1]}. Visuals are the developer’s marketing material.` : `${p.name}: ${p.total} ${nm}, ${p.done[2]}. Изображения — рекламные материалы застройщика.` },
      devTitle: 'BLN Group × ACC HOMES', devText: DEVT[li],
      locTitle: en ? 'Location' : 'Расположение', locText: `${areaC}, ${en ? 'Antalya' : 'Анталья'}.`, mapQuery: p.mapQuery,
      cta: en ? `Contact ACC HOMES for available ${villa ? 'villas' : 'flats'}, current prices and a viewing at ${p.name}.` : `Свяжитесь с ACC HOMES, чтобы узнать о свободных ${villa ? 'виллах' : 'квартирах'}, актуальных ценах и показе в ${p.name}.`,
    };
  };
  BLN_EN[key] = build('en');
  BLN_RU[key] = build('ru');
}
