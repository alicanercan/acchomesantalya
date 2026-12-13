// alicanercan.com — Ali Caner Can imzalı rehber yazıları (TR/EN/RU), 13.12.2026
// Hedef aramalar: "antalya escrow" (alicanercan ve accvillas'ta gösterim alıyor), yabancıların uzaktan/vekaletle mülk alması.
// Kurallar: uydurma rakam yok, ücret rakamı yok, getiri/garanti yok; mevzuat bilgisi ana sitedeki kaynaklı yazıyla uyumlu.
const MAIN = 'https://acchomesantalya.com';
const SAFE = { tr: `${MAIN}/blog/tapuda-guvenli-odeme-sistemi-2026/`, en: `${MAIN}/en/blog/tapuda-guvenli-odeme-sistemi-2026/`, ru: `${MAIN}/ru/blog/tapuda-guvenli-odeme-sistemi-2026/` };
const COST = { tr: `${MAIN}/araclar/tapu-harci-ve-alim-maliyeti/`, en: `${MAIN}/en/tools/title-deed-fee-and-buying-costs/`, ru: `${MAIN}/ru/kalkulyatory/poshlina-tapu-i-rashody/` };
const ONLINE = { tr: `${MAIN}/online-gosterim-ve-tanisma-turu/`, en: `${MAIN}/en/online-viewing-and-inspection-trip/`, ru: `${MAIN}/ru/onlayn-prosmotr/` };
const CIT = { tr: `${MAIN}/blog/gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026/`, en: `${MAIN}/en/blog/gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026/`, ru: `${MAIN}/ru/blog/gayrimenkul-ile-turk-vatandasligi-ve-ikamet-2026/` };
const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

export const ARTSEG = {
  escrow: { tr: 'antalya-guvenli-odeme-escrow', en: 'antalya-property-escrow-safe-payment', ru: 'eskrou-bezopasnaya-oplata-nedvizhimosti-antaliya' },
  remote: { tr: 'yabanci-alici-vekaletle-uzaktan-ev-alma', en: 'buy-property-in-antalya-remotely-power-of-attorney', ru: 'pokupka-nedvizhimosti-v-antalii-distancionno' },
};

export const ARTS = {
  escrow: {
    tr: {
      title: 'Antalya’da Ev Alırken Güvenli Ödeme (Escrow): Para Tapuda Nasıl Korunur',
      desc: 'Antalya’da ev alırken paranızı korumanın yolu: Tapuda Güvenli Ödeme Sistemi, kapora ve ön sözleşme, yabancı alıcılar için ödeme adımları. Broker Ali Caner Can anlatıyor.',
      e: 'Alıcı rehberi · Güvenli ödeme', h1: 'Antalya’da ev alırken güvenli ödeme: escrow mantığı tapuda',
      lead: 'Ev alırken en büyük kaygı, paranın tapu devri gerçekleşmeden el değiştirmesi. Türkiye’de artık bu riski azaltan resmi bir sistem var. Müşterilerime anlattığım şekliyle adım adım özetliyorum.',
      secs: [
        ['Escrow nedir, Türkiye’de karşılığı ne?', '<p>Escrow, alıcının ödediği paranın işlem tamamlanana kadar tarafsız bir hesapta bekletilmesi demek. Türkiye’de taşınmaz satışlarında bunun resmi karşılığı Ticaret Bakanlığı, Tapu ve Kadastro Genel Müdürlüğü ve TOBB’un birlikte hazırladığı <b>Tapuda Güvenli Ödeme Sistemi</b>. Sistem 1 Aralık 2026’dan itibaren kullanılabiliyor; Bakanlığın 30 Kasım duyurusuna göre ilk aşamada kullanım isteğe bağlı.</p>'],
        ['Nasıl işliyor?', '<ol><li>Satıcı Web Tapu’da satış başvurusu yaparken havuz hesabını işletecek bankayı ve kendi IBAN’ını girer.</li><li>Alıcıya ve satıcıya bir referans numarası SMS ile gelir.</li><li>Alıcı kendi bankasının internet ya da mobil bankacılığından bu numarayla ödemeyi yapar; para havuz hesabında bloke kalır.</li><li>Tapu müdürlüğü paranın güvencede olduğunu görmeden devri tamamlamaz.</li><li>Devir tamamlanınca para satıcının hesabına geçer; satış gerçekleşmezse alıcıya iade edilir.</li></ol><p>Ayrıntılar ve bankalar için ' + a(SAFE.tr, 'Tapuda Güvenli Ödeme Sistemi yazımıza') + ' bakabilirsiniz.</p>'],
        ['Kapora ve ön sözleşme', '<p>Tapu gününe kadar geçen sürede genellikle bir kapora verilir. Kaporayı mutlaka yazılı bir ön sözleşmeyle, tarafların kimlikleri, taşınmazın tapu bilgileri, toplam bedel, tapu tarihi ve vazgeçme halinde ne olacağı açıkça yazılarak veriyoruz. Kapora tutarını makul tutmak ve ödemeyi satıcının kendi hesabına banka üzerinden yapmak, elden ödemeye göre çok daha güvenli.</p>'],
        ['Yabancı alıcılar için', '<ul><li>Ödemeyi Türkiye’deki bir banka hesabından yapmak, döviz bozdurma belgesinin vatandaşlık başvurusunda gerekli olabileceğini akılda tutmak</li><li>Tapuda yeminli tercüman bulundurmak</li><li>Yabancıya satışta lisanslı ekspertiz raporunun zorunlu olduğunu bilmek</li><li>Vatandaşlık düşünülüyorsa şartları ödeme öncesinde ' + a(CIT.tr, 'güncel kurallarla') + ' doğrulamak</li></ul>'],
        ['Benim önerim', '<p>Ödemenin tamamını tapu devriyle eş zamanlı ve kayıtlı yapmak. Elden nakit ödemeden ve tapu öncesinde satıcıya büyük tutar göndermekten kaçınmak. Alım masraflarını önceden hesaplamak için ' + a(COST.tr, 'tapu harcı ve alım maliyeti hesaplayıcısını') + ' kullanabilirsiniz.</p>'],
      ],
      faqT: 'Sık sorulan sorular',
      faq: [
        ['Tapuda Güvenli Ödeme Sistemi zorunlu mu?', 'Bakanlığın 30 Kasım 2026 duyurusuna göre ilk aşamada isteğe bağlı; zorunlu kullanım için yeni bir tarih açıklanırsa ana sitedeki yazımızda güncelliyoruz.'],
        ['Satış iptal olursa param ne olur?', 'Devirden önce satış iptal edilirse havuz hesabındaki tutar alıcıya iade edilir.'],
        ['Kaporayı nasıl vermeliyim?', 'Yazılı ön sözleşmeyle ve banka üzerinden, satıcının kendi hesabına. Elden nakit kapora vermemenizi öneririm.'],
      ],
    },
    en: {
      title: 'Escrow When Buying Property in Antalya: How Your Money Is Protected',
      desc: 'Protecting your money when buying in Antalya: Türkiye’s safe payment system at the land registry, deposits and preliminary agreements, payment steps for foreign buyers.',
      e: 'Buyer’s guide · Escrow', h1: 'Escrow when buying property in Antalya',
      lead: 'Buyers’ biggest worry is money changing hands before the title deed is transferred. Türkiye now has an official system that reduces this risk. Here is how I explain it to my clients.',
      secs: [
        ['What escrow means in Türkiye', '<p>Escrow means the buyer’s money is held in a neutral account until the deal completes. For property in Türkiye the official equivalent is the <b>Safe Payment System at the land registry</b>, built by the Ministry of Trade, the Land Registry (TKGM) and TOBB. It has been available since 1 December 2026; according to the Ministry’s 30 November announcement, its use is optional in the first phase.</p>'],
        ['How it works', '<ol><li>The seller applies for the sale on Web Tapu, choosing the bank that runs the pool account and entering their IBAN.</li><li>Buyer and seller receive a reference number by SMS.</li><li>The buyer pays with that number through their bank’s online or mobile banking; the money is blocked in the pool account.</li><li>The land registry does not complete the transfer until it sees the money secured.</li><li>After the transfer the money goes to the seller; if the sale is cancelled it is returned to the buyer.</li></ol><p>See ' + a(SAFE.en, 'our article on the safe payment system') + ' for details and banks.</p>'],
        ['Deposits and preliminary agreements', '<p>A deposit is usually paid before title deed day. Pay it only with a written preliminary agreement stating both parties, the title details, total price, completion date and what happens if either side withdraws, and pay by bank transfer to the seller’s own account rather than in cash.</p>'],
        ['For foreign buyers', '<ul><li>Pay from a Turkish bank account; currency exchange receipts may be needed for a citizenship application</li><li>A sworn translator attends the title deed appointment</li><li>A licensed valuation report is required for sales to foreigners</li><li>If you plan to apply for citizenship, confirm the ' + a(CIT.en, 'current rules') + ' before paying</li></ul>'],
        ['My advice', '<p>Pay the full price at the same time as the transfer and on record. Avoid cash and large transfers to the seller before title deed day. Estimate your costs in advance with the ' + a(COST.en, 'title deed fee and buying costs calculator') + '.</p>'],
      ],
      faqT: 'Frequently asked questions',
      faq: [
        ['Is the safe payment system mandatory?', 'According to the Ministry’s 30 November 2026 announcement, it is optional in the first phase.'],
        ['What happens to my money if the sale is cancelled?', 'If the sale is cancelled before the transfer, the amount in the pool account is returned to the buyer.'],
        ['How should I pay a deposit?', 'With a written preliminary agreement and by bank transfer to the seller’s own account, never in cash.'],
      ],
    },
    ru: {
      title: 'Эскроу при покупке недвижимости в Анталии: как защитить деньги',
      desc: 'Как защитить деньги при покупке в Анталии: система безопасной оплаты в Кадастре, задаток и предварительный договор, порядок оплаты для иностранцев.',
      e: 'Гид покупателя · Эскроу', h1: 'Эскроу при покупке недвижимости в Анталии',
      lead: 'Главный страх покупателя — передать деньги до переоформления тапу. Теперь в Турции есть официальная система, которая снижает этот риск. Объясняю так же, как своим клиентам.',
      secs: [
        ['Что такое эскроу в Турции', '<p>Эскроу — это хранение денег покупателя на нейтральном счёте до завершения сделки. В Турции официальный аналог для недвижимости — <b>система безопасной оплаты в Кадастре</b> (Министерство торговли, TKGM и TOBB). Она доступна с 1 декабря 2026 года; по сообщению министерства от 30 ноября, на первом этапе её использование добровольное.</p>'],
        ['Как это работает', '<ol><li>Продавец подаёт заявку на продажу в Web Tapu, выбирает банк и указывает свой IBAN.</li><li>Стороны получают код по SMS.</li><li>Покупатель оплачивает по коду через интернет- или мобильный банк; деньги блокируются на счёте.</li><li>Кадастр не завершает переоформление, пока не увидит, что деньги заблокированы.</li><li>После переоформления деньги уходят продавцу; при отмене — возвращаются покупателю.</li></ol><p>Подробнее — в ' + a(SAFE.ru, 'нашей статье о системе') + '.</p>'],
        ['Задаток и предварительный договор', '<p>Задаток вносите только по письменному договору (стороны, данные тапу, цена, дата сделки, последствия отказа) и банковским переводом на счёт продавца, а не наличными.</p>'],
        ['Иностранным покупателям', '<ul><li>Оплата с турецкого банковского счёта; справки об обмене валюты могут понадобиться для гражданства</li><li>На сделке присутствует присяжный переводчик</li><li>Для продажи иностранцу обязателен отчёт лицензированного оценщика</li><li>Перед оплатой проверьте ' + a(CIT.ru, 'актуальные условия гражданства') + '</li></ul>'],
      ],
      faqT: 'Частые вопросы',
      faq: [
        ['Обязательна ли система безопасной оплаты?', 'По сообщению министерства от 30 ноября 2026 года — на первом этапе добровольная.'],
        ['Что будет с деньгами при отмене сделки?', 'Если сделка отменена до переоформления, деньги возвращаются покупателю.'],
      ],
    },
  },
  remote: {
    tr: {
      title: 'Yabancı Alıcı Antalya’da Uzaktan Ev Alabilir mi? Vekaletle Alım Rehberi',
      desc: 'Türkiye’ye gelmeden Antalya’da ev almak: online gösterim, vekaletname, vergi numarası, ekspertiz, tapu ve güvenli ödeme. Yabancı alıcılar için adım adım süreç.',
      e: 'Yabancı alıcı · Uzaktan alım', h1: 'Yabancı alıcılar için Antalya’da uzaktan, vekaletle ev alma',
      lead: 'Yabancı müşterilerimin bir kısmı evini Antalya’ya hiç gelmeden ya da tek bir kısa ziyaretle alıyor. Doğru kurulduğunda süreç şeffaf ve güvenli; yanlış kurulduğunda risklidir. Adımları ve dikkat edilecekleri özetliyorum.',
      secs: [
        ['1. Online gösterim ve seçim', '<p>Evleri canlı görüntülü görüşmeyle, sizin sorularınıza göre gezdiriyoruz; çevreyi, manzarayı ve binanın ortak alanlarını da gösteriyoruz. Seçtiğiniz ev için tapu kaydı, imar durumu ve borç sorgusunu işlemden önce yapıyoruz. ' + a(ONLINE.tr, 'Online gösterim ve tanışma turu') + ' sayfamızda süreci anlattık.</p>'],
        ['2. Vergi numarası ve banka hesabı', '<p>Yabancı alıcının Türkiye’de vergi numarası alması gerekir; pasaportla vergi dairesinden ya da vekil aracılığıyla alınabilir. Ödemeleri kayıtlı yapmak için Türkiye’de bir banka hesabı açmak süreci kolaylaştırır.</p>'],
        ['3. Vekaletname', '<p>Tapuda sizi temsil edecek kişi için gayrimenkul alımına özel bir vekaletname gerekir. Vekaletname Türk konsolosluğunda ya da bulunduğunuz ülkede noterde düzenlenebilir; yurt dışında düzenlenen vekaletnamenin apostil şerhi ve Türkçe yeminli tercümesi gerekir. Vekaletnamenin kapsamını (hangi taşınmaz, hangi işlemler) dar ve net tutmanızı öneririm.</p>'],
        ['4. Ekspertiz ve masraflar', '<p>Yabancıya satışta lisanslı değerleme raporu zorunludur. Tapu harcı, döner sermaye ve diğer masrafları önceden ' + a(COST.tr, 'hesaplayıcıyla') + ' görebilirsiniz.</p>'],
        ['5. Tapu günü ve ödeme', '<p>Tapu randevusunda vekiliniz imzayı atar; ödemeyi ' + a(SAFE.tr, 'Tapuda Güvenli Ödeme Sistemi') + ' ile devirle eş zamanlı yapmanızı öneririm. Devirden sonra elektrik, su, doğalgaz abonelikleri ve DASK işlemlerini tamamlıyoruz; anahtar teslimini görüntülü gösteriyoruz.</p>'],
      ],
      faqT: 'Sık sorulan sorular',
      faq: [
        ['Türkiye’ye gelmeden ev almak güvenli mi?', 'Vekaletname dar kapsamlı olduğunda, ödeme tapuyla eş zamanlı ve kayıtlı yapıldığında ve tapu kaydı önceden kontrol edildiğinde riskler büyük ölçüde azalır.'],
        ['Vekaletnameyi nerede çıkarabilirim?', 'Türk konsolosluğunda ya da bulunduğunuz ülkede noterde; yurt dışı noter vekaletnamelerinde apostil ve yeminli Türkçe tercüme gerekir.'],
        ['Vatandaşlık için uzaktan alım olur mu?', 'Alım vekaletle yapılabilir; vatandaşlık başvurusu için ayrıca şartların ve belgelerin karşılanması gerekir. Güncel şartları işlemden önce birlikte doğruluyoruz.'],
      ],
    },
    en: {
      title: 'Buying Property in Antalya Remotely with a Power of Attorney',
      desc: 'Buy a home in Antalya without travelling: online viewings, power of attorney, tax number, valuation report, title deed and safe payment. A step-by-step guide for foreign buyers.',
      e: 'Foreign buyers · Remote purchase', h1: 'Buying property in Antalya remotely, with a power of attorney',
      lead: 'Some of my foreign clients buy their Antalya home without coming at all, or with one short visit. Set up correctly the process is transparent and safe; set up badly it is risky. Here are the steps and what to watch.',
      secs: [
        ['1. Online viewings and choosing', '<p>We show homes on live video, following your questions, including the street, the view and the shared areas. Before anything is signed we check the title record, zoning and debts. See our ' + a(ONLINE.en, 'online viewing and inspection trip') + ' page.</p>'],
        ['2. Tax number and bank account', '<p>A foreign buyer needs a Turkish tax number, obtained with a passport at the tax office or through a representative. A Turkish bank account makes recorded payments easier.</p>'],
        ['3. Power of attorney', '<p>The person who represents you at the land registry needs a power of attorney specific to buying property. It can be issued at a Turkish consulate or by a notary in your country; one issued abroad needs an apostille and a sworn Turkish translation. Keep its scope narrow and clear: which property, which acts.</p>'],
        ['4. Valuation and costs', '<p>A licensed valuation report is mandatory for sales to foreigners. Estimate title deed fees and other costs with the ' + a(COST.en, 'buying costs calculator') + '.</p>'],
        ['5. Title deed day and payment', '<p>Your representative signs at the appointment; I recommend paying through the ' + a(SAFE.en, 'safe payment system') + ' at the same time as the transfer. Afterwards we set up electricity, water, gas and earthquake insurance (DASK), and show you the handover on video.</p>'],
      ],
      faqT: 'Frequently asked questions',
      faq: [
        ['Is it safe to buy without coming to Türkiye?', 'Risk falls sharply when the power of attorney is narrow, payment is made on record at the same time as the transfer, and the title is checked in advance.'],
        ['Where can I get a power of attorney?', 'At a Turkish consulate or from a notary in your country; a foreign notarial power of attorney needs an apostille and a sworn Turkish translation.'],
        ['Can a remote purchase qualify for citizenship?', 'The purchase can be made by power of attorney; the citizenship application has its own conditions and documents, which we confirm with you before any deal.'],
      ],
    },
    ru: {
      title: 'Покупка недвижимости в Анталии дистанционно, по доверенности',
      desc: 'Как купить жильё в Анталии, не приезжая: онлайн-показы, доверенность, налоговый номер, оценка, тапу и безопасная оплата. Пошаговый гид для иностранцев.',
      e: 'Иностранным покупателям · Дистанционно', h1: 'Покупка недвижимости в Анталии дистанционно, по доверенности',
      lead: 'Часть моих иностранных клиентов покупает жильё в Анталии, не приезжая или с одним коротким визитом. При правильной организации процесс прозрачен и безопасен. Вот шаги и на что обратить внимание.',
      secs: [
        ['1. Онлайн-показы и выбор', '<p>Показываем объекты по видеосвязи, отвечая на ваши вопросы, включая улицу, вид и общие зоны. До подписания проверяем тапу, статус участка и долги. Подробнее — на странице ' + a(ONLINE.ru, 'онлайн-просмотра') + '.</p>'],
        ['2. Налоговый номер и счёт', '<p>Иностранцу нужен турецкий налоговый номер (по паспорту в налоговой или через представителя). Счёт в турецком банке упрощает оплату.</p>'],
        ['3. Доверенность', '<p>Для представителя в Кадастре нужна доверенность на покупку недвижимости. Её можно оформить в консульстве Турции или у нотариуса в вашей стране; иностранной доверенности нужны апостиль и присяжный перевод на турецкий. Формулируйте её узко: какой объект и какие действия.</p>'],
        ['4. Оценка и расходы', '<p>Для продажи иностранцу обязателен отчёт лицензированного оценщика. Пошлины и расходы можно рассчитать в ' + a(COST.ru, 'калькуляторе') + '.</p>'],
        ['5. День сделки и оплата', '<p>Представитель подписывает в Кадастре; оплату рекомендую через ' + a(SAFE.ru, 'систему безопасной оплаты') + ' одновременно с переоформлением. Затем подключаем коммуникации и страховку DASK и показываем передачу ключей по видео.</p>'],
      ],
      faqT: 'Частые вопросы',
      faq: [
        ['Безопасно ли покупать, не приезжая?', 'Риск сильно снижается, если доверенность узкая, оплата проходит одновременно с переоформлением и тапу проверено заранее.'],
        ['Где оформить доверенность?', 'В консульстве Турции или у нотариуса в вашей стране; нужны апостиль и присяжный перевод.'],
      ],
    },
  },
};
