// Blog paketi 2 (05.12.2026): tahliye, kira geliri vergisi 2026, yabancıya satış, Konyaaltı mahalle rehberi, bütçeye göre ilçe seçimi (TR/EN/RU).
// Fiyatlar: Emlakjet ilan fiyatı ortalamaları (Kasım 2026) — gerçek satış fiyatı değildir, öyle belirtildi. Fiyat artışı / getiri vaadi yok.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const A = (s, t) => `<a href="{{URL:areas}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const LET = (t) => `<a href="{{URL:letAntalya}}">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const SRC = (...a) => `<ol class="nsources">${a.join('')}</ol>`;
const TB = (head, rows) => `<div class="tblw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const NOTE = {
  tr: '<p class="nnote">Bu yazı genel bilgilendirme amaçlıdır, hukuki veya vergisel danışmanlık yerine geçmez. Somut durumunuz için avukatınıza ya da mali müşavirinize danışın.</p>',
  en: '<p class="nnote">General information only, not legal or tax advice. Please consult a lawyer or accountant about your case.</p>',
  ru: '<p class="nnote">Общая информация, не юридическая и не налоговая консультация.</p>',
};
const S_TBK = L('https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6098.pdf', '6098 sayılı Türk Borçlar Kanunu (m. 315, 344, 347, 350–355)');
const S_ONER = L('https://oner.av.tr/kiraciyi-evden-cikarma/', 'Av. Öner, Kiracıyı evden çıkarma 2026: tahliye yolları ve süreleri');
const S_PWC = L('https://www.pwc.com.tr/tr/hizmetlerimiz/vergi/bultenler/2026/2026-yili-bazi-gelir-vergisi-rakamlari.html', 'PwC Vergi Bülteni 2026/02, 2026 yılı gelir vergisi rakamları (332 seri no.lu GVGT)');
const S_ALO = L('https://www.alomaliye.com/2026/03/06/2025-yili-kira-gelirlerinin-beyani-soru-cevap/', 'Alomaliye, kira gelirlerinin beyanı soru-cevap (götürü gider, 2 yıl kuralı)');
const S_VM = L('https://vergimerkezi.com.tr/kira-geliri-vergisi', 'Vergi Merkezi, kira geliri vergisi 2026 (istisna, beyan sınırları)');
const S_GVK = L('https://www.mevzuat.gov.tr/mevzuatmetin/1.4.193.pdf', '193 sayılı Gelir Vergisi Kanunu (m. 21, 70–74, 86)');
const S_DAB = L('https://www.tkgm.gov.tr/sites/default/files/2022-01/Do%CC%88viz%20bozdurma%20zorunlulug%CC%86u%20genelgesi.pdf', 'TKGM, döviz bozdurma zorunluluğu genelgesi (Döviz Alım Belgesi)');
const S_DEG = L('https://tkgm.gov.tr/sites/default/files/2024-07/2019-1%20Genelge.pdf', 'TKGM, 2019/1 sayılı Genelge (değerleme raporu aranması)');
const S_TKK = L('https://www.mevzuat.gov.tr/mevzuatmetin/1.3.2644.pdf', '2644 sayılı Tapu Kanunu (m. 35, yabancıların edinimi)');
const S_EJ = L('https://www.emlakjet.com/emlak-piyasasi/satilik-daire/antalya', 'Emlakjet, Antalya satılık daire piyasası (Kasım 2026, ilan fiyatı ortalamaları)');
const S_EJK = L('https://www.emlakjet.com/emlak-piyasasi/satilik-daire/antalya-konyaalti', 'Emlakjet, Konyaaltı mahalle bazında ilan fiyatları (Kasım 2026)');
const S_EJD = L('https://www.emlakjet.com/emlak-piyasasi/demografi/antalya-konyaalti', 'Emlakjet, Konyaaltı demografi (mahalle nüfusları)');

export const POSTS24 = [
  // 1) Tahliye
  {
    slug: 'ev-sahibi-kiraciyi-hangi-durumlarda-cikarabilir', cat: 'kiralama', date: '2026-12-05', icon: '🚪',
    tr: {
      title: 'Ev Sahibi Kiracıyı Hangi Durumlarda Çıkarabilir? 2026 Tahliye Sebepleri, Süreler ve Hatalar',
      seo: 'Kiracı Nasıl Çıkarılır? 2026 Tahliye Sebepleri ve Süreler',
      desc: 'İhtiyaç, tahliye taahhüdü, iki haklı ihtar, kira ödememe, yeni malik, yeniden inşa ve 10 yıllık uzama: ev sahibinin kiracıyı çıkarabileceği 9 durum, süreleri ve en sık yapılan hatalar.',
      html: `
<p>Türkiye’de kira sözleşmesinin süresi dolması, kiracıyı çıkarmak için tek başına yeterli değildir. Konut kiralarında kiracı, süre sonunda aynı koşullarla kalmaya devam edebilir; ev sahibi ancak <b>Türk Borçlar Kanunu’nda sayılan sebeplerden biri</b> varsa ve <b>kanundaki sürelere uyarsa</b> tahliye isteyebilir. Aşağıda 9 tahliye yolunu, sürelerini ve en sık yapılan hataları bir arada topladık.</p>
<h2>Tahliye sebepleri ve süreleri</h2>
${TB(['Sebep', 'Kanun', 'Ne zaman, nasıl?'], [
  ['<b>Kira ödememe (temerrüt)</b>', 'TBK m. 315', 'Kiracıya yazılı olarak en az 30 gün süre verilir; konut kiralarında bu süre içinde ödenmezse sözleşme feshedilip tahliye istenebilir. İcra yoluyla da takip yapılabilir.'],
  ['<b>İki haklı ihtar</b>', 'TBK m. 352/2', 'Bir kira yılı içinde kirayı geç ödediği için kiracıya iki ayrı yazılı ihtar çekilmişse, o kira yılının bitiminden itibaren 1 ay içinde dava açılabilir.'],
  ['<b>Yazılı tahliye taahhüdü</b>', 'TBK m. 352/1', 'Kiracı, ev teslim edildikten sonra belli bir tarihte çıkacağını yazılı olarak taahhüt etmişse ve çıkmamışsa, o tarihten itibaren 1 ay içinde icra takibi ya da dava yapılabilir.'],
  ['<b>Ev sahibinin ya da yakınlarının ihtiyacı</b>', 'TBK m. 350/1', 'Ev sahibi, eşi, çocukları, anne-babası ya da bakmakla yükümlü olduğu kişiler için konut ihtiyacı varsa; sözleşme süresinin bitiminden itibaren 1 ay içinde dava açılır.'],
  ['<b>Yeniden inşa veya esaslı onarım</b>', 'TBK m. 350/2', 'Yapı yeniden inşa ya da esaslı onarım gerektiriyor ve bu sırada evin kullanımı imkânsızsa; süre bitiminden itibaren 1 ay içinde dava açılır.'],
  ['<b>Yeni malikin ihtiyacı</b>', 'TBK m. 351', 'Evi sonradan satın alan kişi, edinme tarihinden itibaren 1 ay içinde durumu kiracıya yazılı bildirir ve 6 ay sonra dava açabilir; ya da sözleşme süresinin bitiminden itibaren 1 ay içinde dava açar.'],
  ['<b>Kiracının aynı ilçede evi olması</b>', 'TBK m. 352/3', 'Kiracının ya da eşinin aynı ilçe veya belde belediye sınırlarında oturmaya elverişli bir konutu varsa ve ev sahibi sözleşme kurulurken bunu bilmiyorsa, süre bitiminden itibaren 1 ay içinde dava açılır.'],
  ['<b>10 yıllık uzama süresinin dolması</b>', 'TBK m. 347', 'Sözleşme süresi bittikten sonra 10 uzama yılı geçmişse, ev sahibi her uzama yılının bitiminden en az 3 ay önce bildirimde bulunarak sebep göstermeden sözleşmeyi sona erdirebilir.'],
  ['<b>Özen borcuna aykırılık</b>', 'TBK m. 316', 'Kiracı eve kasten zarar veriyor ya da komşulara katlanılmaz biçimde rahatsızlık veriyorsa, yazılı uyarıdan sonra fesih yoluna gidilebilir.'],
])}
<h2>İhtiyaç nedeniyle tahliyede dikkat</h2>
<ul class="ticks"><li><b>İhtiyaç gerçek ve samimi olmalı.</b> Mahkemeler, daha yüksek kira almak amacıyla açılan ihtiyaç davalarını reddediyor; ihtiyacın somut ve zorunlu olduğu ispatlanmalı.</li><li><b>3 yıl yasağı:</b> İhtiyaç ya da yeniden inşa sebebiyle tahliye edilen konut, haklı bir sebep olmadan 3 yıl boyunca eski kiracı dışında birine kiralanamaz.</li><li><b>Süreyi kaçırmayın:</b> Dava sözleşme süresinin bitiminden itibaren 1 ay içinde açılmazsa sözleşme bir yıl daha uzar.</li></ul>
<h2>Tahliye taahhüdünde dikkat</h2>
<p>Taahhüdün geçerli olması için <b>evin tesliminden sonra</b> ve serbest iradeyle verilmiş olması gerekir. Kira sözleşmesiyle aynı gün imzalatılan, tarihi boş bırakılan taahhütnameler mahkemede sorun çıkarır. Tarihli, yazılı ve kiracının el yazısıyla ya da noterde düzenlenmiş taahhüt en güvenli yoldur.</p>
<h2>Arabuluculuk</h2>
<p>Kira uyuşmazlıklarında dava açmadan önce arabulucuya başvurmak zorunludur. Tahliye taahhüdüne ya da temerrüde dayalı icra takipleri ise doğrudan başlatılabilir. Hangi yolun uygun olduğunu avukatınızla belirleyin.</p>
<h2>En sık yapılan 6 hata</h2>
<ol><li>Süre dolunca kiracıyı “sözleşme bitti” diyerek çıkarmaya çalışmak</li><li>Kilidi değiştirmek, suyu ya da elektriği kesmek (hukuka aykırıdır, cezai sonuç doğurabilir)</li><li>İhtarları sözlü ya da WhatsApp’tan yapmak; noterden ya da iadeli taahhütlü göndermemek</li><li>1 aylık dava süresini kaçırmak</li><li>Kira sözleşmesiyle aynı anda tahliye taahhüdü imzalatmak</li><li>Kiracıyı seçmeden önce gelir ve referans kontrolü yapmamak</li></ol>
<h2>Sorunu baştan önlemek</h2>
<p>Tahliye davalarının çoğu, kiracı seçimi ve sözleşme aşamasında önlenebilir. ACC HOMES olarak ${LET('kiralama hizmetimizde')} kiracı adayının gelir ve referans kontrolünü yapıyor, kira artışını yasal sınırla takip ediyor, gecikmede yazılı bildirim sürecini zamanında başlatıyoruz. Kira artış oranını ${B('kira-artis-orani', 'aylık güncellenen tablomuzdan')} görebilirsiniz. Ev sahibinden kiralama komisyonu almıyoruz. ${WA('WhatsApp’tan yazın')}.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_TBK, S_ONER)}`,
      faq: [
        ['Kira sözleşmesi bitince kiracı çıkmak zorunda mı?', 'Hayır. Konut kiralarında kiracı bildirimde bulunmadıkça sözleşme aynı koşullarla bir yıl uzar. Ev sahibi ancak kanundaki tahliye sebeplerinden biri varsa tahliye isteyebilir.'],
        ['10 yıl dolunca kiracı çıkarılabilir mi?', 'Evet. Sözleşme süresinin bitiminden sonra 10 uzama yılı dolmuşsa ev sahibi, her uzama yılının bitiminden en az 3 ay önce bildirimde bulunarak sebep göstermeden sözleşmeyi sona erdirebilir.'],
        ['Ev sahibi oğlu için kiracıyı çıkarabilir mi?', 'Çocuğun gerçek ve zorunlu konut ihtiyacı varsa evet. Dava sözleşme süresinin bitiminden itibaren 1 ay içinde açılmalıdır; tahliye edilen ev 3 yıl başkasına kiralanamaz.'],
        ['Yeni ev sahibi kiracıyı çıkarabilir mi?', 'Yeni malik ihtiyacı varsa edinme tarihinden itibaren 1 ay içinde kiracıya yazılı bildirim yapar ve 6 ay sonra dava açabilir.'],
      ],
    },
    en: {
      title: 'When Can a Landlord Evict a Tenant in Turkey? 2026 Grounds, Deadlines and Mistakes',
      seo: 'Evicting a Tenant in Turkey: Grounds and Deadlines 2026',
      desc: 'Non-payment, two justified notices, written eviction undertaking, own need, new owner, renovation and the 10-year rule: the legal grounds and deadlines for eviction in Turkey.',
      html: `
<p>In Turkey a residential lease does not end just because its term expires; the tenant may stay. A landlord can recover the property only on a ground set out in the Code of Obligations and within strict deadlines.</p>
${TB(['Ground', 'Article', 'How and when'], [
  ['Non-payment', 'Art. 315', 'Written notice with at least 30 days to pay; then termination and eviction.'],
  ['Two justified notices', 'Art. 352/2', 'Two written notices for late rent in one lease year; sue within 1 month after that year ends.'],
  ['Written undertaking to vacate', 'Art. 352/1', 'Given after handover; enforce within 1 month of the date.'],
  ['Own or family need', 'Art. 350/1', 'Sue within 1 month after the lease term ends.'],
  ['Rebuilding or major repair', 'Art. 350/2', 'Sue within 1 month after the term ends.'],
  ['New owner’s need', 'Art. 351', 'Notify within 1 month of purchase and sue after 6 months, or sue within 1 month after the term.'],
  ['Tenant owns a home in the same district', 'Art. 352/3', 'Sue within 1 month after the term ends.'],
  ['10-year extension period ends', 'Art. 347', 'Give notice at least 3 months before the end of the lease year; no reason needed.'],
])}
<p>A home recovered for own need or rebuilding cannot be let to anyone but the former tenant for 3 years without a valid reason. Mediation is mandatory before most lease lawsuits. Never change locks or cut utilities.</p>
<p>Prevention is easier: our ${LET('letting service')} screens tenants and tracks legal rent increases. No letting fee is charged to landlords. ${WA('Message us')}.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_TBK, S_ONER)}`,
      faq: [['Must a tenant leave when the lease ends in Turkey?', 'No. The lease renews for a year unless the tenant gives notice; the landlord needs a legal ground.']],
    },
    ru: {
      title: 'Когда арендодатель может выселить арендатора в Турции: основания и сроки 2026',
      seo: 'Выселение арендатора в Турции: основания и сроки',
      desc: 'Неуплата, два обоснованных предупреждения, письменное обязательство, собственная нужда, новый владелец и правило 10 лет: основания и сроки выселения.',
      html: `
<p>В Турции окончание срока договора аренды жилья само по себе не обязывает арендатора съехать. Арендодатель может вернуть жильё только по основаниям Обязательственного кодекса и в строгие сроки.</p>
${TB(['Основание', 'Статья', 'Срок'], [
  ['Неуплата', '315', 'Письменное требование с 30-дневным сроком'],
  ['Два обоснованных предупреждения за год', '352/2', 'Иск в течение 1 месяца после конца арендного года'],
  ['Письменное обязательство освободить', '352/1', 'В течение 1 месяца с указанной даты'],
  ['Нужда собственника или семьи', '350/1', 'Иск в течение 1 месяца после окончания срока'],
  ['Новый владелец', '351', 'Уведомление за 1 месяц, иск через 6 месяцев'],
  ['10 лет продлений', '347', 'Уведомление за 3 месяца до конца года аренды'],
])}
<p>Нельзя менять замки и отключать коммунальные услуги. ${LET('Наша услуга по сдаче')} снижает риски с самого начала. ${WA('Напишите нам')}.</p>
${NOTE.ru}
<h2>Источники</h2>${SRC(S_TBK)}`,
      faq: [['Обязан ли арендатор съехать после окончания договора?', 'Нет, договор продлевается на год; нужен законный повод.']],
    },
  },

  // 2) Kira geliri vergisi 2026
  {
    slug: 'kira-geliri-vergisi-2026-beyanname-istisna', cat: 'vergi', date: '2026-12-05', icon: '🧾',
    tr: {
      title: 'Kira Geliri Vergisi 2026: 58.000 TL İstisna, Beyanname, Götürü Gider ve Örnek Hesap',
      seo: 'Kira Geliri Vergisi 2026: İstisna, Beyan ve Hesaplama',
      desc: '2026’da konut kira geliri istisnası 58.000 TL. Kimler yararlanamaz, beyanname ne zaman verilir, götürü ve gerçek gider farkı, işyeri stopajı ve aylık 30.000 TL kira için örnek hesap.',
      html: `
<p>Evini kiraya veren herkesin her yıl Mart ayında sorduğu soru: “Kira vergisi ödeyecek miyim, ne kadar?” 2026’da elde edilen kira gelirleri için kurallar ve rakamlar aşağıda. Beyanname Mart 2027’de verilecek.</p>
<h2>2026 rakamları bir bakışta</h2>
${TB(['Kalem', '2026'], [
  ['Konut kira geliri istisnası', '<b>58.000 TL</b> (yıllık, kişi başı)'],
  ['İstisnadan yararlanmayı engelleyen toplam gelir', 'Ücret, kira, menkul sermaye iradı ve kazançların gayrisafi toplamı <b>1.500.000 TL</b>’yi aşanlar'],
  ['Götürü gider oranı', '<b>%15</b> (belge gerekmez)'],
  ['İşyeri kirasında stopaj', 'Kiracı şirket ya da esnafsa brüt kiranın <b>%20</b>’si'],
  ['Stopajlı işyeri kirasında beyan sınırı', '<b>400.000 TL</b>'],
  ['Beyanname', '<b>1–31 Mart 2027</b>, vergi Mart ve Temmuz 2027’de iki taksit'],
])}
<h2>Gelir vergisi tarifesi (2026, ücret dışı gelirler)</h2>
${TB(['Gelir dilimi', 'Oran'], [['190.000 TL’ye kadar', '%15'], ['400.000 TL’ye kadar olan kısım', '%20'], ['1.000.000 TL’ye kadar olan kısım', '%27'], ['5.300.000 TL’ye kadar olan kısım', '%35'], ['Üzeri', '%40']])}
<h2>Kimler beyanname vermez?</h2>
<ul class="ticks"><li>2026’daki toplam <b>konut</b> kira geliri 58.000 TL’yi aşmayanlar (başka beyan zorunluluğu yoksa)</li><li>Yalnızca stopajlı işyeri kirası alan ve bunun toplamı 400.000 TL’yi aşmayanlar</li></ul>
<p>Dikkat: Her malik kendi payı için ayrı değerlendirilir. Eşlerin ortak evinde kira geliri paylara göre bölünür; “aile reisi beyanı” yoktur.</p>
<h2>Kimler 58.000 TL istisnasından yararlanamaz?</h2>
<ul class="ticks"><li>Ticari, zirai veya mesleki kazancı nedeniyle zaten beyanname verenler</li><li>Ücret, kira, menkul sermaye iradı ve diğer kazançlarının gayrisafi toplamı 1.500.000 TL’yi aşanlar</li><li>Kira gelirini süresinde beyan etmeyen ya da eksik beyan edenler (istisna eksik beyan edilen kısım için kaybedilir)</li></ul>
<h2>Gider yöntemi: götürü mü, gerçek mi?</h2>
<p><b>Götürü gider</b> yönteminde istisna düşüldükten sonra kalan tutarın %15’i belge aranmadan gider sayılır. <b>Gerçek gider</b> yönteminde aidat (ev sahibine aitse), onarım, sigorta, emlak vergisi, amortisman gibi belgeli giderler düşülür. Götürü gideri seçen 2 yıl geçmeden gerçek gidere dönemez. 2025’ten itibaren konutlarda kredi faizinin gider yazılması kaldırıldı.</p>
<h2>Örnek hesap: aylık 30.000 TL kira</h2>
${TB(['Adım', 'Tutar'], [
  ['Yıllık kira (12 × 30.000)', '360.000 TL'],
  ['İstisna', '− 58.000 TL'],
  ['Kalan', '302.000 TL'],
  ['Götürü gider (%15)', '− 45.300 TL'],
  ['Vergi matrahı', '256.700 TL'],
  ['Vergi: 190.000 × %15 + 66.700 × %20', '28.500 + 13.340 = <b>41.840 TL</b>'],
])}
<p>Bu kişinin başka geliri olmadığı ve 1.500.000 TL sınırını aşmadığı varsayılmıştır. Ücret geliri olanlarda kira geliri ücretle birleşebilir ve vergi dilimi yükselir; kendi hesabınızı mali müşavirinizle yapın.</p>
<h2>Döviz cinsinden kira</h2>
<p>Yabancı para cinsinden alınan kira, tahsil edildiği tarihteki kur üzerinden Türk lirasına çevrilerek beyan edilir.</p>
<h2>Beyan etmezseniz</h2>
<p>Vergi dairesi banka kayıtları, e-Devlet kira sözleşmesi bilgileri ve tapu kayıtları üzerinden kira gelirlerini tespit edebiliyor. Beyan edilmeyen kirada istisna hakkı kaybedilir; vergi ziyaı cezası ve gecikme faizi uygulanır. Kirayı banka aracılığıyla, açıklamalı tahsil etmek hem sizi hem kiracıyı korur.</p>
<p>Hazır Beyan Sistemi’nde e-Devlet şifrenizle beyannamenizi kendiniz verebilirsiniz. ACC HOMES ${LET('kiralama hizmetinde')} kira tahsilatı ve yıllık kira dökümü ev sahibine düzenli raporlanıyor; beyan için mali müşavirinize hazır veri veriyorsunuz. Kira artışı için ${B('kira-artis-orani', 'güncel artış oranı tablomuza')} bakabilirsiniz.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_PWC, S_VM, S_ALO, S_GVK)}`,
      faq: [
        ['2026 kira geliri istisnası ne kadar?', '2026’da elde edilen konut kira gelirleri için istisna 58.000 TL’dir. Toplam konut kira geliri bunu aşmayan ve başka beyan zorunluluğu olmayanlar beyanname vermez.'],
        ['Kira geliri beyannamesi ne zaman verilir?', '2026 gelirleri için 1–31 Mart 2027 arasında. Vergi Mart ve Temmuz aylarında iki eşit taksitte ödenir.'],
        ['Aylık 30.000 TL kira alan ne kadar vergi öder?', 'Başka geliri yoksa ve götürü gider seçerse: 360.000 TL yıllık kiradan 58.000 TL istisna ve %15 götürü gider düşüldükten sonra 256.700 TL matrah üzerinden yaklaşık 41.840 TL.'],
        ['Kimler kira istisnasından yararlanamaz?', 'Ticari, zirai veya mesleki kazancı nedeniyle beyanname verenler ve toplam geliri 1.500.000 TL’yi aşanlar.'],
      ],
    },
    en: {
      title: 'Rental Income Tax in Turkey 2026: TRY 58,000 Exemption, Filing and an Example',
      seo: 'Turkey Rental Income Tax 2026: Exemption, Filing, Example',
      desc: 'Residential rent exemption for 2026 is TRY 58,000. Who cannot use it, when to file, lump-sum vs actual expenses, withholding on commercial rent and a worked example.',
      html: `
<p>If you let a home in Turkey, here are the 2026 rules. The return for 2026 income is filed in March 2027.</p>
${TB(['Item', '2026'], [
  ['Residential rent exemption', 'TRY 58,000 per person per year'],
  ['Income that blocks the exemption', 'Total gross income above TRY 1,500,000'],
  ['Lump-sum expense', '15%, no receipts'],
  ['Withholding on commercial rent', '20% if the tenant is a business'],
  ['Filing', '1–31 March 2027; tax paid in March and July'],
])}
${TB(['Bracket (non-wage income)', 'Rate'], [['Up to TRY 190,000', '15%'], ['Up to TRY 400,000', '20%'], ['Up to TRY 1,000,000', '27%'], ['Up to TRY 5,300,000', '35%'], ['Above', '40%']])}
<h2>Example: TRY 30,000 a month</h2>
<p>Annual rent TRY 360,000 − exemption 58,000 = 302,000; minus 15% lump-sum expense (45,300) = taxable 256,700. Tax: 190,000 × 15% + 66,700 × 20% = <b>TRY 41,840</b> (no other income assumed).</p>
<p>Rent received in foreign currency is converted at the exchange rate on the day of receipt. Unfiled rent loses the exemption and attracts penalties. Our ${LET('letting service')} gives landlords a yearly rent statement for their accountant.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_PWC, S_VM, S_ALO)}`,
      faq: [['What is the rental income exemption in Turkey for 2026?', 'TRY 58,000 per person for residential rent received in 2026.']],
    },
    ru: {
      title: 'Налог на доход от аренды в Турции 2026: льгота 58 000 TRY, декларация и пример',
      seo: 'Налог на аренду в Турции 2026: льгота и расчёт',
      desc: 'Льгота по аренде жилья за 2026 год — 58 000 TRY. Кто не может ею воспользоваться, когда подавать декларацию, расходы и пример расчёта.',
      html: `
<p>Правила для доходов от аренды, полученных в 2026 году (декларация — в марте 2027).</p>
${TB(['Пункт', '2026'], [['Льгота по аренде жилья', '58 000 TRY на человека в год'], ['Не применяется при доходе', 'свыше 1 500 000 TRY'], ['Фиксированный вычет', '15%'], ['Декларация', '1–31 марта 2027']])}
<p>Пример: аренда 30 000 TRY в месяц → 360 000 − 58 000 − 15% = 256 700 TRY базы; налог ≈ <b>41 840 TRY</b>. Аренда в валюте пересчитывается по курсу на дату получения. ${LET('Наша услуга по сдаче')} даёт годовой отчёт по аренде.</p>
${NOTE.ru}
<h2>Источники</h2>${SRC(S_PWC, S_VM)}`,
      faq: [['Какая льгота по аренде в 2026 году?', '58 000 TRY на человека за жилую аренду.']],
    },
  },

  // 3) Yabancıya ev satarken
  {
    slug: 'yabanciya-ev-satarken-dikkat-edilecekler', cat: 'rehber', date: '2026-12-05', icon: '🌍',
    tr: {
      title: 'Yabancıya Ev Satarken Dikkat Edilecekler 2026: Değerleme Raporu, Döviz Alım Belgesi, Ödeme ve Tapu',
      seo: 'Yabancıya Ev Satmak: Değerleme, DAB ve Tapu Süreci',
      desc: 'Evinizi yabancı bir alıcıya satarken: değerleme raporu kimden istenir, Döviz Alım Belgesi nedir, döviz cinsinden sözleşme yapılabilir mi, ödeme ve tapu günü nasıl planlanır.',
      html: `
<p>Antalya, yabancıların en çok konut aldığı illerden biri. Bu da satıcılar için daha geniş bir alıcı kitlesi demek. Ama yabancıya satış, Türk alıcıya satıştan birkaç adım farklıdır. Satıcı olarak bu adımları önceden bilirseniz tapu günü sürpriz yaşamazsınız.</p>
<h2>1. Mülk yabancıya satılabilir mi?</h2>
<ul class="ticks"><li><b>Askeri yasak ve güvenlik bölgeleri:</b> Bu bölgelerdeki taşınmazlar yabancılara satılamaz. Tapu müdürlüğü ilgili kurumlardan görüş alır.</li><li><b>Sınırlar:</b> Tapu Kanunu m. 35’e göre yabancıların edinebileceği taşınmazların toplamı ilçe yüzölçümünün %10’unu, kişi başına ülke genelinde 30 hektarı geçemez.</li><li><b>Karşılıklılık:</b> Bazı ülke vatandaşlarının edinimi kısıtlıdır.</li></ul>
<p>Bu kontrolleri teklif aşamasında yapıyoruz; satışın en sonunda “bu bölge yabancıya kapalı” cevabı almak zaman kaybettirir.</p>
<h2>2. Değerleme raporu</h2>
<p>TKGM’nin 2019/1 sayılı genelgesine göre <b>alıcının yabancı gerçek kişi olduğu</b> satışlarda SPK lisanslı bir kuruluştan değerleme raporu istenir; rapor Web Tapu üzerinden talep edilir ve 3 ay geçerlidir. Satıcı yabancı, alıcı Türk ise rapor aranmaz. Rapordaki değer satış bedeli ve harç matrahı için bağlayıcı değildir; ancak vatandaşlık başvurularında belirleyici olabilir. Raporun maliyeti için <a href="/araclar/tapu-harci-ve-alim-maliyeti/">alım maliyeti aracımıza</a> bakabilirsiniz (GABİM 2026 asgari ücreti: 250 m²’ye kadar 17.622 TL).</p>
<h2>3. Döviz Alım Belgesi (DAB)</h2>
<p>Yabancı gerçek kişinin alıcı olduğu satışlarda satış bedeli kadar dövizin Türkiye’deki bir bankaya satılması (bozdurulması) ve bankanın düzenlediği <b>Döviz Alım Belgesi’nin tapu işleminden önce</b> tapu müdürlüğüne sunulması gerekir. Dövizi alıcı, satıcı ya da bunların vekilleri bozdurabilir. Ayrıca alıcıdan satıcıya ödemeyi gösteren banka dekontu istenir.</p>
<h2>4. Döviz cinsinden sözleşme</h2>
<p>Türkiye’de yerleşik kişiler arasında konut satış sözleşmesinde bedel kural olarak Türk lirası olmalıdır. Kambiyo mevzuatına göre <b>yabancı gerçek kişilerin alıcı olduğu</b> satış sözleşmeleri döviz cinsinden düzenlenebilir. Uygulamada tapuda bedel Türk lirası karşılığıyla beyan edilir; kur ve ödeme tarihini sözleşmede netleştirin.</p>
<h2>5. Ödeme güvenliği</h2>
<ul class="ticks"><li>Ödemeyi yalnızca banka üzerinden, sizin adınıza açılmış hesaba alın.</li><li>Yurt dışından gelecek transferler için alıcının bankasına ve tutar limitlerine göre süre planlayın; transfer günlerce sürebilir.</li><li>Tapu günü ödemenin hesabınıza geçtiğini görmeden imza atmayın. Alternatif: ${B('tapuda-guvenli-odeme-sistemi-2026', 'tapuda güvenli ödeme sistemi')}.</li><li>Nakit ve “elden ödeme” teklifini kabul etmeyin.</li></ul>
<h2>6. Tercüman ve vekâlet</h2>
<p>Türkçe bilmeyen alıcı için tapuda yeminli tercüman bulunur (ortalama 10.000 TL; genellikle alıcı öder). Alıcı Türkiye’de değilse vekâletle işlem yapılabilir; vekâletin satın alma yetkisini kapsadığını kontrol edin.</p>
<h2>7. Satıcının vergileri</h2>
<p>Satıcı tapu harcı payını (%2) öder. Evi 5 yıldan kısa süre önce aldıysanız değer artış kazancı vergisi doğabilir; ${'<a href="/araclar/deger-artis-kazanci-vergisi/">değer artış kazancı aracımızla</a>'} tahmini hesaplayabilirsiniz. Müteahhit değilseniz KDV doğmaz.</p>
<h2>8. Doğru fiyat ve doğru alıcıya ulaşmak</h2>
<p>Yabancı alıcılar ilanı kendi dillerinde, net bilgiyle ve video ile görmek istiyor. ACC HOMES 12 dilde hizmet veriyor; ilanlarınızı İngilizce, Rusça ve diğer dillerde yayınlıyor, yabancı alıcı sürecini değerleme raporundan DAB’ye kadar yönetiyoruz. Fotoğraf ve ilan masrafı ACC’ye aittir. ${WA('Evinizi değerlendirelim')}.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_DEG, S_DAB, S_TKK)}`,
      faq: [
        ['Yabancıya satışta değerleme raporunu kim yaptırır?', 'Alıcının yabancı gerçek kişi olduğu satışlarda rapor istenir ve Web Tapu üzerinden talep edilir; masrafı genellikle alıcı öder. Satıcı yabancı, alıcı Türk ise rapor aranmaz.'],
        ['Döviz Alım Belgesi nedir?', 'Satış bedeli kadar dövizin Türkiye’de bir bankaya bozdurulduğunu gösteren belgedir. Yabancının alıcı olduğu satışlarda tapu işleminden önce sunulması zorunludur.'],
        ['Yabancıya döviz ile ev satılabilir mi?', 'Yabancı gerçek kişinin alıcı olduğu satış sözleşmeleri döviz cinsinden düzenlenebilir; tapuda bedel Türk lirası karşılığıyla beyan edilir.'],
        ['Her ev yabancıya satılabilir mi?', 'Hayır. Askeri yasak ve güvenlik bölgelerindeki taşınmazlar satılamaz; ilçe bazında %10 ve kişi başı 30 hektar sınırı vardır.'],
      ],
    },
    en: {
      title: 'Selling Your Home to a Foreign Buyer in Turkey: Valuation Report, Currency Certificate and Payment',
      seo: 'Selling Property to a Foreigner in Turkey: Seller’s Guide',
      desc: 'What sellers need when the buyer is a foreigner: restricted zones, valuation report, foreign exchange certificate (DAB), contracts in foreign currency, safe payment and taxes.',
      html: `
<p>Antalya is one of Turkey’s top provinces for foreign buyers. Selling to one takes a few extra steps.</p>
<ul class="ticks"><li><b>Eligibility:</b> no sales in military or security zones; foreigners may own up to 10% of a district’s area and 30 hectares per person.</li><li><b>Valuation report:</b> required when the buyer is a foreign individual; ordered via Web Tapu, valid 3 months. Not required if a foreign seller sells to a Turkish buyer.</li><li><b>Foreign exchange certificate (DAB):</b> foreign currency equal to the price must be sold to a Turkish bank before the deed transfer, by the buyer, seller or their representatives.</li><li><b>Currency:</b> contracts with foreign individual buyers may be in foreign currency; the deed shows the lira equivalent.</li><li><b>Payment:</b> bank only, to your own account; do not sign until funds have arrived.</li><li><b>Translator and power of attorney:</b> a sworn translator is required if the buyer does not speak Turkish.</li><li><b>Seller’s taxes:</b> 2% deed fee; capital gains tax may apply if owned under 5 years.</li></ul>
<p>ACC HOMES serves buyers in 12 languages and manages the foreign-buyer process end to end; photography and listing costs are covered by ACC. ${WA('Talk to us')}.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_DEG, S_DAB, S_TKK)}`,
      faq: [['Who orders the valuation report when selling to a foreigner?', 'It is required when the buyer is a foreign individual and is ordered via Web Tapu, usually paid by the buyer.']],
    },
    ru: {
      title: 'Продажа жилья иностранцу в Турции: оценка, справка о продаже валюты и оплата',
      seo: 'Продажа недвижимости иностранцу в Турции',
      desc: 'Что нужно продавцу, если покупатель — иностранец: запретные зоны, отчёт об оценке, справка DAB, договор в валюте, безопасная оплата.',
      html: `
<ul class="ticks"><li><b>Ограничения:</b> нельзя продавать в военных зонах; лимиты 10% площади района и 30 га на человека.</li><li><b>Отчёт об оценке:</b> обязателен, если покупатель — иностранец; действует 3 месяца.</li><li><b>DAB:</b> валюта в размере цены продаётся турецкому банку до сделки.</li><li><b>Валюта договора:</b> с иностранным покупателем договор может быть в валюте.</li><li><b>Оплата:</b> только через банк на ваш счёт.</li><li><b>Переводчик</b> обязателен, если покупатель не говорит по‑турецки.</li></ul>
<p>ACC HOMES работает на 12 языках. ${WA('Напишите нам')}.</p>
${NOTE.ru}
<h2>Источники</h2>${SRC(S_DEG, S_DAB)}`,
      faq: [['Нужен ли отчёт об оценке при продаже иностранцу?', 'Да, если покупатель — иностранное физическое лицо.']],
    },
  },

  // 4) Konyaaltı mahalle rehberi
  {
    slug: 'konyaalti-mahalleleri-rehberi', cat: 'bolge', date: '2026-12-05', icon: '🏖️',
    tr: {
      title: 'Konyaaltı Mahalleleri Rehberi 2026: Liman, Hurma, Sarısu, Uncalı, Gürsu ve Diğerleri',
      seo: 'Konyaaltı Mahalleleri: Nerede Ev Alınır, Nerede Kiralanır?',
      desc: 'Konyaaltı’nın mahallelerini yaşam, ulaşım, alıcı profili ve Kasım 2026 ilan fiyatı ortalamalarıyla karşılaştırdık: Liman, Hurma, Sarısu, Uncalı, Gürsu, Arapsuyu, Altınkum, Pınarbaşı ve daha fazlası.',
      html: `
<p>Konyaaltı, Antalya’nın batı yakasında, Beydağları ile deniz arasında uzanan ilçesi. Yaklaşık 196 bin nüfusuyla hem kalabalık bir şehir ilçesi hem de sahil yaşamının merkezi. Ama “Konyaaltı’nda ev” dediğimizde sahile yürüme mesafesindeki bir daire ile Uncalı’daki bir site dairesi ya da Geyikbayırı’ndaki bir müstakil ev çok farklı yaşamlar sunar. Bu rehberde mahalleleri yaşam ve alıcı profiline göre gruplandırdık.</p>
<h2>Fiyatlar bir bakışta (ilan fiyatı ortalaması, Kasım 2026)</h2>
${TB(['Mahalle', 'Ortalama ilan m² fiyatı'], [
  ['Kuşkavağı', '144.842 TL'], ['Uncalı', '115.550 TL'], ['Gürsu', '108.570 TL'], ['Arapsuyu', '101.302 TL'], ['Liman', '97.178 TL'], ['Molla Yusuf', '91.227 TL'], ['Pınarbaşı', '91.130 TL'], ['Altınkum', '86.178 TL'], ['Akkuyu', '85.773 TL'], ['Uluç', '85.356 TL'], ['Hurma', '81.709 TL'], ['Sarısu', '79.414 TL'], ['Öğretmenevleri', '75.533 TL'], ['Toros', '68.796 TL'], ['Siteler', '66.731 TL'], ['<b>Konyaaltı ortalaması</b>', '<b>88.213 TL</b>'],
])}
<p class="note">Bu rakamlar Emlakjet’teki <b>ilan</b> fiyatlarının ortalamasıdır; gerçek satış fiyatı, binanın yaşı, kat, cephe ve site imkânlarına göre önemli ölçüde farklı olabilir. Bir daire için doğru fiyatı emsal analiziyle belirliyoruz.</p>
<h2>1. Sahil hattı: Liman, Gürsu, Altınkum, Arapsuyu, Kuşkavağı</h2>
<p>Konyaaltı Plajı’na yürüme mesafesindeki mahalleler. Akdeniz Bulvarı boyunca kafe, restoran ve sahil parkları; Arapsuyu’nda büyük alışveriş merkezi, Liman’da yat limanı ve teleferik bağlantısı var. Yaz aylarında hareketli, kış aylarında sakin bir sahil yaşamı sunar. Emeklilerin, yabancı alıcıların ve kısa dönem kira düşünenlerin ilk tercihi. Kuşkavağı ve Gürsu’nun deniz manzaralı yeni projeleri ilçenin en yüksek fiyat seviyesinde.</p>
<ul class="ticks"><li><b>Kime uygun:</b> deniz yaşamı isteyenler, yabancı alıcılar, emekliler</li><li><b>Dikkat:</b> yaz yoğunluğu ve otopark; kısa dönem kiralamada izin ve site yönetim planı (${B('antalya-evimi-kiraya-vermek-istiyorum', 'kiralama rehberimiz')})</li></ul>
<h2>2. Batı ve yeni gelişim: Hurma, Sarısu, Akkuyu</h2>
<p>Hurma, ilçenin en kalabalık mahallesi (yaklaşık 27,5 bin kişi). Son yıllarda havuzlu sitelerle hızla gelişti; Boğaçayı rekreasyon alanı ve Sarısu plajlarına yakın. Sarısu daha sakin, plaj ve doğa odaklı. Bu hat, sahil hattına göre daha uygun m² fiyatı ve daha yeni yapı stoku sunuyor. Ayrıntılı bölge rehberi: ${A('hurma', 'Hurma')} ve ${A('liman-sarisu', 'Liman–Sarısu')}.</p>
<ul class="ticks"><li><b>Kime uygun:</b> çocuklu aileler, havuzlu site isteyenler, ilk evini alanlar</li><li><b>Dikkat:</b> yeni projelerde iskân ve teslim durumu (${B('kat-irtifaki-mi-kat-mulkiyeti-mi', 'kat irtifakı mı, kat mülkiyeti mi')})</li></ul>
<h2>3. Kuzey ve aile yaşamı: Uncalı, Öğretmenevleri, Molla Yusuf, Uluç, Siteler, Toros</h2>
<p>Sahile birkaç dakikalık araç mesafesinde, daha sakin ve yerleşik mahalleler. Uncalı, büyük siteleri ve yüksek gelir profiliyle öne çıkıyor; Öğretmenevleri ve Molla Yusuf sakin aile yaşamıyla tercih ediliyor. Siteler ve Toros daha eski yapı stoku sayesinde ilçede görece uygun fiyatlı seçenekler sunuyor.</p>
<ul class="ticks"><li><b>Kime uygun:</b> okul ve günlük yaşam odaklı aileler, uzun dönem kiracılar</li><li><b>Dikkat:</b> eski binalarda deprem dayanımı ve kentsel dönüşüm durumu</li></ul>
<h2>4. Üniversite çevresi: Pınarbaşı</h2>
<p>Akdeniz Üniversitesi’ne yakınlığıyla öğrenci ve akademisyen yoğunluğu yüksek (yaklaşık 21 bin kişi). 1+1 ve 2+1 daireler kiralık talebinde öne çıkar; yatırım amaçlı alımda kira talebi düzenlidir.</p>
<h2>5. Dağ eteği ve müstakil yaşam: Hacısekililer, Doyran, Geyikbayırı</h2>
<p>Şehirden 15–30 dakika uzaklıkta, bahçeli müstakil ev ve villa yaşamı. Geyikbayırı doğa sporları ve kaya tırmanışıyla bilinir. Villa seçenekleri için <a href="https://accvillas.com/konyaalti-satilik-villa/" target="_blank" rel="noopener">ACC VILLAS Konyaaltı</a> sayfamıza bakabilirsiniz.</p>
<ul class="ticks"><li><b>Dikkat:</b> imar durumu, tarla üzerindeki yapılar, yol ve altyapı (${B('tapu-terimleri-sozlugu', 'tapu terimleri sözlüğü')})</li></ul>
<h2>Konyaaltı’nda alırken 5 kontrol</h2>
<ol><li>Binanın yaşı ve deprem raporu</li><li>İskân ve tapu türü</li><li>Site aidatı ve yönetim planı (kısa dönem kiralamaya izin var mı?)</li><li>Otopark ve yaz yoğunluğu</li><li>Emsal satışlar: ilan fiyatı değil, gerçekleşen satış</li></ol>
<p>Konyaaltı’ndaki ilanlarımızı <a href="{{URL:list}}">ilanlar sayfasında</a> görebilir, ${WA('WhatsApp’tan')} bütçenize uygun mahalleyi birlikte belirleyebiliriz.</p>
<h2>Kaynaklar</h2>${SRC(S_EJK, S_EJD)}`,
      faq: [
        ['Konyaaltı’nda en pahalı mahalle hangisi?', 'Emlakjet’in Kasım 2026 ilan fiyatı ortalamalarına göre Kuşkavağı (yaklaşık 144.842 TL/m²), ardından Uncalı ve Gürsu geliyor. Bunlar ilan fiyatıdır, gerçek satış fiyatı farklı olabilir.'],
        ['Konyaaltı’nda aileler için hangi mahalleler uygun?', 'Hurma ve Sarısu havuzlu siteleri ve yeni yapı stokuyla; Uncalı, Öğretmenevleri ve Molla Yusuf ise sakin, yerleşik yapısıyla ailelerin sık tercih ettiği mahalleler.'],
        ['Konyaaltı’nda görece uygun fiyatlı mahalleler hangileri?', 'İlan fiyatı ortalamalarına göre Siteler, Toros ve Öğretmenevleri ilçe ortalamasının altında.'],
      ],
    },
    en: {
      title: 'Konyaaltı Neighbourhood Guide 2026: Where to Buy or Rent in Antalya’s West',
      seo: 'Konyaaltı Neighbourhoods Guide: Liman, Hurma, Sarısu, Uncalı',
      desc: 'Konyaaltı’s neighbourhoods compared by lifestyle, buyer profile and November 2026 average asking prices: Liman, Hurma, Sarısu, Uncalı, Gürsu, Arapsuyu and more.',
      html: `
<p>Konyaaltı, home to about 196,000 people, stretches between the Taurus mountains and the sea west of Antalya’s centre.</p>
${TB(['Neighbourhood', 'Avg. asking price per m² (Nov 2026)'], [['Kuşkavağı', 'TRY 144,842'], ['Uncalı', 'TRY 115,550'], ['Gürsu', 'TRY 108,570'], ['Arapsuyu', 'TRY 101,302'], ['Liman', 'TRY 97,178'], ['Pınarbaşı', 'TRY 91,130'], ['Altınkum', 'TRY 86,178'], ['Hurma', 'TRY 81,709'], ['Sarısu', 'TRY 79,414'], ['Siteler', 'TRY 66,731'], ['Konyaaltı average', 'TRY 88,213']])}
<p class="note">Asking-price averages from Emlakjet, not sale prices.</p>
<ul class="ticks"><li><b>Beach line (Liman, Gürsu, Altınkum, Arapsuyu, Kuşkavağı):</b> walk to Konyaaltı Beach; popular with foreign buyers and retirees.</li><li><b>West (Hurma, Sarısu, Akkuyu):</b> newer gated complexes with pools, near Boğaçayı park; good for families.</li><li><b>North (Uncalı, Öğretmenevleri, Molla Yusuf, Siteler, Toros):</b> quieter, established; older stock is more affordable.</li><li><b>Pınarbaşı:</b> next to Akdeniz University; steady rental demand.</li><li><b>Foothills (Hacısekililer, Doyran, Geyikbayırı):</b> detached homes and villas.</li></ul>
<p>${WA('Message us')} to match a neighbourhood to your budget.</p>
<h2>Sources</h2>${SRC(S_EJK, S_EJD)}`,
      faq: [['Which is the most expensive neighbourhood in Konyaaltı?', 'By November 2026 asking prices, Kuşkavağı, followed by Uncalı and Gürsu.']],
    },
    ru: {
      title: 'Районы Коньяалты 2026: где купить или снять жильё в Анталии',
      seo: 'Районы Коньяалты: Лиман, Хурма, Сарысу, Унджалы',
      desc: 'Сравнение районов Коньяалты по образу жизни и средним ценам объявлений (ноябрь 2026): Лиман, Хурма, Сарысу, Унджалы, Гюрсу, Арапсую.',
      html: `
${TB(['Район', 'Средняя цена объявлений за м² (ноябрь 2026)'], [['Кушкавагы', '144 842 TRY'], ['Унджалы', '115 550 TRY'], ['Гюрсу', '108 570 TRY'], ['Лиман', '97 178 TRY'], ['Хурма', '81 709 TRY'], ['Сарысу', '79 414 TRY'], ['Среднее по Коньяалты', '88 213 TRY']])}
<p class="note">Средние цены объявлений (Emlakjet), не цены сделок.</p>
<ul class="ticks"><li><b>Пляжная линия</b> (Лиман, Гюрсу, Алтынкум, Арапсую): у пляжа Коньяалты, популярна у иностранцев.</li><li><b>Запад</b> (Хурма, Сарысу): новые комплексы с бассейнами.</li><li><b>Север</b> (Унджалы, Огретменэвлери): спокойные районы для семей.</li><li><b>Предгорья</b> (Дойран, Гейикбайыры): частные дома и виллы.</li></ul>
<p>${WA('Напишите нам')}.</p>
<h2>Источники</h2>${SRC(S_EJK)}`,
      faq: [['Самый дорогой район Коньяалты?', 'По ценам объявлений ноября 2026 — Кушкавагы.']],
    },
  },

  // 5) Bütçeye göre ilçe
  {
    slug: 'antalyada-butceye-gore-hangi-ilceden-ev-alinir', cat: 'rehber', date: '2026-12-05', icon: '💰',
    tr: {
      title: 'Antalya’da Bütçeye Göre Hangi İlçeden Ev Alınır? 2026 İlçe İlçe m² Fiyatları ve Seçim Rehberi',
      seo: 'Antalya’da Bütçeye Göre Ev: İlçe İlçe m² Fiyatları 2026',
      desc: 'Antalya’da 17 ilçenin Kasım 2026 ilan m² fiyatları, 100 m² bir dairenin yaklaşık maliyeti, bütçeye göre ilçe seçimi ve ilan fiyatı ile gerçek fiyat farkı.',
      html: `
<p>“Şu bütçeyle Antalya’da nereden ev alabilirim?” sorusunun cevabı ilçeye göre iki katına kadar değişiyor. Bu rehberde Antalya ilçelerinin güncel ilan fiyatlarını, 100 m²’lik bir dairenin yaklaşık maliyetini ve bütçeye göre seçim yaparken dikkat edilmesi gerekenleri bir arada verdik.</p>
<h2>İlçe ilçe ilan m² fiyatları (Kasım 2026)</h2>
${TB(['İlçe', 'Ortalama ilan m² fiyatı', '100 m² daire (yaklaşık)'], [
  ['Kaş', '112.730 TL', '11,3 milyon TL'], ['Konyaaltı', '88.213 TL', '8,8 milyon TL'], ['Kemer', '78.239 TL', '7,8 milyon TL'], ['Aksu', '75.852 TL', '7,6 milyon TL'], ['Alanya', '63.744 TL', '6,4 milyon TL'], ['Muratpaşa', '59.181 TL', '5,9 milyon TL'], ['Manavgat', '55.855 TL', '5,6 milyon TL'], ['Döşemealtı', '53.072 TL', '5,3 milyon TL'], ['Serik', '46.775 TL', '4,7 milyon TL'], ['Kepez', '45.992 TL', '4,6 milyon TL'], ['<b>Antalya ortalaması</b>', '<b>55.188 TL</b>', '<b>5,5 milyon TL</b>'],
])}
<p class="note">Kaynak: Emlakjet ilan verileri. Bunlar satıştaki ilanların ortalamasıdır; pazarlıkla gerçekleşen satış fiyatı genellikle daha düşüktür. Aksu’nun yüksek ortalaması, Altıntaş’taki yeni ve havuzlu site stokundan kaynaklanır; ilçe ortalaması her mahalleyi temsil etmez.</p>
<h2>Bütçeye göre seçenekler</h2>
<h3>5 milyon TL’ye kadar</h3>
<p>Kepez, Döşemealtı ve Serik’te 2+1 ve 3+1 daireler; Muratpaşa ve Konyaaltı’nda daha çok 1+1 ya da eski yapılı daireler. Kepez ve Döşemealtı’nda yeni siteler bu bütçede havuzlu seçenek sunabiliyor. İlk ev alanlar için ${B('antalya-ev-alirken-dikkat-edilmesi-gerekenler', 'ev alırken yasal kontrol listemize')} bakın.</p>
<h3>5–8 milyon TL</h3>
<p>Muratpaşa’da merkezi 2+1 ve 3+1’ler, Aksu–Altıntaş’ta yeni site daireleri, Konyaaltı’nın batısında (Hurma, Sarısu) 2+1’ler. Döşemealtı’nda bahçeli dubleksler bu aralıkta değerlendirilebilir. Bölge karşılaştırması: ${B('antalyada-nereden-ev-alinir-konyaalti-lara-altintas', 'Antalya’da nereden ev alınır')}.</p>
<h3>8–15 milyon TL</h3>
<p>Konyaaltı sahil hattı, Lara ve Muratpaşa’da deniz manzaralı daireler, ${A('lara-guzeloba', 'Lara–Güzeloba')} ve Altıntaş’ta geniş site daireleri; Döşemealtı’nda müstakil villalar.</p>
<h3>15 milyon TL ve üzeri</h3>
<p>Konyaaltı’nda Kuşkavağı ve Uncalı’nın üst segmenti, Lara’da denize sıfır projeler, Döşemealtı, Belek, Kemer ve Kaş’ta havuzlu villalar. Villa seçenekleri için <a href="https://accvillas.com/" target="_blank" rel="noopener">ACC VILLAS</a>.</p>
<h2>Masrafları unutmayın</h2>
<p>Satış bedeline ek olarak alıcı payı tapu harcı (%2), döner sermaye (2026’da 6.681 TL), DASK, hizmet bedeli ve gerekirse ekspertiz ödenir. 5 milyon TL’lik bir dairede bu kalemler yüz binleri bulur. Kendi rakamınız için <a href="/araclar/tapu-harci-ve-alim-maliyeti/">alım maliyeti aracımızı</a> kullanın.</p>
<h2>İlan fiyatı ile gerçek fiyat</h2>
<p>İlan siteleri talep edilen fiyatı gösterir. Gerçek değer; emsal satışlar, binanın yaşı, kat, cephe, otopark ve site imkânlarına göre belirlenir. Satın almadan önce aynı bina ya da sokaktaki son satışlara bakmak, pazarlıkta en güçlü argümandır. ACC HOMES her alıcıya ücretsiz emsal analizi yapıyor. ${WA('Bütçenizi yazın')}, size uygun ilçe ve mahalleleri birlikte belirleyelim.</p>
<h2>Kaynaklar</h2>${SRC(S_EJ)}`,
      faq: [
        ['Antalya’da en uygun fiyatlı ilçe hangisi?', 'Merkez ilçeler arasında Kasım 2026 ilan fiyatı ortalamasına göre Kepez (yaklaşık 45.992 TL/m²), ardından Serik ve Döşemealtı geliyor.'],
        ['Antalya’da 100 m² daire ne kadar?', 'İl ortalamasına göre ilan fiyatı yaklaşık 5,5 milyon TL; Kepez’de 4,6 milyon, Konyaaltı’nda 8,8 milyon TL civarında. Gerçek satış fiyatı daireye göre değişir.'],
        ['5 milyon TL ile Antalya’da ev alınır mı?', 'Kepez, Döşemealtı ve Serik’te 2+1 ve 3+1 daireler; Muratpaşa ve Konyaaltı’nda daha çok 1+1 ya da eski yapılı daireler bu bütçede bulunabiliyor.'],
      ],
    },
    en: {
      title: 'Where to Buy in Antalya on Your Budget: 2026 Prices per m² by District',
      seo: 'Antalya Property Prices by District 2026: Budget Guide',
      desc: 'November 2026 asking prices per m² for Antalya’s districts, the approximate cost of a 100 m² apartment and which districts fit which budget.',
      html: `
${TB(['District', 'Avg. asking price per m²', '100 m² apartment (approx.)'], [['Kaş', 'TRY 112,730', 'TRY 11.3m'], ['Konyaaltı', 'TRY 88,213', 'TRY 8.8m'], ['Kemer', 'TRY 78,239', 'TRY 7.8m'], ['Aksu', 'TRY 75,852', 'TRY 7.6m'], ['Alanya', 'TRY 63,744', 'TRY 6.4m'], ['Muratpaşa', 'TRY 59,181', 'TRY 5.9m'], ['Döşemealtı', 'TRY 53,072', 'TRY 5.3m'], ['Kepez', 'TRY 45,992', 'TRY 4.6m'], ['Antalya average', 'TRY 55,188', 'TRY 5.5m']])}
<p class="note">Emlakjet asking-price averages (November 2026); actual sale prices are usually lower.</p>
<ul class="ticks"><li><b>Up to TRY 5m:</b> 2- and 3-bedroom flats in Kepez, Döşemealtı, Serik; studios or older flats centrally.</li><li><b>TRY 5–8m:</b> central Muratpaşa, new complexes in Altıntaş, western Konyaaltı.</li><li><b>TRY 8–15m:</b> Konyaaltı beach line, Lara sea views, Döşemealtı villas.</li><li><b>TRY 15m+:</b> prime Konyaaltı and Lara, villas in Döşemealtı, Belek, Kemer, Kaş (<a href="https://accvillas.com/en/" target="_blank" rel="noopener">ACC VILLAS</a>).</li></ul>
<p>Add buying costs with our <a href="/en/tools/title-deed-fee-and-buying-costs/">cost calculator</a>. ${WA('Tell us your budget')}.</p>
<h2>Sources</h2>${SRC(S_EJ)}`,
      faq: [['What is the cheapest central district in Antalya?', 'By November 2026 asking prices, Kepez, followed by Serik and Döşemealtı.']],
    },
    ru: {
      title: 'Где купить жильё в Анталии по бюджету: цены за м² по районам 2026',
      seo: 'Цены на недвижимость в Анталии по районам 2026',
      desc: 'Средние цены объявлений за м² в районах Анталии (ноябрь 2026), примерная стоимость квартиры 100 м² и выбор района по бюджету.',
      html: `
${TB(['Район', 'Цена за м²', '100 м²'], [['Каш', '112 730 TRY', '11,3 млн'], ['Коньяалты', '88 213 TRY', '8,8 млн'], ['Кемер', '78 239 TRY', '7,8 млн'], ['Аксу', '75 852 TRY', '7,6 млн'], ['Муратпаша', '59 181 TRY', '5,9 млн'], ['Дёшемеалты', '53 072 TRY', '5,3 млн'], ['Кепез', '45 992 TRY', '4,6 млн'], ['Среднее', '55 188 TRY', '5,5 млн']])}
<p class="note">Средние цены объявлений Emlakjet (ноябрь 2026); цены сделок обычно ниже.</p>
<p>${WA('Напишите ваш бюджет')} — подберём район.</p>
<h2>Источники</h2>${SRC(S_EJ)}`,
      faq: [['Самый доступный район?', 'По ценам объявлений — Кепез.']],
    },
  },
];
