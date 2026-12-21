// Blog 19 (01.12.2026): Döşemealtı AVM (MEF, ÇED) ve HMG otel-spor kompleksi (ayrı projeler, Caner teyidi) + Antalle Concept Houses (TR/EN/RU).
// Kaynak: claude/blog-10-dosemealti-avm.md. Caner onayı 01.12.2026. Fiyat, vatandaşlık ve değer artışı iddiası yok.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const ANT = (t) => `<a href="{{URL:projects}}antalle-concept-houses/">${t}</a>`;
const NOX = (t) => `<a href="{{URL:projects}}nox-apt-dosemealti/">${t}</a>`;
const AREA = (t) => `<a href="{{URL:areas}}dosemealti/">${t}</a>`;
const SRC = `<ol class="nsources">
<li><a href="https://www.antalyakorfez.com/dosemealtinda-70-bin-metrekarelik-dev-avm-projesi" target="_blank" rel="noopener nofollow">Antalya Körfez Gazetesi, Döşemealtı’nda 70 bin metrekarelik dev AVM projesi (25.11.2026)</a></li>
<li><a href="https://www.haberantalya.com/dosemealtinda-28-milyar-liralik-avm-tartismasi-ekonomiye-katki-mi-yeni-bir-yuk-mu/534098" target="_blank" rel="noopener nofollow">Haber Antalya, Döşemealtı’nda 2,8 milyar liralık AVM tartışması (24.11.2026)</a></li>
<li><a href="https://www.emlaknews.com.tr/haberler/antalya-dosemealtina-285-milyar-tllik-avm-yatirimi-yapiliyor/" target="_blank" rel="noopener nofollow">EmlakNews, Döşemealtı’na 2,85 milyar TL’lik AVM yatırımı (25.11.2026)</a></li>
<li><a href="https://www.instagram.com/p/DgF5UasKZJF/" target="_blank" rel="noopener nofollow">Varsak Haber Medya, HMG’den Döşemealtı’na otel, AVM ve spor tesisleri (23.11.2026)</a></li>
<li><a href="https://www.instagram.com/p/DgNEMMiIVKX/" target="_blank" rel="noopener nofollow">Döşemealtı Hakkında, HMG projesi (26.11.2026)</a></li>
<li><a href="https://hmginsaat.com/" target="_blank" rel="noopener nofollow">HMG Şirketler Topluluğu</a></li>
<li><a href="https://www.haberturk.com/antalya-da-altinkale-farkli-seviyeli-kavsagi-acildi-3876394-ekonomi" target="_blank" rel="noopener nofollow">Habertürk, Altınkale Farklı Seviyeli Kavşağı açıldı (10.04.2026)</a></li>
<li><a href="https://www.emlakjet.com/emlak-piyasasi/demografi/antalya-dosemealti" target="_blank" rel="noopener nofollow">TÜİK ADNKS 2024, Döşemealtı nüfusu (Emlakjet demografi)</a></li>
</ol>`;

export const POSTS19 = [
  {
    slug: 'dosemealti-avm-ve-otel-projeleri', cat: 'bolge', date: '2026-12-01', icon: '🏗️',
    tr: {
      title: 'Döşemealtı’na AVM ve Beş Yıldızlı Otel Geliyor: Altınkale’de Neler Planlanıyor',
      seo: 'Döşemealtı AVM ve Otel Projeleri 2026: Altınkale’de Neler Yapılıyor',
      desc: 'Döşemealtı Altınkale’de 90 mağazalı AVM için ÇED süreci başladı; HMG’nin 580 odalı otel ve spor kompleksi yükseliyor. Projeler ve ev alacaklar için anlamı.',
      html: `
<p>Döşemealtı’nın en çok sorulan eksiği uzun süredir aynı: büyük bir alışveriş merkezi. İlçede yaşayanlar bugün kapsamlı alışveriş, sinema ve restoran için Kepez’deki Erasta’ya ya da şehir merkezine iniyor. Kasım 2026’da ilçe için iki ayrı büyük yatırım gündeme geldi: Altınkale’de bir AVM ve HMG Şirketler Topluluğu’nun otel, spor ve etkinlik kompleksi.</p>
<p>Bu yazıda iki projenin bilinen ayrıntılarını, hangi aşamada olduklarını ve Döşemealtı’nda ev alacaklar için ne anlama geldiğini özetliyoruz.</p>
<h2>Kısaca</h2>
<ul class="ticks">
<li><b>AVM:</b> MEF Taşımacılık Kiralama Ticaret A.Ş., Altınkale Mahallesi İncirli Harım mevkii. 90 mağaza, yaklaşık 70 bin m² inşaat alanı, 2 milyar 855 milyon TL yatırım. ÇED süreci 18 Kasım 2026’da başladı; henüz onay yok.</li>
<li><b>Otel ve spor kompleksi:</b> HMG Şirketler Topluluğu. Beş yıldızlı otel konsepti, spor sahaları, 2.500 kişilik konferans salonu ve düğün salonları. Yerel haberlere göre yapımı sürüyor.</li>
<li><b>İki proje birbirinden ayrı.</b> Takvimleri, yatırımcıları ve içerikleri farklı.</li>
</ul>
<h2>1. Altınkale’de 90 mağazalı AVM</h2>
<p>Proje Tanıtım Dosyası 18 Kasım 2026’da Çevre, Şehircilik ve İklim Değişikliği Bakanlığı sistemine sunuldu. Dosyaya göre:</p>
<ul class="ticks">
<li><b>Konum:</b> Altınkale Mahallesi, İncirli Harım mevkii. Antalya merkezine yaklaşık 21 km, Döşemealtı ilçe merkezine 4,5 km.</li>
<li><b>Büyüklük:</b> 25.167 m² arsa; yaklaşık 70 bin m² inşaat alanının 63.880 m²’si kapalı AVM, 6.120 m²’si açık otopark ve peyzaj.</li>
<li><b>Kat yapısı:</b> İki bodrum, zemin, iki normal kat ve çatı katı.</li>
<li><b>İçerik:</b> 90 mağaza, 5 kafe ve restoran, 12 fast food işletmesi, 1 oyun salonu.</li>
<li><b>Otopark:</b> 513 kapalı, 217 açık, toplam 730 araç.</li>
<li><b>Hedefler:</b> İşletmede 1.500 kişi istihdam, tam kapasitede günde ortalama 10 bin ziyaretçi.</li>
<li><b>İmar:</b> Uygulama imar planında ticaret alanı, çevre düzeni planında kentsel gelişme alanı.</li>
</ul>
<p><b>Hangi aşamada?</b> ÇED sürecinin başlaması, projenin onaylandığı ya da inşaatın başlayacağı anlamına gelmiyor. Bakanlık dosyayı inceleyip karar verecek; onay çıkarsa ruhsat ve inşaat süreci başlar. Markalar, inşaat başlangıcı ve açılış tarihi henüz açıklanmadı. Yerel basında trafik, çevredeki esnafa etkisi ve altyapı da tartışılıyor.</p>
<h2>2. HMG’nin otel, spor ve etkinlik kompleksi</h2>
<p>Kasım’ın son haftasında yerel haber hesapları, AVM’den ayrı ikinci büyük bir yatırımı duyurdu. Paylaşımlara göre HMG Şirketler Topluluğu Döşemealtı’nda turizm, spor, alışveriş ve sosyal yaşamı bir araya getiren bir proje yürütüyor:</p>
<ul class="ticks">
<li>Beş yıldızlı otel konsepti; 580 oda ve 800 yatak kapasiteli olarak duyuruldu</li>
<li>Alışveriş alanı</li>
<li>İki futbol sahası, iki tenis kortu, iki basketbol sahası; takım kampları ve spor etkinlikleri için</li>
<li>2.500 kişilik konferans salonu ve üç düğün salonu</li>
</ul>
<p>HMG, 1998’den bu yana inşaat, kentsel dönüşüm, filo kiralama, turizm ve enerji alanlarında çalışan Antalya merkezli bir şirketler grubu. Projenin tam konumu ve açılış takvimi henüz resmi olarak açıklanmadı; netleştiğinde bu yazıyı güncelleyeceğiz.</p>
<p>Bu ölçekte bir otel ve kongre tesisi, Döşemealtı’na yılın her döneminde ziyaretçi, spor kampı ve etkinlik trafiği getirebilir. İlçe bugüne kadar daha çok yaşam ve konut bölgesi olarak biliniyordu.</p>
<h2>Döşemealtı’nın değişen yüzü</h2>
<ul class="ticks">
<li><b>Nüfus:</b> TÜİK 2024 verisine göre ilçede 90.572 kişi yaşıyor. Döşemealtı, Antalya’da villa ve site yaşamı denince ilk akla gelen ilçelerden biri.</li>
<li><b>Ulaşım:</b> Altınkale Farklı Seviyeli Kavşağı 10 Nisan 2026’da açıldı; sinyalizasyon kalktı, şehre bağlantı rahatladı.</li>
<li><b>Konaklama:</b> İlçede son iki yılda yeni oteller açıldı; HMG projesi bu ölçeği büyük ölçüde artıracak.</li>
</ul>
<h2>Ev alacaklar için ne anlama geliyor</h2>
<p><b>Günlük yaşam:</b> Projeler hayata geçerse Altınkale, Yeniköy, Bahçeyaka ve çevresinde oturanlar için alışveriş, spor ve etkinlik şehre inmeden, kısa mesafede mümkün olabilir. Bu, özellikle çocuklu aileler ve evden çalışanlar için yaşam kalitesine doğrudan etki eder.</p>
<p><b>Kira talebi:</b> AVM’de 1.500 kişilik istihdam hedefi ve otel personeli, bölgede çalışan sayısını artırır; bu da çevredeki konutlar için kiracı talebi demek.</p>
<p><b>Ticari mülkler:</b> Büyük projeler çevrelerinde yeni ticari hareket yaratır ama mevcut küçük esnafla rekabeti de getirir. Dükkan ya da ticari arsa düşünenler cadde ve konumu buna göre değerlendirmeli.</p>
<p><b>Fiyatlar:</b> Bir projenin açıklanması fiyatları tek başına belirlemez. AVM’nin onay alıp almayacağı, projelerin ne zaman açılacağı ve çevre yollarının nasıl düzenleneceği henüz belli değil. Kararınızı haberden çok mülkün bugünkü değeri, emsal satışlar ve kendi kullanım ihtiyacınız üzerinden vermenizi öneriyoruz. ${B('antalya-konut-piyasasi-kasim-2026', 'Antalya konut piyasasının güncel durumu →')}</p>
<h2>Altınkale’de yaşamak: Antalle Concept Houses</h2>
<p>AVM ve otel projeleri Döşemealtı’na alışveriş, spor ve sosyal yaşam getirecekse, bölgede bu yaşamı karşılayacak nitelikli konut da gerekiyor. Altınkale bu açıdan ilçenin en hareketli mahallelerinden biri; ${ANT('Antalle Concept Houses')} da tam burada yükseliyor.</p>
<p>Antalle, Lejant Proje imzalı bir yaşam projesi. Projenin mimarı ve sahibi, Ankara’daki mimarlık ofisiyle pek çok projeye imza atmış mimar Arif Balaban. ACC HOMES projede satış ve pazarlama çözüm ortağı; ENNE Mobilya ise iç mekân ve mobilya çözüm ortağı.</p>
<ul class="ticks">
<li><b>Ölçek:</b> 40 dönüm arazi üzerinde beş etap. Birinci etap tamamlandı ve kat mülkiyetli; ikinci ve üçüncü etapların inşaatı sürüyor. Beşinci etapta havuz, hamam, sauna ve fitness gibi sosyal tesisler planlanıyor.</li>
<li><b>Konsept:</b> Her binada havuzlu, bahçeli 4+1 dubleks villa (yaklaşık 240 m²) ve üstünde ayrı girişli 2+1 teraslı daire (yaklaşık 120 m²).</li>
<li><b>Örnek villa:</b> ENNE Mobilya tarafından döşenen örnek villa ve satış ofisi şantiyede ziyarete açık.</li>
<li><b>Çevre:</b> Projenin yanında imar planında bir okul alanı ayrılmış durumda.</li>
</ul>
<p>Altınkale’de AVM, otel ve spor tesisleri planlanırken bölgede bitmiş, tapusu hazır ve planlı büyüyen bir proje seçeneği bulunuyor. Antalle’yi görmek, örnek villayı gezmek ya da ${AREA('Döşemealtı’ndaki')} diğer seçenekleri (örneğin Yeniköy’deki ${NOX('Nox Apt')}) değerlendirmek için ${WA('bize WhatsApp’tan yazın →')}</p>
<h2>Döşemealtı’nda villanız ya da eviniz var mı?</h2>
<p>Altınkale’deki ofisimizde Döşemealtı ve Kepez Duacı’daki villa sahipleriyle yüz yüze görüşüyoruz. Satmak ya da kiraya vermek istediğiniz mülkü yerinde görüp bölgedeki emsallerle yazılı fiyat ya da kira aralığı hazırlıyoruz; ev sahibinden kiralama komisyonu almıyoruz. <a href="{{URL:emlakci_dosemealti}}">Döşemealtı emlak ofisi →</a> · <a href="https://accvillas.com/villami-sat/dosemealti/" target="_blank" rel="noopener">Döşemealtı’nda villamı satmak istiyorum →</a> · <a href="https://accvillas.com/villami-kiraya-ver/dosemealti/" target="_blank" rel="noopener">Villamı kiraya vermek istiyorum →</a> · <a href="https://accvillas.com/villami-sat/kepez-duaci/" target="_blank" rel="noopener">Kepez Duacı villa sahipleri →</a></p>
<p class="srcs">Bu yazı bilgilendirme amaçlıdır; yatırım tavsiyesi değildir. Projelerle ilgili bilgiler resmi kurumların ve yerel basının yayımladığı kadardır.</p>
<h2>Kaynaklar</h2>
${SRC}`,
      faq: [
        ['Döşemealtı AVM nerede yapılacak?', 'Altınkale Mahallesi, İncirli Harım mevkiinde. Antalya merkezine yaklaşık 21 km, Döşemealtı ilçe merkezine 4,5 km mesafede.'],
        ['Döşemealtı AVM’de kaç mağaza olacak?', 'Proje dosyasına göre 90 mağaza, 5 kafe ve restoran, 12 fast food işletmesi ve 1 oyun salonu.'],
        ['Döşemealtı AVM ne zaman açılacak?', 'Henüz belli değil. Proje Kasım 2026’da ÇED aşamasına girdi; inşaat ve açılış takvimi açıklanmadı.'],
        ['Döşemealtı’na otel yapılıyor mu?', 'Yerel haberlere göre HMG Şirketler Topluluğu, beş yıldızlı otel konsepti, spor tesisleri, 2.500 kişilik konferans salonu ve düğün salonları içeren bir proje yürütüyor. Bu proje AVM’den ayrı; konumu ve takvimi henüz resmi olarak açıklanmadı.'],
        ['Altınkale’de yeni villa projesi var mı?', 'Evet. Lejant Proje imzalı Antalle Concept Houses, 40 dönüm üzerinde beş etap olarak planlanan bir proje; birinci etap tamamlandı. ACC HOMES projenin satış ve pazarlama çözüm ortağı.'],
      ],
    },
    en: {
      title: 'A Shopping Mall and a Five-Star Hotel for Döşemealtı: What Is Planned in Altınkale',
      seo: 'Döşemealtı Mall and Hotel Projects 2026: What’s Coming to Antalya',
      desc: 'An environmental review has started for a 90-store mall in Döşemealtı Altınkale, and HMG is building a 580-room hotel and sports complex. What it means for buyers.',
      html: `
<p>Döşemealtı’s best-known gap has always been the same: a large shopping mall. Residents still drive to Erasta in Kepez or into the city centre for major shopping, cinemas and restaurants. In November 2026 two separate large investments were announced for the district: a mall in Altınkale and a hotel, sports and events complex by HMG Group.</p>
<p>Below we summarise what is known about both projects, where they stand and what they mean for people buying a home in Döşemealtı.</p>
<h2>In brief</h2>
<ul class="ticks">
<li><b>Mall:</b> MEF Taşımacılık Kiralama Ticaret A.Ş., Altınkale neighbourhood. 90 stores, about 70,000 m² of construction, a 2.855 billion TRY investment. The environmental impact (ÇED) process started on 18 November 2026; no approval yet.</li>
<li><b>Hotel and sports complex:</b> HMG Group. A five-star hotel concept, sports pitches, a 2,500-seat conference hall and wedding halls. Local media report that construction is under way.</li>
<li><b>They are separate projects</b>, with different investors, contents and timelines.</li>
</ul>
<h2>1. A 90-store mall in Altınkale</h2>
<p>The project file was submitted to the Ministry of Environment, Urbanisation and Climate Change on 18 November 2026. According to the file:</p>
<ul class="ticks">
<li><b>Location:</b> İncirli Harım, Altınkale. About 21 km from central Antalya and 4.5 km from the centre of Döşemealtı.</li>
<li><b>Size:</b> a 25,167 m² plot; of about 70,000 m² of construction, 63,880 m² is the enclosed mall and 6,120 m² open parking and landscaping.</li>
<li><b>Floors:</b> two basements, ground floor, two upper floors and a roof floor.</li>
<li><b>Tenants:</b> 90 stores, 5 cafés and restaurants, 12 fast-food outlets and a games hall.</li>
<li><b>Parking:</b> 730 cars (513 covered, 217 open).</li>
<li><b>Targets:</b> 1,500 jobs in operation and about 10,000 visitors a day at full capacity.</li>
<li><b>Zoning:</b> commercial area in the local plan, urban development area in the regional plan.</li>
</ul>
<p><b>Where does it stand?</b> The start of an environmental review does not mean the project is approved or that construction will begin. The ministry will assess the file and decide; if approved, permits and construction follow. Brands, construction start and opening date have not been announced. Local media are also discussing traffic, the impact on nearby shops and infrastructure.</p>
<h2>2. HMG’s hotel, sports and events complex</h2>
<p>In the last week of November, local news accounts reported a second large investment, separate from the mall. According to these posts, HMG Group is developing a project in Döşemealtı that combines tourism, sport, shopping and social life:</p>
<ul class="ticks">
<li>A five-star hotel concept, announced with 580 rooms and 800 beds</li>
<li>Retail space</li>
<li>Two football pitches, two tennis courts and two basketball courts, for team camps and sports events</li>
<li>A 2,500-seat conference hall and three wedding halls</li>
</ul>
<p>HMG is an Antalya-based group active since 1998 in construction, urban regeneration, fleet leasing, tourism and energy. The exact location and opening date have not yet been officially announced; we will update this article when they are.</p>
<p>A hotel and congress facility of this scale could bring year-round visitors, sports camps and events to Döşemealtı, a district so far known mainly as a residential area.</p>
<h2>A changing Döşemealtı</h2>
<ul class="ticks">
<li><b>Population:</b> 90,572 residents according to TurkStat’s 2024 data. Döşemealtı is one of the first districts people think of for villa and gated-community living in Antalya.</li>
<li><b>Roads:</b> the Altınkale grade-separated junction opened on 10 April 2026, removing traffic lights and easing the connection to the city.</li>
<li><b>Hotels:</b> new hotels have opened in the district over the past two years; the HMG project would add capacity on a very different scale.</li>
</ul>
<h2>What it means for buyers</h2>
<p><b>Daily life:</b> if the projects go ahead, residents of Altınkale, Yeniköy, Bahçeyaka and nearby areas could shop, play sport and attend events close to home instead of driving into the city, a real gain for families and people working from home.</p>
<p><b>Rental demand:</b> 1,500 mall jobs plus hotel staff would raise the number of people working in the area, which supports tenant demand for nearby homes.</p>
<p><b>Commercial property:</b> large projects create new footfall around them but also competition for existing small shops. Anyone considering a shop or commercial land should weigh the street and location carefully.</p>
<p><b>Prices:</b> an announcement alone does not set prices. Whether the mall is approved, when the projects open and how the roads around them are designed are still unknown. We recommend basing your decision on the property’s current value, comparable sales and your own needs rather than on the news. ${B('antalya-konut-piyasasi-kasim-2026', 'Antalya housing market update →')}</p>
<h2>Living in Altınkale: Antalle Concept Houses</h2>
<p>If the mall and hotel bring shopping, sport and social life to Döşemealtı, the area also needs quality homes to match. Altınkale is one of the district’s most active neighbourhoods, and it is where ${ANT('Antalle Concept Houses')} is rising.</p>
<p>Antalle is a residential project by Lejant Proje. Its architect and owner is Arif Balaban, whose architecture office in Ankara has signed many projects. ACC HOMES is the sales and marketing solution partner, and ENNE Mobilya the interior and furniture solution partner.</p>
<ul class="ticks">
<li><b>Scale:</b> five phases on 40 dönüm (about 40,000 m²). Phase 1 is complete with individual title deeds; phases 2 and 3 are under construction. Phase 5 is planned for shared facilities such as a pool, hammam, sauna and gym.</li>
<li><b>Concept:</b> each building has a 4+1 garden duplex villa with private pool (about 240 m²) and, above it, a separate-entrance 2+1 apartment with terrace (about 120 m²).</li>
<li><b>Show home:</b> a villa furnished by ENNE Mobilya and the on-site sales office are open to visitors.</li>
<li><b>Surroundings:</b> a school site is reserved in the zoning plan next to the project.</li>
</ul>
<p>As a mall, hotel and sports facilities are planned in Altınkale, the area already offers a finished, title-ready project that is growing to a plan. To see Antalle, tour the show villa or compare other options in ${AREA('Döşemealtı')} such as Nox Apt in Yeniköy, ${WA('message us on WhatsApp →')}</p>
<p class="srcs">This article is for information only and is not investment advice. Project details are limited to what official bodies and local media have published.</p>
<h2>Sources</h2>
${SRC}`,
      faq: [
        ['Where will the Döşemealtı mall be built?', 'In İncirli Harım, Altınkale neighbourhood, about 21 km from central Antalya and 4.5 km from the centre of Döşemealtı.'],
        ['How many stores will the mall have?', 'According to the project file: 90 stores, 5 cafés and restaurants, 12 fast-food outlets and a games hall.'],
        ['When will the mall open?', 'Not yet known. The project entered the environmental review process in November 2026; no construction or opening dates have been announced.'],
        ['Is a hotel being built in Döşemealtı?', 'According to local media, HMG Group is developing a project with a five-star hotel concept, sports facilities, a 2,500-seat conference hall and wedding halls. It is separate from the mall; its location and timeline have not yet been officially announced.'],
        ['Is there a new villa project in Altınkale?', 'Yes. Antalle Concept Houses by Lejant Proje is planned in five phases on 40 dönüm; phase 1 is complete. ACC HOMES is the project’s sales and marketing solution partner.'],
      ],
    },
    ru: {
      title: 'В Дёшемеалты появятся торговый центр и пятизвёздочный отель: что планируется в Алтынкале',
      seo: 'ТЦ и отель в Дёшемеалты 2026: новые проекты в Анталии',
      desc: 'Для ТЦ на 90 магазинов в Алтынкале (Дёшемеалты) начата экологическая экспертиза, HMG строит отель на 580 номеров со спорткомплексом. Что это значит для покупателей.',
      html: `
<p>Главный недостаток Дёшемеалты давно известен: здесь нет большого торгового центра. За покупками, в кино и рестораны жители ездят в Erasta (Кепез) или в центр города. В ноябре 2026 года для района объявили сразу два крупных отдельных проекта: торговый центр в Алтынкале и комплекс с отелем, спортивными объектами и залами от группы HMG.</p>
<p>Ниже — что известно о проектах, на какой они стадии и что это значит для тех, кто покупает жильё в Дёшемеалты.</p>
<h2>Коротко</h2>
<ul class="ticks">
<li><b>ТЦ:</b> MEF Taşımacılık Kiralama Ticaret A.Ş., район Алтынкале. 90 магазинов, около 70 000 м² строительной площади, инвестиции 2,855 млрд лир. Процедура экологической экспертизы (ÇED) начата 18 ноября 2026 года; одобрения пока нет.</li>
<li><b>Отель и спорткомплекс:</b> группа HMG. Концепция пятизвёздочного отеля, спортивные площадки, конференц-зал на 2 500 человек и банкетные залы. По данным местных СМИ, строительство идёт.</li>
<li><b>Это два разных проекта</b> с разными инвесторами, наполнением и сроками.</li>
</ul>
<h2>1. Торговый центр на 90 магазинов в Алтынкале</h2>
<p>Проектная документация подана в Министерство окружающей среды, урбанизации и изменения климата 18 ноября 2026 года. Согласно документам:</p>
<ul class="ticks">
<li><b>Расположение:</b> местность Инджирли Харым, Алтынкале. Около 21 км до центра Анталии и 4,5 км до центра Дёшемеалты.</li>
<li><b>Размеры:</b> участок 25 167 м²; из около 70 000 м² застройки 63 880 м² — закрытый ТЦ, 6 120 м² — открытая парковка и озеленение.</li>
<li><b>Этажность:</b> два подземных этажа, цокольный, два надземных и мансардный.</li>
<li><b>Арендаторы:</b> 90 магазинов, 5 кафе и ресторанов, 12 точек фастфуда, игровой зал.</li>
<li><b>Парковка:</b> 730 машин (513 крытых, 217 открытых).</li>
<li><b>Цели:</b> 1 500 рабочих мест и около 10 000 посетителей в день.</li>
<li><b>Зонирование:</b> коммерческая зона по плану застройки.</li>
</ul>
<p><b>На какой стадии?</b> Начало экспертизы не означает, что проект одобрен или стройка начнётся. Министерство изучит документы и примет решение; после одобрения последуют разрешения и строительство. Бренды, сроки начала работ и открытия не объявлены. Местные СМИ также обсуждают трафик, влияние на соседние магазины и инфраструктуру.</p>
<h2>2. Отель, спортивный и событийный комплекс HMG</h2>
<p>В последнюю неделю ноября местные новостные аккаунты сообщили о втором крупном проекте, отдельном от ТЦ. По их данным, группа HMG строит в Дёшемеалты комплекс, объединяющий туризм, спорт, торговлю и общественную жизнь:</p>
<ul class="ticks">
<li>Концепция пятизвёздочного отеля: объявлено 580 номеров и 800 мест</li>
<li>Торговые площади</li>
<li>Два футбольных поля, два теннисных корта и две баскетбольные площадки — для сборов команд и соревнований</li>
<li>Конференц-зал на 2 500 человек и три банкетных зала</li>
</ul>
<p>HMG — антальская группа компаний, работающая с 1998 года в строительстве, реновации, лизинге автопарка, туризме и энергетике. Точное место и сроки открытия официально пока не объявлены; мы обновим статью, когда они станут известны.</p>
<p>Отель и конгресс-центр такого масштаба могут круглый год приводить в Дёшемеалты гостей, спортивные сборы и мероприятия. До сих пор район был известен прежде всего как жилой.</p>
<h2>Как меняется Дёшемеалты</h2>
<ul class="ticks">
<li><b>Население:</b> 90 572 жителя по данным TÜİK за 2024 год. Дёшемеалты — один из главных районов Анталии для жизни на вилле и в закрытых комплексах.</li>
<li><b>Дороги:</b> 10 апреля 2026 года открыта многоуровневая развязка Алтынкале: светофоры убраны, дорога в город стала удобнее.</li>
<li><b>Отели:</b> за последние два года в районе открылись новые отели; проект HMG добавит мощности совсем другого масштаба.</li>
</ul>
<h2>Что это значит для покупателей</h2>
<p><b>Повседневная жизнь:</b> если проекты будут реализованы, жители Алтынкале, Енигёя, Бахчеяки и соседних районов смогут делать покупки, заниматься спортом и посещать мероприятия рядом с домом, не выезжая в город. Особенно это важно для семей с детьми и тех, кто работает из дома.</p>
<p><b>Спрос на аренду:</b> 1 500 рабочих мест в ТЦ и персонал отеля увеличат число работающих в районе, а значит и спрос на аренду жилья поблизости.</p>
<p><b>Коммерческая недвижимость:</b> крупные проекты создают новый поток людей, но и конкуренцию для мелких магазинов. При выборе помещения или коммерческого участка важно оценить улицу и расположение.</p>
<p><b>Цены:</b> само объявление о проекте не определяет цены. Будет ли одобрен ТЦ, когда откроются объекты и как организуют дороги, пока неизвестно. Мы советуем принимать решение исходя из текущей стоимости объекта, реальных сделок и ваших потребностей, а не новостей. ${B('antalya-konut-piyasasi-kasim-2026', 'Обзор рынка жилья Анталии →')}</p>
<h2>Жизнь в Алтынкале: Antalle Concept Houses</h2>
<p>Если ТЦ и отель принесут в Дёшемеалты торговлю, спорт и общественную жизнь, району нужно и качественное жильё. Алтынкале — один из самых активных кварталов района, и именно здесь строится ${ANT('Antalle Concept Houses')}.</p>
<p>Antalle — жилой проект Lejant Proje. Архитектор и владелец проекта — Ариф Балабан, чьё архитектурное бюро в Анкаре реализовало множество проектов. ACC HOMES — партнёр по продажам и маркетингу, ENNE Mobilya — партнёр по интерьеру и мебели.</p>
<ul class="ticks">
<li><b>Масштаб:</b> пять очередей на 40 дёнюмах (около 40 000 м²). Первая очередь завершена, оформлены отдельные свидетельства о собственности; вторая и третья строятся. В пятой очереди планируются бассейн, хамам, сауна и фитнес.</li>
<li><b>Концепция:</b> в каждом доме — дуплекс-вилла 4+1 с садом и бассейном (около 240 м²) и над ней квартира 2+1 с террасой и отдельным входом (около 120 м²).</li>
<li><b>Шоу-рум:</b> вилла с мебелью ENNE Mobilya и офис продаж на объекте открыты для посещения.</li>
<li><b>Окружение:</b> рядом с проектом по плану застройки выделен участок под школу.</li>
</ul>
<p>Пока в Алтынкале планируются ТЦ, отель и спортивные объекты, здесь уже есть готовый проект с оформленными документами, который развивается по плану. Чтобы посмотреть Antalle, посетить шоу-рум или сравнить другие варианты в Дёшемеалты, например Nox Apt в Енигёе, ${WA('напишите нам в WhatsApp →')}</p>
<p class="srcs">Материал носит информационный характер и не является инвестиционной рекомендацией. Сведения о проектах ограничены тем, что опубликовали официальные органы и местные СМИ.</p>
<h2>Источники</h2>
${SRC}`,
      faq: [
        ['Где построят ТЦ в Дёшемеалты?', 'В местности Инджирли Харым района Алтынкале, около 21 км от центра Анталии и 4,5 км от центра Дёшемеалты.'],
        ['Сколько магазинов будет в ТЦ?', 'По проектной документации: 90 магазинов, 5 кафе и ресторанов, 12 точек фастфуда и игровой зал.'],
        ['Когда откроется ТЦ?', 'Пока неизвестно. В ноябре 2026 года проект прошёл на стадию экологической экспертизы; сроки строительства и открытия не объявлены.'],
        ['Строится ли в Дёшемеалты отель?', 'По данным местных СМИ, группа HMG строит комплекс с пятизвёздочным отелем, спортивными объектами, конференц-залом на 2 500 человек и банкетными залами. Это отдельный от ТЦ проект; место и сроки официально не объявлены.'],
        ['Есть ли новый проект вилл в Алтынкале?', 'Да. Antalle Concept Houses от Lejant Proje запланирован в пять очередей на 40 дёнюмах; первая очередь завершена. ACC HOMES — партнёр проекта по продажам и маркетингу.'],
      ],
    },
  },
];
