// Blog 22 (03.12.2026): Aralık 2026 kira artış oranı %31,13 — Antalya ev sahibi ve kiracı rehberi (TR/EN/RU).
// Kaynak: TÜİK Kasım 2026 TÜFE (03.12.2026), haber teyitleri aşağıda. Getiri/fiyat vaadi yok.
import { gvWrap } from './golden-visa.mjs';
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const SRC = `<ol class="nsources">
${L('https://data.tuik.gov.tr/Kategori/GetKategori?p=enflasyon-ve-fiyat-106&dil=1', 'TÜİK, Tüketici Fiyat Endeksi Kasım 2026 (03.12.2026)')}
${L('https://www.cumhuriyet.com.tr/ekonomi/aralik-ayi-kira-artis-orani-belli-oldu-tuik-kasim-ayi-enflasyon-verilerini-acikladi-2561331', 'Cumhuriyet, Aralık ayı kira artış oranı (03.12.2026)')}
${L('https://www.ulusal.com.tr/gundem/aralik-2026-kira-artis-orani-belli-oldu-tuik-kasim-enflasyonunu-acikladi-15105884', 'Ulusal, Aralık 2026 kira artış oranı (03.12.2026)')}
${L('https://ekonomi.haber7.com/ekonomi/haber/3681853-tuik-enflasyon-rakamlarini-acikladi-kiralara-yapilabilecek-azami-zam-orani-netlesti', 'Haber7, kiralara azami zam oranı (03.12.2026)')}
</ol>`;
const TBL = {
  tr: `<table class="tbl"><thead><tr><th>Mevcut kira</th><th>Azami artış (%31,13)</th><th>Yeni kira (en fazla)</th></tr></thead><tbody>
<tr><td>15.000 TL</td><td>4.669,50 TL</td><td>19.669,50 TL</td></tr><tr><td>20.000 TL</td><td>6.226 TL</td><td>26.226 TL</td></tr><tr><td>25.000 TL</td><td>7.782,50 TL</td><td>32.782,50 TL</td></tr><tr><td>30.000 TL</td><td>9.339 TL</td><td>39.339 TL</td></tr><tr><td>40.000 TL</td><td>12.452 TL</td><td>52.452 TL</td></tr></tbody></table>`,
  en: `<table class="tbl"><thead><tr><th>Current rent</th><th>Maximum increase (31.13%)</th><th>New rent (maximum)</th></tr></thead><tbody>
<tr><td>TRY 15,000</td><td>TRY 4,669.50</td><td>TRY 19,669.50</td></tr><tr><td>TRY 20,000</td><td>TRY 6,226</td><td>TRY 26,226</td></tr><tr><td>TRY 25,000</td><td>TRY 7,782.50</td><td>TRY 32,782.50</td></tr><tr><td>TRY 30,000</td><td>TRY 9,339</td><td>TRY 39,339</td></tr><tr><td>TRY 40,000</td><td>TRY 12,452</td><td>TRY 52,452</td></tr></tbody></table>`,
  ru: `<table class="tbl"><thead><tr><th>Текущая аренда</th><th>Макс. повышение (31,13%)</th><th>Новая аренда (максимум)</th></tr></thead><tbody>
<tr><td>15 000 TL</td><td>4 669,50 TL</td><td>19 669,50 TL</td></tr><tr><td>20 000 TL</td><td>6 226 TL</td><td>26 226 TL</td></tr><tr><td>25 000 TL</td><td>7 782,50 TL</td><td>32 782,50 TL</td></tr><tr><td>30 000 TL</td><td>9 339 TL</td><td>39 339 TL</td></tr><tr><td>40 000 TL</td><td>12 452 TL</td><td>52 452 TL</td></tr></tbody></table>`,
};

export const POSTS21 = [
  {
    slug: 'aralik-2026-kira-artis-orani-antalya', cat: 'kiralama', date: '2026-12-03', icon: '🏠',
    tr: {
      title: 'Aralık 2026 Kira Artış Oranı %31,13: Antalya’da Ev Sahibi ve Kiracı Ne Yapmalı',
      seo: 'Aralık 2026 Kira Artış Oranı Belli Oldu: %31,13 ve Hesaplama',
      desc: 'TÜİK Kasım verisiyle Aralık 2026 kira artış oranı %31,13 oldu. Antalya’da kira zammı hesaplama, örnek tablo, sözleşme yenileme ve ev sahibi-kiracı için pratik notlar.',
      html: `
<p>TÜİK 3 Aralık 2026’da Kasım ayı enflasyonunu açıkladı: TÜFE aylık %1,11, yıllık %30,08 arttı. Kira artışında esas alınan <b>12 aylık ortalama TÜFE değişimi %31,13</b> oldu. Böylece Aralık 2026’da yenilenen konut ve çatılı iş yeri kira sözleşmelerinde uygulanabilecek en yüksek artış %31,13. Kasım’da bu oran %31,23’tü.</p>
<h2>Kısaca</h2>
<ul class="ticks"><li><b>Aralık 2026 kira artış üst sınırı:</b> %31,13 (Kasım: %31,23)</li><li><b>Dayanak:</b> Türk Borçlar Kanunu md. 344, TÜFE’nin 12 aylık ortalaması</li><li><b>Kimler için:</b> Sözleşmesi Aralık 2026’da yenilenen konut ve çatılı iş yeri kiraları</li><li><b>Bir sonraki oran:</b> Ocak 2027 oranı, TÜİK’in Aralık enflasyonunu açıklamasıyla belli olacak</li></ul>
<h2>Antalya’da kira zammı nasıl hesaplanır?</h2>
<p>Mevcut aylık kira %31,13 ile çarpılır, bulunan tutar kiraya eklenir. Örneğin Lara veya Konyaaltı’nda aylık 30.000 TL kira ödeyen bir kiracı için Aralık yenilemesinde kira en fazla 39.339 TL olabilir. Kendi tutarınızı ${B('kira-artis-orani', 'kira artış oranı hesaplama aracımızla')} saniyeler içinde hesaplayabilirsiniz.</p>
${TBL.tr}
<h2>Bu oran bir zorunluluk değil, üst sınır</h2>
<p>%31,13 kanunun izin verdiği en yüksek artıştır. Ev sahibi ve kiracı daha düşük bir artışta anlaşabilir. Sözleşmede daha düşük bir oran yazıyorsa o oran uygulanır. Beş yılı dolduran kira ilişkilerinde ise kira bedeli emsal kiralara göre yeniden belirlenebilir; bu durumda anlaşma ya da kira tespit davası gündeme gelir.</p>
<h2>Antalya’da ev sahipleri için üç not</h2>
<ul class="ticks"><li><b>Piyasayı kontrol edin:</b> Antalya’da bazı bölgelerde ilandaki kiralar ile gerçekleşen kiralar arasında fark olabiliyor. Artış yapmadan önce mahallenizdeki benzer dairelerin kiralarına bakın.</li><li><b>İyi kiracıyı korumak:</b> Düzenli ödeyen bir kiracıyla makul bir artışta anlaşmak, boş kalan ay ve yeni kiracı arama maliyetinden çoğu zaman daha avantajlıdır.</li><li><b>Yazılı bildirim:</b> Yeni kira tutarını ve geçerlilik tarihini yazılı olarak bildirmek ileride doğabilecek anlaşmazlıkları azaltır.</li></ul>
<h2>Kiracılar için</h2>
<p>Ev sahibiniz %31,13’ün üzerinde bir artış talep ediyorsa, beş yılı doldurmamış bir sözleşmede bunu kabul etmek zorunda değilsiniz. Yeni bir ev arıyorsanız Antalya’daki ${`<a href="{{URL:list}}">kiralık ilanlarımıza</a>`} bakabilir ya da ${WA('WhatsApp’tan')} kriterlerinizi iletebilirsiniz.</p>
<h2>ACC HOMES kiralama hizmeti</h2>
<p>Evinizi kiraya vermek istiyorsanız kiracı bulma, sözleşme ve teslim sürecini yürütüyoruz; ev sahibinden kiralama komisyonu almıyoruz. Kira dönüş tarihlerinde ev sahiplerimize güncel yasal oranla hatırlatma yapıyoruz. Ayrıntılar: ${`<a href="{{URL:letAntalya}}">Antalya’da evimi kiraya vermek</a>`}.</p>
<p class="note">Bu yazı genel bilgilendirme amaçlıdır, hukuki görüş değildir. Somut uyuşmazlıklarda bir avukata danışın.</p>
<h2>Kaynaklar</h2>${SRC}`,
      faq: [['Aralık 2026 kira artış oranı ne kadar?', 'TÜİK’in 3 Aralık 2026’da açıkladığı Kasım verisine göre 12 aylık ortalama TÜFE %31,13 oldu. Aralık’ta yenilenen konut ve iş yeri kiralarında yasal üst sınır %31,13.'], ['20.000 TL kira Aralık 2026’da ne kadar olur?', 'En fazla %31,13 artışla 26.226 TL olur. Taraflar daha düşük bir artışta anlaşabilir.'], ['Ocak 2027 kira artış oranı ne zaman belli olacak?', 'TÜİK’in Aralık 2026 enflasyonunu açıklamasıyla, Ocak 2027’nin ilk iş günlerinde belli olacak.'], ['Ev sahibi %31,13’ten fazla zam isteyebilir mi?', 'Beş yılı doldurmamış sözleşmelerde yasal üst sınır 12 aylık ortalama TÜFE’dir. Beş yılı dolan kira ilişkilerinde kira, emsallere göre anlaşma veya dava yoluyla yeniden belirlenebilir.']],
    },
    en: {
      title: 'Rent Increase Cap December 2026 Is 31.13%: What It Means in Antalya',
      seo: 'Turkey Rent Increase December 2026: 31.13% | Antalya',
      desc: 'Turkey’s legal rent increase cap for December 2026 is 31.13% (12-month average CPI). How to calculate it in Antalya, examples, and practical notes for landlords and tenants.',
      html: `
<p>TurkStat published November inflation on 3 December 2026: CPI rose 1.11% month on month and 30.08% year on year. The <b>12-month average CPI change, which sets the legal rent cap, is 31.13%</b>. Residential and commercial leases renewed in December 2026 can therefore be increased by at most 31.13%, down from 31.23% in November.</p>
<h2>In brief</h2>
<ul class="ticks"><li><b>December 2026 cap:</b> 31.13% (November: 31.23%)</li><li><b>Legal basis:</b> Turkish Code of Obligations art. 344, 12-month average CPI</li><li><b>Applies to:</b> residential and covered commercial leases renewed in December 2026</li><li><b>Next rate:</b> the January 2027 cap will follow TurkStat’s December inflation release</li></ul>
<h2>How to calculate your rent increase in Antalya</h2>
<p>Multiply the current monthly rent by 31.13% and add the result. A tenant paying TRY 30,000 a month in Lara or Konyaaltı can be asked for at most TRY 39,339 at a December renewal. Use our ${B('kira-artis-orani', 'rent increase calculator')} for your own figure.</p>
${TBL.en}
<h2>A cap, not an obligation</h2>
<p>31.13% is the maximum the law allows. Landlord and tenant can agree on less, and a lower rate in the contract prevails. After five years, the rent can be reset to market level by agreement or through a rent determination case.</p>
<h2>For landlords and tenants in Antalya</h2>
<ul class="ticks"><li>Check comparable rents in your neighbourhood before setting a new figure.</li><li>Keeping a reliable tenant at a reasonable increase often beats an empty month and a new search.</li><li>Notify the new rent and its start date in writing.</li></ul>
<p>Letting your home? We find the tenant and handle the contract and handover, and we do not charge landlords a letting commission. ${WA('Message us on WhatsApp')}.</p>
<p class="note">General information, not legal advice.</p>
<h2>Sources</h2>${SRC}`,
      faq: [['What is the rent increase cap in Turkey for December 2026?', 'Based on TurkStat’s November data released on 3 December 2026, the 12-month average CPI is 31.13%, which is the legal cap for leases renewed in December.'], ['How much is a TRY 20,000 rent after the December 2026 increase?', 'At most TRY 26,226. The parties can agree on a lower increase.'], ['When will the January 2027 rate be known?', 'When TurkStat publishes December 2026 inflation in the first working days of January 2027.']],
    },
    ru: {
      title: 'Повышение аренды в декабре 2026: 31,13% — что важно в Анталии',
      seo: 'Повышение аренды в Турции декабрь 2026: 31,13% | Анталия',
      desc: 'Предел повышения аренды в Турции на декабрь 2026 года — 31,13%. Как рассчитать в Анталии, примеры и советы владельцам и арендаторам.',
      html: `
<p>3 декабря 2026 года TÜİK опубликовал инфляцию за ноябрь: ИПЦ вырос на 1,11% за месяц и на 30,08% за год. <b>Среднее изменение ИПЦ за 12 месяцев, определяющее предел повышения аренды, составило 31,13%</b>. Договоры жилья и коммерческих помещений, продлеваемые в декабре 2026 года, можно повысить максимум на 31,13% (в ноябре — 31,23%).</p>
<h2>Как рассчитать</h2>
<p>Умножьте текущую аренду на 31,13% и прибавьте результат. Арендатор, платящий 30 000 TL в Ларе или Коньяалты, при продлении в декабре заплатит не более 39 339 TL. Свою сумму можно посчитать в нашем ${B('kira-artis-orani', 'калькуляторе')}.</p>
${TBL.ru}
<h2>Это предел, а не обязанность</h2>
<p>Стороны могут договориться о меньшем повышении; меньший процент в договоре имеет приоритет. После пяти лет аренда может быть пересмотрена по рыночным аналогам.</p>
<p>Сдаёте квартиру в Анталии? Мы находим арендатора и оформляем договор и передачу, комиссию с владельца за сдачу не берём. ${WA('Написать в WhatsApp')}.</p>
<p class="note">Материал носит информационный характер и не является юридической консультацией.</p>
<h2>Источники</h2>${SRC}`,
      faq: [['Какой предел повышения аренды в декабре 2026?', '31,13% — среднее изменение ИПЦ за 12 месяцев по данным TÜİK от 3 декабря 2026 года.'], ['Сколько будет аренда 20 000 TL?', 'Не более 26 226 TL; стороны могут договориться о меньшем.']],
    },
  },
];
for (const p of POSTS21) for (const l of ['tr', 'en', 'ru']) p[l].html = gvWrap(p[l].html);
