// Haber (04.12.2026): Döşemealtı 2026 yatırımları — villa sahibi ve villa alıcısı gözüyle (TR/EN/RU).
// Ana sitedeki yazıdan farklı metin. Kaynaklar aşağıda; doğrulanamayan sosyal medya rakamları kullanılmadı. Fiyat artışı/getiri iddiası yok.
const MAIN = 'https://acchomesantalya.com';
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const faq = (a) => a.map(([q, x]) => `<h3>${q}</h3><p>${x}</p>`).join('');
const SRC = (h) => `<p class="srcs"><b>${h}:</b> <a href="https://www.worldbank.org/tr/news/press-release/2026/06/05/world-bank-group-supports-resilient-municipal-infrastructure-to-modernize-cities-in-turkiye" target="_blank" rel="noopener nofollow">Dünya Bankası (05.06.2026)</a> · <a href="https://www.haberkenti.com/yesil-ve-gelecegin-sehirleri-antalyaya-105-milyon-avroluk-yatirim" target="_blank" rel="noopener nofollow">Haberkenti / İHA (13.11.2026)</a> · <a href="https://www.asat.gov.tr/FileUpload/MediaFolder/ae66f8a5-53d8-438f-a1c4-bb3f430479c7.pdf" target="_blank" rel="noopener nofollow">ASAT paydaş planı</a> · <a href="https://www.dha.com.tr/yerel-haberler/antalya/dosemealtinda-kanalizasyon-ve-asfalt-calismala-2897637" target="_blank" rel="noopener nofollow">DHA (24.06.2026)</a> · <a href="https://www.gazetebirlik.com/yasam/antalyanin-musluklarina-dev-yatirim-kuzey-antalyada-sona-gelindi/1009126" target="_blank" rel="noopener nofollow">Yeni Birlik (04.06.2026)</a> · <a href="https://www.emlaknews.com.tr/haberler/antalya-dosemealtina-285-milyar-tllik-avm-yatirimi-yapiliyor/" target="_blank" rel="noopener nofollow">EmlakNews (25.11.2026)</a></p>`;

export const DOSEMEALTI_2026_POST = {
  cat: 'bolge', date: '2026-12-04', img: 'havadan-dag-manzarasi',
  slug: 'dosemealti-2026-yatirimlari-villa', slugEn: 'dosemealti-2026-investments-villas', slugRu: 'dyoshemealty-investitsii-2026-villy',
  tr: {
    t: 'Döşemealtı 2026 yatırımları: villa sahipleri ve villa alacaklar için ne değişiyor',
    d: 'Dünya Bankası finansmanlı 45 milyon avroluk atıksu projesi, ASAT kanalizasyon ve içme suyu çalışmaları, Altınkale AVM ve kavşak. Döşemealtı’nda villa alırken ve kiraya verirken bilmeniz gerekenler.',
    b: [
      ['Villa bölgesinde altyapı dönemi', '<p>Döşemealtı’nı villa bölgesi yapan şey geniş arsalar, temiz hava ve şehre yakın sakinlik. Bölgenin en sık konuşulan eksiği ise altyapıydı: bazı sokaklarda kanalizasyon yok, içme suyu kapasitesi büyüyen nüfusa yetişmeye çalışıyor. 2026, bu konuda ilçe için yoğun bir yıl oldu.</p>'],
      ['1. Dünya Bankası’ndan 45 milyon avroluk atıksu projesi', `<p>Dünya Bankası’nın Haziran 2026’da onayladığı Yeşil ve Geleceğin Şehirleri kredisi kapsamında, Döşemealtı İlçesi Atıksu Şebekesi İnşaatı Projesi için 45 milyon avroluk bütçe planlandı. Projeyi ASAT yürütecek; imzalar Kasım 2026’da Antalya’daki COP31’de atıldı. ASAT’ın paydaş planında Yeniköy ve Altınkale’deki hat güzergâhları yer alıyor; bu iki mahalle Döşemealtı’ndaki villa arzının önemli bir bölümünü barındırıyor.</p>`],
      ['2. Kanalizasyon, asfalt ve içme suyu', `${ul(['<b>Kanalizasyon:</b> ASAT, Yeniköy, Çıplaklı ve Bahçeyaka’da 124 km’lik şebeke üzerinde çalışıyor; Haziran 2026’da 48 km tamamlanmış, Yeniköy’de asfalt başlamıştı.', '<b>İçme suyu:</b> Kovanlık’taki Kuzey Antalya İçmesuyu Tesisi Haziran 2026’da %90 seviyesine ulaştı; 10 bin m³’lük depo ve 1.750 metrelik çelik hat içeriyor.'])}`],
      ['3. Günlük yaşam: AVM ve kavşak', `<p>Altınkale’de 90 mağazalı, yaklaşık 70 bin m²’lik bir AVM için ÇED süreci başladı (yatırım bedeli 2 milyar 855 milyon TL). Altınkale Farklı Seviyeli Kavşağı 10 Nisan 2026’da açıldı. Ayrıntılar için <a href="/blog/dosemealti-villa-yasami-avm-otel-projeleri/">Döşemealtı’nda villa yaşamı ve AVM yazımıza</a> bakabilirsiniz.</p>`],
      ['Villa alırken kontrol listesi', `${ul(['<b>Kanalizasyon:</b> villa şebekeye bağlı mı, fosseptik mi? Şebeke güzergâhı sokağınızdan geçiyor mu?', '<b>Su ve doğalgaz:</b> abonelik durumu ve hat mesafesi.', '<b>İmar ve iskân:</b> villanın ve havuzun ruhsat durumu.', '<b>Fiyat:</b> “altyapı geliyor” diye yükseltilmiş ilanlar yerine benzer villaların gerçek satışlarına bakın.'])}<p>Bu kontrolleri ACC VILLAS olarak alım sürecinde sizinle birlikte yapıyoruz.</p>`],
      ['Villanızı kiraya vermek istiyorsanız', '<p>Altyapısı tamamlanan sokaklardaki villalar uzun dönem kiracı tarafında daha kolay değerlendiriliyor. Ev sahibinden kiralama komisyonu almıyoruz; fotoğraf ve ilan masraflarını biz karşılıyoruz. <a href="/villami-kiraya-ver/dosemealti/">Döşemealtı’nda villamı kiraya vermek</a> sayfamızdan başvurabilirsiniz.</p>'],
      ['Sıkça sorulan sorular', faq([['Döşemealtı’na 2026’da hangi altyapı yatırımları yapılıyor?', 'Dünya Bankası finansmanlı 45 milyon avroluk atıksu şebekesi projesi, ASAT’ın 124 km’lik kanalizasyon çalışması ve Kovanlık’taki Kuzey Antalya İçmesuyu Tesisi.'], ['Bu yatırımlar villa fiyatlarını artırır mı?', 'Bunu garanti eden bir veri yok. Altyapı yaşam kalitesini artırır; fiyatı ise konum, arsa, yapı ve emsal satışlar belirler. Ücretsiz değerlemede bunları birlikte inceliyoruz.']])],
      ['Kaynaklar', SRC('Kaynaklar')],
    ],
    end: 'Döşemealtı’nda villa almak, satmak ya da kiraya vermek için bize yazın; Altınkale’deki ofisimizde görüşelim.',
  },
  en: {
    t: 'Döşemealtı 2026 investments: what changes for villa owners and buyers',
    d: 'A EUR 45 million World Bank-funded wastewater project, ASAT sewerage and drinking water works, the Altınkale mall and junction. What to know when buying or letting a villa in Döşemealtı.',
    b: [
      ['An infrastructure year in villa country', '<p>Döşemealtı is villa country because of large plots, clean air and a calm setting close to the city. Its most-discussed weakness has been infrastructure: some streets lack sewers and water capacity is racing to keep up with growth. 2026 has been a busy year on that front.</p>'],
      ['1. A EUR 45 million World Bank wastewater project', '<p>Under the Green and Future Cities loan approved by the World Bank in June 2026, EUR 45 million is planned for the Döşemealtı District Wastewater Network Construction Project. ASAT will implement it; agreements were signed at COP31 in Antalya in November 2026. ASAT’s stakeholder plan shows routes in Yeniköy and Altınkale, two neighbourhoods with much of Döşemealtı’s villa supply.</p>'],
      ['2. Sewers, asphalt and drinking water', `${ul(['<b>Sewers:</b> ASAT is building a 124 km network in Yeniköy, Çıplaklı and Bahçeyaka; 48 km was done by June 2026 and asphalt had started in Yeniköy.', '<b>Drinking water:</b> the North Antalya Drinking Water Plant in Kovanlık was 90% complete in June 2026, with a 10,000 m³ reservoir and a 1,750 m steel main.'])}`],
      ['3. Daily life: mall and junction', '<p>An environmental review has started for a 90-store, roughly 70,000 m² mall in Altınkale (TRY 2.855 billion). The Altınkale junction opened on 10 April 2026. See <a href="/en/blog/dosemealti-villa-living-mall-hotel-projects/">our article on villa living and the mall</a>.</p>'],
      ['Checklist when buying a villa', `${ul(['<b>Sewer:</b> is the villa connected or on a septic tank? Will the network pass your street?', '<b>Water and gas:</b> subscriptions and distance to the mains.', '<b>Permits:</b> licence and occupancy status of the villa and pool.', '<b>Price:</b> look at real sales of similar villas, not listings raised on “infrastructure is coming”.'])}<p>ACC VILLAS does these checks with you during the purchase.</p>`],
      ['Letting your villa', '<p>Villas on finished streets are easier to let long term. We charge landlords no letting commission and cover photography and listing costs. See <a href="/en/let-your-villa/">let your villa</a>.</p>'],
      ['Frequently asked questions', faq([['What infrastructure is being built in Döşemealtı in 2026?', 'A EUR 45 million World Bank-funded wastewater network, ASAT’s 124 km sewer works and the North Antalya Drinking Water Plant in Kovanlık.'], ['Will this raise villa prices?', 'No data guarantees that. Infrastructure improves quality of life; price depends on location, plot, build and comparable sales. We review these in a free valuation.']])],
      ['Sources', SRC('Sources')],
    ],
    end: 'Write to us to buy, sell or let a villa in Döşemealtı; meet us at our Altınkale office.',
  },
  ru: {
    t: 'Инвестиции в Дёшемеалты в 2026 году: что меняется для владельцев и покупателей вилл',
    d: 'Канализационная сеть на 45 млн евро при финансировании Всемирного банка, работы ASAT по воде и канализации, ТЦ и развязка в Алтынкале. Что важно при покупке и сдаче виллы.',
    b: [
      ['Год инфраструктуры', '<p>Дёшемеалты ценят за большие участки, чистый воздух и тишину рядом с городом. Главным слабым местом была инфраструктура: на части улиц нет канализации. 2026 год стал для района годом больших проектов.</p>'],
      ['1. Канализация на 45 млн евро', '<p>В рамках кредита Всемирного банка «Зелёные города будущего» (июнь 2026) на канализационную сеть Дёшемеалты запланировано 45 млн евро. Проект ведёт ASAT; соглашения подписаны на COP31 в Анталии в ноябре 2026. В плане ASAT — трассы в Еникёй и Алтынкале, где сосредоточена большая часть вилл района.</p>'],
      ['2. Канализация и вода', `${ul(['<b>Канализация:</b> ASAT строит 124 км сети в Еникёй, Чыплаклы и Бахчеяка; к июню 2026 готово 48 км.', '<b>Питьевая вода:</b> станция «Северная Анталия» в Кованлыке готова на 90% (июнь 2026), резервуар 10 000 м³.'])}`],
      ['Что проверить при покупке виллы', `${ul(['Подключение к канализации или септик.', 'Вода и газ.', 'Разрешения на виллу и бассейн.', 'Реальные сделки по аналогам, а не цены «на новостях».'])}<p>ACC VILLAS проверяет это вместе с вами.</p>`],
      ['Частые вопросы', faq([['Вырастут ли цены на виллы?', 'Гарантий нет. Инфраструктура повышает качество жизни; цену определяют расположение, участок, постройка и аналоги.']])],
      ['Источники', SRC('Источники')],
    ],
    end: 'Напишите нам, чтобы купить, продать или сдать виллу в Дёшемеалты.',
  },
};
