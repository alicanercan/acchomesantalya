// Blog 17 (29.11.2026): Antalle Özel Davet 1. gün + Antalle Concept Houses Döşemealtı villa projesi (TR/EN/RU).
// Bilgiler: Caner (29.11, ~100 misafir, yatırımcı odaklı, Döşemealtı sakinleri) + antalle-content.mjs. Fiyat yok (Caner kararı).
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const PR = (t) => `<a href="{{URL:projects}}antalle-concept-houses/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const IMG = (f) => `/img/sosyal/antalle-ozel-davet-2026-${f}.webp`;
const G = (a) => `<div class="pgal">${a.map(([f, alt]) => `<figure><img src="${IMG(f)}" alt="${alt}" width="1080" height="1350" loading="lazy"><figcaption>${alt}</figcaption></figure>`).join('')}</div>`;

export const POSTS17 = [
  {
    slug: 'antalle-ozel-davet-dosemealti-villa-projesi', cat: 'muteahhit', date: '2026-11-29', icon: '🏡',
    tr: {
      title: 'Antalle Özel Davet: Döşemealtı’nda Hazır Villalar ve Yeni Etaplar Yerinde Tanıtıldı',
      seo: 'Antalle Özel Davet: Döşemealtı Villa Projesi Yerinde',
      desc: 'Antalle Özel Davet’in ilk gününde 100’e yakın misafir, Döşemealtı Altınkale’deki hazır villaları ve ENNE ile döşenen örnek evi yerinde gördü.',
      html: `
<p class="lead">ACC HOMES olarak 28–29 Kasım 2026’da Döşemealtı Altınkale’deki Antalle Concept Houses’ta “Antalle Özel Davet”i düzenledik. İlk gün yaklaşık 100 misafiri ağırladık. Misafirlerin çoğu yatırımcıydı, Döşemealtı’nda yaşayan komşularımız da aramızdaydı. Davet, 29 Kasım’da ikinci günüyle devam etti.</p>
<h2>Bir satış gününden fazlası</h2>
<p>Antalle’yi anlatmanın en iyi yolu, evin içinde dolaşmak. Bu yüzden davette fiyat listesi yerine evlerin kendisini öne koyduk. Misafirler 1. etaptaki teslime hazır dubleks villaları, ENNE Mobilya’nın döşediği örnek villayı ve 2+1 teras daireyi gezdi. Satış ofisindeki proje maketinin başında 40 dönümlük projenin etaplarını, yeşil alanlarını ve yürüyüş yollarını birlikte inceledik. Öğleden sonra kokteyl ve canlı akustik müzik eşliğinde sohbet devam etti.</p>
${G([['maket-inceleme', 'Misafirler proje maketinin başında'], ['ornek-villa-misafirler', 'Örnek villanın galeri boşluklu salonunda misafirler'], ['maket-sunum', 'Etaplar ve okul alanı maket üzerinde'], ['kokteyl', 'Kokteylden bir an'], ['havuz-basi-ikram', 'Havuz başında ikram'], ['ev-sahipleri', 'Antalle Özel Davet’ten bir kare']])}
<h2>Misafirlerin en çok konuştuğu şeyler</h2>
<ul class="ticks">
<li><b>Ambiyans:</b> Galeri boşluklu salon, havuza açılan geniş camlar ve ışıklı iç avlu, evlerin ilk izlenimini belirledi.</li>
<li><b>İşçilik:</b> Projeyi Ankara’dan gelen Lejant Proje ekibi tasarlayıp kendisi inşa ediyor. Misafirler malzeme kalitesini ve uygulama özenini yakından gördü.</li>
<li><b>İnce düşünülmüş detaylar:</b> Her yatak odasında ebeveyn banyosu ve giyinme dolabı, Franke ankastre set, yerden ısıtma ve akıllı ev otomasyonu en çok sorulan detaylardı.</li>
<li><b>Döşenmiş örnek ev:</b> ENNE Mobilya’nın döşediği villa, hacimlerin günlük yaşamda nasıl kullanılacağını gösterdi.</li>
</ul>
<h2>Üç ortak, tek ev sahipliği</h2>
<p>Antalle; arsa, mimari ve inşaatı üstlenen Lejant Proje, mobilya çözüm ortağı ENNE Mobilya ve pazarlama ve danışmanlığı yürüten ACC HOMES’un ortak çalışması. Lejant Proje’nin kurucusu Arif Balaban’ın sıcak, mütevazı ve dost canlısı tavrı ile ENNE Mobilya Antalya’nın sahibi Mehmet Gültop’un enerjisi, davetin havasını belirledi. Misafirler projeyi doğrudan onu çizen ve inşa eden kişiden dinleme fırsatı buldu.</p>
<h2>Antalle Concept Houses’ı öne çıkaranlar</h2>
<ul class="ticks">
<li><b>İki konut tipi:</b> 240 m² brüt iç alanlı, bahçeli ve müstakil taşma havuzlu 4+1 dubleks ile üst katta 120 m² brüt iç alanlı, geniş teraslı 2+1 daire.</li>
<li><b>Rüzgârı tasarlayan mimari:</b> İç avlular ve gölgelikler, güneşli ve gölgeli alanlar arasında sıcaklık farkı yaratarak evlerde gün boyu doğal bir esinti sağlıyor.</li>
<li><b>Donanım:</b> Yerden ısıtma, tüm odalarda Mitsubishi Electric klimalar, Franke 6’lı ankastre set, akıllı ev otomasyonu, elektrikli panjurlar, ısı, su ve ses yalıtımı, fiber internet ve doğalgaz.</li>
<li><b>Tapu ve fatura:</b> Satış bedeli tapuda olduğu gibi gösteriliyor, KDV dahil tam fatura kesiliyor. 1. etapta kat mülkiyeti ve iskân alındı, tapular hazır.</li>
<li><b>Ölçek:</b> 40 dönüm üzerinde, parklar ve ağaçlı yürüyüş yollarıyla birbirine bağlanan 5 etaplı bir yaşam mahallesi. 5. etapta yüzme havuzu, hamam, sauna ve fitness içeren sosyal tesisler planlanıyor.</li>
</ul>
${G([['havadan-dag-manzarasi', 'Antalle 1. etap ve Toros Dağları'], ['dubleks-cephe', 'Bahçe dubleksi ve müstakil havuz'], ['enne-salon', 'ENNE Mobilya ile döşenen örnek villa salonu'], ['enne-detay', 'Örnek villadan tasarım detayı']])}
<h2>Etaplar ve satış durumu</h2>
<div class="tblw"><table class="cmp"><thead><tr><th>Etap</th><th>Durum</th><th>Satış</th></tr></thead><tbody>
<tr><td>1. Etap</td><td>Tamamlandı, iskânlı, tapular hazır</td><td>4+1 dubleks ve 2+1 teras daire birlikte, tek satışta çift tapu. İster iki ayrı konut, ister 6+2, 3 katlı bina.</td></tr>
<tr><td>2. Etap</td><td>İnşaat devam ediyor</td><td>Müstakil villalar ve kapalı otoparklı dubleksler. Bilgi için bize yazın.</td></tr>
<tr><td>3. Etap</td><td>Lansman</td><td>Dubleks ve teras daire ayrı ayrı alınabilir; peşin ve taksitli ödeme seçenekleri.</td></tr>
<tr><td>4. ve 5. Etap</td><td>Planlama aşamasında</td><td>5. etap sosyal tesisler, teknik ve yönetim ofisi.</td></tr>
</tbody></table></div>
<p>Güncel fiyat listesi ve ödeme planı için ${WA('WhatsApp’tan bize yazın')}.</p>
<h2>Konum: Altınkale, Döşemealtı</h2>
<p>Antalle, Antalya’yı Burdur ve Isparta’ya bağlayan D650 karayolu üzerinde, Palmiye Caddesi’ne yürüme mesafesinde. Konyaaltı Sahili yaklaşık 25, şehir merkezi 28, havalimanı 35 dakika. Bahçeşehir Koleji ve Toplum Koleji yakında; maket üzerinde de görüldüğü gibi 1. etabın yanında okul alanı ayrılmış durumda. Döşemealtı yazın kıyıya göre daha serin ve daha az nemli. Bölgeyi daha yakından tanımak için ${B('dosemealti-villa-yasami-ve-enerji', 'Döşemealtı villa yaşamı yazımıza')} göz atabilirsiniz.</p>
<h2>ACC HOMES Antalle’yi nasıl pazarlıyor?</h2>
<p>ACC HOMES, Antalle’nin pazarlama ve danışmanlık ortağı. Projeyi Altınkale’deki yerinde satış ofisi ve örnek evle, Türkçe, İngilizce ve Rusça sunumlarla, projenin Instagram hesabının yönetimiyle, iş ortaklarımızın ağıyla ve Antalle Özel Davet gibi yerinde etkinliklerle tanıtıyoruz. Yabancı alıcılara uzaktan alım ve tapu sürecinde de eşlik ediyoruz.</p>
<h2>Antalle’yi yerinde görün</h2>
<p>Teslime hazır dubleks villalar ve ENNE ile döşenmiş örnek ev, randevuyla her gün gezilebilir. Proje hakkında tüm ayrıntılar ${PR('Antalle Concept Houses proje sayfamızda')}. Ziyaret planlamak için ${WA('WhatsApp’tan bize yazın →')}</p>
${G([['ekip', 'Antalle Özel Davet’te satış ofisinde']])}`,
      faq: [
        ['Antalle Concept Houses nerede?', 'Antalya Döşemealtı Altınkale’de, D650 karayolu üzerinde, Palmiye Caddesi’ne yürüme mesafesinde. Konyaaltı Sahili yaklaşık 25, havalimanı 35 dakika.'],
        ['Antalle’de hemen teslim villa var mı?', 'Evet. 1. etap tamamlandı; kat mülkiyeti ve iskân alındı, tapular hazır. 4+1 bahçe dubleksi ve 2+1 teras daire tek satışta, çift tapuyla satılıyor.'],
        ['Dubleks ve teras daire ayrı alınabilir mi?', '3. etapta 4+1 bahçe dubleksi ve 2+1 teras daire ayrı ayrı satın alınabiliyor; peşin ve taksitli ödeme seçenekleri var.'],
        ['Örnek villa gezilebilir mi?', 'Evet. ENNE Mobilya ile döşenmiş örnek villa ve teras daire, Altınkale’deki satış ofisinde randevuyla her gün gezilebilir.'],
      ],
    },
    en: {
      title: 'Antalle Private Invitation: Ready Villas and New Phases Presented On Site in Döşemealtı, Antalya',
      seo: 'Antalle Private Invitation: Döşemealtı Villas On Site',
      desc: 'About 100 guests toured ready villas and an ENNE-furnished show home on day one of the Antalle Private Invitation in Döşemealtı, Antalya.',
      html: `
<p class="lead">On 28–29 November 2026, ACC HOMES hosted the “Antalle Private Invitation” at Antalle Concept Houses in Altınkale, Döşemealtı, Antalya. On the first day we welcomed about 100 guests, mostly investors, together with neighbours who live in Döşemealtı. The event continued with a second day on 29 November.</p>
<h2>More than a sales day</h2>
<p>The best way to understand Antalle is to walk through the homes. So instead of putting a price list first, we let the houses speak. Guests toured the ready-to-move-in duplex villas of Phase 1, the show villa furnished by ENNE Mobilya and the 2+1 terrace apartment. Around the project model in the sales office we went through the phases, green areas and walking paths of the 40-dönüm (about 40,000 m²) project together. In the afternoon conversations continued over a cocktail with live acoustic music.</p>
${G([['maket-inceleme', 'Guests around the project model'], ['ornek-villa-misafirler', 'Guests in the double-height living room of the show villa'], ['maket-sunum', 'The phases and school area on the model'], ['kokteyl', 'A moment from the cocktail'], ['havuz-basi-ikram', 'Refreshments by the pool'], ['ev-sahipleri', 'A moment from the Antalle Private Invitation']])}
<h2>What guests talked about most</h2>
<ul class="ticks">
<li><b>Atmosphere:</b> the double-height living room, wide glazing onto the pool and the lit inner courtyard set the first impression.</li>
<li><b>Workmanship:</b> the project is designed and built by the same team, Lejant Proje from Ankara. Guests saw the quality of materials and finishing up close.</li>
<li><b>Thoughtful details:</b> an en-suite bathroom and wardrobe in every bedroom, a Franke built-in appliance set, underfloor heating and smart-home automation were the most asked-about features.</li>
<li><b>A furnished show home:</b> the villa furnished by ENNE Mobilya showed how the volumes work in everyday life.</li>
</ul>
<h2>Three partners, one welcome</h2>
<p>Antalle is a joint effort of Lejant Proje (land, architecture and construction), ENNE Mobilya (furniture solution partner) and ACC HOMES (marketing and advisory). The warm, modest and friendly manner of Lejant Proje’s founder Arif Balaban and the energy of Mehmet Gültop, owner of ENNE Mobilya Antalya, set the tone of the day. Guests heard about the project directly from the person who designed and built it.</p>
<h2>What sets Antalle Concept Houses apart</h2>
<ul class="ticks">
<li><b>Two home types:</b> a 4+1 garden duplex of 240 m² gross interior with its own overflow pool, and above it a 2+1 apartment of 120 m² gross interior with a large terrace.</li>
<li><b>Architecture designed around the breeze:</b> inner courtyards and shading create temperature differences between sunny and shaded areas, drawing a natural breeze through the homes all day.</li>
<li><b>Specification:</b> underfloor heating, Mitsubishi Electric air conditioning in every room, a 6-piece Franke built-in set, smart-home automation, electric shutters, heat, water and sound insulation, fibre internet and natural gas.</li>
<li><b>Title deed and invoice:</b> the sale price is shown on the title deed as paid, with a full VAT invoice. In Phase 1 condominium status and the occupancy permit (iskân) are in place and title deeds are ready.</li>
<li><b>Scale:</b> a five-phase residential neighbourhood on 40 dönüm, linked by parks and tree-lined paths. Phase 5 is planned for social facilities with a swimming pool, hammam, sauna and fitness centre.</li>
</ul>
${G([['havadan-dag-manzarasi', 'Antalle Phase 1 and the Taurus Mountains'], ['dubleks-cephe', 'Garden duplex with private pool'], ['enne-salon', 'Show villa living room furnished by ENNE Mobilya'], ['enne-detay', 'A design detail from the show villa']])}
<h2>Phases and availability</h2>
<div class="tblw"><table class="cmp"><thead><tr><th>Phase</th><th>Status</th><th>For sale</th></tr></thead><tbody>
<tr><td>Phase 1</td><td>Completed, occupancy permit, title deeds ready</td><td>4+1 duplex and 2+1 terrace apartment together, two title deeds in one sale. Use them as two homes or as one 3-storey 6+2 building.</td></tr>
<tr><td>Phase 2</td><td>Under construction</td><td>Detached villas and duplexes with covered parking. Contact us for details.</td></tr>
<tr><td>Phase 3</td><td>Launch</td><td>Duplex and terrace apartment can be bought separately; cash and instalment options.</td></tr>
<tr><td>Phases 4 and 5</td><td>Planning stage</td><td>Phase 5: social facilities, technical and management office.</td></tr>
</tbody></table></div>
<p>For the current price list and payment plan, ${WA('message us on WhatsApp')}.</p>
<h2>Location: Altınkale, Döşemealtı</h2>
<p>Antalle is on the D650 highway linking Antalya with Burdur and Isparta, within walking distance of Palmiye Avenue. Konyaaltı Beach is about 25 minutes away, the city centre 28 and the airport 35. Bahçeşehir College and Toplum College are nearby, and as the model shows, a school area has been set aside next to Phase 1. In summer Döşemealtı is cooler and less humid than the coast. For more on the area, read our ${B('dosemealti-villa-yasami-ve-enerji', 'guide to villa life in Döşemealtı')}.</p>
<h2>How ACC HOMES markets Antalle</h2>
<p>ACC HOMES is Antalle’s marketing and advisory partner. We present the project through the on-site sales office and show home in Altınkale, presentations in Turkish, English and Russian, management of the project’s Instagram account, our network of business partners and on-site events such as the Antalle Private Invitation. We also support foreign buyers through remote purchase and the title deed process.</p>
<h2>See Antalle on site</h2>
<p>The ready duplex villas and the ENNE-furnished show home can be visited every day by appointment. Full details are on our ${PR('Antalle Concept Houses project page')}. To plan a visit, ${WA('message us on WhatsApp →')}</p>
${G([['ekip', 'At the sales office during the Antalle Private Invitation']])}`,
      faq: [
        ['Where is Antalle Concept Houses?', 'In Altınkale, Döşemealtı, Antalya, on the D650 highway and within walking distance of Palmiye Avenue. Konyaaltı Beach is about 25 minutes and the airport 35 minutes away.'],
        ['Are there ready-to-move-in villas at Antalle?', 'Yes. Phase 1 is complete with condominium status and occupancy permit, and title deeds are ready. A 4+1 garden duplex and a 2+1 terrace apartment are sold together with two title deeds.'],
        ['Can the duplex and terrace apartment be bought separately?', 'In Phase 3 the 4+1 garden duplex and the 2+1 terrace apartment can be bought separately, with cash and instalment options.'],
        ['Can I visit the show villa?', 'Yes. The show villa furnished by ENNE Mobilya and the terrace apartment can be visited every day by appointment at the sales office in Altınkale.'],
      ],
    },
    ru: {
      title: 'Частное приглашение Antalle: готовые виллы и новые очереди в Дёшемеалты, Анталия',
      seo: 'Частное приглашение Antalle: виллы в Дёшемеалты',
      desc: 'Около 100 гостей осмотрели готовые виллы и шоу-виллу с мебелью ENNE в первый день «Частного приглашения Antalle» в Дёшемеалты.',
      html: `
<p class="lead">28–29 ноября 2026 года ACC HOMES провела «Частное приглашение Antalle» в комплексе Antalle Concept Houses в районе Алтынкале, Дёшемеалты (Анталия). В первый день мы приняли около 100 гостей — в основном инвесторов, а также соседей, живущих в Дёшемеалты. 29 ноября мероприятие продолжилось вторым днём.</p>
<h2>Больше, чем день продаж</h2>
<p>Лучший способ понять Antalle — пройтись по домам. Поэтому вместо прайс-листа мы показали сами дома. Гости осмотрели готовые дуплекс-виллы первой очереди, шоу-виллу с мебелью ENNE Mobilya и квартиру 2+1 с террасой. У макета в офисе продаж мы вместе разобрали очереди проекта площадью 40 дёнюмов (около 4 га), зелёные зоны и пешеходные аллеи. Во второй половине дня общение продолжилось на коктейле под живую акустическую музыку.</p>
${G([['maket-inceleme', 'Гости у макета проекта'], ['ornek-villa-misafirler', 'Гости в гостиной со вторым светом в шоу-вилле'], ['maket-sunum', 'Очереди и участок под школу на макете'], ['kokteyl', 'Момент с коктейля'], ['havuz-basi-ikram', 'Угощение у бассейна'], ['ev-sahipleri', 'Кадр с «Частного приглашения Antalle»']])}
<h2>О чём гости говорили больше всего</h2>
<ul class="ticks">
<li><b>Атмосфера:</b> гостиная со вторым светом, большие окна на бассейн и освещённый внутренний дворик сформировали первое впечатление.</li>
<li><b>Качество работ:</b> проект проектирует и строит одна команда — Lejant Proje из Анкары. Гости увидели качество материалов и отделки вблизи.</li>
<li><b>Продуманные детали:</b> ванная комната и гардеробная при каждой спальне, встроенная техника Franke, тёплые полы и система «умный дом» вызвали больше всего вопросов.</li>
<li><b>Меблированная шоу-вилла:</b> вилла с мебелью ENNE Mobilya показала, как пространство работает в повседневной жизни.</li>
</ul>
<h2>Три партнёра — одно гостеприимство</h2>
<p>Antalle — совместная работа Lejant Proje (земля, архитектура и строительство), ENNE Mobilya (партнёр по мебели) и ACC HOMES (маркетинг и консалтинг). Тёплая, скромная и дружелюбная манера основателя Lejant Proje Арифа Балабана и энергия владельца ENNE Mobilya Antalya Мехмета Гюлтопа задали тон всему дню. Гости узнали о проекте напрямую от человека, который его спроектировал и построил.</p>
<h2>Чем выделяется Antalle Concept Houses</h2>
<ul class="ticks">
<li><b>Два типа жилья:</b> дуплекс 4+1 с садом и собственным переливным бассейном (240 м² внутренней площади брутто) и над ним квартира 2+1 с большой террасой (120 м² брутто).</li>
<li><b>Архитектура, созданная под ветер:</b> внутренние дворики и навесы создают разницу температур между солнечными и затенёнными зонами, и по дому весь день идёт естественный сквозняк.</li>
<li><b>Оснащение:</b> тёплые полы, кондиционеры Mitsubishi Electric во всех комнатах, набор встроенной техники Franke из 6 предметов, «умный дом», электрические рольставни, тепло-, гидро- и шумоизоляция, оптоволоконный интернет и природный газ.</li>
<li><b>Тапу и счёт:</b> цена продажи указывается в тапу в полном объёме, выставляется полный счёт с НДС. В первой очереди оформлены кондоминиум и разрешение на эксплуатацию (iskân), тапу готовы.</li>
<li><b>Масштаб:</b> жилой квартал из пяти очередей на 40 дёнюмах, связанных парками и аллеями. В пятой очереди планируются бассейн, хамам, сауна и фитнес-центр.</li>
</ul>
${G([['havadan-dag-manzarasi', 'Первая очередь Antalle и горы Тавр'], ['dubleks-cephe', 'Дуплекс с садом и собственным бассейном'], ['enne-salon', 'Гостиная шоу-виллы с мебелью ENNE Mobilya'], ['enne-detay', 'Дизайнерская деталь шоу-виллы']])}
<h2>Очереди и наличие</h2>
<div class="tblw"><table class="cmp"><thead><tr><th>Очередь</th><th>Статус</th><th>Продажа</th></tr></thead><tbody>
<tr><td>1-я очередь</td><td>Завершена, iskân, тапу готовы</td><td>Дуплекс 4+1 и квартира 2+1 вместе, два тапу в одной сделке. Как два отдельных дома или как один 3-этажный дом 6+2.</td></tr>
<tr><td>2-я очередь</td><td>Идёт строительство</td><td>Отдельные виллы и дуплексы с крытой парковкой. Напишите нам для деталей.</td></tr>
<tr><td>3-я очередь</td><td>Старт продаж</td><td>Дуплекс и квартиру с террасой можно купить отдельно; оплата наличными или в рассрочку.</td></tr>
<tr><td>4-я и 5-я очереди</td><td>Этап планирования</td><td>5-я очередь: социальная инфраструктура, технический и управляющий офис.</td></tr>
</tbody></table></div>
<p>Актуальный прайс-лист и график платежей — ${WA('напишите нам в WhatsApp')}.</p>
<h2>Расположение: Алтынкале, Дёшемеалты</h2>
<p>Antalle находится на трассе D650, соединяющей Анталию с Бурдуром и Ыспартой, в пешей доступности от проспекта Палмийе. До пляжа Коньяалты около 25 минут, до центра города — 28, до аэропорта — 35. Рядом колледжи Bahçeşehir и Toplum; как видно на макете, рядом с первой очередью выделен участок под школу. Летом в Дёшемеалты прохладнее и менее влажно, чем на побережье. Подробнее о районе — в нашей статье ${B('dosemealti-villa-yasami-ve-enerji', 'о жизни в вилле в Дёшемеалты')}.</p>
<h2>Как ACC HOMES продвигает Antalle</h2>
<p>ACC HOMES — партнёр Antalle по маркетингу и консалтингу. Мы представляем проект через офис продаж и шоу-виллу в Алтынкале, презентации на турецком, английском и русском языках, ведение Instagram проекта, сеть наших бизнес-партнёров и мероприятия на объекте, такие как «Частное приглашение Antalle». Иностранным покупателям мы помогаем с дистанционной покупкой и оформлением тапу.</p>
<h2>Посмотрите Antalle вживую</h2>
<p>Готовые дуплекс-виллы и шоу-виллу с мебелью ENNE можно осмотреть ежедневно по записи. Все подробности — на ${PR('странице проекта Antalle Concept Houses')}. Чтобы запланировать визит, ${WA('напишите нам в WhatsApp →')}</p>
${G([['ekip', 'В офисе продаж во время «Частного приглашения Antalle»']])}`,
      faq: [
        ['Где находится Antalle Concept Houses?', 'В районе Алтынкале, Дёшемеалты (Анталия), на трассе D650, в пешей доступности от проспекта Палмийе. До пляжа Коньяалты около 25 минут, до аэропорта — 35.'],
        ['Есть ли в Antalle готовые виллы?', 'Да. Первая очередь завершена: оформлены кондоминиум и разрешение на эксплуатацию, тапу готовы. Дуплекс 4+1 с садом и квартира 2+1 с террасой продаются вместе, с двумя тапу.'],
        ['Можно ли купить дуплекс и квартиру с террасой отдельно?', 'В третьей очереди дуплекс 4+1 и квартиру 2+1 можно купить отдельно; доступна оплата наличными или в рассрочку.'],
        ['Можно ли осмотреть шоу-виллу?', 'Да. Шоу-виллу с мебелью ENNE Mobilya и квартиру с террасой можно осмотреть ежедневно по записи в офисе продаж в Алтынкале.'],
      ],
    },
  },
];
