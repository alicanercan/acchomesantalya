// Lara emlakçı kümesi (08.12.2026, Caner: "Lara ve deniz bandında güçlü olmamız şart").
// Hedef aramalar: (antalya) lara emlakçı / emlak ofisi / güvenilir emlakçı / iyi emlakçı, larada evimi satmak / kiraya vermek,
// mahalle × emlakçı (Yeşilbahçe, Fener, Çağlayan, Şirinyalı, Güzeloba, Barınaklar, Güzeloluk, Demircikara, Karpuzkaldıran, Kundu).
// Kurallar: "en iyi" iddiası yok (ölçüt + kanıt), getiri/fiyat artışı vaadi yok, komisyon rakamı yok, ekip adı yok, tam adres yok.
import { YETKI_NO } from './trust.mjs';
import fs from 'node:fs';
const SITEJ = JSON.parse(fs.readFileSync(new URL('./data/site.json', import.meta.url), 'utf8'));
const L3 = (tr, en, ru) => ({ tr, en, ru });
const det = (faq) => faq.map(([q, a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('');
const VIL = 'https://accvillas.com';

// Mahalle / semt verisi. g: bölge rehberi (varsa), ilce: resmi ilçe
export const LMAH = [
  { k: 'yesilbahce', n: L3('Yeşilbahçe', 'Yeşilbahçe', 'Йешильбахче'), loc: 'Yeşilbahçe’de', ilce: L3('Muratpaşa', 'Muratpaşa', 'Муратпаша'), g: 'yesilbahce', ru: 'yeshilbahche',
    i: L3('Yeşilbahçe, Lara Caddesi ile şehir merkezi arasında, okullara, hastanelere ve alışverişe yürüme mesafesinde yerleşik bir Muratpaşa mahallesi. Site içi daireler, bahçeli eski yapılar ve kentsel dönüşümle yenilenen binalar bir arada. ACC HOMES genel merkezi ACC Plaza da Yeşilbahçe’de; mahalleyi sokak sokak tanıyoruz.',
      'Yeşilbahçe is an established Muratpaşa neighbourhood between Lara Avenue and the city centre, within walking distance of schools, hospitals and shops. Gated apartments, older garden buildings and blocks renewed through urban regeneration sit side by side. Our ACC Plaza headquarters is in Yeşilbahçe, so we know the area street by street.',
      'Йешильбахче — обжитой район Муратпаши между проспектом Лара и центром, рядом со школами, больницами и магазинами. Квартиры в комплексах, старые дома с садами и обновлённые по программе реновации здания. Наш головной офис ACC Plaza находится в Йешильбахче — район знаем до каждой улицы.') },
  { k: 'fener', n: L3('Fener', 'Fener', 'Фенер'), loc: 'Fener’de', ilce: L3('Muratpaşa', 'Muratpaşa', 'Муратпаша'), g: 'fener', ru: 'fener',
    i: L3('Fener, Lara’nın denize en yakın mahallelerinden: Tekelioğlu Caddesi, TerraCity, Düden Parkı ve falezler üzerindeki deniz manzaralı siteler burada. Havuzlu site içi daireler, geniş aile daireleri ve yüksek katlı deniz manzaralı konutlar en çok aranan tipler.',
      'Fener is one of Lara’s closest neighbourhoods to the sea: Tekelioğlu Avenue, TerraCity, Düden Park and the sea-view complexes on the cliffs are here. Gated apartments with pools, large family flats and high-floor sea-view homes are the most sought after.',
      'Фенер — один из ближайших к морю районов Лары: проспект Текелиоглу, TerraCity, парк Дюден и комплексы с видом на море на скалах. Самый спрос — квартиры в комплексах с бассейном, большие семейные квартиры и высокие этажи с видом на море.') },
  { k: 'caglayan', n: L3('Çağlayan', 'Çağlayan', 'Чаглаян'), loc: 'Çağlayan’da', ilce: L3('Muratpaşa', 'Muratpaşa', 'Муратпаша'), g: 'caglayan', ru: 'chaglayan',
    i: L3('Çağlayan, Barınaklar Bulvarı çevresinde, Lara’ya ve şehir merkezine yakın, havuzlu sitelerin ve geniş dairelerin yoğun olduğu bir Muratpaşa mahallesi. Konsoloslukların da bulunduğu bölgede yerli aileler ve yabancı alıcılar birlikte yaşıyor.',
      'Çağlayan is a Muratpaşa neighbourhood around Barınaklar Boulevard, close to Lara and the centre, known for gated complexes with pools and spacious flats. Several consulates are in the area, and local families and international buyers live side by side.',
      'Чаглаян — район Муратпаши вокруг бульвара Барынаклар, рядом с Ларой и центром: комплексы с бассейнами и просторные квартиры. Здесь находятся несколько консульств, живут и местные семьи, и иностранцы.') },
  { k: 'sirinyali', n: L3('Şirinyalı', 'Şirinyalı', 'Ширинъялы'), loc: 'Şirinyalı’da', ilce: L3('Muratpaşa', 'Muratpaşa', 'Муратпаша'), g: 'sirinyali', ru: 'shirinyaly',
    i: L3('Şirinyalı, Eski Lara Yolu boyunca falezlerin üzerinde, deniz bandının en değerli mahallelerinden. Denize sıfır ya da deniz manzaralı siteler, özel plajlı yapılar ve geniş aile daireleri öne çıkıyor; arz sınırlı olduğu için doğru fiyatlama satış süresini belirliyor.',
      'Şirinyalı runs along the Old Lara Road on the cliffs and is one of the most valuable neighbourhoods on the seafront. Seafront and sea-view complexes, buildings with private beach access and large family flats stand out; supply is limited, so the right price decides how fast a home sells.',
      'Ширинъялы тянется вдоль Старой дороги на Лару по скалам и считается одним из самых ценных районов прибрежной полосы. Комплексы на первой линии и с видом на море, дома с частным пляжем и большие семейные квартиры; предложение ограничено, поэтому скорость продажи решает правильная цена.') },
  { k: 'guzeloba', n: L3('Güzeloba', 'Güzeloba', 'Гюзелоба'), loc: 'Güzeloba’da', ilce: L3('Muratpaşa', 'Muratpaşa', 'Муратпаша'), g: 'lara-guzeloba', ru: 'guzeloba',
    i: L3('Güzeloba, Lara plajına ve otellere yakın, Lara Caddesi’nin doğusunda gelişen geniş bir mahalle. Havuzlu siteler, yeni projeler ve kiralık talebi yüksek 1+1 ve 2+1 daireler yaygın; Düden Şelalesi’nin denize döküldüğü Karpuzkaldıran da hemen yanında.',
      'Güzeloba is a large, growing neighbourhood east of Lara Avenue, close to Lara Beach and the hotels. Gated complexes with pools, new projects and one- and two-bedroom flats with strong rental demand are common; Karpuzkaldıran, where the Düden Falls meet the sea, is right next to it.',
      'Гюзелоба — большой развивающийся район к востоку от проспекта Лара, рядом с пляжем Лара и отелями. Комплексы с бассейнами, новые проекты и востребованные в аренде квартиры 1+1 и 2+1; рядом Карпузкалдыран, где водопад Дюден впадает в море.') },
  { k: 'barinaklar', n: L3('Barınaklar', 'Barınaklar', 'Барынаклар'), loc: 'Barınaklar’da', ilce: L3('Muratpaşa', 'Muratpaşa', 'Муратпаша'), g: 'caglayan', ru: 'barynaklar',
    i: L3('Barınaklar, Çağlayan’daki Barınaklar Bulvarı ve çevresi için kullanılan semt adı. Lara Caddesi’ne, Fener ve Şirinyalı’ya yakın; site içi daireler, bulvar üzerindeki dükkân ve ofisler ile aile daireleri bir arada.',
      'Barınaklar is the local name for Barınaklar Boulevard in Çağlayan and the streets around it. It is close to Lara Avenue, Fener and Şirinyalı, with gated apartments, shops and offices on the boulevard and family flats.',
      'Барынаклар — так называют бульвар Барынаклар в Чаглаяне и улицы вокруг него. Рядом проспект Лара, Фенер и Ширинъялы; квартиры в комплексах, магазины и офисы на бульваре, семейные квартиры.') },
  { k: 'guzeloluk', n: L3('Güzeloluk', 'Güzeloluk', 'Гюзелолук'), loc: 'Güzeloluk’ta', ilce: L3('Muratpaşa', 'Muratpaşa', 'Муратпаша'), g: 'muratpasa', ru: 'guzeloluk',
    i: L3('Güzeloluk, Muratpaşa’nın yerleşik ve sakin konut mahallelerinden. Okullara, sağlık kuruluşlarına ve toplu taşımaya yakın; aile daireleri ve kentsel dönüşümle yenilenen binalar öne çıkıyor.',
      'Güzeloluk is one of Muratpaşa’s established, quiet residential neighbourhoods, close to schools, healthcare and public transport, with family flats and buildings renewed through urban regeneration.',
      'Гюзелолук — один из обжитых и тихих жилых районов Муратпаши: рядом школы, медицина и транспорт; семейные квартиры и обновлённые дома.') },
  { k: 'demircikara', n: L3('Demircikara', 'Demircikara', 'Демирджикара'), loc: 'Demircikara’da', ilce: L3('Muratpaşa', 'Muratpaşa', 'Муратпаша'), g: 'muratpasa', ru: 'demirdzhikara',
    i: L3('Demircikara, Muratpaşa’nın merkezi mahallelerinden; şehir merkezine, hastanelere ve alışverişe yakın. Site içi daireler, yüksek katlarda deniz manzaralı konutlar ve yeni yapılar bulunuyor.',
      'Demircikara is one of Muratpaşa’s central neighbourhoods, close to the centre, hospitals and shopping, with gated apartments, sea-view flats on higher floors and new buildings.',
      'Демирджикара — один из центральных районов Муратпаши рядом с центром, больницами и магазинами: квартиры в комплексах, вид на море с высоких этажей, новые дома.') },
  { k: 'karpuzkaldiran', n: L3('Karpuzkaldıran', 'Karpuzkaldıran', 'Карпузкалдыран'), loc: 'Karpuzkaldıran’da', ilce: L3('Muratpaşa', 'Muratpaşa', 'Муратпаша'), g: 'lara-guzeloba', ru: 'karpuzkaldyran',
    i: L3('Karpuzkaldıran, Lara’da Düden Şelalesi’nin denize döküldüğü bölge; Güzeloba’ya ve Lara plajına yakın. Deniz manzaralı siteler, park ve sahil yürüyüş yolları bölgeyi hem oturum hem kiralama için aranan bir yer yapıyor.',
      'Karpuzkaldıran is the part of Lara where the Düden Falls meet the sea, close to Güzeloba and Lara Beach. Sea-view complexes, parks and coastal walkways make it sought after for living and for letting.',
      'Карпузкалдыран — часть Лары, где водопад Дюден впадает в море, рядом с Гюзелобой и пляжем Лара. Комплексы с видом на море, парки и прибрежные прогулочные дорожки делают район востребованным и для жизни, и для аренды.') },
  { k: 'kundu', n: L3('Kundu', 'Kundu', 'Кунду'), loc: 'Kundu’da', ilce: L3('Aksu', 'Aksu', 'Аксу'), g: 'kundu', ru: 'kundu',
    i: L3('Kundu, günlük kullanımda Güzeloba’nın altından Kemerağzı’na kadar uzanan Lara turizm yolu (Yaşar Sobutay Bulvarı) bandının adı; eski kullanımda Martılı diye de anılır. Resmi adreste bu bant Aksu’nun Kundu ve Kemerağzı mahallelerine düşer; biz ikisini ve turizm yolunu tek bölge olarak ele alıyoruz. Otellerin sıralandığı sahil, havalimanına yakınlık, yeni projeler, rezidanslar ve Lara Hill gibi villa siteleri burada. Kısa dönem kiralama planlayanlar için izin koşullarını işlem öncesi kontrol ediyoruz.',
      'In everyday use, Kundu is the Lara tourism road (Yaşar Sobutay Boulevard) strip from below Güzeloba to Kemerağzı. On official addresses it falls in the Kundu and Kemerağzı neighbourhoods of Aksu; we treat both and the tourism road as one area. The hotel coastline, airport access, new projects, residences and villa complexes such as Lara Hill are here. If you plan short-term letting, we check the permit conditions before you buy.',
      'Кунду в обиходе — полоса туристической дороги Лары (бульвар Яшар Собутай) от Гюзелобы до Кемерагзы. В официальных адресах это кварталы Кунду и Кемерагзы района Аксу; мы рассматриваем их и туристическую дорогу как один район. Здесь отельное побережье, близость к аэропорту, новые проекты, резиденции и виллы, например Lara Hill. Если планируете краткосрочную аренду, условия разрешения проверяем до покупки.') },
];

const guide = (lang, g) => (lang === 'tr' ? `/bolge-rehberleri/${g}/` : lang === 'en' ? `/en/area-guides/${g}/` : '/ru/rayony/');
const PROOF = {
  tr: `<ul><li>Taşınmaz Ticareti Yetki Belgesi No ${YETKI_NO}, kayıtlı ofis: <a href="{{URL:licences}}">belgeler</a></li><li>Genel merkez ACC Plaza Yeşilbahçe’de, Lara’nın hemen girişinde</li><li>Google’da {{RATING}}</li><li>Her evi yerinde görür, fiyatı emsalle ve yazılı olarak öneririz</li><li>Satış ve kiralamada tapu, imar ve iskan kontrolünü işlem öncesi yaparız</li><li>12 dilde hizmet: yerli ve yabancı alıcıya aynı anda ulaşırız</li></ul>`,
  en: `<ul><li>Real Estate Trade Authorisation Certificate No ${YETKI_NO}, a registered office: <a href="{{URL:licences}}">credentials</a></li><li>Headquarters at ACC Plaza in Yeşilbahçe, at the entrance to Lara</li><li>Google: {{RATING}}</li><li>We see every home in person and propose the price in writing, based on comparables</li><li>Title deed, zoning and occupancy checks before any sale or letting</li><li>Service in 12 languages: we reach local and international buyers at the same time</li></ul>`,
  ru: `<ul><li>Лицензия на сделки с недвижимостью № ${YETKI_NO}, зарегистрированное агентство: <a href="{{URL:licences}}">документы</a></li><li>Головной офис ACC Plaza в Йешильбахче, у въезда в Лару</li><li>Google: {{RATING}}</li><li>Каждый объект смотрим лично, цену предлагаем письменно по аналогам</li><li>Проверка тапу, зонирования и искана до сделки</li><li>12 языков: местные и иностранные покупатели одновременно</li></ul>`,
};
const NOCOM = L3('Ev sahibinden kiralama komisyonu almıyoruz; fotoğraf ve ilan masraflarını ACC HOMES karşılıyor.', 'We charge landlords no letting commission; ACC HOMES covers photography and listing costs.', 'С владельцев комиссию за сдачу не берём; съёмку и объявления оплачивает ACC HOMES.');
const mahLinks = (lang) => `<ul class="chips">${LMAH.map((m) => `<li><a href="{{URL:lara_${m.k}}}">${lang === 'tr' ? `${m.n.tr} emlakçı` : lang === 'ru' ? `Риелтор ${m.n.ru}` : `${m.n.en} estate agent`}</a></li>`).join('')}</ul>`;
const intentLinks = (lang) => lang === 'tr'
  ? `<p><a href="{{URL:laraSell}}">Lara’da evimi satmak istiyorum →</a> · <a href="{{URL:laraLet}}">Lara’da evimi kiraya vermek istiyorum →</a> · <a href="{{URL:emlakci_lara}}">Lara emlakçı →</a></p>`
  : lang === 'ru'
    ? `<p><a href="{{URL:laraSell}}">Продать квартиру в Ларе →</a> · <a href="{{URL:laraLet}}">Сдать квартиру в Ларе →</a> · <a href="{{URL:emlakci_lara}}">Риелтор в Ларе →</a></p>`
    : `<p><a href="{{URL:laraSell}}">Sell your home in Lara →</a> · <a href="{{URL:laraLet}}">Let your home in Lara →</a> · <a href="{{URL:emlakci_lara}}">Lara estate agent →</a></p>`;
const agentSchema = (lang, areas) => ({ '@context': 'https://schema.org', '@type': 'RealEstateAgent', name: 'ACC HOMES International Real Estate', url: 'https://acchomesantalya.com/', telephone: SITEJ.phone, address: { '@type': 'PostalAddress', addressLocality: SITEJ.address.district, addressRegion: SITEJ.address.city, addressCountry: 'TR', streetAddress: SITEJ.address.street }, areaServed: areas.map((a) => ({ '@type': 'Place', name: `${a}, Antalya` })), knowsLanguage: ['tr', 'en', 'ru', 'de', 'fa', 'pl', 'fr', 'es', 'nl', 'sv', 'ar', 'zh'], hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'license', name: `Taşınmaz Ticareti Yetki Belgesi No ${YETKI_NO}` }, inLanguage: lang });

// ---------- Lara hub (mevcut /lara-emlakci/ adresinin yerine) ----------
const AREAS = ['Lara', ...LMAH.map((m) => m.n.tr)];
const hubFaqTr = [
  ['Lara’da güvenilir emlakçı nasıl seçilir?', `Taşınmaz Ticareti Yetki Belgesi’ne, gerçek ve ziyaret edilebilir bir ofise, yazılı fiyat analizine, tapu-imar-iskan kontrolünün işlem öncesi yapılmasına ve Google yorumlarına bakın. ACC HOMES ${YETKI_NO} numaralı yetki belgesine sahip, Lara’nın girişindeki Yeşilbahçe’de genel merkezi olan bir ofistir.`],
  ['Antalya Lara’da iyi bir emlak ofisini nasıl anlarım?', 'İyi bir ofis evinizi yerinde görür, fiyatı satılan ve satıştaki emsallerle yazılı olarak açıklar, profesyonel çekim yapar ve sizi süreç boyunca haftalık bilgilendirir. Sözlü fiyat vaadi ve “hemen satarız” sözü yerine bu somut adımları isteyin.'],
  ['Lara’da evimi satmak istiyorum, ilk adım ne?', 'Ücretsiz değerleme. Evinizi yerinde görüp bulunduğu mahalle ve sitedeki emsallerle yazılı bir fiyat aralığı hazırlıyoruz; satış stratejisini birlikte belirliyoruz.'],
  ['Lara’da evimi kiraya vermek istiyorum, nasıl çalışıyorsunuz?', `Kira emsali çıkarıyor, profesyonel çekimle ilan veriyor, kiracı adayının gelir ve referans kontrolünü yapıyor ve sözleşmeyi hazırlıyoruz. ${NOCOM.tr}`],
  ['Hangi mahallelerde çalışıyorsunuz?', 'Lara ve deniz bandında Fener, Şirinyalı, Güzeloba ve Karpuzkaldıran; Lara Caddesi çevresinde Yeşilbahçe, Çağlayan, Barınaklar, Güzeloluk ve Demircikara; doğuda Kundu. Muratpaşa’nın diğer mahallelerinde ve Antalya genelinde de hizmet veriyoruz.'],
  ['Lara emlak ofisiniz nerede?', 'Genel merkezimiz ACC Plaza, Muratpaşa Yeşilbahçe’de, Portakal Çiçeği Bulvarı üzerinde; Lara’nın girişinde. Randevuyla ofiste ya da evinizde görüşebiliriz.'],
  ['Emlakçı komisyonu ne kadar?', 'Hizmet bedeli mevzuat çerçevesinde belirlenir ve işe başlamadan yazılı sözleşmede yer alır; görüşmede net rakamı açıkça paylaşıyoruz.'],
];
const hubFaqEn = [
  ['How do I choose a trustworthy estate agent in Lara?', `Check the trade licence, a real office you can visit, a written price analysis, title deed and zoning checks before the deal, and Google reviews. ACC HOMES holds licence No ${YETKI_NO} and has its headquarters in Yeşilbahçe, at the entrance to Lara.`],
  ['I want to sell my home in Lara. Where do I start?', 'With a free valuation. We see your home and prepare a written price range from comparables in your neighbourhood and complex, then agree the sales plan together.'],
  ['I want to let my home in Lara. How do you work?', `We set the rent from comparables, list with professional photography, check the tenant’s income and references and prepare the lease. ${NOCOM.en}`],
  ['Which neighbourhoods do you cover?', 'On the Lara seafront: Fener, Şirinyalı, Güzeloba and Karpuzkaldıran; around Lara Avenue: Yeşilbahçe, Çağlayan, Barınaklar, Güzeloluk and Demircikara; further east: Kundu. We also work across Muratpaşa and Antalya.'],
  ['Where is your office?', 'ACC Plaza, our headquarters, is on Portakal Çiçeği Boulevard in Yeşilbahçe, Muratpaşa, at the entrance to Lara. We can meet at the office or at your home by appointment.'],
];
const hubFaqRu = [
  ['Как выбрать надёжного риелтора в Ларе?', `Проверьте лицензию, реальный офис, письменный анализ цены, проверку тапу и зонирования до сделки и отзывы в Google. У ACC HOMES лицензия № ${YETKI_NO}, головной офис — в Йешильбахче, у въезда в Лару.`],
  ['Хочу продать квартиру в Ларе. С чего начать?', 'С бесплатной оценки: осматриваем объект и готовим письменный диапазон цены по аналогам в районе и комплексе.'],
  ['Хочу сдать квартиру в Ларе. Как вы работаете?', `Определяем аренду по аналогам, снимаем объект, проверяем доходы и рекомендации арендатора, готовим договор. ${NOCOM.ru}`],
  ['В каких районах вы работаете?', 'Прибрежная полоса Лары: Фенер, Ширинъялы, Гюзелоба, Карпузкалдыран; вокруг проспекта Лара: Йешильбахче, Чаглаян, Барынаклар, Гюзелолук, Демирджикара; восточнее — Кунду.'],
];
const hubHtml = {
  tr: (c) => `<p>Lara’da ev almak, evinizi satmak ya da kiraya vermek için yanınızdayız. Genel merkezimiz ACC Plaza, Lara’nın girişindeki Yeşilbahçe’de; Lara Caddesi’nden deniz bandına kadar Fener, Şirinyalı, Güzeloba, Çağlayan, Karpuzkaldıran ve Kundu’daki evleri yerinde görüyor, çoğu zaman aynı gün gösterebiliyoruz.</p>
<div class="cards3">
<div><h3>Lara’da evimi satmak istiyorum</h3><p>Emsal analizli ücretsiz değerleme, profesyonel fotoğraf ve video, üç dilde ilan, yerli ve yabancı alıcı ağı, haftalık rapor.</p><p><a href="{{URL:laraSell}}">Satış sürecimiz →</a></p></div>
<div><h3>Lara’da evimi kiraya vermek istiyorum</h3><p>Kira emsali, kiracı kontrolü, sözleşme ve isteğe bağlı kira yönetimi. ${NOCOM.tr}</p><p><a href="{{URL:laraLet}}">Kiralama hizmetimiz →</a></p></div>
<div><h3>Lara’da ev almak</h3><p>Bütçenize uygun daire, rezidans ya da villayı birlikte seçiyor; tapu, imar ve iskan kontrolünü işlem öncesinde yapıyoruz.</p><p><a href="{{URL:list}}">Güncel ilanlar →</a></p></div>
</div>
<h2>Lara deniz bandı: Fener, Şirinyalı, Güzeloba, Karpuzkaldıran</h2>
<p>Eski Lara Yolu ve Tekelioğlu Caddesi boyunca falezlerin üzerindeki siteler, deniz manzaralı yüksek katlar ve özel plajlı yapılar Lara’nın en çok aranan konutları. Bu bölgede arz sınırlı; satışı hızlandıran şey doğru fiyat ve doğru sunum. Deniz bandındaki evleri emsalleriyle tek tek takip ediyoruz.</p>
<h2>Lara’da çalıştığımız mahalleler</h2>
${mahLinks('tr')}
{{FACETS:LARA}}
<h2>Lara’da güvenilir emlakçı: neye bakmalı</h2>
${PROOF.tr}
<p><a href="{{URL:blog}}antalya-emlak-ofisi-nasil-secilir/">Emlak ofisi nasıl seçilir: 10 kriter →</a> · <a href="/bolge-rehberleri/lara-guzeloba/">Lara ve Güzeloba rehberi →</a> · <a href="/projeler/la-mare-lara-sirinyali/">La Mare Lara →</a> · <a href="/projeler/looks-one-sirinyali/">Looks One →</a> · <a href="/projeler/avion-lara-yesilbahce/">Avion Lara →</a></p>
<p><b>ACC VILLAS:</b> <a href="${VIL}/lara-kundu-satilik-villa/" target="_blank" rel="noopener">Lara ve Kundu’da satılık villa</a> · <a href="${VIL}/antalya-villa-siteleri/lara-hill/" target="_blank" rel="noopener">Lara Hill</a></p>
<h2 id="degerleme">Lara’da ücretsiz değerleme</h2>
{{SELLFORM}}
<h2>Sık sorulan sorular</h2>${det(c.faq)}
<p><a href="{{URL:agentAntalya}}">Antalya emlak ofisi →</a> · <a href="{{URL:emlakci_muratpasa}}">Muratpaşa emlakçı →</a></p>`,
  en: (c) => `<p>Buying, selling or letting in Lara? Our ACC Plaza headquarters is in Yeşilbahçe, at the entrance to Lara. From Lara Avenue to the seafront we see homes in Fener, Şirinyalı, Güzeloba, Çağlayan, Karpuzkaldıran and Kundu in person and can often show them the same day.</p>
<div class="cards3">
<div><h3>Sell your home in Lara</h3><p>A free comparable-based valuation, professional photo and video, listings in three languages, local and international buyers and weekly reports.</p><p><a href="{{URL:laraSell}}">How we sell →</a></p></div>
<div><h3>Let your home in Lara</h3><p>Rental comparables, tenant checks, the lease and optional management. ${NOCOM.en}</p><p><a href="{{URL:laraLet}}">Letting service →</a></p></div>
<div><h3>Buy in Lara</h3><p>We choose the right apartment, residence or villa with you and check the title deed, zoning and occupancy permit before any deal.</p><p><a href="{{URL:list}}">Current listings →</a></p></div>
</div>
<h2>The Lara seafront: Fener, Şirinyalı, Güzeloba, Karpuzkaldıran</h2>
<p>Complexes on the cliffs along the Old Lara Road and Tekelioğlu Avenue, high-floor sea-view flats and buildings with private beach access are Lara’s most sought-after homes. Supply is limited, so the right price and presentation decide how fast a home sells.</p>
<h2>Neighbourhoods we cover in Lara</h2>
${mahLinks('en')}
{{FACETS:LARA}}
<h2>A trustworthy estate agent in Lara: what to check</h2>
${PROOF.en}
<h2 id="valuation">Free valuation in Lara</h2>
{{SELLFORM}}
<h2>Frequently asked questions</h2>${det(c.faq)}
<p><a href="{{URL:agentAntalya}}">Real estate agency in Antalya →</a></p>`,
  ru: (c) => `<p>Покупка, продажа или аренда в Ларе. Наш головной офис ACC Plaza — в Йешильбахче, у въезда в Лару. От проспекта Лара до побережья мы лично осматриваем объекты в Фенере, Ширинъялы, Гюзелобе, Чаглаяне, Карпузкалдыране и Кунду и часто показываем их в тот же день.</p>
<div class="cards3">
<div><h3>Продать квартиру в Ларе</h3><p>Бесплатная оценка по аналогам, профессиональная съёмка, объявления на трёх языках, местные и иностранные покупатели, еженедельный отчёт.</p><p><a href="{{URL:laraSell}}">Как мы продаём →</a></p></div>
<div><h3>Сдать квартиру в Ларе</h3><p>Оценка аренды, проверка арендатора, договор и управление по желанию. ${NOCOM.ru}</p><p><a href="{{URL:laraLet}}">Аренда →</a></p></div>
<div><h3>Купить в Ларе</h3><p>Подбираем квартиру, резиденцию или виллу и до сделки проверяем тапу, зонирование и искан.</p><p><a href="{{URL:list}}">Актуальные объекты →</a></p></div>
</div>
<h2>Побережье Лары: Фенер, Ширинъялы, Гюзелоба, Карпузкалдыран</h2>
<p>Комплексы на скалах вдоль Старой дороги на Лару и проспекта Текелиоглу, высокие этажи с видом на море и дома с частным пляжем — самое востребованное жильё Лары. Предложение ограничено, поэтому скорость продажи решают цена и подача.</p>
<h2>Районы Лары</h2>
${mahLinks('ru')}
{{FACETS:LARA}}
<h2>Надёжный риелтор в Ларе: что проверить</h2>
${PROOF.ru}
<h2 id="ocenka">Бесплатная оценка в Ларе</h2>
{{SELLFORM}}
<h2>Частые вопросы</h2>${det(c.faq)}`,
};
const hub = {
  seg: { tr: 'lara-emlakci', en: 'real-estate-agent-lara', ru: 'rieltor-lara' },
  nav: L3('Lara emlakçı', 'Real estate agent Lara', 'Риелтор Лара'),
  tr: { title: 'Lara Emlakçı ve Emlak Ofisi: Güvenilir Emlakçı, Antalya Lara', desc: 'Antalya Lara emlakçı ve emlak ofisi: Lara’da evimi satmak, kiraya vermek, ev almak için ücretsiz değerleme. Fener, Şirinyalı, Güzeloba, Çağlayan, Kundu. Yetki belgeli ofis.', lead: 'Lara’da evinizi satmak, kiraya vermek ya da ev almak için: Lara’nın girişindeki ACC Plaza’dan, yetki belgeli ve yazılı süreçle.', faq: hubFaqTr, schema: [agentSchema('tr', AREAS)] },
  en: { title: 'Real Estate Agent in Lara, Antalya: Sell, Let, Buy', desc: 'Estate agent in Lara, Antalya: free valuation to sell or let your home, and help buying in Fener, Şirinyalı, Güzeloba, Çağlayan and Kundu. Licensed office in Yeşilbahçe.', lead: 'Selling, letting or buying in Lara: from ACC Plaza at the entrance to Lara, licensed and in writing.', faq: hubFaqEn, schema: [agentSchema('en', AREAS)] },
  ru: { title: 'Риелтор в Ларе, Анталия: продажа, аренда, покупка', desc: 'Риелтор в Ларе (Анталия): бесплатная оценка для продажи или сдачи, покупка в Фенере, Ширинъялы, Гюзелобе, Чаглаяне и Кунду. Лицензированное агентство.', lead: 'Продажа, аренда и покупка в Ларе — из ACC Plaza у въезда в Лару, по лицензии и письменно.', faq: hubFaqRu, schema: [agentSchema('ru', AREAS)] },
};
for (const l of ['tr', 'en', 'ru']) hub[l].html = hubHtml[l](hub[l]);

// ---------- Niyet: Lara'da evimi satmak ----------
const sellSteps = {
  tr: ['Ücretsiz değerleme: evinizi yerinde görür, aynı site ve mahalledeki satılan ve satıştaki emsallerle yazılı fiyat aralığı hazırlarız.', 'Hazırlık: tapu, iskan ve aidat durumunu kontrol eder, satışı yavaşlatacak eksikleri önceden çözeriz.', 'Sunum: profesyonel fotoğraf ve video; deniz bandındaki evlerde drone çekimi.', 'Pazarlama: ilanlar Türkçe, İngilizce ve Rusça; ACC HOMES web siteleri, portallar ve 12 dilde çalışan ekibimizin alıcı ağı.', 'Gösterim ve pazarlık: alıcı adaylarını önceden eler, gösterimlere eşlik eder, teklifleri yazılı iletiriz.', 'Tapu: alıcının ödemesi ve tapu randevusu dahil işlemi sonuna kadar takip ederiz.'],
  en: ['Free valuation: we see your home and prepare a written price range from sold and active comparables in the same complex and neighbourhood.', 'Preparation: we check the title deed, occupancy permit and service charges and fix anything that would slow the sale.', 'Presentation: professional photo and video, with drone footage for seafront homes.', 'Marketing: listings in Turkish, English and Russian across ACC HOMES sites, portals and our 12-language buyer network.', 'Viewings and negotiation: we pre-qualify buyers, attend viewings and pass on offers in writing.', 'Title deed: we follow the payment and the title-deed appointment through to completion.'],
  ru: ['Бесплатная оценка: осматриваем объект и готовим письменный диапазон цены по проданным и выставленным аналогам.', 'Подготовка: проверяем тапу, искан и задолженности, заранее устраняем то, что замедлит продажу.', 'Подача: профессиональная съёмка, для прибрежных объектов — дрон.', 'Маркетинг: объявления на турецком, английском и русском, сайты ACC HOMES, порталы и покупатели нашей команды на 12 языках.', 'Показы и переговоры: отбираем покупателей, сопровождаем показы, передаём предложения письменно.', 'Тапу: сопровождаем оплату и запись в кадастре до конца.'],
};
const laraSell = {
  seg: { tr: 'larada-evimi-satmak-istiyorum', en: 'sell-my-home-in-lara', ru: 'prodat-kvartiru-v-lare' },
  nav: L3('Lara’da evimi satmak', 'Sell your home in Lara', 'Продать квартиру в Ларе'),
  tr: { title: 'Lara’da Evimi Satmak İstiyorum: Ücretsiz Değerleme ve Satış', desc: 'Antalya Lara’da evinizi satmak mı istiyorsunuz? Emsal analizli ücretsiz değerleme, profesyonel çekim, üç dilde ilan ve yerli-yabancı alıcı ağı. Fener, Şirinyalı, Güzeloba.', lead: 'Lara’da evinizi doğru fiyatla ve sizi yormadan satmak için adım adım süreç.',
    faq: [['Lara’da evim ne kadar eder?', 'Aynı site ve mahalledeki satılan ve satıştaki emsallere, kat, cephe, manzara ve bina yaşına göre değişir. Evinizi yerinde görüp yazılı bir fiyat aralığı veriyoruz; ücretsizdir.'], ['Lara’da ev ne kadar sürede satılır?', 'Süreyi en çok fiyat belirler. Emsal fiyatına yakın ve iyi sunulan evler daha hızlı satılır; her hafta gelen talebi ve gösterimleri raporlayarak fiyatı veriyle birlikte değerlendiriyoruz.'], ['Yabancı alıcıya satabilir miyim?', 'Evet. Tapu, iskan ve ekspertiz uygunsa yabancı alıcılara satış mümkün; 12 dilde hizmet veren ekibimizle yerli ve yabancı alıcıya aynı anda ulaşıyoruz.'], ['Evimi satarken hangi belgeler gerekir?', 'Tapu, kimlik, iskan (yapı kullanma izni), DASK poliçesi ve aidat borcu olmadığını gösteren yazı. Eksikleri birlikte tamamlıyoruz.']] },
  en: { title: 'Sell Your Home in Lara, Antalya: Free Valuation', desc: 'Selling in Lara, Antalya? A free comparable-based valuation, professional photography, listings in three languages and local and international buyers. Fener, Şirinyalı, Güzeloba.', lead: 'Sell your home in Lara at the right price without the stress, step by step.',
    faq: [['What is my home in Lara worth?', 'It depends on comparables in the same complex and neighbourhood, floor, aspect, view and age. We see the home and give you a written price range, free of charge.'], ['How long does a sale take in Lara?', 'Price matters most. Homes priced close to comparables and well presented sell faster; we report enquiries and viewings weekly so price decisions are based on data.'], ['Can I sell to a foreign buyer?', 'Yes, when the title deed, occupancy permit and valuation are in order. Our 12-language team reaches local and foreign buyers at the same time.']] },
  ru: { title: 'Продать квартиру в Ларе (Анталия): бесплатная оценка', desc: 'Продаёте квартиру в Ларе? Бесплатная оценка по аналогам, профессиональная съёмка, объявления на трёх языках, местные и иностранные покупатели.', lead: 'Продать квартиру в Ларе по правильной цене — пошагово.',
    faq: [['Сколько стоит моя квартира в Ларе?', 'Зависит от аналогов в комплексе и районе, этажа, стороны, вида и возраста дома. Осмотрим и дадим письменный диапазон цены бесплатно.'], ['Можно ли продать иностранцу?', 'Да, если тапу, искан и оценка в порядке. Наша команда работает на 12 языках.']] },
};
for (const l of ['tr', 'en', 'ru']) {
  const H = { tr: ['Satış sürecimiz', 'Neden ACC HOMES', 'Ücretsiz değerleme', 'Sık sorulan sorular'], en: ['How we sell', 'Why ACC HOMES', 'Free valuation', 'Frequently asked questions'], ru: ['Как мы продаём', 'Почему ACC HOMES', 'Бесплатная оценка', 'Частые вопросы'] }[l];
  laraSell[l].html = `<h2>${H[0]}</h2><ol>${sellSteps[l].map((x) => `<li>${x}</li>`).join('')}</ol>
<h2>${H[1]}</h2>${PROOF[l]}
${mahLinks(l)}
<h2 id="${l === 'tr' ? 'degerleme' : l === 'ru' ? 'ocenka' : 'valuation'}">${H[2]}</h2>
{{SELLFORM}}
<h2>${H[3]}</h2>${det(laraSell[l].faq)}
${intentLinks(l)}`;
}

// ---------- Niyet: Lara'da evimi kiraya vermek ----------
const letSteps = {
  tr: ['Kira emsali: aynı site ve mahalledeki kiralık ilanlar ve yeni kiralanan evlerle gerçekçi kira bedeli.', 'Profesyonel fotoğraf ve ilan: Türkçe, İngilizce ve Rusça; yabancı kiracılara da ulaşırız.', 'Kiracı seçimi: gelir, iş ve referans kontrolü; görüşmelere biz katılırız.', 'Sözleşme ve teslim: yazılı sözleşme, demirbaş listesi ve fotoğraflı teslim tutanağı.', 'İsteğe bağlı kira yönetimi: kira takibi, yıllık artış (TÜFE 12 aylık ortalama) ve yasal süreçlerde destek.'],
  en: ['Rental comparables: a realistic rent from listings and recent lettings in the same complex and neighbourhood.', 'Professional photography and listings in Turkish, English and Russian, reaching international tenants too.', 'Tenant selection: income, employment and reference checks; we attend the meetings.', 'Lease and handover: a written lease, inventory and a photo check-in report.', 'Optional management: rent collection, the yearly increase (12-month average CPI) and support with legal steps.'],
  ru: ['Оценка аренды по аналогам в комплексе и районе.', 'Профессиональная съёмка, объявления на турецком, английском и русском.', 'Отбор арендатора: доход, работа, рекомендации; присутствуем на встречах.', 'Договор и передача: письменный договор, опись и фотоакт.', 'Управление по желанию: сбор аренды, ежегодная индексация (средний ИПЦ за 12 месяцев), юридическая поддержка.'],
};
const laraLet = {
  seg: { tr: 'larada-evimi-kiraya-vermek-istiyorum', en: 'let-my-home-in-lara', ru: 'sdat-kvartiru-v-lare' },
  nav: L3('Lara’da evimi kiraya vermek', 'Let your home in Lara', 'Сдать квартиру в Ларе'),
  tr: { title: 'Lara’da Evimi Kiraya Vermek İstiyorum: Kiralama Hizmeti', desc: 'Antalya Lara’da evinizi kiraya vermek mi istiyorsunuz? Kira emsali, kiracı kontrolü, yazılı sözleşme ve isteğe bağlı kira yönetimi. Ev sahibinden komisyon almıyoruz.', lead: 'Lara’da evinizi doğru kiracıya, doğru bedelle ve yazılı güvenceyle kiraya verin.',
    faq: [['Lara’da evim kaça kiralanır?', 'Aynı site ve mahalledeki kiralık ilanlara ve yeni kiralanan evlere göre belirlenir; eşyalı ya da eşyasız olması, kat ve manzara bedeli değiştirir. Ücretsiz kira değerlemesi yapıyoruz.'], ['Ev sahibinden komisyon alıyor musunuz?', NOCOM.tr], ['Kiracıyı nasıl seçiyorsunuz?', 'Gelir, iş ve referans kontrolü yapıyor, görüşmelere katılıyor ve uygun adayları size öneriyoruz; son karar sizindir.'], ['Kira artışı nasıl hesaplanır?', 'Konut kiralarında yıllık artış, TÜİK’in açıkladığı TÜFE’nin 12 aylık ortalamasıyla sınırlıdır. Güncel oranı kira artış oranı sayfamızda takip edebilirsiniz.']] },
  en: { title: 'Let Your Home in Lara, Antalya: Letting Service', desc: 'Letting your home in Lara, Antalya? Rental comparables, tenant checks, a written lease and optional management. No commission charged to landlords.', lead: 'Let your home in Lara to the right tenant, at the right rent, in writing.',
    faq: [['How much rent can I get in Lara?', 'It depends on listings and recent lettings in the same complex and area, furnishing, floor and view. We offer a free rental valuation.'], ['Do you charge landlords commission?', NOCOM.en], ['How is the yearly increase set?', 'For residential leases the yearly increase is capped at the 12-month average CPI published by TurkStat.']] },
  ru: { title: 'Сдать квартиру в Ларе (Анталия): услуги аренды', desc: 'Сдаёте квартиру в Ларе? Оценка аренды, проверка арендатора, письменный договор и управление по желанию. Без комиссии для владельца.', lead: 'Сдайте квартиру в Ларе надёжному арендатору по правильной цене и с договором.',
    faq: [['Сколько стоит аренда в Ларе?', 'Зависит от аналогов в комплексе и районе, мебели, этажа и вида. Оценка аренды бесплатна.'], ['Берёте ли вы комиссию с владельца?', NOCOM.ru]] },
};
for (const l of ['tr', 'en', 'ru']) {
  const H = { tr: ['Kiralama sürecimiz', 'Neden ACC HOMES', 'Ücretsiz kira değerlemesi', 'Sık sorulan sorular'], en: ['How we let', 'Why ACC HOMES', 'Free rental valuation', 'Frequently asked questions'], ru: ['Как мы сдаём', 'Почему ACC HOMES', 'Бесплатная оценка аренды', 'Частые вопросы'] }[l];
  laraLet[l].html = `<h2>${H[0]}</h2><ol>${letSteps[l].map((x) => `<li>${x}</li>`).join('')}</ol>
<h2>${H[1]}</h2>${PROOF[l]}
${mahLinks(l)}
<p><a href="{{URL:letAntalya}}">${{ tr: 'Antalya’da evimi kiraya vermek →', en: 'Letting in Antalya →', ru: 'Сдать недвижимость в Анталии →' }[l]}</a> · <a href="{{URL:blog}}kira-artis-orani/">${{ tr: 'Kira artış oranı →', en: 'Rent increase cap →', ru: 'Индексация аренды →' }[l]}</a></p>
<h2 id="${l === 'tr' ? 'degerleme' : l === 'ru' ? 'ocenka' : 'valuation'}">${H[2]}</h2>
{{SELLFORM}}
<h2>${H[3]}</h2>${det(laraLet[l].faq)}
${intentLinks(l)}`;
}

// ---------- Mahalle sayfaları ----------
function mahPage(m) {
  const others = (lang) => `<ul class="chips">${LMAH.filter((x) => x.k !== m.k).map((x) => `<li><a href="{{URL:lara_${x.k}}}">${lang === 'tr' ? `${x.n.tr} emlakçı` : lang === 'ru' ? `Риелтор ${x.n.ru}` : `${x.n.en}`}</a></li>`).join('')}</ul>`;
  const tr = { title: `${m.n.tr} Emlakçı: Satılık, Kiralık, Ücretsiz Değerleme`, desc: `Antalya ${m.ilce.tr} ${m.n.tr} emlakçı ve emlak ofisi: ${m.loc} evinizi satmak, kiraya vermek ya da ev almak için ücretsiz değerleme ve yetki belgeli ofis. ACC HOMES.`.slice(0, 158),
    lead: `${m.loc} evinizi satmak, kiraya vermek ya da ev almak için yanınızdayız.`,
    faq: [[`${m.loc} güvenilir emlakçı nasıl bulurum?`, `Yetki belgesine, ziyaret edebileceğiniz bir ofise, yazılı fiyat analizine ve tapu-imar-iskan kontrolüne bakın. ACC HOMES ${YETKI_NO} numaralı yetki belgeli bir ofistir; genel merkezimiz Lara’nın girişindeki Yeşilbahçe’de.`], [`${m.loc} evimi satmak istiyorum, nereden başlamalıyım?`, `Ücretsiz değerleme ile. Evinizi yerinde görüp ${m.n.tr} ve çevresindeki satılan ve satıştaki emsallerle yazılı bir fiyat aralığı hazırlıyoruz.`], [`${m.loc} evimi kiraya vermek istiyorum.`, `Kira emsali, profesyonel çekim, kiracı kontrolü ve yazılı sözleşme. ${NOCOM.tr}`], [`${m.n.tr} hangi ilçede?`, `${m.n.tr}, Antalya’nın ${m.ilce.tr} ilçesindedir.`]] };
  const en = { title: `Estate Agent in ${m.n.en}, Antalya: Sell, Let, Buy`, desc: `Estate agent in ${m.n.en}, ${m.ilce.en}, Antalya: free valuation to sell or let your home and help buying, from a licensed office. ACC HOMES.`.slice(0, 158),
    lead: `Selling, letting or buying in ${m.n.en}? We can help.`,
    faq: [[`How do I find a trustworthy agent in ${m.n.en}?`, `Check the licence, a real office, a written price analysis and title deed and zoning checks. ACC HOMES holds licence No ${YETKI_NO}; our headquarters is in Yeşilbahçe, at the entrance to Lara.`], [`I want to sell my home in ${m.n.en}.`, `Start with a free valuation: we see the home and prepare a written price range from comparables in ${m.n.en}.`], [`I want to let my home in ${m.n.en}.`, `Rental comparables, professional photography, tenant checks and a written lease. ${NOCOM.en}`]] };
  const ru = { title: `Риелтор ${m.n.ru}, Анталия: продажа, аренда, покупка`, desc: `Риелтор ${m.n.ru} (${m.ilce.ru}, Анталия): бесплатная оценка для продажи и сдачи, помощь в покупке. Лицензированное агентство ACC HOMES.`.slice(0, 158),
    lead: `Продажа, аренда и покупка: ${m.n.ru}.`,
    faq: [[`Как найти надёжного риелтора (${m.n.ru})?`, `Проверьте лицензию, офис, письменный анализ цены и проверку тапу. У ACC HOMES лицензия № ${YETKI_NO}.`], [`Хочу продать квартиру (${m.n.ru}).`, 'Начните с бесплатной оценки по аналогам района.'], [`Хочу сдать квартиру (${m.n.ru}).`, `Оценка аренды, съёмка, проверка арендатора, договор. ${NOCOM.ru}`]] };
  const body = {
    tr: (c) => `<p>${m.i.tr}</p>
<div class="cards3">
<div><h3>${m.loc} evimi satmak istiyorum</h3><p>Emsal analizli ücretsiz değerleme, profesyonel çekim, üç dilde ilan ve yerli-yabancı alıcı ağı.</p><p><a href="{{URL:laraSell}}">Satış sürecimiz →</a></p></div>
<div><h3>${m.loc} evimi kiraya vermek istiyorum</h3><p>Kira emsali, kiracı kontrolü ve yazılı sözleşme. ${NOCOM.tr}</p><p><a href="{{URL:laraLet}}">Kiralama hizmetimiz →</a></p></div>
<div><h3>${m.loc} ev almak</h3><p>Uygun daire ya da villayı birlikte seçiyor, tapu-imar-iskan kontrolünü işlem öncesi yapıyoruz.</p><p><a href="{{URL:list}}">Güncel ilanlar →</a></p></div>
</div>
<h2>${m.n.tr} için neden ACC HOMES</h2>${PROOF.tr}
<p><a href="${guide('tr', m.g)}">Bölge rehberi →</a> · <a href="{{URL:emlakci_lara}}">Lara emlakçı →</a></p>
<h2 id="degerleme">${m.loc} ücretsiz değerleme</h2>
{{SELLFORM}}
<h2>Sık sorulan sorular</h2>${det(c.faq)}
{{FACETS:${m.n.tr}}}<h2>Diğer mahalleler</h2>${others('tr')}`,
    en: (c) => `<p>${m.i.en}</p>
<div class="cards3">
<div><h3>Sell in ${m.n.en}</h3><p>A free comparable-based valuation, professional photography, listings in three languages and local and international buyers.</p><p><a href="{{URL:laraSell}}">How we sell →</a></p></div>
<div><h3>Let in ${m.n.en}</h3><p>Rental comparables, tenant checks and a written lease. ${NOCOM.en}</p><p><a href="{{URL:laraLet}}">Letting service →</a></p></div>
<div><h3>Buy in ${m.n.en}</h3><p>We choose the right home with you and check title deed, zoning and occupancy before any deal.</p><p><a href="{{URL:list}}">Current listings →</a></p></div>
</div>
<h2>Why ACC HOMES</h2>${PROOF.en}
<p><a href="${guide('en', m.g)}">Area guide →</a> · <a href="{{URL:emlakci_lara}}">Lara estate agent →</a></p>
<h2 id="valuation">Free valuation in ${m.n.en}</h2>
{{SELLFORM}}
<h2>Frequently asked questions</h2>${det(c.faq)}
{{FACETS:${m.n.tr}}}<h2>Other neighbourhoods</h2>${others('en')}`,
    ru: (c) => `<p>${m.i.ru}</p>
<div class="cards3">
<div><h3>Продать: ${m.n.ru}</h3><p>Бесплатная оценка по аналогам, съёмка, объявления на трёх языках, местные и иностранные покупатели.</p><p><a href="{{URL:laraSell}}">Как мы продаём →</a></p></div>
<div><h3>Сдать: ${m.n.ru}</h3><p>Оценка аренды, проверка арендатора, договор. ${NOCOM.ru}</p><p><a href="{{URL:laraLet}}">Аренда →</a></p></div>
<div><h3>Купить: ${m.n.ru}</h3><p>Подбор и проверка тапу, зонирования и искана до сделки.</p><p><a href="{{URL:list}}">Объекты →</a></p></div>
</div>
<h2>Почему ACC HOMES</h2>${PROOF.ru}
<p><a href="{{URL:emlakci_lara}}">Риелтор в Ларе →</a></p>
<h2 id="ocenka">Бесплатная оценка: ${m.n.ru}</h2>
{{SELLFORM}}
<h2>Частые вопросы</h2>${det(c.faq)}
{{FACETS:${m.n.tr}}}<h2>Другие районы</h2>${others('ru')}`,
  };
  const p = { seg: { tr: `${m.k}-emlakci`, en: `real-estate-agent-${m.k}`, ru: `rieltor-${m.ru}` }, nav: L3(`${m.n.tr} emlakçı`, `Estate agent ${m.n.en}`, `Риелтор ${m.n.ru}`), tr, en, ru };
  for (const l of ['tr', 'en', 'ru']) { p[l].html = body[l](p[l]); p[l].schema = [agentSchema(l, [m.n.tr])]; }
  return p;
}

export const PAGES6 = { emlakci_lara: hub, laraSell, laraLet, ...Object.fromEntries(LMAH.map((m) => [`lara_${m.k}`, mahPage(m)])) };
