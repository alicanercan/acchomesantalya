// Hesaplama araçları (05.12.2026) — ACC VILLAS, acchomesantalya.com ve altintassatilikdaire.com ortak. Rakip incelemesi sonrası; daha sade, kaynaklı ve 3 dilli.
// Oranlar (2026): tapu harcı alıcı %2 + satıcı %2 (492 s. Harçlar K.); TKGM 2026 döner sermaye göstergesi 2.227 TL + ilave 307 TL (yöresel katsayıyla değişir);
// değer artış kazancı istisnası 150.000 TL ve 2026 gelir vergisi tarifesi (332 seri no.lu GVGT); kira artışı TÜFE 12 aylık ortalama (TÜİK, RENT dizisi);
// yatırım eşikleri: vatandaşlık 400.000 USD, gayrimenkul ile ikamet 200.000 USD (golden-visa.mjs ile aynı).
// Kurallar: getiri/fiyat artışı vaadi yok; sonuçlar tahmindir, kesin tutar için tapu müdürlüğü / mali müşavir / avukat.
import { RENT } from './blog.mjs';

export const TOOL_PATH = {
  hub: { tr: '/araclar/', en: '/en/tools/', ru: '/ru/kalkulyatory/' },
  tapu: { tr: '/araclar/tapu-harci-ve-alim-maliyeti/', en: '/en/tools/title-deed-fee-and-buying-costs/', ru: '/ru/kalkulyatory/poshlina-tapu-i-rashody/' },
  dak: { tr: '/araclar/deger-artis-kazanci-vergisi/', en: '/en/tools/capital-gains-tax-property-turkey/', ru: '/ru/kalkulyatory/nalog-na-prirost-stoimosti/' },
  kira: { tr: '/araclar/kira-artis-orani-hesaplama/', en: '/en/tools/rent-increase-calculator-turkey/', ru: '/ru/kalkulyatory/indeksaciya-arendy/' },
  gv: { tr: '/araclar/vatandaslik-ve-oturum-esigi/', en: '/en/tools/citizenship-residence-threshold/', ru: '/ru/kalkulyatory/porog-grazhdanstva-i-vnzh/' },
};
const BR = [[190000, .15], [400000, .20], [1000000, .27], [5300000, .35], [Infinity, .40]];
const U = {
  tr: {
    hubT: 'Emlak Hesaplama Araçları: Tapu Harcı, Kira Artışı, Vergi | ACC VILLAS', hubD: 'Ücretsiz emlak hesaplama araçları: tapu harcı ve alım maliyeti, değer artış kazancı vergisi, kira artış oranı, vatandaşlık ve oturum eşiği. 2026 oranlarıyla.',
    hubH: 'Emlak hesaplama araçları', hubL: 'Villa alırken, satarken ve kiraya verirken en çok sorulan hesapları tek yerde topladık. Oranlar 2026 için resmi kaynaklara göre güncellenmiştir; sonuçlar tahmindir.',
    home: 'ACC VILLAS', crumb: 'Araçlar', calc: 'Hesapla', res: 'Sonuç', note: 'Bu sonuç bilgilendirme amaçlı bir tahmindir. Kesin tutar için tapu müdürlüğü, mali müşavir veya avukatınıza danışın.', src: 'Kaynak', faqH: 'Sık sorulan sorular', other: 'Diğer araçlar', cta: 'Hesabı birlikte yapalım', ctaB: 'WhatsApp’tan sorun',
    tools: {
      tapu: { n: 'Tapu harcı ve alım maliyeti', d: 'Satış bedeline göre alıcı ve satıcı tapu harcı, döner sermaye ve diğer masraflar.', title: 'Tapu Harcı Hesaplama 2026 ve Alım Maliyeti | ACC VILLAS', desc: 'Tapu harcı 2026: alıcı %2, satıcı %2. Satış bedelini girin; tapu harcını, döner sermayeyi ve toplam alım maliyetini hesaplayın.', h1: 'Tapu harcı ve alım maliyeti hesaplama (2026)',
        f: { p: 'Satış bedeli (₺)', who: 'Harcı kim ödüyor?', whoO: ['Yasal paylaşım (alıcı %2, satıcı %2)', 'Tamamını alıcı öder (%4)'], ds: 'Döner sermaye (₺, bölgeye göre değişir)', ex: 'Diğer masraflar (₺): DASK, ekspertiz, tercüman vb.' },
        r: ['Alıcı tapu harcı', 'Satıcı tapu harcı', 'Döner sermaye', 'Diğer masraflar', 'Alıcının toplam maliyeti'],
        faq: [['Tapu harcı 2026’da yüzde kaç?', 'Satışta tapu harcı alıcı için %2, satıcı için %2, toplam %4’tür. Taraflar tamamının alıcı tarafından ödenmesini kararlaştırabilir.'], ['Tapu harcı hangi bedel üzerinden alınır?', 'Tapuda beyan edilen satış bedeli üzerinden. Beyan, belediye emlak vergisi değerinin altında olamaz; gerçek bedelin altında beyan cezaya yol açar.'], ['Döner sermaye ne kadar?', 'TKGM 2026 tarifesinde gösterge 2.227 TL ve ilave gösterge 307 TL’dir; tutar tapu müdürlüğünün yöresel katsayısıyla çarpılarak hesaplanır, bu yüzden bölgeye göre değişir.']] },
      dak: { n: 'Değer artış kazancı vergisi', d: '5 yıl dolmadan satılan mülkte kazanca düşen gelir vergisinin tahmini.', title: 'Değer Artış Kazancı Vergisi Hesaplama 2026 (Ev Satışı) | ACC VILLAS', desc: 'Evinizi 5 yıl dolmadan sattıysanız değer artış kazancı vergisini hesaplayın: 2026 istisnası 150.000 TL ve gelir vergisi dilimleriyle tahmini vergi.', h1: 'Değer artış kazancı vergisi hesaplama (2026)',
        f: { buy: 'Alış bedeli (₺)', sell: 'Satış bedeli (₺)', cost: 'Belgelenen giderler (₺): alış tapu harcı vb.', idx: 'Yİ-ÜFE ile endekslenmiş alış bedeli (₺, biliyorsanız)', yrs: 'Alıştan bu yana tam 5 yıl geçti mi?', yrsO: ['Hayır, 5 yıl dolmadı', 'Evet, 5 yıl doldu'] },
        r: ['Kazanç', 'İstisna (2026)', 'Vergiye tabi kazanç', 'Tahmini gelir vergisi'], free: '5 yılı doldurmuş konutun satışından doğan kazanç değer artış kazancı vergisine tabi değildir.',
        faq: [['Ev satışında ne zaman vergi çıkar?', 'Gayrimenkul alış tarihinden itibaren tam 5 yıl dolmadan satılırsa, kazancın istisnayı aşan kısmı gelir vergisine tabidir (GVK m.80). Miras yoluyla edinilenler kapsam dışıdır.'], ['2026 istisna tutarı ne kadar?', 'Değer artış kazançlarında 2026 istisnası 150.000 TL’dir.'], ['Endeksleme nedir?', 'Yİ-ÜFE artışı %10’u aşıyorsa alış bedeli bu oranda artırılarak hesaplanır; bu kazancı düşürür. Biliyorsanız endekslenmiş bedeli girin.']] },
      kira: { n: 'Kira artış oranı hesaplama', d: 'Kira yenileme ayına göre yasal üst sınır ve yeni kira.', title: 'Kira Artış Oranı Hesaplama 2026 (TÜFE 12 Aylık Ortalama) | ACC VILLAS', desc: 'Konut kirası yenileme ayını ve mevcut kirayı girin; TÜFE 12 aylık ortalamasına göre yasal üst sınırı ve yeni kirayı hesaplayın.', h1: 'Kira artış oranı hesaplama',
        f: { rent: 'Mevcut aylık kira (₺)', month: 'Kira yenileme ayı' }, r: ['Yasal üst sınır (TÜFE 12 aylık ort.)', 'Artış tutarı', 'Yeni kira (en fazla)'],
        faq: [['Kira artışı nasıl hesaplanır?', 'Konut kiralarında yenileme döneminde artış, bir önceki kira yılındaki TÜFE’nin 12 aylık ortalamasını geçemez (TBK m.344).'], ['Oran her ay değişir mi?', 'Evet. TÜİK her ayın başında enflasyonu açıkladığında yeni ayın oranı belli olur.']] },
      gv: { n: 'Vatandaşlık ve oturum eşiği', d: 'Mülk bedelinin vatandaşlık ve oturum izni eşiklerine göre durumu.', title: 'Gayrimenkul ile Vatandaşlık ve Oturum Eşiği Hesaplama | ACC VILLAS', desc: 'Mülk bedelini girin; Türk vatandaşlığı (400.000 USD) ve gayrimenkul ile oturum izni (200.000 USD) eşiklerine göre durumunu görün.', h1: 'Vatandaşlık ve oturum eşiği hesaplama',
        f: { p: 'Mülk bedeli', cur: 'Para birimi', rate: 'USD/TL kuru' }, r: ['USD karşılığı', 'Türk vatandaşlığı (400.000 USD)', 'Oturum izni (200.000 USD)'], ok: 'Eşiği karşılıyor', no: 'Eşiğin altında', gap: 'eksik',
        faq: [['Vatandaşlık için ne kadar gayrimenkul gerekir?', 'En az 400.000 USD değerinde gayrimenkul alımı ve 3 yıl satmama şerhi gerekir; SPK lisanslı değerleme raporu şarttır.'], ['Bu araç başvuruyu garanti eder mi?', 'Hayır. Şartlar ve kur değişebilir; başvuruyu anlaşmalı avukatlarımızla birlikte değerlendiriyoruz.']] },
    },
  },
  en: {
    hubT: 'Property Calculators Turkey: Title Deed Fee, Rent Increase, Tax | ACC VILLAS', hubD: 'Free property calculators for Turkey: title deed fee and buying costs, capital gains tax on property, rent increase cap, citizenship and residence thresholds. 2026 rates.',
    hubH: 'Property calculators', hubL: 'The calculations people ask about most when buying, selling or letting a villa, in one place. Rates are updated for 2026 from official sources; results are estimates.',
    home: 'ACC VILLAS', crumb: 'Tools', calc: 'Calculate', res: 'Result', note: 'This result is an estimate for information only. Confirm exact amounts with the land registry, an accountant or your lawyer.', src: 'Source', faqH: 'Frequently asked questions', other: 'Other tools', cta: 'Let’s run the numbers together', ctaB: 'Ask on WhatsApp',
    tools: {
      tapu: { n: 'Title deed fee and buying costs', d: 'Buyer and seller title deed fee, revolving fund fee and other costs by sale price.', title: 'Title Deed Fee Calculator Turkey 2026 & Buying Costs | ACC VILLAS', desc: 'Turkish title deed fee 2026: 2% buyer, 2% seller. Enter the sale price to estimate the fee, revolving fund fee and total buying cost.', h1: 'Title deed fee and buying cost calculator (2026)',
        f: { p: 'Sale price (TRY)', who: 'Who pays the fee?', whoO: ['Legal split (buyer 2%, seller 2%)', 'Buyer pays all (4%)'], ds: 'Revolving fund fee (TRY, varies by area)', ex: 'Other costs (TRY): DASK, valuation, translator etc.' },
        r: ['Buyer title deed fee', 'Seller title deed fee', 'Revolving fund fee', 'Other costs', 'Buyer’s total cost'],
        faq: [['What is the title deed fee in Turkey in 2026?', '2% for the buyer and 2% for the seller, 4% in total. The parties may agree that the buyer pays all of it.'], ['What value is the fee based on?', 'The sale price declared at the land registry; it cannot be below the municipal property tax value, and under-declaring leads to penalties.'], ['How much is the revolving fund fee?', 'The 2026 land registry tariff sets a base of TRY 2,227 plus TRY 307, multiplied by a local coefficient, so it varies by area.']] },
      dak: { n: 'Capital gains tax on property', d: 'Estimated income tax on a gain when a property is sold within 5 years.', title: 'Capital Gains Tax on Property in Turkey 2026 Calculator | ACC VILLAS', desc: 'Sold within 5 years? Estimate Turkish capital gains (value increase) tax with the 2026 exemption of TRY 150,000 and the 2026 income tax brackets.', h1: 'Capital gains tax calculator for property (2026)',
        f: { buy: 'Purchase price (TRY)', sell: 'Sale price (TRY)', cost: 'Documented costs (TRY): purchase title deed fee etc.', idx: 'PPI-indexed purchase price (TRY, if known)', yrs: 'Have 5 full years passed since purchase?', yrsO: ['No, under 5 years', 'Yes, 5 years or more'] },
        r: ['Gain', 'Exemption (2026)', 'Taxable gain', 'Estimated income tax'], free: 'Gains from selling a property held for 5 full years are not subject to this tax.',
        faq: [['When is tax due on a property sale?', 'If sold before 5 full years from purchase, the gain above the exemption is subject to income tax (Income Tax Law art. 80). Inherited property is excluded.'], ['What is the 2026 exemption?', 'TRY 150,000 for value-increase gains in 2026.'], ['What is indexation?', 'If the producer price index rose by more than 10%, the purchase price is increased by that rate, which lowers the gain. Enter the indexed price if you know it.']] },
      kira: { n: 'Rent increase calculator', d: 'Legal cap and new rent by renewal month.', title: 'Rent Increase Calculator Turkey 2026 (12-Month CPI Average) | ACC VILLAS', desc: 'Enter your current rent and renewal month to see the legal cap (12-month CPI average) and the maximum new rent for homes in Turkey.', h1: 'Rent increase calculator (Turkey)',
        f: { rent: 'Current monthly rent (TRY)', month: 'Renewal month' }, r: ['Legal cap (12-month CPI average)', 'Increase', 'New rent (maximum)'],
        faq: [['How is the rent increase calculated?', 'For homes, the increase at renewal may not exceed the 12-month average CPI of the previous lease year (Turkish Code of Obligations art. 344).'], ['Does the rate change monthly?', 'Yes. When TÜİK publishes inflation at the start of each month, the new month’s rate is set.']] },
      gv: { n: 'Citizenship and residence threshold', d: 'Check a property price against citizenship and residence permit thresholds.', title: 'Turkish Citizenship by Property: Threshold Calculator | ACC VILLAS', desc: 'Enter a property price to check it against the Turkish citizenship (USD 400,000) and property residence permit (USD 200,000) thresholds.', h1: 'Citizenship and residence threshold calculator',
        f: { p: 'Property price', cur: 'Currency', rate: 'USD/TRY rate' }, r: ['USD equivalent', 'Turkish citizenship (USD 400,000)', 'Residence permit (USD 200,000)'], ok: 'Meets the threshold', no: 'Below the threshold', gap: 'short',
        faq: [['How much property is needed for citizenship?', 'At least USD 400,000 of property with a 3-year no-sale annotation and a licensed valuation report.'], ['Does this guarantee an application?', 'No. Rules and exchange rates can change; we assess applications with our partner lawyers.']] },
    },
  },
  ru: {
    hubT: 'Калькуляторы недвижимости в Турции: тапу, аренда, налог | ACC VILLAS', hubD: 'Бесплатные калькуляторы: пошлина за тапу и расходы при покупке, налог на прирост стоимости, индексация аренды, порог гражданства и ВНЖ. Ставки 2026.',
    hubH: 'Калькуляторы недвижимости', hubL: 'Самые частые расчёты при покупке, продаже и сдаче виллы — в одном месте. Ставки 2026 года по официальным источникам; результаты ориентировочные.',
    home: 'ACC VILLAS', crumb: 'Калькуляторы', calc: 'Рассчитать', res: 'Результат', note: 'Результат ориентировочный. Точные суммы уточняйте в управлении тапу, у бухгалтера или юриста.', src: 'Источник', faqH: 'Частые вопросы', other: 'Другие калькуляторы', cta: 'Посчитаем вместе', ctaB: 'Спросить в WhatsApp',
    tools: {
      tapu: { n: 'Пошлина за тапу и расходы', d: 'Пошлина покупателя и продавца, сбор управления и прочие расходы.', title: 'Пошлина за тапу в Турции 2026: калькулятор расходов | ACC VILLAS', desc: 'Пошлина за тапу 2026: 2% покупатель, 2% продавец. Введите цену — рассчитаем пошлину, сбор и итоговые расходы.', h1: 'Калькулятор пошлины за тапу и расходов (2026)',
        f: { p: 'Цена продажи (TRY)', who: 'Кто платит пошлину?', whoO: ['По закону (2% + 2%)', 'Всё платит покупатель (4%)'], ds: 'Сбор управления (TRY, зависит от района)', ex: 'Прочие расходы (TRY): DASK, оценка, переводчик' },
        r: ['Пошлина покупателя', 'Пошлина продавца', 'Сбор управления', 'Прочие расходы', 'Итого для покупателя'],
        faq: [['Сколько пошлина за тапу в 2026?', '2% покупатель и 2% продавец, всего 4%. Стороны могут договориться, что всё платит покупатель.']] },
      dak: { n: 'Налог на прирост стоимости', d: 'Оценка налога при продаже ранее 5 лет.', title: 'Налог на прирост стоимости недвижимости в Турции 2026 | ACC VILLAS', desc: 'Продаёте раньше 5 лет? Оцените налог с учётом льготы 150 000 TL и шкалы подоходного налога 2026.', h1: 'Калькулятор налога на прирост стоимости (2026)',
        f: { buy: 'Цена покупки (TRY)', sell: 'Цена продажи (TRY)', cost: 'Подтверждённые расходы (TRY)', idx: 'Индексированная цена покупки (TRY, если известна)', yrs: 'Прошло ли 5 полных лет?', yrsO: ['Нет, меньше 5 лет', 'Да, 5 лет и более'] },
        r: ['Прибыль', 'Льгота (2026)', 'Налогооблагаемая прибыль', 'Ориентировочный налог'], free: 'При продаже после 5 полных лет владения этот налог не платится.',
        faq: [['Когда платится налог при продаже?', 'Если продать раньше 5 полных лет, прибыль сверх льготы облагается подоходным налогом. Льгота 2026 — 150 000 TL.']] },
      kira: { n: 'Индексация аренды', d: 'Законный лимит повышения и новая ставка.', title: 'Калькулятор повышения аренды в Турции 2026 | ACC VILLAS', desc: 'Введите текущую аренду и месяц продления — законный лимит (среднее ИПЦ за 12 месяцев) и максимальная новая ставка.', h1: 'Калькулятор индексации аренды',
        f: { rent: 'Текущая аренда в месяц (TRY)', month: 'Месяц продления' }, r: ['Законный лимит (среднее ИПЦ за 12 мес.)', 'Повышение', 'Новая аренда (максимум)'],
        faq: [['Как считается повышение аренды?', 'Для жилья повышение при продлении не может превышать среднее ИПЦ за 12 месяцев.']] },
      gv: { n: 'Порог гражданства и ВНЖ', d: 'Проверка цены объекта по порогам гражданства и ВНЖ.', title: 'Гражданство Турции за недвижимость: калькулятор порога | ACC VILLAS', desc: 'Введите цену объекта и сравните с порогами: гражданство (400 000 USD) и ВНЖ через недвижимость (200 000 USD).', h1: 'Калькулятор порога гражданства и ВНЖ',
        f: { p: 'Цена объекта', cur: 'Валюта', rate: 'Курс USD/TRY' }, r: ['В долларах', 'Гражданство (400 000 USD)', 'ВНЖ (200 000 USD)'], ok: 'Порог выполнен', no: 'Ниже порога', gap: 'не хватает',
        faq: [['Сколько нужно для гражданства?', 'Недвижимость от 400 000 USD с запретом продажи 3 года и лицензированной оценкой.']] },
    },
  },
};
const MON = { tr: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], ru: ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'] };
const SRC = {
  tapu: '<a href="https://www.tkgm.gov.tr/sites/default/files/2025-12/2026%20tarife%20ctv.pdf" target="_blank" rel="noopener nofollow">TKGM 2026 tarife cetveli</a> · 492 sayılı Harçlar Kanunu (4) sayılı tarife',
  dak: '<a href="https://www.pwc.com.tr/tr/hizmetlerimiz/vergi/bultenler/2026/2026-yili-bazi-gelir-vergisi-rakamlari.html" target="_blank" rel="noopener nofollow">332 seri no.lu Gelir Vergisi Genel Tebliği (PwC özeti)</a> · GVK m.80',
  kira: '<a href="https://data.tuik.gov.tr/Kategori/GetKategori?p=enflasyon-ve-fiyat-106" target="_blank" rel="noopener nofollow">TÜİK Tüketici Fiyat Endeksi</a> · TBK m.344',
  gv: 'Türk Vatandaşlığı Kanununun Uygulanmasına İlişkin Yönetmelik m.20 · ACC Golden Visa',
};
const CSS = `<style>.tool{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start}.tool form,.tool .tres{background:#fff;border:1px solid var(--line);border-radius:18px;padding:22px}.tool label{display:block;font:700 14px Nunito,sans-serif;margin:0 0 12px}.tool input,.tool select{display:block;width:100%;margin-top:6px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;font:600 16px Nunito,sans-serif}.tres dl{display:grid;grid-template-columns:1fr auto;gap:10px 16px;margin:0}.tres dt{color:var(--mut)}.tres dd{margin:0;font-weight:800;text-align:right}.tres dd.big{font-size:22px;color:var(--red)}.tres .nt{font-size:13px;color:var(--mut);margin-top:14px}.tcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}.tcards a{display:block;background:#fff;border:1px solid var(--line);border-radius:18px;padding:20px;color:inherit;text-decoration:none}.tcards a b{display:block;font:900 18px Nunito,sans-serif;margin-bottom:6px}.tcards a:hover{border-color:var(--red)}@media(max-width:800px){.tool{grid-template-columns:1fr}}</style>`;

const formOf = (k, lang, u) => {
  const f = u.tools[k].f; const R = u.tools[k].r; const num = (n, l, v = '') => `<label>${l}<input type="text" inputmode="numeric" name="${n}" value="${v}" autocomplete="off"></label>`;
  if (k === 'tapu') return `<form data-tool="tapu">${num('p', f.p, '10.000.000')}<label>${f.who}<select name="who">${f.whoO.map((o, i) => `<option value="${i}">${o}</option>`).join('')}</select></label>${num('ds', f.ds, '2.534')}${num('ex', f.ex, '0')}<button class="btn" type="submit">${u.calc}</button></form><div class="tres"><h2>${u.res}</h2><dl>${R.map((x, i) => `<dt>${x}</dt><dd data-o="${i}"${i === 4 ? ' class="big"' : ''}>–</dd>`).join('')}</dl><p class="nt">${u.note}</p></div>`;
  if (k === 'dak') return `<form data-tool="dak">${num('buy', f.buy, '6.000.000')}${num('sell', f.sell, '9.000.000')}${num('cost', f.cost, '120.000')}${num('idx', f.idx, '')}<label>${f.yrs}<select name="yrs">${f.yrsO.map((o, i) => `<option value="${i}">${o}</option>`).join('')}</select></label><button class="btn" type="submit">${u.calc}</button></form><div class="tres"><h2>${u.res}</h2><dl>${R.map((x, i) => `<dt>${x}</dt><dd data-o="${i}"${i === 3 ? ' class="big"' : ''}>–</dd>`).join('')}</dl><p class="nt" data-free hidden>${u.tools.dak.free}</p><p class="nt">${u.note}</p></div>`;
  if (k === 'kira') return `<form data-tool="kira">${num('rent', f.rent, '30.000')}<label>${f.month}<select name="m">${[...RENT].reverse().map(([m, v]) => `<option value="${v}">${MON[lang][Number(m.slice(5)) - 1]} ${m.slice(0, 4)} · %${String(v).replace('.', lang === 'en' ? '.' : ',')}</option>`).join('')}</select></label><button class="btn" type="submit">${u.calc}</button></form><div class="tres"><h2>${u.res}</h2><dl>${R.map((x, i) => `<dt>${x}</dt><dd data-o="${i}"${i === 2 ? ' class="big"' : ''}>–</dd>`).join('')}</dl><p class="nt">${u.note}</p></div>`;
  return `<form data-tool="gv">${num('p', f.p, '500.000')}<label>${f.cur}<select name="cur"><option value="USD">USD</option><option value="EUR">EUR</option><option value="TRY">TRY</option></select></label>${num('rate', f.rate, '')}<button class="btn" type="submit">${u.calc}</button></form><div class="tres"><h2>${u.res}</h2><dl>${R.map((x, i) => `<dt>${x}</dt><dd data-o="${i}">–</dd>`).join('')}</dl><p class="nt">${u.note}</p></div>`;
};
const JS = (lang, u, rates) => `<script>(function(){var L='${lang === 'en' ? 'en-GB' : lang === 'ru' ? 'ru-RU' : 'tr-TR'}',R=${JSON.stringify(rates)},BR=${JSON.stringify(BR.map(([a, b]) => [a === Infinity ? 1e18 : a, b]))},OK=${JSON.stringify(u.tools.gv.ok)},NO=${JSON.stringify(u.tools.gv.no)},GAP=${JSON.stringify(u.tools.gv.gap)};
function n(v){v=String(v||'').replace(/[^\\d,.-]/g,'');if(/,\\d{1,2}$/.test(v))v=v.replace(/\\./g,'').replace(',','.');else v=v.replace(/[.,](?=\\d{3}(\\D|$))/g,'');return parseFloat(v)||0}
function f(x,c){return new Intl.NumberFormat(L,{maximumFractionDigits:0}).format(Math.round(x))+(c===undefined?' ₺':c)}
function tax(m){var t=0,p=0;for(var i=0;i<BR.length;i++){var top=BR[i][0];if(m>p){t+=(Math.min(m,top)-p)*BR[i][1];p=top}}return t}
document.querySelectorAll('form[data-tool]').forEach(function(F){var o=F.parentNode.querySelectorAll('[data-o]');function set(i,v){o[i].textContent=v}
function run(e){if(e)e.preventDefault();var d=Object.fromEntries(new FormData(F));var k=F.dataset.tool;
if(k==='tapu'){var p=n(d.p),b=p*(d.who==='1'?.04:.02),s=d.who==='1'?0:p*.02,ds=n(d.ds),ex=n(d.ex);set(0,f(b));set(1,f(s));set(2,f(ds));set(3,f(ex));set(4,f(b+ds+ex))}
if(k==='dak'){var buy=n(d.idx)||n(d.buy),g=Math.max(0,n(d.sell)-buy-n(d.cost)),fr=F.parentNode.querySelector('[data-free]');if(d.yrs==='1'){fr.hidden=false;set(0,f(g));set(1,'–');set(2,f(0));set(3,f(0));return}fr.hidden=true;var tb=Math.max(0,g-150000);set(0,f(g));set(1,f(150000));set(2,f(tb));set(3,f(tax(tb)))}
if(k==='kira'){var r=n(d.rent),pc=parseFloat(d.m)/100;set(0,'%'+(pc*100).toFixed(2));set(1,f(r*pc));set(2,f(r*(1+pc)))}
if(k==='gv'){var p=n(d.p),rate=n(d.rate)||R.USD||0,usd=d.cur==='USD'?p:d.cur==='EUR'?(R.USD?p*R.EUR/R.USD:0):(rate?p/rate:0);set(0,usd?f(usd,' USD'):'–');[400000,200000].forEach(function(th,i){set(i+1,!usd?'–':usd>=th?'✓ '+OK:NO+' ('+f(th-usd,' USD')+' '+GAP+')')})}}
F.addEventListener('submit',run);run()})})();</script>`;

// ctx: { LANGS, emit(lang, path, {title, desc, ld, body, alts}), DOMAIN, BASE, PHONE, esc, RATES, brand }
export function toolPages(ctx) {
  const { LANGS, emit, DOMAIN, BASE, PHONE, esc, RATES } = ctx; const brand = ctx.brand || 'ACC VILLAS';
  const BR_ = (x) => String(x).replace(/ACC VILLAS/g, brand);
  const rates = { USD: RATES?.USD || 0, EUR: RATES?.EUR || 0 };
  const alts = (k) => Object.fromEntries(LANGS.map((l) => [l, TOOL_PATH[k][l]]));
  for (const lang of LANGS) {
    const u = U[lang];
    const cards = (skip) => `<div class="tcards">${Object.keys(u.tools).filter((k) => k !== skip).map((k) => `<a href="${TOOL_PATH[k][lang]}"><b>${u.tools[k].n}</b><span>${u.tools[k].d}</span></a>`).join('')}</div>`;
    const crumbLd = (extra) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: brand, item: DOMAIN + BASE[lang] + '/' }, { '@type': 'ListItem', position: 2, name: u.crumb, item: DOMAIN + TOOL_PATH.hub[lang] }, ...(extra ? [{ '@type': 'ListItem', position: 3, name: extra[0], item: DOMAIN + extra[1] }] : [])] });
    emit(lang, TOOL_PATH.hub[lang], { title: BR_(u.hubT), desc: u.hubD, alts: alts('hub'), ld: [crumbLd(), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: Object.keys(u.tools).map((k, i) => ({ '@type': 'ListItem', position: i + 1, name: u.tools[k].n, url: DOMAIN + TOOL_PATH[k][lang] })) }], body: `${CSS}
<section class="rhero phero"><div class="wrap"><p class="crumb"><a href="${BASE[lang]}/">${brand}</a> / ${u.crumb}</p><h1>${u.hubH}</h1><p class="lead">${u.hubL}</p></div></section>
<section class="wrap sec">${cards()}</section>` });
    for (const k of Object.keys(u.tools)) {
      const t = u.tools[k];
      const ld = [crumbLd([t.n, TOOL_PATH[k][lang]]), { '@context': 'https://schema.org', '@type': 'WebApplication', name: t.h1, url: DOMAIN + TOOL_PATH[k][lang], applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: lang, offers: { '@type': 'Offer', price: 0, priceCurrency: 'TRY' }, publisher: { '@type': 'RealEstateAgent', name: brand === 'ACC VILLAS' ? 'ACC VILLAS · ACC HOMES International Real Estate' : brand, url: DOMAIN } }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
      emit(lang, TOOL_PATH[k][lang], { title: BR_(t.title), desc: t.desc, alts: alts(k), ld, body: `${CSS}
<section class="rhero phero"><div class="wrap"><p class="crumb"><a href="${BASE[lang]}/">${brand}</a> / <a href="${TOOL_PATH.hub[lang]}">${u.crumb}</a></p><h1>${t.h1}</h1><p class="lead">${t.d}</p></div></section>
<section class="wrap sec"><div class="tool">${formOf(k, lang, u)}</div><p class="nt"><small>${u.src}: ${SRC[k]}</small></p></section>
<section class="wrap sec faq"><h2>${u.faqH}</h2>${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>
<section class="wrap sec"><h2>${u.other}</h2>${cards(k)}</section>
<section class="wrap sec"><div class="rcta"><div><h2>${u.cta}</h2></div><p class="acts"><a class="btn" href="https://wa.me/${PHONE.wa}">${u.ctaB}</a></p></div></section>
${JS(lang, u, rates)}` });
    }
  }
}
