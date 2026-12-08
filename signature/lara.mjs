// alicanercan.com — Lara emlak danışmanı sayfası (08.12.2026, Caner: Lara ve deniz bandında güçlü olmak şart)
// Hedef: lara emlakçı, lara emlak ofisi, lara güvenilir emlakçı, larada evimi satmak/kiraya vermek; Yeşilbahçe, Fener, Şirinyalı, Güzeloba...
// Kurallar: "en iyi" iddiası yok, getiri vaadi yok, ücret rakamı yok. Mahalle sayfaları acchomesantalya.com'da.
const M = 'https://acchomesantalya.com';
const MAH = [
  ['yesilbahce', 'Yeşilbahçe', 'Yeşilbahçe', 'Йешильбахче', 'yeshilbahche'], ['fener', 'Fener', 'Fener', 'Фенер', 'fener'], ['sirinyali', 'Şirinyalı', 'Şirinyalı', 'Ширинъялы', 'shirinyaly'],
  ['guzeloba', 'Güzeloba', 'Güzeloba', 'Гюзелоба', 'guzeloba'], ['caglayan', 'Çağlayan', 'Çağlayan', 'Чаглаян', 'chaglayan'], ['barinaklar', 'Barınaklar', 'Barınaklar', 'Барынаклар', 'barynaklar'],
  ['karpuzkaldiran', 'Karpuzkaldıran', 'Karpuzkaldıran', 'Карпузкалдыран', 'karpuzkaldyran'], ['guzeloluk', 'Güzeloluk', 'Güzeloluk', 'Гюзелолук', 'guzeloluk'], ['demircikara', 'Demircikara', 'Demircikara', 'Демирджикара', 'demirdzhikara'], ['kundu', 'Kundu', 'Kundu', 'Кунду', 'kundu'],
];
const mahUrl = (l, m) => (l === 'tr' ? `${M}/${m[0]}-emlakci/` : l === 'ru' ? `${M}/ru/rieltor-${m[4]}/` : `${M}/en/real-estate-agent-${m[0]}/`);
export const laraMah = (l) => MAH.map((m) => [l === 'tr' ? `${m[1]} emlakçı` : l === 'ru' ? `Риелтор ${m[3]}` : `${m[2]} estate agent`, mahUrl(l, m)]);
export const LARA_LINKS = {
  hub: { tr: `${M}/lara-emlakci/`, en: `${M}/en/real-estate-agent-lara/`, ru: `${M}/ru/rieltor-lara/` },
  sell: { tr: `${M}/larada-evimi-satmak-istiyorum/`, en: `${M}/en/sell-my-home-in-lara/`, ru: `${M}/ru/prodat-kvartiru-v-lare/` },
  let: { tr: `${M}/larada-evimi-kiraya-vermek-istiyorum/`, en: `${M}/en/let-my-home-in-lara/`, ru: `${M}/ru/sdat-kvartiru-v-lare/` },
};
export const LARA = {
  tr: {
    nav: 'Lara emlak danışmanı',
    title: 'Lara Emlakçı ve Emlak Danışmanı: Antalya Lara | Ali Caner Can',
    desc: 'Lara’da evinizi satmak, kiraya vermek ya da ev almak için Ali Caner Can: Yeşilbahçe’deki ACC Plaza’dan, yetki belgeli ofis, emsalli fiyat ve yazılı süreç.',
    kw: 'lara emlakçı, lara emlak ofisi, antalya lara emlakçı, lara güvenilir emlakçı, lara iyi emlakçı, larada evimi satmak istiyorum, larada evimi kiralamak istiyorum, lara emlak danışmanı, yeşilbahçe emlakçı, fener emlakçı, şirinyalı emlakçı, güzeloba emlakçı, çağlayan emlakçı, kundu emlakçı',
    e: 'Lara · Yeşilbahçe · Fener · Şirinyalı · Güzeloba',
    h1: 'Lara’da emlak danışmanınız',
    lead: 'Ofisim ACC Plaza, Lara’nın girişindeki Yeşilbahçe’de. Lara Caddesi’nden deniz bandına kadar Fener, Şirinyalı, Güzeloba, Çağlayan ve Kundu’daki evleri yerinde görüyor, satışta ve kiralamada fiyatı emsalle, süreci yazılı yürütüyorum.',
    cta: 'Ücretsiz değerleme iste',
    svcT: 'Lara’da ne yapmak istiyorsunuz?',
    svc: [
      ['Lara’da evimi satmak istiyorum', 'Evinizi yerinde görüp aynı site ve mahalledeki emsallerle yazılı fiyat aralığı çıkarıyorum; profesyonel çekim, üç dilde ilan, yerli ve yabancı alıcı ağı ve haftalık rapor.', 'Satış süreci', 'sell'],
      ['Lara’da evimi kiraya vermek istiyorum', 'Kira emsali, kiracı adayının gelir ve referans kontrolü, yazılı sözleşme ve isteğe bağlı kira yönetimi. Ev sahibinden kiralama komisyonu alınmıyor.', 'Kiralama hizmeti', 'let'],
      ['Lara’da ev almak istiyorum', 'Bütçenize ve amacınıza uyan daireyi ya da villayı birlikte seçiyor, tapu, imar ve iskan kontrolünü işlem öncesinde yapıyoruz.', 'Lara emlakçı', 'hub'],
    ],
    chT: 'Lara’da güvenilir emlakçıyı nasıl seçersiniz', chL: '“Lara’nın en iyi emlakçısı” bir unvan değil; şu altı sorunun cevabıdır. Benim cevaplarım yanlarında.',
    ch: [
      ['Yetki belgesi ve gerçek ofis', 'ACC HOMES Taşınmaz Ticareti Yetki Belgeli; ofisimiz ACC Plaza, Yeşilbahçe’de ziyaret edebileceğiniz 1.000 m²’lik bir merkez.'],
      ['Yazılı fiyat', 'Sözlü “şu kadara satarız” vaadi yerine satılan ve satıştaki emsallerle yazılı fiyat aralığı.'],
      ['Mahalleyi tanımak', 'Lara’da site site, sokak sokak çalışıyoruz; aynı sitedeki son satış ve kiralamaları takip ediyoruz.'],
      ['Sunum ve erişim', 'Profesyonel fotoğraf, video, deniz bandında drone; ilanlar Türkçe, İngilizce ve Rusça.'],
      ['Hukuki kontrol', 'Tapu, imar, iskan, şerh ve ipotek kontrolü işlemden önce.'],
      ['Sorumluluk', 'ACC HOMES’un kurucusu ve brokerı olarak her işin sorumluluğu bende.'],
    ],
    mahT: 'Lara’da çalıştığım mahalleler',
    faqT: 'Sık sorulan sorular', faq: [
      ['Lara’da güvenilir emlakçı nasıl bulunur?', 'Yetki belgesine, ziyaret edebileceğiniz bir ofise, yazılı fiyat analizine, tapu-imar-iskan kontrolünün işlem öncesi yapılmasına ve Google yorumlarına bakın. ACC HOMES yetki belgeli bir ofistir; ofisimiz Lara’nın girişindeki Yeşilbahçe’de.'],
      ['Lara’da evimi satmak istiyorum, ilk adım ne?', 'Ücretsiz değerleme. Evinizi yerinde görüp emsallerle yazılı bir fiyat aralığı hazırlıyorum; satış stratejisini birlikte belirliyoruz.'],
      ['Lara’da evimi kiraya vermek istiyorum, komisyon alıyor musunuz?', 'Ev sahibinden kiralama komisyonu almıyoruz; fotoğraf ve ilan masraflarını ACC HOMES karşılıyor.'],
      ['Hangi mahallelerde çalışıyorsunuz?', 'Yeşilbahçe, Fener, Şirinyalı, Güzeloba, Çağlayan, Barınaklar, Karpuzkaldıran, Güzeloluk, Demircikara ve Kundu başta olmak üzere Lara’nın tamamında ve Antalya genelinde.'],
      ['Yabancı alıcılarla çalışıyor musunuz?', 'Evet. İngilizce görüşüyorum, ekibimiz 12 dilde hizmet veriyor; Lara’da deniz bandındaki evler için yabancı alıcı talebi yüksek.'],
    ],
    formT: 'Lara’daki eviniz için görüşelim', formL: 'Evinizin mahallesini ve ne yapmak istediğinizi kısaca yazın; aynı gün dönüş yaparım.',
  },
  en: {
    nav: 'Estate agent in Lara',
    title: 'Real Estate Agent in Lara, Antalya | Ali Caner Can',
    desc: 'Selling, letting or buying in Lara, Antalya? Ali Caner Can at ACC Plaza in Yeşilbahçe: a licensed office, comparable-based pricing and a written process.',
    kw: 'real estate agent lara, estate agent lara antalya, sell my home lara, letting agent lara, realtor lara antalya, fener, sirinyali, guzeloba',
    e: 'Lara · Yeşilbahçe · Fener · Şirinyalı · Güzeloba',
    h1: 'Your real estate advisor in Lara',
    lead: 'My office, ACC Plaza, is in Yeşilbahçe at the entrance to Lara. From Lara Avenue to the seafront I see homes in Fener, Şirinyalı, Güzeloba, Çağlayan and Kundu in person, price them from comparables and run every sale and letting in writing.',
    cta: 'Request a free valuation',
    svcT: 'What would you like to do in Lara?',
    svc: [
      ['Sell your home in Lara', 'A written price range from comparables in the same complex and neighbourhood, professional photography, listings in three languages, local and international buyers and weekly reports.', 'How we sell', 'sell'],
      ['Let your home in Lara', 'Rental comparables, tenant income and reference checks, a written lease and optional management. No letting commission for landlords.', 'Letting service', 'let'],
      ['Buy in Lara', 'We choose the right apartment or villa with you and check the title deed, zoning and occupancy before any deal.', 'Lara estate agent', 'hub'],
    ],
    chT: 'How to choose a trustworthy agent in Lara', chL: 'There is no official title for “the best agent in Lara”; there are six questions. My answers are next to them.',
    ch: [
      ['Licence and a real office', 'ACC HOMES is licensed; ACC Plaza in Yeşilbahçe is a 1,000 m² office you can visit.'],
      ['A written price', 'A written price range from sold and active comparables, not a verbal promise.'],
      ['Local knowledge', 'We work Lara complex by complex and track recent sales and lettings.'],
      ['Presentation and reach', 'Professional photo and video, drone on the seafront, listings in Turkish, English and Russian.'],
      ['Legal checks', 'Title deed, zoning, occupancy, annotations and mortgages checked before the deal.'],
      ['Accountability', 'As founder and broker of ACC HOMES, I am responsible for every deal.'],
    ],
    mahT: 'Neighbourhoods I cover in Lara',
    faqT: 'Frequently asked questions', faq: [
      ['How do I find a trustworthy agent in Lara?', 'Check the licence, a real office, a written price analysis, title deed and zoning checks and Google reviews. ACC HOMES is licensed and our office is in Yeşilbahçe, at the entrance to Lara.'],
      ['I want to sell my home in Lara. Where do I start?', 'With a free valuation: I see the home and prepare a written price range from comparables.'],
      ['Do you charge landlords commission?', 'No letting commission for landlords; ACC HOMES covers photography and listing costs.'],
    ],
    formT: 'Let’s talk about your home in Lara', formL: 'Tell me the neighbourhood and what you would like to do; I reply the same day.',
  },
  ru: {
    nav: 'Риелтор в Ларе',
    title: 'Риелтор в Ларе, Анталия | Али Джанер Джан',
    desc: 'Продажа, аренда и покупка в Ларе: Али Джанер Джан, офис ACC Plaza в Йешильбахче. Лицензия, цена по аналогам, всё письменно.',
    kw: 'риелтор лара, агентство недвижимости лара анталия, продать квартиру в ларе, сдать квартиру в ларе',
    e: 'Лара · Йешильбахче · Фенер · Ширинъялы · Гюзелоба',
    h1: 'Ваш риелтор в Ларе',
    lead: 'Мой офис ACC Plaza — в Йешильбахче, у въезда в Лару. От проспекта Лара до побережья лично осматриваю объекты в Фенере, Ширинъялы, Гюзелобе, Чаглаяне и Кунду, цену определяю по аналогам, всё фиксирую письменно.',
    cta: 'Бесплатная оценка',
    svcT: 'Что вы планируете в Ларе?',
    svc: [
      ['Продать квартиру в Ларе', 'Письменный диапазон цены по аналогам, профессиональная съёмка, объявления на трёх языках, местные и иностранные покупатели.', 'Как мы продаём', 'sell'],
      ['Сдать квартиру в Ларе', 'Оценка аренды, проверка арендатора, договор и управление по желанию. Без комиссии для владельца.', 'Аренда', 'let'],
      ['Купить в Ларе', 'Подбор квартиры или виллы и проверка тапу, зонирования и искана до сделки.', 'Риелтор в Ларе', 'hub'],
    ],
    chT: 'Как выбрать надёжного риелтора в Ларе', chL: 'Шесть вопросов, которые стоит задать.',
    ch: [
      ['Лицензия и реальный офис', 'ACC HOMES лицензировано; ACC Plaza в Йешильбахче — офис 1 000 м².'],
      ['Письменная цена', 'Диапазон цены по аналогам, а не устные обещания.'],
      ['Знание района', 'Работаем по комплексам и следим за последними сделками.'],
      ['Подача', 'Съёмка, видео, дрон на побережье, объявления на трёх языках.'],
      ['Юридическая проверка', 'Тапу, зонирование, искан, обременения — до сделки.'],
      ['Ответственность', 'Как основатель и брокер ACC HOMES отвечаю за каждую сделку.'],
    ],
    mahT: 'Районы Лары',
    faqT: 'Частые вопросы', faq: [
      ['Как найти надёжного риелтора в Ларе?', 'Проверьте лицензию, офис, письменный анализ цены и проверку тапу. ACC HOMES лицензировано, офис — в Йешильбахче.'],
      ['Берёте ли вы комиссию с владельца при сдаче?', 'Нет, съёмку и объявления оплачивает ACC HOMES.'],
    ],
    formT: 'Обсудим вашу квартиру в Ларе', formL: 'Напишите район и задачу — отвечу в тот же день.',
  },
};
