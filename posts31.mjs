// 13.12.2026: Atatürk'ün Antalya ziyaretleri (6 Mart 1930), Erenkuş ve Osman Ağa'nın narenciye bahçesi (TR/EN/RU).
// Kaynak: claude/blog-ataturk-antalya-6-mart-osman-aga-bahcesi.md. Caner onayı 13.12.2026: yalnızca doğrulanmış bilgiler; "Ekim" soyadı, kapının tam adresi, Erenkuş'un bugünkü yeri ve Kırcami yazıya konmadı.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const FIG = (f, alt, w, h) => `<figure class="pressfig" style="max-width:860px"><img src="/img/blog/${f}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy"><figcaption>${alt}</figcaption></figure>`;
const SRC = (...a) => `<ol class="nsources">${a.join('')}</ol>`;
const TB = (head, rows) => `<div class="tblw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const S_ARS = L('https://dergipark.org.tr/tr/pub/asead/article/496194', 'Recep Arslan, “Atatürk’ün Antalya Ziyaretleri”, Avrasya Sosyal ve Ekonomi Araştırmaları Dergisi 5/8 (2018)');
const S_ABB = L('https://www.antalya.bel.tr/en/ataturk-ve-antalya', 'Antalya Büyükşehir Belediyesi, Atatürk ve Antalya');
const S_KTB = L('https://www.ktb.gov.tr/TR-96361/antalya---ataturk-muzesi.html', 'T.C. Kültür ve Turizm Bakanlığı, Antalya Atatürk Müzesi');
const S_CIM1 = L('https://www.sabah.com.tr/akdeniz/2015/01/26/meydan-kavagi-mahallesi', 'Hüseyin Cimrin, Meydan Kavağı Mahallesi, Sabah Akdeniz (26.01.2015)');
const S_CIM2 = L('https://www.sabah.com.tr/akdeniz/2015/02/02/eskiden-meydan-kavagina-ulasim-ve-unlu-sakinleri', 'Hüseyin Cimrin, Eskiden Meydan Kavağı’na ulaşım ve ünlü sakinleri, Sabah Akdeniz (02.02.2015)');
const S_DHA = L('https://www.ntv.com.tr/galeri/turkiye/milli-mucadeleye-taniklik-eden-kapi-pazarin-ortasindakaldi,x2asQiHeOEyeRhKuvoXVlA', 'DHA / NTV, Milli Mücadele’ye tanıklık eden kapı pazarın ortasında kaldı (24.09.2023)');
const S_MEY = L('https://dergipark.org.tr/tr/pub/meyve/issue/79131/1389440', 'Meyve Bilimi Dergisi (2023), BATEM’in turunçgil araştırmalarındaki rolü');
const S_MUZ = L('https://muze.gov.tr', 'Müzeler Genel Müdürlüğü, Antalya Atatürk Evi Müzesi');

export const POSTS31 = [
  {
    slug: 'ataturk-antalya-ziyareti-6-mart-1930-osman-aga-bahcesi', cat: 'bolge', date: '2026-12-13', icon: '🇹🇷',
    tr: {
      title: '6 Mart 1930: Atatürk Antalya’da ve Osman Ağa’nın Narenciye Bahçesi',
      seo: 'Atatürk’ün Antalya Ziyareti: 6 Mart 1930 ve Gezdiği Yerler',
      desc: 'Atatürk 6 Mart 1930’da Antalya’ya geldi. Bir haftada nereleri gezdi, Erenkuş’ta ne dedi, Osman Ağa’nın narenciye bahçesinin kapısı bugün nerede? Kaynaklarıyla.',
      html: `
<p>Antalya’da 6 Mart, takvimdeki sıradan günlerden biri değil. 1930’da bu tarihte Gazi Mustafa Kemal, Cumhurbaşkanı olarak Antalya’ya ilk kez geldi. Şehir onu takların, elektrik lambalarıyla süslenmiş caddelerin ve Kepez’den şehre kadar yolun iki yanını dolduran kalabalığın arasında karşıladı. O günden beri 6 Mart, Antalya’da her yıl törenlerle anılıyor.</p>
<p>Atatürk bir hafta kaldığı bu ziyarette yalnızca resmi kurumları değil, çiftlikleri, antik kentleri ve narenciye bahçelerini de gezdi. Bu bahçelerden birinin sahibi Osman Ağa’ydı ve Osman Ağa’nın bahçeleri, bugün ofisimizin bulunduğu Demircikara’ya kadar uzanıyordu. Bu yazıda o haftayı kaynaklarıyla birlikte anlatıyor ve izlerin bugün nerede olduğunu gösteriyoruz.</p>
<h2>Kısaca</h2>
<ul>
<li><b>Üç ziyaret:</b> Atatürk Antalya’ya 6–12 Mart 1930, 10 Şubat 1931 (günübirlik) ve 18–19 Şubat 1935 tarihlerinde geldi.</li>
<li><b>Kaldığı yer:</b> Yenikapı’daki Valilik köşkü; bugün Işıklar Caddesi’ndeki Antalya Atatürk Evi Müzesi.</li>
<li><b>Antalya için söylediği:</b> Kaynaklara göre Lara yolundaki Rumkuş’tan şehre bakarak “Hiç şüphesiz ki Antalya dünyanın en güzel yeridir” dedi ve yerin adını Erenkuş olarak değiştirtti.</li>
<li><b>Narenciye bahçesi:</b> 9 Mart’ta Aspendos dönüşünde, şehre girişte Osman Ağa’nın o yıllarda Türkiye’ye örnek gösterilen narenciye bahçesini gezdi.</li>
<li><b>Bugün:</b> Bahçeden geriye tarihi kapısı kaldı; kapı Meydankavağı’nda, semt pazarının ortasında duruyor.</li>
</ul>
${FIG('ataturk-arsiv', 'Mustafa Kemal Atatürk (arşiv fotoğrafı)', 750, 422)}
<h2>Atatürk neden Antalya’ya geldi</h2>
<p>Antalyalılar, Cumhuriyet’in ilk yıllarında Gazi’yi şehirlerinde görebilmek için Ankara’ya birkaç kez heyet göndermişti; Atatürk de ilk fırsatta geleceğini söylemişti. Fırsat 1930 Mart’ının başında doğdu. Atatürk İzmir’deydi ve havalar soğuktu; Antalya’nın ılık ikliminde bir hafta dinlenmeye karar verdi. İçişleri Bakanı Şükrü Kaya ve yakın arkadaşlarıyla 5 Mart’ta karayoluyla yola çıktı, Isparta ve Burdur üzerinden 6 Mart öğleden sonra Antalya’ya ulaştı.</p>
<h2>Bir haftalık Antalya günlüğü</h2>
${TB(['Tarih', 'Atatürk’ün programı'], [
  ['6 Mart 1930', 'Kepez’den şehre girdi, saat 16.00 civarında Tophane Meydanı’na geldi. Kendisine hazırlanan köşkün balkonundan halkı selamladı. Akşam Türk Ocağı’nda gençlerle memleket meselelerini konuştu.'],
  ['7 Mart', 'İlçelerden ve köylerden gelen heyetleri kabul etti, köşkün balkonundan halka kısa bir konuşma yaptı. Buz fabrikasını, Türk Ocağı’nın kütüphanesini ve sinemasını gezdi.'],
  ['8 Mart', 'O yıllarda Konyaaltı’na kara yolu olmadığı için Rüstemiye vapuruyla Arapsuyu’ndaki pirinç çiftliğine gitti. Öğleden sonra vapurla kıyıları ve şelaleyi gezdi, ardından Lara yolundaki Rumkuş’a çıktı.'],
  ['9 Mart', 'Antalya Müzesi müdürü Süleyman Fikri’nin rehberliğinde Aspendos Antik Tiyatrosu’nu ve Büyükbelkıs’ı gezdi. Bir yörük çadırında öğle yemeği yedi. Dönüşte Osman Ağa’nın narenciye bahçesine uğradı. Akşam halk Yenikapı’da onun onuruna türküler söyledi.'],
  ['10 Mart', 'Antalya Müzesi’nden köşke getirilen yazma tarih kitaplarını ve el yazması bir Kur’an-ı Kerim’i inceledi.'],
  ['12 Mart', 'Burdur üzerinden Ankara’ya döndü.'],
])}
<p>Bu ziyaretin şehre bıraktığı kalıcı izlerden biri Aspendos’tur. Atatürk tiyatronun onarılıp ziyarete açılması talimatını burada verdi; Aspendos’ta bugün yapılan festivaller de bu talimatın devamı sayılır.</p>
<h2>“Antalya dünyanın en güzel yeridir”: Rumkuş’tan Erenkuş’a</h2>
<p>8 Mart akşamüstü Atatürk, Lara yolu üzerindeki Rumkuş mevkiine çıktı. Buradan bir yanda masmavi denizi, öte yanda Konyaaltı kıyısını ve karlı Beydağları’nı uzun uzun seyretti. Antalya Büyükşehir Belediyesi’nin ve akademik çalışmaların aktardığına göre burada <b>“Hiç şüphesiz ki Antalya dünyanın en güzel yeridir”</b> dedi.</p>
<p>Aynı gün yerin adını da beğenmedi: Türk topraklarındaki bir yerin Türkçe bir adı olması gerektiğini söyleyerek “Rumkuş” adının “Erenkuş” olarak değiştirilmesini istedi. 1935’teki son ziyaretinde akşamüstü yine Erenkuş’a çıktı ve Antalya’yı oradan seyretti.</p>
<h2>Osman Ağa’nın narenciye bahçesi: Meydankavağı’ndan Demircikara’ya</h2>
<p>9 Mart’ta Aspendos’tan dönen Atatürk, şehre girerken bir narenciye bahçesine uğradı. Bahçe Osman Ağa’nındı ve o yıllarda Türkiye’ye örnek gösterilen bir narenciye bahçesi olarak biliniyordu. Atatürk bahçede yapılan çalışmaları yakından izledi.</p>
<p>Antalya tarihçisi Hüseyin Cimrin’in anlattığına göre Osman Ağa’nın bahçe ve evi, Meydankavağı Mahallesi’nin kuzeydoğu sınırında, eski mezarlığın karşısındaydı. Osman Ağa’nın bir bahçesi daha vardı: Birinci Dönem Antalya Milletvekili, sonradan noter olan Halil İbrahim Bey’in (Özkaya) bahçesinden İstiklal İlkokulu’na doğru uzanan bu bahçe, <b>Demircikara Mahallesi</b> sınırları içindeydi.</p>
<p>Yani 1930’ların Antalya’sında bugünkü Meydankavağı’ndan Demircikara’ya uzanan alan, portakal ve limon bahçeleriyle kaplı, şehrin en yeşil semtlerinden biriydi. Bugün ofisimizin bulunduğu sokakların hikâyesi de bu bahçelerle başlıyor.</p>
<h2>Bahçeden geriye kalan: pazar yerindeki kapı</h2>
${FIG('osman-aga-bahce-kapisi-genis', 'Osman Ağa’nın narenciye bahçesinin tarihi kapısı, Meydankavağı', 860, 645)}
<p>Osman Ağa’nın bahçesinden bugün geriye tarihi kapısı kaldı. Kapı Meydankavağı Mahallesi’nde, cuma ve pazar günleri kurulan semt pazarının ortasında duruyor. Üzerindeki işlemelerin bir kısmı hâlâ seçilebiliyor; çevresi yakın zamanda tel örgüyle korumaya alındı.</p>
<p>Araştırmacı-yazar Boran Eser Kavaz’a göre bu kapı yalnızca bir bahçenin girişi değil: kaynaklara göre bahçe, Milli Mücadele yıllarında Antalya Müdafaa-i Hukuk Cemiyeti’nin toplantılarına ev sahipliği yaptı. Yani aynı kapıdan hem Kurtuluş Savaşı’na destek veren Antalyalılar hem de yıllar sonra Cumhuriyet’in kurucusu geçti.</p>
<p>Pazar günü alışverişe gittiğinizde tezgâhların arasında bu kapıyı görürseniz bir dakikanızı ayırın: Antalya’nın narenciye tarihinin ve Cumhuriyet hafızasının ayakta kalan küçük ama değerli bir parçası.</p>
<h2>Bahçelerden enstitüye: Antalya’nın turunçgil hikâyesi</h2>
<p>Atatürk’ün 1930’da narenciye üreticileriyle konuşması tesadüf değildi. Cumhuriyet’in ilk yıllarında Türkiye ihtiyacı olan narenciyenin önemli bir kısmını dışarıdan alıyordu ve iklimi uygun bölgelerde meyve bahçeleri kurulması bir devlet politikası haline gelmişti.</p>
<p>Bu politikanın Antalya’daki karşılığı 1934’te Aksu’da kurulan “Sıcak İklim Nebatları İstasyonu” oldu. İstasyon 1936’da çalışmalarını narenciyeye yoğunlaştırdı ve adı “Antalya Narenciye İstasyonu” oldu. Bugün Batı Akdeniz Tarımsal Araştırma Enstitüsü (BATEM) olarak bilinen bu kurum aracılığıyla, Türkiye’de yetiştirilen ticari turunçgil çeşitlerinin çoğu 1930’larda ülkeye getirildi. 1938’de altı ülkeden getirilen 150 fidan Demircikara’daki bahçeye dikildi.</p>
<p>Bu bahçe zamanla şehre adını da verdi: Demircikara’daki portakal ve limon ağaçlarıyla dolu arazi nedeniyle caddelerden birine Narenciye Caddesi, bir diğerine Portakal Çiçeği Bulvarı adı verildi.</p>
<h2>1931 ve 1935: Antalya’ya iki kez daha</h2>
<p><b>10 Şubat 1931:</b> Atatürk, İzmir’den Ege vapuruyla başladığı Akdeniz gezisinde Antalya’ya uğradı. Alay Karargâhı’nı, Hükümet Konağı’nı, Belediye’yi ve Cumhuriyet Halk Fırkası’nı ziyaret etti, şehrin meseleleri hakkında bilgi aldı ve aynı akşam Silifke’ye geçti.</p>
<p><b>18–19 Şubat 1935:</b> Son ziyaretinde sabah Alanya’ya çıktı, öğleden sonra Antalya iskelesinde büyük bir kalabalıkla karşılandı. Yanında kız kardeşi Makbule Atadan, Afet İnan ve Fahrettin Altay da vardı. Akşamüstü İçişleri Bakanı Şükrü Kaya ile Erenkuş’a çıktı; gece şehirde fener alayı düzenlendi. Ertesi gün Ege vapuruyla Antalya’dan ayrıldı. 1938’de yeniden gelmek istedi ama sağlığı buna izin vermedi.</p>
<h2>Atatürk’ün izinde yarım günlük bir Antalya rotası</h2>
<ol>
<li><b>Antalya Atatürk Evi Müzesi (Işıklar Caddesi):</b> Atatürk’ün 1930 ve 1935’te kaldığı köşk. Bina 1984’te yıkıldı, yeniden yapılarak 1986’da müze olarak açıldı. İlk katta ziyaretlere ait gazete ve fotoğraflar, üst katta çalışma odaları ve yatak odası var. Güncel ziyaret saatleri için muze.gov.tr’ye bakın.</li>
<li><b>Osman Ağa’nın bahçe kapısı (Meydankavağı):</b> Cuma ve pazar günleri semt pazarının ortasında.</li>
<li><b>Demircikara’daki narenciye bahçesi:</b> Narenciye Caddesi ve Portakal Çiçeği Bulvarı’nın çevresinde.</li>
<li><b>Lara yolu:</b> Atatürk’ün “dünyanın en güzel yeri” dediği manzara; Lara falezlerinden körfeze ve Beydağları’na bakan görüntü bugün de yerinde.</li>
</ol>
<h2>Bizim için neden kıymetli</h2>
<p>ACC HOMES’un merkezi ACC Plaza, Yeşilbahçe’de, Portakal Çiçeği Bulvarı üzerinde. Her gün geçtiğimiz sokakların adı, 1930’larda bu toprakları kaplayan narenciye bahçelerinden geliyor. Atatürk’ün gezdiği bahçenin Demircikara’ya uzandığını öğrenmek, bu mahallede çalışmayı bizim için daha da anlamlı kılıyor.</p>
<p>Antalya’yı yalnızca metrekare ve fiyatla değil, hafızasıyla da tanımaya çalışıyoruz. Mahallenizin geçmişine dair bildiğiniz bir hikâye, eski bir fotoğraf ya da aile hatırası varsa ${WA('bize yazın')}; şehrin hafızasını birlikte büyütelim. Mahalle rehberlerimiz: <a href="/yesilbahce-emlakci/">Yeşilbahçe</a> · <a href="/demircikara-emlakci/">Demircikara</a> · ${B('divan-talya-oteli-acildi-genclik-mahallesi-emlak', 'Divan Talya ve Gençlik Mahallesi')}.</p>
<h2>Kaynaklar</h2>${SRC(S_ARS, S_ABB, S_KTB, S_MUZ, S_CIM1, S_CIM2, S_DHA, S_MEY)}`,
      faq: [
        ['Atatürk Antalya’ya ne zaman geldi?', 'Atatürk Antalya’ya üç kez geldi: 6 Mart 1930, 10 Şubat 1931 ve 18 Şubat 1935. İlk ziyaretinde bir hafta kaldı ve 12 Mart 1930’da Ankara’ya döndü.'],
        ['6 Mart Antalya’da neden kutlanıyor?', '6 Mart 1930, Atatürk’ün Antalya’ya ilk kez geldiği gün. Antalyalılar bu tarihi her yıl törenlerle anıyor.'],
        ['Atatürk Antalya’da nerede kaldı?', 'Yenikapı’da Valiliğe ait iki katlı köşkte kaldı. Bina bugün Işıklar Caddesi’ndeki Antalya Atatürk Evi Müzesi.'],
        ['“Antalya dünyanın en güzel yeridir” sözü nerede söylendi?', 'Kaynaklara göre 8 Mart 1930’da Lara yolu üzerindeki Rumkuş mevkiinde. Atatürk aynı gün buranın adını Erenkuş olarak değiştirtti.'],
        ['Osman Ağa’nın narenciye bahçesi nerede?', 'Bahçeler Meydankavağı’ndan Demircikara’ya uzanan alandaydı. Bugün tarihi kapısı kaldı; kapı Meydankavağı’nda, cuma ve pazar günleri kurulan semt pazarının ortasında.'],
        ['Atatürk Antalya’da başka hangi yerleri gezdi?', 'Arapsuyu’ndaki pirinç çiftliğini, Aspendos Antik Tiyatrosu’nu, Büyükbelkıs’ı, buz fabrikasını, Türk Ocağı’nı ve Antalya Müzesi’nin eserlerini gördü; vapurla kıyıları ve şelaleyi gezdi.'],
      ],
    },
    en: {
      title: '6 March 1930: Atatürk in Antalya and Osman Ağa’s Citrus Garden',
      seo: 'Atatürk’s Visit to Antalya: 6 March 1930 and Where He Went',
      desc: 'Atatürk first came to Antalya on 6 March 1930. Where he went in one week, what he said at Erenkuş, and where the gate of Osman Ağa’s citrus garden stands today.',
      html: `
<p>In Antalya, 6 March is no ordinary date. On that day in 1930 Mustafa Kemal Atatürk visited the city for the first time as President. Crowds lined the road from Kepez to the centre, and the city has marked 6 March with ceremonies every year since.</p>
<p>During his week in Antalya he visited farms, ancient sites and citrus gardens. One of those gardens belonged to Osman Ağa, whose orchards stretched as far as Demircikara, the neighbourhood where our office stands today.</p>
<h2>At a glance</h2>
<ul>
<li><b>Three visits:</b> 6–12 March 1930, 10 February 1931 (one day) and 18–19 February 1935.</li>
<li><b>Where he stayed:</b> the Governorship villa in Yenikapı, today the Antalya Atatürk House Museum on Işıklar Avenue.</li>
<li><b>What he said:</b> according to the sources, looking over the city from Rumkuş on the Lara road, he said “There is no doubt that Antalya is the most beautiful place in the world” and had the place renamed Erenkuş.</li>
<li><b>The citrus garden:</b> on 9 March, returning from Aspendos, he toured Osman Ağa’s citrus garden, then held up as a model for the whole country.</li>
<li><b>Today:</b> only the garden’s historic gate survives, in the middle of the Meydankavağı street market.</li>
</ul>
${FIG('ataturk-arsiv', 'Mustafa Kemal Atatürk (archive photo)', 750, 422)}
<h2>The week in Antalya</h2>
${TB(['Date', 'Programme'], [
  ['6 March 1930', 'Arrived via Isparta and Burdur, reached Tophane Square around 16:00, greeted the crowd from the villa balcony and met young people at the Turkish Hearth in the evening.'],
  ['7 March', 'Received delegations from districts and villages and spoke briefly from the balcony; visited the ice factory and the Turkish Hearth library.'],
  ['8 March', 'With no road to Konyaaltı at the time, sailed on the Rüstemiye to the rice farm at Arapsuyu; toured the coast and the waterfall by boat, then went up to Rumkuş on the Lara road.'],
  ['9 March', 'Visited the Aspendos theatre and Büyükbelkıs and ordered the theatre restored and opened to visitors; lunched in a nomad tent; on the way back toured Osman Ağa’s citrus garden.'],
  ['10 March', 'Examined manuscripts brought from the Antalya Museum.'],
  ['12 March', 'Left for Ankara via Burdur.'],
])}
<h2>Osman Ağa’s garden, from Meydankavağı to Demircikara</h2>
<p>According to Antalya historian Hüseyin Cimrin, Osman Ağa’s house and garden stood on the north-eastern edge of Meydankavağı. He owned a second garden that stretched towards İstiklal Primary School within the boundaries of <b>Demircikara</b>. In the 1930s the whole area was covered with orange and lemon groves.</p>
${FIG('osman-aga-bahce-kapisi-genis', 'The historic gate of Osman Ağa’s citrus garden, Meydankavağı', 860, 645)}
<p>The garden’s historic gate still stands in the middle of the Friday and Sunday street market in Meydankavağı. According to researcher Boran Eser Kavaz, the garden also hosted meetings of the Antalya Defence of Rights Society during the War of Independence.</p>
<h2>From gardens to a research institute</h2>
<p>In 1934 the “Hot Climate Plants Station” was founded in Aksu; in 1936 it became the Antalya Citrus Station, known today as BATEM. Most commercial citrus varieties grown in Turkey were introduced through it in the 1930s, and in 1938 150 saplings from six countries were planted in its Demircikara garden. That garden gave its name to Narenciye (Citrus) Street and Portakal Çiçeği (Orange Blossom) Boulevard, where ACC Plaza stands today.</p>
<h2>Following Atatürk in Antalya</h2>
<ol>
<li><b>Antalya Atatürk House Museum</b> on Işıklar Avenue (rebuilt and opened in 1986; check muze.gov.tr for opening hours).</li>
<li><b>Osman Ağa’s garden gate</b>, Meydankavağı street market (Fridays and Sundays).</li>
<li><b>The citrus garden in Demircikara</b>, around Narenciye Street and Portakal Çiçeği Boulevard.</li>
<li><b>The Lara road</b>, with the view over the bay and the Bey Mountains that he called the most beautiful in the world.</li>
</ol>
<p>Know a story or an old photo from your neighbourhood? ${WA('Write to us')}. Area guides: <a href="/en/real-estate-agent-yesilbahce/">Yeşilbahçe</a> · <a href="/en/real-estate-agent-demircikara/">Demircikara</a>.</p>
<h2>Sources</h2>${SRC(S_ARS, S_ABB, S_KTB, S_CIM1, S_CIM2, S_DHA, S_MEY)}`,
      faq: [
        ['When did Atatürk visit Antalya?', 'Three times: 6 March 1930 (for a week), 10 February 1931 and 18 February 1935.'],
        ['Where did he say Antalya is the most beautiful place in the world?', 'According to the sources, at Rumkuş on the Lara road on 8 March 1930; he renamed the place Erenkuş.'],
        ['Where was Osman Ağa’s citrus garden?', 'His gardens stretched from Meydankavağı to Demircikara. The historic gate survives in the Meydankavağı street market.'],
      ],
    },
    ru: {
      title: '6 марта 1930: Ататюрк в Анталии и цитрусовый сад Осман-аги',
      seo: 'Визит Ататюрка в Анталию: 6 марта 1930 и места визита',
      desc: 'Ататюрк впервые приехал в Анталию 6 марта 1930 года. Где он побывал за неделю, что сказал в Эренкуше и где сегодня ворота цитрусового сада Осман-аги.',
      html: `
<p>6 марта 1930 года Мустафа Кемаль Ататюрк впервые приехал в Анталию как президент. С тех пор этот день ежегодно отмечается в городе.</p>
<h2>Коротко</h2>
<ul>
<li><b>Три визита:</b> 6–12 марта 1930, 10 февраля 1931 (один день) и 18–19 февраля 1935.</li>
<li><b>Где жил:</b> особняк губернаторства в Еникапы, сегодня Дом-музей Ататюрка на улице Ышыклар.</li>
<li><b>Слова об Анталии:</b> по источникам, глядя на город с холма Румкуш на дороге в Лару, он сказал: «Без сомнения, Анталия — самое красивое место в мире», и переименовал это место в Эренкуш.</li>
<li><b>Цитрусовый сад:</b> 9 марта, возвращаясь из Аспендоса, он осмотрел образцовый цитрусовый сад Осман-аги.</li>
</ul>
${TB(['Дата', 'Программа'], [
  ['6 марта 1930', 'Прибытие через Ыспарту и Бурдур, приветствие горожан с балкона особняка, встреча с молодёжью.'],
  ['8 марта', 'Поездка на пароходе «Рюстемие» на рисовую ферму в Арапсую, прогулка вдоль побережья, холм Румкуш (Эренкуш).'],
  ['9 марта', 'Аспендос и Бюйюкбелкыс; указание отреставрировать театр; сад Осман-аги.'],
  ['12 марта', 'Отъезд в Анкару.'],
])}
<h2>Сад Осман-аги: от Мейданкавагы до Демирджикары</h2>
${FIG('osman-aga-bahce-kapisi-genis', 'Исторические ворота цитрусового сада Осман-аги, Мейданкавагы', 860, 645)}
<p>По словам историка Хюсейина Джимрина, сады Осман-аги тянулись от района Мейданкавагы до <b>Демирджикары</b>, где сегодня находится наш офис. От сада сохранились лишь исторические ворота — они стоят посреди рынка в Мейданкавагы, который работает по пятницам и воскресеньям.</p>
<p>В 1934 году в Анталии была основана станция теплолюбивых растений (сегодня BATEM); через неё в 1930-е годы в Турцию попало большинство коммерческих сортов цитрусовых. Её сад в Демирджикаре дал имена улице Наренджие и бульвару Портакал Чичеги, где расположен ACC Plaza.</p>
<p>${WA('Напишите нам')}, если знаете историю своего района. Гиды по районам: <a href="/ru/rieltor-yeshilbahche/">Йешильбахче</a> · <a href="/ru/rieltor-demirdzhikara/">Демирджикара</a>.</p>
<h2>Источники</h2>${SRC(S_ARS, S_ABB, S_CIM1, S_CIM2, S_DHA)}`,
      faq: [
        ['Когда Ататюрк посетил Анталию?', 'Трижды: 6 марта 1930 (на неделю), 10 февраля 1931 и 18 февраля 1935.'],
        ['Где находился сад Осман-аги?', 'Сады тянулись от Мейданкавагы до Демирджикары; сохранились исторические ворота на рынке в Мейданкавагы.'],
      ],
    },
  },
];
