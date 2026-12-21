// 21.12.2026: Mahalle bazlı kentsel dönüşüm rehberi (TR/EN/RU). Caner onayı 21.12.2026.
// Genel "Antalya kentsel dönüşüm" aramalarının sahibi posts5 (antalya-kentsel-donusum-rehberi-muratpasa-konyaalti); bu yazı mahalle aramalarını alır ve oraya bağlanır.
// Kaynaklar (21.12.2026): 7471 sayılı Kanun RG 09.11.2023; 6306 Uygulama Yönetmeliği değişikliği RG 04.02.2026 sayı 33158; itiraz 15 gün; kira yardımı 18 ay, Antalya 2. il grubu;
// Yarısı Bizden yalnız İstanbul; Dünya Bankası kredisi 7 il (Antalya yok); Muratpaşa yeni binalarda perde beton zorunluluğu. Kira yardımı tutarı yazılmadı (kaynaklar çelişkili).
const FIG = (f, alt, w, h, mw) => `<figure class="pressfig" style="max-width:${mw}px"><img src="/img/blog/${f}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy"><figcaption>${alt}</figcaption></figure>`;
const TEAM = (alt) => `<figure class="pressfig" style="max-width:860px"><img src="/img/ekip/ekip-acc-plaza-2026.webp" alt="${alt}" width="1080" height="680" loading="lazy"><figcaption>${alt}</figcaption></figure>`;
const B = (slug, txt) => `<a href="{{URL:blog}}${slug}/">${txt}</a>`;
const MAIN = 'antalya-kentsel-donusum-rehberi-muratpasa-konyaalti';
const KIRACI = 'kentsel-donusumde-kiracinin-haklari';

export const POSTS35 = [
  {
    slug: 'yesilbahce-sirinyali-fener-bahcelievler-kentsel-donusum', cat: 'donusum', date: '2026-12-21', icon: '🏗️',
    tr: {
      title: 'Yeşilbahçe, Şirinyalı, Fener, Bahçelievler ve Çevresinde Kentsel Dönüşüm: Malikler İçin 2026 Yol Haritası',
      seo: 'Yeşilbahçe, Şirinyalı, Fener Kentsel Dönüşüm 2026',
      desc: 'Yeşilbahçe, Şirinyalı, Fener, Bahçelievler, Varlık, Yıldız, Yüksekalan, Arapsuyu ve çevresinde kentsel dönüşüm: süreç, destekler, müteahhit seçimi.',
      html: `
<p>Muratpaşa’nın merkez ve Lara yakası mahallelerinde ve Konyaaltı Arapsuyu’nda aynı sorular her apartman toplantısında konuşuluyor: Binamız riskli mi? Kaç malikin onayı yeter? Müteahhit bize ne verir, dönüşüm sürecinde nerede oturacağız?</p>
<p>ACC Plaza Yeşilbahçe’de. Gençlik, Zerdalilik, Demircikara, Yeşilbahçe, Şirinyalı, Fener, Çağlayan, Bahçelievler, Yüksekalan, Varlık, Yıldız ve Arapsuyu her gün çalıştığımız mahalleler. Bu rehberi bu mahallelerde dönüşümü düşünen malikler için hazırladık. Mevzuatın ayrıntıları, kat karşılığı hesap örneği ve mühendislik kontrolleri için kapsamlı ${B(MAIN, 'Antalya Kentsel Dönüşüm Rehberimize')} bakabilirsiniz.</p>
<h2>Bu rehber hangi mahalleler için</h2>
<div class="tblw"><table><thead><tr><th>Mahalle</th><th>Dönüşümde öne çıkan konu</th></tr></thead><tbody>
<tr><td>Gençlik</td><td>Kaleiçi ve Işıklar’a yakın merkezi konum, yüksek arsa değeri, eski apartman stoku</td></tr>
<tr><td>Zerdalilik</td><td>Merkezi konum ve yoğun apartman dokusu; eski binaların yanında yeni projeler de yükseliyor</td></tr>
<tr><td>Demircikara</td><td>Yoğun apartman dokusu ve merkeze yakınlık</td></tr>
<tr><td>Yeşilbahçe</td><td>Merkeze en yakın Lara mahallesi; sahil yürüyüş hattı ve yerleşik aile nüfusu</td></tr>
<tr><td>Şirinyalı</td><td>Falez ve deniz manzarası; kiralık talebi yüksek, falez bandında zemin ve şev kontrolü önemli</td></tr>
<tr><td>Fener</td><td>Alışveriş ve sosyal yaşam merkezi; denize yakın kesimde falez bandı</td></tr>
<tr><td>Çağlayan</td><td>Özel okullar ve Düden Parkı; ailelerin tercih ettiği, denize yakın mahalle</td></tr>
<tr><td>Bahçelievler</td><td>Merkezde yoğun ve yaşı ilerlemiş apartman stoku; kat karşılığı dönüşüm sık</td></tr>
<tr><td>Varlık</td><td>Merkezi konum ve yoğun apartman dokusu</td></tr>
<tr><td>Yıldız</td><td>Merkezi konum ve yoğun apartman dokusu</td></tr>
<tr><td>Yüksekalan</td><td>Kamu tarafından kentsel dönüşüm alanı ilan edilen mahallelerden; alan bazlı uygulama gündemde</td></tr>
<tr><td>Arapsuyu (Konyaaltı)</td><td>Denize yakın, talebi güçlü; Konyaaltı ovasında sulu zemin ve yeraltı suyu kontrolü önemli</td></tr>
</tbody></table></div>
<p>Bir mahallenin bu listede olması her binanın riskli olduğu anlamına gelmez. Karar binaya özel riskli yapı tespitiyle verilir. Bölgeyi tanımak için <a href="{{URL:areas}}muratpasa/">Muratpaşa</a>, <a href="{{URL:areas}}fener/">Fener</a>, <a href="{{URL:areas}}sirinyali/">Şirinyalı</a> ve <a href="{{URL:areas}}konyaalti/">Konyaaltı</a> sayfalarımıza bakabilirsiniz.</p>
<h2>Binanız için 7 adımlık yol haritası</h2>
${FIG('kentsel-donusum-7-adim', 'Kentsel dönüşüm süreci 7 adımda: riskli yapı tespitinden iskân ve yeni tapuya', 720, 900, 420)}
<ol>
<li><b>Riskli yapı tespiti.</b> Bakanlıkça lisanslandırılmış bir kuruluşa başvurulur. Tespit için malikler arasında çoğunluk aranmaz; tek bir malik başvurabilir. Başvuruda dilekçe, güncel tapu bilgisi ve kimlik istenir. Kuruluş binadan beton numunesi (karot) alır, donatıyı tarar ve raporu idareye bildirir; rapor onaylanınca tapuya şerh düşülür.</li>
<li><b>15 gün itiraz süresi.</b> Tespitin tebliğinden itibaren 15 gün içinde Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü’ne (yetki devri varsa belediyeye) itiraz edilebilir. Süre hak düşürücüdür; kaçırılırsa rapor kesinleşir.</li>
<li><b>Malikler kararı: salt çoğunluk.</b> 9 Kasım 2023’te yürürlüğe giren 7471 sayılı Kanun’la eski “üçte iki” şartı kaldırıldı. Karar artık hisseleri oranında paydaşların salt çoğunluğuyla alınıyor. 4 Şubat 2026’da değişen uygulama yönetmeliğiyle karar bir toplantıda alınıyor; tüm malikler toplantıya çağrılıyor ve karara katılmayanlara usulüne uygun tebligat yapılıyor.</li>
<li><b>Model seçimi.</b> Kat karşılığı (müteahhit inşaatı yapar, daireler paylaşılır) ya da inşaatı maliklerin kendilerinin yaptırması. Merkez mahallelerde mevcut bina imar hakkını büyük ölçüde kullanmışsa kat karşılığında malikler eskisinden küçük daireyle dönebilir. Bu yüzden önce belediyeden güncel imar durumu alınmalı.</li>
<li><b>Tahliye ve yıkım.</b> İdare, riskli yapının yıktırılması için maliklere 90 günü geçmemek üzere süre verir.</li>
<li><b>Proje, ruhsat ve inşaat.</b> Zemin etüdü, mimari ve statik proje, yapı ruhsatı ve yapı denetim gözetiminde inşaat. Muratpaşa’da belediye meclisi kararıyla yeni binalarda perde beton zorunlu.</li>
<li><b>İskân ve yeni tapular.</b> Kat mülkiyetine geçiş, bağımsız bölümlerin maliklere ve müteahhide dağıtılması.</li>
</ol>
<h2>Antalya’daki malik hangi desteklerden yararlanabilir</h2>
<ul class="ticks">
<li><b>Kira yardımı:</b> Riskli yapıdaki konut veya iş yeri malikine 18 aya kadar aylık ödeme. Kiracıya, malik için belirlenen aylık tutarın iki katı tek seferde ödenir. Tutarı Bakanlık il gruplarına göre belirliyor; Antalya, Ankara, İzmir ve Bursa ile aynı grupta. Güncel tutarı başvuru sırasında İl Müdürlüğü’nden teyit edin.</li>
<li><b>Faiz desteği:</b> Bakanlıkla protokolü olan bankalardan kullanılan dönüşüm kredilerinde faizin bir kısmı devlet tarafından karşılanır.</li>
<li><b>Harç ve vergi avantajları:</b> 6306 sayılı Kanun kapsamındaki işlemlerde tapu harcı, noter ücretleri, damga vergisi ve bazı belediye harçlarında muafiyet var.</li>
<li><b>Bilmeniz gereken:</b> “Yarısı Bizden” hibe ve kredi kampanyası yalnızca İstanbul’da geçerli. Dünya Bankası kaynaklı düşük faizli dönüşüm kredisi de şu an İstanbul, İzmir, Manisa, Kahramanmaraş, Kocaeli, Sakarya ve Tekirdağ’da uygulanıyor; Antalya kapsamda değil.</li>
</ul>
<p>Kiracıysanız haklarınız için ${B(KIRACI, 'Kentsel Dönüşümde Kiracının Hakları')} yazımıza bakın.</p>
<h2>Falez bandı ve zemin: Şirinyalı, Fener ve Arapsuyu’na özel not</h2>
<p>Şirinyalı ve Fener’in sahil şeridindeki binalar falez bandında. Bu binalarda zemin etüdünün yanında kenar mesafesi ve şev stabilitesi de ayrıca değerlendirilmeli. Antalya kent merkezinin büyük bölümü traverten üzerinde; zemin etüdünde sondaj sayısı ve derinliği yeterli olmalı, boşluk şüphesinde ek ölçümler istenmeli. Arapsuyu’nda ise alüvyon zemin ve yeraltı suyu seviyesi bodrum kat ve temel tasarımını doğrudan etkiler. Ayrıntılar ana rehberimizin mühendislik bölümünde.</p>
<h2>Müteahhitle imzadan önce 6 soru</h2>
<ol>
<li>Bana kaç metrekare <b>net</b> daire düşüyor; kat, cephe ve manzara dağılımı kurayla mı belirleniyor?</li>
<li>Teslim süresi ne, gecikmede günlük ya da aylık ceza ne kadar?</li>
<li>İnşaat süresince kira yardımına ek olarak müteahhit kira desteği veriyor mu?</li>
<li>Banka teminat mektubu ya da tamamlama garantisi var mı?</li>
<li>Malzeme ve teknik şartname (asansör, yalıtım, ısıtma-soğutma, otopark) sözleşmeye eklendi mi?</li>
<li>Firmanın tamamlanmış ve iskânı alınmış projeleri hangileri; eski müşterileriyle konuşabilir miyim?</li>
</ol>
<h2>Doğru müteahhit, güvenilir firma, doğru anlaşma</h2>
<p>Dönüşümün sonucunu büyük ölçüde müteahhit seçimi belirler. Maliklerle birlikte şunları yapıyoruz:</p>
<ul class="ticks">
<li><b>Doğru müteahhidi buluruz:</b> Yetki belgesi ve grubu, tamamlanmış ve iskânı alınmış projeleri, mali gücü kontrol edilen firmalarla görüşürüz.</li>
<li><b>Teklifleri karşılaştırırız:</b> Net metrekare, kat ve cephe dağılımı, teslim süresi, gecikme cezası ve teminat aynı tabloda yan yana.</li>
<li><b>En doğru ve kârlı anlaşma:</b> Pazarlığı bölgenin gerçek satış ve kira verisiyle yürütürüz; teklifin arkasındaki satış değeri varsayımlarının gerçekçi olup olmadığını kontrol ederiz.</li>
</ul>
<h2>Uzman ekip</h2>
${FIG('kentsel-donusum-uzman-ekip', 'ACC HOMES kentsel dönüşüm ekibi: inşaat, makine ve jeoloji mühendisi, mimar, iç mimar, hukuk desteği', 720, 900, 420)}
<p>Emlak profesyonellerimizin yanında ofisimizde inşaat mühendisi, makine mühendisi, jeoloji mühendisi, mimar ve iç mimarla çalışıyoruz; hukuk desteğimiz de var. Statik ve proje takibi, asansör ve tesisat şartnamesi, zemin etüdü, imar hakkı ve daire planları, yeni dairenizin iç mimarisi ve sözleşme süreçleri aynı çatı altında değerlendirilir.</p>
<h2>Dönüşüm sürecinde ACC HOMES ne yapar</h2>
<ul class="ticks">
<li><b>Bugünkü değer:</b> Dairenizin ve arsa payınızın bugünkü piyasa değerini bölge verisiyle çıkarırız. Pazarlık masasına bu rakamla oturursunuz.</li>
<li><b>Teklifleri piyasa verisiyle değerlendirme:</b> Müteahhit tekliflerindeki metrekare, kat dağılımı ve satış değeri varsayımlarını bölgedeki gerçek satış ve kira verileriyle karşılaştırırız.</li>
<li><b>Dönüşüm süresince ev:</b> İnşaat boyunca oturacağınız kiralık evi bölgede buluruz.</li>
<li><b>Yeni daireniz:</b> Teslimde yeni dairenizi satmak ya da kiraya vermek isterseniz yurt içi ve 12 dilde yurt dışı alıcı ve kiracı ağımızla baştan sona süreci yönetiriz.</li>
</ul>
${TEAM('ACC HOMES ekibi, ACC Plaza Yeşilbahçe önünde')}
<h2>Binanız için ilk adım</h2>
<p>Gençlik, Zerdalilik, Demircikara, Yeşilbahçe, Şirinyalı, Fener, Çağlayan, Bahçelievler, Yüksekalan, Varlık, Yıldız ya da Arapsuyu’nda binanız dönüşüm gündemindeyse, dairenizin bugünkü değerini ve müteahhit tekliflerini birlikte değerlendirelim. ACC Plaza’ya bekleriz ya da WhatsApp’tan yazın.</p>
<p class="srcs"><b>Kaynaklar:</b> 6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun; 7471 sayılı Kanun (Resmî Gazete 09.11.2023); 6306 sayılı Kanun Uygulama Yönetmeliği değişikliği (Resmî Gazete 04.02.2026, sayı 33158). Bu yazı genel bilgilendirme amaçlıdır; hukuki süreçlerde avukatınıza danışın.</p>`,
      faq: [
        ['Binamın riskli olup olmadığını nasıl öğrenirim?', 'Bakanlıkça lisanslandırılmış bir kuruluşa riskli yapı tespiti başvurusu yapılır. Başvuru için tek bir malik yeterli.'],
        ['Dönüşüm kararı için kaç malikin onayı gerekiyor?', 'Hisseleri oranında paydaşların salt çoğunluğu. Eski “üçte iki” kuralı 2023’te kaldırıldı.'],
        ['Riskli yapı raporuna itiraz edebilir miyim?', 'Evet. Tebliğden itibaren 15 gün içinde İl Müdürlüğü’ne ya da yetki devri varsa belediyeye dilekçeyle itiraz edilir.'],
        ['Antalya’da Yarısı Bizden’den yararlanabilir miyim?', 'Hayır. Yarısı Bizden yalnızca İstanbul’da geçerli. Antalya’da kira yardımı, faiz desteği ve harç muafiyetlerinden yararlanılabilir.'],
        ['Dönüşümde daire büyüklüğüm küçülür mü?', 'Binanın imar hakkına, mevcut daire büyüklüklerine ve seçilen modele bağlı. Merkez mahallelerde kat karşılığında küçülme sık görülüyor; ana rehberimizde örnek hesap var.'],
      ],
    },
    en: {
      title: 'Urban Renewal in Yeşilbahçe, Şirinyalı, Fener, Bahçelievler and Nearby: A 2026 Roadmap for Owners',
      seo: 'Urban Renewal in Lara and Central Antalya 2026',
      desc: 'Urban renewal (kentsel dönüşüm) in Yeşilbahçe, Şirinyalı, Fener, Bahçelievler, Varlık, Yıldız, Yüksekalan and Arapsuyu: process, support, contractors.',
      html: `
<p>In central Muratpaşa, along the Lara side and in Arapsuyu, Konyaaltı, the same questions come up at every building meeting: Is our building at risk? How many owners must agree? What will the contractor give us, and where will we live during construction?</p>
<p>Our office, ACC Plaza, is in Yeşilbahçe. Gençlik, Zerdalilik, Demircikara, Yeşilbahçe, Şirinyalı, Fener, Çağlayan, Bahçelievler, Yüksekalan, Varlık, Yıldız and Arapsuyu are the neighbourhoods we work in every day. This guide is for owners there who are considering urban renewal (kentsel dönüşüm). For the legal detail, a floor-for-land calculation and engineering checks, see our full ${B(MAIN, 'Antalya urban renewal guide')}.</p>
<h2>Which neighbourhoods this guide covers</h2>
<div class="tblw"><table><thead><tr><th>Neighbourhood</th><th>What matters most</th></tr></thead><tbody>
<tr><td>Gençlik</td><td>Central location near Kaleiçi and Işıklar, high land value, older apartment stock</td></tr>
<tr><td>Zerdalilik</td><td>Central, dense apartment fabric; new projects rising next to older buildings</td></tr>
<tr><td>Demircikara</td><td>Dense apartment fabric close to the centre</td></tr>
<tr><td>Yeşilbahçe</td><td>The Lara neighbourhood closest to the centre; seafront promenade, settled family population</td></tr>
<tr><td>Şirinyalı</td><td>Cliffs and sea views; strong rental demand, ground and slope checks matter on the cliff line</td></tr>
<tr><td>Fener</td><td>Shopping and social hub; cliff line near the sea</td></tr>
<tr><td>Çağlayan</td><td>Private schools and Düden Park; a family neighbourhood close to the sea</td></tr>
<tr><td>Bahçelievler</td><td>Dense, ageing apartment stock in the centre; floor-for-land renewal is common</td></tr>
<tr><td>Varlık</td><td>Central, dense apartment fabric</td></tr>
<tr><td>Yıldız</td><td>Central, dense apartment fabric</td></tr>
<tr><td>Yüksekalan</td><td>Declared an urban renewal area by the authorities; area-based renewal is on the agenda</td></tr>
<tr><td>Arapsuyu (Konyaaltı)</td><td>Close to the sea, strong demand; groundwater and alluvial soil need checking</td></tr>
</tbody></table></div>
<p>A neighbourhood being on this list does not mean every building is at risk. The decision is made by a building-specific risk assessment.</p>
<h2>A 7-step roadmap for your building</h2>
<ol>
<li><b>Risk assessment.</b> An application is made to a ministry-licensed firm. No majority is needed: a single owner can apply. The firm takes concrete cores, scans the reinforcement and reports to the authority; once approved, a note is added to the title deed.</li>
<li><b>15-day objection window.</b> Owners can object within 15 days of notification to the provincial directorate of the Ministry of Environment, Urbanisation and Climate Change (or the municipality where authority has been delegated). If the deadline is missed, the report becomes final.</li>
<li><b>Owners’ decision: simple majority.</b> Law No. 7471, in force since 9 November 2023, removed the old two-thirds rule. Decisions are now taken by a simple majority of owners in proportion to their shares. Since the regulation amendment of 4 February 2026, the decision is taken at a meeting to which all owners are invited, and owners who do not join are formally notified.</li>
<li><b>Choosing a model.</b> Floor-for-land (the contractor builds and the flats are shared) or owners funding the construction themselves. Where an existing building already uses most of its zoning rights, owners may get smaller flats under floor-for-land, so the first step is an up-to-date zoning certificate from the municipality.</li>
<li><b>Vacating and demolition.</b> The authority gives owners up to 90 days to demolish a risky building.</li>
<li><b>Design, permit and construction.</b> Soil survey, architectural and structural design, building permit and construction under building inspection. In Muratpaşa, a municipal council decision makes shear walls mandatory in new buildings.</li>
<li><b>Occupancy permit and new title deeds.</b> Transfer to condominium ownership and allocation of units to owners and the contractor.</li>
</ol>
<h2>What support is available to owners in Antalya</h2>
<ul class="ticks">
<li><b>Rent assistance:</b> Monthly payments to owners of homes or shops in a risky building for up to 18 months. Tenants receive a one-off payment equal to twice the owner’s monthly amount. Amounts are set by province group; Antalya is in the same group as Ankara, İzmir and Bursa. Confirm the current amount with the provincial directorate when you apply.</li>
<li><b>Interest support:</b> The state covers part of the interest on renewal loans from banks that have a protocol with the Ministry.</li>
<li><b>Fee and tax exemptions:</b> Transactions under Law No. 6306 are exempt from title deed fees, notary fees, stamp duty and some municipal fees.</li>
<li><b>Worth knowing:</b> The “Yarısı Bizden” grant-and-loan campaign applies only in Istanbul. The World Bank–funded low-interest renewal loan currently covers Istanbul, İzmir, Manisa, Kahramanmaraş, Kocaeli, Sakarya and Tekirdağ; Antalya is not included.</li>
</ul>
<h2>6 questions to ask a contractor before you sign</h2>
<ol>
<li>How many square metres <b>net</b> will I receive, and are floor, facade and view allocated by lot?</li>
<li>What is the delivery date, and what is the daily or monthly penalty for delay?</li>
<li>Will the contractor pay rent support during construction on top of state rent assistance?</li>
<li>Is there a bank guarantee or completion guarantee?</li>
<li>Are the technical specifications (lift, insulation, heating and cooling, parking) attached to the contract?</li>
<li>Which completed projects with occupancy permits can I see, and can I talk to past clients?</li>
</ol>
<h2>The right contractor and the right deal</h2>
<ul class="ticks">
<li><b>We find the right contractor:</b> we meet firms whose licence class, completed projects and financial strength have been checked.</li>
<li><b>We compare offers side by side:</b> net area, floor and facade allocation, delivery time, delay penalties and guarantees.</li>
<li><b>We negotiate with real data:</b> actual sales and rent figures in the neighbourhood, and a check that the contractor’s sales assumptions are realistic.</li>
</ul>
<h2>A qualified team</h2>
${FIG('kentsel-donusum-uzman-ekip', 'ACC HOMES urban renewal team: civil, mechanical and geological engineers, architect, interior architect, legal support', 720, 900, 420)}
<p>Alongside our real estate professionals, our office works with a civil engineer, a mechanical engineer, a geological engineer, an architect and an interior architect, with legal support. Structural and design follow-up, lift and services specifications, soil surveys, zoning rights and floor plans, interior design and contracts are handled under one roof.</p>
<h2>How ACC HOMES helps</h2>
<ul class="ticks">
<li><b>Today’s value:</b> the market value of your flat and land share, based on neighbourhood data.</li>
<li><b>Offer review:</b> contractors’ assumptions checked against real sales and rent figures.</li>
<li><b>A home during construction:</b> we find a rental in the area.</li>
<li><b>Your new flat:</b> sale or letting on completion, through our buyer and tenant network in Türkiye and abroad in 12 languages.</li>
</ul>
${TEAM('The ACC HOMES team in front of ACC Plaza, Yeşilbahçe')}
<p>If your building is heading for renewal, let us look at your flat’s value and the contractors’ offers together. Visit us at ACC Plaza or message us on WhatsApp.</p>
<p class="srcs"><b>Sources:</b> Law No. 6306 on the Transformation of Areas under Disaster Risk; Law No. 7471 (Official Gazette, 9 November 2023); amendment to the Law No. 6306 implementing regulation (Official Gazette, 4 February 2026, No. 33158). General information only, not legal advice.</p>`,
      faq: [
        ['How do I find out whether my building is at risk?', 'Apply to a ministry-licensed firm for a risk assessment. A single owner can apply.'],
        ['How many owners must agree to renewal?', 'A simple majority of owners in proportion to their shares. The old two-thirds rule was removed in 2023.'],
        ['Can I object to a risk report?', 'Yes, within 15 days of notification, by petition to the provincial directorate or the delegated municipality.'],
        ['Does the Yarısı Bizden campaign apply in Antalya?', 'No, it applies only in Istanbul. In Antalya owners can use rent assistance, interest support and fee exemptions.'],
      ],
    },
    ru: {
      title: 'Реновация (кентсель дёнюшюм) в Ешильбахче, Ширинъялы, Фенере, Бахчелиэвлере и рядом: план для собственников на 2026 год',
      seo: 'Реновация в Ларе и центре Анталии 2026',
      desc: 'Реновация в Ешильбахче, Ширинъялы, Фенере, Бахчелиэвлере, Варлыке, Йылдызе, Юксекалане и Арапсую: этапы, господдержка, выбор застройщика.',
      html: `
<p>В центральных районах Муратпаши, на стороне Лары и в Арапсую (Коньяалты) на каждом собрании жильцов звучат одни и те же вопросы: аварийный ли наш дом? Сколько собственников должно согласиться? Что даст застройщик и где жить во время стройки?</p>
<p>Наш офис ACC Plaza находится в Ешильбахче. Генчлик, Зердалилик, Демирджикара, Ешильбахче, Ширинъялы, Фенер, Чаглаян, Бахчелиэвлер, Юксекалан, Варлык, Йылдыз и Арапсую — районы, где мы работаем каждый день. Подробности законодательства и инженерные проверки — в нашем ${B(MAIN, 'полном руководстве по реновации в Анталии')}.</p>
<h2>7 шагов для вашего дома</h2>
<ol>
<li><b>Оценка аварийности.</b> Заявку подают в лицензированную министерством организацию; достаточно одного собственника. Берутся пробы бетона, проверяется арматура; после утверждения в тапу вносится отметка.</li>
<li><b>15 дней на возражение.</b> В течение 15 дней после уведомления можно подать возражение в региональное управление министерства (или в муниципалитет при делегировании полномочий).</li>
<li><b>Решение собственников — простым большинством.</b> Закон № 7471 (с 9 ноября 2023 года) отменил правило двух третей: решение принимается простым большинством пропорционально долям. С 4 февраля 2026 года решение принимается на собрании, а не согласившимся направляется официальное уведомление.</li>
<li><b>Выбор модели.</b> Обмен «квартира за участок» с застройщиком или строительство за счёт собственников. Сначала нужно получить актуальную справку о градостроительных параметрах.</li>
<li><b>Выселение и снос.</b> Власти дают собственникам до 90 дней на снос.</li>
<li><b>Проект, разрешение и стройка.</b> Изыскания грунта, проект, разрешение и строительство под техническим надзором. В Муратпаше в новых зданиях обязательны железобетонные стены жёсткости.</li>
<li><b>Ввод в эксплуатацию и новые тапу.</b></li>
</ol>
<h2>Какая поддержка есть в Анталии</h2>
<ul class="ticks">
<li><b>Помощь с арендой:</b> собственнику — ежемесячно до 18 месяцев, арендатору — единовременно двойная месячная сумма. Анталия входит в одну группу с Анкарой, Измиром и Бурсой; актуальную сумму уточняйте в региональном управлении.</li>
<li><b>Субсидия процентной ставки</b> по кредитам банков, работающих по протоколу с министерством.</li>
<li><b>Освобождение от пошлин:</b> госпошлина за тапу, нотариальные сборы, гербовый сбор и часть муниципальных сборов.</li>
<li><b>Важно:</b> кампания «Yarısı Bizden» действует только в Стамбуле, а льготный кредит Всемирного банка — в семи провинциях; Анталия в них не входит.</li>
</ul>
<h2>Правильный застройщик и выгодная сделка</h2>
<p>Мы находим застройщика с проверенной лицензией, завершёнными объектами и финансовой устойчивостью, сравниваем предложения (чистая площадь, этаж и сторона, сроки, штрафы, гарантии) и ведём переговоры на основе реальных цен продаж и аренды в районе.</p>
${FIG('kentsel-donusum-uzman-ekip', 'Команда ACC HOMES по реновации: инженеры-строители, механики, геологи, архитектор, дизайнер интерьеров, юридическая поддержка', 720, 900, 420)}
<p>Вместе с нашими специалистами по недвижимости в офисе работают инженер-строитель, инженер-механик, инженер-геолог, архитектор и дизайнер интерьеров; есть юридическая поддержка.</p>
${TEAM('Команда ACC HOMES у офиса ACC Plaza, Ешильбахче')}
<p>Если ваш дом идёт под реновацию, давайте вместе оценим стоимость квартиры и предложения застройщиков. Приходите в ACC Plaza или напишите нам в WhatsApp.</p>
<p class="srcs"><b>Источники:</b> Закон № 6306; Закон № 7471 (Официальная газета, 09.11.2023); изменения регламента от 04.02.2026 (№ 33158). Материал носит информационный характер и не является юридической консультацией.</p>`,
      faq: [
        ['Как узнать, аварийный ли мой дом?', 'Подать заявку на оценку в лицензированную организацию; достаточно одного собственника.'],
        ['Сколько собственников должно согласиться?', 'Простое большинство пропорционально долям; правило двух третей отменено в 2023 году.'],
        ['Действует ли «Yarısı Bizden» в Анталии?', 'Нет, только в Стамбуле. В Анталии доступны помощь с арендой, субсидия ставки и освобождение от пошлин.'],
      ],
    },
  },
];
