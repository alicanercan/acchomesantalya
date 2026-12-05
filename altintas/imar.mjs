// Altıntaş (Çalkaya) imar planı sayfası — TR/EN/RU. 05.12.2026.
// Kaynaklar: Caner'in paylaştığı 1/1000 ölçekli ilave ve revizyon uygulama imar planı paftası (durum krokisi 1/7500) + yerel basın.
// Paftadan okunanlar yalnız gösterilen değerlerdir (örnek bloklarda E=0,70–0,80, yol genişlikleri 10–40 m). Parsel bazında imar durumu belgesi esastır.
// Fiyat artışı / getiri vaadi yok. Müşteri ada/parseli yok (paftadaki ada numaraları kamuya açık plan bilgisidir).
const IMG = 'https://acchomesantalya.com/img/altintas-imar';
const FIG = (f, alt, cap, big) => `<figure class="ifig"><a href="${IMG}/${big || f}" target="_blank" rel="noopener"><img src="${IMG}/${f}" alt="${alt}" loading="lazy"></a><figcaption>${cap}</figcaption></figure>`;
const SW = (c, t, d) => `<tr><td><i class="sw" style="background:${c}"></i>${t}</td><td>${d}</td></tr>`;
const SRC = [
  ['Akdeniz Gerçek: Altıntaş’ta belirsizlik büyüyor, mahkeme parselasyonu iptal etti', 'https://www.akdenizgercek.com.tr/antalya/antalya-altintasta-belirsizlik-buyuyor-mahkeme-parselasyonu-iptal-etti/388282'],
  ['Yeni Alanya: Altıntaş’ta mahkemeden kritik karar, parselasyon iptal edildi', 'https://www.yenialanya.com/antalya-altintasta-mahkemeden-kritik-karar-parselasyon-iptal-edildi'],
  ['Antalya Körfez: Çalkaya’da imar planı iptal edildi, Altıntaş ve Güzelyurt’ta şimdi ne olacak?', 'https://www.antalyakorfez.com/calkayada-imar-plani-iptal-edildi-altintas-ve-guzelyurtta-simdi-ne-olacak'],
  ['Antalya Gündem: İptal kararı sonrası Altıntaş’ta gözler belediyelerin yol haritasında', 'https://www.antalyagundem.com.tr/iptal-karari-sonrasi-altintasta-gozler-belediyelerin-yol-haritasinda'],
  ['Hak Harita: Çalkaya parselasyon planı hakkında iptal kararı', 'https://hakharita.com/duyurular/calkaya-parselasyon-iptal/'],
  ['Emlak Kulisi: Çalkaya bölgesinin mülkiyet sorunu ve sulhname süreci', 'https://emlakkulisi.com/antalyada-30-senelik-mulkiyet-sorunu-cozuldu/561680'],
];

export const IMAR = {
  seg: { tr: 'altintas-imar-plani', en: 'altintas-zoning-plan', ru: 'plan-zastrojki-altyntash' },
  src: SRC,
  tr: {
    title: 'Altıntaş İmar Planı (Çalkaya) 2026: Harita ve Son Durum | ACC HOMES',
    desc: 'Aksu Altıntaş ve Çalkaya bölgesinin 1/1000 uygulama imar planı: harita, konut, ticaret ve yeşil alanlar, emsal, yollar, parselasyon iptali ve tapu şerhleri. Alıcı ve yatırımcı rehberi.',
    h: 'Altıntaş imar planı: Çalkaya Kentsel Dönüşüm ve Gelişim Proje Alanı',
    lead: 'Altıntaş’ta ev, arsa ya da dükkân almadan önce bilinmesi gereken her şey tek sayfada: imar planı paftası, renklerin anlamı, kent meydanı ve ticaret aksı, emsal ve yol genişlikleri, 2026’daki parselasyon iptali ve bugün neye dikkat etmeniz gerektiği.',
    html: `<div class="ibox"><b>Kısaca</b><ul class="ticks">
<li>Altıntaş; Güzelyurt, Karaçallı ve Mandırlar mahallelerinin bir bölümüyle birlikte yaklaşık <b>1.500 hektarlık</b> “Çalkaya Bölgesi Kentsel Dönüşüm ve Gelişim Proje Alanı”nın içindedir.</li>
<li>Bölgenin <b>1/5000 nazım ve 1/1000 uygulama imar planları yürürlükte</b>; Danıştay 29 Nisan 2026’da planlar yönünden kararı onadı.</li>
<li>İptal edilen, 2018 tarihli <b>parselasyon (18. madde uygulaması)</b> işlemidir (Antalya BİM 2. İDD, 24.09.2026, E. 2026/2439, K. 2026/2004). Tapulara şerh işlendi; yeni ruhsat, iskân ve bazı tapu işlemleri yavaşladı.</li>
<li>Plan; merkezde bir <b>kent meydanı</b> ve çevresinde ticaret alanları, batıda ticaret-konut, doğuda gelişme konut alanları, dere boyunca yeşil koridor, okul, sağlık ve sosyal tesis alanları öngörüyor.</li>
</ul></div>
${FIG('altintas-imar-plani-calkaya.webp', 'Altıntaş Çalkaya imar planı haritası, Aksu Antalya 1/1000 uygulama imar planı', 'Antalya İli Aksu İlçesi Çalkaya Bölgesi Kentsel Dönüşüm ve Gelişim Proje Alanı 1/1000 ölçekli ilave ve revizyon uygulama imar planı, durum krokisi (1/7500). Büyük boy için tıklayın.', 'altintas-imar-plani-calkaya-2400.webp')}
<h2>Altıntaş imar planı nedir, hangi alanı kapsar?</h2>
<p>Paftanın resmi adı <b>“Antalya İli Aksu İlçesi Çalkaya Bölgesi Kentsel Dönüşüm ve Gelişim Proje Alanı 1/1000 Ölçekli İlave ve Revizyon Uygulama İmar Planı”</b>dır. Plan, bugün Altıntaş olarak bilinen yeni konut bölgesinin tamamını ve çevresindeki Güzelyurt, Karaçallı ve Mandırlar mahallelerinin bir bölümünü kapsar; alanın küçük bir kısmı Muratpaşa sınırındadır. Yerel basın planlama alanını yaklaşık 1.500 hektar olarak veriyor.</p>
<p>Bölgeye eskiden “Çalkaya” denmesinin nedeni, 1990’larda burada imar ve parselasyon yapan <b>mülga Çalkaya Belediyesi</b>dir. O dönemin uygulamalarından doğan mülkiyet sorunları uzun yıllar gündemde kaldı; Altıntaş ve Güzelyurt’ta yaklaşık 14 bin dönümlük alanda binlerce kişiyi ilgilendiren bu sorunu çözmek için Antalya Büyükşehir Belediyesi bölgeyi kentsel dönüşüm ve gelişim proje alanı ilan edip yeni planları yaptı. Bugün gördüğünüz düzenli adalar, geniş yollar ve havuzlu siteler bu planın ürünüdür.</p>
<h2>Plan paftasında renkler ne anlama geliyor?</h2>
<p>Plan lejantındaki başlıca alan kullanımları şöyle (renkler paftadaki gibidir):</p>
<div class="tblw"><table class="lej"><thead><tr><th>Alan kullanımı</th><th>Ne demek, nerede?</th></tr></thead><tbody>
${SW('#7b4a1e', 'Yerleşik konut alanı', 'Mevcut yapılaşmanın bulunduğu konut alanları. Paftada ağırlıkla kuzeyde, ana yol kavşağına yakın bölümde.')}
${SW('#f7ef1c', 'Gelişme konut alanı', 'Yeni konut projelerinin büyük kısmının yükseldiği alanlar. Paftada özellikle doğu ve güneydoğu yarıda geniş sarı bloklar.')}
${SW('#e3b33e', 'Ticaret-konut alanı', 'Zemin ve alt katlarda ticaret, üstte konut yapılabilen karma alanlar. Paftada batı ve güneybatı yarıyı büyük ölçüde kaplıyor.')}
${SW('#d8001c', 'Ticaret alanı', 'Kent meydanı çevresinde ve kuzey kesimde yoğunlaşan ticaret adaları; ileride bölgenin çarşı ve iş merkezi olması öngörülüyor.')}
${SW('#f07b12', 'Ticaret-turizm alanı', 'Kent meydanının kuzeybatısında bir grup ada; otel ve turizm amaçlı ticari kullanımlar için.')}
${SW('#1e88e5', 'Eğitim tesisleri', 'Anaokulu, ilkokul, ortaokul, lise ve yüksekokul alanları; plan geneline dağılmış mavi adalar.')}
${SW('#5ec8f0', 'Sağlık, sosyal ve kültürel tesisler', 'Sağlık tesisi, aile sağlığı merkezi, kreş, sosyal ve kültürel tesis alanları; kent meydanının hemen batısında Antalya Büyükşehir Belediyesi sosyal ve kültürel tesis alanları.')}
${SW('#2e9d3a', 'Park, çocuk bahçesi, rekreasyon', 'Mahalle parkları, dere boyundaki yeşil koridor ve rekreasyon alanları.')}
${SW('#fbe1cf', 'Meydan', 'Planın merkezindeki yıldız biçimli “Antalya Büyükşehir Belediyesi Kent Meydanı”.')}
${SW('#0b6b1e', 'Orman alanı', 'Batı sınırında, kuzeybatı ve güneybatıda korunacak orman alanları.')}
${SW('#7cc4ea', 'Dere-kanal', 'Doğu kenar boyunca uzanan dere/kanal ve iki yanındaki yeşil alanlar.')}
</tbody></table></div>
<p>Lejantta bunlara ek olarak özel koşullu gelişme konut alanı (Hazine/Belediye), zemin kat ticaret-konut, belediye hizmet alanı, resmi kurum, akaryakıt ve servis istasyonu, pazar alanı, ibadet alanı, mezarlık, I. ve III. derece arkeolojik sit, tescilli taşınmaz kültür varlığı koruma alanı, taşkına maruz alan, önlemli alan, jeolojik önlemli alan sınırı, otopark, yaya üst geçidi, toplu taşıma ara istasyonu, bisiklet yolu, trafo ve su kaynakları koruma yeri gibi gösterimler bulunur.</p>
${FIG('altintas-imar-plani-lejant.webp', 'Altıntaş imar planı lejantı: konut, ticaret, eğitim, sağlık, yeşil alan gösterimleri', 'Plan lejantından: sınırlar, konut alanları, kentsel çalışma alanları, eğitim, sağlık, sosyal tesisler, açık ve yeşil alanlar.')}
<h2>Kent meydanı ve ticaret aksı: Altıntaş’ın planlanan merkezi</h2>
<p>Planın en dikkat çekici bölümü, ortadaki yıldız biçimli <b>kent meydanı</b>dır. Meydanın çevresinde ışınsal yollarla bölünmüş geniş ticaret adaları, batısında ise Büyükşehir Belediyesi’ne ayrılmış sosyal ve kültürel tesis alanları yer alıyor. Kuzeyde ana yol kavşağına doğru bir ticaret ve yerleşik konut bölgesi, kuzeybatıda ticaret-turizm adaları bulunuyor. Bu kurgu, Altıntaş’ın yalnız bir “yatak bölgesi” değil, kendi çarşısı, kamu binaları ve meydanıyla bir şehir merkezi olarak planlandığını gösteriyor.</p>
${FIG('altintas-imar-kent-meydani-ticaret-aksi.webp', 'Altıntaş imar planı kent meydanı, ticaret alanları, dere boyu yeşil koridor ve gelişme konut alanları', 'Kent meydanı çevresindeki ticaret adaları (kırmızı), dere boyunca yeşil koridor ve doğudaki gelişme konut alanları (sarı). 20, 30 ve 40 metrelik yollar paftada işaretli.', 'altintas-imar-kent-meydani-ticaret-aksi.webp')}
<h2>Yollar, emsal ve yapılaşma: paftada neler görülüyor?</h2>
<ul class="ticks">
<li><b>Yol genişlikleri:</b> Paftada 10, 12, 15, 20, 30 ve 40 metrelik yollar işaretli. Ana omurgayı 30 ve 40 metrelik bulvarlar oluşturuyor; ara sokaklar çoğunlukla 10–15 metre. Kavşaklarda göbekler ve yeşil refüjler planlanmış.</li>
<li><b>Emsal (E):</b> İncelediğimiz örnek adalarda gelişme konut alanlarında <b>E=0,70–0,75</b>, yerleşik konut alanlarında <b>E=0,75</b>, ticaret-konut ve ticaret adalarında <b>E=0,80</b> değerleri görülüyor. Emsal, parsel alanının ne kadarının inşaat alanı olarak kullanılabileceğini gösterir; kat adedi, çekme mesafeleri ve özel koşullar plan notlarında ve parselin imar durumu belgesinde yer alır.</li>
<li><b>Ada düzeni:</b> Konut adaları küçük parsellere bölünmüş; bu yüzden bölgede kompakt, havuzlu site tipi projeler yaygın. Bazı ticaret-konut adalarında parseller tek tek değil ada bazında değerlendiriliyor.</li>
<li><b>Yeşil ve sosyal donatı:</b> Her mahalle biriminde okul, park ve sosyal tesis adaları ayrılmış; doğudaki dere boyunca kesintisiz bir yeşil koridor uzanıyor.</li>
</ul>
${FIG('altintas-imar-konut-alanlari-emsal.webp', 'Altıntaş imar planı yerleşik konut ve gelişme konut alanları, emsal ve yol genişlikleri', 'Yerleşik konut (koyu kahverengi) ve gelişme konut (sarı) adaları; adalardaki E değerleri ve 10–20 metrelik yollar.')}
<p class="note">Paftadaki değerler genel bilgi içindir. Bir parselin kesin yapılaşma koşulları için Aksu Belediyesi veya Antalya Büyükşehir Belediyesi’nden güncel <b>imar durumu belgesi</b> alınmalıdır.</p>
<h2>Parselasyon iptali: imar planı iptal mi oldu?</h2>
<p><b>Hayır.</b> Karıştırılan nokta burası. Kronoloji şöyle:</p>
<ul class="ticks">
<li><b>27 Aralık 2018:</b> Antalya Büyükşehir Belediye Encümeni, 1833 sayılı kararla Çalkaya Kentsel Dönüşüm ve Gelişim Proje Alanı parselasyon planını onayladı.</li>
<li><b>29 Nisan 2026:</b> Danıştay, 1/5000 nazım ve 1/1000 uygulama imar planları yönünden önceki kararı onadı, parselasyon kısmını bozdu.</li>
<li><b>24 Eylül 2026:</b> Antalya Bölge İdare Mahkemesi 2. İdari Dava Dairesi parselasyon planını iptal etti (E. 2026/2439, K. 2026/2004). Gerekçe: düzenleme sınırının proje alanı dışında kalan bazı taşınmazları da kapsaması.</li>
<li><b>Ekim–Kasım 2026:</b> Karar kamuoyuna yansıdı, tapulara şerh işlendi; bölge platformu sözcüsüne göre alanda 4.000’in üzerinde parsel, yaklaşık 2.300–2.400 yapılı parsel ve 500–600’ün üzerinde ruhsatlı yapı bulunuyor. Altıntaş Platformu, Büyükşehir ve Aksu belediyelerinden somut bir yol haritası istedi.</li>
<li><b>Aralık 2026:</b> Konu Ankara’ya taşındı; yeni parselasyon için takvim henüz açıklanmadı.</li>
</ul>
<p>Yani imar planı, yolların ve alan kullanımlarının çizildiği belge olarak yürürlükte. İptal edilen, bu planın arazide uygulanması için yapılan ve eski parselleri yeni imar parsellerine dönüştüren parselasyon işlemi. Platform ve yerel basın, iptalin yasal olarak verilmiş ruhsatları, tamamlanmış yapıları ve kazanılmış hakları kendiliğinden geçersiz kılmadığını; ancak belirsizlik uzarsa iskân, tapu ve yeni yatırımlarda kayıp yaşanabileceğini vurguluyor. Ayrıntılı haber için <a href="{{NEWS}}">bölge haberleri</a> sayfamıza bakın.</p>
<h2>Konum: havalimanı, deniz ve şehir</h2>
<p>Altıntaş, Antalya Havalimanı’nın hemen yanında, Lara plajları ile Kundu otel bölgesine yakın, EXPO alanına ve şehir merkezine kısa mesafededir. Örneğin yetkili satış ofisi olduğumuz Prime Lara projesinden Lara plajları yaklaşık 3 km, havalimanı yaklaşık 5 km uzaklıktadır. Belek de kısa bir sürüş mesafesindedir. COP31 için yapılan yol çalışmaları da havalimanı–EXPO–Altıntaş–Kundu hattını güçlendirdi. Bu konum; havalimanı ve turizm çalışanları, yabancı alıcılar ve gurbetçiler arasında Altıntaş’ı uzun süredir aranan bir bölge yapıyor.</p>
<h2>Bölgede proje geliştiren firmalar</h2>
<p>Altıntaş, Antalya’da en çok yeni konut projesinin üretildiği bölgedir. Takip ettiğimiz firmalar arasında Ekiciler İnşaat (Prime Lara), Ünlütürk İnşaat (Falez Manzara), Emlak Konut (Park Yaşam Antalya), Arso Group, Pınarlar Grup, MK Group, Teus Group, Özyön İnşaat, Simetri İnşaat, Metro İnşaat Mühendislik, Erta Yapı, Capital İnşaat ve Verado İnşaat bulunuyor. Tüm liste ve projeler için <a href="{{PROJ}}">projeler sayfamıza</a> bakın. İmar ve parselasyon sürecinin her proje üzerindeki etkisi farklı olduğundan, alım öncesi müteahhitten ruhsat, iskân ve tapu takvimini yazılı istiyoruz.</p>
<h2>Altıntaş’ta alım yaparken imar kontrol listesi</h2>
<ul class="ticks">
<li><b>İmar durumu belgesi:</b> Parselin alan kullanımı, emsali, kat yüksekliği ve çekme mesafeleri.</li>
<li><b>Tapu kaydı ve şerhler:</b> Parselasyon iptali şerhi, ipotek, haciz ve diğer kayıtlar; şerhin işleme etkisini işlem öncesi netleştirin.</li>
<li><b>Ruhsat ve iskân:</b> Yapı ruhsatı tarihi, iskânın alınıp alınmadığı; alınmadıysa takvim.</li>
<li><b>Kat irtifakı / kat mülkiyeti:</b> Bağımsız bölüm tapusu var mı?</li>
<li><b>Yabancı alıcılar:</b> Parselin askeri ve güvenlik bölgesi kontrolü ile ikamet iznine açıklık durumu.</li>
<li><b>Altyapı:</b> Doğalgaz, su, kanalizasyon ve elektrik aboneliklerinin durumu.</li>
</ul>
<p>Altıntaş’ta aracılık ettiğimiz her alım-satımda bu kontrolleri işlem öncesi alıcı ve satıcıyla birlikte yapıyoruz. Hukuki değerlendirme gereken durumlarda gayrimenkul hukukunda uzman bir avukata danışmanızı öneriyoruz.</p>
<p class="note">Bu sayfa bilgilendirme amaçlıdır, hukuki görüş veya resmi imar bilgisi değildir. Paftadaki bilgiler örnek okumalardır; güncel ve kesin bilgi için ilgili belediyeden imar durumu belgesi alınmalıdır. Gelişmeler oldukça güncelliyoruz.</p>`,
    faq: [
      ['Altıntaş imar planı iptal oldu mu?', 'Hayır. Çalkaya bölgesinin 1/5000 nazım ve 1/1000 uygulama imar planları yürürlükte; Danıştay 29 Nisan 2026’da planlar yönünden kararı onadı. 24 Eylül 2026’da iptal edilen, 2018 tarihli parselasyon işlemidir.'],
      ['Çalkaya neresi?', 'Çalkaya, Antalya Aksu’da bugün Altıntaş, Güzelyurt ile Karaçallı ve Mandırlar mahallelerinin bir bölümünü kapsayan bölgenin eski adıdır; 1990’larda burada imar uygulaması yapan mülga Çalkaya Belediyesi’nden gelir.'],
      ['Altıntaş imar planında emsal kaç?', 'İncelediğimiz örnek adalarda gelişme konut alanlarında E=0,70–0,75, yerleşik konut alanlarında E=0,75, ticaret-konut ve ticaret adalarında E=0,80 görülüyor. Kesin değer için parselin imar durumu belgesi alınmalıdır.'],
      ['Altıntaş’ta tapulara neden şerh konuldu?', '2018 parselasyon planı yargı kararıyla iptal edildiği için ilgili taşınmazların tapu kayıtlarına bu durumu gösteren şerhler işlendi. Şerh mülkiyeti kendiliğinden sona erdirmez, ancak satış, kredi, iskân ve ruhsat işlemlerinde ek inceleme ve gecikme doğurabilir.'],
      ['Altıntaş imar planında kent meydanı var mı?', 'Evet. Planın merkezinde yıldız biçimli “Antalya Büyükşehir Belediyesi Kent Meydanı” ve çevresinde ticaret adaları, batısında sosyal ve kültürel tesis alanları yer alıyor.'],
      ['Altıntaş’ta şu an ev almak güvenli mi?', 'Her taşınmaz farklıdır. Alım öncesi imar durumu, tapu şerhleri, ruhsat ve iskân durumu birlikte kontrol edilmeli; inşaatı süren projelerde müteahhitten iskân takvimi yazılı istenmelidir. ACC HOMES bu kontrolleri her işlemde yapar.'],
    ],
  },
  en: {
    title: 'Altıntaş Zoning Plan (Çalkaya) 2026: Map and Status | ACC HOMES',
    desc: 'The 1/1000 zoning plan of Altıntaş and the Çalkaya area in Aksu, Antalya: map, residential, commercial and green areas, floor-area ratios, roads, the parcellation annulment and title annotations.',
    h: 'Altıntaş zoning plan: the Çalkaya Urban Transformation and Development Area',
    lead: 'Everything to know before buying a flat, plot or shop in Altıntaş, on one page: the zoning plan sheet, what the colours mean, the city square and commercial axis, floor-area ratios and road widths, the 2026 parcellation annulment and what to check today.',
    html: `<div class="ibox"><b>In brief</b><ul class="ticks">
<li>Altıntaş lies within the roughly <b>1,500-hectare</b> “Çalkaya Urban Transformation and Development Project Area”, together with parts of Güzelyurt, Karaçallı and Mandırlar.</li>
<li>The area’s <b>1/5000 master plan and 1/1000 implementation zoning plan remain in force</b>; on 29 April 2026 the Council of State upheld the ruling on the plans.</li>
<li>What was annulled is the 2018 <b>parcellation (land readjustment)</b> (Antalya Regional Administrative Court, 24.09.2026). Annotations were added to title deeds and new permits, occupancy certificates and some title transactions have slowed.</li>
<li>The plan sets out a central <b>city square</b> ringed by commercial blocks, mixed commercial-residential areas to the west, new residential areas to the east, a green corridor along the stream, and sites for schools, health and social facilities.</li>
</ul></div>
${FIG('altintas-imar-plani-calkaya.webp', 'Altıntaş Çalkaya zoning plan map, Aksu Antalya, 1/1000 implementation plan', 'Çalkaya Urban Transformation and Development Area, Aksu, Antalya: 1/1000 additional and revised implementation zoning plan, key map (1/7500). Click for the large version.', 'altintas-imar-plani-calkaya-2400.webp')}
<h2>What is the Altıntaş zoning plan and what does it cover?</h2>
<p>The sheet’s official title is the <b>“Antalya Province, Aksu District, Çalkaya Area Urban Transformation and Development Project Area 1/1000 Additional and Revised Implementation Zoning Plan”</b>. It covers the whole of today’s Altıntaş residential area and parts of neighbouring Güzelyurt, Karaçallı and Mandırlar, with a small section inside Muratpaşa. Local press put the planning area at about 1,500 hectares.</p>
<p>The name “Çalkaya” comes from the former <b>Çalkaya Municipality</b>, which carried out zoning and parcellation here in the 1990s. The ownership problems those works created stayed on the agenda for decades; to resolve them, Antalya Metropolitan Municipality declared the area an urban transformation and development zone and prepared new plans. The regular blocks, wide roads and gated complexes you see today are the result.</p>
<h2>What do the colours on the plan mean?</h2>
<div class="tblw"><table class="lej"><thead><tr><th>Land use</th><th>Meaning and location</th></tr></thead><tbody>
${SW('#7b4a1e', 'Established residential', 'Residential areas with existing buildings, mainly in the north near the main road junction.')}
${SW('#f7ef1c', 'Development residential', 'Where most new residential projects are rising; large yellow blocks in the eastern and south-eastern half.')}
${SW('#e3b33e', 'Commercial-residential', 'Mixed areas with shops on lower floors and homes above; most of the western and south-western half.')}
${SW('#d8001c', 'Commercial', 'Commercial blocks around the city square and in the north, intended as the area’s future shopping and business centre.')}
${SW('#f07b12', 'Commercial-tourism', 'A group of blocks north-west of the city square for hotels and tourism-related commercial use.')}
${SW('#1e88e5', 'Education', 'Sites for nurseries, primary, middle and high schools and a college, spread across the plan.')}
${SW('#5ec8f0', 'Health, social and cultural', 'Health centres, family health centre, crèche, social and cultural facilities; municipal social and cultural sites west of the city square.')}
${SW('#2e9d3a', 'Parks and recreation', 'Neighbourhood parks, playgrounds, the green corridor along the stream and recreation areas.')}
${SW('#fbe1cf', 'Square', 'The star-shaped “Antalya Metropolitan Municipality City Square” at the centre of the plan.')}
${SW('#0b6b1e', 'Forest', 'Protected forest along the western edge, in the north-west and south-west.')}
${SW('#7cc4ea', 'Stream / canal', 'The stream along the eastern edge with green space on both banks.')}
</tbody></table></div>
<p>The legend also shows special-condition residential areas (Treasury/Municipality), ground-floor commercial-residential, municipal service areas, public institutions, fuel stations, a market area, places of worship, a cemetery, grade I and III archaeological sites, a registered cultural heritage protection area, flood-prone and precautionary areas, a geological precaution boundary, car parks, a pedestrian bridge, a public transport interchange, cycle lanes, transformers and a water source protection site.</p>
${FIG('altintas-imar-plani-lejant.webp', 'Altıntaş zoning plan legend: residential, commercial, education, health and green areas', 'From the plan legend: boundaries, residential areas, commercial areas, education, health, social facilities, open and green spaces.')}
<h2>The city square and commercial axis</h2>
<p>The plan’s most striking feature is the star-shaped <b>city square</b> at its centre, surrounded by large commercial blocks divided by radial roads, with municipal social and cultural sites to its west. Commercial and established residential blocks run north towards the main junction, and commercial-tourism blocks sit to the north-west. Altıntaş is planned not just as a dormitory suburb but as a town centre with its own market streets, public buildings and square.</p>
${FIG('altintas-imar-kent-meydani-ticaret-aksi.webp', 'Altıntaş zoning plan city square, commercial blocks, green corridor and residential areas', 'Commercial blocks around the city square (red), the green corridor along the stream and development residential areas (yellow). 20, 30 and 40-metre roads are marked.', 'altintas-imar-kent-meydani-ticaret-aksi.webp')}
<h2>Roads, floor-area ratios and building</h2>
<ul class="ticks">
<li><b>Road widths:</b> 10, 12, 15, 20, 30 and 40-metre roads are marked. 30 and 40-metre boulevards form the spine; side streets are mostly 10–15 metres.</li>
<li><b>Floor-area ratio (E):</b> In the sample blocks we read, development residential areas show <b>E=0.70–0.75</b>, established residential <b>E=0.75</b> and commercial-residential and commercial blocks <b>E=0.80</b>. Storey limits, setbacks and special conditions are in the plan notes and the plot’s zoning certificate.</li>
<li><b>Block layout:</b> residential blocks are divided into small plots, which is why compact gated complexes with pools are typical here.</li>
<li><b>Green space and facilities:</b> each neighbourhood unit has school, park and social facility sites, and a continuous green corridor runs along the stream.</li>
</ul>
${FIG('altintas-imar-konut-alanlari-emsal.webp', 'Altıntaş zoning plan residential blocks with floor-area ratios and road widths', 'Established residential (dark brown) and development residential (yellow) blocks with their E values and 10–20-metre roads.')}
<p class="note">Values on the sheet are for general information. For a plot’s exact building conditions, obtain a current <b>zoning status certificate</b> from Aksu Municipality or Antalya Metropolitan Municipality.</p>
<h2>Parcellation annulment: was the zoning plan cancelled?</h2>
<p><b>No.</b> The timeline:</p>
<ul class="ticks">
<li><b>27 December 2018:</b> the Metropolitan Municipality’s committee approved the Çalkaya parcellation plan (decision 1833).</li>
<li><b>29 April 2026:</b> the Council of State upheld the earlier ruling on the 1/5000 and 1/1000 zoning plans and overturned it on the parcellation.</li>
<li><b>24 September 2026:</b> the Antalya Regional Administrative Court annulled the parcellation plan (case 2026/2439, decision 2026/2004), because its boundary included some properties outside the project area.</li>
<li><b>October–November 2026:</b> annotations were added to title deeds. According to the local platform’s spokesman, the area has over 4,000 plots, about 2,300–2,400 with buildings and more than 500–600 licensed buildings.</li>
<li><b>December 2026:</b> the issue reached Ankara; no timetable for a new parcellation has been announced.</li>
</ul>
<p>The zoning plan, which sets roads and land uses, remains in force. What was annulled is the parcellation that turned old plots into new zoning plots on the ground. Local reports stress that the ruling does not automatically void lawful building permits, completed buildings or acquired rights, but prolonged uncertainty can affect occupancy certificates, title transactions and new investment. See our <a href="{{NEWS}}">area news</a> for details.</p>
<h2>Location: airport, sea and city</h2>
<p>Altıntaş sits right next to Antalya Airport, close to the Lara beaches and the Kundu hotel zone, and a short drive from the EXPO site and the city centre. From Prime Lara, where we are the authorised sales office, Lara beaches are about 3 km and the airport about 5 km away. Road works for COP31 strengthened the airport–EXPO–Altıntaş–Kundu corridor.</p>
<h2>Developers active in the area</h2>
<p>Altıntaş produces more new homes than any other part of Antalya. Developers we follow include Ekiciler İnşaat (Prime Lara), Ünlütürk İnşaat (Falez Manzara), Emlak Konut (Park Yaşam Antalya), Arso Group, Pınarlar Grup, MK Group, Teus Group, Özyön İnşaat, Simetri İnşaat, Metro İnşaat Mühendislik, Erta Yapı, Capital İnşaat and Verado İnşaat. See our <a href="{{PROJ}}">projects page</a> for the full list.</p>
<h2>Zoning checklist before you buy</h2>
<ul class="ticks">
<li><b>Zoning status certificate:</b> land use, floor-area ratio, height and setbacks.</li>
<li><b>Title record and annotations:</b> the parcellation annotation, mortgages and liens; clarify their effect before signing.</li>
<li><b>Building permit and occupancy certificate (iskân):</b> issued or not, and the timetable.</li>
<li><b>Condominium title:</b> is there an individual unit title?</li>
<li><b>Foreign buyers:</b> military/security zone clearance and whether the neighbourhood is open to residence permits.</li>
<li><b>Utilities:</b> gas, water, sewerage and electricity connections.</li>
</ul>
<p class="note">This page is for information only and is not legal advice or official zoning information. Readings from the sheet are examples; obtain a zoning status certificate from the municipality for current, definitive information.</p>`,
    faq: [
      ['Was the Altıntaş zoning plan cancelled?', 'No. The 1/5000 master plan and 1/1000 implementation zoning plan of the Çalkaya area remain in force; the Council of State upheld the ruling on the plans on 29 April 2026. What was annulled on 24 September 2026 is the 2018 parcellation.'],
      ['Where is Çalkaya?', 'Çalkaya is the former name of the area in Aksu, Antalya that today covers Altıntaş, Güzelyurt and parts of Karaçallı and Mandırlar, named after the former Çalkaya Municipality.'],
      ['What is the floor-area ratio in Altıntaş?', 'In the sample blocks we read, E=0.70–0.75 in development residential areas, E=0.75 in established residential and E=0.80 in commercial-residential and commercial blocks. Check the plot’s zoning certificate for the exact value.'],
      ['Why are there annotations on title deeds in Altıntaş?', 'Because the 2018 parcellation plan was annulled by the court. An annotation does not end ownership, but it can bring extra checks and delays for sales, mortgages, occupancy certificates and permits.'],
    ],
  },
  ru: {
    title: 'План застройки Алтынташа (Чалкая) 2026: карта, зоны, статус | ACC HOMES',
    desc: 'План застройки 1/1000 Алтынташа и района Чалкая (Аксу, Анталия): карта, жилые, торговые и зелёные зоны, коэффициенты, дороги, отмена парцелляции и отметки в тапу.',
    h: 'План застройки Алтынташа: зона городского развития Чалкая',
    lead: 'Всё, что нужно знать до покупки квартиры, участка или магазина в Алтынташе: план, значение цветов, центральная площадь и торговая ось, коэффициенты застройки и ширина дорог, отмена парцелляции 2026 года и что проверять сегодня.',
    html: `<div class="ibox"><b>Коротко</b><ul class="ticks">
<li>Алтынташ входит в «Зону городской трансформации и развития Чалкая» площадью около <b>1500 гектаров</b> вместе с частями Гюзельюрта, Карачаллы и Мандырлара.</li>
<li><b>Генеральный план 1/5000 и план застройки 1/1000 действуют</b>; 29 апреля 2026 года Государственный совет оставил решение по планам в силе.</li>
<li>Отменена <b>парцелляция 2018 года</b> (Региональный административный суд Анталии, 24.09.2026). В тапу внесены отметки, новые разрешения, искан и часть сделок замедлились.</li>
<li>План предусматривает центральную <b>городскую площадь</b> с торговыми кварталами, смешанные зоны на западе, новые жилые зоны на востоке, зелёный коридор вдоль ручья, участки под школы, медицину и социальные объекты.</li>
</ul></div>
${FIG('altintas-imar-plani-calkaya.webp', 'Карта плана застройки Алтынташа и района Чалкая, Аксу, Анталия', 'План застройки 1/1000 зоны городского развития Чалкая, Аксу, Анталия; обзорная схема 1/7500. Нажмите для большого размера.', 'altintas-imar-plani-calkaya-2400.webp')}
<h2>Что охватывает план?</h2>
<p>Официальное название листа — «План застройки 1/1000 (дополнение и ревизия) зоны городской трансформации и развития Чалкая, округ Аксу, Анталия». Он охватывает весь современный Алтынташ и части Гюзельюрта, Карачаллы и Мандырлара. Название «Чалкая» — от бывшего муниципалитета Чалкая, проводившего здесь межевание в 1990-х; возникшие тогда проблемы с собственностью десятилетиями решались, и для этого район объявили зоной городского развития с новыми планами.</p>
<h2>Что означают цвета</h2>
<div class="tblw"><table class="lej"><thead><tr><th>Назначение</th><th>Что и где</th></tr></thead><tbody>
${SW('#7b4a1e', 'Существующая жилая застройка', 'В основном на севере, у главной развязки.')}
${SW('#f7ef1c', 'Новая жилая зона', 'Здесь строится большинство новых проектов; восточная и юго-восточная часть.')}
${SW('#e3b33e', 'Торгово-жилая зона', 'Магазины внизу, жильё выше; большая часть западной половины.')}
${SW('#d8001c', 'Торговая зона', 'Кварталы вокруг городской площади и на севере.')}
${SW('#f07b12', 'Торгово-туристическая зона', 'К северо-западу от площади, под отели и туризм.')}
${SW('#1e88e5', 'Образование', 'Детские сады, школы, лицеи по всему плану.')}
${SW('#5ec8f0', 'Медицина, социальные и культурные объекты', 'Включая муниципальные объекты к западу от площади.')}
${SW('#2e9d3a', 'Парки и рекреация', 'Парки, детские площадки и зелёный коридор вдоль ручья.')}
${SW('#fbe1cf', 'Площадь', 'Звездообразная «Городская площадь» в центре плана.')}
${SW('#0b6b1e', 'Лес', 'Охраняемые леса на западной границе.')}
</tbody></table></div>
${FIG('altintas-imar-kent-meydani-ticaret-aksi.webp', 'Городская площадь, торговые кварталы и зелёный коридор на плане Алтынташа', 'Торговые кварталы вокруг площади (красный), зелёный коридор вдоль ручья и новые жилые зоны (жёлтый).', 'altintas-imar-kent-meydani-ticaret-aksi.webp')}
<h2>Дороги и коэффициенты</h2>
<ul class="ticks"><li>На плане отмечены дороги шириной 10, 12, 15, 20, 30 и 40 м; основу составляют бульвары 30 и 40 м.</li><li>В просмотренных кварталах коэффициент застройки (E): новые жилые зоны <b>0,70–0,75</b>, существующая застройка <b>0,75</b>, торговые и торгово-жилые <b>0,80</b>. Точные условия — в справке о градостроительном статусе участка.</li></ul>
<h2>Отменён ли план застройки?</h2>
<p><b>Нет.</b> 27.12.2018 муниципалитет утвердил парцелляцию; 29.04.2026 Государственный совет оставил в силе решение по планам и отменил по парцелляции; 24.09.2026 Региональный административный суд Анталии отменил парцелляцию (дело 2026/2439, решение 2026/2004), так как её граница включала участки вне зоны проекта. В тапу внесены отметки; по данным местной платформы, в районе более 4000 участков. Законно выданные разрешения и завершённые здания автоматически не теряют силу, но длительная неопределённость может затронуть искан и сделки. Подробнее — в <a href="{{NEWS}}">новостях района</a>.</p>
<h2>Расположение и застройщики</h2>
<p>Алтынташ — рядом с аэропортом Анталии, недалеко от пляжей Лары, отелей Кунду, EXPO и центра. От проекта Prime Lara до пляжей Лары около 3 км, до аэропорта около 5 км. Здесь строят Ekiciler İnşaat, Ünlütürk İnşaat, Emlak Konut, Arso Group, Pınarlar Grup, MK Group и другие; см. <a href="{{PROJ}}">страницу проектов</a>.</p>
<h2>Что проверить до покупки</h2>
<ul class="ticks"><li>Справка о градостроительном статусе участка.</li><li>Тапу и отметки, ипотека, аресты.</li><li>Разрешение на строительство и искан.</li><li>Для иностранцев: военные/охранные зоны и возможность ВНЖ.</li></ul>
<p class="note">Информация носит справочный характер и не является юридической консультацией или официальной градостроительной информацией.</p>`,
    faq: [
      ['Отменён ли план застройки Алтынташа?', 'Нет. Планы 1/5000 и 1/1000 действуют; 24 сентября 2026 года отменена только парцелляция 2018 года.'],
      ['Что такое Чалкая?', 'Прежнее название района в Аксу, включающего Алтынташ, Гюзельюрт и части Карачаллы и Мандырлара, — по бывшему муниципалитету Чалкая.'],
      ['Почему в тапу в Алтынташе отметки?', 'Из-за судебной отмены парцелляции 2018 года. Отметка не прекращает право собственности, но может замедлить сделки, ипотеку и искан.'],
    ],
  },
};
