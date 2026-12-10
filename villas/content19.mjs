// ACC VILLAS blog paketi 3 / B (10.12.2026): villada güneş paneli ve ısı pompası, villa bakım takvimi, villa tadilatı ve ruhsat, villa için konut kredisi ve ekspertiz, uzun dönem mi kısa dönem mi.
// Getiri / artış vaadi yok. Hizmet bedeli rakamı yok. "Krediye uygun değil" ifadesi kullanılmaz.
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const faq = (a) => a.map(([q, x]) => `<h3>${q}</h3><p>${x}</p>`).join('');
const src = (a) => `<ol class="srcs">${a.map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`).join('')}</ol>`;
const tb = (h, r) => `<div class="tblw"><table><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map((x) => `<tr>${x.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const LEGAL = { tr: '<p class="note">Bu yazı genel bilgilendirme amaçlıdır; hukuki, vergisel veya teknik danışmanlık yerine geçmez.</p>', en: '<p class="note">General information only, not legal, tax or technical advice.</p>', ru: '<p class="note">Общая информация, не юридическая и не техническая консультация.</p>' };

const S_EPDK = ['https://www.epdk.gov.tr/Detay/Icerik/3-0-1/elektriklisanssiz-uretim', 'EPDK, lisanssız elektrik üretimi (çatı ve cephe uygulamaları)'];
const S_LY = ['https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=39486&MevzuatTur=7&MevzuatTertip=5', 'Elektrik Piyasasında Lisanssız Elektrik Üretim Yönetmeliği'];
const S_CK = ['https://www.ckakdenizelektrik.com.tr/', 'CK Akdeniz Elektrik Dağıtım (Antalya bölgesi başvuruları)'];
const S_IMAR = ['https://www.mevzuat.gov.tr/MevzuatMetin/1.5.3194.pdf', '3194 sayılı İmar Kanunu (m. 21, 32, 42)'];
const S_PAY = ['https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=23722&MevzuatTur=7&MevzuatTertip=5', 'Planlı Alanlar İmar Yönetmeliği'];
const S_KMK = ['https://www.mevzuat.gov.tr/MevzuatMetin/1.5.634.pdf', '634 sayılı Kat Mülkiyeti Kanunu (m. 19)'];
const S_BDDK = ['https://www.bddk.org.tr/', 'BDDK, konut kredilerinde kredi/değer oranı düzenlemeleri'];
const S_KKDF = ['https://www.tcmb.gov.tr/', 'TCMB, konut kredisi faiz istatistikleri'];
const S_AMO = ['https://www.milligazete.com.tr/ev-alacaklar-dikkat-istanbulda-konutun-kendini-amorti-etme-suresi-degisti-iste-10-yilda-kazandiran-ilceler', 'Milli Gazete, 2026 konut amortisman süresi raporu'];
const S_TBK = ['https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6098.pdf', '6098 sayılı Türk Borçlar Kanunu'];
const S_7464 = ['https://www.resmigazete.gov.tr/eskiler/2023/11/20231102-1.htm', '7464 sayılı Kanun, konutların turizm amaçlı kiralanması (Resmî Gazete)'];

export const VILLA_ENERGY_POST = {
  cat: 'lifestyle', date: '2026-12-10', img: 'teras-dag-manzarasi',
  slug: 'villada-gunes-paneli-isi-pompasi-enerji', slugEn: 'villa-solar-panels-heat-pump-antalya', slugRu: 'solnechnye-paneli-teplovoj-nasos-villa',
  tr: {
    t: 'Villada güneş paneli ve ısı pompası: Antalya’da enerji faturasını düşürmek',
    d: 'Antalya’da villada çatı güneş paneli nasıl kurulur, kaç kW gerekir, başvuru nereye yapılır? Isı pompası, havuz ısıtma ve enerji verimliliğinin villa değerine etkisi.',
    b: [
      ['Neden villada enerji önemli?', '<p>Bir villanın en büyük işletme giderlerinden biri enerji: yazın klima, havuz pompası ve aydınlatma; kışın ısınma. Antalya güneşli gün sayısı yüksek bir şehir olduğu için çatı güneş paneli, villalarda en çok sorulan yatırımlardan biri.</p>'],
      ['Çatı güneş paneli: kurallar', ul(['Kendi tüketiminiz için çatı ve cephe uygulamaları, <b>lisanssız üretim</b> kapsamında yapılabilir; mesken aboneleri için üst sınır yönetmelikte belirlenir (genelde 50 kW’a kadar çatı/cephe uygulamaları).', 'Başvuru bölgedeki elektrik dağıtım şirketine yapılır; Antalya’da CK Akdeniz Elektrik.', 'Üretilen fazla elektrik şebekeye verilip mahsuplaşma yapılabilir; mahsuplaşma kuralları yönetmelikle zaman zaman değişir, kurulumdan önce güncel kuralı sorun.', 'Site içindeki villada çatı ortak alan sayılabilir; yönetim planını ve gerekiyorsa kat malikleri kararını kontrol edin.'])],
      ['Kaç panel gerekir?', '<p>Ortalama bir hane için yaklaşık 5 kW’lık bir sistem (yaklaşık 10 panel) sık önerilen başlangıç büyüklüğü. Havuz pompası, ısı pompası ve klimaların yoğun kullanıldığı villalarda ihtiyaç daha yüksek olur. Doğru büyüklüğü son 12 ayın faturalarına bakarak bir kurulum firmasına hesaplatın.</p>'],
      ['Isı pompası ve havuz ısıtma', ul(['<b>Isı pompası</b> (hava kaynaklı) hem ısıtma hem soğutma yapar; yerden ısıtma ile verimli çalışır.', 'Doğalgaz olmayan köylerde (ör. Döşemealtı’nın bazı mahalleleri) en yaygın çözümlerden biri.', '<b>Havuz ısıtma</b> için ayrı havuz ısı pompası ya da güneş kolektörü kullanılır; havuz örtüsü ısı kaybını belirgin şekilde azaltır.', 'Güneş paneli ile ısı pompası birlikte düşünüldüğünde elektrik tüketimi paneller tarafından dengelenebilir.'])],
      ['Değere etkisi', '<p>Enerji verimliliği alıcı için düşük fatura demek; bu yüzden faturaları belgeleyebildiğiniz ölçüde değer katar. Satışta son 12 ayın fatura özetini hazır tutmanızı öneriyoruz. Bkz. <a href="/blog/villa-satarken-fiyatlama/">villa satarken fiyatlama</a>.</p>' + LEGAL.tr],
      ['Sık sorulan sorular', faq([['Villaya güneş paneli kurmak için izin gerekir mi?', 'Evet. Lisanssız üretim kapsamında bölgedeki elektrik dağıtım şirketine (Antalya’da CK Akdeniz Elektrik) başvurulur; site villalarında yönetim planı da kontrol edilmelidir.'], ['Bir villa için kaç kW güneş paneli gerekir?', 'Ortalama bir hane için 5 kW civarı sık önerilir; havuz ve ısı pompası olan villalarda ihtiyaç daha yüksektir.'], ['Doğalgaz olmayan villada ne kullanılır?', 'Hava kaynaklı ısı pompası ve yerden ısıtma en yaygın çözümlerden biri.']])],
      ['Kaynaklar', src([S_EPDK, S_LY, S_CK])],
    ],
    end: 'Enerji sistemleri kurulu villaları portföyümüzde ayrıca işaretliyoruz.',
  },
  en: {
    t: 'Solar panels and heat pumps for villas in Antalya',
    d: 'Rooftop solar rules, system sizing, heat pumps and pool heating, and how energy efficiency affects villa value.',
    b: [
      ['Key points', ul(['Rooftop solar for self-consumption is allowed as unlicensed generation; apply to the local distribution company (CK Akdeniz Elektrik in Antalya)', 'About 5 kW (~10 panels) is a common starting size for a household; villas with pools need more', 'Air-source heat pumps with underfloor heating are common where there is no gas', 'Pool covers cut heat loss significantly', 'Keep 12 months of bills ready when selling'])],
      ['Sources', src([S_EPDK, S_LY])],
    ],
    end: 'We flag villas with energy systems in our portfolio.',
  },
  ru: {
    t: 'Солнечные панели и тепловой насос для виллы в Анталии',
    d: 'Правила установки солнечных панелей, мощность системы, тепловой насос и подогрев бассейна.',
    b: [
      ['Главное', ul(['Панели для собственного потребления — без лицензии, заявка в CK Akdeniz Elektrik', 'Около 5 кВт (~10 панелей) для обычного дома; с бассейном больше', 'Тепловой насос и тёплый пол — там, где нет газа', 'Покрытие бассейна снижает теплопотери'])],
    ],
    end: 'Виллы с энергосистемами отмечаем в портфеле.',
  },
};

export const VILLA_MAINTENANCE_POST = {
  cat: 'lifestyle', date: '2026-12-10', img: 'tas-setli-bahce',
  slug: 'villa-bakim-takvimi-havuz-bahce-cati', slugEn: 'villa-maintenance-calendar-antalya', slugRu: 'kalendar-obsluzhivaniya-villy',
  tr: {
    t: 'Villa bakım takvimi: havuz, bahçe, çatı ve tesisat için ay ay kontrol listesi',
    d: 'Antalya iklimine göre villa bakım takvimi: kış yağmurlarından önce çatı ve oluk, bahar havuz açılışı, yaz sulama ve klima, sonbahar ısı pompası kontrolü. Boş kalan villa için ipuçları.',
    b: [
      ['Neden takvim?', '<p>Villa, bakım ihmal edildiğinde değer kaybını en hızlı gösteren konut türü. Antalya’da sıcak yaz, yağışlı kış ve tuzlu hava (sahil bölgelerinde) bakımı mevsime bağlı hale getiriyor. Düzenli bakım hem fatura sürprizlerini önlüyor hem de satışta “bakımlı villa” farkını yaratıyor.</p>'],
      ['Mevsim mevsim kontrol listesi', tb(['Dönem', 'Yapılacaklar'], [['Ekim – Kasım', 'Çatı kiremit ve membran kontrolü, oluk ve yağmur iniş temizliği, drenaj kanalları, ısı pompası ve kombi bakımı, havuzun kış moduna alınması'], ['Aralık – Şubat', 'Yağış sonrası nem ve sızıntı kontrolü, istinat duvarı çatlakları, boş villada haftalık havalandırma, budama'], ['Mart – Nisan', 'Havuz açılışı (filtre, pompa, kimyasal denge), bahçe gübreleme, sulama sistemi testi, dış cephe ve ahşap koruyucu'], ['Mayıs – Haziran', 'Klima bakımı ve gaz kontrolü, sineklik, haşere ilaçlama, güneş paneli temizliği'], ['Temmuz – Eylül', 'Havuz kimyasalı haftalık, sulama saatleri (sabah erken/akşam), yangın riskine karşı kuru ot temizliği, güneş kırıcılar']])],
      ['Havuz', ul(['Yazın haftalık kimyasal ve pH ölçümü; filtre ters yıkama', 'Kışın havuzu tamamen boşaltmak yerine kış moduna almak çoğu zaman daha sağlıklı; havuz yapısına göre ustanıza danışın', 'Havuz örtüsü hem temizliği hem ısı kaybını azaltır'])],
      ['Boş kalan villa', ul(['Kış aylarında haftalık kontrol: musluk, nem, elektrik', 'Ana su vanası ve sigorta düzeni', 'Kamera ve alarm sistemi; sigortada hırsızlık şartlarını kontrol edin (<a href="/blog/villa-sigortasi-dask-konut-havuz/">villa sigortası</a>)', 'Bahçe ve havuz bakımını düzenli bir ekibe bağlamak'])],
      ['Bakım satışı nasıl etkiler?', '<p>Alıcı nem izi, çatlak duvar veya yeşil havuz gördüğünde maliyetin birkaç katı indirim ister. Bakım kayıtları ve faturalar satışta güven oluşturur. Bkz. <a href="/blog/villa-satarken-fiyatlama/">villa satarken fiyatlama</a> ve <a href="/blog/villanin-yillik-gideri-aidat-havuz-vergi/">villanın yıllık gideri</a>.</p>'],
      ['Sık sorulan sorular', faq([['Villa çatısı ne zaman kontrol edilmeli?', 'Antalya’da kış yağışları başlamadan, Ekim–Kasım döneminde.'], ['Havuz kışın boşaltılmalı mı?', 'Çoğu durumda tamamen boşaltmak yerine kış moduna almak tercih edilir; havuz yapısına göre karar verilmelidir.'], ['Boş kalan villa nasıl korunur?', 'Haftalık kontrol, ana vana ve sigorta düzeni, alarm/kamera ve düzenli bahçe-havuz bakımı.']])],
    ],
    end: 'Villanızı kiraya veriyorsanız bakım ve kiracı yönetimini birlikte planlayabiliriz.',
  },
  en: {
    t: 'Villa maintenance calendar for Antalya: pool, garden, roof',
    d: 'A season-by-season checklist for villas in Antalya’s climate, plus tips for villas left empty in winter.',
    b: [
      ['Calendar', tb(['Period', 'Tasks'], [['Oct – Nov', 'Roof, gutters, drainage, heat pump service, pool to winter mode'], ['Dec – Feb', 'Damp and leak checks, retaining walls, weekly airing if empty'], ['Mar – Apr', 'Pool opening, garden feeding, irrigation test, façade care'], ['May – Jun', 'Air-con service, pest control, clean solar panels'], ['Jul – Sep', 'Weekly pool chemistry, early/late irrigation, clear dry grass']])],
      ['Empty villas', ul(['Weekly checks', 'Main water valve and fuses', 'Alarm and cameras; check theft terms in your insurance'])],
    ],
    end: 'Letting your villa? We can plan upkeep and tenant management together.',
  },
  ru: {
    t: 'Календарь обслуживания виллы в Анталии: бассейн, сад, крыша',
    d: 'Сезонный чек-лист для виллы в климате Анталии и советы для пустующего дома.',
    b: [
      ['Календарь', tb(['Период', 'Задачи'], [['Окт – ноя', 'Крыша, водостоки, тепловой насос, бассейн в зимний режим'], ['Дек – фев', 'Проверка сырости и протечек, проветривание'], ['Мар – апр', 'Открытие бассейна, полив, фасад'], ['Май – июн', 'Кондиционеры, панели'], ['Июл – сен', 'Химия бассейна еженедельно, сухая трава']])],
    ],
    end: 'Сдаёте виллу? Спланируем обслуживание вместе.',
  },
};

export const VILLA_RENOVATION_POST = {
  cat: 'hukuk', date: '2026-12-10', img: 'dubleks-cephe-havuz',
  slug: 'villa-tadilati-ruhsat-izin', slugEn: 'villa-renovation-permits-turkey', slugRu: 'remont-villy-razreshenie-turciya',
  tr: {
    t: 'Villa tadilatı ve ruhsat: havuz, kat ilavesi, pergola ve kapalı alan için izin gerekir mi?',
    d: 'Villada hangi tadilat izne tabidir? Basit onarım ile tadilat ruhsatı farkı, havuz ve kat ilavesi, kaçak yapının riskleri, site villasında kat malikleri kararı ve satışa etkisi.',
    b: [
      ['Temel kural', '<p>İmar Kanunu’na göre yapı ruhsatı alınmadan yapılan inşaat, ilave ve değişiklikler kaçak yapı sayılır. Ancak her iş ruhsat gerektirmez: taşıyıcı sisteme dokunmayan, kullanım alanını ve dış görünüşü değiştirmeyen basit tamir ve tadilat ruhsatsız yapılabilir. Sınırı aşan her iş için belediyeye başvurmak gerekir.</p>'],
      ['Hangi iş ne gerektirir? (genel çerçeve)', tb(['İş', 'Genel durum'], [['Boya, badana, mutfak/banyo yenileme, zemin kaplama', 'Basit onarım; genellikle ruhsat gerekmez'], ['Doğrama değişimi (aynı ölçü ve görünüm)', 'Genellikle basit onarım'], ['Taşıyıcı duvar, kolon, kiriş müdahalesi', 'Ruhsat ve statik proje gerekir'], ['Kat ilavesi, kapalı alan genişletme, çatı katı', 'Ruhsat gerekir; imar planındaki emsal ve yükseklik sınırına bağlı'], ['Havuz yapımı', 'Belediye uygulaması değişir; çoğu yerde proje ve izin istenir'], ['Kalıcı pergola, kış bahçesi (kapalı)', 'Kapalı alan oluşturuyorsa ruhsat kapsamında'], ['Bahçe duvarı, istinat duvarı', 'Yükseklik ve konuma göre izin gerekebilir']]) + LEGAL.tr],
      ['Kaçak yapının riskleri', ul(['Belediye tarafından mühürleme, yıkım ve idari para cezası', 'Ruhsata aykırı kısım yüzünden iskânın alınamaması ya da DASK ve sigorta tazminatında sorun', 'Satışta alıcının kredi kullanamaması; bankalar ekspertizde projeye aykırılığı raporlar', 'Alıcının pazarlıkta büyük indirim istemesi'])],
      ['Site içindeki villa', '<p>Kat mülkiyetine tabi bir sitede villanızın dış cephesi, çatısı ve bahçesi çoğunlukla ortak alan veya ortak görünüm kapsamındadır. Kat Mülkiyeti Kanunu’na göre ana yapının mimari durumunu değiştiren işler için kat maliklerinin onayı gerekebilir. Yönetim planını okuyun.</p>'],
      ['Satın alırken', ul(['Ruhsat projesi ile mevcut durumu karşılaştırın; ilave kapalı alan, havuz ve çatı katı var mı?', 'Belediye imar arşivinden dosyayı inceleyin', 'Ekspertiz raporunda “projeye aykırılık” notuna bakın', 'Ayrıntı: <a href="/blog/havuzlu-villa-alirken-ruhsat-iskan-kontrolu/">havuzlu villa ruhsat ve iskân kontrolü</a>'])],
      ['Sık sorulan sorular', faq([['Villada mutfak yenilemek için ruhsat gerekir mi?', 'Taşıyıcı sisteme dokunmayan ve kullanım alanını değiştirmeyen mutfak/banyo yenileme genellikle basit onarım kapsamındadır.'], ['Villaya havuz yapmak için izin gerekir mi?', 'Belediyeye göre değişmekle birlikte çoğu yerde proje ve izin istenir; başlamadan önce belediyeye danışın.'], ['Kaçak kat ilavesi satışı etkiler mi?', 'Evet. Alıcının kredi kullanmasını zorlaştırır, iskân ve sigorta sorunlarına yol açabilir ve fiyatı düşürür.']])],
      ['Kaynaklar', src([S_IMAR, S_PAY, S_KMK])],
    ],
    end: 'Tadilat yapılmış bir villayı almadan önce dosyasını birlikte inceleyelim.',
  },
  en: {
    t: 'Villa renovation and permits in Turkey: pools, extensions, pergolas',
    d: 'Which villa works need a permit, the risks of unpermitted building, and what to check when buying a renovated villa.',
    b: [
      ['Key points', ul(['Simple repairs that do not touch the structure, floor area or façade usually need no permit', 'Structural work, extensions, enclosed areas and new floors need a building permit within zoning limits', 'Pools usually need a project and municipal approval', 'Unpermitted work risks fines, demolition, occupancy and insurance problems, and blocks mortgage buyers', 'In complexes, façade and roof changes may need owners’ consent'])],
      ['Sources', src([S_IMAR, S_KMK])],
    ],
    end: 'Buying a renovated villa? Let us review the file together first.',
  },
  ru: {
    t: 'Ремонт виллы и разрешения в Турции: бассейн, пристройка, пергола',
    d: 'Какие работы требуют разрешения, риски самостроя и что проверить при покупке.',
    b: [
      ['Главное', ul(['Простой ремонт без изменения конструкции — без разрешения', 'Пристройки, этажи и закрытые площади — только с разрешением', 'Бассейн обычно требует проекта', 'Самострой: штрафы, снос, проблемы с ипотекой покупателя'])],
    ],
    end: 'Перед покупкой проверим документы вместе.',
  },
};

export const VILLA_MORTGAGE_POST = {
  cat: 'rehber', date: '2026-12-10', img: 'on-cephe-dag-manzarasi',
  slug: 'villa-icin-konut-kredisi-ve-ekspertiz', slugEn: 'mortgage-for-a-villa-turkey', slugRu: 'ipoteka-na-villu-turciya',
  tr: {
    t: 'Villa için konut kredisi ve ekspertiz 2026: kredi/değer oranı, iskân ve hisseli tapu',
    d: 'Villa alırken konut kredisi kullanılabilir mi? Ekspertiz değerine göre kredi oranları, ikinci konut kuralı, iskân ve hisseli tapunun krediye etkisi, ekspertizde villaya özel noktalar.',
    b: [
      ['Kısa cevap', '<p>Evet, şartları sağlayan villalar için konut kredisi kullanılabilir. Ancak villada kredi süreci daireye göre daha fazla belge ve ekspertiz dikkati ister: tapu türü, iskân, projeye uygunluk ve arsa durumu bankanın kararını doğrudan etkiler.</p>'],
      ['Kredi/değer oranı', '<p>Bankalar kredi tutarını satış fiyatına değil, lisanslı ekspertizin belirlediği değere göre hesaplar. BDDK düzenlemeleri ilk konut için daha yüksek, ikinci ve sonraki konutlar için daha düşük oranlar öngörüyor; Kasım 2026 kararıyla iki ve daha fazla konutu olanlar için oran daha da sınırlandı. Ayrıntılı tablo ve son değişiklik için ana sitemizdeki <a href="https://acchomesantalya.com/blog/ekspertiz-raporu-nedir-nasil-okunur/">ekspertiz raporu rehberine</a> bakın.</p>'],
      ['Villaya özel ekspertiz noktaları', ul(['<b>İskân:</b> iskânı olmayan yapılarda bankalar çoğunlukla kredi kullandırmaz veya ek şart ister.', '<b>Projeye uygunluk:</b> ruhsatsız kat, kapalı alan, havuz eklentisi raporda “aykırılık” olarak geçer. Bkz. <a href="/blog/villa-tadilati-ruhsat-izin/">villa tadilatı ve ruhsat</a>.', '<b>Tapu türü:</b> müstakil tapu, kat mülkiyetli site villası ve hisseli tapu bankalarca farklı değerlendirilir; hisseli tapuda kredi seçenekleri daralır.', '<b>Arsa vasfı:</b> tarla veya köy içi parsellerde bankanın kabulü farklı olabilir.', '<b>Bina yaşı ve yapı sınıfı</b> değeri ve kredi vadesini etkiler.'])],
      ['Satıcı için', '<p>Satışa çıkmadan önce iskân, ruhsat ve tapu belgelerinin hazır olması, kredili alıcıyı da hedef kitleye katar. İlan fiyatının ekspertiz değerine yakın olması süreci hızlandırır. Bkz. <a href="/blog/villa-satarken-fiyatlama/">villa satarken fiyatlama</a>.</p>'],
      ['Yabancı alıcı', '<p>Yabancıların Türk bankalarından konut kredisi kullanması mümkün olmakla birlikte koşullar bankaya göre değişir ve genellikle daha sıkıdır. Çoğu yabancı alıcı peşin veya kendi ülkesindeki finansmanla alım yapar. Bkz. <a href="/blog/yabancilar-antalyada-villa-nasil-alir/">yabancılar Antalya’da villa nasıl alır</a>.</p>' + LEGAL.tr],
      ['Sık sorulan sorular', faq([['Villa alırken konut kredisi kullanılabilir mi?', 'Evet, şartları sağlayan villalarda; iskân, projeye uygunluk ve tapu türü bankanın kararında belirleyicidir.'], ['Kredi tutarı neye göre belirlenir?', 'Lisanslı ekspertizin belirlediği değer ve BDDK’nın kredi/değer oranlarına göre.'], ['Hisseli tapulu villaya kredi çıkar mı?', 'Seçenekler daralır; bankaya ve hisse yapısına göre değişir.']])],
      ['Kaynaklar', src([S_BDDK, S_KKDF])],
    ],
    end: 'Kredili alım planlıyorsanız belge kontrolünü ilk görüşmede yapıyoruz.',
  },
  en: {
    t: 'Mortgage for a villa in Turkey 2026: valuation, occupancy permit, title type',
    d: 'Can you finance a villa? Loan-to-value rules, second-home limits and the villa-specific points banks check in valuation.',
    b: [
      ['Key points', ul(['Loans are based on the licensed valuation, not the price', 'BDDK sets lower loan-to-value ratios for second and further homes (tightened in Nov 2026)', 'Banks check occupancy permit, conformity with the project, title type and plot status', 'Foreign buyers can borrow from some Turkish banks but terms are stricter'])],
      ['Sources', src([S_BDDK])],
    ],
    end: 'Planning to finance? We check documents at the first meeting.',
  },
  ru: {
    t: 'Ипотека на виллу в Турции 2026: оценка, искан, тип тапу',
    d: 'Можно ли купить виллу в кредит, лимиты кредит/стоимость и что проверяет банк.',
    b: [
      ['Главное', ul(['Кредит считается от оценки, а не от цены', 'Для второго жилья лимиты ниже (ужесточены в ноябре 2026)', 'Банк проверяет искан, соответствие проекту и тип тапу', 'Иностранцам кредит доступен в ряде банков на более строгих условиях'])],
    ],
    end: 'Документы проверим на первой встрече.',
  },
};

export const VILLA_RENT_POST = {
  cat: 'kiralama', date: '2026-12-10', img: 'gece-havadan-1-etap',
  slug: 'villa-kira-getirisi-uzun-donem-kisa-donem', slugEn: 'villa-rental-long-term-vs-short-term', slugRu: 'arenda-villy-dolgosrochnaya-ili-posutochnaya',
  tr: {
    t: 'Villayı kiraya vermek: uzun dönem mi kısa dönem mi? Gelir, gider ve izinler',
    d: 'Antalya’da villanızı yıllık mı, günlük-haftalık mı kiraya vermelisiniz? İzin şartı, cezalar, doluluk ve sezon, giderler, vergi ve yönetim yükünün karşılaştırması.',
    b: [
      ['İki farklı iş', '<p>Uzun dönem kiralama bir kira sözleşmesidir; kısa dönem kiralama ise turizm faaliyetidir. Gelir potansiyeli, izin, vergi ve iş yükü bakımından birbirinden çok farklıdır. Doğru seçim villanın konumuna, sizin villayı kullanma planınıza ve yönetim için ayırabileceğiniz zamana bağlıdır.</p>'],
      ['Karşılaştırma', tb(['', 'Uzun dönem (yıllık)', 'Kısa dönem (günlük/haftalık)'], [['İzin', 'Gerekmez', 'Turizm amaçlı kiralama izin belgesi şart (7464 sayılı Kanun)'], ['Gelir', 'Düzenli, aylık', 'Sezona bağlı; yazın yüksek, kışın düşük'], ['Doluluk riski', 'Düşük', 'Yüksek; boş haftalar'], ['Giderler', 'Aidat, bakım kiracıya göre paylaşılır', 'Temizlik, çarşaf, platform komisyonu, faturalar, sigorta ev sahibinde'], ['Yıpranma', 'Daha az', 'Daha fazla'], ['Kendi kullanımı', 'Yok', 'Boş haftalarda mümkün'], ['Yönetim yükü', 'Düşük', 'Yüksek (giriş-çıkış, misafir iletişimi)']])],
      ['Kısa dönemde izin ve cezalar', '<p>7464 sayılı Kanun ile konutların 100 günden kısa süreli turizm amaçlı kiralanması izne bağlandı. İzinsiz kiralamanın para cezası yüksek ve tekrarında artıyor; ilan platformlarına da yaptırım uygulanıyor. Site villasında izin için kat maliklerinin oy birliği aranır. Ayrıntı: <a href="/blog/villada-kisa-donem-kiralama-izni-2026/">villada kısa dönem kiralama izni</a>.</p>'],
      ['Getiri hesabını nasıl yapmalı?', ul(['Yıllık brüt kirayı (kısa dönemde: sezon fiyatı × gerçekçi dolu gece sayısı) hesaplayın', 'Platform komisyonu, temizlik, faturalar, havuz ve bahçe bakımı, sigorta ve vergiyi düşün', 'Net geliri villanın değerine bölün', 'Karşılaştırma için: Türkiye genelinde konutların kira ile kendini geri ödeme süresi 2026 raporlarında yaklaşık 13 yıl; tatil bölgelerinde bu süre genellikle daha uzun'])],
      ['Vergi', '<p>Uzun dönem kira geliri yıllık beyana tabidir; kısa dönem turizm kiralamasında ise faaliyetin niteliğine göre farklı vergi yükümlülükleri doğabilir. Mali müşavirinize danışın.</p>' + LEGAL.tr],
      ['ACC VILLAS', '<p>Villanızı kiraya vermek için: <a href="/villami-kiraya-ver/">villamı kiraya vermek istiyorum</a> · <a href="/kiralik-villalar/">kiralık villalar</a>. Ev sahibinden kiralama komisyonu almıyoruz.</p>'],
      ['Sık sorulan sorular', faq([['Villayı günlük kiraya vermek için izin gerekir mi?', 'Evet. 100 günden kısa süreli turizm amaçlı kiralama için Kültür ve Turizm Bakanlığı’ndan izin belgesi alınması gerekir.'], ['Uzun dönem mi kısa dönem mi daha çok kazandırır?', 'Kısa dönemin brüt geliri daha yüksek olabilir ama doluluk, giderler ve izin riskleri düşüldüğünde fark daralır; villaya göre hesaplanmalıdır.'], ['Site içindeki villa günlük kiraya verilebilir mi?', 'Kat mülkiyetine tabi sitelerde izin için kat maliklerinin oy birliği aranır.']])],
      ['Kaynaklar', src([S_7464, S_TBK, S_AMO])],
    ],
    end: 'Villanızın konumunu yazın; iki seçeneğin gerçekçi gelir-gider tablosunu çıkaralım.',
  },
  en: {
    t: 'Letting your villa in Antalya: long-term or short-term?',
    d: 'Licence rules, fines, occupancy, costs, tax and workload compared for long-term and holiday letting.',
    b: [
      ['Comparison', tb(['', 'Long-term', 'Short-term'], [['Licence', 'Not required', 'Required (Law 7464)'], ['Income', 'Steady monthly', 'Seasonal'], ['Costs', 'Shared with tenant', 'Cleaning, platform fees, bills on owner'], ['Workload', 'Low', 'High']])],
      ['Key points', ul(['Holiday lets under 100 days need a tourism licence; in complexes all owners must consent', 'Compare net, not gross, income', 'Get tax advice'])],
      ['Sources', src([S_7464])],
    ],
    end: 'Send us the location and we will compare both options.',
  },
  ru: {
    t: 'Сдача виллы в аренду в Анталии: долгосрочно или посуточно?',
    d: 'Лицензия, штрафы, загрузка, расходы и налоги — сравнение двух вариантов.',
    b: [
      ['Сравнение', tb(['', 'Долгосрочно', 'Посуточно'], [['Лицензия', 'Не нужна', 'Нужна (закон 7464)'], ['Доход', 'Стабильный', 'Сезонный'], ['Нагрузка', 'Низкая', 'Высокая']])],
      ['Главное', ul(['Аренда менее 100 дней требует туристической лицензии', 'Сравнивайте чистый доход'])],
    ],
    end: 'Напишите адрес — сравним оба варианта.',
  },
};
