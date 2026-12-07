// Blog 27 (07.12.2026): Altınova Math UNO & DOS yatırım analizi (TR/EN/RU).
// Kaynak: Math Yapı 21.10.2026 satış listesi (projects.mjs) ve Emlakjet Kepez ilan ortalaması (Ekim 2026).
// Getiri vaadi yok; KDV/stopaj oranı verilmez, mali müşavire yönlendirilir.
const P = (s, t) => `<a href="{{URL:projects}}${s}/">${t}</a>`;
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const S = `<ol class="nsources">${[
  L('https://www.emlakjet.com/emlak-piyasasi/satilik-daire/antalya', 'Emlakjet: Antalya satılık daire piyasası (ilan ortalamaları)'),
  L('https://www.instagram.com/math.yapi/', 'Math Yapı (geliştirici)'),
].join('')}</ol>`;

export const POSTS27 = [
  {
    slug: 'altinova-math-uno-dos-yatirim-analizi', cat: 'yatirim', date: '2026-12-07', icon: '🏢',
    tr: {
      title: 'Altınova’da Math UNO ve DOS: Ticari Aksta Yatırım Analizi',
      seo: 'Altınova Math UNO & DOS: Yatırım Analizi 2026',
      desc: 'Mall of Antalya’ya yürüme mesafesindeki Math UNO ofis-dükkan ve DOS konutları: konum, metrekare, ödeme planı, riskler ve kime uygun olduğu.',
      html: `<p>Antalya’da yatırım denince akla çoğu zaman sahil şeridi gelir. Oysa şehrin son yıllarda en hızlı ticari dönüşümünü yaşayan bölgelerinden biri Kepez Altınova. Mall of Antalya, IKEA, Agora AVM, Deepo ve tramvay hattı aynı aks üzerinde; havalimanı yaklaşık 3 km uzakta. Bu yazıda yetkili satış ofisi olduğumuz Math Yapı’nın ${P('math-uno-dos', 'UNO ve DOS projelerini')} bir yatırımcının bakması gereken ölçütlerle ele alıyoruz.</p>
<h2>Konum: yürüme mesafesinde ne var</h2>
<p>Projeden tramvay durağına, IKEA’ya, Agora AVM’ye, Metro Market’e, Deepo ve Mall of Antalya’ya yürüyerek yaklaşık 2 dakika. Araçla havalimanı 8 dakika, Lara plajları 4 km. Ticari gayrimenkulde değeri belirleyen ilk unsur yaya ve araç trafiğidir; Altınova’da bu trafiği alışveriş merkezleri, havalimanı bağlantısı ve toplu taşıma birlikte oluşturuyor.</p>
<h2>İki proje, iki farklı yatırım profili</h2>
<p><b>Math UNO (ticari imarlı):</b> 2.500 m² arsa, 5.000 m² inşaat alanı. 20 adet 1+1 (55,44 m² brüt) ve 20 adet 2+1 (84,33 m² brüt) birim ofis ya da konut olarak kullanılabiliyor; ayrıca toplam 1.000 m² cadde cepheli mağaza alanı (UNO Stores) var.</p>
<p><b>Math DOS (aile konutu):</b> 2.611 m² arsa, 4.800 m² inşaat alanı; 1+1, 2+1 ve sınırlı sayıda 3+1 konut. Açık havuz, fitness, sauna ve çocuk oyun alanı bulunuyor.</p>
<p>Her iki projede güneş enerjisi sistemi, elektrikli araç şarj istasyonu, yangın sprinkler sistemi ve 7/24 kamera güvenliği yer alıyor.</p>
<h2>Fiyat ve ödeme</h2>
<p>Math Yapı’nın 21.10.2026 tarihli listesine göre Math UNO’da fiyatlar <b>141.000 dolardan</b> başlıyor. Ödeme planı <b>%50 peşinat, kalanı 12 ay vade farksız</b>; teslim <b>Mart 2027</b>. Liste tarihinden bu yana fiyat ve stok değişmiş olabilir; güncel durumu satış ofisinden teyit edin.</p>
<p>Bölge karşılaştırması için: Emlakjet verilerine göre Kepez’de satılık dairelerin ortalama ilan fiyatı Ekim 2026’da <b>45.851 ₺/m²</b>, yıllık değişim <b>+%31,4</b>. Bu rakam ilçe geneli ve konut ortalamasıdır; ticari aks üzerindeki ofis ve dükkânlar doğrudan bu ortalamayla kıyaslanmamalı. İlçeler arası fark için ${B('antalyada-nereden-ev-alinir-konyaalti-lara-altintas', 'Antalya’da nereden ev alınır')} yazımıza bakabilirsiniz.</p>
<h2>Kime uygun</h2>
<ul><li><b>Kira geliri hedefleyen yatırımcı:</b> AVM ve havalimanı çevresinde ofis, iş amaçlı konaklama ya da cadde cepheli dükkân talebi.</li><li><b>Kendi işini kuracak şirket veya serbest meslek sahibi:</b> tabela değeri yüksek, ulaşımı kolay bir adres; şirket alımlarında faturalı satış yapılıyor.</li><li><b>Aile:</b> DOS tarafında sosyal donatılı, merkeze yakın bir konut.</li><li><b>Yabancı alıcı:</b> proje yabancıya satışa uygun.</li></ul>
<h2>Dikkat edilmesi gerekenler</h2>
<ul><li><b>Teslim riski:</b> Proje inşaat aşamasında. Sözleşmede teslim tarihi, gecikme hükümleri ve tapu devrinin zamanı açıkça yazmalı.</li><li><b>Kullanım niteliği:</b> Birimin tapuda “işyeri” mi “konut” mu olarak geçtiği; KDV’yi, aidatı ve kira gelirinin vergilendirmesini etkiler. Güncel oranları mali müşavirinizle teyit edin.</li><li><b>Kira beklentisi:</b> Getiriyi ilan fiyatlarıyla değil, bölgede gerçekleşmiş kiralamalarla hesaplayın.</li><li><b>Vatandaşlık:</b> Türk vatandaşlığı başvurusunda yasal asgari yatırım tutarı ve diğer şartlar ayrıca aranır; ayrıntılar ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'vatandaşlık rehberimizde')}.</li></ul>
<h2>Sonuç</h2>
<p>Altınova, Antalya’da konuttan çok ticari kullanımın ve ulaşım bağlantısının değeri belirlediği bir bölge. Math UNO bu aksta ticari yatırım arayanlara, DOS ise merkeze yakın, sakin bir aile yaşamı isteyenlere hitap ediyor. Doğru birimi seçmek için kat, cephe, metrekare ve ödeme planını kendi bütçe ve getiri hedefinizle birlikte değerlendirmek gerekir.</p>
<p>Güncel fiyat listesi, kat planları ve yerinde gösterim için <b>ACC HOMES profesyonellerimizle iletişime geçin.</b></p>
<p class="nnote">Genel bilgilendirme amaçlıdır; yatırım tavsiyesi değildir. Fiyatlar bilgilendirme amaçlıdır, değerleme yerine geçmez.</p>
<h2>Kaynaklar</h2>${S}`,
      faq: [
        ['Math UNO’da birimler konut olarak kullanılabilir mi?', 'Evet, 1+1 ve 2+1 birimler ofis ya da konut olarak kullanılabilecek şekilde planlandı. Tapudaki niteliği satış öncesinde teyit edilmelidir.'],
        ['Math UNO ve DOS ne zaman teslim edilecek?', 'Math Yapı’nın açıkladığı teslim tarihi Mart 2027’dir.'],
        ['Ödeme planı nasıl?', 'Math Yapı’nın 21.10.2026 tarihli listesine göre %50 peşinat, kalanı 12 ay vade farksız. Güncel koşullar satış ofisinden teyit edilmelidir.'],
        ['Yabancılar Math UNO veya DOS’tan alabilir mi?', 'Evet, proje yabancıya satışa uygundur.'],
        ['Havalimanına ve AVM’lere uzaklık ne kadar?', 'Mall of Antalya, IKEA ve tramvay yürüyerek yaklaşık 2 dakika; havalimanı yaklaşık 3 km, araçla 8 dakika.'],
      ],
    },
    en: {
      title: 'Math UNO and DOS in Altınova: An Investment Analysis on Antalya’s Commercial Corridor',
      seo: 'Math UNO & DOS Altınova: Investment Analysis',
      desc: 'Math UNO offices and shops and DOS family homes, a short walk from Mall of Antalya: location, sizes, payment plan, risks and who they suit.',
      html: `<p>When people talk about investing in Antalya they usually think of the coast. Yet one of the city’s fastest-changing commercial areas is Altınova in Kepez. Mall of Antalya, IKEA, Agora, Deepo and the tram line sit on the same corridor, and the airport is about 3 km away. Here we look at Math Yapı’s ${P('math-uno-dos', 'UNO and DOS projects')}, for which we are the authorised sales office, using the criteria an investor should check.</p>
<h2>Location: what is within walking distance</h2>
<p>The tram stop, IKEA, Agora, Metro Market, Deepo and Mall of Antalya are about a 2-minute walk away. The airport is 8 minutes by car and Lara’s beaches 4 km. For commercial property, footfall and traffic come first; in Altınova they are driven by the malls, the airport link and public transport together.</p>
<h2>Two projects, two investment profiles</h2>
<p><b>Math UNO (commercially zoned):</b> 2,500 m² plot, 5,000 m² construction area. Twenty 1+1 units (55.44 m² gross) and twenty 2+1 units (84.33 m² gross) can be used as offices or homes, plus 1,000 m² of street-front retail (UNO Stores).</p>
<p><b>Math DOS (family homes):</b> 2,611 m² plot, 4,800 m² construction area; 1+1, 2+1 and a limited number of 3+1 homes, with an outdoor pool, gym, sauna and children’s play area.</p>
<p>Both projects have solar power, EV charging, fire sprinklers and 24/7 CCTV.</p>
<h2>Price and payment</h2>
<p>According to Math Yapı’s price list of 21 October 2026, Math UNO starts from <b>$141,000</b>, with <b>50% down and the balance over 12 months interest-free</b>; handover is planned for <b>March 2027</b>. Prices and availability may have changed since; please confirm with the sales office.</p>
<p>For context: according to Emlakjet, the average asking price for apartments in Kepez was <b>₺45,851/m²</b> in October 2026, up <b>31.4%</b> year on year. This is a district-wide residential average; offices and shops on the commercial corridor should not be compared with it directly.</p>
<h2>Who it suits</h2>
<ul><li><b>Income investors:</b> demand for offices, business stays and street-front shops around the malls and airport.</li><li><b>Companies and self-employed professionals:</b> a visible, accessible address; invoiced sales are available for company purchases.</li><li><b>Families:</b> a centrally located home with amenities in DOS.</li><li><b>Foreign buyers:</b> the project is eligible for sale to foreigners.</li></ul>
<h2>Points to check</h2>
<ul><li><b>Delivery risk:</b> the project is under construction; the contract should state the handover date, delay clauses and when the title deed is transferred.</li><li><b>Use class:</b> whether the title deed lists the unit as commercial or residential affects VAT, service charges and rental tax; confirm current rates with an accountant.</li><li><b>Rent expectations:</b> base yield on completed lettings in the area, not asking prices.</li><li><b>Citizenship:</b> the legal minimum investment and other conditions apply separately; see our ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'citizenship guide')}.</li></ul>
<h2>Conclusion</h2>
<p>In Altınova, value is driven more by commercial use and transport links than by housing. Math UNO suits buyers looking for a commercial investment on this corridor, while DOS suits families who want a quiet, central home. Choosing the right unit means weighing floor, aspect, size and payment plan against your own budget and return targets.</p>
<p>For the current price list, floor plans and a site visit, <b>contact the ACC HOMES professionals.</b></p>
<p class="nnote">General information only, not investment advice. Prices are indicative and not a valuation.</p>
<h2>Sources</h2>${S}`,
      faq: [
        ['Can Math UNO units be used as homes?', 'Yes, the 1+1 and 2+1 units are planned for use as offices or homes. The use class on the title deed should be confirmed before purchase.'],
        ['When will Math UNO and DOS be completed?', 'Math Yapı has announced March 2027 as the handover date.'],
        ['What is the payment plan?', 'According to Math Yapı’s list of 21 October 2026: 50% down and the balance over 12 months interest-free. Confirm current terms with the sales office.'],
        ['Can foreigners buy in Math UNO or DOS?', 'Yes, the project is eligible for sale to foreigners.'],
        ['How far is it from the airport and malls?', 'Mall of Antalya, IKEA and the tram are about a 2-minute walk; the airport is about 3 km, 8 minutes by car.'],
      ],
    },
    ru: {
      title: 'Math UNO и DOS в Алтынове: инвестиционный анализ на торговой оси Анталии',
      seo: 'Math UNO и DOS, Алтынова: анализ инвестиций',
      desc: 'Офисы и магазины Math UNO и семейные квартиры DOS рядом с Mall of Antalya: локация, площади, план оплаты, риски и для кого подходит.',
      html: `<p>Алтынова (район Кепез) — один из самых быстро меняющихся торговых районов Анталии. Mall of Antalya, IKEA, Agora, Deepo и трамвай находятся на одной оси, аэропорт — примерно в 3 км. Мы — официальный офис продаж проектов ${P('math-uno-dos', 'Math UNO и DOS')} компании Math Yapı.</p>
<h2>Локация</h2>
<p>До трамвая, IKEA, Agora, Metro Market, Deepo и Mall of Antalya — около 2 минут пешком. До аэропорта 8 минут на машине, до пляжей Лары 4 км.</p>
<h2>Два проекта — два профиля</h2>
<p><b>Math UNO (коммерческое зонирование):</b> участок 2 500 м², 5 000 м² строительства; 20 юнитов 1+1 (55,44 м² брутто) и 20 юнитов 2+1 (84,33 м² брутто) под офис или жильё, а также 1 000 м² магазинов на улицу.</p>
<p><b>Math DOS (семейное жильё):</b> участок 2 611 м², 4 800 м² строительства; 1+1, 2+1 и несколько 3+1, открытый бассейн, фитнес, сауна, детская площадка.</p>
<h2>Цена и оплата</h2>
<p>По прайс-листу Math Yapı от 21.10.2026 цены в Math UNO — <b>от $141 000</b>; <b>50% первый взнос, остаток 12 месяцев без процентов</b>; сдача — <b>март 2027</b>. Актуальные цены уточняйте в офисе продаж.</p>
<p>Для ориентира: по данным Emlakjet средняя цена предложения квартир в Кепезе в октябре 2026 — <b>45 851 ₺/м²</b>, +31,4% за год. Это средняя по жилью в районе; коммерческие объекты напрямую с ней не сравниваются.</p>
<h2>На что обратить внимание</h2>
<ul><li>Сроки сдачи и условия о задержке в договоре.</li><li>Назначение в тапу (коммерческое или жилое) влияет на НДС, айдат и налог с аренды — уточните у бухгалтера.</li><li>Доходность считайте по реальным сделкам аренды, а не по объявлениям.</li><li>Для гражданства действуют отдельные требования; см. ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'наш гид')}.</li></ul>
<p>Актуальный прайс, планировки и показ на объекте — <b>свяжитесь со специалистами ACC HOMES.</b></p>
<p class="nnote">Справочная информация, не инвестиционная рекомендация.</p>
<h2>Источники</h2>${S}`,
      faq: [
        ['Можно ли использовать юниты Math UNO как жильё?', 'Да, 1+1 и 2+1 спроектированы под офис или жильё; назначение в тапу нужно проверить до покупки.'],
        ['Когда сдача?', 'Math Yapı объявила срок сдачи — март 2027.'],
        ['Могут ли иностранцы купить?', 'Да, проект подходит для продажи иностранцам.'],
        ['Какой план оплаты?', 'По прайсу от 21.10.2026: 50% первый взнос, остаток 12 месяцев без процентов; условия уточняйте в офисе продаж.'],
      ],
    },
  },
];
