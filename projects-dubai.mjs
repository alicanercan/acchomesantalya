// Dubai (BAE) geliştirici modülü (19.12.2026): projects-kibris.mjs’in Dubai uyarlaması. Fiyatlar AED; country: 'AE'.
// units: [tip TR, tip EN, tip RU, min AED, max AED, min m², max m², müsait adet]  (m² 0 → yazılmaz, adet 0 → yazılmaz)
// Telefon, tam adres, firma yetkilisi, komisyon yazılmaz.

const grp = (n, sep) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep);
export const F = [(n) => `${grp(n, '.')} AED`, (n) => `AED ${grp(n, ',')}`, (n) => `${grp(n, ' ')} AED`];
const num = (x, L) => (L === 0 ? String(x).replace('.', ',') : String(x));
export const KKTC = ['Dubai, BAE', 'Dubai, UAE', 'Дубай, ОАЭ'];
export const BUY = ['Dubai’de yabancılar, serbest mülkiyet (freehold) bölgelerinde konutu tam mülkiyetle alabilir. Projeden alımda geliştiriciyle satış sözleşmesi (SPA) imzalanır ve birim Dubai Tapu Dairesi’nde (DLD) Oqood ile kaydedilir; DLD kayıt harcı genellikle fiyatın %4’üdür. Ödemeler projenin RERA denetimli escrow hesabına yapılır, tapu teslimde düzenlenir. Toplam değeri AED 2 milyonu bulan gayrimenkul alımı 10 yıllık Golden Visa başvurusuna imkân verir.', 'Foreigners can buy homes with full ownership in Dubai’s freehold areas. For off-plan purchases a Sales and Purchase Agreement (SPA) is signed with the developer and the unit is registered with the Dubai Land Department (DLD) through Oqood; the DLD registration fee is usually 4% of the price. Payments go to the project’s RERA-regulated escrow account and the title deed is issued at handover. Property worth AED 2 million in total makes you eligible to apply for the 10-year Golden Visa.', 'Иностранцы могут покупать жильё в полную собственность в зонах фрихолд Дубая. При покупке на этапе строительства с застройщиком подписывается договор купли-продажи (SPA), объект регистрируется в Земельном департаменте Дубая (DLD) через Oqood; регистрационный сбор DLD обычно составляет 4% цены. Платежи поступают на эскроу-счёт проекта под контролем RERA, право собственности оформляется при сдаче. Недвижимость общей стоимостью от AED 2 млн даёт право подать заявку на 10-летнюю «золотую визу».']

const img = (key, n) => `/img/${key}/${n}.webp`;
const has = (u) => u[5] > 0;
const range = (u, L) => (!has(u) ? '' : u[5] === u[6] ? num(u[5], L) : `${num(u[5], L)}–${num(u[6], L)}`);
const cap = (s) => s.replace(/^./, (c) => c.toUpperCase());

// spec: { dev, devWho[3], devShort, devText[3], pay[3], listDate?, imgs, P, REG, REGN, hub: { slug, cover, groups, t, refs? } }
export function dubaiDev(spec) {
  const { dev, devShort = dev, devText, pay, listDate, imgs: IMGS, P, REG, REGN } = spec;
  const devGen = spec.devGen || `${dev}’un`;
  const TR = []; const EN = {}; const RU = {};
  const NA = ['Fiyat için danışın', 'Price on request', 'Цена по запросу'];
  for (const [key, p] of Object.entries(P)) {
    const LD = p.list || listDate;
    const U = p.units; const priced = U.filter((u) => u[3]); const min = priced.length ? Math.min(...priced.map((u) => u[3])) : 0;
    const cnt = U.reduce((a, u) => a + (u[7] || 0), 0);
    const im = IMGS[key] || []; const hero = im.length ? img(key, im[0]) : undefined; const gal = im.slice(1).map((i) => img(key, i));
    const prc = (u, L) => (!u[3] ? NA[L] : !u[4] ? [`${F[0](u[3])}’den`, `from ${F[1](u[3])}`, `от ${F[2](u[3])}`][L] : u[3] === u[4] ? F[L](u[3]) : `${F[L](u[3])} – ${F[L](u[4])}`);
    const m2 = (u, L, m) => (has(u) ? ` (${range(u, L)} ${m})` : '');
    const unitsTr = U.map((u) => `${u[0]}${m2(u, 0, 'm²')}`).join(', ');
    const fromTr = min ? `${F[0](min)}’den` : NA[0];
    const areas = U.filter(has); const aMin = areas.length ? Math.min(...areas.map((u) => u[5])) : 0; const aMax = areas.length ? Math.max(...areas.map((u) => u[6])) : 0;
    const aTxt = (L, m) => (aMin ? (aMin === aMax ? `${num(aMin, L)} ${m}` : `${num(aMin, L)}–${num(aMax, L)} ${m}`) : '');
    const listNote = (L) => (min ? [`${LD} tarihli fiyat listesi`, `Price list ${LD}`, `прайс-лист ${LD}`][L] : ['Güncel liste için danışın', 'Ask for the current list', 'актуальный список по запросу'][L]);
    const kind = p.kind || ['konut', 'homes', 'жильё'];
    const unitsCount = (L) => (cnt ? [`${cnt.toLocaleString("tr-TR")} müsait birim`, `${cnt.toLocaleString("en-US")} units available`, `в продаже: ${cnt}`][L] : p.total ? [`${p.total.toLocaleString('tr-TR')} birimlik proje`, `${p.total.toLocaleString('en-US')}-unit project`, `${p.total} объектов в проекте`][L] : devShort);
    TR.push({
      key, slug: p.slug, name: p.name, area: `${p.place[0]}, ${KKTC[0]}`, developer: dev, region: KKTC[1], country: 'AE',
      card: `${p.name}, ${devGen} ${p.place[0]} (Dubai) projesi. ${p.st[0]}${min ? `; fiyatlar ${fromTr} başlıyor` : ''}.`,
      cardEn: `${p.name} by ${dev} in ${p.place[1]}, Dubai. ${p.st[1]}${min ? `; from ${F[1](min)}` : ''}.`,
      cover: hero, media: { hero, gallery: gal },
      title: `${p.name} ${p.place[0]}: Dubai’de Satılık ${cap(kind[0])}`,
      eyebrow: `${p.place[0]} · Dubai · ${devShort}`,
      sub: `${p.name}, ${dev} tarafından Dubai’de ${p.place[0]} bölgesinde geliştirilen bir projedir. ${p.note[0]}${min ? ` ${LD} tarihli fiyat listesine göre fiyatlar ${fromTr} başlıyor.` : ''}`,
      desc: `${p.name} ${p.place[0]}, Dubai (${devShort}): satılık ${kind[0]}${min ? `, ${fromTr}` : ''}. Birim tipleri, ödeme planı ve satın alma süreci: ACC HOMES.`,
      badges: [['💰', min ? fromTr : NA[0], listNote(0)], ['🏗️', p.st[0], unitsCount(0)], ['🔑', [...new Set(U.map((u) => u[0]))].slice(0, 3).join(', '), aTxt(0, 'm²') || devShort]],
      badgeNote: min ? `Fiyatlar ${devGen} ${LD} tarihli listesinden alınmıştır (BAE dirhemi, AED). Stok ve fiyatlar değişebilir; güncel liste, ödeme planı ve birim seçimi için ACC HOMES’a danışın.` : `Güncel fiyat listesi, müsait birimler ve ödeme planı için ACC HOMES’a danışın. Görseller geliştiricinin tanıtım çalışmasıdır.`,
      seoTitle: `${p.name} ${p.place[0]} Dubai | ${min ? `${F[0](min)}’den Satılık` : `${devShort} Satılık ${cap(kind[0])}`}`,
      faq: [
        [`${p.name} nerede?`, `Dubai’de, ${p.place[0]} bölgesindedir. ${REG[p.reg][0]}`],
        [`${p.name} hangi firmanın projesi?`, `${p.name}, ${spec.devWho[0]}.`],
        [`${p.name} projesinde hangi birimler var?`, `${unitsTr}.`],
        [`${p.name} fiyatları ne kadar?`, min ? `${U.map((u) => `${u[0]} ${prc(u, 0)}`).join('; ')}. Fiyatlar ${LD} tarihli listedendir; güncel liste için ACC HOMES’a danışın.` : 'Güncel fiyat listesi ve müsait birimler için ACC HOMES’a danışın.'],
        [`${p.name} projesinde hangi olanaklar var?`, `${p.ol.join(', ')}.`],
        ['Dubai’de yabancılar nasıl mülk alır?', BUY[0]],
        ['Taksitli ödeme var mı?', p.pay ? p.pay[0] : pay[0]],
      ],
      tabs: [
        { id: 'konum', name: 'Konum', kicker: p.place[0], text: REG[p.reg][0], units: [p.place[0], KKTC[0], p.st[0]], feats: [] },
        { id: 'daire', name: 'Birimler', kicker: unitsCount(0), text: `Birim tipleri: ${unitsTr}.`, units: U.map((u) => `${u[0]}${has(u) ? ` · ${range(u, 0)} m²` : ''}${u[7] ? ` · ${u[7]} adet` : ''}`), feats: [] },
        { id: 'yasam', name: 'Olanaklar', kicker: p.st[0], text: p.note[0], units: p.ol.slice(0, 3), feats: p.ol.slice(3, 7) },
      ],
      featuresTitle: 'Proje Olanakları', features: p.ol.map((t) => ['✓', t]),
      phasesTitle: min ? 'Birim Tipleri ve Fiyatlar' : 'Birim Tipleri',
      phases: U.map((u, i) => ({ tag: (u[0].match(/\d\+\d/) || [cap(u[0].split(' ')[0])])[0], name: cap(u[0]), status: [has(u) ? `${range(u, 0)} m²` : '', u[7] ? `${u[7]} müsait` : ''].filter(Boolean).join(' · ') || p.st[0], items: [u[3] ? (u[3] !== u[4] ? 'Kat ve cepheye göre' : 'Güncel stok için danışın') : 'Güncel liste için danışın'], price: prc(u, 0), hot: i === 0 })),
      progress: { title: 'Proje Durumu ve Ödeme', text: `${p.name}: ${p.st[0]}. ${p.pay ? p.pay[0] : pay[0]} Görseller geliştiricinin tanıtım çalışmasıdır.` },
      devTitle: `${devShort} × ACC HOMES`, devText: devText[0],
      locTitle: 'Konum', locText: `${p.place[0]}, Dubai.`, mapQuery: p.map,
      cta: `${p.name} projesinde müsait birimler, güncel fiyat listesi ve ödeme planı için ACC HOMES ile iletişime geçin.`,
      contacts: [],
    });
    const build = (L) => {
      const en = L === 'en'; const li = en ? 1 : 2; const t = (u) => u[li]; const ol = en ? p.olEn : p.olRu; const m = en ? 'm²' : 'м²';
      const list = U.map((u) => `${t(u)}${m2(u, li, m)}`).join(', ');
      const from = min ? (en ? `from ${F[1](min)}` : `от ${F[2](min)}`) : NA[li];
      return {
        area: `${p.place[li]}, ${KKTC[li]}`,
        title: en ? `${p.name} ${p.place[1]}: ${cap(kind[1])} for Sale in Dubai` : `${p.name} ${p.place[2]}: ${kind[2]} в Дубае`,
        eyebrow: `${p.place[li]} · ${KKTC[li]} · ${devShort}`,
        sub: en ? `${p.name} is a project by ${dev} in ${p.place[1]}, Dubai. ${p.note[1]}${min ? ` According to the price list of ${LD}, prices start ${from}.` : ''}` : `${p.name} — проект ${dev} в районе ${p.place[2]}, Дубай. ${p.note[2]}${min ? ` По прайс-листу от ${LD} цены ${from}.` : ''}`,
        desc: en ? `${p.name}, ${p.place[1]}, Dubai (${devShort}): ${kind[1]} for sale${min ? ` ${from}` : ''}. Unit types, payment plan and buying process with ACC HOMES.` : `${p.name}, ${p.place[2]}, Дубай (${devShort}): ${kind[2]}${min ? ` ${from}` : ''}. Типы объектов, рассрочка и порядок покупки — ACC HOMES.`,
        badges: [['💰', min ? (en ? `From ${F[1](min)}` : `От ${F[2](min)}`) : NA[li], listNote(li)], ['🏗️', p.st[li], unitsCount(li)], ['🔑', [...new Set(U.map(t))].slice(0, 3).join(', '), aTxt(li, m) || devShort]],
        badgeNote: en ? (min ? `Prices are taken from ${dev}’s list of ${LD} (UAE dirhams, AED). Availability and prices may change; ask ACC HOMES for the current list, payment plan and unit selection.` : 'Ask ACC HOMES for the current price list, available units and payment plan. Visuals are the developer’s marketing material.') : (min ? `Цены взяты из прайс-листа ${dev} от ${LD} (дирхамы ОАЭ, AED). Наличие и цены могут меняться; актуальный список, план оплаты и выбор объекта — в ACC HOMES.` : 'Актуальный прайс-лист, свободные объекты и план оплаты уточняйте в ACC HOMES. Изображения — рекламные материалы застройщика.'),
        seoTitle: en ? `${p.name} ${p.place[1]}, Dubai | ${min ? `From ${F[1](min)}` : `${devShort} ${cap(kind[1])}`}` : `${p.name} ${p.place[2]}, Дубай | ${min ? `от ${F[2](min)}` : devShort}`,
        faq: en ? [
          [`Where is ${p.name}?`, `In ${p.place[1]}, Dubai. ${REG[p.reg][1]}`],
          [`Who is the developer of ${p.name}?`, `${p.name} is ${spec.devWho[1]}.`],
          [`Which units are available at ${p.name}?`, `${list}.`],
          [`What are the prices at ${p.name}?`, min ? `${U.map((u) => `${t(u)} ${prc(u, 1)}`).join('; ')}. Prices are from the list of ${LD}; ask ACC HOMES for the current list.` : 'Ask ACC HOMES for the current price list and available units.'],
          [`What amenities does ${p.name} have?`, `${ol.join(', ')}.`],
          ['How do foreigners buy property in Dubai?', BUY[1]],
          ['Is there an instalment plan?', p.pay ? p.pay[1] : pay[1]],
        ] : [
          [`Где находится ${p.name}?`, `${p.place[2]}, Дубай. ${REG[p.reg][2]}`],
          [`Кто застройщик ${p.name}?`, `${p.name} — ${spec.devWho[2]}.`],
          [`Какие объекты есть в ${p.name}?`, `${list}.`],
          [`Какие цены в ${p.name}?`, min ? `${U.map((u) => `${t(u)} ${prc(u, 2)}`).join('; ')}. Цены по прайс-листу от ${LD}; актуальный список уточняйте в ACC HOMES.` : 'Актуальный прайс-лист и свободные объекты уточняйте в ACC HOMES.'],
          [`Какая инфраструктура в ${p.name}?`, `${ol.join(', ')}.`],
          ['Как иностранцу купить недвижимость в Дубае?', BUY[2]],
          ['Есть ли рассрочка?', p.pay ? p.pay[2] : pay[2]],
        ],
        tabs: [
          { id: 'konum', name: en ? 'Location' : 'Расположение', kicker: p.place[li], text: REG[p.reg][li], units: [p.place[li], KKTC[li], p.st[li]], feats: [] },
          { id: 'daire', name: en ? 'Units' : 'Объекты', kicker: unitsCount(li), text: en ? `Unit types: ${list}.` : `Типы объектов: ${list}.`, units: U.map((u) => `${t(u)}${has(u) ? ` · ${range(u, li)} ${m}` : ''}${u[7] ? ` · ${u[7]}` : ''}`), feats: [] },
          { id: 'yasam', name: en ? 'Amenities' : 'Инфраструктура', kicker: p.st[li], text: p.note[li], units: ol.slice(0, 3), feats: ol.slice(3, 7) },
        ],
        featuresTitle: en ? 'Project Amenities' : 'Инфраструктура проекта', features: ol.map((x) => ['✓', x]),
        phasesTitle: min ? (en ? 'Unit Types and Prices' : 'Типы объектов и цены') : (en ? 'Unit Types' : 'Типы объектов'),
        phases: U.map((u, i) => ({ tag: (u[0].match(/\d\+\d/) || [cap(t(u).split(' ')[0])])[0], name: cap(t(u)), status: [has(u) ? `${range(u, li)} ${m}` : '', u[7] ? (en ? `${u[7]} available` : `в продаже: ${u[7]}`) : ''].filter(Boolean).join(' · ') || p.st[li], items: [u[3] ? (en ? 'Depending on floor and aspect' : 'В зависимости от этажа и стороны') : (en ? 'Ask for the current list' : 'Актуальный список по запросу')], price: prc(u, li), hot: i === 0 })),
        progress: { title: en ? 'Project Status and Payment' : 'Статус проекта и оплата', text: en ? `${p.name}: ${p.st[1]}. ${p.pay ? p.pay[1] : pay[1]} Visuals are the developer’s marketing material.` : `${p.name}: ${p.st[2]}. ${p.pay ? p.pay[2] : pay[2]} Изображения — рекламные материалы застройщика.` },
        devTitle: `${devShort} × ACC HOMES`, devText: devText[li],
        locTitle: en ? 'Location' : 'Расположение', locText: en ? `${p.place[1]}, Dubai.` : `${p.place[2]}, Дубай.`, mapQuery: p.map,
        cta: en ? `Contact ACC HOMES for available units, the current price list and payment plan at ${p.name}.` : `Свяжитесь с ACC HOMES, чтобы узнать о свободных объектах, актуальном прайс-листе и плане оплаты в ${p.name}.`,
      };
    };
    EN[key] = build('en'); RU[key] = build('ru');
  }
  const minOf = (k) => { const v = P[k].units.filter((u) => u[3]).map((u) => u[3]); return v.length ? Math.min(...v) : 0; };
  const pr = (L) => Object.fromEntries(Object.keys(P).map((k) => [k, minOf(k) ? [`${F[0](minOf(k))}’den`, `from ${F[1](minOf(k))}`, `от ${F[2](minOf(k))}`][L] : NA[L]]));
  const HUB = { ...spec.hub, dev: devShort, regName: REGN, regText: REG, price: { tr: pr(0), en: pr(1), ru: pr(2) }, ruCard: Object.fromEntries(Object.entries(P).map(([k, p]) => [k, p.note[2]])), st: Object.fromEntries(Object.entries(P).map(([k, p]) => [k, p.st])) };
  return { TR, EN, RU, HUB };
}
