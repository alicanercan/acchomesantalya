// ACC VILLAS — bölge × tip sayfaları (05.12.2026): "Döşemealtı satılık villa", "Döşemealtı kiralık villa" vb.
// Rakip incelemesi (antalyavilla.com) sonrası: başlıkta ilan sayısı ve en düşük fiyat, portföyden hesaplanan veriler,
// CollectionPage + ItemList + BreadcrumbList + FAQPage. Aktif ilanı olmayan bölge/tip için sayfa üretilmez (ince içerik yok).
// Kurallar: fiyat artışı / getiri vaadi yok, "en iyi" iddiası yok, rakamlar yalnız portföyden.
export const RT_PATH = {
  sale: { tr: (k) => `/${k}-satilik-villa/`, en: (k) => `/en/villas-for-sale-${k}/`, ru: (k) => `/ru/prodazha-vill-${k}/` },
  rent: { tr: (k) => `/${k}-kiralik-villa/`, en: (k) => `/en/villas-for-rent-${k}/`, ru: (k) => `/ru/arenda-vill-${k}/` },
};

const ruN = (c) => { const a = c % 10, b = c % 100; return a === 1 && b !== 11 ? 'объект' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'объекта' : 'объектов'; };
const U = {
  tr: {
    h1: { sale: (n) => `${n} Satılık Villalar`, rent: (n) => `${n} Kiralık Villalar` },
    title: { sale: (n, c, m) => `${n} Satılık Villa (${c} İlan)${m ? ` – ${m}’den başlayan` : ''}`, rent: (n, c, m) => `${n} Kiralık Villa (${c} İlan)${m ? ` – ${m}` : ''}` },
    desc: { sale: (n, c, m) => `${lo(n)} ${c} satılık villa${m ? `, en uygun ${m}` : ''}. Havuzlu, müstakil ve site içi villalar; bölge rehberi, fiyatı belirleyen etkenler, yabancıya satış ve tapu süreci.`, rent: (n, c, m) => `${lo(n)} ${c} kiralık villa${m ? `, ${m}’den başlayan` : ''}. Uzun dönem kiralık havuzlu ve müstakil villalar, kira sözleşmesi ve bölge rehberi.` },
    crumbs: ['ACC VILLAS', 'Bölgeler'],
    st: { cnt: 'Aktif ilan', min: 'En uygun', m2: 'Ortalama brüt alan', pool: 'Havuzlu', det: 'Müstakil', site: 'Site içi' },
    lead: { sale: (n) => `${lo(n)} satılık villaları tek sayfada topladık. Liste ACC VILLAS portföyünden her yayında güncellenir; rakamlar aşağıdaki ilanlardan hesaplanır.`, rent: (n) => `${lo(n)} uzun dönem kiralık villalar. Liste ACC VILLAS portföyünden her yayında güncellenir.` },
    listH: { sale: (n) => `${n} satılık villa ilanları`, rent: (n) => `${n} kiralık villa ilanları` },
    lifeH: (n) => `${lo(n)} villa yaşamı`,
    roomH: 'Oda sayısına göre ilanlar', roomCols: ['Plan', 'İlan', 'En uygun fiyat'],
    factorsH: 'Fiyatı belirleyen etkenler',
    factors: [['Arsa ve kapalı alan', 'Aynı bölgede arsa büyüklüğü ve brüt alan fiyatı en çok değiştiren iki etken.'], ['Müstakil mi, site içi mi', 'Müstakil villa mahremiyet sunar; site içi villada güvenlik ve ortak alan vardır, aidat çıkar.'], ['Havuz ve bahçe', 'Özel havuz ve kullanılabilir bahçe hem yaşamı hem talebi doğrudan etkiler.'], ['Yapı yılı ve iskân', 'İskânı alınmış, yaşı genç ve yalıtımı iyi villalar daha az sürpriz çıkarır.'], ['Manzara ve konum', 'Deniz, dağ ya da doğa manzarası; ana yola, okula ve hastaneye mesafe.']],
    buyH: (n) => `${lo(n)} villa almadan önce kontrol listesi`,
    buy: ['Tapu türü (kat mülkiyeti / müstakil tapu) ve iskân durumu', 'İmar durumu, havuz ve ek yapıların ruhsatı', 'Borç, haciz ve ipotek sorgusu', 'Kanalizasyon, su ve doğalgaz bağlantısı', 'Benzer villaların gerçek satış fiyatları (emsal)', 'Tapu harcı, döner sermaye ve yıllık emlak vergisi'],
    rentH: (n) => `${lo(n)} villa kiralarken`,
    rentL: ['Uzun dönem kira sözleşmesi yazılı yapılır; depozito ve demirbaş listesi kayda geçer', 'Teslimde fotoğraflı tutanak; çıkışta tartışmaya yer kalmaz', 'Aidat, havuz ve bahçe bakımının kimde olduğu sözleşmede yazar', 'Kira artışı yasal sınır içinde, sözleşme yıldönümünde yapılır', 'Kısa dönem (günlük, haftalık) kiralama ayrı izin belgesi gerektirir'],
    forH: 'Yabancı alıcılar',
    forP: 'Yabancılar Antalya’da villa satın alabilir. Belirli yatırım tutarları ikamet izni ve Türk vatandaşlığı başvurusunun önünü açar; güncel şartları ve anlaşmalı avukatlarımızla süreci Golden Visa sayfamızda anlatıyoruz.',
    forL: 'Golden Visa ve vatandaşlık',
    procH: 'ACC VILLAS ile süreç',
    proc: { sale: ['İhtiyacınızı ve bütçenizi konuşuruz', 'Size uygun villaları seçer, yerinde ya da online gösteririz', 'Hukuki ön kontrol ve emsal analizi', 'Pazarlık ve yazılı ön sözleşme', 'Tapu günü ve teslim'], rent: ['Beklentinizi konuşuruz', 'Uygun villaları gösteririz', 'Ev sahibiyle şartları netleştiririz', 'Yazılı sözleşme ve depozito', 'Fotoğraflı teslim'] },
    faqH: 'Sık sorulan sorular',
    faqX: { sale: (n, c, m) => [[`${lo(n)} kaç satılık villa var?`, `ACC VILLAS portföyünde şu an ${lo(n)} ${c} aktif satılık villa ilanı var${m ? `; en uygun fiyat ${m}` : ''}. Yayınlanmayan (gizli satış) villalar için bize yazabilirsiniz.`], [`${lo(n)} villa alırken nelere dikkat etmeliyim?`, 'Tapu türü, iskân, imar ve ruhsat durumu, borç/haciz sorgusu ve altyapı bağlantıları. Bu kontrolleri alım sürecinde sizinle birlikte yapıyoruz.']], rent: (n, c, m) => [[`${lo(n)} kaç kiralık villa var?`, `ACC VILLAS portföyünde şu an ${lo(n)} ${c} kiralık villa ilanı var${m ? `; aylık kira ${m}’den başlıyor` : ''}.`], ['Kısa dönem kiralık villa ilanı veriyor musunuz?', 'Bu sayfadaki ilanlar uzun dönem kiralıktır. Kısa dönem kiralama ayrı izin belgesi gerektirir.']] },
    relH: 'İlgili sayfalar', other: { sale: (n) => `${n} kiralık villalar`, rent: (n) => `${n} satılık villalar` }, guide: (n) => `${n} bölge rehberi`, near: { sale: (n) => `${n} satılık villa`, rent: (n) => `${n} kiralık villa` },
    ctaH: { sale: 'Aradığınız villayı birlikte bulalım', rent: 'Villanızı kiraya mı vermek istiyorsunuz?' }, ctaP: { sale: 'Bütçenizi ve beklentinizi yazın; portföydeki ve yayında olmayan villaları size özel seçelim.', rent: 'Ev sahibinden kiralama komisyonu almıyoruz; fotoğraf ve ilan masrafları bizden.' },
    ctaB: { sale: ['WhatsApp’tan yazın', 'Ücretsiz villa değerleme'], rent: ['WhatsApp’tan yazın', 'Villamı kiraya vermek istiyorum'] },
    upd: 'Son güncelleme',
  },
  en: {
    h1: { sale: (n) => `Villas for Sale in ${n}`, rent: (n) => `Villas for Rent in ${n}` },
    title: { sale: (n, c, m) => `Villas for Sale in ${n} (${c} Listings)${m ? ` – from ${m}` : ''}`, rent: (n, c, m) => `Villas for Rent in ${n} (${c} Listings)${m ? ` – from ${m}` : ''}` },
    desc: { sale: (n, c, m) => `${c} villas for sale in ${n}${m ? `, from ${m}` : ''}. Pool, detached and gated villas; area guide, price factors, buying as a foreigner and the title deed process.`, rent: (n, c, m) => `${c} villas for long-term rent in ${n}${m ? `, from ${m}` : ''}. Villas with pool and detached homes, lease terms and area guide.` },
    crumbs: ['ACC VILLAS', 'Areas'],
    st: { cnt: 'Active listings', min: 'From', m2: 'Average gross area', pool: 'With pool', det: 'Detached', site: 'In a complex' },
    lead: { sale: (n) => `All villas for sale in ${n} on one page. The list is updated from the ACC VILLAS portfolio on every publish; the figures are calculated from the listings below.`, rent: (n) => `Villas for long-term rent in ${n}. The list is updated from the ACC VILLAS portfolio on every publish.` },
    listH: { sale: (n) => `Villas for sale in ${n}`, rent: (n) => `Villas for rent in ${n}` },
    lifeH: (n) => `Villa living in ${n}`,
    roomH: 'Listings by layout', roomCols: ['Layout', 'Listings', 'From'],
    factorsH: 'What drives the price',
    factors: [['Plot and interior area', 'Within the same area, plot size and gross area move the price most.'], ['Detached or gated', 'A detached villa offers privacy; a gated complex adds security and shared facilities, with a service charge.'], ['Pool and garden', 'A private pool and a usable garden shape both daily life and demand.'], ['Age and occupancy permit', 'Newer villas with an occupancy permit and good insulation bring fewer surprises.'], ['View and location', 'Sea, mountain or nature views; distance to main roads, schools and hospitals.']],
    buyH: (n) => `Checklist before buying a villa in ${n}`,
    buy: ['Title type and occupancy permit (iskân)', 'Zoning, and permits for the pool and annexes', 'Debt, lien and mortgage checks', 'Sewer, water and gas connections', 'Real sale prices of comparable villas', 'Title deed fee, revolving fund fee and annual property tax'],
    rentH: (n) => `Renting a villa in ${n}`,
    rentL: ['A written long-term lease; deposit and inventory on record', 'A photo handover report, so there is no dispute at move-out', 'The lease states who pays the service charge, pool and garden care', 'Rent increases within the legal cap at each anniversary', 'Short-term (holiday) letting needs a separate permit'],
    forH: 'Foreign buyers',
    forP: 'Foreigners can buy villas in Antalya. Certain investment amounts open the way to a residence permit or a Turkish citizenship application; we explain current rules and the process with our partner lawyers on our Golden Visa page.',
    forL: 'Golden Visa and citizenship',
    procH: 'How we work',
    proc: { sale: ['We discuss your needs and budget', 'We shortlist villas and show them in person or online', 'Legal pre-checks and comparable-sales analysis', 'Negotiation and a written preliminary agreement', 'Title deed day and handover'], rent: ['We discuss your needs', 'We show suitable villas', 'We agree terms with the owner', 'Written lease and deposit', 'Photo handover'] },
    faqH: 'Frequently asked questions',
    faqX: { sale: (n, c, m) => [[`How many villas are for sale in ${n}?`, `The ACC VILLAS portfolio currently has ${c} active villas for sale in ${n}${m ? `, from ${m}` : ''}. Ask us about off-market villas too.`], [`What should I check when buying a villa in ${n}?`, 'Title type, occupancy permit, zoning and permits, debt and lien checks, and utility connections. We run these checks with you.']], rent: (n, c, m) => [[`How many villas are for rent in ${n}?`, `The ACC VILLAS portfolio currently has ${c} villas for rent in ${n}${m ? `, from ${m}` : ''}.`], ['Do you list short-term holiday villas?', 'The villas on this page are for long-term rent. Short-term letting needs a separate permit.']] },
    relH: 'Related pages', other: { sale: (n) => `Villas for rent in ${n}`, rent: (n) => `Villas for sale in ${n}` }, guide: (n) => `${n} area guide`, near: { sale: (n) => `Villas for sale in ${n}`, rent: (n) => `Villas for rent in ${n}` },
    ctaH: { sale: 'Let’s find your villa together', rent: 'Want to let your villa?' }, ctaP: { sale: 'Tell us your budget and wishes; we shortlist villas from our portfolio and off-market.', rent: 'We charge landlords no letting commission and cover photography and listing costs.' },
    ctaB: { sale: ['Message us on WhatsApp', 'Free villa valuation'], rent: ['Message us on WhatsApp', 'Let my villa'] },
    upd: 'Last updated',
  },
  ru: {
    h1: { sale: (n) => `Виллы на продажу: ${n}`, rent: (n) => `Виллы в аренду: ${n}` },
    title: { sale: (n, c, m) => `Купить виллу: ${n} (${c} ${ruN(c)})${m ? ` – от ${m}` : ''}`, rent: (n, c, m) => `Аренда виллы: ${n} (${c} ${ruN(c)})${m ? ` – от ${m}` : ''}` },
    desc: { sale: (n, c, m) => `${c} вилл на продажу: ${n}${m ? `, от ${m}` : ''}. Виллы с бассейном, отдельные и в комплексах; гид по району, цены, покупка иностранцами и тапу.`, rent: (n, c, m) => `${c} вилл в долгосрочную аренду: ${n}${m ? `, от ${m}` : ''}. Виллы с бассейном, договор аренды и гид по району.` },
    crumbs: ['ACC VILLAS', 'Районы'],
    st: { cnt: 'Объектов', min: 'От', m2: 'Средняя площадь', pool: 'С бассейном', det: 'Отдельные', site: 'В комплексе' },
    lead: { sale: (n) => `Все виллы на продажу (${n}) на одной странице. Список обновляется из портфеля ACC VILLAS; цифры рассчитаны по объектам ниже.`, rent: (n) => `Виллы в долгосрочную аренду (${n}). Список обновляется из портфеля ACC VILLAS.` },
    listH: { sale: (n) => `Виллы на продажу: ${n}`, rent: (n) => `Виллы в аренду: ${n}` },
    lifeH: (n) => `Жизнь в вилле: ${n}`,
    roomH: 'Объекты по планировке', roomCols: ['Планировка', 'Объектов', 'От'],
    factorsH: 'От чего зависит цена',
    factors: [['Участок и площадь', 'Размер участка и площадь дома сильнее всего влияют на цену.'], ['Отдельная или в комплексе', 'Отдельная вилла — приватность; комплекс — охрана и общая территория, но есть аидат.'], ['Бассейн и сад', 'Частный бассейн и сад важны и для жизни, и для спроса.'], ['Год постройки и iskân', 'Новые виллы с разрешением на заселение и хорошей изоляцией — меньше сюрпризов.'], ['Вид и расположение', 'Вид на море, горы или природу; расстояние до дорог, школ и больниц.']],
    buyH: (n) => `Что проверить перед покупкой виллы: ${n}`,
    buy: ['Тип тапу и разрешение на заселение (iskân)', 'Зонирование, разрешения на бассейн и пристройки', 'Долги, аресты и ипотека', 'Канализация, вода и газ', 'Реальные цены продаж аналогов', 'Пошлина за тапу и ежегодный налог на имущество'],
    rentH: (n) => `Аренда виллы: ${n}`,
    rentL: ['Письменный договор; депозит и опись имущества', 'Акт передачи с фото', 'В договоре — кто платит аидат, уход за бассейном и садом', 'Индексация в пределах законного лимита', 'Краткосрочная сдача требует отдельного разрешения'],
    forH: 'Покупка иностранцами',
    forP: 'Иностранцы могут покупать виллы в Анталии. Определённые суммы инвестиций дают право на ВНЖ или заявку на гражданство Турции; актуальные условия — на нашей странице Golden Visa.',
    forL: 'Golden Visa и гражданство',
    procH: 'Как мы работаем',
    proc: { sale: ['Обсуждаем задачи и бюджет', 'Подбираем виллы и показываем лично или онлайн', 'Юридическая проверка и анализ аналогов', 'Переговоры и предварительный договор', 'Оформление тапу и передача'], rent: ['Обсуждаем задачи', 'Показываем подходящие виллы', 'Согласуем условия с владельцем', 'Договор и депозит', 'Передача с фотоотчётом'] },
    faqH: 'Частые вопросы',
    faqX: { sale: (n, c, m) => [[`Сколько вилл на продажу: ${n}?`, `Сейчас в портфеле ACC VILLAS ${c} активных объектов (${n})${m ? `, от ${m}` : ''}. Спросите и о закрытых продажах.`]], rent: (n, c, m) => [[`Сколько вилл в аренду: ${n}?`, `Сейчас в портфеле ACC VILLAS ${c} объектов (${n})${m ? `, от ${m}` : ''}.`]] },
    relH: 'Смотрите также', other: { sale: (n) => `Аренда вилл: ${n}`, rent: (n) => `Продажа вилл: ${n}` }, guide: (n) => `Гид по району: ${n}`, near: { sale: (n) => `Продажа вилл: ${n}`, rent: (n) => `Аренда вилл: ${n}` },
    ctaH: { sale: 'Подберём виллу вместе', rent: 'Хотите сдать виллу?' }, ctaP: { sale: 'Напишите бюджет и пожелания — подберём виллы из портфеля и закрытых продаж.', rent: 'С владельцев комиссию не берём; съёмка и объявления за наш счёт.' },
    ctaB: { sale: ['Написать в WhatsApp', 'Бесплатная оценка'], rent: ['Написать в WhatsApp', 'Сдать виллу'] },
    upd: 'Обновлено',
  },
};

// ctx: build-villas.mjs içinden gelen yardımcılar
// Türkçe bulunma eki: Kemer’de, Belek’te, Döşemealtı’nda değil — Döşemealtı’nda için n'li hal yok; ad + ’da/’de/’ta/’te
const lo = (n) => { const w = n.split(/\s+/).pop(); const v = (w.toLocaleLowerCase('tr').match(/[aeıioöuü]/g) || ['a']).pop(); const front = 'eiöü'.includes(v); const hard = /[pçtkfhsş]$/i.test(w); return `${n}’${hard ? 't' : 'd'}${front ? 'e' : 'a'}`; };
export function rtPages(ctx) {
  const { LANGS, REG, VILLAS, url, write, layout, card, filters, listHead, priceH, ptry, beds, hasPool, REG_LIFE, REG_EXTRA, REG_FAQ, sitemap, DOMAIN, BASE, PHONE, esc, revBlock } = ctx;
  const nf = new Intl.NumberFormat('tr-TR');
  const made = {}; // made[type][regKey] = count
  for (const type of ['sale', 'rent']) {
    made[type] = {};
    for (const r of REG) {
      const all = VILLAS.filter((v) => v.reg === r.k && (type === 'rent' ? v.kiralik : !v.kiralik));
      const act = all.filter((v) => !v.satildi);
      if (!act.length) continue;
      made[type][r.k] = act.length;
    }
  }
  const today = new Date().toISOString().slice(0, 10);
  for (const type of ['sale', 'rent']) {
    for (const r of REG) {
      if (!made[type][r.k]) continue;
      const all = VILLAS.filter((v) => v.reg === r.k && (type === 'rent' ? v.kiralik : !v.kiralik));
      const act = all.filter((v) => !v.satildi);
      const priced = act.filter((v) => ptry(v)).sort((a, b) => ptry(a) - ptry(b));
      const minV = priced[0];
      const m2s = act.map((v) => Number(v.brut)).filter((x) => x > 0);
      const avgM2 = m2s.length ? Math.round(m2s.reduce((a, b) => a + b, 0) / m2s.length) : 0;
      const pools = act.filter(hasPool).length; const sites = act.filter((v) => v.site === 'Evet').length;
      const rooms = {}; for (const v of act) { const k = v.oda || '–'; (rooms[k] ||= []).push(v); }
      const roomRows = Object.entries(rooms).sort((a, b) => beds(a[1][0]) - beds(b[1][0]));
      const alts = Object.fromEntries(LANGS.map((l) => [l, RT_PATH[type][l](r.k)]));
      for (const lang of LANGS) {
        const u = U[lang]; const n = r.n[lang]; const c = act.length;
        const minTxt = minV ? String(priceH(minV, lang)).replace(/<[^>]+>/g, '') : '';
        const canon = alts[lang];
        const otherOk = made[type === 'sale' ? 'rent' : 'sale'][r.k];
        const near = REG.filter((x) => x.k !== r.k && made[type][x.k]).slice(0, 6);
        const faq = [...u.faqX[type](n, c, minTxt), ...REG_FAQ[lang](n)];
        const life = REG_LIFE[r.k]?.[lang] || []; const ex = REG_EXTRA[r.k]?.[lang] || '';
        const ld = [
          { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: u.crumbs[0], item: DOMAIN + (BASE[lang] + '/') }, { '@type': 'ListItem', position: 2, name: u.crumbs[1], item: DOMAIN + url(lang, 'regions') }, { '@type': 'ListItem', position: 3, name: n, item: DOMAIN + url(lang, 'regions', r.k) }, { '@type': 'ListItem', position: 4, name: u.h1[type](n), item: DOMAIN + canon }] },
          { '@context': 'https://schema.org', '@type': 'CollectionPage', name: u.h1[type](n), description: u.desc[type](n, c, minTxt), url: DOMAIN + canon, inLanguage: lang, dateModified: today, isPartOf: { '@type': 'WebSite', name: 'ACC VILLAS', url: DOMAIN }, about: { '@type': 'Place', name: n, address: { '@type': 'PostalAddress', addressRegion: 'Antalya', addressCountry: 'TR' } },
            mainEntity: { '@type': 'ItemList', numberOfItems: c, itemListElement: act.slice(0, 50).map((v, i) => ({ '@type': 'ListItem', position: i + 1, url: DOMAIN + url(lang, 'villa', v.slug), name: v.title(lang) })) } },
          { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
        ];
        const stats = [[c, u.st.cnt], minV ? [priceH(minV, lang), u.st.min] : null, avgM2 ? [`${nf.format(avgM2)} m²`, u.st.m2] : null, [pools, u.st.pool], [c - sites, u.st.det], [sites, u.st.site]].filter(Boolean);
        const body = `
<section class="rhero"><div class="wrap"><p class="crumb"><a href="${BASE[lang]}/">${u.crumbs[0]}</a> / <a href="${url(lang, 'regions')}">${u.crumbs[1]}</a> / <a href="${url(lang, 'regions', r.k)}">${n}</a></p><p class="eyebrow dark">ACC VILLAS · ${n}</p><h1>${u.h1[type](n)}</h1><p class="lead">${u.lead[type](n)}</p>
<div class="rstat">${stats.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div><p class="upd"><small>${u.upd}: ${today}</small></p></div></section>
<section class="wrap sec"><h2>${u.listH[type](n)}</h2><div class="lay">${act.length > 1 ? filters(lang, all, true) : ''}<div class="lmain">${act.length > 1 ? listHead(lang, all.length) : ''}<div class="grid g3" data-filter>${all.map((v) => card(v, lang)).join('')}</div></div></div></section>
${roomRows.length > 1 ? `<section class="wrap sec rcmp"><h2>${u.roomH}</h2><div class="tscroll"><table><thead><tr>${u.roomCols.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${roomRows.map(([k, l]) => { const p = l.filter((v) => ptry(v)).sort((a, b) => ptry(a) - ptry(b))[0]; return `<tr><td>${esc(k)}</td><td>${l.length}</td><td>${p ? priceH(p, lang) : '–'}</td></tr>`; }).join('')}</tbody></table></div></section>` : ''}
${life.length || ex ? `<section class="wrap sec"><h2>${u.lifeH(n)}</h2><p class="lead">${r.d[lang]}</p>${ex ? `<p>${ex}</p>` : ''}${life.length ? `<div class="rlife">${life.map(([h, x]) => `<div><h3>${h}</h3><p>${x}</p></div>`).join('')}</div>` : ''}</section>` : ''}
${type === 'sale' ? `<section class="wrap sec"><h2>${u.factorsH}</h2><div class="rhow">${u.factors.map(([h, p], i) => `<div><b>0${i + 1}</b><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></section>
<section class="wrap sec"><h2>${u.buyH(n)}</h2><ul class="ticks">${u.buy.map((x) => `<li>${x}</li>`).join('')}</ul><h3>${u.forH}</h3><p>${u.forP} <a href="${url(lang, 'gv')}">${u.forL} →</a></p></section>`
  : `<section class="wrap sec"><h2>${u.rentH(n)}</h2><ul class="ticks">${u.rentL.map((x) => `<li>${x}</li>`).join('')}</ul></section>`}
<section class="wrap sec"><h2>${u.procH}</h2><div class="rhow">${u.proc[type].map((h, i) => `<div><b>0${i + 1}</b><h3>${h}</h3></div>`).join('')}</div></section>
${revBlock ? revBlock(lang, 3) : ''}
<section class="wrap sec faq"><h2>${u.faqH}</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>
<section class="wrap sec"><h2>${u.relH}</h2><p class="mh">${otherOk ? `<a href="${RT_PATH[type === 'sale' ? 'rent' : 'sale'][lang](r.k)}">${u.other[type](n)}</a>` : ''}<a href="${url(lang, 'regions', r.k)}">${u.guide(n)}</a>${near.map((x) => `<a href="${RT_PATH[type][lang](x.k)}">${u.near[type](x.n[lang])}</a>`).join('')}<a href="${url(lang, type === 'sale' ? 'list' : 'rent')}">${type === 'sale' ? (lang === 'tr' ? 'Tüm satılık villalar' : lang === 'ru' ? 'Все виллы на продажу' : 'All villas for sale') : (lang === 'tr' ? 'Tüm kiralık villalar' : lang === 'ru' ? 'Все виллы в аренду' : 'All villas for rent')}</a></p></section>
<section class="wrap sec"><div class="rcta"><div><h2>${u.ctaH[type]}</h2><p>${u.ctaP[type]}</p></div><p class="acts"><a class="btn" href="https://wa.me/${PHONE.wa}">${u.ctaB[type][0]}</a><a class="btn ghost" href="${type === 'sale' ? url(lang, 'value') : url(lang, 'letout')}">${u.ctaB[type][1]}</a></p></div></section>`;
        write(canon.replace(/^\/|\/$/g, ''), layout({ lang, title: `${u.title[type](n, c, minTxt)} | ACC VILLAS`, desc: u.desc[type](n, c, minTxt), canon, alts, image: (act.find((v) => v.foto[0]) || {}).foto?.[0], ld, body }));
        sitemap.push(canon);
      }
    }
  }
  return made;
}
// Diğer sayfalardan bağlantı için: var olan sayfanın yolu, yoksa null
export const rtLink = (made, type, k, lang) => (made?.[type]?.[k] ? RT_PATH[type][lang](k) : null);
