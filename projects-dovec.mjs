// Döveç Group (Kuzey Kıbrıs) projeleri (TR + EN + RU) ve Kuzey Kıbrıs projeleri hub sayfası. 17.12.2026
// Kaynak: Döveç Group'un 14.12.2026 tarihli tüm projeler fiyat listesi (GBP, toplam alan), Döveç acente görsel klasörü,
// dovecgroup.com proje sayfaları (konum, durum, teslim, birim sayısı, sosyal alanlar, mesafeler).
// Telefon, ada/parsel, tam adres, firma yetkilisi yazılmaz. RU proje metinleri çeviri belleğine DOV_RU'dan yazılır.
import fs from 'node:fs';

const IMGS = JSON.parse(fs.readFileSync(new URL('./data/dovec-imgs.json', import.meta.url), 'utf8'));
const LIST_DATE = '14.12.2026';
const DEV = 'Döveç Group';
const gbp = (n, sep) => '£' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep);
const F = [(n) => gbp(n, '.'), (n) => gbp(n, ','), (n) => gbp(n, ' ')];
const num = (x, L) => (L === 0 ? String(x).replace('.', ',') : String(x));

// units: [tip TR, tip EN, tip RU, min £, max £, min m², max m², müsait adet]  — m² = fiyat listesindeki toplam alan
const P = {
  dquerencia: {
    slug: 'querencia-long-beach-iskele-kibris', name: 'Querencia',
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus',
    st: ['İnşaatı süren proje · teslim 2027', 'Under construction · delivery 2027', 'Строится · сдача в 2027'],
    total: 705,
    units: [['Stüdyo', 'studio', 'студия', 156000, 170000, 43.48, 49.31, 6], ['1+1 daire', 'one-bedroom flat', 'квартира 1+1', 259000, 298000, 80.9, 84.77, 8], ['2+1 daire', 'two-bedroom flat', 'квартира 2+1', 259000, 359000, 110.04, 141.68, 7], ['3+1 daire', 'three-bedroom flat', 'квартира 3+1', 358000, 407000, 156.97, 162.83, 21], ['2+1 dubleks', 'two-bedroom duplex', 'дуплекс 2+1', 585000, 634000, 248.93, 269.1, 4], ['4+1 dubleks', 'four-bedroom duplex', 'дуплекс 4+1', 892000, 916000, 308.3, 327.36, 3], ['5+1 dubleks', 'five-bedroom duplex', 'дуплекс 5+1', 998000, 1136000, 416.34, 473.71, 5], ['2+1 penthouse', 'two-bedroom penthouse', 'пентхаус 2+1', 929000, 929000, 392.98, 392.98, 1], ['3+1 penthouse', 'three-bedroom penthouse', 'пентхаус 3+1', 1750000, 1750000, 417.3, 417.3, 1], ['4+1 penthouse', 'four-bedroom penthouse', 'пентхаус 4+1', 1399000, 1599000, 403, 501.6, 2], ['5+1 penthouse', 'five-bedroom penthouse', 'пентхаус 5+1', 1950000, 1950000, 443.13, 443.13, 1]],
    note: ['İskele’de, Long Beach sahilinin tam karşısında, kademeli mimarisiyle dikkat çeken dört kuleden oluşan 705 konutluk bir resort konut projesi. Sahile yaklaşık 400 m, Ercan Havalimanı’na yaklaşık 50 km mesafede; spa, beach club ve sonsuzluk havuzu gibi otel konseptli olanaklar sunuyor.', 'A 705-home resort project of four towers with stepped architecture, directly across from Long Beach in İskele. About 400 m from the beach and about 50 km from Ercan Airport, with hotel-style amenities such as a spa, a beach club and an infinity pool.', 'Курортный проект из четырёх ступенчатых башен на 705 квартир напротив пляжа Лонг-Бич в Искеле. Около 400 м до пляжа и около 50 км до аэропорта Эрджан; спа, бич-клуб и инфинити-бассейн в концепции отеля.'],
    ol: ['Long Beach sahiline yaklaşık 400 m', 'Spa merkezi ve beach club', 'Sonsuzluk havuzu, aquapark ve çocuk havuzu', 'Concierge, resepsiyon ve housekeeping', 'Steakhouse, restoran ve kafe', 'Fitness salonu', 'Kuaför ve kuru temizleme', 'Elektrikli araç şarj istasyonu', '7/24 güvenlik, asansör ve otopark', 'Home office konsepti'],
    olEn: ['About 400 m to Long Beach', 'Spa centre and beach club', 'Infinity pool, aquapark and children’s pool', 'Concierge, reception and housekeeping', 'Steakhouse, restaurant and café', 'Gym', 'Hairdresser and dry cleaning', 'Electric vehicle charging station', '24/7 security, lifts and parking', 'Home-office concept'],
    olRu: ['Около 400 м до пляжа Лонг-Бич', 'Спа-центр и бич-клуб', 'Инфинити-бассейн, аквапарк и детский бассейн', 'Консьерж, ресепшн и уборка', 'Стейк-хаус, ресторан и кафе', 'Фитнес-зал', 'Парикмахерская и химчистка', 'Зарядка для электромобилей', 'Охрана 24/7, лифты и парковка', 'Концепция домашнего офиса'],
  },
  ddpoint: {
    slug: 'd-point-long-beach-iskele-kibris', name: 'D-Point',
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus',
    st: ['İnşaatı süren proje · teslim Aralık 2028', 'Under construction · delivery December 2028', 'Строится · сдача в декабре 2028'],
    total: 405, mixed: true,
    units: [['Stüdyo (1+0)', 'studio (1+0)', 'студия (1+0)', 127000, 146000, 42.63, 51.34, 29], ['1+1 daire', 'one-bedroom flat', 'квартира 1+1', 137000, 224000, 75.73, 128.69, 62], ['2+1 daire', 'two-bedroom flat', 'квартира 2+1', 207000, 240000, 113.73, 122.85, 25], ['3+1 daire', 'three-bedroom flat', 'квартира 3+1', 251000, 251000, 181.04, 181.04, 1], ['Ofis', 'office', 'офис', 169000, 289000, 82.4, 140.44, 9], ['Dükkan', 'shop', 'магазин', 517000, 733000, 158, 232, 3]],
    note: ['İskele ile Long Beach arasında, ana yol üzerinde konut, ofis ve dükkanları bir araya getiren 405 birimlik karma proje. 3.000 m² merkezi meydanı, iş merkezi ve avlu düzenindeki sakin konut bölümüyle bölgenin buluşma noktası olarak tasarlandı; inşaatı Mayıs 2025’te başladı.', 'A 405-unit mixed-use project of homes, offices and shops on the main road between İskele and Long Beach. Designed as a meeting point for the area with a 3,000 m² central square, a business centre and a quiet courtyard-style residential section; construction began in May 2025.', 'Смешанный проект на 405 объектов — квартиры, офисы и магазины — на главной дороге между Искеле и Лонг-Бич. Центральная площадь 3 000 м², бизнес-центр и тихая жилая часть с внутренними дворами; строительство начато в мае 2025.'],
    ol: ['3.000 m² merkezi meydan', 'İş merkezi ve coworking alanı', 'Ofis ve dükkan seçenekleri', 'Yüzme havuzu, aquapark ve çocuk havuzu', 'Çocuk oyun alanı', 'Resepsiyon ve home office konsepti', 'Elektrikli araç şarj istasyonu', 'Jeneratör, video diyafon, yangın algılama', '7/24 güvenlik ve otopark'],
    olEn: ['3,000 m² central square', 'Business centre and coworking space', 'Office and shop units', 'Swimming pool, aquapark and children’s pool', 'Children’s playground', 'Reception and home-office concept', 'Electric vehicle charging station', 'Generator, video intercom, fire detection', '24/7 security and parking'],
    olRu: ['Центральная площадь 3 000 м²', 'Бизнес-центр и коворкинг', 'Офисы и магазины', 'Бассейн, аквапарк и детский бассейн', 'Детская площадка', 'Ресепшн и концепция домашнего офиса', 'Зарядка для электромобилей', 'Генератор, видеодомофон, пожарная сигнализация', 'Охрана 24/7 и парковка'],
  },
  dcyplatinum: {
    slug: 'courtyard-platinum-iskele-kibris', name: 'Courtyard Platinum',
    reg: 'iskele', place: ['Boğaz, İskele', 'Boğaz, İskele', 'Богаз, Искеле'], map: 'Boğaz, İskele, Northern Cyprus',
    st: ['İnşaatı süren proje · planlanan teslim Aralık 2026', 'Under construction · planned delivery December 2026', 'Строится · плановая сдача в декабре 2026'],
    total: 952,
    units: [['Stüdyo', 'studio', 'студия', 127000, 143000, 48, 48, 22], ['1+1 daire', 'one-bedroom flat', 'квартира 1+1', 176000, 189000, 81, 81, 38], ['1+1 dubleks', 'one-bedroom duplex', 'дуплекс 1+1', 164000, 188000, 69, 69, 25], ['2+1 dubleks', 'two-bedroom duplex', 'дуплекс 2+1', 219000, 242000, 112, 112, 34], ['2+1 dubleks (L)', 'two-bedroom duplex (L)', 'дуплекс 2+1 (L)', 231000, 262000, 121, 121, 17], ['3+1 daire', 'three-bedroom flat', 'квартира 3+1', 316000, 330000, 163, 163, 5], ['3+1 dubleks', 'three-bedroom duplex', 'дуплекс 3+1', 316000, 344000, 174, 174, 10]],
    note: ['İskele’nin Boğaz bölgesinde, 952 konutluk, yatay mimarili ve geniş avlulu bir site. Sahile yaklaşık 600 m, hastaneye 4,3 km, Ercan Havalimanı’na yaklaşık 32,5 km mesafede; Türk hamamı, spa, padel kortları ve aquapark gibi olanaklar sunuyor.', 'A 952-home low-rise complex with large courtyards in the Boğaz area of İskele. About 600 m from the beach, 4.3 km from a hospital and about 32.5 km from Ercan Airport, with a Turkish bath, spa, padel courts and an aquapark.', 'Малоэтажный комплекс на 952 квартиры с большими внутренними дворами в районе Богаз (Искеле). Около 600 м до моря, 4,3 км до больницы и около 32,5 км до аэропорта Эрджан; хаммам, спа, корты для падела и аквапарк.'],
    ol: ['Sahile yaklaşık 600 m', 'Türk hamamı ve spa merkezi', 'Padel kortları', 'Aquapark, açık ve kapalı havuzlar, çocuk havuzu', 'Concierge, resepsiyon ve housekeeping', 'Fitness salonu, restoran ve kafe', 'Kuaför ve kuru temizleme', 'Elektrikli araç şarj istasyonu', '7/24 güvenlik ve otopark'],
    olEn: ['About 600 m to the beach', 'Turkish bath and spa centre', 'Padel courts', 'Aquapark, indoor and outdoor pools, children’s pool', 'Concierge, reception and housekeeping', 'Gym, restaurant and café', 'Hairdresser and dry cleaning', 'Electric vehicle charging station', '24/7 security and parking'],
    olRu: ['Около 600 м до моря', 'Хаммам и спа-центр', 'Корты для падела', 'Аквапарк, открытые и крытые бассейны, детский бассейн', 'Консьерж, ресепшн и уборка', 'Фитнес-зал, ресторан и кафе', 'Парикмахерская и химчистка', 'Зарядка для электромобилей', 'Охрана 24/7 и парковка'],
  },
  dnatulux: {
    slug: 'natulux-tatlisu-kibris', name: 'Natulux',
    reg: 'tatlisu', place: ['Küçük Erenköy, Tatlısu', 'Küçük Erenköy, Tatlısu', 'Кючюк-Эренкёй, Татлысу'], map: 'Küçük Erenköy, Tatlısu, Northern Cyprus',
    st: ['İnşaatı süren proje · teslim Mayıs 2027', 'Under construction · delivery May 2027', 'Строится · сдача в мае 2027'],
    total: 97,
    units: [['1+1 daire', 'one-bedroom flat', 'квартира 1+1', 214000, 220000, 87.5, 87.5, 10], ['2+1 daire', 'two-bedroom flat', 'квартира 2+1', 316000, 376000, 133, 164, 12], ['3+1 daire', 'three-bedroom home', 'резиденция 3+1', 478000, 1140000, 184, 377, 3]],
    note: ['Tatlısu’nun Küçük Erenköy bölgesinde, deniz kıyısında kurulan 97 konutluk butik proje. Kademeli mimarisi sayesinde konutların büyük kısmı açık deniz manzarasına bakacak şekilde tasarlandı; kapalı havuz, spa, Türk hamamı, açık hava sineması ve su sporları gibi olanaklar sunuyor.', 'A 97-home boutique seafront project in the Küçük Erenköy area of Tatlısu. Its stepped architecture is designed so that most homes face the open sea, with an indoor pool, spa, Turkish bath, open-air cinema and water sports.', 'Бутик-проект на 97 резиденций на берегу моря в районе Кючюк-Эренкёй (Татлысу). Ступенчатая архитектура ориентирует большинство резиденций на открытое море; крытый бассейн, спа, хаммам, кинотеатр под открытым небом и водные виды спорта.'],
    ol: ['Deniz kıyısında konum', 'Kapalı ve açık yüzme havuzu, çocuk havuzu', 'Spa merkezi ve Türk hamamı', 'Concierge', 'Fitness salonu', 'Açık hava sineması ve su sporları', 'Akıllı ev sistemi', 'Elektrikli araç şarj istasyonu', '7/24 güvenlik ve otopark'],
    olEn: ['Seafront location', 'Indoor and outdoor pools, children’s pool', 'Spa centre and Turkish bath', 'Concierge', 'Gym', 'Open-air cinema and water sports', 'Smart-home system', 'Electric vehicle charging station', '24/7 security and parking'],
    olRu: ['Расположение на берегу моря', 'Крытый и открытый бассейны, детский бассейн', 'Спа-центр и хаммам', 'Консьерж', 'Фитнес-зал', 'Кинотеатр под открытым небом и водные виды спорта', 'Система «умный дом»', 'Зарядка для электромобилей', 'Охрана 24/7 и парковка'],
  },
  dlaisla: {
    slug: 'la-isla-villas-iskele-kibris', name: 'La Isla Villas',
    reg: 'iskele', place: ['Ötüken, İskele', 'Ötüken, İskele', 'Отюкен, Искеле'], map: 'Ötüken, İskele, Northern Cyprus',
    st: ['Teslim edildi (Şubat 2025)', 'Delivered (February 2025)', 'Сдан (февраль 2025)'],
    total: 211,
    units: [['1+1 daire', 'one-bedroom flat', 'квартира 1+1', 99900, 173900, 37, 69, 6], ['2+1 daire', 'two-bedroom flat', 'квартира 2+1', 169900, 169900, 76, 76, 1], ['2+1 loft dubleks', 'two-bedroom loft duplex', 'лофт-дуплекс 2+1', 191000, 191000, 104.5, 104.5, 3], ['4+1 villa', 'four-bedroom villa', 'вилла 4+1', 417000, 417000, 326, 326, 2], ['5+1 villa', 'five-bedroom villa', 'вилла 5+1', 600000, 600000, 407, 407, 1]],
    note: ['İskele’nin Ötüken bölgesinde, Long Beach’e yakın, Şubat 2025’te teslim edilmiş 211 birimlik villa ve daire sitesi. Havuzlu müstakil villalar, bahçe katı daireler ve loft dubleksler; site içinde market, eczane, restoran ve spa bulunuyor.', 'A 211-unit complex of villas and flats in the Ötüken area of İskele, near Long Beach, delivered in February 2025. Detached villas with pools, garden flats and loft duplexes, with a supermarket, pharmacy, restaurant and spa on site.', 'Комплекс вилл и квартир на 211 объектов в районе Отюкен (Искеле), недалеко от Лонг-Бич, сдан в феврале 2025. Отдельные виллы с бассейнами, квартиры с садом и лофт-дуплексы; на территории супермаркет, аптека, ресторан и спа.'],
    ol: ['Teslim edilmiş, hemen kullanılabilir site', 'Havuzlu müstakil villalar', 'Yüzme havuzu ve çocuk havuzu', 'Spa merkezi ve fitness', 'Süpermarket, eczane ve kasap', 'Restoran, kafe, sports bar ve grill house', 'Site yönetim ofisi', 'Jeneratör, video diyafon, yangın algılama', '7/24 güvenlik ve otopark'],
    olEn: ['Delivered, ready-to-use complex', 'Detached villas with private pools', 'Swimming pool and children’s pool', 'Spa centre and gym', 'Supermarket, pharmacy and butcher', 'Restaurant, café, sports bar and grill house', 'On-site management office', 'Generator, video intercom, fire detection', '24/7 security and parking'],
    olRu: ['Сданный комплекс, готов к заселению', 'Отдельные виллы с бассейнами', 'Бассейн и детский бассейн', 'Спа-центр и фитнес', 'Супермаркет, аптека и мясная лавка', 'Ресторан, кафе, спорт-бар и гриль-хаус', 'Офис управления комплексом', 'Генератор, видеодомофон, пожарная сигнализация', 'Охрана 24/7 и парковка'],
  },
  dpanorama: {
    slug: 'panorama-long-beach-iskele-kibris', name: 'Panorama',
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus',
    st: ['Teslim edildi', 'Delivered', 'Сдан'],
    units: [['1+1 daire', 'one-bedroom flat', 'квартира 1+1', 167000, 187000, 75.5, 76.5, 3], ['2+1 daire', 'two-bedroom flat', 'квартира 2+1', 187000, 391000, 91.25, 134, 6], ['4+1 dubleks', 'four-bedroom duplex', 'дуплекс 4+1', 408000, 408000, 229.5, 229.5, 1]],
    note: ['Long Beach İskele’de, sahile yürüme mesafesinde, teslim edilmiş yüksek katlı bir konut projesi. Geniş teraslı daireler, havuz ve havuz başı kafe-restoran; Döveç’in profesyonel kiralama yönetimi bu projede aktif olarak çalışıyor.', 'A delivered high-rise residential project in Long Beach, İskele, within walking distance of the beach. Flats with large terraces, a pool and a poolside café-restaurant; Döveç’s professional rental management is active in this project.', 'Сданный высотный жилой проект на Лонг-Бич (Искеле) в пешей доступности от пляжа. Квартиры с большими террасами, бассейн и кафе-ресторан у бассейна; в проекте работает профессиональное управление арендой Döveç.'],
    ol: ['Teslim edilmiş proje', 'Long Beach sahiline yürüme mesafesi', 'Yüzme havuzu ve çocuk havuzu', 'Havuz başı kafe-restoran', 'Çocuk oyun alanı', 'Geniş teraslı daireler', 'Döveç profesyonel kiralama yönetimi'],
    olEn: ['Delivered project', 'Walking distance to Long Beach', 'Swimming pool and children’s pool', 'Poolside café-restaurant', 'Children’s playground', 'Flats with large terraces', 'Döveç professional rental management'],
    olRu: ['Сданный проект', 'Пешая доступность до пляжа Лонг-Бич', 'Бассейн и детский бассейн', 'Кафе-ресторан у бассейна', 'Детская площадка', 'Квартиры с большими террасами', 'Профессиональное управление арендой Döveç'],
  },
  dskysakarya: {
    slug: 'sky-sakarya-gazimagusa-kibris', name: 'Sky Sakarya',
    reg: 'magusa', place: ['Gazimağusa', 'Famagusta', 'Фамагуста'], map: 'Sakarya, Gazimağusa, Northern Cyprus',
    st: ['Teslim edildi (Mayıs 2023)', 'Delivered (May 2023)', 'Сдан (май 2023)'],
    units: [['1+1 daire', 'one-bedroom flat', 'квартира 1+1', 169000, 169000, 104.42, 104.42, 1], ['2+1 daire', 'two-bedroom flat', 'квартира 2+1', 126000, 166000, 91.58, 95.28, 3], ['3+1 daire', 'three-bedroom flat', 'квартира 3+1', 216000, 227000, 144.35, 179, 3]],
    note: ['Gazimağusa’nın merkezindeki Sakarya bölgesinde, Mayıs 2023’te teslim edilmiş yüksek katlı konut ve ticaret projesi. Zemin katta dükkanlar ve kafeler; şehir merkezi, Doğu Akdeniz Üniversitesi ve sahillere kısa mesafede.', 'A high-rise residential and commercial project in the Sakarya area in the centre of Famagusta, delivered in May 2023. Shops and cafés on the ground floor; a short distance from the city centre, Eastern Mediterranean University and the beaches.', 'Высотный жилой и коммерческий проект в районе Сакарья в центре Фамагусты, сдан в мае 2023. Магазины и кафе на первом этаже; недалеко от центра города, Восточно-Средиземноморского университета и пляжей.'],
    ol: ['Teslim edilmiş proje', 'Gazimağusa şehir merkezinde', 'Zemin katta dükkanlar, kafe ve restoran', 'Doğu Akdeniz Üniversitesi’ne yakın', 'Açık ve kapalı otopark', 'Güvenlik'],
    olEn: ['Delivered project', 'In the centre of Famagusta', 'Shops, café and restaurant on the ground floor', 'Close to Eastern Mediterranean University', 'Open and covered parking', 'Security'],
    olRu: ['Сданный проект', 'В центре Фамагусты', 'Магазины, кафе и ресторан на первом этаже', 'Рядом с Восточно-Средиземноморским университетом', 'Открытая и крытая парковка', 'Охрана'],
  },
};

const DEVT = ['Döveç Group, 1989’dan bu yana Kuzey Kıbrıs’ta konut üreten bir geliştirici grubudur. 4.000’i aşkın konut teslim etmiş, PropertyNC ödülleri dahil 22 uluslararası ödül almıştır ve 40’tan fazla ülkeden alıcıya hizmet vermektedir. Projeleri İskele / Long Beach, Gazimağusa ve Tatlısu bölgelerinde yoğunlaşır. ACC HOMES International Real Estate, Döveç projelerinde alıcılara fiyat listesi, birim seçimi ve satın alma sürecinde destek verir.', 'Döveç Group has been building homes in Northern Cyprus since 1989. It has delivered more than 4,000 homes, won 22 international awards including PropertyNC awards, and serves buyers from more than 40 countries. Its projects are concentrated in İskele / Long Beach, Famagusta and Tatlısu. ACC HOMES International Real Estate supports buyers with price lists, unit selection and the purchase process for Döveç projects.', 'Döveç Group строит жильё на Северном Кипре с 1989 года. Сдано более 4 000 квартир, получено 22 международные награды, включая PropertyNC; среди покупателей — граждане более 40 стран. Проекты сосредоточены в Искеле / Лонг-Бич, Фамагусте и Татлысу. ACC HOMES International Real Estate помогает покупателям с прайс-листами, выбором объекта и процессом покупки в проектах Döveç.'];
const REG = {
  iskele: ['İskele, Kuzey Kıbrıs’ın doğu kıyısında en hızlı gelişen bölgedir. Long Beach sahili boyunca sahil yürüyüş yolları, beach club’lar, restoranlar ve yeni altyapı bir arada bulunur; Gazimağusa şehir merkezine yaklaşık 15 dakika, Ercan Havalimanı’na yaklaşık 50 dakika mesafededir.', 'İskele is the fastest-growing district on the east coast of Northern Cyprus. Along Long Beach there are seaside walkways, beach clubs, restaurants and new infrastructure; Famagusta city centre is about 15 minutes and Ercan Airport about 50 minutes away.', 'Искеле — самый быстроразвивающийся район восточного побережья Северного Кипра. Вдоль пляжа Лонг-Бич — набережные, бич-клубы, рестораны и новая инфраструктура; до центра Фамагусты около 15 минут, до аэропорта Эрджан около 50 минут.'],
  tatlisu: ['Tatlısu, Gazimağusa’nın kuzeydoğusunda, Beşparmak Dağları ile deniz arasında kalan sakin bir kıyı bölgesidir. Düşük yoğunluklu yapılaşma ve doğa ile iç içe yaşam arayanlar için uygundur.', 'Tatlısu is a quiet coastal area north-east of Famagusta, between the Beşparmak (Kyrenia) Mountains and the sea. It suits buyers looking for low-density living close to nature.', 'Татлысу — спокойный прибрежный район к северо-востоку от Фамагусты, между горами Бешпармак и морем. Подходит тем, кто ищет жизнь с низкой плотностью застройки на природе.'],
  magusa: ['Gazimağusa (Famagusta), Kuzey Kıbrıs’ın güneydoğu kıyısında, surlarla çevrili tarihi kenti ve Doğu Akdeniz Üniversitesi ile bilinen bir şehirdir. Şehir içi daireler hem oturum hem öğrenci kiralaması açısından talep görür.', 'Famagusta is a city on the south-east coast of Northern Cyprus, known for its walled old town and Eastern Mediterranean University. City-centre flats are in demand both for living and for student rentals.', 'Фамагуста — город на юго-восточном побережье Северного Кипра, известный старым городом в крепостных стенах и Восточно-Средиземноморским университетом. Квартиры в центре востребованы и для жизни, и для сдачи студентам.'],
};
const REGN = { iskele: ['İskele · Long Beach', 'İskele · Long Beach', 'Искеле · Лонг-Бич'], tatlisu: ['Tatlısu', 'Tatlısu', 'Татлысу'], magusa: ['Gazimağusa', 'Famagusta', 'Фамагуста'] };
const KKTC = ['Kuzey Kıbrıs', 'Northern Cyprus', 'Северный Кипр'];
const BUY = ['KKTC vatandaşı olmayan alıcılar, Bakanlar Kurulu’ndan satın alma izni alarak mülk edinebilir; başvuru süreci genellikle geliştiricinin hukuk ekibi tarafından yürütülür. Satış sözleşmesi çoğunlukla rezervasyondan 2–4 hafta sonra imzalanır; izin birkaç aydan bir yıla kadar sürebilir ve tapu devri izinden sonra yapılır. Tapulu mülk, oturum izni başvurusunda gelir şartından muafiyet sağlayabilir; ancak oturum izni otomatik değildir. Kesin bilgi için bağımsız bir avukattan görüş alınmasını öneririz.', 'Buyers who are not citizens of Northern Cyprus can acquire property with a Permission to Purchase from the Council of Ministers; the application is usually handled by the developer’s legal team. The sales contract is usually signed 2–4 weeks after reservation; the permission can take from several months to a year, and the title transfer follows approval. A title deed can exempt owners from the income requirement when applying for residency, but residency is not automatic. We recommend getting advice from an independent lawyer.', 'Покупатели, не являющиеся гражданами Северного Кипра, приобретают недвижимость по разрешению Совета министров; заявку обычно ведёт юридическая служба застройщика. Договор купли-продажи обычно подписывается через 2–4 недели после бронирования; получение разрешения занимает от нескольких месяцев до года, после чего оформляется переход права собственности. Наличие тапу может освобождать от требования к доходу при подаче на ВНЖ, но ВНЖ не выдаётся автоматически. Рекомендуем консультацию независимого юриста.'];
const PAY = ['Döveç projelerinin çoğunda inşaat süresince faizsiz taksitli ödeme seçenekleri bulunur; koşullar projeye ve birime göre değişir.', 'Most Döveç projects offer interest-free instalment plans during construction; terms vary by project and unit.', 'В большинстве проектов Döveç доступна беспроцентная рассрочка на период строительства; условия зависят от проекта и объекта.'];

const img = (key, n) => `/img/${key}/${n}.webp`;
const range = (u, L) => (u[5] === u[6] ? `${num(u[5], L)}` : `${num(u[5], L)}–${num(u[6], L)}`);
const tagOf = (u, li = 0) => (u[0].match(/^\d\+\d/) || [u[li].split(' ')[0]])[0].replace(/^./, (c) => c.toUpperCase());

export const DOV_TR = [];
export const DOV_EN = {};
export const DOV_RU = {};

for (const [key, p] of Object.entries(P)) {
  const U = p.units; const min = Math.min(...U.map((u) => u[3])); const cnt = U.reduce((a, u) => a + u[7], 0);
  const imgs = IMGS[key] || []; const hero = imgs.length ? img(key, imgs[0]) : undefined; const gal = imgs.slice(1).map((i) => img(key, i));
  const prc = (u, L) => { const f = F[L]; return u[3] === u[4] ? f(u[3]) : `${f(u[3])} – ${f(u[4])}`; };
  const fromTr = `${F[0](min)}’den`;
  const unitsTr = U.map((u) => `${u[0]} (${range(u, 0)} m²)`).join(', ');
  const villa = /villa/i.test(p.name);
  const kind = [p.mixed ? 'konut, ofis ve dükkan' : villa ? 'villa ve daire' : 'daire', p.mixed ? 'homes, offices and shops' : villa ? 'villas and flats' : 'apartments', p.mixed ? 'квартиры, офисы и магазины' : villa ? 'виллы и квартиры' : 'квартиры'];
  const rg = REGN[p.reg];
  DOV_TR.push({
    key, slug: p.slug, name: p.name, area: `${p.place[0]}, ${KKTC[0]}`, developer: DEV, region: KKTC[1], country: 'CY',
    card: `${p.name}, Döveç Group’un ${p.place[0]} (Kuzey Kıbrıs) projesi. ${p.st[0]}; ${cnt} müsait birim, fiyatlar ${fromTr} başlıyor.`,
    cardEn: `${p.name} by Döveç Group in ${p.place[1]}, Northern Cyprus. ${p.st[1]}; ${cnt} units available from ${F[1](min)}.`,
    cover: hero, media: { hero, gallery: gal },
    title: `${p.name} ${p.place[0]}: Kuzey Kıbrıs’ta Satılık ${p.mixed ? 'Konut, Ofis ve Dükkanlar' : villa ? 'Villa ve Daireler' : 'Daireler'}`,
    eyebrow: `${p.place[0]} · Kuzey Kıbrıs · Döveç`,
    sub: `${p.name}, Döveç Group tarafından Kuzey Kıbrıs’ta ${p.place[0]} bölgesinde geliştirilen bir projedir. ${p.note[0]} ${LIST_DATE} tarihli fiyat listesine göre ${cnt} birim müsait ve fiyatlar ${fromTr} başlıyor.`,
    desc: `${p.name} ${p.place[0]}, Kuzey Kıbrıs (Döveç): satılık ${kind[0]}, ${fromTr}. Fiyat listesi, birim tipleri ve satın alma süreci: ACC HOMES.`,
    badges: [['💷', `${fromTr}`, `${LIST_DATE} fiyat listesi`], ['🏗️', p.st[0], p.total ? `${p.total.toLocaleString('tr-TR')} birimlik proje` : 'Döveç Group'], ['🔑', `${cnt} müsait birim`, `${num(Math.min(...U.map((u) => u[5])), 0)}–${num(Math.max(...U.map((u) => u[6])), 0)} m²`]],
    badgeNote: `Fiyatlar Döveç Group’un ${LIST_DATE} tarihli fiyat listesinden alınmıştır (İngiliz sterlini; alanlar listedeki toplam alandır). Stok ve fiyatlar değişebilir; güncel liste, ödeme planı ve birim seçimi için ACC HOMES’a danışın.`,
    seoTitle: `${p.name} ${p.place[0]} Kıbrıs | ${F[0](min)}’den Satılık`,
    faq: [
      [`${p.name} nerede?`, `Kuzey Kıbrıs’ta, ${p.place[0]} bölgesindedir. ${REG[p.reg][0]}`],
      [`${p.name} hangi firmanın projesi?`, `${p.name}, 1989’dan bu yana Kuzey Kıbrıs’ta konut üreten Döveç Group’un projesidir.`],
      [`${p.name} projesinde hangi birimler var?`, `${unitsTr}.`],
      [`${p.name} fiyatları ne kadar?`, `${U.map((u) => `${u[0]} ${prc(u, 0)}`).join('; ')}. Fiyatlar ${LIST_DATE} tarihli listedendir; güncel liste için ACC HOMES’a danışın.`],
      [`${p.name} projesinde hangi olanaklar var?`, `${p.ol.join(', ')}.`],
      ['Kuzey Kıbrıs’ta yabancılar ve Türk vatandaşları nasıl mülk alır?', BUY[0]],
      ['Taksitli ödeme var mı?', PAY[0]],
    ],
    tabs: [
      { id: 'konum', name: 'Konum', kicker: p.place[0], text: REG[p.reg][0], units: [p.place[0], KKTC[0], p.st[0]], feats: [] },
      { id: 'daire', name: 'Birimler', kicker: `${cnt} müsait`, text: `Müsait birimler: ${unitsTr}.`, units: U.map((u) => `${u[0]} · ${range(u, 0)} m² · ${u[7]} adet`), feats: [] },
      { id: 'yasam', name: 'Olanaklar', kicker: p.st[0], text: p.note[0], units: p.ol.slice(0, 3), feats: p.ol.slice(3, 7) },
    ],
    featuresTitle: 'Proje Olanakları', features: p.ol.map((t) => ['✓', t]),
    phasesTitle: 'Birim Tipleri ve Fiyatlar',
    phases: U.map((u, i) => ({ tag: tagOf(u), name: u[0].replace(/^./, (c) => c.toUpperCase()), status: `${range(u, 0)} m² · ${u[7]} müsait`, items: [u[3] !== u[4] ? 'Kat ve cepheye göre' : 'Güncel stok için danışın'], price: prc(u, 0), hot: i === 0 })),
    progress: { title: 'Proje Durumu ve Ödeme', text: `${p.name}: ${p.st[0]}. ${PAY[0]} Görseller geliştiricinin tanıtım çalışmasıdır.` },
    devTitle: 'Döveç Group × ACC HOMES', devText: DEVT[0],
    locTitle: 'Konum', locText: `${p.place[0]}, Kuzey Kıbrıs.`, mapQuery: p.map,
    cta: `${p.name} projesinde müsait birimler, güncel fiyat listesi ve ödeme planı için ACC HOMES ile iletişime geçin.`,
    contacts: [],
  });
  const build = (L) => {
    const en = L === 'en'; const li = en ? 1 : 2; const t = (u) => u[li]; const ol = en ? p.olEn : p.olRu;
    const m = en ? 'm²' : 'м²';
    const list = U.map((u) => `${t(u)} (${range(u, li)} ${m})`).join(', ');
    const from = en ? `from ${F[1](min)}` : `от ${F[2](min)}`;
    return {
      area: `${p.place[li]}, ${KKTC[li]}`,
      title: en ? `${p.name} ${p.place[1]}: ${kind[1].replace(/^./, (c) => c.toUpperCase())} for Sale in North Cyprus` : `${p.name} ${p.place[2]}: ${kind[2]} на Северном Кипре`,
      eyebrow: `${p.place[li]} · ${KKTC[li]} · Döveç`,
      sub: en ? `${p.name} is a project by Döveç Group in ${p.place[1]}, Northern Cyprus. ${p.note[1]} According to the price list of ${LIST_DATE}, ${cnt} units are available and prices start ${from}.` : `${p.name} — проект Döveç Group в районе ${p.place[2]} (Северный Кипр). ${p.note[2]} По прайс-листу от ${LIST_DATE} в продаже ${cnt} объектов, цены ${from}.`,
      desc: en ? `${p.name}, ${p.place[1]}, North Cyprus (Döveç): ${kind[1]} for sale ${from}. Prices, unit types and the buying process with ACC HOMES.` : `${p.name}, ${p.place[2]}, Северный Кипр (Döveç): ${kind[2]} ${from}. Прайс-лист от ${LIST_DATE}, типы объектов и процесс покупки — ACC HOMES.`,
      badges: en ? [['💷', `From ${F[1](min)}`, `Price list ${LIST_DATE}`], ['🏗️', p.st[1], p.total ? `${p.total.toLocaleString('en-US')}-unit project` : 'Döveç Group'], ['🔑', `${cnt} units available`, `${Math.min(...U.map((u) => u[5]))}–${Math.max(...U.map((u) => u[6]))} m²`]] : [['💷', `От ${F[2](min)}`, `прайс-лист ${LIST_DATE}`], ['🏗️', p.st[2], p.total ? `проект на ${p.total} объектов` : 'Döveç Group'], ['🔑', `в продаже: ${cnt}`, `${Math.min(...U.map((u) => u[5]))}–${Math.max(...U.map((u) => u[6]))} м²`]],
      badgeNote: en ? `Prices are taken from Döveç Group’s price list of ${LIST_DATE} (British pounds; areas are the total areas in the list). Availability and prices may change; ask ACC HOMES for the current list, payment plan and unit selection.` : `Цены взяты из прайс-листа Döveç Group от ${LIST_DATE} (фунты стерлингов; площади — общая площадь по списку). Наличие и цены могут меняться; актуальный список, план оплаты и выбор объекта — в ACC HOMES.`,
      seoTitle: en ? `${p.name} ${p.place[1]}, North Cyprus | From ${F[1](min)}` : `${p.name} ${p.place[2]}, Северный Кипр | от ${F[2](min)}`,
      faq: en ? [
        [`Where is ${p.name}?`, `In ${p.place[1]}, Northern Cyprus. ${REG[p.reg][1]}`],
        [`Who is the developer of ${p.name}?`, `${p.name} is a project by Döveç Group, which has been building homes in Northern Cyprus since 1989.`],
        [`Which units are available at ${p.name}?`, `${list}.`],
        [`What are the prices at ${p.name}?`, `${U.map((u) => `${t(u)} ${prc(u, 1)}`).join('; ')}. Prices are from the list of ${LIST_DATE}; ask ACC HOMES for the current list.`],
        [`What amenities does ${p.name} have?`, `${ol.join(', ')}.`],
        ['How do foreigners buy property in Northern Cyprus?', BUY[1]],
        ['Is there an instalment plan?', PAY[1]],
      ] : [
        [`Где находится ${p.name}?`, `${p.place[2]}, Северный Кипр. ${REG[p.reg][2]}`],
        [`Кто застройщик ${p.name}?`, `${p.name} — проект Döveç Group, строящей жильё на Северном Кипре с 1989 года.`],
        [`Какие объекты есть в продаже в ${p.name}?`, `${list}.`],
        [`Какие цены в ${p.name}?`, `${U.map((u) => `${t(u)} ${prc(u, 2)}`).join('; ')}. Цены по прайс-листу от ${LIST_DATE}; актуальный список уточняйте в ACC HOMES.`],
        [`Какая инфраструктура в ${p.name}?`, `${ol.join(', ')}.`],
        ['Как иностранцу купить недвижимость на Северном Кипре?', BUY[2]],
        ['Есть ли рассрочка?', PAY[2]],
      ],
      tabs: [
        { id: 'konum', name: en ? 'Location' : 'Расположение', kicker: p.place[li], text: REG[p.reg][li], units: [p.place[li], KKTC[li], p.st[li]], feats: [] },
        { id: 'daire', name: en ? 'Units' : 'Объекты', kicker: en ? `${cnt} available` : `в продаже: ${cnt}`, text: en ? `Available units: ${list}.` : `В продаже: ${list}.`, units: U.map((u) => `${t(u)} · ${range(u, li)} ${m} · ${u[7]}`), feats: [] },
        { id: 'yasam', name: en ? 'Amenities' : 'Инфраструктура', kicker: p.st[li], text: p.note[li], units: ol.slice(0, 3), feats: ol.slice(3, 7) },
      ],
      featuresTitle: en ? 'Project Amenities' : 'Инфраструктура проекта', features: ol.map((x) => ['✓', x]),
      phasesTitle: en ? 'Unit Types and Prices' : 'Типы объектов и цены',
      phases: U.map((u, i) => ({ tag: tagOf(u, li), name: t(u).replace(/^./, (c) => c.toUpperCase()), status: en ? `${range(u, 1)} m² · ${u[7]} available` : `${range(u, 2)} м² · в продаже: ${u[7]}`, items: [u[3] !== u[4] ? (en ? 'Depending on floor and aspect' : 'В зависимости от этажа и стороны') : (en ? 'Ask for current availability' : 'Наличие уточняйте')], price: prc(u, li), hot: i === 0 })),
      progress: { title: en ? 'Project Status and Payment' : 'Статус проекта и оплата', text: en ? `${p.name}: ${p.st[1]}. ${PAY[1]} Visuals are the developer’s marketing material.` : `${p.name}: ${p.st[2]}. ${PAY[2]} Изображения — рекламные материалы застройщика.` },
      devTitle: 'Döveç Group × ACC HOMES', devText: DEVT[li],
      locTitle: en ? 'Location' : 'Расположение', locText: en ? `${p.place[1]}, Northern Cyprus.` : `${p.place[2]}, Северный Кипр.`, mapQuery: p.map,
      cta: en ? `Contact ACC HOMES for available units, the current price list and payment plan at ${p.name}.` : `Свяжитесь с ACC HOMES, чтобы узнать о свободных объектах, актуальном прайс-листе и плане оплаты в ${p.name}.`,
    };
  };
  DOV_EN[key] = build('en');
  DOV_RU[key] = build('ru');
}

// Kuzey Kıbrıs projeleri hub sayfası — "kuzey kıbrıs satılık daire", "döveç" aramalarını hedefler
const minOf = (k) => Math.min(...P[k].units.map((u) => u[3]));
const pr = (L) => Object.fromEntries(Object.keys(P).map((k) => [k, [`${F[0](minOf(k))}’den`, `from ${F[1](minOf(k))}`, `от ${F[2](minOf(k))}`][L]]));
export const DOV_HUB = {
  slug: 'kuzey-kibris-projeleri',
  cover: '/img/dquerencia/querencia-iskele-genel-gorunum.webp',
  groups: [{ k: 'iskele', keys: ['dquerencia', 'ddpoint', 'dcyplatinum', 'dlaisla', 'dpanorama'] }, { k: 'tatlisu', keys: ['dnatulux'] }, { k: 'magusa', keys: ['dskysakarya'] }],
  regName: REGN, regText: REG,
  price: { tr: pr(0), en: pr(1), ru: pr(2) },
  ruCard: Object.fromEntries(Object.entries(P).map(([k, p]) => [k, p.note[2]])),
  st: Object.fromEntries(Object.entries(P).map(([k, p]) => [k, p.st])),
  t: {
    tr: {
      title: 'Kuzey Kıbrıs Satılık Daire ve Villa Projeleri | Döveç',
      desc: 'Kuzey Kıbrıs’ta Döveç Group projeleri: Querencia, D-Point, Courtyard Platinum, Natulux, La Isla Villas, Panorama (Long Beach), Sky Sakarya. Güncel fiyatlar ve satın alma süreci.',
      crumb: 'Projeler', h1: 'Kuzey Kıbrıs Satılık Daire ve Villa Projeleri',
      lead: 'ACC HOMES, Antalya’nın yanı sıra Kuzey Kıbrıs’ta da alıcılara proje seçimi ve satın alma sürecinde destek veriyor. Bu sayfada 1989’dan bu yana Kuzey Kıbrıs’ta 4.000’i aşkın konut teslim etmiş Döveç Group’un satıştaki projelerini bölgelere göre bulabilirsiniz. Fiyatlar Döveç’in 14.12.2026 tarihli fiyat listesinden alınmıştır ve İngiliz sterlini (£) cinsindendir.',
      see: 'Projeyi incele',
      note: 'Fiyatlar Döveç Group’un 14.12.2026 tarihli fiyat listesinden alınmıştır; stok ve fiyatlar değişebilir.',
      buyT: 'Kuzey Kıbrıs’ta satın alma süreci', buy: BUY[0], pay: PAY[0],
      faqT: 'Sık sorulan sorular',
      faq: [
        ['Kuzey Kıbrıs’ta en uygun fiyatlı Döveç projesi hangisi?', 'La Isla Villas’ta 1+1 daireler £99.900’den; Courtyard Platinum ve D-Point’te stüdyolar £127.000’den başlıyor (14.12.2026 fiyat listesi).'],
        ['Denize en yakın Döveç projeleri hangileri?', 'Natulux deniz kıyısında; Querencia Long Beach sahiline yaklaşık 400 m, Courtyard Platinum yaklaşık 600 m mesafede.'],
        ['Teslim edilmiş, hemen oturulabilir proje var mı?', 'Evet: La Isla Villas (Şubat 2025), Panorama (Long Beach) ve Sky Sakarya (Mayıs 2023) teslim edilmiş projelerdir.'],
        ['Kuzey Kıbrıs’ta yabancılar nasıl mülk alır?', BUY[0]],
        ['Fiyatlar hangi para biriminde?', 'Döveç projelerinin fiyatları İngiliz sterlini (£) cinsindendir.'],
        ['Projeleri ACC HOMES ile nasıl değerlendirebilirim?', 'Formu doldurun ya da WhatsApp’tan yazın; güncel fiyat listesini, müsait birimleri ve ödeme planını sizinle paylaşalım.'],
      ],
      cta: 'Kuzey Kıbrıs projelerinde müsait birimler, güncel fiyat listesi ve ödeme planı için ACC HOMES ile iletişime geçin.', ctaB: 'WhatsApp’tan yazın',
    },
    en: {
      title: 'North Cyprus Property for Sale | Döveç Projects and Prices',
      desc: 'Döveç Group projects in Northern Cyprus: Querencia, D-Point, Courtyard Platinum, Natulux, La Isla Villas, Panorama (Long Beach) and Sky Sakarya. Current prices and the buying process.',
      crumb: 'Projects', h1: 'North Cyprus Apartments and Villas for Sale',
      lead: 'Besides Antalya, ACC HOMES supports buyers with project selection and the purchase process in Northern Cyprus. On this page you will find the projects on sale by Döveç Group, which has delivered more than 4,000 homes in Northern Cyprus since 1989, grouped by area. Prices are taken from Döveç’s price list of 14.12.2026 and are in British pounds (£).',
      see: 'View the project',
      note: 'Prices are taken from Döveç Group’s price list of 14.12.2026; availability and prices may change.',
      buyT: 'Buying property in Northern Cyprus', buy: BUY[1], pay: PAY[1],
      faqT: 'Frequently asked questions',
      faq: [
        ['Which Döveç project has the lowest prices?', 'At La Isla Villas one-bedroom flats start from £99,900; at Courtyard Platinum and D-Point studios start from £127,000 (price list of 14.12.2026).'],
        ['Which Döveç projects are closest to the sea?', 'Natulux is on the seafront; Querencia is about 400 m and Courtyard Platinum about 600 m from the beach.'],
        ['Are there delivered, ready-to-move-in projects?', 'Yes: La Isla Villas (February 2025), Panorama (Long Beach) and Sky Sakarya (May 2023) have been delivered.'],
        ['How do foreigners buy property in Northern Cyprus?', BUY[1]],
        ['In which currency are prices?', 'Prices of Döveç projects are in British pounds (£).'],
        ['How can I review the projects with ACC HOMES?', 'Fill in the form or message us on WhatsApp; we will share the current price list, available units and payment plans.'],
      ],
      cta: 'Contact ACC HOMES for available units, the current price list and payment plans in Northern Cyprus.', ctaB: 'Message us on WhatsApp',
    },
    ru: {
      title: 'Недвижимость на Северном Кипре | Проекты Döveç, цены',
      desc: 'Проекты Döveç Group на Северном Кипре: Querencia, D-Point, Courtyard Platinum, Natulux, La Isla Villas, Panorama (Long Beach) и Sky Sakarya. Актуальные цены и процесс покупки.',
      crumb: 'Проекты', h1: 'Квартиры и виллы на Северном Кипре',
      lead: 'Помимо Антальи, ACC HOMES помогает покупателям с выбором проекта и процессом покупки на Северном Кипре. Здесь собраны проекты в продаже от Döveç Group, которая с 1989 года сдала на Северном Кипре более 4 000 квартир, по районам. Цены взяты из прайс-листа Döveç от 14.12.2026 и указаны в фунтах стерлингов (£).',
      see: 'Смотреть проект',
      note: 'Цены взяты из прайс-листа Döveç Group от 14.12.2026; наличие и цены могут меняться.',
      buyT: 'Покупка недвижимости на Северном Кипре', buy: BUY[2], pay: PAY[2],
      faqT: 'Частые вопросы',
      faq: [
        ['В каком проекте Döveç самые доступные цены?', 'В La Isla Villas квартиры 1+1 от £99 900; в Courtyard Platinum и D-Point студии от £127 000 (прайс-лист от 14.12.2026).'],
        ['Какие проекты Döveç ближе всего к морю?', 'Natulux — на берегу моря; Querencia — около 400 м, Courtyard Platinum — около 600 м до пляжа.'],
        ['Есть ли сданные проекты, готовые к заселению?', 'Да: La Isla Villas (февраль 2025), Panorama (Long Beach) и Sky Sakarya (май 2023).'],
        ['Как иностранцу купить недвижимость на Северном Кипре?', BUY[2]],
        ['В какой валюте цены?', 'Цены проектов Döveç указаны в фунтах стерлингов (£).'],
        ['Как изучить проекты вместе с ACC HOMES?', 'Заполните форму или напишите в WhatsApp — мы пришлём актуальный прайс-лист, свободные объекты и планы оплаты.'],
      ],
      cta: 'Свяжитесь с ACC HOMES, чтобы узнать о свободных объектах, актуальном прайс-листе и планах оплаты на Северном Кипре.', ctaB: 'Написать в WhatsApp',
    },
  },
};
