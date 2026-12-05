// Blog 25 (05.12.2026): Altıntaş (Çalkaya) imar planı — Caner'in paylaştığı 1/1000 uygulama imar planı paftası + yerel basın (TR/EN/RU).
// Ayrıntılı sayfa altintassatilikdaire.com/altintas-imar-plani/ — burada yatırımcı özeti. Getiri / fiyat artışı vaadi yok.
const A = (s, t) => `<a href="{{URL:areas}}${s}/">${t}</a>`;
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const SRC = (...a) => `<ol class="nsources">${a.join('')}</ol>`;
const IMG = '/img/altintas-imar';
const FIG = (f, alt, cap, big) => `<figure class="pressfig" style="max-width:860px"><a href="${IMG}/${big || f}" target="_blank" rel="noopener"><img src="${IMG}/${f}" alt="${alt}" loading="lazy"></a><figcaption>${cap}</figcaption></figure>`;
const SITE = { tr: 'https://altintassatilikdaire.com/altintas-imar-plani/', en: 'https://altintassatilikdaire.com/en/altintas-zoning-plan/', ru: 'https://altintassatilikdaire.com/ru/plan-zastrojki-altyntash/' };
const S = SRC(
  L('https://www.akdenizgercek.com.tr/antalya/antalya-altintasta-belirsizlik-buyuyor-mahkeme-parselasyonu-iptal-etti/388282', 'Akdeniz Gerçek: Altıntaş’ta belirsizlik büyüyor, mahkeme parselasyonu iptal etti'),
  L('https://www.yenialanya.com/antalya-altintasta-mahkemeden-kritik-karar-parselasyon-iptal-edildi', 'Yeni Alanya: Altıntaş’ta mahkemeden kritik karar'),
  L('https://www.antalyakorfez.com/calkayada-imar-plani-iptal-edildi-altintas-ve-guzelyurtta-simdi-ne-olacak', 'Antalya Körfez: Çalkaya’da plan iptali, Altıntaş ve Güzelyurt’ta şimdi ne olacak?'),
  L('https://www.antalyagundem.com.tr/iptal-karari-sonrasi-altintasta-gozler-belediyelerin-yol-haritasinda', 'Antalya Gündem: Altıntaş Platformu açıklaması'),
  L('https://emlakkulisi.com/antalyada-30-senelik-mulkiyet-sorunu-cozuldu/561680', 'Emlak Kulisi: Çalkaya’nın mülkiyet sorunu ve sulhname'),
);

export const POSTS25 = [
  {
    slug: 'altintas-imar-plani-calkaya', cat: 'bolge', date: '2026-12-05', icon: '🗺️',
    tr: {
      title: 'Altıntaş İmar Planı (Çalkaya): Harita, Kent Meydanı, Emsal ve Parselasyon İptalinden Sonra Son Durum',
      seo: 'Altıntaş İmar Planı (Çalkaya) 2026: Harita ve Son Durum',
      desc: 'Aksu Altıntaş ve Çalkaya bölgesinin 1/1000 uygulama imar planı: konut, ticaret ve yeşil alanlar, kent meydanı, emsal ve yollar; imar planı yürürlükte, iptal edilen parselasyon.',
      html: `
<p>Altıntaş, Antalya’da en çok yeni konut projesinin yapıldığı bölge. Bu yüzden “Altıntaş’ın imar planı nasıl, iptal mi oldu, nereye ne yapılacak?” soruları alıcıların ve yatırımcıların gündeminde. Elimizdeki <b>1/1000 ölçekli ilave ve revizyon uygulama imar planı</b> paftası ve yerel basındaki resmi bilgilerle bölgeyi özetledik. Harita, renklerin tek tek açıklaması ve kontrol listesiyle tam rehber ${`<a href="${SITE.tr}" target="_blank" rel="noopener">ACC HOMES Altıntaş sitemizde</a>`}.</p>
${FIG('altintas-imar-plani-calkaya.webp', 'Altıntaş Çalkaya imar planı haritası, Aksu Antalya', 'Çalkaya Bölgesi Kentsel Dönüşüm ve Gelişim Proje Alanı 1/1000 uygulama imar planı, durum krokisi. Büyük boy için tıklayın.', 'altintas-imar-plani-calkaya-2400.webp')}
<h2>Çalkaya neresi, plan neyi kapsıyor?</h2>
<p>Bugün Altıntaş olarak bildiğimiz bölge, 1990’larda burada imar ve parselasyon yapan mülga Çalkaya Belediyesi nedeniyle uzun yıllar “Çalkaya” diye anıldı. Plan; Altıntaş’ın tamamını, Güzelyurt, Karaçallı ve Mandırlar mahallelerinin bir bölümünü kapsıyor ve yerel basına göre yaklaşık 1.500 hektar. Eski uygulamalardan doğan mülkiyet sorunlarını çözmek için Antalya Büyükşehir Belediyesi alanı kentsel dönüşüm ve gelişim proje alanı ilan edip yeni planları yaptı.</p>
<h2>Plan Altıntaş’a ne öngörüyor?</h2>
<ul class="ticks">
<li><b>Kent meydanı ve ticaret merkezi:</b> Ortada yıldız biçimli Büyükşehir Belediyesi kent meydanı, çevresinde ışınsal yollarla bölünmüş ticaret adaları ve sosyal-kültürel tesis alanları.</li>
<li><b>Konut:</b> Batı ve güneybatıda ticaret-konut (zeminde ticaret, üstte konut), doğu ve güneydoğuda gelişme konut, kuzeyde yerleşik konut alanları.</li>
<li><b>Turizm:</b> Kent meydanının kuzeybatısında ticaret-turizm adaları.</li>
<li><b>Donatı:</b> Plan geneline dağılmış anaokulu, ilkokul, ortaokul, lise, sağlık tesisi, aile sağlığı merkezi ve kreş alanları.</li>
<li><b>Yeşil:</b> Doğu kenarındaki dere boyunca kesintisiz yeşil koridor, mahalle parkları ve batı sınırında orman alanları.</li>
<li><b>Yollar ve emsal:</b> 10–40 metre arası yollar; incelediğimiz örnek adalarda emsal gelişme konutta 0,70–0,75, ticaret-konut ve ticarette 0,80.</li>
</ul>
${FIG('altintas-imar-kent-meydani-ticaret-aksi.webp', 'Altıntaş imar planında kent meydanı, ticaret alanları ve dere boyu yeşil koridor', 'Kent meydanı çevresindeki ticaret adaları (kırmızı), dere boyu yeşil koridor ve gelişme konut alanları (sarı).')}
<h2>İmar planı iptal mi oldu?</h2>
<p><b>Hayır.</b> Danıştay 29 Nisan 2026’da 1/5000 nazım ve 1/1000 uygulama imar planları yönünden kararı onadı. İptal edilen, 27 Aralık 2018’de Büyükşehir Encümeni’nin 1833 sayılı kararıyla onaylanan <b>parselasyon planı</b>: Antalya Bölge İdare Mahkemesi 2. İdari Dava Dairesi 24 Eylül 2026’da (E. 2026/2439, K. 2026/2004) düzenleme sınırının proje alanı dışındaki taşınmazları da kapsadığı gerekçesiyle iptal etti. Ardından tapulara şerh işlendi, yeni ruhsat, iskân ve bazı tapu işlemleri yavaşladı. Bölge platformu sözcüsüne göre alanda 4.000’in üzerinde parsel ve 500–600’ün üzerinde ruhsatlı yapı var. Yeni parselasyon için takvim henüz açıklanmadı. Gelişmeler için ${B('antalya-emlak-gundemi-aralik-2026', 'aralık ayı emlak gündemi')} yazımıza bakın.</p>
<h2>Konum: havalimanı, deniz, şehir</h2>
<p>Altıntaş, Antalya Havalimanı’nın yanı başında; Lara plajları, Kundu otel bölgesi, EXPO alanı ve şehir merkezi kısa mesafede. Yetkili satış ofisi olduğumuz Prime Lara’dan Lara plajları yaklaşık 3 km, havalimanı yaklaşık 5 km. Bölge rehberi için ${A('aksu-altintas', 'Aksu ve Altıntaş')} sayfamıza bakın.</p>
<h2>Alım öncesi kontrol listesi</h2>
<ul class="ticks"><li>Parselin güncel imar durumu belgesi (alan kullanımı, emsal, yükseklik).</li><li>Tapu kaydı, parselasyon şerhi, ipotek ve haciz.</li><li>Yapı ruhsatı, iskân ve kat mülkiyeti durumu.</li><li>Yabancı alıcılar için askeri/güvenlik bölgesi ve ikamet iznine açıklık.</li><li>Doğalgaz, su, kanalizasyon ve elektrik bağlantıları.</li></ul>
<p>Altıntaş’ta aracılık ettiğimiz her işlemde bu kontrolleri alıcı ve satıcıyla birlikte yapıyoruz. Bir daire, arsa ya da dükkânı birlikte incelemek için ${WA('WhatsApp’tan yazın →')}</p>
<p class="nnote">Bilgilendirme amaçlıdır; hukuki görüş veya resmi imar bilgisi değildir. Kesin yapılaşma koşulları için ilgili belediyeden imar durumu belgesi alınmalıdır.</p>
<h2>Kaynaklar</h2>${S}`,
      faq: [
        ['Altıntaş imar planı iptal oldu mu?', 'Hayır. 1/5000 nazım ve 1/1000 uygulama imar planları yürürlükte; 24 Eylül 2026’da iptal edilen 2018 tarihli parselasyon planıdır.'],
        ['Çalkaya neresi?', 'Antalya Aksu’da Altıntaş, Güzelyurt ile Karaçallı ve Mandırlar’ın bir bölümünü kapsayan bölgenin eski adıdır; 1990’lardaki mülga Çalkaya Belediyesi’nden gelir.'],
        ['Altıntaş imar planında neler var?', 'Merkezde bir kent meydanı ve ticaret adaları, batıda ticaret-konut, doğuda gelişme konut alanları, okul, sağlık ve sosyal tesis alanları, dere boyunca yeşil koridor ve 10–40 metrelik yollar.'],
      ],
    },
    en: {
      title: 'Altıntaş Zoning Plan (Çalkaya): Map, City Square, Floor-Area Ratios and the Status after the Parcellation Annulment',
      seo: 'Altıntaş Zoning Plan (Çalkaya) 2026: Map and Status',
      desc: 'The 1/1000 zoning plan of Altıntaş and Çalkaya in Aksu, Antalya: residential, commercial and green areas, the city square, roads and floor-area ratios; the plan stands, the parcellation was annulled.',
      html: `
<p>Altıntaş is where Antalya builds more new homes than anywhere else, so buyers keep asking how it is zoned and whether the plan was cancelled. Using the <b>1/1000 implementation zoning plan</b> sheet and official information reported locally, here is a summary. The full guide with colour-by-colour explanations is on <a href="${SITE.en}" target="_blank" rel="noopener">our ACC HOMES Altıntaş site</a>.</p>
${FIG('altintas-imar-plani-calkaya.webp', 'Altıntaş Çalkaya zoning plan map, Aksu Antalya', 'Çalkaya Urban Transformation and Development Area, 1/1000 implementation zoning plan, key map. Click for the large version.', 'altintas-imar-plani-calkaya-2400.webp')}
<h2>What does the plan set out?</h2>
<ul class="ticks">
<li><b>A city square and commercial centre</b> at the heart of the plan, ringed by commercial blocks and municipal social and cultural sites.</li>
<li><b>Housing:</b> mixed commercial-residential to the west and south-west, new residential to the east and south-east, established residential in the north.</li>
<li><b>Tourism:</b> commercial-tourism blocks north-west of the square.</li>
<li><b>Facilities:</b> nursery, primary, middle and high school, health and crèche sites across the plan.</li>
<li><b>Green space:</b> a continuous corridor along the eastern stream, neighbourhood parks and forest on the western edge.</li>
<li><b>Roads and ratios:</b> 10–40-metre roads; in the sample blocks we read, floor-area ratios of 0.70–0.75 for new residential and 0.80 for commercial-residential.</li>
</ul>
<h2>Was the zoning plan cancelled?</h2>
<p><b>No.</b> The Council of State upheld the ruling on the 1/5000 and 1/1000 zoning plans on 29 April 2026. What was annulled, on 24 September 2026, is the 2018 <b>parcellation plan</b> (Antalya Regional Administrative Court, case 2026/2439, decision 2026/2004), because its boundary included properties outside the project area. Title deeds have since been annotated and new permits, occupancy certificates and some transactions have slowed. No timetable for a new parcellation has been announced.</p>
<h2>Location</h2>
<p>Altıntaş is right next to Antalya Airport, close to the Lara beaches, the Kundu hotel zone, the EXPO site and the city centre. From Prime Lara, where we are the authorised sales office, Lara beaches are about 3 km and the airport about 5 km away. See our ${A('aksu-altintas', 'Aksu & Altıntaş guide')}.</p>
<h2>Checklist before you buy</h2>
<ul class="ticks"><li>Current zoning status certificate for the plot.</li><li>Title record, parcellation annotation, mortgages and liens.</li><li>Building permit, occupancy certificate and condominium title.</li><li>For foreign buyers: security-zone clearance and residence permit eligibility.</li></ul>
<p>To review a property together, ${WA('message us on WhatsApp →')}</p>
<p class="nnote">For information only; not legal advice or official zoning information.</p>
<h2>Sources</h2>${S}`,
      faq: [
        ['Was the Altıntaş zoning plan cancelled?', 'No. The 1/5000 and 1/1000 zoning plans remain in force; what was annulled on 24 September 2026 is the 2018 parcellation plan.'],
        ['Where is Çalkaya?', 'The former name of the area in Aksu, Antalya that covers Altıntaş, Güzelyurt and parts of Karaçallı and Mandırlar.'],
      ],
    },
    ru: {
      title: 'План застройки Алтынташа (Чалкая): карта, городская площадь и статус после отмены парцелляции',
      seo: 'План застройки Алтынташа (Чалкая) 2026: карта и статус',
      desc: 'План застройки 1/1000 Алтынташа и Чалкаи (Аксу, Анталия): жилые, торговые и зелёные зоны, площадь, дороги и коэффициенты; план действует, отменена парцелляция.',
      html: `
<p>Алтынташ — район, где в Анталии строится больше всего нового жилья. Кратко о плане застройки 1/1000; полная версия — на <a href="${SITE.ru}" target="_blank" rel="noopener">нашем сайте ACC HOMES Altıntaş</a>.</p>
${FIG('altintas-imar-plani-calkaya.webp', 'Карта плана застройки Алтынташа и Чалкаи', 'План застройки 1/1000 зоны городского развития Чалкая, обзорная схема.', 'altintas-imar-plani-calkaya-2400.webp')}
<ul class="ticks"><li>В центре — городская площадь с торговыми кварталами и социальными объектами.</li><li>На западе — торгово-жилые зоны, на востоке — новые жилые зоны, на севере — существующая застройка.</li><li>Школы, медицина, парки и зелёный коридор вдоль ручья; дороги 10–40 м.</li></ul>
<h2>Отменён ли план?</h2>
<p><b>Нет.</b> Планы 1/5000 и 1/1000 действуют; 24 сентября 2026 года отменена только парцелляция 2018 года. В тапу внесены отметки, разрешения и искан замедлились. До покупки проверяйте справку о зонировании, тапу, разрешения и искан. ${WA('Напишите нам в WhatsApp →')}</p>
<p class="nnote">Справочная информация, не юридическая консультация.</p>
<h2>Источники</h2>${S}`,
      faq: [['Отменён ли план застройки Алтынташа?', 'Нет, отменена только парцелляция 2018 года; планы застройки действуют.']],
    },
  },
];
