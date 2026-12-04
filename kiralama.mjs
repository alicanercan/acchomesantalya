// Ev sahiplerine kiralama hizmeti — 4 site ortak içerik (04.12.2026)
// Kaynak: "Kiralık daireniz boş mu bekliyor?" carousel'i (Ali Caner Can, Kiralama Profesyoneliniz).
// Kurallar: ev sahibinden kiralama komisyonu alınmaz; fotoğraf/ilan masrafı ACC'de; mülk yönetimi ayrı ve teklifle.
// Kanıtlanmamış süre/rakam iddiası yok ("20 gün" kullanılmadı). "12 dilde hizmet".
export const IG = 'https://instagram.com/acchomesantalya';
export const WA_KIRA = {
  tr: 'https://wa.me/905498043843?text=' + encodeURIComponent('Merhaba, KİRALIK dairem için görüşmek istiyorum.'),
  en: 'https://wa.me/905498043843?text=' + encodeURIComponent('Hello, I would like to talk about letting my property.'),
  ru: 'https://wa.me/905498043843?text=' + encodeURIComponent('Здравствуйте, хочу сдать свою недвижимость.'),
};

export const KIRA = {
  tr: {
    hook: 'Kiralık daireniz boş mu bekliyor?',
    cost: 'Boş geçen her ay, bir aylık kira kaybı',
    pains: [['İlan bekliyor, kimse aramıyor', 'Kötü fotoğraf ve tek kanal daireyi görünmez yapar.'], ['Gelen kiracıyı tanımıyorsunuz', 'Gelir, kefil ve referans kontrolü yapılmadan teslim riskli.'], ['Sorunlar teslimden sonra başlıyor', 'Kira takibi, artış, demirbaş ve hukuki süreçler.']],
    noFee: 'Ev sahibinden kiralama komisyonu almıyoruz. Fotoğraf, çekim ve ilan masraflarını ACC HOMES karşılıyor.',
    pillars: [
      ['1 · Doğru tanıtım', 'Kiralık dairenizi de satılık gibi pazarlıyoruz', [['Profesyonel fotoğraf, gerektiğinde drone çekimi', 'Kiralık için de, ücretsiz.'], ['Sadece Sahibinden’de değil', 'Kendi sitelerimizde, yurt içi ve yurt dışı ilan platformlarında.'], ['Yerli ve yabancı kiracıya', 'Türkçe, İngilizce ve Rusça ilan; ekibimiz 12 dilde hizmet veriyor.']]],
      ['2 · Doğru kiracı', 'Size uygun kiracıyla buluşturuyoruz', [['Ön eleme', 'Gelir, kefil ve referans kontrolü.'], ['Sözleşme ve depozito', 'Her şey yazılı, her şey kayıtlı.'], ['Fotoğraflı demirbaş ve teslim tutanağı', 'Çıkışta tartışmaya yer kalmaz.']]],
      ['3 · Teslimden sonra', 'Kiracıyı bulmakla işimiz bitmiyor', [['Yıllık artış hatırlatması', 'Kira dönüşünde yasal artış oranı ve yenileme.'], ['Hukuki süreçte yönlendirme', 'Gerektiğinde anlaşmalı avukatlarımızla.'], ['İsteyene tam kira yönetimi', 'Kira takibi ve aylık rapor; bakım, aidat, fatura ve DASK takibi. Ayrı ve isteğe bağlı hizmet, ihtiyaca göre teklifle. Yurt dışında yaşayan ev sahipleri için ideal.']]],
    ],
    whyT: 'Arkanızda kurumsal bir ekip var', why: [['100’lerce', 'ev sahibi referansı'], ['~50', 'iş ortağı'], ['12', 'dilde hizmet'], ['4,9', 'Google puanı']],
    ctaT: 'Kiralık dairenizi bugün bize emanet edin', ctaL: 'Dairenizi yerinde görelim, doğru kira bedelini verilerle belirleyelim ve tanıtıma başlayalım.',
    ctaWa: 'WhatsApp’tan “KİRALIK” yazın', ctaIg: 'Instagram’dan DM atın', pro: 'Kiralama profesyoneliniz: Ali Caner Can',
    faq: [
      ['Kiracıyı nasıl seçiyorsunuz?', 'Adayla görüşüyor; gelir, kefil ve referans bilgilerini kontrol ediyoruz. Son kararı her zaman siz veriyorsunuz.'],
      ['Daire ne kadar sürede kiralanır?', 'Bölgeye, fiyata ve evin durumuna göre değişir. Doğru kira bedeli ve iyi sunum süreyi en çok kısaltan iki şey; bu yüzden işe emsal kira analiziyle başlıyoruz.'],
      ['Yurt dışında yaşıyorum, kiralamayı uzaktan yapabilir miyim?', 'Evet. Gösterim, sözleşme ve teslimi biz yürütüyoruz; isterseniz tam kira yönetimiyle kira takibi ve aylık raporu da üstleniyoruz.'],
    ],
    kw: 'kiralık dairemi kiraya vermek istiyorum, evimi kiraya vermek istiyorum Antalya, kiralık evim var, kiracı bulmak, güvenilir kiracı, kiralık daire ilanı vermek, komisyonsuz kiraya verme, Antalya kira yönetimi, kiralık mülk yönetimi Antalya, emlakçıya kiraya vermek',
  },
  en: {
    hook: 'Is your rental property sitting empty?',
    cost: 'Every empty month is a month of lost rent',
    pains: [['The listing waits, nobody calls', 'Poor photos and a single channel make a home invisible.'], ['You don’t know the tenant', 'Handing over keys without income, guarantor and reference checks is a risk.'], ['Problems start after handover', 'Rent collection, increases, inventory and legal matters.']],
    noFee: 'We charge landlords no letting commission. ACC HOMES covers photography, filming and listing costs.',
    pillars: [
      ['1 · The right marketing', 'We market your rental like a property for sale', [['Professional photos, drone where useful', 'For rentals too, free of charge.'], ['Not just one portal', 'On our own sites and on Turkish and international listing platforms.'], ['Local and international tenants', 'Listings in Turkish, English and Russian; our team serves 12 languages.']]],
      ['2 · The right tenant', 'We match you with a tenant who fits', [['Pre-screening', 'Income, guarantor and reference checks.'], ['Lease and deposit', 'Everything in writing, everything on record.'], ['Photo inventory and handover report', 'No disputes at move-out.']]],
      ['3 · After handover', 'Finding the tenant is not where we stop', [['Yearly increase reminders', 'The legal increase rate and renewal at each anniversary.'], ['Guidance on legal matters', 'With our partner lawyers when needed.'], ['Full property management if you want it', 'Rent collection and monthly reports; maintenance, service charge, utility and DASK follow-up. A separate, optional service quoted to your needs; ideal for landlords living abroad.']]],
    ],
    whyT: 'A corporate team behind you', why: [['Hundreds of', 'landlord references'], ['~50', 'partners'], ['12', 'languages'], ['4.9', 'Google rating']],
    ctaT: 'Trust us with your rental today', ctaL: 'We see your home, set the right rent from real data and start marketing.',
    ctaWa: 'Message “RENT” on WhatsApp', ctaIg: 'DM us on Instagram', pro: 'Your letting professional: Ali Caner Can',
    faq: [
      ['How do you choose the tenant?', 'We meet applicants and check income, guarantor and references. You always make the final decision.'],
      ['How long does it take to let?', 'It depends on the area, the price and the condition of the home. The right rent and strong presentation shorten it most, so we start with a rental comparables analysis.'],
      ['I live abroad. Can I let my property remotely?', 'Yes. We handle viewings, the lease and handover; with full property management we also collect the rent and send monthly reports.'],
    ],
    kw: 'let my apartment Antalya, rent out my property in Antalya, landlord services Antalya, find a tenant Antalya, property management Antalya, letting agent Antalya, rental management Turkey, no landlord fee Antalya',
  },
  ru: {
    hook: 'Ваша квартира стоит пустой?',
    cost: 'Каждый пустой месяц — потерянная арендная плата',
    pains: [['Объявление висит, звонков нет', 'Плохие фото и один канал делают квартиру невидимой.'], ['Вы не знаете арендатора', 'Передача ключей без проверки дохода, поручителя и рекомендаций — риск.'], ['Проблемы начинаются после заселения', 'Оплата, индексация, опись и юридические вопросы.']],
    noFee: 'С владельцев комиссию за сдачу мы не берём. Съёмку и объявления оплачивает ACC HOMES.',
    pillars: [
      ['1 · Правильная подача', 'Продвигаем аренду как объект на продажу', [['Профессиональные фото, при необходимости дрон', 'И для аренды — бесплатно.'], ['Не только один портал', 'На наших сайтах, турецких и зарубежных площадках.'], ['Местным и иностранным арендаторам', 'Объявления на турецком, английском и русском; команда работает на 12 языках.']]],
      ['2 · Правильный арендатор', 'Подбираем подходящего арендатора', [['Предварительный отбор', 'Проверка дохода, поручителя и рекомендаций.'], ['Договор и депозит', 'Всё письменно и задокументировано.'], ['Опись с фото и акт передачи', 'Никаких споров при выезде.']]],
      ['3 · После заселения', 'Найти арендатора — не конец работы', [['Напоминание об индексации', 'Законный процент повышения и продление договора.'], ['Помощь в юридических вопросах', 'При необходимости с партнёрскими юристами.'], ['Полное управление по желанию', 'Сбор аренды и ежемесячный отчёт; обслуживание, аидат, счета и DASK. Отдельная услуга по запросу; удобно владельцам, живущим за границей.']]],
    ],
    whyT: 'За вами — профессиональная команда', why: [['Сотни', 'отзывов владельцев'], ['~50', 'партнёров'], ['12', 'языков'], ['4,9', 'рейтинг Google']],
    ctaT: 'Доверьте нам сдачу квартиры', ctaL: 'Осмотрим объект, определим ставку по реальным данным и начнём продвижение.',
    ctaWa: 'Напишите «АРЕНДА» в WhatsApp', ctaIg: 'Напишите в Instagram', pro: 'Ваш специалист по аренде: Али Джанер Джан',
    faq: [
      ['Как вы выбираете арендатора?', 'Встречаемся с кандидатами и проверяем доход, поручителя и рекомендации. Окончательное решение всегда за вами.'],
      ['Как быстро сдаётся квартира?', 'Зависит от района, цены и состояния. Правильная ставка и хорошая подача сокращают срок больше всего, поэтому начинаем с анализа аналогов.'],
      ['Я живу за границей. Можно сдать удалённо?', 'Да. Показы, договор и передачу ведём мы; при полном управлении также собираем аренду и присылаем отчёты.'],
    ],
    kw: 'сдать квартиру в Анталии, сдать недвижимость Анталия, найти арендатора Анталия, управление недвижимостью Анталия, агент по аренде Анталия, сдать квартиру в Турции без комиссии',
  },
};

// Siteden bağımsız, sade HTML (her sitenin kendi CSS'i ile uyumlu: h2/h3/ul/ol/p/a.btn)
export function kiraBlock(lang, { h = 'h2', btn = 'btn', ghost = 'btn ghost', wrap = (x) => x } = {}) {
  const k = KIRA[lang] || KIRA.tr;
  return wrap(`<${h}>${k.cost}</${h}>
<ol class="kira-pain">${k.pains.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ol>
<p><b>${k.noFee}</b></p>
${k.pillars.map(([e, t, items]) => `<p class="eyebrow">${e}</p><${h}>${t}</${h}><ul class="kira-list">${items.map(([a, b]) => `<li><b>${a}</b><br>${b}</li>`).join('')}</ul>`).join('\n')}
<${h}>${k.whyT}</${h}>
<ul class="kira-why">${k.why.map(([n, l]) => `<li><b>${n}</b> ${l}</li>`).join('')}</ul>
<${h}>${k.ctaT}</${h}><p>${k.ctaL}</p>
<p class="ctas"><a class="${btn}" href="${WA_KIRA[lang] || WA_KIRA.tr}" target="_blank" rel="noopener">${k.ctaWa}</a> <a class="${ghost}" href="${IG}" target="_blank" rel="noopener">${k.ctaIg}</a></p>
<p><small>${k.pro} · 0549 804 38 43</small></p>`);
}
