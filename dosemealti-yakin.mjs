// Döşemealtı (Altınkale, Yeşilbayır ve çevresi) için "Yakında neler var" bölümü.
// Ana site (Altınkale ve Yeşilbayır mahalle rehberi) ve accvillas (Döşemealtı villa emlakçısı) ortak kullanır.
// Kaynak: okul.com.tr Döşemealtı özel okulları (Aralık 2026), MEB kurum kayıtları; AVM bilgisi blog yazımızdan (ÇED süreci).
// blog: AVM yazısının tam URL'si (site göre değişir)
export function dosemealtiYakin(lang, blog) {
  const T = {
    tr: {
      h: 'Yakında neler var',
      li: [
        '<b>Üniversite:</b> Antalya Bilim Üniversitesi’nin ana kampüsü Döşemealtı’nda, Çıplaklı Mahallesi’nde (Akdeniz Bulvarı No:290A).',
        '<b>Okullar, Altınkale:</b> Antalya Toplum Koleji (anaokulundan liseye, Palmiye Caddesi), Antalya Çocuk Köyü (anaokulu ve ilkokul, Cumhuriyet Caddesi); Rakun ve Zeynep Öğretmen anaokulları, Masalya Kreş.',
        '<b>Bahçeşehir Koleji’nin iki kampüsü:</b> Antalya kampüsü Yeşilbayır’da, Akdeniz Bulvarı üzerinde (anaokulundan liseye); Batı Kampüsü Nebiler’de (ilkokul ve ortaokul).',
        '<b>Okullar, Yeşilbayır:</b> Yeryüzü Koleji (ortaokul ve lise), Bilgin Okulları (anaokulu ve ilkokul, Akdeniz Caddesi); Deniz ve Orman, Çetin Tabiat, Pamir Batu, Meltem Saygu ve Sevgi Dünyası anaokulları.',
        '<b>Okullar, Yeniköy:</b> Enlem Koleji (anaokulundan liseye, Turgut Özal Caddesi).',
        '<b>Sağlık:</b> Özel Termessos Hastanesi, Yeniköy’de (106. Sokak).',
        `<b>Alışveriş:</b> Bugün en yakın büyük alışveriş merkezi Kepez’deki Erasta. Altınkale’de planlanan 90 mağazalı AVM için ÇED süreci sürüyor (<a href="${blog}">ayrıntılar</a>).`,
        '<b>Ulaşım:</b> Altınkale Farklı Seviyeli Kavşağı Nisan 2026’da açıldı; şehre bağlantı rahatladı.',
      ],
      src: 'Okul listesi: okul.com.tr ve MEB kurum kayıtları, Döşemealtı özel okulları, Aralık 2026. Yalnızca özel okullar; kayıt, kontenjan ve ücret için okulla görüşün.',
    },
    en: {
      h: 'What is nearby',
      li: [
        '<b>University:</b> Antalya Bilim University’s main campus is in Döşemealtı, in Çıplaklı (Akdeniz Bulvarı No. 290A).',
        '<b>Schools, Altınkale:</b> Antalya Toplum College (kindergarten to high school, Palmiye Caddesi), Antalya Çocuk Köyü (kindergarten and primary, Cumhuriyet Caddesi); Rakun and Zeynep Öğretmen kindergartens and Masalya nursery.',
        '<b>Bahçeşehir College, two campuses:</b> the Antalya campus in Yeşilbayır on Akdeniz Bulvarı (kindergarten to high school) and the West Campus in Nebiler (primary and middle school).',
        '<b>Schools, Yeşilbayır:</b> Yeryüzü College (middle and high school), Bilgin Schools (kindergarten and primary, Akdeniz Caddesi); Deniz ve Orman, Çetin Tabiat, Pamir Batu, Meltem Saygu and Sevgi Dünyası kindergartens.',
        '<b>Schools, Yeniköy:</b> Enlem College (kindergarten to high school, Turgut Özal Caddesi).',
        '<b>Healthcare:</b> Termessos private hospital, in Yeniköy (106. Sokak).',
        `<b>Shopping:</b> The nearest large mall today is Erasta in Kepez. A planned 90-store mall in Altınkale is in the environmental impact assessment stage (<a href="${blog}">details</a>).`,
        '<b>Transport:</b> The Altınkale grade-separated junction opened in April 2026, easing the drive into the city.',
      ],
      src: 'School list: okul.com.tr and Ministry of Education records, private schools in Döşemealtı, December 2026. Private schools only; contact the school for admission, places and fees.',
    },
    ru: {
      h: 'Что рядом',
      li: [
        '<b>Университет:</b> главный кампус Antalya Bilim University находится в Дёшемеалты, в квартале Чыплаклы (бульвар Акдениз, 290A).',
        '<b>Школы, Алтынкале:</b> колледж Antalya Toplum (от детского сада до лицея, улица Пальмийе), Antalya Çocuk Köyü (детский сад и начальная школа, улица Джумхуриет); детские сады Rakun и Zeynep Öğretmen, ясли Masalya.',
        '<b>Два кампуса колледжа Bahçeşehir:</b> кампус Antalya в Ешильбайыре на бульваре Акдениз (от детского сада до лицея) и западный кампус в Небилере (начальная и средняя школа).',
        '<b>Школы, Ешильбайыр:</b> колледж Yeryüzü (средняя школа и лицей), Bilgin (детский сад и начальная школа, улица Акдениз); детские сады Deniz ve Orman, Çetin Tabiat, Pamir Batu, Meltem Saygu и Sevgi Dünyası.',
        '<b>Школы, Йеникёй:</b> колледж Enlem (от детского сада до лицея, улица Тургута Озала).',
        '<b>Медицина:</b> частная больница Termessos в Йеникёй (106. Sokak).',
        `<b>Покупки:</b> ближайший крупный торговый центр сегодня — Erasta в Кепезе. Для торгового центра на 90 магазинов в Алтынкале идёт процедура экологической экспертизы (<a href="${blog}">подробнее</a>).`,
        '<b>Транспорт:</b> развязка Алтынкале открыта в апреле 2026 года, дорога в город стала удобнее.',
      ],
      src: 'Список школ: okul.com.tr и реестр Министерства образования, частные школы Дёшемеалты, декабрь 2026. Только частные школы; о приёме, местах и стоимости уточняйте в самой школе.',
    },
  };
  const t = T[lang] || T.en;
  return `<h2>${t.h}</h2><ul class="ticks">${t.li.map((x) => `<li>${x}</li>`).join('')}</ul><p class="srcs">${t.src}</p>`;
}
