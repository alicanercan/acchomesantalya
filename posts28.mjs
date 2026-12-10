// Blog paketi 3 / A (10.12.2026): Lara ev fiyatları, tapu masrafları 2026, Kundu ve turizm yolu, ekspertiz raporu, değerli konut vergisi 2026 (TR/EN/RU).
// Rakamlar kaynaklı. ACC portföy rakamları 10.12.2026 tarihli ilan fiyatlarıdır (gerçekleşen satış değildir, öyle yazıldı). Getiri / artış vaadi yok. Hizmet bedeli rakamı yok.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const U = (k, t) => `<a href="{{URL:${k}}}">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const SRC = (...a) => `<ol class="nsources">${a.join('')}</ol>`;
const TB = (head, rows) => `<div class="tblw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const NOTE = {
  tr: '<p class="nnote">Bu yazı genel bilgilendirme amaçlıdır, hukuki veya vergisel danışmanlık yerine geçmez. Somut durumunuz için avukatınıza ya da mali müşavirinize danışın.</p>',
  en: '<p class="nnote">General information only, not legal or tax advice.</p>',
  ru: '<p class="nnote">Общая информация, не юридическая и не налоговая консультация.</p>',
};
const ASK = {
  tr: '<p class="nnote">Tablodaki rakamlar ACC HOMES portföyündeki aktif ilanların istenen fiyatlarıdır (10.12.2026). Gerçekleşen satış ve kira bedelleri pazarlıkla değişebilir; örneklem küçük olan mahallelerde rakamlar yalnızca fikir verir.</p>',
  en: '<p class="nnote">Asking prices of active ACC HOMES listings (10 Dec 2026); final prices may differ. Small samples give only an indication.</p>',
  ru: '<p class="nnote">Цены объявлений из портфеля ACC HOMES (10.12.2026); итоговые цены могут отличаться.</p>',
};
const S_EP = L('https://www.emlakplatform.com.tr/tr/articles/konyaalti-vs-lara-property-investment', 'Emlakplatform, Konyaaltı mı Lara mı (Eylül 2026 ilan fiyatları, m² başına USD)');
const S_AMO = L('https://www.milligazete.com.tr/ev-alacaklar-dikkat-istanbulda-konutun-kendini-amorti-etme-suresi-degisti-iste-10-yilda-kazandiran-ilceler', 'Milli Gazete, konutun kendini amorti etme süresi raporu (2026)');
const S_492 = L('https://www.tahanci.av.tr/emlak-alim-satim-vergisi/', 'Av. Tahancı, emlak alım satım vergisi ve tapu harcı 2026 (492 sayılı Harçlar Kanunu m. 57, 63)');
const S_TKGM = L('https://www.tkgm.gov.tr/sites/default/files/2025-12/2026%20tarife%20ctv.pdf', 'TKGM, 2026 döner sermaye ücret tarifesi');
const S_AYB = L('https://ayboga.av.tr/tapu-harci-hesaplama-programi/', 'Av. Aybooğa, tapu harcı hesaplama 2026 (gösterge + ilave gösterge)');
const S_GOS = L('https://www.milligazete.com.tr/2027-tapu-harci-ne-kadar-olacak-1-3-ve-5-milyon-tllik-evlerin-masrafi-alici-ve-saticinin-odeyecegi-tutarlar', 'Milli Gazete, tapu masrafları ve Güvenli Ödeme Sistemi (1 Aralık 2026)');
const S_DASK = L('https://www.hemenhesap.com/hesap/dask-hesaplama', 'DASK hesaplama, Kasım 2026 m² bedeli ve azami teminat');
const S_DASKO = L('https://www.dask.gov.tr/en/tariffs-and-premiums', 'DASK, tarife ve primler');
const S_DEG = L('https://tkgm.gov.tr/sites/default/files/2024-07/2019-1%20Genelge.pdf', 'TKGM, 2019/1 sayılı Genelge (yabancılara satışta değerleme raporu)');
const S_DAB = L('https://www.tkgm.gov.tr/sites/default/files/2022-01/Do%CC%88viz%20bozdurma%20zorunlulug%CC%86u%20genelgesi.pdf', 'TKGM, döviz bozdurma zorunluluğu genelgesi (Döviz Alım Belgesi)');
const S_WIKI = L('https://en.wikipedia.org/wiki/Kundu,_Aksu', 'Wikipedia, Kundu, Aksu (mahalle, nüfus 2022)');
const S_OST = L('https://ostrovok.ru/hotel/turkey/kundu/', 'Ostrovok, Kundu otel adresleri (Kundu Mah. ve Kemerağzı Mah., Yaşar Sobutay Bulvarı)');
const S_YAN = L('https://yandex.com.tr/maps/org/kundu_sahil/124314740310/', 'Yandex Haritalar, Kundu Sahil (Aksu, Kemerağzı Mah.)');
const S_LTV = L('https://hesap.com/hesap-defteri/en-fazla-ne-kadar-konut-kredisi-cekebilirsin', 'hesap.com, BDDK kredi/değer oranları (29.01.2026 kararı) ve 19.11.2026 değişikliği');
const S_BDDK2 = L('https://www.alomaliye.com/?p=194593', 'Alomaliye, BDDK 19.11.2026 tarihli 11604 sayılı karar (iki ve üzeri konut)');
const S_DKV = L('https://www.alomaliye.com/2025/12/31/emlak-vergisi-kanunu-genel-tebligi-seri-no-88-2026-degerli-konut-vergisi/', 'Alomaliye, Emlak Vergisi Kanunu Genel Tebliği Seri No: 88 (2026 değerli konut vergisi)');
const S_TURMOB = L('https://www.turmob.org.tr/ekutuphane/download/4a93dae1-0cc4-430d-8c79-7de849c43e93', 'TÜRMOB, 2026 yılı değerli konut vergisi uygulaması');
const S_DKVM = L('https://www.milliyet.com.tr/7541501', 'Milliyet, değerli konut vergisi örnek hesap (2026)');
const S_DKVG = L('https://www.alomaliye.com/2026/02/12/degerli-konut-vergisi-rehberi-yayimlandi/', 'Alomaliye, GİB Değerli Konut Vergisi Rehberi');

export const POSTS28 = [
  // 1) Lara ev fiyatları
  {
    slug: 'lara-ev-fiyatlari-2026-mahalle-mahalle', cat: 'veri', date: '2026-12-10', icon: '📊',
    tr: {
      title: 'Lara Ev Fiyatları 2026: Fener, Şirinyalı, Güzeloba, Yeşilbahçe ve Çağlayan Mahalle Mahalle',
      seo: 'Lara Ev Fiyatları 2026: Mahalle Mahalle Satılık ve Kiralık',
      desc: 'Lara’da satılık ve kiralık daire fiyatları mahalle mahalle: Fener, Şirinyalı, Güzeloba, Yeşilbahçe, Çağlayan. Aralık 2026 ilan fiyatları, m² karşılaştırması ve fiyatı belirleyen 6 etken.',
      html: `
<p>Lara, Antalya’nın doğusunda Yeşilbahçe’den Kundu’ya uzanan, tek bir mahalle değil bir bölgenin adı. Bu yüzden “Lara’da ev kaç para?” sorusunun tek bir cevabı yok: Yeşilbahçe’de şehir içi bir 3+1 ile Fener’de denize yürüme mesafesindeki bir site dairesi arasında iki kat fark olabiliyor. Aşağıda portföyümüzdeki güncel ilanlardan çıkardığımız mahalle tablosunu ve fiyatı belirleyen etkenleri bulacaksınız.</p>
<h2>Lara’da satılık daire fiyatları (Aralık 2026)</h2>
${TB(['Mahalle', 'Aktif ilan', 'Fiyat aralığı', 'Ortanca fiyat', 'Ortanca m²'], [
  ['Fener', '8', '6,85 – 42 milyon TL', '24,3 milyon TL', '≈101 bin TL'],
  ['Şirinyalı', '7', '7 – 17,5 milyon TL', '12 milyon TL', '≈109 bin TL'],
  ['Güzeloba', '10', '4,3 – 13,5 milyon TL', '7,2 milyon TL', '≈90 bin TL'],
  ['Çağlayan', '3', '9,75 – 15,75 milyon TL', '11,5 milyon TL', '≈72 bin TL'],
  ['Yeşilbahçe', '3', '8,6 – 11,7 milyon TL', '11,6 milyon TL', '≈55 bin TL'],
])}
${ASK.tr}
<p>Daha geniş bir kıyas için: Eylül 2026 ilan verilerine göre Lara’yı da kapsayan Muratpaşa’da m² başına ortalama istenen fiyat yaklaşık 1.650 ABD doları, Konyaaltı’nda yaklaşık 2.200 ABD doları. Lara’nın sahil bandı Muratpaşa ortalamasının belirgin şekilde üzerinde, şehir içi kısmı ise ortalamaya yakın.</p>
<h2>Lara’da kiralık daire fiyatları</h2>
${TB(['Mahalle', 'Aktif ilan', 'Aylık kira aralığı', 'Ortanca'], [
  ['Fener', '4', '52 – 100 bin TL', '83,5 bin TL'],
  ['Güzeloba', '5', '27 – 50 bin TL', '40 bin TL'],
  ['Yeşilbahçe', '2', '47 – 65 bin TL', '56 bin TL'],
  ['Çağlayan', '2', '32 – 120 bin TL', '76 bin TL'],
])}
<p>Kiralıkta da tablo aynı: Fener’de eşyalı, site içi ve denize yakın daireler kirayı yukarı çekiyor; Güzeloba’da 1+1 ve 2+1’ler daha erişilebilir.</p>
<h2>Lara’da fiyatı belirleyen 6 etken</h2>
<ol>
<li><b>Deniz bandına uzaklık.</b> Lara Caddesi’nin sahil tarafı ile iç kısım arasında aynı metrekarede ciddi fark var.</li>
<li><b>Site ve sosyal alan.</b> Havuz, güvenlik ve otopark olan sitelerde hem fiyat hem aidat yüksek.</li>
<li><b>Bina yaşı ve deprem yönetmeliği.</b> 2007 öncesi yapılarda alıcılar daha temkinli; kentsel dönüşüm beklentisi de fiyatı etkiliyor.</li>
<li><b>Kat ve cephe.</b> Deniz veya falez manzarası, güney cephe ve ara kat primi taşıyor.</li>
<li><b>Oda tipi.</b> Güzeloba’da 1+1 yoğunluğu ortalamayı aşağı çekiyor; Fener’de 3+1 ve üstü baskın.</li>
<li><b>İskân ve tapu türü.</b> Kat mülkiyetli, iskânlı daireler kredi ve yabancı satışında daha kolay el değiştiriyor.</li>
</ol>
<h2>Mahallelere kısa bakış</h2>
<p><b>Fener:</b> Lara’nın en bilinen sahil mahallesi; falezler, plajlar ve yerleşik siteler. <b>Şirinyalı:</b> Fener’e komşu, yeni projelerin arttığı, metrekare fiyatı yüksek bir bölge. <b>Güzeloba:</b> Okullar ve aile yaşamı; 1+1’den 4+1’e geniş bir stok. <b>Yeşilbahçe:</b> Lara’nın girişi, şehir merkezine yakın, ulaşımı kolay. <b>Çağlayan:</b> Düden Şelalesi çevresi, geniş daireler. Mahalle mahalle yaşam ve ulaşım için ${B('lara-mahalleleri-rehberi', 'Lara mahalleleri rehberimize')} bakın.</p>
<h2>Güncel ilanlar</h2>
<p><a href="/lara-satilik-daire/">Lara satılık daire ilanları</a> · <a href="/lara-kiralik-daire/">Lara kiralık daire ilanları</a> · <a href="/fener-satilik-daire/">Fener satılık daire</a> · <a href="/guzeloba-satilik-daire/">Güzeloba satılık daire</a> · <a href="/sirinyali-satilik-daire/">Şirinyalı satılık daire</a> · <a href="/yesilbahce-satilik-daire/">Yeşilbahçe satılık daire</a></p>
<p>Evinizin bugünkü değerini merak ediyorsanız ${U('laraSell', 'Lara’da evimi satmak istiyorum')} sayfamızdan ücretsiz değerleme isteyebilirsiniz; aynı site ve sokaktaki emsallerle yazılı bir fiyat aralığı hazırlıyoruz. Lara’daki ofisimiz ACC Plaza, Yeşilbahçe’de. ${WA('WhatsApp’tan yazın')}.</p>
<h2>Kaynaklar</h2>${SRC(S_EP)}`,
      faq: [
        ['Lara’da 3+1 daire kaç para?', 'Aralık 2026 portföyümüzde Lara’daki 3+1 satılık daireler mahalleye göre yaklaşık 7 ile 25 milyon TL arasında; sahil bandındaki büyük siteler bu aralığın üzerine çıkabiliyor.'],
        ['Lara’nın en pahalı mahallesi hangisi?', 'İlan fiyatlarında m² başına en yüksek değerler Şirinyalı ve Fener’de; deniz bandına yakınlık en belirleyici etken.'],
        ['Lara’da kiralık daire ne kadar?', 'Portföyümüzde Güzeloba’da ortanca aylık kira 40 bin TL, Fener’de 83,5 bin TL. Eşya, site ve denize uzaklık kirayı belirliyor.'],
      ],
    },
    en: {
      title: 'Lara Property Prices 2026: Fener, Şirinyalı, Güzeloba, Yeşilbahçe and Çağlayan',
      seo: 'Lara Antalya Property Prices 2026 by Neighbourhood',
      desc: 'Apartment prices and rents in Lara, Antalya by neighbourhood: Fener, Şirinyalı, Güzeloba, Yeşilbahçe and Çağlayan. December 2026 asking prices and what drives them.',
      html: `
<p>Lara is a district, not a single neighbourhood, stretching from Yeşilbahçe to Kundu. Prices for the same size can differ twofold between an inland flat and a seafront complex.</p>
${TB(['Neighbourhood', 'Listings', 'Price range', 'Median'], [['Fener', '8', 'TRY 6.85m – 42m', 'TRY 24.3m'], ['Şirinyalı', '7', 'TRY 7m – 17.5m', 'TRY 12m'], ['Güzeloba', '10', 'TRY 4.3m – 13.5m', 'TRY 7.2m'], ['Çağlayan', '3', 'TRY 9.75m – 15.75m', 'TRY 11.5m'], ['Yeşilbahçe', '3', 'TRY 8.6m – 11.7m', 'TRY 11.6m']])}
${ASK.en}
<p>By September 2026 listing data, the average asking price is about USD 1,650/m² in Muratpaşa (which includes Lara) and about USD 2,200/m² in Konyaaltı. Median monthly rents in our listings: Güzeloba TRY 40k, Fener TRY 83.5k.</p>
<p>Main price drivers: distance to the seafront, complex facilities, building age, floor and view, unit type, and title/occupancy status. Ask us for a written valuation of your home. ${WA('WhatsApp us')}.</p>
<h2>Sources</h2>${SRC(S_EP)}`,
      faq: [['What is the most expensive part of Lara?', 'Şirinyalı and Fener have the highest asking prices per m², driven by proximity to the sea.']],
    },
    ru: {
      title: 'Цены на жильё в Ларе 2026: Фенер, Ширинъялы, Гюзелоба, Йешильбахче',
      seo: 'Цены на квартиры в Ларе (Анталия) 2026',
      desc: 'Цены на квартиры и аренду в Ларе по районам: Фенер, Ширинъялы, Гюзелоба, Йешильбахче, Чаглаян. Данные объявлений декабря 2026.',
      html: `
${TB(['Район', 'Объявлений', 'Диапазон', 'Медиана'], [['Фенер', '8', '6,85–42 млн TRY', '24,3 млн'], ['Ширинъялы', '7', '7–17,5 млн TRY', '12 млн'], ['Гюзелоба', '10', '4,3–13,5 млн TRY', '7,2 млн'], ['Чаглаян', '3', '9,75–15,75 млн TRY', '11,5 млн'], ['Йешильбахче', '3', '8,6–11,7 млн TRY', '11,6 млн']])}
${ASK.ru}
<p>По данным объявлений сентября 2026 средняя цена в Муратпаше (включая Лару) около 1 650 USD/м², в Коньяалты около 2 200 USD/м². Медианная аренда: Гюзелоба 40 тыс. TRY, Фенер 83,5 тыс. TRY в месяц. ${WA('Напишите нам')}.</p>
<h2>Источники</h2>${SRC(S_EP)}`,
      faq: [['Где в Ларе дороже всего?', 'В Ширинъялы и Фенере — из‑за близости к морю.']],
    },
  },
  // 2) Tapu harcı ve masraflar
  {
    slug: 'ev-alirken-tapu-harci-ve-masraflar-2026', cat: 'vergi', date: '2026-12-10', icon: '🧾',
    tr: {
      title: 'Ev Alırken Tapu Harcı ve Tüm Masraflar 2026: Harç, Döner Sermaye, DASK ve Ödeme',
      seo: 'Tapu Harcı 2026 ve Ev Alırken Tüm Masraflar',
      desc: 'Ev alırken kim ne öder? 2026’da tapu harcı (%2 + %2), döner sermaye, zorunlu deprem sigortası, yabancı alıcıda değerleme raporu ve döviz alım belgesi; örnek hesap ve sık yapılan hatalar.',
      html: `
<p>Bir evin fiyatı üzerinde anlaşmak işin yarısı; tapu günü ödenecek kalemleri önceden bilmek bütçe sürprizini önler. Aşağıda 2026’da Antalya’da bir konut alımında karşınıza çıkacak masrafları sırayla anlatıyoruz.</p>
<h2>1. Tapu harcı: alıcı %2, satıcı %2</h2>
<p>Harçlar Kanunu’na göre bedelli devirde tapu harcı, beyan edilen satış bedeli üzerinden alıcı ve satıcıdan ayrı ayrı binde 20 (%2) alınır; toplam %4’tür. 2026 için yürürlükte bir indirim kararı bulunmuyor. Taraflar harcın tamamını birinin ödemesi konusunda anlaşabilir; bu durumda sözleşmeye yazılmalıdır.</p>
<p><b>Önemli:</b> Harç, beyan edilen bedel ile emlak vergi değerinden yüksek olanı üzerinden hesaplanır. Tapuda gerçek bedelin altında beyan, ileride vergi ziyaı cezası, değer artışı kazancı vergisinde yüksek fark ve kredi ekspertizinde sorun yaratabilir. Gerçek bedeli beyan etmenizi öneriyoruz.</p>
<h2>2. Döner sermaye ücreti</h2>
<p>Tapu müdürlüğünün hizmet bedelidir, harçtan ayrıdır. TKGM’nin 2026 tarifesinde satış işlemi için gösterge 2.227 TL, ilave gösterge 307 TL’dir; tutar tapu müdürlüğünün yöresel katsayısıyla hesaplanır. Kesin tutar, randevu oluşturulduğunda Web Tapu’da görünür. Satış ve ipotek aynı gün yapılıyorsa iki işlem ücreti alınır.</p>
<h2>3. Zorunlu deprem sigortası (DASK)</h2>
<p>Tapuda satış işlemi için geçerli bir DASK poliçesi aranır. Teminat, brüt m² ile yapı tarzına göre belirlenen m² bedelinin çarpımıdır ve her ay güncellenir; Kasım 2026 itibarıyla betonarme yapılarda m² bedeli 12.288 TL, bir konut için azami teminat 2.605.100 TL. Prim, il ve deprem risk grubuna göre değişir. Teminatı aşan değer için isteğe bağlı konut sigortası yapılabilir.</p>
<h2>4. Krediyle alıyorsanız</h2>
<p>Banka ekspertiz ücreti, ipotek tesisi için ayrı döner sermaye ve kredi tahsis ücreti eklenir. Kredi tutarı satış fiyatına değil ekspertiz değerine ve enerji sınıfına göre belirlenir; ayrıntılar ${B('ekspertiz-raporu-nedir-nasil-okunur', 'ekspertiz raporu yazımızda')}.</p>
<h2>5. Yabancı alıcıysanız</h2>
<ul>
<li><b>Değerleme raporu:</b> Yabancılara satışta lisanslı bir değerleme kuruluşunun raporu aranır.</li>
<li><b>Döviz alım belgesi (DAB):</b> Satış bedelinin dövizden Türk lirasına çevrildiğini gösteren banka belgesi.</li>
<li><b>Vergi numarası ve tercüman:</b> Türkçe bilmeyen alıcı için yeminli tercüman bulunmalıdır. Ayrıntılar ${B('yabancilar-icin-vergi-numarasi-ve-banka-hesabi', 'vergi numarası ve banka hesabı rehberimizde')}.</li>
</ul>
<h2>6. Ödeme nasıl yapılmalı?</h2>
<p>1 Aralık 2026’dan itibaren tapuda isteğe bağlı Güvenli Ödeme Sistemi kullanılabiliyor; bedel, devir tamamlanınca satıcıya geçiyor. Ayrıntılar ${B('tapuda-guvenli-odeme-sistemi-2026', 'güvenli ödeme yazımızda')}. Kapora veriyorsanız ${B('kapora-geri-alinir-mi-ev-alim-satim', 'kapora sözleşmesine')} dikkat edin.</p>
<h2>Örnek hesap: 8 milyon TL’lik daire</h2>
${TB(['Kalem', 'Alıcı', 'Satıcı'], [['Tapu harcı (%2 + %2)', '160.000 TL', '160.000 TL'], ['Döner sermaye', 'Tarifeye göre (birkaç bin TL)', '—'], ['DASK', 'Poliçe primi (yüz m², risk grubuna göre)', 'Mevcutsa devredilir'], ['Ekspertiz (kredili ise)', 'Banka tarifesi', '—']])}
<h2>Alıcı ve satıcının ayrıca hazırlaması gerekenler</h2>
<ul>
<li>Emlak vergisi borcu olmadığına dair belediye yazısı (satıcı)</li>
<li>Aidat borcu olmadığına dair site yönetimi yazısı (satıcı)</li>
<li>Kimlik, fotoğraf ve varsa vekâletname</li>
<li>Gayrimenkul hizmet bedeli, yetki sözleşmesinde yazılı olarak belirtilir</li>
</ul>
<p>ACC HOMES’ta tapu öncesi tapu, imar, iskân, şerh ve ipotek kontrolünü yapıyor, masraf tablosunu yazılı olarak paylaşıyoruz. ${WA('WhatsApp’tan sorun')}.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_492, S_TKGM, S_AYB, S_DASK, S_DASKO, S_GOS, S_DEG, S_DAB)}`,
      faq: [
        ['2026’da tapu harcı ne kadar?', 'Beyan edilen satış bedelinin alıcı için %2’si, satıcı için %2’si; toplam %4. Harç, beyan edilen bedel ile emlak vergi değerinden yüksek olanı üzerinden alınır.'],
        ['Tapu harcını kim öder?', 'Kanuna göre alıcı ve satıcı ayrı ayrı %2 öder. Taraflar farklı paylaşımda anlaşabilir; bunu sözleşmeye yazmak gerekir.'],
        ['DASK olmadan tapu devri olur mu?', 'Hayır. Konut satışında tapu müdürlüğü geçerli bir zorunlu deprem sigortası poliçesi arar.'],
        ['Döner sermaye ücreti ne kadar?', '2026 tarifesinde satış için gösterge 2.227 TL ve ilave gösterge 307 TL; tutar tapu müdürlüğünün yöresel katsayısıyla hesaplanır ve randevuda görünür.'],
      ],
    },
    en: {
      title: 'Title Deed Fees and Buying Costs in Turkey 2026: Tax, DASK and Payment',
      seo: 'Title Deed Tax Turkey 2026: All Buying Costs',
      desc: 'Who pays what when buying property in Turkey in 2026: 2% + 2% title deed tax, registry fee, compulsory earthquake insurance, valuation report and FX certificate for foreigners.',
      html: `
<p>Title deed tax is 2% for the buyer and 2% for the seller on the declared price (4% in total), calculated on the higher of the declared price and the municipal tax value. Declaring less than the real price can lead to penalties later; we recommend declaring the real price.</p>
<ul>
<li><b>Registry fee (döner sermaye):</b> 2026 tariff base TRY 2,227 plus TRY 307, multiplied by a local coefficient; shown when you book.</li>
<li><b>DASK earthquake insurance:</b> compulsory for transfer; as of November 2026 the cap is TRY 2,605,100.</li>
<li><b>Foreign buyers:</b> licensed valuation report, foreign-exchange certificate (DAB), tax number and a sworn translator.</li>
<li><b>Payment:</b> since 1 December 2026 an optional Secure Payment System is available at the land registry.</li>
</ul>
<p>Example: on a TRY 8m flat, each side pays TRY 160,000 in title deed tax. ${WA('Ask us for a written cost sheet')}.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_492, S_TKGM, S_DASK, S_GOS, S_DEG, S_DAB)}`,
      faq: [['How much is title deed tax in 2026?', '2% for the buyer and 2% for the seller, 4% in total.']],
    },
    ru: {
      title: 'Налог на тапу и расходы при покупке жилья в Турции 2026',
      seo: 'Налог на тапу 2026 и все расходы при покупке',
      desc: 'Кто что платит при покупке жилья в Турции в 2026 году: налог на тапу 2% + 2%, сбор, страховка DASK, оценка и справка об обмене валюты для иностранцев.',
      html: `
<p>Налог на тапу — 2% с покупателя и 2% с продавца от заявленной цены (всего 4%), не ниже кадастровой стоимости. Сбор кадастра по тарифу 2026: 2 227 + 307 TRY с местным коэффициентом. Страховка DASK обязательна; лимит на ноябрь 2026 — 2 605 100 TRY. Иностранцам нужны отчёт об оценке, справка об обмене валюты (DAB), налоговый номер и присяжный переводчик. С 1 декабря 2026 доступна система безопасной оплаты. ${WA('Напишите нам')}.</p>
${NOTE.ru}
<h2>Источники</h2>${SRC(S_492, S_TKGM, S_DASK, S_DEG)}`,
      faq: [['Сколько налог на тапу?', '2% с покупателя и 2% с продавца.']],
    },
  },
  // 3) Kundu ve turizm yolu
  {
    slug: 'kundu-turizm-yolu-ev-alma-rehberi', cat: 'bolge', date: '2026-12-10', icon: '🏖️',
    tr: {
      title: 'Kundu ve Lara Turizm Yolu Rehberi: Kemerağzı Dahil Ev Almadan Önce Bilmeniz Gerekenler',
      seo: 'Kundu ve Lara Turizm Yolu: Ev Alma Rehberi 2026',
      desc: 'Kundu nerede başlar, nerede biter? Güzeloba’nın altından Kemerağzı’na uzanan Lara turizm yolu, resmi mahalleler, villa ve rezidans seçenekleri, kısa dönem kiralama izni ve alım öncesi kontrol listesi.',
      html: `
<p>Antalya’da “Kundu” denince çoğu kişi otellerin sıralandığı Lara turizm yolunu kastediyor. Resmi kayıtlarda Kundu, Aksu ilçesine bağlı küçük bir mahalle; 2022 nüfusu 2.006. Günlük kullanımda ise Güzeloba’nın altından başlayıp Kemerağzı’na kadar uzanan, Yaşar Sobutay Bulvarı boyunca devam eden bandın adı. Eski kullanımda bu bölgeye Martılı da deniyordu.</p>
<h2>Adreste Kundu mu, Kemerağzı mı?</h2>
<p>Aynı bulvardaki oteller ve konutlar, resmi adreste bazen “Kundu Mahallesi”, bazen “Kemerağzı Mahallesi” olarak geçiyor; Kundu Sahil plajı bile resmi adreste Kemerağzı’nda görünüyor. Ev alırken bu ayrım önemli: imar planı, belediye hizmetleri ve tapu kayıtları resmi mahalleye göre yürür. Satın almadan önce tapudaki mahalle ile e-İmar’daki planı birlikte kontrol edin.</p>
<h2>Bölgede neler var?</h2>
<ul>
<li><b>Otel bandı ve sahil:</b> Uzun kumsal, büyük resort oteller, plaj kulüpleri.</li>
<li><b>Konut tipleri:</b> Rezidanslar, havuzlu siteler, ikiz ve müstakil villalar; Lara Hill gibi büyük villa siteleri Kemerağzı tarafında.</li>
<li><b>Ulaşım:</b> Havalimanına ve Lara Caddesi’ne yakınlık; şehir merkezine Lara üzerinden bağlantı.</li>
<li><b>Mevsimsellik:</b> Yaz aylarında yoğun, kışın daha sakin; alışveriş ve okul için Güzeloba ve Lara merkez kullanılıyor.</li>
</ul>
<h2>Kısa dönem kiralama planlıyorsanız</h2>
<p>Turizm yolundaki evler günlük kiralama için ilgi görüyor; ancak 7464 sayılı Kanun’la konutun 100 günden kısa süreli kiralanması Kültür ve Turizm Bakanlığı izin belgesine bağlı. Site içindeki bir dairede diğer kat maliklerinin oy birliğiyle onayı da aranıyor. İzinsiz kiralamada 2026 cezası 180.617 TL, uyarıya rağmen devamında 903.088 TL. Ayrıntılar için ACC VILLAS’taki <a href="https://accvillas.com/blog/villada-kisa-donem-kiralama-izni-2026/" target="_blank" rel="noopener">kısa dönem kiralama izni rehberimize</a> bakın.</p>
<h2>Alım öncesi kontrol listesi</h2>
<ol>
<li>Tapudaki resmi mahalle ve imar planı (turizm alanı mı, konut alanı mı?)</li>
<li>Yapı ruhsatı ve iskân; villalarda havuz ve ek yapıların ruhsatta olup olmadığı</li>
<li>Site yönetim planı: kısa dönem kiralamaya izin veriyor mu?</li>
<li>Aidat ve havuz, bahçe, güvenlik giderleri</li>
<li>Kıyı kenar çizgisi ve otel komşuluğundan doğan gürültü, trafik</li>
</ol>
<h2>Güncel durum</h2>
<p>Bölgede satılık villa, daire ve villa arsası seçeneklerimiz var. Kundu ilanlarını ve mahalle bilgisini ${U('lara_kundu', 'Kundu emlakçı sayfamızda')} topladık; Lara’nın tamamı için ${B('lara-ev-fiyatlari-2026-mahalle-mahalle', 'Lara ev fiyatları yazımıza')} bakabilirsiniz. Turizm yolunda evinizi satmak ya da kiraya vermek istiyorsanız ${WA('WhatsApp’tan yazın')}.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_WIKI, S_OST, S_YAN)}`,
      faq: [
        ['Kundu hangi ilçeye bağlı?', 'Resmi Kundu Mahallesi Aksu ilçesine bağlı. Günlük kullanımda Kundu denen turizm yolunun bir kısmı ise resmi adreste Kemerağzı Mahallesi’nde.'],
        ['Kundu’da günlük kiralama yapılabilir mi?', 'Ancak Kültür ve Turizm Bakanlığı’ndan izin belgesi alınırsa. Site içindeki dairelerde diğer kat maliklerinin onayı da gerekir.'],
        ['Martılı neresi?', 'Kundu ve Kemerağzı çevresindeki sahil bandı için eskiden kullanılan bir ad; bugün bölge daha çok Kundu ya da Lara turizm yolu olarak anılıyor.'],
      ],
    },
    en: {
      title: 'Kundu and the Lara Tourism Road: A Buyer’s Guide (Including Kemerağzı)',
      seo: 'Kundu Antalya Buyer’s Guide 2026',
      desc: 'Where Kundu starts and ends, official neighbourhoods, villa and residence options, the short-term rental licence and a pre-purchase checklist.',
      html: `
<p>Officially Kundu is a small neighbourhood of Aksu (population 2,006 in 2022). In everyday use the name covers the whole Lara tourism road (Yaşar Sobutay Boulevard) from below Güzeloba to Kemerağzı; hotels on the same boulevard are addressed either as Kundu or as Kemerağzı. Check the official neighbourhood on the title deed and the zoning plan before buying.</p>
<p>Short stays under 100 days require a licence from the Ministry of Culture and Tourism; in complexes, unanimous consent of the other owners is also needed. Fines in 2026: TRY 180,617, and TRY 903,088 if letting continues after warning.</p>
<p>See our listings on the ${U('lara_kundu', 'Kundu page')}. ${WA('WhatsApp us')}.</p>
<h2>Sources</h2>${SRC(S_WIKI, S_OST)}`,
      faq: [['Which district is Kundu in?', 'Aksu. Part of what people call Kundu is officially in Kemerağzı.']],
    },
    ru: {
      title: 'Кунду и туристическая дорога Лары: гид для покупателя',
      seo: 'Кунду (Анталия): гид для покупателя 2026',
      desc: 'Где начинается и заканчивается Кунду, официальные кварталы, виллы и резиденции, лицензия на посуточную аренду и чек‑лист.',
      html: `
<p>Официально Кунду — небольшой квартал района Аксу (2 006 жителей в 2022 г.). В обиходе так называют всю туристическую дорогу Лары (бульвар Яшар Собутай) от Гюзелобы до Кемерагзы. Перед покупкой проверьте квартал в тапу и план застройки. Посуточная аренда (до 100 дней) требует лицензии Министерства культуры и туризма. ${WA('Напишите нам')}.</p>
<h2>Источники</h2>${SRC(S_WIKI, S_OST)}`,
      faq: [['К какому району относится Кунду?', 'К району Аксу.']],
    },
  },
  // 4) Ekspertiz raporu
  {
    slug: 'ekspertiz-raporu-nedir-nasil-okunur', cat: 'rehber', date: '2026-12-10', icon: '🔍',
    tr: {
      title: 'Ekspertiz Raporu Nedir, Nasıl Okunur? 2026 Kredi Oranları ve Değerleme Raporu',
      seo: 'Ekspertiz Raporu Nasıl Okunur? 2026 Kredi Oranları',
      desc: 'Banka ekspertizi ile SPK lisanslı değerleme raporu arasındaki fark, raporda nelere bakılır, enerji sınıfı ve ekspertiz değerine göre 2026 kredi oranları, iki ev kuralı ve yabancı satışlarda değerleme.',
      html: `
<p>Krediyle ev alırken kredi tutarını satış fiyatı değil, ekspertiz değeri belirler. Yabancıya satışta ise tapu müdürlüğü lisanslı bir değerleme raporu ister. Bu yazıda raporun ne olduğunu, nasıl okunacağını ve 2026 kurallarını anlatıyoruz.</p>
<h2>Ekspertiz mi, değerleme raporu mu?</h2>
<p><b>Banka ekspertizi:</b> Kredi başvurusunda bankanın yetkilendirdiği değerleme şirketi evi yerinde inceler ve bankaya bir piyasa değeri bildirir. <b>Değerleme raporu:</b> SPK lisanslı değerleme uzmanının hazırladığı, imar, ruhsat ve emsal analizini içeren rapordur; yabancılara satışta tapu müdürlüğü bu raporu arar. İkisi de aynı mantıkla çalışır: evin bugünkü piyasa değeri ve yasal durumu.</p>
<h2>Raporda nelere bakmalısınız?</h2>
<ol>
<li><b>Tapu bilgisi ve takyidatlar:</b> İpotek, haciz, şerh, intifa hakkı var mı?</li>
<li><b>İmar durumu:</b> Plan fonksiyonu, emsal ve yapı yaklaşma mesafeleri.</li>
<li><b>Yapı ruhsatı ve iskân:</b> Ruhsat tarihi, iskânın varlığı, projeye aykırılık (kapatılmış balkon, ilave kat, çatı katı).</li>
<li><b>Enerji kimlik belgesi:</b> Enerji sınıfı kredi oranını doğrudan etkiler.</li>
<li><b>Emsal analizi:</b> Raporun dayandığı benzer ilan ve satışlar; mesafe, m² ve bina yaşı farkları.</li>
<li><b>Değer ve sonuç cümlesi:</b> “Teminat olarak uygundur” ya da benzeri sonuç ifadesi ve varsa çekinceler.</li>
</ol>
<h2>2026 kredi/değer oranları</h2>
<p>BDDK’nın 29 Ocak 2026 tarihli kararıyla birinci el ve ikinci el ayrımı kaldırıldı; oran artık ekspertiz değerine ve enerji sınıfına göre belirleniyor:</p>
${TB(['Ekspertiz değeri', 'A–B sınıfı', 'C sınıfı', 'Diğer sınıflar'], [['5 milyon TL’ye kadar', '%90', '%80', '%70'], ['5 – 7 milyon TL', '%80', '%70', '%60'], ['7 – 10 milyon TL', '%70', '%60', '%50'], ['10 – 20 milyon TL', '%50', '%40', '%30'], ['20 milyon TL üzeri', '%40', '%30', '%20']])}
<p><b>İki ev kuralı:</b> BDDK’nın 19 Kasım 2026 kararıyla, başvuruda hesaba katılan (siz, eşiniz ve ergin olmayan çocuklarınız) iki veya daha fazla konut varsa bu oranların yalnızca dörtte biri uygulanır. Tek evi olan, ikinci evini normal oranlarla finanse edebilir. Bu oranlar üst sınırdır; banka gelir ve kredi notunuza göre daha düşük tutar verebilir.</p>
<h2>Ekspertiz düşük çıkarsa ne olur?</h2>
<ul>
<li>Kredi tutarı düşer, aradaki farkı peşinatla kapatmanız gerekir.</li>
<li>Farklı bir bankaya başvurmak yeni bir ekspertiz anlamına gelir; sonuç çok farklı çıkmayabilir.</li>
<li>Rapordaki projeye aykırılık gibi bir sorun varsa, satıcıyla fiyatı ya da çözümü yeniden konuşmak gerekebilir.</li>
</ul>
<h2>Satıcıysanız</h2>
<p>Alıcınız krediyle alacaksa, fiyatı belirlerken bölgedeki ekspertiz değerlerini de hesaba katın; ilan fiyatı ekspertizin çok üzerindeyse kredili alıcı kaybedersiniz. ${B('ev-satarken-yapilan-10-hata', 'Ev satarken yapılan hatalar')} yazımızda bunu da ele alıyoruz.</p>
<p>ACC HOMES olarak alıcı ve satıcıya, banka ekspertizinden önce emsal analizine dayalı yazılı bir fiyat aralığı hazırlıyoruz. ${WA('WhatsApp’tan sorun')}.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_LTV, S_BDDK2, S_DEG)}`,
      faq: [
        ['Ekspertiz değeri satış fiyatından düşük çıkarsa ne olur?', 'Kredi, ekspertiz değeri üzerinden hesaplanır; aradaki farkı peşinatla tamamlamanız gerekir.'],
        ['2026’da 5 milyon TL’lik eve ne kadar kredi çıkar?', 'Ekspertiz değeri 5 milyon TL’ye kadar olan A–B sınıfı konutta en fazla %90, C sınıfında %80, diğer sınıflarda %70. Banka gelirinize göre daha düşük verebilir.'],
        ['İkinci ev için kredi kullanılabilir mi?', 'Evet. 19 Kasım 2026 kararıyla tek evi olanlar ikinci evi normal oranlarla finanse edebilir; iki ve daha fazla konutu olanlarda oranın dörtte biri uygulanır.'],
      ],
    },
    en: {
      title: 'Property Valuation (Ekspertiz) Reports in Turkey and 2026 Mortgage Limits',
      seo: 'Valuation Reports and Mortgage Limits in Turkey 2026',
      desc: 'Bank valuation vs licensed valuation report, what to check, 2026 loan-to-value limits by value and energy class, and the two-home rule.',
      html: `
<p>For a mortgage, the loan is based on the appraised value, not the sale price. For sales to foreigners, the land registry requires a valuation report from a licensed firm.</p>
${TB(['Appraised value', 'A–B', 'C', 'Other'], [['Up to TRY 5m', '90%', '80%', '70%'], ['TRY 5–7m', '80%', '70%', '60%'], ['TRY 7–10m', '70%', '60%', '50%'], ['TRY 10–20m', '50%', '40%', '30%'], ['Over TRY 20m', '40%', '30%', '20%']])}
<p>Since 19 November 2026, if the applicant’s household already owns two or more homes, only a quarter of these ratios applies. Check title encumbrances, zoning, permits and occupancy, the energy certificate and the comparables in the report. ${WA('Ask us')}.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_LTV, S_BDDK2, S_DEG)}`,
      faq: [['What if the valuation is lower than the price?', 'The loan is based on the valuation; you cover the difference with a larger down payment.']],
    },
    ru: {
      title: 'Оценка недвижимости (экспертиза) в Турции и лимиты ипотеки 2026',
      seo: 'Оценка недвижимости и лимиты ипотеки в Турции 2026',
      desc: 'Банковская экспертиза и лицензированная оценка, что проверить в отчёте, лимиты кредита 2026 по стоимости и энергоклассу.',
      html: `
<p>Сумма ипотеки зависит от оценочной стоимости, а не от цены сделки. При продаже иностранцу кадастр требует отчёт лицензированного оценщика.</p>
${TB(['Оценка', 'A–B', 'C', 'Прочие'], [['до 5 млн TRY', '90%', '80%', '70%'], ['5–7 млн', '80%', '70%', '60%'], ['7–10 млн', '70%', '60%', '50%'], ['10–20 млн', '50%', '40%', '30%'], ['свыше 20 млн', '40%', '30%', '20%']])}
<p>С 19.11.2026 при наличии двух и более квартир в семье применяется четверть лимита. ${WA('Напишите нам')}.</p>
<h2>Источники</h2>${SRC(S_LTV, S_DEG)}`,
      faq: [['Что если оценка ниже цены?', 'Кредит считается от оценки, разницу покрывает первоначальный взнос.']],
    },
  },
  // 5) Değerli konut vergisi
  {
    slug: 'degerli-konut-vergisi-2026', cat: 'vergi', date: '2026-12-10', icon: '🏛️',
    tr: {
      title: 'Değerli Konut Vergisi 2026: Sınır 17.711.000 TL, Oranlar, Muafiyet ve Örnek Hesap',
      seo: 'Değerli Konut Vergisi 2026: Sınır, Oranlar, Hesaplama',
      desc: '2026’da değerli konut vergisi kimleri kapsıyor? 17.711.000 TL eşik, binde 3–6–10 oranlar, tek ev muafiyeti, bina vergi değeri ile piyasa değeri farkı, beyan tarihi ve örnek hesap.',
      html: `
<p>Antalya’da özellikle Lara, Konyaaltı ve villa bölgelerinde ev sahiplerinin sık sorduğu konulardan biri değerli konut vergisi. Bu vergi, emlak vergisine ek olarak ve yalnızca belirli bir değerin üzerindeki konutlar için ödeniyor. 2026 kuralları şöyle:</p>
<h2>Sınır ve oranlar</h2>
<p>2026 için eşik, 2025 tutarı olan 15.709.000 TL’nin yeniden değerleme oranının yarısı (%12,745) kadar artırılmasıyla <b>17.711.000 TL</b> olarak belirlendi. Vergi, bu tutarı aşan kısım üzerinden artan oranlı alınır:</p>
${TB(['Bina vergi değeri', 'Oran'], [['17.711.000 – 26.567.000 TL arası', 'Binde 3'], ['26.567.000 – 35.425.000 TL arası', 'Binde 6'], ['35.425.000 TL üzeri', 'Binde 10']])}
<h2>Önemli: piyasa değeri değil, bina vergi değeri</h2>
<p>Vergiye esas değer, evin satış fiyatı değil, emlak vergisi için belediyenin belirlediği bina vergi değeridir. Çoğu konutta bu değer piyasa fiyatının altındadır; bu yüzden ilan fiyatı 20 milyon TL olan bir dairenin vergi kapsamına girmemesi mümkündür. Bina vergi değerinizi belediyenin e-belediye ekranından ya da emlak vergisi tahakkukundan öğrenebilirsiniz.</p>
<h2>Kimler muaf?</h2>
<ul>
<li>Türkiye’de mesken nitelikli <b>tek</b> taşınmazı olanlar, o konutun değeri eşiği aşsa bile muaftır; tek konuttaki hisseler için de muafiyet uygulanır.</li>
<li>Birden fazla değerli konutu olanlarda, değeri en düşük olan bir konut muaf tutulur; diğerleri için beyan verilir.</li>
<li>Değer ilk kez 2026’da eşiği aştıysa, koşullar sürerse mükellefiyet 2027’de başlar.</li>
</ul>
<h2>Örnek hesap</h2>
<p>İkinci konutunuzun 2026 bina vergi değeri 25.725.000 TL ise: (25.725.000 − 17.711.000) × binde 3 = <b>24.042 TL</b> değerli konut vergisi ödenir. Tek konutunuz varsa vergi yoktur.</p>
<h2>Beyan ve ödeme</h2>
<p>Beyanname, mükellefiyetin başladığı yılın 20 Şubat tarihine kadar Dijital Vergi Dairesi üzerinden verilir. Muafiyetten yararlanan elbirliği mülkiyetindeki konutlar için bildirim/taahhüt belgesi gerekir. Ayrıntılar için GİB’in değerli konut vergisi rehberine bakın.</p>
<h2>Ev alırken ve satarken etkisi</h2>
<p>Lüks segmentte ikinci bir konut alırken yıllık maliyete değerli konut vergisini de ekleyin. Villalarda aidat, havuz ve bakım giderleriyle birlikte düşünülmeli; ACC VILLAS’taki <a href="https://accvillas.com/blog/villanin-yillik-gideri-aidat-havuz-vergi/" target="_blank" rel="noopener">villanın yıllık gideri</a> yazımız bu hesabı topluca gösteriyor. Kira geliri vergisi için ${B('kira-geliri-vergisi-2026-beyanname-istisna', 'kira geliri vergisi 2026 rehberimize')} bakın.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_DKV, S_TURMOB, S_DKVM, S_DKVG)}`,
      faq: [
        ['2026 değerli konut vergisi sınırı ne kadar?', '17.711.000 TL. Sınır, bina vergi değerine uygulanır, piyasa değerine değil.'],
        ['Tek evim var, değerli konut vergisi öder miyim?', 'Hayır. Türkiye’de mesken nitelikli tek taşınmazı olanlar muaftır.'],
        ['Değerli konut vergisi oranları kaç?', 'Eşiği aşan kısım için binde 3, 26.567.000 TL’yi aşan kısım için binde 6, 35.425.000 TL’yi aşan kısım için binde 10.'],
        ['Beyanname ne zaman verilir?', 'Mükellefiyetin başladığı yılın 20 Şubat tarihine kadar, Dijital Vergi Dairesi üzerinden.'],
      ],
    },
    en: {
      title: 'Turkey’s High-Value Home Tax 2026: TRY 17.711m Threshold, Rates and Exemptions',
      seo: 'High-Value Home Tax Turkey 2026',
      desc: 'The 2026 high-value home tax: TRY 17,711,000 threshold, 0.3%–0.6%–1% rates, single-home exemption and a worked example.',
      html: `
<p>The tax applies to homes whose <b>municipal building tax value</b> (not market value) exceeds TRY 17,711,000 in 2026. Rates on the excess: 0.3% up to TRY 26,567,000, 0.6% up to TRY 35,425,000 and 1% above. Owners of a single home in Turkey are exempt; with several, the lowest-value one is exempt. Example: (25,725,000 − 17,711,000) × 0.3% = TRY 24,042. Returns are due by 20 February.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_DKV, S_TURMOB, S_DKVM)}`,
      faq: [['Do I pay if I own only one home?', 'No. A single home in Turkey is exempt.']],
    },
    ru: {
      title: 'Налог на дорогое жильё в Турции 2026: порог 17,711 млн TRY',
      seo: 'Налог на дорогое жильё в Турции 2026',
      desc: 'Порог 17 711 000 TRY, ставки 0,3–0,6–1%, освобождение для единственного жилья и пример расчёта.',
      html: `
<p>Налог платится, если кадастровая (а не рыночная) стоимость жилья превышает 17 711 000 TRY. Ставки на превышение: 0,3%, 0,6% (свыше 26 567 000) и 1% (свыше 35 425 000). Владельцы единственного жилья освобождены. Декларация — до 20 февраля.</p>
${NOTE.ru}
<h2>Источники</h2>${SRC(S_DKV, S_TURMOB)}`,
      faq: [['Платит ли владелец единственной квартиры?', 'Нет, он освобождён.']],
    },
  },
];
