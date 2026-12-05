// Blog (05.12.2026, haftalık 2 yazı planı): 1) Yabancılar Antalya'da villa nasıl alır  2) Villa mı daire mi
// Kurallar: fiyat artışı/getiri vaadi yok, uydurma rakam yok; yasal bilgiler genel çerçevede, ayrıntı için avukat.
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const ol = (a) => `<ol>${a.map((x) => `<li>${x}</li>`).join('')}</ol>`;
const faq = (a) => a.map(([q, x]) => `<h3>${q}</h3><p>${x}</p>`).join('');

export const FOREIGN_BUY_POST = {
  cat: 'rehber', date: '2026-12-05', img: 'dubleks-cephe-havuz',
  slug: 'yabancilar-antalyada-villa-nasil-alir', slugEn: 'how-foreigners-buy-a-villa-in-antalya', slugRu: 'kak-inostrancu-kupit-villu-v-antalii',
  tr: {
    t: 'Yabancılar Antalya’da villa nasıl alır: adım adım 2026 rehberi',
    d: 'Yabancı uyruklu alıcılar için Antalya’da villa satın alma süreci: vergi numarası, değerleme raporu, tapu günü, vekâletle alım, ikamet ve vatandaşlık. Adım adım ve sade.',
    b: [
      ['Kısaca', '<p>Yabancılar Türkiye’de villa satın alabilir. Süreç, doğru belgelerle birkaç haftada tamamlanır; tapu günü alıcı Türkiye’de olabilir ya da vekâletle işlem yapılabilir. Aşağıda adımları ve dikkat edilecek noktaları sırayla anlatıyoruz.</p>'],
      ['1. Villayı seçmeden önce', ul(['<b>Bölge:</b> Askeri yasak ve güvenlik bölgelerinde yabancıya satış yapılamaz; ilçe bazında yabancı mülkiyeti için yasal sınırlar vardır. Bunu ön kontrolde biz sorguluyoruz.', '<b>Tapu türü:</b> Kat mülkiyeti, kat irtifakı ya da müstakil tapu; iskân (yapı kullanma izni) var mı?', '<b>Hedef:</b> Oturma izni ya da vatandaşlık düşünüyorsanız yatırım eşiğini baştan hesaba katın.'])],
      ['2. Gerekli belgeler', ul(['Pasaport ve noter onaylı Türkçe tercümesi', 'Türk vergi numarası (vergi dairesinden aynı gün alınır)', 'Vesikalık fotoğraf', 'SPK lisanslı değerleme raporu (yabancı alıcılarda zorunlu)', 'Zorunlu deprem sigortası (DASK)'])],
      ['3. Adım adım süreç', ol(['Ön görüşme: bütçe, bölge, beklenti', 'Gösterim: yerinde ya da video ile', 'Hukuki ön kontrol: tapu kaydı, borç/haciz/ipotek, imar ve iskân', 'Fiyat ve şartlarda anlaşma; yazılı ön sözleşme ve kapora', 'Değerleme raporu ve tapu randevusu', 'Tapu günü: Türkçe bilmeyen alıcı için yeminli tercüman bulunur', 'Ödeme banka üzerinden, tapu devri aynı gün', 'Abonelikler (su, elektrik, doğalgaz) ve teslim'])],
      ['Vekâletle uzaktan alım', '<p>Türkiye’ye gelemiyorsanız, kendi ülkenizdeki Türk konsolosluğunda ya da Türkiye’de notere vereceğiniz vekâletle işlemler yürütülebilir. Vekâletin kapsamını avukatınızla birlikte yazmanızı öneriyoruz.</p>'],
      ['Masraflar', '<p>Tapu harcı satış bedelinin toplam %4’üdür (yasal olarak alıcı %2, satıcı %2). Bunun dışında döner sermaye, değerleme raporu, tercüman ve noter masrafları çıkar. Tutarları <a href="/araclar/tapu-harci-ve-alim-maliyeti/">tapu harcı ve alım maliyeti hesaplama aracımızla</a> görebilirsiniz.</p>'],
      ['Oturma izni ve vatandaşlık', '<p>Belirli tutarların üzerindeki gayrimenkul alımları oturma izni ya da Türk vatandaşlığı başvurusunun önünü açar. Güncel eşikleri <a href="/araclar/vatandaslik-ve-oturum-esigi/">vatandaşlık ve oturum eşiği aracımızda</a> kontrol edebilir, süreci anlaşmalı avukatlarımızla planlayabilirsiniz.</p>'],
      ['Sıkça sorulan sorular', faq([['Yabancılar Antalya’da villa alabilir mi?', 'Evet. Askeri ve güvenlik bölgeleri ile yasal sınırlar dışında yabancılar konut ve villa satın alabilir.'], ['Tapu günü Türkiye’de olmam gerekir mi?', 'Hayır. Vekâletle işlem yapılabilir.'], ['Değerleme raporu neden gerekli?', 'Yabancı alıcılara satışta SPK lisanslı değerleme raporu zorunludur; mülkün değerini bağımsız olarak belgeler.']])],
    ],
    end: 'Antalya’da villa almak istiyorsanız Türkçe, İngilizce veya Rusça yazın; ön kontrolden tapuya kadar yanınızdayız.',
  },
  en: {
    t: 'How foreigners buy a villa in Antalya: a step-by-step 2026 guide',
    d: 'Buying a villa in Antalya as a foreigner: tax number, valuation report, title deed day, buying by power of attorney, residence and citizenship. Step by step.',
    b: [
      ['In short', '<p>Foreigners can buy villas in Türkiye. With the right documents the process takes a few weeks; you can attend the title deed day or buy through a power of attorney. Here are the steps and what to watch for.</p>'],
      ['1. Before choosing the villa', ul(['<b>Location:</b> sales to foreigners are not allowed in military and security zones, and there are legal limits on foreign ownership by district. We check this in our pre-checks.', '<b>Title type:</b> full ownership, construction servitude or detached title; is there an occupancy permit (iskân)?', '<b>Goal:</b> if you plan a residence permit or citizenship, factor in the investment threshold from the start.'])],
      ['2. Documents you need', ul(['Passport and a notarised Turkish translation', 'Turkish tax number (issued the same day)', 'Passport photos', 'A licensed valuation report (mandatory for foreign buyers)', 'Compulsory earthquake insurance (DASK)'])],
      ['3. Step by step', ol(['First call: budget, area, wishes', 'Viewings in person or by video', 'Legal pre-checks: title, debts and liens, zoning and occupancy permit', 'Agreement on price and terms; written preliminary contract and deposit', 'Valuation report and title deed appointment', 'Title deed day: a sworn translator attends if you do not speak Turkish', 'Payment through the bank; title transfers the same day', 'Utility subscriptions and handover'])],
      ['Buying remotely by power of attorney', '<p>If you cannot travel, a power of attorney given at a Turkish consulate abroad or a notary in Türkiye lets the process run without you. We recommend drafting its scope with your lawyer.</p>'],
      ['Costs', '<p>The title deed fee is 4% of the sale price in total (legally 2% buyer, 2% seller), plus the revolving fund fee, valuation report, translator and notary costs. See them in our <a href="/en/tools/title-deed-fee-and-buying-costs/">title deed fee calculator</a>.</p>'],
      ['Residence and citizenship', '<p>Property purchases above certain amounts open the way to a residence permit or a Turkish citizenship application. Check current thresholds in our <a href="/en/tools/citizenship-residence-threshold/">threshold calculator</a> and plan the process with our partner lawyers.</p>'],
      ['Frequently asked questions', faq([['Can foreigners buy a villa in Antalya?', 'Yes, outside military and security zones and within legal limits.'], ['Do I need to be in Türkiye for the title deed?', 'No. A power of attorney can be used.'], ['Why is a valuation report needed?', 'A licensed valuation report is mandatory in sales to foreign buyers; it documents the property’s value independently.']])],
    ],
    end: 'Thinking of buying a villa in Antalya? Write to us in English, Turkish or Russian; we support you from pre-checks to the title deed.',
  },
  ru: {
    t: 'Как иностранцу купить виллу в Анталии: пошаговый гид 2026',
    d: 'Покупка виллы в Анталии иностранцем: налоговый номер, оценка, оформление тапу, покупка по доверенности, ВНЖ и гражданство.',
    b: [
      ['Коротко', '<p>Иностранцы могут покупать виллы в Турции. С правильными документами процесс занимает несколько недель; можно присутствовать при оформлении тапу или купить по доверенности.</p>'],
      ['Документы', ul(['Паспорт и нотариальный перевод на турецкий', 'Турецкий налоговый номер', 'Фото', 'Лицензированный отчёт об оценке (обязателен для иностранцев)', 'Обязательная страховка DASK'])],
      ['Пошагово', ol(['Обсуждение бюджета и района', 'Показы лично или по видео', 'Юридическая проверка: тапу, долги, аресты, iskân', 'Договорённость о цене и предварительный договор', 'Оценка и запись в тапу', 'День тапу с присяжным переводчиком', 'Оплата через банк и передача'])],
      ['Расходы', '<p>Пошлина за тапу — 4% от цены (по закону 2% покупатель, 2% продавец), плюс сбор управления, оценка, переводчик и нотариус. Посчитайте в нашем <a href="/ru/kalkulyatory/poshlina-tapu-i-rashody/">калькуляторе</a>.</p>'],
      ['Частые вопросы', faq([['Может ли иностранец купить виллу в Анталии?', 'Да, за пределами военных зон и в рамках законных ограничений.'], ['Обязательно ли присутствовать лично?', 'Нет, можно по доверенности.']])],
    ],
    end: 'Хотите купить виллу в Анталии? Напишите нам на русском, английском или турецком.',
  },
};

export const VILLA_VS_APT_POST = {
  cat: 'rehber', date: '2026-12-05', img: 'tas-setli-bahce',
  slug: 'antalyada-villa-mi-daire-mi', slugEn: 'villa-or-apartment-in-antalya', slugRu: 'villa-ili-kvartira-v-antalii',
  tr: {
    t: 'Antalya’da villa mı, daire mi? Karar vermeden önce 8 soru',
    d: 'Antalya’da villa mı daire mi almalı? Mahremiyet, bakım, aidat, kira talebi ve yeniden satış açısından iki seçeneği tarafsız karşılaştırıyoruz.',
    b: [
      ['Doğru cevap yaşam tarzınızda', '<p>Villa da daire de doğru seçim olabilir; belirleyici olan bütçe değil, nasıl yaşamak istediğiniz. Aşağıdaki sorular kararınızı netleştirir.</p>'],
      ['Karşılaştırma tablosu', '<table class="tbl"><thead><tr><th>Konu</th><th>Villa</th><th>Daire</th></tr></thead><tbody><tr><td>Mahremiyet</td><td>Yüksek; müstakil bahçe ve havuz</td><td>Ortak alanlar, komşuluk</td></tr><tr><td>Arsa payı</td><td>Büyük; yapının dışında da değer taşır</td><td>Küçük, binayla paylaşılır</td></tr><tr><td>Bakım</td><td>Havuz, bahçe, çatı ve cephe sizde</td><td>Çoğu ortak giderle yönetilir</td></tr><tr><td>Aidat</td><td>Müstakilde yok ya da düşük; sitede var</td><td>Genellikle var</td></tr><tr><td>Güvenlik</td><td>Site içi villada güvenlik var; müstakilde sizin elinizde</td><td>Çoğu sitede güvenlik var</td></tr><tr><td>Şehir merkezine mesafe</td><td>Genellikle daha uzak</td><td>Merkeze daha yakın seçenekler</td></tr><tr><td>Kiraya verme</td><td>Aile ve uzun dönem kiracı</td><td>Daha geniş kiracı kitlesi</td></tr><tr><td>Yeniden satış</td><td>Daha dar ama nitelikli alıcı kitlesi</td><td>Daha geniş alıcı kitlesi</td></tr></tbody></table>'],
      ['8 soru', ol(['Evde ne kadar zaman geçireceksiniz: tüm yıl mı, yazlık mı?', 'Bahçe ve havuz bakımıyla ilgilenmek ister misiniz, yoksa hizmet mi alacaksınız?', 'Çocuklar için okul ve hastaneye mesafe ne kadar önemli?', 'Mahremiyet mi, site sosyalliği mi?', 'Evinizi ileride kiraya vermeyi düşünüyor musunuz?', 'Uzun süre elde tutacak mısınız, yoksa birkaç yıl içinde satabilir misiniz?', 'Evcil hayvan, araç sayısı, misafir yoğunluğu?', 'Oturma izni ya da vatandaşlık gibi bir hedefiniz var mı?'])],
      ['Antalya’da nerede?', '<p>Villa için Döşemealtı, Konyaaltı’nın yamaçları, Kemer ve Belek öne çıkar; daire için Lara, Konyaaltı ve Muratpaşa merkez. Bölgelerin güncel ilan fiyatlarını <a href="/antalya-villa-fiyatlari/">Antalya villa fiyatları</a> sayfamızda, bölge bölge ilanları <a href="/dosemealti-satilik-villa/">Döşemealtı satılık villalar</a> gibi sayfalarımızda görebilirsiniz.</p>'],
      ['Sıkça sorulan sorular', faq([['Villa mı daire mi daha çok değer kazanır?', 'Bunu garanti eden bir kural yok. Konum, arsa payı, yapı kalitesi ve talep belirleyicidir; karar öncesi emsal analizi yapıyoruz.'], ['Villa bakımı zor mu?', 'Havuz, bahçe ve dış cephe düzenli bakım ister. Site içi villalarda bu işlerin bir kısmı yönetim tarafından yapılır.']])],
    ],
    end: 'Hangisinin size uygun olduğunu birlikte konuşalım; ACC HOMES ile daire, ACC VILLAS ile villa portföyümüzü birlikte değerlendirelim.',
  },
  en: {
    t: 'Villa or apartment in Antalya? 8 questions before you decide',
    d: 'Should you buy a villa or an apartment in Antalya? A neutral comparison of privacy, maintenance, service charges, rental demand and resale.',
    b: [
      ['The answer is in your lifestyle', '<p>Both can be the right choice; what decides is how you want to live, not only the budget. These questions make the decision clearer.</p>'],
      ['Comparison', '<table class="tbl"><thead><tr><th>Topic</th><th>Villa</th><th>Apartment</th></tr></thead><tbody><tr><td>Privacy</td><td>High; private garden and pool</td><td>Shared areas, neighbours</td></tr><tr><td>Land share</td><td>Large; holds value beyond the building</td><td>Small, shared with the building</td></tr><tr><td>Maintenance</td><td>Pool, garden, roof and façade are yours</td><td>Mostly handled through shared costs</td></tr><tr><td>Service charge</td><td>None or low if detached; yes in a complex</td><td>Usually yes</td></tr><tr><td>Distance to the centre</td><td>Usually further</td><td>Options closer to the centre</td></tr><tr><td>Letting</td><td>Families, long-term tenants</td><td>A wider tenant base</td></tr><tr><td>Resale</td><td>Narrower but qualified buyers</td><td>A wider buyer base</td></tr></tbody></table>'],
      ['8 questions', ol(['All year or holiday home?', 'Will you look after the pool and garden, or use a service?', 'How important are schools and hospitals nearby?', 'Privacy or community?', 'Will you let it later?', 'Long-term hold or a sale within a few years?', 'Pets, cars, guests?', 'A residence permit or citizenship goal?'])],
      ['Frequently asked questions', faq([['Which gains more value?', 'There is no rule that guarantees it. Location, land share, build quality and demand decide; we run a comparables analysis before you buy.']])],
    ],
    end: 'Let’s talk about which suits you: apartments with ACC HOMES, villas with ACC VILLAS.',
  },
  ru: {
    t: 'Вилла или квартира в Анталии? 8 вопросов перед решением',
    d: 'Что купить в Анталии: виллу или квартиру? Нейтральное сравнение приватности, обслуживания, аидата, аренды и перепродажи.',
    b: [
      ['Ответ — в образе жизни', '<p>Подходят оба варианта; решает то, как вы хотите жить. Эти вопросы помогут.</p>'],
      ['8 вопросов', ol(['Круглый год или летний дом?', 'Будете ли ухаживать за бассейном и садом сами?', 'Важна ли близость школ и больниц?', 'Приватность или жизнь в комплексе?', 'Планируете ли сдавать?', 'Долгосрочное владение или продажа через несколько лет?', 'Животные, машины, гости?', 'Цель — ВНЖ или гражданство?'])],
      ['Частые вопросы', faq([['Что сильнее дорожает?', 'Гарантий нет: решают расположение, доля земли, качество и спрос.']])],
    ],
    end: 'Обсудим, что подходит вам: квартиры с ACC HOMES, виллы с ACC VILLAS.',
  },
};
