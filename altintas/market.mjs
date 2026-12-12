// Altıntaş satılık / kiralık liste sayfaları için piyasa özeti ve SSS (TR/EN/RU). Rakamlar o anki ilan listesinden derlenir; getiri/artış vaadi yok.
const isTL = (l) => ['TL', 'TRY', '₺'].includes(String(l.para || '').trim()) && Number(l.fiyat) > 0;
const med = (a) => { const s = [...a].sort((x, y) => x - y); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : 0; };
const isDaire = (l) => /daire|residence|rezidans|apartment/i.test(`${l.altTip || ''} ${l.emlakTipi || ''}`) || (!/villa|arsa|dükkan|depo|ofis|işyeri/i.test(`${l.altTip || ''} ${l.emlakTipi || ''}`) && l.oda);
const loc = { tr: 'tr-TR', en: 'en-US', ru: 'ru-RU' };
export function marketStats(list) {
  const d = list.filter(isDaire); const p = d.filter(isTL).map((l) => Number(l.fiyat));
  const oda = {}; for (const l of d) if (l.oda) oda[l.oda] = (oda[l.oda] || 0) + 1;
  const mah = {}; for (const l of list) if (l.mahalle) mah[l.mahalle] = (mah[l.mahalle] || 0) + 1;
  const m2 = d.filter((l) => isTL(l) && Number(l.brut) > 20).map((l) => Number(l.fiyat) / Number(l.brut));
  return { n: list.length, nd: d.length, min: p.length ? Math.min(...p) : 0, max: p.length ? Math.max(...p) : 0, med: med(p), np: p.length, m2: m2.length >= 3 ? med(m2) : 0,
    oda: Object.entries(oda).sort((a, b) => b[1] - a[1]).slice(0, 4), mah: Object.entries(mah).sort((a, b) => b[1] - a[1]).slice(0, 4) };
}
const money = (n, lang) => {
  if (n >= 1e6) return lang === 'tr' ? `${(n / 1e6).toLocaleString('tr-TR', { maximumFractionDigits: 2 })} milyon TL` : lang === 'ru' ? `${(n / 1e6).toLocaleString('ru-RU', { maximumFractionDigits: 2 })} млн TRY` : `TRY ${(n / 1e6).toLocaleString('en-US', { maximumFractionDigits: 2 })}m`;
  return lang === 'tr' ? `${Math.round(n).toLocaleString('tr-TR')} TL` : lang === 'ru' ? `${Math.round(n).toLocaleString('ru-RU')} TRY` : `TRY ${Math.round(n).toLocaleString('en-US')}`;
};
const L = {
  tr: { h: { sale: 'Altıntaş’ta satılık daire piyasası', rent: 'Altıntaş’ta kiralık daire piyasası' }, n: 'Aktif ilan', nd: 'Daire ilanı', rng: { sale: 'Daire fiyat aralığı', rent: 'Aylık kira aralığı' }, md: { sale: 'Ortanca daire fiyatı', rent: 'Ortanca aylık kira' }, m2: 'Ortanca m² fiyatı (brüt)', oda: 'En çok ilan olan oda tipleri', mah: 'Mahalle dağılımı', note: (d) => `Rakamlar portföyümüzdeki ilanların talep fiyatlarıdır (${d}); gerçekleşen satış ya da kira bedeli farklı olabilir.` ,
    about: { sale: 'Altıntaş, Antalya Havalimanı’na ve Lara sahillerine yakınlığı, yeni site projeleri ve geniş caddeleriyle son yıllarda Antalya’nın en hızlı büyüyen konut bölgelerinden biri oldu. İlanların büyük bölümü havuzlu, güvenlikli site içinde yeni daireler; 1+1 ve 2+1 daireler yatırımcıların, 3+1 ve 4+1 daireler ailelerin tercihi. Almadan önce tapu türünü, iskân durumunu ve bölgedeki parselasyon şerhini mutlaka kontrol edin.', rent: 'Altıntaş’ta kiracı profili havalimanı ve turizm çalışanları, Antalya’ya yeni taşınan aileler ve yabancılardan oluşuyor. Kiralık dairelerin çoğu havuzlu site içinde; eşyalı daireler daha yüksek kirayla gidiyor. Kira artışı, yenilenen dönemde bir önceki yılın TÜFE’sinin on iki aylık ortalamasıyla sınırlı; depozito en fazla üç aylık kira olabilir.' } },
  en: { h: { sale: 'Altıntaş apartments for sale: the market', rent: 'Altıntaş apartments for rent: the market' }, n: 'Active listings', nd: 'Apartments', rng: { sale: 'Apartment price range', rent: 'Monthly rent range' }, md: { sale: 'Median apartment price', rent: 'Median monthly rent' }, m2: 'Median price per m² (gross)', oda: 'Most listed layouts', mah: 'By neighbourhood', note: (d) => `Asking prices of our listings (${d}); actual sale or rent prices may differ.`,
    about: { sale: 'Altıntaş, close to Antalya Airport and the Lara beaches, has become one of Antalya’s fastest-growing residential areas, with new gated complexes and wide avenues. Most listings are new flats in complexes with pools and security; 1+1 and 2+1 suit investors, 3+1 and 4+1 suit families. Before buying, check the title type, the occupancy permit (iskân) and the parcellation annotation in the area.', rent: 'Tenants in Altıntaş include airport and tourism staff, families new to Antalya and foreigners. Most rentals are in complexes with pools; furnished flats command higher rents. Rent increases on renewal are capped by the 12-month CPI average and deposits by three months’ rent.' } },
  ru: { h: { sale: 'Квартиры на продажу в Алтынташе: рынок', rent: 'Аренда квартир в Алтынташе: рынок' }, n: 'Активных объявлений', nd: 'Квартир', rng: { sale: 'Диапазон цен на квартиры', rent: 'Диапазон аренды в месяц' }, md: { sale: 'Медианная цена квартиры', rent: 'Медианная аренда' }, m2: 'Медианная цена за м² (общая)', oda: 'Чаще всего планировки', mah: 'По районам', note: (d) => `Цены объявлений нашего портфеля (${d}); фактические цены сделок могут отличаться.`,
    about: { sale: 'Алтынташ рядом с аэропортом Анталии и пляжами Лары — один из самых быстрорастущих жилых районов: новые комплексы с бассейнами и широкие улицы. 1+1 и 2+1 выбирают инвесторы, 3+1 и 4+1 — семьи. Перед покупкой проверьте тип тапу, искан и отметку о парцелляции.', rent: 'Арендаторы в Алтынташе — сотрудники аэропорта и туризма, семьи и иностранцы. Большинство квартир в комплексах с бассейном; меблированные дороже. Повышение аренды ограничено средней инфляцией за 12 месяцев, залог — не более трёх месячных платежей.' } },
};
export function marketBox(lang, list, kind, dateStr) {
  const s = marketStats(list); const t = L[lang]; if (!s.n) return '';
  const rows = [[t.n, s.n], [t.nd, s.nd]];
  if (s.np >= 2) rows.push([t.rng[kind], `${money(s.min, lang)} – ${money(s.max, lang)}`], [t.md[kind], money(s.med, lang)]);
  if (kind === 'sale' && s.m2) rows.push([t.m2, money(s.m2, lang)]);
  if (s.oda.length) rows.push([t.oda, s.oda.map(([o, c]) => `${o} (${c})`).join(', ')]);
  if (s.mah.length > 1) rows.push([t.mah, s.mah.map(([m, c]) => `${m} (${c})`).join(', ')]);
  return `<section class="sec tight"><div class="wrap narrow prose"><h2>${t.h[kind]}</h2><p>${t.about[kind]}</p><div class="tblw"><table><tbody>${rows.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></div><p class="note">${t.note(dateStr)}</p></div></section>`;
}
export function marketFaq(lang, list, kind, links) {
  const s = marketStats(list); const r = s.np >= 2 ? `${money(s.min, lang)} – ${money(s.max, lang)}` : '';
  if (lang === 'tr') return kind === 'sale' ? [
    ['Altıntaş’ta satılık daire fiyatları ne kadar?', r ? `Portföyümüzdeki satılık daire ilanları ${r} aralığında; ortanca fiyat ${money(s.med, lang)}. Fiyatı oda sayısı, site olanakları, kat ve tapu durumu belirliyor.` : 'Fiyatlar oda sayısı, site olanakları, kat ve tapu durumuna göre değişiyor; güncel ilanlar bu sayfada.'],
    ['Altıntaş’ta daire almak mantıklı mı?', 'Havalimanı ve Lara’ya yakınlık, yeni site stoku ve kira talebi bölgenin öne çıkan yanları. Karar verirken tapu türünü, iskânı ve parselasyon şerhinin dairenize etkisini kontrol edin; kira getirisi her daire için ayrı hesaplanmalı.'],
    ['Altıntaş’taki tapu şerhi satın almayı engeller mi?', `Şerh tek başına satışı yasaklamaz ve mülkiyeti sona erdirmez; ancak kredi ve bazı işlemlerde ek inceleme gerektirebilir. Son durum için bölge haberlerimize bakın: ${links.news}`],
    ['Altıntaş’ta konut kredisiyle daire alınır mı?', 'Kredi tutarı bankanın ekspertiz değerine göre belirlenir; iskânı olan ve projesine uygun dairelerde süreç daha kolaydır. Bankanızla şerh durumunu önceden görüşmenizi öneririz.'],
  ] : [
    ['Altıntaş’ta kiralık daire fiyatları ne kadar?', r ? `Portföyümüzdeki kiralık daireler aylık ${r} aralığında; ortanca kira ${money(s.med, lang)}. Eşya, site olanakları ve oda sayısı kirayı belirliyor.` : 'Kiralar eşya, site olanakları ve oda sayısına göre değişiyor; güncel ilanlar bu sayfada.'],
    ['Altıntaş’ta kiralık daire için ne gerekir?', 'Kimlik, gelir belgesi ve gerekirse kefil; yazılı kira sözleşmesi, demirbaş listesi ve teslim tutanağı. Depozito en fazla üç aylık kira olabilir.'],
    ['Altıntaş’ta eşyalı kiralık daire var mı?', 'Evet, ilanların bir kısmı eşyalı. Eşyalı daireler genellikle daha yüksek kirayla gidiyor; ilan sayfasında eşya durumu yazıyor.'],
    ['Evimi Altıntaş’ta kiraya vermek istiyorum, nasıl çalışıyorsunuz?', 'Kiracı adayının gelir ve referans kontrolünü yapıyor, sözleşme ve teslim sürecini yürütüyoruz. Ev sahibinden kiralama komisyonu almıyoruz.'],
  ];
  if (lang === 'en') return kind === 'sale' ? [
    ['How much are apartments for sale in Altıntaş?', r ? `Our listed apartments range from ${r}, with a median of ${money(s.med, lang)}. Layout, facilities, floor and title status drive the price.` : 'Prices depend on layout, facilities, floor and title status; see the current listings on this page.'],
    ['Does the title deed annotation in Altıntaş stop a purchase?', `On its own it does not ban a sale or end ownership, but it may require extra checks for mortgages. Latest: ${links.news}`],
  ] : [
    ['How much is rent in Altıntaş?', r ? `Our rentals range from ${r} a month, median ${money(s.med, lang)}.` : 'Rents depend on furniture, facilities and layout.'],
    ['What do I need to rent in Altıntaş?', 'ID or passport, proof of income, a written lease, inventory and handover report. Deposits are capped at three months’ rent.'],
  ];
  return kind === 'sale' ? [
    ['Сколько стоят квартиры в Алтынташе?', r ? `Квартиры в нашем портфеле: ${r}, медиана ${money(s.med, lang)}.` : 'Цена зависит от планировки, комплекса, этажа и тапу.'],
    ['Мешает ли отметка в тапу покупке?', `Сама по себе отметка не запрещает продажу, но банк может проводить дополнительную проверку. Новости: ${links.news}`],
  ] : [
    ['Сколько стоит аренда в Алтынташе?', r ? `Аренда в нашем портфеле: ${r} в месяц, медиана ${money(s.med, lang)}.` : 'Зависит от мебели, комплекса и планировки.'],
    ['Что нужно для аренды?', 'Паспорт, подтверждение дохода, письменный договор и акт передачи. Залог — не более трёх месячных платежей.'],
  ];
}
