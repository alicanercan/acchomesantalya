// Erbatu Group (Kuzey Kıbrıs, Gazimağusa / İskele / Lefkoşa) projeleri (TR + EN + RU) ve hub sayfası. 18.12.2026
// Kaynak: Erbatu Group acente Drive klasörü (fiyat listeleri, tanıtım dosyaları, görseller) ve erbatugroup.com.
// Fiyatlar listelerdeki müsait birimlerin min–maks aralığıdır (GBP); "reserved" birimler dahil edilmedi. Telefon, ada/parsel, firma yetkilisi yazılmaz.
import fs from 'node:fs';
import { kibrisDev } from './projects-kibris.mjs';

const IMGS = JSON.parse(fs.readFileSync(new URL('./data/erbatu-imgs.json', import.meta.url), 'utf8'));
const DEV = 'Erbatu Group';
const P_CLASS = ['£5.000 depozito, sözleşmede %35 peşinat, kalan tutar 36 ay faizsiz taksit.', '£5,000 deposit, 35% down payment at contract, balance in 36 interest-free monthly instalments.', 'Депозит £5 000, 35% при подписании договора, остаток — 36 месяцев без процентов.'];
const P_DORMIX2 = ['£15.000 peşinat, kalan tutar 36 ay taksit.', '£15,000 down payment, balance in 36 monthly instalments.', 'Первый взнос £15 000, остаток — 36 ежемесячных платежей.'];
const P_NATURA = ['%40 peşinat, %40 anahtar teslimine kadar, %20 teslimden sonra 12 ay faizsiz taksit.', '40% down payment, 40% until key handover, 20% in 12 interest-free monthly instalments.', '40% первый взнос, 40% до передачи ключей, 20% — 12 месяцев без процентов.'];
const P_NATURA1 = ['£5.000 depozito, %40 peşinat, kalan %60 24 ay faizsiz taksit.', '£5,000 deposit, 40% down payment, remaining 60% in 24 interest-free monthly instalments.', 'Депозит £5 000, 40% первый взнос, остаток 60% — 24 месяца без процентов.'];
const MAG = ['Çanakkale, Gazimağusa', 'Çanakkale, Famagusta', 'Чанаккале, Фамагуста'];
const MAGM = ['Gazimağusa Merkez (DAÜ yakını)', 'Famagusta centre (near EMU)', 'Центр Фамагусты (у EMU)'];
const OL_CITY = ['Doğu Akdeniz Üniversitesi’ne yürüme mesafesi', 'Asansör', 'Kapalı otopark', 'Ankastre mutfak ve gömme dolaplar', 'Çift cam PVC/alüminyum doğrama', 'Merkezi uydu TV ve internet altyapısı'];
const OL_CITY_EN = ['Walking distance to Eastern Mediterranean University', 'Lift', 'Covered parking', 'Fitted kitchen and built-in wardrobes', 'Double-glazed PVC/aluminium windows', 'Central satellite TV and internet infrastructure'];
const OL_CITY_RU = ['Пешая доступность до Восточно-Средиземноморского университета', 'Лифт', 'Крытая парковка', 'Встроенная кухня и шкафы', 'Двойные стеклопакеты', 'Центральное спутниковое ТВ и интернет'];
const OL_SITE = ['Yüzme havuzu', 'Çocuk oyun alanı', 'Peyzajlı park alanı', 'Güvenlik kameraları', 'Yedek jeneratör', 'Ankastre mutfak ve gömme dolaplar'];
const OL_SITE_EN = ['Swimming pool', 'Children’s playground', 'Landscaped park area', 'Security cameras', 'Backup generator', 'Fitted kitchen and built-in wardrobes'];
const OL_SITE_RU = ['Бассейн', 'Детская площадка', 'Озеленённый парк', 'Камеры видеонаблюдения', 'Резервный генератор', 'Встроенная кухня и шкафы'];

const P = {
  edormix2: {
    slug: 'erbatu-dormix-2-gazimagusa-kibris', name: 'Erbatu Dormix 2', list: '04.12.2026', total: 16, kind: ['1+1 ve 2+1 daire', '1- and 2-bedroom apartments', 'квартиры 1+1 и 2+1'],
    reg: 'magusa', place: MAGM, map: 'Eastern Mediterranean University, Famagusta, Northern Cyprus', st: ['Ön satış · inşaat Nisan 2027 · teslim Ocak 2030', 'Off-plan · construction April 2027 · completion January 2030', 'Старт продаж · строительство с апреля 2027 · сдача январь 2030'], pay: P_DORMIX2,
    units: [['2+1 daire (deniz manzaralı katlar)', 'two-bedroom apartment (sea-view floors)', 'квартира 2+1 (этажи с видом на море)', 95500, 109000, 90, 100, 14], ['1+1 daire', 'one-bedroom apartment', 'квартира 1+1', 79900, 79900, 55, 55, 2]],
    note: ['Gazimağusa’da Doğu Akdeniz Üniversitesi (DAÜ) ve Devlet Hastanesi bölgesinde, 16 daireli butik apartman. Üst katlar deniz manzaralı; köşe daireler ayrı mutfaklı. Öğrenci ve uzun dönem kiralama talebinin yüksek olduğu bir konumda.', 'A 16-unit boutique building in Famagusta near Eastern Mediterranean University (EMU) and the State Hospital. Upper floors have sea views; corner units have separate kitchens. A location with strong student and long-term rental demand.', 'Бутиковый дом на 16 квартир в Фамагусте рядом с Восточно-Средиземноморским университетом (EMU) и государственной больницей. С верхних этажей вид на море; угловые квартиры с отдельной кухней. Высокий спрос на аренду.'],
    ol: OL_CITY, olEn: OL_CITY_EN, olRu: OL_CITY_RU,
  },
  eclass12: {
    slug: 'erbatu-class-12-canakkale-gazimagusa-kibris', name: 'Erbatu Class 12', list: '16.12.2026', total: 10, kind: ['3+1 daire ve 2+1 penthouse', '3-bedroom apartments and penthouses', 'квартиры 3+1 и пентхаусы'],
    reg: 'magusa', place: MAG, map: 'Çanakkale, Famagusta, Northern Cyprus', st: ['Ön satış · inşaat Şubat 2027 · teslim Eylül 2028', 'Off-plan · construction February 2027 · completion September 2028', 'Старт продаж · строительство с февраля 2027 · сдача сентябрь 2028'], pay: P_CLASS,
    units: [['3+1 daire', 'three-bedroom apartment', 'квартира 3+1', 139900, 139900, 125, 125, 7], ['2+1 penthouse (28 m² teras)', 'two-bedroom penthouse (28 m² terrace)', 'пентхаус 2+1 (терраса 28 м²)', 165000, 165000, 113, 113, 2]],
    note: ['Gazimağusa’nın merkezi Çanakkale bölgesinde, 8 adet 3+1 daire ve 2 adet 2+1 penthouse’tan oluşan Class serisinin yeni projesi. Geniş 125 m² daireler aileler için, penthouse’lar teraslı yaşam arayanlar için.', 'The newest Class-series project in central Çanakkale, Famagusta: 8 three-bedroom apartments and 2 two-bedroom penthouses. Spacious 125 m² apartments suit families; the penthouses add a private terrace.', 'Новый проект серии Class в центральном районе Чанаккале, Фамагуста: 8 квартир 3+1 и 2 пентхауса 2+1. Просторные квартиры 125 м² для семей, пентхаусы с террасой.'],
    ol: OL_CITY, olEn: OL_CITY_EN, olRu: OL_CITY_RU,
  },
  eclass11: {
    slug: 'erbatu-class-11-canakkale-gazimagusa-kibris', name: 'Erbatu Class 11', list: '02.12.2026', total: 18, kind: ['2+1 daire ve penthouse', '2-bedroom apartments and penthouses', 'квартиры и пентхаусы 2+1'],
    reg: 'magusa', place: MAG, map: 'Çanakkale, Famagusta, Northern Cyprus', st: ['İnşaatta · teslim Aralık 2028 · dairelerin tamamı satıldı, 2 penthouse kaldı', 'Under construction · key handover December 2028 · only 2 penthouses left', 'Строится · сдача декабрь 2028 · осталось 2 пентхауса'], pay: P_CLASS,
    units: [['2+1 penthouse (55 m² teras)', 'two-bedroom penthouse (55 m² terraces)', 'пентхаус 2+1 (террасы 55 м²)', 165000, 165000, 145, 145, 2]],
    note: ['Çanakkale bölgesinde 16 daire ve 2 penthouse’tan oluşan Class 11’de normal katların tamamı satıldı. Satışta kalan iki penthouse 90 m² iç alan ve 55 m² teraslarıyla şehir merkezinde ferah bir yaşam sunuyor.', 'In Class 11 in Çanakkale (16 apartments and 2 penthouses) all standard apartments are sold. The two remaining penthouses offer 90 m² of living space plus 55 m² of terraces in the city centre.', 'В Class 11 в Чанаккале (16 квартир и 2 пентхауса) все обычные квартиры проданы. Оставшиеся два пентхауса: 90 м² жилой площади и 55 м² террас в центре города.'],
    ol: OL_CITY, olEn: OL_CITY_EN, olRu: OL_CITY_RU,
  },
  edormix: {
    slug: 'erbatu-dormix-gazimagusa-kibris', name: 'Erbatu Dormix', list: '30.09.2026', total: 17, kind: ['3+1 penthouse', '3-bedroom penthouse', 'пентхаус 3+1'],
    reg: 'magusa', place: MAGM, map: 'Eastern Mediterranean University, Famagusta, Northern Cyprus', st: ['İnşaatta · teslim Haziran 2027 · son birim penthouse', 'Under construction · key handover June 2027 · penthouse is the last unit', 'Строится · сдача июнь 2027 · остался пентхаус'], pay: P_CLASS,
    units: [['3+1 penthouse (200 m² + 96 m² teras)', 'three-bedroom penthouse (200 m² + 96 m² terraces)', 'пентхаус 3+1 (200 м² + террасы 96 м²)', 350000, 350000, 296, 296, 1]],
    note: ['DAÜ’ye 3 dakika, Devlet Hastanesi’ne 2 dakika ve Glapsides plajına 5 dakika mesafedeki 17 birimlik butik proje. 2+1 dairelerin tamamı satıldı; satışta kalan tek birim, 200 m² iç alan ve 96 m² teraslara sahip panoramik penthouse.', 'A 17-unit boutique project 3 minutes from EMU, 2 minutes from the State Hospital and 5 minutes from Glapsides Beach. All two-bedroom apartments are sold; the only unit left is the panoramic penthouse with 200 m² of living space and 96 m² of terraces.', 'Бутиковый проект на 17 объектов: 3 минуты до EMU, 2 минуты до больницы, 5 минут до пляжа Глапсидес. Все квартиры 2+1 проданы; остался панорамный пентхаус 200 м² с террасами 96 м².'],
    ol: OL_CITY, olEn: OL_CITY_EN, olRu: OL_CITY_RU,
  },
  egercek56: {
    slug: 'erbatu-gercek-56-lefkosa-kibris', name: 'Erbatu Gerçek 56', list: '04.08.2026', total: 18, kind: ['2+1 daire ve penthouse', '2-bedroom apartments and penthouses', 'квартиры и пентхаусы 2+1'],
    reg: 'lefkosa', place: ['Lefkoşa Merkez', 'Nicosia centre', 'Центр Никосии'], map: 'Nicosia, Northern Cyprus', st: ['Yapımı tamamlanmak üzere · son birimler', 'Nearing completion · last units', 'Завершается строительство · последние объекты'], pay: ['Ödeme koşulları için ACC HOMES’a danışın.', 'Ask ACC HOMES for payment terms.', 'Условия оплаты уточняйте в ACC HOMES.'],
    units: [['2+1 daire', 'two-bedroom apartment', 'квартира 2+1', 95000, 95000, 65, 65, 1], ['2+1 penthouse', 'two-bedroom penthouse', 'пентхаус 2+1', 139900, 139900, 0, 0, 2]],
    note: ['Lefkoşa merkezde 18 daireli apartman projesi; dairelerin büyük kısmı satıldı. Başkentte çalışan, okuyan ya da kiraya vermek isteyen alıcılar için son 2+1 daire ve iki penthouse satışta.', 'An 18-unit apartment building in central Nicosia, mostly sold. One two-bedroom apartment and two penthouses remain for buyers who work, study or want to rent out in the capital.', 'Дом на 18 квартир в центре Никосии, большая часть продана. В продаже последняя квартира 2+1 и два пентхауса.'],
    ol: ['Lefkoşa merkezde', 'Asansör', 'Kapalı otopark', 'Ankastre mutfak'], olEn: ['Central Nicosia', 'Lift', 'Covered parking', 'Fitted kitchen'], olRu: ['Центр Никосии', 'Лифт', 'Крытая парковка', 'Встроенная кухня'],
  },
  enatura2: {
    slug: 'natura-park-2-iskele-kibris', name: 'Natura Park 2', list: '13.10.2026', total: 44, kind: ['1+1 ve 2+1 daire', '1- and 2-bedroom apartments', 'квартиры 1+1 и 2+1'],
    reg: 'iskele', place: ['Ötüken, İskele', 'Otuken, Iskele', 'Отюкен, Искеле'], map: 'Ötüken, Iskele, Northern Cyprus', st: ['İnşaatta · teslim Aralık 2026', 'Under construction · completion December 2026', 'Строится · сдача декабрь 2026'], pay: P_NATURA,
    units: [['2+1 bahçe katı daire', 'two-bedroom garden-floor apartment', 'квартира 2+1 на первом этаже', 249900, 249900, 107, 108, 7], ['1+1 daire (32 m² teras)', 'one-bedroom apartment (32 m² terrace)', 'квартира 1+1 (терраса 32 м²)', 149900, 149900, 90, 90, 2]],
    note: ['İskele Ötüken’de, Long Beach’e 3 dakika mesafede 44 birimlik site. Yüzme havuzu, restoran, fitness, sauna, tenis kortları ve çocuk oyun alanıyla tatil köyü konforu; 2+1 bahçe katı daireler ve teraslı 1+1’ler satışta.', 'A 44-unit complex in Otuken, Iskele, 3 minutes from Long Beach, with a pool, restaurant, fitness centre, sauna, tennis courts and playground. Two-bedroom garden-floor apartments and one-bedroom units with terraces are available.', 'Комплекс на 44 объекта в Отюкене (Искеле), в 3 минутах от Лонг-Бич: бассейн, ресторан, фитнес, сауна, теннисные корты, детская площадка. В продаже квартиры 2+1 с садом и 1+1 с террасой.'],
    ol: ['Yüzme ve çocuk havuzu', 'Restoran ve kafe', 'Fitness ve sauna', 'Tenis kortları', 'Güvenlik kamerası ve kontrollü giriş', 'Yedek jeneratör'],
    olEn: ['Swimming and children’s pools', 'Restaurant and café', 'Fitness centre and sauna', 'Tennis courts', 'Security cameras and controlled entrance', 'Backup generator'],
    olRu: ['Бассейн и детский бассейн', 'Ресторан и кафе', 'Фитнес и сауна', 'Теннисные корты', 'Видеонаблюдение и контролируемый въезд', 'Резервный генератор'],
  },
  enatura: {
    slug: 'natura-park-iskele-otuken-kibris', name: 'Natura Park', list: '20.11.2026', total: 38, kind: ['2+1 daire', '2-bedroom apartments', 'квартиры 2+1'],
    reg: 'iskele', place: ['Ötüken, İskele', 'Otuken, Iskele', 'Отюкен, Искеле'], map: 'Ötüken, Iskele, Northern Cyprus', st: ['Teslim Haziran 2026 · son birimler', 'Completed June 2026 · last units', 'Сдан в июне 2026 · последние объекты'], pay: P_NATURA1,
    units: [['2+1 bahçeli daire (26–32 m² bahçe)', 'two-bedroom apartment with garden (26–32 m²)', 'квартира 2+1 с садом (26–32 м²)', 195000, 195000, 90, 90, 2], ['2+1 teraslı üst kat daire (75 m² teras)', 'two-bedroom upper-floor apartment (75 m² terrace)', 'квартира 2+1 на верхнем этаже (терраса 75 м²)', 235000, 235000, 95, 95, 5]],
    note: ['14.000 m² arsa üzerinde 38 konutluk, büyük havuzlu ve peyzajlı site. Zemin katlar bahçeli, üst katlar 75 m² teraslı; bahçe katında 2, üst katta 5 daire satışta.', 'A 38-home complex on 14,000 m² of land with a large pool and landscaping. Ground floors have private gardens and upper floors have 75 m² terraces; 2 garden and 5 terrace apartments are available.', 'Комплекс на 38 домов на участке 14 000 м² с большим бассейном и садами. На первом этаже — сады, на верхнем — террасы 75 м²; в продаже 2 квартиры с садом и 5 с террасой.'],
    ol: OL_SITE, olEn: OL_SITE_EN, olRu: OL_SITE_RU,
  },
  esuntower: {
    slug: 'sun-tower-long-beach-iskele-kibris', name: 'Sun Tower', list: '03.08.2026', total: 54, kind: ['stüdyo, 1+1 ve 2+1', 'studios, 1- and 2-bedroom apartments', 'студии, 1+1 и 2+1'],
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, Iskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, Iskele, Northern Cyprus', st: ['Tamamlandı (2025) · hemen teslim', 'Completed (2025) · ready to move in', 'Сдан (2025) · готово к заселению'], pay: P_NATURA,
    units: [['Stüdyo', 'studio', 'студия', 109000, 119000, 55, 55, 2], ['1+1 daire', 'one-bedroom apartment', 'квартира 1+1', 125000, 153000, 68, 74, 5], ['2+1 daire', 'two-bedroom apartment', 'квартира 2+1', 189000, 215000, 93, 93, 4]],
    note: ['İskele Long Beach’te, plaja yürüme mesafesinde 10 katlı rezidans. Havuz, asansör ve otoparklı; doğu cephe daireler deniz manzaralı. Tamamlanmış projede stüdyo, 1+1 ve 2+1 daireler hemen teslim.', 'A 10-storey residence in Long Beach, Iskele, within walking distance of the beach, with a pool, lift and parking; east-facing units have sea views. Studios, one- and two-bedroom apartments are ready to move into.', '10-этажная резиденция на Лонг-Бич (Искеле) в пешей доступности от пляжа: бассейн, лифт, парковка; квартиры на восточной стороне с видом на море. Студии, 1+1 и 2+1 готовы к заселению.'],
    ol: ['Plaja yürüme mesafesi', 'Yüzme havuzu', 'Asansör', 'Otopark', 'Görüntülü diyafon', 'Klima altyapısı'], olEn: ['Walking distance to the beach', 'Swimming pool', 'Lift', 'Parking', 'Video intercom', 'Air-conditioning infrastructure'], olRu: ['Пешком до пляжа', 'Бассейн', 'Лифт', 'Парковка', 'Видеодомофон', 'Подготовка под кондиционеры'],
  },
  eriva: {
    slug: 'riva-park-yenibogazici-kibris', name: 'Riva Park', list: '07.11.2026', total: 63, kind: ['2+1 ve 3+1 daire', '2- and 3-bedroom apartments', 'квартиры 2+1 и 3+1'],
    reg: 'magusa', place: ['Yeniboğaziçi, Gazimağusa', 'Yeniboğaziçi, Famagusta', 'Енибогазичи, Фамагуста'], map: 'Yeniboğaziçi, Famagusta, Northern Cyprus', st: ['Tamamlandı (2025) · son birimler', 'Completed (2025) · last units', 'Сдан (2025) · последние объекты'], pay: P_NATURA,
    units: [['2+1 daire', 'two-bedroom apartment', 'квартира 2+1', 179000, 179900, 88, 100, 2], ['3+1 daire', 'three-bedroom apartment', 'квартира 3+1', 239900, 249000, 160, 160, 2]],
    note: ['Yeniboğaziçi’nde daire, villa ve ticari birimlerden oluşan, kaydıraklı havuzlu site. Tamamlanan projede 2+1 ve 3+1 dairelerden son birimler satışta.', 'A complex of apartments, villas and commercial units in Yeniboğaziçi with a pool and water slide. In this completed project the last two- and three-bedroom apartments are available.', 'Комплекс квартир, вилл и коммерческих помещений в Енибогазичи с бассейном и горкой. В сданном проекте в продаже последние квартиры 2+1 и 3+1.'],
    ol: OL_SITE, olEn: OL_SITE_EN, olRu: OL_SITE_RU,
  },
};
const REG = {
  magusa: ['Gazimağusa, Kuzey Kıbrıs’ın doğu kıyısında, Doğu Akdeniz Üniversitesi (DAÜ) sayesinde yıl boyu güçlü kiralama talebi olan bir üniversite ve liman şehridir. Çanakkale ve şehir merkezi okullara, hastaneye ve alışverişe yakındır; Yeniboğaziçi ise şehrin kuzeyindeki plajlara yakın sakin bir yerleşimdir.', 'Famagusta, on the east coast of Northern Cyprus, is a university and port city with year-round rental demand thanks to Eastern Mediterranean University (EMU). Çanakkale and the city centre are close to schools, the hospital and shopping; Yeniboğaziçi is a quieter area near the beaches north of the city.', 'Фамагуста — университетский и портовый город на восточном побережье Северного Кипра с круглогодичным спросом на аренду благодаря EMU. Чанаккале и центр рядом со школами, больницей и магазинами; Енибогазичи — более тихий район у пляжей к северу от города.'],
  iskele: ['İskele, Long Beach plajı ve gelişen sahil projeleriyle Kuzey Kıbrıs’ın en çok yatırım alan bölgelerinden biridir. Ötüken, Long Beach’e birkaç dakika uzaklıkta sakin bir köy; Ercan Havalimanı yaklaşık 35–40 dakika mesafededir.', 'Iskele, with Long Beach and its growing coastal developments, is one of the most invested areas of Northern Cyprus. Otuken is a quiet village a few minutes from Long Beach; Ercan Airport is about 35–40 minutes away.', 'Искеле с пляжем Лонг-Бич и новыми прибрежными проектами — один из самых инвестиционно привлекательных районов Северного Кипра. Отюкен — тихая деревня в нескольких минутах от Лонг-Бич; до аэропорта Эрджан около 35–40 минут.'],
  lefkosa: ['Lefkoşa, Kuzey Kıbrıs’ın başkenti ve iş merkezidir; üniversiteleri, kamu kurumları ve Ercan Havalimanı’na yakınlığıyla uzun dönem kiralama için güçlü talep görür.', 'Nicosia is the capital and business centre of Northern Cyprus; its universities, public institutions and proximity to Ercan Airport keep long-term rental demand strong.', 'Никосия — столица и деловой центр Северного Кипра; университеты, госучреждения и близость аэропорта Эрджан обеспечивают устойчивый спрос на долгосрочную аренду.'],
};
const REGN = { magusa: ['Gazimağusa', 'Famagusta', 'Фамагуста'], iskele: ['İskele', 'Iskele', 'Искеле'], lefkosa: ['Lefkoşa', 'Nicosia', 'Никосия'] };
const DEVT = ['Erbatu Group, 1997’de Gazimağusa’da kurulan, 25 yılı aşkın deneyime sahip bir Kuzey Kıbrıs inşaat firmasıdır. 120’yi aşkın projeyi tamamlamış, 1.400’ü aşkın alıcıya konut teslim etmiştir; Gazimağusa’da şehir içi apartmanlar (Class ve Dormix serileri), İskele ve Yeniboğaziçi’nde havuzlu siteler geliştirir. ACC HOMES International Real Estate, Erbatu projelerinde güncel fiyat listesi, birim seçimi ve satın alma sürecinde alıcılara destek verir.', 'Erbatu Group is a Northern Cyprus developer founded in Famagusta in 1997, with more than 25 years of experience. It has completed over 120 projects and delivered homes to more than 1,400 buyers, building city apartments in Famagusta (the Class and Dormix series) and complexes with pools in Iskele and Yeniboğaziçi. ACC HOMES International Real Estate supports buyers with current price lists, unit selection and the purchase process in Erbatu projects.', 'Erbatu Group — застройщик Северного Кипра, основанный в Фамагусте в 1997 году, с опытом более 25 лет. Завершено более 120 проектов, жильё получили более 1 400 покупателей; компания строит городские дома в Фамагусте (серии Class и Dormix) и комплексы с бассейнами в Искеле и Енибогазичи. ACC HOMES International Real Estate помогает с прайс-листами, выбором объекта и покупкой.'];

const ERB = kibrisDev({
  dev: DEV, devShort: 'Erbatu', devGen: 'Erbatu Group’un', devText: DEVT, pay: P_CLASS, listDate: '18.12.2026', imgs: IMGS, P, REG, REGN,
  devWho: ['1997’den beri Gazimağusa merkezli inşaat firması Erbatu Group’un projesidir', 'a project by Erbatu Group, a Famagusta-based developer since 1997', 'проект Erbatu Group, застройщика из Фамагусты с 1997 года'],
  hub: {
    slug: 'erbatu-group-projeleri', cover: '/img/edormix2/erbatu-dormix-2-gazimagusa-cephe.webp',
    groups: [{ k: 'magusa', keys: ['edormix2', 'eclass12', 'eclass11', 'edormix', 'eriva'] }, { k: 'iskele', keys: ['enatura2', 'enatura', 'esuntower'] }, { k: 'lefkosa', keys: ['egercek56'] }],
    refs: ['Erbatu Hills (Yeniboğaziçi, villalar)', 'Class 10 (Çanakkale)', 'Class 9 (Gazimağusa)', 'Sun City (İskele Long Beach)', 'Ada Park'],
    t: {
      tr: {
        title: 'Erbatu Group Projeleri | Gazimağusa, İskele, Lefkoşa',
        desc: 'Erbatu Group’un Kuzey Kıbrıs projeleri: Dormix 2, Class 12, Class 11, Natura Park, Sun Tower, Riva Park ve Gerçek 56. Güncel fiyatlar £79.900’den.',
        crumb: 'Projeler', h1: 'Erbatu Group Projeleri · Gazimağusa, İskele, Lefkoşa',
        lead: DEVT[0], see: 'Projeyi incele',
        note: 'Fiyatlar Erbatu Group’un proje bazlı fiyat listelerinden alınmıştır (tarihleri her proje sayfasında yazar); müsait birimler hızla değişebilir.',
        buyT: 'Kuzey Kıbrıs’ta satın alma süreci', buy: 'KKTC vatandaşı olmayan alıcılar, Bakanlar Kurulu’ndan satın alma izni alarak mülk edinebilir; başvuru genellikle geliştiricinin hukuk ekibi tarafından yürütülür. Kesin bilgi için bağımsız bir avukattan görüş alınmasını öneririz.', pay: 'Ödeme planları projeye göre değişir: Class serisinde %35 peşinat ve 36 ay faizsiz taksit, Dormix 2’de £15.000 peşinat ve 36 ay taksit, site projelerinde %40 peşinat, %40 teslime kadar ve %20 teslimden sonra 12 ay.',
        refsT: 'Erbatu Group’un tamamlanan projelerinden', refsLead: 'Satışı tamamlanmış referans projelerden bazıları:',
        faqT: 'Sık sorulan sorular',
        faq: [
          ['En uygun fiyatlı birimler hangileri?', 'Erbatu Dormix 2’de 1+1 daireler £79.900’den, 2+1 daireler £95.500’den başlıyor (04.12.2026 fiyat listesi).'],
          ['Hemen teslim alınabilecek birim var mı?', 'Sun Tower (Long Beach), Riva Park (Yeniboğaziçi) ve Natura Park (Ötüken) tamamlanmış projelerdir.'],
          ['Kiralama yatırımı için hangi projeler öne çıkıyor?', 'Gazimağusa’da DAÜ yakınındaki Dormix 2, Class 11 ve Class 12, yıl boyu öğrenci ve uzun dönem kiralama talebinin yüksek olduğu bölgededir.'],
          ['Ödeme planı nasıl?', 'Projeye göre değişir; Class serisinde %35 peşinat ve 36 ay faizsiz taksit uygulanıyor. Ayrıntı her proje sayfasında yer alır.'],
        ],
        cta: 'Erbatu Group projelerinde müsait birimler ve güncel fiyatlar için ACC HOMES ile iletişime geçin.', ctaB: 'WhatsApp’tan yazın',
      },
      en: {
        title: 'Erbatu Group Projects | Famagusta, Iskele, Nicosia',
        desc: 'Erbatu Group projects in Northern Cyprus: Dormix 2, Class 12, Class 11, Natura Park, Sun Tower, Riva Park and Gerçek 56. Current prices from £79,900.',
        crumb: 'Projects', h1: 'Erbatu Group Projects · Famagusta, Iskele, Nicosia',
        lead: DEVT[1], see: 'View the project',
        note: 'Prices are from Erbatu Group’s project price lists (each project page shows the list date); availability can change quickly.',
        buyT: 'Buying property in Northern Cyprus', buy: 'Buyers who are not citizens of Northern Cyprus can acquire property with a Permission to Purchase from the Council of Ministers; the application is usually handled by the developer’s legal team. We recommend advice from an independent lawyer.', pay: 'Payment plans vary by project: Class series 35% down and 36 interest-free months; Dormix 2 £15,000 down and 36 months; complexes 40% down, 40% until handover and 20% over 12 months after handover.',
        refsT: 'Completed Erbatu Group projects', refsLead: 'Some sold-out reference projects:',
        faqT: 'Frequently asked questions',
        faq: [
          ['Which units have the lowest prices?', 'At Erbatu Dormix 2, one-bedroom apartments start from £79,900 and two-bedroom from £95,500 (price list of 04.12.2026).'],
          ['Are there ready-to-move-in units?', 'Sun Tower (Long Beach), Riva Park (Yeniboğaziçi) and Natura Park (Otuken) are completed projects.'],
          ['Which projects suit rental investment?', 'Dormix 2, Class 11 and Class 12 near EMU in Famagusta are in an area with strong year-round student and long-term rental demand.'],
          ['What is the payment plan?', 'It depends on the project; the Class series offers 35% down and 36 interest-free months. Details are on each project page.'],
        ],
        cta: 'Contact ACC HOMES for available units and current prices in Erbatu Group projects.', ctaB: 'Message us on WhatsApp',
      },
      ru: {
        title: 'Проекты Erbatu Group | Фамагуста, Искеле, Никосия',
        desc: 'Проекты Erbatu Group на Северном Кипре: Dormix 2, Class 12, Class 11, Natura Park, Sun Tower, Riva Park и Gerçek 56. Цены от £79 900.',
        crumb: 'Проекты', h1: 'Проекты Erbatu Group · Фамагуста, Искеле, Никосия',
        lead: DEVT[2], see: 'Смотреть проект',
        note: 'Цены — по прайс-листам Erbatu Group (дата указана на странице каждого проекта); наличие быстро меняется.',
        buyT: 'Покупка недвижимости на Северном Кипре', buy: 'Покупатели, не являющиеся гражданами Северного Кипра, приобретают недвижимость по разрешению Совета министров; заявку обычно ведёт юридическая служба застройщика. Рекомендуем консультацию независимого юриста.', pay: 'План оплаты зависит от проекта: серия Class — 35% и 36 месяцев без процентов; Dormix 2 — £15 000 и 36 месяцев; комплексы — 40%, 40% до сдачи и 20% в течение 12 месяцев после.',
        refsT: 'Сданные проекты Erbatu Group', refsLead: 'Некоторые полностью проданные проекты:',
        faqT: 'Частые вопросы',
        faq: [
          ['Какие объекты самые доступные?', 'В Erbatu Dormix 2 квартиры 1+1 от £79 900, 2+1 от £95 500 (прайс-лист от 04.12.2026).'],
          ['Есть ли готовые к заселению объекты?', 'Sun Tower (Лонг-Бич), Riva Park (Енибогазичи) и Natura Park (Отюкен) — сданные проекты.'],
          ['Какие проекты подходят для сдачи в аренду?', 'Dormix 2, Class 11 и Class 12 рядом с EMU в Фамагусте — район с высоким круглогодичным спросом на аренду.'],
          ['Какой план оплаты?', 'Зависит от проекта; в серии Class — 35% и 36 месяцев без процентов. Подробности на странице каждого проекта.'],
        ],
        cta: 'Свяжитесь с ACC HOMES, чтобы узнать о свободных объектах и актуальных ценах в проектах Erbatu Group.', ctaB: 'Написать в WhatsApp',
      },
    },
  },
});
export const ERB_TR = ERB.TR;
export const ERB_EN = ERB.EN;
export const ERB_RU = ERB.RU;
export const ERB_HUB = ERB.HUB;
