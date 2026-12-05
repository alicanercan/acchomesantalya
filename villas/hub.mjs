// ACC VILLAS — "Antalya satılık villa" hedef sayfası eklentileri (05.12.2026, SEO ajanı)
// /satilik-villalar/ sayfasına: ilçe ilçe tablo (bizim aktif ilanımız + portal ilan aralığı), SSS + FAQPage.
// Piyasa rakamları Emlakjet ilan sayfalarından alındı; talep (ilan) fiyatıdır, gerçekleşen satış değildir.
// Kurallar: fiyat artışı / getiri vaadi yok, "en iyi" yok, ajanlara "iş ortağı".

const EJ = (s) => `https://www.emlakjet.com/satilik-villa/antalya${s ? '-' + s : ''}`;
// Emlakjet: ilçe geneli satılık villa ilanları (tarih = Emlakjet'in verdiği tarih)
export const MARKET = {
  all: { c: 943, min: null, max: 300, m2: 48235, d: '14.07.2026', u: EJ('') },
  konyaalti: { c: 44, min: 5, max: 155, d: '11.2026', u: EJ('konyaalti') },
  muratpasa: { c: 33, min: 9.5, max: 120, d: '08.10.2026', u: EJ('muratpasa') },
  'lara-kundu': { ref: 'muratpasa' },
  'serik-belek': { c: 121, min: 4.2, max: 90.1, d: '07.2026', u: EJ('serik') },
  kemer: { c: 53, min: 6.25, max: 270, d: '24.09.2026', u: EJ('kemer') },
  'kas-kalkan': { c: 114, min: 6.25, max: 155.65, d: '08.2026', u: EJ('kas') },
  'manavgat-side': { c: 72, min: 6.2, max: 49.5, d: '19.11.2026', u: EJ('manavgat') },
  alanya: { c: 283, min: 5.5, max: 193.1, d: '08.11.2026', u: EJ('alanya') },
};

const WHO = {
  tr: {
    konyaalti: 'Şehirde yaşayıp denize ve hastanelere yakın kalmak isteyen aileler',
    dosemealti: 'Geniş bahçe, özel havuz ve sessizlik isteyenler; şehre araçla kısa mesafe',
    'lara-kundu': 'Kumsala ve havalimanına yakın olmak isteyenler',
    muratpasa: 'Okul, hastane ve çarşıyı yakında isteyen, şehir içinde müstakil ev arayanlar',
    'altintas-aksu': 'Yeni yapım villa ve havalimanı yakınlığı arayanlar',
    'kepez-duaci': 'Doğa içinde, daha erişilebilir bütçeyle müstakil ev arayanlar',
    'serik-belek': 'Golf, resort yaşamı ve sezonluk kiralamayı düşünenler',
    kemer: 'Dağ ile denizi bir arada isteyenler, sakin sahil kasabası hayatı',
    'kas-kalkan': 'Deniz manzaralı tatil villası; Dalaman Havalimanı daha yakın',
    'manavgat-side': 'Uzun kumsallar ve Side’nin tarihi dokusu',
    alanya: 'Uluslararası topluluğun yoğun olduğu, deniz manzaralı yamaçlar',
  },
  en: {
    konyaalti: 'Families who want city life close to the sea and hospitals',
    dosemealti: 'Large gardens, private pools and quiet, a short drive from the city',
    'lara-kundu': 'Close to sandy beaches and the airport',
    muratpasa: 'A detached home in the city, near schools and hospitals',
    'altintas-aksu': 'New-build villas near the airport',
    'kepez-duaci': 'Detached homes in nature at more accessible prices',
    'serik-belek': 'Golf, resort living and seasonal letting',
    kemer: 'Mountains and sea together, a quiet resort town',
    'kas-kalkan': 'Sea-view holiday villas; Dalaman Airport is closer',
    'manavgat-side': 'Long beaches and the historic town of Side',
    alanya: 'Sea-view hillsides with a large international community',
  },
  ru: {
    konyaalti: 'Семьи, которым нужен город рядом с морем и больницами',
    dosemealti: 'Большой сад, свой бассейн и тишина; до города недалеко',
    'lara-kundu': 'Рядом песчаные пляжи и аэропорт',
    muratpasa: 'Частный дом в городе рядом со школами и больницами',
    'altintas-aksu': 'Новые виллы недалеко от аэропорта',
    'kepez-duaci': 'Дом на природе по более доступной цене',
    'serik-belek': 'Гольф, курортная жизнь и сезонная аренда',
    kemer: 'Горы и море рядом, спокойный курортный город',
    'kas-kalkan': 'Виллы с видом на море; ближе аэропорт Даламан',
    'manavgat-side': 'Длинные пляжи и исторический Сиде',
    alanya: 'Склоны с видом на море, большое международное сообщество',
  },
};

const UI = {
  tr: {
    h: 'Antalya’da ilçe ilçe satılık villa',
    p: [
      'Antalya’da satılık villa ararken ilk soru genelde “hangi bölge?” oluyor. Emlakjet’te Temmuz 2026 itibarıyla Antalya genelinde 943 satılık villa ilanı vardı; en pahalısı 300 milyon TL, ilanların ortalama metrekare fiyatı 48.235 TL. Ama bu ortalama tek başına pek bir şey söylemiyor: Döşemealtı’nda 800 m² arsa içindeki bir villa ile Kalkan’da yamaçta deniz manzaralı bir villa aynı listede duruyor.',
      'Aşağıdaki tabloda her ilçe için iki şeyi yan yana koyduk: bizim portföyümüzde şu an kaç villa olduğunu ve portallarda o ilçede kaç ilanın hangi fiyat aralığında durduğunu. Portal rakamları ilan (talep) fiyatıdır; aynı villa birden fazla ofiste ilanda olabilir, gerçek satış fiyatı çoğu zaman bunun altında kapanır.',
    ],
    cols: ['İlçe', 'ACC VILLAS’ta', 'Portallarda (ilan, fiyat aralığı)', 'Kimler için'],
    our: (n) => `${n} villa`, none: 'Talep üzerine', mkt: (m) => `${m.c} ilan · ${m.min ? `${fmt(m.min)} – ` : ''}${fmt(m.max)} milyon TL <small>(${m.d})</small>`, ref: 'Muratpaşa verisine dahil', nod: '–',
    src: 'Kaynak: Emlakjet ilçe bazında satılık villa ilanları; tarih her satırda. Tablo ACC VILLAS portföyünden her yayında güncellenir.',
    whyFew: 'Neden bizde daha az ilan var?',
    whyFewP: 'Bir villayı siteye koymadan önce yerinde görüyor, tapu türünü, iskânı ve havuzun ruhsatını kontrol ediyoruz. Bu yüzden listemiz portallardan kısa. Bir de yayında olmayan villalar var: sahibi ilan istemediği için yalnızca doğrulanmış alıcılara gösterdiklerimiz. Aradığınızı burada göremiyorsanız bütçenizi ve bölgenizi yazın, iş ortaklarımızla birlikte bakalım.',
    faqH: 'Antalya’da villa alırken en çok sorulanlar',
  },
  en: {
    h: 'Villas for sale in Antalya, district by district',
    p: [
      'The first question when looking for a villa in Antalya is usually “which area?”. In July 2026 Emlakjet listed 943 villas for sale across Antalya; the most expensive at 300 million TL, with an average asking price of 48,235 TL per m². On its own that average says little: a villa on an 800 m² plot in Döşemealtı and a sea-view villa on a Kalkan hillside sit in the same list.',
      'The table below puts two things side by side for each district: how many villas we have right now, and how many listings the portals show there and at what asking prices. Portal figures are asking prices; the same villa may be listed by several agencies, and real sale prices usually close lower.',
    ],
    cols: ['District', 'At ACC VILLAS', 'On portals (listings, price range)', 'Suits'],
    our: (n) => `${n} villa${n > 1 ? 's' : ''}`, none: 'On request', mkt: (m) => `${m.c} listings · ${m.min ? `${fmt(m.min, 'en')} – ` : ''}${fmt(m.max, 'en')} million TL <small>(${m.d})</small>`, ref: 'Included in Muratpaşa', nod: '–',
    src: 'Source: Emlakjet villa listings by district; date on each row. Our column updates from the ACC VILLAS portfolio on every publish.',
    whyFew: 'Why do we list fewer villas?',
    whyFewP: 'We see every villa in person and check the title type, occupancy permit and pool permit before it goes online, so our list is shorter than the portals. There are also off-market villas, shown only to verified buyers. If you cannot see what you need, send us your budget and area and we will search with our partner agents.',
    faqH: 'Common questions about buying a villa in Antalya',
  },
  ru: {
    h: 'Виллы на продажу в Анталии по районам',
    p: [
      'Первый вопрос при поиске виллы в Анталии — «какой район?». В июле 2026 года на Emlakjet было 943 объявления о продаже вилл в Анталии; самая дорогая — 300 млн лир, средняя цена предложения — 48 235 лир за м². Само по себе среднее мало что говорит: вилла на участке 800 м² в Дёшемеалты и вилла с видом на море в Калкане стоят в одном списке.',
      'В таблице для каждого района рядом две цифры: сколько вилл сейчас у нас и сколько объявлений на порталах с каким диапазоном цен. На порталах — цены предложения; одна вилла может быть у нескольких агентств, а реальная цена сделки обычно ниже.',
    ],
    cols: ['Район', 'У ACC VILLAS', 'На порталах (объявления, цены)', 'Кому подходит'],
    our: (n) => `${n}`, none: 'По запросу', mkt: (m) => `${m.c} · ${m.min ? `${fmt(m.min, 'ru')} – ` : ''}${fmt(m.max, 'ru')} млн лир <small>(${m.d})</small>`, ref: 'В данных Муратпаши', nod: '–',
    src: 'Источник: Emlakjet, объявления о продаже вилл по районам; дата в каждой строке. Наш столбец обновляется из портфеля ACC VILLAS.',
    whyFew: 'Почему у нас меньше объявлений?',
    whyFewP: 'Каждую виллу мы смотрим лично и проверяем тип тапу, разрешение на заселение и бассейн до публикации, поэтому список короче, чем на порталах. Есть и закрытые продажи — только для проверенных покупателей. Не нашли нужное — напишите бюджет и район, подберём вместе с партнёрами.',
    faqH: 'Частые вопросы о покупке виллы в Анталии',
  },
};
function fmt(x, lang = 'tr') { return lang === 'en' ? String(x) : String(x).replace('.', ','); }

export const HUB_FAQ = {
  tr: [
    ['Antalya’da satılık villa fiyatları ne kadar?', 'İlçeye ve arsaya göre çok değişiyor. Emlakjet’te Temmuz 2026’da Antalya genelinde 943 satılık villa ilanı vardı, ortalama ilan metrekare fiyatı 48.235 TL. İlçe bazında en uygun ilanlar çoğunlukla 4–10 milyon TL bandında başlıyor; Kemer, Alanya, Kaş ve Konyaaltı’nda deniz manzaralı büyük villalar 150 milyon TL’nin üzerine çıkıyor. Bunlar ilan fiyatı; pazarlık payı ve emsal satışlar ayrıca değerlendirilmeli.'],
    ['Hangi ilçede villa almalıyım?', 'Önce nasıl yaşayacağınızı netleştirin. Okul, hastane ve iş şehirdeyse Konyaaltı ya da Muratpaşa; geniş bahçe ve sessizlik istiyorsanız Döşemealtı; tatil ve sezonluk kiralama düşünüyorsanız Belek, Kemer veya Kaş–Kalkan; yabancı komşu ve deniz manzarası önemliyse Alanya. Havalimanını sık kullanacaksanız Lara, Kundu ve Altıntaş öne çıkar.'],
    ['Villa alırken en sık yapılan hata ne?', 'Fiyata bakıp belgelere bakmamak. İskânı olmayan villa, ruhsatsız yapılmış havuz ya da tek parselde hisseli tapuyla satılan “villa” sonradan kredi, sigorta ve satışta sorun çıkarır. Teklif vermeden önce tapu türünü, iskânı, imar durumunu ve havuzun projede olup olmadığını mutlaka görün.'],
    ['Villayı kısa dönem (günlük, haftalık) kiraya verebilir miyim?', 'Evet, ama izinle. 7464 sayılı Kanun’la konutun turizm amaçlı kiralanması Kültür ve Turizm Bakanlığı’ndan izin belgesi almayı gerektiriyor; kat mülkiyetine tabi site içi villalarda diğer maliklerin oybirliği de aranıyor. İzinsiz kiralamanın idari para cezası var. Villayı bu amaçla alacaksanız izin alınıp alınamayacağını alım öncesinde kontrol edin.'],
    ['Tapu masrafları ne kadar tutar?', 'Tapu harcı beyan edilen değerin yüzde 4’ü; uygulamada genellikle alıcı ve satıcı yarı yarıya öder. Buna 2026 için 6.681 TL döner sermaye, zorunlu DASK ve isterseniz ekspertiz ile tercüman ücreti eklenir. Kendi rakamlarınızı hesaplama araçları sayfamızda görebilirsiniz.'],
    ['Site içi mi, müstakil villa mı?', 'Müstakil villada arsanız ve mahremiyetiniz sizin; bakımı da size ait. Site içinde güvenlik, ortak havuz ve peyzaj hazır gelir, karşılığında aylık aidat ve site yönetim planı kuralları vardır. Sık seyahat edenler ve evi kiraya vermeyi düşünenler çoğunlukla site içini tercih ediyor.'],
    ['Yabancılar Antalya’da villa alabilir mi?', 'Evet. Askeri ve güvenlik bölgeleri gibi istisnalar dışında yabancılar Antalya’da villa satın alabiliyor. Belirli yatırım tutarları ikamet izni ve Türk vatandaşlığı başvurusunun önünü açıyor; güncel tutarları ve süreci Golden Visa sayfamızda anlatıyoruz.'],
    ['Villa konut kredisiyle alınabilir mi?', 'İskânı (yapı kullanma izni) olan villalarda konut kredisi kullanılabilir; kredi tutarı bankanın ekspertiz değerine göre belirlenir. İskânsız ya da hisseli tapulu villalarda bankalar genellikle kredi vermiyor; bu yüzden krediyle alacaksanız belgeleri baştan kontrol edin.'],
    ['Neden sizin listeniz portallardan kısa?', 'Her villayı yerinde görüp belgelerini kontrol etmeden yayına almıyoruz. Ayrıca sahibinin isteğiyle ilana çıkmayan villalar var; bunları yalnızca doğrulanmış alıcılara gösteriyoruz.'],
  ],
  en: [
    ['How much do villas cost in Antalya?', 'It varies a lot by district and plot. In July 2026 Emlakjet listed 943 villas for sale across Antalya at an average asking price of 48,235 TL per m². By district the cheapest listings usually start around 4–10 million TL, while large sea-view villas in Kemer, Alanya, Kaş and Konyaaltı go above 150 million TL. These are asking prices; negotiation and comparable sales matter.'],
    ['Which district should I choose?', 'Start with how you will live. School, hospital and work in the city: Konyaaltı or Muratpaşa. A big garden and quiet: Döşemealtı. Holidays and seasonal letting: Belek, Kemer or Kaş–Kalkan. Foreign neighbours and sea views: Alanya. Frequent flyers: Lara, Kundu and Altıntaş.'],
    ['What is the most common mistake?', 'Looking at the price and not the papers. A villa without an occupancy permit (iskân), an unpermitted pool or a shared title on one plot causes problems later with mortgages, insurance and resale. Check the title type, occupancy permit, zoning and whether the pool is in the approved plans before you make an offer.'],
    ['Can I let the villa short term?', 'Yes, with a permit. Under Law 7464, letting a home for tourism needs a permit from the Ministry of Culture and Tourism; in villas within a condominium complex the other owners must also agree unanimously. Letting without a permit carries fines, so check before you buy.'],
    ['What are the purchase costs?', 'The title deed fee is 4% of the declared value, usually split equally between buyer and seller. Add the 2026 revolving fund fee of 6,681 TL, compulsory earthquake insurance (DASK) and, if needed, a valuation and a sworn translator. Our calculators show your own figures.'],
    ['Can foreigners buy a villa in Antalya?', 'Yes, except in military and security zones. Certain investment amounts open the way to a residence permit or a Turkish citizenship application; see our Golden Visa page for current amounts.'],
  ],
  ru: [
    ['Сколько стоит вилла в Анталии?', 'Сильно зависит от района и участка. В июле 2026 года на Emlakjet было 943 виллы на продажу в Анталии, средняя цена предложения — 48 235 лир за м². В большинстве районов самые доступные виллы начинаются примерно с 4–10 млн лир, а большие виллы с видом на море в Кемере, Аланье, Каше и Коньяалты превышают 150 млн лир. Это цены предложения.'],
    ['Какой район выбрать?', 'Исходите из образа жизни. Школа и работа в городе — Коньяалты или Муратпаша. Большой сад и тишина — Дёшемеалты. Отдых и сезонная аренда — Белек, Кемер, Каш–Калкан. Международное окружение и вид на море — Аланья. Частые перелёты — Лара, Кунду, Алтынташ.'],
    ['Какая самая частая ошибка?', 'Смотреть на цену, а не на документы. Вилла без разрешения на заселение (iskân), бассейн без разрешения или долевое тапу на общем участке создают проблемы с ипотекой, страховкой и перепродажей.'],
    ['Можно ли сдавать виллу посуточно?', 'Да, но с разрешением. По закону 7464 для туристической аренды нужно разрешение Министерства культуры и туризма; в комплексах с кондоминиумом — единогласное согласие собственников. За аренду без разрешения штраф.'],
    ['Какие расходы при покупке?', 'Пошлина за тапу — 4% от заявленной стоимости, обычно пополам между покупателем и продавцом. Плюс сбор 6 681 лира (2026), обязательная страховка DASK и при необходимости оценка и присяжный переводчик.'],
    ['Могут ли иностранцы купить виллу?', 'Да, кроме военных и охраняемых зон. Определённые суммы инвестиций дают право на ВНЖ или заявку на гражданство Турции; подробности — на странице Golden Visa.'],
  ],
};

// ctx: { REG, VILLAS, url, rtLink, RT, esc }
export function hubSection(lang, ctx) {
  const { REG, VILLAS, url, rtLink, RT, tools, gv } = ctx; const u = UI[lang];
  const rows = REG.map((r) => {
    const n = VILLAS.filter((v) => v.reg === r.k && !v.kiralik && !v.satildi).length;
    const link = rtLink(RT, 'sale', r.k, lang) || url(lang, 'regions', r.k);
    const m = MARKET[r.k]; const mm = m?.ref ? u.ref : m ? `<a href="${m.u}" target="_blank" rel="noopener nofollow">${u.mkt(m)}</a>` : u.nod;
    return `<tr><td><a href="${link}"><b>${r.n[lang]}</b></a></td><td>${n ? `<a href="${link}">${u.our(n)}</a>` : u.none}</td><td>${mm}</td><td>${WHO[lang][r.k] || ''}</td></tr>`;
  }).join('');
  const faq = HUB_FAQ[lang].map(([q, a]) => [q, a]);
  const link = (a) => a.replace(/hesaplama araçları sayfamızda|Our calculators/, (s) => `<a href="${tools}">${s}</a>`).replace(/Golden Visa (sayfamızda|page|— на странице Golden Visa)/, (s) => `<a href="${gv}">${s}</a>`);
  const html = `<section class="wrap sec hub" id="ilceler"><h2>${u.h}</h2>${u.p.map((x) => `<p>${x}</p>`).join('')}<div class="tscroll"><table class="htbl"><thead><tr>${u.cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div><p class="src"><small>${u.src}</small></p><h3>${u.whyFew}</h3><p>${u.whyFewP}</p></section>
<section class="wrap sec faq"><h2>${u.faqH}</h2>${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${link(a)}</p></details>`).join('')}</section>`;
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return { html, ld };
}

// İlanı olmayan bölgenin sayfasına piyasa satırı
export function regionMarket(lang, k) {
  const m = MARKET[k]; if (!m || m.ref) return '';
  const t = { tr: `Portallarda bu ilçede ${m.c} satılık villa ilanı var; fiyatlar ${m.min ? `${fmt(m.min)} – ` : ''}${fmt(m.max)} milyon TL arasında (Emlakjet, ${m.d}; ilan fiyatı). Portföyümüzde şu an yayında villa yoksa da yayında olmayan villalar ve iş ortaklarımızın portföyü için bize yazabilirsiniz.`, en: `Portals show ${m.c} villas for sale in this district, at ${m.min ? `${fmt(m.min, 'en')}–` : ''}${fmt(m.max, 'en')} million TL (Emlakjet, ${m.d}; asking prices). Even when we have no villa online here, ask us about off-market villas and our partner agents’ listings.`, ru: `На порталах в этом районе ${m.c} вилл на продажу, ${m.min ? `${fmt(m.min, 'ru')}–` : ''}${fmt(m.max, 'ru')} млн лир (Emlakjet, ${m.d}; цены предложения). Даже если у нас нет опубликованных вилл, спросите о закрытых продажах и объектах партнёров.` }[lang];
  return `<p class="lead rmkt">${t} <a href="${m.u}" target="_blank" rel="noopener nofollow">Emlakjet →</a></p>`;
}
