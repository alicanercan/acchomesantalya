// ACC VILLAS blog paketi 2 (05.12.2026): bölge villa rehberleri — Kaş–Kalkan, Belek–Kadriye, Konyaaltı, Muratpaşa (Ermenek/Haşimişcan), Aksu (Altıntaş/Kemerağzı).
// Fiyatlar: Emlakjet ilan verileri (tarihleri yazıda). Gerçek satış fiyatı değildir, öyle belirtildi. Getiri / artış vaadi yok.
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const faq = (a) => a.map(([q, x]) => `<h3>${q}</h3><p>${x}</p>`).join('');
const src = (a) => `<ol class="srcs">${a.map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`).join('')}</ol>`;
const tb = (h, r) => `<div class="tblw"><table><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map((x) => `<tr>${x.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const NOTE = { tr: '<p class="note">Fiyatlar ilan sitelerindeki talep fiyatlarıdır; gerçekleşen satış fiyatı farklı olabilir. Bir villanın değerini emsal analiziyle belirliyoruz.</p>', en: '<p class="note">Asking prices from listing portals, not sale prices.</p>', ru: '<p class="note">Цены объявлений, не цены сделок.</p>' };
const CHECK = { tr: '<p>Alım öncesi kontrol listesi için <a href="/blog/havuzlu-villa-alirken-ruhsat-iskan-kontrolu/">havuzlu villa ruhsat ve iskân rehberimize</a>, yıllık giderler için <a href="/blog/villanin-yillik-gideri-aidat-havuz-vergi/">villanın yıllık gideri</a> yazımıza bakın.</p>' };

const S_KAS = ['https://www.emlakjet.com/satilik-villa/antalya-kas', 'Emlakjet, Kaş satılık villa ilanları (16.08.2026)'];
const S_KASA = ['https://www.emlakjet.com/satilik-villa/antalya-kas-andifli-mahallesi', 'Emlakjet, Kaş Andifli satılık villa (20.07.2026)'];
const S_KASG = ['https://www.emlakjet.com/satilik-villa/antalya-kas-gelemis-mahallesi', 'Emlakjet, Kaş Gelemiş (Patara) satılık villa (01.08.2026)'];
const S_KALK = ['https://www.propertyturkey.com/tr/blog-turkey/travel-guide-for-kalkan-in-mediterranean-turkey', 'Property Turkey, Kalkan seyahat rehberi (havalimanı mesafeleri)'];
const S_SER = ['https://www.emlakjet.com/satilik-villa/antalya-serik', 'Emlakjet, Serik satılık villa ilanları (19.07.2026)'];
const S_SERM = ['https://www.emlakjet.com/satilik-konut/antalya-serik/emlakcidan?sayfa=6', 'Emlakjet, Serik mahalle bazında m² ilan fiyatları'];
const S_KON = ['https://www.emlakjet.com/satilik-villa/antalya-konyaalti', 'Emlakjet, Konyaaltı satılık villa ilanları (11.11.2026)'];
const S_MUR = ['https://www.emlakjet.com/satilik-villa/antalya-muratpasa', 'Emlakjet, Muratpaşa satılık villa ilanları (08.10.2026)'];
const S_EJ = ['https://www.emlakjet.com/emlak-piyasasi/satilik-daire/antalya', 'Emlakjet, Antalya ilçe bazında konut ilan fiyatları (Kasım 2026)'];

export const KAS_POST = {
  cat: 'bolge', date: '2026-12-05', img: 'sonsuzluk-havuzu',
  slug: 'kas-kalkan-villa-rehberi', slugEn: 'kas-kalkan-villa-guide', slugRu: 'gid-po-villam-kash-kalkan',
  tr: {
    t: 'Kaş–Kalkan villa rehberi 2026: Kızıltaş, Kışla, İslamlar, Çukurbağ ve fiyatlar',
    d: 'Kaş ve Kalkan’da villa almadan önce: mahalleler, manzara ve deniz erişimi, ulaşım, kısa dönem kiralama izni, imar ve 2026 ilan fiyat aralıkları.',
    b: [
      ['Neden Kaş–Kalkan?', '<p>Kaş ve Kalkan, Antalya’nın batı ucunda, Likya kıyısında deniz manzaralı villa yaşamının simgesi. Turkuaz koylar, Patara kumsalı, dalış ve tekne kültürü, yıl boyu yaşayan uluslararası bir topluluk. Bu bölgedeki villaların büyük kısmı yamaçlarda, sonsuzluk havuzlu ve deniz manzaralı. Talep yalnızca Türkiye’den değil, İngiltere başta olmak üzere Avrupa’dan geliyor.</p>'],
      ['Fiyatlar bir bakışta (ilan verileri)', tb(['Bölge', 'Veri'], [['Kaş geneli satılık villa', '114 ilan; 6,25 milyon – 155,65 milyon TL (Ağustos 2026)'], ['Kaş geneli ortalama m²', 'yaklaşık 106 bin TL'], ['Andifli (Kaş merkez, Çukurbağ yarımadası)', '10 ilan; 27 – 147,7 milyon TL (Temmuz 2026)'], ['Gelemiş (Patara)', '7 ilan; 9,45 – 16 milyon TL (Ağustos 2026)']]) + NOTE.tr],
      ['Mahalleler', ul(['<b>Kalkan merkez ve Kızıltaş:</b> körfeze bakan yamaçlar; çarşı ve limana yakınlık. Panoramik manzara en çok aranan özellik.', '<b>Kışla ve Kalamar:</b> Kalkan’ın batısı, denize yakın villalar ve koylar.', '<b>İslamlar ve Bezirgan:</b> yaylaya doğru yükselen, daha serin ve doğayla iç içe köyler; geniş arsalar ve taş villalar.', '<b>Çukurbağ yarımadası (Kaş):</b> Kaş merkeze yakın, denize sıfır ve yüksek segment villalar.', '<b>Gelemiş (Patara):</b> antik kent ve kumsala yakın, daha uygun fiyatlı ve sakin.'])],
      ['Ulaşım', '<p>Yurt dışından gelenler çoğunlukla Dalaman Havalimanı’nı kullanıyor (yaklaşık 1,5–2 saat); Antalya Havalimanı yaklaşık 3 saat. Kaş’ta 450 yat kapasiteli bir marina bulunuyor. Kış aylarında bazı hizmetlerin sezonluk çalıştığını hesaba katın.</p>'],
      ['Alırken dikkat', ul(['<b>Kısa dönem kiralama izni:</b> Kalkan’ın villa ekonomisi büyük ölçüde haftalık kiralamaya dayanıyor. Satın alacağınız villanın “turizm amaçlı kiralama izin belgesi” olup olmadığını ve devredilip devredilemeyeceğini öğrenin. Ayrıntı: <a href="/blog/villada-kisa-donem-kiralama-izni-2026/">villada kısa dönem kiralama izni</a>.', '<b>İmar ve koruma alanları:</b> Kıyı kenar çizgisi, sit alanı ve orman sınırları bazı parsellerde yapılaşmayı kısıtlar.', '<b>Yamaç yapıları:</b> istinat duvarları, yol eğimi ve ulaşım; özellikle kış yağışlarında.', '<b>Su ve altyapı:</b> bazı köylerde şebeke ve kanalizasyon bağlantısı.'])],
      ['Kime uygun?', ul(['Manzara ve deniz yaşamını önceleyenler', 'Yazları kendisi kullanıp diğer aylarda kiraya vermeyi düşünenler (izin şartıyla)', 'Sakin ve doğa odaklı bir yaşam isteyen yabancı alıcılar'])],
      ['ACC VILLAS', '<p>Kaş–Kalkan portföyümüzü <a href="/kas-kalkan-satilik-villa/">Kaş–Kalkan satılık villalar</a> sayfasında, bölgeyi <a href="/bolgeler/kas-kalkan/">Kaş–Kalkan bölge rehberinde</a> bulabilirsiniz.</p>' + CHECK.tr],
      ['Sıkça sorulan sorular', faq([['Kalkan’a hangi havalimanından gidilir?', 'Çoğunlukla Dalaman Havalimanı (yaklaşık 1,5–2 saat); Antalya Havalimanı yaklaşık 3 saat.'], ['Kaş’ta villa fiyatları ne kadar?', 'Ağustos 2026 ilan verilerine göre Kaş genelinde satılık villalar 6,25 milyon ile 155 milyon TL arasında; ortalama m² yaklaşık 106 bin TL. Bunlar talep fiyatlarıdır.'], ['Kalkan’da villa günlük kiraya verilebilir mi?', 'Kültür ve Turizm Bakanlığı’ndan turizm amaçlı kiralama izin belgesi alınmışsa evet. Alımdan önce villanın izin durumunu kontrol edin.']])],
      ['Kaynaklar', src([S_KAS, S_KASA, S_KASG, S_KALK])],
    ],
    end: 'Kaş–Kalkan’da villa arıyorsanız bütçenizi ve beklentinizi yazın; size uygun mahalleyi birlikte seçelim.',
  },
  en: {
    t: 'Kaş–Kalkan villa guide 2026: Kızıltaş, Kışla, İslamlar, Çukurbağ and prices',
    d: 'Before buying a villa in Kaş or Kalkan: neighbourhoods, views and sea access, airports, short-term rental licences, zoning and 2026 asking-price ranges.',
    b: [
      ['Why Kaş–Kalkan', '<p>The Lycian coast at Antalya’s western tip: turquoise coves, Patara beach, diving and boating, and an international year-round community. Most villas sit on hillsides with infinity pools and sea views.</p>'],
      ['Prices (listings)', tb(['Area', 'Data'], [['Kaş villas', '114 listings; TRY 6.25m–155.65m (Aug 2026)'], ['Average per m²', 'about TRY 106k'], ['Andifli / Çukurbağ', 'TRY 27m–147.7m (Jul 2026)'], ['Gelemiş (Patara)', 'TRY 9.45m–16m (Aug 2026)']]) + NOTE.en],
      ['Areas', ul(['Kalkan centre and Kızıltaş: bay views, near town and harbour', 'Kışla and Kalamar: west of Kalkan, near the sea', 'İslamlar and Bezirgan: cooler hillside villages, larger plots', 'Çukurbağ peninsula: prime waterfront near Kaş', 'Gelemiş (Patara): quieter, more affordable'])],
      ['Getting there', '<p>Dalaman Airport is about 1.5–2 hours away; Antalya about 3 hours.</p>'],
      ['Before you buy', ul(['Check the short-term rental licence (<a href="/en/blog/short-term-villa-rental-licence-turkey-2026/">guide</a>)', 'Coastal, heritage and forest zoning limits', 'Retaining walls and road access', 'Water and sewer connections'])],
      ['Sources', src([S_KAS, S_KASA, S_KALK])],
    ],
    end: 'Tell us your budget and we will shortlist the right part of Kaş–Kalkan.',
  },
  ru: {
    t: 'Виллы в Каше и Калкане 2026: районы, цены и что проверить',
    d: 'Покупка виллы в Каше и Калкане: районы, вид на море, аэропорты, лицензия на посуточную аренду и цены объявлений 2026.',
    b: [
      ['Цены (объявления)', tb(['Район', 'Данные'], [['Каш, виллы', '114 объявлений; 6,25–155,65 млн TRY (август 2026)'], ['Средняя цена м²', '≈106 тыс. TRY'], ['Гелемиш (Патара)', '9,45–16 млн TRY']]) + NOTE.ru],
      ['Районы', ul(['Калкан и Кызылташ: вид на залив', 'Кышла: у моря', 'Исламлар и Безирган: прохладные деревни', 'Полуостров Чукурбаг: премиум у Каша'])],
      ['Дорога', '<p>Аэропорт Даламан ≈1,5–2 часа, Анталья ≈3 часа.</p>'],
    ],
    end: 'Напишите нам — подберём район.',
  },
};

export const BELEK_POST = {
  cat: 'bolge', date: '2026-12-05', img: 'havuza-acilan-salon',
  slug: 'belek-kadriye-villa-rehberi', slugEn: 'belek-kadriye-villa-guide', slugRu: 'gid-po-villam-belek-kadrie',
  tr: {
    t: 'Belek–Kadriye villa rehberi 2026: golf, deniz, havalimanı ve mahalle mahalle fiyatlar',
    d: 'Belek ve Kadriye’de villa alırken: golf sahalarına ve denize yakınlık, havalimanına 20–25 dakika, site mi müstakil mi, kısa dönem kiralama ve 2026 ilan fiyatları.',
    b: [
      ['Neden Belek–Kadriye?', '<p>Belek, Türkiye’nin golf merkezi. Şampiyona sahaları, beş yıldızlı oteller, uzun kumsal ve Antalya Havalimanı’na yaklaşık 20–25 dakika mesafe, bölgeyi hem yerli hem yabancı villa alıcıları için öne çıkarıyor. Kadriye, Belek’in batısında daha sakin bir yerleşim; golf sahalarının ve Land of Legends tema parkının yakınında, villaların yoğun olduğu bölge.</p>'],
      ['Fiyatlar bir bakışta (ilan verileri)', tb(['Bölge', 'Veri'], [['Serik ilçesi satılık villa (Belek ve Kadriye dahil)', '121 ilan; 4,2 – 90,1 milyon TL (Temmuz 2026)'], ['Kadriye (tüm konut) ortalama m²', 'yaklaşık 62 bin TL'], ['Belek (tüm konut) ortalama m²', 'yaklaşık 58 bin TL'], ['Boğazkent ortalama m²', 'yaklaşık 57 bin TL']]) + NOTE.tr],
      ['Mahalleler', ul(['<b>Belek merkez:</b> çarşı, okul, sağlık ve sahile yürüme; site içinde ikiz ve müstakil villalar.', '<b>Kadriye:</b> golf sahaları arasında, havuzlu site villaları ve müstakil villalar; yıl boyu yaşayan yabancı nüfus.', '<b>Çakallık ve golf köyleri:</b> sahalara sıfır site villaları; bölgenin üst fiyat seviyesi.', '<b>Boğazkent:</b> doğuda, denize yakın ve daha uygun fiyatlı yazlık karakterli villalar.'])],
      ['Kime uygun?', ul(['Golf oynayan ya da sakin bir sahil yaşamı isteyenler', 'Havalimanına yakınlığı önemseyen yabancı alıcılar ve sık seyahat edenler', 'Çocuklu aileler (site güvenliği ve havuz)', 'Kiralama potansiyelini değerlendirmek isteyenler (izin şartıyla)'])],
      ['Alırken dikkat', ul(['Site villalarında yönetim planı, aidat ve kısa dönem kiralama kuralları: <a href="/blog/mustakil-tapu-mu-site-villasi-mi/">müstakil tapu mu, site villası mı</a>', 'Taban suyu ve zemin: ova ve dere yakınındaki parsellerde zemin etüdü (<a href="/blog/villada-deprem-guvenligi-zemin-etudu/">deprem güvenliği rehberi</a>)', 'Yaz ve kış nüfus farkı: kış aylarında bazı işletmeler kapalı', 'Golf sahası ve otel inşaatları gibi çevre gelişmeleri'])],
      ['ACC VILLAS', '<p>Belek–Kadriye ilanlarımız: <a href="/serik-belek-satilik-villa/">Belek ve Serik satılık villalar</a>. Bölge rehberi: <a href="/bolgeler/serik-belek/">Serik–Belek</a>.</p>' + CHECK.tr],
      ['Sıkça sorulan sorular', faq([['Belek’ten Antalya Havalimanı’na kaç dakika?', 'Yaklaşık 20–25 dakika.'], ['Belek mi Kadriye mi?', 'Belek merkez günlük yaşam ve sahile yürüme imkânıyla, Kadriye ise golf sahalarına yakınlık ve sakin site yaşamıyla öne çıkıyor.'], ['Belek’te villa fiyatları ne kadar?', 'Temmuz 2026 ilan verilerine göre Serik ilçesinde (Belek ve Kadriye dahil) satılık villalar 4,2 milyon ile 90 milyon TL arasında. Bunlar talep fiyatlarıdır.']])],
      ['Kaynaklar', src([S_SER, S_SERM])],
    ],
    end: 'Belek ya da Kadriye’de villa için bütçenizi yazın; uygun seçenekleri ve emsalleri birlikte inceleyelim.',
  },
  en: {
    t: 'Belek–Kadriye villa guide 2026: golf, beaches, airport and prices',
    d: 'Buying a villa in Belek or Kadriye: golf courses, beaches, 20–25 minutes to Antalya Airport, complex or detached, short-term letting and 2026 asking prices.',
    b: [
      ['Why Belek–Kadriye', '<p>Turkey’s golf capital with championship courses, five-star hotels, long sandy beaches and Antalya Airport about 20–25 minutes away. Kadriye, just west, is quieter and full of villas near the courses and the Land of Legends park.</p>'],
      ['Prices (listings)', tb(['Area', 'Data'], [['Serik district villas (incl. Belek, Kadriye)', '121 listings; TRY 4.2m–90.1m (Jul 2026)'], ['Kadriye homes per m²', 'about TRY 62k'], ['Belek homes per m²', 'about TRY 58k']]) + NOTE.en],
      ['Areas', ul(['Belek centre: shops, schools, walk to the beach', 'Kadriye: between golf courses, gated villas', 'Golf villages: next to the courses', 'Boğazkent: quieter and more affordable'])],
      ['Sources', src([S_SER, S_SERM])],
    ],
    end: 'Send us your budget for a Belek or Kadriye shortlist.',
  },
  ru: {
    t: 'Виллы в Белеке и Кадрие 2026: гольф, море, аэропорт и цены',
    d: 'Покупка виллы в Белеке и Кадрие: гольф-поля, пляжи, 20–25 минут до аэропорта, комплекс или отдельный дом, цены объявлений.',
    b: [
      ['Цены (объявления)', tb(['Район', 'Данные'], [['Серик (вкл. Белек, Кадрие), виллы', '121 объявление; 4,2–90,1 млн TRY (июль 2026)'], ['Кадрие, м²', '≈62 тыс. TRY'], ['Белек, м²', '≈58 тыс. TRY']]) + NOTE.ru],
      ['Районы', ul(['Центр Белека: магазины, пляж', 'Кадрие: между полями для гольфа', 'Богазкент: тише и доступнее'])],
    ],
    end: 'Напишите нам ваш бюджет.',
  },
};

export const KONYAALTI_VILLA_POST = {
  cat: 'bolge', date: '2026-12-05', img: 'havadan-dag-manzarasi',
  slug: 'konyaalti-villa-rehberi-doyran-geyikbayiri-hacisekililer', slugEn: 'konyaalti-villa-guide', slugRu: 'gid-po-villam-konyaalty',
  tr: {
    t: 'Konyaaltı villa rehberi: Doyran, Geyikbayırı, Hacısekililer ve sahil hattı',
    d: 'Konyaaltı’nda villa: dağ eteğinde müstakil yaşam (Doyran, Geyikbayırı, Hacısekililer) ile sahile yakın villalar arasındaki farklar, ulaşım, imar ve 2026 ilan fiyatları.',
    b: [
      ['Konyaaltı’nda villanın iki yüzü', '<p>Konyaaltı’nda villa denince iki farklı yaşam akla gelir. Birincisi, sahil hattına ve şehir merkezine yakın, genellikle site içinde villalar. İkincisi, Beydağları eteğinde Doyran, Geyikbayırı ve Hacısekililer gibi mahallelerde geniş bahçeli müstakil evler: şehre 15–30 dakika, daha serin yaz geceleri ve doğa.</p>'],
      ['Fiyatlar bir bakışta (ilan verileri)', tb(['Bölge', 'Veri'], [['Konyaaltı satılık villa', '44 ilan; 5 – 155 milyon TL, ortalama yaklaşık 15 milyon TL (Kasım 2026)']]) + NOTE.tr],
      ['Mahalleler', ul(['<b>Hacısekililer:</b> şehre en yakın dağ eteği mahallelerinden; bahçeli müstakil evler ve küçük siteler.', '<b>Doyran:</b> geniş arsalar, zeytinlik ve meyve bahçeleri arasında villalar; sakin ve yerleşik.', '<b>Geyikbayırı:</b> kaya tırmanışıyla tanınan, doğa içinde, şehre daha uzak; yaz aylarında serin.', '<b>Sahil hattı ve Uncalı:</b> şehir hayatına ve sahile yakın, site içi villalar; fiyat seviyesi daha yüksek.'])],
      ['Alırken dikkat', ul(['<b>Tapu niteliği:</b> dağ eteğinde “tarla” ya da “zeytinlik” üzerindeki yapılar imarsız olabilir; ruhsat ve iskânı mutlaka kontrol edin.', '<b>Yol ve altyapı:</b> kadastral yol, su, elektrik ve kanalizasyon bağlantısı.', '<b>Orman ve yangın:</b> orman sınırına yakın parsellerde yangın riski ve yapılaşma kısıtları.', '<b>Ulaşım:</b> okul ve iş için günlük araç kullanımı.'])],
      ['Kime uygun?', ul(['Bahçe, mahremiyet ve doğa isteyen aileler', 'Evden çalışanlar ve emekliler', 'Şehir merkezine 30 dakika içinde kalmak isteyenler'])],
      ['ACC VILLAS', '<p>Konyaaltı ilanlarımız: <a href="/konyaalti-satilik-villa/">Konyaaltı satılık villalar</a>. Konyaaltı’nın daire mahalleleri için <a href="https://acchomesantalya.com/blog/konyaalti-mahalleleri-rehberi/" target="_blank" rel="noopener">Konyaaltı mahalleleri rehberimize</a> bakın.</p>' + CHECK.tr],
      ['Sıkça sorulan sorular', faq([['Konyaaltı’nda villa fiyatları ne kadar?', 'Kasım 2026 ilan verilerine göre 44 ilanda 5 milyon ile 155 milyon TL arasında, ortalama yaklaşık 15 milyon TL. Bunlar talep fiyatlarıdır.'], ['Doyran mı, Geyikbayırı mı?', 'Doyran şehre daha yakın ve yerleşik; Geyikbayırı daha doğa içinde ve şehre daha uzak.'], ['Dağ eteğindeki villalarda en önemli kontrol nedir?', 'Tapu niteliği ve ruhsat: tarla veya zeytinlik üzerindeki yapılar imarsız olabilir.']])],
      ['Kaynaklar', src([S_KON])],
    ],
    end: 'Konyaaltı’nda bahçeli ev ya da villa arıyorsanız bize yazın.',
  },
  en: {
    t: 'Konyaaltı villa guide: Doyran, Geyikbayırı, Hacısekililer and the coast',
    d: 'Villas in Konyaaltı: foothill detached homes vs coastal villas, access, zoning and 2026 asking prices.',
    b: [
      ['Two kinds of villa life', '<p>Coastal villas in gated complexes near the city, or detached homes with large gardens in the Taurus foothills (Doyran, Geyikbayırı, Hacısekililer), 15–30 minutes from town.</p>'],
      ['Prices', tb(['Area', 'Data'], [['Konyaaltı villas', '44 listings; TRY 5m–155m, average about TRY 15m (Nov 2026)']]) + NOTE.en],
      ['Before you buy', ul(['Title type: “field” or “olive grove” land may mean no permit', 'Road, water, power, sewer', 'Forest proximity and fire risk', 'Daily driving'])],
      ['Sources', src([S_KON])],
    ],
    end: 'Write to us for Konyaaltı villas and garden homes.',
  },
  ru: {
    t: 'Виллы в Коньяалты: Дойран, Гейикбайыры, Хаджысекилилер и побережье',
    d: 'Виллы в Коньяалты: частные дома в предгорьях и виллы у моря, цены объявлений 2026.',
    b: [
      ['Цены', tb(['Район', 'Данные'], [['Коньяалты, виллы', '44 объявления; 5–155 млн TRY, в среднем ≈15 млн (ноябрь 2026)']]) + NOTE.ru],
      ['Проверить', ul(['Тип земли в тапу', 'Дорога и коммуникации', 'Близость леса'])],
    ],
    end: 'Напишите нам.',
  },
};

export const MURATPASA_VILLA_POST = {
  cat: 'bolge', date: '2026-12-05', img: 'gece-havadan-1-etap',
  slug: 'muratpasa-mustakil-ev-ve-villa-ermenek-hasimiscan', slugEn: 'muratpasa-villas-ermenek-hasimiscan', slugRu: 'villy-muratpasha-ermenek-hashimishchan',
  tr: {
    t: 'Muratpaşa’da müstakil ev ve villa: Ermenek, Haşimişcan ve Lara’ya yakın villa yaşamı',
    d: 'Şehrin içinde bahçeli müstakil ev ve villa: Muratpaşa’nın Ermenek ve Haşimişcan mahalleleri, Lara’ya yakınlık, fiyat aralıkları ve dikkat edilecekler.',
    b: [
      ['Şehrin içinde villa', '<p>Antalya’da villa denince çoğu kişi şehir dışını düşünür. Oysa Muratpaşa’nın kuzeydoğusunda, Lara’ya ve havalimanına yakın <b>Ermenek</b> ve <b>Haşimişcan</b> mahallelerinde, şehir hayatından kopmadan bahçeli müstakil ev ve villa yaşamı mümkün. Bölge, deniz manzaralı yamaç villalardan site içi ikiz villalara kadar geniş bir yelpaze sunuyor.</p>'],
      ['Fiyatlar bir bakışta (ilan verileri)', tb(['Bölge', 'Veri'], [['Muratpaşa satılık villa', '33 ilan; 9,5 – 120 milyon TL, ortalama yaklaşık 24,7 milyon TL (Ekim 2026)']]) + NOTE.tr],
      ['Mahalleler', ul(['<b>Ermenek:</b> Lara’ya yakın yamaçlarda, bir kısmı deniz manzaralı villalar ve site içi tripleksler.', '<b>Haşimişcan:</b> geniş parselli müstakil evler; şehir merkezine ve havalimanına kısa mesafe.', '<b>Çevre:</b> Lara sahili, Düden Şelalesi, alışveriş merkezleri ve okullar 10–15 dakika içinde.'])],
      ['Kime uygun?', ul(['Çocuklarının okul ve aktiviteleri şehirde olan aileler', 'Havalimanına yakın yaşamak isteyen sık seyahat edenler', 'Lara’nın sosyal hayatına yakın, ama bahçeli ev isteyenler'])],
      ['Alırken dikkat', ul(['İmar planı ve ileride yoğunlaşma ihtimali: komşu parsellerde yeni yapılaşma manzarayı etkileyebilir.', 'Eski müstakil yapılarda ruhsat, iskân ve deprem dayanımı', '<b>Uçak iniş-kalkış hattı:</b> bazı mahallelerdeki alanların üzerinden havalimanının iniş ve kalkış hattı geçebilir; almadan önce bunu kontrol etmekte fayda var.', 'Site villalarında yönetim planı ve aidat'])],
      ['ACC VILLAS', '<p>Muratpaşa ilanlarımız: <a href="/muratpasa-satilik-villa/">Muratpaşa satılık villalar</a>. Bölge rehberi: <a href="/bolgeler/muratpasa/">Muratpaşa</a> ve <a href="/bolgeler/lara-kundu/">Lara–Kundu</a>.</p>' + CHECK.tr],
      ['Sıkça sorulan sorular', faq([['Muratpaşa’da villa var mı?', 'Evet. Özellikle Ermenek ve Haşimişcan mahallelerinde şehir içinde bahçeli müstakil ev ve villa seçenekleri bulunuyor.'], ['Muratpaşa’da villa fiyatları ne kadar?', 'Ekim 2026 ilan verilerine göre 33 ilanda 9,5 milyon ile 120 milyon TL arasında, ortalama yaklaşık 24,7 milyon TL.']])],
      ['Kaynaklar', src([S_MUR])],
    ],
    end: 'Şehrin içinde villa arıyorsanız Ermenek ve Haşimişcan’daki seçenekleri birlikte gezelim.',
  },
  en: {
    t: 'Villas in Muratpaşa: Ermenek, Haşimişcan and life near Lara',
    d: 'Detached homes and villas inside the city: Ermenek and Haşimişcan in Muratpaşa, near Lara and the airport, with 2026 asking-price ranges.',
    b: [
      ['Villa life in the city', '<p>In Ermenek and Haşimişcan, north-east Muratpaşa, you can have a garden villa 10–15 minutes from Lara beach, schools and the airport.</p>'],
      ['Prices', tb(['Area', 'Data'], [['Muratpaşa villas', '33 listings; TRY 9.5m–120m, average about TRY 24.7m (Oct 2026)']]) + NOTE.en],
      ['Before you buy', ul(['Zoning and future density nearby', 'Permits and earthquake safety of older houses', 'Some neighbourhoods may lie under the airport’s landing and take-off path; worth checking before you buy', 'Complex rules and fees'])],
      ['Sources', src([S_MUR])],
    ],
    end: 'Let us show you villas in Ermenek and Haşimişcan.',
  },
  ru: {
    t: 'Виллы в Муратпаше: Эрменек, Хашимишджан и жизнь рядом с Ларой',
    d: 'Частные дома и виллы в черте города: Эрменек и Хашимишджан, рядом с Ларой и аэропортом.',
    b: [
      ['Цены', tb(['Район', 'Данные'], [['Муратпаша, виллы', '33 объявления; 9,5–120 млн TRY, в среднем ≈24,7 млн (октябрь 2026)']]) + NOTE.ru],
      ['Проверить', ul(['Генплан и будущая застройка', 'Разрешения и сейсмостойкость', 'Над некоторыми районами может проходить траектория взлёта и посадки — стоит проверить'])],
    ],
    end: 'Покажем виллы в Эрменеке и Хашимишджане.',
  },
};

export const AKSU_VILLA_POST = {
  cat: 'bolge', date: '2026-12-05', img: 'on-cephe-dag-manzarasi',
  slug: 'aksu-villa-rehberi-altintas-kemeragzi', slugEn: 'aksu-villa-guide-altintas-kemeragzi', slugRu: 'gid-po-villam-aksu-altyntash',
  tr: {
    t: 'Aksu villa rehberi: Altıntaş ve Kemerağzı’nda havalimanına ve Lara’ya yakın villa yaşamı',
    d: 'Antalya’nın en hızlı gelişen bölgelerinden Aksu’da villa: Altıntaş ve Kemerağzı mahalleleri, havalimanına ve Kundu sahiline yakınlık, yeni projeler ve dikkat edilecekler.',
    b: [
      ['Neden Aksu?', '<p>Aksu, havalimanının hemen doğusunda, Lara ve Kundu sahiline yakın, son yıllarda Antalya’nın en hızlı gelişen ilçelerinden biri. <b>Altıntaş</b> yeni sitelerle hızla büyüyen bir yaşam merkezine dönüştü; <b>Kemerağzı</b> ise Kundu sahiline yakın, daha bahçeli ve sakin bir karaktere sahip. Kasım 2026 Emlakjet verilerine göre Aksu’nun ortalama konut ilan m² fiyatı yaklaşık 75,9 bin TL ile Antalya ortalamasının üzerinde; bunun ana nedeni Altıntaş’taki yeni ve havuzlu site stoku.</p>' + NOTE.tr],
      ['Mahalleler', ul(['<b>Altıntaş:</b> yeni havuzlu siteler, villa ve dubleks projeleri; havalimanına birkaç dakika, Lara’ya kısa mesafe.', '<b>Kemerağzı:</b> Kundu sahiline yakın, bahçeli müstakil evler ve küçük villa siteleri.', '<b>Çevre:</b> Perge antik kenti, Aksu çayı ve otel bölgesi.'])],
      ['Kime uygun?', ul(['Havalimanına yakın yaşamak isteyen sık seyahat edenler ve yabancı alıcılar', 'Yeni yapı ve modern site imkânları isteyen aileler', 'Lara–Kundu sahiline kısa mesafede bahçeli ev isteyenler'])],
      ['Alırken dikkat', ul(['<b>Uçak iniş-kalkış hattı:</b> bazı mahallelerdeki alanların üzerinden havalimanının iniş ve kalkış hattı geçebilir; almadan önce bunu kontrol etmekte fayda var.', '<b>Yeni projelerde iskân ve teslim:</b> kat irtifakı ve iskân durumunu kontrol edin.', '<b>Taban suyu ve zemin:</b> ova ve çay yakınındaki parsellerde zemin etüdü önemli.', '<b>Altyapı:</b> hızlı gelişen bölgede yol, okul ve sağlık hizmetlerinin durumu.'])],
      ['ACC HOMES’un Altıntaş deneyimi', '<p>ACC HOMES, Altıntaş’ta yetkili satıcısı olduğu projeler ve <a href="https://altintassatilikdaire.com/" target="_blank" rel="noopener">Altıntaş satılık daire</a> sitesiyle bölgeyi yakından tanıyor. Villa ilanlarımız: <a href="/altintas-aksu-satilik-villa/">Altıntaş ve Aksu satılık villalar</a>. Bölge rehberi: <a href="/bolgeler/altintas-aksu/">Altıntaş–Aksu</a>.</p>' + CHECK.tr],
      ['Sıkça sorulan sorular', faq([['Altıntaş havalimanına ne kadar uzak?', 'Altıntaş, Antalya Havalimanı’nın hemen doğusunda; araçla birkaç dakikalık mesafede.'], ['Aksu’da villa almak mantıklı mı?', 'Havalimanına ve sahile yakınlık ile yeni yapı stoku öne çıkıyor; gürültü, iskân ve zemin kontrolleri yapılmalı. Karar kişisel ihtiyaca göre verilmeli.'], ['Aksu’da konut fiyatları ne seviyede?', 'Kasım 2026 Emlakjet ilan verilerine göre ortalama m² yaklaşık 75,9 bin TL; bu ilan fiyatı ortalamasıdır.']])],
      ['Kaynaklar', src([S_EJ])],
    ],
    end: 'Altıntaş ve Kemerağzı’nda villa için bize yazın; bölgeyi en iyi bilen ekiple gezelim.',
  },
  en: {
    t: 'Aksu villa guide: Altıntaş and Kemerağzı near the airport and Lara',
    d: 'Villas in Aksu, one of Antalya’s fastest-growing districts: Altıntaş and Kemerağzı, minutes from the airport and Kundu beach.',
    b: [
      ['Why Aksu', '<p>Just east of the airport, near Lara and Kundu. Altıntaş has grown fast with new gated complexes; Kemerağzı is quieter with garden homes near Kundu beach. Average asking price per m² for homes in Aksu was about TRY 75.9k in November 2026 (Emlakjet).</p>' + NOTE.en],
      ['Before you buy', ul(['Some neighbourhoods may lie under the airport’s landing and take-off path; worth checking before you buy', 'Occupancy permits in new projects', 'Groundwater and soil', 'Roads, schools and services'])],
      ['Sources', src([S_EJ])],
    ],
    end: 'Ask us about villas in Altıntaş and Kemerağzı.',
  },
  ru: {
    t: 'Виллы в Аксу: Алтынташ и Кемерагзы рядом с аэропортом и Ларой',
    d: 'Виллы в Аксу — одном из самых быстрорастущих районов Анталии: Алтынташ и Кемерагзы.',
    b: [
      ['Почему Аксу', '<p>К востоку от аэропорта, рядом с Ларой и Кунду. Средняя цена объявлений за м² ≈75,9 тыс. TRY (ноябрь 2026).</p>' + NOTE.ru],
      ['Проверить', ul(['Над некоторыми районами может проходить траектория взлёта и посадки — стоит проверить', 'Искан в новых проектах', 'Грунт и грунтовые воды'])],
    ],
    end: 'Напишите нам.',
  },
};
