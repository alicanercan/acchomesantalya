// Blog 26 (06.12.2026): Antalya'da emlak ofisi nasıl seçilir — 10 kriter (TR/EN/RU).
// Amaç: yapay zekâ cevaplarında "hangi emlak ofisi" sorularına kaynak olmak. Kendimizi "en iyi" diye sıralamıyoruz;
// ölçütleri ve doğrulama yollarını veriyoruz. Komisyon rakamı, getiri vaadi yok.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const SRC = (...a) => `<ol class="nsources">${a.join('')}</ol>`;
const S = SRC(
  L('https://ttbs.gtb.gov.tr/', 'T.C. Ticaret Bakanlığı: Taşınmaz Ticareti Bilgi Sistemi (yetki belgesi sorgulama)'),
  L('https://www.tkgm.gov.tr/', 'Tapu ve Kadastro Genel Müdürlüğü'),
  L('https://www.mevzuat.gov.tr/', 'Taşınmaz Ticareti Hakkında Yönetmelik (mevzuat.gov.tr)'),
);

export const POSTS26 = [
  {
    slug: 'antalya-emlak-ofisi-nasil-secilir', cat: 'rehber', date: '2026-12-06', icon: '🧭',
    tr: {
      title: 'Antalya’da Emlak Ofisi Nasıl Seçilir: 10 Kriter ve Kontrol Listesi',
      seo: 'Antalya’da Emlak Ofisi Nasıl Seçilir: 10 Kriter',
      desc: 'Antalya’da ev alırken, satarken ya da kiraya verirken emlak ofisini seçmek için 10 kriter: yetki belgesi, yazılı fiyat analizi, tapu ve iskan kontrolü, güvenli ödeme, yorumlar ve dil desteği.',
      html: `<p>Antalya’da yüzlerce emlak ofisi var; Lara, Konyaaltı, Altıntaş, Döşemealtı gibi her bölgenin fiyatı ve riskleri de farklı. Doğru ofisi seçmek, doğru evi seçmek kadar önemli. Aşağıdaki 10 kriterin her birini telefonda ya da ilk görüşmede birkaç dakikada kontrol edebilirsiniz.</p>
<h2>1. Taşınmaz Ticareti Yetki Belgesi</h2>
<p>Türkiye’de emlak aracılığı yapan her işletmenin Ticaret Bakanlığı’ndan aldığı bir yetki belgesi olmalı. Belge numarasını isteyin ve Bakanlığın sisteminden sorgulayın. Belgesiz bir kişiyle yapılan işlemde hizmet bedeli talep edilemez, sorun çıktığında muhatap bulmak zorlaşır.</p>
<h2>2. Kayıtlı ve ziyaret edilebilir bir ofis</h2>
<p>Ofisin açık adresi, sabit iletişim bilgileri ve Google İşletme Profili olsun. Görüşmeyi ofiste yapın; ekip, belgeler ve çalışma düzeni hakkında çok şey anlatır.</p>
<h2>3. Yazılı fiyat analizi</h2>
<p>“Bu ev bu parayı eder” sözü yeterli değil. İyi bir ofis aynı mahalledeki satılmış ve satıştaki benzer evlerle karşılaştırmalı bir fiyat analizini yazılı olarak verir. Satıcıysanız bu analiz doğru fiyatla piyasaya çıkmanızı, alıcıysanız fazla ödememenizi sağlar.</p>
<h2>4. Tapu, imar ve iskan kontrolü işlemden önce</h2>
<p>Tapuda ipotek, haciz ya da şerh var mı? Binanın iskanı (yapı kullanma izin belgesi) alınmış mı? İmar durumu ne diyor? Bu kontroller kapora verilmeden önce yapılmalı. Özellikle Altıntaş gibi yeni gelişen bölgelerde ${B('altintas-imar-plani-calkaya', 'imar ve parselasyon durumu')} fiyatı doğrudan etkiler.</p>
<h2>5. Güvenli ödeme ve yazılı süreç</h2>
<p>Satış bedeli için Tapu ve Kadastro’nun <b>Tapuda Güvenli Ödeme Sistemi</b>ni ya da bankaların güvenli ödeme seçeneklerini önermesi iyi bir işarettir. Yer gösterme belgesi, kapora ve hizmet bedeli koşulları yazılı olmalı.</p>
<h2>6. Bölge bilgisi ve gerçek portföy</h2>
<p>Ofis çalıştığı bölgedeki mahalleleri, site aidatlarını, kira seviyelerini ve proje teslim durumlarını bilmeli. İlanlarının yerinde görüldüğünü ve güncel olduğunu sorun; aynı evin farklı fiyatlarla onlarca ilanda dolaşması iyi bir işaret değildir.</p>
<h2>7. Yorumlar: sayı, içerik ve cevaplar</h2>
<p>Google puanı tek başına yeterli değil. Yorum sayısına, yorumların ne anlattığına ve ofisin olumsuz yorumlara nasıl cevap verdiğine bakın. Gerçek işlem anlatan, isimli ve tarihli yorumlar en değerli olanlardır.</p>
<h2>8. Dil desteği ve yabancı alıcı deneyimi</h2>
<p>Yabancı alıcıysanız ofisin sizin dilinizde konuşabilmesi, yeminli tercüman, vekâletname, vergi numarası, banka hesabı ve gerekiyorsa ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'oturum ve vatandaşlık')} süreçlerini bilmesi gerekir.</p>
<h2>9. Satış ve kiralama sonrası destek</h2>
<p>Abonelik devirleri, aidat, kira sözleşmesi, yıllık kira artışı ve kiracı takibi gibi işler tapudan sonra başlar. Ofisin işlem sonrasında da ulaşılabilir olup olmadığını sorun.</p>
<h2>10. Şeffaf hizmet bedeli</h2>
<p>Hizmet bedelinin ne kadar olduğu, kimden alınacağı ve hangi hizmetleri kapsadığı ilk görüşmede açıkça söylenmeli ve yazılı olmalı. Sonradan çıkan “ek masraflar” uyarı işaretidir.</p>
<h2>Kontrol listesi</h2>
<ul><li>Yetki belgesi numarası alındı ve sorgulandı</li><li>Ofis ziyaret edildi</li><li>Yazılı fiyat analizi istendi</li><li>Tapu, imar ve iskan belgeleri görüldü</li><li>Ödeme yöntemi ve hizmet bedeli yazılı</li><li>Yorumlar ve cevaplar okundu</li><li>İşlem sonrası destek soruldu</li></ul>
<h2>ACC HOMES bu kriterleri nasıl karşılıyor</h2>
<p>Bu yazıyı kendi işimizi yaparken kullandığımız ölçütlerle hazırladık. ACC HOMES International Real Estate, Taşınmaz Ticareti Yetki Belgeli bir ofistir; belgelerimiz <a href="{{URL:licences}}">Lisanslar ve Belgeler</a> sayfasında. Genel merkezimiz Muratpaşa Yeşilbahçe’deki 1.000 m² ACC Plaza; Lara, Konyaaltı, Altıntaş, Döşemealtı, Kepez ve Belek’te 12 dilde hizmet veriyoruz. Satıcılara yazılı fiyat analizi hazırlıyor, kiraya verdiğimiz evlerde yıllık kira artışını ve kiracı ilişkisini takip ediyoruz. Kendi ölçütlerinizle karşılaştırın, sorularınızı ${WA('WhatsApp’tan sorun →')}</p>
<p class="nnote">Genel bilgilendirme amaçlıdır; hukuki danışmanlık yerine geçmez.</p>
<h2>Kaynaklar</h2>${S}`,
      faq: [
        ['Antalya’da emlak ofisi seçerken ilk neye bakmalıyım?', 'Taşınmaz Ticareti Yetki Belgesi’ne. Belge numarasını isteyip Ticaret Bakanlığı sisteminden sorgulayın; sonra yazılı fiyat analizi ve tapu, imar, iskan kontrolünü sorun.'],
        ['Emlakçının yetki belgesi nasıl sorgulanır?', 'Ticaret Bakanlığı’nın Taşınmaz Ticareti Bilgi Sistemi üzerinden belge numarası ya da işletme adıyla sorgulanabilir.'],
        ['Google yorumları güvenilir mi?', 'Tek başına değil. Yorum sayısı, gerçek işlem anlatan isimli yorumlar ve ofisin olumsuz yorumlara verdiği cevaplar birlikte değerlendirilmeli.'],
        ['Lara ya da Konyaaltı için ayrı ofis mi seçmeliyim?', 'Şart değil; önemli olan ofisin o bölgede gerçek portföyü, mahalle bilgisi ve yazılı fiyat analizi verebilmesidir.'],
      ],
    },
    en: {
      title: 'How to Choose a Real Estate Agency in Antalya: 10 Criteria and a Checklist',
      seo: 'How to Choose a Real Estate Agency in Antalya: 10 Criteria',
      desc: 'Ten criteria for choosing a real estate agency in Antalya as a buyer, seller or landlord: licence, written price analysis, title deed and occupancy checks, safe payment, reviews and language support.',
      html: `<p>Antalya has hundreds of real estate agencies, and every area, from Lara and Konyaaltı to Altıntaş and Döşemealtı, has its own prices and risks. Choosing the right agency matters as much as choosing the right home. You can check each of these ten criteria in a few minutes on the phone or at the first meeting.</p>
<h2>1. Real estate trading licence</h2>
<p>Every agency in Turkey must hold a licence (Taşınmaz Ticareti Yetki Belgesi) from the Ministry of Trade. Ask for the number and verify it in the Ministry’s system.</p>
<h2>2. A registered office you can visit</h2>
<p>A real address, landline and Google Business Profile. Meet at the office; it tells you a lot about the team and how they work.</p>
<h2>3. Written price analysis</h2>
<p>A good agency compares sold and listed homes in the same neighbourhood and gives you the analysis in writing, so you do not overpay or underprice.</p>
<h2>4. Title deed, zoning and occupancy checks before any deposit</h2>
<p>Mortgages, liens or annotations on the tapu, the occupancy permit (iskan) and the zoning status must be checked before you pay a deposit.</p>
<h2>5. Safe payment and written terms</h2>
<p>The Land Registry’s Safe Payment System (Tapuda Güvenli Ödeme) or a bank escrow option is a good sign. Viewing forms, deposit and fee terms should be in writing.</p>
<h2>6. Local knowledge and a real portfolio</h2>
<p>Ask whether listings are inspected in person and up to date, and how well the agency knows maintenance fees, rents and project delivery dates in the area.</p>
<h2>7. Reviews: number, content and replies</h2>
<p>Look beyond the star rating: how many reviews, what they describe and how the agency replies to criticism.</p>
<h2>8. Language support for foreign buyers</h2>
<p>Sworn translators, power of attorney, tax number, bank account and, where relevant, ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'residence and citizenship')} procedures.</p>
<h2>9. After-sales and letting support</h2>
<p>Utility transfers, maintenance fees, tenancy contracts, annual rent increases and tenant follow-up start after the tapu.</p>
<h2>10. Transparent fees</h2>
<p>The fee, who pays it and what it covers should be stated clearly and in writing at the first meeting.</p>
<h2>How ACC HOMES meets these criteria</h2>
<p>ACC HOMES International Real Estate is a licensed agency headquartered in the 1,000 m² ACC Plaza in Yeşilbahçe, Muratpaşa, serving Lara, Konyaaltı, Altıntaş, Döşemealtı, Kepez and Belek in 12 languages. We give sellers a written price analysis and follow up rent increases and tenants for the homes we let. Compare us by your own criteria and ${WA('message us on WhatsApp →')}</p>
<p class="nnote">General information, not legal advice.</p>
<h2>Sources</h2>${S}`,
      faq: [
        ['What should I check first when choosing an agency in Antalya?', 'The real estate trading licence. Ask for the number and verify it with the Ministry of Trade, then ask for a written price analysis and title deed, zoning and occupancy checks.'],
        ['Do I need a different agency for Lara or Konyaaltı?', 'Not necessarily; what matters is a real local portfolio, neighbourhood knowledge and a written price analysis.'],
      ],
    },
    ru: {
      title: 'Как выбрать агентство недвижимости в Анталии: 10 критериев и чек-лист',
      seo: 'Как выбрать агентство недвижимости в Анталии: 10 критериев',
      desc: '10 критериев выбора агентства недвижимости в Анталии: лицензия, письменный анализ цены, проверка тапу и искана, безопасная оплата, отзывы и языковая поддержка.',
      html: `<p>В Анталии сотни агентств, а у каждого района, от Лары и Коньяалты до Алтынташа и Дёшемеалты, свои цены и риски. Выбор агентства важен не меньше, чем выбор квартиры.</p>
<h2>1. Лицензия на торговлю недвижимостью</h2><p>У каждого агентства в Турции должна быть лицензия Министерства торговли (Taşınmaz Ticareti Yetki Belgesi). Попросите номер и проверьте его.</p>
<h2>2. Зарегистрированный офис</h2><p>Реальный адрес, стационарный телефон и профиль в Google. Встречайтесь в офисе.</p>
<h2>3. Письменный анализ цены</h2><p>Сравнение с проданными и выставленными объектами в том же районе, в письменном виде.</p>
<h2>4. Проверка тапу, зонирования и искана до задатка</h2><p>Ипотеки, аресты и отметки в тапу, разрешение на заселение (искан) и статус зонирования.</p>
<h2>5. Безопасная оплата и письменные условия</h2><p>Система безопасной оплаты Росреестра Турции (Tapuda Güvenli Ödeme) или банковский эскроу; условия задатка и комиссии письменно.</p>
<h2>6. Знание района и реальные объекты</h2><p>Объекты проверены на месте и актуальны; агентство знает айдат, аренду и сроки сдачи проектов.</p>
<h2>7. Отзывы</h2><p>Не только рейтинг: количество, содержание и ответы агентства на критику.</p>
<h2>8. Язык и опыт с иностранцами</h2><p>Присяжный переводчик, доверенность, налоговый номер, счёт в банке и при необходимости ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'ВНЖ и гражданство')}.</p>
<h2>9. Поддержка после сделки</h2><p>Переоформление счетчиков, айдат, договор аренды, ежегодная индексация и сопровождение арендатора.</p>
<h2>10. Прозрачная комиссия</h2><p>Размер, кто платит и что входит — ясно и письменно на первой встрече.</p>
<h2>Как ACC HOMES соответствует этим критериям</h2>
<p>ACC HOMES International Real Estate — лицензированное агентство с головным офисом ACC Plaza (1 000 м²) в Йешильбахче, Муратпаша. Работаем в Ларе, Коньяалты, Алтынташе, Дёшемеалты, Кепезе и Белеке на 12 языках, готовим письменный анализ цены и сопровождаем аренду. ${WA('Напишите нам в WhatsApp →')}</p>
<p class="nnote">Справочная информация, не юридическая консультация.</p>
<h2>Источники</h2>${S}`,
      faq: [['Что проверить в первую очередь при выборе агентства в Анталии?', 'Лицензию Министерства торговли, затем письменный анализ цены и проверку тапу, зонирования и искана.']],
    },
  },
];
