// Döşemealtı (Altınkale, Yeşilbayır ve çevresi) için "Yakında neler var" bölümü.
// Ana site (Altınkale ve Yeşilbayır mahalle rehberi) ve accvillas (Döşemealtı villa emlakçısı) ortak kullanır.
// Kaynak: okul.com.tr Döşemealtı özel okulları (Aralık 2026), MEB kurum kayıtları; AVM bilgisi blog yazımızdan (ÇED süreci).
// blog: AVM yazısının tam URL'si (site göre değişir)
export function dosemealtiYakin(lang, blog) {
  const T = {
    tr: {
      h: 'Yakında neler var',
      li: [
        '<b>Okullar, Altınkale:</b> Antalya Toplum Koleji (anaokulundan liseye, Palmiye Caddesi), Antalya Çocuk Köyü (anaokulu ve ilkokul, Cumhuriyet Caddesi); Rakun ve Zeynep Öğretmen anaokulları, Masalya Kreş.',
        '<b>Okullar, Yeşilbayır:</b> Bahçeşehir Koleji Antalya kampüsü (anaokulundan liseye, Akdeniz Bulvarı), Yeryüzü Koleji (ortaokul ve lise), Bilgin Okulları (anaokulu ve ilkokul, Akdeniz Caddesi); Deniz ve Orman, Çetin Tabiat, Pamir Batu, Meltem Saygu ve Sevgi Dünyası anaokulları.',
        '<b>Okullar, komşu mahalleler:</b> Enlem Koleji (anaokulundan liseye, Yeniköy, Turgut Özal Caddesi) ve Bahçeşehir Koleji Batı Kampüsü (ilkokul ve ortaokul, Nebiler).',
        '<b>Sağlık:</b> Özel Termessos Hastanesi, Yeniköy’de (106. Sokak).',
        `<b>Alışveriş:</b> Bugün en yakın büyük alışveriş merkezi Kepez’deki Erasta. Altınkale’de planlanan 90 mağazalı AVM için ÇED süreci sürüyor (<a href="${blog}">ayrıntılar</a>).`,
        '<b>Ulaşım:</b> Altınkale Farklı Seviyeli Kavşağı Nisan 2026’da açıldı; şehre bağlantı rahatladı.',
      ],
      src: 'Okul listesi: okul.com.tr ve MEB kurum kayıtları, Döşemealtı özel okulları, Aralık 2026. Yalnızca özel okullar; kayıt, kontenjan ve ücret için okulla görüşün.',
    },
    en: {
      h: 'What is nearby',
      li: [
        '<b>Schools, Altınkale:</b> Antalya Toplum College (kindergarten to high school, Palmiye Caddesi), Antalya Çocuk Köyü (kindergarten and primary, Cumhuriyet Caddesi); Rakun and Zeynep Öğretmen kindergartens and Masalya nursery.',
        '<b>Schools, Yeşilbayır:</b> Bahçeşehir College Antalya campus (kindergarten to high school, Akdeniz Bulvarı), Yeryüzü College (middle and high school), Bilgin Schools (kindergarten and primary, Akdeniz Caddesi); Deniz ve Orman, Çetin Tabiat, Pamir Batu, Meltem Saygu and Sevgi Dünyası kindergartens.',
        '<b>Schools, neighbouring areas:</b> Enlem College (kindergarten to high school, Yeniköy, Turgut Özal Caddesi) and Bahçeşehir College West Campus (primary and middle school, Nebiler).',
        '<b>Healthcare:</b> Termessos private hospital, in Yeniköy (106. Sokak).',
        `<b>Shopping:</b> The nearest large mall today is Erasta in Kepez. A planned 90-store mall in Altınkale is in the environmental impact assessment stage (<a href="${blog}">details</a>).`,
        '<b>Transport:</b> The Altınkale grade-separated junction opened in April 2026, easing the drive into the city.',
      ],
      src: 'School list: okul.com.tr and Ministry of Education records, private schools in Döşemealtı, December 2026. Private schools only; contact the school for admission, places and fees.',
    },
    ru: {
      h: 'Что рядом',
      li: [
        '<b>Школы, Алтынкале:</b> колледж Antalya Toplum (от детского сада до лицея, улица Пальмийе), Antalya Çocuk Köyü (детский сад и начальная школа, улица Джумхуриет); детские сады Rakun и Zeynep Öğretmen, ясли Masalya.',
        '<b>Школы, Ешильбайыр:</b> кампус колледжа Bahçeşehir Antalya (от детского сада до лицея, бульвар Акдениз), колледж Yeryüzü (средняя школа и лицей), Bilgin (детский сад и начальная школа, улица Акдениз); детские сады Deniz ve Orman, Çetin Tabiat, Pamir Batu, Meltem Saygu и Sevgi Dünyası.',
        '<b>Школы, соседние кварталы:</b> колледж Enlem (от детского сада до лицея, Йеникёй, улица Тургута Озала) и западный кампус колледжа Bahçeşehir (начальная и средняя школа, Небилер).',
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
