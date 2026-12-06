import { konyaaltiYakin } from './yakin-bolgeler.mjs';
import { dosemealtiYakin } from './dosemealti-yakin.mjs';
// Mahalle rehberleri (TR + EN). Fiyat/getiri rakamı yok; doğrulanabilir genel bilgi + SSS (FAQPage schema).
// parent: areas.mjs içindeki ilçe rehberinin slug'ı.
const FQ_FOREIGN = {
  tr: ['Yabancılar bu mahallede ev alabilir mi?', 'Yabancıların tapu alımı genel olarak mümkündür; ancak bazı mahalleler dönemsel olarak yabancıların ikamet kaydına kapatılabilir. Oturum izni planlıyorsanız alımdan önce mahallenin güncel durumunu birlikte kontrol ediyoruz.'],
  en: ['Can foreigners buy property here?', 'Foreigners can generally buy title deeds, but some neighbourhoods are periodically closed to residence registration for foreigners. If you plan a residence permit, we check the neighbourhood’s current status with you before you buy.'],
  ru: ['Может ли иностранец купить здесь недвижимость?', 'Как правило, иностранцы могут оформить тапу, но некоторые кварталы периодически закрываются для регистрации ВНЖ иностранцев. Если вы планируете ВНЖ, до покупки мы вместе проверим текущий статус квартала.'],
};
const FQ_PRICE = {
  tr: ['Bu mahallede fiyatlar ne kadar?', 'Fiyatlar binanın yaşı, denize uzaklık, kat, manzara ve site olanaklarına göre çok değişiyor. Size bölgedeki gerçekleşmiş satışlara dayanan güncel bir emsal analizi hazırlayabiliriz.'],
  en: ['What do properties cost here?', 'Prices vary widely with building age, distance to the sea, floor, view and complex facilities. We can prepare a current comparables analysis based on completed sales in the area.'],
  ru: ['Сколько стоит недвижимость в этом квартале?', 'Цены сильно зависят от возраста дома, расстояния до моря, этажа, вида и инфраструктуры комплекса. Мы подготовим актуальный анализ по реальным сделкам в районе.'],
};
export const MAHALLELER = [
  {
    slug: 'lara-guzeloba', parent: 'muratpasa', ilce: 'Muratpaşa', icon: '🏖️',
    tr: {
      name: 'Lara ve Güzeloba', title: 'Lara ve Güzeloba Mahalle Rehberi', short: 'Kumsal, Düden Şelalesi ve havalimanına yakınlık: Antalya’nın doğu sahilinde site içi yaşam.',
      html: `<p>Lara, Antalya’nın doğu sahil şeridinin adıdır; Güzeloba ise bu hattın en büyük konut mahallelerinden biridir. Bölge, kumsalıyla bilinen Lara Plajı, Düden Şelalesi’nin denize döküldüğü Karpuzkaldıran falezleri ve havalimanına kısa sürüş mesafesiyle öne çıkar.</p>
<h2>Yaşam</h2><ul class="ticks"><li>Lara Plajı ve sahil boyunca uzanan oteller, restoranlar ve plaj kulüpleri.</li><li>Havuzlu ve güvenlikli siteler, müstakil villalar ve yeni projeler bir arada.</li><li>Okullar, özel hastaneler ve alışveriş merkezleri kısa mesafede; şehir merkezi ve havalimanı arasında konum.</li></ul>
<h2>Kimler için uygun?</h2><p>Denize yakın, site içinde yaşamak isteyen aileler; havalimanına yakınlık arayan sık seyahat edenler ve yabancı yerleşimciler. Kiralık talebi yıl boyu devam eder.</p>
<h2>Alırken dikkat</h2><p>Lara’da aynı sokakta bile fiyatlar binanın yaşına, denize uzaklığa ve site olanaklarına göre belirgin şekilde değişir. Uçuş rotasına yakın sokaklarda ses düzeyini yerinde kontrol etmenizi öneririz.</p>
<h2>Yakında neler var</h2><ul class="ticks"><li><b>Sağlık:</b> Özel Anatolia Hospital Lara, Güzeloba’da (2246. Sokak).</li><li><b>Toplu ulaşım:</b> FL82 otobüs hattı Lara, Fener ve Güzeloba’yı birbirine bağlar. Havalimanı tramvayı (T1A) Meydan durağından geçer.</li><li><b>Okullar:</b> İSTEK Lara, Düşünür Koleji ve Teori Koleji (anaokulundan liseye), Taç Koleji (anaokulu–ortaokul), Mürekkep Okulları (ilkokul–ortaokul), Altınçağ Koleji ve Altın Kanatlar (lise) Güzeloba’dadır. Bilfen Anaokulu Barınaklar Bulvarı üzerinde (No:163/B). Mahallede 10’dan fazla özel anaokulu var.</li></ul><p class="srcs">Okul listesi: okul.com.tr ve MEB kurum kayıtları, Muratpaşa özel okulları, Aralık 2026. Listede yalnızca özel okullar var; kayıt, kontenjan ve ücret için okulla görüşün.</p>
<h2>Güzeloba konut fiyatları (Kasım 2026)</h2><ul class="ticks"><li>Satılık konut ortalama m² fiyatı: <b>78.042 TL</b> (Muratpaşa ortalaması 59.181 TL)</li><li>Ortalama ilan fiyatı: 8.974.830 TL</li><li>Son 12 ayda değişim: %23,6</li><li>Kira ile geri dönüş süresi: yaklaşık 15 yıl (brüt kira getirisi %6,78)</li></ul><p class="srcs">Kaynak: Emlakjet emlak piyasası, Muratpaşa satılık daire, Kasım 2026. Rakamlar ilan fiyatlarıdır, gerçekleşen satış fiyatı değildir; geçmiş değişim gelecek için vaat değildir. Mülkünüz için emsal analizini ücretsiz yapıyoruz.</p>`,
      faq: [['Lara’dan havalimanına ne kadar sürede gidilir?', 'Trafik durumuna göre değişmekle birlikte Lara ve Güzeloba, Antalya Havalimanı’na şehrin en yakın konut bölgeleri arasındadır; çoğu noktadan kısa bir sürüş mesafesindedir.'], FQ_FOREIGN.tr, FQ_PRICE.tr],
    },
    en: {
      name: 'Lara & Güzeloba', title: 'Lara & Güzeloba Neighbourhood Guide', short: 'Sandy beach, Düden Waterfall and quick airport access: gated living on Antalya’s eastern coast.',
      html: `<p>Lara is the name of Antalya’s eastern coastline, and Güzeloba is one of its largest residential neighbourhoods. The area is known for sandy Lara Beach, the Karpuzkaldıran cliffs where the Düden Waterfall meets the sea, and a short drive to the airport.</p>
<h2>Living here</h2><ul class="ticks"><li>Lara Beach with hotels, restaurants and beach clubs along the coast.</li><li>Gated complexes with pools and security, detached villas and new projects side by side.</li><li>Schools, private hospitals and malls nearby; located between the city centre and the airport.</li></ul>
<h2>Who it suits</h2><p>Families who want to live near the sea in a complex, frequent travellers who value airport access, and foreign residents. Rental demand continues year-round.</p>
<h2>What to check</h2><p>Prices in Lara can differ sharply even on the same street, depending on building age, distance to the sea and facilities. On streets near the flight path, check noise levels in person.</p>
<h2>What is nearby</h2><ul class="ticks"><li><b>Healthcare:</b> Anatolia Hospital Lara, in Güzeloba (2246. Sokak).</li><li><b>Public transport:</b> bus line FL82 links Lara, Fener and Güzeloba. The airport tram (T1A) passes through the Meydan stop.</li><li><b>Schools:</b> İSTEK Lara, Düşünür College and Teori College (kindergarten to high school), Taç College (kindergarten to middle school), Mürekkep Schools (primary and middle school), Altınçağ College and Altın Kanatlar (high school) are in Güzeloba. Bilfen Kindergarten is on Barınaklar Boulevard (No. 163/B), and there are more than 10 private kindergartens in the neighbourhood.</li></ul><p class="srcs">School list: okul.com.tr and Ministry of Education records, private schools in Muratpaşa, December 2026. Private schools only; contact the school for admission, places and fees.</p>
<h2>Güzeloba property prices (November 2026)</h2><ul class="ticks"><li>Average asking price per m²: <b>TRY 78,042</b> (Muratpaşa average TRY 59,181)</li><li>Average asking price: TRY 8,974,830</li><li>Change over 12 months: 23.6%</li><li>Rental payback: about 15 years (gross yield 6.78%)</li></ul><p class="srcs">Source: Emlakjet market data, Muratpaşa apartments for sale, November 2026. Figures are asking prices, not completed sales; past change is not a promise of future growth. We prepare a free comparable-sales analysis for your property.</p>`,
      faq: [['How far is Lara from the airport?', 'It depends on traffic, but Lara and Güzeloba are among the closest residential areas to Antalya Airport, a short drive from most addresses.'], FQ_FOREIGN.en, FQ_PRICE.en],
    },
    ru: {
      name: 'Лара и Гюзелоба', title: 'Лара и Гюзелоба: гид по кварталу', short: 'Песчаный пляж, водопад Дюден и близость аэропорта: жизнь в комплексах на восточном побережье Анталии.',
      html: `<p>Лара — восточное побережье Анталии, а Гюзелоба — один из её крупнейших жилых кварталов. Район известен песчаным пляжем Лара, скалами Карпузкалдыран, где водопад Дюден впадает в море, и близостью аэропорта.</p>
<h2>Жизнь в районе</h2><ul class="ticks"><li>Пляж Лара с отелями, ресторанами и бич-клубами.</li><li>Комплексы с бассейном и охраной, отдельные виллы и новые проекты рядом.</li><li>Школы, частные больницы и торговые центры поблизости; между центром города и аэропортом.</li></ul>
<h2>Кому подходит</h2><p>Семьям, которые хотят жить у моря в комплексе, тем, кто часто летает, и иностранцам. Спрос на аренду сохраняется круглый год.</p>
<h2>Что проверить</h2><p>Цены в Ларе могут сильно отличаться даже на одной улице — в зависимости от возраста дома, расстояния до моря и инфраструктуры. На улицах под траекторией полётов проверьте уровень шума на месте.</p>
<h2>Что рядом</h2><ul class="ticks"><li><b>Медицина:</b> частная больница Anatolia Hospital Lara в Гюзелобе (2246. Sokak).</li><li><b>Транспорт:</b> автобус FL82 связывает Лару, Фенер и Гюзелобу. Трамвай в аэропорт (T1A) проходит через остановку Мейдан.</li><li><b>Школы:</b> в Гюзелобе находятся İSTEK Lara, колледжи Düşünür и Teori (от детского сада до лицея), колледж Taç (детский сад – средняя школа), Mürekkep (начальная и средняя школа), колледж Altınçağ и Altın Kanatlar (лицей). Детский сад Bilfen — на бульваре Барынаклар (№ 163/B); всего в квартале более 10 частных детских садов.</li></ul><p class="srcs">Список школ: okul.com.tr и реестр Министерства образования, частные школы Муратпаши, декабрь 2026. Только частные школы; о приёме, местах и стоимости уточняйте в самой школе.</p>
<h2>Цены на жильё: Гюзелоба (ноябрь 2026)</h2><ul class="ticks"><li>Средняя цена предложения за м²: <b>78 042 TL</b> (в среднем по Муратпаше 59 181 TL)</li><li>Средняя цена объявления: 8 974 830 TL</li><li>Изменение за 12 месяцев: +23,6%</li><li>Окупаемость за счёт аренды: около 15 лет (валовая доходность 6,78%)</li></ul><p class="srcs">Источник: Emlakjet, рыночные данные по продаже квартир в Муратпаше, ноябрь 2026. Это цены объявлений, а не сделок; прошлая динамика не является обещанием будущего роста. Бесплатно подготовим анализ по аналогам для вашего объекта.</p>`,
      faq: [['Как далеко Лара от аэропорта?', 'Зависит от трафика, но Лара и Гюзелоба — одни из ближайших к аэропорту Анталии жилых районов, большинство адресов в нескольких минутах езды.'], FQ_FOREIGN.ru, FQ_PRICE.ru],
    },
  },
  {
    slug: 'fener', parent: 'muratpasa', ilce: 'Muratpaşa', icon: '🌊',
    tr: {
      name: 'Fener', title: 'Fener Mahallesi Rehberi', short: 'Falezler, TerraCity ve Eski Lara Yolu: Muratpaşa’nın en çok talep gören mahallelerinden biri.',
      html: `<p>Fener, Muratpaşa’nın Lara tarafında, falezler boyunca uzanan köklü bir mahalle. Eski Lara Yolu’ndaki yürüyüş ve bisiklet parkurları, falezlerden denize girme imkânı, TerraCity ve Beyaz Dünya çevresindeki alışveriş ve restoranlar bölgenin günlük hayatını belirliyor.</p>
<h2>Konut yapısı</h2><ul class="ticks"><li>Falez hattında geniş metrekareli, deniz manzaralı köklü daireler.</li><li>Parsel bazında yükselen yeni projeler ve çatı dubleksleri.</li><li>Çok sayıda muayenehane ve ofis nedeniyle karma kullanım.</li></ul>
<h2>Kimler için uygun?</h2><p>Merkezde ama sakin bir yaşam isteyen aileler ve profesyoneller; nitelikli kiracı hedefleyen yatırımcılar. Doğru fiyatlanmış kiralık daireler hızlı işleme döner.</p>
<p>Ayrıntılı analiz için <a href="/blog/muratpasa-fener-sirinyali-bahcelievler-yatirim-rehberi/">Muratpaşa’nın merkez mahalleleri</a> yazımıza bakın.</p>
<h2>Yakında neler var</h2><ul class="ticks"><li><b>Sağlık:</b> Medical Park Antalya Hastanesi, Fener’de Tekelioğlu Caddesi üzerinde.</li><li><b>Alışveriş:</b> TerraCity ve Shemall Tekelioğlu Caddesi’nde, Laura AVM Bülent Ecevit Bulvarı’nda.</li><li><b>Toplu ulaşım:</b> FL82 otobüs hattı Lara, Fener ve Güzeloba’yı birbirine bağlar.</li><li><b>Okullar:</b> Lara Yediiklim Koleji (anaokulu–ortaokul), Lara Usre Okulları (anaokulu ve ilkokul), Kırmızı Çizgi Anadolu ve Fen Lisesi ile Antalya International College of Tourism (lise) Fener’dedir.</li></ul><p class="srcs">Okul listesi: okul.com.tr ve MEB kurum kayıtları, Muratpaşa özel okulları, Aralık 2026. Listede yalnızca özel okullar var; kayıt, kontenjan ve ücret için okulla görüşün.</p>
<h2>Fener konut fiyatları (Kasım 2026)</h2><ul class="ticks"><li>Satılık konut ortalama m² fiyatı: <b>85.222 TL</b> (Muratpaşa ortalaması 59.181 TL)</li><li>Ortalama ilan fiyatı: 13.635.520 TL</li><li>Son 12 ayda değişim: %24,0</li><li>Kira ile geri dönüş süresi: yaklaşık 16 yıl (brüt kira getirisi %6,32)</li></ul><p class="srcs">Kaynak: Emlakjet emlak piyasası, Muratpaşa satılık daire, Kasım 2026. Rakamlar ilan fiyatlarıdır, gerçekleşen satış fiyatı değildir; geçmiş değişim gelecek için vaat değildir. Mülkünüz için emsal analizini ücretsiz yapıyoruz.</p>`,
      faq: [['Fener’de deniz manzaralı daire bulunur mu?', 'Evet, özellikle falez hattındaki binalarda deniz manzaralı daireler var. Manzaranın hangi katlardan ve ne kadar süre korunacağını alım öncesi yerinde birlikte değerlendiriyoruz.'], FQ_FOREIGN.tr, FQ_PRICE.tr],
    },
    en: {
      name: 'Fener', title: 'Fener Neighbourhood Guide', short: 'Cliffs, TerraCity and the Old Lara Road: one of Muratpaşa’s most sought-after neighbourhoods.',
      html: `<p>Fener is an established neighbourhood on the Lara side of Muratpaşa, running along the cliffs. Walking and cycling paths on the Old Lara Road, swimming from the cliffs, and shopping and dining around TerraCity and Beyaz Dünya shape daily life.</p>
<h2>Housing</h2><ul class="ticks"><li>Spacious, established sea-view flats along the cliff line.</li><li>New plot-by-plot projects and rooftop duplexes.</li><li>Mixed use, with many medical practices and offices.</li></ul>
<h2>Who it suits</h2><p>Families and professionals who want a central but calm life, and investors targeting quality tenants. Well-priced rentals let quickly.</p>
<p>For a deeper look, see our article on <a href="/en/blog/muratpasa-fener-sirinyali-bahcelievler-yatirim-rehberi/">central Muratpaşa</a>.</p>
<h2>What is nearby</h2><ul class="ticks"><li><b>Healthcare:</b> Medical Park Antalya Hospital, on Tekelioğlu Caddesi in Fener.</li><li><b>Shopping:</b> TerraCity and Shemall on Tekelioğlu Caddesi, Laura mall on Bülent Ecevit Boulevard.</li><li><b>Public transport:</b> bus line FL82 links Lara, Fener and Güzeloba.</li><li><b>Schools:</b> Lara Yediiklim College (kindergarten to middle school), Lara Usre Schools (kindergarten and primary), Kırmızı Çizgi Anatolian and Science High Schools, and Antalya International College of Tourism (high school) are in Fener.</li></ul><p class="srcs">School list: okul.com.tr and Ministry of Education records, private schools in Muratpaşa, December 2026. Private schools only; contact the school for admission, places and fees.</p>
<h2>Fener property prices (November 2026)</h2><ul class="ticks"><li>Average asking price per m²: <b>TRY 85,222</b> (Muratpaşa average TRY 59,181)</li><li>Average asking price: TRY 13,635,520</li><li>Change over 12 months: 24.0%</li><li>Rental payback: about 16 years (gross yield 6.32%)</li></ul><p class="srcs">Source: Emlakjet market data, Muratpaşa apartments for sale, November 2026. Figures are asking prices, not completed sales; past change is not a promise of future growth. We prepare a free comparable-sales analysis for your property.</p>`,
      faq: [['Are there sea-view flats in Fener?', 'Yes, especially in buildings along the cliff line. Before buying, we assess on site from which floors the view is visible and how likely it is to last.'], FQ_FOREIGN.en, FQ_PRICE.en],
    },
    ru: {
      name: 'Фенер', title: 'Фенер: гид по кварталу', short: 'Скалы, TerraCity и Старая Ларинская дорога: один из самых востребованных кварталов Муратпаши.',
      html: `<p>Фенер — сложившийся квартал на ларинской стороне Муратпаши вдоль береговых скал. Пешеходные и велодорожки на Старой Ларинской дороге, купание со скал, магазины и рестораны у TerraCity и Beyaz Dünya формируют повседневную жизнь.</p>
<h2>Жильё</h2><ul class="ticks"><li>Просторные квартиры с видом на море вдоль линии скал.</li><li>Новые точечные проекты и пентхаусы-дуплексы.</li><li>Смешанная застройка: много медицинских кабинетов и офисов.</li></ul>
<h2>Кому подходит</h2><p>Семьям и специалистам, которые хотят жить в центре, но спокойно, и инвесторам, ориентированным на качественных арендаторов. Объекты по рыночной цене сдаются быстро.</p>
<h2>Что рядом</h2><ul class="ticks"><li><b>Медицина:</b> больница Medical Park Antalya на улице Текелиоглу в Фенере.</li><li><b>Покупки:</b> TerraCity и Shemall на улице Текелиоглу, ТЦ Laura на бульваре Бюлента Эджевита.</li><li><b>Транспорт:</b> автобус FL82 связывает Лару, Фенер и Гюзелобу.</li><li><b>Школы:</b> в Фенере находятся колледж Lara Yediiklim (детский сад – средняя школа), Lara Usre (детский сад и начальная школа), лицеи Kırmızı Çizgi (анатолийский и естественно-научный) и Antalya International College of Tourism (лицей).</li></ul><p class="srcs">Список школ: okul.com.tr и реестр Министерства образования, частные школы Муратпаши, декабрь 2026. Только частные школы; о приёме, местах и стоимости уточняйте в самой школе.</p>
<h2>Цены на жильё: Фенер (ноябрь 2026)</h2><ul class="ticks"><li>Средняя цена предложения за м²: <b>85 222 TL</b> (в среднем по Муратпаше 59 181 TL)</li><li>Средняя цена объявления: 13 635 520 TL</li><li>Изменение за 12 месяцев: +24,0%</li><li>Окупаемость за счёт аренды: около 16 лет (валовая доходность 6,32%)</li></ul><p class="srcs">Источник: Emlakjet, рыночные данные по продаже квартир в Муратпаше, ноябрь 2026. Это цены объявлений, а не сделок; прошлая динамика не является обещанием будущего роста. Бесплатно подготовим анализ по аналогам для вашего объекта.</p>`,
      faq: [['Есть ли в Фенере квартиры с видом на море?', 'Да, особенно в домах вдоль линии скал. До покупки мы на месте оцениваем, с каких этажей видно море и насколько устойчив этот вид.'], FQ_FOREIGN.ru, FQ_PRICE.ru],
    },
  },
  {
    slug: 'sirinyali', parent: 'muratpasa', ilce: 'Muratpaşa', icon: '🌴',
    tr: {
      name: 'Şirinyalı', title: 'Şirinyalı Mahalle Rehberi', short: 'Hastaneler, Yalım Park ve falez yürüyüş yolu: merkezi ve hareketli bir yaşam alanı.',
      html: `<p>Şirinyalı, Muratpaşa’nın merkezi mahallelerinden biri. Akra Hotel, Yaşam Hastanesi ve Medical Park’a yürüme mesafesi, Yalım Park, falez üzerindeki Eski Lara yürüyüş yolu ve bilinen kafe ve restoranları bölgeyi Antalya’nın en çok aranan konut alanlarından biri yapıyor.</p>
<h2>Konut ve yatırım</h2><ul class="ticks"><li>Deniz manzaralı daireler: oturum ve uzun dönem kira.</li><li>Cadde üzerindeki ticari dükkânlar: kira sözleşmesi ve kiracının sektörü fiyat kadar önemli.</li><li>Eski binalarda dönüşüm potansiyeli.</li></ul>
<h2>Şirinyalı’daki yeni projeler</h2><p><a href="/projeler/looks-one-sirinyali/">Looks One Residence</a>: denize 500 m, 24 rezidans ve 3 ticari alan; akıllı ev sistemli 1+1 ve 2+1 dubleks daireler, lansmana özel peşin 7.000.000 TL’den. Müsait daireler ve fiyat listesi için ACC HOMES’u arayın.</p>
<h2>Kimler için uygun?</h2><p>Hastanelere ve hizmetlere yakın yaşamak isteyenler, emekliler, şehir merkezinde kalıcı yaşam arayan yabancılar ve ticari gelir hedefleyen yatırımcılar.</p>
<h2>Yakında neler var</h2><ul class="ticks"><li><b>Sağlık:</b> Özel Antalya Yaşam Hastanesi Şirinyalı’da (1487. Sokak); Medical Park Antalya komşu Fener’de, Tekelioğlu Caddesi’nde.</li><li><b>Alışveriş:</b> TerraCity ve Shemall, Fener sınırında Tekelioğlu Caddesi üzerinde.</li><li><b>Okullar:</b> Muratpaşa Açı Koleji (anaokulu–ortaokul, Yaşam Hastanesi arkası), Kırmızı Çizgi Ortaokulu ve Neşeli Ayaklar dahil birkaç özel anaokulu Şirinyalı’dadır; Kırmızı Çizgi’nin liseleri komşu Fener’de.</li></ul><p class="srcs">Okul listesi: okul.com.tr ve MEB kurum kayıtları, Muratpaşa özel okulları, Aralık 2026. Listede yalnızca özel okullar var; kayıt, kontenjan ve ücret için okulla görüşün.</p>
<h2>Şirinyalı konut fiyatları (Kasım 2026)</h2><ul class="ticks"><li>Satılık konut ortalama m² fiyatı: <b>101.248 TL</b> (Muratpaşa ortalaması 59.181 TL)</li><li>Ortalama ilan fiyatı: 16.199.680 TL</li><li>Son 12 ayda değişim: %37,8</li><li>Kira ile geri dönüş süresi: yaklaşık 20 yıl (brüt kira getirisi %4,94)</li></ul><p class="srcs">Kaynak: Emlakjet emlak piyasası, Muratpaşa satılık daire, Kasım 2026. Rakamlar ilan fiyatlarıdır, gerçekleşen satış fiyatı değildir; geçmiş değişim gelecek için vaat değildir. Mülkünüz için emsal analizini ücretsiz yapıyoruz.</p>`,
      faq: [['Looks One Şirinyalı nerede ve fiyatları ne kadar?', 'Looks One Residence, Şirinyalı Mahallesi 1492 Sokak’ta, denize yaklaşık 500 metre mesafededir. Lansmana özel fiyatlar 1+1 daireler için peşin 7.000.000 TL, 2+1 dubleks daireler için peşin 12.000.000 TL’dir; %35 peşinat ve 18 ay taksit seçeneği de vardır. Güncel stok için ACC HOMES’u arayın.'], ['Şirinyalı’da ticari dükkân almak mantıklı mı?', 'Cadde üzerindeki dükkânlar sürekli yaya ve araç trafiğinden yararlanır. Alım öncesi mevcut kira sözleşmesini, kiracının sektörünü, imar durumunu ve emsal kira bedellerini birlikte inceliyoruz.'], FQ_FOREIGN.tr, FQ_PRICE.tr],
    },
    en: {
      name: 'Şirinyalı', title: 'Şirinyalı Neighbourhood Guide', short: 'Hospitals, Yalım Park and the cliff-top promenade: central, lively living.',
      html: `<p>Şirinyalı is one of Muratpaşa’s central neighbourhoods. Walking distance to Akra Hotel, Yaşam Hospital and Medical Park, Yalım Park, the cliff-top Old Lara promenade and well-known cafés and restaurants make it one of Antalya’s most searched residential areas.</p>
<h2>Homes and investment</h2><ul class="ticks"><li>Sea-view flats for living in or long-term letting.</li><li>Street-front retail units, where lease terms and the tenant’s sector matter as much as price.</li><li>Regeneration potential in older buildings.</li></ul>
<h2>Who it suits</h2><p>People who want hospitals and services close by, retirees, foreigners seeking year-round city living and investors targeting commercial income.</p>
<h2>What is nearby</h2><ul class="ticks"><li><b>Healthcare:</b> Antalya Yaşam Hospital in Şirinyalı (1487. Sokak); Medical Park Antalya in neighbouring Fener, on Tekelioğlu Caddesi.</li><li><b>Shopping:</b> TerraCity and Shemall, on Tekelioğlu Caddesi at the Fener border.</li><li><b>Schools:</b> Muratpaşa Açı College (kindergarten to middle school, behind Yaşam Hospital), Kırmızı Çizgi Middle School and several private kindergartens, including Neşeli Ayaklar, are in Şirinyalı; Kırmızı Çizgi’s high schools are in neighbouring Fener.</li></ul><p class="srcs">School list: okul.com.tr and Ministry of Education records, private schools in Muratpaşa, December 2026. Private schools only; contact the school for admission, places and fees.</p>
<h2>Şirinyalı property prices (November 2026)</h2><ul class="ticks"><li>Average asking price per m²: <b>TRY 101,248</b> (Muratpaşa average TRY 59,181)</li><li>Average asking price: TRY 16,199,680</li><li>Change over 12 months: 37.8%</li><li>Rental payback: about 20 years (gross yield 4.94%)</li></ul><p class="srcs">Source: Emlakjet market data, Muratpaşa apartments for sale, November 2026. Figures are asking prices, not completed sales; past change is not a promise of future growth. We prepare a free comparable-sales analysis for your property.</p>`,
      faq: [['Is buying a shop in Şirinyalı a good idea?', 'Street-front units benefit from steady foot and car traffic. Before buying, we review the current lease, the tenant’s sector, zoning and comparable rents with you.'], FQ_FOREIGN.en, FQ_PRICE.en],
    },
    ru: {
      name: 'Ширинъялы', title: 'Ширинъялы: гид по кварталу', short: 'Больницы, парк Ялым и набережная на скалах: центральная и оживлённая жизнь.',
      html: `<p>Ширинъялы — один из центральных кварталов Муратпаши. В пешей доступности отель Akra, больницы Yaşam и Medical Park, парк Ялым, набережная Старой Лары на скалах и известные кафе и рестораны — поэтому это один из самых популярных жилых районов Анталии.</p>
<h2>Жильё и инвестиции</h2><ul class="ticks"><li>Квартиры с видом на море для жизни и долгосрочной аренды.</li><li>Торговые помещения на первой линии: условия аренды и профиль арендатора важны не меньше цены.</li><li>Потенциал реновации в старых домах.</li></ul>
<h2>Кому подходит</h2><p>Тем, кому важны больницы и сервисы рядом, пенсионерам, иностранцам, которые хотят жить в городе круглый год, и инвесторам в коммерческую недвижимость.</p>
<h2>Что рядом</h2><ul class="ticks"><li><b>Медицина:</b> частная больница Antalya Yaşam в Ширинъялы (1487. Sokak); Medical Park Antalya в соседнем Фенере, на улице Текелиоглу.</li><li><b>Покупки:</b> TerraCity и Shemall на улице Текелиоглу, на границе с Фенером.</li><li><b>Школы:</b> в Ширинъялы находятся колледж Muratpaşa Açı (детский сад – средняя школа, за больницей Yaşam), средняя школа Kırmızı Çizgi и несколько частных детских садов, в том числе Neşeli Ayaklar; лицеи Kırmızı Çizgi — в соседнем Фенере.</li></ul><p class="srcs">Список школ: okul.com.tr и реестр Министерства образования, частные школы Муратпаши, декабрь 2026. Только частные школы; о приёме, местах и стоимости уточняйте в самой школе.</p>
<h2>Цены на жильё: Ширинъялы (ноябрь 2026)</h2><ul class="ticks"><li>Средняя цена предложения за м²: <b>101 248 TL</b> (в среднем по Муратпаше 59 181 TL)</li><li>Средняя цена объявления: 16 199 680 TL</li><li>Изменение за 12 месяцев: +37,8%</li><li>Окупаемость за счёт аренды: около 20 лет (валовая доходность 4,94%)</li></ul><p class="srcs">Источник: Emlakjet, рыночные данные по продаже квартир в Муратпаше, ноябрь 2026. Это цены объявлений, а не сделок; прошлая динамика не является обещанием будущего роста. Бесплатно подготовим анализ по аналогам для вашего объекта.</p>`,
      faq: [['Стоит ли покупать магазин в Ширинъялы?', 'Помещения на первой линии выигрывают от постоянного пешеходного и автомобильного потока. До покупки мы вместе проверяем текущий договор аренды, профиль арендатора, зонирование и аналоги по аренде.'], FQ_FOREIGN.ru, FQ_PRICE.ru],
    },
  },
  {
    slug: 'yesilbahce', parent: 'muratpasa', ilce: 'Muratpaşa', icon: '🌳',
    tr: {
      name: 'Yeşilbahçe', title: 'Yeşilbahçe Mahalle Rehberi', short: 'Avni Tolunay, Metin Kasapoğlu ve Portakal Çiçeği akslarında, şehrin merkezinde yerleşik bir konut mahallesi.',
      html: `<p>Yeşilbahçe, Muratpaşa’nın merkezi konut mahallelerinden biridir. Avni Tolunay Caddesi, Metin Kasapoğlu Caddesi ve Portakal Çiçeği Bulvarı gibi kentin ana ulaşım aksları mahalleden geçer; Lara, Şirinyalı ve şehir merkezine bağlantısı kolaydır. ACC HOMES’un genel merkezi ACC Plaza da Yeşilbahçe’de, Portakal Çiçeği Bulvarı üzerindedir; bu yüzden mahalleyi her gün yerinde takip ediyoruz.</p>
<h2>Konut yapısı</h2><ul class="ticks"><li>Ağırlıklı olarak geniş planlı, aile tipi daireler (3+1 ve 4+1).</li><li>Havuzlu ve güvenlikli siteler ile cadde üzeri apartmanlar bir arada.</li><li>Ana caddeler boyunca dükkân ve ofis gibi ticari mülkler.</li></ul>
<h2>Kimler için uygun?</h2><p>Şehrin merkezinde, okullara, hastanelere ve alışverişe yakın yaşamak isteyen aileler; geniş daire arayanlar ve cadde üzeri ticari gelir hedefleyen yatırımcılar.</p>
<h2>Alırken dikkat</h2><p>Mahallede bina yaşı ve site olanakları sokaktan sokağa değişir. Eski binalarda deprem yönetmeliğine uygunluğu, yalıtımı ve otopark durumunu; sitelerde aidat ve yönetim planını mutlaka kontrol ediyoruz.</p>
<h2>Yeşilbahçe’de evinizi mi satıyorsunuz?</h2><p>Ofisimiz mahallenin içinde. Mülkünüzü yerinde görüp bölgedeki emsallerle değerlendirmek için bize ulaşın.</p>
<h2>Yakında neler var</h2><ul class="ticks"><li><b>Okullar:</b> Özel Oyun Bilim Anaokulu ve Özel Uzmanlar Yuva Anaokulu Yeşilbahçe’dedir. Komşu Şirinyalı’da Açı Koleji (anaokulu–ortaokul) ve Kırmızı Çizgi Ortaokulu bulunur.</li></ul><p class="srcs">Okul listesi: okul.com.tr ve MEB kurum kayıtları, Muratpaşa özel okulları, Aralık 2026. Listede yalnızca özel okullar var; kayıt, kontenjan ve ücret için okulla görüşün.</p>
<h2>Yeşilbahçe konut fiyatları (Kasım 2026)</h2><ul class="ticks"><li>Satılık konut ortalama m² fiyatı: <b>78.419 TL</b> (Muratpaşa ortalaması 59.181 TL)</li><li>Ortalama ilan fiyatı: 13.017.554 TL</li><li>Son 12 ayda değişim: %15,1</li><li>Kira ile geri dönüş süresi: yaklaşık 19 yıl (brüt kira getirisi %5,35)</li></ul><p class="srcs">Kaynak: Emlakjet emlak piyasası, Muratpaşa satılık daire, Kasım 2026. Rakamlar ilan fiyatlarıdır, gerçekleşen satış fiyatı değildir; geçmiş değişim gelecek için vaat değildir. Mülkünüz için emsal analizini ücretsiz yapıyoruz.</p>`,
      faq: [['Yeşilbahçe hangi ilçede?', 'Yeşilbahçe, Antalya’nın Muratpaşa ilçesine bağlı merkezi bir mahalledir; Lara ve Şirinyalı’ya yakındır.'], ['Yeşilbahçe’de emlak ofisiniz var mı?', 'Evet. ACC HOMES’un genel merkezi ACC Plaza, Yeşilbahçe Mahallesi’nde Portakal Çiçeği Bulvarı üzerindedir.'], FQ_FOREIGN.tr, FQ_PRICE.tr],
    },
    en: {
      name: 'Yeşilbahçe', title: 'Yeşilbahçe Neighbourhood Guide', short: 'A settled, central residential neighbourhood on the Avni Tolunay, Metin Kasapoğlu and Portakal Çiçeği axes.',
      html: `<p>Yeşilbahçe is one of Muratpaşa’s central residential neighbourhoods. Main city routes such as Avni Tolunay Street, Metin Kasapoğlu Street and Portakal Çiçeği Boulevard run through it, with easy links to Lara, Şirinyalı and the city centre. ACC HOMES’ headquarters, ACC Plaza, is on Portakal Çiçeği Boulevard in Yeşilbahçe, so we follow the neighbourhood on the ground every day.</p>
<h2>Housing</h2><ul class="ticks"><li>Mostly spacious family apartments (3+1 and 4+1).</li><li>Gated complexes with pools alongside street-front buildings.</li><li>Shops and offices along the main streets.</li></ul>
<h2>Who it suits</h2><p>Families who want central living near schools, hospitals and shopping; buyers looking for larger apartments; investors targeting street-front commercial income.</p>
<h2>What to check</h2><p>Building age and facilities vary street by street. For older buildings we check earthquake-code compliance, insulation and parking; in complexes, service charges and the management plan.</p>
<h2>Selling in Yeşilbahçe?</h2><p>Our office is right here. Contact us to have your property seen in person and assessed against local comparables.</p>
<h2>What is nearby</h2><ul class="ticks"><li><b>Schools:</b> Oyun Bilim Kindergarten and Uzmanlar Yuva Kindergarten (both private) are in Yeşilbahçe. In neighbouring Şirinyalı are Açı College (kindergarten to middle school) and Kırmızı Çizgi Middle School.</li></ul><p class="srcs">School list: okul.com.tr and Ministry of Education records, private schools in Muratpaşa, December 2026. Private schools only; contact the school for admission, places and fees.</p>
<h2>Yeşilbahçe property prices (November 2026)</h2><ul class="ticks"><li>Average asking price per m²: <b>TRY 78,419</b> (Muratpaşa average TRY 59,181)</li><li>Average asking price: TRY 13,017,554</li><li>Change over 12 months: 15.1%</li><li>Rental payback: about 19 years (gross yield 5.35%)</li></ul><p class="srcs">Source: Emlakjet market data, Muratpaşa apartments for sale, November 2026. Figures are asking prices, not completed sales; past change is not a promise of future growth. We prepare a free comparable-sales analysis for your property.</p>`,
      faq: [['Which district is Yeşilbahçe in?', 'Yeşilbahçe is a central neighbourhood of Muratpaşa, Antalya, close to Lara and Şirinyalı.'], ['Do you have an office in Yeşilbahçe?', 'Yes. ACC HOMES’ headquarters, ACC Plaza, is on Portakal Çiçeği Boulevard in Yeşilbahçe.'], FQ_FOREIGN.en, FQ_PRICE.en],
    },
    ru: {
      name: 'Ешильбахче', title: 'Ешильбахче: гид по кварталу', short: 'Спокойный центральный жилой квартал на осях улиц Авни Толунай, Метин Касапоглу и бульвара Портакал Чичеги.',
      html: `<p>Ешильбахче — один из центральных жилых кварталов Муратпаши. Через него проходят главные городские улицы — Авни Толунай, Метин Касапоглу и бульвар Портакал Чичеги, откуда легко добраться до Лары, Ширинъялы и центра. Главный офис ACC HOMES, ACC Plaza, находится на бульваре Портакал Чичеги в Ешильбахче, поэтому мы ежедневно знаем квартал изнутри.</p>
<h2>Жильё</h2><ul class="ticks"><li>В основном просторные семейные квартиры (3+1 и 4+1).</li><li>Комплексы с бассейном рядом с домами на первой линии.</li><li>Магазины и офисы вдоль главных улиц.</li></ul>
<h2>Что проверить</h2><p>Возраст домов и инфраструктура меняются от улицы к улице. В старых домах проверяем соответствие сейсмическим нормам, утепление и парковку; в комплексах — платежи и правила управления.</p>
<h2>Что рядом</h2><ul class="ticks"><li><b>Школы:</b> в Ешильбахче находятся частные детские сады Oyun Bilim и Uzmanlar Yuva. В соседнем Ширинъялы — колледж Açı (детский сад – средняя школа) и средняя школа Kırmızı Çizgi.</li></ul><p class="srcs">Список школ: okul.com.tr и реестр Министерства образования, частные школы Муратпаши, декабрь 2026. Только частные школы; о приёме, местах и стоимости уточняйте в самой школе.</p>
<h2>Цены на жильё: Ешильбахче (ноябрь 2026)</h2><ul class="ticks"><li>Средняя цена предложения за м²: <b>78 419 TL</b> (в среднем по Муратпаше 59 181 TL)</li><li>Средняя цена объявления: 13 017 554 TL</li><li>Изменение за 12 месяцев: +15,1%</li><li>Окупаемость за счёт аренды: около 19 лет (валовая доходность 5,35%)</li></ul><p class="srcs">Источник: Emlakjet, рыночные данные по продаже квартир в Муратпаше, ноябрь 2026. Это цены объявлений, а не сделок; прошлая динамика не является обещанием будущего роста. Бесплатно подготовим анализ по аналогам для вашего объекта.</p>`,
      faq: [['В каком районе находится Ешильбахче?', 'Ешильбахче — центральный квартал Муратпаши (Анталия), рядом с Ларой и Ширинъялы.'], ['Есть ли у вас офис в Ешильбахче?', 'Да. Главный офис ACC HOMES, ACC Plaza, находится на бульваре Портакал Чичеги в Ешильбахче.'], FQ_FOREIGN.ru, FQ_PRICE.ru],
    },
  },
  {
    slug: 'caglayan', parent: 'muratpasa', ilce: 'Muratpaşa', icon: '🏡',
    tr: {
      name: 'Çağlayan ve Barınaklar', title: 'Çağlayan ve Barınaklar Mahalle Rehberi', short: 'Lara semtinde Çağlayan ve Barınaklar: Barınaklar Bulvarı çevresinde site içi daireler ve müstakil villalar.',
      html: `<p>Çağlayan, Muratpaşa ilçesinin Lara semtinde yer alan bir konut mahallesidir. Barınaklar Bulvarı mahallenin ana arterlerinden biridir; Rusya Federasyonu ve Almanya’nın Antalya konsoloslukları da Çağlayan’dadır. Lara sahiline, Güzeloba’ya ve havalimanı yönüne kolay ulaşım sunar.</p>
<h2>Barınaklar nerede?</h2><p>Barınaklar, resmi bir mahalle değil; Çağlayan Mahallesi’nden geçen Barınaklar Bulvarı ve çevresine verilen semt adıdır. İlanlarda “Çağlayan Barınaklar”, “Lara Barınaklar” ya da “Barınaklar Bulvarı” olarak geçer. Tapuda mahalle Çağlayan yazar.</p>
<h2>Konut yapısı</h2><ul class="ticks"><li>Havuzlu, güvenlikli site içi daireler (2+1’den geniş dairelere).</li><li>Barınaklar çevresinde bahçeli, müstakil villalar ve geniş dubleks daireler.</li><li>Cadde üzeri dükkânlar ve hizmet işletmeleri.</li></ul>
<h2>Kimler için uygun?</h2><p>Lara’nın olanaklarına yakın, daha sakin bir sokakta yaşamak isteyen aileler; yabancı yerleşimciler ve okul, sahil ve havalimanı erişimini birlikte arayanlar.</p>
<h2>Alırken dikkat</h2><p>Villa alımlarında imar durumu, yapı ruhsatı ve iskân; site içi dairelerde aidat ve site olanakları fiyatı belirgin şekilde etkiler. Uçuş rotasına yakın sokaklarda ses düzeyini yerinde kontrol etmenizi öneririz.</p>
<h2>Çağlayan’da evinizi mi satıyorsunuz?</h2><p>Lara ve Çağlayan’da sahadayız. Mülkünüzü yerinde görüp emsallerle değerlendirelim.</p>
<h2>Yakında neler var</h2><ul class="ticks"><li><b>Okullar:</b> Bilfen (ilkokul–lise, 2030. Sokak), Bahçeşehir Koleji Lara (ilkokul–lise) ve Lara Okyanus Koleji (anaokulundan liseye) Çağlayan’dadır. Barınaklar çevresindeki özel anaokulları arasında Kaptan Preschool, Antalya Küçük Şeyler, Minik Dehalar, Limon Montessori, Montessorilara (Özel Oksijen Anaokulu), Bahçeköy Orman Okulları ve Çocuk Kalbi var.</li></ul><p class="srcs">Okul listesi: okul.com.tr ve MEB kurum kayıtları, Muratpaşa özel okulları, Aralık 2026. Listede yalnızca özel okullar var; kayıt, kontenjan ve ücret için okulla görüşün.</p>
<h2>Çağlayan konut fiyatları (Kasım 2026)</h2><ul class="ticks"><li>Satılık konut ortalama m² fiyatı: <b>90.393 TL</b> (Muratpaşa ortalaması 59.181 TL)</li><li>Ortalama ilan fiyatı: 14.372.487 TL</li><li>Son 12 ayda değişim: %28,3</li><li>Kira ile geri dönüş süresi: yaklaşık 17 yıl (brüt kira getirisi %6,02)</li></ul><p class="srcs">Kaynak: Emlakjet emlak piyasası, Muratpaşa satılık daire, Kasım 2026. Rakamlar ilan fiyatlarıdır, gerçekleşen satış fiyatı değildir; geçmiş değişim gelecek için vaat değildir. Mülkünüz için emsal analizini ücretsiz yapıyoruz.</p>`,
      faq: [['Çağlayan hangi semtte?', 'Çağlayan, Antalya Muratpaşa ilçesinde, Lara semtinde yer alan bir mahalledir.'], ['Çağlayan’da villa var mı?', 'Evet. Özellikle Barınaklar çevresinde bahçeli ve havuzlu müstakil villalar bulunur; site içi daireler de yaygındır.'], ['Barınaklar hangi mahallede?', 'Barınaklar, Muratpaşa’da Çağlayan Mahallesi’nden geçen Barınaklar Bulvarı çevresinin semt adıdır; resmi mahalle Çağlayan’dır. Lara sahiline ve Güzeloba’ya yakındır.'], FQ_FOREIGN.tr, FQ_PRICE.tr],
    },
    en: {
      name: 'Çağlayan & Barınaklar', title: 'Çağlayan & Barınaklar Neighbourhood Guide', short: 'Çağlayan and Barınaklar in Lara: gated apartments and detached villas around Barınaklar Boulevard.',
      html: `<p>Çağlayan is a residential neighbourhood in the Lara area of Muratpaşa. Barınaklar Boulevard is one of its main roads, and the Russian and German consulates in Antalya are located here. It offers easy access to the Lara coast, Güzeloba and the airport road.</p>
<h2>Where is Barınaklar?</h2><p>Barınaklar is not an official neighbourhood but the local name for the area around Barınaklar Boulevard, which runs through Çağlayan. Listings call it “Çağlayan Barınaklar”, “Lara Barınaklar” or “Barınaklar Boulevard”; on the title deed the neighbourhood is Çağlayan.</p>
<h2>Housing</h2><ul class="ticks"><li>Gated complexes with pools and security, from 2+1 to large apartments.</li><li>Detached villas with gardens and large duplex apartments around Barınaklar.</li><li>Street-front shops and services.</li></ul>
<h2>Who it suits</h2><p>Families who want Lara’s amenities on a quieter street, foreign residents, and buyers who want schools, the beach and the airport within easy reach.</p>
<h2>What to check</h2><p>For villas, zoning, building permit and occupancy certificate; for apartments, service charges and facilities, which strongly affect price. Near the flight path, check noise levels in person.</p>
<h2>Selling in Çağlayan?</h2><p>We work on the ground in Lara and Çağlayan. Let us see your property and assess it against comparables.</p>
<h2>What is nearby</h2><ul class="ticks"><li><b>Schools:</b> Bilfen (primary to high school, 2030. Sokak), Bahçeşehir College Lara (primary to high school) and Lara Okyanus College (kindergarten to high school) are in Çağlayan. Private kindergartens around Barınaklar include Kaptan Preschool, Antalya Küçük Şeyler, Minik Dehalar, Limon Montessori, Montessorilara (Oksijen Kindergarten), Bahçeköy Orman Okulları and Çocuk Kalbi.</li></ul><p class="srcs">School list: okul.com.tr and Ministry of Education records, private schools in Muratpaşa, December 2026. Private schools only; contact the school for admission, places and fees.</p>
<h2>Çağlayan property prices (November 2026)</h2><ul class="ticks"><li>Average asking price per m²: <b>TRY 90,393</b> (Muratpaşa average TRY 59,181)</li><li>Average asking price: TRY 14,372,487</li><li>Change over 12 months: 28.3%</li><li>Rental payback: about 17 years (gross yield 6.02%)</li></ul><p class="srcs">Source: Emlakjet market data, Muratpaşa apartments for sale, November 2026. Figures are asking prices, not completed sales; past change is not a promise of future growth. We prepare a free comparable-sales analysis for your property.</p>`,
      faq: [['Where is Çağlayan?', 'Çağlayan is a neighbourhood in the Lara area of Muratpaşa, Antalya.'], ['Are there villas in Çağlayan?', 'Yes, especially around Barınaklar there are detached villas with gardens and pools; gated apartments are also common.'], ['Which neighbourhood is Barınaklar in?', 'Barınaklar is the local name for the area around Barınaklar Boulevard in Çağlayan, Muratpaşa; the official neighbourhood is Çağlayan. It is close to the Lara coast and Güzeloba.'], FQ_FOREIGN.en, FQ_PRICE.en],
    },
    ru: {
      name: 'Чаглаян и Барынаклар', title: 'Чаглаян и Барынаклар: гид по кварталу', short: 'Чаглаян и Барынаклар в Ларе: комплексы и отдельные виллы вокруг бульвара Барынаклар.',
      html: `<p>Чаглаян — жилой квартал в ларинской части Муратпаши. Бульвар Барынаклар — одна из его главных улиц; здесь же находятся консульства России и Германии в Анталии. Удобный выезд к побережью Лары, в Гюзелобу и в сторону аэропорта.</p>
<h2>Где находится Барынаклар?</h2><p>Барынаклар — не официальный квартал, а местное название района вокруг бульвара Барынаклар, который проходит через Чаглаян. В объявлениях пишут «Чаглаян Барынаклар» или «Лара Барынаклар»; в тапу указан квартал Чаглаян.</p>
<h2>Жильё</h2><ul class="ticks"><li>Комплексы с бассейном и охраной — от 2+1 до больших квартир.</li><li>Виллы с садом и просторные дуплексы вокруг Барынаклар.</li><li>Магазины и сервисы на первой линии.</li></ul>
<h2>Что проверить</h2><p>Для вилл — зонирование, разрешение на строительство и искан; в комплексах — платежи и инфраструктура. Рядом с траекторией полётов проверьте шум на месте.</p>
<h2>Что рядом</h2><ul class="ticks"><li><b>Школы:</b> в Чаглаяне находятся Bilfen (начальная школа – лицей, 2030. Sokak), колледж Bahçeşehir Lara (начальная школа – лицей) и колледж Lara Okyanus (от детского сада до лицея). Среди частных детских садов вокруг Барынаклар — Kaptan Preschool, Antalya Küçük Şeyler, Minik Dehalar, Limon Montessori, Montessorilara (детский сад Oksijen), Bahçeköy Orman Okulları и Çocuk Kalbi.</li></ul><p class="srcs">Список школ: okul.com.tr и реестр Министерства образования, частные школы Муратпаши, декабрь 2026. Только частные школы; о приёме, местах и стоимости уточняйте в самой школе.</p>
<h2>Цены на жильё: Чаглаян (ноябрь 2026)</h2><ul class="ticks"><li>Средняя цена предложения за м²: <b>90 393 TL</b> (в среднем по Муратпаше 59 181 TL)</li><li>Средняя цена объявления: 14 372 487 TL</li><li>Изменение за 12 месяцев: +28,3%</li><li>Окупаемость за счёт аренды: около 17 лет (валовая доходность 6,02%)</li></ul><p class="srcs">Источник: Emlakjet, рыночные данные по продаже квартир в Муратпаше, ноябрь 2026. Это цены объявлений, а не сделок; прошлая динамика не является обещанием будущего роста. Бесплатно подготовим анализ по аналогам для вашего объекта.</p>`,
      faq: [['В каком квартале находится Барынаклар?', 'Барынаклар — местное название района вокруг бульвара Барынаклар в квартале Чаглаян (Муратпаша); официальный квартал — Чаглаян. Рядом побережье Лары и Гюзелоба.'], FQ_FOREIGN.ru, FQ_PRICE.ru],
    },
  },
  {
    slug: 'kundu', parent: 'aksu-altintas', ilce: 'Aksu', icon: '🏨',
    tr: {
      name: 'Kundu', title: 'Kundu Mahalle Rehberi', short: 'Büyük tatil otelleri, Lara sahilinin doğu ucu ve havalimanına yakınlık.',
      html: `<p>Kundu, Aksu ilçesinde, Lara sahilinin doğu ucunda yer alır ve Antalya’nın büyük tatil otelleriyle tanınır. Bölgenin sahil hattı ağırlıklı olarak otellere ayrılmıştır; konut projeleri ise daha çok iç kesimde, Altıntaş’a doğru gelişir.</p>
<h2>Yatırımcı açısından</h2><ul class="ticks"><li>Turizm sektöründe çalışanlardan gelen kiralık talebi.</li><li>Havalimanına ve Lara sahiline kısa mesafe.</li><li>Yakındaki Altıntaş’ta site içi yeni projelerle birlikte değerlendirilmesi gereken bir bölge.</li></ul>
<h2>Alırken dikkat</h2><p>“Kundu” adıyla pazarlanan her proje sahilde değildir. Denize gerçek uzaklığı, plaja erişimin nasıl sağlandığını ve kısa dönem kiralama planınız varsa site yönetim planının buna izin verip vermediğini kontrol edin.</p>
<p>Komşu bölge için <a href="/altintas-rehberi/">Altıntaş rehberimize</a> bakın.</p>`,
      faq: [['Kundu’da denize sıfır konut var mı?', 'Sahil hattı büyük ölçüde otellere ayrılmış durumda. Konut projelerinin çoğu iç kesimde; her ilanda denize gerçek mesafeyi ve plaja erişim şeklini ayrıca doğruluyoruz.'], FQ_FOREIGN.tr, FQ_PRICE.tr],
    },
    en: {
      name: 'Kundu', title: 'Kundu Neighbourhood Guide', short: 'Large resort hotels, the eastern end of Lara’s coast and quick airport access.',
      html: `<p>Kundu lies in the Aksu district at the eastern end of the Lara coast and is known for Antalya’s large resort hotels. The seafront is largely given over to hotels; residential projects tend to develop inland, towards Altıntaş.</p>
<h2>For investors</h2><ul class="ticks"><li>Rental demand from people working in tourism.</li><li>A short distance to the airport and Lara beach.</li><li>Best assessed together with new gated projects in neighbouring Altıntaş.</li></ul>
<h2>What to check</h2><p>Not every project marketed as “Kundu” is on the coast. Check the real distance to the sea, how beach access works and, if you plan short lets, whether the site management plan allows it.</p>
<p>See our <a href="/en/altintas-guide/">Altıntaş guide</a> for the neighbouring area.</p>`,
      faq: [['Are there beachfront homes in Kundu?', 'The coastline is largely occupied by hotels. Most residential projects are inland, so we verify the real distance to the sea and how beach access works for every listing.'], FQ_FOREIGN.en, FQ_PRICE.en],
    },
    ru: {
      name: 'Кунду', title: 'Кунду: гид по кварталу', short: 'Крупные курортные отели, восточный конец побережья Лары и быстрый доступ к аэропорту.',
      html: `<p>Кунду находится в районе Аксу на восточном конце побережья Лары и известен крупными курортными отелями Анталии. Побережье в основном занято отелями; жилые проекты развиваются вглубь, в сторону Алтынташа.</p>
<h2>Для инвесторов</h2><ul class="ticks"><li>Спрос на аренду от работников туризма.</li><li>Недалеко до аэропорта и пляжа Лары.</li><li>Лучше рассматривать вместе с новыми комплексами в соседнем Алтынташе.</li></ul>
<h2>Что проверить</h2><p>Не каждый проект с названием «Кунду» стоит у моря. Проверьте реальное расстояние до моря, как устроен доступ к пляжу и, если планируете краткосрочную аренду, разрешает ли её устав комплекса.</p>`,
      faq: [['Есть ли в Кунду жильё на первой линии?', 'Побережье в основном занято отелями. Большинство жилых проектов — в глубине, поэтому для каждого объекта мы проверяем реальное расстояние до моря и доступ к пляжу.'], FQ_FOREIGN.ru, FQ_PRICE.ru],
    },
  },
  {
    slug: 'hurma', parent: 'konyaalti', ilce: 'Konyaaltı', icon: '⛰️',
    tr: {
      name: 'Hurma', title: 'Hurma Mahalle Rehberi', short: 'Konyaaltı’nın batısında, dağ ve deniz arasında havuzlu sitelerin yoğun olduğu bir yaşam alanı.',
      html: `<p>Hurma, Konyaaltı’nın batı tarafında, Toros eteklerine doğru gelişen bir konut mahallesi. Son yıllarda havuzlu ve güvenlikli siteleriyle hem yerli ailelerin hem de Antalya’ya yerleşen yabancıların tercih ettiği bölgelerden biri oldu.</p>
<h2>Yaşam</h2><ul class="ticks"><li>Konyaaltı sahiline kısa mesafe; dağ manzaralı ve sakin sokaklar.</li><li>Site içi yaşam: havuz, otopark, güvenlik ve çocuk oyun alanları.</li><li>Market, kafe ve günlük hizmetler mahalle içinde.</li></ul>
<h2>Kimler için uygun?</h2><p>Sahile yakın ama merkezin kalabalığından uzak yaşamak isteyen aileler, yıl boyu Antalya’da yaşayan yabancılar ve uzun dönem kiralama hedefleyen yatırımcılar.</p>
${konyaaltiYakin('tr', 'hurma')}
<h2>Alırken dikkat</h2><p>Yeni sitelerde aidatı, site yönetimini ve iskânın alınmış olup olmadığını kontrol edin. Denize yürüme mesafesi binadan binaya değişir.</p>`,
      faq: [['Hurma denize ne kadar yakın?', 'Mahallenin konumuna göre değişir; denize yakın kısımlar yürüme mesafesindeyken iç kesimler kısa bir sürüş gerektirir. Her ilanda gerçek mesafeyi belirtiyoruz.'], FQ_FOREIGN.tr, FQ_PRICE.tr],
    },
    en: {
      name: 'Hurma', title: 'Hurma Neighbourhood Guide', short: 'West Konyaaltı, between mountains and sea, with many gated complexes with pools.',
      html: `<p>Hurma is a residential neighbourhood on the western side of Konyaaltı, growing towards the Taurus foothills. Its gated complexes with pools have made it popular with local families and with foreigners settling in Antalya.</p>
<h2>Living here</h2><ul class="ticks"><li>Close to Konyaaltı beach, with mountain views and quiet streets.</li><li>Complex living: pools, parking, security and play areas.</li><li>Shops, cafés and daily services within the neighbourhood.</li></ul>
<h2>Who it suits</h2><p>Families who want to be near the beach but away from the busy centre, foreigners living in Antalya year-round and investors targeting long-term lets.</p>
${konyaaltiYakin('en', 'hurma')}
<h2>What to check</h2><p>In newer complexes, check site fees, management and whether the occupancy permit (iskan) has been issued. Walking distance to the sea varies from building to building.</p>`,
      faq: [['How close is Hurma to the sea?', 'It depends on the location within the neighbourhood: parts closer to the coast are within walking distance, while inland areas need a short drive. We state the real distance for every listing.'], FQ_FOREIGN.en, FQ_PRICE.en],
    },
    ru: {
      name: 'Хурма', title: 'Хурма: гид по кварталу', short: 'Западный Коньяалты между горами и морем, много комплексов с бассейном.',
      html: `<p>Хурма — жилой квартал в западной части Коньяалты, растущий в сторону предгорий Тавра. Комплексы с бассейном сделали его популярным у местных семей и иностранцев, переезжающих в Анталию.</p>
<h2>Жизнь в квартале</h2><ul class="ticks"><li>Рядом пляж Коньяалты, вид на горы и тихие улицы.</li><li>Жизнь в комплексе: бассейны, парковка, охрана и детские площадки.</li><li>Магазины, кафе и повседневные сервисы внутри квартала.</li></ul>
<h2>Кому подходит</h2><p>Семьям, которые хотят жить рядом с пляжем, но вдали от шумного центра, иностранцам, живущим в Анталии круглый год, и инвесторам в долгосрочную аренду.</p>
${konyaaltiYakin('ru', 'hurma')}
<h2>Что проверить</h2><p>В новых комплексах проверьте платежи, управление и наличие искана. Расстояние пешком до моря у каждого дома своё.</p>`,
      faq: [['Насколько Хурма близко к морю?', 'Зависит от места в квартале: ближе к побережью — пешком, в глубине — короткая поездка на машине. Для каждого объекта мы указываем реальное расстояние.'], FQ_FOREIGN.ru, FQ_PRICE.ru],
    },
  },
  {
    slug: 'liman-sarisu', parent: 'konyaalti', ilce: 'Konyaaltı', icon: '🚡',
    tr: {
      name: 'Liman ve Sarısu', title: 'Liman ve Sarısu Mahalle Rehberi', short: 'Konyaaltı sahilinin batı ucu: Tünektepe teleferiği, Sarısu kıyıları ve yeni projeler.',
      html: `<p>Liman ve Sarısu, Konyaaltı sahil şeridinin batı ucunda yer alır. Bölge, Tünektepe teleferiği, Sarısu’nun mesire alanları ve kıyıları ile Konyaaltı’nın en yeşil yaşam alanları arasındadır; son yıllarda yeni konut projeleriyle hızla gelişiyor.</p>
<h2>Yaşam</h2><ul class="ticks"><li>Deniz ve dağ arasında, şehir merkezine göre daha sakin bir çevre.</li><li>Konyaaltı sahili boyunca uzanan yürüyüş ve bisiklet yolları.</li><li>Yeni siteler ve sosyal olanaklı projeler.</li></ul>
<h2>Kimler için uygun?</h2><p>Doğaya ve denize yakın, sakin bir yaşam arayan aileler, emekliler ve yabancı yerleşimciler.</p>
${konyaaltiYakin('tr', 'liman')}
<h2>Alırken dikkat</h2><p>Gelişmekte olan bölgelerde çevredeki imar durumunu, yapılacak yeni binaları ve toplu taşıma erişimini önceden kontrol etmenizi öneririz.</p>`,
      faq: [['Liman ve Sarısu şehir merkezine uzak mı?', 'Konyaaltı’nın batı ucunda oldukları için merkeze göre biraz daha uzaktırlar; buna karşılık daha sakin ve yeşil bir çevre sunarlar. Ulaşım süresi trafik ve güzergâha göre değişir.'], FQ_FOREIGN.tr, FQ_PRICE.tr],
    },
    en: {
      name: 'Liman & Sarısu', title: 'Liman & Sarısu Neighbourhood Guide', short: 'The western end of Konyaaltı beach: the Tünektepe cable car, Sarısu’s shoreline and new projects.',
      html: `<p>Liman and Sarısu sit at the western end of the Konyaaltı coastline. With the Tünektepe cable car and Sarısu’s picnic areas and shoreline, they are among Konyaaltı’s greenest areas and have grown quickly with new residential projects.</p>
<h2>Living here</h2><ul class="ticks"><li>Between sea and mountains, calmer than the city centre.</li><li>Walking and cycling paths along Konyaaltı beach.</li><li>New complexes and projects with shared facilities.</li></ul>
<h2>Who it suits</h2><p>Families, retirees and foreign residents looking for a quiet life close to nature and the sea.</p>
${konyaaltiYakin('en', 'liman')}
<h2>What to check</h2><p>In developing areas, check surrounding zoning, planned buildings and public transport access before buying.</p>`,
      faq: [['Are Liman and Sarısu far from the city centre?', 'Being at the western end of Konyaaltı, they are a little further from the centre but offer a calmer, greener setting. Travel time depends on traffic and route.'], FQ_FOREIGN.en, FQ_PRICE.en],
    },
    ru: {
      name: 'Лиман и Сарысу', title: 'Лиман и Сарысу: гид по кварталу', short: 'Западный конец пляжа Коньяалты: канатная дорога Тюнектепе, побережье Сарысу и новые проекты.',
      html: `<p>Лиман и Сарысу находятся на западном конце побережья Коньяалты. Канатная дорога Тюнектепе, зоны для пикника и берег Сарысу делают их одними из самых зелёных мест Коньяалты; здесь быстро растут новые жилые проекты.</p>
<h2>Жизнь в квартале</h2><ul class="ticks"><li>Между морем и горами, спокойнее, чем в центре.</li><li>Пешеходные и велодорожки вдоль пляжа Коньяалты.</li><li>Новые комплексы и проекты с общей инфраструктурой.</li></ul>
<h2>Кому подходит</h2><p>Семьям, пенсионерам и иностранцам, которые ищут спокойную жизнь рядом с природой и морем.</p>
${konyaaltiYakin('ru', 'liman')}
<h2>Что проверить</h2><p>В развивающихся районах до покупки проверьте зонирование вокруг, планируемую застройку и доступ к общественному транспорту.</p>`,
      faq: [['Далеко ли Лиман и Сарысу от центра?', 'На западном конце Коньяалты они немного дальше от центра, но спокойнее и зеленее. Время в пути зависит от трафика и маршрута.'], FQ_FOREIGN.ru, FQ_PRICE.ru],
    },
  },
  {
    slug: 'altinkale-yesilbayir', parent: 'dosemealti', ilce: 'Döşemealtı', icon: '🌲',
    tr: {
      name: 'Altınkale ve Yeşilbayır', title: 'Altınkale ve Yeşilbayır Mahalle Rehberi', short: 'Döşemealtı’nın villa bölgeleri: bahçeli yaşam, serin iklim ve geniş arsalar.',
      html: `<p>Altınkale ve Yeşilbayır, Döşemealtı’nda villa ve müstakil yaşamın öne çıktığı mahalleler. Şehir merkezine göre daha yüksek rakımda olan bölge, yazları daha serin ve daha az nemli havasıyla Antalya’da bahçeli ev arayan ailelerin rotasında.</p>
<h2>Konut yapısı</h2><ul class="ticks"><li>Özel havuzlu ve bahçeli villalar, ikiz villalar ve dubleksler.</li><li>Geniş arsa payları; değerin önemli kısmı arsadan gelir.</li><li>Güneş enerjisi ve şarj altyapısı gibi yeni nesil özellikler sunan projeler.</li></ul>
<h2>Kimler için uygun?</h2><p>Yıl boyu Antalya’da yaşayacak, çocuklu aileler ve alan, mahremiyet, sessizlik arayanlar.</p>
${dosemealtiYakin('tr', '/blog/dosemealti-avm-ve-otel-projeleri/')}
<p>ACC HOMES, Altınkale’deki <a href="/projeler/antalle-concept-houses/">Antalle Concept Houses</a> projesinin yetkili satış ofisidir. Ayrıntılar için <a href="/blog/dosemealti-villa-yasami-ve-enerji/">Döşemealtı’nda villa yaşamı</a> yazımıza bakın.</p>`,
      faq: [['Döşemealtı’ndan şehir merkezine ulaşım nasıl?', 'Bölge şehir merkezine karayoluyla bağlıdır; günlük ulaşım genellikle özel araçla yapılır. Okul ve iş güzergâhınıza göre süreyi yerinde birlikte değerlendirebiliriz.'], ['Villa alırken nelere bakmalıyım?', 'Tapu türü ve iskân durumu, arsa büyüklüğü ve hisseniz, havuz ve bahçe bakım maliyeti, site aidatı ve enerji altyapısı en önemli başlıklar.'], FQ_FOREIGN.tr],
    },
    en: {
      name: 'Altınkale & Yeşilbayır', title: 'Altınkale & Yeşilbayır Neighbourhood Guide', short: 'Döşemealtı’s villa areas: garden living, a cooler climate and generous plots.',
      html: `<p>Altınkale and Yeşilbayır are the Döşemealtı neighbourhoods where villa and detached living stand out. At a higher elevation than the city centre, with cooler and less humid summers, they attract families looking for a home with a garden in Antalya.</p>
<h2>Housing</h2><ul class="ticks"><li>Villas with private pools and gardens, semi-detached villas and duplexes.</li><li>Generous plots, with much of the value in the land.</li><li>Projects offering new-generation features such as solar power and EV charging.</li></ul>
<h2>Who it suits</h2><p>Families living in Antalya year-round and anyone seeking space, privacy and quiet.</p>
${dosemealtiYakin('en', '/en/blog/dosemealti-avm-ve-otel-projeleri/')}
<p>ACC HOMES is the authorised sales office for <a href="/projeler/antalle-concept-houses/">Antalle Concept Houses</a> in Altınkale. See our article on <a href="/en/blog/dosemealti-villa-yasami-ve-enerji/">villa living in Döşemealtı</a>.</p>`,
      faq: [['How do you get to the city centre from Döşemealtı?', 'The area is connected to the centre by road and daily travel is usually by car. We can assess travel times for your school and work routes on site.'], ['What should I check when buying a villa?', 'Title type and occupancy permit, plot size and your share, pool and garden upkeep, site fees and energy infrastructure are the key points.'], FQ_FOREIGN.en],
    },
    ru: {
      name: 'Алтынкале и Ешильбайыр', title: 'Алтынкале и Ешильбайыр: гид по кварталу', short: 'Виллы Дёшемеалты: жизнь с садом, прохладный климат и большие участки.',
      html: `<p>Алтынкале и Ешильбайыр — кварталы Дёшемеалты, где преобладают виллы и частные дома. Они расположены выше центра города, лето здесь прохладнее и суше, поэтому их выбирают семьи, которые ищут в Анталии дом с садом.</p>
<h2>Жильё</h2><ul class="ticks"><li>Виллы с собственным бассейном и садом, сдвоенные виллы и дуплексы.</li><li>Большие участки, значительная часть стоимости — в земле.</li><li>Проекты с современными решениями: солнечная энергия и зарядка электромобилей.</li></ul>
<h2>Кому подходит</h2><p>Семьям, живущим в Анталии круглый год, и тем, кто ищет простор, приватность и тишину.</p>
${dosemealtiYakin('ru', '/ru/blog/dosemealti-avm-ve-otel-projeleri/')}
<p>Наш офис в Алтынкале — агентство по виллам и официальный офис продаж <a href="/projeler/antalle-concept-houses/">Antalle Concept Houses</a>.</p>`,
      faq: [['Как добраться из Дёшемеалты в центр?', 'Район связан с центром дорогами, обычно ездят на машине. Время в пути до школы и работы мы оценим вместе с вами на месте.'], ['Что проверить при покупке виллы?', 'Тип тапу и искан, размер участка и ваша доля, уход за бассейном и садом, платежи в комплексе и энергетическая инфраструктура.'], FQ_FOREIGN.ru],
    },
  },
  {
    slug: 'belek', parent: 'serik-belek-kadriye', ilce: 'Serik', icon: '⛳',
    tr: {
      name: 'Belek', title: 'Belek Mahalle Rehberi', short: 'Türkiye’nin golf merkezi: tatil köyleri, plajlar ve villa ağırlıklı konut.',
      html: `<p>Belek, Serik ilçesinde, Türkiye’nin golf merkezi olarak bilinen turizm bölgesidir. Çok sayıda golf sahası, büyük tatil köyleri ve uzun kumsallar bölgenin karakterini belirler; konut tarafında villa, rezidans ve site içi daireler öne çıkar.</p>
<h2>Yatırımcı açısından</h2><ul class="ticks"><li>Yazlık ve kısa dönem kiralama talebi; golf turizmi sayesinde sezon dışında da hareketlilik.</li><li>Havalimanına şehir merkezinden daha yakın bir konum.</li><li>Kış aylarında bazı sitelerin ve işletmelerin daha sakin olduğunu hesaba katın.</li></ul>
<h2>Alırken dikkat</h2><p>Kısa dönem kiralama planlıyorsanız izin ve site yönetim planını, yıl boyu yaşayacaksanız çevredeki okul, market ve sağlık hizmetlerinin kışın açık olup olmadığını kontrol edin.</p>`,
      faq: [['Belek’te yıl boyu yaşanır mı?', 'Evet, Belek’te yıl boyu yaşayan yerli ve yabancı aileler var. Ancak bazı turistik işletmeler kışın kapanır; mülk seçerken çevredeki hizmetlerin kış durumunu birlikte değerlendiriyoruz.'], FQ_FOREIGN.tr, FQ_PRICE.tr],
    },
    en: {
      name: 'Belek', title: 'Belek Neighbourhood Guide', short: 'Turkey’s golf capital: resorts, beaches and mostly villa-led housing.',
      html: `<p>Belek, in the Serik district, is the tourism area known as Turkey’s golf capital. Numerous golf courses, large resorts and long sandy beaches define it; on the housing side, villas, residences and apartments in gated complexes stand out.</p>
<h2>For investors</h2><ul class="ticks"><li>Holiday-home and short-let demand, with golf tourism keeping activity going out of season.</li><li>Closer to the airport than the city centre.</li><li>Some complexes and businesses are quieter in winter, so factor that in.</li></ul>
<h2>What to check</h2><p>If you plan short lets, check permits and the site management plan; if you will live year-round, check whether nearby schools, shops and healthcare stay open in winter.</p>`,
      faq: [['Can you live in Belek year-round?', 'Yes, local and foreign families live in Belek all year. Some tourist businesses close in winter, so we review the winter status of nearby services with you when choosing a property.'], FQ_FOREIGN.en, FQ_PRICE.en],
    },
    ru: {
      name: 'Белек', title: 'Белек: гид по кварталу', short: 'Гольф-столица Турции: курорты, пляжи и в основном виллы.',
      html: `<p>Белек в районе Серик — туристическая зона, известная как гольф-столица Турции. Её определяют многочисленные гольф-поля, крупные курорты и длинные песчаные пляжи; в жилье выделяются виллы, резиденции и квартиры в комплексах.</p>
<h2>Для инвесторов</h2><ul class="ticks"><li>Спрос на дома для отдыха и краткосрочную аренду; гольф-туризм поддерживает активность вне сезона.</li><li>Ближе к аэропорту, чем к центру города.</li><li>Зимой часть комплексов и заведений затихает — это стоит учитывать.</li></ul>
<h2>Что проверить</h2><p>Для краткосрочной аренды проверьте разрешения и устав комплекса; если будете жить круглый год — работают ли зимой ближайшие школы, магазины и медицина.</p>`,
      faq: [['Можно ли жить в Белеке круглый год?', 'Да, местные и иностранные семьи живут в Белеке весь год. Некоторые туристические заведения зимой закрываются, поэтому при выборе объекта мы вместе проверяем зимнюю работу сервисов рядом.'], FQ_FOREIGN.ru, FQ_PRICE.ru],
    },
  },
  {
    slug: 'kadriye', parent: 'serik-belek-kadriye', ilce: 'Serik', icon: '🎢',
    tr: {
      name: 'Kadriye', title: 'Kadriye Mahalle Rehberi', short: 'Belek’in komşusu: golf, The Land of Legends ve daha uygun bütçeli konut seçenekleri.',
      html: `<p>Kadriye, Serik ilçesinde Belek’in hemen yanında yer alan bir mahalle. Golf sahaları, The Land of Legends tema parkı ve sahil otelleri bölgenin tanınırlığını artırırken konut tarafında site içi daireler ve villalar sunar.</p>
<h2>Yaşam ve yatırım</h2><ul class="ticks"><li>Belek’in olanaklarına yakın, çoğu zaman daha erişilebilir bütçeler.</li><li>Yazlık, kısa dönem kiralama ve emeklilik için tercih edilen bir bölge.</li><li>Havalimanına görece yakın konum.</li></ul>
<h2>Alırken dikkat</h2><p>Site aidatlarını, sezon dışı doluluğu ve kısa dönem kiralama izinlerini önceden netleştirin.</p>`,
      faq: [['Kadriye ile Belek arasındaki fark nedir?', 'İki bölge yan yanadır ve olanakları paylaşır. Kadriye genellikle daha geniş bütçe aralığında seçenek sunar; Belek ise golf ve tatil köyü yoğunluğuyla daha premium konumlanır.'], FQ_FOREIGN.tr, FQ_PRICE.tr],
    },
    en: {
      name: 'Kadriye', title: 'Kadriye Neighbourhood Guide', short: 'Belek’s neighbour: golf, The Land of Legends and more accessible budgets.',
      html: `<p>Kadriye is a neighbourhood in the Serik district right next to Belek. Golf courses, The Land of Legends theme park and beach hotels raise its profile, while housing consists of apartments in complexes and villas.</p>
<h2>Living and investment</h2><ul class="ticks"><li>Close to Belek’s amenities, often at more accessible budgets.</li><li>Popular for holiday homes, short lets and retirement.</li><li>Relatively close to the airport.</li></ul>
<h2>What to check</h2><p>Clarify site fees, off-season occupancy and short-let permits in advance.</p>`,
      faq: [['What is the difference between Kadriye and Belek?', 'They sit side by side and share amenities. Kadriye usually offers a wider range of budgets, while Belek is positioned more at the premium end thanks to its golf courses and resorts.'], FQ_FOREIGN.en, FQ_PRICE.en],
    },
    ru: {
      name: 'Кадрие', title: 'Кадрие: гид по кварталу', short: 'Сосед Белека: гольф, The Land of Legends и более доступные бюджеты.',
      html: `<p>Кадрие — квартал в районе Серик рядом с Белеком. Гольф-поля, парк The Land of Legends и пляжные отели повышают его привлекательность; жильё — квартиры в комплексах и виллы.</p>
<h2>Жизнь и инвестиции</h2><ul class="ticks"><li>Рядом инфраструктура Белека, часто по более доступным ценам.</li><li>Популярен для отдыха, краткосрочной аренды и жизни на пенсии.</li><li>Относительно близко к аэропорту.</li></ul>
<h2>Что проверить</h2><p>Заранее уточните платежи в комплексе, заполняемость вне сезона и разрешения на краткосрочную аренду.</p>`,
      faq: [['Чем Кадрие отличается от Белека?', 'Они рядом и пользуются общей инфраструктурой. Кадрие обычно предлагает более широкий диапазон бюджетов, а Белек благодаря гольф-полям и курортам — скорее премиальный сегмент.'], FQ_FOREIGN.ru, FQ_PRICE.ru],
    },
  },
];
