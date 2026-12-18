// Kuzey Kıbrıs geliştirici modülü (18.12.2026): Noyanlar, Cyprus Constructions ve sonraki KKTC firmaları için ortak proje + hub üretici.
// Döveç modülünün (projects-dovec.mjs) genelleştirilmiş hali. Fiyat opsiyonel: units[i][3] = 0 → "Fiyat için danışın".
// units: [tip TR, tip EN, tip RU, min £, max £, min m², max m², müsait adet]  (m² 0 → yazılmaz, adet 0 → yazılmaz)
// Telefon, ada/parsel, tam adres, firma yetkilisi yazılmaz. Proje sayfaları country: 'CY' → International bölümünde listelenir.

const gbp = (n, sep) => '£' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep);
export const F = [(n) => gbp(n, '.'), (n) => gbp(n, ','), (n) => gbp(n, ' ')];
const num = (x, L) => (L === 0 ? String(x).replace('.', ',') : String(x));
export const KKTC = ['Kuzey Kıbrıs', 'Northern Cyprus', 'Северный Кипр'];
export const BUY = ['KKTC vatandaşı olmayan alıcılar, Bakanlar Kurulu’ndan satın alma izni alarak mülk edinebilir; başvuru süreci genellikle geliştiricinin hukuk ekibi tarafından yürütülür. Satış sözleşmesi çoğunlukla rezervasyondan 2–4 hafta sonra imzalanır; izin birkaç aydan bir yıla kadar sürebilir ve tapu devri izinden sonra yapılır. Tapulu mülk, oturum izni başvurusunda gelir şartından muafiyet sağlayabilir; ancak oturum izni otomatik değildir. Kesin bilgi için bağımsız bir avukattan görüş alınmasını öneririz.', 'Buyers who are not citizens of Northern Cyprus can acquire property with a Permission to Purchase from the Council of Ministers; the application is usually handled by the developer’s legal team. The sales contract is usually signed 2–4 weeks after reservation; the permission can take from several months to a year, and the title transfer follows approval. A title deed can exempt owners from the income requirement when applying for residency, but residency is not automatic. We recommend getting advice from an independent lawyer.', 'Покупатели, не являющиеся гражданами Северного Кипра, приобретают недвижимость по разрешению Совета министров; заявку обычно ведёт юридическая служба застройщика. Договор купли-продажи обычно подписывается через 2–4 недели после бронирования; получение разрешения занимает от нескольких месяцев до года, после чего оформляется переход права собственности. Наличие тапу может освобождать от требования к доходу при подаче на ВНЖ, но ВНЖ не выдаётся автоматически. Рекомендуем консультацию независимого юриста.'];

const img = (key, n) => `/img/${key}/${n}.webp`;
const has = (u) => u[5] > 0;
const range = (u, L) => (!has(u) ? '' : u[5] === u[6] ? num(u[5], L) : `${num(u[5], L)}–${num(u[6], L)}`);
const cap = (s) => s.replace(/^./, (c) => c.toUpperCase());

// spec: { dev, devWho[3], devShort, devText[3], pay[3], listDate?, imgs, P, REG, REGN, hub: { slug, cover, groups, t, refs? } }
export function kibrisDev(spec) {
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
    const unitsCount = (L) => (cnt ? [`${cnt} müsait birim`, `${cnt} units available`, `в продаже: ${cnt}`][L] : p.total ? [`${p.total.toLocaleString('tr-TR')} birimlik proje`, `${p.total.toLocaleString('en-US')}-unit project`, `${p.total} объектов в проекте`][L] : devShort);
    TR.push({
      key, slug: p.slug, name: p.name, area: `${p.place[0]}, ${KKTC[0]}`, developer: dev, region: KKTC[1], country: 'CY',
      card: `${p.name}, ${devGen} ${p.place[0]} (Kuzey Kıbrıs) projesi. ${p.st[0]}${min ? `; fiyatlar ${fromTr} başlıyor` : ''}.`,
      cardEn: `${p.name} by ${dev} in ${p.place[1]}, Northern Cyprus. ${p.st[1]}${min ? `; from ${F[1](min)}` : ''}.`,
      cover: hero, media: { hero, gallery: gal },
      title: `${p.name} ${p.place[0]}: Kuzey Kıbrıs’ta Satılık ${cap(kind[0])}`,
      eyebrow: `${p.place[0]} · Kuzey Kıbrıs · ${devShort}`,
      sub: `${p.name}, ${dev} tarafından Kuzey Kıbrıs’ta ${p.place[0]} bölgesinde geliştirilen bir projedir. ${p.note[0]}${min ? ` ${LD} tarihli fiyat listesine göre fiyatlar ${fromTr} başlıyor.` : ''}`,
      desc: `${p.name} ${p.place[0]}, Kuzey Kıbrıs (${devShort}): satılık ${kind[0]}${min ? `, ${fromTr}` : ''}. Birim tipleri, ödeme planı ve satın alma süreci: ACC HOMES.`,
      badges: [['💷', min ? fromTr : NA[0], listNote(0)], ['🏗️', p.st[0], unitsCount(0)], ['🔑', [...new Set(U.map((u) => u[0]))].slice(0, 3).join(', '), aTxt(0, 'm²') || devShort]],
      badgeNote: min ? `Fiyatlar ${devGen} ${LD} tarihli listesinden alınmıştır (İngiliz sterlini). Stok ve fiyatlar değişebilir; güncel liste, ödeme planı ve birim seçimi için ACC HOMES’a danışın.` : `Güncel fiyat listesi, müsait birimler ve ödeme planı için ACC HOMES’a danışın. Görseller geliştiricinin tanıtım çalışmasıdır.`,
      seoTitle: `${p.name} ${p.place[0]} Kıbrıs | ${min ? `${F[0](min)}’den Satılık` : `${devShort} Satılık ${cap(kind[0])}`}`,
      faq: [
        [`${p.name} nerede?`, `Kuzey Kıbrıs’ta, ${p.place[0]} bölgesindedir. ${REG[p.reg][0]}`],
        [`${p.name} hangi firmanın projesi?`, `${p.name}, ${spec.devWho[0]}.`],
        [`${p.name} projesinde hangi birimler var?`, `${unitsTr}.`],
        [`${p.name} fiyatları ne kadar?`, min ? `${U.map((u) => `${u[0]} ${prc(u, 0)}`).join('; ')}. Fiyatlar ${LD} tarihli listedendir; güncel liste için ACC HOMES’a danışın.` : 'Güncel fiyat listesi ve müsait birimler için ACC HOMES’a danışın.'],
        [`${p.name} projesinde hangi olanaklar var?`, `${p.ol.join(', ')}.`],
        ['Kuzey Kıbrıs’ta yabancılar ve Türk vatandaşları nasıl mülk alır?', BUY[0]],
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
      locTitle: 'Konum', locText: `${p.place[0]}, Kuzey Kıbrıs.`, mapQuery: p.map,
      cta: `${p.name} projesinde müsait birimler, güncel fiyat listesi ve ödeme planı için ACC HOMES ile iletişime geçin.`,
      contacts: [],
    });
    const build = (L) => {
      const en = L === 'en'; const li = en ? 1 : 2; const t = (u) => u[li]; const ol = en ? p.olEn : p.olRu; const m = en ? 'm²' : 'м²';
      const list = U.map((u) => `${t(u)}${m2(u, li, m)}`).join(', ');
      const from = min ? (en ? `from ${F[1](min)}` : `от ${F[2](min)}`) : NA[li];
      return {
        area: `${p.place[li]}, ${KKTC[li]}`,
        title: en ? `${p.name} ${p.place[1]}: ${cap(kind[1])} for Sale in North Cyprus` : `${p.name} ${p.place[2]}: ${kind[2]} на Северном Кипре`,
        eyebrow: `${p.place[li]} · ${KKTC[li]} · ${devShort}`,
        sub: en ? `${p.name} is a project by ${dev} in ${p.place[1]}, Northern Cyprus. ${p.note[1]}${min ? ` According to the price list of ${LD}, prices start ${from}.` : ''}` : `${p.name} — проект ${dev} в районе ${p.place[2]}, Северный Кипр. ${p.note[2]}${min ? ` По прайс-листу от ${LD} цены ${from}.` : ''}`,
        desc: en ? `${p.name}, ${p.place[1]}, North Cyprus (${devShort}): ${kind[1]} for sale${min ? ` ${from}` : ''}. Unit types, payment plan and buying process with ACC HOMES.` : `${p.name}, ${p.place[2]}, Северный Кипр (${devShort}): ${kind[2]}${min ? ` ${from}` : ''}. Типы объектов, рассрочка и порядок покупки — ACC HOMES.`,
        badges: [['💷', min ? (en ? `From ${F[1](min)}` : `От ${F[2](min)}`) : NA[li], listNote(li)], ['🏗️', p.st[li], unitsCount(li)], ['🔑', [...new Set(U.map(t))].slice(0, 3).join(', '), aTxt(li, m) || devShort]],
        badgeNote: en ? (min ? `Prices are taken from ${dev}’s list of ${LD} (British pounds). Availability and prices may change; ask ACC HOMES for the current list, payment plan and unit selection.` : 'Ask ACC HOMES for the current price list, available units and payment plan. Visuals are the developer’s marketing material.') : (min ? `Цены взяты из прайс-листа ${dev} от ${LD} (фунты стерлингов). Наличие и цены могут меняться; актуальный список, план оплаты и выбор объекта — в ACC HOMES.` : 'Актуальный прайс-лист, свободные объекты и план оплаты уточняйте в ACC HOMES. Изображения — рекламные материалы застройщика.'),
        seoTitle: en ? `${p.name} ${p.place[1]}, North Cyprus | ${min ? `From ${F[1](min)}` : `${devShort} ${cap(kind[1])}`}` : `${p.name} ${p.place[2]}, Северный Кипр | ${min ? `от ${F[2](min)}` : devShort}`,
        faq: en ? [
          [`Where is ${p.name}?`, `In ${p.place[1]}, Northern Cyprus. ${REG[p.reg][1]}`],
          [`Who is the developer of ${p.name}?`, `${p.name} is ${spec.devWho[1]}.`],
          [`Which units are available at ${p.name}?`, `${list}.`],
          [`What are the prices at ${p.name}?`, min ? `${U.map((u) => `${t(u)} ${prc(u, 1)}`).join('; ')}. Prices are from the list of ${LD}; ask ACC HOMES for the current list.` : 'Ask ACC HOMES for the current price list and available units.'],
          [`What amenities does ${p.name} have?`, `${ol.join(', ')}.`],
          ['How do foreigners buy property in Northern Cyprus?', BUY[1]],
          ['Is there an instalment plan?', p.pay ? p.pay[1] : pay[1]],
        ] : [
          [`Где находится ${p.name}?`, `${p.place[2]}, Северный Кипр. ${REG[p.reg][2]}`],
          [`Кто застройщик ${p.name}?`, `${p.name} — ${spec.devWho[2]}.`],
          [`Какие объекты есть в ${p.name}?`, `${list}.`],
          [`Какие цены в ${p.name}?`, min ? `${U.map((u) => `${t(u)} ${prc(u, 2)}`).join('; ')}. Цены по прайс-листу от ${LD}; актуальный список уточняйте в ACC HOMES.` : 'Актуальный прайс-лист и свободные объекты уточняйте в ACC HOMES.'],
          [`Какая инфраструктура в ${p.name}?`, `${ol.join(', ')}.`],
          ['Как иностранцу купить недвижимость на Северном Кипре?', BUY[2]],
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
        locTitle: en ? 'Location' : 'Расположение', locText: en ? `${p.place[1]}, Northern Cyprus.` : `${p.place[2]}, Северный Кипр.`, mapQuery: p.map,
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
