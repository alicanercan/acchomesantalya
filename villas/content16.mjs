// ACC VILLAS blog paketi 1 (05.12.2026): havuz/ruhsat/iskân, müstakil tapu vs site villası, villanın yıllık gideri,
// villada kısa dönem kiralama izni (7464), villada deprem güvenliği. TR/EN/RU. Kaynaklar yazı sonunda.
// Kurallar: fiyat artışı / getiri vaadi yok; uydurma rakam yok; yasal bilgiler genel çerçevede.
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const ol = (a) => `<ol>${a.map((x) => `<li>${x}</li>`).join('')}</ol>`;
const faq = (a) => a.map(([q, x]) => `<h3>${q}</h3><p>${x}</p>`).join('');
const src = (a) => `<ol class="srcs">${a.map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`).join('')}</ol>`;
const tb = (h, r) => `<div class="tblw"><table><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map((x) => `<tr>${x.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const NOTE = { tr: '<p class="note">Genel bilgilendirmedir; hukuki, vergisel veya teknik danışmanlık yerine geçmez.</p>', en: '<p class="note">General information, not legal, tax or engineering advice.</p>', ru: '<p class="note">Общая информация, не юридическая и не техническая консультация.</p>' };
const MAIN = 'https://acchomesantalya.com';

const S_KMK = ['https://www.lexpera.com.tr/mevzuat/kanunlar/kat-mulkiyeti-kanunu-634/18', '634 sayılı Kat Mülkiyeti Kanunu'];
const S_PAIY = ['https://www.alomaliye.com/2021/07/11/planli-alanlar-imar-yonetmeligi-11-07-2021/', 'Planlı Alanlar İmar Yönetmeliği değişikliği (11.07.2021, açık havuzlar)'];
const S_ABB = ['https://www.lexpera.com.tr/mevzuat/yonetmelikler/antalya-buyuksehir-belediyesi-imar-yonetmeligi-1', 'Antalya Büyükşehir Belediyesi İmar Yönetmeliği'];
const S_7464 = ['https://www.harbiyehukuk.com/airbnb-yasasi/', '7464 sayılı Kanun ve 2026 idari para cezaları (Harbiye Hukuk)'];
const S_KTB = ['https://istanbul.ktb.gov.tr/Eklenti/130313,kilavuzpdf.pdf', 'Kültür ve Turizm Bakanlığı, Turizm Amaçlı Kiralanan Konut İzin Belgesi Kılavuzu'];
const S_MUG = ['https://mugla.ktb.gov.tr/Eklenti/120141,konutlarin-turizm-amacli-kiralanmasi-sunumpdf.pdf', 'Muğla İl Kültür ve Turizm Müdürlüğü sunumu (müstakil ev ve villalarda muvafakat)'];
const S_AYM = ['https://normkararlarbilgibankasi.anayasa.gov.tr/Dosyalar/Kararlar/KararPDF/K.2025-275.nrm.pdf', 'Anayasa Mahkemesi E.2025/147, K.2025/275 (site içindeki müstakil konutlarda oybirliği şartı)'];
const S_EV = ['https://www.pwc.com.tr/tr/hizmetlerimiz/vergi/vergi-portali/pratik-bilgiler/oranlar/emlak-vergisi-oranlari.html', 'PwC, emlak vergisi oranları'];
const S_EV26 = ['https://www.ntv.com.tr/ntvpara/emlak-vergisinde-bu-ayrintiya-dikkat-2026da-emlak-vergisi-nasil-odenecek-1701851', 'NTV, 2026 emlak vergisi üst sınır düzenlemesi'];
const S_AFAD = ['https://tdth.afad.gov.tr/', 'AFAD Türkiye Deprem Tehlike Haritası (e-Devlet ile giriş)'];
const S_TBDY = ['https://dergipark.org.tr/en/download/article-file/739378', '2019 Türkiye Bina Deprem Yönetmeliği değerlendirmesi (DergiPark)'];
const S_TH = ['https://thinkhazard.org/en/report/3024-turkey-antalya/EQ', 'ThinkHazard (Dünya Bankası/GFDRR), Antalya deprem tehlikesi'];
const S_MTA = ['https://www.milligazete.com.tr/antalya-deprem-fay-hatti-haritasi-2026-deprem-tehlikesi-tasiyan-ilceler-ve-mta-diri-fay-sorgulama-ekrani', 'MTA 2026 Diri Fay Haritası ve AFAD sorgulama (Milli Gazete)'];

export const POOL_PERMIT_POST = {
  cat: 'hukuk', date: '2026-12-05', img: 'sonsuzluk-havuzu',
  slug: 'havuzlu-villa-alirken-ruhsat-iskan-kontrolu', slugEn: 'buying-a-villa-with-pool-permits-checklist', slugRu: 'villa-s-bassejnom-razreshenija-proverka',
  tr: {
    t: 'Havuzlu villa alırken ruhsat, havuz ve iskân kontrolü: 12 maddelik liste',
    d: 'Antalya’da havuzlu villa alırken yapı ruhsatı, iskân, havuzun projede olup olmadığı, ek yapılar, tapu niteliği ve kredi açısından kontrol edilecek 12 madde.',
    b: [
      ['Neden önemli?', '<p>Antalya’da villaların önemli bir kısmında ilk proje ile bugünkü durum aynı değil: sonradan yapılan havuzlar, kapatılan teraslar, çatı katları, bahçe evleri. Bu değişiklikler ruhsata işlenmemişse imar aykırılığı oluşur; kredi, sigorta, yeniden satış ve hatta yıkım kararı gibi sonuçlar doğabilir. Villayı almadan önce “gördüğünüz villa” ile “kâğıttaki villa”nın aynı olduğunu doğrulamak gerekir.</p>'],
      ['1. Tapu niteliği', ul(['Tapuda <b>“arsa üzerinde villa / kargir ev / betonarme bina”</b> gibi bir yapı niteliği yazmalı. “Tarla”, “bağ”, “zeytinlik” üzerindeki villalar imarsız alanda olabilir.', 'Müstakil tapu mu, kat mülkiyetli site villası mı, hisseli mi? Ayrıntı: <a href="/blog/mustakil-tapu-mu-site-villasi-mi/">müstakil tapu mu, site villası mı</a>.'])],
      ['2. Yapı ruhsatı ve onaylı proje', ul(['Belediyenin imar biriminden <b>onaylı mimari projeyi</b> isteyin. Kat sayısı, brüt alan, bodrum, çatı ve havuz projede gösterilmeli.', 'Planlı Alanlar İmar Yönetmeliği ve Antalya Büyükşehir İmar Yönetmeliği havuzu bahçe mesafeleri ve güvenlik şartlarıyla düzenler; havuzun yerini ve boyutunu projeyle karşılaştırın.'])],
      ['3. İskân (yapı kullanma izni)', ul(['İskân, villanın projeye uygun tamamlandığını gösterir. İskânsız villada kalıcı elektrik, su ve doğalgaz aboneliği ile konut kredisi zorlaşır.', 'Projede olmayan havuz ya da ek yapı varsa iskân alınmış olsa bile sonradan aykırılık oluşmuş olabilir.'])],
      ['4. Havuza özel kontroller', ul(['Havuzun projede ve iskân ekinde yer alıp almadığı', 'Su yalıtımı, sızıntı ve makine dairesi durumu; pompa ve filtre yaşı', 'Havuz suyu bağlantısı ve atık su tahliyesinin nereye yapıldığı (kanalizasyon/foseptik)', 'Ortak havuzlu sitede bakım payının yönetim planındaki dağılımı', 'Çocuklar için çit veya kapak gibi güvenlik önlemleri'])],
      ['5. Ek yapılar', ul(['Bahçe evi, kış bahçesi, pergola, kapalı otopark, çatı katı: projede yoksa ruhsatsızdır.', 'Ruhsatsız ek yapı için satıcıyla fiyat ve sorumluluğu yazılı netleştirin.'])],
      ['6. Altyapı', ul(['Kanalizasyon bağlantısı mı, foseptik mi? Döşemealtı gibi bölgelerde yeni şebeke çalışmalarını kontrol edin.', 'Yol durumu, kadastral yol cephesi, elektrik trafosu kapasitesi'])],
      ['7–12. Tapu, borç ve belge', ol(['Takyidat: ipotek, haciz, şerh, irtifak hakkı', 'Emlak vergisi ve belediye borçları', 'Site aidatı ve yönetim planı', 'Zemin etüdü ve statik proje (<a href="/blog/villada-deprem-guvenligi-zemin-etudu/">villada deprem güvenliği</a>)', 'DASK poliçesi (alıcı adına yeni poliçe)', 'Varsa garanti belgeleri: yalıtım, pompa, klima, ısı pompası'])],
      ['ACC VILLAS ne yapıyor?', '<p>Portföyümüze aldığımız her villada tapu niteliğini, ruhsat ve iskânı, belediyedeki onaylı projeyi ve havuzun projede olup olmadığını kontrol ediyoruz; aykırılık varsa alıcıya baştan söylüyoruz. Masrafları <a href="/araclar/tapu-harci-ve-alim-maliyeti/">alım maliyeti aracımızla</a> görebilirsiniz.</p>' + NOTE.tr],
      ['Sıkça sorulan sorular', faq([['Villa havuzu için ruhsat gerekir mi?', 'Havuz, imar mevzuatına göre projede gösterilmesi gereken bir yapı unsurudur. Ruhsat ve iskân eklerinde yer almayan havuz imar aykırılığı sayılabilir; belediyeden onaylı projeyi isteyin.'], ['İskânsız villa alınır mı?', 'Alınabilir ama kredi, abonelik ve yeniden satış zorlaşır. Neden iskân alınamadığını öğrenmeden karar vermeyin.'], ['Tarla üzerindeki villa güvenli mi?', 'İmarsız alanda yapılmış olabilir. Tapu niteliği, imar durumu ve yapının ruhsatı mutlaka kontrol edilmelidir.']])],
      ['Kaynaklar', src([S_PAIY, S_ABB, S_KMK])],
    ],
    end: 'Bir villanın ruhsat ve iskân durumunu birlikte kontrol etmek için bize yazın.',
  },
  en: {
    t: 'Buying a villa with a pool in Antalya: permits, pool and occupancy checklist',
    d: 'A 12-point checklist for villa buyers in Antalya: building permit, occupancy permit, whether the pool is in the approved plans, annexes, title type and mortgage issues.',
    b: [
      ['Why it matters', '<p>Many villas in Antalya differ from their approved plans: pools added later, enclosed terraces, roof floors, garden houses. Unregistered changes can affect mortgages, insurance, resale and, in the worst case, lead to demolition orders.</p>'],
      ['The checklist', ol(['Title type: a building on zoned land, not a “field” or “olive grove”', 'Approved architectural plans from the municipality, including the pool', 'Occupancy permit (iskân)', 'Pool: in the plans, waterproofing, pump room, drainage, shared pool costs', 'Annexes: garden houses, roof floors, enclosed areas', 'Infrastructure: sewer or septic, road frontage, power capacity', 'Encumbrances on the deed', 'Property tax and municipal debts', 'Management plan and fees (complexes)', 'Soil survey and structural plans', 'New DASK policy in the buyer’s name', 'Warranties for insulation, pumps, heat pumps'])],
      ['Our approach', '<p>We check title, permits, approved plans and the pool for every villa we list. See costs in our <a href="/en/tools/title-deed-fee-and-buying-costs/">buying cost calculator</a>.</p>' + NOTE.en],
      ['Sources', src([S_PAIY, S_ABB])],
    ],
    end: 'Write to us to check a villa’s permits together.',
  },
  ru: {
    t: 'Покупка виллы с бассейном в Анталии: разрешения, бассейн и искан',
    d: 'Чек-лист из 12 пунктов: разрешение на строительство, искан, есть ли бассейн в проекте, пристройки, тип тапу и ипотека.',
    b: [
      ['Чек-лист', ol(['Тип тапу: здание на земле под застройку, а не «поле»', 'Утверждённый проект в муниципалитете, включая бассейн', 'Искан (разрешение на эксплуатацию)', 'Бассейн: гидроизоляция, техпомещение, слив', 'Пристройки и надстройки', 'Канализация или септик, дорога', 'Обременения', 'Долги по налогам', 'Устав комплекса и сборы', 'Геология и статический проект', 'Новый полис DASK', 'Гарантии на оборудование'])],
      ['Как мы работаем', '<p>Проверяем тапу, разрешения и проект каждой виллы. <a href="/ru/kalkulyatory/poshlina-tapu-i-rashody/">Калькулятор расходов</a>.</p>' + NOTE.ru],
    ],
    end: 'Напишите нам — проверим виллу вместе.',
  },
};

export const TITLE_TYPE_POST = {
  cat: 'hukuk', date: '2026-12-05', img: 'tas-setli-bahce',
  slug: 'mustakil-tapu-mu-site-villasi-mi', slugEn: 'detached-title-or-villa-in-a-complex', slugRu: 'otdelnoe-tapu-ili-villa-v-komplekse',
  tr: {
    t: 'Müstakil tapulu villa mı, site içindeki villa mı? Farklar, riskler ve kime uygun',
    d: 'Antalya’da müstakil tapulu villa ile kat mülkiyetli site villasını tapu, yönetim, aidat, kısa dönem kiralama, tadilat ve yeniden satış açısından karşılaştırıyoruz.',
    b: [
      ['İki farklı mülkiyet', '<p>Antalya’da villalar iki temel yapıda satılır. <b>Müstakil tapulu villada</b> arsa ve üzerindeki yapı tamamen size aittir. <b>Site villasında</b> ise birden fazla villa tek bir parsel üzerinde kat mülkiyeti ya da kat irtifakıyla bağımsız bölüm olarak kayıtlıdır; bahçe, havuz, yol gibi alanlar ortak ya da tahsisli olabilir ve Kat Mülkiyeti Kanunu ile yönetim planı uygulanır.</p>'],
      ['Karşılaştırma', tb(['', 'Müstakil tapu', 'Site villası (kat mülkiyeti)'], [['Arsa', 'Tamamı sizin', 'Arsa payı kadar'], ['Karar alma', 'Tek başınıza', 'Kat malikleri kurulu ve yönetim planı'], ['Aidat', 'Yok; tüm giderler sizde', 'Güvenlik, ortak havuz, peyzaj için aidat'], ['Güvenlik', 'Kendi önleminiz', 'Genellikle site güvenliği'], ['Tadilat ve ek yapı', 'İmar mevzuatına uygunsa siz karar verirsiniz', 'Ortak alanlarda ve dış cephede kurul kararı gerekir'], ['Kısa dönem kiralama', 'Kat maliki muvafakati aranmaz; izin belgesi gerekir', 'Mevzuat oybirliği şartı arar; uygulamayı yönetim planı ve güncel karar belirler'], ['Yeniden satış', 'Arazi değeri ve imar potansiyeli öne çıkar', 'Site imkânları ve yönetim kalitesi öne çıkar']])],
      ['Kime hangisi?', ul(['<b>Müstakil tapu:</b> mahremiyet, geniş bahçe ve kendi kararını verme özgürlüğü isteyenler; ileride ek yapı veya imar potansiyeli arayanlar.', '<b>Site villası:</b> güvenlik, ortak havuz ve bakımı başkasına bırakmak isteyenler; yılın bir kısmını yurt dışında geçirenler; çocuklu aileler.'])],
      ['Site villasında okumanız gereken belge: yönetim planı', ul(['Ortak giderlerin nasıl paylaşıldığı (arsa payı, m² veya eşit)', 'Bahçe ve havuzun ortak mı, tahsisli mi olduğu', 'Evcil hayvan, kısa dönem kiralama, tadilat kuralları', 'Profesyonel yönetim şirketi mi, malik yönetimi mi?'])],
      ['Hisseli villaya dikkat', '<p>Tek parsel üzerinde kat mülkiyeti kurulmadan, hisseli tapuyla satılan villalarda hangi villanın kime ait olduğu tapuda yazmaz; satış ve kredi zorlaşır, ortaklığın giderilmesi davası riski doğar. Bu tür villalarda alımdan önce mutlaka hukuki inceleme yaptırın. Terimler için <a href="' + MAIN + '/blog/tapu-terimleri-sozlugu/" target="_blank" rel="noopener">tapu terimleri sözlüğümüze</a> bakabilirsiniz.</p>'],
      ['Sonuç', '<p>İkisinin de doğrusu yok; yaşam biçiminize uygun olanı var. Portföyümüzdeki <a href="/satilik-villalar/">satılık villaları</a> tapu türüne göre filtreleyip sizinle karşılaştırıyoruz.</p>' + NOTE.tr],
      ['Sıkça sorulan sorular', faq([['Site içindeki villada aidat zorunlu mu?', 'Evet. Kat mülkiyetine tabi sitelerde ortak giderlere katılım zorunludur; payınız yönetim planına göre belirlenir.'], ['Müstakil tapulu villada kısa dönem kiralama izni için komşu onayı gerekir mi?', 'Kültür ve Turizm Bakanlığı uygulamasına göre müstakil ev ve villalarda kat maliki muvafakati aranmaz; yine de izin belgesi alınması zorunludur.'], ['Hisseli tapulu villa alınır mı?', 'Risklidir. Hangi villanın kime ait olduğu tapuda yazmaz; satış ve kredi zorlaşır. Alımdan önce hukuki inceleme yaptırın.']])],
      ['Kaynaklar', src([S_KMK, S_MUG])],
    ],
    end: 'Size hangi tapu yapısının uyduğunu birlikte değerlendirelim.',
  },
  en: {
    t: 'Detached title or a villa in a complex? Differences, risks and who each suits',
    d: 'Comparing a detached-title villa with a condominium villa in a complex in Antalya: title, management, fees, short-term letting, alterations and resale.',
    b: [
      ['Two ownership structures', '<p>With a <b>detached title</b>, the land and house are entirely yours. In a <b>complex</b>, several villas sit on one plot as independent units under the Condominium Law and a management plan.</p>'],
      ['Comparison', tb(['', 'Detached title', 'Villa in a complex'], [['Land', 'All yours', 'Your land share'], ['Decisions', 'Yours alone', 'Owners’ board and management plan'], ['Fees', 'None; you pay everything', 'Security, shared pool, landscaping'], ['Short-term letting', 'No neighbour consent needed; licence required', 'Unanimity rule applies; check the plan'], ['Resale', 'Land and zoning potential', 'Facilities and management quality']])],
      ['Avoid shared-title villas', '<p>Villas sold on a shared title without condominium registration do not show which villa belongs to whom; sales and mortgages are harder. Get legal advice first.</p>' + NOTE.en],
      ['Sources', src([S_KMK, S_MUG])],
    ],
    end: 'Let us help you choose the right structure.',
  },
  ru: {
    t: 'Отдельное тапу или вилла в комплексе: разница и риски',
    d: 'Сравнение виллы с отдельным тапу и виллы в комплексе: право собственности, управление, сборы, краткосрочная аренда, перепродажа.',
    b: [
      ['Сравнение', tb(['', 'Отдельное тапу', 'Вилла в комплексе'], [['Земля', 'Вся ваша', 'Доля земли'], ['Решения', 'Только вы', 'Собрание собственников'], ['Сборы', 'Нет', 'Охрана, бассейн, озеленение'], ['Краткосрочная аренда', 'Согласие соседей не нужно, нужна лицензия', 'Правило единогласия']])],
      ['Осторожно', '<p>Виллы на долевом тапу без кондоминиума — риск. Проконсультируйтесь с юристом.</p>' + NOTE.ru],
    ],
    end: 'Поможем выбрать.',
  },
};

export const VILLA_COSTS_POST = {
  cat: 'rehber', date: '2026-12-05', img: 'havuza-acilan-salon',
  slug: 'villanin-yillik-gideri-aidat-havuz-vergi', slugEn: 'annual-running-costs-of-a-villa-in-antalya', slugRu: 'ezhegodnye-rashody-na-villu-v-antalii',
  tr: {
    t: 'Antalya’da villanın yıllık gideri: emlak vergisi, DASK, havuz, bahçe, enerji ve aidat',
    d: 'Villa alırken satış fiyatı kadar yıllık işletme gideri de önemli. Emlak vergisi oranı, DASK, havuz ve bahçe bakımı, enerji, sigorta ve site aidatı kalemlerini ve nasıl düşürüleceğini anlattık.',
    b: [
      ['Neden önce gideri hesaplamalı?', '<p>Bir villanın maliyeti tapu günü bitmez. Havuz, bahçe, enerji, vergi ve sigorta her yıl tekrar eder. Bu kalemleri satın almadan önce kalem kalem çıkarmak, hem bütçenizi korur hem de villalar arasında doğru karşılaştırma yapmanızı sağlar.</p>'],
      ['Kalem kalem yıllık giderler', tb(['Kalem', 'Nasıl belirlenir?', 'Not'], [['Emlak vergisi', 'Belediyenin belirlediği vergi değeri × oran. Antalya büyükşehir sınırlarında konut için oran <b>binde 2</b>.', '2026’da vergi değeri, 2025 değerinin en fazla 3 katına kadar artabildi; sonraki yıllarda yeniden değerleme oranında artar. Mart ve Kasım’da iki taksit.'], ['DASK (zorunlu deprem sigortası)', 'Yapı tarzı, brüt m² ve bölgeye göre.', 'Daireler için ortalama 2.000–5.000 TL; geniş villalarda daha yüksek olabilir.'], ['Konut sigortası', 'Bina, eşya ve havuz/ekipman bedeline göre.', 'İsteğe bağlı ama önerilir; DASK yalnızca depremi kapsar.'], ['Havuz bakımı', 'Havuz hacmi, kullanım süresi, kimyasal ve pompa enerjisi.', 'Haftalık bakım hizmeti, kimyasal ve pompa elektriği ayrı kalemlerdir.'], ['Bahçe ve peyzaj', 'Bahçe alanı, bitki türü, sulama sistemi.', 'Akdeniz iklimine uygun bitki seçimi su ve bakımı azaltır.'], ['Enerji', 'İklimlendirme, havuz pompası, sıcak su.', 'Yalıtım, ısı pompası ve güneş enerjisi faturayı belirgin düşürebilir.'], ['Site aidatı', 'Yönetim planına göre arsa payı, m² ya da eşit.', 'Sadece site villalarında; güvenlik ve ortak havuzu kapsar.'], ['Bakım-onarım payı', 'Yapının yaşı ve malzeme kalitesi.', 'Çatı, dış cephe boyası, yalıtım ve ekipman yenileme için her yıl pay ayırın.']])],
      ['Değerli konut vergisi', '<p>Vergi değeri belirli eşiğin üzerindeki konutlar için ayrıca değerli konut vergisi gündeme gelebilir. Eşik her yıl yeniden belirlenir; yüksek değerli villalarda mali müşavirinizle kontrol edin.</p>'],
      ['Giderleri düşürmenin yolları', ul(['Havuzda değişken devirli pompa ve havuz örtüsü', 'Damla sulama ve kuraklığa dayanıklı Akdeniz bitkileri', 'Çatı ve dış cephe yalıtımı; ısı pompası', 'Çatıya güneş paneli (izin ve proje şartlarına uygun)', 'Site villasında yönetim bütçesini ve aidat dağılımını okuyarak karar vermek'])],
      ['Kiraya verilecekse', '<p>Villayı kiraya vermeyi düşünüyorsanız kimin hangi gideri ödeyeceği sözleşmede yazılmalı: emlak vergisi ve DASK ev sahibinde, kullanım giderleri ve günlük havuz bakımı genellikle kiracıdadır. Ayrıntı: <a href="/villami-kiraya-ver/">villamı kiraya vermek</a>.</p>' + NOTE.tr],
      ['Sıkça sorulan sorular', faq([['Antalya’da villanın emlak vergisi nasıl hesaplanır?', 'Belediyenin belirlediği vergi değeri, büyükşehir sınırlarında konut için binde 2 oranıyla çarpılır. Vergi Mart ve Kasım aylarında iki taksitte ödenir.'], ['Villa için DASK ne kadar?', 'Yapı tarzı, m² ve bölgeye göre değişir. Daireler için ortalama 2.000–5.000 TL’dir; geniş villalarda daha yüksek olabilir. Kesin tutarı sigorta şirketinden alın.'], ['Havuz bakımı kimin sorumluluğunda?', 'Müstakil villada malikin; site villasında ortak havuz aidatla karşılanır. Kiralamada sözleşmeyle belirlenir.']])],
      ['Kaynaklar', src([S_EV, S_EV26])],
    ],
    end: 'Bir villanın yıllık gider tablosunu birlikte çıkaralım; bize yazın.',
  },
  en: {
    t: 'Annual running costs of a villa in Antalya: property tax, DASK, pool, garden, energy and fees',
    d: 'Property tax rate, earthquake insurance, pool and garden upkeep, energy, insurance and complex fees: the yearly costs of owning a villa in Antalya and how to reduce them.',
    b: [
      ['Cost items', tb(['Item', 'How it is set', 'Note'], [['Property tax', 'Municipal tax value × 0.2% in metropolitan Antalya', 'Paid in March and November'], ['DASK', 'Construction type, size and area', 'Flats average TRY 2,000–5,000; larger villas more'], ['Home insurance', 'Building and contents value', 'Recommended; DASK covers earthquakes only'], ['Pool', 'Service, chemicals, pump power', 'Variable-speed pumps and covers help'], ['Garden', 'Area, plants, irrigation', 'Mediterranean plants need less water'], ['Energy', 'Cooling, pool pump, hot water', 'Insulation, heat pumps, solar'], ['Complex fees', 'Management plan', 'Only in complexes'], ['Maintenance reserve', 'Age and quality', 'Roof, facade, equipment']])],
      ['If you let it', '<p>Agree who pays what in the lease. See <a href="/en/let-your-villa/">letting your villa</a>.</p>' + NOTE.en],
      ['Sources', src([S_EV, S_EV26])],
    ],
    end: 'Ask us for a cost sheet for any villa.',
  },
  ru: {
    t: 'Ежегодные расходы на виллу в Анталии: налог, DASK, бассейн, сад, энергия',
    d: 'Налог на недвижимость, страховка DASK, обслуживание бассейна и сада, энергия и сборы комплекса.',
    b: [
      ['Статьи расходов', tb(['Статья', 'Как считается'], [['Налог на недвижимость', 'Кадастровая стоимость × 0,2% в Анталии'], ['DASK', 'Тип и площадь; для квартир в среднем 2 000–5 000 TRY'], ['Бассейн', 'Обслуживание, химия, электричество насоса'], ['Сад', 'Площадь, полив'], ['Энергия', 'Кондиционирование, насос, горячая вода'], ['Сборы комплекса', 'По уставу']])],
      ['Если сдаёте', '<p><a href="/ru/sdat-villu/">Сдать виллу</a>.</p>' + NOTE.ru],
    ],
    end: 'Подготовим смету расходов по вилле.',
  },
};

export const STR_PERMIT_POST = {
  cat: 'kiralama', date: '2026-12-05', img: 'teras-dag-manzarasi',
  slug: 'villada-kisa-donem-kiralama-izni-2026', slugEn: 'short-term-villa-rental-licence-turkey-2026', slugRu: 'razreshenie-na-posutochnuyu-arendu-villy-2026',
  tr: {
    t: 'Villada kısa dönem (günlük) kiralama izni 2026: 7464 sayılı Kanun, başvuru ve cezalar',
    d: 'Villanızı 100 günden kısa süreli kiraya vermek için Kültür ve Turizm Bakanlığı izin belgesi zorunlu. Müstakil villada komşu onayı gerekir mi, site villasında durum ne, 2026 cezaları ne kadar?',
    b: [
      ['Kısaca', '<p>Bir konutu, villa dahil, tek seferde <b>100 gün veya daha kısa</b> süreyle turizm amaçlı kiraya vermek için kiralama sözleşmesinden önce Kültür ve Turizm Bakanlığı’ndan <b>izin belgesi</b> alınması zorunlu (7464 sayılı Kanun m. 3). 100 günden uzun kiralamalar bu kanuna değil, Türk Borçlar Kanunu’nun genel kira hükümlerine tabi.</p>'],
      ['Müstakil villa mı, site villası mı?', ul(['<b>Müstakil ev ve villalar:</b> Bakanlık uygulamasına göre kat maliki muvafakati aranmaz; izin belgesi yine zorunludur.', '<b>Kat mülkiyetli binalar ve siteler:</b> Kanun, izin belgesine konu bağımsız bölümün bulunduğu binadaki tüm kat maliklerinin <b>oybirliğiyle</b> karar almasını şart koşar. Genel kurulda katılanların oybirliği ya da yönetim planındaki izin maddesi yeterli sayılmıyor.', 'Site içindeki müstakil villalarda bu şartın nasıl uygulanacağı Anayasa Mahkemesi’ne taşındı (E.2025/147, K.2025/275). Başvurmadan önce güncel uygulamayı Antalya İl Kültür ve Turizm Müdürlüğü’nden teyit edin.'])],
      ['Başvuru adımları', ol(['Tapu bilgileri ve kimlikle Bakanlığın e-Devlet üzerinden başvuru ekranına girin.', 'Gerekli belgeleri yükleyin: tapu, gerekiyorsa kat malikleri kararı, vergi kaydı.', 'Başvuru incelenir; uygun görülürse izin belgesi ve konuta asılacak plaket verilir.', 'İzin numarasını tüm ilanlarda (platformlar dahil) kullanın; misafirleri kimlik bildirim sistemine kaydedin.', 'Elde edilen geliri vergi dairesine beyan edin.'])],
      ['2026 idari para cezaları', tb(['İhlal', '2026 tutarı'], [['İzin belgesi olmadan kiralama (ilk tespit)', '180.617 TL'], ['Verilen 15 günlük süreye rağmen faaliyete devam', '903.088 TL']]) + '<p>Platformlar (aracı hizmet sağlayıcılar) izin belgesi olmayan konutların ilanlarına da yaptırımla karşılaşıyor.</p>'],
      ['Vergi', '<p>Kısa dönem kiralama geliri beyan edilir. Konut kira geliri istisnası ve gider yöntemleri için <a href="' + MAIN + '/blog/kira-geliri-vergisi-2026-beyanname-istisna/" target="_blank" rel="noopener">kira geliri vergisi 2026 rehberimize</a> bakın; faaliyetin niteliğine göre ticari kazanç sayılma ihtimalini mali müşavirinizle değerlendirin.</p>'],
      ['Uzun dönem alternatifi', '<p>İzin, misafir yönetimi ve temizlik yükünü istemeyen villa sahipleri için uzun dönem kiralama daha sade bir yol. ACC VILLAS’ta ev sahibinden kiralama komisyonu alınmaz; fotoğraf ve ilan masrafı ACC’ye aittir. Mülk yönetimi isteğe bağlıdır ve ayrıca teklif edilir. Ayrıntı: <a href="/villami-kiraya-ver/">villamı kiraya vermek</a>.</p>' + NOTE.tr],
      ['Sıkça sorulan sorular', faq([['Villamı yazın günlük kiraya vermek için izin gerekir mi?', 'Evet. 100 gün veya daha kısa süreli turizm amaçlı kiralamada Kültür ve Turizm Bakanlığı izin belgesi zorunludur.'], ['Müstakil villada komşuların onayı gerekir mi?', 'Bakanlık uygulamasına göre müstakil ev ve villalarda kat maliki muvafakati aranmaz; site içindeki villalar için güncel uygulamayı İl Kültür ve Turizm Müdürlüğü’nden teyit edin.'], ['İzinsiz günlük kiralamanın cezası ne kadar?', '2026’da ilk tespitte 180.617 TL; verilen 15 günlük sürede faaliyete devam edilirse 903.088 TL.']])],
      ['Kaynaklar', src([S_KTB, S_MUG, S_7464, S_AYM])],
    ],
    end: 'Villanızı kısa ya da uzun dönem kiralamak için doğru yolu birlikte seçelim.',
  },
  en: {
    t: 'Short-term villa rental licence in Turkey 2026: Law 7464, application and fines',
    d: 'Letting a villa for 100 days or less requires a licence from the Ministry of Culture and Tourism. Neighbour consent, complexes, fines for 2026.',
    b: [
      ['In short', '<p>Letting a home, including a villa, for <b>100 days or less</b> for tourism requires a licence before any booking (Law 7464). Longer lets follow ordinary lease law.</p>'],
      ['Detached villa or complex?', ul(['Detached houses and villas: no neighbour consent required in Ministry practice; the licence is still mandatory.', 'Condominium buildings and complexes: unanimous consent of all owners in the building is required.', 'How the rule applies to detached villas inside complexes was taken to the Constitutional Court (2025/275); confirm current practice with the provincial directorate.'])],
      ['2026 fines', tb(['Breach', '2026'], [['Letting without a licence (first)', 'TRY 180,617'], ['Continuing after the 15-day notice', 'TRY 903,088']])],
      ['Long-term alternative', '<p>Our <a href="/en/let-your-villa/">letting service</a> charges landlords no letting fee.</p>' + NOTE.en],
      ['Sources', src([S_KTB, S_7464, S_AYM])],
    ],
    end: 'We help you choose between short- and long-term letting.',
  },
  ru: {
    t: 'Разрешение на посуточную аренду виллы в Турции 2026: закон 7464 и штрафы',
    d: 'Для сдачи виллы на срок до 100 дней нужна лицензия Министерства культуры и туризма. Согласие соседей, комплексы, штрафы 2026.',
    b: [
      ['Коротко', '<p>Сдача жилья, включая виллу, на <b>100 дней и меньше</b> требует лицензии до заключения договора (закон 7464).</p>'],
      ['Отдельная вилла или комплекс', ul(['Отдельные дома и виллы: согласие соседей не требуется, лицензия обязательна.', 'Комплексы: нужно единогласное решение всех собственников.'])],
      ['Штрафы 2026', tb(['Нарушение', 'Сумма'], [['Без лицензии', '180 617 TRY'], ['Продолжение после 15 дней', '903 088 TRY']])],
      ['Альтернатива', '<p><a href="/ru/sdat-villu/">Долгосрочная аренда</a> без комиссии для владельца.</p>' + NOTE.ru],
    ],
    end: 'Поможем выбрать формат аренды.',
  },
};

export const QUAKE_POST = {
  cat: 'rehber', date: '2026-12-05', img: 'havadan-dag-manzarasi',
  slug: 'villada-deprem-guvenligi-zemin-etudu', slugEn: 'earthquake-safety-villa-antalya', slugRu: 'sejsmobezopasnost-villy-v-antalii',
  tr: {
    t: 'Villada deprem güvenliği: zemin etüdü, yapı denetim, deprem yönetmeliği ve DASK',
    d: 'Antalya’da villa alırken deprem güvenliğini nasıl kontrol edersiniz? Yapım yılı ve yönetmelik, zemin etüdü, yapı denetim raporları, AFAD tehlike haritası, DASK ve uzman incelemesi.',
    b: [
      ['Antalya ve deprem', '<p>Türkiye’nin büyük bölümü deprem tehlikesi altında. Dünya Bankası destekli ThinkHazard, Antalya’yı deprem tehlikesi açısından “orta” sınıfta gösteriyor; ama asıl belirleyici olan bölge değil, <b>binanın kendisi ve oturduğu zemin</b>. Villalar az katlı olduğu için avantajlıdır; yine de yanlış zemin, eksik proje ya da sonradan yapılan değişiklikler riski artırır.</p>'],
      ['1. Yapım yılı ve yönetmelik', ul(['Türkiye’de bina deprem yönetmelikleri 1998, 2007 ve son olarak <b>2018 Türkiye Bina Deprem Yönetmeliği</b> (1 Ocak 2019’da yürürlüğe girdi) ile güncellendi.', '2019 sonrası yönetmelik, deprem tehlikesini konuma özel (koordinat bazlı) tanımlıyor. Ruhsat tarihi villanın hangi kurallarla tasarlandığını gösterir.'])],
      ['2. Zemin etüdü', ul(['Ruhsat dosyasındaki zemin etüdü raporunu belediyeden isteyin: zemin sınıfı, yeraltı suyu, sıvılaşma riski.', 'Dere yatakları, ova ve dolgu alanlarındaki villalarda zemin bilgisi özellikle önemli.'])],
      ['3. Yapı denetim ve proje', ul(['2001 sonrası yapılarda yapı denetim kuruluşu ve hakediş raporları vardır; firma adını ve iskân dosyasını kontrol edin.', 'Statik projeyi ve uygulamanın projeye uygunluğunu kontrol ettirin. Projede olmayan kat, kolon kesme ya da duvar kaldırma risklidir.'])],
      ['4. AFAD Türkiye Deprem Tehlike Haritası', '<p>e-Devlet ile <a href="https://tdth.afad.gov.tr/" target="_blank" rel="noopener nofollow">tdth.afad.gov.tr</a> adresine girip villanın konumu için deprem yer hareketi değerlerini görebilirsiniz. MTA’nın diri fay haritası da yakındaki fay hatlarını gösterir. Bu haritalar binanın dayanıklılığını değil, bölgenin tehlikesini gösterir.</p>'],
      ['5. Uzman incelemesi', ul(['Özellikle 2000 öncesi yapılarda inşaat mühendisine yerinde inceleme ve gerekirse karot (beton numunesi) testi yaptırın.', 'Riskli yapı tespiti, Çevre, Şehircilik ve İklim Değişikliği Bakanlığı’nca lisanslandırılmış kuruluşlarca yapılır.'])],
      ['6. DASK ve konut sigortası', '<p>Zorunlu deprem sigortası (DASK) yapıyı belirli bir limite kadar teminat altına alır; eşya ve limit üstü bina bedeli için ayrı konut sigortası gerekir. 5 Eylül 2026’dan itibaren satılan konutta alıcı tapudan önce kendi adına yeni poliçe yaptırır.</p>' + NOTE.tr],
      ['ACC VILLAS ne yapıyor?', '<p>Portföyümüzdeki villalarda ruhsat tarihini, iskânı ve projeye uygunluğu kontrol ediyor; alıcıların isteğiyle bağımsız mühendis incelemesini koordine ediyoruz. <a href="/blog/havuzlu-villa-alirken-ruhsat-iskan-kontrolu/">Ruhsat ve iskân kontrol listemize</a> de bakın.</p>'],
      ['Sıkça sorulan sorular', faq([['Villa apartmana göre depremde daha güvenli mi?', 'Az katlı olduğu için genellikle avantajlıdır; ama güvenliği zemin, proje ve uygulama kalitesi belirler.'], ['Bir villanın deprem raporunu nasıl öğrenirim?', 'Belediyedeki ruhsat dosyasından zemin etüdü ve statik projeyi isteyin; gerekirse lisanslı kuruluşa riskli yapı tespiti ya da mühendis incelemesi yaptırın.'], ['AFAD haritası binanın güvenli olduğunu gösterir mi?', 'Hayır. Harita bölgenin deprem tehlikesini gösterir; binanın dayanıklılığı zemin etüdü ve yapı incelemesiyle anlaşılır.']])],
      ['Kaynaklar', src([S_AFAD, S_TBDY, S_TH, S_MTA])],
    ],
    end: 'Bir villanın yapı ve zemin dosyasını birlikte inceleyelim.',
  },
  en: {
    t: 'Earthquake safety when buying a villa in Antalya: soil survey, inspections and DASK',
    d: 'How to check a villa’s earthquake safety in Antalya: construction year and code, soil survey, building inspection, AFAD hazard map, DASK and engineer inspection.',
    b: [
      ['Antalya and earthquakes', '<p>ThinkHazard rates Antalya’s earthquake hazard as medium. What matters most is the building and the ground beneath it.</p>'],
      ['Checklist', ol(['Permit date: the 2018 Turkish Building Earthquake Code applies from 1 January 2019', 'Soil survey in the permit file', 'Building inspection firm and reports (post-2001)', 'Structural plans and compliance', 'AFAD hazard map via e-Devlet', 'Engineer inspection and core tests for older buildings', 'DASK and home insurance'])],
      ['Our approach', '<p>We check permits and compliance and coordinate independent engineer inspections on request.</p>' + NOTE.en],
      ['Sources', src([S_AFAD, S_TBDY, S_TH])],
    ],
    end: 'Let us review a villa’s structural file together.',
  },
  ru: {
    t: 'Сейсмобезопасность виллы в Анталии: геология, надзор и DASK',
    d: 'Как проверить сейсмобезопасность виллы: год постройки и нормы, геологические изыскания, строительный надзор, карта AFAD, DASK.',
    b: [
      ['Чек-лист', ol(['Дата разрешения: нормы 2018 года действуют с 1 января 2019', 'Геология в деле разрешения', 'Отчёты строительного надзора', 'Статический проект', 'Карта AFAD через e-Devlet', 'Осмотр инженером', 'DASK и страховка'])],
      ['Как мы работаем', '<p>Проверяем разрешения и координируем независимый осмотр.</p>' + NOTE.ru],
    ],
    end: 'Изучим документы виллы вместе.',
  },
};
