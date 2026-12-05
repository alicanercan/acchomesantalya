// Blog paketi 1 (05.12.2026): Tapu ve hukuk — 5 yazı (TR/EN/RU). Rakip (antalyavilla.com) aynı konuları kısa geçiyor; biz kanun maddesi, 2026 rakamı ve kaynakla, sade dille.
// Kaynaklar her yazının sonunda. Hukuki danışmanlık yerine geçmez notu var. Getiri/fiyat vaadi yok.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const SRC = (...a) => `<ol class="nsources">${a.join('')}</ol>`;
const TB = (head, rows) => `<div class="tblw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const NOTE = {
  tr: '<p class="nnote">Bu yazı genel bilgilendirme amaçlıdır, hukuki veya vergisel danışmanlık yerine geçmez. Somut durumunuz için avukatınıza ya da mali müşavirinize danışın.</p>',
  en: '<p class="nnote">General information only, not legal or tax advice. Please consult a lawyer or accountant about your specific case.</p>',
  ru: '<p class="nnote">Общая информация, не юридическая и не налоговая консультация. По вашему случаю обратитесь к юристу или бухгалтеру.</p>',
};
const TOOLS = { tr: '/araclar/tapu-harci-ve-alim-maliyeti/', en: '/en/tools/title-deed-fee-and-buying-costs/', ru: '/ru/kalkulyatory/poshlina-tapu-i-rashody/' };

const S_TKGM_KAT = L('https://www.tkgm.gov.tr/sites/default/files/2026-07/2021-4-Kat%20M%C3%BClkiyeti%20Kat%20%C4%B0rtifak%C4%B1-5-pdf.pdf', 'TKGM, 2021/4 sayılı Kat İrtifakı ve Kat Mülkiyeti Genelgesi');
const S_KMK = L('https://www.lexpera.com.tr/mevzuat/kanunlar/kat-mulkiyeti-kanunu-634/18', '634 sayılı Kat Mülkiyeti Kanunu (Lexpera)');
const S_7099 = L('https://tkgm.gov.tr/sites/default/files/2021-01/7099_sayili_kanun634_sayili_kat_mulkiyeti_kanunu_degisikligi_hk_1.pdf', 'TKGM, 7099 sayılı Kanunla Kat Mülkiyeti Kanunu değişikliği (resen cins değişikliği)');
const S_ELB = L('https://www.tkgm.gov.tr/sites/default/files/2024-10/2009-6_7.pdf', 'TKGM, elbirliği mülkiyetinin paylı mülkiyete dönüştürülmesi genelgesi (Kadastro Kanunu Ek 3)');
const S_VIV = L('https://www.alomaliye.com/wp-content/uploads/2026/09/veraset-brosur-15-09-2026.pdf', 'GİB, Veraset ve İntikal Vergisi Broşürü (Eylül 2026)');
const S_MIR = L('https://www.alomaliye.com/wp-content/uploads/2026/09/mirascilarin-15-09-2026.pdf', 'GİB, Mirasçıların Vergisel Yükümlülükleri Rehberi (Eylül 2026)');
const S_HALK = L('https://halktv.com.tr/turkiye/miras-kalan-ev-ve-arsalarda-yeni-karar-tasinmazlar-nasil-satilacak-1048831h', 'Halk TV, miras kalan taşınmazların satış usulünde yeni düzenleme (Ağustos 2026)');
const S_TBK = L('https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6098.pdf', '6098 sayılı Türk Borçlar Kanunu (m. 82, 177, 178, 237)');
const S_TMK = L('https://www.mevzuat.gov.tr/mevzuatmetin/1.5.4721.pdf', '4721 sayılı Türk Medeni Kanunu (m. 701–703, 706, 1009)');
const S_TK = L('https://www.mevzuat.gov.tr/mevzuatmetin/1.3.2644.pdf', '2644 sayılı Tapu Kanunu (m. 26)');
const S_NOT = L('https://www.mevzuat.gov.tr/mevzuatmetin/1.5.1512.pdf', '1512 sayılı Noterlik Kanunu (m. 60, 89)');
const S_TKHK = L('https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf', '6502 sayılı Tüketicinin Korunması Hakkında Kanun (ön ödemeli konut satışı, m. 40–46)');
const S_HGK = L('https://av-saimincekas.com/?p=337864', 'Yargıtay HGK E.2019/722 K.2022/297 (peşinat bağlanma parasıdır, cayma parası ispat edilmelidir)');
const S_GVK = L('https://www.mevzuat.gov.tr/mevzuatmetin/1.4.193.pdf', '193 sayılı Gelir Vergisi Kanunu (mükerrer m. 80, değer artışı kazancı)');

export const POSTS23 = [
  // 1) Tapu terimleri sözlüğü
  {
    slug: 'tapu-terimleri-sozlugu', cat: 'hukuk', date: '2026-12-05', icon: '📖',
    tr: {
      title: 'Tapu Terimleri Sözlüğü 2026: Temellük, Müştemilat, Muhdesat, Elbirliği ve 30 Terim',
      seo: 'Tapu Terimleri Sözlüğü: Temellük, Muhdesat, Müştemilat',
      desc: 'Tapu kaydında gördüğünüz temellük, müştemilat, muhdesat, elbirliği mülkiyeti, şerh, beyan, takyidat, kat irtifakı gibi 30 terimin sade açıklaması ve alıcı için ne anlama geldiği.',
      html: `
<p>Tapu kaydı, bir mülkün kimlik kartıdır. Ama içindeki kelimeler çoğu zaman Osmanlıca ya da hukuk dilinden gelir: temellük, muhdesat, müştemilat, şerh, takyidat… Bu yazıda alıcıların ve satıcıların en sık sorduğu 30 terimi sade Türkçeyle, “alıcı için ne anlama gelir” notuyla açıkladık. Terimler konulara göre gruplandı; aradığınızı başlıklardan bulabilirsiniz.</p>
<h2>1. Mülkiyet türleri</h2>
${TB(['Terim', 'Anlamı', 'Alıcı için notu'], [
  ['<b>Müstakil (tam) mülkiyet</b>', 'Taşınmazın tek bir kişiye ait olması.', 'Satış için tek imza yeter.'],
  ['<b>Paylı (hisseli, müşterek) mülkiyet</b>', 'Birden fazla kişinin aynı taşınmaza belli paylarla (ör. 1/2, 1/4) sahip olması (TMK m. 688).', 'Her paydaş kendi payını diğerlerinin iznine gerek olmadan satabilir; ama diğer paydaşların <b>önalım (şufa) hakkı</b> vardır. Hisseli tapu alırken bunu mutlaka konuşun.'],
  ['<b>Elbirliği (iştirak) mülkiyeti</b>', 'Mülkün paylara ayrılmadan, birlikte sahip olunması. En sık mirasta görülür (TMK m. 701).', 'Satış, kiralama, ipotek için <b>tüm maliklerin oybirliği</b> gerekir. Mirasçılardan biri bile imza vermezse satış yapılamaz.'],
  ['<b>Kat mülkiyeti</b>', 'Tamamlanmış ve iskân almış bir binadaki bağımsız bölüm (daire, dükkân) üzerindeki mülkiyet.', 'Alıcı için en güvenli tapu türü; bina projeye uygun bitirilmiş ve resmen kullanıma açılmıştır.'],
  ['<b>Kat irtifakı</b>', 'Henüz bitmemiş ya da iskânı alınmamış bir yapıda, arsa payına bağlı olarak kurulan hak.', 'Projeden alımda normaldir; bitmiş bir binada hâlâ kat irtifakı varsa iskân durumunu sorun. Ayrıntı: ' + B('kat-irtifaki-mi-kat-mulkiyeti-mi', 'kat irtifakı mı, kat mülkiyeti mi') + '.'],
  ['<b>Arsa payı</b>', 'Bir bağımsız bölümün, binanın oturduğu arsadaki ortak payı (ör. 120/2400).', 'Kentsel dönüşümde ve ortak gider paylaşımında önemlidir; aynı büyüklükteki iki dairenin arsa payı farklı olabilir.'],
  ['<b>Hisseli tapu</b>', 'Günlük dilde paylı mülkiyetin adı; özellikle arazi ve tarlalarda yaygın.', 'Arazide hisse almak, belirli bir yeri almak anlamına gelmez; fiili kullanım ayrıca anlaşılmalı.'],
])}
<h2>2. Edinme ve devir</h2>
${TB(['Terim', 'Anlamı', 'Alıcı için notu'], [
  ['<b>Temellük</b>', 'Bir taşınmazın ya da hakkın mülkiyetinin bir kişiye geçmesi, mülk edinilmesi. Tapu kaydındaki “edinme sebebi” sütunu temellük sebebini gösterir: satış, miras, bağış, ihale, trampa vb.', 'Edinme sebebi “ihale” ya da “miras” ise satıcıdan ilgili belgeleri isteyin.'],
  ['<b>İntikal</b>', 'Ölen kişinin taşınmazlarının mirasçılar adına tapuya geçirilmesi.', 'Miras kalan ev, intikal yapılmadan satılamaz. Ayrıntı: ' + B('miras-kalan-ev-nasil-satilir', 'miras kalan ev nasıl satılır') + '.'],
  ['<b>Ferağ</b>', 'Satıcının tapu müdürlüğünde mülkiyeti alıcıya devretme beyanı.', '“Ferağ vermek” tapuda satışı imzalamak demektir.'],
  ['<b>İvazsız intikal</b>', 'Karşılıksız devir; bağış gibi.', 'Bağışla edinilen mallarda veraset ve intikal vergisi beyanı gerekir.'],
  ['<b>Trampa</b>', 'Taşınmazın başka bir taşınmazla takası.', 'Vergisel ve harç sonuçları satışa benzer; değerleri doğru beyan edin.'],
  ['<b>Gerçek satış bedeli</b>', 'Tapuda beyan edilen, harca esas tutar. Emlak vergisi değerinin altında olamaz.', 'Düşük bedel beyanı ceza ve gecikme faiziyle sonuçlanabilir.'],
])}
<h2>3. Yapılar ve eklentiler</h2>
${TB(['Terim', 'Anlamı', 'Alıcı için notu'], [
  ['<b>Müştemilat</b>', 'Ana yapıya bağlı yardımcı yapılar: garaj, depo, kömürlük, bahçe evi, havuz başı yapısı gibi.', 'Müştemilat ana yapıyla birlikte satılır; ayrıca satılamaz. Tapuda ya da projede yazmayan bir müştemilat ruhsatsız olabilir.'],
  ['<b>Muhdesat</b>', 'Bir arazi üzerinde sonradan yapılan bina, duvar, kuyu, havuz ya da dikilen ağaç gibi kalıcı eklentiler.', 'Tapunun beyanlar hanesinde “muhdesat şerhi/beyanı” varsa, üstteki yapının araziden farklı bir kişiye ait olduğu iddiası vardır. Arsa ve bahçeli evde mutlaka sorun.'],
  ['<b>Eklenti</b>', 'Bağımsız bölüme ait, ondan ayrı yerdeki kısım (ör. bodrumdaki depo, otopark yeri).', 'Eklentinin tapuda bağımsız bölüme yazılı olup olmadığını kontrol edin.'],
  ['<b>Ortak alan</b>', 'Merdiven, çatı, bahçe, havuz gibi tüm maliklere ait alanlar.', 'Ortak alanın tek bir daireye tahsisi ancak yönetim planı ya da kat malikleri kararıyla olur.'],
])}
<h2>4. Tapudaki kayıtlar: şerh, beyan, takyidat</h2>
${TB(['Terim', 'Anlamı', 'Alıcı için notu'], [
  ['<b>Takyidat</b>', 'Mülk üzerindeki tüm kısıtlamaların listesi: ipotek, haciz, şerh, beyan, irtifak hakkı.', 'Alımdan önce Web Tapu’dan alınır ve tapu gününe yakın tekrar kontrol edilmelidir.'],
  ['<b>Şerh</b>', 'Kişisel bir hakkın tapuya yazılarak herkese karşı ileri sürülebilir hale getirilmesi: satış vaadi, kira sözleşmesi, önalım hakkı, vatandaşlık için 3 yıl satılamaz şerhi gibi.', 'Şerhli tapu satılabilir, ama alıcı şerhin sahibine karşı o hakla bağlı olur.'],
  ['<b>Beyan</b>', 'Mülkle ilgili bilgi notu: yönetim planı, muhdesat, riskli yapı, imar durumu gibi.', 'Beyanlar satış engeli değildir ama önemli bilgi taşır.'],
  ['<b>İpotek</b>', 'Bir borç için mülkün teminat gösterilmesi; genellikle konut kredisi.', 'İpotekli ev satılabilir; ödeme günü bankayla birlikte ipotek kaldırılır.'],
  ['<b>Haciz</b>', 'Alacaklı tarafından mülke el konulması.', 'Haciz kaldırılmadan satış risklidir; çoğu durumda tapu müdürlüğü işlemi yapmaz.'],
  ['<b>İrtifak hakkı</b>', 'Başkasının mülkünden yararlanma hakkı: geçit, su yolu, elektrik hattı gibi.', 'Bahçeden geçiş hakkı olan bir arsa, kullanımınızı kısıtlayabilir.'],
  ['<b>İntifa hakkı</b>', 'Mülk başkasına ait olsa da kullanma ve gelirini alma hakkı (genellikle eşe ya da anne-babaya).', 'İntifa hakkı olan bir evi alırsanız, hak sahibi yaşadığı sürece evi kullanamayabilirsiniz.'],
  ['<b>Üst hakkı</b>', 'Başkasının arazisinde yapı yapma ve onu kullanma hakkı; süreli ve ayrı tapu sayfasına yazılabilir.', 'Üst hakkı üzerine kurulan konutlarda hakkın bitiş tarihini öğrenin.'],
])}
<h2>5. İmar, nitelik ve belgeler</h2>
${TB(['Terim', 'Anlamı', 'Alıcı için notu'], [
  ['<b>Ada / parsel</b>', 'Taşınmazın kadastro haritasındaki numarası.', 'Belediye imar durumunu ve tapu kaydını bu numarayla sorgularsınız.'],
  ['<b>Nitelik (cins)</b>', 'Tapudaki taşınmaz tipi: arsa, tarla, mesken, kargir ev, dükkân…', '“Tarla” üzerindeki bir eve kredi çıkmayabilir; nitelik gerçeği yansıtmalı.'],
  ['<b>Cins değişikliği</b>', 'Arsanın üzerine yapılan binanın tapuya işlenmesi (ör. “arsa” → “betonarme bina”).', 'İskân alınan binalarda tapu müdürlüğü bunu çoğu zaman resen yapar.'],
  ['<b>İskân (yapı kullanma izni)</b>', 'Belediyenin, binanın ruhsata ve projeye uygun bittiğini onayladığı belge.', 'Kredi, abonelik ve kat mülkiyeti için temel belgedir.'],
  ['<b>Mesken / işyeri</b>', 'Bağımsız bölümün kullanım amacı.', 'İşyeri niteliğindeki bölümde konut kira kuralları ve KDV oranı farklı olabilir.'],
  ['<b>Emlak vergisi değeri (rayiç)</b>', 'Belediyenin belirlediği asgari değer.', 'Tapu harcı bu değerin altında bir bedelle beyan edilemez.'],
  ['<b>TAKBİS / Web Tapu</b>', 'Tapu kayıtlarının elektronik sistemi ve vatandaş başvuru ekranı.', 'Satış başvurusu, takyidat ve randevu Web Tapu’dan yapılır.'],
])}
<h2>Alıcıya pratik öneri</h2>
<ul class="ticks"><li>Satın almadan önce güncel tapu kaydını ve takyidatı Web Tapu’dan alın; tapu gününe yakın tekrar kontrol edin.</li><li>Beyanlar hanesinde muhdesat, riskli yapı ya da yönetim planı notu varsa ne anlama geldiğini sorun.</li><li>Paylı ya da elbirliği mülkiyette tüm maliklerin imza durumunu baştan öğrenin.</li><li>Ödemeyi ${B('tapuda-guvenli-odeme-sistemi-2026', 'tapuda güvenli ödeme sistemiyle')} ya da tapu anında banka üzerinden yapın.</li></ul>
<p>ACC HOMES’ta her satışta tapu kaydı, takyidat, imar ve iskân kontrollerini alıcıyla birlikte yapıyoruz. Elinizdeki tapu kaydında anlamadığınız bir ifade varsa ${WA('WhatsApp’tan bize yazın')}; kişisel bilgilerinizi kapatarak gönderebilirsiniz.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_TMK, S_KMK, S_TKGM_KAT, S_ELB, S_TK)}`,
      faq: [
        ['Tapuda temellük ne demek?', 'Temellük, bir taşınmazın mülkiyetinin bir kişiye geçmesi, yani mülk edinilmesidir. Tapu kaydındaki edinme sebebi sütunu, mülkün satış, miras, bağış ya da ihale gibi hangi yolla edinildiğini gösterir.'],
        ['Muhdesat ile müştemilat arasındaki fark nedir?', 'Müştemilat ana yapıya bağlı garaj, depo gibi yardımcı yapılardır ve ana yapıyla birlikte satılır. Muhdesat ise arazi üzerine sonradan yapılan bina, kuyu, ağaç gibi eklentilerdir; tapuda muhdesat beyanı varsa yapının araziden farklı bir kişiye ait olduğu iddiası bulunabilir.'],
        ['Elbirliği mülkiyetinde ev satılabilir mi?', 'Satılabilir, ancak tüm maliklerin oybirliği gerekir. Mirasçılardan biri kabul etmezse ya paylı mülkiyete geçilir ya da ortaklığın giderilmesi davası açılır.'],
        ['Şerhli tapu satılır mı?', 'Satılabilir. Ancak şerh, kayıtlı hakkı alıcıya karşı da ileri sürülebilir hale getirir. Satış vaadi, kira ya da 3 yıl satılamaz şerhi varsa sonucunu alımdan önce öğrenin.'],
      ],
    },
    en: {
      title: 'Turkish Title Deed Glossary 2026: 30 Terms Every Buyer Should Know',
      seo: 'Turkish Title Deed (Tapu) Glossary for Buyers',
      desc: 'Temellük, müştemilat, muhdesat, joint ownership, annotation (şerh), encumbrances (takyidat), condominium vs construction servitude: 30 Turkish title deed terms explained for buyers.',
      html: `
<p>A Turkish title deed (tapu) is a property’s ID card, but many of its words come from Ottoman Turkish or legal language. Here are the 30 terms foreign and local buyers ask about most, grouped by topic, with a note on what each means for you.</p>
<h2>Types of ownership</h2>
${TB(['Term', 'Meaning', 'Buyer’s note'], [
  ['<b>Paylı / hisseli mülkiyet</b> (shared ownership)', 'Several owners hold defined shares (e.g. 1/2).', 'Each owner can sell their share, but co-owners have a pre-emption right.'],
  ['<b>Elbirliği mülkiyeti</b> (joint ownership)', 'Undivided ownership, typical after inheritance.', 'Selling needs the consent of all owners.'],
  ['<b>Kat mülkiyeti</b> (condominium title)', 'Ownership of a unit in a completed building with an occupancy permit.', 'The safest title type for buyers.'],
  ['<b>Kat irtifakı</b> (construction servitude)', 'A right tied to a land share in an unfinished or unpermitted building.', 'Normal for off-plan; ask why if the building is finished. See ' + B('kat-irtifaki-mi-kat-mulkiyeti-mi', 'condominium vs construction servitude') + '.'],
  ['<b>Arsa payı</b> (land share)', 'A unit’s share of the land under the building.', 'Matters in urban renewal and shared costs.'],
])}
<h2>Acquisition and transfer</h2>
${TB(['Term', 'Meaning', 'Buyer’s note'], [
  ['<b>Temellük</b>', 'Acquisition of ownership; the deed shows the cause (sale, inheritance, gift, auction).', 'If the cause is inheritance or auction, ask for the related documents.'],
  ['<b>İntikal</b>', 'Registration of a deceased owner’s property to the heirs.', 'An inherited home cannot be sold before this. See ' + B('miras-kalan-ev-nasil-satilir', 'selling an inherited home') + '.'],
  ['<b>Ferağ</b>', 'The seller’s declaration of transfer at the land registry.', '“Giving ferağ” means signing the sale.'],
  ['<b>Gerçek satış bedeli</b> (real sale price)', 'The declared price on which the deed fee is charged; cannot be below the property-tax value.', 'Under-declaring can lead to penalties.'],
])}
<h2>Buildings and annexes</h2>
${TB(['Term', 'Meaning', 'Buyer’s note'], [
  ['<b>Müştemilat</b> (annex)', 'Auxiliary structures: garage, storage, pool house.', 'Sold with the main building; unlisted annexes may lack permits.'],
  ['<b>Muhdesat</b> (improvements)', 'Buildings, walls, wells or trees added to land later.', 'A muhdesat note on the deed may mean someone else claims the building.'],
  ['<b>Ortak alan</b> (common area)', 'Stairs, roof, garden, pool.', 'Exclusive use needs the management plan or owners’ decision.'],
])}
<h2>Records on the deed</h2>
${TB(['Term', 'Meaning', 'Buyer’s note'], [
  ['<b>Takyidat</b> (encumbrances)', 'List of mortgages, liens, annotations and easements.', 'Get it from Web Tapu and re-check close to completion.'],
  ['<b>Şerh</b> (annotation)', 'A personal right made binding on third parties: promise to sell, lease, pre-emption, the 3-year citizenship hold.', 'An annotated property can be sold, but the right stays.'],
  ['<b>Beyan</b> (declaration)', 'An information note: management plan, risky building, improvements.', 'Not a bar to sale, but important.'],
  ['<b>İpotek / haciz</b> (mortgage / lien)', 'Security for a debt / seizure by a creditor.', 'Mortgages are released at completion; liens must be lifted first.'],
  ['<b>İntifa hakkı</b> (usufruct)', 'Right to use and earn from a property owned by someone else.', 'You may not be able to use the home while the right lasts.'],
])}
<h2>Zoning and documents</h2>
<ul class="ticks"><li><b>Ada / parsel:</b> the block and plot number used for all searches.</li><li><b>Nitelik:</b> the registered type (land, field, residence, shop). A home on “field” land may not qualify for a mortgage.</li><li><b>İskân:</b> the occupancy permit confirming the building matches its permit and plans.</li><li><b>Emlak vergisi değeri:</b> the municipality’s minimum value for the deed fee.</li><li><b>Web Tapu:</b> the online land registry portal for applications, encumbrance checks and appointments.</li></ul>
<p>At ACC HOMES we check the deed, encumbrances, zoning and occupancy permit with every buyer. ${WA('Message us')} if a line on your deed is unclear.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_TMK, S_KMK, S_TKGM_KAT, S_TK)}`,
      faq: [
        ['What does temellük mean on a Turkish deed?', 'It means acquisition of ownership. The deed’s acquisition column shows whether the property was bought, inherited, gifted or acquired at auction.'],
        ['What is the difference between kat irtifakı and kat mülkiyeti?', 'Kat irtifakı is a right in an unfinished or unpermitted building; kat mülkiyeti is full condominium ownership after the occupancy permit.'],
        ['Can a property with an annotation (şerh) be sold?', 'Yes, but the annotated right remains enforceable against the new owner. Check what it is before buying.'],
      ],
    },
    ru: {
      title: 'Словарь терминов тапу 2026: 30 понятий для покупателя недвижимости в Турции',
      seo: 'Словарь терминов тапу для покупателей в Турции',
      desc: 'Темеллюк, мюштемилат, мухдесат, совместная собственность, шерх, обременения, кат иртифакы и кат мюлькиети: 30 терминов турецкого тапу простыми словами.',
      html: `
<p>Тапу — это паспорт недвижимости, но многие слова в нём пришли из османского или юридического языка. Мы собрали 30 терминов, о которых чаще всего спрашивают покупатели, и пояснили, что каждый значит для вас.</p>
<h2>Виды собственности</h2>
${TB(['Термин', 'Значение', 'Для покупателя'], [
  ['<b>Paylı / hisseli</b> (долевая)', 'Несколько владельцев с долями.', 'Каждый может продать долю, у остальных есть право преимущественной покупки.'],
  ['<b>Elbirliği</b> (совместная)', 'Нераздельная собственность, обычно после наследства.', 'Для продажи нужно согласие всех.'],
  ['<b>Kat mülkiyeti</b>', 'Собственность на квартиру в достроенном доме с искан.', 'Самый надёжный тип тапу.'],
  ['<b>Kat irtifakı</b>', 'Право в недостроенном доме или без искан.', 'Нормально при покупке на этапе строительства. Подробнее: ' + B('kat-irtifaki-mi-kat-mulkiyeti-mi', 'kat irtifakı или kat mülkiyeti') + '.'],
])}
<h2>Приобретение и передача</h2>
${TB(['Термин', 'Значение', 'Для покупателя'], [
  ['<b>Temellük</b>', 'Приобретение права собственности; в тапу указано основание (покупка, наследство, дарение, торги).', 'При наследстве или торгах запросите документы.'],
  ['<b>İntikal</b>', 'Переоформление на наследников.', 'Без него наследственную квартиру не продать. См. ' + B('miras-kalan-ev-nasil-satilir', 'продажа наследственного жилья') + '.'],
  ['<b>Ferağ</b>', 'Заявление продавца о передаче права в кадастре.', 'Фактически подпись сделки.'],
])}
<h2>Постройки и записи в тапу</h2>
${TB(['Термин', 'Значение', 'Для покупателя'], [
  ['<b>Müştemilat</b>', 'Вспомогательные постройки: гараж, склад, домик у бассейна.', 'Продаются только с основным домом.'],
  ['<b>Muhdesat</b>', 'Постройки и насаждения, добавленные на землю позже.', 'Отметка о мухдесат может означать притязания третьих лиц.'],
  ['<b>Takyidat</b>', 'Список обременений: ипотека, арест, шерх, сервитуты.', 'Проверяйте в Web Tapu и повторно перед сделкой.'],
  ['<b>Şerh</b>', 'Запись личного права: обещание продажи, аренда, запрет продажи на 3 года для гражданства.', 'Продать можно, но право сохраняется.'],
  ['<b>İntifa</b>', 'Право пользования чужой недвижимостью.', 'Пока право действует, вы можете не пользоваться жильём.'],
  ['<b>İskân</b>', 'Разрешение на эксплуатацию здания.', 'Важно для ипотеки, подключений и kat mülkiyeti.'],
])}
<p>ACC HOMES проверяет тапу, обременения, зонирование и искан вместе с каждым покупателем. ${WA('Напишите нам')}, если строка в тапу непонятна.</p>
${NOTE.ru}
<h2>Источники</h2>${SRC(S_TMK, S_KMK, S_TKGM_KAT)}`,
      faq: [
        ['Что означает temellük в тапу?', 'Приобретение права собственности; в тапу указано, как объект получен: покупка, наследство, дарение или торги.'],
        ['Можно ли продать объект с шерхом?', 'Да, но записанное право сохраняется против нового владельца.'],
      ],
    },
  },

  // 2) Kat irtifakı mı kat mülkiyeti mi
  {
    slug: 'kat-irtifaki-mi-kat-mulkiyeti-mi', cat: 'hukuk', date: '2026-12-05', icon: '🏢',
    tr: {
      title: 'Kat İrtifakı mı, Kat Mülkiyeti mi? Farkı, Riskleri ve Kat Mülkiyetine Geçiş (2026)',
      seo: 'Kat İrtifakı ve Kat Mülkiyeti Farkı: Alıcı Rehberi 2026',
      desc: 'Kat irtifakı ile kat mülkiyeti arasındaki fark, bitmiş binada kat irtifakı görürseniz ne yapmalı, iskân, kredi ve kat mülkiyetine geçiş: masrafsız mı, nasıl yapılır?',
      html: `
<p>Antalya’da ev bakarken tapu kaydında iki ifadeden birini görürsünüz: <b>kat irtifakı</b> ya da <b>kat mülkiyeti</b>. İkisi de geçerli bir tapudur ve ikisi de satılabilir. Ama arkalarındaki hikâye farklıdır: biri “bina bitmiş ve resmen kullanıma açılmış”, diğeri “bina projede ya da iskânı henüz alınmamış” der. Bu fark kredi, abonelik, yeniden satış ve olası imar sorunları açısından önemlidir.</p>
<h2>Kısaca fark</h2>
${TB(['', 'Kat irtifakı', 'Kat mülkiyeti'], [
  ['Ne zaman kurulur?', 'Bina yapılmadan ya da tamamlanmadan, onaylı mimari projeye göre', 'Bina tamamlanıp yapı kullanma izni (iskân) alındıktan sonra'],
  ['Neye bağlıdır?', 'Arsa payına bağlı bir irtifak hakkıdır', 'Bağımsız bölümün kendisi üzerinde mülkiyettir'],
  ['Hangi kütükte?', 'Arsa tapu kütüğünde', 'Kat mülkiyeti kütüğünde, her bağımsız bölüm ayrı sayfada'],
  ['İskân', 'Yok ya da henüz tapuya işlenmemiş', 'Var'],
  ['Satılabilir mi?', 'Evet', 'Evet'],
  ['Alıcı için anlamı', 'Projeden alımda normal; bitmiş binada iskân sorulmalı', 'En güvenli tapu türü'],
])}
<p>634 sayılı Kat Mülkiyeti Kanunu’na göre kat irtifakı, arsa payına bağlı bir irtifak çeşididir ve yapının tamamı için düzenlenecek yapı kullanma izin belgesine dayanılarak kat mülkiyetine <b>resen</b> çevrilir. TKGM genelgesi de aynı ayrımı yapar: kat mülkiyeti ancak tamamlanmış bir yapı üzerinde kurulabilir; bunun için önce cins değişikliği yapılmış olmalıdır. Binanın tamamı için iskân ibraz edilmişse artık kat irtifakı kurulmaz.</p>
<h2>Bitmiş bir binada kat irtifakı görürseniz</h2>
<p>Antalya’da birçok binada insanlar yıllardır oturuyor ama tapu hâlâ kat irtifaklı. Bunun üç olası sebebi vardır:</p>
<ol><li><b>İskân alınmış ama tapuya işlenmemiş.</b> Eski binalarda görülür. Belediyeden iskân belgesi alınarak tapu müdürlüğünde kat mülkiyetine geçilebilir.</li><li><b>İskân hiç alınmamış.</b> Bina projeye aykırı yapılmış olabilir (fazla kat, kapatılmış balkon, ruhsatsız çatı katı) ya da müteahhit süreci tamamlamamıştır.</li><li><b>Binanın bir kısmı projeye aykırı.</b> Tek bir dairedeki tadilat bile tüm binanın iskânını bekletebilir.</li></ol>
<p>Kontrol yolu basittir: belediyenin imar biriminden binanın yapı kullanma izni olup olmadığını ve onaylı projeyi sorun. Mevcut durumu projeyle karşılaştırın. Uygunsuzluk varsa bunun size ve bankaya etkisini alımdan önce konuşun.</p>
<h2>Kredi, abonelik ve satışa etkisi</h2>
<ul class="ticks"><li><b>Konut kredisi:</b> Bankalar ekspertizde iskân ve projeye uygunluğa bakar. İskânsız ya da projeye aykırı yapılarda kredi tutarı düşebilir veya kredi verilmeyebilir. Kat irtifaklı ama iskânı olan binalarda sorun genellikle yoktur.</li><li><b>Abonelikler:</b> İskânsız binalarda kalıcı elektrik, su ve doğalgaz aboneliği zorlaşabilir.</li><li><b>Yeniden satış:</b> Alıcıların önemli bir kısmı krediyle alır; iskânsız konutun alıcı kitlesi daralır ve pazarlık gücünüz azalır.</li><li><b>Deprem ve kentsel dönüşüm:</b> Riskli yapı süreçlerinde arsa payı ve tapu kaydı belirleyicidir; her iki tapu türünde de arsa payınızı bilin.</li></ul>
<h2>Kat irtifakından kat mülkiyetine geçiş nasıl yapılır?</h2>
<ol><li>Belediyeden binanın tamamı için yapı kullanma izin belgesi (iskân) alınır.</li><li>İskân belgesi belediye tarafından elektronik ortamda tapu müdürlüğüne gönderilir; 7099 sayılı Kanunla yapılan değişiklikten sonra tapu müdürlüğü cins değişikliğini <b>resen</b> yapar.</li><li>Cins değişikliği yapılan ve kat irtifakı tesisli taşınmaz, kat irtifakının resmi senedine ve kanundaki belgelere dayanılarak kat mülkiyetine çevrilir.</li><li>Gerekirse malikler Web Tapu üzerinden başvurarak süreci takip eder.</li></ol>
<p><b>Masrafı:</b> Mülkiyet başkasına devredilmediği için bu geçiş tapu harcından muaftır; resen yapılan cins değişikliğinde döner sermaye hizmet bedeli de alınmaz. İskân sürecindeki belediye harçları ve proje uygunluk masrafları ayrıdır.</p>
<h2>Projeden alıyorsanız</h2>
<p>Projeden alımda kat irtifakı normaldir; önemli olan teslimden sonra iskânın ne zaman alınacağıdır. Sözleşmede iskân ve kat mülkiyetine geçiş için tarih ve sorumluluk yazsın. Ön ödemeli satışta dikkat edilecekleri ${B('satis-vaadi-sozlesmesi-ve-tapuya-serh', 'satış vaadi sözleşmesi rehberimizde')} ve ${B('topraktan-ve-lansman-fiyatiyla-daire-almak', 'topraktan ev alma yazımızda')} anlattık.</p>
<h2>ACC HOMES nasıl kontrol ediyor?</h2>
<p>Satışa aldığımız her mülkte tapu türünü, iskânı ve belediyedeki onaylı projeyi kontrol ediyoruz. Uygunsuzluk varsa ilan metninde ve alıcıyla görüşmede açıkça söylüyoruz; sürpriz tapu gününde değil, en başta çıksın istiyoruz. Bir dairenin tapu durumunu birlikte incelemek için ${WA('WhatsApp’tan yazın')}.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_KMK, S_TKGM_KAT, S_7099)}`,
      faq: [
        ['Kat irtifaklı ev alınır mı?', 'Alınır. Kat irtifakı geçerli bir tapudur. Bitmiş bir binada kat irtifakı varsa iskân durumunu ve binanın projeye uygunluğunu kontrol edin.'],
        ['Kat irtifakı kat mülkiyetine nasıl çevrilir?', 'Binanın tamamı için iskân alındıktan sonra belge belediye tarafından tapu müdürlüğüne elektronik olarak gönderilir; cins değişikliği ve kat mülkiyetine geçiş resen yapılır.'],
        ['Kat mülkiyetine geçiş ücretli mi?', 'Mülkiyet devri olmadığı için tapu harcı alınmaz; resen yapılan cins değişikliğinde döner sermaye bedeli de alınmaz. İskân sürecindeki belediye masrafları ayrıdır.'],
        ['Kat irtifaklı eve kredi çıkar mı?', 'Bankalar iskân ve projeye uygunluğa bakar. İskânı olan kat irtifaklı binalarda genellikle sorun olmaz; iskânsız yapılarda kredi sınırlı olabilir ya da verilmeyebilir.'],
      ],
    },
    en: {
      title: 'Kat İrtifakı or Kat Mülkiyeti? Construction Servitude vs Condominium Title in Turkey',
      seo: 'Kat İrtifakı vs Kat Mülkiyeti: Turkish Title Types Explained',
      desc: 'The difference between kat irtifakı and kat mülkiyeti, what to do if a finished building still has kat irtifakı, mortgages, and how the conversion works in 2026.',
      html: `
<p>When you look at a Turkish title deed you will see either <b>kat irtifakı</b> (construction servitude) or <b>kat mülkiyeti</b> (condominium ownership). Both are valid and both can be sold. The difference is the building’s status: finished with an occupancy permit, or not yet.</p>
<h2>The difference at a glance</h2>
${TB(['', 'Kat irtifakı', 'Kat mülkiyeti'], [
  ['When', 'Before or during construction, under approved plans', 'After completion and the occupancy permit (iskân)'],
  ['Nature', 'A servitude tied to the land share', 'Ownership of the unit itself'],
  ['Occupancy permit', 'Not yet, or not registered', 'Yes'],
  ['Buyer’s view', 'Normal off-plan; ask why if finished', 'The safest title type'],
])}
<p>Under the Condominium Law (No. 634), kat irtifakı converts to kat mülkiyeti automatically on the basis of the occupancy permit for the whole building.</p>
<h2>A finished building with kat irtifakı</h2>
<ol><li>The permit exists but was never registered: it can be converted.</li><li>No permit: the building may deviate from its plans (extra floor, enclosed balconies).</li><li>One unit’s alterations may hold up the whole building.</li></ol>
<p>Ask the municipality whether an occupancy permit exists and compare the building with the approved plans.</p>
<h2>Effect on mortgages and resale</h2>
<p>Banks look at the occupancy permit and compliance; without them the loan may be smaller or refused. Utilities can be harder to connect and resale buyers fewer.</p>
<h2>Converting to kat mülkiyeti</h2>
<p>After the permit is issued, the municipality sends it electronically to the land registry, which updates the property type and converts the title on its own initiative. No deed fee is charged because ownership does not change, and no revolving fund fee is charged for the automatic type change.</p>
<p>We check title type, occupancy permit and approved plans for every property we list. ${WA('Message us')} to review a property together.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_KMK, S_TKGM_KAT, S_7099)}`,
      faq: [
        ['Is it safe to buy a property with kat irtifakı?', 'Yes, it is a valid title. If the building is finished, check the occupancy permit and compliance with plans.'],
        ['Does converting to kat mülkiyeti cost money?', 'No deed fee is charged because ownership does not change, and the automatic type change carries no revolving fund fee. Municipal permit costs are separate.'],
      ],
    },
    ru: {
      title: 'Kat irtifakı или kat mülkiyeti: в чём разница и как перейти на полное тапу',
      seo: 'Kat irtifakı и kat mülkiyeti: разница для покупателя',
      desc: 'Разница между kat irtifakı и kat mülkiyeti, что делать, если в готовом доме всё ещё kat irtifakı, ипотека и переход на kat mülkiyeti в 2026 году.',
      html: `
<p>В турецком тапу вы увидите либо <b>kat irtifakı</b>, либо <b>kat mülkiyeti</b>. Оба вида законны и продаются. Разница — в статусе здания: достроено и имеет разрешение на эксплуатацию (искан) или нет.</p>
${TB(['', 'Kat irtifakı', 'Kat mülkiyeti'], [
  ['Когда', 'До или во время строительства', 'После завершения и получения искан'],
  ['Суть', 'Сервитут, привязанный к доле земли', 'Собственность на саму квартиру'],
  ['Для покупателя', 'Нормально для новостроек; в готовом доме спросите про искан', 'Самый надёжный вид тапу'],
])}
<h2>Готовый дом с kat irtifakı</h2>
<p>Возможные причины: искан есть, но не внесён в тапу; искана нет из‑за отклонений от проекта; перепланировка одной квартиры задерживает весь дом. Проверьте в муниципалитете наличие искан и утверждённый проект.</p>
<h2>Ипотека и переход</h2>
<p>Банки смотрят на искан и соответствие проекту. После получения искан муниципалитет отправляет его в кадастр, и тип собственности меняется автоматически. Пошлина за тапу не взимается, так как собственник не меняется.</p>
<p>${WA('Напишите нам')} — проверим объект вместе.</p>
${NOTE.ru}
<h2>Источники</h2>${SRC(S_KMK, S_TKGM_KAT, S_7099)}`,
      faq: [['Можно ли покупать квартиру с kat irtifakı?', 'Да, это законное тапу. В готовом доме проверьте наличие искан.']],
    },
  },

  // 3) Satış vaadi sözleşmesi
  {
    slug: 'satis-vaadi-sozlesmesi-ve-tapuya-serh', cat: 'hukuk', date: '2026-12-05', icon: '✍️',
    tr: {
      title: 'Gayrimenkul Satış Vaadi Sözleşmesi: Noterde Nasıl Yapılır, Tapuya Şerh ve 5 Yıl Kuralı',
      seo: 'Satış Vaadi Sözleşmesi: Noter, Tapuya Şerh ve Riskler',
      desc: 'Satış vaadi sözleşmesi neden noterde düzenleme şeklinde yapılmalı, tapuya şerh ne sağlar, 5 yıl kuralı, satıcı tapuyu vermezse ne olur, projeden alımda nelere dikkat edilir.',
      html: `
<p>Tapu devri hemen yapılamıyorsa, örneğin konut henüz inşaat halindeyse, ödeme taksitliyse ya da satıcının tapu üzerinde bir işlemi bitmemişse, taraflar <b>satış vaadi sözleşmesi</b> yapar. Bu sözleşme mülkiyeti hemen geçirmez; alıcıya ileride tapu devrini isteme hakkı verir. Hakkın güçlü olması ise iki şarta bağlıdır: <b>doğru şekilde yapılmış olması</b> ve <b>tapuya şerh edilmesi</b>.</p>
<h2>1. Şekil şartı: noterde “düzenleme şeklinde”</h2>
<p>Türk Borçlar Kanunu m. 237’ye göre taşınmaz satışı vaadi resmi şekilde yapılmadıkça geçerli olmaz. Noterlik Kanunu m. 60 ve 89’a göre bu sözleşme noter tarafından <b>düzenleme şeklinde</b> yapılır: metni noter hazırlar, taraflara okutur ve imzalatır.</p>
<ul class="ticks"><li><b>Geçersiz olanlar:</b> taraflar arasında imzalanan adi yazılı sözleşme, emlak ofisinde imzalanan “ön protokol”, sadece imzası noterde onaylatılan (onaylama şeklinde) sözleşme.</li><li><b>Sonucu:</b> Geçersiz sözleşmeye dayanarak tapu devri istenemez; taraflar yalnızca birbirine verdiklerini geri isteyebilir.</li></ul>
<p class="note">Uygulamada en sık hata budur: alıcı büyük bir peşinatı adi bir sözleşmeyle öder, satıcı vazgeçince elinde sadece parasını geri isteme hakkı kalır. Önemli bir ödeme yapılacaksa sözleşmeyi notere taşıyın.</p>
<h2>2. Tapuya şerh: hakkı herkese karşı güçlendirmek</h2>
<p>Türk Medeni Kanunu m. 1009’a göre satış vaadinden doğan hak tapu kütüğüne şerh verilebilir. Şerh verildikten sonra hak, taşınmaz üzerinde sonradan hak kazanan herkese karşı ileri sürülebilir. Yani satıcı evi şerhten sonra başka birine satsa ya da ipotek koydursa, şerh sahibinin hakkı önceliklidir.</p>
<ul class="ticks"><li><b>Nasıl yapılır?</b> Noter, düzenleme şeklindeki sözleşmeyi taraflardan birinin isteği üzerine tapu müdürlüğüne bildirir; şerh tapu kaydının şerhler hanesine işlenir.</li><li><b>5 yıl kuralı:</b> Tapu Kanunu m. 26’ya göre şerhten itibaren 5 yıl içinde satış yapılmazsa şerh tapu müdürlüğünce resen terkin edilir (silinir). Şerhin düşmesi sözleşmeyi geçersiz kılmaz, ama üçüncü kişilere karşı koruma biter. Süre dolmadan yeniden şerh istenebilir.</li></ul>
<h2>3. Satıcı tapuyu vermezse</h2>
<p>Geçerli bir satış vaadi sözleşmesi varsa ve alıcı kendi borcunu (ödemeyi) yerine getirmişse, <b>tapu iptal ve tescil davası</b> açılabilir. Mahkeme şartlar varsa tapunun alıcı adına tescilini kararlaştırabilir. Kural olarak bu talepte zamanaşımı 10 yıldır; şerh ve zilyetlik durumuna göre farklı sonuçlar doğabileceği için avukatınızla değerlendirin.</p>
<h2>4. Projeden (ön ödemeli) konut alırken</h2>
<p>Müteahhitten taksitle ya da teslimden önce ödeme yaparak konut alıyorsanız 6502 sayılı Tüketicinin Korunması Hakkında Kanun’un ön ödemeli konut satışı hükümleri devreye girer:</p>
<ul class="ticks"><li>Ön ödemeli konut satışı sözleşmesi, kat irtifakının alıcı adına tapuya tescili ya da noterde düzenleme şeklinde satış vaadi ile kurulur.</li><li>Yapı ruhsatı alınmadan bu sözleşme yapılamaz.</li><li>Tüketicinin 14 günlük cayma hakkı ve satıcının teminat yükümlülüğü gibi özel korumalar vardır.</li></ul>
<p>Projeden alım rehberimiz: ${B('topraktan-ve-lansman-fiyatiyla-daire-almak', 'topraktan ve lansman fiyatıyla daire almak')}.</p>
<h2>Sözleşmede mutlaka olması gerekenler</h2>
<ul class="ticks"><li>Taşınmazın tapu bilgileri (il, ilçe, mahalle, ada, parsel, bağımsız bölüm)</li><li>Satış bedeli, ödeme planı ve ödemenin banka yoluyla yapılacağı</li><li>Tapu devir tarihi ya da hangi şarta bağlı olduğu (ör. iskân, son taksit)</li><li>Teslim tarihi, gecikmede ne olacağı</li><li>Taşınmazın ipotek, haciz gibi kısıtlamalardan arındırılarak devredileceği</li><li>Tarafların şerh talebi</li></ul>
<h2>Masraf</h2>
<p>Satış vaadi için noter ücreti ve damga vergisi ödenir; tutar sözleşme bedeline göre değişir. Tapu harcı satış vaadinde değil, asıl tapu devrinde ödenir. Güncel alım masraflarını <a href="${TOOLS.tr}">tapu harcı ve alım maliyeti aracımızla</a> hesaplayabilirsiniz.</p>
<p>ACC HOMES’ta tapu devrinin hemen yapılamadığı satışlarda süreci noter, tapu ve banka ayağıyla birlikte planlıyoruz. ${WA('Sorunuz varsa WhatsApp’tan yazın')}.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_TBK, S_NOT, S_TMK, S_TK, S_TKHK)}`,
      faq: [
        ['Satış vaadi sözleşmesi noterde yapılmazsa geçerli mi?', 'Hayır. Taşınmaz satış vaadi noterde düzenleme şeklinde yapılmadıkça geçersizdir. Adi yazılı ya da sadece imzası onaylanmış sözleşmeyle tapu devri istenemez; taraflar yalnızca verdiklerini geri isteyebilir.'],
        ['Satış vaadi tapuya şerh edilmeli mi?', 'Zorunlu değil ama önerilir. Şerh, hakkı sonradan taşınmaz üzerinde hak kazanan herkese karşı ileri sürülebilir hale getirir.'],
        ['Satış vaadi şerhi ne kadar geçerli?', 'Şerhten itibaren 5 yıl içinde satış yapılmazsa şerh resen silinir. Sözleşme geçerliliğini korur ama üçüncü kişilere karşı koruma sona erer; süre dolmadan yeniden şerh istenebilir.'],
        ['Satıcı tapuyu vermezse ne yapılır?', 'Geçerli bir sözleşme varsa ve bedel ödendiyse tapu iptal ve tescil davası açılabilir.'],
      ],
    },
    en: {
      title: 'Promise to Sell Contracts in Turkey: Notary Form, Deed Annotation and the 5-Year Rule',
      seo: 'Turkish Promise to Sell Contract (Satış Vaadi) Explained',
      desc: 'Why a property promise to sell must be drawn up by a notary, what annotating it on the title deed protects, the 5-year rule and what to check when buying off-plan.',
      html: `
<p>When the title deed cannot be transferred immediately, for example off-plan or with instalments, the parties sign a <b>promise to sell</b> (satış vaadi). It does not transfer ownership; it gives the buyer the right to demand the transfer later.</p>
<h2>1. Form: drawn up by a notary</h2>
<p>Under the Turkish Code of Obligations (art. 237) and the Notary Law (arts. 60 and 89), a promise to sell real estate is valid only if the notary drafts it (“düzenleme şeklinde”). A private contract, an agency “protocol” or a contract with only notarised signatures is invalid; the parties can only reclaim what they paid.</p>
<h2>2. Annotation on the deed</h2>
<p>Under the Civil Code (art. 1009) the right can be annotated on the title deed, making it enforceable against anyone who later acquires rights over the property. Under the Title Deed Law (art. 26) the annotation is removed automatically if the sale is not completed within 5 years; it can be renewed.</p>
<h2>3. If the seller refuses to transfer</h2>
<p>With a valid contract and payment made, the buyer can sue for cancellation and registration of the title.</p>
<h2>4. Off-plan purchases</h2>
<p>Consumer law requires a building permit before a prepaid housing sale, and the contract is made either by registering the construction servitude to the buyer or by a notarised promise to sell. Consumers also have a 14-day withdrawal right and other protections.</p>
<h2>What the contract should include</h2>
<ul class="ticks"><li>Full deed details</li><li>Price, payment plan, payment through a bank</li><li>Transfer date or condition</li><li>Delivery date and late-delivery terms</li><li>Transfer free of mortgages and liens</li><li>Request for annotation</li></ul>
<p>${WA('Message us')} to plan a sale where the deed cannot be transferred at once.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_TBK, S_NOT, S_TMK, S_TK, S_TKHK)}`,
      faq: [
        ['Is a private promise to sell valid in Turkey?', 'No. It must be drawn up by a notary; otherwise the buyer can only reclaim the payment.'],
        ['How long does a deed annotation last?', 'Five years from annotation; if no sale takes place it is removed automatically, and it can be renewed.'],
      ],
    },
    ru: {
      title: 'Договор обещания продажи недвижимости в Турции: нотариус, шерх в тапу и правило 5 лет',
      seo: 'Договор обещания продажи (satış vaadi) в Турции',
      desc: 'Почему договор обещания продажи недвижимости оформляется только у нотариуса, что даёт запись в тапу, правило 5 лет и покупка на этапе строительства.',
      html: `
<p>Если тапу нельзя переоформить сразу (строительство, рассрочка), стороны заключают <b>договор обещания продажи</b> (satış vaadi). Он не передаёт собственность, а даёт право потребовать переоформления позже.</p>
<h2>Форма</h2>
<p>По ст. 237 Обязательственного кодекса и ст. 60, 89 Закона о нотариате договор действителен, только если его составил нотариус. Простой письменный договор или договор с заверенной подписью недействителен — можно лишь вернуть уплаченное.</p>
<h2>Запись (шерх) в тапу</h2>
<p>По ст. 1009 Гражданского кодекса право можно записать в тапу, и оно будет действовать против всех последующих приобретателей прав. Если сделка не состоится за 5 лет, запись удаляется автоматически; её можно обновить.</p>
<h2>Если продавец не переоформляет</h2>
<p>При действительном договоре и оплате можно подать иск о регистрации права собственности.</p>
<h2>Новостройки</h2>
<p>Без разрешения на строительство такой договор заключить нельзя; у покупателя есть 14 дней на отказ и другие гарантии.</p>
<p>${WA('Напишите нам')} — спланируем сделку вместе.</p>
${NOTE.ru}
<h2>Источники</h2>${SRC(S_TBK, S_NOT, S_TMK, S_TK)}`,
      faq: [['Действителен ли договор без нотариуса?', 'Нет, только нотариальный договор даёт право требовать переоформления тапу.']],
    },
  },

  // 4) Kapora
  {
    slug: 'kapora-geri-alinir-mi-ev-alim-satim', cat: 'hukuk', date: '2026-12-05', icon: '💸',
    tr: {
      title: 'Kapora Geri Alınır mı? Ev Alım Satımında Bağlanma Parası ve Cayma Parası (TBK 177–178)',
      seo: 'Ev Kaporası Geri Alınır mı? Bağlanma ve Cayma Parası',
      desc: 'Ev alırken verilen kapora hangi durumda iade edilir, hangi durumda yanar? Bağlanma parası, cayma parası, Yargıtay yaklaşımı, iade süresi ve güvenli kapora için 8 kural.',
      html: `
<p>Ev ya da villa alırken taraflar çoğu zaman tapuya gitmeden önce bir <b>kapora</b> üzerinde anlaşır. Alıcı evi ayırtmak, satıcı alıcının ciddiyetini görmek ister. Sorun, işlem gerçekleşmediğinde çıkar: “Kapora geri alınır mı, yanar mı, iki katı mı ödenir?” Cevap, ödemenin hukuken hangi nitelikte olduğuna bağlıdır.</p>
<h2>Kanunda “kapora” yoktur: iki ayrı kurum vardır</h2>
${TB(['', 'Bağlanma parası (TBK m. 177)', 'Cayma parası (TBK m. 178)'], [
  ['Amacı', 'Sözleşmenin yapıldığını kanıtlamak', 'Taraflara belli bir bedel karşılığında sözleşmeden dönme hakkı vermek'],
  ['Satış olursa', 'Satış bedelinden düşülür', 'Satış bedelinden düşülür'],
  ['Alıcı vazgeçerse', 'Kural olarak iade edilir; satıcı zararını ispat ederse mahsup edebilir', 'Alıcı verdiğini kaybeder'],
  ['Satıcı vazgeçerse', 'İade edilir; alıcı ayrıca zararını isteyebilir', 'Satıcı aldığının iki katını öder'],
  ['Ne zaman bu niteliktedir?', 'Sözleşmede aksi yazmıyorsa varsayılan budur', 'Ancak açıkça “cayma parası” olarak kararlaştırılmışsa'],
])}
<p>Yargıtay’ın yerleşik yaklaşımı şudur: Kapora olarak verilen para, açıkça cayma parası olarak kararlaştırıldığı ispat edilmedikçe <b>bağlanma parası</b> sayılır. Yani “kapora yanar” sözü kendiliğinden doğru değildir; satıcı paranın cayma parası olduğunu ispat etmek zorundadır. Yargıtay Hukuk Genel Kurulu’nun 2022 tarihli kararında da gönderilen peşinatın cayma parası olduğu ispat edilemediği için bağlanma parası sayılıp iadesine hükmedilmiştir.</p>
<h2>Tapu dışında yapılan sözleşmenin durumu</h2>
<p>Taşınmaz satışı tapuda, satış vaadi ise noterde düzenleme şeklinde yapılmadıkça geçerli değildir. Bu yüzden emlak ofisinde ya da taraflar arasında imzalanan bir kapora sözleşmesi, satışı yapmaya zorlamaz. Geçersiz bir sözleşmeyle verilen kapora ise <b>sebepsiz zenginleşme</b> hükümlerine göre geri istenir. TBK m. 82’ye göre bu talep, geri isteme hakkının öğrenildiği tarihten itibaren 2 yıl ve her halde ödemeden itibaren 10 yıl içinde zamanaşımına uğrar.</p>
<p class="note">Pratik sonuç: Adi sözleşmeye “kapora iade edilmez” yazılması, tek başına paranın yanacağı anlamına gelmez. Ama her dosya farklıdır; kesin değerlendirme için avukatınıza danışın.</p>
<h2>Hangi durumda kapora iade edilmeyebilir?</h2>
<ul class="ticks"><li>Sözleşmede paranın açıkça <b>cayma parası</b> olduğu yazılı ve alıcı gerekçesiz vazgeçmişse</li><li>Bağlanma parasında alıcı kusurlu olarak vazgeçmiş ve satıcı bu yüzden uğradığı <b>somut zararı</b> ispat etmişse (zarar kadar mahsup)</li><li>Taraflar ayrıca bir <b>cezai şart</b> kararlaştırmışsa</li></ul>
<h2>Güvenli kapora için 8 kural</h2>
<ol><li><b>Önce tapu kaydı ve takyidat.</b> Kapora vermeden önce mülkün satıcıya ait olduğunu, haciz ve ipotek durumunu kontrol edin.</li><li><b>Parayı tapu malikine ödeyin.</b> Ödeme, tapuda adı yazan kişinin kendi banka hesabına yapılsın; açıklamaya mülk bilgisi ve “kapora” yazın.</li><li><b>Niteliği yazın.</b> Sözleşmede paranın bağlanma parası mı, cayma parası mı olduğu açıkça yazsın.</li><li><b>Şartları yazın.</b> Kredi onayı, ekspertiz değeri, iskân ya da tapu günü gibi şartlar gerçekleşmezse kaporanın iade edileceği yazsın.</li><li><b>Tarih koyun.</b> Tapu devri için son tarih belirleyin.</li><li><b>Makul tutar.</b> Kapora genellikle satış bedelinin küçük bir yüzdesidir; büyük ödemeleri noterde satış vaadine ya da tapu gününe bırakın.</li><li><b>Kimlik ve yetki.</b> Vekâletle satılıyorsa vekâletnamenin satış yetkisi içerdiğini ve güncel olduğunu kontrol edin.</li><li><b>Yetkili emlak işletmesi.</b> Taşınmaz Ticareti Yetki Belgesi olan bir işletmeyle çalışın.</li></ol>
<h2>Kiralık evde kapora</h2>
<p>Kiralamada verilen kapora da kural olarak bağlanma parasıdır. Kira sözleşmesi imzalanırsa depozitodan ya da ilk kiradan düşülür. Kiracı gerekçesiz vazgeçerse ev sahibinin somut zararı (ör. kaçırılan kiracı) gündeme gelebilir. Kiralama rehberimiz: ${B('antalya-evimi-kiraya-vermek-istiyorum', 'Antalya’da evimi kiraya vermek istiyorum')}.</p>
<p>ACC HOMES’ta kapora, şartları ve iade koşulları yazılı bir protokolle, tapu malikinin hesabına ve tapu kontrollerinden sonra alınır. Ayrıntı için ${WA('bize yazın')}. Yetki Belgesi No: 0705041.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_TBK, S_HGK, S_TMK)}`,
      faq: [
        ['Ev alırken verilen kapora geri alınır mı?', 'Kural olarak evet. Kanunda aksi kararlaştırılmadıkça kapora bağlanma parası sayılır ve satış gerçekleşmezse iade edilir. Para ancak açıkça cayma parası olarak kararlaştırıldıysa ve alıcı vazgeçtiyse yanar.'],
        ['Satıcı vazgeçerse kaporanın iki katı ödenir mi?', 'Yalnızca para açıkça cayma parası olarak kararlaştırıldıysa. Bağlanma parasında satıcı kaporayı iade eder, alıcı ayrıca zararını isteyebilir.'],
        ['Kapora iadesi için süre var mı?', 'Geçersiz bir sözleşmeyle verilen kapora sebepsiz zenginleşme hükümleriyle istenir; öğrenmeden itibaren 2 yıl ve her halde 10 yıl zamanaşımı vardır.'],
        ['Kapora kime ödenmeli?', 'Tapuda adı yazan malikin kendi banka hesabına, açıklamasıyla birlikte. Elden ödeme ve üçüncü kişilere ödeme risklidir.'],
      ],
    },
    en: {
      title: 'Can You Get a Property Deposit Back in Turkey? Earnest Money vs Forfeit Money',
      seo: 'Property Deposit (Kapora) Refunds in Turkey Explained',
      desc: 'When a deposit (kapora) paid for a Turkish property is refunded and when it is lost: earnest money vs forfeit money under the Code of Obligations, court practice and 8 rules for a safe deposit.',
      html: `
<p>Buyers often pay a <b>kapora</b> (deposit) before the title deed day. If the sale falls through, whether you get it back depends on its legal nature.</p>
${TB(['', 'Earnest money (art. 177)', 'Forfeit money (art. 178)'], [
  ['Purpose', 'Proof that a contract exists', 'Right to withdraw for a price'],
  ['If the buyer withdraws', 'Refunded as a rule; seller may offset proven loss', 'Buyer loses it'],
  ['If the seller withdraws', 'Refunded; buyer may claim loss', 'Seller pays double'],
  ['When does it apply?', 'Default, unless agreed otherwise', 'Only if expressly agreed'],
])}
<p>Turkish courts treat a deposit as earnest money unless the seller proves it was expressly agreed as forfeit money. A private sale contract for real estate is also not binding; a deposit paid under it can be reclaimed as unjust enrichment within 2 years of learning of the claim and at most 10 years from payment.</p>
<h2>8 rules for a safe deposit</h2>
<ol><li>Check the deed and encumbrances first.</li><li>Pay the registered owner’s own bank account.</li><li>State in writing whether it is earnest or forfeit money.</li><li>Write refund conditions (mortgage approval, valuation, permit).</li><li>Set a completion deadline.</li><li>Keep the amount modest.</li><li>Check any power of attorney.</li><li>Work with a licensed agency (ACC HOMES licence no. 0705041).</li></ol>
<p>${WA('Message us')} with any questions.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_TBK, S_HGK)}`,
      faq: [
        ['Is a property deposit refundable in Turkey?', 'As a rule, yes. Unless expressly agreed as forfeit money, a deposit is earnest money and is refunded if the sale does not happen.'],
        ['Does the seller pay double if they withdraw?', 'Only if the deposit was expressly agreed as forfeit money.'],
      ],
    },
    ru: {
      title: 'Можно ли вернуть задаток (капору) при покупке недвижимости в Турции',
      seo: 'Задаток (kapora) при покупке жилья в Турции',
      desc: 'Когда задаток за недвижимость в Турции возвращается, а когда теряется: ст. 177 и 178 Обязательственного кодекса, практика судов и 8 правил безопасного задатка.',
      html: `
<p>Перед сделкой покупатель часто вносит <b>капору</b>. Вернут ли её, если сделка сорвалась, зависит от юридической природы платежа.</p>
${TB(['', 'Задаток-подтверждение (ст. 177)', 'Отступные (ст. 178)'], [
  ['Если отказался покупатель', 'Как правило, возвращается', 'Покупатель теряет сумму'],
  ['Если отказался продавец', 'Возвращается', 'Продавец платит в двойном размере'],
  ['Когда применяется', 'По умолчанию', 'Только если прямо оговорено'],
])}
<p>Суды считают капору задатком-подтверждением, пока продавец не докажет, что стороны прямо договорились об отступных. Частный договор купли-продажи недвижимости не обязывает к сделке; уплаченное по нему можно вернуть в течение 2 лет с момента, когда стало известно о праве, но не позднее 10 лет.</p>
<h2>Правила</h2>
<ol><li>Сначала проверьте тапу и обременения.</li><li>Платите на счёт собственника по тапу.</li><li>Укажите письменно характер платежа.</li><li>Пропишите условия возврата.</li><li>Работайте с лицензированным агентством (ACC HOMES, лицензия 0705041).</li></ol>
<p>${WA('Напишите нам')}.</p>
${NOTE.ru}
<h2>Источники</h2>${SRC(S_TBK, S_HGK)}`,
      faq: [['Возвращается ли капора?', 'Как правило, да, если она не была прямо оговорена как отступные.']],
    },
  },

  // 5) Miras kalan ev
  {
    slug: 'miras-kalan-ev-nasil-satilir', cat: 'hukuk', date: '2026-12-05', icon: '🏛️',
    tr: {
      title: 'Miras Kalan Ev Nasıl Satılır? 2026 Adım Adım: Veraset İlamı, İntikal, Vergi ve Anlaşmazlık',
      seo: 'Miras Kalan Ev Nasıl Satılır? 2026 Rehberi',
      desc: 'Miras kalan evin satışı adım adım: mirasçılık belgesi, veraset ve intikal vergisi (2026 istisnası 2.907.136 TL), tapuda intikal, mirasçılar anlaşamazsa ne olur, satışta vergi.',
      html: `
<p>Miras kalan bir evi satmak, sıradan bir satıştan iki adım uzundur: önce evin mirasçılar adına tapuya geçmesi (intikal), sonra mirasçıların birlikte satış kararı vermesi gerekir. Aşağıda süreci 2026 rakamlarıyla, sırasıyla anlattık.</p>
<h2>Kısaca süreç</h2>
<ol><li>Mirasçılık belgesi (veraset ilamı) alınır.</li><li>Veraset ve intikal vergisi beyannamesi verilir.</li><li>Ev tapuda mirasçılar adına intikal ettirilir.</li><li>Mirasçılar satışa karar verir; satış normal tapu işlemiyle yapılır.</li></ol>
<h2>1. Mirasçılık belgesi</h2>
<p>Mirasçıları ve paylarını gösteren belgedir. Noterden ya da sulh hukuk mahkemesinden alınır. Vasiyetname varsa ya da mirasçılık konusunda uyuşmazlık varsa mahkeme yolu gerekir.</p>
<h2>2. Veraset ve intikal vergisi (2026)</h2>
<p>Miras kalan mal, istisna haddinin altında kalsa bile <b>beyanname verilmesi gerekir</b>. Beyanname, ölüm Türkiye’de olduysa ve mirasçı Türkiye’deyse ölüm tarihinden itibaren <b>4 ay</b>, mirasçı yurt dışındaysa <b>6 ay</b> içinde verilir.</p>
${TB(['2026 istisnası', 'Tutar'], [
  ['Çocuklar (evlatlıklar dahil) ve eşin her birine düşen pay için', '2.907.136 TL'],
  ['Eş tek mirasçıysa', '5.817.845 TL'],
  ['Bağış gibi ivazsız intikaller', '66.935 TL'],
])}
${TB(['Matrah (istisnadan sonra kalan)', 'Veraset oranı'], [
  ['İlk 3.000.000 TL', '%1'], ['Sonraki 7.000.000 TL', '%3'], ['Sonraki 15.000.000 TL', '%5'], ['Sonraki 30.000.000 TL', '%7'], ['55.000.000 TL’yi aşan kısım', '%10'],
])}
<p>Örnek: Değeri 6.000.000 TL olan bir ev iki çocuğa eşit kaldıysa, her birine düşen 3.000.000 TL’lik payın 2.907.136 TL’si istisnadır. Kalan yaklaşık 92.864 TL üzerinden %1 vergi, yani kişi başı yaklaşık 929 TL ödenir. Vergide esas alınan değer ve kesin tutar vergi dairesinde belirlenir; mali müşavirinizle hesaplayın.</p>
<h2>3. Tapuda intikal</h2>
<p>Mirasçılık belgesi ve vergi dairesinden alınan ilişik kesme yazısıyla Web Tapu’dan başvurulur. Miras yoluyla intikalde satıştaki gibi yüzde üzerinden tapu harcı alınmaz; döner sermaye bedeli ödenir. Emlak vergisi borcu varsa kapatılmalıdır.</p>
<p>İntikal genellikle <b>elbirliği mülkiyeti</b> olarak tescil edilir. Bu, mirasçıların evin belirli bir parçasına değil, tamamına birlikte sahip olduğu anlamına gelir.</p>
<h2>4. Satış: mirasçılar anlaşıyorsa</h2>
<p>Elbirliği mülkiyetinde satış için <b>tüm mirasçıların oybirliği</b> gerekir. Herkes tapuda hazır bulunur ya da noterden satış yetkili vekâlet verir. Satış normal bir satış gibidir: tapu harcı alıcı ve satıcı için %2’şer, toplam %4. Satıcı payını mirasçılar kendi payları oranında öder.</p>
<p><b>Değer artış kazancı vergisi:</b> Gelir Vergisi Kanunu mükerrer m. 80’e göre değer artışı kazancı, ivazsız olarak edinilen malların satışını kapsamaz. Bu yüzden miras yoluyla edinilen bir evin satışında kural olarak değer artış kazancı vergisi doğmaz. Durumunuzu satıştan önce mali müşavirinizle teyit edin.</p>
<h2>5. Mirasçılar anlaşamıyorsa</h2>
<ul class="ticks"><li><b>Paylı mülkiyete geçiş:</b> Kadastro Kanunu Ek 3 uyarınca bir mirasçının talebiyle elbirliği mülkiyeti paylı mülkiyete dönüştürülebilir. İtiraz olmazsa ve belirlenen sürede paylaşma davası açılmazsa her mirasçı kendi payıyla tapuya yazılır. Paylı mülkiyette her mirasçı kendi payını satabilir; ancak diğer paydaşların önalım hakkı vardır.</li><li><b>Ortaklığın giderilmesi (izale-i şuyu) davası:</b> Anlaşma olmazsa sulh hukuk mahkemesinde dava açılır. Ev aynen bölünemiyorsa satışla ortaklık giderilir. Ağustos 2026’da yürürlüğe giren düzenlemeyle bu satışlarda ilk ihale yalnızca mirasçılar (paydaşlar) arasında ve değerin %100’ü üzerinden yapılıyor. Dava ve ihale süreci uzun ve masraflı olabileceği için önce uzlaşma denenmelidir.</li></ul>
<h2>Satışa hazırlık: değeri doğru belirlemek</h2>
<p>Mirasçılar arasında en sık anlaşmazlık fiyattadır. Bağımsız bir emsal analizi, herkesin aynı veriyle konuşmasını sağlar. ${B('evimi-satarken-dogru-fiyat-nasil-belirlenir', 'Evimi satarken doğru fiyat nasıl belirlenir')} yazımızda yöntemi anlattık. ACC HOMES olarak mirasçılara ücretsiz emsal analizi hazırlıyor, satış ve tapu sürecini tüm mirasçılarla, gerekirse yurt dışındaki mirasçılarla vekâletle yürütüyoruz. ${WA('WhatsApp’tan yazın')}.</p>
<h2>Yabancı mirasçılar</h2>
<p>Yabancı ülkeden alınan mirasçılık belgesi Türkiye’de apostil ya da konsolosluk onayı ve yeminli Türkçe tercüme ile kullanılabilir; bazı durumlarda Türk mahkemesinde tanıma gerekebilir. Vekâletle satış mümkündür.</p>
${NOTE.tr}
<h2>Kaynaklar</h2>${SRC(S_VIV, S_MIR, S_ELB, S_TMK, S_GVK, S_HALK)}`,
      faq: [
        ['Miras kalan ev intikal yapılmadan satılabilir mi?', 'Hayır. Önce mirasçılık belgesi alınır, veraset ve intikal vergisi beyannamesi verilir ve ev tapuda mirasçılar adına intikal ettirilir; satış bundan sonra yapılır.'],
        ['2026’da veraset vergisi istisnası ne kadar?', 'Çocuklar ve eşin her birine düşen pay için 2.907.136 TL; eş tek mirasçıysa 5.817.845 TL. İstisnanın altında kalınsa bile beyanname verilmelidir.'],
        ['Mirasçılardan biri satışa razı olmazsa ne olur?', 'Elbirliği mülkiyetinde satış için oybirliği gerekir. Paylı mülkiyete geçilebilir ya da sulh hukuk mahkemesinde ortaklığın giderilmesi davası açılabilir.'],
        ['Miras kalan evi satarken vergi ödenir mi?', 'Satışta tapu harcı (satıcı payı %2) ödenir. Gelir Vergisi Kanunu’na göre ivazsız edinilen malların satışı değer artışı kazancı kapsamında değildir; kesin durum için mali müşavire danışın.'],
      ],
    },
    en: {
      title: 'How to Sell an Inherited Home in Turkey (2026): Certificate of Inheritance, Tax and Title Transfer',
      seo: 'Selling an Inherited Property in Turkey: 2026 Guide',
      desc: 'Step by step: certificate of inheritance, inheritance tax (2026 exemption TRY 2,907,136 per child or spouse), registering the heirs on the deed, selling when heirs disagree, and taxes on sale.',
      html: `
<p>Selling an inherited home in Turkey takes two extra steps: the property must first be registered to the heirs, and the heirs must then agree to sell.</p>
<h2>Steps</h2>
<ol><li>Certificate of inheritance (veraset ilamı) from a notary or civil court.</li><li>Inheritance tax return: within 4 months of death if the heir is in Turkey, 6 months if abroad. A return is required even below the exemption.</li><li>Registration of the heirs on the deed (intikal): no percentage deed fee, only the revolving fund fee.</li><li>Sale with the consent of all heirs.</li></ol>
<h2>2026 inheritance tax</h2>
${TB(['Exemption', 'Amount'], [['Per share of each child or spouse', 'TRY 2,907,136'], ['Spouse as sole heir', 'TRY 5,817,845']])}
${TB(['Taxable amount', 'Rate'], [['First TRY 3,000,000', '1%'], ['Next TRY 7,000,000', '3%'], ['Next TRY 15,000,000', '5%'], ['Next TRY 30,000,000', '7%'], ['Above TRY 55,000,000', '10%']])}
<h2>When heirs disagree</h2>
<p>Heirs usually hold the property jointly, so all must agree to sell. One heir can ask the land registry to convert joint ownership to shared ownership, after which each can sell their share (others have pre-emption rights). Otherwise a court can order partition by sale; under a rule in force since August 2026, the first auction is held among the co-owners only, at 100% of the value.</p>
<h2>Tax on sale</h2>
<p>The usual 2% deed fee applies to the sellers. Under the Income Tax Law, capital gains tax does not apply to property acquired without consideration, such as by inheritance; confirm with an accountant.</p>
<p>Foreign heirs can use a foreign certificate with an apostille and sworn translation; the sale can be done by power of attorney. ${WA('Contact us')} for a free valuation for heirs.</p>
${NOTE.en}
<h2>Sources</h2>${SRC(S_VIV, S_MIR, S_ELB, S_GVK)}`,
      faq: [
        ['Can heirs sell before registering the inheritance?', 'No. The property must first be registered to the heirs on the title deed.'],
        ['Is there capital gains tax on selling an inherited home in Turkey?', 'As a rule no, because property acquired by inheritance is outside the capital gains provisions. Confirm with an accountant.'],
      ],
    },
    ru: {
      title: 'Как продать унаследованную квартиру в Турции (2026): наследство, налог и тапу',
      seo: 'Продажа унаследованной недвижимости в Турции',
      desc: 'По шагам: свидетельство о наследстве, налог на наследство (льгота 2026 — 2 907 136 TRY на долю ребёнка или супруга), переоформление тапу, если наследники не согласны.',
      html: `
<p>Перед продажей наследственного жилья его нужно переоформить на наследников, а затем получить согласие всех.</p>
<ol><li>Свидетельство о наследстве у нотариуса или в суде.</li><li>Декларация по налогу на наследство: 4 месяца (6 — если наследник за границей). Подаётся даже ниже льготы.</li><li>Переоформление тапу на наследников: без процентной пошлины, только сбор управления.</li><li>Продажа с согласия всех наследников.</li></ol>
${TB(['Льгота 2026', 'Сумма'], [['На долю ребёнка или супруга', '2 907 136 TRY'], ['Супруг — единственный наследник', '5 817 845 TRY']])}
<h2>Если наследники не согласны</h2>
<p>Совместную собственность можно перевести в долевую, и каждый сможет продать долю. Иначе суд назначает раздел через продажу; с августа 2026 года первые торги проводятся только среди совладельцев по 100% стоимости.</p>
<p>Иностранные наследники используют свидетельство с апостилем и переводом; продажа возможна по доверенности. ${WA('Напишите нам')}.</p>
${NOTE.ru}
<h2>Источники</h2>${SRC(S_VIV, S_ELB, S_GVK)}`,
      faq: [['Нужно ли платить налог на прирост при продаже наследства?', 'Как правило, нет: имущество, полученное безвозмездно, не облагается этим налогом. Уточните у бухгалтера.']],
    },
  },
];
