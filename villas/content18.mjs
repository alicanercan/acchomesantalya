// ACC VILLAS blog paketi 3 / A (10.12.2026): Döşemealtı köy köy, Kemer–Göynük, Serik–Boğazkent bölge rehberleri; villa satarken fiyatlama; villa sigortası.
// Fiyatlar ilan sitelerindeki talep fiyatlarıdır (tarihleri yazıda); gerçek satış fiyatı değildir. Getiri / artış vaadi yok. Hizmet bedeli rakamı yok.
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const faq = (a) => a.map(([q, x]) => `<h3>${q}</h3><p>${x}</p>`).join('');
const src = (a) => `<ol class="srcs">${a.map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`).join('')}</ol>`;
const tb = (h, r) => `<div class="tblw"><table><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map((x) => `<tr>${x.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const NOTE = { tr: '<p class="note">Fiyatlar ilan sitelerindeki talep fiyatlarıdır; gerçekleşen satış fiyatı farklı olabilir. Bir villanın değerini emsal analiziyle belirliyoruz.</p>', en: '<p class="note">Asking prices from listing portals, not sale prices.</p>', ru: '<p class="note">Цены объявлений, не цены сделок.</p>' };
const CHECK = { tr: '<p>Alım öncesi kontrol listesi için <a href="/blog/havuzlu-villa-alirken-ruhsat-iskan-kontrolu/">havuzlu villa ruhsat ve iskân rehberimize</a>, yıllık giderler için <a href="/blog/villanin-yillik-gideri-aidat-havuz-vergi/">villanın yıllık gideri</a> yazımıza bakın.</p>' };

const S_DOS = ['https://www.emlakjet.com/satilik-villa/antalya-dosemealti', 'Emlakjet, Döşemealtı satılık villa ilanları'];
const S_DOSR = ['https://www.emlakjet.com/blog/antalya-dosemealti-konut-fiyatlari/', 'Emlakjet, Döşemealtı konut ve arsa m² fiyatları (Haziran 2026)'];
const S_KEM = ['https://www.emlakjet.com/satilik-konut/antalya-kemer', 'Emlakjet, Kemer satılık konut ve mahalle m² fiyatları (Temmuz 2026)'];
const S_KEMV = ['https://www.emlakjet.com/satilik-villa/antalya-kemer-goynuk-mahallesi', 'Emlakjet, Kemer Göynük satılık villa ilanları (Temmuz 2026)'];
const S_BOG = ['https://www.emlakjet.com/satilik-villa/antalya-serik-bogazkent-mahallesi', 'Emlakjet, Serik Boğazkent satılık villa (04.08.2026)'];
const S_SER = ['https://www.emlakjet.com/satilik-villa/antalya-serik', 'Emlakjet, Serik satılık villa ilanları (19.07.2026)'];
const S_AMO = ['https://www.milligazete.com.tr/ev-alacaklar-dikkat-istanbulda-konutun-kendini-amorti-etme-suresi-degisti-iste-10-yilda-kazandiran-ilceler', 'Milli Gazete, 2026 konut amortisman süresi raporu'];
const S_DASK = ['https://www.dask.gov.tr/tr/sigorta-tarifesi', 'DASK, zorunlu deprem sigortası tarifesi ve teminat limiti'];
const S_DASKK = ['https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6305.pdf', '6305 sayılı Afet Sigortaları Kanunu'];
const S_HK = ['https://www.hesapkurdu.com/sigorta/rehber/dask-kapsami', 'Hesapkurdu, DASK kapsamı ve kapsam dışı yapılar'];
const S_SPK = ['https://www.spk.gov.tr/', 'SPK, lisanslı gayrimenkul değerleme kuruluşları'];
const S_TKGM = ['https://www.tkgm.gov.tr/', 'Tapu ve Kadastro Genel Müdürlüğü'];

export const DOSEMEALTI_KOY_POST = {
  cat: 'bolge', date: '2026-12-10', img: 'havadan-dag-manzarasi',
  slug: 'dosemealti-koy-koy-villa-rehberi', slugEn: 'dosemealti-villa-guide-by-village', slugRu: 'dosemealti-villy-po-selam',
  tr: {
    t: 'Döşemealtı köy köy villa rehberi 2026: Yeniköy, Altınkale, Bahçeyaka, Yalınlı, Nebiler',
    d: 'Döşemealtı’nda villa nerede alınır? Yeniköy, Altınkale, Bahçeyaka, Yalınlı, Nebiler, Düzlerçamı ve Çıplaklı’nın karakteri, arsa m² fiyatları, şehir merkezine uzaklık ve alım öncesi kontroller.',
    b: [
      ['Döşemealtı neden villa bölgesi?', '<p>Döşemealtı, Antalya şehir merkezinin hemen kuzeyinde, Toros eteklerinde. Daha serin yazlar, geniş parseller, dağ manzarası ve şehre 20–30 dakikalık mesafe; ailelerin ve deniz kenarı yerine doğayı seçenlerin villa bölgesi. Ancak ilçe tek parça değil: her köyün (mahallenin) fiyatı ve yaşamı farklı.</p>'],
      ['Arsa m² fiyatları (ilan verileri, Haziran 2026)', tb(['Mahalle', 'Arsa m² (ilan ort.)'], [['Yalınlı', 'yaklaşık 21,7 bin TL'], ['Bahçeyaka', 'yaklaşık 16,6 bin TL'], ['Nebiler', 'yaklaşık 16,3 bin TL'], ['Yeşilbayır', 'yaklaşık 15,3 bin TL'], ['Düzlerçamı', 'yaklaşık 14,8 bin TL'], ['Tomalar', 'yaklaşık 14,6 bin TL'], ['Altınkale', 'yaklaşık 14,3 bin TL'], ['Yeniköy', 'yaklaşık 12,5 bin TL'], ['Çıplaklı', 'yaklaşık 12,3 bin TL'], ['Karaman', 'yaklaşık 11,6 bin TL']]) + '<p>Döşemealtı’nda konut ilanlarının ortalama m² fiyatı Haziran 2026’da yaklaşık 53,5 bin TL; yıllık artış ilan bazında yaklaşık %28.</p>' + NOTE.tr],
      ['Köy köy karakter', ul(['<b>Yeniköy:</b> ilçenin en çok yapılaşan bölümlerinden; yeni site villaları ve apartman projeleri bir arada, okullara ve ana yola yakın.', '<b>Altınkale:</b> villa sitelerinin yoğunlaştığı, dağ manzaralı sakin bölge; Likya City ve Antalle gibi projeler burada.', '<b>Bahçeyaka ve Yalınlı:</b> daha yeşil, geniş bahçeli müstakil villalar; arsa fiyatı görece yüksek.', '<b>Nebiler ve Düzlerçamı:</b> şehre ve Konyaaltı’na yakın batı tarafı, orman dokusu.', '<b>Çıplaklı, Karaman, Tomalar:</b> daha uygun arsa fiyatları, köy dokusu, altyapı kontrolü daha önemli.'])],
      ['Alırken dikkat', ul(['<b>Tapu türü:</b> müstakil tapu mu, site içi kat mülkiyeti mi? Bkz. <a href="/blog/mustakil-tapu-mu-site-villasi-mi/">müstakil tapu mu site villası mı</a>.', '<b>İmar:</b> tarla vasıflı parselde villa yapılamaz; imar durum belgesini belediyeden alın.', '<b>Altyapı:</b> doğalgaz, kanalizasyon ve şebeke suyu her köyde aynı değil; bazı yerlerde fosseptik ve kuyu var.', '<b>Zemin:</b> yamaç ve dolgu parsellerde zemin etüdü raporunu isteyin. Bkz. <a href="/blog/villada-deprem-guvenligi-zemin-etudu/">villada deprem güvenliği</a>.'])],
      ['ACC VILLAS', '<p>Döşemealtı portföyü: <a href="/dosemealti-satilik-villa/">Döşemealtı satılık villalar</a> · <a href="/dosemealti-kiralik-villa/">kiralık villalar</a> · <a href="/bolgeler/dosemealti/">bölge rehberi</a>. AVM ve yeni projeler için <a href="/blog/dosemealti-villa-yasami-avm-otel-projeleri/">Döşemealtı AVM yazımıza</a> bakın.</p>' + CHECK.tr],
      ['Sık sorulan sorular', faq([['Döşemealtı’nda villa için en çok tercih edilen köy hangisi?', 'Villa siteleri Altınkale ve Yeniköy’de yoğunlaşıyor; geniş bahçeli müstakil villa arayanlar Bahçeyaka ve Yalınlı’ya da bakıyor.'], ['Döşemealtı şehir merkezine ne kadar uzak?', 'Köye göre değişmekle birlikte şehir merkezine yaklaşık 20–30 dakika.'], ['Döşemealtı’nda her köyde doğalgaz var mı?', 'Hayır. Altyapı köyden köye değişiyor; alım öncesi doğalgaz, kanalizasyon ve şebeke suyu bağlantısını kontrol edin.']])],
      ['Kaynaklar', src([S_DOSR, S_DOS])],
    ],
    end: 'Bütçenizi ve yaşam önceliklerinizi yazın; Döşemealtı’nda size uyan köyü birlikte seçelim.',
  },
  en: {
    t: 'Döşemealtı villa guide by village 2026: Yeniköy, Altınkale, Bahçeyaka',
    d: 'Where to buy a villa in Döşemealtı: village character, land prices per m², distance to the city and what to check before buying.',
    b: [
      ['Why Döşemealtı', '<p>North of Antalya city at the foot of the Taurus: cooler summers, larger plots, mountain views and 20–30 minutes to the centre.</p>'],
      ['Land prices (Jun 2026 listings)', tb(['Village', 'Land per m²'], [['Yalınlı', '~TRY 21.7k'], ['Bahçeyaka', '~TRY 16.6k'], ['Nebiler', '~TRY 16.3k'], ['Altınkale', '~TRY 14.3k'], ['Yeniköy', '~TRY 12.5k']]) + NOTE.en],
      ['Villages', ul(['Yeniköy: fast-growing, near schools and the main road', 'Altınkale: villa complexes with mountain views', 'Bahçeyaka and Yalınlı: greener, detached villas with gardens', 'Nebiler and Düzlerçamı: west side, close to Konyaaltı', 'Çıplaklı, Karaman: lower land prices; check infrastructure'])],
      ['Before you buy', ul(['Title type and zoning', 'Gas, sewer and mains water vary by village', 'Soil survey on slopes'])],
      ['Sources', src([S_DOSR, S_DOS])],
    ],
    end: 'Tell us your budget and we will shortlist the right village.',
  },
  ru: {
    t: 'Дёшемеалты: виллы по сёлам 2026 — Йеникёй, Алтынкале, Бахчеяка',
    d: 'Где купить виллу в Дёшемеалты: характер сёл, цены на землю за м², расстояние до города и проверки перед покупкой.',
    b: [
      ['Почему Дёшемеалты', '<p>К северу от Анталии у подножия Тавра: прохладнее летом, большие участки, вид на горы, 20–30 минут до центра.</p>'],
      ['Цены на землю (июнь 2026)', tb(['Село', 'Земля за м²'], [['Ялынлы', '~21,7 тыс. TRY'], ['Бахчеяка', '~16,6 тыс. TRY'], ['Алтынкале', '~14,3 тыс. TRY'], ['Йеникёй', '~12,5 тыс. TRY']]) + NOTE.ru],
      ['Перед покупкой', ul(['Тип тапу и зонирование', 'Газ, канализация и вода — не везде', 'Геология участка на склоне'])],
      ['Источники', src([S_DOSR])],
    ],
    end: 'Напишите бюджет — подберём подходящее село.',
  },
};

export const KEMER_VILLA_POST = {
  cat: 'bolge', date: '2026-12-10', img: 'teras-dag-manzarasi',
  slug: 'kemer-goynuk-villa-rehberi', slugEn: 'kemer-goynuk-villa-guide', slugRu: 'gid-po-villam-kemer-gyojnyuk',
  tr: {
    t: 'Kemer ve Göynük villa rehberi 2026: Beldibi, Çamyuva, Tekirova ve fiyatlar',
    d: 'Kemer’de villa almadan önce: Göynük, Beldibi, Çamyuva, Tekirova, Kiriş ve Arslanbucak’ın farkı, Temmuz 2026 ilan m² fiyatları, orman ve kıyı imarı, kısa dönem kiralama izni.',
    b: [
      ['Neden Kemer?', '<p>Kemer, Antalya’nın batısında Toroslar ile deniz arasında uzanan dar bir şerit. Çam ormanları, berrak koylar, marina ve Antalya Havalimanı’na yaklaşık bir saatlik mesafe. Villalar çoğunlukla dağ eteklerinde, deniz ya da orman manzaralı. Talep yerli alıcının yanında Rusya ve Avrupa’dan geliyor.</p>'],
      ['Mahalle m² fiyatları (konut ilanları, Temmuz 2026)', tb(['Mahalle', 'Ortalama m² (ilan)'], [['Beldibi', 'yaklaşık 268,8 bin TL'], ['Ulupınar', 'yaklaşık 128,6 bin TL'], ['Tekirova', 'yaklaşık 106,5 bin TL'], ['Çamyuva', 'yaklaşık 106,4 bin TL'], ['Kiriş', 'yaklaşık 93,7 bin TL'], ['Göynük', 'yaklaşık 90,4 bin TL'], ['Kemer Merkez', 'yaklaşık 87,7 bin TL'], ['Arslanbucak', 'yaklaşık 64,3 bin TL']]) + '<p>Göynük’te Temmuz 2026’da 16 satılık villa ilanı vardı; satılık konut ilanları 4,45 milyon ile 42,5 milyon TL arasındaydı.</p>' + NOTE.tr],
      ['Mahallelerin karakteri', ul(['<b>Göynük:</b> Kemer’in en kalabalık yerleşimlerinden; kanyon, sahil ve oteller, yıl boyu yaşayan nüfus. Villa ve site seçeneği geniş.', '<b>Beldibi:</b> Antalya’ya en yakın Kemer mahallesi; dağ ile deniz arasında dar şerit, az sayıda ve yüksek segment ilan.', '<b>Çamyuva ve Tekirova:</b> sakin, çam ormanı içinde; tatil ve kış yaşamı arasında denge.', '<b>Kiriş:</b> otellerle çevrili, Çamyuva’ya komşu.', '<b>Arslanbucak ve Ulupınar:</b> iç kesimde, köy dokusu, daha uygun fiyat ve geniş parsel.'])],
      ['Alırken dikkat', ul(['<b>Orman ve 2B:</b> Kemer’de orman sınırına komşu parseller çok; kadastro ve orman kadastrosu kayıtlarını kontrol edin.', '<b>Kıyı kenar çizgisi ve sit alanları:</b> denize yakın parsellerde yapılaşma kısıtlı.', '<b>Kısa dönem kiralama izni:</b> turizm bölgesi olduğu için yatırım amaçlı alımda kritik. Bkz. <a href="/blog/villada-kisa-donem-kiralama-izni-2026/">villada kısa dönem kiralama izni</a>.', '<b>Kış yaşamı:</b> bazı sahil mahallelerinde hizmetler sezonluk çalışır.'])],
      ['ACC VILLAS', '<p>Bölge sayfası: <a href="/bolgeler/kemer/">Kemer bölge rehberi</a>. Tüm portföy: <a href="/satilik-villalar/">satılık villalar</a>.</p>' + CHECK.tr],
      ['Sık sorulan sorular', faq([['Kemer’de en pahalı mahalle hangisi?', 'Temmuz 2026 ilan verilerine göre ortalama m² fiyatı en yüksek mahalle Beldibi; ilan sayısı az olduğu için ortalama hızlı değişebilir.'], ['Kemer Antalya Havalimanı’na ne kadar uzak?', 'Mahalleye göre değişmekle birlikte yaklaşık bir saat.'], ['Kemer’de villa alırken neye dikkat etmeli?', 'Orman sınırı, kıyı kenar çizgisi, ruhsat-iskân ve kısa dönem kiralama izni.']])],
      ['Kaynaklar', src([S_KEM, S_KEMV])],
    ],
    end: 'Kemer’de deniz mi orman mı, yıl boyu mu sezonluk mu? Önceliklerinizi yazın, size uyan mahalleyi önerelim.',
  },
  en: {
    t: 'Kemer and Göynük villa guide 2026: Beldibi, Çamyuva, Tekirova',
    d: 'Buying a villa in Kemer: neighbourhoods, July 2026 asking prices per m², forest and coastal zoning, short-term rental licences.',
    b: [
      ['Why Kemer', '<p>A strip between the Taurus mountains and the sea west of Antalya: pine forests, clear coves, a marina and about an hour to Antalya Airport.</p>'],
      ['Prices per m² (Jul 2026 listings)', tb(['Area', 'Avg per m²'], [['Beldibi', '~TRY 268.8k'], ['Tekirova', '~TRY 106.5k'], ['Çamyuva', '~TRY 106.4k'], ['Göynük', '~TRY 90.4k'], ['Kemer centre', '~TRY 87.7k']]) + NOTE.en],
      ['Before you buy', ul(['Forest boundary and cadastre records', 'Coastal and heritage zoning', 'Short-term rental licence', 'Some services are seasonal'])],
      ['Sources', src([S_KEM, S_KEMV])],
    ],
    end: 'Sea or forest, all year or seasonal? Tell us and we will suggest the right area.',
  },
  ru: {
    t: 'Виллы в Кемере и Гёйнюке 2026: Бельдиби, Чамьюва, Текирова',
    d: 'Покупка виллы в Кемере: районы, цены объявлений за м² (июль 2026), лесное и прибрежное зонирование, лицензия на аренду.',
    b: [
      ['Почему Кемер', '<p>Полоса между горами Тавр и морем: сосновые леса, бухты, марина, около часа до аэропорта Анталии.</p>'],
      ['Цены за м² (июль 2026)', tb(['Район', 'Средняя за м²'], [['Бельдиби', '~268,8 тыс. TRY'], ['Текирова', '~106,5 тыс. TRY'], ['Чамьюва', '~106,4 тыс. TRY'], ['Гёйнюк', '~90,4 тыс. TRY']]) + NOTE.ru],
      ['Перед покупкой', ul(['Граница леса и кадастр', 'Прибрежное зонирование', 'Лицензия на посуточную аренду'])],
      ['Источники', src([S_KEM])],
    ],
    end: 'Напишите приоритеты — подберём район.',
  },
};

export const BOGAZKENT_POST = {
  cat: 'bolge', date: '2026-12-10', img: 'sonsuzluk-havuzu',
  slug: 'serik-bogazkent-villa-rehberi', slugEn: 'serik-bogazkent-villa-guide', slugRu: 'gid-po-villam-bogazkent-serik',
  tr: {
    t: 'Serik Boğazkent villa rehberi 2026: fiyatlar, kira getirisi ve dikkat edilecekler',
    d: 'Belek’in doğusundaki Boğazkent’te villa: Ağustos 2026 ilan fiyatları, yazlık kira verileri, Belek ile farkı, sahil, havalimanı mesafesi ve alım öncesi kontroller.',
    b: [
      ['Boğazkent nerede?', '<p>Boğazkent, Serik ilçesinde, Köprüçay’ın denize döküldüğü noktada, Belek’in hemen doğusunda bir sahil mahallesi. Uzun kumsal, golf sahalarına yakınlık ve Belek’e göre daha uygun fiyatlar, bölgeyi yazlık ve ikinci ev arayanlar için öne çıkarıyor. Antalya Havalimanı yaklaşık 35–45 dakika.</p>'],
      ['Fiyatlar bir bakışta (ilan verileri)', tb(['Veri', 'Değer'], [['Boğazkent satılık villa', '15 ilan; 5,23 – 39,9 milyon TL (04.08.2026)'], ['Boğazkent villa ort. m²', 'yaklaşık 56,4 bin TL'], ['Boğazkent ortalama villa ilanı', 'yaklaşık 8,63 milyon TL'], ['Serik geneli satılık villa', '121 ilan; ort. m² yaklaşık 55 bin TL (19.07.2026)']]) + NOTE.tr],
      ['Kira tarafı', '<p>İlan verilerine göre Boğazkent’te yazlık konutlarda ortalama aylık kira yaklaşık 34,5 bin TL, brüt kira getirisi yaklaşık %5,5 ve geri dönüş süresi yaklaşık 18 yıl. Türkiye geneli 2026 raporlarında bu süre yaklaşık 13 yıl. Yani Boğazkent’te alım kararını yalnız kira getirisine değil, kendi kullanımınıza ve uzun vadeli bölge gelişimine göre vermek daha gerçekçi. Kısa dönem kiralamada gelir daha yüksek olabilir ama izin ve sezon riski var; bkz. <a href="/blog/villada-kisa-donem-kiralama-izni-2026/">kısa dönem kiralama izni</a>.</p>'],
      ['Belek mi Boğazkent mi?', tb(['', 'Belek', 'Boğazkent'], [['Konum', 'Golf ve otel merkezi', 'Belek’in doğusu, Köprüçay ağzı'], ['Fiyat', 'Daha yüksek', 'Görece uygun'], ['Yaşam', 'Tesis odaklı, yıl boyu daha canlı', 'Sakin, yazlık ağırlıklı'], ['Kim için', 'Golf, prestij, yıl boyu yaşam', 'Yazlık, ikinci ev, bütçe']])],
      ['Alırken dikkat', ul(['<b>Yazlık site mi, yıl boyu yaşam mı?</b> Kışın sitelerin bir kısmı boş kalır; güvenlik ve bakım düzenini sorun.', '<b>Taşkın ve yeraltı suyu:</b> nehir ağzına yakın parsellerde zemin ve drenaj.', '<b>Aidat ve havuz giderleri</b> yazlık sitelerde yıl boyu ödenir.', '<b>Ruhsat ve iskân</b>, özellikle eski yazlık sitelerde.'])],
      ['ACC VILLAS', '<p>Portföy: <a href="/serik-belek-satilik-villa/">Serik–Belek satılık villalar</a> · <a href="/bolgeler/serik-belek/">bölge rehberi</a> · <a href="/blog/belek-kadriye-villa-rehberi/">Belek–Kadriye villa rehberi</a>.</p>' + CHECK.tr],
      ['Sık sorulan sorular', faq([['Boğazkent’te villa fiyatları ne kadar?', 'Ağustos 2026 ilan verilerine göre 5,23 milyon ile 39,9 milyon TL arasında; ortalama yaklaşık 8,6 milyon TL.'], ['Boğazkent havalimanına ne kadar uzak?', 'Antalya Havalimanı’na yaklaşık 35–45 dakika.'], ['Boğazkent’te kira getirisi ne kadar?', 'İlan verilerine göre yazlık konutlarda brüt getiri yaklaşık %5,5; bu bir ortalamadır, her villa için ayrı hesaplanmalıdır.']])],
      ['Kaynaklar', src([S_BOG, S_SER, S_AMO])],
    ],
    end: 'Boğazkent’i Belek ve Kadriye ile karşılaştırmak isterseniz bütçenizi yazın.',
  },
  en: {
    t: 'Serik Boğazkent villa guide 2026: prices, rental yield, Belek comparison',
    d: 'Villas in Boğazkent east of Belek: August 2026 asking prices, rental data, how it compares to Belek and what to check.',
    b: [
      ['Where', '<p>A seaside neighbourhood of Serik at the Köprüçay river mouth, just east of Belek; long beach, near golf, lower prices than Belek, 35–45 minutes to Antalya Airport.</p>'],
      ['Prices', tb(['Data', 'Value'], [['Villas for sale', '15 listings; TRY 5.23m–39.9m (Aug 2026)'], ['Avg per m²', '~TRY 56.4k'], ['Holiday homes gross yield', '~5.5%']]) + NOTE.en],
      ['Before you buy', ul(['Seasonal complexes: winter security and upkeep', 'Drainage near the river mouth', 'Year-round service charges', 'Building and occupancy permits'])],
      ['Sources', src([S_BOG, S_SER])],
    ],
    end: 'Want Boğazkent compared with Belek and Kadriye? Send us your budget.',
  },
  ru: {
    t: 'Виллы в Богазкенте (Серик) 2026: цены, доходность, сравнение с Белеком',
    d: 'Виллы в Богазкенте к востоку от Белека: цены объявлений (август 2026), аренда и что проверить.',
    b: [
      ['Где', '<p>Прибрежный район Серика у устья Кёпрючая, рядом с Белеком; длинный пляж, гольф, цены ниже Белека, 35–45 минут до аэропорта.</p>'],
      ['Цены', tb(['Данные', 'Значение'], [['Виллы на продажу', '15 объявлений; 5,23–39,9 млн TRY'], ['Средняя за м²', '~56,4 тыс. TRY'], ['Валовая доходность', '~5,5%']]) + NOTE.ru],
      ['Источники', src([S_BOG])],
    ],
    end: 'Напишите бюджет — сравним с Белеком и Кадрие.',
  },
};

export const VILLA_PRICING_POST = {
  cat: 'rehber', date: '2026-12-10', img: 'on-cephe-dag-manzarasi',
  slug: 'villa-satarken-fiyatlama', slugEn: 'pricing-a-villa-for-sale', slugRu: 'kak-ocenit-villu-pri-prodazhe',
  tr: {
    t: 'Villa satarken doğru fiyat nasıl belirlenir? Emsal, arsa, havuz ve kredi ekspertizi',
    d: 'Villa fiyatlamak daireden zordur: aynı sokakta iki villa birbirine benzemez. Emsal seçimi, arsa ve yapı değerinin ayrılması, havuz ve peyzajın etkisi, kredili alıcı ve ekspertiz.',
    b: [
      ['Villa neden daireden zor fiyatlanır?', '<p>Bir sitedeki daireler birbirine benzer; villalar benzemez. Arsa büyüklüğü, cephe, manzara, havuz, malzeme kalitesi, tapu türü ve yaş fiyatı ayrı ayrı etkiler. Bu yüzden “metrekaresi şu kadar” hesabı villada sık yanılır.</p>'],
      ['1. Doğru emsal', ul(['Aynı bölge, benzer arsa büyüklüğü ve benzer yaş', 'Satılmış (tapuda el değiştirmiş) emsaller ilan fiyatlarından daha değerlidir', 'Aylardır satılmayan ilanlar emsal değil, “piyasanın kabul etmediği fiyat” örneğidir', 'Müstakil tapu ile site içi villa ayrı karşılaştırılmalı'])],
      ['2. Arsa + yapı ayrımı', '<p>Villanın değeri kabaca arsa değeri ile yapının bugünkü maliyetinden yıpranmanın düşülmesiyle oluşur; buna konum, manzara ve talep primi eklenir. Arsa m² fiyatlarını bölge bazında takip ediyoruz (ör. <a href="/blog/dosemealti-koy-koy-villa-rehberi/">Döşemealtı köy köy</a>). Geniş bahçe, her zaman aynı oranda fiyata yansımaz; bakımı alıcıya maliyet olarak da görünür.</p>'],
      ['3. Havuz, peyzaj ve donanım', ul(['Havuz çoğu bölgede beklenen bir özelliktir; yokluğu fiyatı düşürür, varlığı her zaman maliyeti kadar artırmaz.', 'Güneş paneli, ısı pompası, akıllı ev sistemleri faturaları düşürdüğü ölçüde değer katar. Bkz. <a href="/blog/villada-gunes-paneli-isi-pompasi-enerji/">villada enerji</a>.', 'Bakımsız havuz, çatlak duvar, nem izi alıcının kafasında maliyetten büyük indirim gerekçesine dönüşür.'])],
      ['4. Kredili alıcıyı hesaba katın', '<p>Kredi tutarı ekspertiz değerine göre belirlenir. İlan fiyatı ekspertizin çok üzerindeyse, kredili alıcılar daha baştan elenir. Ruhsat ve iskânı olmayan villalar için banka kredisi genellikle kullanılamaz. Bkz. <a href="/blog/villa-icin-konut-kredisi-ve-ekspertiz/">villa için konut kredisi ve ekspertiz</a>.</p>'],
      ['5. İlk iki hafta', '<p>Doğru fiyatlanan villa ilk haftalarda ciddi ilgi görür. İlgi yoksa sorun çoğunlukla fiyattır. Geç yapılan indirimler, erken ve doğru fiyattan genellikle daha pahalıya gelir.</p>'],
      ['ACC VILLAS', '<p>Villanız için yazılı emsal analizi: <a href="/villa-degerleme/">villa değerleme</a> · <a href="/villami-sat/">villamı satmak istiyorum</a>.</p>'],
      ['Sık sorulan sorular', faq([['Villanın değeri nasıl hesaplanır?', 'Aynı bölgedeki benzer satılmış villalar, arsa değeri, yapının bugünkü maliyeti ve yıpranması, konum ve manzara primi birlikte değerlendirilir.'], ['Havuz villanın değerini ne kadar artırır?', 'Çoğu bölgede havuz beklenen bir özellik; yokluğu fiyatı düşürür, varlığı her zaman yapım maliyeti kadar artırmaz.'], ['Villa ilanı ne kadar sürede satılır?', 'Bölgeye ve fiyata göre değişir; doğru fiyatlanan villa ilk haftalarda ciddi ilgi görür.']])],
      ['Kaynaklar', src([S_SPK, S_TKGM])],
    ],
    end: 'Villanızın konumunu ve özelliklerini yazın, emsal analiziyle fiyat aralığını çıkaralım.',
  },
  en: {
    t: 'How to price a villa for sale in Antalya: comparables, land, pool, valuation',
    d: 'Why villas are harder to price than flats, how to pick comparables, separate land and building value, and account for mortgage valuations.',
    b: [
      ['Key points', ul(['Use sold comparables in the same area with similar plot size and age', 'Value = land + depreciated building cost + location and view premium', 'A pool is expected; its absence lowers the price more than its presence raises it', 'Mortgage buyers are limited by the bank valuation; unpermitted villas are usually not financeable', 'If there is no interest in the first two weeks, the price is usually the issue'])],
      ['ACC VILLAS', '<p>Request a written valuation: <a href="/en/villa-valuation/">villa valuation</a>.</p>'],
    ],
    end: 'Send us the location and features and we will prepare a price range.',
  },
  ru: {
    t: 'Как оценить виллу при продаже: аналоги, земля, бассейн, оценка банка',
    d: 'Почему виллу сложнее оценить, чем квартиру, и как определить правильную цену.',
    b: [
      ['Главное', ul(['Аналоги — проданные виллы в том же районе', 'Цена = земля + стоимость строения с износом + премия за вид', 'Бассейн ожидается по умолчанию', 'Ипотечный покупатель ограничен оценкой банка', 'Нет интереса за две недели — дело в цене'])],
    ],
    end: 'Напишите адрес и характеристики — подготовим диапазон цен.',
  },
};

export const VILLA_INSURANCE_POST = {
  cat: 'rehber', date: '2026-12-10', img: 'havuza-acilan-salon',
  slug: 'villa-sigortasi-dask-konut-havuz', slugEn: 'villa-insurance-turkey-dask-home-pool', slugRu: 'strahovanie-villy-dask-bassejn',
  tr: {
    t: 'Villa sigortası rehberi 2026: DASK, konut sigortası, havuz ve eşya',
    d: 'Villada DASK neyi karşılar, neyi karşılamaz? Kasım 2026 DASK m² bedeli ve azami teminat, konut sigortasında yangın, su baskını, hırsızlık, havuz ve üçüncü kişi sorumluluğu.',
    b: [
      ['İki ayrı sigorta', '<p>Türkiye’de bir villa için iki sigorta konuşulur: zorunlu deprem sigortası (DASK) ve isteğe bağlı konut sigortası. DASK yalnızca depremi ve depremin yol açtığı yangın, patlama, tsunami ve yer kaymasını, yalnızca binayı karşılar. Eşya, havuz, bahçe duvarı ve diğer riskler konut sigortasının konusudur.</p>'],
      ['DASK: rakamlar (Kasım 2026)', tb(['Kalem', 'Değer'], [['Betonarme yapı m² bedeli', '12.288 TL'], ['Diğer yapılar m² bedeli', '8.192 TL'], ['Azami teminat', '2.605.100 TL'], ['Muafiyet', 'hasarın %2’si']]) + '<p>Örnek: 250 m² betonarme villa için hesaplanan bedel 250 × 12.288 = 3.072.000 TL olur, ancak DASK teminatı azami 2.605.100 TL’de kalır. Aradaki farkı ve daha büyük villalarda kalan kısmı konut sigortasının deprem teminatıyla tamamlamak gerekir. Tarife aylık güncellenir; poliçeden önce güncel bedeli kontrol edin.</p>'],
      ['DASK ne zaman zorunlu?', ul(['Tapuda alım-satım ve elektrik, su, doğalgaz aboneliği için DASK poliçesi istenir.', '<b>Köy yerleşik alanlarındaki bazı yapılar DASK kapsamı dışında kalabilir</b>; bu durumda deprem güvencesi konut sigortasından alınır.', 'Ruhsatsız ve iskânsız yapılarda kapsam ve tazminat konusunda sigortacıya önceden danışın.'])],
      ['Konut sigortasında bakılacak teminatlar', ul(['Yangın, yıldırım, infilak', 'Su basması, boru patlaması (villada ısı pompası ve yerden ısıtma varsa önemli)', 'Fırtına, dolu, sel', 'Hırsızlık (kış aylarında boş kalan villalarda özel şartlar)', 'Cam kırılması', '<b>Havuz, bahçe duvarı, pergola</b>: poliçede ayrıca yazılı olmalı', '<b>Üçüncü kişi sorumluluğu</b>: özellikle kiraya verilen villalarda havuz kazaları için', 'Eşya ve elektronik cihaz teminatı'])],
      ['Kiraya verilen villa', '<p>Villanızı kısa dönem kiraya veriyorsanız standart konut poliçeleri bazı hasarları kapsamayabilir. Poliçede kiralama durumunu beyan edin ve kiracı kaynaklı hasar ile üçüncü kişi sorumluluğu teminatlarını sorun. Bkz. <a href="/blog/villada-kisa-donem-kiralama-izni-2026/">kısa dönem kiralama izni</a>.</p>'],
      ['Sık sorulan sorular', faq([['DASK villanın tamamını karşılar mı?', 'Hayır. DASK yalnızca binayı ve azami 2.605.100 TL’ye kadar (Kasım 2026) karşılar; eşya ve havuz gibi kalemler kapsam dışıdır.'], ['Villada havuz sigortalanabilir mi?', 'Evet, konut sigortasında ayrıca yazdırılarak; poliçede açıkça yer almalıdır.'], ['Köydeki villada DASK yaptırabilir miyim?', 'Köy yerleşik alanlarındaki bazı yapılar DASK kapsamı dışındadır; bu durumda deprem güvencesi konut sigortasından alınır.']])],
      ['Kaynaklar', src([S_DASK, S_DASKK, S_HK])],
    ],
    end: 'Villa alırken poliçe ve tapu işlemlerini birlikte planlıyoruz.',
  },
  en: {
    t: 'Villa insurance in Turkey 2026: DASK earthquake cover, home insurance, pool',
    d: 'What compulsory DASK covers, the November 2026 limits, and which risks need home insurance (pool, contents, liability).',
    b: [
      ['Key points', ul(['DASK covers the building only, against earthquake, up to TRY 2,605,100 (Nov 2026), 2% deductible', 'Reinforced-concrete rate: TRY 12,288 per m²', 'Some village buildings fall outside DASK; earthquake cover then comes from home insurance', 'Home insurance: fire, water damage, theft, storm, pool and garden walls (named explicitly), third-party liability', 'Declare short-term letting to your insurer'])],
      ['Sources', src([S_DASK, S_DASKK])],
    ],
    end: 'We plan insurance and title deed together when you buy.',
  },
  ru: {
    t: 'Страхование виллы в Турции 2026: DASK, имущество, бассейн',
    d: 'Что покрывает обязательный DASK, лимиты ноября 2026 и какие риски нужно страховать отдельно.',
    b: [
      ['Главное', ul(['DASK покрывает только здание от землетрясения, до 2 605 100 TRY (ноябрь 2026)', 'Ставка для бетонных домов: 12 288 TRY за м²', 'Бассейн, имущество и ответственность — в отдельном полисе', 'Сдачу в аренду нужно указать страховщику'])],
      ['Источники', src([S_DASK])],
    ],
    end: 'Страховку и тапу планируем вместе.',
  },
};
