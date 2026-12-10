// Blog paketi 3 / B (10.12.2026): yabancılar için vergi numarası ve banka hesabı, kentsel dönüşümde kiracı hakları, Lara kiralık piyasası, site aidatı, ev satarken yapılan 10 hata (TR/EN/RU).
// ACC portföy rakamları 10.12.2026 tarihli ilan fiyatlarıdır. Getiri / artış vaadi yok. Hizmet bedeli rakamı yok.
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
const S_PANDA = L('https://rehberpanda.com/blog/2026-yabanci-pasaport-turk-banka-hesap-acma/', 'Rehberpanda, yabancı pasaportla Türk banka hesabı açma 2026 (GİB vergi numarası ücretsiz)');
const S_FFK = L('https://www.ffkpartnerhukuk.com.tr/?p=21634', 'FFK Partner Hukuk, yabancılar için Türk bankacılık sistemi 2026');
const S_HEV = L('https://hukukcularevi.com/yabanci-olarak-turkiyede-gunluk-hayat-kimlik-numarasi-banka-ehliyet-okul/', 'Hukukçular Evi, yabancı olarak Türkiye’de günlük hayat (vergi numarası, banka sırası)');
const S_WISE = L('https://wise.com/tr/blog/yabancilar-banka-hesabi', 'Wise, yabancıların banka hesabı açması');
const S_DAB = L('https://www.tkgm.gov.tr/sites/default/files/2022-01/Do%CC%88viz%20bozdurma%20zorunlulug%CC%86u%20genelgesi.pdf', 'TKGM, döviz bozdurma zorunluluğu genelgesi (Döviz Alım Belgesi)');
const S_KHH = L('https://www.hukukihaber.net/kentsel-donusum-surecinde-kiracilarin-durumu-2026', 'Hukuki Haber, kentsel dönüşüm sürecinde kiracıların durumu 2026');
const S_EJKD = L('https://www.emlakjet.com/blog/kentsel-donusum-kira-yardimi-nasil-alinir', 'Emlakjet, kentsel dönüşüm kira yardımı nasıl alınır (kiracıya tek seferlik destek)');
const S_EDEV = L('https://www.e-yasamrehberi.com/e-devlet/kentsel-donusum-kira-yardimi.html', 'e-Yaşam Rehberi, kentsel dönüşüm kira yardımı başvurusu (e-Devlet, ebasvuru.csb.gov.tr)');
const S_KUL = L('https://kulacoglu.av.tr/kentsel-donusumde-kiracilarin-ve-sinirli-ayni-hak-sahiplerinin-haklari/', 'Kulaçoğlu Hukuk, kentsel dönüşümde kiracıların hakları (Kasım 2026)');
const S_TBK = L('https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6098.pdf', '6098 sayılı Türk Borçlar Kanunu (m. 341, 350, 355)');
const S_EP = L('https://www.emlakplatform.com.tr/tr/articles/konyaalti-vs-lara-property-investment', 'Emlakplatform, Konyaaltı mı Lara mı (Eylül 2026)');
const S_AMO = L('https://www.milligazete.com.tr/ev-alacaklar-dikkat-istanbulda-konutun-kendini-amorti-etme-suresi-degisti-iste-10-yilda-kazandiran-ilceler', 'Milli Gazete, konut amortisman süresi raporu (Türkiye ortalaması 2026)');
const S_KMK = L('https://www.mevzuat.gov.tr/MevzuatMetin/1.5.634.pdf', '634 sayılı Kat Mülkiyeti Kanunu (m. 20, 28, 37)');

const ASK = {
  tr: '<p class="nnote">Rakamlar ACC HOMES portföyündeki aktif kiralık ilanların istenen bedelleridir (10.12.2026). Örneklem küçük olan mahallelerde yalnızca fikir verir.</p>',
};

export const POSTS29 = [
  // 1) Yabancılar için vergi numarası ve banka hesabı
  {
    slug: 'yabancilar-icin-vergi-numarasi-ve-banka-hesabi', cat: 'vatandaslik', date: '2026-12-10', icon: '🏦',
    tr: {
      title: 'Yabancılar İçin Vergi Numarası ve Banka Hesabı: Türkiye’de Ev Almadan Önce 2026 Rehberi',
      seo: 'Yabancılar İçin Vergi Numarası ve Banka Hesabı 2026',
      desc: 'Türkiye’de ev alacak yabancılar vergi numarasını nasıl alır, hangi belgelerle banka hesabı açar, döviz alım belgesi neden gerekir? Adım adım sıra ve sık yapılan hatalar.',
      html: `
<p>Yabancı bir alıcının Türkiye’de ev alırken attığı ilk iki adım vergi numarası almak ve banka hesabı açmaktır. Sıra önemlidir: vergi numarası olmadan banka hesabı açılmaz, banka hesabı olmadan da tapuda istenen döviz alım belgesi düzenlenemez.</p>
<h2>1. Vergi numarası (VKN)</h2>
<ul>
<li><b>Ücretsizdir</b> ve Gelir İdaresi Başkanlığı tarafından verilir.</li>
<li>Pasaportla vergi dairesine giderek ya da GİB’in internet üzerinden başvuru ekranıyla alınabilir.</li>
<li>İkamet izni olan yabancının yabancı kimlik numarası (99 ile başlayan) zaten vergi numarası olarak kullanılır; ayrıca almasına gerek kalmayabilir.</li>
<li>İkamet izni sonradan alınırsa kayıtların birleştirilmesi için vergi dairesine uğramak faydalıdır.</li>
</ul>
<h2>2. Banka hesabı</h2>
<p>Türk mevzuatında yabancıların hesap açmasını engelleyen bir kural yok; ancak her bankanın kendi kabul koşulları var.</p>
<ul>
<li><b>Gerekenler:</b> Pasaport, vergi numarası ya da yabancı kimlik numarası, Türkiye’de çalışan bir telefon numarası ve bir adres.</li>
<li><b>İkamet izni olmadan:</b> Bazı bankalar pasaport ve vergi numarasıyla hesap açıyor; bazıları ek belge (adres, gelir kaynağı, referans) istiyor.</li>
<li>Hesabı TL ve döviz olarak açtırın; satış bedeli döviz olarak gelip TL’ye çevrilecek.</li>
</ul>
<h2>3. Döviz alım belgesi (DAB)</h2>
<p>Yabancıya konut satışında tapu müdürlüğü, satış bedelinin yurt dışından getirilen dövizin bir bankada Türk lirasına çevrildiğini gösteren döviz alım belgesini arar. Para transferini ve çeviriyi bankanın bu belgeyi düzenleyebileceği şekilde planlayın; elden nakit ödemeler bu belgeye dayanak olmaz.</p>
<h2>4. Tapu günü ayrıca</h2>
<ul>
<li>Lisanslı değerleme raporu (yabancıya satışta zorunlu)</li>
<li>Türkçe bilmeyen alıcı için yeminli tercüman</li>
<li>Vekâletle işlem yapılacaksa noter ve apostil süreci</li>
</ul>
<p>Masrafların tamamı için ${B('ev-alirken-tapu-harci-ve-masraflar-2026', 'tapu harcı ve masraflar 2026')} yazımıza, vatandaşlık ve ikamet için ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'vatandaşlık ve ikamet rehberimize')} bakın.</p>
<h2>Sık yapılan hatalar</h2>
<ol>
<li>Parayı banka hesabı açılmadan göndermek</li>
<li>Satıcıya ya da aracıya elden nakit ödemek (DAB düzenlenemez)</li>
<li>Pasaporttaki isim yazımı ile vergi kaydındaki yazımın farklı olması</li>
<li>Türkiye’de telefon hattı almadan bankaya gitmek (SMS doğrulaması yapılamaz)</li>
</ol>
<p>ACC HOMES ekibi 12 dilde hizmet veriyor; vergi numarası, banka ve tapu randevusunu tek planda yürütüyoruz. ${WA('WhatsApp’tan yazın')}.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_PANDA, S_FFK, S_HEV, S_WISE, S_DAB)}`,
      faq: [
        ['Yabancı vergi numarası ücretli mi?', 'Hayır. Vergi numarası Gelir İdaresi Başkanlığı tarafından ücretsiz verilir.'],
        ['İkamet izni olmadan banka hesabı açılır mı?', 'Bazı bankalar pasaport ve vergi numarasıyla açıyor; koşullar bankadan bankaya değişiyor.'],
        ['Döviz alım belgesi neden isteniyor?', 'Yabancıya konut satışında satış bedelinin dövizden Türk lirasına bir bankada çevrildiğini göstermek için tapu müdürlüğü bu belgeyi arar.'],
      ],
    },
    en: {
      title: 'Tax Number and Bank Account for Foreigners in Turkey: 2026 Guide Before Buying',
      seo: 'Turkish Tax Number and Bank Account for Foreigners 2026',
      desc: 'How foreigners get a Turkish tax number, open a bank account and obtain the foreign-exchange certificate required at the land registry.',
      html: `
<p>The order matters: tax number first, then a bank account, then the foreign-exchange certificate (DAB) for the land registry.</p>
<ul>
<li><b>Tax number:</b> free of charge, issued by the Revenue Administration with your passport, at a tax office or online. A residence permit holder’s foreign ID number (starting with 99) also works as a tax number.</li>
<li><b>Bank account:</b> passport, tax number, a Turkish phone number and an address. Some banks open accounts without a residence permit; requirements vary.</li>
<li><b>DAB:</b> the land registry requires proof that the price was converted from foreign currency to lira at a bank. Do not pay cash.</li>
</ul>
<p>Our team speaks 12 languages and plans tax number, bank and title deed in one go. ${WA('WhatsApp us')}.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_PANDA, S_FFK, S_DAB)}`,
      faq: [['Can I open a bank account without residence?', 'Some banks allow it with a passport and tax number; requirements vary.']],
    },
    ru: {
      title: 'Налоговый номер и банковский счёт для иностранцев в Турции 2026',
      seo: 'Налоговый номер и счёт в банке Турции для иностранцев 2026',
      desc: 'Как иностранцу получить налоговый номер, открыть счёт и справку об обмене валюты (DAB) для покупки жилья.',
      html: `
<p>Порядок: налоговый номер (бесплатно, по паспорту, в налоговой или онлайн) → банковский счёт (паспорт, налоговый номер, турецкий телефон, адрес; условия банков различаются) → справка DAB об обмене валюты для тапу. Не платите наличными. ${WA('Напишите нам')}.</p>
${NOTE.ru}
<h2>Источники</h2>${SRC(S_PANDA, S_DAB)}`,
      faq: [['Налоговый номер платный?', 'Нет, бесплатный.']],
    },
  },
  // 2) Kentsel dönüşümde kiracı hakları
  {
    slug: 'kentsel-donusumde-kiracinin-haklari', cat: 'hukuk', date: '2026-12-10', icon: '🏗️',
    tr: {
      title: 'Kentsel Dönüşümde Kiracının Hakları 2026: Tahliye, Kira Yardımı ve Yeni Binada Öncelik',
      seo: 'Kentsel Dönüşümde Kiracının Hakları 2026',
      desc: 'Oturduğunuz bina riskli yapı ilan edildi: kira sözleşmesine ne olur, kiracı kira yardımı alabilir mi, depozito ve peşin kira nasıl geri alınır, yeni binada kiracının önceliği var mı?',
      html: `
<p>Antalya’da Muratpaşa ve Konyaaltı’ndaki eski binalarda kentsel dönüşüm hızlanıyor. Malikler sürecin tarafı; peki binada kiracı olarak oturan kişinin hakları neler? Kısa cevap: 6306 sayılı Kanun kiracıya malik kadar geniş haklar tanımıyor, ama kiracı tamamen haksız da değil.</p>
<h2>Kira sözleşmesine ne olur?</h2>
<p>Riskli yapının yıkılmasıyla kira sözleşmesinin konusu ortadan kalkar ve sözleşme sona erer. Kiracı, yıkım ve tahliye takvimine uymak zorundadır; idare tarafından verilen tahliye süresi içinde taşınmazsa tahliye zorla yapılabilir. Bu nedenle riskli yapı tespiti tebliğ edildiğinde yeni ev aramaya erkenden başlamak gerekir.</p>
<h2>Kiracı kira yardımı alabilir mi?</h2>
<p>Evet, şartları sağlıyorsa. Kanun kiracıları da yardım kapsamına alıyor; ancak maliklere aylık ödenen kira yardımından farklı olarak kiracıya uygulamada <b>tek seferlik taşınma desteği</b> veriliyor. Tutar il grubuna göre değişiyor; güncel tutarı başvuru sırasında kontrol edin.</p>
<ul>
<li>Başvuru e-Devlet’teki “6306 sayılı Kanun Kapsamında Riskli Yapı Kira Yardımı” hizmeti üzerinden yapılır.</li>
<li>Kiracının riskli yapıda fiilen oturduğunu (ikamet kaydı) göstermesi gerekir.</li>
<li>Yardım, yapının yıkımının sisteme işlenmesinden sonra değerlendirilir.</li>
</ul>
<h2>Depozito ve peşin ödenen kira</h2>
<p>Sözleşme sona erdiği için, kiracının ödediği depozito ve kullanılmayan dönemlere ait peşin kira ev sahibinden geri istenebilir. Bunun dayanağı 6306 değil, Türk Borçlar Kanunu’dur. Ev sahibiyle yazılı bir sonlandırma tutanağı imzalamak sonradan çıkacak anlaşmazlıkları önler.</p>
<h2>Yeni binada kiracının önceliği</h2>
<p>Borçlar Kanunu’na göre, yeniden inşa veya esaslı onarım nedeniyle tahliye edilen konut, haklı bir sebep olmadan üç yıl boyunca eski kiracıdan başkasına kiralanamaz. Kentsel dönüşümde yapılan yeni binada eski kiracıya kiralama önceliği konusunda ev sahibiyle önceden yazılı anlaşma yapmak en güvenli yoldur.</p>
<h2>Kiracı için kontrol listesi</h2>
<ol>
<li>Riskli yapı tespit tebliğinin bir kopyasını isteyin, tahliye tarihini not edin.</li>
<li>e-Devlet ikamet adresinizin bu dairede kayıtlı olduğundan emin olun.</li>
<li>Kira yardımı başvurusunu süresinde yapın.</li>
<li>Depozito ve peşin kira için ev sahibiyle yazılı mutabakat yapın.</li>
<li>Yeni binada kiracı olmak istiyorsanız bunu yazılı hale getirin.</li>
</ol>
<p>Kentsel dönüşüm sürecinin tamamı için ${B('antalya-kentsel-donusum-rehberi-muratpasa-konyaalti', 'Antalya kentsel dönüşüm rehberimize')}, tahliye sebepleri için ${B('ev-sahibi-kiraciyi-hangi-durumlarda-cikarabilir', 'tahliye yazımıza')} bakın. Yeni bir kiralık ev arıyorsanız ${WA('WhatsApp’tan yazın')}.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_KHH, S_KUL, S_EJKD, S_EDEV, S_TBK)}`,
      faq: [
        ['Kentsel dönüşümde kiracı kira yardımı alır mı?', 'Şartları sağlarsa evet; ancak maliklere aylık ödenen yardımdan farklı olarak kiracıya uygulamada tek seferlik taşınma desteği verilir.'],
        ['Kentsel dönüşümde kira sözleşmesi ne olur?', 'Riskli yapının yıkılmasıyla kira sözleşmesi sona erer; kiracı tahliye takvimine uymak zorundadır.'],
        ['Kiracı depozitosunu geri alabilir mi?', 'Evet. Sözleşme sona erdiği için depozito ve kullanılmayan dönemlerin peşin kirası ev sahibinden istenebilir.'],
      ],
    },
    en: {
      title: 'Tenants’ Rights in Urban Regeneration in Turkey (2026)',
      seo: 'Tenant Rights in Urban Regeneration Turkey 2026',
      desc: 'What happens to a lease when the building is declared risky, rent assistance for tenants, deposits and priority in the new building.',
      html: `
<p>When a risky building is demolished, the lease ends and the tenant must follow the eviction schedule. Tenants who actually live in the building can apply via e-Devlet for assistance, which in practice is a one-off moving support rather than monthly rent aid. Deposits and prepaid rent can be reclaimed from the landlord under the Code of Obligations. A home vacated for rebuilding cannot be let to someone else for three years without a valid reason; agree any priority for the new building in writing. ${WA('Looking for a new rental? WhatsApp us')}.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_KHH, S_EJKD, S_TBK)}`,
      faq: [['Do tenants get rent assistance?', 'Yes, if eligible, usually as one-off moving support.']],
    },
    ru: {
      title: 'Права арендатора при реновации (кентсель дёнюшюм) 2026',
      seo: 'Права арендатора при реновации в Турции 2026',
      desc: 'Что происходит с договором аренды при сносе аварийного дома, помощь арендаторам, залог и приоритет в новом доме.',
      html: `
<p>При сносе аварийного дома договор аренды прекращается. Арендатор, фактически проживающий в доме, может подать заявку через e-Devlet на единовременную помощь при переезде. Залог и предоплату можно потребовать у владельца. ${WA('Напишите нам')}.</p>
${NOTE.ru}
<h2>Источники</h2>${SRC(S_KHH, S_EJKD)}`,
      faq: [['Получает ли арендатор помощь?', 'Да, при соблюдении условий — обычно единовременно.']],
    },
  },
  // 3) Lara kiralık piyasası
  {
    slug: 'lara-kiralik-ev-piyasasi-fener-guzeloba-sirinyali', cat: 'kiralama', date: '2026-12-10', icon: '🔑',
    tr: {
      title: 'Lara’da Kiralık Ev Piyasası 2026: Fener, Güzeloba, Şirinyalı ve Yeşilbahçe Kiraları',
      seo: 'Lara Kiralık Ev Fiyatları 2026: Fener, Güzeloba, Şirinyalı',
      desc: 'Lara’da kiralık daire ne kadar? Fener, Güzeloba, Şirinyalı, Yeşilbahçe ve Çağlayan’da Aralık 2026 kira aralıkları, kiracının ve ev sahibinin bilmesi gerekenler, kira artış kuralı.',
      html: `
<p>Lara, Antalya’da kiralık talebin en yoğun olduğu bölgelerden biri: denize yakınlık, okullar, havalimanı bağlantısı ve yabancı kiracı talebi bir arada. Bu da kiraların mahalleden mahalleye ciddi farklılaşmasına yol açıyor.</p>
<h2>Mahalle mahalle kira aralıkları (Aralık 2026)</h2>
${TB(['Mahalle', 'Aktif ilan', 'Aylık kira', 'Ortanca'], [
  ['Fener', '4', '52 – 100 bin TL', '83,5 bin TL'],
  ['Güzeloba', '5', '27 – 50 bin TL', '40 bin TL'],
  ['Yeşilbahçe', '2', '47 – 65 bin TL', '56 bin TL'],
  ['Çağlayan', '2', '32 – 120 bin TL', '76 bin TL'],
  ['Şirinyalı', '1', '40 bin TL (1+1)', '—'],
])}
${ASK.tr}
<h2>Kirayı belirleyen etkenler</h2>
<ul>
<li><b>Eşya:</b> Eşyalı daireler, özellikle yabancı ve kısa süreli iş kiracıları için daha yüksek kirayla gidiyor.</li>
<li><b>Site ve havuz:</b> Güvenlik, havuz ve otopark kirayı artırırken aidat da yükseliyor; aidatın kimde olduğu sözleşmede net yazılmalı.</li>
<li><b>Denize ve Lara Caddesi’ne uzaklık:</b> Fener ve Şirinyalı’nın sahil tarafı en yüksek kiraları görüyor.</li>
<li><b>Okul yakınlığı:</b> Güzeloba’da aileler için okul çevresi talep görüyor.</li>
</ul>
<h2>Yatırımcı açısından: getiri ne kadar?</h2>
<p>Yıllık brüt kira getirisi, yıllık kiranın satış fiyatına bölünmesiyle bulunur. Türkiye genelinde konutların kira geliriyle kendini geri ödeme süresi 2026 raporlarında yaklaşık 13 yıl. Lara’da sahil bandında fiyat/kira oranı daha yüksek, şehir içi kısımda daha düşük; her ev için hesap ayrı yapılmalı. Getiri vaadi yerine, aynı sitedeki kiralanmış emsallerle hesap yapıyoruz.</p>
<h2>Ev sahibi için</h2>
<ul>
<li>Kira artışı, yenilenen dönemde bir önceki yılın TÜFE’sinin on iki aylık ortalamasıyla sınırlı; güncel oran ${B('kira-artis-orani', 'kira artış oranı sayfamızda')}.</li>
<li>Kiracı seçiminde gelir ve referans kontrolü, yazılı sözleşme ve demirbaş listesi şart.</li>
<li>Kira geliri beyanı için ${B('kira-geliri-vergisi-2026-beyanname-istisna', 'kira geliri vergisi 2026 rehberimize')} bakın.</li>
</ul>
<h2>Kiracı için</h2>
<ul>
<li>Depozito en fazla üç aylık kira olabilir.</li>
<li>Aidat ve yan giderlerin kimde olduğunu sözleşmeye yazdırın.</li>
<li>Teslim anında fotoğraflı bir tutanak hazırlayın.</li>
</ul>
<p>Lara’da evinizi kiraya vermek istiyorsanız ${U('laraLet', 'Lara’da evimi kiraya vermek istiyorum')} sayfamıza bakın; ev sahibinden kiralama komisyonu almıyoruz. Güncel ilanlar: <a href="/lara-kiralik-daire/">Lara kiralık daire</a> · <a href="/guzeloba-kiralik-daire/">Güzeloba kiralık daire</a> · <a href="/fener-kiralik-daire/">Fener kiralık daire</a>. ${WA('WhatsApp’tan yazın')}.</p>
<h2>Kaynaklar</h2>${SRC(S_AMO, S_EP, S_TBK)}`,
      faq: [
        ['Lara’da 2+1 kiralık daire ne kadar?', 'Aralık 2026 portföyümüzde Güzeloba’da 2+1’ler yaklaşık 27–50 bin TL aralığında; Fener’de eşyalı ve site içi daireler bunun üzerinde.'],
        ['Lara’da en yüksek kiralar nerede?', 'Fener ve Şirinyalı’nın sahil tarafında; eşya, site ve denize uzaklık belirleyici.'],
        ['Kiralık evde depozito ne kadar olabilir?', 'Türk Borçlar Kanunu’na göre en fazla üç aylık kira bedeli.'],
      ],
    },
    en: {
      title: 'Renting in Lara, Antalya 2026: Rents in Fener, Güzeloba, Şirinyalı',
      seo: 'Lara Antalya Rents 2026 by Neighbourhood',
      desc: 'Monthly rents in Lara by neighbourhood (December 2026), what drives them and what landlords and tenants should know.',
      html: `
${TB(['Neighbourhood', 'Listings', 'Monthly rent', 'Median'], [['Fener', '4', 'TRY 52k – 100k', 'TRY 83.5k'], ['Güzeloba', '5', 'TRY 27k – 50k', 'TRY 40k'], ['Yeşilbahçe', '2', 'TRY 47k – 65k', 'TRY 56k'], ['Çağlayan', '2', 'TRY 32k – 120k', 'TRY 76k']])}
<p>Asking rents of active ACC HOMES listings (10 Dec 2026). Furniture, complex facilities and distance to the sea drive rents. Deposits are capped at three months’ rent; rent increases on renewal are capped by the 12-month CPI average. We do not charge landlords a letting commission. ${WA('WhatsApp us')}.</p>
<h2>Sources</h2>${SRC(S_AMO, S_TBK)}`,
      faq: [['What is the highest-rent area in Lara?', 'The seaside parts of Fener and Şirinyalı.']],
    },
    ru: {
      title: 'Аренда жилья в Ларе 2026: Фенер, Гюзелоба, Ширинъялы',
      seo: 'Аренда квартир в Ларе (Анталия) 2026',
      desc: 'Цены аренды в Ларе по районам на декабрь 2026 и что важно знать арендатору и владельцу.',
      html: `
${TB(['Район', 'Объявлений', 'Аренда в месяц', 'Медиана'], [['Фенер', '4', '52–100 тыс. TRY', '83,5 тыс.'], ['Гюзелоба', '5', '27–50 тыс. TRY', '40 тыс.'], ['Йешильбахче', '2', '47–65 тыс. TRY', '56 тыс.']])}
<p>Цены объявлений ACC HOMES (10.12.2026). Залог — не более трёх месячных платежей. Комиссию с владельца за сдачу мы не берём. ${WA('Напишите нам')}.</p>`,
      faq: [['Где в Ларе самая высокая аренда?', 'У моря в Фенере и Ширинъялы.']],
    },
  },
  // 4) Site aidatı
  {
    slug: 'site-aidati-nasil-belirlenir-neye-bakilmali', cat: 'rehber', date: '2026-12-10', icon: '🏘️',
    tr: {
      title: 'Site Aidatı Nasıl Belirlenir? Antalya’da Aidatlar Neden Bu Kadar Farklı, Ev Alırken Neye Bakılmalı',
      seo: 'Site Aidatı Nasıl Belirlenir? Ev Alırken Kontrol Listesi',
      desc: 'Aynı mahallede bir sitede aidat 2 bin TL, diğerinde 15 bin TL olabilir. Aidatı belirleyen kalemler, işletme projesi, arsa payı kuralı, gecikme tazminatı ve ev alırken sormanız gereken 8 soru.',
      html: `
<p>Antalya’da ev alırken alıcıların en çok şaşırdığı kalemlerden biri aidat. Havuzlu, güvenlikli bir sitede aylık aidat, sitesiz bir apartmanın birkaç katı olabiliyor. Aidat yalnızca bugünkü bir gider değil; evin kiralanmasını ve satılmasını da etkiliyor.</p>
<h2>Aidat nasıl belirlenir?</h2>
<p>Kat Mülkiyeti Kanunu’na göre ortak giderler, yönetim planında aksine hüküm yoksa kat malikleri arasında <b>arsa payı oranında</b> paylaştırılır. Yönetici, yıllık gider tahminini içeren bir <b>işletme projesi</b> hazırlar; kat malikleri kurulu onaylar ve aylık aidat bu projeden çıkar. Yani aidatı tek bir kişi değil, sitenin gider kalemleri ve kurul kararı belirler.</p>
<h2>Aidatı büyüten kalemler</h2>
${TB(['Kalem', 'Etkisi'], [['Güvenlik (24 saat)', 'Personel gideri; en büyük kalemlerden biri'], ['Havuz', 'Kimyasal, cankurtaran (yazın), bakım, elektrik'], ['Peyzaj ve bahçe', 'Sulama ve bahçıvan'], ['Asansör', 'Bakım ve periyodik kontrol'], ['Ortak alan elektriği ve suyu', 'Özellikle hidrofor ve aydınlatma'], ['Temizlik ve yönetim şirketi', 'Profesyonel yönetimde hizmet bedeli'], ['Sosyal tesis', 'Spor salonu, sauna, kapalı havuz']])}
<p>Daire sayısı az ama sosyal alanı çok olan sitelerde aidat yükselir; çok daireli büyük sitelerde giderler daha fazla kişiye bölünür.</p>
<h2>Ev alırken sormanız gereken 8 soru</h2>
<ol>
<li>Son 12 ayın aidatı ne kadar, artış nasıl kararlaştırıldı?</li>
<li>İşletme projesini görebilir miyim?</li>
<li>Dairenin aidat borcu var mı? (Satıcıdan yönetimden yazı isteyin.)</li>
<li>Sitenin genel borcu ya da bekleyen büyük bir gider (çatı, mantolama, asansör yenileme) var mı?</li>
<li>Yönetim planı kısa dönem kiralamaya ya da evcil hayvana izin veriyor mu?</li>
<li>Yönetim profesyonel şirket mi, kat malikleri mi?</li>
<li>Aidata ısınma veya sıcak su dahil mi?</li>
<li>Son genel kurul tutanaklarında sorunlu bir konu var mı?</li>
</ol>
<h2>Aidat ödenmezse</h2>
<p>Kanuna göre ortak gideri zamanında ödemeyen kat maliki, geciktiği her ay için aylık yüzde 5 gecikme tazminatı öder; yönetim icra yoluna gidebilir. Satın aldığınız dairenin geçmiş borcu, işlemden önce kapatılmalıdır.</p>
<h2>Kiracı mı öder, ev sahibi mi?</h2>
<p>Genel kural olarak günlük işletme giderleri (temizlik, güvenlik, ortak elektrik) kiracıya, demirbaş ve yatırım niteliğindeki giderler (asansör yenileme, çatı, mantolama) ev sahibine aittir. Sözleşmede açıkça yazmak anlaşmazlığı önler.</p>
<p>Lara ve Altıntaş’taki sitelerin aidat düzeyini ilan sayfalarımızda ve gösterimde paylaşıyoruz. Bir siteyi değerlendiriyorsanız ${WA('WhatsApp’tan sorun')}.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_KMK, S_TBK)}`,
      faq: [
        ['Site aidatını kim belirler?', 'Yöneticinin hazırladığı işletme projesini kat malikleri kurulu onaylar; giderler yönetim planında aksi yoksa arsa payı oranında paylaştırılır.'],
        ['Aidat ödenmezse ne olur?', 'Kanuna göre geciken her ay için aylık yüzde 5 gecikme tazminatı uygulanır ve yönetim icra takibi başlatabilir.'],
        ['Aidatı kiracı mı öder?', 'Günlük işletme giderleri genellikle kiracıya, demirbaş ve yatırım giderleri ev sahibine aittir; sözleşmeye yazılmalıdır.'],
      ],
    },
    en: {
      title: 'How Service Charges (Aidat) Work in Antalya Complexes',
      seo: 'Service Charges in Antalya Complexes: What to Check',
      desc: 'Why service charges differ so much between complexes, how they are set, late-payment rules and 8 questions to ask before buying.',
      html: `
<p>Under the Condominium Law, shared costs are split by land share unless the management plan says otherwise; the manager prepares an annual budget approved by the owners’ board. Security, pools, gardens, lifts and facilities drive the charge. Late payment incurs 5% per month. Before buying, ask for the last 12 months’ charges, the budget, a no-debt letter and whether short lets or pets are allowed. ${WA('Ask us')}.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_KMK)}`,
      faq: [['Who sets the service charge?', 'The owners’ board approves the manager’s annual budget.']],
    },
    ru: {
      title: 'Платежи за обслуживание (аидат) в комплексах Анталии',
      seo: 'Аидат в комплексах Анталии: что проверить',
      desc: 'Почему аидат так различается, как он устанавливается и что спросить перед покупкой.',
      html: `
<p>Общие расходы делятся по доле земли, если план управления не предусматривает иного; бюджет утверждает собрание собственников. Охрана, бассейн, сад и лифты повышают аидат. Просрочка — 5% в месяц. Перед покупкой запросите справку об отсутствии долга. ${WA('Напишите нам')}.</p>
${NOTE.ru}`,
      faq: [['Кто устанавливает аидат?', 'Собрание собственников утверждает бюджет управляющего.']],
    },
  },
  // 5) Ev satarken yapılan 10 hata
  {
    slug: 'ev-satarken-yapilan-10-hata', cat: 'rehber', date: '2026-12-10', icon: '⚠️',
    tr: {
      title: 'Ev Satarken Yapılan 10 Hata: Fiyat, Belgeler, Kapora ve Tapu Günü',
      seo: 'Ev Satarken Yapılan 10 Hata ve Nasıl Önlenir',
      desc: 'Evinizin aylarca satılmamasının ya da tapu günü sorun çıkmasının en yaygın 10 sebebi: yüksek fiyat, kötü fotoğraf, eksik belge, düşük tapu beyanı, yazısız kapora ve daha fazlası.',
      html: `
<p>Bir evin satış süresini ve fiyatını çoğu zaman piyasadan çok satıcının kararları belirler. Antalya’da yıllardır gördüğümüz en yaygın 10 hatayı ve çözümlerini derledik.</p>
<h2>1. Fiyatı emsalsiz belirlemek</h2>
<p>“Komşu şu kadara sattı” ya da “bana bu kadar lazım” fiyat değildir. Aynı site ve sokaktaki satılmış ve satıştaki evlerle yapılan bir emsal analizi gerekir. İlk iki haftada ilgi görmeyen yüksek fiyatlı ilan, sonradan indirilse de “bekleyen ev” algısı yaratır. Ayrıntılar: ${B('evimi-satarken-dogru-fiyat-nasil-belirlenir', 'evimi satarken doğru fiyat nasıl belirlenir')}.</p>
<h2>2. Kredili alıcıyı unutmak</h2>
<p>Alıcıların önemli bir kısmı krediyle alıyor ve kredi ekspertiz değerine göre hesaplanıyor. İlan fiyatı ekspertizin çok üzerindeyse bu alıcıları kaybedersiniz. Bkz. ${B('ekspertiz-raporu-nedir-nasil-okunur', 'ekspertiz raporu rehberimiz')}.</p>
<h2>3. Telefonla çekilmiş fotoğraflar</h2>
<p>Alıcının ilk gördüğü şey fotoğraftır. Karanlık, dağınık ve dikey fotoğraflar tıklamayı düşürür. Profesyonel çekim, deniz bandında drone ve kısa bir video fark yaratır.</p>
<h2>4. Belgeleri son güne bırakmak</h2>
<ul>
<li>Tapu fotokopisi, iskân, DASK poliçesi</li>
<li>Emlak vergisi borcu olmadığına dair belediye yazısı</li>
<li>Aidat borcu olmadığına dair site yönetimi yazısı</li>
<li>Varsa ipoteğin kapatılması için banka yazısı</li>
</ul>
<h2>5. Tapuda düşük bedel göstermek</h2>
<p>Harçtan tasarruf için gerçek bedelin altında beyan; vergi incelemesinde ceza, alıcının kredisinde sorun ve gelecekte değer artışı kazancı vergisinde yüksek matrah demektir. Masraf kalemleri için ${B('ev-alirken-tapu-harci-ve-masraflar-2026', 'tapu harcı ve masraflar 2026')} yazımıza bakın.</p>
<h2>6. Yazısız kapora</h2>
<p>Kapora alırken tarafları, bedeli, kalan ödemenin tarihini ve vazgeçme halinde ne olacağını yazılı hale getirin. Bkz. ${B('kapora-geri-alinir-mi-ev-alim-satim', 'kapora geri alınır mı')}.</p>
<h2>7. Evi “olduğu gibi” göstermek</h2>
<p>Küçük tamirler (damlayan musluk, kırık dolap kapağı), boyanın tazelenmesi ve eşyanın azaltılması evi daha geniş ve bakımlı gösterir; maliyeti düşük, etkisi yüksektir.</p>
<h2>8. Çok sayıda emlakçıya dağınık yetki</h2>
<p>Aynı evin farklı fiyat ve fotoğraflarla onlarca kez ilanda görünmesi alıcıda güven sorunu yaratır ve pazarlık gücünüzü düşürür. Tek elden, planlı bir pazarlama daha iyi sonuç verir.</p>
<h2>9. Kiracılı evi kiracıyla konuşmadan satmak</h2>
<p>Kiracının gösterimlere izin vermemesi satışı uzatır. Yeni malik kiracıyı ancak kanundaki sürelere uyarak çıkarabilir; bunu alıcıya doğru anlatmak gerekir. Bkz. ${B('ev-sahibi-kiraciyi-hangi-durumlarda-cikarabilir', 'kiracı tahliye sebepleri')}.</p>
<h2>10. Vergiyi hesaba katmamak</h2>
<p>Elden çıkarma tarihine ve evin edinim şekline göre değer artışı kazancı vergisi doğabilir. Satıştan önce mali müşavirinize danışın.</p>
<p>ACC HOMES’ta satışa çıkmadan önce yazılı fiyat analizi, belge kontrolü ve profesyonel çekimle başlıyoruz. ${U('sell', 'Evimi satmak istiyorum')} · ${U('laraSell', 'Lara’da evimi satmak istiyorum')} · ${WA('WhatsApp’tan yazın')}</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_TBK)}`,
      faq: [
        ['Evim neden satılmıyor?', 'En yaygın sebepler emsallerin üzerinde fiyat, zayıf fotoğraflar ve eksik belgeler. Fiyatı aynı site ve sokaktaki emsallerle yeniden değerlendirmek ilk adımdır.'],
        ['Tapuda düşük bedel göstermek yasal mı?', 'Hayır. Harç, beyan edilen bedel ile emlak vergi değerinden yüksek olanı üzerinden alınır; gerçeğe aykırı beyan vergi cezası riski taşır.'],
        ['Ev satarken hangi belgeler gerekir?', 'Tapu, kimlik, DASK poliçesi, emlak vergisi ve aidat borcu olmadığına dair yazılar; ipotek varsa bankadan kapatma yazısı.'],
      ],
    },
    en: {
      title: '10 Mistakes Sellers Make in Antalya (and How to Avoid Them)',
      seo: '10 Mistakes When Selling a Home in Antalya',
      desc: 'Pricing without comparables, ignoring mortgage buyers, poor photos, missing documents, under-declaring at the land registry, unwritten deposits and more.',
      html: `
<ol>
<li>Pricing without comparables</li>
<li>Ignoring buyers who need a mortgage (loans follow the bank valuation)</li>
<li>Phone photos instead of professional photography</li>
<li>Leaving documents (title, occupancy, DASK, tax and service-charge clearance) to the last day</li>
<li>Declaring a lower price at the land registry</li>
<li>Taking a deposit without a written agreement</li>
<li>Showing the home without small repairs</li>
<li>Listing with many agents at different prices</li>
<li>Selling a tenanted home without talking to the tenant</li>
<li>Forgetting capital gains tax</li>
</ol>
<p>We start every sale with a written price analysis, document check and professional shoot. ${WA('WhatsApp us')}.</p>
${NOTE.en}`,
      faq: [['Why is my home not selling?', 'Usually price above comparables, weak photos or missing documents.']],
    },
    ru: {
      title: '10 ошибок при продаже жилья в Анталии',
      seo: '10 ошибок при продаже квартиры в Анталии',
      desc: 'Цена без аналогов, плохие фото, отсутствие документов, заниженная цена в тапу, задаток без договора и другие ошибки.',
      html: `
<ol><li>Цена без аналогов</li><li>Игнорирование покупателей с ипотекой</li><li>Фото с телефона</li><li>Документы в последний день</li><li>Заниженная цена в тапу</li><li>Задаток без договора</li><li>Нет мелкого ремонта</li><li>Много агентов с разными ценами</li><li>Не договориться с арендатором</li><li>Забыть о налоге</li></ol>
<p>${WA('Напишите нам')}.</p>
${NOTE.ru}`,
      faq: [['Почему квартира не продаётся?', 'Чаще всего — цена выше аналогов и слабые фото.']],
    },
  },
];
