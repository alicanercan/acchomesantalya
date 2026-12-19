// Noyanlar Group (Kuzey Kıbrıs) projeleri (TR + EN + RU) ve Noyanlar hub sayfası. 18.12.2026
// Kaynak: Noyanlar'ın acente Drive klasörleri (render ve planlar), noyanlar.com proje sayfaları (konum, durum, teslim, birim sayısı,
// birim tipleri, mesafeler, olanaklar, ödeme planı), emlakjet proje kartları (m² aralıkları). 19.12.2026 stok listeleri (Ocean Life 1-3. etap, Olea 1-2. etap, Blue, Sea Breeze, Sky Diora, hazır teslim listesi: Bellagio, Miracle) ile fiyatlı; diğerleri "Fiyat için danışın".
// Telefon, ada/parsel, tam adres, firma yetkilisi yazılmaz.
import fs from 'node:fs';
import { kibrisDev } from './projects-kibris.mjs';

const IMGS = JSON.parse(fs.readFileSync(new URL('./data/noyanlar-imgs.json', import.meta.url), 'utf8'));
const DEV = 'Noyanlar Group';
const u = (tr, en, ru, a = 0, b = 0) => [tr, en, ru, 0, 0, a, b || a, 0];
const q = (tr, en, ru, mn, mx, a, b, n) => [tr, en, ru, mn, mx, a, b, n];
const L = '19.12.2026';
const READY = ['Teslime hazır', 'Ready to move in', 'Готово к заселению'];
const ST = {
  y2028: ['Ön satışta · teslim 2028', 'Pre-sale · delivery 2028', 'Предпродажа · сдача в 2028'],
  y2027: ['Ön satışta · teslim 2027', 'Pre-sale · delivery 2027', 'Предпродажа · сдача в 2027'],
  y2026: ['Satışta · teslim 2026', 'On sale · delivery 2026', 'В продаже · сдача в 2026'],
  done: ['Tamamlanmış proje', 'Completed project', 'Сданный проект'],
};
const P = {
  nocean: {
    slug: 'ocean-life-residence-long-beach-iskele-kibris', name: 'Ocean Life Residence', total: 1560, kind: ['daire ve penthouse', 'apartments and penthouses', 'квартиры и пентхаусы'],
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus', st: ST.y2028,
    list: L, units: [q('Stüdyo', 'studio', 'студия', 101500, 165500, 36, 45, 197), q('1+1 daire', 'one-bedroom flat', 'квартира 1+1', 161000, 215000, 86, 103, 196), q('2+1 daire', 'two-bedroom flat', 'квартира 2+1', 201500, 227000, 125, 125, 71), u('Lüks penthouse', 'luxury penthouse', 'пентхаус')],
    note: ['İskele Long Beach’te, denize yaklaşık 800 m mesafede, 1.560 konuttan oluşan büyük ölçekli bir resort site. Kuleler arasında havuzlar, spor sahaları, göletler ve geniş yeşil alanlar planlanmış; plaja servis ve bisiklet yolu bulunuyor.', 'A large resort complex of 1,560 homes in İskele Long Beach, about 800 m from the sea. Pools, sports courts, ponds and extensive green areas are planned between the towers, with a beach shuttle and a cycle path.', 'Крупный курортный комплекс на 1 560 квартир в Лонг-Бич (Искеле), примерно в 800 м от моря. Между башнями запланированы бассейны, спортивные площадки, пруды и зелёные зоны; есть трансфер на пляж и велодорожка.'],
    ol: ['Denize yaklaşık 800 m', 'Yüzme havuzları', 'Fitness salonu', 'Kapalı otopark', 'Çok amaçlı spor alanları ve çocuk oyun alanı', 'Plaja servis ve bisiklet yolu', 'Restoran, bar ve aktivite merkezleri', 'Elektrikli araç şarj üniteleri', '7/24 güvenlik'],
    olEn: ['About 800 m to the sea', 'Swimming pools', 'Gym', 'Underground parking', 'Multi-purpose sports areas and children’s playground', 'Beach shuttle and cycle path', 'Restaurant, bar and activity centres', 'EV charging units', '24/7 security'],
    olRu: ['Около 800 м до моря', 'Бассейны', 'Фитнес-зал', 'Подземный паркинг', 'Многофункциональные спортивные и детские площадки', 'Трансфер на пляж и велодорожка', 'Ресторан, бар и центры досуга', 'Зарядка для электромобилей', 'Охрана 24/7'],
  },
  nseabreeze: {
    slug: 'sea-breeze-long-beach-iskele-kibris', name: 'Sea Breeze', total: 228, kind: ['stüdyo daire', 'studio apartments', 'студии'],
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus', st: ST.y2028,
    list: L, units: [q('Stüdyo', 'studio', 'студия', 96000, 124500, 38, 40, 95), u('Stüdyo penthouse', 'studio penthouse', 'студия-пентхаус')],
    note: ['İskele Long Beach’te, denize yaklaşık 900 m mesafede, 228 stüdyo ve stüdyo penthouse’tan oluşan bir proje. Kiralama yatırımı için kompakt birimler; havuz, kapalı otopark ve alışveriş caddesi bulunuyor.', 'A project of 228 studios and studio penthouses in İskele Long Beach, about 900 m from the sea. Compact units suited to rental investment, with a pool, underground parking and a shopping street.', 'Проект из 228 студий и студий-пентхаусов в Лонг-Бич (Искеле), примерно в 900 м от моря. Компактные объекты для сдачи в аренду; бассейн, подземный паркинг и торговая улица.'],
    ol: ['Denize yaklaşık 900 m', 'Yüzme havuzu', 'Kapalı otopark', 'Alışveriş caddesi', 'İskele merkezine yaklaşık 4 km'],
    olEn: ['About 900 m to the sea', 'Swimming pool', 'Underground parking', 'Shopping street', 'About 4 km to İskele centre'],
    olRu: ['Около 900 м до моря', 'Бассейн', 'Подземный паркинг', 'Торговая улица', 'Около 4 км до центра Искеле'],
  },
  nbellagio: {
    slug: 'bellagio-long-beach-iskele-kibris', name: 'Bellagio', total: 281, kind: ['daire', 'apartments', 'квартиры'],
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus', st: READY,
    list: L, units: [q('Stüdyo', 'studio', 'студия', 107000, 161000, 39, 48, 12), q('1+1 daire', 'one-bedroom flat', 'квартира 1+1', 157000, 189000, 72, 74, 3)],
    note: ['İskele Long Beach’te, denize yaklaşık 400 m mesafede, 281 konutluk bir proje. Klasik çizgili cephe, deniz manzaralı teraslar, açık ve kapalı havuz ile sosyal alanlar sunuyor.', 'A 281-home project in İskele Long Beach, about 400 m from the sea, with a classic façade, sea-view terraces, outdoor and indoor pools and social areas.', 'Проект на 281 квартиру в Лонг-Бич (Искеле), примерно в 400 м от моря: классический фасад, террасы с видом на море, открытый и крытый бассейны и общественные зоны.'],
    ol: ['Denize yaklaşık 400 m', 'Açık ve kapalı havuz', 'Çocuk oyun alanı', 'Sosyal alanlar', '7/24 güvenlik'],
    olEn: ['About 400 m to the sea', 'Outdoor and indoor pools', 'Children’s playground', 'Social areas', '24/7 security'],
    olRu: ['Около 400 м до моря', 'Открытый и крытый бассейны', 'Детская площадка', 'Общественные зоны', 'Охрана 24/7'],
  },
  nblue: {
    slug: 'the-blue-residence-iskele-kibris', name: 'The Blue Residence', total: 160, kind: ['daire ve penthouse', 'apartments and penthouses', 'квартиры и пентхаусы'],
    reg: 'iskele', place: ['İskele Merkez', 'İskele centre', 'центр Искеле'], map: 'İskele, Northern Cyprus', st: ST.y2027,
    list: L, units: [q('1+1 daire', 'one-bedroom flat', 'квартира 1+1', 117500, 137500, 51, 63, 18), q('2+1 daire', 'two-bedroom flat', 'квартира 2+1', 145000, 170500, 77, 87, 64), q('3+1 daire', 'three-bedroom flat', 'квартира 3+1', 237500, 250000, 123, 123, 6), q('2+1 penthouse', 'two-bedroom penthouse', 'пентхаус 2+1', 350000, 365000, 97, 97, 4), q('3+1 penthouse', 'three-bedroom penthouse', 'пентхаус 3+1', 550000, 550000, 143, 150, 5)],
    note: ['İskele merkezde, denize yürüme mesafesinde, 160 konuttan oluşan blok tipi bir site. Havuz, plaj servisi, spor salonu, kafe ve bar bulunuyor; Gazimağusa’ya yaklaşık 18 dakika.', 'A 160-home complex in İskele centre, within walking distance of the sea, with a pool, beach service, gym, café and bar; about 18 minutes to Famagusta.', 'Комплекс на 160 квартир в центре Искеле, в пешей доступности от моря: бассейн, пляжный сервис, фитнес-зал, кафе и бар; около 18 минут до Фамагусты.'],
    ol: ['Denize yürüme mesafesi', 'Yüzme havuzu', 'Plaj servisi', 'Spor salonu', 'Kafe ve bar', 'Yeşil alanlar'],
    olEn: ['Walking distance to the sea', 'Swimming pool', 'Beach service', 'Gym', 'Café and bar', 'Green areas'],
    olRu: ['Море в пешей доступности', 'Бассейн', 'Пляжный сервис', 'Фитнес-зал', 'Кафе и бар', 'Зелёные зоны'],
  },
  nmiracle: {
    slug: 'miracle-villa-residence-long-beach-iskele-kibris', name: 'Miracle Villa & Residence', total: 52, kind: ['villa ve daire', 'villas and apartments', 'виллы и квартиры'],
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus', st: ['Teslim edildi (2025) · hemen teslim', 'Delivered (2025) · ready to move in', 'Сдан (2025) · готово к заселению'],
    list: L, units: [q('2+1 daire', 'two-bedroom flat', 'квартира 2+1', 152500, 200000, 70, 90, 6)],
    note: ['İskele Long Beach’te, denize yaklaşık 450 m mesafede, ikiz villalar ve dairelerden oluşan 52 konutluk butik bir proje. Sitede havuz, pastane ve eczane bulunuyor.', 'A boutique 52-home project of semi-detached villas and apartments in İskele Long Beach, about 450 m from the sea, with a pool, pastry shop and pharmacy.', 'Бутиковый проект на 52 объекта (виллы-дуплексы и квартиры) в Лонг-Бич (Искеле), примерно в 450 м от моря: бассейн, кондитерская и аптека.'],
    ol: ['Denize yaklaşık 450 m', 'Yüzme havuzu', 'Pastane ve eczane', '7/24 güvenlik'],
    olEn: ['About 450 m to the sea', 'Swimming pool', 'Pastry shop and pharmacy', '24/7 security'],
    olRu: ['Около 450 м до моря', 'Бассейн', 'Кондитерская и аптека', 'Охрана 24/7'],
  },
  nfs3: {
    slug: 'four-seasons-3-bogaz-iskele-kibris', name: 'Four Seasons 3', total: 750, kind: ['daire', 'apartments', 'квартиры'],
    reg: 'bogaz', place: ['Boğaz, İskele', 'Bogaz, İskele', 'Богаз, Искеле'], map: 'Boğaz, İskele, Northern Cyprus', st: ST.y2027,
    units: [u('Teraslı stüdyo', 'studio with terrace', 'студия с террасой'), u('1+1 loft', 'one-bedroom loft', 'лофт 1+1'), u('1+1 daire', 'one-bedroom flat', 'квартира 1+1'), u('2+1 daire', 'two-bedroom flat', 'квартира 2+1')],
    note: ['Boğaz’da, özel plajlı ve denize sıfır konumda, 750 konutluk bir resort site. Alçak katlı bloklar, havuz ve havuz bar, amfi tiyatro, spor sahaları ve geniş peyzaj alanları sunuyor.', 'A 750-home beachfront resort in Bogaz with a private beach. Low-rise blocks, a pool with pool bar, an amphitheatre, sports courts and extensive landscaping.', 'Курортный комплекс на 750 квартир на первой линии в Богазе, с собственным пляжем. Малоэтажные корпуса, бассейн с баром, амфитеатр, спортплощадки и обширное озеленение.'],
    ol: ['Denize sıfır, özel plaj', 'Yüzme havuzu ve havuz bar', 'Amfi tiyatro', 'Kafe', 'Spor sahaları', 'Çocuk oyun alanı', 'Bisiklet ve yürüyüş yolu', 'Elektrikli araç şarj noktası', '7/24 güvenlik'],
    olEn: ['Beachfront with a private beach', 'Swimming pool and pool bar', 'Amphitheatre', 'Café', 'Sports courts', 'Children’s playground', 'Cycle and walking path', 'EV charging point', '24/7 security'],
    olRu: ['Первая линия, собственный пляж', 'Бассейн и бар у бассейна', 'Амфитеатр', 'Кафе', 'Спортплощадки', 'Детская площадка', 'Вело- и пешеходная дорожка', 'Зарядка для электромобилей', 'Охрана 24/7'],
  },
  nlapalazzo: {
    slug: 'la-palazzo-bogaz-iskele-kibris', name: 'La Palazzo', total: 135, kind: ['villa ve daire', 'villas and apartments', 'виллы и квартиры'],
    reg: 'bogaz', place: ['Boğaz, İskele', 'Bogaz, İskele', 'Богаз, Искеле'], map: 'Boğaz, İskele, Northern Cyprus', st: ST.y2027,
    units: [u('1+1 penthouse', 'one-bedroom penthouse', 'пентхаус 1+1'), u('2+1 daire', 'two-bedroom flat', 'квартира 2+1', 120), u('3+1 daire', 'three-bedroom flat', 'квартира 3+1', 135), u('3+1 ikiz tripleks villa', 'three-bedroom semi-detached triplex villa', 'вилла-триплекс 3+1'), u('4+1 havuzlu müstakil villa', 'four-bedroom detached villa with private pool', 'отдельная вилла 4+1 с бассейном')],
    note: ['Boğaz’da, klasik mimari çizgilerle tasarlanmış 135 konutluk bir site: Dimora müstakil villalar, Casa Duo ikiz villalar, Stanza ve Brezza apartmanları. Havuz, spor salonu, kafe ve korunaklı peyzaj alanları bulunuyor.', 'A 135-home complex in Bogaz with classical architecture: Dimora detached villas, Casa Duo semi-detached villas, and the Stanza and Brezza apartment blocks. Pool, gym, café and gated landscaped grounds.', 'Комплекс на 135 объектов в Богазе в классическом стиле: отдельные виллы Dimora, виллы-дуплексы Casa Duo и дома Stanza и Brezza. Бассейн, фитнес-зал, кафе и закрытая озеленённая территория.'],
    ol: ['Klasik mimari', 'Yüzme havuzu', 'Spor salonu', 'Kafe', 'Çocuk oyun alanları', 'Bisiklet ve yürüyüş yolu', 'Korunaklı site'],
    olEn: ['Classical architecture', 'Swimming pool', 'Gym', 'Café', 'Children’s playgrounds', 'Cycle and walking path', 'Gated complex'],
    olRu: ['Классическая архитектура', 'Бассейн', 'Фитнес-зал', 'Кафе', 'Детские площадки', 'Вело- и пешеходная дорожка', 'Закрытая территория'],
  },
  nsolmaris: {
    slug: 'solmaris-bogaz-iskele-kibris', name: 'Solmaris', total: 20, kind: ['villa', 'villas', 'виллы'],
    reg: 'bogaz', place: ['Boğaz, İskele', 'Bogaz, İskele', 'Богаз, Искеле'], map: 'Boğaz, İskele, Northern Cyprus', st: ST.y2027,
    units: [u('4+1 tripleks villa', 'four-bedroom triplex villa', 'вилла-триплекс 4+1')],
    note: ['Boğaz’da denize sıfır konumda, yalnızca 20 adet 4+1 tripleks villadan oluşan butik bir proje.', 'A boutique beachfront project in Bogaz with only 20 four-bedroom triplex villas.', 'Бутиковый проект на первой линии в Богазе: всего 20 вилл-триплексов 4+1.'],
    ol: ['Denize sıfır', '20 villalık butik proje', 'Yeşil alanlar', '7/24 güvenlik', 'İskele merkezine yaklaşık 10 dakika'],
    olEn: ['Beachfront', 'Boutique project of 20 villas', 'Green areas', '24/7 security', 'About 10 minutes to İskele centre'],
    olRu: ['Первая линия', 'Бутиковый проект из 20 вилл', 'Зелёные зоны', 'Охрана 24/7', 'Около 10 минут до центра Искеле'],
  },
  nauralux: {
    slug: 'auralux-yenibogazici-gazimagusa-kibris', name: 'Auralux', total: 100, kind: ['daire', 'apartments', 'квартиры'],
    reg: 'magusa', place: ['Yeniboğaziçi, Gazimağusa', 'Yenibogazici, Famagusta', 'Енибогазичи, Фамагуста'], map: 'Yeniboğaziçi, Gazimağusa, Northern Cyprus', st: ST.y2026,
    units: [u('1+1 daire', 'one-bedroom flat', 'квартира 1+1', 62), u('2+1 daire', 'two-bedroom flat', 'квартира 2+1', 97), u('1+2 loft', 'loft with two bedrooms', 'лофт 1+2')],
    note: ['Cittaslow unvanlı Yeniboğaziçi’nde, denize yaklaşık 10 dakika yürüme mesafesinde, üç katlı bloklardan oluşan 100 konutluk bir site. Bloklar arasında birbirine bağlanan havuzlar ve peyzaj alanları bulunuyor.', 'A 100-home complex of three-storey blocks in Cittaslow-designated Yenibogazici, about a 10-minute walk from the sea, with connected pools and landscaping between the blocks.', 'Комплекс на 100 квартир в трёхэтажных корпусах в Енибогазичи (статус Cittaslow), примерно в 10 минутах пешком от моря; между корпусами — связанные бассейны и озеленение.'],
    ol: ['Denize yaklaşık 10 dakika yürüme', 'Cittaslow unvanlı sakin kasaba', 'Bloklar arası havuzlar', 'Peyzaj alanları', 'Klima altyapısı'],
    olEn: ['About a 10-minute walk to the sea', 'Quiet Cittaslow town', 'Pools between the blocks', 'Landscaped grounds', 'Air-conditioning infrastructure'],
    olRu: ['Около 10 минут пешком до моря', 'Тихий городок со статусом Cittaslow', 'Бассейны между корпусами', 'Озеленённая территория', 'Подготовка под кондиционеры'],
  },
  ncitylife2: {
    slug: 'city-life-2-gazimagusa-kibris', name: 'City Life 2', kind: ['daire', 'apartments', 'квартиры'],
    reg: 'magusa', place: ['Tuzla, Gazimağusa', 'Tuzla, Famagusta', 'Тузла, Фамагуста'], map: 'Tuzla, Gazimağusa, Northern Cyprus', st: ST.done,
    units: [u('2+1 daire', 'two-bedroom flat', 'квартира 2+1', 57)],
    note: ['Gazimağusa Tuzla’da, zemin katında dükkanlar bulunan şehir içi bir apartman projesi. Üniversite ve şehir merkezine yakınlığıyla hem oturum hem kiralama için talep gören bir konumda.', 'A city apartment building in Tuzla, Famagusta, with shops on the ground floor. Close to the university and the city centre, a location in demand both for living and for rentals.', 'Городской жилой дом в районе Тузла (Фамагуста) с магазинами на первом этаже. Рядом университет и центр города — востребованное место для жизни и аренды.'],
    ol: ['Şehir merkezine yakın', 'Zemin katta dükkanlar', 'Üniversiteye yakın', 'Kiralama talebi yüksek bölge'],
    olEn: ['Close to the city centre', 'Shops on the ground floor', 'Close to the university', 'Area with strong rental demand'],
    olRu: ['Рядом центр города', 'Магазины на первом этаже', 'Рядом университет', 'Высокий спрос на аренду'],
  },
  nolea: {
    slug: 'olea-residence-gecitkale-kibris', name: 'Olea Residence', total: 650, kind: ['daire ve penthouse', 'apartments and penthouses', 'квартиры и пентхаусы'],
    reg: 'magusa', place: ['Geçitkale, Gazimağusa', 'Gecitkale, Famagusta', 'Гечиткале, Фамагуста'], map: 'Geçitkale, Gazimağusa, Northern Cyprus', st: ST.y2027,
    list: L, units: [q('1+1 daire', 'one-bedroom flat', 'квартира 1+1', 73000, 83000, 59, 64, 30), q('2+1 daire', 'two-bedroom flat', 'квартира 2+1', 92500, 96000, 72, 85, 2), q('2+1 penthouse', 'two-bedroom penthouse', 'пентхаус 2+1', 132000, 144000, 78, 95, 15)],
    note: ['Geçitkale’de, zeytin ağaçlarıyla çevrili, doğayla iç içe 650 konutluk bir site. Kafe, bar ve dükkanların bulunduğu sosyal merkez, havuz ve oyun alanları sunuyor; plaja servis var. Ercan Havalimanı’na yaklaşık 30 dakika.', 'A 650-home complex in Gecitkale, set among olive trees and close to nature, with a social hub of café, bar and shops, a pool and play areas, plus a beach shuttle. About 30 minutes to Ercan Airport.', 'Комплекс на 650 квартир в Гечиткале среди оливковых деревьев: общественный центр с кафе, баром и магазинами, бассейн и игровые площадки, трансфер на пляж. Около 30 минут до аэропорта Эрджан.'],
    ol: ['Yüzme havuzu', 'Kafe, bar ve dükkanlar', 'Çocuk ve çok amaçlı oyun alanları', 'Plaja servis', 'Bisiklet yolu', 'Korunaklı site', 'Ercan Havalimanı’na yaklaşık 30 dakika'],
    olEn: ['Swimming pool', 'Café, bar and shops', 'Children’s and multi-purpose play areas', 'Beach shuttle', 'Cycle path', 'Gated complex', 'About 30 minutes to Ercan Airport'],
    olRu: ['Бассейн', 'Кафе, бар и магазины', 'Детские и многофункциональные площадки', 'Трансфер на пляж', 'Велодорожка', 'Закрытая территория', 'Около 30 минут до аэропорта Эрджан'],
  },
  nskydiora: {
    slug: 'sky-diora-yenierenkoy-karpaz-kibris', name: 'Sky Diora', total: 80, kind: ['loft ve penthouse', 'lofts and penthouses', 'лофты и пентхаусы'],
    reg: 'karpaz', place: ['Yenierenköy, Karpaz', 'Yenierenkoy, Karpaz', 'Ени-Эренкёй, Карпас'], map: 'Yenierenköy, Northern Cyprus', st: ST.y2027,
    list: L, units: [q('2+1 loft', 'two-bedroom loft', 'лофт 2+1', 145000, 164000, 94, 94, 29), u('1+1 penthouse', 'one-bedroom penthouse', 'пентхаус 1+1')],
    note: ['Karpaz’ın girişinde, Yenierenköy’de, plajlara ve marinaya yakın 80 konutluk bir site. Çatı teraslı birimler, büyük havuz ve havuz bar, spor salonu ve oyun alanları sunuyor.', 'An 80-home complex in Yenierenkoy at the gateway to the Karpaz peninsula, close to beaches and the marina, with roof-terrace units, a large pool with pool bar, a gym and play areas.', 'Комплекс на 80 объектов в Ени-Эренкёе у въезда на полуостров Карпас, рядом пляжи и марина: объекты с террасами на крыше, большой бассейн с баром, фитнес-зал и игровые площадки.'],
    ol: ['Plajlara ve marinaya yakın', 'Denize yaklaşık 2,8 km', 'Yüzme havuzu ve havuz bar', 'Spor salonu', 'Çocuk oyun alanı', 'Bisiklet ve yürüyüş yolu'],
    olEn: ['Close to beaches and the marina', 'About 2.8 km to the sea', 'Swimming pool and pool bar', 'Gym', 'Children’s playground', 'Cycle and walking path'],
    olRu: ['Рядом пляжи и марина', 'Около 2,8 км до моря', 'Бассейн и бар у бассейна', 'Фитнес-зал', 'Детская площадка', 'Вело- и пешеходная дорожка'],
  },
  nelysian: {
    slug: 'elysian-ayfilon-dipkarpaz-kibris', name: 'Elysian Ayfilon', total: 204, kind: ['daire', 'apartments', 'квартиры'],
    reg: 'karpaz', place: ['Dipkarpaz, Karpaz', 'Dipkarpaz, Karpaz', 'Дипкарпаз, Карпас'], map: 'Dipkarpaz, Northern Cyprus', st: ST.y2026,
    units: [u('Stüdyo', 'studio', 'студия', 38), u('Daire ve dubleks seçenekleri', 'flat and duplex options', 'квартиры и дуплексы', 0, 0), u('En büyük birim', 'largest unit', 'самый большой объект', 190)],
    note: ['Karpaz Yarımadası’nda, Dipkarpaz’da, el değmemiş doğanın ortasında 204 konutluk bir site. Tanıtım görsellerinde havuz, plaj voleybolu sahası, kafe, çocuk oyun alanı ve bisiklet yolu yer alıyor.', 'A 204-home complex in Dipkarpaz on the Karpaz peninsula, surrounded by unspoilt nature. The marketing visuals show a pool, beach volleyball court, café, children’s playground and cycle path.', 'Комплекс на 204 объекта в Дипкарпазе на полуострове Карпас, среди нетронутой природы. На рекламных изображениях — бассейн, площадка для пляжного волейбола, кафе, детская площадка и велодорожка.'],
    ol: ['Karpaz’ın doğal kıyıları', 'Yüzme havuzu', 'Plaj voleybolu sahası', 'Kafe', 'Çocuk oyun alanı', 'Bisiklet yolu'],
    olEn: ['Natural coastline of Karpaz', 'Swimming pool', 'Beach volleyball court', 'Café', 'Children’s playground', 'Cycle path'],
    olRu: ['Природное побережье Карпаса', 'Бассейн', 'Площадка для пляжного волейбола', 'Кафе', 'Детская площадка', 'Велодорожка'],
  },
  nrse: {
    slug: 'royal-sun-elite-long-beach-iskele-kibris', name: 'Royal Sun Elite', kind: ['daire ve penthouse', 'apartments and penthouses', 'квартиры и пентхаусы'],
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus', st: READY,
    list: L, units: [q('1+1 daire', 'one-bedroom flat', 'квартира 1+1', 114000, 141500, 55, 60, 7), q('2+1 daire', 'two-bedroom flat', 'квартира 2+1', 139500, 139500, 75, 75, 1), q('1+1 penthouse', 'one-bedroom penthouse', 'пентхаус 1+1', 115500, 129000, 41, 55, 5), q('2+1 penthouse', 'two-bedroom penthouse', 'пентхаус 2+1', 205000, 257000, 77, 90, 17)],
    note: ['Long Beach’te, Noyanlar’ın Royal Sun projesinin devamı olarak inşa edilen, değerli taş adlı bloklardan (Onyx, Garnet, Carnelian, Jasper vb.) oluşan tamamlanmış site. Penthouse ağırlıklı, hemen teslim birimler.', 'A completed complex in Long Beach built as the continuation of Noyanlar’s Royal Sun, with blocks named after gemstones (Onyx, Garnet, Carnelian, Jasper and more). Mostly penthouses, ready to move in.', 'Сданный комплекс на Лонг-Бич — продолжение проекта Royal Sun, корпуса названы в честь драгоценных камней (Onyx, Garnet, Carnelian, Jasper и др.). В основном пентхаусы, готовые к заселению.'],
    ol: ['Teslime hazır', 'Ortak yüzme havuzu', 'Site içi sosyal alanlar', 'Plaja yakın konum', 'Noyanlar site yönetimi'],
    olEn: ['Ready to move in', 'Shared swimming pool', 'On-site social facilities', 'Close to the beach', 'Noyanlar site management'],
    olRu: ['Готово к заселению', 'Общий бассейн', 'Инфраструктура на территории', 'Близко к пляжу', 'Управление комплексом Noyanlar'],
  },
  nrpoint: {
    slug: 'royal-point-long-beach-iskele-kibris', name: 'Royal Point', kind: ['1+1 ve 2+1 daire', 'one- and two-bedroom flats', 'квартиры 1+1 и 2+1'],
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus', st: READY,
    list: L, units: [q('1+1 daire', 'one-bedroom flat', 'квартира 1+1', 106500, 131000, 46, 50, 11), q('2+1 daire', 'two-bedroom flat', 'квартира 2+1', 129000, 150000, 56, 56, 17)],
    note: ['Long Beach’te tamamlanmış, kompakt 1+1 ve 2+1 dairelerden oluşan blok. Kiralama yatırımı için uygun fiyatlı, hemen teslim birimler.', 'A completed block of compact one- and two-bedroom flats in Long Beach; affordable, ready-to-move units suited to rental investment.', 'Сданный дом с компактными квартирами 1+1 и 2+1 на Лонг-Бич; доступные готовые объекты для сдачи в аренду.'],
    ol: ['Teslime hazır', 'Ortak yüzme havuzu', 'Site içi sosyal alanlar', 'Plaja yakın konum', 'Noyanlar site yönetimi'],
    olEn: ['Ready to move in', 'Shared swimming pool', 'On-site social facilities', 'Close to the beach', 'Noyanlar site management'],
    olRu: ['Готово к заселению', 'Общий бассейн', 'Инфраструктура на территории', 'Близко к пляжу', 'Управление комплексом Noyanlar'],
  },
  nroyallife: {
    slug: 'royal-life-long-beach-iskele-kibris', name: 'Royal Life Residence', kind: ['stüdyo daire', 'studio apartments', 'студии'],
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus', st: READY,
    list: L, units: [q('Stüdyo', 'studio', 'студия', 78000, 91000, 41, 41, 21), q('Stüdyo penthouse', 'studio penthouse', 'студия-пентхаус', 110500, 110500, 41, 41, 1)],
    note: ['Long Beach’te gün doğumu manzaralı, sosyal alanlara sahip tamamlanmış site. Noyanlar’ın en uygun fiyatlı hazır stüdyoları burada.', 'A completed complex in Long Beach with sunrise views and social facilities, home to Noyanlar’s most affordable ready studios.', 'Сданный комплекс на Лонг-Бич с видом на восход и инфраструктурой; здесь самые доступные готовые студии Noyanlar.'],
    ol: ['Teslime hazır', 'Ortak yüzme havuzu', 'Site içi sosyal alanlar', 'Plaja yakın konum', 'Noyanlar site yönetimi'],
    olEn: ['Ready to move in', 'Shared swimming pool', 'On-site social facilities', 'Close to the beach', 'Noyanlar site management'],
    olRu: ['Готово к заселению', 'Общий бассейн', 'Инфраструктура на территории', 'Близко к пляжу', 'Управление комплексом Noyanlar'],
  },
  npark: {
    slug: 'long-beach-park-residence-iskele-kibris', name: 'Long Beach Park Residence', kind: ['stüdyo, 1+1 ve penthouse', 'studios, one-bedroom flats and penthouses', 'студии, 1+1 и пентхаусы'],
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus', st: READY,
    list: L, units: [q('Stüdyo', 'studio', 'студия', 85500, 150000, 41, 47, 6), q('1+1 daire', 'one-bedroom flat', 'квартира 1+1', 135500, 152500, 69, 76, 14), q('1+1 penthouse', 'one-bedroom penthouse', 'пентхаус 1+1', 164000, 180000, 60, 60, 3)],
    note: ['Long Beach’te havuzlu, yaklaşık 550 konutluk büyük ölçekli tamamlanmış site. Stüdyo, 1+1 ve penthouse seçenekleri hemen teslim.', 'A large completed complex of around 550 homes with pools in Long Beach; studios, one-bedroom flats and penthouses ready to move in.', 'Крупный сданный комплекс примерно на 550 домов с бассейнами на Лонг-Бич; студии, квартиры 1+1 и пентхаусы готовы к заселению.'],
    ol: ['Teslime hazır', 'Ortak yüzme havuzu', 'Site içi sosyal alanlar', 'Plaja yakın konum', 'Noyanlar site yönetimi'],
    olEn: ['Ready to move in', 'Shared swimming pool', 'On-site social facilities', 'Close to the beach', 'Noyanlar site management'],
    olRu: ['Готово к заселению', 'Общий бассейн', 'Инфраструктура на территории', 'Близко к пляжу', 'Управление комплексом Noyanlar'],
  },
  nsealife: {
    slug: 'sea-life-plus-long-beach-iskele-kibris', name: 'Sea Life Plus', kind: ['stüdyo ve penthouse', 'studios and penthouses', 'студии и пентхаусы'],
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus', st: READY,
    list: L, units: [q('Stüdyo', 'studio', 'студия', 78500, 78500, 39, 39, 1), q('1+1 penthouse', 'one-bedroom penthouse', 'пентхаус 1+1', 139500, 143500, 43, 43, 4)],
    note: ['Long Beach yakınında, Sea Star ve Sea Shell bloklarından oluşan tamamlanmış site; son stüdyo ve 1+1 penthouse’lar hemen teslim.', 'A completed complex near Long Beach with Sea Star and Sea Shell blocks; the last studio and one-bedroom penthouses are ready to move in.', 'Сданный комплекс рядом с Лонг-Бич (корпуса Sea Star и Sea Shell); последние студия и пентхаусы 1+1 готовы к заселению.'],
    ol: ['Teslime hazır', 'Ortak yüzme havuzu', 'Site içi sosyal alanlar', 'Plaja yakın konum', 'Noyanlar site yönetimi'],
    olEn: ['Ready to move in', 'Shared swimming pool', 'On-site social facilities', 'Close to the beach', 'Noyanlar site management'],
    olRu: ['Готово к заселению', 'Общий бассейн', 'Инфраструктура на территории', 'Близко к пляжу', 'Управление комплексом Noyanlar'],
  },
  nseaview: {
    slug: 'sea-view-long-beach-iskele-kibris', name: 'Sea View', kind: ['1+1 penthouse', 'one-bedroom penthouse', 'пентхаус 1+1'],
    reg: 'iskele', place: ['Long Beach, İskele', 'Long Beach, İskele', 'Лонг-Бич, Искеле'], map: 'Long Beach, İskele, Northern Cyprus', st: READY,
    list: L, units: [q('1+1 penthouse', 'one-bedroom penthouse', 'пентхаус 1+1', 130500, 130500, 51, 51, 1)],
    note: ['Long Beach’te tamamlanmış Sea View bloklarında satışta kalan son 1+1 penthouse.', 'The last one-bedroom penthouse available in the completed Sea View blocks in Long Beach.', 'Последний пентхаус 1+1 в сданных корпусах Sea View на Лонг-Бич.'],
    ol: ['Teslime hazır', 'Ortak yüzme havuzu', 'Site içi sosyal alanlar', 'Plaja yakın konum', 'Noyanlar site yönetimi'],
    olEn: ['Ready to move in', 'Shared swimming pool', 'On-site social facilities', 'Close to the beach', 'Noyanlar site management'],
    olRu: ['Готово к заселению', 'Общий бассейн', 'Инфраструктура на территории', 'Близко к пляжу', 'Управление комплексом Noyanlar'],
  },
  nseapearl: {
    slug: 'sea-pearl-residence-iskele-kibris', name: 'Sea Pearl Residence', kind: ['1+1 ve 3+1 daire', 'one- and three-bedroom flats', 'квартиры 1+1 и 3+1'],
    reg: 'iskele', place: ['İskele', 'İskele', 'Искеле'], map: 'Long Beach, İskele, Northern Cyprus', st: READY,
    list: L, units: [q('1+1 daire', 'one-bedroom flat', 'квартира 1+1', 134000, 134000, 64, 64, 1), q('3+1 daire', 'three-bedroom flat', 'квартира 3+1', 178500, 178500, 123, 123, 1)],
    note: ['İskele’de deniz manzaralı villa ve dairelerden oluşan tamamlanmış Sea Pearl sitesinde son 1+1 ve 3+1 daireler.', 'The last one- and three-bedroom flats in the completed Sea Pearl complex of sea-view villas and apartments in İskele.', 'Последние квартиры 1+1 и 3+1 в сданном комплексе Sea Pearl с видом на море в Искеле.'],
    ol: ['Teslime hazır', 'Ortak yüzme havuzu', 'Site içi sosyal alanlar', 'Plaja yakın konum', 'Noyanlar site yönetimi'],
    olEn: ['Ready to move in', 'Shared swimming pool', 'On-site social facilities', 'Close to the beach', 'Noyanlar site management'],
    olRu: ['Готово к заселению', 'Общий бассейн', 'Инфраструктура на территории', 'Близко к пляжу', 'Управление комплексом Noyanlar'],
  },
  nangel: {
    slug: 'angel-towers-gazimagusa-kibris', name: 'Angel Towers', kind: ['penthouse ve dükkan', 'penthouses and shops', 'пентхаусы и магазины'],
    reg: 'magusa', place: ['Gazimağusa Merkez', 'Famagusta centre', 'центр Фамагусты'], map: 'Famagusta, Northern Cyprus', st: READY,
    list: L, units: [q('3+1 penthouse', 'three-bedroom penthouse', 'пентхаус 3+1', 272000, 272000, 97, 97, 2), q('Dükkan', 'shop', 'магазин', 125000, 1200000, 69, 638, 18)],
    note: ['Gazimağusa şehir merkezinde, 11–13 katlı iki kuleden oluşan tamamlanmış proje. Satışta 3+1 penthouse’lar ve zemin kat dükkanlar var.', 'A completed project of two 11–13-storey towers in Famagusta city centre, with three-bedroom penthouses and ground-floor shops available.', 'Сданный проект из двух 11–13-этажных башен в центре Фамагусты; в продаже пентхаусы 3+1 и магазины на первом этаже.'],
    ol: ['Teslime hazır', 'Ortak yüzme havuzu', 'Site içi sosyal alanlar', 'Plaja yakın konum', 'Noyanlar site yönetimi'],
    olEn: ['Ready to move in', 'Shared swimming pool', 'On-site social facilities', 'Close to the beach', 'Noyanlar site management'],
    olRu: ['Готово к заселению', 'Общий бассейн', 'Инфраструктура на территории', 'Близко к пляжу', 'Управление комплексом Noyanlar'],
  },
};
// Elysian: birim tipleri yerine m² aralığı (38–190 m²) yeterli; ara satır yerine tek satır
P.nelysian.units = [u('Stüdyo ve daireler', 'studios and apartments', 'студии и квартиры', 38, 190)];

const REG = {
  iskele: ['İskele, Kuzey Kıbrıs’ın doğu kıyısında en hızlı gelişen bölgedir. Long Beach sahili boyunca sahil yürüyüş yolları, beach club’lar, restoranlar ve yeni altyapı bir arada bulunur; Gazimağusa’ya yaklaşık 20 dakika, Ercan Havalimanı’na yaklaşık 45 dakika mesafededir.', 'İskele is the fastest-growing district on the east coast of Northern Cyprus. Along Long Beach there are promenades, beach clubs, restaurants and new infrastructure; Famagusta is about 20 minutes and Ercan Airport about 45 minutes away.', 'Искеле — самый быстрорастущий район восточного побережья Северного Кипра. Вдоль пляжа Лонг-Бич — набережные, бич-клубы, рестораны и новая инфраструктура; до Фамагусты около 20 минут, до аэропорта Эрджан — около 45 минут.'],
  bogaz: ['Boğaz, İskele’nin kuzeyinde, balıkçı limanı ve restoranlarıyla bilinen sakin bir kıyı kasabasıdır. Denize sıfır projeler ve daha düşük yoğunluklu yapılaşma için tercih edilir; İskele merkezine yaklaşık 10 dakika mesafededir.', 'Bogaz is a quiet coastal town north of İskele, known for its fishing harbour and restaurants. It is popular for beachfront projects and lower-density living, about 10 minutes from İskele centre.', 'Богаз — тихий прибрежный городок к северу от Искеле, известный рыбацкой гаванью и ресторанами. Здесь популярны проекты на первой линии и малоэтажная застройка; до центра Искеле около 10 минут.'],
  magusa: ['Gazimağusa (Famagusta), Kuzey Kıbrıs’ın güneydoğu kıyısında, surlarla çevrili tarihi kenti ve Doğu Akdeniz Üniversitesi ile bilinen bir şehirdir. Şehir içi ve çevre kasabalardaki daireler hem oturum hem kiralama açısından talep görür.', 'Famagusta is a city on the south-east coast of Northern Cyprus, known for its walled old town and Eastern Mediterranean University. Flats in the city and nearby towns are in demand both for living and for rentals.', 'Фамагуста — город на юго-восточном побережье Северного Кипра, известный старым городом в крепостных стенах и Восточно-Средиземноморским университетом. Квартиры в городе и окрестностях востребованы и для жизни, и для аренды.'],
  karpaz: ['Karpaz Yarımadası, Kuzey Kıbrıs’ın kuzeydoğu ucunda, el değmemiş plajları ve korunan doğasıyla bilinen bölgedir. Yenierenköy marinası ve Altın Kum (Golden Beach) bölgenin öne çıkan noktalarıdır; yaşam temposu sakindir.', 'The Karpaz peninsula, at the north-eastern tip of Northern Cyprus, is known for unspoilt beaches and protected nature. Yenierenkoy marina and Golden Beach are its highlights, and the pace of life is calm.', 'Полуостров Карпас на северо-восточной оконечности Северного Кипра известен нетронутыми пляжами и охраняемой природой. Главные места — марина Ени-Эренкёй и Голден-Бич; ритм жизни спокойный.'],
};
const REGN = { iskele: ['İskele · Long Beach', 'İskele · Long Beach', 'Искеле · Лонг-Бич'], bogaz: ['Boğaz · İskele', 'Bogaz · İskele', 'Богаз · Искеле'], magusa: ['Gazimağusa', 'Famagusta', 'Фамагуста'], karpaz: ['Karpaz', 'Karpaz', 'Карпас'] };
const DEVT = ['Noyanlar Group, 1973’ten bu yana Kuzey Kıbrıs’ta faaliyet gösteren köklü bir inşaat grubudur. 11.000’i aşkın konut teslim etmiş, 10.000’i aşkın müşteriye hizmet vermiştir; projeleri İskele / Long Beach, Boğaz, Gazimağusa ve Karpaz bölgelerinde yoğunlaşır. ACC HOMES International Real Estate, Noyanlar projelerinde Türkiye’den ve yurt dışından alıcılara proje seçimi, ödeme planı ve satın alma sürecinde destek verir.', 'Noyanlar Group is a long-established construction group operating in Northern Cyprus since 1973. It has delivered more than 11,000 homes and served more than 10,000 customers; its projects are concentrated in İskele / Long Beach, Bogaz, Famagusta and Karpaz. ACC HOMES International Real Estate supports buyers from Türkiye and abroad with project selection, payment plans and the purchase process in Noyanlar projects.', 'Noyanlar Group — давно работающая строительная группа на Северном Кипре (с 1973 года). Сдано более 11 000 объектов, более 10 000 клиентов; проекты сосредоточены в Искеле / Лонг-Бич, Богазе, Фамагусте и на Карпасе. ACC HOMES International Real Estate помогает покупателям из Турции и других стран с выбором проекта, планом оплаты и процессом покупки.'];
const PAY = ['Noyanlar projelerinde inşaat süresince taksitli ödeme sunulur; geliştiricinin yayımladığı örnek planda %35 peşinat, aylık £2.500’den başlayan 48 ay taksit ve teslimde %15 ödeme yer alır. Koşullar projeye ve birime göre değişir; güncel plan için ACC HOMES’a danışın.', 'Noyanlar offers instalment plans during construction; the developer’s published example is a 35% down payment, 48 monthly instalments from £2,500 and 15% on delivery. Terms vary by project and unit; ask ACC HOMES for the current plan.', 'Noyanlar предлагает рассрочку на период строительства; пример застройщика: 35% первоначальный взнос, 48 ежемесячных платежей от £2 500 и 15% при сдаче. Условия зависят от проекта и объекта; актуальный план — в ACC HOMES.'];

const REFS = ['Royal Sun'];

const NOY = kibrisDev({
  dev: DEV, devShort: 'Noyanlar', devText: DEVT, pay: PAY, listDate: '19.12.2026', imgs: IMGS, P, REG, REGN,
  devWho: ['1973’ten bu yana Kuzey Kıbrıs’ta konut üreten Noyanlar Group’un projesidir', 'a project by Noyanlar Group, building homes in Northern Cyprus since 1973', 'проект Noyanlar Group, строящей жильё на Северном Кипре с 1973 года'],
  hub: {
    slug: 'noyanlar-group-projeleri', cover: '/img/nocean/ocean-life-iskele-long-beach-havadan.webp',
    groups: [{ k: 'iskele', keys: ['nocean', 'nseabreeze', 'nbellagio', 'nblue', 'nmiracle', 'nrse', 'nrpoint', 'nroyallife', 'npark', 'nsealife', 'nseaview', 'nseapearl'] }, { k: 'bogaz', keys: ['nfs3', 'nlapalazzo', 'nsolmaris'] }, { k: 'magusa', keys: ['nauralux', 'ncitylife2', 'nolea', 'nangel'] }, { k: 'karpaz', keys: ['nskydiora', 'nelysian'] }],
    refs: REFS,
    t: {
      tr: {
        title: 'Noyanlar Projeleri Kıbrıs | Ocean Life, Four Seasons 3, La Palazzo',
        desc: 'Kuzey Kıbrıs’ta Noyanlar Group projeleri: Ocean Life, Sea Breeze, Bellagio, The Blue, Four Seasons 3, La Palazzo, Solmaris, Olea, Auralux, Sky Diora ve diğerleri. Fiyatlar £73.000’den; ödeme planı ve satın alma süreci.',
        crumb: 'Projeler', h1: 'Noyanlar Group Projeleri · Kuzey Kıbrıs',
        lead: DEVT[0], see: 'Projeyi incele',
        note: 'Fiyatlar Noyanlar Group’un 19.12.2026 tarihli stok listelerinden alınmıştır (Ocean Life, Sea Breeze, Bellagio, The Blue, Miracle, Olea, Sky Diora); diğer projeler için fiyat ACC HOMES’tan istenir. Stok hızla değişebilir.',
        buyT: 'Kuzey Kıbrıs’ta satın alma süreci', buy: BUY_TR(), pay: PAY[0],
        refsT: 'Noyanlar’ın tamamlanan projelerinden', refsLead: 'Noyanlar Group’un teslim ettiği referans projelerden bazıları:',
        faqT: 'Sık sorulan sorular',
        faq: [
          ['Noyanlar’ın denize sıfır projeleri hangileri?', 'Four Seasons 3 (özel plajlı) ve Solmaris (20 tripleks villa) Boğaz’da denize sıfır konumdadır. Long Beach’te Bellagio denize yaklaşık 400 m, Miracle yaklaşık 450 m mesafededir.'],
          ['Hemen teslim alınabilecek proje var mı?', 'Bellagio (Long Beach) ve Miracle Villa & Residence teslime hazırdır; Bellagio’da stüdyolar £107.000’den, Miracle’da 2+1 daireler £152.500’den başlıyor (19.12.2026). City Life 2 (Gazimağusa) da tamamlanmıştır.'],
          ['Villa seçenekleri hangi projelerde?', 'La Palazzo’da havuzlu müstakil ve ikiz villalar, Solmaris’te denize sıfır 4+1 tripleks villalar, Miracle’da ikiz villalar bulunur.'],
          ['Ödeme planı nasıl?', PAY[0]],
          ['Projeleri ACC HOMES ile nasıl değerlendirebilirim?', 'Formu doldurun ya da WhatsApp’tan yazın; güncel fiyat listesini, müsait birimleri ve ödeme planını sizinle paylaşalım.'],
        ],
        cta: 'Noyanlar projelerinde müsait birimler, güncel fiyat listesi ve ödeme planı için ACC HOMES ile iletişime geçin.', ctaB: 'WhatsApp’tan yazın',
      },
      en: {
        title: 'Noyanlar Projects North Cyprus | Ocean Life, Four Seasons 3',
        desc: 'Noyanlar Group projects in Northern Cyprus: Ocean Life, Sea Breeze, Bellagio, The Blue, Four Seasons 3, La Palazzo, Solmaris, Olea, Auralux, Sky Diora and more. Prices from £73,000; payment plans and the buying process.',
        crumb: 'Projects', h1: 'Noyanlar Group Projects · North Cyprus',
        lead: DEVT[1], see: 'View the project',
        note: 'Prices are from Noyanlar Group’s availability lists of 19.12.2026 (Ocean Life, Sea Breeze, Bellagio, The Blue, Miracle, Olea, Sky Diora); ask ACC HOMES for prices of the other projects. Availability changes quickly.',
        buyT: 'Buying property in Northern Cyprus', buy: BUY_EN(), pay: PAY[1],
        refsT: 'Completed Noyanlar projects', refsLead: 'Some of the reference projects delivered by Noyanlar Group:',
        faqT: 'Frequently asked questions',
        faq: [
          ['Which Noyanlar projects are beachfront?', 'Four Seasons 3 (with a private beach) and Solmaris (20 triplex villas) are beachfront in Bogaz. In Long Beach, Bellagio is about 400 m and Miracle about 450 m from the sea.'],
          ['Are there ready-to-move-in projects?', 'Bellagio (Long Beach) and Miracle Villa & Residence are ready to move in: studios at Bellagio from £107,000 and two-bedroom apartments at Miracle from £152,500 (19.12.2026). City Life 2 (Famagusta) is also completed.'],
          ['Which projects offer villas?', 'La Palazzo has detached villas with private pools and semi-detached villas, Solmaris has beachfront four-bedroom triplex villas and Miracle has semi-detached villas.'],
          ['What is the payment plan?', PAY[1]],
          ['How can I review the projects with ACC HOMES?', 'Fill in the form or message us on WhatsApp; we will share the current price list, available units and payment plans.'],
        ],
        cta: 'Contact ACC HOMES for available units, the current price list and payment plans in Noyanlar projects.', ctaB: 'Message us on WhatsApp',
      },
      ru: {
        title: 'Проекты Noyanlar на Северном Кипре | Ocean Life, Four Seasons 3',
        desc: 'Проекты Noyanlar Group на Северном Кипре: Ocean Life, Sea Breeze, Bellagio, The Blue, Four Seasons 3, La Palazzo, Solmaris, Olea, Auralux, Sky Diora и другие. Рассрочка и порядок покупки.',
        crumb: 'Проекты', h1: 'Проекты Noyanlar Group · Северный Кипр',
        lead: DEVT[2], see: 'Смотреть проект',
        note: 'Цены — по спискам наличия Noyanlar Group от 19.12.2026 (Ocean Life, Sea Breeze, Bellagio, The Blue, Miracle, Olea, Sky Diora); цены на другие проекты уточняйте в ACC HOMES. Наличие быстро меняется.',
        buyT: 'Покупка недвижимости на Северном Кипре', buy: BUY_RU(), pay: PAY[2],
        refsT: 'Сданные проекты Noyanlar', refsLead: 'Некоторые референсные проекты, сданные Noyanlar Group:',
        faqT: 'Частые вопросы',
        faq: [
          ['Какие проекты Noyanlar на первой линии?', 'Four Seasons 3 (с собственным пляжем) и Solmaris (20 вилл-триплексов) — на первой линии в Богазе. В Лонг-Бич Bellagio примерно в 400 м, Miracle — примерно в 450 м от моря.'],
          ['Есть ли готовые к заселению проекты?', 'Bellagio (Лонг-Бич) и Miracle Villa & Residence готовы к заселению: студии в Bellagio от £107 000, квартиры 2+1 в Miracle от £152 500 (19.12.2026). City Life 2 (Фамагуста) также сдан.'],
          ['В каких проектах есть виллы?', 'В La Palazzo — отдельные виллы с бассейном и виллы-дуплексы, в Solmaris — виллы-триплексы 4+1 на первой линии, в Miracle — виллы-дуплексы.'],
          ['Какая рассрочка?', PAY[2]],
          ['Как изучить проекты вместе с ACC HOMES?', 'Заполните форму или напишите в WhatsApp — мы пришлём актуальный прайс-лист, свободные объекты и планы оплаты.'],
        ],
        cta: 'Свяжитесь с ACC HOMES, чтобы узнать о свободных объектах, актуальном прайс-листе и планах оплаты в проектах Noyanlar.', ctaB: 'Написать в WhatsApp',
      },
    },
  },
});
function BUY_TR() { return 'KKTC vatandaşı olmayan alıcılar, Bakanlar Kurulu’ndan satın alma izni alarak mülk edinebilir; başvuru genellikle geliştiricinin hukuk ekibi tarafından yürütülür. Tapulu mülk, oturum izni başvurusunda kolaylık sağlayabilir; ancak oturum izni otomatik değildir. Kesin bilgi için bağımsız bir avukattan görüş alınmasını öneririz.'; }
function BUY_EN() { return 'Buyers who are not citizens of Northern Cyprus can acquire property with a Permission to Purchase from the Council of Ministers; the application is usually handled by the developer’s legal team. A title deed can help with a residency application, but residency is not automatic. We recommend advice from an independent lawyer.'; }
function BUY_RU() { return 'Покупатели, не являющиеся гражданами Северного Кипра, приобретают недвижимость по разрешению Совета министров; заявку обычно ведёт юридическая служба застройщика. Наличие тапу может облегчить получение ВНЖ, но ВНЖ не выдаётся автоматически. Рекомендуем консультацию независимого юриста.'; }

export const NOY_TR = NOY.TR;
export const NOY_EN = NOY.EN;
export const NOY_RU = NOY.RU;
export const NOY_HUB = NOY.HUB;
