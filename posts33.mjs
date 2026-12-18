// 18.12.2026: Kuzey Kıbrıs içerik kümesi (Caner: "Antalya'dan Kıbrıs yatırımı bakan bizi bulsun"). TR/EN/RU; diğer diller çeviri belleğinden.
// Kaynaklar: KKTC Taşınmaz Mal Edinme ve Uzun Vadeli Kiralama (Yabancılar) (Değişiklik) Yasası (Mayıs 2024) ve 16.05.2025 Yasa Gücünde Kararname haberleri,
// geliştirici ve sektör kaynaklarındaki masraf kalemleri, uçuş tarifeleri. Mevzuat sık değiştiği için her yazıda "avukatla teyit edin" notu var.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const P = (s, t) => `<a href="{{URL:projects}}${s}/">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const SRC = (...a) => `<ol class="nsources">${a.join('')}</ol>`;
const TB = (head, rows) => `<div class="tblw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const INTL = { tr: '/international/', en: '/en/international/', ru: '/ru/international/' };
const I = (l, t) => `<a href="${INTL[l]}">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const S_LAW = L('https://www.trtavaz.com.tr/haber/tur/turkistandan/kktcde-yabancilarin-mal-edinme-ve-uzun-vadeli-kiralama-sartlari-yeniden-duzenle/664d9b39a2727e62514f1fb0', 'TRT Avaz: KKTC’de yabancıların mal edinme ve uzun vadeli kiralama şartları yeniden düzenlendi (Mayıs 2024)');
const S_YGK = L('https://paratic.com/kktcden-konut-alimina-duzenleme-6-daire-3-villa-hakki/', 'Paratic: KKTC’den konut alımına düzenleme, 6 daire 3 villa hakkı (Mayıs 2025)');
const S_COST = L('https://cyprus-faq.com/en/north/nedvizhimost/what-taxes-to-pay-when-buying-a-property-in-north-cyprus/', 'Cyprus FAQ: Which taxes to pay when buying property in Northern Cyprus');
const S_DOV = L('https://www.dovecgroup.com/en/blog/real-estate-purchase-in-northern-cyprus-taxes-and-fees', 'Döveç Group: Taxes and fees in Northern Cyprus');
const S_FLY = L('https://www.flightconnections.com/flights-from-ayt-to-ecn', 'FlightConnections: Antalya (AYT) – Ercan (ECN) direct flights');
const S_TASLAK = L('https://emlakkulisi.com/keywords/yabancilara-mulk-yasasi', 'Emlak Kulisi: Yabancılara mülk yasası haberleri (Kasım 2026)');

const DEVS_TR = `${P('kuzey-kibris-projeleri', 'Döveç Group')}, ${P('noyanlar-group-projeleri', 'Noyanlar Group')}, ${P('cyprus-constructions-projeleri', 'Cyprus Constructions')} ve ${P('erbatu-group-projeleri', 'Erbatu Group')}`;
const DEVS_EN = `${P('kuzey-kibris-projeleri', 'Döveç Group')}, ${P('noyanlar-group-projeleri', 'Noyanlar Group')}, ${P('cyprus-constructions-projeleri', 'Cyprus Constructions')} and ${P('erbatu-group-projeleri', 'Erbatu Group')}`;
const DEVS_RU = `${P('kuzey-kibris-projeleri', 'Döveç Group')}, ${P('noyanlar-group-projeleri', 'Noyanlar Group')}, ${P('cyprus-constructions-projeleri', 'Cyprus Constructions')} и ${P('erbatu-group-projeleri', 'Erbatu Group')}`;
const NOTE = {
  tr: '<p class="srcs"><b>Not:</b> Bu yazı genel bilgilendirme amaçlıdır, hukuki veya vergi danışmanlığı değildir. KKTC’de yabancılara satışla ilgili mevzuat son yıllarda birkaç kez değişti; satın almadan önce güncel kuralları KKTC’de kayıtlı bağımsız bir avukatla teyit edin.</p>',
  en: '<p class="srcs"><b>Note:</b> This article is general information, not legal or tax advice. The rules on sales to foreigners in Northern Cyprus have changed several times in recent years; confirm the current rules with an independent lawyer registered in Northern Cyprus before buying.</p>',
  ru: '<p class="srcs"><b>Примечание:</b> статья носит общий информационный характер и не является юридической или налоговой консультацией. Правила продажи недвижимости иностранцам на Северном Кипре в последние годы менялись несколько раз; перед покупкой уточните действующие правила у независимого юриста, зарегистрированного на Северном Кипре.</p>',
};

export const POSTS33 = [
  {
    slug: 'kuzey-kibrista-ev-almak-rehber', cat: 'yatirim', date: '2026-12-18', icon: '🏝️', cover: '/img/dquerencia/querencia-iskele-genel-gorunum.webp',
    tr: {
      title: 'Kuzey Kıbrıs’ta Ev Almak 2026: TC Vatandaşları ve Yabancılar İçin Adım Adım Rehber',
      seo: 'Kuzey Kıbrıs’ta Ev Almak 2026: Adım Adım Rehber',
      desc: 'KKTC’de ev alma şartları, kaç konut alınabilir, Bakanlar Kurulu izni, sözleşme ve tapu süreci. Antalya’dan Kuzey Kıbrıs’ta ev almak isteyenler için rehber.',
      html: `
<p>Kuzey Kıbrıs, Antalya’dan uçakla yaklaşık bir saat uzaklıkta. Son yıllarda İskele/Long Beach, Gazimağusa ve Girne’deki yeni projelerle hem Türkiye’den hem de farklı ülkelerden alıcıların gündeminde. Ancak KKTC’de ev almak, Türkiye’de ev almaktan farklı kurallara bağlı: Türkiye Cumhuriyeti vatandaşları da KKTC mevzuatında <b>yabancı</b> sayılır ve satın alma için izin gerekir.</p>
<p>Bu rehberde kimin kaç konut alabileceğini, sürecin adımlarını ve dikkat edilmesi gerekenleri anlatıyoruz. ACC HOMES, Antalya’daki ofisinden Kuzey Kıbrıs’taki geliştiricilerin projelerinde alıcılara fiyat listesi, birim seçimi ve süreç koordinasyonunda destek veriyor.</p>
<h2>Kısaca</h2>
<ul>
<li><b>Kim alabilir:</b> KKTC vatandaşı olmayan herkes, TC vatandaşları dahil, Bakanlar Kurulu izniyle konut alabilir.</li>
<li><b>Kaç konut:</b> Mayıs 2025 düzenlemesine göre TC vatandaşları 6 daire veya 3 müstakil ev, diğer yabancılar 3 daire veya 2 müstakil ev alabilir.</li>
<li><b>Süreç:</b> Rezervasyon, avukat, satış sözleşmesi, sözleşmenin tapuya kaydı, satın alma izni, tapu devri.</li>
<li><b>Para birimi:</b> Projelerin çoğu İngiliz sterlini (£) ile fiyatlanır.</li>
<li><b>Ek masraflar:</b> Damga vergisi, KDV ve tapu harçları fiyata eklenir; ayrıntılar için ${B('kuzey-kibris-ev-alma-masraflari', 'masraf rehberimize')} bakın.</li>
</ul>
<h2>Kaç konut alınabilir?</h2>
<p>KKTC Cumhuriyet Meclisi Mayıs 2024’te yabancıların taşınmaz edinmesini yeniden düzenledi. Bu yasayla yabancılara satışa ülke ve ilçe yüzölçümüne göre kota getirildi, tarım ve orman arazilerinin yabancılara satışı yasaklandı. 16 Mayıs 2025’te yürürlüğe giren Yasa Gücünde Kararname ile konut hakları yeniden artırıldı:</p>
${TB(['Alıcı', 'Daire', 'Müstakil ev / villa'], [['Türkiye Cumhuriyeti vatandaşı', '6’ya kadar', '3’e kadar'], ['Diğer yabancılar', '3’e kadar', '2’ye kadar']])}
<p>Arsa ile birlikte müstakil ev alınıyorsa arsanın yüzölçümü sınırlıdır ve üzerine tek konut yapılabilir. Kasım 2026’da yabancılara mülk ve arazi satışını yeniden düzenleyen yeni bir tasarı da gündeme geldi. Bu nedenle imzadan önce güncel kuralları mutlaka bir avukatla teyit edin.</p>
<h2>Adım adım satın alma süreci</h2>
<ol>
<li><b>Bütçe ve bölge:</b> Kullanım mı, kiralama mı? Sahile yakın bir tatil evi ile Gazimağusa’da öğrenci kiralamasına uygun bir daire farklı kararlar gerektirir. ${B('kuzey-kibris-bolge-rehberi-iskele-gazimagusa-girne', 'Bölge rehberimiz')} başlangıç için iyi bir özet.</li>
<li><b>Proje ve birim seçimi:</b> Geliştiricinin güncel fiyat listesini, ödeme planını, teslim tarihini ve birimin tapu durumunu (arsa tapusu, kat irtifakı) öğrenin.</li>
<li><b>Rezervasyon:</b> Seçilen birim genellikle bir rezervasyon bedeliyle birkaç haftalığına ayrılır.</li>
<li><b>Avukat:</b> KKTC’de kayıtlı bağımsız bir avukatla çalışın. Avukat, arsa tapusundaki ipotek ve şerhleri, geliştiricinin yetkisini ve sözleşme şartlarını kontrol eder; isterseniz vekaletle süreci sizin adınıza yürütür.</li>
<li><b>Satış sözleşmesi:</b> Sözleşme imzalanır, damga vergisi ödenir ve sözleşme Tapu Dairesi’ne kaydettirilir. Kayıt, alıcıyı aynı mülkün başkasına satılmasına karşı korur.</li>
<li><b>Satın alma izni:</b> Avukat, Bakanlar Kurulu’na satın alma izni başvurusunu yapar. İzin süresi birkaç aydan bir yıla kadar uzayabilir; bu sürede ödeme planınız devam eder.</li>
<li><b>Tapu devri:</b> İzin çıktıktan sonra harçlar ödenir ve tapu (koçan) adınıza devredilir. Yeni projelerde devir, binanın tapusu (kat mülkiyeti) çıktıktan sonra yapılır.</li>
<li><b>Teslim ve abonelikler:</b> Anahtar teslimi, elektrik ve su abonelikleri, aidat ve isterseniz kiralama yönetimi.</li>
</ol>
<h2>Satın almadan önce sorulacak 5 soru</h2>
<ul>
<li>Arsa tapusu kimin adına ve üzerinde ipotek var mı?</li>
<li>Fiyata KDV, elektrik trafosu ve altyapı bedelleri dahil mi?</li>
<li>Ödeme planı inşaatın ilerlemesine mi, takvime mi bağlı?</li>
<li>Teslim gecikirse sözleşmede ne yazıyor?</li>
<li>Sözleşme ne zaman Tapu Dairesi’ne kaydedilecek?</li>
</ul>
<h2>Oturum izni</h2>
<p>KKTC’de mülk sahibi olmak oturum iznini kendiliğinden sağlamaz. Geliştiricilerin aktardığına göre tapulu bir mülk, oturum izni başvurusunda gelir şartı gibi bazı koşullarda kolaylık sağlayabilir. Güncel şartları KKTC Göç İdaresi’nden veya avukatınızdan öğrenin.</p>
<h2>ACC HOMES nasıl yardımcı olur?</h2>
<p>${DEVS_TR} projelerinin güncel fiyat listelerini, müsait birimleri ve ödeme planlarını tek yerde, ${I('tr', 'International sayfamızda')} topluyoruz. Antalya’daki ofisimizde projeleri karşılaştırıyor, birim seçimi ve geliştiriciyle iletişimde yanınızda oluyoruz. Hukuki süreci bağımsız bir KKTC avukatıyla yürütmenizi öneriyoruz.</p>
<p>${WA('Kuzey Kıbrıs projeleri için WhatsApp’tan yazın →')}</p>
<h2>Kaynaklar</h2>
${SRC(S_LAW, S_YGK, S_TASLAK, S_DOV)}
${NOTE.tr}`,
      faq: [
        ['TC vatandaşları Kuzey Kıbrıs’ta ev alabilir mi?', 'Evet. TC vatandaşları KKTC mevzuatında yabancı sayılır ve Bakanlar Kurulu satın alma izniyle konut alabilir. Mayıs 2025 düzenlemesine göre 6 daireye veya 3 müstakil eve kadar hak tanınmıştır.'],
        ['Yabancılar Kuzey Kıbrıs’ta kaç ev alabilir?', 'Mayıs 2025 düzenlemesine göre TC vatandaşı dışındaki yabancılar 3 daireye veya 2 müstakil eve kadar alabilir. Kurallar değişebildiği için avukatla teyit edin.'],
        ['Satın alma izni ne kadar sürer?', 'Bakanlar Kurulu izni birkaç aydan bir yıla kadar sürebilir. İzin beklenirken satış sözleşmesi Tapu Dairesi’ne kayıtlıdır ve ödeme planı devam eder.'],
        ['Kuzey Kıbrıs’ta ev fiyatları hangi para biriminde?', 'Projelerin çoğu İngiliz sterlini (£) ile fiyatlanır; bazı projelerde euro veya dolar kullanılır.'],
        ['Kuzey Kıbrıs’ta ev almak oturum izni sağlar mı?', 'Otomatik olarak sağlamaz. Tapulu mülk bazı başvuru şartlarında kolaylık sağlayabilir; güncel şartları Göç İdaresi’nden veya avukatınızdan öğrenin.'],
      ],
    },
    en: {
      title: 'Buying Property in North Cyprus 2026: A Step-by-Step Guide for Foreigners and Turkish Citizens',
      seo: 'Buying Property in North Cyprus 2026: Step-by-Step Guide',
      desc: 'Who can buy in North Cyprus, how many homes, the Permission to Purchase, contract registration and title deed transfer. A practical guide from ACC HOMES.',
      html: `
<p>North Cyprus is about an hour’s flight from Antalya. New projects in İskele/Long Beach, Famagusta and Kyrenia have put it on the radar of buyers from Turkey and many other countries. But buying there follows different rules from Turkey: under North Cyprus law, Turkish citizens are also <b>foreigners</b>, and every purchase needs a permit.</p>
<p>This guide explains who can buy how many homes, the steps of the process and what to check. From its office in Antalya, ACC HOMES supports buyers with price lists, unit selection and coordination in North Cyprus developers’ projects.</p>
<h2>In short</h2>
<ul>
<li><b>Who can buy:</b> anyone who is not a North Cyprus citizen, including Turkish citizens, with a Permission to Purchase from the Council of Ministers.</li>
<li><b>How many homes:</b> under the May 2025 decree, Turkish citizens can buy up to 6 apartments or 3 detached houses; other foreigners up to 3 apartments or 2 detached houses.</li>
<li><b>Process:</b> reservation, lawyer, sales contract, contract registration, purchase permit, title transfer.</li>
<li><b>Currency:</b> most projects are priced in British pounds (£).</li>
<li><b>Extra costs:</b> stamp duty, VAT and title deed fees come on top; see our ${B('kuzey-kibris-ev-alma-masraflari', 'costs guide')}.</li>
</ul>
<h2>How many homes can you buy?</h2>
<p>In May 2024 the North Cyprus parliament reorganised property acquisition by foreigners, introducing quotas by district and national area and banning sales of agricultural and forest land to foreigners. A decree that took effect on 16 May 2025 raised the limits on homes again:</p>
${TB(['Buyer', 'Apartments', 'Detached houses / villas'], [['Turkish citizen', 'up to 6', 'up to 3'], ['Other foreigners', 'up to 3', 'up to 2']])}
<p>When a detached house is bought with its land, the plot size is limited and only one home may be built on it. In November 2026 a new bill on sales of property and land to foreigners was also put forward, so always confirm the current rules with a lawyer before you sign.</p>
<h2>Step by step</h2>
<ol>
<li><b>Budget and area:</b> holiday use or rental? A beachside holiday home and a flat for student rentals in Famagusta call for different choices. Our ${B('kuzey-kibris-bolge-rehberi-iskele-gazimagusa-girne', 'area guide')} is a good starting point.</li>
<li><b>Project and unit:</b> get the developer’s current price list, payment plan, delivery date and the title status of the land and building.</li>
<li><b>Reservation:</b> the chosen unit is usually held for a few weeks against a reservation fee.</li>
<li><b>Lawyer:</b> work with an independent lawyer registered in North Cyprus. They check mortgages and annotations on the land title, the developer’s authority and the contract terms, and can act for you under a power of attorney.</li>
<li><b>Sales contract:</b> the contract is signed, stamp duty is paid and the contract is registered at the Land Registry. Registration protects you against the property being sold to someone else.</li>
<li><b>Permission to Purchase:</b> your lawyer applies to the Council of Ministers. The permit can take from several months to a year; your payment plan continues meanwhile.</li>
<li><b>Title transfer:</b> once the permit is granted, the fees are paid and the title deed is transferred to you. In new projects, transfer follows the issue of the building’s individual titles.</li>
<li><b>Handover:</b> keys, electricity and water accounts, maintenance fees and, if you wish, rental management.</li>
</ol>
<h2>5 questions to ask before you buy</h2>
<ul>
<li>Whose name is the land title in, and is there a mortgage on it?</li>
<li>Does the price include VAT, the transformer fee and infrastructure charges?</li>
<li>Is the payment plan tied to construction progress or to a calendar?</li>
<li>What does the contract say if delivery is late?</li>
<li>When will the contract be registered at the Land Registry?</li>
</ul>
<h2>Residence permit</h2>
<p>Owning property in North Cyprus does not grant residency automatically. According to developers, a titled property can make some requirements easier, such as the income condition. Check the current rules with the immigration office or your lawyer.</p>
<h2>How ACC HOMES helps</h2>
<p>We bring together the current price lists, available units and payment plans of ${DEVS_EN} on our ${I('en', 'International page')}. At our Antalya office we compare projects with you and support unit selection and communication with the developer. We recommend handling the legal process with an independent North Cyprus lawyer.</p>
<p>${WA('Message us on WhatsApp about North Cyprus projects →')}</p>
<h2>Sources</h2>
${SRC(S_LAW, S_YGK, S_TASLAK, S_DOV)}
${NOTE.en}`,
      faq: [
        ['Can foreigners buy property in North Cyprus?', 'Yes. Anyone who is not a North Cyprus citizen, including Turkish citizens, can buy with a Permission to Purchase from the Council of Ministers.'],
        ['How many properties can a foreigner buy in North Cyprus?', 'Under the May 2025 decree, foreigners other than Turkish citizens can buy up to 3 apartments or 2 detached houses; Turkish citizens up to 6 apartments or 3 detached houses. Confirm with a lawyer, as the rules change.'],
        ['How long does the Permission to Purchase take?', 'From several months to a year. Meanwhile the sales contract is registered at the Land Registry and the payment plan continues.'],
        ['What currency are North Cyprus property prices in?', 'Most projects are priced in British pounds (£); some use euros or dollars.'],
        ['Does buying property give residency in North Cyprus?', 'Not automatically. A titled property can make some requirements easier; check the current rules with the immigration office or your lawyer.'],
      ],
    },
    ru: {
      title: 'Покупка недвижимости на Северном Кипре в 2026 году: пошаговое руководство',
      seo: 'Покупка недвижимости на Северном Кипре 2026: руководство',
      desc: 'Кто может купить жильё на Северном Кипре, сколько объектов, разрешение Совета министров, регистрация договора и тапу. Руководство ACC HOMES.',
      html: `
<p>Северный Кипр находится примерно в часе полёта от Антальи. Новые проекты в Искеле/Лонг-Бич, Фамагусте и Кирении привлекают покупателей из Турции и многих других стран. Но правила покупки здесь отличаются от турецких: по законам Северного Кипра иностранцами считаются и граждане Турции, а для каждой покупки нужно разрешение.</p>
<p>В этом руководстве — кто и сколько объектов может купить, этапы сделки и что проверить. Из своего офиса в Анталье ACC HOMES помогает покупателям с прайс-листами, выбором объекта и координацией в проектах застройщиков Северного Кипра.</p>
<h2>Коротко</h2>
<ul>
<li><b>Кто может купить:</b> любой, кто не является гражданином Северного Кипра, включая граждан Турции, — с разрешением Совета министров.</li>
<li><b>Сколько объектов:</b> по указу мая 2025 года граждане Турции могут купить до 6 квартир или 3 отдельных домов, другие иностранцы — до 3 квартир или 2 домов.</li>
<li><b>Этапы:</b> бронь, юрист, договор, регистрация договора, разрешение на покупку, переоформление тапу.</li>
<li><b>Валюта:</b> большинство проектов в фунтах стерлингов (£).</li>
<li><b>Доп. расходы:</b> гербовый сбор, НДС и пошлины за тапу — см. ${B('kuzey-kibris-ev-alma-masraflari', 'наше руководство по расходам')}.</li>
</ul>
<h2>Сколько объектов можно купить</h2>
<p>В мае 2024 года парламент Северного Кипра изменил правила приобретения недвижимости иностранцами: введены квоты по районам и по стране, запрещена продажа иностранцам сельскохозяйственных и лесных земель. Указ, вступивший в силу 16 мая 2025 года, снова расширил права на жильё:</p>
${TB(['Покупатель', 'Квартиры', 'Отдельные дома / виллы'], [['Гражданин Турции', 'до 6', 'до 3'], ['Другие иностранцы', 'до 3', 'до 2']])}
<p>Если отдельный дом покупается вместе с землёй, площадь участка ограничена, и на нём может быть только один дом. В ноябре 2026 года был внесён новый законопроект о продаже недвижимости и земли иностранцам, поэтому перед подписанием обязательно уточните действующие правила у юриста.</p>
<h2>Пошагово</h2>
<ol>
<li><b>Бюджет и район:</b> для себя или для аренды? Дом для отдыха у моря и квартира под сдачу студентам в Фамагусте — разные решения. Начните с ${B('kuzey-kibris-bolge-rehberi-iskele-gazimagusa-girne', 'нашего гида по районам')}.</li>
<li><b>Проект и объект:</b> запросите у застройщика актуальный прайс-лист, план оплаты, срок сдачи и статус тапу на землю и здание.</li>
<li><b>Бронь:</b> выбранный объект обычно резервируется на несколько недель за плату за бронь.</li>
<li><b>Юрист:</b> работайте с независимым юристом, зарегистрированным на Северном Кипре. Он проверит ипотеки и ограничения на земельном тапу, полномочия застройщика и условия договора и может действовать по доверенности.</li>
<li><b>Договор:</b> договор подписывается, оплачивается гербовый сбор, договор регистрируется в земельном кадастре. Регистрация защищает от продажи объекта другому лицу.</li>
<li><b>Разрешение на покупку:</b> юрист подаёт заявление в Совет министров. Срок — от нескольких месяцев до года; план оплаты при этом продолжается.</li>
<li><b>Переоформление тапу:</b> после разрешения оплачиваются пошлины и тапу переходит к вам. В новых проектах — после выдачи отдельных тапу на квартиры.</li>
<li><b>Передача ключей:</b> ключи, договоры на электричество и воду, взносы на обслуживание и, при желании, управление арендой.</li>
</ol>
<h2>5 вопросов перед покупкой</h2>
<ul>
<li>На чьё имя земельное тапу и нет ли на нём ипотеки?</li>
<li>Входят ли в цену НДС, плата за трансформатор и инфраструктуру?</li>
<li>План оплаты привязан к этапам стройки или к датам?</li>
<li>Что сказано в договоре о задержке сдачи?</li>
<li>Когда договор будет зарегистрирован в кадастре?</li>
</ul>
<h2>ВНЖ</h2>
<p>Владение недвижимостью на Северном Кипре не даёт ВНЖ автоматически. По данным застройщиков, тапу может облегчить некоторые требования, например условие о доходе. Актуальные правила уточняйте в миграционной службе или у юриста.</p>
<h2>Чем поможет ACC HOMES</h2>
<p>Актуальные прайс-листы, свободные объекты и планы оплаты ${DEVS_RU} собраны на нашей ${I('ru', 'странице International')}. В офисе в Анталье мы сравним проекты вместе с вами и поможем с выбором объекта и связью с застройщиком. Юридическое сопровождение рекомендуем поручить независимому юристу Северного Кипра.</p>
<p>${WA('Написать в WhatsApp о проектах на Северном Кипре →')}</p>
<h2>Источники</h2>
${SRC(S_LAW, S_YGK, S_TASLAK, S_DOV)}
${NOTE.ru}`,
      faq: [
        ['Могут ли иностранцы купить недвижимость на Северном Кипре?', 'Да. Любой, кто не является гражданином Северного Кипра, включая граждан Турции, может купить жильё с разрешением Совета министров.'],
        ['Сколько объектов может купить иностранец?', 'По указу мая 2025 года иностранцы (кроме граждан Турции) — до 3 квартир или 2 отдельных домов; граждане Турции — до 6 квартир или 3 домов. Правила меняются, уточняйте у юриста.'],
        ['Сколько ждать разрешения на покупку?', 'От нескольких месяцев до года. В это время договор зарегистрирован в кадастре, а план оплаты продолжается.'],
        ['В какой валюте цены на Северном Кипре?', 'Большинство проектов — в фунтах стерлингов (£), некоторые — в евро или долларах.'],
        ['Даёт ли покупка недвижимости ВНЖ на Северном Кипре?', 'Не автоматически. Тапу может облегчить некоторые требования; уточняйте в миграционной службе или у юриста.'],
      ],
    },
  },
  {
    slug: 'kuzey-kibris-ev-alma-masraflari', cat: 'yatirim', date: '2026-12-18', icon: '🧾', cover: '/img/dcyplatinum/courtyard-platinum-iskele-havuz-basi.webp',
    tr: {
      title: 'Kuzey Kıbrıs’ta Ev Alma Masrafları 2026: KDV, Damga Vergisi, Tapu Harcı',
      seo: 'Kuzey Kıbrıs Ev Alma Masrafları 2026: KDV, Tapu Harcı',
      desc: 'KKTC’de ev alırken fiyata eklenen masraflar: %0,5 damga vergisi, %5 KDV, tapu harçları, avukat ve izin giderleri. Örnek hesap ve dikkat edilecekler.',
      html: `
<p>Kuzey Kıbrıs’taki fiyat listelerinde gördüğünüz rakam, ödeyeceğiniz toplam tutar değildir. Devlet vergileri ve harçları, avukat ücreti ve bazı projelerde altyapı bedelleri fiyata eklenir. Bu yazıda kalemleri tek tek ve ne zaman ödendikleriyle anlatıyoruz.</p>
<h2>Kısaca</h2>
${TB(['Kalem', 'Oran / tutar', 'Ne zaman'], [['Damga vergisi', 'Sözleşme bedelinin %0,5’i', 'Sözleşme vergi dairesine kaydedilirken'], ['KDV', '%5 (yeni konut; ikinci elde yok)', 'Genellikle teslimde, geliştiriciye'], ['Tapu harcı', 'Alıcının statüsüne ve kaçıncı mülk olduğuna göre değişir; yabancı alıcılarda toplamda %6–9 aralığında anlatılıyor', 'Sözleşme kaydında ve tapu devrinde, iki aşamada'], ['Avukat ücreti', 'Avukata göre değişir', 'Sözleşme öncesi ve süreç boyunca'], ['Trafo / altyapı bedeli', 'Projeye göre sabit tutar', 'Teslimde']])}
<p>Sektör kaynakları, fiyatın üzerine toplamda <b>en az %8</b> civarında bir pay ayırmayı öneriyor; mülkün yeni ya da ikinci el olmasına ve alıcının statüsüne göre bu oran yükselebilir.</p>
<h2>Damga vergisi</h2>
<p>Satış sözleşmesi imzalandıktan sonra vergi dairesine kaydettirilir ve sözleşme bedelinin %0,5’i damga vergisi olarak ödenir. Kayıt gecikirse oran artar. Bu nedenle sözleşmenin zamanında kaydedilmesi avukatınızın ilk işlerinden biri olmalı.</p>
<h2>KDV</h2>
<p>Geliştiriciden ilk el alınan yeni konutlarda %5 KDV ödenir. Geliştiricilerin fiyat listelerinde KDV çoğunlukla <b>dahil değildir</b>. İkinci el mülklerde KDV daha önce ödendiği için alıcıdan alınmaz.</p>
<h2>Tapu harcı</h2>
<p>Tapu harcı iki aşamada ödenir: bir kısmı sözleşme Tapu Dairesi’ne kaydedilirken, kalanı satın alma izni çıktıktan sonra tapu devrinde. Yabancı alıcılar için oranın ilk ve sonraki mülkte farklı uygulandığı belirtiliyor. Kesin oranı avukatınızdan, satın alacağınız birim üzerinden hesaplatın.</p>
<h2>Diğer giderler</h2>
<ul>
<li><b>Avukat:</b> Sözleşme incelemesi, kayıt, izin başvurusu ve tapu devri için.</li>
<li><b>Satın alma izni başvurusu:</b> Başvuru ve belge giderleri.</li>
<li><b>Trafo ve altyapı:</b> Elektrik trafosu, su ve yol katılım payları; bazı projelerde fiyata dahil, bazılarında ayrı.</li>
<li><b>Eşya ve aidat:</b> Eşyalı teslim seçeneği ve yıllık site aidatı.</li>
</ul>
<h2>Örnek hesap</h2>
<p>£150.000’lik yeni bir daire için kaba bir taslak (kesin tutarlar avukat hesabıyla netleşir):</p>
${TB(['Kalem', 'Yaklaşık tutar'], [['Damga vergisi (%0,5)', '£750'], ['KDV (%5)', '£7.500'], ['Tapu harcı (örnek %6)', '£9.000'], ['Avukat, izin, trafo', 'Projeye ve avukata göre']])}
<p>Bu örnekte vergi ve harçlar yaklaşık £17.250 eder, yani fiyatın yaklaşık %11,5’i.</p>
<h2>Antalya ile farkı</h2>
<p>Türkiye’de tapu harcı ve KDV farklı kurallara bağlıdır ve satın alma için izin süreci yoktur. İki pazarı karşılaştırdığımız ${B('antalya-mi-kuzey-kibris-mi-konut-yatirimi', 'Antalya mı Kuzey Kıbrıs mı')} yazımızda farkları özetledik.</p>
<p>Kuzey Kıbrıs projelerinin fiyat listelerini ve ödeme planlarını ${I('tr', 'International sayfamızda')} bulabilirsiniz. ${WA('Bir birim için masraf hesabı isteyin →')}</p>
<h2>Kaynaklar</h2>
${SRC(S_COST, S_DOV)}
${NOTE.tr}`,
      faq: [
        ['Kuzey Kıbrıs’ta ev alırken hangi vergiler ödenir?', 'Başlıca kalemler sözleşmede %0,5 damga vergisi, yeni konutta %5 KDV ve iki aşamada ödenen tapu harcıdır. Avukat, izin ve altyapı giderleri de eklenir.'],
        ['Fiyat listelerine KDV dahil mi?', 'Geliştiricilerin listelerinde KDV çoğunlukla dahil değildir. İkinci el mülklerde KDV alıcıdan alınmaz.'],
        ['Toplam masraf için ne kadar ayırmalıyım?', 'Sektör kaynakları fiyatın üzerine en az %8 civarında pay ayırmayı öneriyor. Yeni konutta KDV ile birlikte bu oran daha yüksek olabilir; kesin hesap için avukata danışın.'],
        ['Tapu harcı ne zaman ödenir?', 'İki aşamada: sözleşme Tapu Dairesi’ne kaydedilirken ve satın alma izni çıktıktan sonra tapu devrinde.'],
      ],
    },
    en: {
      title: 'Costs of Buying Property in North Cyprus 2026: VAT, Stamp Duty, Title Deed Fees',
      seo: 'North Cyprus Property Buying Costs 2026: VAT, Title Fees',
      desc: 'Costs on top of the price when buying in North Cyprus: 0.5% stamp duty, 5% VAT, title deed fees, lawyer and permit costs, with a worked example.',
      html: `
<p>The figure on a North Cyprus price list is not the total you will pay. Government taxes and fees, legal fees and, in some projects, infrastructure charges come on top. Here are the items one by one, with when each is paid.</p>
<h2>In short</h2>
${TB(['Item', 'Rate / amount', 'When'], [['Stamp duty', '0.5% of the contract value', 'When the contract is registered with the tax office'], ['VAT', '5% (new builds; none on resale)', 'Usually at handover, to the developer'], ['Title deed fees', 'Depends on the buyer’s status and how many properties they own; for foreign buyers sources describe a total of about 6–9%', 'In two stages: contract registration and title transfer'], ['Lawyer', 'Varies by lawyer', 'Before the contract and throughout'], ['Transformer / infrastructure', 'Fixed amount per project', 'At handover']])}
<p>Industry sources suggest budgeting <b>at least around 8%</b> on top of the price; it can be higher depending on whether the property is new or resale and on the buyer’s status.</p>
<h2>Stamp duty</h2>
<p>After signing, the sales contract is registered with the tax office and 0.5% of the contract value is paid as stamp duty. Late registration raises the rate, so registering on time should be one of your lawyer’s first tasks.</p>
<h2>VAT</h2>
<p>New homes bought first-hand from a developer carry 5% VAT. Developers’ price lists usually <b>exclude</b> VAT. On resale properties VAT was paid before and is not charged to the buyer.</p>
<h2>Title deed fees</h2>
<p>Title deed fees are paid in two stages: part when the contract is registered at the Land Registry, the rest at title transfer after the purchase permit. For foreign buyers, the rate is reported to differ between the first and later properties. Ask your lawyer to calculate the exact amount for your unit.</p>
<h2>Other costs</h2>
<ul>
<li><b>Lawyer:</b> contract review, registration, permit application and title transfer.</li>
<li><b>Permit application:</b> application and document costs.</li>
<li><b>Transformer and infrastructure:</b> electricity transformer, water and road contributions; included in some projects, separate in others.</li>
<li><b>Furniture and maintenance:</b> optional furniture packages and the annual site fee.</li>
</ul>
<h2>Worked example</h2>
<p>A rough outline for a new £150,000 apartment (exact amounts are confirmed by your lawyer):</p>
${TB(['Item', 'Approximate amount'], [['Stamp duty (0.5%)', '£750'], ['VAT (5%)', '£7,500'], ['Title deed fees (example 6%)', '£9,000'], ['Lawyer, permit, transformer', 'Depends on project and lawyer']])}
<p>In this example taxes and fees come to about £17,250, roughly 11.5% of the price.</p>
<h2>Compared with Antalya</h2>
<p>In Turkey, title deed fees and VAT follow different rules and there is no purchase permit process. We summarise the differences in ${B('antalya-mi-kuzey-kibris-mi-konut-yatirimi', 'Antalya or North Cyprus?')}.</p>
<p>See price lists and payment plans of North Cyprus projects on our ${I('en', 'International page')}. ${WA('Ask for a cost breakdown for a unit →')}</p>
<h2>Sources</h2>
${SRC(S_COST, S_DOV)}
${NOTE.en}`,
      faq: [
        ['What taxes do you pay when buying property in North Cyprus?', 'The main items are 0.5% stamp duty on the contract, 5% VAT on new builds and title deed fees paid in two stages, plus lawyer, permit and infrastructure costs.'],
        ['Do price lists include VAT?', 'Developers’ price lists usually exclude VAT. On resale properties VAT is not charged to the buyer.'],
        ['How much should I budget on top of the price?', 'Industry sources suggest at least around 8%; with VAT on a new build it can be higher. Ask a lawyer for an exact calculation.'],
        ['When are title deed fees paid?', 'In two stages: when the contract is registered at the Land Registry, and at title transfer after the purchase permit.'],
      ],
    },
    ru: {
      title: 'Расходы при покупке недвижимости на Северном Кипре в 2026 году: НДС, гербовый сбор, пошлины',
      seo: 'Расходы при покупке на Северном Кипре 2026: НДС, пошлины',
      desc: 'Что добавляется к цене при покупке на Северном Кипре: гербовый сбор 0,5%, НДС 5%, пошлины за тапу, юрист и разрешение. Пример расчёта.',
      html: `
<p>Цена в прайс-листе на Северном Кипре — это не итоговая сумма. К ней добавляются государственные налоги и пошлины, услуги юриста и в некоторых проектах — плата за инфраструктуру. Разбираем статьи расходов и сроки оплаты.</p>
<h2>Коротко</h2>
${TB(['Статья', 'Ставка / сумма', 'Когда'], [['Гербовый сбор', '0,5% от суммы договора', 'При регистрации договора в налоговой'], ['НДС', '5% (новостройки; на вторичке нет)', 'Обычно при передаче ключей, застройщику'], ['Пошлины за тапу', 'Зависят от статуса покупателя и количества объектов; для иностранцев в источниках — около 6–9% в сумме', 'В два этапа: регистрация договора и переоформление тапу'], ['Юрист', 'Зависит от юриста', 'До договора и в течение сделки'], ['Трансформатор / инфраструктура', 'Фиксированная сумма по проекту', 'При передаче ключей']])}
<p>Отраслевые источники советуют закладывать <b>не менее ~8%</b> сверх цены; сумма может быть выше в зависимости от типа объекта и статуса покупателя.</p>
<h2>Гербовый сбор</h2>
<p>После подписания договор регистрируется в налоговой, и оплачивается 0,5% от суммы договора. При просрочке ставка растёт, поэтому своевременная регистрация — одна из первых задач юриста.</p>
<h2>НДС</h2>
<p>При покупке новостройки у застройщика уплачивается НДС 5%. В прайс-листах застройщиков НДС обычно <b>не включён</b>. На вторичном рынке НДС с покупателя не взимается.</p>
<h2>Пошлины за тапу</h2>
<p>Оплачиваются в два этапа: часть — при регистрации договора в кадастре, остальное — при переоформлении тапу после получения разрешения. Для иностранцев ставка, по имеющимся данным, различается для первого и последующих объектов. Точную сумму попросите рассчитать юриста.</p>
<h2>Прочие расходы</h2>
<ul>
<li><b>Юрист:</b> проверка договора, регистрация, заявление на разрешение, переоформление тапу.</li>
<li><b>Заявление на разрешение:</b> подача и документы.</li>
<li><b>Трансформатор и инфраструктура:</b> взносы за электричество, воду и дороги; в одних проектах включены в цену, в других — отдельно.</li>
<li><b>Мебель и обслуживание:</b> мебельные пакеты и ежегодный взнос комплекса.</li>
</ul>
<h2>Пример расчёта</h2>
<p>Ориентировочно для новой квартиры за £150 000 (точные суммы подтверждает юрист):</p>
${TB(['Статья', 'Примерно'], [['Гербовый сбор (0,5%)', '£750'], ['НДС (5%)', '£7 500'], ['Пошлины за тапу (пример 6%)', '£9 000'], ['Юрист, разрешение, трансформатор', 'Зависит от проекта и юриста']])}
<p>В этом примере налоги и пошлины составляют около £17 250 — примерно 11,5% цены.</p>
<h2>Сравнение с Антальей</h2>
<p>В Турции пошлины и НДС устроены иначе, а разрешение на покупку не требуется. Разницу мы описали в статье ${B('antalya-mi-kuzey-kibris-mi-konut-yatirimi', 'Анталья или Северный Кипр?')}.</p>
<p>Прайс-листы и планы оплаты проектов Северного Кипра — на ${I('ru', 'странице International')}. ${WA('Запросить расчёт расходов по объекту →')}</p>
<h2>Источники</h2>
${SRC(S_COST, S_DOV)}
${NOTE.ru}`,
      faq: [
        ['Какие налоги платят при покупке на Северном Кипре?', 'Гербовый сбор 0,5% с договора, НДС 5% на новостройки и пошлины за тапу в два этапа, плюс юрист, разрешение и инфраструктура.'],
        ['Включён ли НДС в прайс-листы?', 'Как правило, нет. На вторичном рынке НДС с покупателя не взимается.'],
        ['Сколько закладывать сверх цены?', 'Отраслевые источники советуют не менее ~8%; с НДС на новостройку — больше. Точный расчёт — у юриста.'],
        ['Когда платятся пошлины за тапу?', 'В два этапа: при регистрации договора в кадастре и при переоформлении тапу после разрешения.'],
      ],
    },
  },
  {
    slug: 'kuzey-kibris-bolge-rehberi-iskele-gazimagusa-girne', cat: 'bolge', date: '2026-12-18', icon: '🗺️', cover: '/img/dpanorama/panorama-long-beach-havuz-havadan.webp',
    tr: {
      title: 'Kuzey Kıbrıs’ta Hangi Bölgeden Ev Alınır? İskele, Gazimağusa, Girne, Lefkoşa, Karpaz',
      seo: 'Kuzey Kıbrıs Bölge Rehberi: İskele, Gazimağusa, Girne',
      desc: 'Kuzey Kıbrıs’ta ev almak için bölgeler: İskele/Long Beach, Gazimağusa, Girne/Esentepe, Lefkoşa, Tatlısu, Karpaz. Kime uygun, projeler ve fiyatlar.',
      html: `
<p>Kuzey Kıbrıs küçük bir ülke, ama bölgeleri birbirinden çok farklı. Sahil şeridinde tatil evi arayan biri ile şehirde kiralamaya uygun daire arayan biri farklı yerlere bakmalı. Bu rehberde ACC HOMES’un International sayfasındaki projelerin bulunduğu bölgeleri özetliyoruz. Fiyatlar Aralık 2026 tarihli geliştirici listelerinden alınmıştır ve değişebilir.</p>
<h2>İskele ve Long Beach</h2>
<p>Adanın doğu kıyısında, Long Beach sahili boyunca uzanan bölge son yıllarda en çok yeni projenin yapıldığı yer. Sahil yürüyüş yolları, beach club’lar ve yeni altyapı bir arada; Gazimağusa’ya kısa mesafede. Tatil evi, kiralama ve emeklilik için en çok sorulan bölge.</p>
<ul>
<li>Projeler: ${P('querencia-long-beach-iskele-kibris', 'Querencia')}, ${P('d-point-long-beach-iskele-kibris', 'D-Point')}, ${P('la-isla-villas-iskele-kibris', 'La Isla Villas')}, ${P('ocean-life-residence-long-beach-iskele-kibris', 'Ocean Life Residence')}, ${P('sun-tower-long-beach-iskele-kibris', 'Sun Tower')}, ${P('natura-park-2-iskele-kibris', 'Natura Park 2')}</li>
<li>Boğaz (İskele’nin kuzeyi): ${P('courtyard-platinum-iskele-kibris', 'Courtyard Platinum')}, ${P('four-seasons-3-bogaz-iskele-kibris', 'Four Seasons 3')}, ${P('la-palazzo-bogaz-iskele-kibris', 'La Palazzo')}</li>
</ul>
<h2>Gazimağusa</h2>
<p>Surlarla çevrili tarihi kenti ve Doğu Akdeniz Üniversitesi ile bilinen şehir. Şehir içi daireler hem oturum hem öğrenci kiralaması için talep görüyor. Bölgedeki giriş fiyatları adanın genelinde daha erişilebilir seviyede.</p>
<ul><li>Projeler: ${P('erbatu-dormix-2-gazimagusa-kibris', 'Erbatu Dormix 2')}, ${P('erbatu-class-12-canakkale-gazimagusa-kibris', 'Erbatu Class 12')}, ${P('sky-sakarya-gazimagusa-kibris', 'Sky Sakarya')}, ${P('riva-park-yenibogazici-kibris', 'Riva Park')}, ${P('auralux-yenibogazici-gazimagusa-kibris', 'Auralux')}</li></ul>
<h2>Girne ve Esentepe</h2>
<p>Adanın kuzey kıyısında, Beşparmak Dağları ile deniz arasında. Girne, limanı ve eski şehriyle adanın en bilinen turizm merkezi; doğusundaki Esentepe ve Bahçeli daha sakin, dağ ve deniz manzaralı sitelerle öne çıkıyor.</p>
<ul><li>Projeler: ${P('bahamas-3-esentepe-girne-kibris', 'Bahamas 3')}, ${P('hawaii-homes-esentepe-girne-kibris', 'Hawaii Homes')}, ${P('idyll-homes-esentepe-girne-kibris', 'Idyll Homes')}, ${P('pearl-island-bahceli-girne-kibris', 'Pearl Island')}</li></ul>
<h2>Lefkoşa</h2>
<p>Başkent; kamu kurumları, üniversiteler ve iş hayatının merkezi. Denize uzak ama yıl boyu yaşam ve şehir içi kiralama için tercih ediliyor.</p>
<ul><li>Proje: ${P('erbatu-gercek-56-lefkosa-kibris', 'Erbatu Gerçek 56')}</li></ul>
<h2>Tatlısu ve Karpaz</h2>
<p>Gazimağusa’nın kuzeydoğusunda, daha az yapılaşmış ve doğa ile iç içe bölgeler. Karpaz Yarımadası, adanın en doğal sahillerine ev sahipliği yapıyor. Sakin bir yaşam ve deniz kıyısı arayanlar için.</p>
<ul><li>Projeler: ${P('natulux-tatlisu-kibris', 'Natulux')}, ${P('sky-diora-yenierenkoy-karpaz-kibris', 'Sky Diora')}, ${P('elysian-ayfilon-dipkarpaz-kibris', 'Elysian Ayfilon')}</li></ul>
<h2>Hangi bölge kime uygun?</h2>
${TB(['Amaç', 'Bakılacak bölgeler'], [['Yazlık, tatil evi', 'İskele/Long Beach, Esentepe, Tatlısu'], ['Kiralama (öğrenci)', 'Gazimağusa merkez, Lefkoşa'], ['Kiralama (tatil)', 'Long Beach, Girne çevresi'], ['Yıl boyu yaşam', 'Girne, Lefkoşa, Gazimağusa'], ['Sakin, doğal çevre', 'Tatlısu, Karpaz']])}
<p>Tüm projeleri, fiyatları ve geliştirici sayfalarını ${I('tr', 'International sayfamızda')} bulabilirsiniz. Satın alma süreci için ${B('kuzey-kibrista-ev-almak-rehber', 'Kuzey Kıbrıs’ta ev almak rehberimize')} bakın. ${WA('Bölge ve proje seçimi için WhatsApp’tan yazın →')}</p>
${NOTE.tr}`,
      faq: [
        ['Kuzey Kıbrıs’ta en çok yeni proje hangi bölgede?', 'İskele ve Long Beach sahil şeridi, son yıllarda en çok yeni konut projesinin yapıldığı bölge.'],
        ['Öğrenci kiralaması için hangi bölgeye bakılmalı?', 'Doğu Akdeniz Üniversitesi’nin bulunduğu Gazimağusa merkez ve üniversitelerin yoğun olduğu Lefkoşa.'],
        ['Kuzey Kıbrıs’ta fiyatlar nereden başlıyor?', 'Aralık 2026 tarihli geliştirici listelerine göre Gazimağusa’da £79.900, Esentepe’de £94.950 ve İskele’de £99.900’dan başlayan birimler var. Fiyatlar ve stok değişebilir.'],
        ['Girne ile İskele arasındaki fark nedir?', 'Girne kuzey kıyısında, dağ ve deniz arasında yerleşik bir turizm merkezi; İskele doğu kıyısında, Long Beach boyunca yeni projelerin yoğunlaştığı gelişen bir bölge.'],
      ],
    },
    en: {
      title: 'Where to Buy in North Cyprus: İskele, Famagusta, Kyrenia, Nicosia and Karpaz',
      seo: 'North Cyprus Area Guide: İskele, Famagusta, Kyrenia',
      desc: 'Where to buy in North Cyprus: İskele/Long Beach, Famagusta, Kyrenia/Esentepe, Nicosia, Tatlısu and Karpaz. Who each suits, projects and prices.',
      html: `
<p>North Cyprus is a small country, but its areas are very different. Someone looking for a holiday home by the beach should look elsewhere than someone looking for a city flat to rent out. This guide summarises the areas of the projects on ACC HOMES’ International page. Prices are from developers’ lists of December 2026 and may change.</p>
<h2>İskele and Long Beach</h2>
<p>On the island’s east coast, along Long Beach, this is where most new projects have been built in recent years. Seafront promenades, beach clubs and new infrastructure, a short drive from Famagusta. The most asked-about area for holiday homes, rentals and retirement.</p>
<ul>
<li>Projects: ${P('querencia-long-beach-iskele-kibris', 'Querencia')}, ${P('d-point-long-beach-iskele-kibris', 'D-Point')}, ${P('la-isla-villas-iskele-kibris', 'La Isla Villas')}, ${P('ocean-life-residence-long-beach-iskele-kibris', 'Ocean Life Residence')}, ${P('sun-tower-long-beach-iskele-kibris', 'Sun Tower')}, ${P('natura-park-2-iskele-kibris', 'Natura Park 2')}</li>
<li>Boğaz (north of İskele): ${P('courtyard-platinum-iskele-kibris', 'Courtyard Platinum')}, ${P('four-seasons-3-bogaz-iskele-kibris', 'Four Seasons 3')}, ${P('la-palazzo-bogaz-iskele-kibris', 'La Palazzo')}</li>
</ul>
<h2>Famagusta</h2>
<p>Known for its walled old town and Eastern Mediterranean University. City flats are in demand for living and for student rentals, and entry prices are among the more accessible on the island.</p>
<ul><li>Projects: ${P('erbatu-dormix-2-gazimagusa-kibris', 'Erbatu Dormix 2')}, ${P('erbatu-class-12-canakkale-gazimagusa-kibris', 'Erbatu Class 12')}, ${P('sky-sakarya-gazimagusa-kibris', 'Sky Sakarya')}, ${P('riva-park-yenibogazici-kibris', 'Riva Park')}, ${P('auralux-yenibogazici-gazimagusa-kibris', 'Auralux')}</li></ul>
<h2>Kyrenia and Esentepe</h2>
<p>On the north coast, between the Beşparmak (Kyrenia) Mountains and the sea. Kyrenia, with its harbour and old town, is the island’s best-known resort; Esentepe and Bahçeli to the east are quieter, with mountain- and sea-view complexes.</p>
<ul><li>Projects: ${P('bahamas-3-esentepe-girne-kibris', 'Bahamas 3')}, ${P('hawaii-homes-esentepe-girne-kibris', 'Hawaii Homes')}, ${P('idyll-homes-esentepe-girne-kibris', 'Idyll Homes')}, ${P('pearl-island-bahceli-girne-kibris', 'Pearl Island')}</li></ul>
<h2>Nicosia</h2>
<p>The capital and centre of government, universities and business. Far from the sea, but chosen for year-round living and city rentals.</p>
<ul><li>Project: ${P('erbatu-gercek-56-lefkosa-kibris', 'Erbatu Gerçek 56')}</li></ul>
<h2>Tatlısu and Karpaz</h2>
<p>North-east of Famagusta, less built-up and close to nature. The Karpaz Peninsula has some of the island’s most unspoilt beaches. For a quiet life by the sea.</p>
<ul><li>Projects: ${P('natulux-tatlisu-kibris', 'Natulux')}, ${P('sky-diora-yenierenkoy-karpaz-kibris', 'Sky Diora')}, ${P('elysian-ayfilon-dipkarpaz-kibris', 'Elysian Ayfilon')}</li></ul>
<h2>Which area suits whom?</h2>
${TB(['Goal', 'Areas to look at'], [['Holiday home', 'İskele/Long Beach, Esentepe, Tatlısu'], ['Student rentals', 'Famagusta centre, Nicosia'], ['Holiday rentals', 'Long Beach, around Kyrenia'], ['Year-round living', 'Kyrenia, Nicosia, Famagusta'], ['Quiet, natural setting', 'Tatlısu, Karpaz']])}
<p>All projects, prices and developer pages are on our ${I('en', 'International page')}. For the process, see ${B('kuzey-kibrista-ev-almak-rehber', 'Buying property in North Cyprus')}. ${WA('Message us on WhatsApp to choose an area and project →')}</p>
${NOTE.en}`,
      faq: [
        ['Where are most new projects in North Cyprus?', 'Along İskele and Long Beach, where most new residential projects have been built in recent years.'],
        ['Which area suits student rentals?', 'Famagusta centre, home to Eastern Mediterranean University, and Nicosia with its universities.'],
        ['What are starting prices in North Cyprus?', 'According to developers’ lists of December 2026, units start from £79,900 in Famagusta, £94,950 in Esentepe and £99,900 in İskele. Prices and availability change.'],
        ['What is the difference between Kyrenia and İskele?', 'Kyrenia is an established resort on the north coast between mountains and sea; İskele is a growing area on the east coast where new projects are concentrated along Long Beach.'],
      ],
    },
    ru: {
      title: 'Где купить недвижимость на Северном Кипре: Искеле, Фамагуста, Кирения, Никосия, Карпас',
      seo: 'Районы Северного Кипра: Искеле, Фамагуста, Кирения',
      desc: 'Районы Северного Кипра для покупки: Искеле/Лонг-Бич, Фамагуста, Кирения/Эсентепе, Никосия, Татлысу и Карпас. Кому подходят, проекты и цены.',
      html: `
<p>Северный Кипр невелик, но его районы очень разные. Тому, кто ищет дом для отдыха у моря, стоит смотреть в другие места, чем тому, кто ищет квартиру в городе под аренду. Ниже — районы, где находятся проекты со страницы International ACC HOMES. Цены — из прайс-листов застройщиков на декабрь 2026 года и могут меняться.</p>
<h2>Искеле и Лонг-Бич</h2>
<p>Восточное побережье вдоль пляжа Лонг-Бич — здесь в последние годы строится больше всего новых проектов. Набережные, бич-клубы и новая инфраструктура, недалеко от Фамагусты. Самый востребованный район для отдыха, аренды и жизни на пенсии.</p>
<ul>
<li>Проекты: ${P('querencia-long-beach-iskele-kibris', 'Querencia')}, ${P('d-point-long-beach-iskele-kibris', 'D-Point')}, ${P('la-isla-villas-iskele-kibris', 'La Isla Villas')}, ${P('ocean-life-residence-long-beach-iskele-kibris', 'Ocean Life Residence')}, ${P('sun-tower-long-beach-iskele-kibris', 'Sun Tower')}, ${P('natura-park-2-iskele-kibris', 'Natura Park 2')}</li>
<li>Богаз (к северу от Искеле): ${P('courtyard-platinum-iskele-kibris', 'Courtyard Platinum')}, ${P('four-seasons-3-bogaz-iskele-kibris', 'Four Seasons 3')}, ${P('la-palazzo-bogaz-iskele-kibris', 'La Palazzo')}</li>
</ul>
<h2>Фамагуста</h2>
<p>Город со старой частью в крепостных стенах и Восточно-Средиземноморским университетом. Квартиры в городе востребованы для жизни и сдачи студентам; стартовые цены здесь одни из самых доступных на острове.</p>
<ul><li>Проекты: ${P('erbatu-dormix-2-gazimagusa-kibris', 'Erbatu Dormix 2')}, ${P('erbatu-class-12-canakkale-gazimagusa-kibris', 'Erbatu Class 12')}, ${P('sky-sakarya-gazimagusa-kibris', 'Sky Sakarya')}, ${P('riva-park-yenibogazici-kibris', 'Riva Park')}, ${P('auralux-yenibogazici-gazimagusa-kibris', 'Auralux')}</li></ul>
<h2>Кирения и Эсентепе</h2>
<p>Северное побережье между горами Бешпармак и морем. Кирения с гаванью и старым городом — самый известный курорт острова; Эсентепе и Бахчели восточнее — тише, с комплексами с видом на горы и море.</p>
<ul><li>Проекты: ${P('bahamas-3-esentepe-girne-kibris', 'Bahamas 3')}, ${P('hawaii-homes-esentepe-girne-kibris', 'Hawaii Homes')}, ${P('idyll-homes-esentepe-girne-kibris', 'Idyll Homes')}, ${P('pearl-island-bahceli-girne-kibris', 'Pearl Island')}</li></ul>
<h2>Никосия</h2>
<p>Столица — центр госучреждений, университетов и бизнеса. Далеко от моря, но подходит для круглогодичной жизни и городской аренды.</p>
<ul><li>Проект: ${P('erbatu-gercek-56-lefkosa-kibris', 'Erbatu Gerçek 56')}</li></ul>
<h2>Татлысу и Карпас</h2>
<p>К северо-востоку от Фамагусты — меньше застройки и больше природы. На полуострове Карпас — самые нетронутые пляжи острова. Для спокойной жизни у моря.</p>
<ul><li>Проекты: ${P('natulux-tatlisu-kibris', 'Natulux')}, ${P('sky-diora-yenierenkoy-karpaz-kibris', 'Sky Diora')}, ${P('elysian-ayfilon-dipkarpaz-kibris', 'Elysian Ayfilon')}</li></ul>
<h2>Какой район кому подходит</h2>
${TB(['Цель', 'Районы'], [['Дом для отдыха', 'Искеле/Лонг-Бич, Эсентепе, Татлысу'], ['Аренда студентам', 'центр Фамагусты, Никосия'], ['Курортная аренда', 'Лонг-Бич, окрестности Кирении'], ['Жизнь круглый год', 'Кирения, Никосия, Фамагуста'], ['Тишина и природа', 'Татлысу, Карпас']])}
<p>Все проекты, цены и страницы застройщиков — на ${I('ru', 'странице International')}. О порядке покупки — в статье ${B('kuzey-kibrista-ev-almak-rehber', '«Покупка недвижимости на Северном Кипре»')}. ${WA('Написать в WhatsApp для выбора района и проекта →')}</p>
${NOTE.ru}`,
      faq: [
        ['Где на Северном Кипре больше всего новых проектов?', 'В Искеле и вдоль пляжа Лонг-Бич.'],
        ['Какой район подходит для сдачи студентам?', 'Центр Фамагусты с Восточно-Средиземноморским университетом и Никосия с университетами.'],
        ['С каких цен начинается жильё на Северном Кипре?', 'По прайс-листам застройщиков на декабрь 2026 года — от £79 900 в Фамагусте, £94 950 в Эсентепе и £99 900 в Искеле. Цены и наличие меняются.'],
        ['Чем Кирения отличается от Искеле?', 'Кирения — сложившийся курорт на северном побережье между горами и морем; Искеле — развивающийся район на востоке, где новые проекты сосредоточены вдоль Лонг-Бич.'],
      ],
    },
  },
  {
    slug: 'antalya-mi-kuzey-kibris-mi-konut-yatirimi', cat: 'yatirim', date: '2026-12-18', icon: '⚖️', cover: '/img/dlaisla/la-isla-villas-iskele-site-ici.webp',
    tr: {
      title: 'Antalya mı Kuzey Kıbrıs mı? Konut Alırken 8 Temel Fark',
      seo: 'Antalya mı Kuzey Kıbrıs mı? Konut Alırken 8 Fark',
      desc: 'Antalya’da ve Kuzey Kıbrıs’ta ev almanın farkları: satın alma kuralları, izin, para birimi, masraflar, ulaşım, kiralama ve vatandaşlık karşılaştırması.',
      html: `
<p>ACC HOMES’a Antalya’dan gelen yatırımcıların son dönemde sık sorduğu soru şu: “Antalya’da mı alayım, Kuzey Kıbrıs’ta mı?” İki pazar birbirine bir saatlik uçuş mesafesinde ama kuralları, para birimi ve alıcı profili farklı. Hangisinin daha iyi olduğunu söylemek yerine, karar verirken bakmanız gereken farkları sıralıyoruz.</p>
${TB(['Konu', 'Antalya', 'Kuzey Kıbrıs'], [
  ['1. Kim alabilir', 'TC vatandaşları serbestçe; yabancılar mevzuattaki sınırlar içinde', 'TC vatandaşları dahil herkes yabancı sayılır; Bakanlar Kurulu izni gerekir'],
  ['2. Kaç konut', 'TC vatandaşları için sınır yok', 'TC vatandaşı 6 daire / 3 villa, diğer yabancılar 3 daire / 2 villa (Mayıs 2025)'],
  ['3. Süre', 'Tapu devri genellikle günler içinde', 'İzin birkaç ay ile bir yıl arası; bu sürede sözleşme tapuya kayıtlı'],
  ['4. Para birimi', 'Fiyatlar çoğunlukla Türk lirası', 'Fiyatlar çoğunlukla İngiliz sterlini (£)'],
  ['5. Masraflar', 'Tapu harcı ve KDV Türkiye mevzuatına göre', 'Damga vergisi %0,5, yeni konutta KDV %5, iki aşamalı tapu harcı'],
  ['6. Ödeme planı', 'Projeye göre değişir', 'Geliştiricilerin çoğunda inşaat süresince taksit'],
  ['7. Kiracı profili', 'Yerli talep, turizm ve yabancı oturum', 'Üniversite öğrencileri (Gazimağusa, Lefkoşa) ve tatil kiralaması'],
  ['8. Vatandaşlık / oturum', 'Belirli değerdeki alımla Türk vatandaşlığı ve ikamet yolu', 'Mülk oturumu otomatik sağlamaz'],
])}
<h2>Ulaşım: Antalya’dan bir saat</h2>
<p>Antalya Havalimanı ile Ercan arasında Pegasus, SunExpress ve AJet’in direkt uçuşları var; uçuş süresi yaklaşık bir saat ve 2026’da haftada otuzun üzerinde sefer yapılıyor. KKTC saati Türkiye’nin bir saat gerisinde. Bu yakınlık, Antalya’dan proje gezmek için günübirlik ya da hafta sonu planı yapmayı kolaylaştırıyor.</p>
<h2>Vatandaşlık ve oturum</h2>
<p>Türkiye’de belirli değerdeki gayrimenkul alımı yabancılar için vatandaşlık ve ikamet yolu açıyor; güncel eşikleri ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'vatandaşlık ve ikamet rehberimizde')} anlattık. Kuzey Kıbrıs’ta ise mülk sahibi olmak oturum iznini kendiliğinden sağlamıyor.</p>
<h2>Hangi durumda hangisi?</h2>
<ul>
<li><b>Hızlı tapu, Türk lirası ile işlem ve vatandaşlık hedefi:</b> Antalya daha uygun bir başlangıç noktası.</li>
<li><b>Sterlin bazlı varlık, sahil projelerinde taksitli ödeme ve öğrenci ya da tatil kiralaması:</b> Kuzey Kıbrıs’a bakmaya değer.</li>
<li><b>Portföy çeşitlendirmesi:</b> Bazı yatırımcılarımız iki pazarı birlikte değerlendiriyor.</li>
</ul>
<p>Bu yazı bir yatırım tavsiyesi değildir; getiri veya değer artışı vaadi içermez. Kararınızı kendi bütçenize, vadenize ve kullanım amacınıza göre, gerekirse mali ve hukuki danışmanlarla birlikte verin.</p>
<h2>İki pazarı da ACC HOMES ile değerlendirin</h2>
<p>Antalya’daki projeler ve ilanlar için <a href="{{URL:projects}}">projeler sayfamıza</a>, Kuzey Kıbrıs’taki projeler için ${I('tr', 'International sayfamıza')} bakabilirsiniz. Kıbrıs’ta süreç için ${B('kuzey-kibrista-ev-almak-rehber', 'adım adım rehberimizi')} ve ${B('kuzey-kibris-ev-alma-masraflari', 'masraf rehberimizi')} okuyun. ${WA('İki pazarı karşılaştırmak için WhatsApp’tan yazın →')}</p>
<h2>Kaynaklar</h2>
${SRC(S_LAW, S_YGK, S_COST, S_FLY)}
${NOTE.tr}`,
      faq: [
        ['Antalya’dan Kuzey Kıbrıs’a uçuş kaç saat?', 'Antalya–Ercan direkt uçuşları yaklaşık bir saat sürüyor; Pegasus, SunExpress ve AJet sefer düzenliyor.'],
        ['TC vatandaşı için Kuzey Kıbrıs’ta ev almak Antalya’dan farklı mı?', 'Evet. KKTC’de TC vatandaşları da yabancı sayılır, Bakanlar Kurulu izni gerekir ve konut sayısı sınırlıdır. Antalya’da TC vatandaşları için böyle bir izin süreci yoktur.'],
        ['Kuzey Kıbrıs’ta ev almak vatandaşlık sağlar mı?', 'Hayır, otomatik olarak oturum veya vatandaşlık sağlamaz. Türkiye’de ise belirli değerdeki gayrimenkul alımı yabancılar için vatandaşlık yolu açar.'],
        ['Hangisi daha iyi yatırım?', 'Tek bir doğru cevap yok. Para birimi, vade, kiralama amacı ve satın alma kuralları farklı; kararı kendi hedeflerinize göre verin. ACC HOMES iki pazarı da karşılaştırmalı olarak sunar.'],
      ],
    },
    en: {
      title: 'Antalya or North Cyprus? 8 Key Differences When Buying a Home',
      seo: 'Antalya or North Cyprus? 8 Differences for Home Buyers',
      desc: 'Buying in Antalya vs North Cyprus: purchase rules, permits, currency, costs, flights, rentals and citizenship. A side-by-side comparison from ACC HOMES.',
      html: `
<p>A question our clients in Antalya ask more and more: “Should I buy in Antalya or in North Cyprus?” The two markets are an hour’s flight apart, but their rules, currency and buyer profile differ. Rather than saying which is better, here are the differences to weigh.</p>
${TB(['Topic', 'Antalya', 'North Cyprus'], [
  ['1. Who can buy', 'Foreigners within the limits of Turkish law', 'Everyone except North Cyprus citizens, with a Council of Ministers permit'],
  ['2. How many homes', 'Set by Turkish law for foreigners', 'Turkish citizens 6 apartments / 3 villas, other foreigners 3 apartments / 2 villas (May 2025)'],
  ['3. Timing', 'Title transfer usually within days', 'Permit takes months to a year; the contract is registered meanwhile'],
  ['4. Currency', 'Prices mostly in Turkish lira', 'Prices mostly in British pounds (£)'],
  ['5. Costs', 'Title fee and VAT under Turkish law', '0.5% stamp duty, 5% VAT on new builds, title fees in two stages'],
  ['6. Payment plans', 'Vary by project', 'Most developers offer instalments during construction'],
  ['7. Tenant profile', 'Local demand, tourism, foreign residents', 'University students (Famagusta, Nicosia) and holiday rentals'],
  ['8. Citizenship / residency', 'Property above a set value opens a path to Turkish citizenship and residence', 'Owning property does not grant residency automatically'],
])}
<h2>Getting there: one hour from Antalya</h2>
<p>Pegasus, SunExpress and AJet fly direct between Antalya and Ercan; the flight takes about an hour, with more than thirty flights a week in 2026. North Cyprus time is one hour behind Turkey. This makes a day trip or weekend from Antalya to view projects easy to plan.</p>
<h2>Citizenship and residency</h2>
<p>In Turkey, buying property above a set value opens a path to citizenship and residence for foreigners; we explain the current thresholds in our ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'citizenship and residence guide')}. In North Cyprus, owning property does not grant residency automatically.</p>
<h2>Which suits what?</h2>
<ul>
<li><b>Fast title, lira transactions and a citizenship goal:</b> Antalya is the more suitable starting point.</li>
<li><b>A sterling-based asset, instalments in seaside projects and student or holiday rentals:</b> North Cyprus is worth a look.</li>
<li><b>Diversification:</b> some of our clients consider both markets together.</li>
</ul>
<p>This article is not investment advice and makes no promise of returns or price growth. Decide according to your budget, horizon and intended use, with financial and legal advisers if needed.</p>
<h2>Explore both markets with ACC HOMES</h2>
<p>See our <a href="{{URL:projects}}">projects page</a> for Antalya and our ${I('en', 'International page')} for North Cyprus. For the Cyprus process, read our ${B('kuzey-kibrista-ev-almak-rehber', 'step-by-step guide')} and ${B('kuzey-kibris-ev-alma-masraflari', 'costs guide')}. ${WA('Message us on WhatsApp to compare both markets →')}</p>
<h2>Sources</h2>
${SRC(S_LAW, S_YGK, S_COST, S_FLY)}
${NOTE.en}`,
      faq: [
        ['How long is the flight from Antalya to North Cyprus?', 'Direct Antalya–Ercan flights take about an hour, operated by Pegasus, SunExpress and AJet.'],
        ['Is buying in North Cyprus different from buying in Antalya?', 'Yes. In North Cyprus every non-citizen, including Turkish citizens, needs a Council of Ministers permit and the number of homes is limited.'],
        ['Does buying in North Cyprus give citizenship?', 'No, it does not grant residency or citizenship automatically. In Turkey, buying property above a set value opens a path to citizenship for foreigners.'],
        ['Which is the better investment?', 'There is no single answer. Currency, horizon, rental goals and purchase rules differ; decide according to your own goals. ACC HOMES presents both markets side by side.'],
      ],
    },
    ru: {
      title: 'Анталья или Северный Кипр? 8 главных отличий при покупке жилья',
      seo: 'Анталья или Северный Кипр? 8 отличий для покупателя',
      desc: 'Покупка в Анталье и на Северном Кипре: правила, разрешения, валюта, расходы, перелёт, аренда и гражданство. Сравнение от ACC HOMES.',
      html: `
<p>Наши клиенты в Анталье всё чаще спрашивают: «Покупать в Анталье или на Северном Кипре?» Рынки разделяет час полёта, но правила, валюта и профиль покупателей разные. Вместо того чтобы говорить, что лучше, перечислим отличия, которые стоит взвесить.</p>
${TB(['Тема', 'Анталья', 'Северный Кипр'], [
  ['1. Кто может купить', 'Иностранцы — в пределах турецкого законодательства', 'Все, кроме граждан Северного Кипра, — с разрешением Совета министров'],
  ['2. Сколько объектов', 'По турецкому законодательству для иностранцев', 'Граждане Турции — 6 квартир / 3 виллы, другие иностранцы — 3 квартиры / 2 виллы (май 2025)'],
  ['3. Сроки', 'Переоформление тапу обычно за несколько дней', 'Разрешение — от нескольких месяцев до года; договор при этом зарегистрирован'],
  ['4. Валюта', 'Цены в основном в лирах', 'Цены в основном в фунтах стерлингов (£)'],
  ['5. Расходы', 'Пошлина за тапу и НДС по турецкому праву', 'Гербовый сбор 0,5%, НДС 5% на новостройки, пошлины за тапу в два этапа'],
  ['6. Рассрочка', 'Зависит от проекта', 'Большинство застройщиков — рассрочка на время стройки'],
  ['7. Арендаторы', 'Местный спрос, туризм, иностранцы-резиденты', 'Студенты (Фамагуста, Никосия) и курортная аренда'],
  ['8. Гражданство / ВНЖ', 'Покупка от определённой суммы открывает путь к гражданству Турции и ВНЖ', 'Недвижимость не даёт ВНЖ автоматически'],
])}
<h2>Дорога: час от Антальи</h2>
<p>Между Антальей и Эрджаном летают прямые рейсы Pegasus, SunExpress и AJet; полёт около часа, в 2026 году — более тридцати рейсов в неделю. Время на Северном Кипре на час отстаёт от турецкого. Поездку из Антальи на просмотр проектов легко уложить в один день или выходные.</p>
<h2>Гражданство и ВНЖ</h2>
<p>В Турции покупка недвижимости от определённой суммы открывает иностранцам путь к гражданству и ВНЖ — актуальные пороги в нашем ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'руководстве по гражданству и ВНЖ')}. На Северном Кипре владение недвижимостью ВНЖ автоматически не даёт.</p>
<h2>Что кому подходит</h2>
<ul>
<li><b>Быстрое тапу, сделки в лирах и цель — гражданство:</b> Анталья — более подходящая отправная точка.</li>
<li><b>Актив в фунтах, рассрочка в приморских проектах, аренда студентам или туристам:</b> стоит посмотреть на Северный Кипр.</li>
<li><b>Диверсификация:</b> часть наших клиентов рассматривает оба рынка вместе.</li>
</ul>
<p>Статья не является инвестиционной рекомендацией и не обещает доходности или роста цен. Решайте исходя из бюджета, горизонта и цели покупки, при необходимости — с финансовыми и юридическими консультантами.</p>
<h2>Оба рынка — с ACC HOMES</h2>
<p>Проекты в Анталье — на <a href="{{URL:projects}}">странице проектов</a>, на Северном Кипре — на ${I('ru', 'странице International')}. О покупке на Кипре — в ${B('kuzey-kibrista-ev-almak-rehber', 'пошаговом руководстве')} и ${B('kuzey-kibris-ev-alma-masraflari', 'статье о расходах')}. ${WA('Написать в WhatsApp, чтобы сравнить рынки →')}</p>
<h2>Источники</h2>
${SRC(S_LAW, S_YGK, S_COST, S_FLY)}
${NOTE.ru}`,
      faq: [
        ['Сколько лететь из Антальи на Северный Кипр?', 'Прямой рейс Анталья–Эрджан — около часа; летают Pegasus, SunExpress и AJet.'],
        ['Отличается ли покупка на Северном Кипре от Антальи?', 'Да. На Северном Кипре всем, кроме граждан страны, включая граждан Турции, нужно разрешение Совета министров, а число объектов ограничено.'],
        ['Даёт ли покупка на Северном Кипре гражданство?', 'Нет, ВНЖ и гражданство автоматически не предоставляются. В Турции покупка от определённой суммы открывает иностранцам путь к гражданству.'],
        ['Что выгоднее?', 'Единого ответа нет: различаются валюта, горизонт, цели аренды и правила покупки. ACC HOMES представляет оба рынка для сравнения.'],
      ],
    },
  },
];
