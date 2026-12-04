// Blog 23 (04.12.2026): Döşemealtı 2026 yatırımları — Dünya Bankası atıksu projesi, ASAT kanalizasyon ve içme suyu, Altınkale AVM, kavşak (TR/EN/RU).
// Kaynaklar aşağıda. Doğrulanamayan sosyal medya rakamları (ASAT ek ödenek, GES, doğalgaz tutarları) rakam verilmeden "teyit edilemedi" diye anıldı.
// Fiyat artışı / getiri / garanti iddiası yok.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const ANT = (t) => `<a href="{{URL:projects}}antalle-concept-houses/">${t}</a>`;
const NOX = (t) => `<a href="{{URL:projects}}nox-apt-dosemealti/">${t}</a>`;
const AREA = (t) => `<a href="{{URL:areas}}dosemealti/">${t}</a>`;
const LET = (t) => `<a href="{{URL:letAntalya}}">${t}</a>`;
const VIL = 'https://accvillas.com';
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const SRC = `<ol class="nsources">
${L('https://www.worldbank.org/tr/news/press-release/2026/06/05/world-bank-group-supports-resilient-municipal-infrastructure-to-modernize-cities-in-turkiye', 'Dünya Bankası, Antalya ve Konya için 191,5 milyon avroluk kredi (05.06.2026)')}
${L('https://www.haberkenti.com/yesil-ve-gelecegin-sehirleri-antalyaya-105-milyon-avroluk-yatirim', 'Haberkenti / İHA, Antalya’ya 105 milyon avroluk yatırım, COP31 imza töreni (13.11.2026)')}
${L('https://www.asat.gov.tr/FileUpload/MediaFolder/ae66f8a5-53d8-438f-a1c4-bb3f430479c7.pdf', 'ASAT, Döşemealtı İlçesi Atıksu Şebekesi İnşaatı Projesi Paydaş Katılım Planı')}
${L('https://www.dha.com.tr/yerel-haberler/antalya/dosemealtinda-kanalizasyon-ve-asfalt-calismala-2897637', 'DHA, Döşemealtı’nda kanalizasyon ve asfalt çalışmaları (24.06.2026)')}
${L('https://www.gazetebirlik.com/yasam/antalyanin-musluklarina-dev-yatirim-kuzey-antalyada-sona-gelindi/1009126', 'Yeni Birlik, Kuzey Antalya İçmesuyu Tesisi’nde sona gelindi (04.06.2026)')}
${L('https://www.ekonomigazetesi.com/sehirler/antalyanin-suyuna-1-milyar-250-milyon-liralik-yatirim-52523', 'Ekonomi Gazetesi, Antalya’nın suyuna 1 milyar 250 milyon liralık yatırım')}
${L('https://www.emlaknews.com.tr/haberler/antalya-dosemealtina-285-milyar-tllik-avm-yatirimi-yapiliyor/', 'EmlakNews, Döşemealtı’na 2,85 milyar TL’lik AVM yatırımı (25.11.2026)')}
${L('https://www.haberturk.com/antalya-da-altinkale-farkli-seviyeli-kavsagi-acildi-3876394-ekonomi', 'Habertürk, Altınkale Farklı Seviyeli Kavşağı açıldı (10.04.2026)')}
</ol>`;

const TBL = {
  tr: `<table class="tbl"><thead><tr><th>Yatırım</th><th>Tutar</th><th>Kapsam</th><th>Durum</th></tr></thead><tbody>
<tr><td>Döşemealtı Atıksu Şebekesi (Dünya Bankası, Yeşil ve Geleceğin Şehirleri)</td><td>45 milyon avro (planlanan)</td><td>İlçe atıksu toplama şebekesi; ASAT belgelerinde Yeniköy ve Altınkale güzergâhları</td><td>Finansman imzası COP31’de, Kasım 2026</td></tr>
<tr><td>ASAT kanalizasyon ve asfalt</td><td>Açıklanmadı</td><td>Yeniköy Sanayi Sitesi, Yeniköy, Çıplaklı, Bahçeyaka; 124 km şebeke</td><td>Haziran 2026’da 48 km tamam, Yeniköy’de asfalt başladı</td></tr>
<tr><td>Kuzey Antalya İçmesuyu Tesisi (Kovanlık)</td><td>1 milyar 250 milyon TL</td><td>10 bin m³ depo, 4,1 MVA su üretim tesisi, 1.750 m çelik hat</td><td>Haziran 2026’da fiziki ilerleme %90</td></tr>
<tr><td>Altınkale AVM (MEF)</td><td>2 milyar 855 milyon TL</td><td>Yaklaşık 70 bin m², 90 mağaza</td><td>ÇED süreci, Kasım 2026</td></tr>
<tr><td>Altınkale Farklı Seviyeli Kavşağı</td><td>—</td><td>Antalya–Burdur yolu bağlantısı</td><td>10 Nisan 2026’da açıldı</td></tr>
</tbody></table>`,
  en: `<table class="tbl"><thead><tr><th>Investment</th><th>Amount</th><th>Scope</th><th>Status</th></tr></thead><tbody>
<tr><td>Döşemealtı Wastewater Network (World Bank, Green and Future Cities)</td><td>EUR 45 million (planned)</td><td>District wastewater collection network; ASAT documents show routes in Yeniköy and Altınkale</td><td>Financing signed at COP31, November 2026</td></tr>
<tr><td>ASAT sewerage and asphalt</td><td>Not disclosed</td><td>Yeniköy industrial estate, Yeniköy, Çıplaklı, Bahçeyaka; 124 km network</td><td>48 km complete in June 2026; asphalt started in Yeniköy</td></tr>
<tr><td>North Antalya Drinking Water Plant (Kovanlık)</td><td>TRY 1.25 billion</td><td>10,000 m³ reservoir, 4.1 MVA plant, 1,750 m steel main</td><td>90% physically complete in June 2026</td></tr>
<tr><td>Altınkale shopping mall (MEF)</td><td>TRY 2.855 billion</td><td>About 70,000 m², 90 stores</td><td>Environmental review, November 2026</td></tr>
<tr><td>Altınkale grade-separated junction</td><td>—</td><td>Antalya–Burdur road connection</td><td>Opened 10 April 2026</td></tr>
</tbody></table>`,
  ru: `<table class="tbl"><thead><tr><th>Проект</th><th>Сумма</th><th>Что входит</th><th>Статус</th></tr></thead><tbody>
<tr><td>Канализационная сеть Дёшемеалты (Всемирный банк, «Зелёные города будущего»)</td><td>45 млн евро (план)</td><td>Сеть сбора стоков района; в документах ASAT — участки в Еникёй и Алтынкале</td><td>Финансирование подписано на COP31, ноябрь 2026</td></tr>
<tr><td>Канализация и асфальт ASAT</td><td>Не раскрыта</td><td>Промзона Еникёй, Еникёй, Чыплаклы, Бахчеяка; 124 км сети</td><td>48 км готово в июне 2026; в Еникёй начали асфальт</td></tr>
<tr><td>Водоочистная станция «Северная Анталия» (Кованлык)</td><td>1,25 млрд TL</td><td>Резервуар 10 000 м³, станция 4,1 МВА, 1 750 м стального водовода</td><td>Готовность 90% в июне 2026</td></tr>
<tr><td>ТЦ в Алтынкале (MEF)</td><td>2,855 млрд TL</td><td>Около 70 000 м², 90 магазинов</td><td>Экологическая экспертиза, ноябрь 2026</td></tr>
<tr><td>Развязка Алтынкале</td><td>—</td><td>Выезд на трассу Анталия–Бурдур</td><td>Открыта 10 апреля 2026</td></tr>
</tbody></table>`,
};

export const POSTS22 = [
  {
    slug: 'dosemealti-2026-yatirimlari-altyapi-avm', cat: 'bolge', date: '2026-12-04', icon: '🏗️',
    tr: {
      title: 'Döşemealtı 2026 Yatırımları: Dünya Bankası Kanalizasyon Projesi, İçme Suyu ve AVM',
      seo: 'Döşemealtı 2026 Yatırımları: Altyapı, AVM ve Emlak',
      desc: 'Döşemealtı’na Dünya Bankası finansmanlı 45 milyon avroluk atıksu projesi, ASAT kanalizasyon ve içme suyu yatırımları, Altınkale AVM. Ev ve villa alacaklar için ne anlama geliyor.',
      html: `
<p>Döşemealtı, Antalya’nın en hızlı değişen ilçelerinden biri. 2026’da ilçeye yönelik altyapı ve özel sektör yatırımları üst üste geldi: Dünya Bankası finansmanlı bir atıksu projesi, ASAT’ın kanalizasyon ve içme suyu çalışmaları, Altınkale’de planlanan AVM ve Nisan’da açılan Altınkale kavşağı. Aşağıda resmi kaynaklardan ve basından doğrulayabildiğimiz yatırımları derledik; ardından ev, villa ve yatırım için ne anlama geldiğini Döşemealtı ofisimizin sahadaki gözlemleriyle anlatıyoruz.</p>
<h2>Kısaca</h2>
<ul class="ticks"><li><b>Dünya Bankası:</b> Döşemealtı İlçesi Atıksu Şebekesi İnşaatı Projesi için planlanan bütçe 45 milyon avro; finansman imzası COP31’de atıldı.</li><li><b>ASAT:</b> Yeniköy, Çıplaklı ve Bahçeyaka’da 124 km kanalizasyon şebekesi sürüyor; Kovanlık’taki Kuzey Antalya İçmesuyu Tesisi son aşamada.</li><li><b>Özel sektör:</b> Altınkale’de 2 milyar 855 milyon TL’lik, 90 mağazalı AVM için ÇED süreci başladı.</li><li><b>Ulaşım:</b> Altınkale Farklı Seviyeli Kavşağı 10 Nisan 2026’da açıldı.</li></ul>
<h2>Döşemealtı 2026 yatırımları tablosu</h2>
${TBL.tr}
<h2>1. Dünya Bankası finansmanlı atıksu projesi</h2>
<p>Dünya Bankası 5 Haziran 2026’da Antalya ve Konya’nın kentsel altyapısı için 191,5 milyon avroluk Yeşil ve Geleceğin Şehirleri kredisini onayladı. Antalya ayağındaki iki projeden biri Döşemealtı İlçesi Atıksu Şebekesi İnşaatı Projesi; planlanan bütçesi 45 milyon avro. Projeyi ASAT yürütecek, finansman İller Bankası aracılığıyla kullandırılacak. Kasım 2026’da Antalya’da düzenlenen COP31’de imzalar atıldı. ASAT’ın yayımladığı paydaş katılım planında Yeniköy ve Altınkale mahallelerindeki hat güzergâhları yer alıyor.</p>
<h2>2. Kanalizasyon ve asfalt: Yeniköy, Çıplaklı, Bahçeyaka</h2>
<p>ASAT, Yeniköy Sanayi Sitesi başta olmak üzere Yeniköy, Çıplaklı ve Bahçeyaka’yı kapsayan 124 km’lik kanalizasyon şebekesi üzerinde çalışıyor. Haziran 2026 itibarıyla 48 km tamamlanmıştı ve şebekesi biten Yeniköy’de sıcak asfalt serimine geçildi.</p>
<h2>3. İçme suyu: Kuzey Antalya İçmesuyu Tesisi</h2>
<p>Kovanlık Mahallesi’ndeki Kuzey Antalya İçmesuyu Tesisi Haziran 2026’da %90 fiziki ilerlemeye ulaştı. Tesiste 10 bin m³’lük depo, 4,1 MVA kurulu güçte su üretim tesisi ve şebekeye bağlanan 1.750 metrelik çelik hat var. Ekonomi Gazetesi’ne göre proje 1 milyar 250 milyon TL bedelle Dünya Bankası finansmanıyla yürütülüyor. Aynı habere göre ASAT ilçenin içme suyu altyapısı için yaklaşık 335 milyon TL’lik iki proje daha başlattı.</p>
<h2>4. Altınkale AVM ve kavşak</h2>
<p>Altınkale Mahallesi İncirli Harım mevkiinde, yaklaşık 70 bin m² inşaat alanlı ve 90 mağazalı bir AVM planlanıyor; yatırım bedeli 2 milyar 855 milyon TL ve ÇED süreci Kasım 2026’da başladı. AVM ve HMG’nin otel-spor kompleksinin ayrıntılarını ${B('dosemealti-avm-ve-otel-projeleri', 'Döşemealtı AVM ve otel projeleri yazımızda')} anlattık. Altınkale Farklı Seviyeli Kavşağı ise 10 Nisan 2026’da açıldı.</p>
<p>Yerel sosyal medya hesaplarında bunlara ek olarak elektrik şebekesi güçlendirme, belediye güneş enerjisi santralleri (GES) ve doğalgaz hattı genişletmesi de 2026 gündeminde sayılıyor. Bu kalemlerin tutarlarını resmi bir kaynakta henüz teyit edemediğimiz için rakam vermiyoruz.</p>
<h2>Ev, villa ve yatırım için ne anlama geliyor</h2>
<ul class="ticks"><li><b>Kanalizasyon bağlantısını sorun.</b> Döşemealtı’nda bazı sokaklar hâlâ fosseptikli. Alacağınız evin şebekeye bağlı olup olmadığını ve güzergâhın nereden geçeceğini satıştan önce kontrol ediyoruz.</li><li><b>Haber fiyata hemen yansımaz.</b> Projeler onaylanıp tamamlanana kadar “AVM geliyor” diye yükseltilmiş ilan fiyatlarına dikkat edin. Kararı mülkün kendisi ve emsal satışlar belirlemeli.</li><li><b>Günlük yaşam kolaylaşıyor.</b> Altyapı, kavşak ve AVM birlikte düşünüldüğünde Altınkale ve Yeniköy’de şehir hayatına bağlantı güçleniyor; bu da villa ve bahçeli ev arayan aileler için bölgeyi daha yaşanır kılıyor.</li><li><b>Kiralamada talep:</b> Altyapısı tamamlanan sokaklardaki evler kiracı tarafında da daha kolay değerlendiriliyor. Evinizi kiraya vermek istiyorsanız ${LET('ev sahiplerine kiralama hizmetimize')} bakın; ev sahibinden komisyon almıyoruz.</li></ul>
<h2>Döşemealtı’nda ACC HOMES</h2>
<p>ACC HOMES’un Döşemealtı ofisi Altınkale’de. Bölgede ${ANT('Antalle Concept Houses')} projesinin satış ve pazarlama çözüm ortağıyız, Yeniköy’de ${NOX('Nox Apt')} projesini yetkili olarak satıyoruz. Villalar için villa markamız <a href="${VIL}/" target="_blank" rel="noopener">ACC VILLAS</a>’ta Döşemealtı villalarını ve ${AREA('Döşemealtı bölge rehberini')} bulabilirsiniz. Ev, villa ya da arsa için bir mülkü değerlendirmek isterseniz ${WA('WhatsApp’tan yazın')}; altyapı, imar ve tapu durumunu birlikte kontrol edelim.</p>
<h2>Kaynaklar</h2>${SRC}`,
      faq: [
        ['Döşemealtı’na 2026’da hangi yatırımlar yapılıyor?', 'Dünya Bankası finansmanlı 45 milyon avroluk atıksu şebekesi projesi, ASAT’ın Yeniköy, Çıplaklı ve Bahçeyaka’daki 124 km’lik kanalizasyon çalışması, Kovanlık’taki Kuzey Antalya İçmesuyu Tesisi ve Altınkale’de planlanan 90 mağazalı AVM öne çıkıyor.'],
        ['Döşemealtı kanalizasyon projesi hangi mahalleleri kapsıyor?', 'ASAT’ın süren çalışması Yeniköy Sanayi Sitesi, Yeniköy, Çıplaklı ve Bahçeyaka’yı kapsıyor. Dünya Bankası projesinin paydaş planında Yeniköy ve Altınkale güzergâhları yer alıyor; kesin sokak listesi için ASAT’ın güncel duyurularına bakılmalı.'],
        ['Bu yatırımlar Döşemealtı’nda ev fiyatlarını artırır mı?', 'Garanti eden bir veri yok. Altyapı ve ulaşım günlük yaşamı kolaylaştırır, ama fiyat mülkün konumu, imarı, durumu ve emsal satışlarla belirlenir. Karar vermeden önce emsal analizi yapıyoruz.'],
        ['Döşemealtı’nda ev alırken altyapıyı nasıl kontrol ederim?', 'Kanalizasyon bağlantısı, içme suyu, doğalgaz ve yol durumunu satıştan önce belediye ve ASAT kayıtlarıyla kontrol etmek gerekir. ACC HOMES olarak bu kontrolleri alım sürecinde birlikte yapıyoruz.'],
      ],
    },
    en: {
      title: 'Döşemealtı 2026 Investments: World Bank Sewerage Project, Drinking Water and a New Mall',
      seo: 'Döşemealtı 2026 Investments: Infrastructure, Mall and Property',
      desc: 'A EUR 45 million World Bank-funded wastewater project, ASAT sewerage and drinking water works, and a mall in Altınkale: what Döşemealtı’s 2026 investments mean for home and villa buyers.',
      html: `
<p>Döşemealtı is one of Antalya’s fastest-changing districts. In 2026 several public and private investments landed at once: a World Bank-funded wastewater project, ASAT sewerage and drinking water works, a planned shopping mall in Altınkale and the Altınkale junction opened in April. Below we list what we could verify from official sources and the press, then explain what it means for homes, villas and investment, based on what our Döşemealtı office sees on the ground.</p>
<h2>In brief</h2>
<ul class="ticks"><li><b>World Bank:</b> planned budget of EUR 45 million for the Döşemealtı District Wastewater Network; financing signed at COP31.</li><li><b>ASAT:</b> a 124 km sewer network under way in Yeniköy, Çıplaklı and Bahçeyaka; the North Antalya Drinking Water Plant in Kovanlık is in its final stage.</li><li><b>Private sector:</b> environmental review started for a TRY 2.855 billion, 90-store mall in Altınkale.</li><li><b>Roads:</b> the Altınkale grade-separated junction opened on 10 April 2026.</li></ul>
<h2>Döşemealtı 2026 investments at a glance</h2>
${TBL.en}
<h2>1. The World Bank wastewater project</h2>
<p>On 5 June 2026 the World Bank approved EUR 191.5 million under the Green and Future Cities Project for urban infrastructure in Antalya and Konya. One of the two Antalya projects is the Döşemealtı District Wastewater Network Construction Project, with a planned budget of EUR 45 million. ASAT will implement it, with financing channelled through İller Bankası. The agreements were signed at COP31 in Antalya in November 2026. ASAT’s stakeholder engagement plan shows pipeline routes in Yeniköy and Altınkale.</p>
<h2>2. Sewerage and asphalt in Yeniköy, Çıplaklı and Bahçeyaka</h2>
<p>ASAT is building a 124 km sewer network covering the Yeniköy industrial estate, Yeniköy, Çıplaklı and Bahçeyaka. By June 2026, 48 km was complete and asphalt resurfacing had started in Yeniköy.</p>
<h2>3. Drinking water: the North Antalya plant</h2>
<p>The North Antalya Drinking Water Plant in Kovanlık reached 90% physical completion in June 2026. It includes a 10,000 m³ reservoir, a 4.1 MVA production plant and a 1,750 m steel main. According to Ekonomi Gazetesi, the project costs TRY 1.25 billion and is World Bank-financed; the same report says ASAT started two more drinking water projects worth about TRY 335 million in the district.</p>
<h2>4. Altınkale mall and junction</h2>
<p>A mall of about 70,000 m² with 90 stores is planned in İncirli Harım, Altınkale, with an investment of TRY 2.855 billion; its environmental review began in November 2026. Read more in ${B('dosemealti-avm-ve-otel-projeleri', 'our article on the Döşemealtı mall and hotel projects')}. The Altınkale junction opened on 10 April 2026.</p>
<p>Local social media accounts also list power grid upgrades, municipal solar plants and natural gas extensions for 2026. We have not yet verified the amounts in an official source, so we do not quote them.</p>
<h2>What it means for homes, villas and investment</h2>
<ul class="ticks"><li><b>Ask about the sewer connection.</b> Some streets in Döşemealtı still use septic tanks. We check whether a home is connected, and where the new line will run, before you buy.</li><li><b>News does not equal value.</b> Until projects are approved and finished, be careful with asking prices raised on the back of “a mall is coming”. The property itself and comparable sales should drive the decision.</li><li><b>Daily life gets easier.</b> Infrastructure, the junction and the mall together strengthen Altınkale’s and Yeniköy’s links to the city, which matters to families looking for villas and homes with gardens.</li><li><b>Rental demand:</b> homes on finished streets are easier to let. If you want to let your home, see ${LET('our landlord service')}; we charge landlords no commission.</li></ul>
<h2>ACC HOMES in Döşemealtı</h2>
<p>ACC HOMES has an office in Altınkale, Döşemealtı. We are the sales and marketing partner of ${ANT('Antalle Concept Houses')} and an authorised seller of ${NOX('Nox Apt')} in Yeniköy. For villas, see our villa brand <a href="${VIL}/en/" target="_blank" rel="noopener">ACC VILLAS</a> and our ${AREA('Döşemealtı area guide')}. ${WA('Message us on WhatsApp')} to assess a home, villa or plot; we check infrastructure, zoning and title together.</p>
<h2>Sources</h2>${SRC}`,
      faq: [
        ['What is being invested in Döşemealtı in 2026?', 'A EUR 45 million World Bank-funded wastewater network, ASAT’s 124 km sewer works in Yeniköy, Çıplaklı and Bahçeyaka, the North Antalya Drinking Water Plant in Kovanlık and a planned 90-store mall in Altınkale.'],
        ['Which neighbourhoods does the sewer project cover?', 'ASAT’s ongoing works cover the Yeniköy industrial estate, Yeniköy, Çıplaklı and Bahçeyaka. The World Bank project’s stakeholder plan shows routes in Yeniköy and Altınkale; check ASAT’s latest notices for street-level detail.'],
        ['Will these investments raise house prices in Döşemealtı?', 'No data guarantees that. Infrastructure and roads make daily life easier, but price depends on location, zoning, condition and comparable sales. We run a comparables analysis before you decide.'],
        ['How do I check infrastructure when buying in Döşemealtı?', 'Check the sewer connection, water, natural gas and road status with the municipality and ASAT before buying. ACC HOMES does these checks with you during the purchase.'],
      ],
    },
    ru: {
      title: 'Инвестиции в Дёшемеалты в 2026 году: канализация Всемирного банка, вода и новый ТЦ',
      seo: 'Дёшемеалты 2026: инфраструктура, ТЦ и недвижимость',
      desc: 'Проект канализации на 45 млн евро при финансировании Всемирного банка, работы ASAT по воде и канализации, ТЦ в Алтынкале: что это значит для покупателей квартир и вилл в Дёшемеалты.',
      html: `
<p>Дёшемеалты — один из самых быстро меняющихся районов Анталии. В 2026 году здесь совпали сразу несколько государственных и частных проектов: канализационная сеть при финансировании Всемирного банка, работы ASAT по канализации и питьевой воде, планируемый ТЦ в Алтынкале и открытая в апреле развязка. Ниже — то, что мы смогли подтвердить по официальным источникам и прессе, и что это значит для покупки жилья и вилл, по наблюдениям нашего офиса в Дёшемеалты.</p>
<h2>Коротко</h2>
<ul class="ticks"><li><b>Всемирный банк:</b> плановый бюджет канализационной сети Дёшемеалты — 45 млн евро; финансирование подписано на COP31.</li><li><b>ASAT:</b> строится 124 км канализации в Еникёй, Чыплаклы и Бахчеяка; водоочистная станция в Кованлыке на финальной стадии.</li><li><b>Частный сектор:</b> началась экологическая экспертиза ТЦ на 90 магазинов (2,855 млрд TL) в Алтынкале.</li><li><b>Дороги:</b> развязка Алтынкале открыта 10 апреля 2026.</li></ul>
<h2>Инвестиции в Дёшемеалты в 2026 году</h2>
${TBL.ru}
<h2>Что это значит для покупателей</h2>
<ul class="ticks"><li><b>Уточняйте подключение к канализации.</b> На части улиц ещё септики. Мы проверяем подключение и трассу новой сети до покупки.</li><li><b>Новости — не цена.</b> Пока проекты не утверждены и не построены, осторожно относитесь к ценам, поднятым на фоне «скоро будет ТЦ». Решение должно опираться на сам объект и сделки-аналоги.</li><li><b>Жить становится удобнее.</b> Инфраструктура, развязка и ТЦ усиливают связь Алтынкале и Еникёй с городом — это важно семьям, ищущим виллу или дом с садом.</li><li><b>Аренда:</b> дома на улицах с готовой инфраструктурой проще сдать. Хотите сдать жильё — ${LET('наша услуга для владельцев')}, без комиссии.</li></ul>
<p>Местные аккаунты в соцсетях также упоминают усиление электросетей, муниципальные солнечные станции и расширение газовой сети; суммы мы пока не подтвердили официальными источниками и не приводим их.</p>
<h2>ACC HOMES в Дёшемеалты</h2>
<p>У ACC HOMES есть офис в Алтынкале. Мы — партнёр по продажам ${ANT('Antalle Concept Houses')} и официально продаём ${NOX('Nox Apt')} в Еникёй. Виллы — на <a href="${VIL}/ru/" target="_blank" rel="noopener">ACC VILLAS</a>. ${WA('Напишите нам в WhatsApp')}, чтобы проверить объект: инфраструктуру, зонирование и тапу.</p>
<h2>Источники</h2>${SRC}`,
      faq: [
        ['Какие инвестиции идут в Дёшемеалты в 2026 году?', 'Канализационная сеть на 45 млн евро при финансировании Всемирного банка, 124 км канализации ASAT в Еникёй, Чыплаклы и Бахчеяка, водоочистная станция в Кованлыке и планируемый ТЦ на 90 магазинов в Алтынкале.'],
        ['Вырастут ли цены на жильё?', 'Гарантий нет. Инфраструктура делает жизнь удобнее, но цену определяют расположение, зонирование, состояние и сделки-аналоги. Перед решением мы делаем анализ аналогов.'],
      ],
    },
  },
];
