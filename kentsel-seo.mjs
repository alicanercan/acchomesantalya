// Kentsel dönüşüm hizmet sayfası ve site içi görünürlük kutuları (21.12.2026, Caner: "sitelerde daha fazla görünür hale getirelim").
// Bilgi kaynağı: Caner'in beyanı (bölge mahalleleri, ofis ekibi, "doğru müteahhit, doğru anlaşma"), posts5 / posts35 / posts29 rehberleri.
// Kurallar: kâr ya da oran vaadi yok, komisyon rakamı yok, "en iyi" iddiası yok, kişi adı yok.
const L3 = (tr, en, ru) => ({ tr, en, ru });
const det = (faq) => faq.map(([q, a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('');
const B = (slug, txt) => `<a href="{{URL:blog}}${slug}/">${txt}</a>`;
const MAIN = 'antalya-kentsel-donusum-rehberi-muratpasa-konyaalti';
const MAH = 'yesilbahce-sirinyali-fener-bahcelievler-kentsel-donusum';
const KIRACI = 'kentsel-donusumde-kiracinin-haklari';

const MAHALLE = ['Yeşilbahçe', 'Şirinyalı', 'Fener', 'Çağlayan', 'Gençlik', 'Zerdalilik', 'Demircikara', 'Bahçelievler', 'Yüksekalan', 'Varlık', 'Yıldız', 'Arapsuyu'];

const faq = {
  tr: [
    ['Kentsel dönüşümde ACC HOMES ne yapıyor?', 'Kat maliklerinin binası için doğru müteahhidi buluyor, teklifleri karşılaştırıyor ve kat karşılığı anlaşmayı mühendis, mimar ve hukuk desteğiyle birlikte kuruyoruz. Süreci sözleşmeden teslime kadar takip ediyoruz.'],
    ['Hangi mahallelerde çalışıyorsunuz?', `Muratpaşa ve Konyaaltı’nda; özellikle ${MAHALLE.join(', ')} mahallelerinde bölge ofisi olarak çalışıyoruz.`],
    ['Müteahhidi nasıl seçiyorsunuz?', 'Bitmiş işlerine, referanslarına, iskân aldığı projelere ve mali gücüne bakıyoruz. Birden fazla teklifi aynı şartlarla karşılaştırıp kat maliklerine yazılı olarak sunuyoruz.'],
    ['Kiracıysam ne olur?', 'Kiracıların da kanundan doğan hakları var. Ayrıntılar blogdaki “Kentsel dönüşümde kiracının hakları” yazımızda.'],
    ['İlk görüşme ücretli mi?', 'Hayır. Binanızı ve durumunuzu dinleyip ilk değerlendirmeyi ücretsiz yapıyoruz.'],
  ],
  en: [
    ['What does ACC HOMES do in urban renewal?', 'We find the right developer for the owners’ building, compare offers and set up the flat-for-land agreement with engineering, architecture and legal support. We follow the process from contract to handover.'],
    ['Which neighbourhoods do you cover?', `Muratpaşa and Konyaaltı, in particular ${MAHALLE.join(', ')}, where we work as the local office.`],
    ['How do you choose the developer?', 'We look at completed projects, references, occupancy permits obtained and financial strength. We compare several offers on the same terms and present them to the owners in writing.'],
    ['What if I am a tenant?', 'Tenants also have legal rights. See our blog guide on tenants’ rights in urban renewal.'],
    ['Is the first meeting free?', 'Yes. We listen to your situation and give a first assessment of your building free of charge.'],
  ],
  ru: [
    ['Чем ACC HOMES помогает при реновации?', 'Подбираем для собственников надёжного застройщика, сравниваем предложения и оформляем договор обмена «квартиры за участок» при поддержке инженеров, архитектора и юристов. Сопровождаем процесс от договора до сдачи.'],
    ['В каких кварталах вы работаете?', `Муратпаша и Коньяалты, особенно ${MAHALLE.join(', ')} — здесь мы работаем как местный офис.`],
    ['Как вы выбираете застройщика?', 'Смотрим на завершённые проекты, отзывы, полученные разрешения на заселение (искан) и финансовую устойчивость. Сравниваем несколько предложений на одинаковых условиях и письменно представляем их собственникам.'],
    ['Что если я арендатор?', 'У арендаторов тоже есть права по закону. Подробнее — в нашей статье о правах арендатора при реновации.'],
    ['Первая встреча платная?', 'Нет. Первую оценку вашего здания мы делаем бесплатно.'],
  ],
};

const html = {
  tr: `<p>Binanız kentsel dönüşüme girecekse en önemli iki karar şunlar: <b>doğru müteahhit</b> ve <b>doğru anlaşma</b>. ACC HOMES, Muratpaşa ve Konyaaltı’nda kat malikleri için bu iki kararı birlikte veriyor; güvenilir bir inşaat firmasıyla, yazılı ve şeffaf bir süreçle.</p>
<div class="cards3">
<div><h3>1. Binanızı değerlendiriyoruz</h3><p>İmar durumu, arsa payları ve bölgedeki emsallerle binanızın kentsel dönüşümdeki değerini çıkarıyoruz.</p></div>
<div><h3>2. Doğru müteahhidi buluyoruz</h3><p>Bitmiş işleri, referansları ve mali gücü kontrol edilmiş müteahhitlerden teklif alıyor, aynı şartlarla karşılaştırıyoruz.</p></div>
<div><h3>3. Anlaşmayı birlikte kuruyoruz</h3><p>Kat karşılığı paylaşım, teslim süresi, kira yardımı, teminatlar ve sözleşme maddelerini hukuk desteğiyle netleştiriyoruz.</p></div>
</div>
<h2>Ofisimizdeki ekip</h2>
<p>ACC Plaza’daki ekibimizde <b>inşaat, makine ve jeoloji mühendisleri</b>, <b>mimar</b> ve <b>iç mimar</b> var; sözleşme tarafında <b>hukuk desteği</b> sağlıyoruz. Teklifleri yalnızca fiyatla değil, proje, malzeme ve teslim şartlarıyla birlikte değerlendiriyoruz.</p>
<h2>Bölge ofisi olduğumuz mahalleler</h2>
<ul class="chips">${MAHALLE.map((m) => `<li>${m}</li>`).join('')}</ul>
<p>Mahalle mahalle durum için: ${B(MAH, 'Yeşilbahçe, Şirinyalı, Fener, Bahçelievler ve çevresinde kentsel dönüşüm rehberi')}.</p>
<h2>Süreç nasıl işler</h2>
<ol>
<li>Kat malikleriyle ön görüşme ve binanın durumunun dinlenmesi</li>
<li>Riskli yapı tespiti için lisanslı kuruluşa başvuru (gerekiyorsa)</li>
<li>Bina ve arsa değerlemesi, imar ve emsal analizi</li>
<li>Müteahhitlerden teklif alınması ve yazılı karşılaştırma</li>
<li>Kat malikleri kararı ve kat karşılığı sözleşmesinin hukuk desteğiyle hazırlanması</li>
<li>Tahliye, kira yardımı başvurusu ve yıkım</li>
<li>İnşaat takibi, iskân ve yeni dairelerin teslimi</li>
</ol>
<p>Ayrıntılı rehberler: ${B(MAIN, 'Antalya kentsel dönüşüm rehberi')} · ${B(MAH, 'mahalle rehberi')} · ${B(KIRACI, 'kiracının hakları')}</p>
<div class="callout"><b>Binanız için ücretsiz ilk görüşme</b> Binanızın adresini değil, yalnızca mahallesini ve kaç daire olduğunu yazmanız yeterli; sizi arayalım.</div>
{{SORUFORM}}
<h2>Sık sorulan sorular</h2>${det(faq.tr)}
<p><a href="{{URL:services}}">Tüm hizmetlerimiz →</a> · <a href="{{URL:sell}}">Evinizi satın →</a></p>`,
  en: `<p>If your building is going into urban renewal (kentsel dönüşüm), two decisions matter most: <b>the right developer</b> and <b>the right agreement</b>. In Muratpaşa and Konyaaltı, ACC HOMES helps owners make both, with a reliable construction firm and a written, transparent process.</p>
<div class="cards3">
<div><h3>1. We assess your building</h3><p>Zoning, land shares and local comparables tell us what your building is worth in urban renewal.</p></div>
<div><h3>2. We find the right developer</h3><p>We collect offers from developers whose completed projects, references and finances we have checked, and compare them on the same terms.</p></div>
<div><h3>3. We set up the agreement with you</h3><p>Flat-for-land shares, delivery time, rent support, guarantees and contract terms, agreed with legal support.</p></div>
</div>
<h2>Our in-house team</h2>
<p>Our team at ACC Plaza includes <b>civil, mechanical and geological engineers</b>, an <b>architect</b> and an <b>interior architect</b>, and we provide <b>legal support</b> on the contract. We judge offers not only on price but on the project, materials and delivery terms.</p>
<h2>Neighbourhoods where we are the local office</h2>
<ul class="chips">${MAHALLE.map((m) => `<li>${m}</li>`).join('')}</ul>
<p>Neighbourhood by neighbourhood: ${B(MAH, 'urban renewal in Yeşilbahçe, Şirinyalı, Fener, Bahçelievler and nearby')}.</p>
<h2>How the process works</h2>
<ol>
<li>First meeting with the owners</li>
<li>Risky-building assessment by a licensed firm (where needed)</li>
<li>Building and land valuation, zoning and comparables</li>
<li>Offers from developers, compared in writing</li>
<li>Owners’ decision and the flat-for-land contract, prepared with legal support</li>
<li>Vacating, rent support application and demolition</li>
<li>Construction follow-up, occupancy permit and handover of the new flats</li>
</ol>
<p>Detailed guides: ${B(MAIN, 'Antalya urban renewal guide')} · ${B(MAH, 'neighbourhood guide')} · ${B(KIRACI, 'tenants’ rights')}</p>
<div class="callout"><b>Free first meeting for your building</b> Just tell us the neighbourhood and the number of flats; we will call you.</div>
{{SORUFORM}}
<h2>Frequently asked questions</h2>${det(faq.en)}
<p><a href="{{URL:services}}">All our services →</a></p>`,
  ru: `<p>Если ваш дом попадает под реновацию (кентсель дёнюшюм), важнее всего два решения: <b>правильный застройщик</b> и <b>правильный договор</b>. В Муратпаше и Коньяалты ACC HOMES помогает собственникам принять оба — с надёжной строительной компанией и письменным, прозрачным процессом.</p>
<div class="cards3">
<div><h3>1. Оцениваем ваш дом</h3><p>Зонирование, доли в участке и аналоги района показывают стоимость дома при реновации.</p></div>
<div><h3>2. Подбираем застройщика</h3><p>Собираем предложения застройщиков с проверенными завершёнными проектами, отзывами и финансами и сравниваем их на одинаковых условиях.</p></div>
<div><h3>3. Оформляем договор вместе с вами</h3><p>Доли «квартиры за участок», срок сдачи, помощь с арендой, гарантии и условия договора — с юридической поддержкой.</p></div>
</div>
<h2>Наша команда в офисе</h2>
<p>В команде ACC Plaza есть <b>инженеры-строители, инженеры-механики и геологи</b>, <b>архитектор</b> и <b>дизайнер интерьеров</b>; по договору мы даём <b>юридическую поддержку</b>.</p>
<h2>Кварталы, где мы местный офис</h2>
<ul class="chips">${MAHALLE.map((m) => `<li>${m}</li>`).join('')}</ul>
<p>Подробно по кварталам: ${B(MAH, 'реновация в Ешильбахче, Ширинъялы, Фенере, Бахчелиэвлере и рядом')}.</p>
<h2>Как проходит процесс</h2>
<ol>
<li>Первая встреча с собственниками</li>
<li>Экспертиза аварийности лицензированной организацией (при необходимости)</li>
<li>Оценка здания и участка, зонирование и аналоги</li>
<li>Предложения застройщиков и письменное сравнение</li>
<li>Решение собственников и договор «квартиры за участок» с юридической поддержкой</li>
<li>Выселение, заявка на помощь с арендой и снос</li>
<li>Контроль стройки, искан и передача новых квартир</li>
</ol>
<div class="callout"><b>Бесплатная первая встреча</b> Укажите только квартал и количество квартир — мы перезвоним.</div>
{{SORUFORM}}
<h2>Частые вопросы</h2>${det(faq.ru)}
<p><a href="{{URL:services}}">Все услуги →</a></p>`,
};

const donusum = {
  seg: { tr: 'kentsel-donusum', en: 'urban-renewal-antalya', ru: 'renovatsiya-antalya' },
  nav: L3('Kentsel Dönüşüm', 'Urban Renewal', 'Реновация'),
  tr: { title: 'Antalya Kentsel Dönüşüm: Doğru Müteahhit, Doğru Anlaşma', desc: 'Muratpaşa ve Konyaaltı’nda binanız kentsel dönüşüme mi girecek? ACC HOMES doğru müteahhidi bulur, kat karşılığı anlaşmayı mühendis, mimar ve hukuk desteğiyle kurar. Ücretsiz ilk görüşme.', lead: 'Yeşilbahçe, Şirinyalı, Fener, Bahçelievler, Arapsuyu ve çevresinde kat malikleri için bölge ofisi.', html: html.tr, faq: faq.tr },
  en: { title: 'Urban Renewal in Antalya: The Right Developer, the Right Deal', desc: 'Is your building in Muratpaşa or Konyaaltı going into urban renewal? ACC HOMES finds the right developer and sets up the flat-for-land deal with engineering, architecture and legal support.', lead: 'The local office for owners in Yeşilbahçe, Şirinyalı, Fener, Bahçelievler, Arapsuyu and nearby.', html: html.en, faq: faq.en },
  ru: { title: 'Реновация в Анталии: правильный застройщик и правильный договор', desc: 'Ваш дом в Муратпаше или Коньяалты идёт под реновацию? ACC HOMES подберёт застройщика и оформит договор «квартиры за участок» с инженерами, архитектором и юристами.', lead: 'Местный офис для собственников в Ешильбахче, Ширинъялы, Фенере, Бахчелиэвлере, Арапсуйу и рядом.', html: html.ru, faq: faq.ru },
};
// pageCorporate SSS'yi yalnız şemaya koyar; burada görünür SSS html içinde.
export const PAGES7 = { donusum };

// Site içi görünürlük kutusu (mahalle sayfaları, bölge rehberleri, blog yazıları, ana sayfa).
const BOX = {
  tr: (u, m) => `<div class="callout"><b>🏗️ ${m ? `${m}’da binanız kentsel dönüşüme mi girecek?` : 'Binanız kentsel dönüşüme mi girecek?'}</b> Doğru müteahhidi bulup kat karşılığı anlaşmayı mühendis, mimar ve hukuk desteğiyle birlikte kuruyoruz. <a href="${u}">Kentsel dönüşüm hizmetimiz →</a></div>`,
  en: (u, m) => `<div class="callout"><b>🏗️ ${m ? `Is your building in ${m} going into urban renewal?` : 'Is your building going into urban renewal?'}</b> We find the right developer and set up the flat-for-land deal with engineering, architecture and legal support. <a href="${u}">Our urban renewal service →</a></div>`,
  ru: (u, m) => `<div class="callout"><b>🏗️ ${m ? `Ваш дом в квартале ${m} идёт под реновацию?` : 'Ваш дом идёт под реновацию?'}</b> Подберём застройщика и оформим договор «квартиры за участок» с инженерами, архитектором и юристами. <a href="${u}">Услуга реновации →</a></div>`,
};
export const donusumBox = (lang, u, m) => (BOX[lang] ? BOX[lang](u, m) : '');
// Kutunun gösterileceği mahalle sayfaları (mahalleler.mjs slug) ve bölge rehberleri (areas.mjs slug)
export const DONUSUM_MAH = ['yesilbahce', 'sirinyali', 'fener', 'caglayan'];
export const DONUSUM_AREA = ['muratpasa', 'konyaalti'];
export const DONUSUM_LARA = ['yesilbahce', 'sirinyali', 'fener', 'caglayan', 'demircikara'];
