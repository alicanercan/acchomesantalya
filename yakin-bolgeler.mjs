// "Yakında neler var" bölümleri: Altıntaş (Aksu) ve Konyaaltı (Hurma, Liman-Sarısu).
// Ana site (areas.mjs, mahalleler.mjs) ve altintassatilikdaire.com (altintas/content.mjs) ortak kullanır.
// Kaynaklar: okul.com.tr Aksu ve Konyaaltı özel okulları (Aralık 2026), MEB kurum kayıtları,
// Akdeniz Üniversitesi Hastanesi iletişim sayfası (Pınarbaşı, Dumlupınar Bulvarı).
// Altıntaş sağlık ocağı, marketler ve yakın okullar: Caner'in saha bilgisi (06.12.2026).
const H = { tr: 'Yakında neler var', en: 'What is nearby', ru: 'Что рядом' };
const SRC = {
  tr: (b) => `Okul listesi: okul.com.tr ve MEB kurum kayıtları, ${b} özel okulları, Aralık 2026. Yalnızca özel okullar; kayıt, kontenjan ve ücret için okulla görüşün.`,
  en: (b) => `School list: okul.com.tr and Ministry of Education records, private schools in ${b}, December 2026. Private schools only; contact the school for admission, places and fees.`,
  ru: (b) => `Список школ: okul.com.tr и реестр Министерства образования, частные школы ${b}, декабрь 2026. Только частные школы; о приёме, местах и стоимости уточняйте в самой школе.`,
};
const wrap = (lang, li, b, h2 = true) => `${h2 ? `<h2>${H[lang] || H.en}</h2>` : ''}<ul class="ticks">${li.map((x) => `<li>${x}</li>`).join('')}</ul><p class="srcs">${(SRC[lang] || SRC.en)(b)}</p>`;

// Altıntaş (Aksu). h2=false: başlığı sayfa kendisi veriyorsa (altintassatilikdaire.com bölüm başlığı).
export function altintasYakin(lang, h2 = true) {
  const L = {
    tr: [
      '<b>Okullar:</b> Altıntaş’ta devlet okulları var; özel okul tarafında mahallede yalnızca Bal Küpü Anaokulu kayıtlı. Yakın özel okullar Antalya Koleji Lara ve TED Antalya Koleji; komşu Güzeloba’daki tüm okullar da (İSTEK Lara, Düşünür, Teori, Taç, Mürekkep, Bilfen Anaokulu) Altıntaş’a yakın. Çağlayan’da Bilfen, Bahçeşehir Koleji Lara ve Lara Okyanus Koleji var.',
      '<b>Sağlık:</b> Komşu Ermenek’te aile sağlığı merkezi (sağlık ocağı) var. Güzeloba’daki hastaneler, başta Özel Anatolia Hospital Lara (2246. Sokak), Altıntaş’a yakın.',
      '<b>Alışveriş:</b> File, Migros ve indirim marketleri mahallede; Macrocenter da Altıntaş’ta yeni şube açtı.',
      '<b>Ulaşım:</b> Antalya Havalimanı mahallenin hemen yanında. Antalya tramvayının T1B hattı Aksu ve EXPO yönüne gidiyor.',
    ],
    en: [
      '<b>Schools:</b> Altıntaş has state schools; on the private side, only Bal Küpü Kindergarten is registered in the neighbourhood. Nearby private schools include Antalya Koleji Lara and TED Antalya College, and all the schools in neighbouring Güzeloba (İSTEK Lara, Düşünür, Teori, Taç, Mürekkep, Bilfen Kindergarten) are close to Altıntaş. Bilfen, Bahçeşehir College Lara and Lara Okyanus College are in Çağlayan.',
      '<b>Healthcare:</b> There is a family health centre in neighbouring Ermenek. The hospitals in Güzeloba, above all Anatolia Hospital Lara (2246. Sokak), are close to Altıntaş.',
      '<b>Shopping:</b> File, Migros and discount supermarkets are in the neighbourhood, and Macrocenter has recently opened a branch in Altıntaş.',
      '<b>Transport:</b> Antalya Airport is right next to the neighbourhood. The T1B line of the Antalya tram runs towards Aksu and EXPO.',
    ],
    ru: [
      '<b>Школы:</b> в Алтынташе есть государственные школы; из частных в квартале зарегистрирован только детский сад Bal Küpü. Рядом частные Antalya Koleji Lara и колледж TED Antalya, а все школы соседней Гюзелобы (İSTEK Lara, Düşünür, Teori, Taç, Mürekkep, детский сад Bilfen) недалеко от Алтынташа. В Чаглаяне — Bilfen, Bahçeşehir Lara и Lara Okyanus.',
      '<b>Медицина:</b> в соседнем Эрменеке есть семейная поликлиника. Больницы Гюзелобы, прежде всего Anatolia Hospital Lara (2246. Sokak), рядом с Алтынташем.',
      '<b>Покупки:</b> в квартале есть File, Migros и дискаунтеры; недавно в Алтынташе открылся Macrocenter.',
      '<b>Транспорт:</b> аэропорт Анталии рядом с кварталом. Линия трамвая T1B идёт в сторону Аксу и EXPO.',
    ],
  };
  return wrap(lang, L[lang] || L.en, { tr: 'Aksu', en: 'Aksu', ru: 'Аксу' }[lang] || 'Aksu', h2);
}

// Konyaaltı: which = 'liman' (Liman ve Sarısu sayfası) | 'hurma'
export function konyaaltiYakin(lang, which) {
  const OK = {
    tr: {
      liman: '<b>Okullar, Liman:</b> Antalya Koleji Konyaaltı ve Konyaaltı Okyanus Koleji (ikisi de anaokulundan ortaokula, Akdeniz Bulvarı), Konyaaltı Girne Koleji (anaokulundan liseye, 60. Sokak).',
      sarisu: '<b>Okullar, Sarısu:</b> Konyaaltı Uğur Okulları (anaokulundan ortaokula, 161. Sokak).',
      hurma: '<b>Okullar:</b> Hurma’ya en yakın özel okullar komşu Liman ve Sarısu’da: Antalya Koleji Konyaaltı, Konyaaltı Okyanus Koleji, Girne Koleji ve Uğur Okulları.',
      kon: '<b>Konyaaltı’nın büyük kampüsleri:</b> Bahçeşehir Koleji ve İSTEK Konyaaltı (anaokulundan liseye) Mollayusuf’ta, Uncalı yönünde.',
      uni: '<b>Üniversite ve hastane:</b> Akdeniz Üniversitesi kampüsü ve Akdeniz Üniversitesi Hastanesi Pınarbaşı’nda, Dumlupınar Bulvarı üzerinde. Özel Olimpos Hastanesi Öğretmenevleri’nde.',
      shop: '<b>Alışveriş:</b> 5M Migros, Arapsuyu’nda Atatürk Bulvarı üzerinde.',
    },
    en: {
      liman: '<b>Schools, Liman:</b> Antalya Koleji Konyaaltı and Konyaaltı Okyanus College (both kindergarten to middle school, Akdeniz Bulvarı), Konyaaltı Girne College (kindergarten to high school, 60. Sokak).',
      sarisu: '<b>Schools, Sarısu:</b> Konyaaltı Uğur Schools (kindergarten to middle school, 161. Sokak).',
      hurma: '<b>Schools:</b> The nearest private schools to Hurma are in neighbouring Liman and Sarısu: Antalya Koleji Konyaaltı, Konyaaltı Okyanus College, Girne College and Uğur Schools.',
      kon: '<b>Konyaaltı’s large campuses:</b> Bahçeşehir College and İSTEK Konyaaltı (kindergarten to high school) are in Mollayusuf, towards Uncalı.',
      uni: '<b>University and hospital:</b> Akdeniz University campus and Akdeniz University Hospital are in Pınarbaşı on Dumlupınar Bulvarı. Olimpos private hospital is in Öğretmenevleri.',
      shop: '<b>Shopping:</b> 5M Migros, in Arapsuyu on Atatürk Bulvarı.',
    },
    ru: {
      liman: '<b>Школы, Лиман:</b> Antalya Koleji Konyaaltı и колледж Konyaaltı Okyanus (оба — от детского сада до средней школы, бульвар Акдениз), колледж Konyaaltı Girne (от детского сада до лицея, 60. Sokak).',
      sarisu: '<b>Школы, Сарысу:</b> Konyaaltı Uğur (от детского сада до средней школы, 161. Sokak).',
      hurma: '<b>Школы:</b> ближайшие частные школы — в соседних Лимане и Сарысу: Antalya Koleji Konyaaltı, колледж Konyaaltı Okyanus, колледж Girne и школы Uğur.',
      kon: '<b>Крупные кампусы Коньяалты:</b> колледж Bahçeşehir и İSTEK Konyaaltı (от детского сада до лицея) — в Моллаюсуфе, в сторону Унджалы.',
      uni: '<b>Университет и больница:</b> кампус и больница Университета Акдениз — в Пынарбашы, на бульваре Думлупынар. Частная больница Olimpos — в Огретменевлери.',
      shop: '<b>Покупки:</b> 5M Migros в Арапсуйу, на бульваре Ататюрка.',
    },
  };
  const t = OK[lang] || OK.en;
  const li = which === 'hurma' ? [t.hurma, t.kon, t.uni, t.shop] : [t.liman, t.sarisu, t.kon, t.uni, t.shop];
  return wrap(lang, li, { tr: 'Konyaaltı', en: 'Konyaaltı', ru: 'Коньяалты' }[lang] || 'Konyaaltı');
}
