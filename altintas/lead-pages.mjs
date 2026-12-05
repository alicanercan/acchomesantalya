import { KIRA } from '../kiralama.mjs';
// Altıntaş: niyet (lead) odaklı açılış sayfaları — 02.12.2026
// emlakçı / emlak ofisi / real estate agent / риелтор · ev almak · evimi kiraya vermek · topraktan ve taksitli daire
// Kurallar: ekip adı yok, getiri/fiyat artışı vaadi yok, ödeme planı rakamı yok (projeye göre yazılı), uydurma rakam yok.
const MAIN = 'https://acchomesantalya.com';
export const EXT = {
  lic: { tr: `${MAIN}/lisanslar-ve-belgeler/`, en: `${MAIN}/en/licences-and-credentials/`, ru: `${MAIN}/ru/litsenzii/` },
  kira: { tr: `${MAIN}/blog/kira-artis-orani/`, en: `${MAIN}/en/blog/kira-artis-orani/`, ru: `${MAIN}/ru/blog/kira-artis-orani/` },
  offplanBlog: { tr: `${MAIN}/blog/topraktan-ve-lansman-fiyatiyla-daire-almak/`, en: `${MAIN}/en/blog/topraktan-ve-lansman-fiyatiyla-daire-almak/`, ru: `${MAIN}/ru/blog/topraktan-ve-lansman-fiyatiyla-daire-almak/` },
  check: { tr: `${MAIN}/blog/antalya-ev-alirken-dikkat-edilmesi-gerekenler/`, en: `${MAIN}/en/blog/antalya-ev-alirken-dikkat-edilmesi-gerekenler/`, ru: `${MAIN}/ru/blog/antalya-ev-alirken-dikkat-edilmesi-gerekenler/` },
  safePay: { tr: `${MAIN}/blog/tapuda-guvenli-odeme-sistemi-2026/`, en: `${MAIN}/en/blog/tapuda-guvenli-odeme-sistemi-2026/`, ru: `${MAIN}/ru/blog/tapuda-guvenli-odeme-sistemi-2026/` },
};

export const LSEG = {
  agent: { tr: 'altintas-emlakci', en: 'real-estate-agent-altintas', ru: 'rieltor-altyntash' },
  buy: { tr: 'altintasta-ev-almak', en: 'buying-a-home-in-altintas', ru: 'kupit-kvartiru-v-altyntashe' },
  landlord: { tr: 'altintasta-evimi-kiraya-vermek', en: 'letting-your-home-in-altintas', ru: 'sdat-kvartiru-v-altyntashe' },
  offplan: { tr: 'altintas-topraktan-ve-taksitli-daire', en: 'off-plan-apartments-altintas', ru: 'novostrojki-i-rassrochka-altyntash' },
};

// Ek liste sayfaları (seo-pages LAND'e eklenir)
const hasPool = (l) => /havuz/i.test(JSON.stringify(l.row || {})) || /havuz/i.test(JSON.stringify(l.etiketler || []));
const gated = (l) => ['Evet', 'evet', true].includes(l.row?.site) || /güvenlik|site içerisinde|site içinde/i.test(JSON.stringify(l.row || {}));
const flat = (l) => l.emlakTipi === 'konut' && !/villa|müstakil/i.test(l.altTip || '');
export const LAND2 = [
  { k: 'l_havuz_s', f: (l) => l.tip === 'Satılık' && flat(l) && (hasPool(l) || gated(l)),
    seg: { tr: 'havuzlu-site-satilik-daire', en: 'apartments-for-sale-in-complexes-with-pool', ru: 'kvartiry-v-komplekse-s-basseynom' },
    h: { tr: 'Altıntaş havuzlu sitede satılık daire', en: 'Apartments for sale in Altıntaş complexes with a pool', ru: 'Квартиры в комплексах с бассейном в Алтынташе' },
    p: { tr: 'Altıntaş’taki yeni konutların büyük bölümü havuzlu, otoparklı ve güvenlikli sitelerde. Aşağıda yalnızca site içindeki satılık daireleri listeledik. Aidat, havuz ve ortak alan kullanımı, otopark ve güvenlik düzenini her ilan için ayrıca yazılı olarak iletiyoruz.', en: 'Most new homes in Altıntaş are in gated complexes with a pool, parking and security. Below are only the apartments for sale inside such complexes. We confirm the service charge, pool and shared areas, parking and security arrangements in writing for each listing.', ru: 'Большая часть нового жилья в Алтынташе — в закрытых комплексах с бассейном, парковкой и охраной. Ниже только квартиры на продажу внутри таких комплексов. Для каждого объекта письменно уточняем взнос за обслуживание (аидат), бассейн, парковку и охрану.' } },
  { k: 'l_havuz_k', f: (l) => l.tip === 'Kiralık' && flat(l) && (hasPool(l) || gated(l)),
    seg: { tr: 'havuzlu-guvenlikli-site-kiralik-daire', en: 'rentals-in-gated-complexes-with-pool', ru: 'arenda-v-zakrytom-komplekse-s-basseynom' },
    h: { tr: 'Altıntaş havuzlu ve güvenlikli sitede kiralık daire', en: 'Rentals in gated complexes with a pool in Altıntaş', ru: 'Аренда в закрытых комплексах с бассейном в Алтынташе' },
    p: { tr: 'Site içinde, havuzlu ve güvenlikli kiralık daireler. Altıntaş’ta bu tip daireler çok hızlı kiralanıyor; eşyalı ya da eşyasız, aradığınız oda sayısını WhatsApp’tan yazın, yeni gelen ilanları ilk size iletelim. Sözleşme, depozito ve teslim tutanağını biz hazırlıyoruz.', en: 'Rentals inside gated complexes with a pool and security. These let very quickly in Altıntaş; message us on WhatsApp with the size you need, furnished or unfurnished, and we will send you new listings first. We prepare the lease, deposit terms and handover report.', ru: 'Аренда в закрытых комплексах с бассейном и охраной. В Алтынташе такие квартиры сдаются очень быстро; напишите в WhatsApp, какая квартира нужна (с мебелью или без), и мы первыми пришлём новые предложения. Договор, депозит и акт передачи готовим мы.' } },
];

export const LP = {
  agent: {
    tr: { title: 'Altıntaş Emlakçı ve Emlak Ofisi | Kardeş Kentler Cd. · ACC HOMES', desc: 'Altıntaş’ta güvenilir emlakçı: ACC HOMES Altıntaş ofisi Kardeş Kentler Caddesi’nde. Satılık, kiralık, arsa, dükkân, proje; ücretsiz ekspertiz ve yazılı süreç.',
      kw: 'Altıntaş emlakçı, Altıntaş emlak ofisi, Altıntaş güvenilir emlakçı, Aksu Altıntaş emlakçı, Kardeş Kentler Caddesi emlak, Altıntaş gayrimenkul danışmanı, Altıntaş emlak, Aksu emlakçı',
      e: 'ACC HOMES Altıntaş · emlak ofisi', h1: 'Altıntaş’ta emlakçı: Kardeş Kentler Caddesi’ndeki ofisimiz',
      lead: 'Altıntaş’ta ev almak, satmak, kiralamak ya da arsa ve dükkân işleri için bölgedeki ofisimize uğrayın ya da yazın. Sahada her gün buradayız; ilanları yerinde görüyor, tapu ve imar durumunu işlem öncesinde kontrol ediyoruz.',
      svcT: 'Altıntaş’ta neler yapıyoruz', svc: [['Satılık daire ve villa', 'sale'], ['Havuzlu sitede satılık', 'l_havuz_s'], ['Kiralık daire', 'rent'], ['Havuzlu, güvenlikli sitede kiralık', 'l_havuz_k'], ['Arsa, tarla ve kat karşılığı', 'l_arsa'], ['Dükkân, ofis ve işyeri', 'l_ticari'], ['Topraktan ve taksitli daire', 'offplan'], ['Evimi satmak istiyorum', 'sell'], ['Evimi kiraya vermek istiyorum', 'landlord']],
      trustT: 'Güvenilir emlakçı nasıl anlaşılır', trust: [
        ['Yetki belgesi', 'Türkiye’de emlak işi Taşınmaz Ticareti Yetki Belgesi ile yapılır. ACC HOMES’un belge numaraları Ticaret Bakanlığı EİDS sisteminden doğrulanabilir.', 'lic'],
        ['Bölgede gerçek bir ofis', 'ACC HOMES Altıntaş: Kardeş Kentler Cd. No:51, Aksu. Görüşmelerimizi burada yapıyoruz.'],
        ['İlandaki ev gerçekten var mı', 'Sitemizdeki her ilanı yerinde gördük; fotoğraf ve bilgiler mal sahibinin yetkisiyle yayında.'],
        ['Tapu ve imar kontrolü', 'Altıntaş’ta parselasyon ve imar konuları önemli. İşlem öncesinde tapu kaydı, şerh, iskan ve parsel durumunu kontrol ediyoruz.'],
        ['Yazılı süreç', 'Hizmet bedeli ve sorumluluklar işe başlamadan yazılı sözleşmede yer alır. Ödemeyi tapuda güvenli ödeme sistemiyle yapmanızı öneriyoruz.', 'safePay'],
        ['Gerçek yorumlar', 'ACC HOMES Altıntaş’ın Google profilindeki yorumları aşağıda görebilirsiniz.'],
      ],
      faq: [
        ['Altıntaş’ta emlak ofisiniz nerede?', 'ACC HOMES Altıntaş ofisi Kardeş Kentler Cd. No:51, Aksu / Antalya adresinde. Gelmeden önce WhatsApp’tan yazarsanız sizi ofiste ya da sahada karşılarız.'],
        ['Altıntaş’ta emlakçı komisyonu ne kadar?', 'Hizmet bedeli mevzuat çerçevesinde belirlenir ve işe başlamadan yazılı sözleşmede yer alır. Sizin işiniz için net rakamı görüşmede söylüyoruz.'],
        ['Ev sahibinden kiralama komisyonu alıyor musunuz?', 'Hayır. Ev sahibinden kiralama komisyonu almıyoruz; ilan fotoğrafı ve ilan masraflarını da ACC HOMES karşılıyor.'],
        ['Yabancılar Altıntaş’ta ev alabilir mi?', 'Yabancı uyruklu alıcılar Türkiye’de konut alabilir; ancak Altıntaş’ın bazı bölümleri yabancılara satışa kapalı. Her parseli önceden kontrol ediyoruz.'],
        ['İngilizce ya da Rusça hizmet veriyor musunuz?', 'Evet. Sitemiz Türkçe, İngilizce ve Rusça; ACC HOMES ekibi 12 dilde hizmet veriyor.'],
      ] },
    en: { title: 'Real Estate Agent & Office in Altıntaş, Aksu, Antalya | ACC HOMES', desc: 'A trusted real estate office in Altıntaş: ACC HOMES Altıntaş on Kardeş Kentler Avenue. Property for sale and rent, land, shops, projects; free valuation, written process.',
      kw: 'real estate agent Altıntaş, real estate office Aksu Altıntaş, realtor Aksu Altıntaş, Altıntaş property for sale, Altintas real estate, Aksu Antalya real estate agent, estate agent near Antalya airport',
      e: 'ACC HOMES Altıntaş · real estate office', h1: 'Your real estate agent in Altıntaş, on Kardeş Kentler Avenue',
      lead: 'Buying, selling or renting in Altıntaş, or dealing with land and shops? Visit or message our local office. We are in the area every day; we see every listing in person and check the title deed and zoning before any deal.',
      svcT: 'What we do in Altıntaş', svc: [['Apartments and villas for sale', 'sale'], ['For sale in complexes with a pool', 'l_havuz_s'], ['Apartments for rent', 'rent'], ['Rentals in gated complexes with a pool', 'l_havuz_k'], ['Land and joint ventures', 'l_arsa'], ['Shops, offices and commercial', 'l_ticari'], ['Off-plan and payment-plan apartments', 'offplan'], ['Sell my home', 'sell'], ['Let my home', 'landlord']],
      trustT: 'How to recognise a trustworthy agent', trust: [
        ['Licence', 'Real estate brokerage in Türkiye requires a Real Estate Trading Authorisation Certificate. ACC HOMES’ certificate numbers can be verified on the Ministry of Trade’s EİDS system.', 'lic'],
        ['A real local office', 'ACC HOMES Altıntaş: Kardeş Kentler Cd. No:51, Aksu. This is where we meet.'],
        ['Does the listed home exist', 'We have seen every listing on this site in person; photos and details are published with the owner’s authorisation.'],
        ['Title deed and zoning checks', 'Parcelling and zoning matter in Altıntaş. Before any deal we check the title deed record, annotations, occupancy permit and parcel status.'],
        ['A written process', 'The service fee and responsibilities are set out in writing before we start. We recommend paying through the official safe payment system at the land registry.', 'safePay'],
        ['Real reviews', 'See the reviews on the ACC HOMES Altıntaş Google profile below.'],
      ],
      faq: [
        ['Where is your office in Altıntaş?', 'ACC HOMES Altıntaş is at Kardeş Kentler Cd. No:51, Aksu, Antalya. Message us on WhatsApp before you come and we will meet you at the office or on site.'],
        ['How much does a real estate agent charge in Altıntaş?', 'The fee is set within the regulations and written into the agreement before we start. We give you the exact figure for your case when we talk.'],
        ['Do you charge landlords a letting fee?', 'No. We do not charge landlords a letting commission, and ACC HOMES covers listing photos and listing costs.'],
        ['Can foreigners buy property in Altıntaş?', 'Foreign nationals can buy homes in Türkiye, but some parts of Altıntaş are closed to sales to foreigners. We check every parcel in advance.'],
        ['Do you speak English and Russian?', 'Yes. This site is in Turkish, English and Russian, and the ACC HOMES team serves clients in 12 languages.'],
      ] },
    ru: { title: 'Риелтор в Алтынташе (Аксу, Анталия): агентство ACC HOMES', desc: 'Надёжный риелтор в Алтынташе: офис ACC HOMES Altıntaş на проспекте Кардеш Кентлер. Продажа и аренда квартир, участки, магазины, новостройки; бесплатная оценка.',
      kw: 'риелтор Алтынташ, агентство недвижимости Алтынташ, недвижимость Аксу Анталия, купить квартиру Алтынташ, аренда Алтынташ, риелтор возле аэропорта Анталии',
      e: 'ACC HOMES Altıntaş · агентство', h1: 'Риелтор в Алтынташе: наш офис на проспекте Кардеш Кентлер',
      lead: 'Покупка, продажа, аренда, участки или коммерческая недвижимость в Алтынташе — приходите в наш местный офис или напишите. Мы здесь каждый день, смотрим каждый объект лично и проверяем тапу и градостроительный статус до сделки.',
      svcT: 'Чем мы занимаемся в Алтынташе', svc: [['Квартиры и виллы на продажу', 'sale'], ['В комплексах с бассейном', 'l_havuz_s'], ['Аренда квартир', 'rent'], ['Аренда в закрытых комплексах', 'l_havuz_k'], ['Участки и совместная застройка', 'l_arsa'], ['Магазины, офисы, коммерция', 'l_ticari'], ['Новостройки и рассрочка', 'offplan'], ['Продать квартиру', 'sell'], ['Сдать квартиру', 'landlord']],
      trustT: 'Как распознать надёжного риелтора', trust: [
        ['Лицензия', 'В Турции риелторская деятельность ведётся по разрешению Taşınmaz Ticareti Yetki Belgesi. Номера документов ACC HOMES можно проверить в системе EİDS Министерства торговли.', 'lic'],
        ['Реальный офис в районе', 'ACC HOMES Altıntaş: Kardeş Kentler Cd. No:51, Аксу. Встречаемся здесь.'],
        ['Существует ли объект', 'Каждый объект на сайте мы видели лично; фото и данные опубликованы с согласия владельца.'],
        ['Проверка тапу и статуса участка', 'В Алтынташе важны межевание и градостроительный статус. До сделки проверяем тапу, обременения, искан и статус участка.'],
        ['Всё письменно', 'Вознаграждение и обязанности фиксируются письменно до начала работы. Рекомендуем оплату через систему безопасной оплаты в тапу.', 'safePay'],
        ['Реальные отзывы', 'Отзывы из профиля ACC HOMES Altıntaş в Google — ниже.'],
      ],
      faq: [
        ['Где ваш офис в Алтынташе?', 'ACC HOMES Altıntaş: Kardeş Kentler Cd. No:51, Аксу, Анталия. Напишите в WhatsApp перед визитом — встретим в офисе или на объекте.'],
        ['Сколько берёт риелтор в Алтынташе?', 'Вознаграждение определяется в рамках закона и фиксируется в договоре до начала работы. Точную сумму назовём на встрече.'],
        ['Берёте ли вы комиссию с владельца за сдачу?', 'Нет. С владельцев комиссию за сдачу в аренду мы не берём, расходы на фото и объявления несёт ACC HOMES.'],
        ['Может ли иностранец купить квартиру в Алтынташе?', 'Иностранцы могут покупать жильё в Турции, но часть Алтынташа закрыта для продажи иностранцам. Каждый участок проверяем заранее.'],
        ['Вы говорите по-русски?', 'Сайт на турецком, английском и русском; команда ACC HOMES работает на 12 языках.'],
      ] },
  },
  buy: {
    tr: { title: 'Altıntaş’ta Ev Almak İstiyorum: Rehber ve Güncel İlanlar | ACC HOMES', desc: 'Altıntaş’ta ev almak isteyenler için adım adım rehber: bütçe, oda tipi, havuzlu site, tapu ve imar kontrolü, yabancıya satış kısıtı ve güncel satılık ilanlar.',
      kw: 'Altıntaş’ta ev almak istiyorum, Altıntaş’ta ev almak, Altıntaş daireler, Altıntaş satılık daireler, Altıntaş sitede satılık ev, Altıntaş havuzlu site satılık, Altıntaş satılık villa, Altıntaş müstakil villa',
      e: 'Alıcılar için', h1: 'Altıntaş’ta ev almak istiyorum: nereden başlamalı',
      lead: 'Altıntaş, havalimanına ve Lara’ya yakınlığı, havuzlu yeni siteleri ve geniş proje seçeneğiyle Antalya’da en çok aranan konut bölgelerinden biri. Doğru daireyi seçmek için aşağıdaki adımları izleyin; ihtiyacınızı yazarsanız uygun ilanları aynı gün gönderelim.',
      stepsT: 'Adım adım', steps: [
        ['Amacı netleştirin', 'Oturmak mı, kiraya vermek mi? Oturum için 2+1 ve 3+1, kiralama için 1+1 ve 2+1 daha çok tercih ediliyor.'],
        ['Bütçe ve ödeme şekli', 'Peşin, kredi ya da proje ödeme planı. Krediye uygunluğu tapu ve iskan durumu belirler; her ilan için ayrıca kontrol ediyoruz.'],
        ['Site ve konum', 'Havuz, otopark, güvenlik, aidat; ana yola, okula ve markete mesafe. Havalimanı rotasındaki gürültüyü de birlikte değerlendiriyoruz.'],
        ['Tapu, imar ve altyapı', 'Tapu kaydı, şerh, iskan, parsel durumu ve elektrik, su, doğalgaz bağlantıları. Altıntaş’ta bu kontrol özellikle önemli.'],
        ['Fiyat ve pazarlık', 'Satılan ve satıştaki emsallerle yazılı karşılaştırma.'],
        ['Tapu günü', 'Ekspertiz, harç ve tapu randevusu; ödemeyi tapuda güvenli ödeme sistemiyle yapmanızı öneriyoruz.'],
      ],
      linksT: 'Hangi tip ev arıyorsunuz', links: [['Satılık daireler', 'sale'], ['Havuzlu sitede satılık daire', 'l_havuz_s'], ['Satılık 1+1', 'l_s11'], ['Satılık 2+1', 'l_s21'], ['3+1 ve dubleks', 'l_s31'], ['Satılık villa ve müstakil ev', 'l_villa'], ['Topraktan ve taksitli daire', 'offplan'], ['Yabancılar için Altıntaş', 'l_yab']],
      faq: [
        ['Altıntaş’ta ev almak mantıklı mı?', 'Kararı amacınız belirler. Havalimanına, Lara’ya ve EXPO alanına yakınlık ile yeni site stoku bölgenin güçlü yanları; altyapı ve imar konuları ise dikkat isteyen yanları. Fiyat artışı vaat etmiyoruz, emsal verisini paylaşıyoruz.'],
        ['Altıntaş’ta hangi daire tipini almalıyım?', 'Kalıcı oturum için 2+1 ve 3+1, kiraya vermek için 1+1 ve 2+1 öne çıkıyor. Net alanı çok küçük 1+1’lerde alıcı ve kiracı daha seçici.'],
        ['Krediyle ev alabilir miyim?', 'Kredi kullanımı tapunun cinsine ve iskan durumuna bağlı. Beğendiğiniz ilan için bunu bankaya gitmeden önce kontrol ediyoruz.'],
        ['Ev almadan önce neleri kontrol etmeliyim?', 'Tapu kaydı ve şerhler, iskan, parsel ve imar durumu, aidat ve site yönetimi, altyapı bağlantıları. Rehberimizde ayrıntılı liste var.'],
      ] },
    en: { title: 'Buying a Home in Altıntaş, Antalya: Guide and Listings | ACC HOMES', desc: 'A step-by-step guide to buying a home in Altıntaş: budget, apartment type, complexes with a pool, title deed and zoning checks, foreign buyer rules and current listings.',
      kw: 'buy a home in Altıntaş, Altıntaş property for sale, Altintas apartments for sale, Altıntaş complex with pool for sale, Altıntaş villa for sale, Aksu Antalya property',
      e: 'For buyers', h1: 'Buying a home in Altıntaş: where to start',
      lead: 'Close to the airport and Lara, with new complexes with pools and a wide choice of projects, Altıntaş is one of Antalya’s most searched residential areas. Follow the steps below; tell us what you need and we will send matching listings the same day.',
      stepsT: 'Step by step', steps: [
        ['Set your goal', 'Living there or letting? 2+1 and 3+1 suit living; 1+1 and 2+1 suit letting.'],
        ['Budget and payment', 'Cash, mortgage or a developer payment plan. Mortgage eligibility depends on the title deed and occupancy permit; we check this for each listing.'],
        ['Complex and location', 'Pool, parking, security, service charge; distance to main roads, schools and shops. We also consider aircraft noise on the flight path.'],
        ['Title deed, zoning and utilities', 'Title record, annotations, occupancy permit, parcel status and power, water and gas connections. This check matters especially in Altıntaş.'],
        ['Price and negotiation', 'A written comparison with sold and active comparables.'],
        ['Title deed day', 'Valuation report, fees and the appointment; we recommend paying through the official safe payment system.'],
      ],
      linksT: 'What are you looking for', links: [['Apartments for sale', 'sale'], ['In complexes with a pool', 'l_havuz_s'], ['1+1 for sale', 'l_s11'], ['2+1 for sale', 'l_s21'], ['3+1 and duplexes', 'l_s31'], ['Villas and detached houses', 'l_villa'], ['Off-plan and payment plans', 'offplan'], ['Foreign buyers', 'l_yab']],
      faq: [
        ['Is it a good idea to buy in Altıntaş?', 'It depends on your goal. Proximity to the airport, Lara and the EXPO area and the new housing stock are strengths; infrastructure and zoning need attention. We do not promise price growth; we share comparable data.'],
        ['Which apartment type should I buy?', '2+1 and 3+1 for living, 1+1 and 2+1 for letting. Very small 1+1 units attract more selective buyers and tenants.'],
        ['Can I buy with a mortgage?', 'It depends on the type of title deed and the occupancy permit. We check this for the listing you like before you go to the bank.'],
        ['What should I check before buying?', 'Title record and annotations, occupancy permit, parcel and zoning status, service charge and management, utility connections. Our guide has a detailed list.'],
      ] },
    ru: { title: 'Купить квартиру в Алтынташе, Анталия: гид и объекты | ACC HOMES', desc: 'Пошаговый гид по покупке жилья в Алтынташе: бюджет, планировка, комплексы с бассейном, проверка тапу и участка, правила для иностранцев и актуальные объекты.',
      kw: 'купить квартиру в Алтынташе, Алтынташ квартиры на продажу, квартира в комплексе с бассейном Алтынташ, вилла Алтынташ, недвижимость Аксу Анталия',
      e: 'Покупателям', h1: 'Хочу купить квартиру в Алтынташе: с чего начать',
      lead: 'Близость к аэропорту и Ларе, новые комплексы с бассейнами и большой выбор проектов делают Алтынташ одним из самых востребованных районов Анталии. Следуйте шагам ниже; напишите, что ищете, и мы пришлём подходящие объекты в тот же день.',
      stepsT: 'Шаг за шагом', steps: [
        ['Определите цель', 'Жить или сдавать? Для жизни — 2+1 и 3+1, для аренды — 1+1 и 2+1.'],
        ['Бюджет и оплата', 'Наличные, ипотека или рассрочка от застройщика. Ипотека зависит от типа тапу и искана; проверяем для каждого объекта.'],
        ['Комплекс и расположение', 'Бассейн, парковка, охрана, аидат; расстояние до дорог, школ и магазинов. Учитываем и шум самолётов.'],
        ['Тапу, участок и коммуникации', 'Запись тапу, обременения, искан, статус участка, подключение света, воды и газа. В Алтынташе это особенно важно.'],
        ['Цена и торг', 'Письменное сравнение с проданными и продающимися аналогами.'],
        ['День оформления', 'Оценка, сборы и запись в тапу; рекомендуем систему безопасной оплаты.'],
      ],
      linksT: 'Что вы ищете', links: [['Квартиры на продажу', 'sale'], ['В комплексах с бассейном', 'l_havuz_s'], ['1+1', 'l_s11'], ['2+1', 'l_s21'], ['3+1 и дуплексы', 'l_s31'], ['Виллы и частные дома', 'l_villa'], ['Новостройки и рассрочка', 'offplan'], ['Иностранцам', 'l_yab']],
      faq: [
        ['Стоит ли покупать в Алтынташе?', 'Зависит от цели. Сильные стороны — близость к аэропорту, Ларе и EXPO и новое жильё; внимания требуют коммуникации и статус участков. Рост цен не обещаем, показываем данные по аналогам.'],
        ['Какую планировку выбрать?', 'Для жизни — 2+1 и 3+1, для аренды — 1+1 и 2+1. На очень маленькие 1+1 покупатели и арендаторы более требовательны.'],
        ['Можно ли купить в ипотеку?', 'Зависит от типа тапу и искана. Проверяем это для выбранного объекта до визита в банк.'],
        ['Что проверить перед покупкой?', 'Запись тапу и обременения, искан, статус участка, аидат и управление, подключение коммуникаций. Подробный список — в нашем гиде.'],
      ] },
  },
  landlord: {
    tr: { title: 'Altıntaş’ta Evimi Kiraya Vermek İstiyorum | Komisyonsuz · ACC HOMES', desc: 'Altıntaş’ta kiralık eviniz mi var? Ev sahibinden kiralama komisyonu almıyoruz: kira emsali, ilan, kiracı kontrolü, sözleşme ve teslim tutanağını biz hazırlıyoruz.',
      kw: 'Altıntaş’ta kiralık evim var, Altıntaş evimi kiraya vermek, Altıntaş kiralık daire ilanı ver, Altıntaş kiracı bulmak, Altıntaş kiralık emlakçı',
      e: 'Ev sahipleri için', h1: 'Altıntaş’ta evimi kiraya vermek istiyorum',
      lead: 'Altıntaş’ta kiralık daireler hızlı kiralanıyor; önemli olan doğru fiyat ve güvenilir kiracı. Ev sahibinden kiralama komisyonu almıyoruz; ilan fotoğrafı ve ilan masraflarını da biz karşılıyoruz.',
      stepsT: 'Nasıl kiralıyoruz', steps: [
        ['Kira emsali', 'Bölgedeki gerçek kira örnekleriyle doğru kira bedelini birlikte belirliyoruz.'],
        ['Fotoğraf ve ilan', 'Evi çekiyor, sitelerimizde ve portallarda yayınlıyoruz.'],
        ['Kiracı kontrolü', 'Kiracı adaylarıyla görüşüyor, gösterimleri biz yapıyoruz.'],
        ['Sözleşme ve teslim', 'Kira sözleşmesi, depozito ve teslim tutanağını hazırlıyoruz.'],
        ['Yıllık artış', 'Kira dönüşlerinde yasal artış oranını hatırlatıyoruz.'],
      ],
      faq: [
        ['Ev sahibinden komisyon alıyor musunuz?', 'Hayır. Ev sahibinden kiralama komisyonu almıyoruz; ilan fotoğrafı ve ilan masraflarını da ACC HOMES karşılıyor.'],
        ['Kira yönetimi hizmetiniz var mı?', 'Var. Kiralık mülk yönetimi ayrı ve isteğe bağlı bir hizmet; ihtiyacınıza göre teklif hazırlıyoruz.'],
        ['Kira artışı ne kadar olabilir?', 'Konut kiralarında yıllık artış yasal olarak TÜFE’nin 12 aylık ortalamasıyla sınırlı. Güncel oranı rehberimizde aylık güncelliyoruz.'],
        ['Eşyalı mı eşyasız mı vermeliyim?', 'Altıntaş’ta iki tip için de talep var. Eşyalı daire daha yüksek kira getirebilir ama bakım ve demirbaş listesi gerektirir; birlikte karar veriyoruz.'],
      ] },
    en: { title: 'Letting Your Home in Altıntaş, Antalya | No Landlord Fee · ACC HOMES', desc: 'Have a home to rent out in Altıntaş? We charge landlords no letting fee: rental comparables, listing, tenant screening, lease and handover report, all handled by us.',
      kw: 'let my apartment Altıntaş, rent out property Altıntaş, landlord Altıntaş Antalya, find a tenant Altıntaş, Altıntaş rental agent',
      e: 'For landlords', h1: 'Letting your home in Altıntaş',
      lead: 'Rentals let quickly in Altıntaş; what matters is the right rent and a reliable tenant. We charge landlords no letting commission, and we cover listing photos and listing costs.',
      stepsT: 'How we let', steps: [
        ['Rental comparables', 'We set the right rent together using real local rental examples.'],
        ['Photos and listing', 'We photograph the home and publish it on our sites and portals.'],
        ['Tenant screening', 'We meet prospective tenants and handle viewings.'],
        ['Lease and handover', 'We prepare the lease, deposit terms and handover report.'],
        ['Yearly increase', 'We remind you of the legal increase rate at each renewal.'],
      ],
      faq: [
        ['Do you charge landlords a fee?', 'No. We charge landlords no letting commission, and ACC HOMES covers listing photos and listing costs.'],
        ['Do you offer property management?', 'Yes. Rental property management is a separate, optional service quoted to your needs.'],
        ['How much can the rent increase?', 'For residential leases the yearly increase is legally capped at the 12-month average CPI. We update the current rate monthly in our guide.'],
        ['Furnished or unfurnished?', 'Both are in demand in Altıntaş. Furnished can achieve a higher rent but needs upkeep and an inventory; we decide together.'],
      ] },
    ru: { title: 'Сдать квартиру в Алтынташе, Анталия: без комиссии для владельца | ACC HOMES', desc: 'Хотите сдать квартиру в Алтынташе? С владельцев мы не берём комиссию: оценка аренды, объявление, проверка арендатора, договор и акт передачи — всё на нас.',
      kw: 'сдать квартиру в Алтынташе, аренда Алтынташ владельцу, найти арендатора Анталия, риелтор аренда Алтынташ',
      e: 'Владельцам', h1: 'Хочу сдать квартиру в Алтынташе',
      lead: 'Квартиры в Алтынташе сдаются быстро; главное — правильная цена и надёжный арендатор. С владельцев комиссию за сдачу мы не берём, расходы на фото и объявления несём сами.',
      stepsT: 'Как мы сдаём', steps: [
        ['Оценка аренды', 'Определяем правильную ставку по реальным примерам аренды в районе.'],
        ['Фото и объявление', 'Фотографируем и публикуем на наших сайтах и порталах.'],
        ['Проверка арендатора', 'Общаемся с кандидатами и проводим показы.'],
        ['Договор и передача', 'Готовим договор, депозит и акт передачи.'],
        ['Ежегодная индексация', 'Напоминаем о законном проценте повышения при продлении.'],
      ],
      faq: [
        ['Берёте ли вы комиссию с владельца?', 'Нет. С владельцев комиссию за сдачу мы не берём, расходы на фото и объявления несёт ACC HOMES.'],
        ['Есть ли управление недвижимостью?', 'Да, это отдельная услуга по желанию; готовим предложение под ваши задачи.'],
        ['На сколько можно повысить аренду?', 'Для жилья ежегодное повышение ограничено законом средним ИПЦ за 12 месяцев. Актуальную ставку обновляем ежемесячно в нашем гиде.'],
        ['С мебелью или без?', 'В Алтынташе спрос есть на оба варианта. С мебелью можно получить больше, но нужен уход и опись; решаем вместе.'],
      ] },
  },
  offplan: {
    tr: { title: 'Altıntaş Topraktan ve Taksitli Daire, Yeni Projeler 2026 | ACC HOMES', desc: 'Altıntaş’ta topraktan, lansman fiyatlı ve taksitli daireler: yetkili projeler, ödeme planı, ruhsat ve teslim riski, sözleşmede nelere bakılmalı. Güncel plan yazılı iletilir.',
      kw: 'Altıntaş topraktan daire, Altıntaş taksitli daire, Altıntaş satılık proje, Altıntaş proje, Altıntaş yeni projeler, Altıntaş lansman, Altıntaş projeden daire, Altıntaş vadeli daire',
      e: 'Yeni projeler', h1: 'Altıntaş’ta topraktan ve taksitli daire',
      lead: 'Altıntaş’ta yeni projelerin çoğu inşaat aşamasında satışa çıkıyor; topraktan almak fiyat ve ödeme planı avantajı sağlayabilir ama teslim ve ruhsat riskini de beraberinde getirir. Yetkili olduğumuz projelerde güncel fiyat listesini ve ödeme planını yazılı olarak iletiyoruz.',
      stepsT: 'Topraktan almadan önce', steps: [
        ['Ruhsat ve firma', 'Yapı ruhsatı, müteahhidin geçmiş teslimleri ve projenin finansmanı.'],
        ['Sözleşme', 'Noter onaylı satış vaadi sözleşmesi; teslim tarihi, gecikme cezası, metrekare ve malzeme listesi.'],
        ['Ödeme planı', 'Peşinat ve taksit yapısı projeye göre değişir; planı yazılı alın, ödemeleri sözleşmeye bağlayın.'],
        ['Kat irtifakı ve iskan', 'Tapunun hangi aşamada verileceği ve iskanın ne zaman alınacağı.'],
        ['Karşılaştırma', 'Aynı bütçeyle hazır daire ve topraktan seçeneği yan yana koyuyoruz.'],
      ],
      faq: [
        ['Altıntaş’ta taksitli daire var mı?', 'Evet, birçok projede inşaat süresince peşinat ve taksitle ödeme imkânı var. Koşullar projeye ve satış dönemine göre değiştiği için güncel planı yazılı iletiyoruz.'],
        ['Topraktan almak riskli mi?', 'Fiyat avantajının karşılığında teslim, ruhsat ve firma riski taşır. Ruhsat, sözleşme ve müteahhit geçmişini birlikte kontrol ediyoruz.'],
        ['Hangi projelerde yetkilisiniz?', 'Prime Lara, Falez Manzara ve Looks Plus başta olmak üzere bölgedeki yetkili projelerimizi aşağıda görebilirsiniz.'],
        ['Projeden aldığım daireyi teslimden önce satabilir miyim?', 'Sözleşmeye bağlı. Devir koşullarını ve masraflarını sözleşme aşamasında netleştirmenizi öneriyoruz.'],
      ] },
    en: { title: 'Off-Plan and Payment-Plan Apartments in Altıntaş, 2026 | ACC HOMES', desc: 'Off-plan, launch-price and payment-plan apartments in Altıntaş: authorised projects, payment plans, permit and delivery risk, what to check in the contract. Current plans in writing.',
      kw: 'Altıntaş off-plan apartments, Altıntaş payment plan, Altıntaş new projects, Altintas project for sale, off-plan property Antalya, installment apartments Antalya',
      e: 'New projects', h1: 'Off-plan and payment-plan apartments in Altıntaş',
      lead: 'Most new projects in Altıntaş go on sale during construction. Buying off-plan can bring a price and payment-plan advantage, but also delivery and permit risk. For the projects we are authorised on, we send the current price list and payment plan in writing.',
      stepsT: 'Before buying off-plan', steps: [
        ['Permit and developer', 'Building permit, the developer’s track record and how the project is financed.'],
        ['Contract', 'A notarised sales promise agreement: delivery date, delay penalty, area and specification list.'],
        ['Payment plan', 'Deposit and instalments vary by project; get the plan in writing and tie payments to the contract.'],
        ['Title and occupancy', 'At which stage the title deed is issued and when the occupancy permit is expected.'],
        ['Comparison', 'We put a ready apartment and an off-plan option side by side within the same budget.'],
      ],
      faq: [
        ['Are there payment-plan apartments in Altıntaş?', 'Yes, many projects offer a deposit plus instalments during construction. Terms vary by project and sales phase, so we send the current plan in writing.'],
        ['Is buying off-plan risky?', 'The price advantage comes with delivery, permit and developer risk. We check the permit, contract and developer history with you.'],
        ['Which projects are you authorised on?', 'See our authorised projects below, including Prime Lara and Falez Manzara.'],
        ['Can I resell before delivery?', 'It depends on the contract. Clarify transfer terms and costs at the contract stage.'],
      ] },
    ru: { title: 'Новостройки и рассрочка в Алтынташе, 2026 | ACC HOMES', desc: 'Квартиры на этапе строительства и в рассрочку в Алтынташе: проекты, план оплаты, разрешения и риск сроков сдачи, что проверить в договоре. Актуальный план — письменно.',
      kw: 'новостройки Алтынташ, квартира в рассрочку Алтынташ, проекты Алтынташ, купить на этапе строительства Анталия, рассрочка от застройщика Анталия',
      e: 'Новые проекты', h1: 'Новостройки и рассрочка в Алтынташе',
      lead: 'Большинство новых проектов в Алтынташе продаётся на этапе строительства. Это может дать выгоду в цене и рассрочку, но несёт риск сроков и разрешений. По проектам, где мы официальные представители, присылаем актуальный прайс и план оплаты письменно.',
      stepsT: 'Перед покупкой на этапе строительства', steps: [
        ['Разрешение и застройщик', 'Разрешение на строительство, опыт застройщика и финансирование проекта.'],
        ['Договор', 'Нотариальный предварительный договор: срок сдачи, штраф за задержку, площадь и спецификация.'],
        ['План оплаты', 'Первый взнос и рассрочка зависят от проекта; получите план письменно.'],
        ['Тапу и искан', 'На каком этапе выдаётся тапу и когда ожидается искан.'],
        ['Сравнение', 'Сравниваем готовую квартиру и новостройку в одном бюджете.'],
      ],
      faq: [
        ['Есть ли рассрочка в Алтынташе?', 'Да, многие проекты предлагают первый взнос и рассрочку на период строительства. Условия меняются, поэтому присылаем актуальный план письменно.'],
        ['Рискованно ли покупать на этапе строительства?', 'Выгода в цене сопровождается рисками сроков, разрешений и застройщика. Проверяем всё вместе с вами.'],
        ['В каких проектах вы представители?', 'Ниже наши проекты, включая Prime Lara и Falez Manzara.'],
        ['Можно ли перепродать до сдачи?', 'Зависит от договора. Условия и расходы переуступки уточняйте на этапе договора.'],
      ] },
  },
};

export const INTENT2 = {
  tr: [['buy', 'Altıntaş’ta ev almak istiyorum'], ['sell', 'Evimi satmak istiyorum'], ['rent', 'Kiralık ev arıyorum'], ['landlord', 'Kiralık evim var'], ['offplan', 'Topraktan / taksitli daire'], ['agent', 'Emlak ofisimiz']],
  en: [['buy', 'I want to buy in Altıntaş'], ['sell', 'I want to sell my home'], ['rent', 'I am looking to rent'], ['landlord', 'I have a home to let'], ['offplan', 'Off-plan / payment plan'], ['agent', 'Our local office']],
  ru: [['buy', 'Хочу купить в Алтынташе'], ['sell', 'Хочу продать квартиру'], ['rent', 'Ищу аренду'], ['landlord', 'Хочу сдать квартиру'], ['offplan', 'Новостройки и рассрочка'], ['agent', 'Наш офис']],
};

// Ev sahibi kiralama hizmeti (04.12.2026, carousel ile hizalı): ek SSS + anahtar kelimeler
for (const l of ['tr', 'en', 'ru']) { LP.landlord[l].faq.push(...KIRA[l].faq); LP.landlord[l].kw += ', ' + KIRA[l].kw; }
LP.landlord.tr.lead = 'Kiralık daireniz boş mu bekliyor? Altıntaş’ta kiralık daireler hızlı kiralanıyor; önemli olan doğru fiyat ve güvenilir kiracı. Ev sahibinden kiralama komisyonu almıyoruz; fotoğraf ve ilan masraflarını da biz karşılıyoruz.';
LP.landlord.en.lead = 'Is your rental sitting empty? Homes in Altıntaş let quickly; what matters is the right rent and a reliable tenant. We charge landlords no letting commission, and we cover photos and listing costs.';
LP.landlord.ru.lead = 'Квартира стоит пустой? В Алтынташе жильё сдаётся быстро; главное — правильная ставка и надёжный арендатор. С владельцев комиссию не берём, фото и объявления оплачиваем сами.';
