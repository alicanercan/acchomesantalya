// ACC VILLAS blog (21.12.2026): kentsel dönüşüme giren dairenin malikleri için seçenekler — dönüşümü beklemek mi, payını değerlendirip villaya geçmek mi.
// Mevzuat ana sitedeki mahalle rehberiyle uyumlu (7471 salt çoğunluk, 15 gün itiraz, Yarısı Bizden yalnız İstanbul). Rakam ve getiri vaadi yok. Hukuki görüş değildir.
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const MAIN = 'https://acchomesantalya.com';
const KD = { tr: `${MAIN}/blog/yesilbahce-sirinyali-fener-bahcelievler-kentsel-donusum/`, en: `${MAIN}/en/blog/yesilbahce-sirinyali-fener-bahcelievler-kentsel-donusum/`, ru: `${MAIN}/ru/blog/yesilbahce-sirinyali-fener-bahcelievler-kentsel-donusum/` };

export const VILLA_DONUSUM_POST = {
  cat: 'rehber', date: '2026-12-21', img: 'on-cephe-dag-manzarasi', cover: '/blog-kentsel-donusum-villa.webp',
  slug: 'dairem-kentsel-donusume-girdi-villaya-gecmek', slugEn: 'urban-renewal-flat-owners-moving-to-a-villa', slugRu: 'renovaciya-kvartiry-ili-pereezd-v-villu',
  tr: {
    t: 'Daireniz kentsel dönüşüme mi girdi? Beklemek mi, villaya geçmek mi',
    d: 'Muratpaşa ve Konyaaltı’nda dairesi kentsel dönüşüme giren malikler için seçenekler: kat karşılığını beklemek ya da dairenin değerini değerlendirip Döşemealtı, Lara veya Konyaaltı’nda villaya geçmek.',
    b: [
      ['Dönüşüm bir karar anı', '<p>Yeşilbahçe, Şirinyalı, Fener, Bahçelievler, Varlık, Yıldız ya da Arapsuyu’nda binanız dönüşüme girdiğinde önünüzde birkaç yıllık bir süreç var: yıkım, inşaat, kira ve sonunda çoğu zaman eskisine yakın ya da daha küçük bir daire. Bazı aileler için bu, apartmandan bahçeli bir eve geçmeyi düşünmek için doğru zaman.</p>'],
      ['Seçenek 1: Dönüşümü beklemek', ul(['Yeni, depreme dayanıklı bir daireye aynı mahallede dönersiniz.', 'İnşaat süresince kira yardımı malike 18 aya kadar ödenir; tutarı il grubuna göre belirlenir.', 'Kat karşılığında daireniz eskisinden küçük olabilir; teslim süresi müteahhide bağlıdır.'])],
      ['Seçenek 2: Değeri değerlendirip villaya geçmek', ul(['Dairenizin ve arsa payınızın bugünkü değerini bölge verisiyle çıkarırız.', 'Bu değeri Döşemealtı, Lara–Kundu ya da Konyaaltı’ndaki hazır villalarla karşılaştırırız; bütçeye göre müstakil, ikiz ya da site içi villa seçenekleri çıkar.', 'Yıllarca kira ve şantiye beklemeden bahçeli bir eve taşınırsınız.'])],
      ['Kararı netleştiren sorular', '<ol><li>Dönüşüm sonunda bana kaç m² net daire düşecek, ne zaman teslim alacağım?</li><li>Dairemin ve arsa payımın bugünkü piyasa değeri ne?</li><li>Bu bütçeyle hangi bölgede, nasıl bir villa alınabiliyor?</li><li>Çocukların okulu ve işe ulaşım açısından hangi bölge uygun?</li></ol>'],
      ['Mevzuat ve mahalle notları', `<p>Dönüşüm kararı artık hisseleri oranında salt çoğunlukla alınıyor; riskli yapı raporuna 15 gün içinde itiraz edilebiliyor; “Yarısı Bizden” yalnızca İstanbul’da geçerli. Mahalle mahalle ayrıntılar için: <a href="${KD.tr}">Yeşilbahçe, Şirinyalı, Fener ve çevresinde kentsel dönüşüm rehberi</a>.</p><p><small>Genel bilgilendirmedir; hukuki görüş yerine geçmez.</small></p>`],
    ],
    end: 'Dairenizin bugünkü değerini çıkaralım ve aynı bütçeyle alabileceğiniz villaları birlikte görelim; WhatsApp’tan ya da DM’den yazın.',
  },
  en: {
    t: 'Is your flat going into urban renewal? Wait, or move to a villa',
    d: 'Options for owners in Muratpaşa and Konyaaltı whose building is going into urban renewal: wait for the new flat, or use your flat’s value to move to a villa in Döşemealtı, Lara or Konyaaltı.',
    b: [
      ['Renewal is a decision point', '<p>When a building in Yeşilbahçe, Şirinyalı, Fener, Bahçelievler, Varlık, Yıldız or Arapsuyu goes into urban renewal (kentsel dönüşüm), owners face a process of several years: demolition, construction, renting elsewhere and often a flat no bigger than before. For some families this is the right moment to consider a house with a garden.</p>'],
      ['Option 1: wait for renewal', ul(['You return to a new, earthquake-resistant flat in the same neighbourhood.', 'Owners receive state rent assistance for up to 18 months.', 'Under floor-for-land the new flat may be smaller, and delivery depends on the contractor.'])],
      ['Option 2: use the value and move to a villa', ul(['We establish today’s value of your flat and land share from neighbourhood data.', 'We compare it with ready villas in Döşemealtı, Lara–Kundu or Konyaaltı: detached, semi-detached or in a gated community.', 'You move into a home with a garden without years of renting and waiting.'])],
      ['More detail', `<p>A simple majority of owners by share now decides; objections to a risk report must be filed within 15 days. See the <a href="${KD.en}">urban renewal guide for Yeşilbahçe, Şirinyalı, Fener and nearby</a>.</p><p><small>General information, not legal advice.</small></p>`],
    ],
    end: 'Let us value your flat and show you the villas the same budget can buy; message us on WhatsApp.',
  },
  ru: {
    t: 'Ваш дом идёт под реновацию? Ждать или переехать в виллу',
    d: 'Варианты для собственников в Муратпаше и Коньяалты, чей дом идёт под реновацию: ждать новую квартиру или использовать её стоимость для переезда в виллу в Дёшемеалты, Ларе или Коньяалты.',
    b: [
      ['Реновация — момент решения', '<p>Когда дом в Ешильбахче, Ширинъялы, Фенере, Бахчелиэвлере, Варлыке, Йылдызе или Арапсую идёт под реновацию, собственников ждут несколько лет сноса, стройки и аренды, а новая квартира часто не больше прежней. Для многих семей это повод подумать о доме с садом.</p>'],
      ['Вариант 1: ждать', ul(['Новая сейсмостойкая квартира в том же районе.', 'Государственная помощь с арендой собственнику до 18 месяцев.', 'При обмене с застройщиком квартира может быть меньше.'])],
      ['Вариант 2: переезд в виллу', ul(['Оцениваем текущую стоимость квартиры и доли участка.', 'Сравниваем с готовыми виллами в Дёшемеалты, Ларе–Кунду и Коньяалты.', 'Переезд в дом с садом без лет ожидания.'])],
      ['Подробнее', `<p>Решение принимается простым большинством по долям. Подробно: <a href="${KD.ru}">руководство по реновации</a>.</p><p><small>Информационный материал, не юридическая консультация.</small></p>`],
    ],
    end: 'Оценим вашу квартиру и покажем виллы в том же бюджете; пишите в WhatsApp.',
  },
};
