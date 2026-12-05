// acchomesantalya.com — /ilanlar/konut/satilik/villa/ (TR) ve EN karşılığı için ek içerik (05.12.2026, SEO ajanı)
// ACC VILLAS'taki hedef sayfadan farklı açı: kurumsal süreç (ofis, iş ortakları, tapu ve kredi), ilçe tablosu ACC HOMES portföyünden.
// Piyasa rakamları villas/hub.mjs'teki Emlakjet verisiyle aynı kaynaktan; ilan (talep) fiyatıdır.
import { MARKET } from './villas/hub.mjs';

const AV = 'https://accvillas.com';
// İlçe → ACC VILLAS bölge sayfası
const ILCE = [
  ['Konyaaltı', 'konyaalti'], ['Döşemealtı', 'dosemealti'], ['Muratpaşa', 'muratpasa'], ['Aksu', 'altintas-aksu'], ['Kepez', 'kepez-duaci'],
  ['Serik', 'serik-belek'], ['Kemer', 'kemer'], ['Kaş', 'kas-kalkan'], ['Manavgat', 'manavgat-side'], ['Alanya', 'alanya'],
];
const fmt = (x, en) => (en ? String(x) : String(x).replace('.', ','));

const TX = {
  tr: {
    h: 'Antalya’da villa almak: ACC HOMES ile süreç',
    p: [
      'Bu sayfadaki villalar ACC HOMES iş ortaklarının yetkili olduğu portföylerden geliyor; her biri ilan numarasıyla panelimizde kayıtlı. Fotoğraf ve ilan masrafı satıcıya değil ACC HOMES’a ait. Liste her yayında panelden güncelleniyor.',
      'Villa alımında karar çoğu zaman fiyattan önce belgelerde verilir: tapu türü (kat mülkiyeti mi, arsa üzerinde müstakil mi), iskân, havuzun onaylı projede olup olmadığı ve imar durumu. Teklif aşamasına geçmeden bu kontrolleri sizinle birlikte yapıyor, benzer villaların ilan ve satış fiyatlarını yan yana koyuyoruz.',
    ],
    tH: 'İlçelere göre villa ilanları', cols: ['İlçe', 'ACC HOMES portföyü', 'İlçedeki tüm ilanlar (Emlakjet)', 'Bölge rehberi'],
    our: (n) => `${n} villa`, none: '–', mkt: (m) => `${m.c} ilan · ${m.min ? `${fmt(m.min)}–` : ''}${fmt(m.max)} mn TL <small>(${m.d})</small>`, g: 'ACC VILLAS’ta oku →',
    src: 'Portal rakamları ilan (talep) fiyatıdır, gerçekleşen satış değildir. Muratpaşa satırı Lara’yı da kapsar.',
    sH: 'Adım adım villa alımı',
    steps: [['Bütçe ve yaşam planı', 'Villada sürekli mi oturacaksınız, yazın mı kullanacaksınız, kiraya mı vereceksiniz? Bölge ve villa tipi buna göre değişiyor.'], ['Seçim ve gösterim', 'Portföyümüzden ve iş ortaklarımızın yayında olmayan villalarından kısa liste; yerinde ya da canlı görüntülü gösterim.'], ['Belge kontrolü', 'Tapu kaydı, iskân, imar durumu, havuz ve ek yapıların ruhsatı, borç ve haciz sorgusu.'], ['Fiyat ve pazarlık', 'Emsal analiziyle teklif; anlaşma yazılı ön sözleşmeyle kayda geçer.'], ['Tapu ve teslim', 'Tapu randevusu, harç ve DASK; yabancı alıcılarda yeminli tercüman. Teslimde sayaç ve demirbaş tutanağı.']],
    fH: 'Villa alımında sık sorulan sorular',
    faq: [
      ['Villanın tapusunda nelere bakmalıyım?', 'Önce tapu türüne: kat mülkiyeti, kat irtifakı ya da arsa üzerinde hisseli mülkiyet. Sonra iskânın (yapı kullanma izni) alınıp alınmadığına, takyidat bölümünde ipotek, haciz veya şerh olup olmadığına bakın. Havuz ve ek yapıların onaylı projede yer alması da ayrıca kontrol edilmeli.'],
      ['Villa alırken toplam masraf ne kadar?', 'Tapu harcı beyan edilen değerin yüzde 4’ü ve genellikle alıcı ile satıcı yarı yarıya öder. 2026’da döner sermaye ücreti 6.681 TL. Zorunlu DASK poliçesi, kredi kullanılacaksa banka ekspertizi, yabancı alıcıda yeminli tercüman eklenir. Rakamlarınızı hesaplama araçları sayfamızda görebilirsiniz.'],
      ['Villa için konut kredisi çıkar mı?', 'İskânı olan villada çıkabilir; kredi tutarını bankanın ekspertiz değeri belirler. Kredi kullanacaksanız teklif vermeden önce belgeleri ve bankanın ön onayını birlikte netleştiriyoruz.'],
      ['Villayı tatil kiralamasına açabilir miyim?', 'Günlük ve haftalık kiralama için Kültür ve Turizm Bakanlığı’ndan izin belgesi gerekiyor (7464 sayılı Kanun). Site içindeki kat mülkiyetli villalarda diğer maliklerin oybirliği de şart. Bu amaçla alınacak villada izin durumunu alım öncesinde kontrol ediyoruz.'],
      ['Yurt dışındayım, villayı uzaktan alabilir miyim?', 'Evet. Canlı görüntülü gösterim, belge kontrolü ve vekâletnameyle tapu işlemi yapılabiliyor. Ekibimizde 12 dilde hizmet veren iş ortakları var; sözleşme ve tapu sürecinde yeminli tercüman bulunuyor.'],
      ['Villamı satmak istiyorum, nasıl çalışıyorsunuz?', 'Önce emsal verilere dayalı ücretsiz değerleme yapıyoruz. Profesyonel fotoğraf, video ve drone çekimi ile ilan masrafları ACC HOMES’a ait. Villanız ACC HOMES ve ACC VILLAS sitelerinde, yerli ve yabancı alıcılara birlikte duyuruluyor.'],
    ],
    av: ['Yalnızca villa ile çalışan sitemiz', 'Bölge rehberleri, villa projeleri ve havuzlu villa seçkisi için ACC VILLAS’a bakın.', 'accvillas.com →'],
    upd: 'Son güncelleme',
  },
  en: {
    h: 'Buying a villa in Antalya with ACC HOMES',
    p: [
      'The villas on this page come from portfolios our partner agents are authorised to sell; each one is registered with a listing number in our system, and photography and listing costs are covered by ACC HOMES, not the seller. The list updates on every publish.',
      'With villas the decision is often made in the paperwork before the price: the title type, the occupancy permit (iskân), whether the pool is in the approved plans, and zoning. We run these checks with you before any offer and put comparable listings and sale prices side by side.',
    ],
    tH: 'Villa listings by district', cols: ['District', 'ACC HOMES portfolio', 'All listings in the district (Emlakjet)', 'Area guide'],
    our: (n) => `${n} villa${n > 1 ? 's' : ''}`, none: '–', mkt: (m) => `${m.c} listings · ${m.min ? `${fmt(m.min, 1)}–` : ''}${fmt(m.max, 1)}m TL <small>(${m.d})</small>`, g: 'Read on ACC VILLAS →',
    src: 'Portal figures are asking prices, not completed sales. The Muratpaşa row includes Lara.',
    sH: 'Buying a villa step by step',
    steps: [['Budget and plan', 'Will you live there, use it in summer or let it? The area and villa type follow from that.'], ['Shortlist and viewings', 'From our portfolio and our partners’ off-market villas; in person or by live video.'], ['Document checks', 'Title record, occupancy permit, zoning, pool and annex permits, debt and lien checks.'], ['Price and negotiation', 'An offer based on comparables, recorded in a written preliminary agreement.'], ['Title deed and handover', 'Title appointment, fees and DASK insurance; a sworn translator for foreign buyers.']],
    fH: 'Common questions about buying a villa',
    faq: [
      ['What should I check on the title deed?', 'First the title type: condominium, construction servitude or shared ownership of a plot. Then whether there is an occupancy permit, and whether the encumbrances section shows a mortgage, lien or annotation. Check that the pool and annexes are in the approved plans.'],
      ['What are the total purchase costs?', 'The title deed fee is 4% of the declared value, usually split equally between buyer and seller. The 2026 revolving fund fee is 6,681 TL. Add compulsory DASK earthquake insurance, a bank valuation if you use a mortgage, and a sworn translator for foreign buyers.'],
      ['Can I let the villa as a holiday home?', 'Daily and weekly letting needs a permit from the Ministry of Culture and Tourism (Law 7464); in condominium complexes the other owners must also agree unanimously. We check this before you buy.'],
      ['I live abroad. Can I buy remotely?', 'Yes. Live video viewings, document checks and a power of attorney for the title deed. Our partners serve clients in 12 languages, with a sworn translator at contract and title stages.'],
    ],
    av: ['Our villa-only website', 'Area guides, villa developments and villas with private pools on ACC VILLAS.', 'accvillas.com →'],
    upd: 'Last updated',
  },
};

// ctx: { LISTINGS, lang, tools }
export function villaHub(lang, { LISTINGS, tools }) {
  const L = TX[lang] || TX.en; const en = lang !== 'tr';
  const vs = LISTINGS.filter((l) => l.emlakTipi === 'konut' && l.kategori === 'satilik' && l.altTip === 'Villa' && l.durum !== 'Satıldı');
  const gp = (k) => `${AV}${en ? '/en/areas/' : '/bolgeler/'}${k}/`;
  const rows = ILCE.map(([ilce, k]) => {
    const n = vs.filter((l) => l.ilce === ilce).length; const m = MARKET[k];
    return `<tr><td><b>${ilce}</b></td><td>${n ? L.our(n) : L.none}</td><td>${m && !m.ref ? `<a href="${m.u}" target="_blank" rel="noopener nofollow">${L.mkt(m)}</a>` : '–'}</td><td><a href="${gp(k)}" target="_blank" rel="noopener">${L.g}</a></td></tr>`;
  }).join('');
  const faq = L.faq.map(([q, a]) => [q, a.replace(/hesaplama araçları sayfamızda/, (s) => `<a href="${tools}">${s}</a>`)]);
  const today = new Date().toISOString().slice(0, 10);
  const html = `<section class="vhub"><h2>${L.h}</h2>${L.p.map((x) => `<p>${x}</p>`).join('')}<p class="upd"><small>${L.upd}: ${today}</small></p>
<h3>${L.tH}</h3><div class="tblw"><table><thead><tr>${L.cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div><p><small>${L.src}</small></p>
<h3>${L.sH}</h3><ol class="vsteps">${L.steps.map(([a, b]) => `<li><b>${a}:</b> ${b}</li>`).join('')}</ol>
<div class="vav"><div><b>${L.av[0]}</b><p>${L.av[1]}</p></div><a class="btn" href="${AV}${en ? '/en/villas-for-sale/' : '/satilik-villalar/'}" target="_blank" rel="noopener">${L.av[2]}</a></div>
<h3>${L.fH}</h3><div class="faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`;
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: L.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return { html, ld };
}
