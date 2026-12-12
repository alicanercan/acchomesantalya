// 12.12.2026: Divan Talya Oteli yeniden açıldı — Gençlik Mahallesi ve Antalya merkez emlak piyasası (TR/EN/RU).
// Kaynaklar: KAP / NTV / Sözcü / Ekonomi Gazetesi (9.12.2026) / Hürriyet (2018) / sol.org.tr (ÇED 2021) / Emlakjet (Kasım 2026). Değer artışı vaadi yok.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const U = (k, t) => `<a href="{{URL:${k}}}">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const SRC = (...a) => `<ol class="nsources">${a.join('')}</ol>`;
const TB = (head, rows) => `<div class="tblw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const S_NTV = L('https://www.ntv.com.tr/ntvpara/13-yildir-kapaliydi-divan-talya-oteli-aciliyor-1730736', 'NTV, 13 yıldır kapalıydı: Divan Talya Oteli açılıyor (30.06.2026)');
const S_SOZ = L('https://www.sozcu.com.tr/koc-holding-100-milyon-dolara-yeniledi-turk-turizminin-simgesi-13-yil-sonra-aciliyor-p337761', 'Sözcü, Koç Holding 100 milyon dolara yeniledi (KAP açıklaması)');
const S_MID = L('https://www.getmidas.com/midasin-kulaklari/marmaris-altinyunusun-divan-talya-oteli-13-yil-sonra-faaliyete-gecti-p-610892', 'Midas, Divan Talya 13 yıl sonra faaliyete geçti (oda, yatak, tesisler)');
const S_EKO = L('https://www.ekonomigazetesi.com/sirket-haberleri/insaati-27-milyar-tl-olan-divan-talya-oteli-yeniden-hizmete-basladi-94063', 'Ekonomi Gazetesi, İnşaatı 2,7 milyar TL olan Divan Talya yeniden hizmete başladı (9.12.2026)');
const S_HUR = L('https://www.hurriyet.com.tr/divan-antalya-talya-otele-kotu-haber-40710257', 'Hürriyet / DHA, Divan Antalya Talya Otel’e imar kararı (2018)');
const S_SOL = L('https://haber.sol.org.tr/haber/antalya-falezleri-bu-kadar-betona-dayanabilir-mi-320218', 'sol.org.tr, ÇED gerekli değildir kararı ve proje tanıtım dosyası (2021)');
const S_BORSA = L('https://borsacoo.com/bildirim/28486', 'KAP bildirimi özeti: yatırım planı 100 milyon USD + KDV');
const S_EJ = L('https://www.emlakjet.com/emlak-piyasasi/satilik-konut/antalya-muratpasa', 'Emlakjet, Muratpaşa mahalle konut fiyatları (Kasım 2026)');

export const POSTS30 = [
  {
    slug: 'divan-talya-oteli-acildi-genclik-mahallesi-emlak', cat: 'bolge', date: '2026-12-12', icon: '🏨',
    tr: {
      title: 'Divan Talya Oteli 13 Yıl Sonra Açıldı: Gençlik Mahallesi ve Antalya Merkez Emlak Piyasası',
      seo: 'Divan Talya Oteli Açıldı: Gençlik Mahallesi Emlak Etkisi',
      desc: 'Antalya’nın ilk 5 yıldızlı oteli Talya, Koç Holding’in 100 milyon doları aşan yatırımıyla yeniden açıldı. Otelin hikâyesi, izin süreci, Gençlik Mahallesi konut fiyatları ve merkez emlak piyasasına etkisi.',
      html: `
<p>Antalya’nın ilk 5 yıldızlı oteli Talya, 13 yıllık aradan sonra yeniden açıldı. Koç Holding’e ait otelin yıkılıp yeniden yapılması, yıllarca süren imar davaları, izinler ve 100 milyon doları aşan yatırımla şehrin en çok konuşulan projelerinden biri oldu. Bu yazıda otelin hikâyesini, açılışın ayrıntılarını ve <b>Gençlik Mahallesi ile Antalya merkezindeki konut piyasası için ne anlama geldiğini</b> veriye dayanarak anlatıyoruz.</p>
<h2>Bir bakışta Divan Talya</h2>
${TB(['Bilgi', 'Değer'], [
  ['Konum', 'Gençlik Mahallesi, Fevzi Çakmak Caddesi, Muratpaşa; falezlerin üzerinde, Karaalioğlu Parkı’na yakın'],
  ['İlk açılış', '1975 (Antalya’nın ilk 5 yıldızlı oteli)'],
  ['Kapanış ve yıkım', '2013'],
  ['Yeniden açılış', '1 Temmuz 2026 deneme işletmesi; tüm satış kanallarında 30 Eylül 2026'],
  ['Oda / yatak', '176 oda (9 garden süit), 356 yatak'],
  ['Tesisler', '2 restoran, 3 bar, pastane, seminer salonları, spa ve fitness, açık ve kapalı havuz'],
  ['Yatırım', 'Yatırım planı 100 milyon USD + KDV olarak revize edildi'],
  ['İşletmeci', 'Marmaris Altınyunus (Koç Holding iştiraki), Divan markası'],
  ['Sırada', 'Talya Convention Center: 2027 üçüncü çeyreği hedefleniyor'],
])}
<h2>13 yıllık hikâye: yıkım, davalar, izinler</h2>
<p>Talya Oteli 1975’te açıldığında Antalya’nın ilk 5 yıldızlı oteliydi ve kentin turizm tarihinde ayrı bir yere sahip oldu. Koç Holding’in kurucusu Vehbi Koç 1996’da bu otelde, 609 numaralı odada hayatını kaybetti; oda otel kapanana kadar kimseye verilmedi.</p>
<p>Ekonomik ömrünü tamamladığı gerekçesiyle 2013’te kapatılan otelin yıkılıp yeniden yapılması için imar planı değişiklikleri yapıldı; bu kararlar yıllarca yargıya taşındı. 2021’de proje için “ÇED gerekli değildir” kararı verildi. İnşaat sırasında yatırım bütçesi birkaç kez yukarı yönlü revize edildi. 2026’da önce yapı kullanma izni (iskân), ardından işyeri açma ve çalışma ruhsatı alındı; Haziran sonunda turizm işletme belgesiyle 5 yıldızlı olarak sınıflandırılan otel 1 Temmuz’da kapılarını açtı. Divan grubu, Kasım ayında Antalya’da düzenlenen COP31 iklim zirvesinin yeme-içme hizmetlerini de verdi.</p>
<h2>Gençlik Mahallesi: konut piyasası ne durumda?</h2>
<p>Gençlik, Muratpaşa’nın merkezinde; Işıklar Caddesi, Karaalioğlu Parkı, Kaleiçi ve falez hattı arasında kalan, eski ve köklü bir mahalle. Yapı stoku büyük ölçüde 1970–1990 dönemine ait; son yıllarda kentsel dönüşümle yeni binalar artıyor.</p>
${TB(['Mahalle (Muratpaşa)', 'Ortalama m² (ilan)', 'Ortalama konut fiyatı', 'Kira geri dönüş süresi'], [
  ['Gençlik', '87.102 TL', '10,89 milyon TL', '20 yıl (%5,09)'],
  ['Şirinyalı', '101.712 TL', '16,27 milyon TL', '20 yıl (%4,90)'],
  ['Fener', '85.331 TL', '13,65 milyon TL', '16 yıl (%6,34)'],
  ['Haşimişcan', '70.690 TL', '8,91 milyon TL', '18 yıl (%5,69)'],
  ['Meltem', '66.938 TL', '9,37 milyon TL', '18 yıl (%5,47)'],
])}
<p class="nnote">Kaynak: Emlakjet ilan verileri, Kasım 2026. Rakamlar ilan talep fiyatlarına dayanır; gerçekleşen satış fiyatları farklı olabilir. Muratpaşa geneli ortalama yaklaşık 56,6 bin TL/m².</p>
<p>Gençlik, Muratpaşa ortalamasının belirgin üzerinde. Fiyatı belirleyen başlıca etkenler: denize ve falez hattına yakınlık, deniz manzarası, binanın yaşı ve otopark. Aynı mahallede eski bir arakat daire ile deniz manzaralı yeni bir daire arasında ciddi fark var.</p>
<h2>Otelin açılışı emlak piyasası için ne anlama geliyor?</h2>
<p>Büyük bir otelin açılması bir semtin fiyatlarını tek başına belirlemez; ancak bazı etkileri izlemek mantıklı:</p>
<ul>
<li><b>Bölgenin görünürlüğü:</b> Yıllardır inşaat alanı olan parselin yerinde artık uluslararası misafir ağırlayan bir otel var. Falez hattının bu bölümü yeniden şehir yaşamının içine giriyor.</li>
<li><b>Kısa ve orta dönem kiralık talebi:</b> Otel çalışanları, iş seyahatleri ve 2027’de açılması hedeflenen kongre merkezi, merkezde eşyalı kiralık daire talebini destekleyebilir. Kısa dönem kiralama için izin şartını unutmayın.</li>
<li><b>Ticari alanlar:</b> Fevzi Çakmak ve Işıklar Caddesi çevresinde kafe, restoran ve hizmet işletmeleri için yaya trafiği artabilir.</li>
<li><b>Kentsel dönüşüm:</b> Mahalledeki eski binalarda dönüşüm kararlarını değerlendiren malikler için bölgeye olan ilgi önemli bir veri. Ayrıntılar: ${B('antalya-kentsel-donusum-rehberi-muratpasa-konyaalti', 'Antalya kentsel dönüşüm rehberi')}.</li>
</ul>
<p>Bunların hiçbiri fiyat artışı garantisi değildir. Karar verirken binanın yaşı, deprem güvenliği, otopark ve tapu durumu gibi temel kriterler belirleyici olmaya devam ediyor.</p>
<h2>Alıcı ve ev sahibi için kısa notlar</h2>
<ul>
<li><b>Alıcı:</b> Gençlik’te eski binalarda kentsel dönüşüm sürecini, riskli yapı tespiti olup olmadığını ve otopark durumunu sorun. Deniz manzarası ve kat, fiyat farkının en büyük kaynağı.</li>
<li><b>Ev sahibi:</b> Merkezdeki eşyalı daireler için kurumsal ve uzun dönem kiracı talebi güçlü. Kira artışı yasal sınırla bağlı; güncel oran için ${B('kira-artis-orani', 'aylara göre kira artış oranı')} sayfamıza bakın.</li>
<li><b>Satıcı:</b> Fiyatı, aynı sokaktaki ve benzer yaştaki emsallerle belirleyin. ${U('sell', 'Ücretsiz değerleme')} için bize yazabilirsiniz.</li>
</ul>
<p>Muratpaşa merkez ve sahil mahalleleri için ayrıca ${B('muratpasa-fener-sirinyali-bahcelievler-yatirim-rehberi', 'Muratpaşa yatırım rehberimize')} ve ${B('cop31-antalya-iklim-zirvesi-gayrimenkul-etkisi', 'COP31’in Antalya gayrimenkulüne etkisi')} yazımıza bakabilirsiniz. Gençlik ve çevresinde ev alıp satmak ya da kiraya vermek için ${WA('WhatsApp’tan yazın')}.</p>
<h2>Kaynaklar</h2>${SRC(S_NTV, S_SOZ, S_MID, S_EKO, S_BORSA, S_HUR, S_SOL, S_EJ)}`,
      faq: [
        ['Divan Talya Oteli ne zaman açıldı?', '1 Temmuz 2026’da deneme işletmesiyle açıldı; tüm satış kanallarından misafir kabulü 30 Eylül 2026’da başladı.'],
        ['Talya Oteli nerede?', 'Antalya Muratpaşa’da, Gençlik Mahallesi Fevzi Çakmak Caddesi üzerinde, falezlerin üzerinde yer alıyor.'],
        ['Talya Oteli kaç odalı?', 'Yeniden yapılan otelde 9’u garden süit olmak üzere 176 oda ve 356 yatak bulunuyor.'],
        ['Gençlik Mahallesi’nde ev fiyatları ne kadar?', 'Emlakjet’in Kasım 2026 ilan verilerine göre ortalama m² fiyatı yaklaşık 87.100 TL, ortalama konut fiyatı yaklaşık 10,9 milyon TL.'],
        ['Otelin açılması ev fiyatlarını artırır mı?', 'Tek başına belirleyici değildir. Bölgenin görünürlüğünü ve kiralık talebini destekleyebilir; ancak fiyatı binanın yaşı, konumu, manzara ve tapu durumu belirler.'],
      ],
    },
    en: {
      title: 'Divan Talya Hotel Reopens After 13 Years: What It Means for Gençlik and Central Antalya Property',
      seo: 'Divan Talya Hotel Reopens: Antalya Gençlik Property Market',
      desc: 'Antalya’s first 5-star hotel, Talya, reopened after a Koç Holding rebuild of over USD 100m. The story, key facts, Gençlik neighbourhood prices and what it means for central Antalya property.',
      html: `
<p>Antalya’s first 5-star hotel, Talya, has reopened after 13 years. Owned by Koç Holding, it was demolished in 2013 and rebuilt after years of zoning cases and permits, with an investment plan revised to USD 100m + VAT.</p>
${TB(['Fact', 'Detail'], [['Location', 'Gençlik, Fevzi Çakmak Ave, Muratpaşa, on the cliffs'], ['First opened', '1975'], ['Reopened', 'Trial operation 1 July 2026; all sales channels 30 September 2026'], ['Rooms', '176 rooms (9 garden suites), 356 beds'], ['Next', 'Talya Convention Center targeted for Q3 2027']])}
<h2>Gençlik property market</h2>
${TB(['Neighbourhood', 'Avg per m² (listings)', 'Avg home price'], [['Gençlik', 'TRY 87,102', 'TRY 10.89m'], ['Şirinyalı', 'TRY 101,712', 'TRY 16.27m'], ['Fener', 'TRY 85,331', 'TRY 13.65m']])}
<p class="nnote">Source: Emlakjet listing data, November 2026. Asking prices.</p>
<p>A large hotel does not set prices on its own, but it raises the area’s profile and can support demand for furnished rentals, especially with the convention centre planned for 2027. Building age, earthquake safety, parking and title status remain decisive. ${WA('Talk to us on WhatsApp')}.</p>
<h2>Sources</h2>${SRC(S_NTV, S_MID, S_EKO, S_EJ)}`,
      faq: [['When did Divan Talya reopen?', 'Trial operation began on 1 July 2026; all sales channels opened on 30 September 2026.'], ['How many rooms does it have?', '176 rooms, including 9 garden suites, and 356 beds.']],
    },
    ru: {
      title: 'Отель Divan Talya открылся через 13 лет: что это значит для района Генчлик и центра Анталии',
      seo: 'Divan Talya открылся: недвижимость в Генчлик, Анталия',
      desc: 'Первый 5-звёздочный отель Анталии Talya вновь открыт после реконструкции Koç Holding стоимостью более 100 млн долларов. Факты, цены на жильё в Генчлик и влияние на рынок центра.',
      html: `
<p>Первый 5-звёздочный отель Анталии Talya вновь открылся после 13 лет. Отель Koç Holding снесли в 2013 году и построили заново; план инвестиций — 100 млн USD + НДС.</p>
${TB(['Факт', 'Детали'], [['Расположение', 'Генчлик, проспект Февзи Чакмак, Муратпаша, на скалах'], ['Открытие', 'Пробная работа с 1 июля 2026; продажи — с 30 сентября 2026'], ['Номера', '176 номеров, 356 мест'], ['Далее', 'Конгресс-центр Talya — III квартал 2027']])}
<h2>Цены в районе Генчлик</h2>
${TB(['Район', 'Средняя за м²', 'Средняя цена'], [['Генчлик', '87 102 TRY', '10,89 млн TRY'], ['Ширинъялы', '101 712 TRY', '16,27 млн TRY'], ['Фенер', '85 331 TRY', '13,65 млн TRY']])}
<p class="nnote">Источник: Emlakjet, ноябрь 2026, цены объявлений.</p>
<p>Отель сам по себе не определяет цены, но повышает интерес к району и может поддержать спрос на меблированную аренду. ${WA('Напишите нам')}.</p>
<h2>Источники</h2>${SRC(S_NTV, S_MID, S_EJ)}`,
      faq: [['Когда открылся Divan Talya?', 'Пробная работа — с 1 июля 2026, продажи номеров — с 30 сентября 2026.']],
    },
  },
];
