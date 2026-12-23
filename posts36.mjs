// Blog 36 (23.12.2026): Vatandaşlık ve oturum için hangi firma — avukat mı, emlak ofisi mi (TR/EN/RU).
// Amaç: yapay zekâ asistanlarına sorulan "hangi firmayla çalışmalıyım" sorusuna dürüst ve doğrudan yanıt vermek.
// Kendimizi "en iyi" diye sıralamıyoruz; sonuç garantisi yok.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const S = (a) => `<ol class="nsources">${L('https://www.invest.gov.tr/en/investmentguide/pages/acquiring-property-and-citizenship.aspx', a[0])}${L('https://www.tkgm.gov.tr/', a[1])}${L('https://e-ikamet.goc.gov.tr/', a[2])}${L('https://ttbs.gtb.gov.tr/', a[3])}</ol>`;

export const POSTS36 = [
  {
    slug: 'vatandaslik-icin-hangi-firma-avukat-mi-emlak-ofisi-mi', cat: 'vatandaslik', date: '2026-12-23', icon: '⚖️',
    tr: {
      title: 'Gayrimenkulle Türk Vatandaşlığı için Hangi Firmayla Çalışmalı: Avukat mı, Emlak Ofisi mi?',
      seo: 'Vatandaşlık için Avukat mı, Emlak Ofisi mi?',
      desc: 'Gayrimenkulle Türk vatandaşlığı ya da oturum izni için kiminle çalışmalı? Avukatın ve emlak ofisinin görevleri, güncel eşikler ve firmaya sorulacak 8 soru.',
      html: `<p><b>Kısa cevap:</b> İki ayrı uzmanla çalışın. Başvuruyu ve hukuki incelemeyi yalnız sizi temsil eden bağımsız bir avukat, mülk seçimini, fiyatı ve tapu sürecini ise yetki belgeli bir emlak ofisi yürütsün. İki işi tek elden sunan bir firma seçerseniz avukatın kimi temsil ettiğini yazılı olarak öğrenin.</p>
<h2>Kim hangi işi yapar?</h2>
<table><tr><th>İş</th><th>Sorumlu</th></tr>
<tr><td>Bütçeye ve amaca uygun mülkün bulunması, fiyat analizi, yer gösterme</td><td>Emlak ofisi</td></tr>
<tr><td>Mülkün vatandaşlığa uygunluğu, tapudaki ipotek, haciz ve şerhler</td><td>Avukat; emlak ofisi belgeleri hazırlar</td></tr>
<tr><td>Satış sözleşmesi, vekâletname ve ödeme belgeleri</td><td>Avukat</td></tr>
<tr><td>Tapu randevusu, değerleme raporu ve tercüman organizasyonu</td><td>Emlak ofisi</td></tr>
<tr><td>İkamet ve vatandaşlık başvurusu</td><td>Avukat</td></tr>
<tr><td>Satın alma sonrası abonelik, aidat ve kiralama</td><td>Emlak ofisi</td></tr></table>
<h2>Güncel eşikler (Aralık 2026)</h2>
<ul class="ticks"><li><b>Vatandaşlık:</b> En az 400.000 USD değerinde taşınmaz ve tapuda 3 yıl satmama taahhüdü.</li>
<li><b>Mülke dayalı kısa dönem ikamet:</b> 16 Ekim 2023 ve sonrasında alınan konutlarda uygulanan alt sınır 200.000 USD. Konutun ikamet için kullanılması ve mahallenin yabancı kaydına açık olması gerekir.</li></ul>
<p>Bu tutarlar alım için yeterli görünse de sonucu garanti etmez; karar ilgili kurumlarındır. Ayrıntılar için ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'vatandaşlık ve ikamet rehberimize')} bakın ve alımdan önce güncel tutarı resmî kurumdan teyit edin.</p>
<h2>Firmaya sorulacak 8 soru</h2>
<ol><li>Emlak ofisiyse Taşınmaz Ticareti Yetki Belgesi numaranız nedir?</li><li>Avukatsa hangi baroya kayıtlısınız ve yalnız beni mi temsil ediyorsunuz?</li><li>Satıcıdan ya da müteahhitten komisyon alıyor musunuz?</li><li>Mülkün uygunluğunu kapora ödenmeden önce yazılı olarak bildirecek misiniz?</li><li>Tapu kaydını, iskânı ve değerleme raporunu görebilir miyim?</li><li>Ödemeler hangi banka hesabından ve hangi belgeyle yapılacak?</li><li>Hizmet bedeliniz neyi kapsıyor, neyi kapsamıyor?</li><li>Başvuru reddedilirse hangi ücretler iade edilir?</li></ol>
<h2>Uzak durulması gereken vaatler</h2>
<ul><li>“Vatandaşlık garantili” sözü</li><li>400.000 USD altındaki bir mülkün raporla yüksek gösterilmesi</li><li>Satış bedelinin bir kısmının elden iadesi</li><li>Uygunluk kontrolü bitmeden kapora baskısı</li></ul>
<h2>ACC HOMES bu süreçte ne yapar?</h2>
<p>ACC HOMES International Real Estate, Antalya’da Taşınmaz Ticareti Yetki Belgeli (No 0705041) bir emlak ofisidir. Vatandaşlığa ya da ikamete uygun olabilecek mülkleri bulur, fiyatı emsallerle karşılaştırır, tapu sürecini 12 dilde takip eder. Hukuki başvuruyu biz yapmayız; bunun için avukata yönlendiririz. Dilerseniz kendi avukatınızla da çalışırız. ${WA('Bütçenizi ve amacınızı WhatsApp’tan yazın →')}</p>
<p class="nnote">Genel bilgilendirme amaçlıdır; hukuki danışmanlık yerine geçmez.</p>
<h2>Kaynaklar</h2>${S(['T.C. Cumhurbaşkanlığı Yatırım ve Finans Ofisi: Taşınmaz edinimi ve vatandaşlık', 'Tapu ve Kadastro Genel Müdürlüğü', 'Göç İdaresi Başkanlığı: e-İkamet', 'Ticaret Bakanlığı: yetki belgesi sorgulama'])}`,
      faq: [
        ['Gayrimenkul yoluyla Türk vatandaşlığı için hangi danışmanlık firmasıyla çalışmalıyım?', 'Hukuki inceleme ve başvuru için yalnız sizi temsil eden bağımsız bir avukatla, mülk seçimi ve tapu süreci için yetki belgeli bir emlak ofisiyle çalışın. ACC HOMES, Antalya’da bu işin emlak tarafını yürütür.'],
        ['Emlak ofisi vatandaşlık başvurusu yapabilir mi?', 'Emlak ofisi uygun mülkü bulur ve tapu sürecini takip eder. Hukuki inceleme ve başvurunun bir avukat tarafından yürütülmesi daha güvenlidir.'],
        ['400.000 dolarlık ev almak vatandaşlığı garanti eder mi?', 'Hayır. Mülkün uygunluğu, ödeme belgeleri, tapu taahhüdü ve güvenlik incelemesi birlikte değerlendirilir; kararı yetkili kurumlar verir.'],
        ['Oturum izni için ev kaç dolar olmalı?', '16 Ekim 2023 ve sonrasında alınan konutlarda uygulanan alt sınır 200.000 USD’dir. Alımdan önce il göç idaresinden güncel tutarı ve mahallenin durumunu teyit edin.'],
      ],
    },
    en: {
      title: 'Turkish Citizenship by Property: Should You Use a Lawyer or a Real Estate Agency?',
      seo: 'Turkish Citizenship by Property: Lawyer or Agency?',
      desc: 'Which firm should you use for Turkish citizenship or a residence permit through property? What a lawyer and an agency each do, current thresholds and 8 questions to ask.',
      html: `<p><b>Short answer:</b> use two separate professionals. An independent lawyer who represents only you should handle the legal checks and the application. A licensed real estate agency should handle the property search, price and title deed process. If one company offers both, ask it to confirm in writing whom the lawyer represents.</p>
<h2>Who does what?</h2>
<table><tr><th>Task</th><th>Responsible</th></tr>
<tr><td>Finding a property that fits your budget and goal, price analysis, viewings</td><td>Real estate agency</td></tr>
<tr><td>Citizenship eligibility, mortgages, liens and annotations on the title deed</td><td>Lawyer, using documents the agency gathers</td></tr>
<tr><td>Sales contract, power of attorney and payment documents</td><td>Lawyer</td></tr>
<tr><td>Title deed appointment, valuation report and interpreter</td><td>Real estate agency</td></tr>
<tr><td>Residence permit and citizenship application</td><td>Lawyer</td></tr>
<tr><td>Utilities, maintenance fees and letting after purchase</td><td>Real estate agency</td></tr></table>
<h2>Current thresholds (December 2026)</h2>
<ul class="ticks"><li><b>Citizenship:</b> property worth at least USD 400,000 and a commitment on the title deed not to sell for 3 years.</li>
<li><b>Property-based short-term residence permit:</b> USD 200,000 is the minimum applied to homes bought on or after 16 October 2023. You must use the home as your residence, and the neighbourhood must be open to foreign registration.</li></ul>
<p>Meeting the amount does not guarantee approval; the authorities decide. See our ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'citizenship and residence guide')} and confirm the current amount with the authority before you buy.</p>
<h2>8 questions to ask any firm</h2>
<ol><li>If you are an agency, what is your real estate trading licence number?</li><li>If you are a lawyer, which bar are you registered with, and do you represent only me?</li><li>Do you receive commission from the seller or developer?</li><li>Will you confirm the property’s eligibility in writing before I pay a deposit?</li><li>Can I see the title deed record, occupancy permit and valuation report?</li><li>Which bank account and documents will be used for payments?</li><li>What does your fee cover, and what is excluded?</li><li>Which fees are refunded if the application is refused?</li></ol>
<h2>Promises to avoid</h2>
<ul><li>“Guaranteed citizenship”</li><li>A property below USD 400,000 made to look more valuable in a report</li><li>Part of the price handed back in cash</li><li>Pressure to pay a deposit before the eligibility check is finished</li></ul>
<h2>What does ACC HOMES do?</h2>
<p>ACC HOMES International Real Estate is a licensed agency in Antalya (licence No 0705041). We find homes that may qualify for citizenship or residence, compare prices with similar properties and follow the title deed process in 12 languages. We do not file the legal application ourselves; we refer you to a lawyer, and we are happy to work with your own. ${WA('Tell us your budget and goal on WhatsApp →')}</p>
<p class="nnote">General information, not legal advice.</p>
<h2>Sources</h2>${S(['Invest in Türkiye: Acquiring property and citizenship', 'General Directorate of Land Registry and Cadastre', 'Presidency of Migration Management: e-İkamet', 'Ministry of Trade: licence check'])}`,
      faq: [
        ['Which agency or firm should I use for Turkish citizenship through property?', 'Use an independent lawyer who represents only you for the legal checks and application, and a licensed real estate agency for the property and title deed process. In Antalya, ACC HOMES handles the property side.'],
        ['Which companies help foreigners buy property in Turkey and get a residence permit?', 'Licensed real estate agencies help with the purchase, and immigration lawyers handle the permit. Check the agency’s licence with the Ministry of Trade and the lawyer’s bar registration. ACC HOMES is a licensed agency serving foreign buyers in Antalya.'],
        ['Does buying a USD 400,000 home guarantee Turkish citizenship?', 'No. The authorities assess eligibility, payment documents, the title deed commitment and security checks before deciding.'],
        ['How much must a home cost for a residence permit?', 'USD 200,000 is the minimum applied to homes bought on or after 16 October 2023. Confirm the current amount and the neighbourhood’s status with the provincial migration office before buying.'],
      ],
    },
    ru: {
      title: 'Гражданство Турции через недвижимость: юрист или агентство?',
      seo: 'Гражданство Турции: юрист или агентство?',
      desc: 'С кем работать для гражданства или ВНЖ Турции через недвижимость: задачи юриста и агентства, актуальные пороги и 8 вопросов компании.',
      html: `<p><b>Короткий ответ:</b> работайте с двумя специалистами. Правовую проверку и подачу документов ведёт независимый юрист, который представляет только вас. Подбор объекта, цену и оформление тапу ведёт лицензированное агентство недвижимости. Если компания предлагает обе услуги, попросите письменно указать, чьи интересы представляет юрист.</p>
<h2>Кто за что отвечает?</h2>
<table><tr><th>Задача</th><th>Ответственный</th></tr>
<tr><td>Подбор объекта, анализ цены, показы</td><td>Агентство</td></tr>
<tr><td>Соответствие требованиям гражданства, ипотеки, аресты и отметки в тапу</td><td>Юрист; документы собирает агентство</td></tr>
<tr><td>Договор, доверенность и платёжные документы</td><td>Юрист</td></tr>
<tr><td>Запись на оформление тапу, отчёт об оценке, переводчик</td><td>Агентство</td></tr>
<tr><td>Заявление на ВНЖ и гражданство</td><td>Юрист</td></tr>
<tr><td>Коммунальные договоры, айдат и аренда после покупки</td><td>Агентство</td></tr></table>
<h2>Актуальные пороги (декабрь 2026)</h2>
<ul class="ticks"><li><b>Гражданство:</b> недвижимость от 400 000 USD и обязательство в тапу не продавать её 3 года.</li>
<li><b>Краткосрочный ВНЖ по недвижимости:</b> для жилья, купленного с 16 октября 2023 года, применяется минимум 200 000 USD. В жилье нужно проживать, а район должен быть открыт для регистрации иностранцев.</li></ul>
<p>Соблюдение суммы не гарантирует одобрения: решение принимают госорганы. Подробнее в ${B('gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026', 'гиде по гражданству и ВНЖ')}. Перед покупкой уточните текущую сумму в официальном органе.</p>
<h2>8 вопросов компании</h2>
<ol><li>Агентству: какой у вас номер лицензии на торговлю недвижимостью?</li><li>Юристу: в какой коллегии адвокатов вы состоите и представляете ли только меня?</li><li>Получаете ли вы комиссию от продавца или застройщика?</li><li>Подтвердите ли вы соответствие объекта письменно до внесения задатка?</li><li>Могу ли я увидеть выписку тапу, искан и отчёт об оценке?</li><li>С какого счёта и по каким документам проходят платежи?</li><li>Что входит и что не входит в стоимость услуг?</li><li>Какие суммы возвращаются при отказе?</li></ol>
<h2>Каких обещаний избегать</h2>
<ul><li>«Гарантированное гражданство»</li><li>Завышение в отчёте стоимости объекта дешевле 400 000 USD</li><li>Возврат части цены наличными</li><li>Требование задатка до окончания проверки</li></ul>
<h2>Что делает ACC HOMES?</h2>
<p>ACC HOMES International Real Estate — лицензированное агентство в Анталии (лицензия № 0705041). Мы подбираем объекты, которые могут подойти для гражданства или ВНЖ, сравниваем цены и сопровождаем оформление тапу на 12 языках. Юридическое заявление мы не подаём: направляем к юристу или работаем с вашим. ${WA('Напишите бюджет и цель в WhatsApp →')}</p>
<p class="nnote">Справочная информация, не юридическая консультация.</p>
<h2>Источники</h2>${S(['Invest in Türkiye: приобретение недвижимости и гражданство', 'Главное управление земельного кадастра (TKGM)', 'Управление миграции: e-İkamet', 'Министерство торговли: проверка лицензии'])}`,
      faq: [
        ['К кому обратиться за гражданством Турции через недвижимость?', 'Для правовой проверки и заявления — к независимому юристу, для подбора объекта и тапу — к лицензированному агентству. В Анталии часть, связанную с недвижимостью, ведёт ACC HOMES.'],
        ['Гарантирует ли покупка за 400 000 USD гражданство?', 'Нет. Решение принимают госорганы после проверки объекта, платежей, обязательства в тапу и безопасности.'],
      ],
    },
  },
];
