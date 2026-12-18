// Cyprus Constructions (Kuzey Kıbrıs, Esentepe / Bahçeli) projeleri (TR + EN + RU) ve hub sayfası. 18.12.2026
// Kaynak: Cyprus Constructions promosyon / fiyat listeleri (Bahamas 3 18.12.2026, Bahamas Homes 2 09.12.2026, Hawaii Homes 05.12.2026,
// Idyll 16.11.2026, Pearl Island promosyon listesi), acente Drive klasörü (render ve fotoğraflar), cyprusconstructions.com.
// Fiyatlar müsait birimlerin min–maks aralığıdır (GBP); m² = toplam kullanım alanı (brüt + teras + varsa çatı terası).
// Telefon, ada/parsel, tam adres, firma yetkilisi yazılmaz.
import fs from 'node:fs';
import { kibrisDev } from './projects-kibris.mjs';

const IMGS = JSON.parse(fs.readFileSync(new URL('./data/cyc-imgs.json', import.meta.url), 'utf8'));
const DEV = 'Cyprus Constructions';
const ST_KEY = ['Anahtar teslimi başladı', 'Key handover has started', 'Начата передача ключей'];
const PAY_STD = ['Cyprus Constructions’ın standart planında £5.000 rezervasyon bedeli, sözleşmede %35 peşinat, 36 aya kadar aylık taksit ve anahtar tesliminde kalan ödeme yer alır. Koşullar projeye ve birime göre değişir; güncel plan için ACC HOMES’a danışın.', 'Cyprus Constructions’ standard plan is a £5,000 reservation fee, a 35% down payment at contract, monthly instalments for up to 36 months and the balance at key handover. Terms vary by project and unit; ask ACC HOMES for the current plan.', 'Стандартный план Cyprus Constructions: бронирование £5 000, 35% при подписании договора, ежемесячные платежи до 36 месяцев и остаток при передаче ключей. Условия зависят от проекта и объекта; актуальный план — в ACC HOMES.'];
const PAY_DONE = ['Tamamlanmış projede birimler hazır teslimdir; ödeme koşulları ve eşya paketi için ACC HOMES’a danışın.', 'Units in this completed project are ready to move into; ask ACC HOMES about payment terms and the furniture package.', 'Объекты в сданном проекте готовы к заселению; условия оплаты и мебельный пакет уточняйте в ACC HOMES.'];
const ESN = ['Esentepe, Girne', 'Esentepe, Kyrenia', 'Эсентепе, Кирения'];
const BAH = ['Bahçeli, Girne', 'Bahceli, Kyrenia', 'Бахчели, Кирения'];
const P = {
  cbahamas3: {
    slug: 'bahamas-3-esentepe-girne-kibris', name: 'Bahamas 3', list: '18.12.2026', total: 302, kind: ['stüdyo daire', 'studio apartments', 'студии'],
    reg: 'esentepe', place: ESN, map: 'Esentepe, Kyrenia, Northern Cyprus', st: ['Satışta · Faz III · birimlerin %90’ı satıldı', 'On sale · Phase III · 90% sold', 'В продаже · III очередь · продано 90%'],
    units: [['Stüdyo bahçe katı', 'garden-floor studio', 'студия на первом этаже с садом', 94950, 119950, 43, 43, 24], ['Stüdyo penthouse (çatı terasıyla)', 'studio penthouse with roof terrace', 'студия-пентхаус с террасой на крыше', 104950, 119950, 78, 78, 4]],
    note: ['Esentepe’de Bahamas Homes sitesinin üçüncü fazı: 302 birimlik, havuzlu ve yoğun peyzajlı bir site. Listedeki birimlerin büyük kısmı satılmış; bahçe katı stüdyolar ve çatı teraslı stüdyo penthouse’lar satışta.', 'Phase III of the Bahamas Homes complex in Esentepe: 302 units with pools and lush landscaping. Most units are sold; garden-floor studios and studio penthouses with roof terraces are available.', 'Третья очередь комплекса Bahamas Homes в Эсентепе: 302 объекта, бассейны и богатое озеленение. Большая часть продана; в продаже студии с садом и студии-пентхаусы с террасой на крыше.'],
    ol: ['Peyzajlı havuz alanları', 'Kabanalar ve güneşlenme terasları', 'Çatı teraslı penthouse seçenekleri', 'Korunaklı site', 'Otopark', 'Bahamas Homes sosyal olanaklarına erişim'],
    olEn: ['Landscaped pool areas', 'Cabanas and sun terraces', 'Penthouse options with roof terraces', 'Gated complex', 'Parking', 'Access to Bahamas Homes facilities'],
    olRu: ['Бассейны с озеленением', 'Кабаны и террасы для загара', 'Пентхаусы с террасой на крыше', 'Закрытая территория', 'Парковка', 'Доступ к инфраструктуре Bahamas Homes'],
  },
  cbahamas2: {
    slug: 'bahamas-homes-2-esentepe-girne-kibris', name: 'Bahamas Homes 2', list: '09.12.2026', kind: ['stüdyo ve penthouse', 'studios and penthouses', 'студии и пентхаусы'],
    reg: 'esentepe', place: ESN, map: 'Esentepe, Kyrenia, Northern Cyprus', st: ST_KEY,
    units: [['Stüdyo bahçe katı', 'garden-floor studio', 'студия на первом этаже с садом', 94950, 114950, 43, 43, 4], ['Stüdyo penthouse (çatı terasıyla)', 'studio penthouse with roof terrace', 'студия-пентхаус с террасой на крыше', 124950, 124950, 78, 78, 3], ['2+1 penthouse (çatı terasıyla)', 'two-bedroom penthouse with roof terrace', 'пентхаус 2+1 с террасой на крыше', 299950, 299950, 156, 156, 1]],
    note: ['Esentepe’de Bahamas Homes’un ikinci fazı. Lagün tipi havuzlar, palmiyeli peyzaj ve çatı bahçeli blokları ile bilinen sitede anahtar teslimi başladı; az sayıda bahçe katı stüdyo ve penthouse satışta.', 'Phase II of Bahamas Homes in Esentepe, known for lagoon-style pools, palm landscaping and blocks with roof gardens. Key handover has started; a few garden-floor studios and penthouses are available.', 'Вторая очередь Bahamas Homes в Эсентепе: бассейны-лагуны, пальмы и корпуса с садами на крыше. Начата передача ключей; в продаже несколько студий с садом и пентхаусов.'],
    ol: ['Lagün tipi havuzlar', 'Palmiyeli peyzaj', 'Çatı bahçeli bloklar', 'Kapalı havuz ve wellness alanı', 'Restoran ve market', 'Korunaklı site ve otopark'],
    olEn: ['Lagoon-style pools', 'Palm landscaping', 'Blocks with roof gardens', 'Indoor pool and wellness area', 'Restaurant and market', 'Gated complex and parking'],
    olRu: ['Бассейны-лагуны', 'Пальмовое озеленение', 'Корпуса с садами на крыше', 'Крытый бассейн и велнес-зона', 'Ресторан и магазин', 'Закрытая территория и парковка'],
  },
  chawaii: {
    slug: 'hawaii-homes-esentepe-girne-kibris', name: 'Hawaii Homes', list: '05.12.2026', kind: ['stüdyo ve villa', 'studios and villas', 'студии и виллы'],
    reg: 'esentepe', place: ESN, map: 'Esentepe, Kyrenia, Northern Cyprus', st: ST_KEY,
    units: [['Stüdyo bahçe katı', 'garden-floor studio', 'студия на первом этаже с садом', 114950, 114950, 43, 43, 4], ['Villa (145 m² brüt, teras ve çatı terası)', 'villa (145 m² gross, terrace and roof terrace)', 'вилла (145 м² брутто, терраса и терраса на крыше)', 1499950, 1999950, 365, 365, 3]],
    note: ['Esentepe’de dağ ve deniz manzaralı, havuz kanallarıyla birbirine bağlanan bloklardan ve özel villalardan oluşan bir resort proje. Anahtar teslimi başladı; bahçe katı stüdyolar ve üç villa satışta.', 'A resort project in Esentepe with mountain and sea views, blocks linked by pool channels and private villas. Key handover has started; garden-floor studios and three villas are available.', 'Курортный проект в Эсентепе с видом на горы и море: корпуса, соединённые бассейнами-каналами, и отдельные виллы. Начата передача ключей; в продаже студии с садом и три виллы.'],
    ol: ['Açık ve ısıtmalı kapalı havuz', 'Fitness merkezi', 'Restoran', 'Peyzajlı bahçeler', 'Çocuk oyun alanı', 'Merkezi jeneratör', 'Site yönetimi ve otopark'],
    olEn: ['Outdoor pool and heated indoor pool', 'Fitness centre', 'Restaurant', 'Landscaped gardens', 'Children’s playground', 'Central generator', 'On-site management and parking'],
    olRu: ['Открытый и подогреваемый крытый бассейны', 'Фитнес-центр', 'Ресторан', 'Озеленённые сады', 'Детская площадка', 'Центральный генератор', 'Управление на месте и парковка'],
  },
  cidyll: {
    slug: 'idyll-homes-esentepe-girne-kibris', name: 'Idyll Homes', list: '16.11.2026', kind: ['loft penthouse', 'loft penthouses', 'лофт-пентхаусы'],
    reg: 'esentepe', place: ESN, map: 'Esentepe, Kyrenia, Northern Cyprus', st: ['Tamamlanmış proje (2021)', 'Completed project (2021)', 'Сданный проект (2021)'], pay: PAY_DONE,
    units: [['2+1 loft penthouse (tam eşyalı)', 'two-bedroom loft penthouse (fully furnished)', 'лофт-пентхаус 2+1 (полностью меблирован)', 249950, 274950, 110, 110, 3]],
    note: ['Esentepe’de, 2021’de tamamlanmış butik bir site. Havuz, peyzajlı bahçeler ve site içindeki pub ile hazır yaşam sunuyor; tam eşyalı 2+1 loft penthouse’lar (75 m² brüt, 10 m² teras, 25 m² çatı terası) hemen teslim.', 'A boutique complex in Esentepe completed in 2021, with a pool, landscaped gardens and an on-site pub. Fully furnished two-bedroom loft penthouses (75 m² gross, 10 m² terrace, 25 m² roof terrace) are ready to move into.', 'Бутиковый комплекс в Эсентепе, сданный в 2021 году: бассейн, сады и паб на территории. Полностью меблированные лофт-пентхаусы 2+1 (75 м² брутто, терраса 10 м², терраса на крыше 25 м²) готовы к заселению.'],
    ol: ['Hemen teslim', 'Tam eşyalı', 'Çatı terası', 'Yüzme havuzu', 'Site içinde pub', 'Peyzajlı bahçeler'],
    olEn: ['Ready to move in', 'Fully furnished', 'Roof terrace', 'Swimming pool', 'On-site pub', 'Landscaped gardens'],
    olRu: ['Готово к заселению', 'Полностью меблировано', 'Терраса на крыше', 'Бассейн', 'Паб на территории', 'Озеленённые сады'],
  },
  cpearl: {
    slug: 'pearl-island-bahceli-girne-kibris', name: 'Pearl Island', list: 'Aralık 2026', kind: ['stüdyo daire', 'studio apartments', 'студии'],
    reg: 'esentepe', place: BAH, map: 'Bahçeli, Kyrenia, Northern Cyprus', st: ['Tamamlanmış proje', 'Completed project', 'Сданный проект'], pay: PAY_DONE,
    units: [['Stüdyo bahçe katı (eşyalı, beyaz eşya ve klima dahil)', 'garden-floor studio (furnished, with white goods and A/C)', 'студия с садом (с мебелью, техникой и кондиционером)', 124950, 124950, 43, 43, 3]],
    note: ['Bahçeli’de tamamlanmış bir site; Cyprus Constructions’ın satış ve kiralama ofisi ile Calicup Café de burada. Kademeli havuzlar ve tropik peyzaj arasında eşyalı stüdyolar hazır teslim.', 'A completed complex in Bahceli, home to Cyprus Constructions’ sales and rental office and the Calicup Café. Furnished studios are ready to move into, set among cascading pools and tropical landscaping.', 'Сданный комплекс в Бахчели, где находятся офис продаж и аренды Cyprus Constructions и кафе Calicup. Меблированные студии готовы к заселению среди каскадных бассейнов и тропического озеленения.'],
    ol: ['Hemen teslim', 'Eşyalı, beyaz eşya ve klima dahil', 'Kademeli havuzlar', 'Kafe ve bar', 'Fitness alanı', 'Çocuk oyun alanı', 'Merkezi jeneratör'],
    olEn: ['Ready to move in', 'Furnished, with white goods and A/C', 'Cascading pools', 'Café and bar', 'Fitness area', 'Children’s playground', 'Central generator'],
    olRu: ['Готово к заселению', 'С мебелью, техникой и кондиционером', 'Каскадные бассейны', 'Кафе и бар', 'Фитнес-зона', 'Детская площадка', 'Центральный генератор'],
  },
};
const REG = {
  esentepe: ['Esentepe ve Bahçeli, Girne’nin doğusunda, Beşparmak Dağları ile Akdeniz arasında kalan sakin bir kıyı bölgesidir. Plajlar, marina, golf sahası ve doğa yürüyüşü rotalarıyla bilinir; Girne şehir merkezine ve Ercan Havalimanı’na araçla yaklaşık 30–40 dakika mesafededir.', 'Esentepe and Bahceli form a quiet coastal area east of Kyrenia, between the Beşparmak (Kyrenia) Mountains and the Mediterranean. Known for beaches, a marina, a golf course and hiking routes, about 30–40 minutes by car from Kyrenia centre and Ercan Airport.', 'Эсентепе и Бахчели — тихий прибрежный район к востоку от Кирении, между горами Бешпармак и Средиземным морем. Пляжи, марина, гольф-поле и пешие маршруты; около 30–40 минут на машине до центра Кирении и аэропорта Эрджан.'],
};
const REGN = { esentepe: ['Esentepe · Bahçeli (Girne)', 'Esentepe · Bahceli (Kyrenia)', 'Эсентепе · Бахчели (Кирения)'] };
const DEVT = ['Cyprus Constructions, Kuzey Kıbrıs’ta 20 yılı aşkın deneyime sahip, Girne’nin doğusunda Esentepe ve Bahçeli’de resort tipi siteler geliştiren bir inşaat firmasıdır. 2.000’i aşkın konut teslim etmiş, 60’tan fazla ülkeden alıcıya hizmet vermiştir; satış ofisi Bahçeli’deki Pearl Island sitesindedir. ACC HOMES International Real Estate, Cyprus Constructions projelerinde güncel fiyat listesi, birim seçimi ve satın alma sürecinde alıcılara destek verir.', 'Cyprus Constructions is a developer with more than 20 years of experience in Northern Cyprus, building resort-style complexes in Esentepe and Bahceli east of Kyrenia. It has delivered more than 2,000 homes to buyers from over 60 countries; its sales office is at the Pearl Island complex in Bahceli. ACC HOMES International Real Estate supports buyers with current price lists, unit selection and the purchase process in Cyprus Constructions projects.', 'Cyprus Constructions — застройщик с более чем 20-летним опытом на Северном Кипре, строящий курортные комплексы в Эсентепе и Бахчели к востоку от Кирении. Сдано более 2 000 объектов покупателям из более чем 60 стран; офис продаж — в комплексе Pearl Island в Бахчели. ACC HOMES International Real Estate помогает с актуальными прайс-листами, выбором объекта и процессом покупки.'];

const CYC = kibrisDev({
  dev: DEV, devShort: DEV, devGen: 'Cyprus Constructions’ın', devText: DEVT, pay: PAY_STD, listDate: '18.12.2026', imgs: IMGS, P, REG, REGN,
  devWho: ['Esentepe ve Bahçeli’de resort tipi siteler geliştiren Cyprus Constructions’ın projesidir', 'a project by Cyprus Constructions, which builds resort-style complexes in Esentepe and Bahceli', 'проект Cyprus Constructions, строящей курортные комплексы в Эсентепе и Бахчели'],
  hub: {
    slug: 'cyprus-constructions-projeleri', cover: '/img/chawaii/hawaii-homes-esentepe-havadan.webp',
    groups: [{ k: 'esentepe', keys: ['cbahamas3', 'cbahamas2', 'chawaii', 'cidyll', 'cpearl'] }],
    refs: ['Maldives Homes', 'Mykonos Homes', 'Moonlight Villas', 'Bahamas Homes (Faz I)'],
    t: {
      tr: {
        title: 'Cyprus Constructions Projeleri | Bahamas, Hawaii, Pearl Island',
        desc: 'Esentepe ve Bahçeli’de Cyprus Constructions projeleri: Bahamas 3, Bahamas Homes 2, Hawaii Homes, Idyll Homes ve Pearl Island. Güncel promosyon fiyatları £94.950’den.',
        crumb: 'Projeler', h1: 'Cyprus Constructions Projeleri · Esentepe, Kuzey Kıbrıs',
        lead: DEVT[0], see: 'Projeyi incele',
        note: 'Fiyatlar Cyprus Constructions’ın Aralık 2026 promosyon listelerinden (Idyll: 16.11.2026) alınmıştır; müsait birimler hızla değişebilir.',
        buyT: 'Kuzey Kıbrıs’ta satın alma süreci', buy: 'KKTC vatandaşı olmayan alıcılar, Bakanlar Kurulu’ndan satın alma izni alarak mülk edinebilir; başvuru genellikle geliştiricinin hukuk ekibi tarafından yürütülür. Kesin bilgi için bağımsız bir avukattan görüş alınmasını öneririz.', pay: PAY_STD[0],
        refsT: 'Cyprus Constructions’ın tamamlanan projelerinden', refsLead: 'Firmanın teslim ettiği referans projelerden bazıları:',
        faqT: 'Sık sorulan sorular',
        faq: [
          ['En uygun fiyatlı birimler hangileri?', 'Bahamas 3 ve Bahamas Homes 2’de bahçe katı stüdyolar £94.950’den başlıyor (Aralık 2026 promosyon listeleri).'],
          ['Hemen teslim alınabilecek birim var mı?', 'Idyll Homes (2021’de tamamlandı) ve Pearl Island tamamlanmış projelerdir; Bahamas Homes 2 ve Hawaii Homes’ta anahtar teslimi başladı.'],
          ['Villa seçeneği var mı?', 'Hawaii Homes’ta 145 m² brüt, teraslı ve çatı teraslı villalar £1.499.950’den satışta.'],
          ['Ödeme planı nasıl?', PAY_STD[0]],
        ],
        cta: 'Cyprus Constructions projelerinde müsait birimler ve güncel promosyon fiyatları için ACC HOMES ile iletişime geçin.', ctaB: 'WhatsApp’tan yazın',
      },
      en: {
        title: 'Cyprus Constructions Projects | Bahamas, Hawaii, Pearl Island',
        desc: 'Cyprus Constructions projects in Esentepe and Bahceli: Bahamas 3, Bahamas Homes 2, Hawaii Homes, Idyll Homes and Pearl Island. Current promotion prices from £94,950.',
        crumb: 'Projects', h1: 'Cyprus Constructions Projects · Esentepe, North Cyprus',
        lead: DEVT[1], see: 'View the project',
        note: 'Prices are from Cyprus Constructions’ December 2026 promotion lists (Idyll: 16.11.2026); availability can change quickly.',
        buyT: 'Buying property in Northern Cyprus', buy: 'Buyers who are not citizens of Northern Cyprus can acquire property with a Permission to Purchase from the Council of Ministers; the application is usually handled by the developer’s legal team. We recommend advice from an independent lawyer.', pay: PAY_STD[1],
        refsT: 'Completed Cyprus Constructions projects', refsLead: 'Some of the reference projects delivered by the company:',
        faqT: 'Frequently asked questions',
        faq: [
          ['Which units have the lowest prices?', 'Garden-floor studios at Bahamas 3 and Bahamas Homes 2 start from £94,950 (December 2026 promotion lists).'],
          ['Are there ready-to-move-in units?', 'Idyll Homes (completed in 2021) and Pearl Island are completed projects; key handover has started at Bahamas Homes 2 and Hawaii Homes.'],
          ['Are villas available?', 'Hawaii Homes offers villas of 145 m² gross with terraces and roof terraces from £1,499,950.'],
          ['What is the payment plan?', PAY_STD[1]],
        ],
        cta: 'Contact ACC HOMES for available units and current promotion prices in Cyprus Constructions projects.', ctaB: 'Message us on WhatsApp',
      },
      ru: {
        title: 'Проекты Cyprus Constructions | Bahamas, Hawaii, Pearl Island',
        desc: 'Проекты Cyprus Constructions в Эсентепе и Бахчели: Bahamas 3, Bahamas Homes 2, Hawaii Homes, Idyll Homes и Pearl Island. Акционные цены от £94 950.',
        crumb: 'Проекты', h1: 'Проекты Cyprus Constructions · Эсентепе, Северный Кипр',
        lead: DEVT[2], see: 'Смотреть проект',
        note: 'Цены — по акционным прайс-листам Cyprus Constructions за декабрь 2026 (Idyll: 16.11.2026); наличие быстро меняется.',
        buyT: 'Покупка недвижимости на Северном Кипре', buy: 'Покупатели, не являющиеся гражданами Северного Кипра, приобретают недвижимость по разрешению Совета министров; заявку обычно ведёт юридическая служба застройщика. Рекомендуем консультацию независимого юриста.', pay: PAY_STD[2],
        refsT: 'Сданные проекты Cyprus Constructions', refsLead: 'Некоторые референсные проекты компании:',
        faqT: 'Частые вопросы',
        faq: [
          ['Какие объекты самые доступные?', 'Студии с садом в Bahamas 3 и Bahamas Homes 2 — от £94 950 (акционные прайс-листы, декабрь 2026).'],
          ['Есть ли готовые к заселению объекты?', 'Idyll Homes (сдан в 2021) и Pearl Island — сданные проекты; в Bahamas Homes 2 и Hawaii Homes начата передача ключей.'],
          ['Есть ли виллы?', 'В Hawaii Homes — виллы 145 м² брутто с террасами и террасой на крыше от £1 499 950.'],
          ['Какой план оплаты?', PAY_STD[2]],
        ],
        cta: 'Свяжитесь с ACC HOMES, чтобы узнать о свободных объектах и актуальных акционных ценах в проектах Cyprus Constructions.', ctaB: 'Написать в WhatsApp',
      },
    },
  },
});
export const CYC_TR = CYC.TR;
export const CYC_EN = CYC.EN;
export const CYC_RU = CYC.RU;
export const CYC_HUB = CYC.HUB;
