// ACC NEWS — haftalık emlak bülteni (TR / EN / RU). En yeni sayı en üstte.
// Her sayı: date, tr/en/ru → metaTitle, desc, h1, dl, intro, sections[{title, items[{h, p, src:[ad, url]}]}], calTitle, cal[[tarih, olay]], viewTitle, view, srcTitle, sources[[ad, url]], note
export const NEWS_UI = {
  tr: { name: 'ACC NEWS', title: 'ACC NEWS: Haftalık Emlak Gündemi', lead: 'Antalya ve Türkiye gayrimenkul piyasasının haftalık özeti: faiz, kredi, satış verileri, imar ve ihaleler; kaynaklı ve ACC HOMES yorumuyla.', metaTitle: 'ACC NEWS: Antalya ve Türkiye Haftalık Emlak Gündemi | ACC HOMES', issues: 'Sayılar', read: 'Sayıyı oku', cta: 'ACC HOMES iş ortağı olun', all: 'Tüm sayılar', rss: 'RSS ile takip et' },
  en: { name: 'ACC NEWS', title: 'ACC NEWS: Weekly Real Estate Brief', lead: 'A weekly, sourced brief on the Antalya and Turkish property market: rates, lending, sales data, zoning and tenders, with the ACC HOMES view.', metaTitle: 'ACC NEWS: Weekly Antalya & Turkey Real Estate Brief | ACC HOMES', issues: 'Issues', read: 'Read issue', cta: 'Become an ACC HOMES partner', all: 'All issues', rss: 'Follow via RSS' },
  ru: { name: 'ACC NEWS', title: 'ACC NEWS: еженедельный обзор недвижимости', lead: 'Еженедельный обзор рынка недвижимости Анталии и Турции: ставки, ипотека, статистика продаж, градостроительство и торги — с источниками и комментарием ACC HOMES.', metaTitle: 'ACC NEWS: еженедельный обзор недвижимости Анталии и Турции | ACC HOMES', issues: 'Выпуски', read: 'Читать выпуск', cta: 'Станьте партнёром ACC HOMES', all: 'Все выпуски', rss: 'RSS' },
};
export const NEWS = [
  { date: '2026-12-28', ...{
 "tr": {
  "metaTitle": "ACC NEWS 28 Aralık 2026: İmar, Konut Beklentisi, Tapu",
  "desc": "İmar yönetmeliğinde teras ve cam balkon kuralları değişti, konut fiyat beklentisi %28,8 ile yılın en düşüğünde. 1 Ocak'ta vergi değerleri %27,83 artıyor.",
  "h1": "ACC NEWS — Haftalık Emlak Gündemi",
  "dl": "28 Aralık 2026 · Hazırlayan: Ali Caner Can, Broker",
  "intro": "Yılın son haftasında üç başlık öne çıkıyor: imar yönetmeliğindeki değişiklik, hanehalkının konut fiyatlarına dair beklentisinin gerilemesi ve 1 Ocak'ta başlayan yeni emlak vergisi değerleri. Antalya'da ise Muratpaşa'nın beş mahallesini ilgilendiren plan değişikliği askıda.",
  "sections": [
   {
    "title": "Haftanın 3 kritik gelişmesi",
    "items": [
     {
      "h": "İmar yönetmeliği değişti: teras, cam balkon ve ruhsatta yeni kurallar",
      "p": "24 Aralık'ta Resmî Gazete'de yayımlanan değişiklikle, tek bağımsız bölümlü müstakil konutlarda çatı terasına idarenin izniyle cam sistem kurulabilecek. Bu sistem terasın en fazla %40'ını kaplayabilecek ve kapalı bir oda oluşturamayacak. Cam balkon ve pergola gibi ruhsatsız yapılabilen işler can güvenliği, binayla uyum, mevzuata uygunluk ve kullanım amacının korunması şartlarına bağlandı. Mimar ve mühendislere mesleki sorumluluk sigortası zorunluluğu 1 Ocak 2028'de başlıyor.",
      "src": [
       "Resmî Gazete",
       "https://www.resmigazete.gov.tr/eskiler/2026/12/20261224-2.htm"
      ]
     },
     {
      "h": "Konut fiyat artış beklentisi yılın en düşük seviyesinde",
      "p": "TCMB'nin 23 Aralık'ta yayımladığı Hanehalkı Beklenti Anketi'ne göre 12 ay sonrası için beklenen konut fiyat artışı Kasım'daki %30,10'dan %28,80'e indi. Bu oran Ocak'ta %39,2'ydi. Aynı ankette enflasyon beklentisi %43,37; yani haneler konut fiyatlarının enflasyonun yaklaşık 14,6 puan gerisinde kalmasını bekliyor.",
      "src": [
       "Bloomberg HT",
       "https://www.bloomberght.com/hanehalki-beklentisi-3798573"
      ]
     },
     {
      "h": "1 Ocak'ta emlak vergi değerleri %27,83 artıyor",
      "p": "2026 yeniden değerleme oranı 24 Kasım'da Resmî Gazete'de %27,83 olarak ilan edildi. 7566 sayılı Kanun'la yapılan değişiklik sonrası vergi değerleri artık bu oranın yarısı kadar değil, tamamı kadar artıyor. Tapu harcı vergi değerinden düşük olmayan beyan üzerinden hesaplandığı için 2026 değerleriyle devir için son iş günü 31 Aralık.",
      "src": [
       "Dünya",
       "https://www.dunya.com/sektorler/emlak/emlak-vergisine-zamli-tarife-2027de-basliyor-haberi-849015"
      ]
     }
    ]
   },
   {
    "title": "Antalya ve bölge",
    "items": [
     {
      "p": "Büyükşehir Meclisi'nin onayladığı 14 plan konusu 30 günlük askıya çıktı. Muratpaşa'nın Yıldız, Güvenlik, Soğuksu, Bayındır ve Meltem mahallelerinde konut alanları 1/25.000 ölçekli nazım planda Ticaret+Turizm+Konut alanına çevriliyor. Konyaaltı Bahtılı ve Çakırlar'daki köy yerleşik alanı planları da mahkeme kararları doğrultusunda yeniden hazırlandı. Kesin uygulama için 1/1000 ölçekli planlar beklenmeli.",
      "src": [
       "Antalya Ekspres",
       "https://www.antalyaekspres.com.tr/antalyada-imar-plan-degisiklikleri-askiya-cikarildi"
      ]
     },
     {
      "p": "İMO Antalya Şubesi, Büyükşehir'in Deprem Master Planı'na dayanarak beş merkez ilçede incelenen yaklaşık 56 bin binanın 17.581'inin öncelikli risk sınıfında olduğunu açıkladı. Bu binaların büyük bölümü Muratpaşa ve Kepez'de.",
      "src": [
       "Akdeniz Gerçek",
       "https://www.akdenizgercek.com.tr/antalya/antalyada-17-bin-581-bina-risk-altinda-imodan-kritik-uyari/392111"
      ]
     },
     {
      "p": "GİGDER'in TÜİK verisinden derlemesine göre Kasım'da yabancıya en çok konut satılan ilçe 456 satışla Alanya oldu; ikinci sıradaki İstanbul Esenyurt'ta bu sayı 182.",
      "src": [
       "EmlakDream",
       "https://www.emlakdream.com/yabanciya-konut-satisinda-alanya-ilk-sirada-istanbuldan-4-ilce-listede/"
      ]
     }
    ]
   },
   {
    "title": "İhale ve fırsatlar",
    "items": [
     {
      "p": "TOKİ, Korkuteli'deki 42 ve Manavgat Karaöz'deki 32 konut için belirleme kurasını 28 Aralık'ta yapıyor; sözleşmeler 4–8 Ocak'ta imzalanacak.",
      "src": [
       "Güncel Antalya",
       "https://guncelantalya.com/toki-antalyada-yeni-kura-tarihlerini-acikladi-2-ilcede-gozler-28-aralikta"
      ]
     },
     {
      "p": "SGK'nın 27 ilde 229 taşınmazlık satış ilanında Antalya da var. Listenin en değerli üçüncü taşınmazı Serik'teki konut imarlı arsa: tahmini bedel 330,96 milyon TL. Antalya grubunda başvurular 5–11 Ocak, elektronik açık artırma 13–14 Ocak'ta; teminat tahmini bedelin %5'i.",
      "src": [
       "Endeks24",
       "https://www.endeks24.com/sgk-dan-ocakta-arsa-ve-dukk-n-satisi-229-tasinmaz-acik-artirmaya-cikiyor"
      ]
     },
     {
      "p": "Antalya Valiliği, Konyaaltı Hükümet Konağı yapım ihalesini 29 Ocak 2027 saat 10.00'da EKAP üzerinden yapacak; iş süresi 480 gün.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/konyaaltina-yeni-hukumet-konagi-yapilacak-ihale-tarihi-belli-oldu"
      ]
     }
    ]
   }
  ],
  "calTitle": "Takvim (28 Aralık – 11 Ocak)",
  "cal": [
   [
    "28 Ara, 10.30 ve 11.00",
    "TOKİ Korkuteli ve Manavgat Karaöz kuraları"
   ],
   [
    "30 Ara, 11.00",
    "Muratpaşa vakıf taşınmazı ihalesi"
   ],
   [
    "30 Ara, 12.30",
    "Manavgat Belediyesi kiralama ihaleleri"
   ],
   [
    "31 Ara",
    "2026 vergi değeriyle tapu devri için son iş günü"
   ],
   [
    "1 Oca",
    "Emlak vergi değerleri %27,83 artıyor; imar yönetmeliğinin bazı hükümleri yürürlükte"
   ],
   [
    "4 Oca, 10.00",
    "TÜİK Aralık enflasyonu ve Ocak kira artış üst sınırı"
   ],
   [
    "4–8 Oca",
    "TOKİ Korkuteli ve Karaöz sözleşmeleri"
   ],
   [
    "5–11 Oca",
    "SGK Antalya taşınmazları için başvuru"
   ],
   [
    "7 Oca",
    "Serik Belediyesi kiralama ihalesi"
   ]
  ],
  "viewTitle": "ACC yorumu",
  "view": "Haneler konut fiyatlarının enflasyondan yaklaşık 15 puan az artmasını beklerken devlet emlak vergi değerlerini %27,83 artırıyor. Bu iki veri yan yana konduğunda 2027'de alım-satımın maliyeti, evin değerinden daha hızlı artabilir. Bu nedenle satıcıya ilk fiyatı beklentiyle değil, mahalledeki emsal satışlarla belirlemesini öneriyoruz; alıcıya da toplam maliyeti harç, vergi ve kredi masrafıyla birlikte hesaplamasını. Yeni imar kuralları villa ve müstakil ev sahiplerine bir imkân tanıyor, ama izinsiz kapatılmış bir teras satışta hâlâ en sık karşılaştığımız sorunlardan biri. Biz satıştan önce tapu, proje ve yerindeki durumun birbiriyle uyumunu kontrol ediyoruz.",
  "srcTitle": "Kaynaklar",
  "sources": [
   [
    "Resmî Gazete",
    "https://www.resmigazete.gov.tr/eskiler/2026/12/20261224-2.htm"
   ],
   [
    "BirGün",
    "https://www.birgun.net/haber/imar-yonetmeliginde-degisiklik-ev-sahiplerini-ilgilendiren-kararlar-resmi-gazete-de-753786"
   ],
   [
    "TCMB",
    "https://tcmb.gov.tr/wps/wcm/connect/tr/tcmb+tr/main+menu/istatistikler/egilim+anketleri/hanehalki+beklenti+anketi"
   ],
   [
    "Bloomberg HT",
    "https://www.bloomberght.com/hanehalki-beklentisi-3798573"
   ],
   [
    "Dünya",
    "https://www.dunya.com/sektorler/emlak/emlak-vergisine-zamli-tarife-2027de-basliyor-haberi-849015"
   ],
   [
    "Alomaliye",
    "https://www.alomaliye.com/?p=194666"
   ],
   [
    "Antalya Ekspres",
    "https://www.antalyaekspres.com.tr/antalyada-imar-plan-degisiklikleri-askiya-cikarildi"
   ],
   [
    "Akdeniz Gerçek",
    "https://www.akdenizgercek.com.tr/antalya/antalyada-17-bin-581-bina-risk-altinda-imodan-kritik-uyari/392111"
   ],
   [
    "EmlakDream",
    "https://www.emlakdream.com/yabanciya-konut-satisinda-alanya-ilk-sirada-istanbuldan-4-ilce-listede/"
   ],
   [
    "Güncel Antalya",
    "https://guncelantalya.com/toki-antalyada-yeni-kura-tarihlerini-acikladi-2-ilcede-gozler-28-aralikta"
   ],
   [
    "Türkgün",
    "https://www.turkgun.com/ekonomi/sgkdan-arsa-almak-isteyenlere-firsat-440-bin-tlden-basliyor-basvurular-ocakta-alinacak/428711"
   ],
   [
    "Endeks24",
    "https://www.endeks24.com/sgk-dan-ocakta-arsa-ve-dukk-n-satisi-229-tasinmaz-acik-artirmaya-cikiyor"
   ],
   [
    "Antalya Körfez",
    "https://www.antalyakorfez.com/konyaaltina-yeni-hukumet-konagi-yapilacak-ihale-tarihi-belli-oldu"
   ],
   [
    "Milli Gazete",
    "https://www.milligazete.com.tr/2027-ocak-ayi-kira-artisi-kac-tl-olacak-15-bin-ve-20-bin-tl-icin-zamli-kira-hesabi"
   ]
  ],
  "note": "Bu sayfa bilgilendirme amaçlıdır, yatırım tavsiyesi değildir. Haberler kaynaklarından özetlenmiştir."
 },
 "en": {
  "metaTitle": "ACC NEWS 28 Dec 2026: Zoning, Price Outlook, Title Fees",
  "desc": "New zoning rules for roof terraces and glazed balconies, house price expectations at a 2026 low, and a 27.83% rise in tax values from 1 January.",
  "h1": "ACC NEWS — Weekly Real Estate Briefing",
  "dl": "28 December 2026 · By Ali Caner Can, Broker",
  "intro": "Three stories stand out in the last week of the year: a revised national zoning regulation, households expecting slower house price growth, and new property tax values that apply from 1 January. In Antalya, a plan change affecting five Muratpaşa neighbourhoods is open for objections.",
  "sections": [
   {
    "title": "This week's 3 key developments",
    "items": [
     {
      "h": "Zoning regulation revised: new rules for terraces, glazed balconies and permits",
      "p": "Under an amendment published in the Official Gazette on 24 December, owners of single-unit detached houses may now fit a glass system on a roof terrace with the municipality's permission. It may cover no more than 40% of the terrace and must not create an enclosed room. Work that needs no permit, such as glazed balconies and pergolas, now has to meet four conditions: safety, visual fit with the building, compliance with current rules and no change of use. Compulsory professional liability insurance for architects and engineers starts on 1 January 2028.",
      "src": [
       "Official Gazette",
       "https://www.resmigazete.gov.tr/eskiler/2026/12/20261224-2.htm"
      ]
     },
     {
      "h": "House price expectations at their lowest this year",
      "p": "The Central Bank's Household Expectations Survey, released on 23 December, shows expected house price growth over the next 12 months easing from 30.10% in November to 28.80%. In January it stood at 39.2%. The same survey puts expected inflation at 43.37%, so households expect house prices to lag inflation by about 14.6 points.",
      "src": [
       "Bloomberg HT",
       "https://www.bloomberght.com/hanehalki-beklentisi-3798573"
      ]
     },
     {
      "h": "Property tax values rise 27.83% on 1 January",
      "p": "The 2026 revaluation rate was set at 27.83% in the Official Gazette on 24 November. Since Law No. 7566, tax values rise by the full rate rather than half of it. Title deed fees are charged on a declared price that cannot be below the tax value, so 31 December is the last working day to transfer at 2026 values.",
      "src": [
       "Dünya",
       "https://www.dunya.com/sektorler/emlak/emlak-vergisine-zamli-tarife-2027de-basliyor-haberi-849015"
      ]
     }
    ]
   },
   {
    "title": "Antalya and the region",
    "items": [
     {
      "p": "Fourteen plan changes approved by the Metropolitan Council are on public display for 30 days. In Yıldız, Güvenlik, Soğuksu, Bayındır and Meltem in Muratpaşa, residential land becomes mixed commercial, tourism and residential use in the 1:25,000 master plan. Village settlement plans for Bahtılı and Çakırlar in Konyaaltı were redrawn following court rulings. Detailed 1:1,000 plans are still needed before building rights are final.",
      "src": [
       "Antalya Ekspres",
       "https://www.antalyaekspres.com.tr/antalyada-imar-plan-degisiklikleri-askiya-cikarildi"
      ]
     },
     {
      "p": "The Antalya branch of the Chamber of Civil Engineers, citing the city's Earthquake Master Plan, said 17,581 of about 56,000 buildings surveyed in five central districts fall into the priority risk class. Most of them are in Muratpaşa and Kepez.",
      "src": [
       "Akdeniz Gerçek",
       "https://www.akdenizgercek.com.tr/antalya/antalyada-17-bin-581-bina-risk-altinda-imodan-kritik-uyari/392111"
      ]
     },
     {
      "p": "According to GİGDER's compilation of TurkStat data, Alanya was the district with the most home sales to foreigners in November, at 456. Istanbul's Esenyurt came second with 182.",
      "src": [
       "EmlakDream",
       "https://www.emlakdream.com/yabanciya-konut-satisinda-alanya-ilk-sirada-istanbuldan-4-ilce-listede/"
      ]
     }
    ]
   },
   {
    "title": "Tenders and opportunities",
    "items": [
     {
      "p": "TOKİ, the state housing agency, holds its allocation draw on 28 December for 42 homes in Korkuteli and 32 in Karaöz, Manavgat. Contracts will be signed on 4–8 January.",
      "src": [
       "Güncel Antalya",
       "https://guncelantalya.com/toki-antalyada-yeni-kura-tarihlerini-acikladi-2-ilcede-gozler-28-aralikta"
      ]
     },
     {
      "p": "The Social Security Institution (SGK) is selling 229 properties in 27 provinces, including Antalya. The third most valuable lot on the list is a residential-zoned plot in Serik, estimated at TRY 330.96 million. For the Antalya group, applications run from 5 to 11 January and the online auction is on 13–14 January; the deposit is 5% of the estimated value.",
      "src": [
       "Endeks24",
       "https://www.endeks24.com/sgk-dan-ocakta-arsa-ve-dukk-n-satisi-229-tasinmaz-acik-artirmaya-cikiyor"
      ]
     },
     {
      "p": "Antalya Governorship will tender the construction of the new Konyaaltı government building on 29 January 2027 at 10:00 via the EKAP system; the contract period is 480 days.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/konyaaltina-yeni-hukumet-konagi-yapilacak-ihale-tarihi-belli-oldu"
      ]
     }
    ]
   }
  ],
  "calTitle": "Calendar (28 December – 11 January)",
  "cal": [
   [
    "28 Dec, 10:30 and 11:00",
    "TOKİ draws for Korkuteli and Karaöz"
   ],
   [
    "30 Dec, 11:00",
    "Muratpaşa foundation property tender"
   ],
   [
    "30 Dec, 12:30",
    "Manavgat Municipality lease tenders"
   ],
   [
    "31 Dec",
    "Last working day to transfer title at 2026 tax values"
   ],
   [
    "1 Jan",
    "Property tax values rise 27.83%; further zoning rules take effect"
   ],
   [
    "4 Jan, 10:00",
    "December inflation and the January rent-increase cap"
   ],
   [
    "4–8 Jan",
    "TOKİ contract signing for Korkuteli and Karaöz"
   ],
   [
    "5–11 Jan",
    "Applications for SGK's Antalya properties"
   ],
   [
    "7 Jan",
    "Serik Municipality lease tender"
   ]
  ],
  "viewTitle": "ACC view",
  "view": "Households expect house prices to rise about 15 points less than inflation, while the state is lifting property tax values by 27.83%. Put together, the cost of buying and selling in 2027 may grow faster than the value of the home itself. We therefore advise sellers to set the asking price from comparable sales in the neighbourhood, not from expectations, and buyers to work out the full cost including fees, tax and loan charges. The new zoning rules give villa and detached-house owners more room, but an unauthorised terrace enclosure is still one of the most common problems we see at sale. Before any listing, we check that the title deed, the approved plans and the property on site match.",
  "srcTitle": "Sources",
  "sources": [
   [
    "Official Gazette",
    "https://www.resmigazete.gov.tr/eskiler/2026/12/20261224-2.htm"
   ],
   [
    "BirGün",
    "https://www.birgun.net/haber/imar-yonetmeliginde-degisiklik-ev-sahiplerini-ilgilendiren-kararlar-resmi-gazete-de-753786"
   ],
   [
    "Central Bank of Türkiye",
    "https://tcmb.gov.tr/wps/wcm/connect/tr/tcmb+tr/main+menu/istatistikler/egilim+anketleri/hanehalki+beklenti+anketi"
   ],
   [
    "Bloomberg HT",
    "https://www.bloomberght.com/hanehalki-beklentisi-3798573"
   ],
   [
    "Dünya",
    "https://www.dunya.com/sektorler/emlak/emlak-vergisine-zamli-tarife-2027de-basliyor-haberi-849015"
   ],
   [
    "Alomaliye",
    "https://www.alomaliye.com/?p=194666"
   ],
   [
    "Antalya Ekspres",
    "https://www.antalyaekspres.com.tr/antalyada-imar-plan-degisiklikleri-askiya-cikarildi"
   ],
   [
    "Akdeniz Gerçek",
    "https://www.akdenizgercek.com.tr/antalya/antalyada-17-bin-581-bina-risk-altinda-imodan-kritik-uyari/392111"
   ],
   [
    "EmlakDream",
    "https://www.emlakdream.com/yabanciya-konut-satisinda-alanya-ilk-sirada-istanbuldan-4-ilce-listede/"
   ],
   [
    "Güncel Antalya",
    "https://guncelantalya.com/toki-antalyada-yeni-kura-tarihlerini-acikladi-2-ilcede-gozler-28-aralikta"
   ],
   [
    "Türkgün",
    "https://www.turkgun.com/ekonomi/sgkdan-arsa-almak-isteyenlere-firsat-440-bin-tlden-basliyor-basvurular-ocakta-alinacak/428711"
   ],
   [
    "Endeks24",
    "https://www.endeks24.com/sgk-dan-ocakta-arsa-ve-dukk-n-satisi-229-tasinmaz-acik-artirmaya-cikiyor"
   ],
   [
    "Antalya Körfez",
    "https://www.antalyakorfez.com/konyaaltina-yeni-hukumet-konagi-yapilacak-ihale-tarihi-belli-oldu"
   ],
   [
    "Milli Gazete",
    "https://www.milligazete.com.tr/2027-ocak-ayi-kira-artisi-kac-tl-olacak-15-bin-ve-20-bin-tl-icin-zamli-kira-hesabi"
   ]
  ],
  "note": "This page is for information only and is not investment advice. News items are summarised from their sources."
 },
 "ru": {
  "metaTitle": "ACC NEWS 28.12.2026: застройка, ожидания, налог",
  "desc": "Новые правила для террас и остекления балконов, ожидания роста цен на жильё на минимуме года, рост кадастровой стоимости на 27,83% с 1 января.",
  "h1": "ACC NEWS — недельный обзор рынка недвижимости",
  "dl": "28 декабря 2026 · Автор: Али Джанер Джан, брокер",
  "intro": "В последнюю неделю года важны три темы: поправки в регламент застройки, снижение ожиданий роста цен на жильё и новая налоговая стоимость недвижимости с 1 января. В Анталии на общественное обсуждение вынесено изменение плана, которое касается пяти районов Муратпаши.",
  "sections": [
   {
    "title": "3 главных события недели",
    "items": [
     {
      "h": "Изменён регламент застройки: террасы, остекление балконов и разрешения",
      "p": "Согласно поправкам, опубликованным в «Официальной газете» 24 декабря, владельцы отдельно стоящих домов с одной независимой секцией могут с разрешения муниципалитета установить стеклянную систему на крыше-террасе. Она может занимать не более 40% террасы и не должна образовывать закрытую комнату. Работы без разрешения, например остекление балконов и перголы, теперь допускаются при четырёх условиях: безопасность, соответствие облику здания, соблюдение действующих норм и сохранение назначения помещения. Обязательное страхование профессиональной ответственности архитекторов и инженеров вводится с 1 января 2028 года.",
      "src": [
       "Resmî Gazete",
       "https://www.resmigazete.gov.tr/eskiler/2026/12/20261224-2.htm"
      ]
     },
     {
      "h": "Ожидания роста цен на жильё — на минимуме года",
      "p": "По опросу ожиданий домохозяйств, который ЦБ Турции опубликовал 23 декабря, ожидаемый рост цен на жильё за 12 месяцев снизился с 30,10% в ноябре до 28,80%. В январе он составлял 39,2%. Ожидаемая инфляция в том же опросе — 43,37%, то есть домохозяйства считают, что цены на жильё отстанут от инфляции примерно на 14,6 пункта.",
      "src": [
       "Bloomberg HT",
       "https://www.bloomberght.com/hanehalki-beklentisi-3798573"
      ]
     },
     {
      "h": "С 1 января налоговая стоимость недвижимости растёт на 27,83%",
      "p": "Коэффициент переоценки на 2026 год — 27,83% — объявлен в «Официальной газете» 24 ноября. После принятия закона № 7566 налоговая стоимость увеличивается на полный коэффициент, а не на его половину. Пошлина за переоформление тапу считается с заявленной цены, которая не может быть ниже налоговой стоимости, поэтому 31 декабря — последний рабочий день для сделки по значениям 2026 года.",
      "src": [
       "Dünya",
       "https://www.dunya.com/sektorler/emlak/emlak-vergisine-zamli-tarife-2027de-basliyor-haberi-849015"
      ]
     }
    ]
   },
   {
    "title": "Анталия и регион",
    "items": [
     {
      "p": "14 изменений планов, одобренных городским советом, вынесены на 30-дневное обсуждение. В районах Йылдыз, Гювенлик, Соуксу, Байындыр и Мелтем (Муратпаша) жилые зоны в генеральном плане масштаба 1:25 000 переводятся в смешанные торгово-туристическо-жилые. Планы сельской застройки в Бахтылы и Чакырларе (Коньяалты) пересмотрены по решениям суда. Окончательные права на строительство определят детальные планы 1:1 000.",
      "src": [
       "Antalya Ekspres",
       "https://www.antalyaekspres.com.tr/antalyada-imar-plan-degisiklikleri-askiya-cikarildi"
      ]
     },
     {
      "p": "Анталийское отделение Палаты инженеров-строителей со ссылкой на городской сейсмический мастер-план сообщило, что из примерно 56 тысяч зданий, обследованных в пяти центральных районах, 17 581 относятся к классу приоритетного риска. Большинство из них в Муратпаше и Кепезе.",
      "src": [
       "Akdeniz Gerçek",
       "https://www.akdenizgercek.com.tr/antalya/antalyada-17-bin-581-bina-risk-altinda-imodan-kritik-uyari/392111"
      ]
     },
     {
      "p": "По данным TÜİK, обобщённым ассоциацией GİGDER, в ноябре больше всего жилья иностранцам продано в Аланье — 456 сделок. На втором месте стамбульский Эсеньюрт со 182.",
      "src": [
       "EmlakDream",
       "https://www.emlakdream.com/yabanciya-konut-satisinda-alanya-ilk-sirada-istanbuldan-4-ilce-listede/"
      ]
     }
    ]
   },
   {
    "title": "Торги и возможности",
    "items": [
     {
      "p": "Госагентство TOKİ 28 декабря проводит жеребьёвку по 42 квартирам в Коркутели и 32 в Караёзе (Манавгат). Договоры подпишут 4–8 января.",
      "src": [
       "Güncel Antalya",
       "https://guncelantalya.com/toki-antalyada-yeni-kura-tarihlerini-acikladi-2-ilcede-gozler-28-aralikta"
      ]
     },
     {
      "p": "Фонд социального страхования (SGK) продаёт 229 объектов в 27 провинциях, в том числе в Анталии. Третий по стоимости лот в списке — участок под жилую застройку в Серике с оценкой 330,96 млн лир. Для анталийской группы заявки принимаются 5–11 января, электронный аукцион — 13–14 января; задаток — 5% оценочной стоимости.",
      "src": [
       "Endeks24",
       "https://www.endeks24.com/sgk-dan-ocakta-arsa-ve-dukk-n-satisi-229-tasinmaz-acik-artirmaya-cikiyor"
      ]
     },
     {
      "p": "Губернаторство Анталии проведёт торги на строительство нового административного здания в Коньяалты 29 января 2027 года в 10:00 через систему EKAP; срок работ — 480 дней.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/konyaaltina-yeni-hukumet-konagi-yapilacak-ihale-tarihi-belli-oldu"
      ]
     }
    ]
   }
  ],
  "calTitle": "Календарь (28 декабря – 11 января)",
  "cal": [
   [
    "28 дек., 10:30 и 11:00",
    "Жеребьёвки TOKİ в Коркутели и Караёзе"
   ],
   [
    "30 дек., 11:00",
    "Торги по объекту вакуфов в Муратпаше"
   ],
   [
    "30 дек., 12:30",
    "Торги муниципалитета Манавгата по аренде"
   ],
   [
    "31 дек.",
    "Последний рабочий день для сделок по налоговой стоимости 2026 года"
   ],
   [
    "1 янв.",
    "Налоговая стоимость растёт на 27,83%; вступает в силу часть норм регламента застройки"
   ],
   [
    "4 янв., 10:00",
    "Инфляция за декабрь и предельный рост аренды на январь"
   ],
   [
    "4–8 янв.",
    "Подписание договоров TOKİ в Коркутели и Караёзе"
   ],
   [
    "5–11 янв.",
    "Приём заявок на объекты SGK в Анталии"
   ],
   [
    "7 янв.",
    "Торги муниципалитета Серика по аренде"
   ]
  ],
  "viewTitle": "Мнение ACC",
  "view": "Домохозяйства ждут, что цены на жильё вырастут примерно на 15 пунктов меньше инфляции, а государство повышает налоговую стоимость недвижимости на 27,83%. Если сложить эти цифры, в 2027 году расходы на сделку могут расти быстрее, чем стоимость самого жилья. Поэтому продавцам мы советуем определять стартовую цену по сопоставимым сделкам в районе, а не по ожиданиям, а покупателям — считать полную стоимость с пошлинами, налогами и расходами по кредиту. Новые правила дают владельцам вилл и частных домов больше возможностей, но самовольно застеклённая терраса по-прежнему одна из самых частых проблем при продаже. Перед выставлением объекта мы проверяем, совпадают ли тапу, утверждённый проект и фактическое состояние.",
  "srcTitle": "Источники",
  "sources": [
   [
    "Resmî Gazete",
    "https://www.resmigazete.gov.tr/eskiler/2026/12/20261224-2.htm"
   ],
   [
    "BirGün",
    "https://www.birgun.net/haber/imar-yonetmeliginde-degisiklik-ev-sahiplerini-ilgilendiren-kararlar-resmi-gazete-de-753786"
   ],
   [
    "ЦБ Турции",
    "https://tcmb.gov.tr/wps/wcm/connect/tr/tcmb+tr/main+menu/istatistikler/egilim+anketleri/hanehalki+beklenti+anketi"
   ],
   [
    "Bloomberg HT",
    "https://www.bloomberght.com/hanehalki-beklentisi-3798573"
   ],
   [
    "Dünya",
    "https://www.dunya.com/sektorler/emlak/emlak-vergisine-zamli-tarife-2027de-basliyor-haberi-849015"
   ],
   [
    "Alomaliye",
    "https://www.alomaliye.com/?p=194666"
   ],
   [
    "Antalya Ekspres",
    "https://www.antalyaekspres.com.tr/antalyada-imar-plan-degisiklikleri-askiya-cikarildi"
   ],
   [
    "Akdeniz Gerçek",
    "https://www.akdenizgercek.com.tr/antalya/antalyada-17-bin-581-bina-risk-altinda-imodan-kritik-uyari/392111"
   ],
   [
    "EmlakDream",
    "https://www.emlakdream.com/yabanciya-konut-satisinda-alanya-ilk-sirada-istanbuldan-4-ilce-listede/"
   ],
   [
    "Güncel Antalya",
    "https://guncelantalya.com/toki-antalyada-yeni-kura-tarihlerini-acikladi-2-ilcede-gozler-28-aralikta"
   ],
   [
    "Türkgün",
    "https://www.turkgun.com/ekonomi/sgkdan-arsa-almak-isteyenlere-firsat-440-bin-tlden-basliyor-basvurular-ocakta-alinacak/428711"
   ],
   [
    "Endeks24",
    "https://www.endeks24.com/sgk-dan-ocakta-arsa-ve-dukk-n-satisi-229-tasinmaz-acik-artirmaya-cikiyor"
   ],
   [
    "Antalya Körfez",
    "https://www.antalyakorfez.com/konyaaltina-yeni-hukumet-konagi-yapilacak-ihale-tarihi-belli-oldu"
   ],
   [
    "Milli Gazete",
    "https://www.milligazete.com.tr/2027-ocak-ayi-kira-artisi-kac-tl-olacak-15-bin-ve-20-bin-tl-icin-zamli-kira-hesabi"
   ]
  ],
  "note": "Материал носит информационный характер и не является инвестиционной рекомендацией."
 }
} },
  { date: '2026-12-21', ...{
 "tr": {
  "metaTitle": "ACC NEWS 21 Aralık 2026: Konut Satışı, Fiyat, Müteahhit",
  "desc": "Kasımda 130.167 konut satıldı, Antalya'da yabancıya satış 627. Fiyatlarda reel düşüş %8,1. Yeni müteahhit kuralları ve Antalya ihale takvimi.",
  "h1": "ACC NEWS — Haftalık Emlak Gündemi",
  "dl": "21 Aralık 2026 · Hazırlayan: Ali Caner Can, Broker",
  "intro": "Kasım verileri netleşti: satışlar geçen yılın altında, fiyatlar enflasyonun gerisinde. Antalya ise yabancı alıcıda ikinci il olmayı sürdürüyor. 1 Ocak'ta müteahhitlik yetki belgesinde yeni kurallar başlıyor.",
  "sections": [
   {
    "title": "Haftanın 3 kritik gelişmesi",
    "items": [
     {
      "h": "Konut satışı azaldı, kredili satış arttı",
      "p": "TÜİK'e göre Kasım'da Türkiye'de 130.167 konut satıldı; geçen yılın aynı ayına göre düşüş %11,4. Kredili satış %4,1 artarak 23.454'e çıktı ve toplamın %18'ini oluşturdu. Kredi maliyeti ise yüksek: TCMB verisinde ortalama yıllık konut kredisi faizi 11 Aralık haftasında %41,34 oldu.",
      "src": [
       "TÜİK",
       "https://veriportali.tuik.gov.tr/tr/press/58349"
      ]
     },
     {
      "h": "Konut fiyatlarında reel düşüş %8,1",
      "p": "TCMB Konut Fiyat Endeksi Kasım'da yıllık %19,5 arttı, enflasyondan arındırıldığında %8,1 geriledi. Antalya, Burdur ve Isparta'yı kapsayan bölgede de yıllık artış %19,5; yeni kiracı kiralarında ise %23,5. Bölge verisi il veya mahalle fiyatı yerine kullanılmamalı.",
      "src": [
       "TCMB",
       "https://www.tcmb.gov.tr/wps/wcm/connect/8bbac42a-c854-4c58-8b0c-e7e55c35ec2d/KFE.pdf?MOD=AJPERES"
      ]
     },
     {
      "h": "Müteahhitlik yetki belgesinde yeni kurallar 1 Ocak'ta başlıyor",
      "p": "19 Aralık tarihli Resmî Gazete'deki değişikliğe göre, sahte veya gerçeğe aykırı belgeyle alınan yetkiyle başlanan yapının ruhsatı iptal edilecek ve yapı mühürlenecek. Süresi dolan yetki belgesini yenilemeyen müteahhidin mevcut grubu iptal edilerek H grubuna geçirilecek. Hafif çelik binalara ilişkin yönetmeliğin yürürlüğü ise 1 Ocak 2028'e ertelendi.",
      "src": [
       "Resmî Gazete",
       "https://www.resmigazete.gov.tr/eskiler/2026/12/20261219-2.htm"
      ]
     }
    ]
   },
   {
    "title": "Antalya ve bölge",
    "items": [
     {
      "h": null,
      "p": "Antalya'da Kasım'da 6.512 konut satıldı; Ekim'de bu sayı 6.230'du. Yabancılara satış 752'den 627'ye indi, ilk sırada 267 konutla Rusya vatandaşları var. Kentin 11 aylık yabancıya satış toplamı 6.072.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/antalyada-konut-artti-is-yeri-ve-yabanci-satisi-dustu"
      ]
     },
     {
      "h": null,
      "p": "Havalimanı–Belek yolu için Aksu Belediye Meclisi, yaklaşık 7,9 hektar tarım arazisinin tarım dışı kullanımında kamu yararı kararı istenmesini oy birliğiyle kabul etti. Yolun süreyi 45 dakikadan 20 dakikaya indirmesi hedefleniyor; bakanlık onayları bekleniyor.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/antalyada-45-dakikalik-yolculuk-20-dakikaya-dusecek"
      ]
     },
     {
      "h": null,
      "p": "Büyükşehir Meclisi, Konyaaltı Hisarçandır, Üçoluk ve Gökdere'deki afete maruz bölge planına yapılan 458 itirazı reddetti.",
      "src": [
       "Antalya Gündem",
       "https://www.antalyagundem.com.tr/antalyada-458-imar-itirazina-antalya-buyuksehirden-ret-karari"
      ]
     },
     {
      "h": null,
      "p": "Döşemealtı Altınkale'de 2.885 m²'lik altı parselin konuttan ticaret-konuta çevrilmesi kabul edilmedi.",
      "src": [
       "Antalya Gündem",
       "https://www.antalyagundem.com.tr/antalyada-6-parsel-icin-flas-karar-imar-degisikligine-vize-cikmadi"
      ]
     },
     {
      "h": null,
      "p": "Konyaaltı Doyran'da iki mevki 1. derece arkeolojik sit olarak tescillendi, mevcut bir sit alanının sınırı da genişletildi. Kaş Çukurbağ'da bir alan 3. derece sit oldu. Bu mahallelerde işlemden önce parselin durumu Koruma Bölge Kurulu'ndan sorulmalı.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/antalyada-3-ayri-bolge-1inci-derece-arkeolojik-sit-alani-ilan-edildi"
      ]
     }
    ]
   },
   {
    "title": "İhale ve fırsatlar",
    "items": [
     {
      "h": null,
      "p": "TOKİ arsaları 22–24 Aralık'ta açık artırmada. Duyurulan listede Antalya'dan 7 ilçede 39 arsa var ve Antalya oturumu 22 Aralık 10:30'da. Seçili arsalarda %25 peşinat ve 48 ay vade, listede belirtilenlerde peşin ödemeye %15 indirim uygulanıyor.",
      "src": [
       "Akdeniz Gerçek",
       "https://www.akdenizgercek.com.tr/antalya/toki-antalyada-7-ilcedeki-39-kamu-arsasi-22-aralikta-acik-artirmayla-satisa-cikiyor/390882"
      ]
     },
     {
      "h": null,
      "p": "Vakıflar, Muratpaşa'da yaklaşık 19.031 m²'lik alanı yapım karşılığı 35 yıllığına kiralıyor. İhale 30 Aralık 11:00'de, tahmini bedel 429,1 milyon TL. Alan özel eğitim tesisi için öngörülüyor, imar planı değişikliği henüz tamamlanmadı.",
      "src": [
       "Akdeniz Gerçek",
       "https://www.akdenizgercek.com.tr/muratpasa/antalyada-sadrazam-kuyucu-murad-pasanin-dev-tasinmazi-429-milyon-tlye-ihalede/391404"
      ]
     },
     {
      "h": null,
      "p": "Manavgat Belediyesi 30 Aralık'ta beş yeri kiralıyor. En büyüğü Çolaklı'daki restoran: 5 yıl, aylık 175.000 TL + KDV.",
      "src": [
       "Hürriyet Resmî İlanlar",
       "https://www.hurriyet.com.tr/resmi-ilanlar/manavgat-belediye-baskanligi-43417685"
      ]
     },
     {
      "h": null,
      "p": "Serik Belediyesi 7 Ocak'ta Belek, Kadriye ve Boğazkent dahil 14 yeri kiralıyor. Yıllık tahmini bedeller 60.000–600.000 TL + KDV, son başvuru 6 Ocak 16:00.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/serik-belediyesi-14-tasinmazi-kiraya-cikariyor-ihale-tarihi-belli-oldu"
      ]
     }
    ]
   }
  ],
  "calTitle": "Takvim (21 Aralık – 4 Ocak)",
  "cal": [
   [
    "22 Ara, 10:30",
    "TOKİ arsa müzayedesi, Antalya oturumu"
   ],
   [
    "22 Ara, 11:00",
    "Uncalı, Duraliler ve Kocayatak kavşaklarının açılışı"
   ],
   [
    "24 Ara",
    "TCMB haftalık kredi faizi verisi"
   ],
   [
    "30 Ara, 11:00",
    "Muratpaşa vakıf taşınmazı ihalesi"
   ],
   [
    "30 Ara, 12:30",
    "Manavgat Belediyesi kiralama ihaleleri"
   ],
   [
    "1 Oca",
    "Müteahhitlik yetki belgesi kuralları yürürlükte; emlak vergisi değerleri %27,83 artıyor"
   ],
   [
    "4 Oca, 10:00",
    "Aralık enflasyonu ve Ocak kira artış üst sınırı"
   ]
  ],
  "viewTitle": "ACC yorumu",
  "view": "Kasım'da Türkiye'de satılan her 100 konuttan yalnızca 1,5'i yabancıya giderken Antalya'da bu oran yaklaşık 10'du; bu yüzden Antalya'yı Türkiye ortalamasıyla okumak yanıltıcı olur. Satıcıya mesajımız net: fiyatlar arttı ama enflasyonun gerisinde kaldı, doğru başlangıç fiyatını beklenti değil mahalle emsali belirler. Alıcı için pazarlık zemini var, ancak kredi maliyeti hâlâ yüksek ve hesap bankanın yazılı teklifiyle yapılmalı. Projeden alımda ise fiyattan önce üç belgeyi soruyoruz: müteahhidin yetki belgesi, yapı ruhsatı ve güncel tapu kaydı.",
  "srcTitle": "Kaynaklar",
  "sources": [
   [
    "TÜİK — Konut ve İş Yeri Satış İstatistikleri, Kasım 2026",
    "https://veriportali.tuik.gov.tr/tr/press/58349"
   ],
   [
    "Emlak Haber Ajansı — Kasım konut satışları",
    "https://www.emlakhaberajansi.com/konut-satislari-kasimda-yuzde-114-azaldi-ipotekli-satis-artti.html"
   ],
   [
    "Emlak Haber Ajansı — Haftalık konut kredisi faizi",
    "https://www.emlakhaberajansi.com/tcmb-haftalik-konut-kredisi-faizi-yuzde-4134e-yukseldi.html"
   ],
   [
    "TCMB — Konut Fiyat Endeksi, Kasım 2026",
    "https://www.tcmb.gov.tr/wps/wcm/connect/8bbac42a-c854-4c58-8b0c-e7e55c35ec2d/KFE.pdf?MOD=AJPERES"
   ],
   [
    "Antalya Körfez — Bölgede konut fiyatı ve kira",
    "https://www.antalyakorfez.com/antalyada-ev-fiyatlari-ve-kiralar-ne-kadar-artti-rakamlar-belli-oldu"
   ],
   [
    "Resmî Gazete — Yapı müteahhitleri yönetmelik değişikliği",
    "https://www.resmigazete.gov.tr/eskiler/2026/12/20261219-2.htm"
   ],
   [
    "Hukuki Haber — Yönetmelik değişikliği metni",
    "https://www.hukukihaber.net/yapi-muteahhitlerinin-siniflandirilmasi-ve-kayitlarinin-tutulmasi-hakkinda-yonetmelikte-degisiklik-5"
   ],
   [
    "Türkgün — 20 Aralık Resmî Gazete kararları",
    "https://www.turkgun.com/gundem/20-aralik-2026-resmi-gazete-kararlari/427745"
   ],
   [
    "Antalya Körfez — Antalya Kasım konut satışları",
    "https://www.antalyakorfez.com/antalyada-konut-artti-is-yeri-ve-yabanci-satisi-dustu"
   ],
   [
    "Antalya Ekspres — Yabancıya konut satışı",
    "https://www.antalyaekspres.com.tr/konut-satislarinda-gerileme"
   ],
   [
    "Antalya Körfez — Havalimanı–Belek yolu",
    "https://www.antalyakorfez.com/antalyada-45-dakikalik-yolculuk-20-dakikaya-dusecek"
   ],
   [
    "Antalya Gündem — 458 itiraza ret",
    "https://www.antalyagundem.com.tr/antalyada-458-imar-itirazina-antalya-buyuksehirden-ret-karari"
   ],
   [
    "Antalya Gündem — Altınkale imar kararı",
    "https://www.antalyagundem.com.tr/antalyada-6-parsel-icin-flas-karar-imar-degisikligine-vize-cikmadi"
   ],
   [
    "Antalya Körfez — Doyran sit alanları",
    "https://www.antalyakorfez.com/antalyada-3-ayri-bolge-1inci-derece-arkeolojik-sit-alani-ilan-edildi"
   ],
   [
    "Antalya Körfez — Kaş sit alanı",
    "https://www.antalyakorfez.com/kasta-turistlerin-akin-ettigi-o-yer-icin-karar-cikti"
   ],
   [
    "Akdeniz Gerçek — TOKİ Antalya'da 39 arsa",
    "https://www.akdenizgercek.com.tr/antalya/toki-antalyada-7-ilcedeki-39-kamu-arsasi-22-aralikta-acik-artirmayla-satisa-cikiyor/390882"
   ],
   [
    "Memurlar.net — TOKİ müzayede koşulları",
    "https://www.memurlar.net/haber/1187400/toki-64-ilde-840-arsayi-acik-artirma-ile-satiyor.html"
   ],
   [
    "Akdeniz Gerçek — Muratpaşa vakıf ihalesi",
    "https://www.akdenizgercek.com.tr/muratpasa/antalyada-sadrazam-kuyucu-murad-pasanin-dev-tasinmazi-429-milyon-tlye-ihalede/391404"
   ],
   [
    "Hürriyet Resmî İlanlar — Manavgat Belediyesi",
    "https://www.hurriyet.com.tr/resmi-ilanlar/manavgat-belediye-baskanligi-43417685"
   ],
   [
    "Antalya Körfez — Serik kiralama ihalesi",
    "https://www.antalyakorfez.com/serik-belediyesi-14-tasinmazi-kiraya-cikariyor-ihale-tarihi-belli-oldu"
   ],
   [
    "Akdeniz Gerçek — Üç kavşak açılıyor",
    "https://www.akdenizgercek.com.tr/antalya/bakan-uraloglu-duyurdu-antalyada-uc-kavsak-birden-aciliyor/391602"
   ],
   [
    "Alomaliye — 2027 yeniden değerleme etkisi",
    "https://www.alomaliye.com/2026/11/24/yeniden-degerleme-orani-2027de-neleri-degistirecek/"
   ],
   [
    "Haberci TV — Ocak kira artışı takvimi",
    "https://www.habercitv.com.tr/ocak-2027-kira-artis-orani-ne-zaman-aciklanacak-tuik-takvimi"
   ]
  ],
  "note": "Bu içerik bilgilendirme amaçlıdır, yatırım tavsiyesi değildir. Haberler kaynaklarından özetlenmiştir."
 },
 "en": {
  "metaTitle": "ACC NEWS 21 Dec 2026: Home Sales, Prices, Builder Rules",
  "desc": "Türkiye sold 130,167 homes in November; foreign buyers took 627 in Antalya. Real prices fell 8.1%. New builder rules and Antalya tenders ahead.",
  "h1": "ACC NEWS — Weekly Real Estate Briefing",
  "dl": "21 December 2026 · By Ali Caner Can, Broker",
  "intro": "The November figures are in: sales are below last year's level and prices are rising more slowly than inflation. Antalya remains the second most popular province with foreign buyers. New licensing rules for building contractors take effect on 1 January.",
  "sections": [
   {
    "title": "This week's 3 key developments",
    "items": [
     {
      "h": "Home sales fall while mortgage-backed sales rise",
      "p": "TurkStat recorded 130,167 home sales across Türkiye in November, down 11.4% on a year earlier. Mortgage-backed sales rose 4.1% to 23,454, or 18% of the total. Borrowing is still expensive: Central Bank data put the average annual mortgage rate at 41.34% in the week of 11 December.",
      "src": [
       "TÜİK",
       "https://veriportali.tuik.gov.tr/tr/press/58349"
      ]
     },
     {
      "h": "House prices down 8.1% in real terms",
      "p": "The Central Bank's House Price Index rose 19.5% year on year in November, which is an 8.1% fall after inflation. The region covering Antalya, Burdur and Isparta also recorded a 19.5% rise, while rents for new tenants there went up 23.5%. This is a regional figure and does not replace a neighbourhood-level valuation.",
      "src": [
       "TCMB",
       "https://www.tcmb.gov.tr/wps/wcm/connect/8bbac42a-c854-4c58-8b0c-e7e55c35ec2d/KFE.pdf?MOD=AJPERES"
      ]
     },
     {
      "h": "New contractor licensing rules start on 1 January",
      "p": "Under an amendment published in the Official Gazette on 19 December, a building started with a contractor licence obtained through false documents will lose its construction permit and be sealed. Contractors who let their licence expire without renewing it will lose their current class and be moved to class H. Separately, the regulation on light steel buildings has been postponed to 1 January 2028.",
      "src": [
       "Resmî Gazete",
       "https://www.resmigazete.gov.tr/eskiler/2026/12/20261219-2.htm"
      ]
     }
    ]
   },
   {
    "title": "Antalya and the region",
    "items": [
     {
      "h": null,
      "p": "Antalya recorded 6,512 home sales in November, up from 6,230 in October. Sales to foreigners slipped from 752 to 627, with Russian citizens first at 267. The 11-month total for foreign buyers in the province is 6,072.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/antalyada-konut-artti-is-yeri-ve-yabanci-satisi-dustu"
      ]
     },
     {
      "h": null,
      "p": "Aksu Municipal Council voted unanimously to seek a public-interest decision on using about 7.9 hectares of farmland for the planned airport–Belek road. The road is intended to cut the journey from 45 to 20 minutes; ministry approvals are pending.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/antalyada-45-dakikalik-yolculuk-20-dakikaya-dusecek"
      ]
     },
     {
      "h": null,
      "p": "The Metropolitan Council rejected all 458 objections to the disaster-exposed area plan for Hisarçandır, Üçoluk and Gökdere in Konyaaltı.",
      "src": [
       "Antalya Gündem",
       "https://www.antalyagundem.com.tr/antalyada-458-imar-itirazina-antalya-buyuksehirden-ret-karari"
      ]
     },
     {
      "h": null,
      "p": "A request to rezone six plots totalling 2,885 m² in Altınkale, Döşemealtı, from residential to mixed commercial-residential use was turned down.",
      "src": [
       "Antalya Gündem",
       "https://www.antalyagundem.com.tr/antalyada-6-parsel-icin-flas-karar-imar-degisikligine-vize-cikmadi"
      ]
     },
     {
      "h": null,
      "p": "Two sites in Doyran, Konyaaltı, were registered as first-degree archaeological areas and an existing protected area was extended. A site in Çukurbağ, Kaş, was registered as third-degree. Buyers in these neighbourhoods should check the plot with the regional conservation board first.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/antalyada-3-ayri-bolge-1inci-derece-arkeolojik-sit-alani-ilan-edildi"
      ]
     }
    ]
   },
   {
    "title": "Tenders and opportunities",
    "items": [
     {
      "h": null,
      "p": "TOKİ, the state housing agency, auctions land on 22–24 December. The announced list includes 39 plots in seven Antalya districts, with the Antalya session on 22 December at 10:30. Selected plots can be bought with 25% down and 48 months to pay, and those marked in the list carry a 15% cash discount.",
      "src": [
       "Akdeniz Gerçek",
       "https://www.akdenizgercek.com.tr/antalya/toki-antalyada-7-ilcedeki-39-kamu-arsasi-22-aralikta-acik-artirmayla-satisa-cikiyor/390882"
      ]
     },
     {
      "h": null,
      "p": "The Foundations authority is offering a 35-year build-and-lease contract on about 19,031 m² in Muratpaşa. The tender is on 30 December at 11:00, with an estimated value of TRY 429.1 million. The site is intended for a private education facility and the zoning change is not yet complete.",
      "src": [
       "Akdeniz Gerçek",
       "https://www.akdenizgercek.com.tr/muratpasa/antalyada-sadrazam-kuyucu-murad-pasanin-dev-tasinmazi-429-milyon-tlye-ihalede/391404"
      ]
     },
     {
      "h": null,
      "p": "Manavgat Municipality is leasing five premises on 30 December. The largest is a restaurant in Çolaklı: five years at TRY 175,000 a month plus VAT.",
      "src": [
       "Hürriyet Resmî İlanlar",
       "https://www.hurriyet.com.tr/resmi-ilanlar/manavgat-belediye-baskanligi-43417685"
      ]
     },
     {
      "h": null,
      "p": "Serik Municipality is leasing 14 premises on 7 January, including sites in Belek, Kadriye and Boğazkent. Estimated annual rents run from TRY 60,000 to 600,000 plus VAT; applications close on 6 January at 16:00.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/serik-belediyesi-14-tasinmazi-kiraya-cikariyor-ihale-tarihi-belli-oldu"
      ]
     }
    ]
   }
  ],
  "calTitle": "Calendar (21 December – 4 January)",
  "cal": [
   [
    "22 Dec, 10:30",
    "TOKİ land auction, Antalya session"
   ],
   [
    "22 Dec, 11:00",
    "Opening of the Uncalı, Duraliler and Kocayatak junctions"
   ],
   [
    "24 Dec",
    "Central Bank weekly lending-rate data"
   ],
   [
    "30 Dec, 11:00",
    "Muratpaşa foundation property tender"
   ],
   [
    "30 Dec, 12:30",
    "Manavgat Municipality lease tenders"
   ],
   [
    "1 Jan",
    "Contractor licensing rules take effect; property tax values rise 27.83%"
   ],
   [
    "4 Jan, 10:00",
    "December inflation and the January rent-increase cap"
   ]
  ],
  "viewTitle": "ACC view",
  "view": "Only 1.5 of every 100 homes sold in Türkiye in November went to a foreign buyer. In Antalya it was nearly 10, so national averages say little about this market. Our message to sellers is simple: prices have risen, but by less than inflation, and the right asking price comes from comparable sales in the neighbourhood. Buyers have room to negotiate, although finance is costly and the sums should be done on a written bank offer. For off-plan purchases, we ask for three documents before we discuss price: the contractor's licence, the construction permit and an up-to-date title record.",
  "srcTitle": "Sources",
  "sources": [
   [
    "TÜİK — Konut ve İş Yeri Satış İstatistikleri, Kasım 2026",
    "https://veriportali.tuik.gov.tr/tr/press/58349"
   ],
   [
    "Emlak Haber Ajansı — Kasım konut satışları",
    "https://www.emlakhaberajansi.com/konut-satislari-kasimda-yuzde-114-azaldi-ipotekli-satis-artti.html"
   ],
   [
    "Emlak Haber Ajansı — Haftalık konut kredisi faizi",
    "https://www.emlakhaberajansi.com/tcmb-haftalik-konut-kredisi-faizi-yuzde-4134e-yukseldi.html"
   ],
   [
    "TCMB — Konut Fiyat Endeksi, Kasım 2026",
    "https://www.tcmb.gov.tr/wps/wcm/connect/8bbac42a-c854-4c58-8b0c-e7e55c35ec2d/KFE.pdf?MOD=AJPERES"
   ],
   [
    "Antalya Körfez — Bölgede konut fiyatı ve kira",
    "https://www.antalyakorfez.com/antalyada-ev-fiyatlari-ve-kiralar-ne-kadar-artti-rakamlar-belli-oldu"
   ],
   [
    "Resmî Gazete — Yapı müteahhitleri yönetmelik değişikliği",
    "https://www.resmigazete.gov.tr/eskiler/2026/12/20261219-2.htm"
   ],
   [
    "Hukuki Haber — Yönetmelik değişikliği metni",
    "https://www.hukukihaber.net/yapi-muteahhitlerinin-siniflandirilmasi-ve-kayitlarinin-tutulmasi-hakkinda-yonetmelikte-degisiklik-5"
   ],
   [
    "Türkgün — 20 Aralık Resmî Gazete kararları",
    "https://www.turkgun.com/gundem/20-aralik-2026-resmi-gazete-kararlari/427745"
   ],
   [
    "Antalya Körfez — Antalya Kasım konut satışları",
    "https://www.antalyakorfez.com/antalyada-konut-artti-is-yeri-ve-yabanci-satisi-dustu"
   ],
   [
    "Antalya Ekspres — Yabancıya konut satışı",
    "https://www.antalyaekspres.com.tr/konut-satislarinda-gerileme"
   ],
   [
    "Antalya Körfez — Havalimanı–Belek yolu",
    "https://www.antalyakorfez.com/antalyada-45-dakikalik-yolculuk-20-dakikaya-dusecek"
   ],
   [
    "Antalya Gündem — 458 itiraza ret",
    "https://www.antalyagundem.com.tr/antalyada-458-imar-itirazina-antalya-buyuksehirden-ret-karari"
   ],
   [
    "Antalya Gündem — Altınkale imar kararı",
    "https://www.antalyagundem.com.tr/antalyada-6-parsel-icin-flas-karar-imar-degisikligine-vize-cikmadi"
   ],
   [
    "Antalya Körfez — Doyran sit alanları",
    "https://www.antalyakorfez.com/antalyada-3-ayri-bolge-1inci-derece-arkeolojik-sit-alani-ilan-edildi"
   ],
   [
    "Antalya Körfez — Kaş sit alanı",
    "https://www.antalyakorfez.com/kasta-turistlerin-akin-ettigi-o-yer-icin-karar-cikti"
   ],
   [
    "Akdeniz Gerçek — TOKİ Antalya'da 39 arsa",
    "https://www.akdenizgercek.com.tr/antalya/toki-antalyada-7-ilcedeki-39-kamu-arsasi-22-aralikta-acik-artirmayla-satisa-cikiyor/390882"
   ],
   [
    "Memurlar.net — TOKİ müzayede koşulları",
    "https://www.memurlar.net/haber/1187400/toki-64-ilde-840-arsayi-acik-artirma-ile-satiyor.html"
   ],
   [
    "Akdeniz Gerçek — Muratpaşa vakıf ihalesi",
    "https://www.akdenizgercek.com.tr/muratpasa/antalyada-sadrazam-kuyucu-murad-pasanin-dev-tasinmazi-429-milyon-tlye-ihalede/391404"
   ],
   [
    "Hürriyet Resmî İlanlar — Manavgat Belediyesi",
    "https://www.hurriyet.com.tr/resmi-ilanlar/manavgat-belediye-baskanligi-43417685"
   ],
   [
    "Antalya Körfez — Serik kiralama ihalesi",
    "https://www.antalyakorfez.com/serik-belediyesi-14-tasinmazi-kiraya-cikariyor-ihale-tarihi-belli-oldu"
   ],
   [
    "Akdeniz Gerçek — Üç kavşak açılıyor",
    "https://www.akdenizgercek.com.tr/antalya/bakan-uraloglu-duyurdu-antalyada-uc-kavsak-birden-aciliyor/391602"
   ],
   [
    "Alomaliye — 2027 yeniden değerleme etkisi",
    "https://www.alomaliye.com/2026/11/24/yeniden-degerleme-orani-2027de-neleri-degistirecek/"
   ],
   [
    "Haberci TV — Ocak kira artışı takvimi",
    "https://www.habercitv.com.tr/ocak-2027-kira-artis-orani-ne-zaman-aciklanacak-tuik-takvimi"
   ]
  ],
  "note": "For information only; not investment advice. News items are summarised from the sources listed."
 },
 "ru": {
  "metaTitle": "ACC NEWS 21.12.2026: продажи, цены, застройщики",
  "desc": "В ноябре в Турции продано 130 167 квартир и домов, иностранцам в Анталии — 627. Реальные цены снизились на 8,1%. Новые правила и торги.",
  "h1": "ACC NEWS — недельный обзор рынка недвижимости",
  "dl": "21 декабря 2026 · Автор: Али Джанер Джан, брокер",
  "intro": "Вышли данные за ноябрь: продажи ниже прошлогодних, а цены растут медленнее инфляции. Анталия по-прежнему занимает второе место в стране по спросу иностранцев. С 1 января начинают действовать новые правила лицензирования застройщиков.",
  "sections": [
   {
    "title": "3 главных события недели",
    "items": [
     {
      "h": "Продажи жилья снизились, ипотечные сделки выросли",
      "p": "По данным TÜİK, в ноябре в Турции продано 130 167 объектов жилья — на 11,4% меньше, чем годом ранее. Число ипотечных сделок выросло на 4,1%, до 23 454, это 18% всех продаж. Кредиты остаются дорогими: по данным ЦБ, средняя годовая ставка по ипотеке за неделю до 11 декабря составила 41,34%.",
      "src": [
       "TÜİK",
       "https://veriportali.tuik.gov.tr/tr/press/58349"
      ]
     },
     {
      "h": "Цены на жильё снизились на 8,1% в реальном выражении",
      "p": "Индекс цен на жильё ЦБ Турции в ноябре вырос на 19,5% за год, но с учётом инфляции снизился на 8,1%. В регионе Анталия — Бурдур — Ыспарта рост также составил 19,5%, а аренда для новых жильцов подорожала на 23,5%. Это региональный показатель, он не заменяет оценку по конкретному району.",
      "src": [
       "TCMB",
       "https://www.tcmb.gov.tr/wps/wcm/connect/8bbac42a-c854-4c58-8b0c-e7e55c35ec2d/KFE.pdf?MOD=AJPERES"
      ]
     },
     {
      "h": "С 1 января меняются правила для застройщиков",
      "p": "Согласно поправкам, опубликованным в «Официальной газете» 19 декабря, если лицензия застройщика получена по подложным документам, разрешение на начатое по ней строительство аннулируют, а объект опечатают. Застройщик, не продливший лицензию вовремя, лишится текущей категории и будет переведён в группу H. Регламент по зданиям из лёгких стальных конструкций отложен до 1 января 2028 года.",
      "src": [
       "Resmî Gazete",
       "https://www.resmigazete.gov.tr/eskiler/2026/12/20261219-2.htm"
      ]
     }
    ]
   },
   {
    "title": "Анталия и регион",
    "items": [
     {
      "h": null,
      "p": "В ноябре в Анталии продано 6 512 объектов жилья против 6 230 в октябре. Продажи иностранцам снизились с 752 до 627; на первом месте граждане России — 267 сделок. За 11 месяцев иностранцы купили в провинции 6 072 объекта.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/antalyada-konut-artti-is-yeri-ve-yabanci-satisi-dustu"
      ]
     },
     {
      "h": null,
      "p": "Муниципальный совет Аксу единогласно решил запросить признание общественной пользы для использования около 7,9 га сельхозземель под дорогу аэропорт — Белек. Время в пути планируют сократить с 45 до 20 минут; одобрение министерств ещё не получено.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/antalyada-45-dakikalik-yolculuk-20-dakikaya-dusecek"
      ]
     },
     {
      "h": null,
      "p": "Городской совет отклонил все 458 возражений против плана зоны риска стихийных бедствий в Хисарчандыре, Учолуке и Гёкдере (Коньяалты).",
      "src": [
       "Antalya Gündem",
       "https://www.antalyagundem.com.tr/antalyada-458-imar-itirazina-antalya-buyuksehirden-ret-karari"
      ]
     },
     {
      "h": null,
      "p": "В Алтынкале (Дёшемеалты) отказано в переводе шести участков общей площадью 2 885 м² из жилой зоны в торгово-жилую.",
      "src": [
       "Antalya Gündem",
       "https://www.antalyagundem.com.tr/antalyada-6-parsel-icin-flas-karar-imar-degisikligine-vize-cikmadi"
      ]
     },
     {
      "h": null,
      "p": "В Дойране (Коньяалты) два участка местности признаны археологической зоной 1-й степени, границы ещё одной зоны расширены. В Чукурбаге (Каш) зарегистрирована зона 3-й степени. Перед сделкой в этих районах статус участка следует уточнить в региональном совете по охране наследия.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/antalyada-3-ayri-bolge-1inci-derece-arkeolojik-sit-alani-ilan-edildi"
      ]
     }
    ]
   },
   {
    "title": "Торги и возможности",
    "items": [
     {
      "h": null,
      "p": "22–24 декабря госагентство TOKİ проводит аукцион земельных участков. В объявленном списке 39 участков в семи районах Анталии, сессия по Анталии — 22 декабря в 10:30. Для отдельных лотов доступны первый взнос 25% и рассрочка на 48 месяцев, для отмеченных в списке — скидка 15% при полной оплате.",
      "src": [
       "Akdeniz Gerçek",
       "https://www.akdenizgercek.com.tr/antalya/toki-antalyada-7-ilcedeki-39-kamu-arsasi-22-aralikta-acik-artirmayla-satisa-cikiyor/390882"
      ]
     },
     {
      "h": null,
      "p": "Управление вакуфов сдаёт около 19 031 м² в Муратпаше на 35 лет с условием строительства. Торги — 30 декабря в 11:00, оценочная стоимость 429,1 млн лир. Участок предназначен для частного образовательного учреждения, изменение плана застройки ещё не завершено.",
      "src": [
       "Akdeniz Gerçek",
       "https://www.akdenizgercek.com.tr/muratpasa/antalyada-sadrazam-kuyucu-murad-pasanin-dev-tasinmazi-429-milyon-tlye-ihalede/391404"
      ]
     },
     {
      "h": null,
      "p": "Муниципалитет Манавгата 30 декабря сдаёт в аренду пять объектов. Крупнейший — ресторан в Чолаклы: 5 лет, 175 000 лир в месяц плюс НДС.",
      "src": [
       "Hürriyet Resmî İlanlar",
       "https://www.hurriyet.com.tr/resmi-ilanlar/manavgat-belediye-baskanligi-43417685"
      ]
     },
     {
      "h": null,
      "p": "Муниципалитет Серика 7 января сдаёт в аренду 14 объектов, в том числе в Белеке, Кадрие и Богазкенте. Оценочная годовая аренда — от 60 000 до 600 000 лир плюс НДС, приём заявок до 16:00 6 января.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/serik-belediyesi-14-tasinmazi-kiraya-cikariyor-ihale-tarihi-belli-oldu"
      ]
     }
    ]
   }
  ],
  "calTitle": "Календарь (21 декабря – 4 января)",
  "cal": [
   [
    "22 дек., 10:30",
    "аукцион TOKİ, сессия по Анталии"
   ],
   [
    "22 дек., 11:00",
    "открытие развязок Унджалы, Дуралилер и Коджаятак"
   ],
   [
    "24 дек.",
    "еженедельные данные ЦБ по кредитным ставкам"
   ],
   [
    "30 дек., 11:00",
    "торги по объекту вакуфов в Муратпаше"
   ],
   [
    "30 дек., 12:30",
    "торги муниципалитета Манавгата по аренде"
   ],
   [
    "1 янв.",
    "вступают в силу правила лицензирования застройщиков; налоговая стоимость недвижимости растёт на 27,83%"
   ],
   [
    "4 янв., 10:00",
    "инфляция за декабрь и предельный рост аренды на январь"
   ]
  ],
  "viewTitle": "Мнение ACC",
  "view": "В ноябре из каждых 100 проданных в Турции объектов жилья иностранцам досталось лишь 1,5, а в Анталии — почти 10. Поэтому судить об Анталии по средним цифрам по стране нельзя. Продавцам мы говорим прямо: цены выросли, но отстали от инфляции, и стартовую цену должны определять сопоставимые сделки в районе, а не ожидания. У покупателей есть пространство для торга, однако кредит дорогой, и считать нужно по письменному предложению банка. При покупке на стадии строительства мы до разговора о цене запрашиваем три документа: лицензию застройщика, разрешение на строительство и свежую выписку из тапу.",
  "srcTitle": "Источники",
  "sources": [
   [
    "TÜİK — Konut ve İş Yeri Satış İstatistikleri, Kasım 2026",
    "https://veriportali.tuik.gov.tr/tr/press/58349"
   ],
   [
    "Emlak Haber Ajansı — Kasım konut satışları",
    "https://www.emlakhaberajansi.com/konut-satislari-kasimda-yuzde-114-azaldi-ipotekli-satis-artti.html"
   ],
   [
    "Emlak Haber Ajansı — Haftalık konut kredisi faizi",
    "https://www.emlakhaberajansi.com/tcmb-haftalik-konut-kredisi-faizi-yuzde-4134e-yukseldi.html"
   ],
   [
    "TCMB — Konut Fiyat Endeksi, Kasım 2026",
    "https://www.tcmb.gov.tr/wps/wcm/connect/8bbac42a-c854-4c58-8b0c-e7e55c35ec2d/KFE.pdf?MOD=AJPERES"
   ],
   [
    "Antalya Körfez — Bölgede konut fiyatı ve kira",
    "https://www.antalyakorfez.com/antalyada-ev-fiyatlari-ve-kiralar-ne-kadar-artti-rakamlar-belli-oldu"
   ],
   [
    "Resmî Gazete — Yapı müteahhitleri yönetmelik değişikliği",
    "https://www.resmigazete.gov.tr/eskiler/2026/12/20261219-2.htm"
   ],
   [
    "Hukuki Haber — Yönetmelik değişikliği metni",
    "https://www.hukukihaber.net/yapi-muteahhitlerinin-siniflandirilmasi-ve-kayitlarinin-tutulmasi-hakkinda-yonetmelikte-degisiklik-5"
   ],
   [
    "Türkgün — 20 Aralık Resmî Gazete kararları",
    "https://www.turkgun.com/gundem/20-aralik-2026-resmi-gazete-kararlari/427745"
   ],
   [
    "Antalya Körfez — Antalya Kasım konut satışları",
    "https://www.antalyakorfez.com/antalyada-konut-artti-is-yeri-ve-yabanci-satisi-dustu"
   ],
   [
    "Antalya Ekspres — Yabancıya konut satışı",
    "https://www.antalyaekspres.com.tr/konut-satislarinda-gerileme"
   ],
   [
    "Antalya Körfez — Havalimanı–Belek yolu",
    "https://www.antalyakorfez.com/antalyada-45-dakikalik-yolculuk-20-dakikaya-dusecek"
   ],
   [
    "Antalya Gündem — 458 itiraza ret",
    "https://www.antalyagundem.com.tr/antalyada-458-imar-itirazina-antalya-buyuksehirden-ret-karari"
   ],
   [
    "Antalya Gündem — Altınkale imar kararı",
    "https://www.antalyagundem.com.tr/antalyada-6-parsel-icin-flas-karar-imar-degisikligine-vize-cikmadi"
   ],
   [
    "Antalya Körfez — Doyran sit alanları",
    "https://www.antalyakorfez.com/antalyada-3-ayri-bolge-1inci-derece-arkeolojik-sit-alani-ilan-edildi"
   ],
   [
    "Antalya Körfez — Kaş sit alanı",
    "https://www.antalyakorfez.com/kasta-turistlerin-akin-ettigi-o-yer-icin-karar-cikti"
   ],
   [
    "Akdeniz Gerçek — TOKİ Antalya'da 39 arsa",
    "https://www.akdenizgercek.com.tr/antalya/toki-antalyada-7-ilcedeki-39-kamu-arsasi-22-aralikta-acik-artirmayla-satisa-cikiyor/390882"
   ],
   [
    "Memurlar.net — TOKİ müzayede koşulları",
    "https://www.memurlar.net/haber/1187400/toki-64-ilde-840-arsayi-acik-artirma-ile-satiyor.html"
   ],
   [
    "Akdeniz Gerçek — Muratpaşa vakıf ihalesi",
    "https://www.akdenizgercek.com.tr/muratpasa/antalyada-sadrazam-kuyucu-murad-pasanin-dev-tasinmazi-429-milyon-tlye-ihalede/391404"
   ],
   [
    "Hürriyet Resmî İlanlar — Manavgat Belediyesi",
    "https://www.hurriyet.com.tr/resmi-ilanlar/manavgat-belediye-baskanligi-43417685"
   ],
   [
    "Antalya Körfez — Serik kiralama ihalesi",
    "https://www.antalyakorfez.com/serik-belediyesi-14-tasinmazi-kiraya-cikariyor-ihale-tarihi-belli-oldu"
   ],
   [
    "Akdeniz Gerçek — Üç kavşak açılıyor",
    "https://www.akdenizgercek.com.tr/antalya/bakan-uraloglu-duyurdu-antalyada-uc-kavsak-birden-aciliyor/391602"
   ],
   [
    "Alomaliye — 2027 yeniden değerleme etkisi",
    "https://www.alomaliye.com/2026/11/24/yeniden-degerleme-orani-2027de-neleri-degistirecek/"
   ],
   [
    "Haberci TV — Ocak kira artışı takvimi",
    "https://www.habercitv.com.tr/ocak-2027-kira-artis-orani-ne-zaman-aciklanacak-tuik-takvimi"
   ]
  ],
  "note": "Материал носит информационный характер и не является инвестиционной рекомендацией. Новости кратко изложены по источникам."
 }
} },
  { date: '2026-11-25', ...{
 "tr": {
  "metaTitle": "ACC NEWS 25 Kasım 2026: Reel Fiyat Kaybı ve Antalya Ruhsat Verisi",
  "desc": "Konut ilan fiyatları reelde yıllık %9 düştü, ilanlar 58,6 gün bekliyor. Antalya'da 3. çeyrekte 8.733 daireye ruhsat, 7.604 daireye iskân verildi.",
  "h1": "ACC NEWS — Günün Haberi",
  "dl": "25 Kasım 2026 · Hazırlayan: Ali Caner Can, Broker",
  "intro": "İş ortaklarımız ve müşterilerimiz için bugünün iki önemli gelişmesini kısa, kaynaklı ve yorumlu olarak derledik. Ayrıntılı analiz blogumuzda.",
  "sections": [
   {
    "title": "Günün 2 kritik gelişmesi",
    "items": [
     {
      "h": "Satılık konutta reel fiyat kaybı hızlandı, ilanlar 58,6 gün yayında",
      "p": "BETAM'ın sahibinden.com ilan verisine dayanan Ekim raporuna göre Türkiye'de ortalama ilan fiyatı 47.179 TL/m² oldu. Nominal yıllık artış %18'e geriledi (Eylül %19,6); enflasyondan arındırıldığında fiyatlar yıllık %9 düştü (Eylül −%7,8). İlanların yayında kalma süresi Ağustos'ta 54,2, Eylül'de 57,6 gündü, Ekim'de 58,6 güne çıktı. Talep endeksi aylık %2,9 geriledi.",
      "src": [
       "EmlakDream / BETAM",
       "https://www.emlakdream.com/satilik-konutta-reel-fiyat-kaybi-yeniden-hizlandi-ilanlarin-yayinda-kalma-suresi-58-6-gune-cikti/"
      ]
     },
     {
      "h": "Antalya'da üç ayda 8.733 daireye ruhsat, 7.604 daireye iskân",
      "p": "TÜİK'in Temmuz–Eylül 2026 yapı izin istatistiklerine göre Antalya'da 8.733 daire için yapı ruhsatı, 7.604 daire için yapı kullanma izni verildi. Türkiye genelinde ruhsat verilen daire sayısı yıllık yalnızca %1,6 artarken iskân alan daire sayısı %21,1 arttı: teslimatlar hızlı, yeni başlangıçlar yavaş. TÜİK'in Kasım inşaat güven endeksi de aylık %3,8 düşüşle 80,2'ye indi.",
      "src": [
       "Akdeniz Gerçek / TÜİK",
       "https://www.akdenizgercek.com.tr/ekonomi/antalyada-2026nin-ucuncu-ceyreginde-8-bin-733-daireye-yapi-ruhsati-verildi/389913"
      ]
     }
    ]
   },
   {
    "title": "Antalya ve bölge",
    "items": [
     {
      "h": null,
      "p": "Döşemealtı Altınkale'de 25 bin m² ticaret alanında 70 bin m² inşaat alanlı, 90 mağazalı ve 730 araçlık otoparklı bir AVM projesi için ÇED süreci başlatıldı. Bu aşama onay ya da inşaat başlangıcı anlamına gelmiyor; bölgedeki konut değerlemesi açısından izlenecek bir gelişme.",
      "src": [
       "Akdeniz Gerçek",
       "https://www.akdenizgercek.com.tr/dosemealti/antalya-dosemealtina-dev-alisveris-merkezi-geliyor/389909"
      ]
     }
    ]
   },
   {
    "title": "Kısa kısa",
    "items": [
     {
      "h": null,
      "p": "TCMB kredi kartı referans faizini %3,11'den %2,94'e indirdi; 30 bin TL altı borçta azami akdi faiz 1 Aralık'tan itibaren %3,08 olacak.",
      "src": [
       "Memurlar.net / AA",
       "https://www.memurlar.net/haber/1185079/kredi-karti-azami-akdi-faiz-orani-yuzde-3-08-e-indirildi.html"
      ]
     },
     {
      "h": null,
      "p": "Emlak vergisi 2. taksitinde son ödeme günü 30 Kasım; süresinde ödenmeyen tutara aylık %3,7 gecikme zammı uygulanıyor.",
      "src": [
       "Yeni Asır",
       "https://www.yeniasir.com.tr/gundem/2026/11/25/emlak-vergisinde-son-hafta"
      ]
     }
    ]
   }
  ],
  "calTitle": "Takvim",
  "cal": [
   [
    "26 Kasım",
    "TCMB haftalık kredi faizi ve BDDK verileri"
   ],
   [
    "27 Kasım",
    "TCMB Finansal İstikrar Raporu"
   ],
   [
    "30 Kasım",
    "Emlak vergisi 2. taksit son gün"
   ],
   [
    "3 Aralık",
    "Kasım enflasyonu ve Aralık kira artış tavanı"
   ],
   [
    "10 Aralık",
    "TCMB PPK faiz kararı"
   ]
  ],
  "viewTitle": "İş ortağı notu",
  "view": "Satıcıya: İlanlar her ay biraz daha uzun bekliyor; piyasanın üzerinde fiyatlanan ilan iki ayı rahatça geçer. İlk 30 günde emsale dayalı doğru fiyatla çıkmak, sonradan indirim yapmaktan daha az kaybettirir. Alıcıya: Fiyatlar enflasyonun altında artıyor, pazarlık payı geçen yıla göre daha geniş ve Antalya'da iskânlı hazır stok bol; krediyle alacak müşteriye bu stok öncelikli gösterilmeli. Yabancı alıcıya: TL bazında reel düşüş, döviz bazında alım avantajı olarak anlatılabilir; bunun Türkiye ortalaması olduğu belirtilmeli. Yatırımcıya: Yeni ruhsatların zayıf seyri, 2027–2028'de arzın sınırlı kalabileceğine işaret ediyor; kesin fiyat öngörüsü değil, izlenecek bir eğilim.",
  "srcTitle": "Kaynaklar",
  "sources": [
   [
    "ACC HOMES Blog: Antalya Konut Piyasası Kasım 2026",
    "https://acchomesantalya.com/blog/antalya-konut-piyasasi-kasim-2026/"
   ],
   [
    "EmlakDream / BETAM",
    "https://www.emlakdream.com/satilik-konutta-reel-fiyat-kaybi-yeniden-hizlandi-ilanlarin-yayinda-kalma-suresi-58-6-gune-cikti/"
   ],
   [
    "Akdeniz Gerçek / TÜİK",
    "https://www.akdenizgercek.com.tr/ekonomi/antalyada-2026nin-ucuncu-ceyreginde-8-bin-733-daireye-yapi-ruhsati-verildi/389913"
   ],
   [
    "EmlakDream / TÜİK güven",
    "https://www.emlakdream.com/insaat-sektoru-guven-endeksi-kasim-ayinda-yuzde-3-8-azaldi/"
   ],
   [
    "Akdeniz Gerçek / Döşemealtı AVM",
    "https://www.akdenizgercek.com.tr/dosemealti/antalya-dosemealtina-dev-alisveris-merkezi-geliyor/389909"
   ],
   [
    "Memurlar.net / AA",
    "https://www.memurlar.net/haber/1185079/kredi-karti-azami-akdi-faiz-orani-yuzde-3-08-e-indirildi.html"
   ],
   [
    "Yeni Asır",
    "https://www.yeniasir.com.tr/gundem/2026/11/25/emlak-vergisinde-son-hafta"
   ]
  ],
  "note": "Bu sayfa bilgilendirme amaçlıdır, yatırım ve hukuki tavsiye değildir. Haberler kaynaklarından özetlenmiştir."
 },
 "en": {
  "metaTitle": "ACC NEWS 25 Nov 2026: Real Price Decline, Antalya Permits",
  "desc": "Home asking prices fell 9% in real terms; listings now stay 58.6 days. Antalya issued permits for 8,733 homes and occupancy permits for 7,604 in Q3.",
  "h1": "ACC NEWS — News of the Day",
  "dl": "25 November 2026 · By Ali Caner Can, Broker",
  "intro": "Two developments that matter today for our partners and clients, summarised with sources and our view. Full analysis on our blog.",
  "sections": [
   {
    "title": "Two key developments",
    "items": [
     {
      "h": "Real home prices fall faster; listings stay online 58.6 days",
      "p": "According to BETAM's October report based on sahibinden.com listings, the average asking price in Turkey was TRY 47,179 per m². Nominal annual growth eased to 18% (September: 19.6%); adjusted for inflation, prices fell 9% year on year (September: −7.8%). Average time on market rose from 54.2 days in August and 57.6 in September to 58.6 days in October. The demand index fell 2.9% month on month.",
      "src": [
       "EmlakDream / BETAM",
       "https://www.emlakdream.com/satilik-konutta-reel-fiyat-kaybi-yeniden-hizlandi-ilanlarin-yayinda-kalma-suresi-58-6-gune-cikti/"
      ]
     },
     {
      "h": "Antalya: construction permits for 8,733 homes, occupancy permits for 7,604 in three months",
      "p": "TurkStat's building permit statistics for July–September 2026 show 8,733 dwellings receiving construction permits and 7,604 receiving occupancy permits in Antalya. Nationally, dwellings with construction permits rose only 1.6% year on year, while those with occupancy permits rose 21.1%: completions are fast, new starts slow. TurkStat's construction confidence index fell 3.8% in November to 80.2.",
      "src": [
       "Akdeniz Gerçek / TurkStat",
       "https://www.akdenizgercek.com.tr/ekonomi/antalyada-2026nin-ucuncu-ceyreginde-8-bin-733-daireye-yapi-ruhsati-verildi/389913"
      ]
     }
    ]
   },
   {
    "title": "Antalya and the region",
    "items": [
     {
      "h": null,
      "p": "An environmental impact (ÇED) process has started for a shopping mall project in Altınkale, Döşemealtı: 70,000 m² of construction on a 25,000 m² commercial plot, 90 shops and 730 parking spaces. This stage is not an approval or a construction start.",
      "src": [
       "Akdeniz Gerçek",
       "https://www.akdenizgercek.com.tr/dosemealti/antalya-dosemealtina-dev-alisveris-merkezi-geliyor/389909"
      ]
     }
    ]
   },
   {
    "title": "In brief",
    "items": [
     {
      "h": null,
      "p": "The Central Bank cut the credit card reference rate from 3.11% to 2.94%; the maximum contractual rate for balances under TRY 30,000 will be 3.08% from 1 December.",
      "src": [
       "Memurlar.net / AA",
       "https://www.memurlar.net/haber/1185079/kredi-karti-azami-akdi-faiz-orani-yuzde-3-08-e-indirildi.html"
      ]
     }
    ]
   }
  ],
  "calTitle": "Calendar",
  "cal": [
   [
    "26 Nov",
    "Central Bank weekly loan rates, BDDK data"
   ],
   [
    "27 Nov",
    "Central Bank Financial Stability Report"
   ],
   [
    "30 Nov",
    "Property tax 2nd instalment deadline"
   ],
   [
    "3 Dec",
    "November inflation and December rent cap"
   ],
   [
    "10 Dec",
    "Central Bank rate decision"
   ]
  ],
  "viewTitle": "Partner note",
  "view": "Sellers: listings are staying online longer each month, and an overpriced home can easily sit for over two months. Pricing correctly from comparables in the first 30 days costs less than cutting later. Buyers: prices are rising below inflation, there is more room to negotiate than last year, and ready homes with occupancy permits are widely available in Antalya. Foreign buyers: the real decline in lira prices can be an advantage when buying in foreign currency; note that this is a national average. Investors: weak growth in new permits points to limited supply in 2027–2028; a trend to watch, not a price forecast.",
  "srcTitle": "Sources",
  "sources": [
   [
    "ACC HOMES Blog: Antalya Housing Market November 2026",
    "https://acchomesantalya.com/en/blog/antalya-konut-piyasasi-kasim-2026/"
   ],
   [
    "EmlakDream / BETAM",
    "https://www.emlakdream.com/satilik-konutta-reel-fiyat-kaybi-yeniden-hizlandi-ilanlarin-yayinda-kalma-suresi-58-6-gune-cikti/"
   ],
   [
    "Akdeniz Gerçek / TurkStat",
    "https://www.akdenizgercek.com.tr/ekonomi/antalyada-2026nin-ucuncu-ceyreginde-8-bin-733-daireye-yapi-ruhsati-verildi/389913"
   ],
   [
    "EmlakDream / TurkStat confidence",
    "https://www.emlakdream.com/insaat-sektoru-guven-endeksi-kasim-ayinda-yuzde-3-8-azaldi/"
   ],
   [
    "Akdeniz Gerçek / Döşemealtı mall",
    "https://www.akdenizgercek.com.tr/dosemealti/antalya-dosemealtina-dev-alisveris-merkezi-geliyor/389909"
   ],
   [
    "Memurlar.net / AA",
    "https://www.memurlar.net/haber/1185079/kredi-karti-azami-akdi-faiz-orani-yuzde-3-08-e-indirildi.html"
   ]
  ],
  "note": "This page is for information only and is not investment or legal advice. News items are summarised from their sources."
 },
 "ru": {
  "metaTitle": "ACC NEWS 25.11.2026: реальное снижение цен, разрешения в Анталии",
  "desc": "Цены предложения жилья снизились на 9% в реальном выражении, объявления висят 58,6 дня. В Анталии за III квартал — разрешения на 8 733 квартиры.",
  "h1": "ACC NEWS — новость дня",
  "dl": "25 ноября 2026 · Автор: Али Джанер Джан, брокер",
  "intro": "Два важных события дня для наших партнёров и клиентов — кратко, с источниками и нашим комментарием. Подробный разбор — в нашем блоге.",
  "sections": [
   {
    "title": "Два ключевых события",
    "items": [
     {
      "h": "Реальное снижение цен на жильё ускорилось, объявления висят 58,6 дня",
      "p": "По октябрьскому отчёту BETAM на основе объявлений sahibinden.com, средняя цена предложения в Турции составила 47 179 лир за м². Номинальный рост за год замедлился до 18% (сентябрь: 19,6%); с учётом инфляции цены снизились на 9% (сентябрь: −7,8%). Средний срок экспозиции вырос с 54,2 дня в августе и 57,6 в сентябре до 58,6 дня в октябре. Индекс спроса снизился на 2,9% за месяц.",
      "src": [
       "EmlakDream / BETAM",
       "https://www.emlakdream.com/satilik-konutta-reel-fiyat-kaybi-yeniden-hizlandi-ilanlarin-yayinda-kalma-suresi-58-6-gune-cikti/"
      ]
     },
     {
      "h": "Анталия: за три месяца разрешения на строительство 8 733 квартир и на ввод 7 604",
      "p": "По данным TÜİK за июль–сентябрь 2026 года, в Анталии выдано разрешений на строительство 8 733 квартир и на ввод в эксплуатацию (искан) 7 604 квартир. По Турции число квартир с разрешением на строительство выросло за год лишь на 1,6%, а с разрешением на ввод — на 21,1%. Индекс доверия в строительстве в ноябре снизился на 3,8%, до 80,2.",
      "src": [
       "Akdeniz Gerçek / TÜİK",
       "https://www.akdenizgercek.com.tr/ekonomi/antalyada-2026nin-ucuncu-ceyreginde-8-bin-733-daireye-yapi-ruhsati-verildi/389913"
      ]
     }
    ]
   },
   {
    "title": "Анталия и регион",
    "items": [
     {
      "h": null,
      "p": "В Алтынкале (Дёшемеалты) начата процедура экологической экспертизы (ÇED) проекта торгового центра: 70 000 м² строительной площади, 90 магазинов, 730 парковочных мест. Это не одобрение и не начало строительства.",
      "src": [
       "Akdeniz Gerçek",
       "https://www.akdenizgercek.com.tr/dosemealti/antalya-dosemealtina-dev-alisveris-merkezi-geliyor/389909"
      ]
     }
    ]
   }
  ],
  "calTitle": "Календарь",
  "cal": [
   [
    "26 нояб.",
    "Еженедельные ставки по кредитам ЦБ, данные BDDK"
   ],
   [
    "27 нояб.",
    "Отчёт ЦБ о финансовой стабильности"
   ],
   [
    "3 дек.",
    "Инфляция за ноябрь и лимит роста аренды"
   ],
   [
    "10 дек.",
    "Решение ЦБ по ставке"
   ]
  ],
  "viewTitle": "Комментарий для партнёров",
  "view": "Продавцам: объявления висят всё дольше, а квартира с завышенной ценой легко провисит больше двух месяцев. Правильная цена по сравнимым объектам в первые 30 дней обходится дешевле последующего снижения. Покупателям: цены растут медленнее инфляции, возможностей для торга больше, чем год назад, готового жилья с исканом в Анталии много. Иностранным покупателям: реальное снижение цен в лирах — преимущество при покупке за валюту; это среднее по стране. Инвесторам: слабый рост новых разрешений указывает на ограниченное предложение в 2027–2028 годах — тренд, а не прогноз цен.",
  "srcTitle": "Источники",
  "sources": [
   [
    "Блог ACC HOMES: рынок жилья Анталии, ноябрь 2026",
    "https://acchomesantalya.com/ru/blog/antalya-konut-piyasasi-kasim-2026/"
   ],
   [
    "EmlakDream / BETAM",
    "https://www.emlakdream.com/satilik-konutta-reel-fiyat-kaybi-yeniden-hizlandi-ilanlarin-yayinda-kalma-suresi-58-6-gune-cikti/"
   ],
   [
    "Akdeniz Gerçek / TÜİK",
    "https://www.akdenizgercek.com.tr/ekonomi/antalyada-2026nin-ucuncu-ceyreginde-8-bin-733-daireye-yapi-ruhsati-verildi/389913"
   ],
   [
    "EmlakDream / TÜİK",
    "https://www.emlakdream.com/insaat-sektoru-guven-endeksi-kasim-ayinda-yuzde-3-8-azaldi/"
   ],
   [
    "Akdeniz Gerçek / ТЦ Дёшемеалты",
    "https://www.akdenizgercek.com.tr/dosemealti/antalya-dosemealtina-dev-alisveris-merkezi-geliyor/389909"
   ]
  ],
  "note": "Материал носит информационный характер и не является инвестиционной или юридической консультацией. Новости кратко изложены по источникам."
 }
} },
  { date: '2026-11-18', ...{
 "tr": {
  "metaTitle": "ACC NEWS 18 Kasım 2026: İkamet Kararı ve Ekim Satışları",
  "desc": "Yabancı yatırımcıya 150 bin $ ile 3 yıl, 200 bin $ ile 5 yıl ikamet izni yürürlükte. Ekim'de konut satışları %23,3 düştü, Antalya'da yabancıya satış arttı.",
  "h1": "ACC NEWS — Günün Haberi",
  "dl": "18 Kasım 2026 · Hazırlayan: Ali Caner Can, Broker",
  "intro": "İş ortaklarımız ve müşterilerimiz için bugünün iki önemli gelişmesini kısa, kaynaklı ve yorumlu olarak derledik.",
  "sections": [
   {
    "title": "Günün 2 kritik gelişmesi",
    "items": [
     {
      "h": "Yabancı yatırımcıya 150 bin dolara 3 yıl, 200 bin dolara 5 yıl ikamet izni",
      "p": "18 Kasım 2026 tarihli Resmi Gazete'de yayımlanan Cumhurbaşkanı Kararı aynı gün yürürlüğe girdi. Banka mevduatı, devlet borçlanma araçları, gayrimenkul yatırım fonu ve girişim sermayesi fonu payları ile bireysel emekliliğe en az 150 bin dolar yatıran yabancıya 3 yıla, 200 bin dolar yatırana 5 yıla kadar ikamet izni verilebilecek; yatırımın izin süresinin en az yarısı boyunca tutulması gerekiyor. Haberlere göre doğrudan konut alımı bu yeni yolun kapsamında değil. Gayrimenkulle vatandaşlık eşiği 400 bin dolar olarak aynı kaldı. Başvuru usulleri İçişleri Bakanlığı tarafından belirlenecek.",
      "src": [
       "Memurlar.net",
       "https://www.memurlar.net/haber/1184464/yabanci-yatirimciya-150-bin-dolara-3-yil-ikamet-izni.html"
      ]
     },
     {
      "h": "Ekim'de 131 bin konut satıldı, yıllık düşüş %23,3",
      "p": "TÜİK verilerine göre Ekim'de 131.072 konut satıldı; satışlar yıllık %23,3, aylık %7,9 azaldı. İkinci el satışlar %28,5, ilk el satışlar %13,1 geriledi. İpotekli satışlar %5,7 düşüşle 23.286'da kaldı ve toplamın %17,8'ini oluşturdu. Yabancıya satış ise %0,9 artışla 2.259 oldu.",
      "src": [
       "Foreks / Bizim Menkul",
       "https://www.foreks.com/haber/detay/6afc5db3d7f1e62e226b552a/FRKS/tr/analiz-ekim-2026-konut-satis-istatistikleri-degerlendirmesi-bizim-menkul-17-11-26/"
      ]
     }
    ]
   },
   {
    "title": "Antalya ve bölge",
    "items": [
     {
      "h": null,
      "p": "Antalya'da Ekim'de yabancıya 752 konut satıldı, geçen yılın aynı ayına göre %1,6 artış. İstanbul (898) ve Antalya birlikte yabancıya satışın %73'ünü aldı; Mersin 153 satışla üçüncü. Ocak–Ekim döneminde Antalya'da yabancıya satış 5.445 adetle %5,5 geride. En çok alan milliyetler Rusya, İran, Irak, Ukrayna ve Almanya.",
      "src": [
       "Yeni Alanya / DHA",
       "https://www.yenialanya.com/yabanciya-konut-satisinin-yuzde-73u-istanbul-ve-antalyada"
      ]
     }
    ]
   },
   {
    "title": "Kısa kısa",
    "items": [
     {
      "h": null,
      "p": "Kasım ayında yenilenen konut ve iş yeri kira sözleşmelerinde artış tavanı %31,23 (12 aylık TÜFE ortalaması). Ekim'de %31,49'du.",
      "src": [
       "Bigpara",
       "https://bigpara.hurriyet.com.tr/haberler/konut-haberleri/son-dakika-kasim-ayi-kira-artis-orani-belli-oldu_ID102281157/"
      ]
     },
     {
      "h": null,
      "p": "İlk kez konut alacak vatandaşı tapu harcından muaf tutmayı öneren kanun teklifi Meclis'e sunuldu. Teklif henüz yasalaşmadı.",
      "src": [
       "Malatya Güncel / İLKHA",
       "https://www.malatyaguncel.com/tedb-genel-baskani-hakan-akcam-ilk-kez-ev-alacak-3120281h.htm"
      ]
     }
    ]
   }
  ],
  "calTitle": "Takvim",
  "cal": [
   [
    "3 Aralık",
    "Kasım enflasyonu ve Aralık kira artış tavanı"
   ],
   [
    "10 Aralık",
    "TCMB PPK faiz kararı"
   ],
   [
    "17 Aralık",
    "PPK toplantı özeti"
   ]
  ],
  "viewTitle": "İş ortağı notu",
  "view": "Yeni ikamet kararı, konut alımıyla ikamet ve vatandaşlık yolunu kaldırmıyor; mevduat ve fon yatırımı için ek bir kapı açıyor. Müşterinin hedefi yalnızca oturumsa bu yol bir alternatif; mülk sahibi olmak, kira geliri ve değer artışı isteniyorsa konut yatırımı öne çıkıyor. 400 bin dolar üzeri alımlarda vatandaşlık seçeneği de açık. Satış tarafında yerli talep zayıfladı ve pazarlık gücü alıcıya geçti; doğru ilk fiyat ve emsal analizi her zamankinden önemli. Antalya'da yabancı talebinin Ekim'de yeniden artması, Rusça, İngilizce ve Almanca pazarlamanın sürdürülmesi gerektiğini gösteriyor.",
  "srcTitle": "Kaynaklar",
  "sources": [
   [
    "Memurlar.net",
    "https://www.memurlar.net/haber/1184464/yabanci-yatirimciya-150-bin-dolara-3-yil-ikamet-izni.html"
   ],
   [
    "Milli Gazete",
    "https://www.milligazete.com.tr/cumhurbaskani-erdogan-imzaladi-yururluge-girdi-yabanci-yatirimcilara-150-bin-dolar-karsiliginda-3-yil-200-bin-dolar-karsiliginda-5-yil-ikamet-izni-getirildi"
   ],
   [
    "Foreks / Bizim Menkul",
    "https://www.foreks.com/haber/detay/6afc5db3d7f1e62e226b552a/FRKS/tr/analiz-ekim-2026-konut-satis-istatistikleri-degerlendirmesi-bizim-menkul-17-11-26/"
   ],
   [
    "Forbes Türkiye",
    "https://www.forbes.com.tr/ekonomi/turkiye-genelinde-ekim-ayinda-konut-satislari-dustu"
   ],
   [
    "Yeni Alanya / DHA",
    "https://www.yenialanya.com/yabanciya-konut-satisinin-yuzde-73u-istanbul-ve-antalyada"
   ],
   [
    "Bigpara",
    "https://bigpara.hurriyet.com.tr/haberler/konut-haberleri/son-dakika-kasim-ayi-kira-artis-orani-belli-oldu_ID102281157/"
   ],
   [
    "Malatya Güncel / İLKHA",
    "https://www.malatyaguncel.com/tedb-genel-baskani-hakan-akcam-ilk-kez-ev-alacak-3120281h.htm"
   ]
  ],
  "note": "Bu sayfa bilgilendirme amaçlıdır, yatırım ve hukuki tavsiye değildir. Haberler kaynaklarından özetlenmiştir."
 },
 "en": {
  "metaTitle": "ACC NEWS · 18 Nov 2026 | New Residence Rule, October Sales",
  "desc": "Foreign investors can now get a 3-year permit for USD 150,000 or up to 5 years for USD 200,000. October home sales fell 23.3%; Antalya foreign sales rose.",
  "h1": "ACC NEWS — News of the Day",
  "dl": "18 November 2026 · By Ali Caner Can, Broker",
  "intro": "Two developments that matter today for our partners and clients, summarised with sources and our view.",
  "sections": [
   {
    "title": "Two key developments",
    "items": [
     {
      "h": "Residence permit for foreign investors: USD 150,000 for 3 years, USD 200,000 for up to 5 years",
      "p": "A Presidential Decree published in the Official Gazette on 18 November 2026 took effect the same day. Foreign investors who place at least USD 150,000 in bank deposits, government debt instruments, real estate investment fund or venture capital fund units, or private pension plans can obtain a residence permit of up to 3 years; USD 200,000 allows up to 5 years. The investment must be held for at least half of the permit period. According to press reports, a direct property purchase is not part of this new route. The citizenship threshold through real estate remains USD 400,000. Application procedures will be set by the Ministry of Interior.",
      "src": [
       "Memurlar.net",
       "https://www.memurlar.net/haber/1184464/yabanci-yatirimciya-150-bin-dolara-3-yil-ikamet-izni.html"
      ]
     },
     {
      "h": "October home sales: 131,000 units, down 23.3% year on year",
      "p": "According to TurkStat, 131,072 homes were sold in October, down 23.3% year on year and 7.9% month on month. Resales fell 28.5% and new-build sales 13.1%. Mortgaged sales eased 5.7% to 23,286, or 17.8% of the total. Sales to foreigners rose 0.9% to 2,259.",
      "src": [
       "Foreks / Bizim Menkul",
       "https://www.foreks.com/haber/detay/6afc5db3d7f1e62e226b552a/FRKS/tr/analiz-ekim-2026-konut-satis-istatistikleri-degerlendirmesi-bizim-menkul-17-11-26/"
      ]
     }
    ]
   },
   {
    "title": "Antalya and the region",
    "items": [
     {
      "h": null,
      "p": "Antalya sold 752 homes to foreign buyers in October, up 1.6% on a year earlier. Istanbul (898) and Antalya together took 73% of foreign sales, with Mersin third at 153. From January to October, Antalya's foreign sales stand at 5,445, 5.5% behind last year. Top buyer nationalities: Russia, Iran, Iraq, Ukraine and Germany.",
      "src": [
       "Yeni Alanya / DHA",
       "https://www.yenialanya.com/yabanciya-konut-satisinin-yuzde-73u-istanbul-ve-antalyada"
      ]
     }
    ]
   },
   {
    "title": "In brief",
    "items": [
     {
      "h": null,
      "p": "The cap on rent increases for leases renewed in November is 31.23% (12-month average CPI), down from 31.49% in October.",
      "src": [
       "Bigpara",
       "https://bigpara.hurriyet.com.tr/haberler/konut-haberleri/son-dakika-kasim-ayi-kira-artis-orani-belli-oldu_ID102281157/"
      ]
     }
    ]
   }
  ],
  "calTitle": "Calendar",
  "cal": [
   [
    "3 Dec",
    "November inflation and December rent cap"
   ],
   [
    "10 Dec",
    "Central Bank rate decision"
   ],
   [
    "17 Dec",
    "Rate meeting summary"
   ]
  ],
  "viewTitle": "Partner note",
  "view": "The new rule does not replace residence or citizenship through property; it adds a separate route via deposits and funds. If a client only needs residence, this is an alternative. If they want ownership, rental income and capital growth, property remains the stronger choice, and purchases above USD 400,000 still open the citizenship route. Domestic demand has softened and buyers have more negotiating room, so accurate pricing backed by comparables matters more than ever. Renewed foreign demand in Antalya in October supports continued marketing in Russian, English and German.",
  "srcTitle": "Sources",
  "sources": [
   [
    "Memurlar.net",
    "https://www.memurlar.net/haber/1184464/yabanci-yatirimciya-150-bin-dolara-3-yil-ikamet-izni.html"
   ],
   [
    "Milli Gazete",
    "https://www.milligazete.com.tr/cumhurbaskani-erdogan-imzaladi-yururluge-girdi-yabanci-yatirimcilara-150-bin-dolar-karsiliginda-3-yil-200-bin-dolar-karsiliginda-5-yil-ikamet-izni-getirildi"
   ],
   [
    "Foreks / Bizim Menkul",
    "https://www.foreks.com/haber/detay/6afc5db3d7f1e62e226b552a/FRKS/tr/analiz-ekim-2026-konut-satis-istatistikleri-degerlendirmesi-bizim-menkul-17-11-26/"
   ],
   [
    "Forbes Türkiye",
    "https://www.forbes.com.tr/ekonomi/turkiye-genelinde-ekim-ayinda-konut-satislari-dustu"
   ],
   [
    "Yeni Alanya / DHA",
    "https://www.yenialanya.com/yabanciya-konut-satisinin-yuzde-73u-istanbul-ve-antalyada"
   ],
   [
    "Bigpara",
    "https://bigpara.hurriyet.com.tr/haberler/konut-haberleri/son-dakika-kasim-ayi-kira-artis-orani-belli-oldu_ID102281157/"
   ],
   [
    "Malatya Güncel / İLKHA",
    "https://www.malatyaguncel.com/tedb-genel-baskani-hakan-akcam-ilk-kez-ev-alacak-3120281h.htm"
   ]
  ],
  "note": "This page is for information only and is not investment or legal advice. News items are summarised from their sources."
 },
 "ru": {
  "metaTitle": "ACC NEWS · 18.11.2026 | Новое ВНЖ и продажи за октябрь",
  "desc": "ВНЖ до 3 лет за 150 000 $ и до 5 лет за 200 000 $ для иностранных инвесторов. Продажи жилья в октябре −23,3%, продажи иностранцам в Анталии выросли.",
  "h1": "ACC NEWS — новость дня",
  "dl": "18 ноября 2026 · Автор: Али Джанер Джан, брокер",
  "intro": "Два важных события дня для наших партнёров и клиентов — кратко, с источниками и нашим комментарием.",
  "sections": [
   {
    "title": "Два ключевых события",
    "items": [
     {
      "h": "ВНЖ для иностранных инвесторов: 150 000 $ — до 3 лет, 200 000 $ — до 5 лет",
      "p": "Указ Президента, опубликованный в Официальной газете 18 ноября 2026 года, вступил в силу в тот же день. Иностранец, вложивший не менее 150 000 $ в банковский депозит, государственные долговые бумаги, паи фондов недвижимости или венчурных фондов либо в частную пенсионную программу, может получить ВНЖ до 3 лет; при 200 000 $ — до 5 лет. Вложения нужно сохранять не менее половины срока разрешения. По данным прессы, прямая покупка недвижимости в этот новый механизм не входит. Порог гражданства через недвижимость остаётся 400 000 $. Порядок подачи заявлений определит МВД.",
      "src": [
       "Memurlar.net",
       "https://www.memurlar.net/haber/1184464/yabanci-yatirimciya-150-bin-dolara-3-yil-ikamet-izni.html"
      ]
     },
     {
      "h": "В октябре продано 131 тыс. квартир, на 23,3% меньше, чем год назад",
      "p": "По данным TÜİK, в октябре продано 131 072 единицы жилья: минус 23,3% за год и минус 7,9% за месяц. Вторичный рынок снизился на 28,5%, первичный — на 13,1%. Ипотечные сделки сократились на 5,7%, до 23 286 (17,8% всех продаж). Продажи иностранцам выросли на 0,9%, до 2 259.",
      "src": [
       "Foreks / Bizim Menkul",
       "https://www.foreks.com/haber/detay/6afc5db3d7f1e62e226b552a/FRKS/tr/analiz-ekim-2026-konut-satis-istatistikleri-degerlendirmesi-bizim-menkul-17-11-26/"
      ]
     }
    ]
   },
   {
    "title": "Анталия и регион",
    "items": [
     {
      "h": null,
      "p": "В октябре иностранцы купили в Анталии 752 объекта — на 1,6% больше, чем годом ранее. На Стамбул (898) и Анталию пришлось 73% всех продаж иностранцам, Мерсин — третий со 153 сделками. За январь–октябрь продажи иностранцам в Анталии составили 5 445, что на 5,5% ниже прошлого года. Больше всего покупали граждане России, Ирана, Ирака, Украины и Германии.",
      "src": [
       "Yeni Alanya / DHA",
       "https://www.yenialanya.com/yabanciya-konut-satisinin-yuzde-73u-istanbul-ve-antalyada"
      ]
     }
    ]
   }
  ],
  "calTitle": "Календарь",
  "cal": [
   [
    "3 дек.",
    "Инфляция за ноябрь и лимит роста аренды на декабрь"
   ],
   [
    "10 дек.",
    "Решение ЦБ по ставке"
   ],
   [
    "17 дек.",
    "Резюме заседания ЦБ"
   ]
  ],
  "viewTitle": "Комментарий для партнёров",
  "view": "Новое правило не отменяет ВНЖ и гражданство через покупку недвижимости, а добавляет отдельный путь через депозиты и фонды. Если клиенту нужен только ВНЖ, это альтернатива. Если важны собственность, арендный доход и рост стоимости, недвижимость остаётся более сильным выбором, а покупка от 400 000 $ по-прежнему открывает путь к гражданству. Внутренний спрос ослаб, у покупателей больше возможностей для торга, поэтому точная цена на основе сравнимых объектов особенно важна. Рост интереса иностранцев к Анталии в октябре подтверждает, что маркетинг на русском, английском и немецком нужно продолжать.",
  "srcTitle": "Источники",
  "sources": [
   [
    "Memurlar.net",
    "https://www.memurlar.net/haber/1184464/yabanci-yatirimciya-150-bin-dolara-3-yil-ikamet-izni.html"
   ],
   [
    "Milli Gazete",
    "https://www.milligazete.com.tr/cumhurbaskani-erdogan-imzaladi-yururluge-girdi-yabanci-yatirimcilara-150-bin-dolar-karsiliginda-3-yil-200-bin-dolar-karsiliginda-5-yil-ikamet-izni-getirildi"
   ],
   [
    "Foreks / Bizim Menkul",
    "https://www.foreks.com/haber/detay/6afc5db3d7f1e62e226b552a/FRKS/tr/analiz-ekim-2026-konut-satis-istatistikleri-degerlendirmesi-bizim-menkul-17-11-26/"
   ],
   [
    "Forbes Türkiye",
    "https://www.forbes.com.tr/ekonomi/turkiye-genelinde-ekim-ayinda-konut-satislari-dustu"
   ],
   [
    "Yeni Alanya / DHA",
    "https://www.yenialanya.com/yabanciya-konut-satisinin-yuzde-73u-istanbul-ve-antalyada"
   ],
   [
    "Bigpara",
    "https://bigpara.hurriyet.com.tr/haberler/konut-haberleri/son-dakika-kasim-ayi-kira-artis-orani-belli-oldu_ID102281157/"
   ],
   [
    "Malatya Güncel / İLKHA",
    "https://www.malatyaguncel.com/tedb-genel-baskani-hakan-akcam-ilk-kez-ev-alacak-3120281h.htm"
   ]
  ],
  "note": "Материал носит информационный характер и не является инвестиционной или юридической консультацией. Новости кратко изложены по источникам."
 }
} },
  { date: '2026-11-16', ...{
 "tr": {
  "metaTitle": "ACC NEWS · 16 Kasım 2026 | Antalya ve Türkiye Emlak Gündemi",
  "desc": "Konut kredisi faizi %41,33'e geriledi, TCMB kredi sınırlarını gevşetti, Aralık PPK beklentisi ve Antalya imar ile ihale gündemi. ACC HOMES haftalık emlak bülteni.",
  "h1": "ACC NEWS — Haftalık Emlak Gündemi",
  "dl": "16 Kasım 2026 · Hazırlayan: Ali Caner Can, Broker",
  "intro": "İş ortaklarımız için haftanın öne çıkan emlak gelişmelerini kısa, kaynaklı ve yorumlu olarak derledik.",
  "view": "Politika faizi Eylül'den bu yana 4 puan düştü, konut kredisi faizi ise yalnızca 0,63 puan geriledi. Kredi faizi politika faizini gecikmeli izliyor. Alıcılar için fiyat ve faiz birlikte değerlendirilmeli; satıcılar için peşin ve yabancı alıcı segmenti hâlâ belirleyici. Antalya'da askıdaki imar değişiklikleri, ilgili bölgelerde portföy ve değerleme çalışmalarında takip edilmeli. Yabancı müşterilerimizin mülklerini satışa veya kiraya çıkarırken yabancı kimlik numarası ve e-Devlet erişimi olup olmadığını en başta kontrol ediyor, yetkilendirmeyi birlikte tamamlıyoruz.",
  "note": "Bu sayfa bilgilendirme amaçlıdır, yatırım tavsiyesi değildir. Haberler kaynaklarından özetlenmiştir.",
  "sections": [
   {
    "title": "Haftanın 3 kritik gelişmesi",
    "items": [
     {
      "h": "Konut kredisi faizi %41,33'e geriledi",
      "p": "TCMB verisine göre 6 Kasım haftasında TL konut kredisi ağırlıklı ortalama faizi 16 baz puan düşerek %41,33 oldu; kredi bakiyesi 855 milyar TL'ye çıktı. Politika faizindeki düşüşe rağmen konut kredisi faizi yavaş geriliyor.",
      "src": [
       "Emlak Haber Ajansı",
       "https://www.emlakhaberajansi.com/konut-kredisi-faizi-yuzde-4133e-geriledi-stok-855-milyar-tl.html"
      ]
     },
     {
      "h": "TCMB kredi büyüme sınırlarını gevşetti, konut kredisi hariç",
      "p": "11 Kasım tarihli duyuruyla ihtiyaç ve taşıt kredilerinde 8 haftalık büyüme sınırı %3'ten %3,5'e, KOBİ kredilerinde %5'ten %5,5'e çıkarıldı. Konut kredilerinde değişiklik yapılmadı.",
      "src": [
       "Emlak Manşet",
       "https://www.emlakmanset.com/tcmb-kredi-buyume-sinirlarini-artirdi-konut-kredisi-kapsam-disi.html"
      ]
     },
     {
      "h": "Aralık PPK'da %35 beklentisi",
      "p": "Politika faizi %36. 10 Aralık'taki yılın son toplantısında piyasa katılımcıları 100 baz puan indirim bekliyor; bazı kurumlar ise faizin sabit kalacağını öngörüyor. TCMB 2026 yıl sonu enflasyon tahminini %29,5'e yükseltti.",
      "src": [
       "Emlak Manşet",
       "https://www.emlakmanset.com/aralik-ppksi-konut-kredisi-faizlerini-ne-kadar-dusurur.html"
      ]
     }
    ]
   },
{"title": "Son dakika: yabancı malik ilanları", "items": [{"h": "Güncelleme: EİDS'de yabancı malik doğrulaması", "p": "Sektör temsilcilerinin aktardığına göre 15–16 Kasım 2026 itibarıyla ilan portallarında \"Yabancıdan\", \"Yurt dışı tapulu\" gibi seçeneklerle girilen ilanlarda taşınmaz sahibinin gerçekten yabancı uyruklu olup olmadığı EİDS üzerinden kontrol ediliyor. Emlak işletmesi ilan girişinde tapudaki taşınmaz numarasını yazıyor, platform maliki bu numara üzerinden sorguluyor; doğrulanamayan ilan bu seçenekle yayımlanamıyor. Böylece yabancı malik istisnası, yetki doğrulamasını atlamak için kullanılamayacak. Yabancı kimlik numarası olan malikler e-Devlet üzerinden emlak işletmesini yetkilendirebiliyor. Bakanlığın konuya ilişkin ayrıntılı duyurusu yayımlandığında bu maddeyi güncelleyeceğiz.", "src": ["Emlak Haberleri", "https://www.emlakhaberi.com/yabancidan-ilanlarinda-eids-dogrulamasi-zorunlu-hale-geliyor"]}]},
   {
    "title": "Antalya ve bölge",
    "items": [
     {
      "h": null,
      "p": "Antalya Büyükşehir'in 11 ilçedeki 17 imar planı değişikliği 4 Kasım'dan itibaren 30 gün askıda; Konyaaltı, Kepez Altınova, Aksu, Alanya Konaklı ve Manavgat dahil.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/antalyanin-11-ilcesinde-imar-planlari-degisti-17-duzenleme-askida"
      ]
     },
     {
      "h": null,
      "p": "Antalya Eylül'de 6.704 konut satışı yaptı. Türkiye genelinde yabancıya satış yıllık %9,9 artışla 2.167 oldu.",
      "src": [
       "Akdeniz Gerçek / DHA",
       "https://www.akdenizgercek.com.tr/antalya/antalyada-konut-piyasasi-durulmuyor-eylulde-6-bin-704-satis/387385"
      ]
     }
    ]
   },
   {
    "title": "İhale ve fırsatlar",
    "items": [
     {
      "h": null,
      "p": "Manavgat Karacalar'da 8.506 m² Hazine tarlası satışta: tahmini bedel 25,52 milyon TL, ihale 26 Kasım 2026, açık teklif. KDV ve harç alınmıyor, 5 yıl emlak vergisi muafiyeti var.",
      "src": [
       "Antalya Hürses",
       "https://www.antalyahurses.com/antalyada-hazineye-ait-8-bin-506-metrekarelik-arazi-satisa-cikiyor-iste-fiyati/561350"
      ]
     }
    ]
   }
  ],
  "calTitle": "Takvim",
  "cal": [
   [
    "17 Kasım",
    "TÜİK Ekim konut satış istatistikleri (beklenen)"
   ],
   [
    "26 Kasım",
    "Manavgat Hazine arazisi ihalesi"
   ],
   [
    "30 Kasım",
    "Emlak vergisi 2. taksit son gün"
   ],
   [
    "10 Aralık",
    "TCMB PPK faiz kararı"
   ]
  ],
  "viewTitle": "ACC yorumu",
  "srcTitle": "Kaynaklar",
  "sources": [["Emlak Haberleri", "https://www.emlakhaberi.com/yabancidan-ilanlarinda-eids-dogrulamasi-zorunlu-hale-geliyor"],["Manisa Manşet / TEDB", "https://www.manisamansetgazetesi.com/manisa-haberleri/emlak-ilanlarinda-yeni-donem-yabanci-tapulu-tasinmazlara-eids-duzenlemesi/623716"],
   [
    "Emlak Haber Ajansı",
    "https://www.emlakhaberajansi.com/konut-kredisi-faizi-yuzde-4133e-geriledi-stok-855-milyar-tl.html"
   ],
   [
    "Emlak Manşet",
    "https://www.emlakmanset.com/tcmb-kredi-buyume-sinirlarini-artirdi-konut-kredisi-kapsam-disi.html"
   ],
   [
    "Emlak Manşet",
    "https://www.emlakmanset.com/aralik-ppksi-konut-kredisi-faizlerini-ne-kadar-dusurur.html"
   ],
   [
    "Emlak Haber Ajansı",
    "https://www.emlakhaberajansi.com/konut-kredisi-faizleri-kasim-2026-en-dusuk-oran-yuzde-287.html"
   ],
   [
    "Antalya Körfez",
    "https://www.antalyakorfez.com/antalyanin-11-ilcesinde-imar-planlari-degisti-17-duzenleme-askida"
   ],
   [
    "Akdeniz Gerçek / DHA",
    "https://www.akdenizgercek.com.tr/antalya/antalyada-konut-piyasasi-durulmuyor-eylulde-6-bin-704-satis/387385"
   ],
   [
    "Antalya Hürses",
    "https://www.antalyahurses.com/antalyada-hazineye-ait-8-bin-506-metrekarelik-arazi-satisa-cikiyor-iste-fiyati/561350"
   ],
   [
    "Haberdijital",
    "https://haberdijital.com.tr/9-15-kasim-2026nin-one-cikan-emlak-haberleri/"
   ]
  ]
 },
 "en": {
  "metaTitle": "ACC NEWS · 16 November 2026 | Antalya & Turkey Real Estate Brief",
  "desc": "Turkish mortgage rates ease to 41.33%, the central bank loosens credit growth caps, December rate expectations and Antalya zoning and land tenders. ACC HOMES weekly brief.",
  "h1": "ACC NEWS — Weekly Real Estate Brief",
  "dl": "16 November 2026 · By Ali Caner Can, Broker",
  "intro": "A short, sourced weekly brief on Turkish and Antalya real estate for our partners, with our take on what it means.",
  "view": "The policy rate has fallen 4 points since September, yet mortgage rates are down only 0.63 points: lending rates lag policy. Buyers should weigh price and financing together; for sellers, cash and foreign buyers remain the decisive segment. The zoning amendments on display in Antalya are worth tracking for listings and valuations in the affected areas. When listing our foreign clients' properties, we first check whether they hold a Turkish foreigner ID and e-Devlet access, and complete the authorisation together with them.",
  "note": "For information only; not investment advice. News items are summarised from the sources listed.",
  "sections": [
   {
    "title": "Top 3 developments",
    "items": [
     {
      "h": "Mortgage rates ease to 41.33%",
      "p": "Central bank data show the weighted average TL mortgage rate fell 16 bps to 41.33% in the week of 6 November, while the mortgage stock rose to TRY 855 billion. Mortgage rates are falling far more slowly than the policy rate.",
      "src": [
       "Emlak Haber Ajansı",
       "https://www.emlakhaberajansi.com/konut-kredisi-faizi-yuzde-4133e-geriledi-stok-855-milyar-tl.html"
      ]
     },
     {
      "h": "Credit growth caps loosened, mortgages excluded",
      "p": "On 11 November the central bank raised the 8-week growth cap for consumer and auto loans from 3% to 3.5% and for SME loans from 5% to 5.5%. Mortgages were left unchanged.",
      "src": [
       "Emlak Manşet",
       "https://www.emlakmanset.com/tcmb-kredi-buyume-sinirlarini-artirdi-konut-kredisi-kapsam-disi.html"
      ]
     },
     {
      "h": "December rate cut to 35% expected",
      "p": "The policy rate is 36%. Market participants expect a 100 bps cut at the final meeting of the year on 10 December, though some institutions see a hold. The central bank raised its end-2026 inflation forecast to 29.5%.",
      "src": [
       "Emlak Manşet",
       "https://www.emlakmanset.com/aralik-ppksi-konut-kredisi-faizlerini-ne-kadar-dusurur.html"
      ]
     }
    ]
   },
{"title": "Breaking: foreign-owner listings", "items": [{"h": "Update: EİDS now checks foreign-owner listings", "p": "According to industry representatives, from 15–16 November 2026 listings entered on portals under options such as \"from a foreign owner\" or \"title held abroad\" are checked through EİDS to confirm that the owner really is a foreign national. The agency enters the property number from the title deed and the platform verifies the owner; listings that cannot be verified can no longer be published under that option. This closes a gap where the foreign-owner exception was used to bypass authorisation checks. Foreign owners with a Turkish foreigner ID number can authorise their agency through e-Devlet. We will update this item when the Ministry publishes detailed guidance.", "src": ["Emlak Haberleri", "https://www.emlakhaberi.com/yabancidan-ilanlarinda-eids-dogrulamasi-zorunlu-hale-geliyor"]}]},
   {
    "title": "Antalya and the region",
    "items": [
     {
      "h": null,
      "p": "Antalya Metropolitan Municipality has 17 zoning plan amendments across 11 districts on public display for 30 days from 4 November, including Konyaaltı, Kepez Altınova, Aksu, Alanya Konaklı and Manavgat.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/antalyanin-11-ilcesinde-imar-planlari-degisti-17-duzenleme-askida"
      ]
     },
     {
      "h": null,
      "p": "Antalya recorded 6,704 home sales in September. Nationwide, sales to foreigners rose 9.9% year on year to 2,167.",
      "src": [
       "Akdeniz Gerçek / DHA",
       "https://www.akdenizgercek.com.tr/antalya/antalyada-konut-piyasasi-durulmuyor-eylulde-6-bin-704-satis/387385"
      ]
     }
    ]
   },
   {
    "title": "Tenders and opportunities",
    "items": [
     {
      "h": null,
      "p": "Treasury farmland of 8,506 m² in Karacalar, Manavgat is up for sale: estimated value TRY 25.52 million, open-bid tender on 26 November 2026. No VAT or fees; 5-year property tax exemption.",
      "src": [
       "Antalya Hürses",
       "https://www.antalyahurses.com/antalyada-hazineye-ait-8-bin-506-metrekarelik-arazi-satisa-cikiyor-iste-fiyati/561350"
      ]
     }
    ]
   }
  ],
  "calTitle": "Calendar",
  "cal": [
   [
    "17 Nov",
    "TurkStat October housing sales (expected)"
   ],
   [
    "26 Nov",
    "Manavgat Treasury land tender"
   ],
   [
    "30 Nov",
    "Property tax 2nd instalment deadline"
   ],
   [
    "10 Dec",
    "Central bank rate decision"
   ]
  ],
  "viewTitle": "ACC view",
  "srcTitle": "Sources",
  "sources": [["Emlak Haberleri", "https://www.emlakhaberi.com/yabancidan-ilanlarinda-eids-dogrulamasi-zorunlu-hale-geliyor"],["Manisa Manşet / TEDB", "https://www.manisamansetgazetesi.com/manisa-haberleri/emlak-ilanlarinda-yeni-donem-yabanci-tapulu-tasinmazlara-eids-duzenlemesi/623716"],
   [
    "Emlak Haber Ajansı",
    "https://www.emlakhaberajansi.com/konut-kredisi-faizi-yuzde-4133e-geriledi-stok-855-milyar-tl.html"
   ],
   [
    "Emlak Manşet",
    "https://www.emlakmanset.com/tcmb-kredi-buyume-sinirlarini-artirdi-konut-kredisi-kapsam-disi.html"
   ],
   [
    "Emlak Manşet",
    "https://www.emlakmanset.com/aralik-ppksi-konut-kredisi-faizlerini-ne-kadar-dusurur.html"
   ],
   [
    "Emlak Haber Ajansı",
    "https://www.emlakhaberajansi.com/konut-kredisi-faizleri-kasim-2026-en-dusuk-oran-yuzde-287.html"
   ],
   [
    "Antalya Körfez",
    "https://www.antalyakorfez.com/antalyanin-11-ilcesinde-imar-planlari-degisti-17-duzenleme-askida"
   ],
   [
    "Akdeniz Gerçek / DHA",
    "https://www.akdenizgercek.com.tr/antalya/antalyada-konut-piyasasi-durulmuyor-eylulde-6-bin-704-satis/387385"
   ],
   [
    "Antalya Hürses",
    "https://www.antalyahurses.com/antalyada-hazineye-ait-8-bin-506-metrekarelik-arazi-satisa-cikiyor-iste-fiyati/561350"
   ],
   [
    "Haberdijital",
    "https://haberdijital.com.tr/9-15-kasim-2026nin-one-cikan-emlak-haberleri/"
   ]
  ]
 },
 "ru": {
  "metaTitle": "ACC NEWS · 16 ноября 2026 | Недвижимость Анталии и Турции",
  "desc": "Ставка по ипотеке в Турции снизилась до 41,33%, ЦБ смягчил лимиты роста кредитов, ожидания по ставке в декабре, градостроительные изменения и торги в Анталии. Обзор ACC HOMES.",
  "h1": "ACC NEWS — Еженедельный обзор недвижимости",
  "dl": "16 ноября 2026 · Автор: Али Джанер Джан, брокер",
  "intro": "Краткий еженедельный обзор рынка недвижимости Турции и Анталии для наших партнёров — с источниками и нашим комментарием.",
  "view": "С сентября ключевая ставка снизилась на 4 пункта, а ипотечная — лишь на 0,63 пункта: кредитные ставки отстают от политики ЦБ. Покупателям стоит оценивать цену и условия финансирования вместе; для продавцов решающими остаются покупатели за наличные и иностранцы. Изменения планов застройки в Анталии важно учитывать при оценке объектов в затронутых районах. Размещая объекты наших иностранных клиентов, мы сначала проверяем наличие турецкого ВНЖ-номера и доступа к e-Devlet и оформляем полномочия вместе с владельцем.",
  "note": "Материал носит информационный характер и не является инвестиционной рекомендацией. Новости кратко изложены по указанным источникам.",
  "sections": [
   {
    "title": "3 главных события недели",
    "items": [
     {
      "h": "Ставка по ипотеке снизилась до 41,33%",
      "p": "По данным ЦБ, средневзвешенная ставка по ипотеке в лирах на неделе 6 ноября снизилась на 16 б.п. до 41,33%, а ипотечный портфель вырос до 855 млрд лир. Ипотечные ставки снижаются значительно медленнее ключевой.",
      "src": [
       "Emlak Haber Ajansı",
       "https://www.emlakhaberajansi.com/konut-kredisi-faizi-yuzde-4133e-geriledi-stok-855-milyar-tl.html"
      ]
     },
     {
      "h": "ЦБ смягчил лимиты роста кредитов, ипотека не затронута",
      "p": "11 ноября ЦБ повысил 8-недельный лимит роста потребительских и автокредитов с 3% до 3,5%, кредитов МСП — с 5% до 5,5%. Для ипотеки изменений нет.",
      "src": [
       "Emlak Manşet",
       "https://www.emlakmanset.com/tcmb-kredi-buyume-sinirlarini-artirdi-konut-kredisi-kapsam-disi.html"
      ]
     },
     {
      "h": "В декабре ожидают снижения ставки до 35%",
      "p": "Ключевая ставка — 36%. Участники рынка ожидают снижения на 100 б.п. на последнем в году заседании 10 декабря, хотя часть аналитиков прогнозирует паузу. ЦБ повысил прогноз инфляции на конец 2026 года до 29,5%.",
      "src": [
       "Emlak Manşet",
       "https://www.emlakmanset.com/aralik-ppksi-konut-kredisi-faizlerini-ne-kadar-dusurur.html"
      ]
     }
    ]
   },
{"title": "Срочно: объявления иностранных владельцев", "items": [{"h": "Обновление: EİDS проверяет объявления иностранных владельцев", "p": "По данным представителей отрасли, с 15–16 ноября 2026 года объявления, размещаемые на порталах с пометкой «от иностранца» или «тапу за рубежом», проверяются через систему EİDS: подтверждается, что владелец действительно иностранный гражданин. Агентство указывает номер объекта из тапу, а платформа проверяет владельца; непроверенное объявление с такой пометкой опубликовать нельзя. Так закрывается лазейка, через которую исключение для иностранцев использовали, чтобы обойти проверку полномочий. Владельцы-иностранцы с турецким номером ВНЖ (YKN) могут уполномочить агентство через e-Devlet. Мы обновим этот пункт после публикации подробных разъяснений Министерства.", "src": ["Emlak Haberleri", "https://www.emlakhaberi.com/yabancidan-ilanlarinda-eids-dogrulamasi-zorunlu-hale-geliyor"]}]},
   {
    "title": "Анталия и регион",
    "items": [
     {
      "h": null,
      "p": "Муниципалитет Анталии вынес на 30-дневное публичное рассмотрение (с 4 ноября) 17 изменений планов застройки в 11 районах, включая Коньяалты, Кепез-Алтынова, Аксу, Аланья-Конаклы и Манавгат.",
      "src": [
       "Antalya Körfez",
       "https://www.antalyakorfez.com/antalyanin-11-ilcesinde-imar-planlari-degisti-17-duzenleme-askida"
      ]
     },
     {
      "h": null,
      "p": "В сентябре в Анталии продано 6 704 объекта жилья. По Турции продажи иностранцам выросли на 9,9% г/г до 2 167.",
      "src": [
       "Akdeniz Gerçek / DHA",
       "https://www.akdenizgercek.com.tr/antalya/antalyada-konut-piyasasi-durulmuyor-eylulde-6-bin-704-satis/387385"
      ]
     }
    ]
   },
   {
    "title": "Торги и возможности",
    "items": [
     {
      "h": null,
      "p": "В Манавгате (Караджалар) продаётся государственный участок 8 506 м²: оценочная стоимость 25,52 млн лир, открытые торги 26 ноября 2026. Без НДС и пошлин, освобождение от налога на имущество на 5 лет.",
      "src": [
       "Antalya Hürses",
       "https://www.antalyahurses.com/antalyada-hazineye-ait-8-bin-506-metrekarelik-arazi-satisa-cikiyor-iste-fiyati/561350"
      ]
     }
    ]
   }
  ],
  "calTitle": "Календарь",
  "cal": [
   [
    "17 ноября",
    "TÜİK: продажи жилья за октябрь (ожидается)"
   ],
   [
    "26 ноября",
    "Торги по участку в Манавгате"
   ],
   [
    "30 ноября",
    "Срок 2-го платежа налога на имущество"
   ],
   [
    "10 декабря",
    "Решение ЦБ по ставке"
   ]
  ],
  "viewTitle": "Мнение ACC",
  "srcTitle": "Источники",
  "sources": [["Emlak Haberleri", "https://www.emlakhaberi.com/yabancidan-ilanlarinda-eids-dogrulamasi-zorunlu-hale-geliyor"],["Manisa Manşet / TEDB", "https://www.manisamansetgazetesi.com/manisa-haberleri/emlak-ilanlarinda-yeni-donem-yabanci-tapulu-tasinmazlara-eids-duzenlemesi/623716"],
   [
    "Emlak Haber Ajansı",
    "https://www.emlakhaberajansi.com/konut-kredisi-faizi-yuzde-4133e-geriledi-stok-855-milyar-tl.html"
   ],
   [
    "Emlak Manşet",
    "https://www.emlakmanset.com/tcmb-kredi-buyume-sinirlarini-artirdi-konut-kredisi-kapsam-disi.html"
   ],
   [
    "Emlak Manşet",
    "https://www.emlakmanset.com/aralik-ppksi-konut-kredisi-faizlerini-ne-kadar-dusurur.html"
   ],
   [
    "Emlak Haber Ajansı",
    "https://www.emlakhaberajansi.com/konut-kredisi-faizleri-kasim-2026-en-dusuk-oran-yuzde-287.html"
   ],
   [
    "Antalya Körfez",
    "https://www.antalyakorfez.com/antalyanin-11-ilcesinde-imar-planlari-degisti-17-duzenleme-askida"
   ],
   [
    "Akdeniz Gerçek / DHA",
    "https://www.akdenizgercek.com.tr/antalya/antalyada-konut-piyasasi-durulmuyor-eylulde-6-bin-704-satis/387385"
   ],
   [
    "Antalya Hürses",
    "https://www.antalyahurses.com/antalyada-hazineye-ait-8-bin-506-metrekarelik-arazi-satisa-cikiyor-iste-fiyati/561350"
   ],
   [
    "Haberdijital",
    "https://haberdijital.com.tr/9-15-kasim-2026nin-one-cikan-emlak-haberleri/"
   ]
  ]
 }
} },
];
