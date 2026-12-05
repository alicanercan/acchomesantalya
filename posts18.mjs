// Blog 18 (30.11.2026): Tapuda Güvenli Ödeme Sistemi (TR/EN/RU).
// Kaynaklar: Ticaret Bakanlığı duyuruları (29.04, 28.09, 30.11.2026), Resmi Gazete 33238 ve 33387, TKGM/TOBB iş birliği haberleri.
// Not: 30.11 Bakanlık duyurusu = ilk aşamada İSTEĞE BAĞLI. Ücret tutarı resmi duyuruda yok; yazılmadı.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const SRC = `<ol class="nsources">
<li><a href="https://ticaret.gov.tr/duyurular/tasinmaz-satislarinda-guvenli-odeme-sistemi-rehberi" target="_blank" rel="noopener">Ticaret Bakanlığı, Taşınmaz Satışlarında Güvenli Ödeme Sistemi Rehberi (30.11.2026)</a></li>
<li><a href="https://ticaret.gov.tr/haberler/ticaret-bakanliginca-tasinmaz-satislarinda-guvenli-odeme-sisteminin-zorunlu-hale-getirilmesi-hakkinda-basin-aciklamasi" target="_blank" rel="noopener">Ticaret Bakanlığı basın açıklaması (29.04.2026)</a></li>
<li><a href="https://ticaret.gov.tr/haberler/tasinmaz-satislarinda-guvenli-odeme-sistemi-ile-ilgili-yonetmelik-degisikligi-hakkinda-basin-aciklamasi" target="_blank" rel="noopener">Ticaret Bakanlığı basın açıklaması (28.09.2026)</a></li>
<li><a href="https://www.alomaliye.com/2026/04/29/tasinmaz-ticareti-hakkinda-yonetmelikte-degisiklik-29-04-2026/" target="_blank" rel="noopener nofollow">Resmi Gazete 29.04.2026, sayı 33238 (Alomaliye)</a></li>
<li><a href="https://www.alomaliye.com/2026/10/01/tasinmaz-ticareti-hakkinda-yonetmelikte-degisiklik-01-10-2026/" target="_blank" rel="noopener nofollow">Resmi Gazete 01.10.2026, sayı 33387 (Alomaliye)</a></li>
<li><a href="https://www.memurlar.net/haber/1185704/tapuda-guvenli-odeme-yarin-basliyor-ilk-asamada-istege-bagli.html" target="_blank" rel="noopener nofollow">Memurlar.net / AA: İlk aşamada isteğe bağlı (30.11.2026)</a></li>
<li><a href="https://www.ekonomist.com.tr/gundem/ev-alip-satacaklar-dikkat-tapuda-yeni-donem-yarin-basliyor-guvenli-odeme-sistemi-nasil-isleyecek--81461" target="_blank" rel="noopener nofollow">Ekonomist: Sistem nasıl işleyecek, bankalar (30.11.2026)</a></li>
<li><a href="https://www.ekonomigazetesi.com/sektor-haberleri/gayrimenkul-satisinda-yeni-uygulama-basliyor-93435" target="_blank" rel="noopener nofollow">Ekonomi Gazetesi: Gayrimenkul satışında yeni uygulama (30.11.2026)</a></li>
<li><a href="https://www.milligazete.com.tr/tapuda-guvenli-odeme-zorunlu-mu-ucreti-ne-kadar-ev-ve-arsa-sahipleri-icin-yeni-odeme-kurallari" target="_blank" rel="noopener nofollow">Milli Gazete: Kapsam ve açıklanan istisnalar</a></li>
</ol>`;

export const POSTS18 = [
  {
    slug: 'tapuda-guvenli-odeme-sistemi-2026', cat: 'rehber', date: '2026-11-30', icon: '🔐',
    tr: {
      title: 'Tapuda Güvenli Ödeme Sistemi 2026: Nasıl İşliyor, Zorunlu mu, Hangi Bankalar Var?',
      seo: 'Tapuda Güvenli Ödeme Sistemi: Nasıl İşler, Zorunlu mu?',
      desc: 'Tapuda Güvenli Ödeme Sistemi 1 Aralık 2026’da başlıyor. Zorunlu mu, hangi bankalarla, adım adım nasıl işler, kredili satışta ne olur? Resmi bilgilerle.',
      html: `
<p class="lead"><b>Kısa cevap:</b> Ticaret Bakanlığı’nın geliştirdiği Güvenli Ödeme Sistemi, 1 Aralık 2026’dan itibaren tapuda kullanılabiliyor. Bakanlığın 30 Kasım duyurusuna göre sistem <b>ilk aşamada isteğe bağlı</b>; zorunlu kullanım tarihi henüz açıklanmadı. Sistemde alıcının ödediği para, tapu devri tamamlanana kadar bankadaki bir havuz hesabında bloke kalıyor ve devirden sonra satıcıya geçiyor.</p>
<h2>Güvenli Ödeme Sistemi nedir?</h2>
<p>Taşınmaz satışlarında satış bedelinin genellikle elden, nakit ya da tapudan hemen önce yapılan havaleyle ödenmesi; sahte para, eksik ödeme, imzadan sonra vazgeçme ve dolandırıcılık gibi riskler doğuruyordu. Güvenli Ödeme Sistemi, tapudaki mülkiyet devriyle satış bedelinin <b>eş zamanlı</b> el değiştirmesini sağlayan bir ödeme altyapısı. İkinci el araç satışlarında noterde kullanılan sistemin taşınmaz versiyonu olarak düşünülebilir.</p>
<p>Sistemi Ticaret Bakanlığı, Tapu ve Kadastro Genel Müdürlüğü (TKGM) ve entegratör olarak görevlendirilen Türkiye Odalar ve Borsalar Birliği (TOBB) iş birliğiyle hazırladı.</p>
<h2>1 Aralık 2026’da ne değişiyor? Zorunlu mu?</h2>
<ul class="ticks">
<li><b>29 Nisan 2026:</b> Taşınmaz Ticareti Hakkında Yönetmelik’te yapılan değişiklikle (Resmi Gazete, sayı 33238), satış bedelinin tamamı ya da bir kısmı nakit, havale veya EFT ile ödendiğinde ödemenin bu sistem üzerinden yapılması öngörüldü. İlk tarih 1 Temmuz 2026’ydı.</li>
<li><b>Ertelemeler:</b> Bakanlık tarihi önce 1 Ekim 2026’ya uzattı; 1 Ekim 2026 tarihli Resmi Gazete’deki (sayı 33387) değişiklikle tarih 1 Aralık 2026 oldu ve sistemi kurup işletecek bir entegratörün yetkilendirilmesi düzenlendi.</li>
<li><b>30 Kasım 2026 duyurusu:</b> Bakanlık, teknik altyapının tamamlandığını ve sistemin 1 Aralık’ta kullanıma açılacağını, ancak vatandaşların yeni yönteme alışabilmesi için <b>ilk aşamada kullanımın isteğe bağlı</b> olacağını açıkladı.</li>
</ul>
<p>Bazı haberlerde “1 Aralık’tan itibaren zorunlu” ifadesi geçiyor; bu bilgi Bakanlığın 30 Kasım tarihli son duyurusundan önceki takvime dayanıyor. Zorunluluk için yeni bir tarih açıklandığında bu yazıyı güncelleyeceğiz.</p>
<h2>Adım adım nasıl işliyor?</h2>
<ol>
<li><b>Başvuru:</b> Satıcı, Web Tapu üzerinden satış başvurusu yaparken havuz hesabını işletecek bankayı seçer, güvenli ödeme tutarını ve kendi IBAN bilgisini girer.</li>
<li><b>Referans numarası:</b> TKGM bir referans numarası üretir ve SMS ile alıcıya ve satıcıya gönderir.</li>
<li><b>Ödeme:</b> Alıcı, kendi bankasının mobil ya da internet bankacılığındaki taşınmaz güvenli ödeme ekranına referans numarasını girer; taşınmaz bilgileri ekranda otomatik görünür ve tutar havuz hesabına aktarılır.</li>
<li><b>Bloke:</b> Para, mülkiyet devredilene kadar havuz hesabında bloke kalır.</li>
<li><b>Tapu:</b> Tapu müdürlüğü, paranın güvence altında olduğunu sistemden doğrulamadan satışı tamamlamaz.</li>
<li><b>Satıcıya aktarım:</b> Devir tamamlanınca tutar, havuz hesabını işleten banka tarafından satıcının (ya da satıcıların) hesabına gönderilir.</li>
</ol>
<p><b>Satış gerçekleşmezse:</b> Devirden önce satış taraflarca ya da tapu müdürlüğünce iptal edilirse, havuz hesabındaki tutar alıcıya iade edilir.</p>
<h2>Hangi bankalarla kullanılabiliyor?</h2>
<div class="tblw"><table class="cmp"><thead><tr><th>Rol</th><th>Bankalar (30.11.2026 itibarıyla)</th></tr></thead><tbody>
<tr><td>Havuz hesabını işleten bankalar (satıcı seçer)</td><td>Ziraat Bankası, VakıfBank, Halkbank</td></tr>
<tr><td>Alıcının ödeme yapabileceği bankalar</td><td>Ziraat Bankası, VakıfBank, Halkbank, Albaraka Türk, İş Bankası, Yapı Kredi, Burgan Bank, QNB, TEB, Vakıf Katılım</td></tr>
</tbody></table></div>
<p>Alıcının bu bankalardan birinde hesabı olması gerekiyor. Alıcı ve satıcının havuz hesabını işleten bankada hesap açması zorunlu değil. Bakanlık, listeye yeni bankaların ekleneceğini belirtti.</p>
<h2>Kapsam: Hangi satışlarda kullanılıyor?</h2>
<ul class="ticks">
<li>Gerçek ve tüzel kişilerin taraf olduğu konut, iş yeri, dükkân, mağaza ve arsa satışları.</li>
<li>Satış bedelinin tamamının ya da bir kısmının nakit, havale veya EFT ile ödendiği işlemler.</li>
<li><b>Kredili satışlar:</b> Banka veya finansman şirketinden kullanılan kredi tutarı sistemin dışında; peşinat gibi kredi dışındaki kısım sistem üzerinden ödenebiliyor.</li>
</ul>
<p><b>Açıklanan istisnalar:</b> Gayrimenkul Hukuku Enstitüsü Başkanı Ali Yüksel’in açıklamasına göre hisseli taşınmaz satışları, taksitli satışlar, taşınmaz takası ve kentsel dönüşümde hak sahiplerine yapılan devirler kapsam dışında tutulacak. İstisnaların kesin listesi, Bakanlık ile entegratör arasındaki uygulama protokolüyle belirleniyor; işlem öncesinde tapu müdürlüğünden teyit edilmesini öneririz.</p>
<h2>Ücreti ne kadar, kim ödüyor?</h2>
<p>Bakanlığın 30 Kasım duyurusunda ücret tutarı ve hangi tarafın ödeyeceği yer almıyor. Basında farklı rakamlar dolaşıyor; işlemden önce seçilen bankanın güncel tarifesini kontrol etmek en sağlıklısı.</p>
<h2>Sistem neyi çözmüyor?</h2>
<p>Güvenli Ödeme Sistemi paranın güvenliğini sağlar; satın aldığınız taşınmazın hukuki durumunu kontrol etmez. Tapudaki ipotek, haciz, şerh ve beyanlar, imar ve iskân durumu, aidat borcu ya da doğru fiyat hâlâ alıcının ve danışmanının kontrol etmesi gereken konular. Kontrol listesi için ${B('antalya-ev-alirken-dikkat-edilmesi-gerekenler', 'ev alırken yasal kontrol rehberimize')} göz atabilirsiniz.</p>
<h2>Alıcı ve satıcı için pratik öneriler</h2>
<ul class="ticks">
<li><b>Alıcı:</b> Listedeki bankalardan birinde hesabınızın ve mobil bankacılığınızın aktif olduğundan emin olun; havale ve EFT limitlerinizi tapu gününden önce kontrol edin.</li>
<li><b>Satıcı:</b> Web Tapu başvurusunda IBAN’ın size ait olduğundan ve tutarın sözleşmedeki bedelle aynı olduğundan emin olun.</li>
<li><b>İkisi için:</b> Referans numarası yalnızca TKGM’den SMS ile gelir. Başka bir hesaba ödeme yapmanızı isteyen mesaj ve aramalara itibar etmeyin.</li>
<li><b>Yabancı alıcılar:</b> Duyuruda yabancı alıcılara özel bir düzenleme yer almıyor. Türkiye’de listedeki bankalardan birinde hesabı olan yabancı alıcıların durumunu işlem öncesinde tapu müdürlüğü ve bankayla birlikte teyit ediyoruz.</li>
</ul>
<h2>ACC HOMES olarak ne yapıyoruz?</h2>
<p>Aracılık ettiğimiz her alım-satımda tarafları yeni ödeme sistemi hakkında bilgilendiriyor, Web Tapu başvurusu, banka seçimi ve tapu randevusu sürecine baştan sona eşlik ediyoruz. Sistemle ilgili sorularınız için ${WA('WhatsApp’tan bize yazın →')} Bakanlığın teknik destek hattı: 444 8 482.</p>
<p class="srcs">Bu yazı bilgilendirme amaçlıdır, hukuki görüş değildir. Bilgiler 30 Kasım 2026 itibarıyla resmi duyurular ve basın haberlerinden derlenmiştir; uygulama değiştikçe güncellenecektir.</p>
<h2>Kaynaklar</h2>
${SRC}`,
      faq: [
        ['Tapuda Güvenli Ödeme Sistemi zorunlu mu?', 'Ticaret Bakanlığı’nın 30 Kasım 2026 duyurusuna göre sistem 1 Aralık 2026’da kullanıma açılıyor ancak ilk aşamada isteğe bağlı. Zorunlu kullanım için yeni bir tarih henüz açıklanmadı.'],
        ['Güvenli Ödeme Sistemi nasıl işliyor?', 'Satıcı Web Tapu’da başvuru yapıp bankayı, tutarı ve IBAN’ını girer; TKGM referans numarasını SMS ile gönderir. Alıcı kendi bankasından bu numarayla ödeme yapar, para tapu devrine kadar havuz hesabında bloke kalır ve devirden sonra satıcıya aktarılır.'],
        ['Hangi bankalar Güvenli Ödeme Sistemi’nde?', 'Havuz hesabını Ziraat Bankası, VakıfBank ve Halkbank işletiyor. Alıcı bu üç bankanın yanı sıra Albaraka Türk, İş Bankası, Yapı Kredi, Burgan Bank, QNB, TEB ve Vakıf Katılım üzerinden ödeme yapabiliyor.'],
        ['Kredili konut alımında sistem nasıl uygulanıyor?', 'Banka veya finansman şirketinden kullanılan kredi tutarı sistemin dışında. Peşinat gibi kredi dışındaki ödeme sistem üzerinden yapılabiliyor.'],
        ['Satış iptal olursa para ne olur?', 'Devir gerçekleşmeden satış taraflarca ya da tapu müdürlüğünce iptal edilirse, havuz hesabındaki tutar alıcıya iade edilir.'],
      ],
    },
    en: {
      title: 'Turkey Property Escrow 2026: The Title Deed Secure Payment System, How It Works and Which Banks',
      seo: 'Antalya & Turkey Property Escrow: Secure Payment 2026',
      desc: 'Turkey’s state property escrow for title deed sales starts 1 December 2026 in Antalya and nationwide. Is it mandatory, which banks, how does it work?',
      html: `
<p class="lead"><b>Short answer:</b> The Secure Payment System (Güvenli Ödeme Sistemi) developed by Turkey’s Ministry of Trade can be used at the land registry from 1 December 2026. According to the Ministry’s announcement of 30 November, use is <b>optional in the first phase</b>; no date for mandatory use has been announced yet. The buyer’s money is blocked in a bank pool account until the title deed transfer is complete and is then released to the seller.</p>
<h2>Is it an escrow?</h2>
<p>In practice, yes. Buyers from abroad usually search for an <b>escrow</b> service when buying property in Antalya or elsewhere in Turkey. The Secure Payment System works like a state-backed escrow: a participating bank holds the buyer’s money in a blocked account and releases it to the seller only when the title deed is registered in the buyer’s name. Unlike a private escrow agent, it is run through the land registry and the banks, and the parties do not need to appoint a third party.</p>
<h2>What is the Secure Payment System?</h2>
<p>In Turkish property sales the price has traditionally been paid in cash or by bank transfer just before the title deed appointment, which created risks such as counterfeit money, short payment, a party walking away after signing, and fraud. The Secure Payment System makes the transfer of ownership at the land registry and the payment of the price happen <b>at the same time</b>. It is the property version of the system already used for second-hand vehicle sales at notaries.</p>
<p>It was built by the Ministry of Trade together with the General Directorate of Land Registry and Cadastre (TKGM) and the Union of Chambers and Commodity Exchanges of Turkey (TOBB), which acts as the integrator.</p>
<h2>What changes on 1 December 2026? Is it mandatory?</h2>
<ul class="ticks">
<li><b>29 April 2026:</b> An amendment to the Regulation on Real Estate Trade (Official Gazette no. 33238) provided that when all or part of the price is paid in cash, by transfer or EFT, payment should go through this system. The first start date was 1 July 2026.</li>
<li><b>Postponements:</b> The Ministry first moved the date to 1 October 2026; an amendment in the Official Gazette of 1 October 2026 (no. 33387) set it to 1 December 2026 and provided for an authorised integrator to build and run the system.</li>
<li><b>Announcement of 30 November 2026:</b> The Ministry said the technical infrastructure is complete and the system opens on 1 December, but that, to let people get used to it, <b>use will be optional in the first phase</b>.</li>
</ul>
<p>Some news reports still say “mandatory from 1 December”; that reflects the timetable before the Ministry’s latest announcement. We will update this article when a mandatory date is announced.</p>
<h2>How it works, step by step</h2>
<ol>
<li><b>Application:</b> When applying for the sale on Web Tapu, the seller chooses the bank that will run the pool account and enters the secure payment amount and their own IBAN.</li>
<li><b>Reference number:</b> TKGM generates a reference number and sends it by SMS to the buyer and the seller.</li>
<li><b>Payment:</b> The buyer enters the reference number on their bank’s property secure payment screen in mobile or internet banking; the property details appear automatically and the amount is transferred to the pool account.</li>
<li><b>Block:</b> The money stays blocked in the pool account until ownership is transferred.</li>
<li><b>Land registry:</b> The land registry office does not complete the sale until it has confirmed through the system that the money is secured.</li>
<li><b>Release to the seller:</b> Once the transfer is complete, the bank running the pool account sends the amount to the seller’s (or sellers’) account.</li>
</ol>
<p><b>If the sale does not go ahead:</b> If the sale is cancelled by the parties or the land registry before the transfer, the amount in the pool account is refunded to the buyer.</p>
<h2>Which banks take part?</h2>
<div class="tblw"><table class="cmp"><thead><tr><th>Role</th><th>Banks (as of 30.11.2026)</th></tr></thead><tbody>
<tr><td>Banks running the pool account (chosen by the seller)</td><td>Ziraat Bankası, VakıfBank, Halkbank</td></tr>
<tr><td>Banks the buyer can pay from</td><td>Ziraat Bankası, VakıfBank, Halkbank, Albaraka Türk, İş Bankası, Yapı Kredi, Burgan Bank, QNB, TEB, Vakıf Katılım</td></tr>
</tbody></table></div>
<p>The buyer needs an account at one of these banks. Neither side has to open an account at the pool bank. The Ministry said more banks will be added.</p>
<h2>Scope: which sales does it cover?</h2>
<ul class="ticks">
<li>Sales of homes, workplaces, shops and land where the parties are individuals or companies.</li>
<li>Sales where all or part of the price is paid in cash, by transfer or EFT.</li>
<li><b>Mortgage purchases:</b> the loan amount from a bank or finance company is outside the system; the part paid outside the loan, such as the down payment, can go through the system.</li>
</ul>
<p><b>Announced exceptions:</b> According to Ali Yüksel, president of the Real Estate Law Institute, sales of shared (hisseli) property, instalment sales, property swaps and transfers to rights holders in urban regeneration will be excluded. The final list is set by the implementation protocol between the Ministry and the integrator; we recommend confirming with the land registry before the transaction.</p>
<h2>How much does it cost and who pays?</h2>
<p>The Ministry’s announcement of 30 November does not state the fee or which party pays it. Different figures are circulating in the press; check the chosen bank’s current tariff before the transaction.</p>
<h2>What the system does not solve</h2>
<p>The Secure Payment System protects the money; it does not check the legal status of the property. Mortgages, seizures and annotations on the title deed, zoning and occupancy permit status, unpaid service charges and the right price still need to be checked by the buyer and their adviser. See our ${B('antalya-ev-alirken-dikkat-edilmesi-gerekenler', 'legal checklist for buying a home')}.</p>
<h2>Practical tips for buyers and sellers</h2>
<ul class="ticks">
<li><b>Buyers:</b> make sure you have an active account and mobile banking at one of the listed banks, and check your transfer limits before the appointment.</li>
<li><b>Sellers:</b> make sure the IBAN on the Web Tapu application is yours and the amount matches the contract price.</li>
<li><b>Both:</b> the reference number comes only by SMS from TKGM. Ignore messages or calls asking you to pay into any other account.</li>
<li><b>Foreign buyers:</b> the announcement contains no specific rule for foreign buyers. For foreign clients with an account at one of the listed Turkish banks, we confirm the procedure with the land registry and the bank before the transaction.</li>
</ul>
<h2>How ACC HOMES helps</h2>
<p>For every sale we handle, we brief both sides on the new payment system and support the Web Tapu application, bank choice and title deed appointment from start to finish. For questions, ${WA('message us on WhatsApp →')} The Ministry’s technical support line is 444 8 482.</p>
<p class="srcs">This article is for general information and is not legal advice. It is compiled from official announcements and press reports as of 30 November 2026 and will be updated as the rules change. Sources are mostly in Turkish.</p>
<h2>Sources</h2>
${SRC}`,
      faq: [
        ['Is there a property escrow in Turkey?', 'Yes. From 1 December 2026 the Title Deed Secure Payment System works as a state-backed escrow: a participating bank blocks the buyer’s money and releases it to the seller once the title deed is transferred. Use is optional in the first phase.'],
        ['Is the secure payment system mandatory for property sales in Turkey?', 'According to the Ministry of Trade’s announcement of 30 November 2026, the system opens on 1 December 2026 but is optional in the first phase. No date for mandatory use has been announced yet.'],
        ['How does the secure payment system work?', 'The seller applies on Web Tapu and enters the bank, amount and IBAN; TKGM sends a reference number by SMS. The buyer pays from their bank with this number, the money is blocked in a pool account until the title deed transfer, and is then released to the seller.'],
        ['Which banks take part?', 'Ziraat Bankası, VakıfBank and Halkbank run the pool account. Buyers can also pay from Albaraka Türk, İş Bankası, Yapı Kredi, Burgan Bank, QNB, TEB and Vakıf Katılım.'],
        ['How does it apply to a mortgage purchase?', 'The loan amount from a bank or finance company is outside the system. Payments outside the loan, such as the down payment, can go through the system.'],
        ['What happens to the money if the sale is cancelled?', 'If the sale is cancelled by the parties or the land registry before the transfer, the amount in the pool account is refunded to the buyer.'],
      ],
    },
    ru: {
      title: 'Система безопасной оплаты при покупке недвижимости в Турции 2026: как работает и обязательна ли',
      seo: 'Безопасная оплата при сделке с тапу в Турции: как работает',
      desc: 'С 1 декабря 2026 года в Турции запускается система безопасной оплаты при сделках с недвижимостью. Обязательна ли она, какие банки, как работает по шагам.',
      html: `
<p class="lead"><b>Коротко:</b> Система безопасной оплаты (Güvenli Ödeme Sistemi), разработанная Министерством торговли Турции, доступна в кадастре с 1 декабря 2026 года. Согласно объявлению министерства от 30 ноября, на <b>первом этапе она добровольная</b>; дата обязательного применения пока не объявлена. Деньги покупателя блокируются на пуловом счёте банка до завершения перехода права собственности и затем перечисляются продавцу.</p>
<h2>Что это за система?</h2>
<p>Раньше цену при сделке с недвижимостью в Турции обычно платили наличными или переводом незадолго до подписания в кадастре, что создавало риски: фальшивые деньги, неполная оплата, отказ стороны после подписания, мошенничество. Система безопасной оплаты обеспечивает <b>одновременный</b> переход права собственности и оплату. Это аналог системы, которая уже применяется у нотариусов при продаже подержанных автомобилей.</p>
<p>Систему создали Министерство торговли, Главное управление земельного кадастра (TKGM) и Союз палат и бирж Турции (TOBB) в роли интегратора.</p>
<h2>Что меняется с 1 декабря 2026 года? Обязательна ли система?</h2>
<ul class="ticks">
<li><b>29 апреля 2026:</b> поправки в Положение о торговле недвижимостью (Официальная газета № 33238) предусмотрели, что при оплате всей цены или её части наличными, переводом или EFT платёж идёт через эту систему. Первоначальная дата — 1 июля 2026.</li>
<li><b>Переносы:</b> министерство сначала перенесло дату на 1 октября 2026; поправки в Официальной газете от 1 октября 2026 (№ 33387) установили 1 декабря 2026 и предусмотрели назначение интегратора.</li>
<li><b>Объявление 30 ноября 2026:</b> министерство сообщило, что техническая инфраструктура готова и система открывается 1 декабря, но, чтобы люди привыкли, <b>на первом этапе её использование добровольное</b>.</li>
</ul>
<p>В некоторых новостях до сих пор пишут «обязательна с 1 декабря» — это прежний график до последнего объявления министерства. Мы обновим статью, когда будет объявлена дата обязательного применения.</p>
<h2>Как это работает по шагам</h2>
<ol>
<li><b>Заявка:</b> подавая заявку на продажу через Web Tapu, продавец выбирает банк пулового счёта, указывает сумму безопасной оплаты и свой IBAN.</li>
<li><b>Номер операции:</b> TKGM формирует номер и отправляет его по SMS покупателю и продавцу.</li>
<li><b>Оплата:</b> покупатель вводит номер в разделе безопасной оплаты недвижимости в мобильном или интернет-банке; данные объекта отображаются автоматически, сумма переводится на пуловый счёт.</li>
<li><b>Блокировка:</b> деньги заблокированы до перехода права собственности.</li>
<li><b>Кадастр:</b> управление кадастра не завершает сделку, пока не подтвердит через систему, что деньги обеспечены.</li>
<li><b>Перечисление продавцу:</b> после перехода права банк перечисляет сумму на счёт продавца (продавцов).</li>
</ol>
<p><b>Если сделка не состоялась:</b> при отмене сделки сторонами или кадастром до перехода права сумма возвращается покупателю.</p>
<h2>Какие банки участвуют</h2>
<div class="tblw"><table class="cmp"><thead><tr><th>Роль</th><th>Банки (на 30.11.2026)</th></tr></thead><tbody>
<tr><td>Банки пулового счёта (выбирает продавец)</td><td>Ziraat Bankası, VakıfBank, Halkbank</td></tr>
<tr><td>Банки, через которые может платить покупатель</td><td>Ziraat Bankası, VakıfBank, Halkbank, Albaraka Türk, İş Bankası, Yapı Kredi, Burgan Bank, QNB, TEB, Vakıf Katılım</td></tr>
</tbody></table></div>
<p>У покупателя должен быть счёт в одном из этих банков. Открывать счёт в банке пулового счёта не обязательно. Министерство сообщило, что список банков будет расширен.</p>
<h2>На какие сделки распространяется</h2>
<ul class="ticks">
<li>Продажа жилья, офисов, магазинов и земли, где сторонами выступают физические или юридические лица.</li>
<li>Сделки, где вся цена или её часть оплачивается наличными, переводом или EFT.</li>
<li><b>Ипотека:</b> сумма кредита банка или финансовой компании — вне системы; часть, оплачиваемая помимо кредита (например, первоначальный взнос), может проходить через систему.</li>
</ul>
<p><b>Объявленные исключения:</b> по словам председателя Института права недвижимости Али Юкселя, исключаются продажа долевой собственности (hisseli), продажа в рассрочку, обмен недвижимости и передача прав в рамках городской реновации. Окончательный список определяется протоколом между министерством и интегратором; рекомендуем уточнять в кадастре перед сделкой.</p>
<h2>Сколько стоит и кто платит</h2>
<p>В объявлении министерства от 30 ноября размер комиссии и плательщик не указаны. В прессе встречаются разные цифры; перед сделкой проверьте актуальный тариф выбранного банка.</p>
<h2>Что система не решает</h2>
<p>Система защищает деньги, но не проверяет юридический статус объекта. Ипотека, арест и отметки в тапу, зонирование и разрешение на эксплуатацию (iskân), долги по коммунальным платежам и правильная цена по-прежнему требуют проверки покупателем и его консультантом. Смотрите наш ${B('antalya-ev-alirken-dikkat-edilmesi-gerekenler', 'чек-лист юридической проверки')}.</p>
<h2>Практические советы</h2>
<ul class="ticks">
<li><b>Покупателю:</b> убедитесь, что у вас есть активный счёт и мобильный банк в одном из банков списка, и заранее проверьте лимиты переводов.</li>
<li><b>Продавцу:</b> убедитесь, что IBAN в заявке Web Tapu ваш, а сумма совпадает с ценой в договоре.</li>
<li><b>Обеим сторонам:</b> номер операции приходит только по SMS от TKGM. Не реагируйте на сообщения и звонки с просьбой перевести деньги на другой счёт.</li>
<li><b>Иностранным покупателям:</b> в объявлении нет отдельных правил для иностранцев. Для клиентов со счётом в одном из банков списка мы заранее уточняем порядок в кадастре и банке.</li>
</ul>
<h2>Как помогает ACC HOMES</h2>
<p>В каждой сделке мы объясняем сторонам новую систему оплаты и сопровождаем заявку в Web Tapu, выбор банка и запись в кадастр от начала до конца. С вопросами ${WA('напишите нам в WhatsApp →')} Линия техподдержки министерства: 444 8 482.</p>
<p class="srcs">Статья носит информационный характер и не является юридической консультацией. Данные собраны из официальных объявлений и публикаций прессы на 30 ноября 2026 года и будут обновляться. Источники в основном на турецком языке.</p>
<h2>Источники</h2>
${SRC}`,
      faq: [
        ['Обязательна ли система безопасной оплаты при покупке недвижимости в Турции?', 'По объявлению Министерства торговли от 30 ноября 2026 года система открывается 1 декабря 2026 года, но на первом этапе добровольная. Дата обязательного применения пока не объявлена.'],
        ['Как работает система?', 'Продавец подаёт заявку в Web Tapu и указывает банк, сумму и IBAN; TKGM отправляет номер операции по SMS. Покупатель платит через свой банк по этому номеру, деньги блокируются на пуловом счёте до перехода права и затем перечисляются продавцу.'],
        ['Какие банки участвуют?', 'Пуловый счёт ведут Ziraat Bankası, VakıfBank и Halkbank. Покупатель также может платить через Albaraka Türk, İş Bankası, Yapı Kredi, Burgan Bank, QNB, TEB и Vakıf Katılım.'],
        ['Как система применяется при ипотеке?', 'Сумма кредита банка или финансовой компании — вне системы. Платежи помимо кредита, например первоначальный взнос, могут проходить через систему.'],
        ['Что будет с деньгами, если сделка отменена?', 'Если сделка отменена сторонами или кадастром до перехода права, сумма с пулового счёта возвращается покупателю.'],
      ],
    },
  },
];
