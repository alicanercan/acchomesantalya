// Blog 20–21 (02.12.2026): Antalya emlak gündemi Aralık 2026 (haber derlemesi) + Evimin değeri gerçekten arttı mı (nominal/reel, SEO rehberi) (TR/EN/RU).
// Kaynak: claude/blog-11-antalya-emlak-gundemi-aralik-2026.md, claude/blog-12-evimin-degeri-gercekten-artti-mi.md. Caner onayı 02.12.2026.
// Yayında [KONTROL ET] notları yok: TR61 KFE satırı ve kira getirisi rakamı (ikincil kaynak) çıkarıldı; reel hesaplar "ACC HOMES hesaplaması" olarak belirtildi.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const SELL = (t) => `<a href="{{URL:sell}}">${t}</a>`;
const AREA = (s, t) => `<a href="{{URL:areas}}${s}/">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;

const SRC_NEWS = `<ol class="nsources">
${L('https://n24.com.tr/ekonomi/ticaret-bakanligi-tapuda-guvenli-odemeyi-baslatti-10-banka-listede', 'N24, Ticaret Bakanlığı güvenli ödeme banka listesi (01.12.2026)')}
${L('https://www.foreks.com/haber/detay/6afeb718daf9147eb9104b94/FRKS/tr/endeksa-ekim-2026-konut-deger-raporu-na-gore-reel-fiyatlar-geriledi-satislarda-dusus-devam-etti-19-11-26/', 'Foreks, Endeksa Ekim 2026 Konut Değer Raporu (19.11.2026)')}
${L('https://www.yenialanya.com/merkez-bankasi-duyurdu-konut-fiyatlarinda-reel-dusus-yuzde-66', 'Yeni Alanya, TCMB Konut Fiyat Endeksi Ekim 2026 (19.11.2026)')}
${L('https://www.akdenizgercek.com.tr/antalya/antalyanin-altintas-imar-sorununa-bakan-gurlek/390428', 'Akdeniz Gerçek, Altıntaş imar sorunu (01.12.2026)')}
${L('https://dunya.com/gundem/yabanci-yatirimciya-ikamet-izninde-200-bin-dolar-esigi-haberi-848012', 'Dünya, yabancı yatırımcı ikamet izni (18.11.2026)')}
${L('https://www.sbb.gov.tr/2026-yili-ekim-ayi-tuketici-ve-uretici-fiyat-gelismeleri/', 'SBB, TÜİK Ekim 2026 tüketici fiyatları')}
${L('https://www.cnbce.com/faiz/turkiye-cumhuriyet-merkez-bankasi-2026-yili-para-politikasi-kurulu-ppk-toplantilari-ve-rapor-takvimini-acikladi-h22037', 'CNBC-e, TCMB 2026 PPK takvimi')}
</ol>`;

const SRC_REAL = `<ol class="nsources">
${L('https://www.foreks.com/haber/detay/6afeb718daf9147eb9104b94/FRKS/tr/endeksa-ekim-2026-konut-deger-raporu-na-gore-reel-fiyatlar-geriledi-satislarda-dusus-devam-etti-19-11-26/', 'Foreks, Endeksa Ekim 2026 Konut Değer Raporu (19.11.2026)')}
${L('https://www.yenialanya.com/merkez-bankasi-duyurdu-konut-fiyatlarinda-reel-dusus-yuzde-66', 'Yeni Alanya, TCMB Konut Fiyat Endeksi Ekim 2026 (19.11.2026)')}
${L('https://www.cnbce.com/veriler/konut-fiyatlari-ekimde-reel-bazda-yuzde-66-geriledi-h41983', 'CNBC-e, TCMB konut ve kira endeksleri Ekim 2026')}
${L('https://www.sbb.gov.tr/2026-yili-ekim-ayi-tuketici-ve-uretici-fiyat-gelismeleri/', 'SBB, TÜİK Ekim 2026 tüketici fiyatları')}
${L('https://indigodergisi.com/2026/11/antalya-yabanciya-konut-satisi-ekim-2026/', 'İndigo Dergisi, Antalya yabancıya konut satışı Ekim 2026 (19.11.2026)')}
</ol>`;

export const POSTS20 = [
  {
    slug: 'evimin-degeri-gercekten-artti-mi-antalya-2026', cat: 'veri', date: '2026-12-02', icon: '🧮',
    tr: {
      title: 'Evinizin Değeri Gerçekten Arttı mı? Antalya’da Nominal ve Reel Konut Fiyatları',
      seo: 'Evimin Değeri Gerçekten Arttı mı? Antalya Reel Fiyat 2026',
      desc: 'Antalya’da konut fiyatları bir yılda %23 arttı ama enflasyon %29,77. Evinizin reel değerini 3 adımda hesaplayın; satıcı ve alıcı için ne anlama geliyor?',
      html: `
<p>“Geçen yıl 5 milyona alınan ev bugün 6 milyonun üzerinde.” Antalya’da ev sahiplerinin en sık duyduğu cümle bu. Rakam doğru ama eksik. Aynı bir yılda market sepeti, kira, araba ve arsa da pahalandı. Bir evin gerçekten değer kazanıp kazanmadığını anlamak için fiyat artışını enflasyonla karşılaştırmak gerekiyor.</p>
<p>Bu yazıda nominal ve reel değer farkını sade bir dille anlatıyor, Antalya’nın son verileriyle örnek hesap yapıyor ve bu tablonun satıcı, alıcı ve yatırımcı için ne anlama geldiğini özetliyoruz.</p>
<h2>Kısaca</h2>
<ul class="ticks">
<li><b>Antalya’da konut fiyatları:</b> Ekim 2026 itibarıyla yıllık +%23,2; ortalama konut fiyatı yaklaşık 6,2 milyon TL (Endeksa).</li>
<li><b>Aynı dönemde enflasyon:</b> yıllık %29,77 (TÜİK, Ekim 2026).</li>
<li><b>Antalya’da reel değişim:</b> yaklaşık −%5,1 (ACC HOMES hesaplaması).</li>
<li><b>Türkiye geneli:</b> nominal +%21,1, reel −%6,6 (TCMB Konut Fiyat Endeksi). Reel düşüş 11 aydır sürüyor.</li>
<li><b>Kira dahil bakınca:</b> kira geliri eklendiğinde Antalya’da toplam getiri enflasyona yaklaşıyor.</li>
</ul>
<h2>Nominal ve reel değer ne demek</h2>
<p><b>Nominal değer</b>, evinizin bugünkü TL fiyatıdır. İlan sitelerinde, ekspertiz raporunda ve tapuda gördüğünüz rakam budur.</p>
<p><b>Reel değer</b> ise bu fiyatın satın alma gücüdür; yani evinizi satarsanız eline geçen parayla bugün ne alabileceğinizdir. Fiyatlar enflasyondan hızlı artıyorsa eviniz reel olarak değer kazanır, yavaş artıyorsa nominal artışa rağmen reel olarak değer kaybeder.</p>
<p>2022–2023 döneminde konut fiyatları enflasyonun çok üzerinde arttı; TCMB verisine göre yıllık artış Ekim 2022’de %186’ya kadar çıktı. 2025’ten itibaren tablo tersine döndü: sıkı para politikası ve yüksek kredi faizleri talebi yavaşlattı, fiyatlar enflasyonun gerisinde kalmaya başladı. Ekim 2026’daki %21,1’lik yıllık artış son 6,5 yılın en düşük oranı.</p>
<h2>Antalya’da son tablo</h2>
<div class="tblw"><table><thead><tr><th>Gösterge</th><th>Değer</th><th>Kaynak</th></tr></thead><tbody>
<tr><td>Antalya ortalama konut fiyatı</td><td>~6,2 milyon TL</td><td>Endeksa, Ekim 2026</td></tr>
<tr><td>Antalya yıllık nominal artış</td><td>+%23,2</td><td>Endeksa, Ekim 2026</td></tr>
<tr><td>Yıllık TÜFE</td><td>%29,77</td><td>TÜİK, Ekim 2026</td></tr>
<tr><td>Antalya reel değişim</td><td>~−%5,1</td><td>ACC HOMES hesaplaması</td></tr>
<tr><td>Türkiye reel değişim</td><td>−%6,6</td><td>TCMB, Ekim 2026</td></tr>
<tr><td>Yeni kiracı kiraları, Türkiye</td><td>+%24,5 nominal, −%4,1 reel</td><td>TCMB, Ekim 2026</td></tr>
</tbody></table></div>
<p>Antalya, nominal artışta İstanbul (%27,5), Ankara (%26,9) ve Kocaeli’nin (%25,5) ardından dördüncü sırada; reel kaybı Türkiye ortalamasından daha sınırlı. En sert reel düşüş Aydın (−%13,5), Hatay ve Gaziantep (−%11,5) gibi illerde görülüyor.</p>
<p>Yabancı talebi de Antalya’yı ayrıştıran bir etken. Ekim’de Türkiye’de yabancılara satılan her üç konuttan biri Antalya’daydı: 752 konut, yıllık %1,6 artış. Ancak Ocak–Ekim toplamında yabancıya satış 5.445 adetle geçen yılın %5,5 gerisinde.</p>
<h2>Kendi evinizin reel değerini 3 adımda hesaplayın</h2>
<p><b>1. Bugünkü değeri ve alış fiyatını yazın.</b> Alış fiyatı gerçekte ödediğiniz rakam olmalı. Bugünkü değer için ilan fiyatlarına değil, bölgenizdeki gerçekleşmiş emsal satışlara bakın.</p>
<p><b>2. Aradaki dönemin enflasyonunu bulun.</b> TÜİK’in enflasyon hesaplama aracına alış ayını ve bugünü girerek kümülatif TÜFE artışını görebilirsiniz.</p>
<p><b>3. Karşılaştırın.</b> Reel değişim = (Bugünkü değer ÷ Alış fiyatı) ÷ (1 + enflasyon) − 1</p>
<p><b>Örnek:</b> Ekim 2025’te 5.000.000 TL değerinde bir Antalya dairesi düşünelim.</p>
<ul class="ticks">
<li>Antalya ortalamasıyla (+%23,2) bugünkü değeri: <b>6.160.000 TL</b></li>
<li>Enflasyona yetişmesi için olması gereken değer (%29,77): <b>6.488.500 TL</b></li>
<li>Aradaki fark: <b>yaklaşık 328.500 TL</b>, yani reel olarak <b>−%5,1</b></li>
</ul>
<p>Bu hesap ortalamaya dayanır. Konyaaltı’nda deniz manzaralı bir daire ile Kepez’de ara kattaki bir daire aynı oranda değişmez. Kendi evinizin rakamı için mahalle ve bina bazında emsal gerekir.</p>
<h2>Kira getirisini unutmayın</h2>
<p>Konut yalnızca fiyat artışı değil, kira geliri de sağlayan bir varlık. Kira getirisi fiyat artışına eklendiğinde Antalya’da toplam getiri enflasyona çok yaklaşıyor; yani konutun değer koruma işlevi tamamen ortadan kalkmış değil. Getiri bölgeye, konut tipine ve kısa ya da uzun dönem kiralamaya göre belirgin biçimde değişir. Diğer yatırım araçlarıyla karşılaştırmayı ${B('altin-mi-doviz-mi-fon-mu-gayrimenkul-mu-2026', 'Altın mı, döviz mi, fon mu, gayrimenkul mü')} yazımızda ele aldık.</p>
<p>Not: Aidat, vergi, bakım ve boş kalınan aylar düşüldüğünde net getiri brüt getiriden daha düşük olur.</p>
<h2>Satıcı, alıcı ve yatırımcı için ne anlama geliyor</h2>
<p><b>Ev satmak isteyenler için:</b> “Enflasyon %30, evimin fiyatını da %30 artırırım” yaklaşımı bugün çalışmıyor. Türkiye genelinde Ekim’de konut satışları yıllık %23,3 azaldı. Emsalin üzerinde fiyatlanan ev ilanda bekliyor ve sonunda daha büyük indirimle satılıyor. Doğru fiyat, en hızlı ve en yüksek gerçekleşen satışı getirir.</p>
<p><b>Ev almak isteyenler için:</b> Reel düşüş, satın alma gücünüzün konut karşısında bir miktar güçlendiği anlamına geliyor; satıcıların pazarlığa açık olduğu bir dönemdeyiz. Faiz indirimleri hızlanırsa kredili talep artabilir ve bu avantaj daralabilir. TCMB yılın son faiz kararını 10 Aralık’ta açıklayacak.</p>
<p><b>Yatırımcılar için:</b> Antalya’nın reel kaybı Türkiye ortalamasından sınırlı ve yabancı talebi canlı. Ama bölge seçimi her zamankinden önemli: ulaşımı ve sosyal donatısı gelişen bölgeler (örneğin ${B('dosemealti-avm-ve-otel-projeleri', 'yeni AVM ve otel projeleriyle Döşemealtı Altınkale')}) ile imar sorunu yaşayan bölgeler arasında fark açılıyor. Güncel piyasa verileri için ${B('antalya-konut-piyasasi-kasim-2026', 'Antalya Konut Piyasası Kasım 2026')} yazımıza bakabilirsiniz.</p>
<h2>Evinizin gerçek değerini birlikte çıkaralım</h2>
<p>Ortalama rakamlar yön gösterir, karar vermek içinse kendi evinizin rakamı gerekir. ACC HOMES olarak bölgenizdeki gerçekleşmiş emsal satışlar, ilan süreleri ve talep verisiyle evinizin bugünkü değerini ücretsiz çıkarıyoruz. ${SELL('Ücretsiz değerleme →')} · ${WA('WhatsApp’tan yazın →')}</p>
<p class="srcs">Reel değişim hesapları ACC HOMES’a aittir. Bu yazı bilgilendirme amaçlıdır; yatırım tavsiyesi değildir.</p>
<h2>Kaynaklar</h2>
${SRC_REAL}`,
      faq: [
        ['Antalya’da ev fiyatları 2026’da ne kadar arttı?', 'Endeksa’nın Ekim 2026 raporuna göre Antalya’da konut fiyatları bir yılda %23,2 arttı ve ortalama konut fiyatı yaklaşık 6,2 milyon TL oldu.'],
        ['Ev fiyatları enflasyonu yeniyor mu?', 'Hayır, 2026’da yenemiyor. Ekim 2026’da konut fiyatları yıllık %21,1 artarken enflasyon %29,77 oldu; TCMB’ye göre reel düşüş %6,6. Antalya’da reel kayıp yaklaşık %5.'],
        ['Reel değer nasıl hesaplanır?', 'Bugünkü değeri alış fiyatına bölün, sonucu aynı dönemin (1 + enflasyon) değerine bölün ve 1 çıkarın. Sonuç negatifse eviniz reel olarak değer kaybetmiştir.'],
        ['Ev fiyatları düşecek mi?', 'TL bazında genel bir düşüş görünmüyor; fiyatlar artıyor ama enflasyondan yavaş. Reel tablonun yönü büyük ölçüde faiz indirimlerinin hızına ve kredili talebe bağlı; kesin bir tahmin yapmak doğru olmaz.'],
        ['Antalya’da ev almak için doğru zaman mı?', 'Fiyatların reel olarak gerilediği ve satıcıların pazarlığa açık olduğu bir dönemdeyiz. Ancak doğru zaman bütçenize, kredi ihtiyacınıza ve evi oturmak mı yatırım için mi aldığınıza göre değişir; karar öncesi bölge bazında emsal analizi yapılmalı.'],
      ],
    },
    en: {
      title: 'Has Your Home Really Gained Value? Nominal vs Real House Prices in Antalya',
      seo: 'Has My Home Really Gained Value? Antalya Real Prices 2026',
      desc: 'Antalya house prices rose 23% in a year, but inflation was 29.77%. Work out your home’s real value in 3 steps and see what it means for sellers and buyers.',
      html: `
<p>“A flat bought for 5 million lira last year is worth over 6 million today.” Antalya homeowners hear this all the time. The number is right but incomplete: over the same year groceries, rents, cars and land also became more expensive. To know whether a home has really gained value, you have to compare its price growth with inflation.</p>
<p>Below we explain the difference between nominal and real value in plain terms, run an example with Antalya’s latest data and summarise what it means for sellers, buyers and investors.</p>
<h2>In brief</h2>
<ul class="ticks">
<li><b>Antalya house prices:</b> +23.2% year on year as of October 2026; average home about 6.2 million TRY (Endeksa).</li>
<li><b>Inflation over the same period:</b> 29.77% (TurkStat, October 2026).</li>
<li><b>Real change in Antalya:</b> about −5.1% (ACC HOMES calculation).</li>
<li><b>Türkiye overall:</b> +21.1% nominal, −6.6% real (CBRT House Price Index); prices have fallen in real terms for 11 months.</li>
<li><b>Including rent:</b> once rental income is added, total return in Antalya comes close to inflation.</li>
</ul>
<h2>Nominal vs real value</h2>
<p><b>Nominal value</b> is your home’s price in lira today: the number you see in listings, valuation reports and at the land registry.</p>
<p><b>Real value</b> is that price’s purchasing power: what the money from a sale would buy today. If prices rise faster than inflation, your home gains value in real terms; if they rise more slowly, it loses real value despite the higher price tag.</p>
<p>In 2022–2023 Turkish house prices rose far faster than inflation; according to the CBRT, annual growth peaked at 186% in October 2022. From 2025 the picture reversed: tight monetary policy and high mortgage rates cooled demand, and prices began to lag inflation. The 21.1% annual rise in October 2026 is the lowest in six and a half years.</p>
<h2>Antalya at a glance</h2>
<div class="tblw"><table><thead><tr><th>Indicator</th><th>Value</th><th>Source</th></tr></thead><tbody>
<tr><td>Average home price, Antalya</td><td>~6.2 million TRY</td><td>Endeksa, Oct 2026</td></tr>
<tr><td>Annual nominal change, Antalya</td><td>+23.2%</td><td>Endeksa, Oct 2026</td></tr>
<tr><td>Annual CPI inflation</td><td>29.77%</td><td>TurkStat, Oct 2026</td></tr>
<tr><td>Real change, Antalya</td><td>~−5.1%</td><td>ACC HOMES calculation</td></tr>
<tr><td>Real change, Türkiye</td><td>−6.6%</td><td>CBRT, Oct 2026</td></tr>
<tr><td>New-tenant rents, Türkiye</td><td>+24.5% nominal, −4.1% real</td><td>CBRT, Oct 2026</td></tr>
</tbody></table></div>
<p>Antalya ranks fourth for nominal growth after Istanbul (27.5%), Ankara (26.9%) and Kocaeli (25.5%), and its real decline is milder than the national average. The steepest real falls are in provinces such as Aydın (−13.5%), Hatay and Gaziantep (−11.5%).</p>
<p>Foreign demand also sets Antalya apart. In October, one in three homes sold to foreigners in Türkiye was in Antalya: 752 homes, up 1.6% year on year. For January–October, however, foreign sales totalled 5,445, 5.5% below last year.</p>
<h2>Work out your home’s real value in 3 steps</h2>
<p><b>1. Note today’s value and your purchase price.</b> Use the price you actually paid. For today’s value, look at completed comparable sales in your area, not asking prices.</p>
<p><b>2. Find inflation for the period.</b> TurkStat’s inflation calculator shows cumulative CPI between your purchase month and today.</p>
<p><b>3. Compare.</b> Real change = (Today’s value ÷ Purchase price) ÷ (1 + inflation) − 1</p>
<p><b>Example:</b> an Antalya flat worth 5,000,000 TRY in October 2025.</p>
<ul class="ticks">
<li>At the Antalya average (+23.2%), today’s value: <b>6,160,000 TRY</b></li>
<li>Value needed to keep pace with inflation (29.77%): <b>6,488,500 TRY</b></li>
<li>Gap: <b>about 328,500 TRY</b>, or <b>−5.1%</b> in real terms</li>
</ul>
<p>This uses averages. A sea-view flat in Konyaaltı and a mid-floor flat in Kepez will not move at the same rate; your own figure needs comparables at neighbourhood and building level.</p>
<h2>Don’t forget rental income</h2>
<p>A home earns rent as well as price growth. Adding rental income brings Antalya’s total return close to inflation, so property has not lost its role as a store of value. Yields vary widely by area, property type and short- or long-term letting. We compare property with other assets in ${B('altin-mi-doviz-mi-fon-mu-gayrimenkul-mu-2026', 'Gold, FX, funds or property?')}</p>
<p>Note: net yield is lower than gross once service charges, taxes, maintenance and empty months are deducted.</p>
<h2>What it means for sellers, buyers and investors</h2>
<p><b>Sellers:</b> “Inflation is 30%, so I’ll add 30% to my price” no longer works. Nationwide sales fell 23.3% year on year in October. Homes priced above comparables sit on the market and eventually sell at a bigger discount. The right price brings the fastest sale at the best achievable figure.</p>
<p><b>Buyers:</b> the real decline means your purchasing power has improved somewhat against housing, and sellers are open to negotiation. If rate cuts accelerate, mortgage demand could rise and this window could narrow. The CBRT announces its last rate decision of the year on 10 December.</p>
<p><b>Investors:</b> Antalya’s real decline is milder than the national average and foreign demand remains active, but location matters more than ever. Areas gaining transport and amenities (for example ${B('dosemealti-avm-ve-otel-projeleri', 'Döşemealtı Altınkale with its new mall and hotel projects')}) are pulling away from areas facing zoning problems. For the latest market data see ${B('antalya-konut-piyasasi-kasim-2026', 'Antalya Property Market, November 2026')}.</p>
<h2>Let’s find your home’s real value</h2>
<p>Averages show the direction; decisions need your own home’s number. ACC HOMES provides a free valuation based on completed comparable sales, time on market and demand in your area. ${SELL('Free valuation →')} · ${WA('Message us on WhatsApp →')}</p>
<p class="srcs">Real-terms calculations are by ACC HOMES. This article is for information only and is not investment advice.</p>
<h2>Sources</h2>
${SRC_REAL}`,
      faq: [
        ['How much did Antalya house prices rise in 2026?', 'According to Endeksa’s October 2026 report, Antalya house prices rose 23.2% in a year, with an average home price of about 6.2 million TRY.'],
        ['Are house prices beating inflation in Türkiye?', 'Not in 2026. In October 2026 prices rose 21.1% year on year while inflation was 29.77%; the CBRT puts the real decline at 6.6%. In Antalya the real loss is about 5%.'],
        ['How do I calculate real value?', 'Divide today’s value by your purchase price, divide the result by (1 + inflation for the period) and subtract 1. A negative result means your home has lost value in real terms.'],
        ['Will house prices fall in Antalya?', 'There is no broad fall in lira terms: prices are rising, but more slowly than inflation. The real trend depends largely on the pace of rate cuts and mortgage demand; a firm forecast would be misleading.'],
        ['Is now a good time to buy in Antalya?', 'Prices are falling in real terms and sellers are open to negotiation. The right time still depends on your budget, financing and whether you are buying to live in or to invest; a neighbourhood-level comparable analysis should come first.'],
      ],
    },
    ru: {
      title: 'Действительно ли подорожала ваша квартира? Номинальные и реальные цены на жильё в Анталии',
      seo: 'Подорожала ли квартира на самом деле? Реальные цены Анталии 2026',
      desc: 'Цены на жильё в Анталии за год выросли на 23%, а инфляция составила 29,77%. Рассчитайте реальную стоимость квартиры за 3 шага и узнайте, что это значит.',
      html: `
<p>«Квартиру, купленную в прошлом году за 5 миллионов лир, сегодня оценивают дороже 6 миллионов». Владельцы жилья в Анталии слышат это постоянно. Цифра верная, но неполная: за тот же год подорожали продукты, аренда, автомобили и земля. Чтобы понять, выросла ли стоимость жилья на самом деле, рост цены нужно сравнить с инфляцией.</p>
<p>Ниже простыми словами объясняем разницу между номинальной и реальной стоимостью, делаем расчёт на свежих данных по Анталии и показываем, что это значит для продавцов, покупателей и инвесторов.</p>
<h2>Коротко</h2>
<ul class="ticks">
<li><b>Цены на жильё в Анталии:</b> +23,2% за год на октябрь 2026 года; средняя квартира около 6,2 млн лир (Endeksa).</li>
<li><b>Инфляция за тот же период:</b> 29,77% (TÜİK, октябрь 2026).</li>
<li><b>Реальное изменение в Анталии:</b> около −5,1% (расчёт ACC HOMES).</li>
<li><b>Турция в целом:</b> +21,1% номинально, −6,6% реально (индекс цен на жильё ЦБ Турции); реальное снижение длится 11 месяцев.</li>
<li><b>С учётом аренды:</b> если добавить арендный доход, общая доходность в Анталии близка к инфляции.</li>
</ul>
<h2>Что такое номинальная и реальная стоимость</h2>
<p><b>Номинальная стоимость</b> — это сегодняшняя цена квартиры в лирах: цифра в объявлениях, оценочном отчёте и в кадастре.</p>
<p><b>Реальная стоимость</b> — это покупательная способность этой цены: что можно купить сегодня на деньги от продажи. Если цены растут быстрее инфляции, жильё дорожает реально; если медленнее — реально дешевеет, несмотря на рост ценника.</p>
<p>В 2022–2023 годах цены на жильё в Турции росли намного быстрее инфляции: по данным ЦБ, годовой рост в октябре 2022 года достигал 186%. С 2025 года картина изменилась: жёсткая денежная политика и высокие ставки по ипотеке охладили спрос, и цены стали отставать от инфляции. Годовой рост 21,1% в октябре 2026 года — минимальный за шесть с половиной лет.</p>
<h2>Анталия в цифрах</h2>
<div class="tblw"><table><thead><tr><th>Показатель</th><th>Значение</th><th>Источник</th></tr></thead><tbody>
<tr><td>Средняя цена жилья, Анталия</td><td>~6,2 млн лир</td><td>Endeksa, окт. 2026</td></tr>
<tr><td>Годовой номинальный рост, Анталия</td><td>+23,2%</td><td>Endeksa, окт. 2026</td></tr>
<tr><td>Годовая инфляция (ИПЦ)</td><td>29,77%</td><td>TÜİK, окт. 2026</td></tr>
<tr><td>Реальное изменение, Анталия</td><td>~−5,1%</td><td>Расчёт ACC HOMES</td></tr>
<tr><td>Реальное изменение, Турция</td><td>−6,6%</td><td>ЦБ Турции, окт. 2026</td></tr>
<tr><td>Аренда для новых жильцов, Турция</td><td>+24,5% номинально, −4,1% реально</td><td>ЦБ Турции, окт. 2026</td></tr>
</tbody></table></div>
<p>По номинальному росту Анталия на четвёртом месте после Стамбула (27,5%), Анкары (26,9%) и Коджаэли (25,5%), а её реальное снижение мягче среднего по стране. Сильнее всего цены реально упали в Айдыне (−13,5%), Хатае и Газиантепе (−11,5%).</p>
<p>Анталию выделяет и спрос иностранцев. В октябре каждая третья квартира, проданная иностранцам в Турции, была в Анталии: 752 объекта, +1,6% за год. Однако за январь–октябрь иностранцам продано 5 445 объектов — на 5,5% меньше, чем годом ранее.</p>
<h2>Рассчитайте реальную стоимость своей квартиры за 3 шага</h2>
<p><b>1. Запишите сегодняшнюю стоимость и цену покупки.</b> Берите фактически уплаченную сумму. Сегодняшнюю стоимость оценивайте по завершённым сделкам в вашем районе, а не по ценам в объявлениях.</p>
<p><b>2. Найдите инфляцию за период.</b> Калькулятор инфляции TÜİK покажет накопленный рост ИПЦ между месяцем покупки и сегодняшним днём.</p>
<p><b>3. Сравните.</b> Реальное изменение = (Сегодняшняя стоимость ÷ Цена покупки) ÷ (1 + инфляция) − 1</p>
<p><b>Пример:</b> квартира в Анталии стоимостью 5 000 000 лир в октябре 2025 года.</p>
<ul class="ticks">
<li>При среднем росте по Анталии (+23,2%) сегодня она стоит <b>6 160 000 лир</b></li>
<li>Чтобы не отстать от инфляции (29,77%), нужно было бы <b>6 488 500 лир</b></li>
<li>Разница: <b>около 328 500 лир</b>, то есть <b>−5,1%</b> в реальном выражении</li>
</ul>
<p>Расчёт основан на средних значениях. Квартира с видом на море в Коньяалты и квартира на среднем этаже в Кепезе дорожают по-разному; для своей цифры нужны сделки-аналоги по району и дому.</p>
<h2>Не забывайте об аренде</h2>
<p>Жильё приносит не только рост цены, но и арендный доход. С учётом аренды общая доходность в Анталии близка к инфляции, то есть недвижимость не потеряла роль защиты сбережений. Доходность сильно зависит от района, типа объекта и формата аренды. Сравнение с другими активами — в статье ${B('altin-mi-doviz-mi-fon-mu-gayrimenkul-mu-2026', 'Золото, валюта, фонды или недвижимость?')}</p>
<p>Важно: чистая доходность ниже валовой после вычета взносов на содержание, налогов, ремонта и месяцев простоя.</p>
<h2>Что это значит для продавцов, покупателей и инвесторов</h2>
<p><b>Продавцам:</b> подход «инфляция 30%, значит, подниму цену на 30%» сегодня не работает. В октябре продажи жилья по стране снизились на 23,3% за год. Объекты дороже аналогов долго висят в объявлениях и в итоге продаются с большей скидкой. Правильная цена даёт самую быструю продажу по лучшей достижимой сумме.</p>
<p><b>Покупателям:</b> реальное снижение цен немного усилило вашу покупательную способность, а продавцы открыты к торгу. Если снижение ставок ускорится, ипотечный спрос может вырасти и это окно сузится. Последнее в году решение по ставке ЦБ объявит 10 декабря.</p>
<p><b>Инвесторам:</b> реальное снижение в Анталии мягче среднего по стране, спрос иностранцев сохраняется, но выбор района важен как никогда. Районы с развивающейся инфраструктурой (например, ${B('dosemealti-avm-ve-otel-projeleri', 'Алтынкале в Дёшемеалты с новыми ТЦ и отелем')}) отрываются от районов с проблемами градостроительного плана. Свежие данные рынка — в статье ${B('antalya-konut-piyasasi-kasim-2026', 'Рынок жилья Анталии, ноябрь 2026')}.</p>
<h2>Узнайте реальную стоимость вашей квартиры</h2>
<p>Средние цифры показывают направление, а для решения нужна цифра по вашему объекту. ACC HOMES бесплатно оценит вашу недвижимость по завершённым сделкам-аналогам, срокам экспозиции и спросу в вашем районе. ${SELL('Бесплатная оценка →')} · ${WA('Написать в WhatsApp →')}</p>
<p class="srcs">Расчёты реального изменения выполнены ACC HOMES. Статья носит информационный характер и не является инвестиционной рекомендацией.</p>
<h2>Источники</h2>
${SRC_REAL}`,
      faq: [
        ['Насколько подорожало жильё в Анталии в 2026 году?', 'По отчёту Endeksa за октябрь 2026 года цены на жильё в Анталии выросли за год на 23,2%, средняя цена квартиры — около 6,2 млн лир.'],
        ['Обгоняют ли цены на жильё инфляцию в Турции?', 'В 2026 году нет. В октябре 2026 года цены выросли на 21,1% за год при инфляции 29,77%; по данным ЦБ, реальное снижение — 6,6%. В Анталии реальная потеря около 5%.'],
        ['Как рассчитать реальную стоимость?', 'Разделите сегодняшнюю стоимость на цену покупки, результат разделите на (1 + инфляция за период) и вычтите 1. Отрицательный результат означает реальное удешевление.'],
        ['Будут ли падать цены на жильё в Анталии?', 'Общего падения в лирах нет: цены растут, но медленнее инфляции. Реальная динамика во многом зависит от темпов снижения ставок и ипотечного спроса; точный прогноз был бы некорректен.'],
        ['Сейчас хорошее время для покупки в Анталии?', 'Цены реально снижаются, продавцы открыты к торгу. Но правильный момент зависит от бюджета, финансирования и цели покупки — для жизни или инвестиций; сначала стоит сделать анализ аналогов по району.'],
      ],
    },
  },
  {
    slug: 'antalya-emlak-gundemi-aralik-2026', cat: 'veri', date: '2026-12-02', icon: '📰',
    tr: {
      title: 'Antalya Emlak Gündemi: Aralık’ın İlk Haftasında Neler Değişti',
      seo: 'Antalya Emlak Gündemi Aralık 2026: Tapu, Fiyat ve İmar',
      desc: 'Tapuda güvenli ödeme başladı, konut fiyatları reelde geriledi, Altıntaş imar sorunu Ankara’da. Aralık’ın ilk haftasında ev alıp satacaklar neyi bilmeli?',
      html: `
<p>Aralık 2026 emlak piyasasında hareketli başladı. Tapuda ödeme usulü değişti, fiyat verileri enflasyonun gerisinde kalmayı sürdürdü ve Antalya’nın en çok konuşulan imar sorunlarından biri Ankara’ya taşındı. Haftanın gelişmelerini ev alıp satacaklar için kısa ve sade bir şekilde derledik.</p>
<h2>1. Tapuda güvenli ödeme başladı: hangi bankalar var</h2>
<p>1 Aralık’tan itibaren konut, arsa ve iş yeri satışlarında bedel, tapuda Güvenli Ödeme Sistemi üzerinden ödenebiliyor. Alıcının parası banka sisteminde bloke ediliyor ve tapu tescili tamamlanınca satıcıya geçiyor. Ticaret Bakanlığı’nın 30 Kasım duyurusuna göre ilk aşamada kullanım isteğe bağlı; zorunluluk için henüz tarih açıklanmadı.</p>
<p>Ticaret Bakanlığı’nın açıkladığı listede alıcı tarafında 10 banka yer alıyor: Ziraat Bankası, VakıfBank, Halkbank, İş Bankası, Yapı Kredi, QNB, TEB, Albaraka Türk, Burgan Bank ve Vakıf Katılım. Bedeli tescile kadar tutan havuz hesabını ise şimdilik yalnızca Ziraat Bankası, VakıfBank ve Halkbank işletiyor. Hizmet bedeli henüz kamuoyuyla paylaşılmadı.</p>
<p><b>Ne yapmalı:</b> Tapu randevunuz yakınsa bankanızı önceden seçin, masrafı bankaya sorun ve randevu gününe zaman payı bırakın. Sistemin adım adım işleyişini ${B('tapuda-guvenli-odeme-sistemi-2026', 'Tapuda Güvenli Ödeme Sistemi rehberimizde')} anlattık.</p>
<h2>2. Konut fiyatları artıyor ama enflasyonun gerisinde kalıyor</h2>
<p>Endeksa’nın Ekim 2026 değer raporuna göre Türkiye’de konut fiyatları bir yılda %21,5 arttı, enflasyondan arındırıldığında ise %6,4 geriledi. TCMB Konut Fiyat Endeksi de aynı tabloyu gösteriyor: Ekim’de yıllık nominal artış %21,1, reel kayıp %6,6. Reel düşüş 11 aydır sürüyor.</p>
<p>Antalya’da ortalama konut fiyatı yaklaşık 6,2 milyon TL ve yıllık artış %23,2 ile Türkiye ortalamasının üzerinde. Aynı dönemde yıllık enflasyon %29,77 olduğu için Antalya’da da fiyatlar reel olarak yaklaşık %5 geriledi (ACC HOMES hesaplaması). Bu farkın ne anlama geldiğini ${B('evimin-degeri-gercekten-artti-mi-antalya-2026', 'Evinizin değeri gerçekten arttı mı')} yazımızda ayrıntılı ele aldık.</p>
<p><b>Ne yapmalı:</b> Satıcılar fiyatı geçen yılın enflasyonuna göre değil, bugünkü emsal satışlara göre belirlemeli. Alıcılar için reel düşüş pazarlık alanı demek.</p>
<h2>3. Altıntaş ve Çalkaya’da imar düğümü Ankara’da</h2>
<p>Aksu’daki Altıntaş Mahallesi ve çevresini kapsayan yaklaşık 1.500 hektarlık Çalkaya alanında parselasyon planının mahkemece iptal edilmesinden bu yana yeni ruhsat, iskân ve tapu işlemleri aksıyor. Yerel basına göre sorundan yaklaşık 100 bin kişi etkileniyor.</p>
<p>Antalya Büyükşehir Belediyesi Başkanvekili Büşra Özdemir, 1 Aralık’ta Adalet Bakanı Akın Gürlek ile görüşerek bölge sakinlerinin taleplerini iletti. Açıklanmış bir çözüm takvimi henüz yok.</p>
<p><b>Ne yapmalı:</b> ${AREA('aksu-altintas', 'Altıntaş’ta')} ev bakıyorsanız, özellikle bitmiş ama iskânı çıkmamış binalarda tapu ve iskân durumunu satın almadan önce yazılı olarak teyit edin. Çözüm yönünde somut bir adım atılırsa bölgedeki fiyat farkının hızla kapanması beklenebilir.</p>
<h2>4. Yatırımcı ikameti ve haftanın takvimi</h2>
<p>18 Kasım’da yürürlüğe giren düzenlemeyle yabancı yatırımcılara 150 bin dolar karşılığında 3 yıllık, 200 bin dolar karşılığında 5 yıllık ikamet izni yolu açıldı. Güncel ayrıntıları ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'gayrimenkul ile vatandaşlık ve ikamet rehberimizde')} takip ediyoruz.</p>
<ul class="ticks">
<li><b>3 Aralık:</b> TÜİK Kasım enflasyonu. Aralık’ta yenilenen kira sözleşmelerindeki artış üst sınırı da bu veriyle belli olacak.</li>
<li><b>10 Aralık:</b> TCMB yılın son faiz kararı. İndirim gelirse konut kredisi faizlerine ve kredili satışlara yansıması beklenir.</li>
<li><b>Aralık ortası:</b> TÜİK Kasım konut satış istatistikleri.</li>
</ul>
<h2>Antalya’da alım-satım planınız varsa</h2>
<p>Mevzuat ve piyasa bu kadar hızlı değişirken doğru kararın yolu güncel veriden geçiyor. Evinizin bugünkü değerini emsal satışlarla birlikte ücretsiz çıkarabilir, tapu sürecinin her adımında yanınızda olabiliriz. ${SELL('Ücretsiz değerleme →')} · ${WA('WhatsApp’tan yazın →')}</p>
<p class="srcs">Bu yazı bilgilendirme amaçlıdır; yatırım tavsiyesi değildir.</p>
<h2>Kaynaklar</h2>
${SRC_NEWS}`,
      faq: [
        ['Tapuda güvenli ödeme hangi bankalarda yapılıyor?', 'Alıcı tarafında 10 banka var: Ziraat, VakıfBank, Halkbank, İş Bankası, Yapı Kredi, QNB, TEB, Albaraka Türk, Burgan Bank ve Vakıf Katılım. Havuz hesabını şimdilik Ziraat, VakıfBank ve Halkbank işletiyor.'],
        ['Güvenli ödeme zorunlu mu?', 'Şimdilik hayır. Sistem 1 Aralık 2026’da açıldı; Ticaret Bakanlığı’nın 30 Kasım duyurusuna göre ilk aşamada kullanım isteğe bağlı ve zorunluluk tarihi henüz açıklanmadı.'],
        ['Altıntaş’ta tapu ve iskân sorunu neden var?', 'Çalkaya alanındaki parselasyon planı mahkemece iptal edildiği için yeni ruhsat, iskân ve tapu işlemleri aksıyor. Satın almadan önce tapu ve iskân durumu yazılı olarak teyit edilmeli.'],
        ['TCMB Aralık faiz kararı ne zaman?', '10 Aralık 2026’da açıklanacak; yılın son Para Politikası Kurulu toplantısı.'],
      ],
    },
    en: {
      title: 'Antalya Property News: What Changed in the First Week of December',
      seo: 'Antalya Property News December 2026: Title Deeds, Prices, Zoning',
      desc: 'Secure payment has opened at the land registry, house prices fell in real terms and the Altıntaş zoning issue reached Ankara. What buyers and sellers need to know.',
      html: `
<p>December 2026 began with plenty of movement in the property market. The way buyers pay at the land registry changed, price data kept lagging inflation and one of Antalya’s most discussed zoning issues reached Ankara. Here is a short summary for anyone buying or selling.</p>
<h2>1. Secure payment at the land registry: which banks take part</h2>
<p>From 1 December, payment for homes, land and commercial property can go through the land registry’s Secure Payment System. The buyer’s money is blocked in the banking system and released to the seller once the title deed is registered. According to the Ministry of Trade’s announcement of 30 November, use is optional in the first phase; no date for mandatory use has been announced.</p>
<p>The Ministry of Trade lists 10 banks on the buyer side: Ziraat Bankası, VakıfBank, Halkbank, İş Bankası, Yapı Kredi, QNB, TEB, Albaraka Türk, Burgan Bank and Vakıf Katılım. For now, only Ziraat Bankası, VakıfBank and Halkbank run the pool account that holds the funds until registration. The service fee has not yet been announced.</p>
<p><b>What to do:</b> if your title-deed appointment is close, choose your bank early, ask about fees and allow extra time on the day. We explain the process step by step in our ${B('tapuda-guvenli-odeme-sistemi-2026', 'guide to the Secure Payment System')}.</p>
<h2>2. House prices rise, but more slowly than inflation</h2>
<p>According to Endeksa’s October 2026 valuation report, Turkish house prices rose 21.5% in a year but fell 6.4% after inflation. The CBRT House Price Index tells the same story: 21.1% nominal growth in October, a 6.6% real loss, and 11 consecutive months of real decline.</p>
<p>In Antalya the average home costs about 6.2 million TRY and prices rose 23.2%, above the national average. With annual inflation at 29.77%, Antalya prices also fell by about 5% in real terms (ACC HOMES calculation). We look at what this means in ${B('evimin-degeri-gercekten-artti-mi-antalya-2026', 'Has your home really gained value?')}</p>
<p><b>What to do:</b> sellers should price on today’s comparable sales, not last year’s inflation. For buyers, the real decline means room to negotiate.</p>
<h2>3. Altıntaş and Çalkaya zoning issue goes to Ankara</h2>
<p>Since a court cancelled the land-readjustment plan for the roughly 1,500-hectare Çalkaya area around Altıntaş in Aksu, new building permits, occupancy permits and title-deed transactions have stalled. Local media say about 100,000 people are affected.</p>
<p>On 1 December, Antalya Metropolitan Municipality’s acting mayor Büşra Özdemir met Justice Minister Akın Gürlek to pass on residents’ concerns. No timetable for a solution has been announced.</p>
<p><b>What to do:</b> if you are looking in ${AREA('aksu-altintas', 'Altıntaş')}, get written confirmation of the title-deed and occupancy-permit status before buying, especially for completed buildings still waiting for occupancy permits. If a concrete solution emerges, the area’s price discount could close quickly.</p>
<h2>4. Investor residence permits and the week ahead</h2>
<p>A regulation in force since 18 November allows foreign investors a 3-year residence permit for USD 150,000 and a 5-year permit for USD 200,000. We follow the details in our ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'guide to citizenship and residence through property')}.</p>
<ul class="ticks">
<li><b>3 December:</b> TurkStat November inflation, which also sets the rent-increase cap for leases renewing in December.</li>
<li><b>10 December:</b> the CBRT’s last rate decision of the year. A cut would be expected to feed through to mortgage rates and credit-financed sales.</li>
<li><b>Mid-December:</b> TurkStat November housing sales.</li>
</ul>
<h2>Planning to buy or sell in Antalya?</h2>
<p>With rules and the market changing this fast, good decisions start with current data. We can value your home for free using comparable sales and support you at every step of the title-deed process. ${SELL('Free valuation →')} · ${WA('Message us on WhatsApp →')}</p>
<p class="srcs">This article is for information only and is not investment advice.</p>
<h2>Sources</h2>
${SRC_NEWS}`,
      faq: [
        ['Which banks handle secure payment at the land registry?', 'Ten banks on the buyer side: Ziraat, VakıfBank, Halkbank, İş Bankası, Yapı Kredi, QNB, TEB, Albaraka Türk, Burgan Bank and Vakıf Katılım. For now the pool account is run by Ziraat, VakıfBank and Halkbank.'],
        ['Is secure payment mandatory?', 'Not yet. The system opened on 1 December 2026; according to the Ministry of Trade’s announcement of 30 November, use is optional in the first phase and no date for mandatory use has been announced.'],
        ['Why are there title-deed and permit problems in Altıntaş?', 'A court cancelled the land-readjustment plan for the Çalkaya area, so new permits and title-deed transactions have stalled. Buyers should get written confirmation of the deed and occupancy-permit status before purchase.'],
        ['When is the CBRT December rate decision?', 'On 10 December 2026, at the last Monetary Policy Committee meeting of the year.'],
      ],
    },
    ru: {
      title: 'Новости недвижимости Анталии: что изменилось в первую неделю декабря',
      seo: 'Новости недвижимости Анталии, декабрь 2026: ТАПУ, цены, застройка',
      desc: 'В кадастре заработала безопасная оплата, цены на жильё реально снизились, вопрос застройки Алтынташа дошёл до Анкары. Что важно знать покупателям и продавцам.',
      html: `
<p>Декабрь 2026 года начался на рынке недвижимости активно. Изменился порядок оплаты в кадастре, цены продолжают отставать от инфляции, а одна из самых обсуждаемых проблем застройки Анталии дошла до Анкары. Коротко — о главном для тех, кто покупает или продаёт.</p>
<h2>1. Безопасная оплата в кадастре: какие банки участвуют</h2>
<p>С 1 декабря оплату квартир, земли и коммерческих объектов можно проводить через Систему безопасной оплаты в кадастре. Деньги покупателя блокируются в банковской системе и переходят продавцу после регистрации права собственности. По объявлению Министерства торговли от 30 ноября на первом этапе использование добровольное; дата обязательного применения пока не объявлена.</p>
<p>В списке Министерства торговли 10 банков на стороне покупателя: Ziraat Bankası, VakıfBank, Halkbank, İş Bankası, Yapı Kredi, QNB, TEB, Albaraka Türk, Burgan Bank и Vakıf Katılım. Пул-счёт, на котором деньги хранятся до регистрации, пока ведут только Ziraat Bankası, VakıfBank и Halkbank. Размер комиссии ещё не объявлен.</p>
<p><b>Что делать:</b> если запись в кадастр скоро, заранее выберите банк, уточните комиссию и заложите в день сделки дополнительное время. Пошагово процесс описан в нашем ${B('tapuda-guvenli-odeme-sistemi-2026', 'гиде по системе безопасной оплаты')}.</p>
<h2>2. Цены растут, но медленнее инфляции</h2>
<p>По отчёту Endeksa за октябрь 2026 года цены на жильё в Турции выросли за год на 21,5%, а с поправкой на инфляцию снизились на 6,4%. Индекс ЦБ Турции показывает то же: номинальный рост 21,1% в октябре, реальная потеря 6,6%, реальное снижение длится 11 месяцев.</p>
<p>В Анталии средняя квартира стоит около 6,2 млн лир, а годовой рост 23,2% выше среднего по стране. При годовой инфляции 29,77% цены в Анталии тоже реально снизились примерно на 5% (расчёт ACC HOMES). Подробнее — в статье ${B('evimin-degeri-gercekten-artti-mi-antalya-2026', '«Действительно ли подорожала ваша квартира?»')}</p>
<p><b>Что делать:</b> продавцам стоит ориентироваться на сегодняшние сделки-аналоги, а не на прошлогоднюю инфляцию. Для покупателей реальное снижение означает пространство для торга.</p>
<h2>3. Проблема застройки Алтынташа и Чалкаи дошла до Анкары</h2>
<p>После того как суд отменил план межевания для зоны Чалкая площадью около 1 500 га вокруг Алтынташа (район Аксу), выдача разрешений на строительство, на ввод в эксплуатацию (искан) и сделки с ТАПУ буксуют. По данным местной прессы, проблема касается около 100 тысяч человек.</p>
<p>1 декабря исполняющая обязанности мэра Анталии Бюшра Оздемир встретилась с министром юстиции Акыном Гюрлеком и передала требования жителей. Сроки решения пока не объявлены.</p>
<p><b>Что делать:</b> если вы присматриваете жильё в ${AREA('aksu-altintas', 'Алтынташе')}, до покупки письменно подтвердите статус ТАПУ и искана, особенно в достроенных домах без разрешения на ввод. Если появится конкретное решение, ценовой дисконт района может быстро исчезнуть.</p>
<h2>4. ВНЖ для инвесторов и календарь недели</h2>
<p>С 18 ноября иностранные инвесторы могут получить ВНЖ на 3 года за 150 000 долларов и на 5 лет за 200 000 долларов. Подробности отслеживаем в ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'гиде по гражданству и ВНЖ через недвижимость')}.</p>
<ul class="ticks">
<li><b>3 декабря:</b> инфляция за ноябрь от TÜİK; по ней определится предел повышения аренды для договоров, продлеваемых в декабре.</li>
<li><b>10 декабря:</b> последнее в году решение ЦБ по ставке. Снижение должно отразиться на ставках ипотеки и продажах в кредит.</li>
<li><b>Середина декабря:</b> статистика продаж жилья за ноябрь от TÜİK.</li>
</ul>
<h2>Планируете покупку или продажу в Анталии?</h2>
<p>Когда правила и рынок меняются так быстро, решение стоит принимать на свежих данных. Мы бесплатно оценим вашу квартиру по сделкам-аналогам и будем рядом на каждом этапе оформления ТАПУ. ${SELL('Бесплатная оценка →')} · ${WA('Написать в WhatsApp →')}</p>
<p class="srcs">Статья носит информационный характер и не является инвестиционной рекомендацией.</p>
<h2>Источники</h2>
${SRC_NEWS}`,
      faq: [
        ['Какие банки проводят безопасную оплату в кадастре?', 'На стороне покупателя 10 банков: Ziraat, VakıfBank, Halkbank, İş Bankası, Yapı Kredi, QNB, TEB, Albaraka Türk, Burgan Bank и Vakıf Katılım. Пул-счёт пока ведут Ziraat, VakıfBank и Halkbank.'],
        ['Безопасная оплата обязательна?', 'Пока нет. Система открылась 1 декабря 2026 года; по объявлению Министерства торговли от 30 ноября на первом этапе она добровольная, а дата обязательного применения пока не объявлена.'],
        ['Почему в Алтынташе проблемы с ТАПУ и исканом?', 'Суд отменил план межевания зоны Чалкая, поэтому новые разрешения и сделки с ТАПУ буксуют. До покупки нужно письменно подтвердить статус ТАПУ и искана.'],
        ['Когда решение ЦБ по ставке в декабре?', '10 декабря 2026 года, на последнем в году заседании Комитета по денежно-кредитной политике.'],
      ],
    },
  },
];
