import { altintasYakin } from './yakin-bolgeler.mjs';
// Antalya bölge rehberleri (TR + EN). Fiyat ve getiri rakamı içermez; güncel rakamlar danışmandan istenir.
export const AREA_GUIDES = [
  {
    ilce: 'Muratpaşa', slug: 'muratpasa', slugEn: 'muratpasa', icon: '🏙️',
    tr: {
      title: 'Muratpaşa ve Lara Bölge Rehberi', short: 'Kaleiçi, Lara, Şirinyalı ve Fener: şehrin merkezi, plajları ve en köklü yaşam alanları.',
      html: `<p>Muratpaşa, Antalya’nın merkez ilçesidir. Tarihi Kaleiçi, Hadrian Kapısı ve Yat Limanı burada; doğuya doğru Lara sahiline kadar uzanan geniş bir yaşam alanı sunar. ACC Plaza da Muratpaşa’nın Yeşilbahçe Mahallesi’ndedir.</p>
<h2>Öne çıkan mahalleler</h2><ul class="ticks"><li><b>Lara, Güzeloba, Şirinyalı, Fener:</b> Sahile yakın, site içi yaşamın ve yeni projelerin yoğun olduğu bölgeler. Eski Lara Yolu’nda falezlerin üzerindeki <a href="/projeler/la-mare-lara-sirinyali/">La Mare Lara</a>, deniz manzaralı 3+1 dairelerden ve sakinlere özel SPA’dan oluşuyor.</li><li><b>Yeşilbahçe, Kızıltoprak, Gebizli:</b> Şehir içi, toplu taşımaya ve hizmetlere yakın, oturmuş mahalleler. Yeşilbahçe’de Çınarlı Caddesi üzerindeki aidatsız site <a href="/projeler/avion-lara-yesilbahce/">Avion Lara</a>’da açık ve kapalı havuzlu 2+1’den 5+1 dubleks dairelere kadar seçenekler var.</li><li><b>Kaleiçi ve çevresi:</b> Tarihi doku; butik otel ve kısa dönem kiralama yatırımcılarının ilgisini çeker.</li><li><b>Zerdalilik ve Işıklar:</b> Kaleiçi’ne ve sahile yürüme mesafesinde merkez mahalleler. Havuzlu butik proje <a href="/projeler/looks-vita-zerdalilik/">Looks Vita Zerdalilik</a>’te 2+1 daireler 7.000.000 TL’den, 3+1 dubleksler 10.500.000 TL’den satışta.</li></ul>
<h2>Yaşam</h2><p>Lara plajları, Düden Şelalesi’nin denize döküldüğü Karpuzkaldıran, alışveriş merkezleri, özel hastaneler ve okullar ilçe içinde. Havalimanına ve şehir merkezine kısa sürüşle ulaşılır.</p>
<h2>Kimler için</h2><p>Şehir hayatının içinde, denize yakın yaşamak isteyen aileler, emekliler ve kiralama getirisi arayan yatırımcılar için.</p>`,
    },
    en: {
      title: 'Muratpaşa & Lara Area Guide', short: 'Kaleiçi, Lara, Şirinyalı and Fener: the city centre, its beaches and most established neighbourhoods.',
      html: `<p>Muratpaşa is Antalya’s central district. The historic old town of Kaleiçi, Hadrian’s Gate and the old harbour are here, and the district stretches east to the Lara coastline. Our ACC Plaza office is in Muratpaşa’s Yeşilbahçe neighbourhood.</p>
<h2>Key neighbourhoods</h2><ul class="ticks"><li><b>Lara, Güzeloba, Şirinyalı, Fener:</b> close to the beach, with many complexes and new developments.</li><li><b>Yeşilbahçe, Kızıltoprak, Gebizli:</b> established urban neighbourhoods close to public transport and services.</li><li><b>Kaleiçi and surroundings:</b> historic character, popular with boutique hotel and short-let investors.</li></ul>
<h2>Lifestyle</h2><p>Lara beaches, the Lower Düden Waterfall at Karpuzkaldıran, shopping malls, private hospitals and schools are all within the district, with a short drive to the airport and city centre.</p>
<h2>Who it suits</h2><p>Families, retirees and rental investors who want city living close to the sea.</p>`,
    },
    ru: {
      title: 'Муратпаша и Лара: гид по району', short: 'Калеичи, Лара, Ширинъялы и Фенер: центр города, пляжи и самые обжитые кварталы.',
      html: `<p>Муратпаша — центральный район Анталии. Здесь исторический старый город Калеичи, Адриановы ворота и старая гавань, а на восток район тянется до побережья Лары. Наш офис ACC Plaza находится в квартале Ешильбахче, Муратпаша.</p>
<h2>Главные кварталы</h2><ul class="ticks"><li><b>Лара, Гюзелоба, Ширинъялы, Фенер:</b> рядом с пляжем, много комплексов и новых проектов.</li><li><b>Ешильбахче, Кызылтопрак, Гебизли:</b> обжитые городские кварталы рядом с транспортом и сервисами.</li><li><b>Калеичи и окрестности:</b> исторический характер, интерес инвесторов в бутик-отели и краткосрочную аренду.</li></ul>
<h2>Образ жизни</h2><p>Пляжи Лары, Нижний водопад Дюден у Карпузкалдыран, торговые центры, частные больницы и школы — всё в пределах района, аэропорт и центр города рядом.</p>
<h2>Кому подходит</h2><p>Семьям, пенсионерам и инвесторам в аренду, которые хотят жить в городе у моря.</p>`,
    },
  },
  {
    ilce: 'Konyaaltı', slug: 'konyaalti', slugEn: 'konyaalti', icon: '🏖️',
    tr: {
      title: 'Konyaaltı Bölge Rehberi', short: 'Uzun sahili, dağ manzarası ve sahil parkıyla Antalya’nın batı yakası.',
      html: `<p>Konyaaltı, şehrin batısında, Beydağları’na bakan uzun çakıl sahiliyle bilinir. Sahil boyunca uzanan Beach Park, yürüyüş ve bisiklet yolları, kafe ve restoranlar bölgenin yaşam merkezidir.</p>
<h2>Öne çıkan mahalleler</h2><ul class="ticks"><li><b>Liman, Hurma, Sarısu:</b> Sahile yakın, yeni konut projelerinin yoğun olduğu bölgeler.</li><li><b>Uncalı, Arapsuyu, Altınkum:</b> Şehir hizmetlerine ve Akdeniz Üniversitesi’ne yakın, yerleşik mahalleler.</li></ul>
<h2>Yaşam</h2><p>Plaj, Antalya Akvaryumu, Olbia Sahili, Akdeniz Üniversitesi ve hastanesi ilçe içinde. Dağ ile deniz arasında, yazın canlı, kışın sakin bir yaşam sunar.</p>
<h2>Kimler için</h2><p>Denize yürüme mesafesinde yaşamak isteyen aileler, emekliler ve hem oturum hem kiralama hedefleyen yabancı alıcılar için.</p>`,
    },
    en: {
      title: 'Konyaaltı Area Guide', short: 'Antalya’s west side, with a long beach, mountain views and a seafront park.',
      html: `<p>Konyaaltı lies west of the centre and is known for its long pebble beach facing the Beydağları mountains. Beach Park, with walking and cycling paths, cafés and restaurants, is the heart of daily life.</p>
<h2>Key neighbourhoods</h2><ul class="ticks"><li><b>Liman, Hurma, Sarısu:</b> close to the beach, with many new residential projects.</li><li><b>Uncalı, Arapsuyu, Altınkum:</b> established neighbourhoods near city services and Akdeniz University.</li></ul>
<h2>Lifestyle</h2><p>The beach, Antalya Aquarium, Olbia seafront, Akdeniz University and its hospital are all in the district: lively in summer, calm in winter, between the mountains and the sea.</p>
<h2>Who it suits</h2><p>Families, retirees and international buyers who want to live within walking distance of the sea, for residence or rental.</p>`,
    },
    ru: {
      title: 'Коньяалты: гид по району', short: 'Западная часть Анталии: длинный пляж, вид на горы и парк у моря.',
      html: `<p>Коньяалты расположен к западу от центра и известен длинным галечным пляжем с видом на горы Бейдаглары. Пляжный парк с пешеходными и велодорожками, кафе и ресторанами — центр повседневной жизни.</p>
<h2>Главные кварталы</h2><ul class="ticks"><li><b>Лиман, Хурма, Сарысу:</b> рядом с пляжем, много новых жилых проектов.</li><li><b>Унджалы, Арапсую, Алтынкум:</b> обжитые кварталы рядом с городскими сервисами и университетом Акдениз.</li></ul>
<h2>Образ жизни</h2><p>Пляж, аквариум Анталии, набережная Ольбия, университет Акдениз и его больница — всё в районе: оживлённо летом, спокойно зимой, между горами и морем.</p>
<h2>Кому подходит</h2><p>Семьям, пенсионерам и иностранным покупателям, которые хотят жить в пешей доступности от моря — для жизни или сдачи в аренду.</p>`,
    },
  },
  {
    ilce: 'Döşemealtı', slug: 'dosemealti', slugEn: 'dosemealti', icon: '🌿',
    tr: {
      title: 'Döşemealtı Bölge Rehberi', short: 'Bahçeli müstakil evler ve villalar; şehre yakın, sakin ve yeşil.',
      html: `<p>Döşemealtı, şehrin kuzeyinde, Toros eteklerinde yer alan sakin ve yeşil bir ilçedir. Geniş arsalar, bahçeli müstakil evler ve villa projeleriyle öne çıkar; yazları sahile göre daha serin olması da tercih sebebidir.</p>
<h2>Öne çıkan mahalleler</h2><ul class="ticks"><li><b>Altınkale, Yeşilbayır, Kovanlık:</b> Villa ve müstakil ev projelerinin yoğunlaştığı bölgeler. ACC HOMES’un yetkili satış ofisi olduğu Antalle Concept Houses da Altınkale’dedir.</li><li><b>Ilıca, Bahçeyaka:</b> Kırsal dokulu, geniş parselli bölgeler.</li></ul>
<h2>Yaşam</h2><p>Antalya Bilim Üniversitesi, okullar ve günlük ihtiyaç noktaları ilçede; şehir merkezine ve Konyaaltı sahiline araçla ulaşılır.</p>
<h2>Kimler için</h2><p>Bahçeli, havuzlu, kendi müstakil evinde yaşamak isteyen aileler ve 12 ay oturum düşünen alıcılar için.</p>`,
    },
    en: {
      title: 'Döşemealtı Area Guide', short: 'Detached homes and villas with gardens: calm, green and close to the city.',
      html: `<p>Döşemealtı is a calm, green district north of the city at the foot of the Taurus Mountains. It is known for large plots, detached homes with gardens and villa projects, and its summers are cooler than on the coast.</p>
<h2>Key neighbourhoods</h2><ul class="ticks"><li><b>Altınkale, Yeşilbayır, Kovanlık:</b> where most villa and detached house projects are. Antalle Concept Houses, for which ACC HOMES is the authorised sales office, is in Altınkale.</li><li><b>Ilıca, Bahçeyaka:</b> rural character and large plots.</li></ul>
<h2>Lifestyle</h2><p>Antalya Bilim University, schools and everyday amenities are in the district, with the city centre and Konyaaltı beach a drive away.</p>
<h2>Who it suits</h2><p>Families who want their own detached home with a garden and pool, and buyers planning to live in Antalya all year round.</p>`,
    },
    ru: {
      title: 'Дёшемеалты: гид по району', short: 'Частные дома и виллы с садом: спокойно, зелено и близко к городу.',
      html: `<p>Дёшемеалты — спокойный зелёный район к северу от города у подножия гор Тавр. Он известен большими участками, частными домами с садом и проектами вилл; лето здесь прохладнее, чем на побережье.</p>
<h2>Главные кварталы</h2><ul class="ticks"><li><b>Алтынкале, Ешильбайыр, Кованлык:</b> здесь большинство проектов вилл и частных домов. В Алтынкале находится Antalle Concept Houses, официальным офисом продаж которого является ACC HOMES.</li><li><b>Ылыджа, Бахчеяка:</b> сельский характер и большие участки.</li></ul>
<h2>Образ жизни</h2><p>Университет Antalya Bilim, школы и повседневная инфраструктура — в районе; до центра города и пляжа Коньяалты — на машине.</p>
<h2>Кому подходит</h2><p>Семьям, которые хотят собственный дом с садом и бассейном, и тем, кто планирует жить в Анталии круглый год.</p>`,
    },
  },
  {
    ilce: 'Kepez', slug: 'kepez', slugEn: 'kepez', icon: '🏘️',
    tr: {
      title: 'Kepez Bölge Rehberi', short: 'Antalya’nın en kalabalık ilçesi: uygun fiyatlı konut ve güçlü kira talebi.',
      html: `<p>Kepez, nüfus bakımından Antalya’nın en büyük ilçesidir. Şehrin kuzeyinde, merkeze bağlı geniş bir yerleşim alanıdır; kentsel dönüşüm ve yeni konut projeleri bölgenin yüzünü değiştirmektedir.</p>
<h2>Öne çıkan bölgeler</h2><ul class="ticks"><li><b>Varsak, Göksu, Kuzeyyaka:</b> Yeni konut projelerinin arttığı, aileler için uygun bölgeler.</li><li><b>Düden ve çevresi:</b> Yukarı Düden Şelalesi ve parkıyla yeşil alanlara yakın mahalleler.</li></ul>
<h2>Yaşam</h2><p>Okullar, pazarlar, toplu taşıma ve günlük hizmetler yaygın; tramvay hattıyla merkeze bağlantı vardır.</p>
<h2>Kimler için</h2><p>Bütçesini verimli kullanmak isteyen aileler ve uzun dönem kiralama getirisi arayan yatırımcılar için.</p>`,
    },
    en: {
      title: 'Kepez Area Guide', short: 'Antalya’s most populous district: more affordable homes and strong rental demand.',
      html: `<p>Kepez is Antalya’s largest district by population: a broad residential area north of the centre, being reshaped by urban renewal and new housing projects.</p>
<h2>Key areas</h2><ul class="ticks"><li><b>Varsak, Göksu, Kuzeyyaka:</b> growing numbers of new residential projects, popular with families.</li><li><b>Düden and surroundings:</b> neighbourhoods close to the Upper Düden Waterfall and park.</li></ul>
<h2>Lifestyle</h2><p>Schools, markets, public transport and daily services are everywhere, with a tram connection to the centre.</p>
<h2>Who it suits</h2><p>Families who want good value and investors looking for long-term rental demand.</p>`,
    },
    ru: {
      title: 'Кепез: гид по району', short: 'Самый населённый район Анталии: более доступное жильё и высокий спрос на аренду.',
      html: `<p>Кепез — крупнейший по населению район Анталии: обширная жилая зона к северу от центра, которая меняется благодаря реновации и новым жилым проектам.</p>
<h2>Главные кварталы</h2><ul class="ticks"><li><b>Варсак, Гёксу, Кузейяка:</b> всё больше новых жилых проектов, популярны у семей.</li><li><b>Дюден и окрестности:</b> кварталы рядом с Верхним водопадом Дюден и парком.</li></ul>
<h2>Образ жизни</h2><p>Школы, рынки, общественный транспорт и сервисы повсюду, трамвай до центра.</p>
<h2>Кому подходит</h2><p>Семьям, которым важна выгодная цена, и инвесторам, рассчитывающим на долгосрочный спрос на аренду.</p>`,
    },
  },
  {
    ilce: 'Aksu', slug: 'aksu-altintas', slugEn: 'aksu-altintas', icon: '✈️',
    tr: {
      title: 'Aksu ve Altıntaş Bölge Rehberi', short: 'Lara’nın doğusunda, havalimanına yakın ve en hızlı gelişen bölge: Altıntaş ve Kundu.',
      html: `<p>Aksu, Lara’nın doğusunda yer alır ve son yıllarda Antalya’nın en hızlı gelişen bölgelerinden biri hâline gelmiştir. Özellikle Altıntaş, havuzlu site projeleri ve yeni yapı konutlarıyla yerli ve yabancı alıcıların gündemindedir.</p>
<h2>Öne çıkan bölgeler</h2><ul class="ticks"><li><b>Altıntaş:</b> Yeni konut projelerinin merkezi. ACC HOMES’un yetkili satış ofisi olduğu Prime Lara projesinden Lara plajlarına yaklaşık 3 km, havalimanına yaklaşık 5 km mesafe vardır. Havuzlu butik site <a href="/projeler/looks-plus-altintas/">Looks Plus Altıntaş</a>’ta swim-up daireler dahil 1+1’ler 4.950.000 TL’den satışta.</li><li><b>Kundu:</b> Otel bölgesi ve sahil; denize yakın konut arayanlar için.</li></ul>
<h2>Yaşam</h2><p>Perge Antik Kenti, sahiller ve havalimanı yakınında; yeni okul, market ve sosyal alanlar bölgeyle birlikte gelişiyor.</p>
<h2>İmar planı</h2><p>Altıntaş, Çalkaya Bölgesi Kentsel Dönüşüm ve Gelişim Proje Alanı’nın içindedir; 1/1000 uygulama imar planı yürürlükte, 2018 parselasyonu ise 2026’da yargı kararıyla iptal edildi. Harita, kent meydanı, alan kullanımları ve emsal için <a href="/blog/altintas-imar-plani-calkaya/">Altıntaş imar planı</a> yazımıza bakın.</p>
${altintasYakin('tr')}
<h2>Kimler için</h2><p>Yeni yapı ve site içi yaşam isteyen aileler, sık seyahat edenler ve değer artışı hedefleyen yatırımcılar için.</p>`,
    },
    en: {
      title: 'Aksu & Altıntaş Area Guide', short: 'East of Lara, close to the airport and fast growing: Altıntaş and Kundu.',
      html: `<p>Aksu lies east of Lara and has become one of Antalya’s fastest-developing areas. Altıntaş in particular attracts local and international buyers with new-build homes in complexes with pools.</p>
<h2>Key areas</h2><ul class="ticks"><li><b>Altıntaş:</b> the hub of new residential projects. From Prime Lara, for which ACC HOMES is the authorised sales office, Lara beaches are about 3 km and the airport about 5 km away.</li><li><b>Kundu:</b> the hotel zone and coastline, for buyers who want to be close to the sea.</li></ul>
<h2>Lifestyle</h2><p>Close to the ancient city of Perge, the beaches and the airport, with new schools, shops and amenities developing alongside the area.</p>
<h2>Zoning plan</h2><p>Altıntaş lies within the Çalkaya Urban Transformation and Development Area; its 1/1000 zoning plan is in force, while the 2018 parcellation was annulled by a court in 2026. See our <a href="/en/blog/altintas-imar-plani-calkaya/">Altıntaş zoning plan</a> article for the map and land uses.</p>
${altintasYakin('en')}
<h2>Who it suits</h2><p>Families who want a new build in a complex, frequent travellers and investors looking for capital growth.</p>
<p>For prices, rental demand and a buyer’s checklist, see our full guide to <a href="/en/altintas-guide/">real estate in Altıntaş</a>. For a wider view, read our <a href="/en/blog/antalyada-gayrimenkul-yatirimi-bolgeler-ve-stratejiler/">Antalya property investment guide</a>.</p>`,
    },
    ru: {
      title: 'Аксу и Алтынташ: гид по району', short: 'К востоку от Лары, рядом с аэропортом и быстро растёт: Алтынташ и Кунду.',
      html: `<p>Аксу расположен к востоку от Лары и стал одним из самых быстро развивающихся районов Анталии. Особенно Алтынташ привлекает местных и иностранных покупателей новостройками в комплексах с бассейном.</p>
<h2>Главные районы</h2><ul class="ticks"><li><b>Алтынташ:</b> центр новых жилых проектов. От проекта Prime Lara, официальным офисом продаж которого является ACC HOMES, до пляжей Лары около 3 км, до аэропорта около 5 км.</li><li><b>Кунду:</b> отельная зона и побережье — для тех, кто хочет жить ближе к морю.</li></ul>
<h2>Образ жизни</h2><p>Рядом античный город Перге, пляжи и аэропорт; вместе с районом развиваются новые школы, магазины и инфраструктура.</p>
<h2>План застройки</h2><p>Алтынташ входит в зону городской трансформации и развития Чалкая; план застройки 1/1000 действует, а межевание 2018 года отменено судом в 2026 году.</p>
${altintasYakin('ru')}
<h2>Кому подходит</h2><p>Семьям, которые хотят новостройку в комплексе, тем, кто часто летает, и инвесторам, ориентированным на рост стоимости капитала.</p>`,
    },
  },
  {
    ilce: 'Kemer', slug: 'kemer', slugEn: 'kemer', icon: '⛰️',
    tr: {
      title: 'Kemer Bölge Rehberi', short: 'Dağlarla deniz arasında; Göynük, Beldibi, Çamyuva ve Tekirova.',
      html: `<p>Kemer, Antalya merkezine yaklaşık 40 km uzaklıkta, Toros Dağları ile Akdeniz arasında uzanan bir tatil ve yaşam bölgesidir. Berrak koyları, marinası ve doğasıyla bilinir.</p>
<h2>Öne çıkan bölgeler</h2><ul class="ticks"><li><b>Kemer merkez:</b> Marina, çarşı ve sahil yürüyüş yolu.</li><li><b>Göynük, Beldibi, Çamyuva, Tekirova, Kiriş:</b> Denize yakın, doğayla iç içe sakin yerleşimler.</li></ul>
<h2>Yaşam</h2><p>Olimpos Teleferiği ile Tahtalı Dağı, antik Phaselis ve Olimpos, yürüyüş parkurları ve koylar bölgenin öne çıkanlarıdır.</p>
<h2>Kimler için</h2><p>Doğa ve deniz içinde, şehir kalabalığından uzak bir yazlık ya da yaşam alanı arayanlar için.</p>`,
    },
    en: {
      title: 'Kemer Area Guide', short: 'Between the mountains and the sea: Göynük, Beldibi, Çamyuva and Tekirova.',
      html: `<p>Kemer, about 40 km from central Antalya, stretches between the Taurus Mountains and the Mediterranean. It is known for clear bays, its marina and unspoilt nature.</p>
<h2>Key areas</h2><ul class="ticks"><li><b>Kemer centre:</b> the marina, bazaar and seafront promenade.</li><li><b>Göynük, Beldibi, Çamyuva, Tekirova, Kiriş:</b> quiet settlements close to the sea and nature.</li></ul>
<h2>Lifestyle</h2><p>Highlights include the Olympos cable car up Mount Tahtalı, ancient Phaselis and Olympos, hiking trails and bays.</p>
<h2>Who it suits</h2><p>Buyers looking for a holiday or permanent home surrounded by nature and sea, away from the city bustle.</p>`,
    },
    ru: {
      title: 'Кемер: гид по району', short: 'Между горами и морем: Гёйнюк, Бельдиби, Чамьюва и Текирова.',
      html: `<p>Кемер, примерно в 40 км от центра Анталии, тянется между горами Тавр и Средиземным морем. Он известен чистыми бухтами, мариной и нетронутой природой.</p>
<h2>Главные районы</h2><ul class="ticks"><li><b>Центр Кемера:</b> марина, базар и набережная.</li><li><b>Гёйнюк, Бельдиби, Чамьюва, Текирова, Кириш:</b> тихие посёлки рядом с морем и природой.</li></ul>
<h2>Образ жизни</h2><p>Канатная дорога Олимпос на гору Тахталы, античные Фаселис и Олимпос, пешие маршруты и бухты.</p>
<h2>Кому подходит</h2><p>Тем, кто ищет дом для отдыха или постоянной жизни среди природы и у моря, вдали от городской суеты.</p>`,
    },
  },
  {
    ilce: 'Serik', slug: 'serik-belek-kadriye', slugEn: 'serik-belek-kadriye', icon: '⛳',
    tr: {
      title: 'Serik, Belek ve Kadriye Bölge Rehberi', short: 'Golf sahaları, tatil köyleri ve sahil: Belek, Kadriye ve Boğazkent.',
      html: `<p>Serik, Antalya’nın doğusunda, Türkiye’nin golf merkezi olarak bilinen Belek’i barındıran ilçedir. Belek ve Kadriye, golf sahaları, büyük tatil köyleri ve uzun kumsallarıyla öne çıkar.</p>
<h2>Öne çıkan bölgeler</h2><ul class="ticks"><li><b>Belek ve Kadriye:</b> Golf sahalarına ve The Land of Legends tema parkına yakın villa ve konut projeleri.</li><li><b>Boğazkent:</b> Daha sakin, sahile yakın bir yerleşim.</li></ul>
<h2>Yaşam</h2><p>Aspendos Antik Tiyatrosu, golf kulüpleri, uzun kumsallar ve tatil köyleri; havalimanına doğu yönünden kolay ulaşım.</p>
<h2>Kimler için</h2><p>Golf ve tatil yaşamı isteyenler, yazlık ev arayanlar ve turizm odaklı kiralama düşünen yatırımcılar için.</p>`,
    },
    en: {
      title: 'Serik, Belek & Kadriye Area Guide', short: 'Golf courses, resorts and beaches: Belek, Kadriye and Boğazkent.',
      html: `<p>Serik, east of Antalya, is home to Belek, known as Türkiye’s golf capital. Belek and Kadriye stand out for their golf courses, large resorts and long sandy beaches.</p>
<h2>Key areas</h2><ul class="ticks"><li><b>Belek and Kadriye:</b> villa and apartment projects near the golf courses and The Land of Legends theme park.</li><li><b>Boğazkent:</b> a quieter settlement close to the beach.</li></ul>
<h2>Lifestyle</h2><p>The ancient theatre of Aspendos, golf clubs, long beaches and resorts, with easy access to the airport from the east.</p>
<h2>Who it suits</h2><p>Golf and holiday lovers, second-home buyers and investors considering tourism-focused rentals.</p>`,
    },
    ru: {
      title: 'Серик, Белек и Кадрие: гид по району', short: 'Гольф-поля, курорты и пляжи: Белек, Кадрие и Богазкент.',
      html: `<p>В Серике, к востоку от Анталии, находится Белек — гольф-столица Турции. Белек и Кадрие выделяются гольф-полями, крупными курортами и длинными песчаными пляжами.</p>
<h2>Главные районы</h2><ul class="ticks"><li><b>Белек и Кадрие:</b> проекты вилл и квартир рядом с гольф-полями и парком The Land of Legends.</li><li><b>Богазкент:</b> более тихий посёлок у пляжа.</li></ul>
<h2>Образ жизни</h2><p>Античный театр Аспендос, гольф-клубы, длинные пляжи и курорты, удобный выезд к аэропорту с востока.</p>
<h2>Кому подходит</h2><p>Любителям гольфа и отдыха, покупателям второго дома и инвесторам в туристическую аренду.</p>`,
    },
  },
];
