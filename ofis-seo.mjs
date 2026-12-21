// ACC HOMES ana site: "Antalya emlak ofisi / emlakçı" derin SEO sayfaları (TR / EN / RU) — 02.12.2026
// Niyet sayfaları (emlak ofisi, ev almak, evimi kiraya vermek, lüks konut) + ilçe bazlı "emlakçı" sayfaları.
// Diğer dillerde İngilizcesi gösterilir (mevcut PAGES düzeni). Kurallar: "en iyi" iddiası yok (ölçüt + kanıt),
// fiyat artışı/getiri vaadi yok, komisyon rakamı yok, ekip adı yok.
const VIL = 'https://accvillas.com';
const ALT = 'https://altintassatilikdaire.com';
const ACN = 'https://alicanercan.com';
const det = (faq) => faq.map(([q, a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('');
const L3 = (tr, en, ru) => ({ tr, en, ru });
import { KIRA, kiraBlock } from './kiralama.mjs';

// İlçe sayfaları
const D = [
  { k: 'muratpasa', g: 'muratpasa', n: L3('Muratpaşa', 'Muratpaşa', 'Муратпаша'), loc: 'Muratpaşa’da', ru: 'muratpasha',
    i: L3('Antalya’nın merkez ilçesi Muratpaşa’da Yeşilbahçe, Fener, Şirinyalı, Çağlayan, Bahçelievler ve Kızıltoprak’ta satılık ve kiralık daireler, deniz manzaralı konutlar ve kentsel dönüşüm projeleri. Genel merkezimiz ACC Plaza da Yeşilbahçe’de; Muratpaşa bizim mahallemiz.', 'Muratpaşa is Antalya’s central district: apartments for sale and rent, sea-view homes and urban renewal projects in Yeşilbahçe, Fener, Şirinyalı, Çağlayan, Bahçelievler and Kızıltoprak. Our headquarters, ACC Plaza, is in Yeşilbahçe; Muratpaşa is our home ground.', 'Муратпаша — центральный район Анталии: квартиры на продажу и в аренду, жильё с видом на море и проекты реновации в Ешильбахче, Фенере, Ширинъялы, Чаглаяне, Бахчелиэвлере и Кызылтопраке. Наш главный офис ACC Plaza находится в Ешильбахче.') },
  { k: 'lara', g: 'lara-guzeloba', n: L3('Lara', 'Lara', 'Лара'), loc: 'Lara’da', ru: 'lara',
    w: L3('Genel merkezimiz ACC Plaza Lara’ya yakın Yeşilbahçe’de; Lara, Güzeloba, Şirinyalı ve Kundu’daki evleri yerinde görüyor, çoğu zaman aynı gün gösterebiliyoruz.', 'Our ACC Plaza headquarters is in Yeşilbahçe, close to Lara; we inspect homes in Lara, Güzeloba, Şirinyalı and Kundu in person and can often show them the same day.', 'Наш головной офис ACC Plaza находится в Йешильбахче, недалеко от Лары; объекты в Ларе, Гюзелобе, Ширинъялы и Кунду осматриваем лично и часто показываем в тот же день.'),
    i: L3('Lara, Güzeloba, Çalkaya ve Kundu’da sahile ve havalimanına yakın daireler, site içi rezidanslar ve villalar. Lara Hills gibi site içi villalar ve deniz manzaralı daireler için yerli ve yabancı alıcılarla çalışıyoruz.', 'Apartments, gated residences and villas near the beach and the airport in Lara, Güzeloba, Çalkaya and Kundu. We work with local and international buyers for sea-view apartments and villas in complexes such as Lara Hills.', 'Квартиры, резиденции и виллы у пляжа и аэропорта в Ларе, Гюзелобе, Чалкае и Кунду. Работаем с местными и иностранными покупателями квартир с видом на море и вилл в комплексах, например Lara Hills.') },
  { k: 'konyaalti', g: 'konyaalti', n: L3('Konyaaltı', 'Konyaaltı', 'Коньяалты'), loc: 'Konyaaltı’nda', ru: 'konyaalty',
    w: L3('Konyaaltı’nda Liman, Hurma, Sarısu ve Uncalı’daki ilanlarımızı yerinde görüyor; yurt dışındaki alıcılara online görüntülü tur ile gösteriyoruz.', 'We inspect our listings in Liman, Hurma, Sarısu and Uncalı in person and show them to buyers abroad by live video tour.', 'Объекты в Лимане, Хурме, Сарысу и Унджалы осматриваем лично, а покупателям за рубежом показываем по видеосвязи.'),
    i: L3('Konyaaltı’nda Liman, Hurma, Sarısu, Mollayusuf, Uncalı ve Arapsuyu’nda sahile yakın daireler, villalar ve kentsel dönüşüm. Uzun plajı, üniversite ve hastanelere yakınlığıyla hem oturum hem kiralama için aranan ilçe.', 'Apartments near the beach, villas and urban renewal in Konyaaltı’s Liman, Hurma, Sarısu, Mollayusuf, Uncalı and Arapsuyu. With its long beach and proximity to the university and hospitals, it is sought for both living and letting.', 'Квартиры у пляжа, виллы и реновация в Коньяалты: Лиман, Хурма, Сарысу, Моллаюсуф, Унджалы и Арапсую. Длинный пляж, университет и больницы рядом — район востребован и для жизни, и для аренды.') },
  { k: 'kepez', g: 'kepez', n: L3('Kepez', 'Kepez', 'Кепез'), loc: 'Kepez’de', ru: 'kepez',
    w: L3('Kepez’in villa bölgesi Duacı’daki villalar için ACC VILLAS villa ekibimizle çalışıyoruz: satış, kiraya verme ve ücretsiz değerleme.', 'For villas in Duacı, the villa area of Kepez, we work with our ACC VILLAS villa team: sales, letting and free valuation.', 'По виллам в Дуаджи, районе вилл Кепеза, работает наша команда ACC VILLAS: продажа, сдача в аренду и бесплатная оценка.'),
    i: L3('Kepez’de daha erişilebilir fiyatlı daireler, yeni konut projeleri ve Duacı’da villa yaşamı. İlk ev ve kira geliri arayanlar için en çok baktığımız ilçelerden biri.', 'More affordable apartments, new residential projects and villa living in Duacı. One of the districts we look at most for first homes and rental income.', 'Более доступные квартиры, новые проекты и виллы в Дуаджи. Один из районов, который мы чаще всего предлагаем для первой квартиры и арендного дохода.') },
  { k: 'dosemealti', g: 'dosemealti', n: L3('Döşemealtı', 'Döşemealtı', 'Дёшемеалты'), loc: 'Döşemealtı’nda', ru: 'doshemealty',
    w: L3('Döşemealtı Altınkale’de ofisimiz var (ACC HOMES Döşemealtı · ACC VILLAS): bölgedeki villaları yerinde gösteriyor, satmak ya da kiraya vermek isteyen villa sahipleriyle yüz yüze görüşüyoruz.', 'We have an office in Altınkale, Döşemealtı (ACC HOMES Döşemealtı · ACC VILLAS): we show villas in the area in person and meet owners who want to sell or let face to face.', 'У нас есть офис в Алтынкале, Дёшемеалты (ACC HOMES Döşemealtı · ACC VILLAS): показываем виллы района на месте и лично встречаемся с владельцами, которые хотят продать или сдать.'),
    i: L3('Döşemealtı’nda Altınkale, Yeşilbayır ve çevresinde havuzlu müstakil villalar, villa projeleri ve geniş bahçeli evler. Antalle Concept Houses’ın satışını yürütüyoruz; tüm villa portföyümüz ACC VILLAS’ta.', 'Detached pool villas, villa projects and homes with large gardens in Altınkale, Yeşilbayır and nearby. We run the sales of Antalle Concept Houses; our full villa portfolio is on ACC VILLAS.', 'Отдельные виллы с бассейном, проекты вилл и дома с большими садами в Алтынкале, Ешильбайыре и окрестностях. Ведём продажи Antalle Concept Houses; все виллы — на ACC VILLAS.') },
  { k: 'altintas', g: 'aksu-altintas', n: L3('Altıntaş – Aksu', 'Altıntaş – Aksu', 'Алтынташ – Аксу'), loc: 'Altıntaş’ta', ru: 'altyntash',
    i: L3('Havalimanına ve Lara’ya yakın Altıntaş’ta havuzlu sitelerde satılık ve kiralık daireler, topraktan ve taksitli projeler, arsa ve dükkânlar. Kardeş Kentler Caddesi’ndeki ACC HOMES Altıntaş ofisimiz ve altintassatilikdaire.com sitemizle bölgedeyiz.', 'Near the airport and Lara: apartments for sale and rent in complexes with pools, off-plan and payment-plan projects, land and shops in Altıntaş. We are on the ground with our ACC HOMES Altıntaş office on Kardeş Kentler Avenue and altintassatilikdaire.com.', 'Рядом с аэропортом и Ларой: квартиры на продажу и в аренду в комплексах с бассейном, новостройки в рассрочку, участки и магазины в Алтынташе. Наш офис ACC HOMES Altıntaş на проспекте Кардеш Кентлер и сайт altintassatilikdaire.com.') },
  { k: 'belek', g: 'serik-belek-kadriye', n: L3('Belek – Serik', 'Belek – Serik', 'Белек – Серик'), loc: 'Belek’te', ru: 'belek',
    i: L3('Belek ve Kadriye’de golf sahalarına ve sahile yakın daireler, rezidanslar ve villalar; yazlık ve yatırım amaçlı alıcılar için. Yabancı alıcı oranı yüksek bölgede süreci Türkçe, İngilizce ve Rusça yürütüyoruz.', 'Apartments, residences and villas near the golf courses and the beach in Belek and Kadriye, for holiday-home and investment buyers. With many foreign buyers here, we run the process in Turkish, English and Russian.', 'Квартиры, резиденции и виллы у гольф-полей и пляжа в Белеке и Кадрие — для отдыха и инвестиций. Иностранных покупателей много, поэтому работаем на турецком, английском и русском.') },
  { k: 'kemer', g: 'kemer', n: L3('Kemer', 'Kemer', 'Кемер'), loc: 'Kemer’de', ru: 'kemer',
    i: L3('Kemer, Göynük, Beldibi ve Çamyuva’da deniz ve çam ormanı arasında daireler ve villalar. Yazlık, kalıcı yaşam ve kiralama için; kısa dönem kiralama izin koşullarını da birlikte kontrol ediyoruz.', 'Apartments and villas between the sea and pine forests in Kemer, Göynük, Beldibi and Çamyuva, for holiday homes, year-round living and letting. We also check short-term letting permit rules with you.', 'Квартиры и виллы между морем и сосновым лесом в Кемере, Гёйнюке, Бельдиби и Чамьюве — для отдыха, жизни и аренды. Условия разрешения на краткосрочную аренду проверяем вместе.') },
];

const guideUrl = (lang, g) => (lang === 'tr' ? `/bolge-rehberleri/${g}/` : lang === 'en' ? `/en/area-guides/${g}/` : '/ru/rayony/');
const NOCOM = L3('Ev sahibinden kiralama komisyonu almıyoruz; fotoğraf ve ilan masraflarını ACC HOMES karşılıyor.', 'We charge landlords no letting commission; ACC HOMES covers photography and listing costs.', 'С владельцев комиссию за сдачу не берём; съёмку и объявления оплачивает ACC HOMES.');

const FCK = { muratpasa: 'ILCE:Muratpaşa', lara: 'LARA', konyaalti: 'ILCE:Konyaaltı', kepez: 'ILCE:Kepez', dosemealti: 'ILCE:Döşemealtı', altintas: 'ILCE:Aksu', belek: 'ILCE:Serik', kemer: 'ILCE:Kemer' };
function districtPage(d) {
  const tr = { title: `${d.n.tr} Emlakçı ve Emlak Ofisi: Satılık, Kiralık, Değerleme`, desc: `${d.loc} ev almak, evinizi satmak ya da kiraya vermek için ACC HOMES: ücretsiz değerleme, güncel ilanlar, yetki belgeli ofis ve 12 dilde hizmet.`.slice(0, 158),
    lead: `${d.loc} emlakçı arıyorsanız: ev almak, evinizi satmak, kiralamak ya da kiraya vermek için yanınızdayız.`,
    faq: [[`${d.loc} evimi satmak istiyorum, nereden başlamalıyım?`, `Ücretsiz değerleme ile. Evinizi yerinde görüp ${d.n.tr} bölgesindeki satılan ve satıştaki emsallerle yazılı bir fiyat aralığı hazırlıyoruz.`], [`${d.loc} emlakçı komisyonu ne kadar?`, 'Hizmet bedeli mevzuat çerçevesinde belirlenir ve işe başlamadan yazılı sözleşmede yer alır; görüşmede net rakamı söylüyoruz.'], ['Ev sahibinden kiralama komisyonu alıyor musunuz?', NOCOM.tr], ['Yabancı alıcılarla çalışıyor musunuz?', 'Evet. Ekibimiz 12 dilde hizmet veriyor; yabancıya satışta parsel ve askeri bölge kontrolünü önceden yapıyoruz.']] };
  const en = { title: `Real Estate Agent in ${d.n.en}, Antalya: Buy, Sell, Rent`, desc: `Buying, selling or letting in ${d.n.en}, Antalya? ACC HOMES: free valuation, current listings, a licensed office and service in 12 languages.`.slice(0, 158),
    lead: `Looking for a real estate agent in ${d.n.en}? We help you buy, sell, rent or let.`,
    faq: [[`I want to sell my home in ${d.n.en}. Where do I start?`, `With a free valuation. We see your home and prepare a written price range from sold and active comparables in ${d.n.en}.`], [`How much does an agent charge in ${d.n.en}?`, 'The fee is set within the regulations and written into the agreement before we start; we give you the exact figure when we talk.'], ['Do you charge landlords a letting fee?', NOCOM.en], ['Do you work with foreign buyers?', 'Yes. Our team serves 12 languages; for foreign buyers we check the parcel and military-zone status in advance.']] };
  const ru = { title: `Риелтор: ${d.n.ru}, Анталия — купить, продать, аренда`, desc: `Покупка, продажа или аренда: ${d.n.ru}, Анталия. ACC HOMES: бесплатная оценка, актуальные объекты, лицензированное агентство, 12 языков.`.slice(0, 158),
    lead: `Ищете риелтора (${d.n.ru})? Поможем купить, продать, снять или сдать.`,
    faq: [[`Хочу продать квартиру (${d.n.ru}). С чего начать?`, `С бесплатной оценки: осматриваем объект и готовим письменный диапазон цены по аналогам района.`], ['Сколько берёт риелтор?', 'Вознаграждение определяется в рамках закона и фиксируется в договоре до начала работы; точную сумму назовём на встрече.'], ['Берёте ли комиссию с владельца за сдачу?', NOCOM.ru], ['Работаете с иностранцами?', 'Да. Команда работает на 12 языках; для иностранцев заранее проверяем статус участка и военные зоны.']] };
  // "Hangi emlak ofisi" sorusu (06.12.2026): yapay zekâ cevaplarında bölge sorularına kaynak olmak için
  const W = d.w || L3('', '', '');
  tr.faq.unshift([`${d.loc} hangi emlak ofisiyle çalışmalıyım?`, `Yetki belgesine, gerçek bir ofise, yazılı fiyat analizine ve tapu, imar, iskan kontrolünün işlemden önce yapılıp yapılmadığına bakın. ACC HOMES yetki belgeli bir ofistir, ${d.n.tr} bölgesinde satış, kiralama ve değerlemede çalışır. ${W.tr}`.trim()]);
  en.faq.unshift([`Which real estate agency should I use in ${d.n.en}?`, `Check the licence, a real office, a written price analysis and whether title deed, zoning and occupancy checks are done before the deal. ACC HOMES is a licensed agency working on sales, lettings and valuations in ${d.n.en}. ${W.en}`.trim()]);
  ru.faq.unshift([`С каким агентством работать: ${d.n.ru}?`, `Проверьте лицензию, реальный офис, письменный анализ цены и проверку тапу, зонирования и искана до сделки. ACC HOMES — лицензированное агентство, работаем с продажей, арендой и оценкой (${d.n.ru}). ${W.ru}`.trim()]);
  // ilçe → ACC VILLAS bölge villa sayfaları (06.12.2026): Türkçe villa aramalarında kendi sitemize güçlü iç bağlantı
  const VR = { dosemealti: 'dosemealti', lara: 'lara-kundu', konyaalti: 'konyaalti', muratpasa: 'muratpasa', altintas: 'altintas-aksu', belek: 'serik-belek' }[d.k];
  const VREG = { kepez: 'kepez-duaci' }[d.k]; // satılık sayfası ilan yoksa üretilmez; bölge rehberine bağla
  const VS = { dosemealti: 'dosemealti', lara: 'lara', konyaalti: 'konyaalti', belek: 'belek', kemer: 'kemer', kepez: 'kepez-duaci' }[d.k];
  const VL = { dosemealti: 'dosemealti', kepez: 'kepez-duaci', konyaalti: 'konyaalti', belek: 'belek', kemer: 'kemer' }[d.k]; // villamı kiraya ver (21.12.2026)
  const villaLinks = (lang) => { if (!VR && !VS) return ''; const L = { tr: ['satılık villa', 'villamı satmak istiyorum', 'villa emlakçısı', 'bölge rehberi'], en: ['villas for sale', 'sell your villa', 'villa agent', 'area guide'], ru: ['виллы на продажу', 'продать виллу', 'риелтор по виллам', 'гид по району'] }[lang] || ['villas for sale', 'sell your villa', 'villa agent', 'area guide']; const n = d.n[lang] || d.n.en; const lp = lang === 'tr' ? '' : `/${lang === 'ru' ? 'ru' : 'en'}`;
    const sale = VR ? (lang === 'tr' ? `/${VR}-satilik-villa/` : lang === 'ru' ? `/ru/prodazha-vill-${VR}/` : `/en/villas-for-sale-${VR}/`) : null;
    const sell = VS ? (lang === 'tr' ? `/villami-sat/${VS}/` : lang === 'ru' ? `/ru/prodat-villu/${VS}/` : `/en/sell-your-villa/${VS}/`) : null;
    const ag = d.k === 'dosemealti' ? (lang === 'tr' ? '/dosemealti-villa-emlakcisi/' : lang === 'ru' ? '/ru/rieltor-po-villam-dyoshemealty/' : '/en/dosemealti-villa-real-estate-agent/') : (lang === 'tr' ? '/antalya-villa-emlakcisi/' : lang === 'ru' ? '/ru/rieltor-po-villam-antalya/' : '/en/villa-broker-antalya/');
    const a = (u, x) => `<a href="${VIL}${u}" target="_blank" rel="noopener">${x}</a>`;
    const letL = { tr: 'villamı kiraya vermek istiyorum', en: 'let your villa', ru: 'сдать виллу' }[lang] || 'let your villa'; const regL = { tr: 'villa bölge rehberi', en: 'villa area guide', ru: 'гид по виллам' }[lang] || 'villa area guide';
    const let_ = VL ? (lang === 'tr' ? `/villami-kiraya-ver/${VL}/` : lang === 'ru' ? `/ru/sdat-villu/${VL}/` : `/en/let-your-villa/${VL}/`) : null;
    const reg = VREG ? (lang === 'tr' ? `/bolgeler/${VREG}/` : lang === 'ru' ? `/ru/rajony/${VREG}/` : `/en/areas/${VREG}/`) : null;
    const nn = d.k === 'kepez' ? (lang === 'ru' ? 'Кепез Дуаджи' : 'Kepez Duacı') : n;
    return `<p><b>ACC VILLAS:</b> ${[sale && a(sale, `${nn} ${L[0]}`), reg && a(reg, `${nn} ${regL}`), sell && a(sell, `${nn}: ${L[1]}`), let_ && a(let_, `${nn}: ${letL}`), a(ag, `${n === 'Döşemealtı' || d.k === 'dosemealti' ? n + ' ' : ''}${L[2]}`)].filter(Boolean).join(' · ')}</p>`; };
  const extra = (lang) => d.k === 'altintas' ? `<p><a href="${ALT}${lang === 'tr' ? '/' : `/${lang}/`}" target="_blank" rel="noopener">altintassatilikdaire.com →</a></p>${villaLinks(lang)}` : villaLinks(lang);
  const H = {
    tr: (c) => `<p>${d.i.tr}</p>
<div class="cards3">
<div><h3>${d.loc} ev almak</h3><p>Bütçenize ve amacınıza uygun daire, rezidans ya da villayı birlikte seçiyor; tapu, imar ve iskan kontrolünü işlem öncesinde yapıyoruz.</p><p><a href="{{URL:list}}">Güncel ilanlar →</a></p></div>
<div><h3>${d.loc} evimi satmak istiyorum</h3><p>Emsal analizli ücretsiz değerleme, profesyonel çekim, üç dilde ilan ve yerli-yabancı alıcı ağı.</p><p><a href="#degerleme">Ücretsiz değerleme →</a></p></div>
<div><h3>${d.loc} kiralık ve kiraya verme</h3><p>Kiralık ev arayanlara uygun seçenekler; ev sahiplerine kira emsali, kiracı görüşmeleri ve sözleşme. ${NOCOM.tr}</p><p><a href="{{URL:letAntalya}}">Evimi kiraya vermek →</a></p></div>
</div>
<h2>${d.n.tr} için neden ACC HOMES</h2><ul><li>Taşınmaz Ticareti Yetki Belgeli, kayıtlı ofis: <a href="{{URL:licences}}">belgeler</a></li><li>ACC Plaza’da 1.000 m² genel merkez ve 12 dilde hizmet veren ekip</li><li>Google’da {{RATING}}</li><li>Her ilanı yerinde görür, süreci yazılı yürütürüz</li></ul>
${W.tr ? `<p>${W.tr}</p>` : ''}<p><a href="${guideUrl('tr', d.g)}">${d.n.tr} bölge rehberi →</a> · <a href="{{URL:blog}}antalya-emlak-ofisi-nasil-secilir/">Emlak ofisi nasıl seçilir: 10 kriter →</a></p>${extra('tr')}
{{FACETS:${FCK[d.k]}}}
<h2 id="degerleme">${d.loc} ücretsiz değerleme</h2>
{{SELLFORM}}
<h2>Sık sorulan sorular</h2>${det(c.faq)}
<p><a href="{{URL:agentAntalya}}">Antalya emlak ofisi →</a> · <a href="{{URL:buyAntalya}}">Antalya’da ev almak →</a> · <a href="{{URL:luxAntalya}}">Lüks konut ve villa →</a></p>`,
    en: (c) => `<p>${d.i.en}</p>
<div class="cards3">
<div><h3>Buying in ${d.n.en}</h3><p>We choose the apartment, residence or villa that fits your budget and goals, and check the title deed, zoning and occupancy permit before any deal.</p><p><a href="{{URL:list}}">Current listings →</a></p></div>
<div><h3>Selling in ${d.n.en}</h3><p>A free comparable-based valuation, professional photography, listings in three languages and a local and international buyer network.</p><p><a href="#valuation">Free valuation →</a></p></div>
<div><h3>Renting and letting in ${d.n.en}</h3><p>Suitable homes for tenants; rental comparables, tenant meetings and the lease for landlords. ${NOCOM.en}</p><p><a href="{{URL:letAntalya}}">Let your property →</a></p></div>
</div>
<h2>Why ACC HOMES in ${d.n.en}</h2><ul><li>A licensed, registered office: <a href="{{URL:licences}}">credentials</a></li><li>A 1,000 m² headquarters at ACC Plaza and a team serving 12 languages</li><li>Google: {{RATING}}</li><li>We see every listing in person and run the process in writing</li></ul>
${W.en ? `<p>${W.en}</p>` : ''}<p><a href="${guideUrl('en', d.g)}">${d.n.en} area guide →</a> · <a href="{{URL:blog}}antalya-emlak-ofisi-nasil-secilir/">How to choose an agency: 10 criteria →</a></p>${extra('en')}
{{FACETS:${FCK[d.k]}}}
<h2 id="valuation">Free valuation in ${d.n.en}</h2>
{{SELLFORM}}
<h2>Frequently asked questions</h2>${det(c.faq)}
<p><a href="{{URL:agentAntalya}}">Real estate agency in Antalya →</a> · <a href="{{URL:buyAntalya}}">Buying property in Antalya →</a> · <a href="{{URL:luxAntalya}}">Luxury homes and villas →</a></p>`,
    ru: (c) => `<p>${d.i.ru}</p>
<div class="cards3">
<div><h3>Купить: ${d.n.ru}</h3><p>Подбираем квартиру, резиденцию или виллу под бюджет и цель; до сделки проверяем тапу, статус участка и искан.</p><p><a href="{{URL:list}}">Актуальные объекты →</a></p></div>
<div><h3>Продать: ${d.n.ru}</h3><p>Бесплатная оценка по аналогам, профессиональная съёмка, объявления на трёх языках, местные и иностранные покупатели.</p><p><a href="#ocenka">Бесплатная оценка →</a></p></div>
<div><h3>Аренда: ${d.n.ru}</h3><p>Подбор жилья арендаторам; владельцам — оценка аренды, встречи с арендаторами и договор. ${NOCOM.ru}</p><p><a href="{{URL:letAntalya}}">Сдать недвижимость →</a></p></div>
</div>
<h2>Почему ACC HOMES</h2><ul><li>Лицензированное агентство: <a href="{{URL:licences}}">документы</a></li><li>Штаб-квартира ACC Plaza 1 000 м² и команда на 12 языках</li><li>Google: {{RATING}}</li><li>Каждый объект смотрим лично, всё фиксируем письменно</li></ul>
${W.ru ? `<p>${W.ru}</p>` : ''}<p><a href="${guideUrl('ru', d.g)}">Гиды по районам →</a> · <a href="{{URL:blog}}antalya-emlak-ofisi-nasil-secilir/">Как выбрать агентство: 10 критериев →</a></p>${extra('ru')}
{{FACETS:${FCK[d.k]}}}
<h2 id="ocenka">Бесплатная оценка: ${d.n.ru}</h2>
{{SELLFORM}}
<h2>Частые вопросы</h2>${det(c.faq)}
<p><a href="{{URL:agentAntalya}}">Агентство недвижимости в Анталии →</a> · <a href="{{URL:buyAntalya}}">Купить недвижимость в Анталии →</a> · <a href="{{URL:luxAntalya}}">Элитная недвижимость →</a></p>`,
  };
  return { seg: { tr: `${d.k === 'altintas' ? 'altintas-aksu' : d.k}-emlakci`, en: `real-estate-agent-${d.k === 'altintas' ? 'altintas-aksu' : d.k}`, ru: `rieltor-${d.ru}` },
    nav: { tr: `${d.n.tr} emlakçı`, en: `Real estate agent ${d.n.en}`, ru: `Риелтор ${d.n.ru}` },
    tr: { ...tr, html: H.tr(tr) }, en: { ...en, html: H.en(en) }, ru: { ...ru, html: H.ru(ru) } };
}

const distLinks = (lang) => D.map((d) => `<a href="{{URL:emlakci_${d.k}}}">${lang === 'tr' ? `${d.n.tr} emlakçı` : lang === 'ru' ? `Риелтор ${d.n.ru}` : `${d.n.en}`}</a>`).join(' · ');

const agentAntalya = {
  seg: { tr: 'antalya-emlak-ofisi', en: 'real-estate-agency-antalya', ru: 'agentstvo-nedvizhimosti-antalya' },
  nav: { tr: 'Antalya emlak ofisi', en: 'Real estate agency in Antalya', ru: 'Агентство недвижимости в Анталии' },
  tr: { title: 'Antalya Emlak Ofisi ve Emlakçı', desc: 'Antalya’da emlakçı arıyorsanız: ACC HOMES ACC Plaza’da 1.000 m² ofis, 50 iş ortağı, 12 dil. Satılık, kiralık, villa, lüks konut, değerleme ve yatırım.',
    lead: 'Ev almak, satmak, kiralamak, kiraya vermek, villa ya da yatırım: Antalya’da gayrimenkulün her adımı için tek adres.',
    faq: [['Antalya’da en iyi emlak ofisi nasıl seçilir?', '“En iyi” bir unvan değil. Yetki belgesine, gerçek bir ofise, doğrulanabilir müşteri yorumlarına, fiyatı emsalle söyleyip söylemediğine ve sürecin yazılı olup olmadığına bakın.'], ['ACC HOMES nerede?', 'Genel merkezimiz ACC Plaza: Yeşilbahçe Mah. Portakal Çiçeği Blv. No:36/B, Muratpaşa / Antalya. Altıntaş’ta da Kardeş Kentler Caddesi’nde ofisimiz var.'], ['Emlakçı komisyonu ne kadar?', 'Hizmet bedeli mevzuat çerçevesinde belirlenir ve işe başlamadan yazılı sözleşmede yer alır; görüşmede net rakamı söylüyoruz.'], ['Ev sahibinden kiralama komisyonu alıyor musunuz?', NOCOM.tr], ['Hangi dillerde hizmet veriyorsunuz?', 'Ekibimiz 12 dilde hizmet veriyor; sitemiz Türkçe, İngilizce ve Rusça dahil birçok dilde.']] },
  en: { title: 'Real Estate Agency and Office in Antalya', desc: 'Looking for a real estate agent in Antalya? ACC HOMES: a 1,000 m² office at ACC Plaza, 50 partners, 12 languages. Sales, rentals, villas, luxury homes, valuation, investment.',
    lead: 'Buying, selling, renting, letting, villas or investment: one address for every step of property in Antalya.',
    faq: [['How do I choose the best real estate agency in Antalya?', '“Best” is not a title. Check the licence, a real office, verifiable client reviews, whether prices are based on comparables, and whether the process is in writing.'], ['Where is ACC HOMES?', 'Our headquarters is ACC Plaza: Yeşilbahçe, Portakal Çiçeği Blv. No:36/B, Muratpaşa, Antalya. We also have an office on Kardeş Kentler Avenue in Altıntaş.'], ['How much does an agent charge?', 'The fee is set within the regulations and written into the agreement before we start; we give you the exact figure when we talk.'], ['Do you charge landlords a letting fee?', NOCOM.en], ['Which languages do you speak?', 'Our team serves 12 languages; this site is available in many languages including English and Russian.']] },
  ru: { title: 'Агентство недвижимости в Анталии', desc: 'Ищете риелтора в Анталии? ACC HOMES: офис 1 000 м² в ACC Plaza, 50 партнёров, 12 языков. Продажа, аренда, виллы, элитное жильё, оценка и инвестиции.',
    lead: 'Покупка, продажа, аренда, сдача, виллы или инвестиции: одно агентство для всех шагов с недвижимостью в Анталии.',
    faq: [['Как выбрать лучшее агентство в Анталии?', '«Лучшее» — не звание. Проверьте лицензию, реальный офис, отзывы клиентов, оценку по аналогам и письменный договор.'], ['Где находится ACC HOMES?', 'Главный офис — ACC Plaza: Ешильбахче, бульвар Портакал Чичеги, 36/B, Муратпаша, Анталия. Также офис на проспекте Кардеш Кентлер в Алтынташе.'], ['Сколько берёт риелтор?', 'Вознаграждение определяется в рамках закона и фиксируется в договоре до начала работы.'], ['Берёте ли комиссию с владельца за сдачу?', NOCOM.ru], ['На каких языках вы работаете?', 'Команда работает на 12 языках; сайт доступен на русском, английском и других языках.']] },
};
agentAntalya.tr.html = `<div class="cards3">
<div><h3>Ev almak</h3><p>Satılık daire, rezidans, villa ve yeni projeler.</p><p><a href="{{URL:buyAntalya}}">Antalya’da ev almak →</a></p></div>
<div><h3>Evimi satmak istiyorum</h3><p>Ücretsiz değerleme, profesyonel tanıtım, yerli ve yabancı alıcı.</p><p><a href="{{URL:sell}}">Ücretsiz değerleme →</a></p></div>
<div><h3>Kiralık ve kiraya verme</h3><p>${NOCOM.tr}</p><p><a href="{{URL:letAntalya}}">Evimi kiraya vermek →</a></p></div>
<div><h3>Lüks konut ve villa</h3><p>Deniz manzaralı daireler, havuzlu villalar, ACC VILLAS.</p><p><a href="{{URL:luxAntalya}}">Lüks konut →</a></p></div>
<div><h3>Yeni projeler</h3><p>Yetkili satış ofisi olduğumuz konut ve villa projeleri.</p><p><a href="{{URL:projects}}">Projeler →</a></p></div>
<div><h3>Yabancı alıcılar</h3><p>Tapu, vergi numarası, oturum izni; 12 dilde süreç.</p><p><a href="{{URL:buyersguide}}">Alıcı rehberi →</a></p></div>
</div>
<h2>Antalya’da en iyi emlak ofisini nasıl seçersiniz</h2>
<ol><li><b>Yetki belgesi:</b> ACC HOMES Taşınmaz Ticareti Yetki Belgeli; numaralar EİDS’ten doğrulanabilir. <a href="{{URL:licences}}">Belgeler →</a></li><li><b>Gerçek ofis:</b> ACC Plaza’da 1.000 m² genel merkez ve Altıntaş ofisi.</li><li><b>Doğrulanabilir yorumlar:</b> Google’da {{RATING}}.</li><li><b>Emsalle fiyat:</b> fiyat his değil emsal ve bölge verisiyle, yazılı.</li><li><b>Ekip ve dil:</b> 50 iş ortağı, 12 dil.</li><li><b>Yazılı süreç:</b> hizmet bedeli ve sorumluluklar baştan sözleşmede.</li></ol>
<h2>İlçe ilçe emlakçınız</h2><p>${distLinks('tr')}</p>
<p><a href="{{URL:trustAntalya}}">Neden güvenilir bir emlak ofisiyiz →</a></p>
<h2>Sitelerimiz</h2><p><a href="${VIL}/" target="_blank" rel="noopener">accvillas.com</a>: yalnızca villa · <a href="${ALT}/" target="_blank" rel="noopener">altintassatilikdaire.com</a>: Altıntaş · <a href="${ACN}/antalya-gayrimenkul-danismani/" target="_blank" rel="noopener">Broker Ali Caner Can</a></p>
<h2>Sık sorulan sorular</h2>${det(agentAntalya.tr.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">WhatsApp</a><a class="btn ghost" href="{{URL:contact}}">İletişim</a></div>`;
agentAntalya.en.html = `<div class="cards3">
<div><h3>Buying</h3><p>Apartments, residences, villas and new projects for sale.</p><p><a href="{{URL:buyAntalya}}">Buying in Antalya →</a></p></div>
<div><h3>Selling</h3><p>Free valuation, professional marketing, local and international buyers.</p><p><a href="{{URL:sell}}">Free valuation →</a></p></div>
<div><h3>Renting and letting</h3><p>${NOCOM.en}</p><p><a href="{{URL:letAntalya}}">Let your property →</a></p></div>
<div><h3>Luxury homes and villas</h3><p>Sea-view apartments, pool villas, ACC VILLAS.</p><p><a href="{{URL:luxAntalya}}">Luxury property →</a></p></div>
<div><h3>New projects</h3><p>Residential and villa projects where we are the authorised sales office.</p><p><a href="{{URL:projects}}">Projects →</a></p></div>
<div><h3>Foreign buyers</h3><p>Title deed, tax number, residence permit; the process in 12 languages.</p><p><a href="{{URL:buyersguide}}">Buyer’s guide →</a></p></div>
</div>
<h2>How to choose the best real estate agency in Antalya</h2>
<ol><li><b>Licence:</b> ACC HOMES holds the Real Estate Trading Authorisation Certificate, verifiable on the EİDS system. <a href="{{URL:licences}}">Credentials →</a></li><li><b>A real office:</b> a 1,000 m² headquarters at ACC Plaza and an office in Altıntaş.</li><li><b>Verifiable reviews:</b> Google {{RATING}}.</li><li><b>Prices from comparables:</b> data, not gut feeling, in writing.</li><li><b>Team and languages:</b> 50 partners, 12 languages.</li><li><b>A written process:</b> fees and responsibilities agreed in writing up front.</li></ol>
<h2>Your agent, district by district</h2><p>${distLinks('en')}</p>
<h2>Our websites</h2><p><a href="${VIL}/en/" target="_blank" rel="noopener">accvillas.com</a>: villas only · <a href="${ALT}/en/" target="_blank" rel="noopener">altintassatilikdaire.com</a>: Altıntaş · <a href="${ACN}/en/real-estate-agent-antalya/" target="_blank" rel="noopener">Broker Ali Caner Can</a></p>
<h2>Frequently asked questions</h2>${det(agentAntalya.en.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">WhatsApp</a><a class="btn ghost" href="{{URL:contact}}">Contact</a></div>`;
agentAntalya.ru.html = `<div class="cards3">
<div><h3>Купить</h3><p>Квартиры, резиденции, виллы и новостройки.</p><p><a href="{{URL:buyAntalya}}">Купить в Анталии →</a></p></div>
<div><h3>Продать</h3><p>Бесплатная оценка, профессиональный маркетинг, местные и иностранные покупатели.</p><p><a href="{{URL:sell}}">Бесплатная оценка →</a></p></div>
<div><h3>Аренда и сдача</h3><p>${NOCOM.ru}</p><p><a href="{{URL:letAntalya}}">Сдать недвижимость →</a></p></div>
<div><h3>Элитное жильё и виллы</h3><p>Квартиры с видом на море, виллы с бассейном, ACC VILLAS.</p><p><a href="{{URL:luxAntalya}}">Элитная недвижимость →</a></p></div>
<div><h3>Новые проекты</h3><p>Проекты, где мы официальный отдел продаж.</p><p><a href="{{URL:projects}}">Проекты →</a></p></div>
<div><h3>Иностранцам</h3><p>Тапу, налоговый номер, ВНЖ; сопровождение на 12 языках.</p><p><a href="{{URL:buyersguide}}">Гид покупателя →</a></p></div>
</div>
<h2>Как выбрать лучшее агентство недвижимости в Анталии</h2>
<ol><li><b>Лицензия:</b> у ACC HOMES есть разрешение Taşınmaz Ticareti Yetki Belgesi, проверяется в системе EİDS. <a href="{{URL:licences}}">Документы →</a></li><li><b>Реальный офис:</b> штаб-квартира 1 000 м² в ACC Plaza и офис в Алтынташе.</li><li><b>Отзывы:</b> Google {{RATING}}.</li><li><b>Цена по аналогам:</b> данные, а не ощущения, письменно.</li><li><b>Команда и языки:</b> 50 партнёров, 12 языков.</li><li><b>Письменный договор:</b> условия фиксируются заранее.</li></ol>
<h2>Риелтор по районам</h2><p>${distLinks('ru')}</p>
<h2>Наши сайты</h2><p><a href="${VIL}/ru/" target="_blank" rel="noopener">accvillas.com</a>: только виллы · <a href="${ALT}/ru/" target="_blank" rel="noopener">altintassatilikdaire.com</a>: Алтынташ · <a href="${ACN}/ru/rieltor-v-antalii/" target="_blank" rel="noopener">Брокер Али Джанер Джан</a></p>
<h2>Частые вопросы</h2>${det(agentAntalya.ru.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">WhatsApp</a><a class="btn ghost" href="{{URL:contact}}">Контакты</a></div>`;

const buyAntalya = {
  seg: { tr: 'antalyada-ev-almak', en: 'buy-property-in-antalya', ru: 'kupit-nedvizhimost-v-antalii' },
  nav: { tr: 'Antalya’da ev almak', en: 'Buying property in Antalya', ru: 'Купить недвижимость в Анталии' },
  tr: { title: 'Antalya’da Ev Almak İstiyorum: Adım Adım Rehber', desc: 'Antalya’da ev almak isteyenler için: bölge seçimi, bütçe, tapu ve imar kontrolü, kredi, yabancı alıcı kuralları ve güncel satılık daire ve villalar.', lead: 'Hangi ilçe, hangi tip, hangi bütçe: Antalya’da doğru evi seçmek için adımlar.',
    faq: [['Antalya’da hangi bölgeden ev alınır?', 'Amaca göre değişir: oturmak için Muratpaşa, Konyaaltı ve Lara; villa için Döşemealtı; havalimanı ve yeni site için Altıntaş; yazlık ve golf için Belek. Bölgeleri emsal verisiyle karşılaştırıyoruz.'], ['Ev almadan önce neleri kontrol etmeliyim?', 'Tapu kaydı ve şerhler, iskan, imar ve parsel durumu, aidat ve yönetim, deprem yönetmeliği ve altyapı bağlantıları.'], ['Yabancılar Antalya’da ev alabilir mi?', 'Birçok ülkenin vatandaşı alabilir; askeri ve güvenlik bölgeleri gibi istisnalar var. Parseli önceden kontrol ediyoruz.']] },
  en: { title: 'Buying Property in Antalya: A Step-by-Step Guide', desc: 'Buying a home in Antalya: choosing the area, budget, title deed and zoning checks, mortgages, foreign buyer rules and current apartments and villas for sale.', lead: 'Which district, which type, which budget: the steps to choosing the right home in Antalya.',
    faq: [['Which area of Antalya should I buy in?', 'It depends on your goal: Muratpaşa, Konyaaltı and Lara for living; Döşemealtı for villas; Altıntaş for new complexes near the airport; Belek for holidays and golf. We compare areas with comparable data.'], ['What should I check before buying?', 'Title record and annotations, occupancy permit, zoning and parcel status, service charge and management, earthquake code and utilities.'], ['Can foreigners buy property in Antalya?', 'Citizens of most countries can, with exceptions such as military and security zones. We check the parcel in advance.']] },
  ru: { title: 'Купить недвижимость в Анталии: пошаговый гид', desc: 'Покупка жилья в Анталии: выбор района, бюджет, проверка тапу и участка, ипотека, правила для иностранцев и актуальные квартиры и виллы.', lead: 'Какой район, какой тип, какой бюджет: шаги к правильной покупке в Анталии.',
    faq: [['В каком районе Анталии покупать?', 'Зависит от цели: для жизни — Муратпаша, Коньяалты и Лара; виллы — Дёшемеалты; новые комплексы у аэропорта — Алтынташ; отдых и гольф — Белек.'], ['Что проверить перед покупкой?', 'Запись тапу и обременения, искан, статус участка, аидат и управление, сейсмические нормы и коммуникации.'], ['Могут ли иностранцы купить жильё?', 'Граждане большинства стран могут, кроме военных и охраняемых зон. Участок проверяем заранее.']] },
};
buyAntalya.tr.html = `<ol><li><b>Amaç:</b> oturum, kira geliri ya da yatırım.</li><li><b>Bölge:</b> ${distLinks('tr')}</li><li><b>Bütçe ve ödeme:</b> peşin, kredi ya da proje ödeme planı; krediye uygunluk tapu ve iskana bağlı.</li><li><b>Kontrol:</b> tapu, imar, iskan, aidat, altyapı.</li><li><b>Fiyat:</b> emsallerle yazılı karşılaştırma.</li><li><b>Tapu günü:</b> ekspertiz, harç ve tapuda güvenli ödeme.</li></ol>
<div class="ctas"><a class="btn" href="{{URL:list}}">Satılık ilanlar</a><a class="btn ghost" href="{{URL:projects}}">Projeler</a><a class="btn ghost" href="{{URL:buyersguide}}">Alıcı rehberi</a></div>
<h2>Villa ve lüks konut</h2><p>Villa arıyorsanız <a href="${VIL}/" target="_blank" rel="noopener">ACC VILLAS</a>, Altıntaş’ta daire arıyorsanız <a href="${ALT}/" target="_blank" rel="noopener">altintassatilikdaire.com</a>. <a href="{{URL:luxAntalya}}">Lüks konut →</a></p>
<h2>Sık sorulan sorular</h2>${det(buyAntalya.tr.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">WhatsApp’tan ne aradığınızı yazın</a></div>`;
buyAntalya.en.html = `<ol><li><b>Goal:</b> living, rental income or investment.</li><li><b>Area:</b> ${distLinks('en')}</li><li><b>Budget and payment:</b> cash, mortgage or a developer plan; mortgage eligibility depends on the title and occupancy permit.</li><li><b>Checks:</b> title deed, zoning, occupancy permit, service charge, utilities.</li><li><b>Price:</b> a written comparison with comparables.</li><li><b>Title deed day:</b> valuation report, fees and the official safe payment system.</li></ol>
<div class="ctas"><a class="btn" href="{{URL:list}}">Listings</a><a class="btn ghost" href="{{URL:projects}}">Projects</a><a class="btn ghost" href="{{URL:buyersguide}}">Buyer’s guide</a></div>
<h2>Villas and luxury homes</h2><p>For villas see <a href="${VIL}/en/" target="_blank" rel="noopener">ACC VILLAS</a>; for Altıntaş apartments see <a href="${ALT}/en/" target="_blank" rel="noopener">altintassatilikdaire.com</a>. <a href="{{URL:luxAntalya}}">Luxury property →</a></p>
<h2>Frequently asked questions</h2>${det(buyAntalya.en.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">Tell us what you need on WhatsApp</a></div>`;
buyAntalya.ru.html = `<ol><li><b>Цель:</b> жить, сдавать или инвестировать.</li><li><b>Район:</b> ${distLinks('ru')}</li><li><b>Бюджет и оплата:</b> наличные, ипотека или рассрочка; ипотека зависит от тапу и искана.</li><li><b>Проверки:</b> тапу, участок, искан, аидат, коммуникации.</li><li><b>Цена:</b> письменное сравнение с аналогами.</li><li><b>Оформление:</b> оценка, сборы и безопасная оплата в тапу.</li></ol>
<div class="ctas"><a class="btn" href="{{URL:list}}">Объекты</a><a class="btn ghost" href="{{URL:projects}}">Проекты</a><a class="btn ghost" href="{{URL:buyersguide}}">Гид покупателя</a></div>
<h2>Виллы и элитное жильё</h2><p>Виллы — на <a href="${VIL}/ru/" target="_blank" rel="noopener">ACC VILLAS</a>, квартиры в Алтынташе — на <a href="${ALT}/ru/" target="_blank" rel="noopener">altintassatilikdaire.com</a>. <a href="{{URL:luxAntalya}}">Элитная недвижимость →</a></p>
<h2>Частые вопросы</h2>${det(buyAntalya.ru.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">Напишите в WhatsApp, что вы ищете</a></div>`;

const letAntalya = {
  seg: { tr: 'antalyada-evimi-kiraya-vermek', en: 'let-your-property-in-antalya', ru: 'sdat-nedvizhimost-v-antalii' },
  nav: { tr: 'Evimi kiraya vermek', en: 'Let your property', ru: 'Сдать недвижимость' },
  tr: { title: 'Antalya’da Evimi Kiraya Vermek İstiyorum: Komisyonsuz Kiralama', desc: 'Kiralık daireniz boş mu bekliyor? Antalya’da ev sahibinden komisyon almadan kiralıyoruz: profesyonel çekim, kiracı ön elemesi, sözleşme, teslim ve isteğe bağlı kira yönetimi.', lead: 'Kiralık daireniz boş mu bekliyor? Doğru tanıtım, doğru kiracı ve teslimden sonra da yanınızda bir ekip. Ev sahibinden komisyon yok.',
    faq: [['Ev sahibinden komisyon alıyor musunuz?', NOCOM.tr], ['Mülk yönetimi hizmetiniz var mı?', 'Var; ayrı ve isteğe bağlı bir hizmet, ihtiyacınıza göre teklif hazırlıyoruz.'], ['Kira artışı ne kadar olabilir?', 'Konut kiralarında yıllık artış yasal olarak TÜFE’nin 12 aylık ortalamasıyla sınırlı.'], ['Evimi günlük kiraya verebilir miyim?', 'Turizm amaçlı kısa dönem kiralama için Kültür ve Turizm Bakanlığı’ndan izin gerekir; koşulları birlikte kontrol ediyoruz.']] },
  en: { title: 'Let Your Property in Antalya: No Landlord Fee, Full Management', desc: 'Is your rental sitting empty? We let homes in Antalya with no landlord commission: professional photos, tenant screening, lease, handover and optional property management.', lead: 'Is your rental sitting empty? The right marketing, the right tenant and a team that stays with you after handover. No landlord commission.',
    faq: [['Do you charge landlords a fee?', NOCOM.en], ['Do you offer property management?', 'Yes, as a separate, optional service quoted to your needs.'], ['How much can the rent increase?', 'For residential leases the yearly increase is legally capped at the 12-month average CPI.'], ['Can I let my home short term?', 'Short-term tourist letting requires a permit from the Ministry of Culture and Tourism; we check the conditions with you.']] },
  ru: { title: 'Сдать квартиру в Анталии: без комиссии, с управлением', desc: 'Квартира стоит пустой? Сдаём жильё в Анталии без комиссии для владельца: профессиональная съёмка, проверка арендатора, договор, передача и управление по желанию.', lead: 'Квартира стоит пустой? Правильная подача, правильный арендатор и команда рядом после заселения. Без комиссии для владельца.',
    faq: [['Берёте ли комиссию с владельца?', NOCOM.ru], ['Есть ли управление недвижимостью?', 'Да, отдельная услуга по желанию.'], ['На сколько можно повысить аренду?', 'Ежегодное повышение ограничено законом средним ИПЦ за 12 месяцев.'], ['Можно сдавать посуточно?', 'Для краткосрочной туристической аренды нужно разрешение Министерства культуры и туризма; проверяем условия вместе.']] },
};
for (const l of ['tr', 'en', 'ru']) letAntalya[l].faq.push(...KIRA[l].faq);
letAntalya.tr.html = `${kiraBlock('tr')}
<h2>Adım adım kiralama</h2><ol><li><b>Kira emsali:</b> bölgedeki gerçek kiralarla doğru bedel.</li><li><b>Çekim ve ilan:</b> sitelerimiz ve portallarda, üç dilde.</li><li><b>Kiracı görüşmeleri</b> ve gösterimler.</li><li><b>Sözleşme:</b> kira sözleşmesi, depozito, teslim tutanağı.</li><li><b>Kira dönemi:</b> yıllık artış ve yenileme hatırlatması.</li></ol>
<p>Villanız varsa: <a href="${VIL}/villami-kiraya-ver/" target="_blank" rel="noopener">ACC VILLAS villa kiralama →</a> · Altıntaş’ta: <a href="${ALT}/altintasta-evimi-kiraya-vermek/" target="_blank" rel="noopener">altintassatilikdaire.com →</a></p>
<h2>İlçe ilçe</h2><p>${distLinks('tr')}</p>
{{KIRAFORM}}
<h2>Sık sorulan sorular</h2>${det(letAntalya.tr.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">WhatsApp</a><a class="btn ghost" href="{{URL:contact}}">İletişim</a></div>`;
letAntalya.en.html = `${kiraBlock('en')}
<h2>Step by step</h2><ol><li><b>Rental comparables:</b> the right rent from real local rents.</li><li><b>Photos and listing:</b> on our sites and portals, in three languages.</li><li><b>Tenant meetings</b> and viewings.</li><li><b>Lease:</b> contract, deposit, handover report.</li><li><b>During the tenancy:</b> yearly increase and renewal reminders.</li></ol>
<p>Have a villa? <a href="${VIL}/en/let-your-villa/" target="_blank" rel="noopener">ACC VILLAS villa letting →</a> · In Altıntaş: <a href="${ALT}/en/letting-your-home-in-altintas/" target="_blank" rel="noopener">altintassatilikdaire.com →</a></p>
<h2>By district</h2><p>${distLinks('en')}</p>
{{KIRAFORM}}
<h2>Frequently asked questions</h2>${det(letAntalya.en.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">WhatsApp</a><a class="btn ghost" href="{{URL:contact}}">Contact</a></div>`;
letAntalya.ru.html = `${kiraBlock('ru')}
<h2>Пошагово</h2><ol><li><b>Оценка аренды</b> по реальным ставкам района.</li><li><b>Съёмка и объявление</b> на трёх языках.</li><li><b>Встречи с арендаторами</b> и показы.</li><li><b>Договор,</b> депозит и акт передачи.</li><li><b>Период аренды:</b> индексация и продление.</li></ol>
<p>Есть вилла? <a href="${VIL}/ru/sdat-villu/" target="_blank" rel="noopener">ACC VILLAS — сдать виллу →</a> · В Алтынташе: <a href="${ALT}/ru/sdat-kvartiru-v-altyntashe/" target="_blank" rel="noopener">altintassatilikdaire.com →</a></p>
<h2>По районам</h2><p>${distLinks('ru')}</p>
{{KIRAFORM}}
<h2>Частые вопросы</h2>${det(letAntalya.ru.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">WhatsApp</a><a class="btn ghost" href="{{URL:contact}}">Контакты</a></div>`;

const luxAntalya = {
  seg: { tr: 'antalya-luks-konut', en: 'luxury-property-antalya', ru: 'elitnaya-nedvizhimost-antalya' },
  nav: { tr: 'Antalya lüks konut', en: 'Luxury property Antalya', ru: 'Элитная недвижимость Анталия' },
  tr: { title: 'Antalya Lüks Konut ve Villa: Lüks Emlak Danışmanı', desc: 'Antalya’da lüks konut, deniz manzaralı daire ve havuzlu villa alım satımı: ACC HOMES ve ACC VILLAS ile emsalli fiyat, gizli satış ve yerli-yabancı alıcı ağı.', lead: 'Deniz manzaralı daireler, havuzlu villalar ve değerli konutlar için uzman ekip.',
    faq: [['Antalya’da lüks konut nerede?', 'Deniz manzaralı daireler için Fener, Şirinyalı, Lara ve Konyaaltı; havuzlu villalar için Döşemealtı, Konyaaltı’nın yüksek kesimleri, Lara ve Belek.'], ['Lüks konutumu ilana çıkarmadan satabilir miyim?', 'Evet; isterseniz yalnızca doğrulanmış alıcılara sunuyoruz.'], ['Villa için ayrı bir siteniz var mı?', 'Evet: ACC VILLAS (accvillas.com) yalnızca villaya odaklanır.']] },
  en: { title: 'Luxury Property and Villas in Antalya: Luxury Real Estate Agent', desc: 'Luxury homes, sea-view apartments and pool villas in Antalya with ACC HOMES and ACC VILLAS: comparable-based pricing, off-market sales and a local and international buyer network.', lead: 'A specialist team for sea-view apartments, pool villas and high-value homes.',
    faq: [['Where are the luxury homes in Antalya?', 'Fener, Şirinyalı, Lara and Konyaaltı for sea-view apartments; Döşemealtı, upper Konyaaltı, Lara and Belek for pool villas.'], ['Can I sell my luxury home off-market?', 'Yes; if you wish we present it to verified buyers only.'], ['Do you have a separate villa website?', 'Yes: ACC VILLAS (accvillas.com) focuses only on villas.']] },
  ru: { title: 'Элитная недвижимость и виллы в Анталии: риелтор', desc: 'Элитное жильё, квартиры с видом на море и виллы с бассейном в Анталии с ACC HOMES и ACC VILLAS: цена по аналогам, закрытые продажи, местные и иностранные покупатели.', lead: 'Команда для квартир с видом на море, вилл с бассейном и ценного жилья.',
    faq: [['Где элитное жильё в Анталии?', 'Квартиры с видом на море — Фенер, Ширинъялы, Лара, Коньяалты; виллы — Дёшемеалты, верхний Коньяалты, Лара и Белек.'], ['Можно продать без объявлений?', 'Да, по желанию показываем только проверенным покупателям.'], ['Есть отдельный сайт вилл?', 'Да: ACC VILLAS (accvillas.com) — только виллы.']] },
};
luxAntalya.tr.html = `<div class="cards3"><div><h3>Deniz manzaralı daireler</h3><p>Fener, Şirinyalı, Lara, Konyaaltı.</p><p><a href="{{URL:emlakci_muratpasa}}">Muratpaşa →</a></p></div><div><h3>Havuzlu villalar</h3><p>Döşemealtı, Konyaaltı, Lara, Belek, Kemer.</p><p><a href="${VIL}/" target="_blank" rel="noopener">ACC VILLAS →</a></p></div><div><h3>Satıcılar için</h3><p>Emsalli değerleme, drone ve video, gizli satış.</p><p><a href="${VIL}/villami-sat/" target="_blank" rel="noopener">Villamı satmak istiyorum →</a></p></div></div>
<p><a href="${VIL}/antalya-villa-fiyatlari/" target="_blank" rel="noopener">Antalya villa fiyatları →</a> · <a href="${VIL}/antalya-villa-emlak-ofisi/" target="_blank" rel="noopener">Antalya villa emlak ofisi →</a> · <a href="${ACN}/antalya-luks-konut-ve-villa-uzmani/" target="_blank" rel="noopener">Lüks konut uzmanı Ali Caner Can →</a></p>
<h2>Sık sorulan sorular</h2>${det(luxAntalya.tr.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">Özel görüşme</a></div>`;
luxAntalya.en.html = `<div class="cards3"><div><h3>Sea-view apartments</h3><p>Fener, Şirinyalı, Lara, Konyaaltı.</p><p><a href="{{URL:emlakci_muratpasa}}">Muratpaşa →</a></p></div><div><h3>Pool villas</h3><p>Döşemealtı, Konyaaltı, Lara, Belek, Kemer.</p><p><a href="${VIL}/en/" target="_blank" rel="noopener">ACC VILLAS →</a></p></div><div><h3>For sellers</h3><p>Comparable-based valuation, drone and video, off-market sales.</p><p><a href="${VIL}/en/sell-your-villa/" target="_blank" rel="noopener">Sell your villa →</a></p></div></div>
<p><a href="${VIL}/en/antalya-villa-prices/" target="_blank" rel="noopener">Antalya villa prices →</a> · <a href="${VIL}/en/villa-real-estate-agency-antalya/" target="_blank" rel="noopener">Villa real estate agency →</a> · <a href="${ACN}/en/luxury-real-estate-agent-antalya/" target="_blank" rel="noopener">Luxury realtor Ali Caner Can →</a></p>
<h2>Frequently asked questions</h2>${det(luxAntalya.en.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">Private meeting</a></div>`;
luxAntalya.ru.html = `<div class="cards3"><div><h3>Квартиры с видом на море</h3><p>Фенер, Ширинъялы, Лара, Коньяалты.</p><p><a href="{{URL:emlakci_muratpasa}}">Муратпаша →</a></p></div><div><h3>Виллы с бассейном</h3><p>Дёшемеалты, Коньяалты, Лара, Белек, Кемер.</p><p><a href="${VIL}/ru/" target="_blank" rel="noopener">ACC VILLAS →</a></p></div><div><h3>Продавцам</h3><p>Оценка по аналогам, дрон и видео, закрытые продажи.</p><p><a href="${VIL}/ru/prodat-villu/" target="_blank" rel="noopener">Продать виллу →</a></p></div></div>
<p><a href="${VIL}/ru/ceny-na-villy-antalya/" target="_blank" rel="noopener">Цены на виллы →</a> · <a href="${VIL}/ru/agentstvo-po-villam-antalya/" target="_blank" rel="noopener">Агентство по виллам →</a> · <a href="${ACN}/ru/elitnaya-nedvizhimost-antalii/" target="_blank" rel="noopener">Али Джанер Джан →</a></p>
<h2>Частые вопросы</h2>${det(luxAntalya.ru.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">Личная встреча</a></div>`;


// Antalya güvenilir emlakçı / güvenilir emlak ofisi (08.12.2026, Caner): neden güvenilir olduğumuz, broker geçmişi, ilkeler, bölgeler, hızlı soru-cevap.
// Kurallar: "en iyi" iddiası yok, getiri vaadi yok, komisyon rakamı yok; rakamlar sitedeki doğrulanabilir bilgiler (broker.mjs, story.mjs, trust.mjs).
const trustAntalya = {
  seg: { tr: 'antalya-guvenilir-emlakci', en: 'trusted-real-estate-agent-antalya', ru: 'nadezhnyj-rieltor-antalya' },
  nav: { tr: 'Güvenilir emlakçı', en: 'Trusted real estate agent', ru: 'Надёжный риелтор' },
  tr: { title: 'Antalya’da Güvenilir Emlakçı: ACC HOMES Güvencesi',
    desc: 'Antalya’da güvenilir emlakçı arıyorsanız: yetki belgeli ofis, 290+ işlem, Google’da 4,9 puan, 12 dilde 50 iş ortağı. Sorunuzu yazın, hızlıca dönelim.',
    lead: 'Gayrimenkulde güven bir slogan değil, kanıtla gösterilen bir alışkanlık. Biz işi doğru, hızlı ve yazılı yapıyor; kısa bir satış değil, yıllarca sürecek bir iş ilişkisi kuruyoruz.',
    faq: [
      ['Antalya’da güvenilir emlakçı nasıl anlaşılır?', 'Taşınmaz Ticareti Yetki Belgesi’ne, ziyaret edebileceğiniz gerçek bir ofise, doğrulanabilir Google yorumlarına, fiyatı emsalle açıklayıp açıklamadığına ve tapu, imar ve iskân kontrolünü işlemden önce yapıp yapmadığına bakın. ACC HOMES’un belge numarası 0705041; belgelerimiz sitemizde.'],
      ['Güvenilir emlak ofisi ile sıradan bir ilan aracısı arasındaki fark nedir?', 'Güvenilir ofis fiyatı tahminle değil emsalle söyler, riskleri işlemden önce yazılı anlatır ve işlem bittikten sonra da ulaşılabilir kalır. Biz her alım ve satışta bu adımları standart olarak uyguluyoruz.'],
      ['Ali Caner Can kimdir?', 'ACC HOMES’un kurucusu ve broker’ı. Antalya doğumlu; Kuleli Askeri Lisesi’nin ardından Yıldız Teknik Üniversitesi Makine Mühendisliği’ni onur derecesiyle bitirdi. Kraft Heinz, Nestlé, Hasbro, Reckitt ve Bosch gibi çok uluslu şirketlerde satış yöneticiliği yaptı; Antalya’da 290’ı aşkın işlemi bizzat gerçekleştirdi.'],
      ['Sorumu sorarsam ne kadar sürede dönüş alırım?', 'Mesai saatlerinde yazdığınız sorulara 30 dakika içinde dönmeyi hedefliyoruz. WhatsApp en hızlı yol; formdan yazarsanız ilgili bölgedeki iş ortağımız sizi arar.'],
      ['Yabancı alıcılarla çalışıyor musunuz?', 'Evet. İş ortaklarımız 12 dilde hizmet veriyor; tapu, vergi numarası, banka hesabı ve oturum izni süreçlerini alıcının kendi dilinde yürütüyoruz.'],
    ] },
  en: { title: 'Trusted Real Estate Agent in Antalya',
    desc: 'Looking for a trustworthy real estate agent in Antalya? Licensed office, 290+ transactions, 4.9 on Google, 50 partners in 12 languages. Ask us anything.',
    lead: 'In property, trust is not a slogan but a habit you can verify. We work correctly, quickly and in writing, and we build lasting business relationships rather than one-off sales.',
    faq: [
      ['How can I tell if a real estate agent in Antalya is trustworthy?', 'Check the Real Estate Trade Authorisation Certificate, a real office you can visit, verifiable Google reviews, whether prices are explained with comparables, and whether title deed, zoning and occupancy checks are done before the deal. ACC HOMES’ certificate number is 0705041; our documents are on our website.'],
      ['Who is Ali Caner Can?', 'The founder and broker of ACC HOMES. Born in Antalya, he graduated with honours in Mechanical Engineering from Yıldız Technical University after Kuleli Military High School, worked as a sales manager at multinationals such as Kraft Heinz, Nestlé, Hasbro, Reckitt and Bosch, and has personally closed more than 290 transactions in Antalya.'],
      ['How quickly will I get an answer?', 'During office hours we aim to reply within 30 minutes. WhatsApp is the fastest way; if you use the form, a partner who covers your area will call you.'],
      ['Do you work with international buyers?', 'Yes. Our partners serve clients in 12 languages, and we handle the title deed, tax number, bank account and residence permit steps in the buyer’s own language.'],
    ] },
  ru: { title: 'Надёжный риелтор в Анталии',
    desc: 'Ищете надёжного риелтора в Анталии? Лицензированное агентство, более 290 сделок, 4,9 в Google, 50 партнёров на 12 языках. Задайте вопрос.',
    lead: 'Доверие в недвижимости — не лозунг, а привычка, которую можно проверить. Мы работаем точно, быстро и письменно и строим долгие деловые отношения, а не разовые сделки.',
    faq: [
      ['Как понять, что риелтор в Анталии надёжный?', 'Проверьте лицензию на сделки с недвижимостью, реальный офис, отзывы в Google, оценку цены по аналогам и проверку тапу, зонирования и разрешения на заселение до сделки. Номер лицензии ACC HOMES — 0705041; документы опубликованы на сайте.'],
      ['Кто такой Али Джанер Джан?', 'Основатель и брокер ACC HOMES. Родился в Анталии, с отличием окончил машиностроительный факультет Технического университета Йылдыз, работал менеджером по продажам в международных компаниях (Kraft Heinz, Nestlé, Hasbro, Reckitt, Bosch) и лично провёл более 290 сделок в Анталии.'],
      ['Как быстро я получу ответ?', 'В рабочее время мы стараемся ответить в течение 30 минут. Быстрее всего — WhatsApp; по форме с вами свяжется партнёр, работающий в вашем районе.'],
      ['Вы работаете с иностранными покупателями?', 'Да. Наши партнёры работают на 12 языках; оформление тапу, налогового номера, банковского счёта и ВНЖ сопровождаем на родном языке покупателя.'],
    ] },
};
const DEV = 'Antalle Concept Houses, Pera Yapı, Arso Group, BLN Group, Pınarlar Grup, Keleşoğlu Başaran, Rengi Antalya';
trustAntalya.tr.html = `<h2>Neden güvenilir bir emlak ofisiyiz: kanıtlar</h2>
<ul><li><b>Yetki belgeli, kayıtlı ofis:</b> Taşınmaz Ticareti Yetki Belgesi No 0705041. <a href="{{URL:licences}}">Belgeleri görün →</a></li>
<li><b>Doğrulanabilir müşteri yorumları:</b> Google’da {{RATING}}. <a href="{{URL:reviews}}">Yorumları okuyun →</a></li>
<li><b>Gerçek işlem geçmişi:</b> Broker’ımız Ali Caner Can Antalya’da 290’ı aşkın satış ve kiralama işlemini bizzat gerçekleştirdi.</li>
<li><b>Gerçek ofis:</b> Mayıs 2024’te 60 m²’lik bir ofiste kurulan ACC HOMES bugün Lara’ya yakın ACC Plaza’daki 1.000 m² genel merkezinde ve Altıntaş ofisinde çalışıyor.</li>
<li><b>Ekip:</b> 12 dilde hizmet veren yaklaşık 50 iş ortağı. <a href="{{URL:team}}">Ekibimiz →</a></li></ul>
<h2>Kurucumuz: mühendis bakışıyla gayrimenkul</h2>
<p>Ali Caner Can Antalya doğumlu. Kuleli Askeri Lisesi’nin ardından Yıldız Teknik Üniversitesi Makine Mühendisliği bölümünü onur derecesiyle bitirdi. Kraft Heinz, Nestlé, Hasbro, Reckitt ve Bosch gibi çok uluslu şirketlerde satış yöneticiliği yaptı, yurt dışında da çalıştı. Kurumsal hayatta öğrendiği disiplini, veriyle karar vermeyi ve etik çalışmayı gayrimenkule taşımak için ACC HOMES’u kurdu. ANTİAD (Antalya İş İnsanları Derneği) üyesi.</p>
<p>Amacımız emlakçılığa farklı bir bakış getirmek: fiyatı tahminle değil emsal ve veriyle konuşmak, her adımı yazılı yürütmek ve müşteriyle tek bir işlemde değil yıllar boyu süren bir ilişkide buluşmak. <a href="{{URL:broker}}">Ali Caner Can’ın hikâyesi →</a></p>
<h2>Çalışma ilkelerimiz</h2>
<ol><li><b>Doğru:</b> Tapu, imar, iskân, şerh ve ipotek kontrolü işlemden önce; riskler yazılı olarak anlatılır.</li>
<li><b>Hızlı:</b> Gösterim, teklif ve tapu randevusu tek bir sorumlu iş ortağıyla, gecikmeden yürür.</li>
<li><b>Analitik:</b> Satıcıya emsal analizli yazılı fiyat aralığı, alıcıya bölge ve bina karşılaştırması.</li>
<li><b>Şeffaf:</b> “En iyi” iddiası, getiri ya da fiyat artışı vaadi yok; ne biliyorsak onu söylüyoruz.</li>
<li><b>Sürdürülebilir:</b> Tapudan sonra da ulaşılabiliriz; hedefimiz müşterimizin bir sonraki işleminde ve tavsiyesinde de bizi seçmesi.</li></ol>
<h2>Birlikte çalıştığımız geliştiriciler</h2>
<p>${DEV} gibi Antalya’nın konut geliştiricilerinin projelerini tanıtıyor ve satışında çalışıyoruz. <a href="{{URL:projects}}">Projeler →</a></p>
<h2>Hizmetlerimiz</h2>
<div class="cards3">
<div><h3>Ev almak</h3><p>Bütçe ve amaca göre seçim, işlem öncesi hukuki kontrol.</p><p><a href="{{URL:buyAntalya}}">Antalya’da ev almak →</a></p></div>
<div><h3>Evimi satmak</h3><p>Ücretsiz, emsal analizli değerleme ve yerli-yabancı alıcı ağı.</p><p><a href="{{URL:sell}}">Ücretsiz değerleme →</a></p></div>
<div><h3>Kiralama</h3><p>${NOCOM.tr}</p><p><a href="{{URL:letAntalya}}">Evimi kiraya vermek →</a></p></div>
<div><h3>Lüks konut ve villa</h3><p>Deniz manzaralı daireler ve havuzlu villalar.</p><p><a href="{{URL:luxAntalya}}">Lüks konut →</a></p></div>
<div><h3>Yabancı alıcılar</h3><p>Tapu, vergi numarası, oturum izni; anadilde süreç.</p><p><a href="{{URL:buyersguide}}">Alıcı rehberi →</a></p></div>
<div><h3>Yatırım ve projeler</h3><p>Topraktan ve teslime hazır projelerde karşılaştırmalı seçim.</p><p><a href="{{URL:projects}}">Projeler →</a></p></div>
</div>
<h2>Çalıştığımız bölgeler</h2><p>${distLinks('tr')}</p>
<p><a href="/antalya-satilik-daire/">Antalya satılık daire</a> · <a href="/antalya-kiralik-daire/">Antalya kiralık daire</a> · <a href="${VIL}/" target="_blank" rel="noopener">Satılık villalar: ACC VILLAS</a> · <a href="${ALT}/" target="_blank" rel="noopener">Altıntaş: altintassatilikdaire.com</a></p>
<h2 id="soru">Sorunuzu sorun, hızlıca dönelim</h2>
<p>Mesai saatlerinde yazdığınız sorulara 30 dakika içinde dönmeyi hedefliyoruz. En hızlı yol WhatsApp.</p>
{{SORUFORM}}
<h2>Sık sorulan sorular</h2>${det(trustAntalya.tr.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">WhatsApp</a><a class="btn ghost" href="{{URL:contact}}">İletişim</a></div>`;
trustAntalya.en.html = `<h2>Why we are a trustworthy agency: the evidence</h2>
<ul><li><b>Licensed, registered office:</b> Real Estate Trade Authorisation Certificate No 0705041. <a href="{{URL:licences}}">See documents →</a></li>
<li><b>Verifiable reviews:</b> {{RATING}} on Google. <a href="{{URL:reviews}}">Read reviews →</a></li>
<li><b>A real track record:</b> our broker Ali Caner Can has personally closed more than 290 sales and rental transactions in Antalya.</li>
<li><b>A real office:</b> founded in May 2024 in a 60 m² office, ACC HOMES now works from its 1,000 m² ACC Plaza headquarters near Lara and its Altıntaş office.</li>
<li><b>Team:</b> around 50 partners serving clients in 12 languages. <a href="{{URL:team}}">Our team →</a></li></ul>
<h2>Our founder: an engineer’s view of property</h2>
<p>Ali Caner Can was born in Antalya. After Kuleli Military High School he graduated with honours in Mechanical Engineering from Yıldız Technical University. He worked as a sales manager at multinationals such as Kraft Heinz, Nestlé, Hasbro, Reckitt and Bosch, including work abroad. He founded ACC HOMES to bring corporate discipline, data-driven decisions and ethical practice to real estate. He is a member of ANTİAD (Antalya Business People’s Association).</p>
<p>Our aim is a different approach to real estate: prices discussed with comparables and data rather than guesswork, every step in writing, and relationships that last for years rather than a single deal. <a href="{{URL:broker}}">Ali Caner Can’s story →</a></p>
<h2>How we work</h2>
<ol><li><b>Correct:</b> title deed, zoning, occupancy, annotations and mortgages are checked before the deal, and risks are explained in writing.</li>
<li><b>Fast:</b> viewings, offers and the title deed appointment run through one responsible partner, without delay.</li>
<li><b>Analytical:</b> a written, comparable-based price range for sellers; area and building comparisons for buyers.</li>
<li><b>Transparent:</b> no “best” claims and no promises of returns or price growth; we tell you what we know.</li>
<li><b>Long-term:</b> we stay reachable after completion; our goal is that clients choose us again for their next deal and recommend us.</li></ol>
<h2>Developers we work with</h2>
<p>We present and sell projects by Antalya developers such as ${DEV}. <a href="{{URL:projects}}">Projects →</a></p>
<h2>Our services</h2>
<div class="cards3">
<div><h3>Buying</h3><p>Choosing by budget and goal, with legal checks before the deal.</p><p><a href="{{URL:buyAntalya}}">Buying in Antalya →</a></p></div>
<div><h3>Selling</h3><p>Free, comparable-based valuation and a local and international buyer network.</p><p><a href="{{URL:sell}}">Free valuation →</a></p></div>
<div><h3>Letting</h3><p>${NOCOM.en}</p><p><a href="{{URL:letAntalya}}">Let your property →</a></p></div>
<div><h3>Luxury homes and villas</h3><p>Sea-view apartments and pool villas.</p><p><a href="{{URL:luxAntalya}}">Luxury property →</a></p></div>
<div><h3>International buyers</h3><p>Title deed, tax number, residence permit; in your language.</p><p><a href="{{URL:buyersguide}}">Buyer’s guide →</a></p></div>
<div><h3>Investment and projects</h3><p>Side-by-side comparison of off-plan and ready projects.</p><p><a href="{{URL:projects}}">Projects →</a></p></div>
</div>
<h2>Areas we cover</h2><p>${distLinks('en')}</p>
<p><a href="/en/apartments-for-sale-antalya/">Apartments for sale in Antalya</a> · <a href="/en/apartments-for-rent-antalya/">Apartments for rent in Antalya</a> · <a href="${VIL}/en/" target="_blank" rel="noopener">Villas: ACC VILLAS</a> · <a href="${ALT}/en/" target="_blank" rel="noopener">Altıntaş: altintassatilikdaire.com</a></p>
<h2 id="soru">Ask your question, get a quick answer</h2>
<p>During office hours we aim to reply within 30 minutes. WhatsApp is the fastest way.</p>
{{SORUFORM}}
<h2>FAQ</h2>${det(trustAntalya.en.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">WhatsApp</a><a class="btn ghost" href="{{URL:contact}}">Contact</a></div>`;
trustAntalya.ru.html = `<h2>Почему нам доверяют: факты</h2>
<ul><li><b>Лицензированное агентство:</b> лицензия на сделки с недвижимостью (Yetki Belgesi) № 0705041. <a href="{{URL:licences}}">Документы →</a></li>
<li><b>Проверяемые отзывы:</b> {{RATING}} в Google. <a href="{{URL:reviews}}">Отзывы →</a></li>
<li><b>Реальный опыт:</b> наш брокер Али Джанер Джан лично провёл в Анталии более 290 сделок купли-продажи и аренды.</li>
<li><b>Реальный офис:</b> основанное в мае 2024 года в офисе 60 м², сегодня ACC HOMES работает в головном офисе ACC Plaza площадью 1 000 м² рядом с Ларой и в офисе в Алтынташе.</li>
<li><b>Команда:</b> около 50 партнёров, работающих на 12 языках. <a href="{{URL:team}}">Команда →</a></li></ul>
<h2>Основатель: инженерный подход к недвижимости</h2>
<p>Али Джанер Джан родился в Анталии. После военного лицея Кулели с отличием окончил машиностроительный факультет Технического университета Йылдыз. Работал менеджером по продажам в международных компаниях (Kraft Heinz, Nestlé, Hasbro, Reckitt, Bosch), в том числе за рубежом. Основал ACC HOMES, чтобы перенести в недвижимость корпоративную дисциплину, решения на основе данных и этичную работу. Член ассоциации предпринимателей Анталии ANTİAD.</p>
<p>Наша цель — другой подход к недвижимости: цена по аналогам и данным, а не на глаз, каждый шаг письменно и отношения на годы, а не на одну сделку. <a href="{{URL:broker}}">История Али Джанера Джана →</a></p>
<h2>Как мы работаем</h2>
<ol><li><b>Точно:</b> проверка тапу, зонирования, разрешения на заселение, обременений и ипотеки до сделки; риски — письменно.</li>
<li><b>Быстро:</b> показы, предложения и запись на тапу ведёт один ответственный партнёр.</li>
<li><b>На основе данных:</b> продавцу — письменная оценка по аналогам, покупателю — сравнение районов и домов.</li>
<li><b>Прозрачно:</b> без обещаний «лучшего», доходности или роста цен.</li>
<li><b>Надолго:</b> мы на связи и после сделки; наша цель — чтобы клиент снова выбрал нас и рекомендовал друзьям.</li></ol>
<h2>Застройщики, с которыми мы работаем</h2>
<p>Представляем и продаём проекты застройщиков Анталии: ${DEV}. <a href="{{URL:projects}}">Проекты →</a></p>
<h2>Услуги</h2>
<div class="cards3">
<div><h3>Покупка</h3><p>Подбор по бюджету и цели, юридическая проверка до сделки.</p><p><a href="{{URL:buyAntalya}}">Покупка в Анталии →</a></p></div>
<div><h3>Продажа</h3><p>Бесплатная оценка по аналогам, местные и иностранные покупатели.</p><p><a href="{{URL:sell}}">Бесплатная оценка →</a></p></div>
<div><h3>Аренда</h3><p>${NOCOM.ru}</p><p><a href="{{URL:letAntalya}}">Сдать жильё →</a></p></div>
<div><h3>Элитное жильё и виллы</h3><p>Квартиры с видом на море и виллы с бассейном.</p><p><a href="{{URL:luxAntalya}}">Элитная недвижимость →</a></p></div>
<div><h3>Иностранным покупателям</h3><p>Тапу, налоговый номер, ВНЖ — на вашем языке.</p><p><a href="{{URL:buyersguide}}">Гид покупателя →</a></p></div>
<div><h3>Инвестиции и проекты</h3><p>Сравнение строящихся и готовых проектов.</p><p><a href="{{URL:projects}}">Проекты →</a></p></div>
</div>
<h2>Районы</h2><p>${distLinks('ru')}</p>
<p><a href="/ru/kvartiry-na-prodazhu-antalya/">Квартиры на продажу в Анталии</a> · <a href="/ru/arenda-kvartir-antalya/">Аренда квартир в Анталии</a> · <a href="${VIL}/ru/" target="_blank" rel="noopener">Виллы: ACC VILLAS</a> · <a href="${ALT}/ru/" target="_blank" rel="noopener">Алтынташ: altintassatilikdaire.com</a></p>
<h2 id="soru">Задайте вопрос — ответим быстро</h2>
<p>В рабочее время стараемся ответить в течение 30 минут. Быстрее всего — WhatsApp.</p>
{{SORUFORM}}
<h2>Вопросы</h2>${det(trustAntalya.ru.faq)}
<div class="ctas"><a class="btn" href="{{WA}}">WhatsApp</a><a class="btn ghost" href="{{URL:contact}}">Контакты</a></div>`;

export const PAGES3 = { agentAntalya, trustAntalya, buyAntalya, letAntalya, luxAntalya, ...Object.fromEntries(D.map((d) => [`emlakci_${d.k}`, districtPage(d)])) };
// Başlıklar (" | ACC HOMES" otomatik eklenir) çok uzunsa SEO_META ile kısaltılabilir.
