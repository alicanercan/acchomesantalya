// ACC VILLAS blog (13.12.2026): Döşemealtı villa siteleri rehberi — Search Console'da "döşemealtı villa siteleri", site adları
// (Pine Village, Panorama, Tahal, Çağın, Decus, Antasya, Gloria City, Prime Life, Kaya Green…) aramalarında görünüyoruz; tek sayfada toplu rehber.
// Site listesi content7.mjs SITES verisinden otomatik gelir. Fiyat/getiri vaadi yok, "en iyi" iddiası yok.
import { SITES } from './content7.mjs';
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const D = SITES.filter((s) => s.reg === 'dosemealti');
const P = { tr: '/antalya-villa-siteleri/', en: '/en/antalya-villa-complexes/', ru: '/ru/kottedzhnye-poselki-antalii/' };
const byMah = (lang) => {
  const g = {}; for (const s of D) { const m = s.mah || ({ tr: 'Diğer', en: 'Other', ru: 'Другие' }[lang]); (g[m] = g[m] || []).push(s); }
  return Object.entries(g).sort((a, b) => b[1].length - a[1].length).map(([m, l]) => `<h3>${m} (${l.length})</h3>${ul(l.map((s) => `<a href="${s.own ? { tr: '/antalle-concept-houses/', en: '/en/antalle-concept-houses/', ru: '/ru/antalle-concept-houses/' }[lang] : P[lang] + s.s + '/'}">${s.n}</a>`))}`).join('');
};
const N = D.length;

export const DOSEMEALTI_SITES_POST = {
  cat: 'bolge', date: '2026-12-13', img: 'havadan-dag-manzarasi',
  slug: 'dosemealti-villa-siteleri-rehberi', slugEn: 'dosemealti-villa-complexes-guide', slugRu: 'kottedzhnye-poselki-dyoshemealty',
  tr: {
    t: `Döşemealtı villa siteleri: ${N} sitenin rehberi ve doğru siteyi seçmek`,
    d: `Döşemealtı’ndaki ${N} villa sitesi tek sayfada: Altınkale, Düzlerçamı, Çıplaklı ve Tomalar’daki siteler, site seçerken bakılacaklar, aidat, güvenlik, tapu ve satılık villalar.`,
    b: [
      ['Döşemealtı neden villa siteleriyle anılıyor?', '<p>Döşemealtı, Antalya’nın kuzeyinde, şehir merkezine ve Konyaaltı’na araçla ulaşılabilen, havası daha serin ve yeşil bir ilçe. Geniş parseller ve villa imarı, son yıllarda Altınkale başta olmak üzere çok sayıda villa sitesinin yapılmasını sağladı. Bugün Antalya’da “villa sitesi” denince akla gelen bölgelerin başında Döşemealtı geliyor.</p><p>ACC HOMES’un Döşemealtı ofisi Altınkale’de; bölgedeki sitelerin çoğunu yerinde tanıyor, sitelerdeki satış ve kiralamaları takip ediyoruz.</p>'],
      [`Mahalle mahalle Döşemealtı villa siteleri (${N})`, `<p>Aşağıdaki listede takip ettiğimiz siteler mahallelerine göre gruplandı. Her sitenin kendi sayfasında konumu, yapısı ve o sitedeki satılık villalar yer alıyor.</p>${byMah('tr')}`],
      ['Site seçerken nelere bakmalı?', ul(['<b>Müstakil tapu mu, kat mülkiyeti mi:</b> Sitedeki villaların tapu türü, ileride satış ve kredi süreçlerini etkiler.', '<b>Aidat ve kapsamı:</b> Güvenlik, ortak havuz, peyzaj ve çöp toplama aidata dahil mi; aidat kararları nasıl alınıyor?', '<b>Güvenlik:</b> 7/24 güvenlik, kamera ve giriş kontrolü var mı?', '<b>Ortak alanlar:</b> Ortak havuz, çocuk parkı, spor alanı, sosyal tesis.', '<b>Yapı kalitesi ve iskân:</b> Sitenin iskânı alınmış mı; yalıtım, ısıtma ve havuz ruhsatı.', '<b>Ulaşım:</b> Antalya–Burdur yoluna, okullara, hastaneye ve markete uzaklık.', '<b>Yönetim planı:</b> Kiralama, evcil hayvan ve tadilat kuralları.'])],
      ['Altınkale mi, Düzlerçamı mı?', '<p>Altınkale, Döşemealtı’nın en yoğun villa bölgesi; sitelerin çoğu burada ve okul, market, hastane gibi günlük ihtiyaçlara yakın. Düzlerçamı ise çam ormanlarına yakın, daha sakin ve doğa içinde bir yaşam sunuyor; buradaki projeler daha geniş parselli olabiliyor. Çıplaklı ve Tomalar, merkeze yakın daha küçük ölçekli seçenekler sunuyor.</p>'],
      ['Satılık ve kiralık villalar', '<p>Döşemealtı’ndaki güncel ilanlar: <a href="/dosemealti-satilik-villa/">Döşemealtı satılık villalar</a> · <a href="/dosemealti-kiralik-villa/">Döşemealtı kiralık villalar</a>. Bölge rehberi: <a href="/bolgeler/dosemealti/">Döşemealtı</a>. Belirli bir sitede villa arıyorsanız site sayfasından yazın; ilana çıkmadan gelen villaları ilk size iletelim.</p>'],
      ['Sık sorulan sorular', '<h3>Döşemealtı’nda kaç villa sitesi var?</h3><p>Bölgede çok sayıda irili ufaklı site var; bu rehberde takip ettiğimiz ' + N + ' siteye yer verdik ve listeyi güncelliyoruz.</p><h3>Döşemealtı’nda villa sitesinde aidat ne kadar?</h3><p>Aidat; güvenlik, ortak havuz ve peyzaj kapsamına göre siteden siteye değişir. İlgilendiğiniz sitenin güncel aidatını ve yönetim planını yazılı olarak iletiyoruz.</p><h3>Yabancılar Döşemealtı’nda villa alabilir mi?</h3><p>Genel olarak evet; her parselin yabancıya satış durumunu tapu kayıtlarından önceden kontrol ediyoruz.</p>'],
    ],
    end: 'Hangi sitede yaşamak istediğinizi yazın; o sitedeki satılık ve yakında satışa çıkacak villaları birlikte değerlendirelim.',
  },
  en: {
    t: `Villa complexes in Döşemealtı, Antalya: a guide to ${N} complexes`,
    d: `${N} villa complexes in Döşemealtı on one page: Altınkale, Düzlerçamı, Çıplaklı and Tomalar, what to check when choosing, service charges, security, title deeds and villas for sale.`,
    b: [
      ['Why Döşemealtı is known for villa complexes', '<p>Döşemealtı, north of Antalya and within driving distance of the centre and Konyaaltı, is greener and a little cooler. Large plots and villa zoning have produced many villa complexes in recent years, especially in Altınkale. Our Döşemealtı office is in Altınkale and we know most complexes first-hand.</p>'],
      [`Complexes by neighbourhood (${N})`, `<p>Each complex page shows the location, the type of homes and villas for sale there.</p>${byMah('en')}`],
      ['What to check when choosing a complex', ul(['Title type: individual title or condominium', 'Service charge and what it covers', 'Security and access control', 'Shared facilities: pool, playground, sports', 'Occupancy permit, insulation, heating and pool permits', 'Distance to the Antalya–Burdur road, schools, hospitals and shops', 'Management rules on letting, pets and renovation'])],
      ['Villas for sale and rent', '<p>Current listings: <a href="/en/villas-for-sale-dosemealti/">villas for sale in Döşemealtı</a> · <a href="/en/villas-for-rent-dosemealti/">villas for rent in Döşemealtı</a>. Looking for a specific complex? Write to us from its page and we will send off-market villas first.</p>'],
    ],
    end: 'Tell us which complex you would like to live in and we will find the right villa there.',
  },
  ru: {
    t: `Коттеджные посёлки Дёшемеалты: гид по ${N} комплексам`,
    d: `${N} коттеджных посёлков Дёшемеалты на одной странице: Алтынкале, Дюзлерчамы, Чыплаклы и Томалар; как выбрать комплекс, взносы, охрана, тапу и виллы на продажу.`,
    b: [
      ['Почему Дёшемеалты известен коттеджными посёлками', '<p>Дёшемеалты — зелёный район к северу от Анталии, на машине недалеко от центра и Коньяалты. Большие участки и зонирование под виллы привели к появлению множества посёлков, особенно в Алтынкале. Наш офис в Дёшемеалты находится в Алтынкале.</p>'],
      [`Посёлки по районам (${N})`, `<p>На странице каждого посёлка — расположение, тип домов и виллы на продажу.</p>${byMah('ru')}`],
      ['Что проверить при выборе', ul(['Тип тапу: отдельное или кат мюлькийети', 'Размер и состав взноса', 'Охрана и контроль въезда', 'Общая инфраструктура: бассейн, площадки', 'Искан, утепление, отопление, разрешение на бассейн', 'Дорога Анталия–Бурдур, школы, больницы, магазины', 'Правила аренды, животных и ремонта'])],
      ['Виллы на продажу и в аренду', '<p>Актуальные объявления: <a href="/ru/prodazha-vill-dosemealti/">виллы на продажу в Дёшемеалты</a> · <a href="/ru/arenda-vill-dosemealti/">аренда вилл в Дёшемеалты</a>.</p>'],
    ],
    end: 'Напишите, в каком посёлке хотите жить, — найдём подходящую виллу.',
  },
};
