// 14.12.2026: Tapu takyidatı rehberi — şerh, beyan, rehin ve imzadan önce 4 soru (TR/EN/RU; diğer diller çeviri belleğinden).
// Kaynak: Caner'in 14.12.2026 tarihli "Tapu Kontrol Rehberi" carousel'i ve açıklama metni; Web Tapu bilgisi TKGM kılavuzları.
const B = (s, t) => `<a href="{{URL:blog}}${s}/">${t}</a>`;
const WA = (t) => `<a href="{{WA}}" target="_blank" rel="noopener">${t}</a>`;
const L = (u, t) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${t}</a></li>`;
const FIG = (f, alt) => `<figure class="pressfig" style="max-width:420px"><img src="/img/blog/${f}.webp" alt="${alt}" width="720" height="900" loading="lazy"><figcaption>${alt}</figcaption></figure>`;
const SRC = (...a) => `<ol class="nsources">${a.join('')}</ol>`;
const TB = (head, rows) => `<div class="tblw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const S_WT = L('https://webtapu.tkgm.gov.tr', 'Tapu ve Kadastro Genel Müdürlüğü, Web Tapu');
const S_KLV = L('https://www.tkgm.gov.tr/tapu-db/webtapu', 'TKGM, Web Tapu kullanım kılavuzları');

export const POSTS32 = [
  {
    slug: 'tapu-takyidati-nedir-serh-beyan-rehin-nasil-okunur', cat: 'hukuk', date: '2026-12-14', icon: '📜',
    tr: {
      title: 'Tapu Takyidatı Nedir? Şerh, Beyan ve Rehin Nasıl Okunur',
      seo: 'Tapu Takyidatı Nedir? Şerh, Beyan, Rehin Nasıl Okunur',
      desc: 'Ev almadan önce tapu kaydını nasıl kontrol edersiniz? Takyidat belgesi nereden alınır, şerh, beyan ve rehin ne anlama gelir, imzadan önce sorulacak 4 soru.',
      html: `
<p>Tapu senedi bir mülkün kime ait olduğunu, ada ve parselini, niteliğini gösterir. Ama bir alıcının asıl bilmesi gerekenler senette yazmaz. Taşınmaz üzerindeki <b>şerh, beyan ve rehinlerin</b> tamamına <b>tapu takyidatı</b> denir ve bu bilgiler yalnızca <b>güncel tapu kaydında</b> görünür.</p>
<p>Antalya’da bir daire, villa ya da arsa almadan önce bu kaydı okumak, satın alma sürecinin en önemli adımlarından biri. Bu rehberde takyidat belgesinin nereden alındığını, üç bölümün ne anlama geldiğini ve imzadan önce sorulacak dört soruyu anlatıyoruz.</p>
<h2>Kısaca</h2>
<ul>
<li><b>Tapu takyidatı:</b> Taşınmaz üzerindeki şerh, beyan ve rehinlerin (ipotek) tamamı.</li>
<li><b>Nerede görünür:</b> Senette değil, güncel tapu kaydında. Malik bu kaydı Web Tapu’dan PDF olarak alabilir.</li>
<li><b>Şerhler:</b> Haklar ve kısıtlar; satış vaadi, kira, dava, ihtiyati tedbir, haciz, aile konutu.</li>
<li><b>Beyanlar:</b> Bilgi notları; yönetim planı, riskli yapı, afet, kentsel dönüşüm, sit alanı.</li>
<li><b>Rehinler:</b> Borç teminatı; banka ipoteği, konut kredisi, şahıs ya da satıcı lehine ipotek.</li>
</ul>
${FIG('tapu-takyidat-nedir', 'Tapu senedi ve güncel tapu kaydı: şerhler, beyanlar ve rehinler kayıtta görünür')}
<h2>Takyidat belgesi nereden alınır</h2>
<p>Güncel kayıt, Tapu ve Kadastro Genel Müdürlüğü’nün <b>Web Tapu</b> sisteminden alınır. Malik e-Devlet bilgileriyle Web Tapu’ya girer ve <b>tapu kayıt belgesini</b> sayfa düzeninde PDF olarak indirir. Bu belgede haciz, ipotek, şerh, beyan ve irtifak bilgileri yer alır.</p>
<p>Alıcı belgeyi kendisi alamaz; iki yol vardır:</p>
<ul>
<li><b>Satıcıdan güncel PDF isteyin.</b> Tarihi bugüne ya da düne ait olsun; eski bir belge sonradan eklenen bir haczi göstermez.</li>
<li><b>Yetki isteyin.</b> Malik Web Tapu üzerinden alıcıya ya da emlak ofisine taşınmazı görüntüleme yetkisi verebilir.</li>
</ul>
<p>Yabancı malikler için Web Tapu’nun ayrı bir yabancı portalı vardır. Belge Türkçedir; yabancı alıcılara kaydı kendi dillerinde açıklıyoruz.</p>
<h2>1. Şerhler: haklar ve kısıtlar</h2>
${FIG('tapu-takyidat-serhler', 'Şerhler: satış vaadi, kira, dava, ihtiyati tedbir, haciz, aile konutu, vekaletle satılamaz')}
<p>Şerh, taşınmaz üzerindeki bir hakkı ya da kısıtı herkese karşı ileri sürülebilir hale getirir. Bir şerh varsa ne olduğunu ve satıştan önce nasıl kaldırılacağını netleştirin.</p>
${TB(['Şerh', 'Alıcı için anlamı'], [
  ['Satış vaadi', 'Mülk başka birine satılmak üzere söz verilmiş olabilir. Ayrıntı: ' + B('satis-vaadi-sozlesmesi-ve-tapuya-serh', 'satış vaadi sözleşmesi ve tapuya şerh')],
  ['Kira', 'Kiracının hakkı yeni malike karşı da geçerlidir; kiracılı alıyorsanız sözleşmeyi görün.'],
  ['Dava', 'Mülk üzerinde süren bir dava var; sonucu mülkiyeti etkileyebilir.'],
  ['İhtiyati tedbir', 'Mahkeme satış ve devri durdurmuş olabilir.'],
  ['Haciz', 'Malikin borcu için konmuştur; satıştan önce borç ödenip haciz kaldırılmalı.'],
  ['Aile konutu', 'Satış için malikin eşinin açık rızası gerekir.'],
  ['Vekaletle satılamaz', 'Malikin talebiyle konur; satış vekil eliyle yapılamaz, malik bizzat bulunmalı.'],
])}
<h2>2. Beyanlar: bilgi notları</h2>
${FIG('tapu-takyidat-beyanlar', 'Beyanlar: yönetim planı, riskli yapı, afete maruz bölge, kentsel dönüşüm, sit alanı, kıyı kenar çizgisi')}
<p>Beyanlar taşınmazla ilgili bilgi notlarıdır; kamu kurumlarının kayıtları da bu bölüme işlenebilir. Bir beyan satışı her zaman engellemez, ama mülkün değerini ve kullanımını etkileyebilir.</p>
<ul>
<li><b>Yönetim planı:</b> Sitedeki ortak kuralları belirler; kısa dönem kiralama, evcil hayvan, ortak alan kullanımı gibi konuları okuyun.</li>
<li><b>Riskli yapı, afete maruz bölge, kentsel dönüşüm alanı:</b> Yapının yıkım ya da yenileme sürecine girebileceğini gösterir.</li>
<li><b>Sit / koruma alanı, kıyı kenar çizgisi:</b> Tadilat ve yapılaşmada ek izinler ve sınırlar getirir.</li>
<li><b>Yapı kayıt belgesi:</b> İmar barışı kapsamında kayıt altına alınmış bir aykırılık olduğunu gösterir.</li>
<li><b>İmar uygulaması (18. madde):</b> Parselin imar uygulaması ile oluştuğunu ya da uygulamaya konu olduğunu gösterir.</li>
</ul>
<h2>3. Rehinler: borç teminatı</h2>
${FIG('tapu-takyidat-rehinler', 'Rehinler: banka ipoteği, konut kredisi, şahıs ya da satıcı lehine ipotek, üst sınır ipoteği')}
<p>Taşınmaz bir borcun teminatı olarak gösterildiyse ipotek burada görünür: banka ipoteği, konut kredisi, ticari kredi teminatı, şahıs, satıcı, TOKİ ya da kooperatif lehine ipotek, üst sınır ipoteği, ipotekli borç senedi.</p>
<p>İpotekli bir mülk satılabilir; önemli olan ipoteğin <b>satış günü nasıl kapatılacağının</b> baştan planlanmasıdır. Bankadan güncel borç bakiyesi alınır, borç tapu günü ödenir ve ipotek kaldırılır; ödeme sırasını yazılı olarak netleştirin.</p>
<h2>İmzadan önce 4 soru</h2>
${FIG('tapu-takyidat-imzadan-once-4-soru', 'İmzadan önce 4 soru: şerh, beyan, ipotek ve aidat borcu')}
<ol>
<li><b>Kayıtta şerh var mı, varsa ne?</b> Kaldırılması gerekiyorsa kimin, ne zaman kaldıracağını yazılı hale getirin.</li>
<li><b>Beyanlar bölümünde imar ya da afet notu var mı?</b> Varsa belediyeden imar durumunu da kontrol edin.</li>
<li><b>İpotek varsa kapanış nasıl yapılacak?</b> Banka yazısı, ödeme sırası ve tapu günü birlikte planlanmalı.</li>
<li><b>Aidat ya da ek ödeme borcu var mı?</b> Bu borçlar tapu kaydında görünmez; site yönetiminden yazılı teyit alın.</li>
</ol>
<p>Dört sorunun cevabı netse imzaya hazırsınız. Kayıtta geçen terimler için ${B('tapu-terimleri-sozlugu', 'tapu terimleri sözlüğümüze')}, satın alma masrafları için ${B('ev-alirken-tapu-harci-ve-masraflar-2026', 'tapu harcı ve masraflar yazımıza')} bakabilirsiniz.</p>
<h2>ACC HOMES ile tapu kaydını birlikte okuyalım</h2>
<p>Antalya’da almayı düşündüğünüz daire, villa ya da arsanın tapu kaydını alımdan önce birlikte inceleyelim. Şerh, beyan ve ipotek varsa ne anlama geldiğini ve satıştan önce ne yapılması gerektiğini açıkça anlatırız. ${WA('WhatsApp’tan yazın')}.</p>
<p><small>Bu yazı genel bilgilendirme amaçlıdır; hukuki görüş yerine geçmez. Davalı, hacizli ya da tedbirli mülklerde bir avukattan görüş almanızı öneririz.</small></p>
<h2>Kaynaklar</h2>
${SRC(S_WT, S_KLV)}`,
      faq: [
        ['Tapu takyidatı nedir?', 'Taşınmaz üzerindeki şerh, beyan ve rehinlerin (ipotek) tamamıdır. Bu bilgiler tapu senedinde değil, güncel tapu kaydında görünür.'],
        ['Tapu takyidat belgesi nereden alınır?', 'Malik, e-Devlet bilgileriyle Web Tapu’ya girerek tapu kayıt belgesini PDF olarak alabilir ya da alıcıya Web Tapu üzerinden görüntüleme yetkisi verebilir. Belge tapu müdürlüğünden de alınabilir.'],
        ['Şerhli ev alınır mı?', 'Şerhin türüne bağlıdır. Kira şerhi gibi bazıları satışı engellemez; haciz veya ihtiyati tedbir ise satıştan önce kaldırılmalıdır. Her şerhin ne olduğunu ve nasıl kaldırılacağını işlemden önce netleştirin.'],
        ['İpotekli ev satılabilir mi?', 'Evet. Borç tapu günü ödenip ipotek kaldırılarak satış yapılabilir; banka yazısı ve ödeme sırası önceden planlanmalıdır.'],
        ['Aidat borcu tapuda görünür mü?', 'Hayır. Aidat ve ek ödeme borçları tapu kaydında yer almaz; site yönetiminden yazılı olarak teyit edilmelidir.'],
      ],
    },
    en: {
      title: 'Turkish Title Deed Annotations: How to Read Şerh, Beyan and Mortgages',
      seo: 'Title Deed Annotations in Turkey: Şerh, Beyan, Mortgage',
      desc: 'How to check a Turkish title deed record before buying in Antalya: where to get it, what annotations (şerh), notes (beyan) and mortgages mean, and 4 questions to ask.',
      html: `
<p>A Turkish title deed (tapu) shows who owns a property, its plot details and its type. What a buyer really needs to know is not printed on it. All the <b>annotations (şerh), notes (beyan) and mortgages</b> on a property are called <b>tapu takyidatı</b>, and they appear only in the <b>current title record</b>.</p>
<p>Reading this record is one of the most important steps before buying a flat, villa or land in Antalya. This guide explains where to get it, what its three sections mean and the four questions to ask before signing.</p>
<h2>In short</h2>
<ul>
<li><b>Tapu takyidatı:</b> all annotations, notes and mortgages registered on a property.</li>
<li><b>Where it appears:</b> not on the deed, but in the current title record. The owner can download it as a PDF from Web Tapu.</li>
<li><b>Annotations (şerh):</b> rights and restrictions, such as a promise to sell, a lease, a lawsuit, an injunction, a seizure or a family home.</li>
<li><b>Notes (beyan):</b> information such as the management plan, risky building, disaster area, urban renewal or protected site.</li>
<li><b>Mortgages (rehin):</b> security for a debt, such as a bank mortgage, a home loan or a mortgage in favour of a private person or the seller.</li>
</ul>
<h2>Where to get the title record</h2>
<p>The current record comes from <b>Web Tapu</b>, the online system of the Land Registry (TKGM). The owner logs in and downloads the <b>title record document</b> as a PDF. It lists seizures, mortgages, annotations, notes and easements.</p>
<p>A buyer cannot download it directly. There are two ways:</p>
<ul>
<li><b>Ask the seller for a current PDF.</b> It should be dated today or yesterday; an old copy will not show a seizure added since.</li>
<li><b>Ask for access.</b> Through Web Tapu, the owner can authorise the buyer or an estate agency to view the property.</li>
</ul>
<p>Web Tapu has a separate portal for foreign owners. The document is in Turkish; we explain the record to foreign buyers in their own language.</p>
<h2>1. Annotations (şerh): rights and restrictions</h2>
<p>An annotation makes a right or restriction on the property enforceable against everyone. If there is one, find out what it is and how it will be removed before the sale.</p>
${TB(['Annotation', 'What it means for a buyer'], [
  ['Promise to sell', 'The property may already have been promised to someone else.'],
  ['Lease', 'The tenant’s right also binds the new owner; if you buy with a tenant, see the lease.'],
  ['Lawsuit', 'A court case concerns the property; its outcome may affect ownership.'],
  ['Injunction', 'A court may have stopped any sale or transfer.'],
  ['Seizure (haciz)', 'Registered for the owner’s debt; the debt must be paid and the seizure lifted before the sale.'],
  ['Family home', 'The sale needs the explicit consent of the owner’s spouse.'],
  ['No sale by power of attorney', 'Registered at the owner’s request; the owner must attend the sale in person.'],
])}
<h2>2. Notes (beyan): information</h2>
<p>Notes give information about the property; public authorities can also register records here. A note does not always prevent a sale, but it can affect value and use.</p>
<ul>
<li><b>Management plan:</b> the complex’s shared rules; read it for short-term letting, pets and shared areas.</li>
<li><b>Risky building, disaster area, urban renewal area:</b> the building may go through demolition or renewal.</li>
<li><b>Protected site, coastal line:</b> extra permits and limits for renovation and building.</li>
<li><b>Building registration certificate (yapı kayıt belgesi):</b> a non-conformity registered under the zoning amnesty.</li>
<li><b>Zoning application (Article 18):</b> the plot was formed by, or is subject to, a zoning land readjustment.</li>
</ul>
<h2>3. Mortgages (rehin): security for a debt</h2>
<p>If the property secures a debt, the mortgage appears here: a bank mortgage, a home loan, commercial loan security, a mortgage in favour of a private person, the seller, TOKİ or a cooperative, a maximum-amount mortgage or a mortgage note.</p>
<p>A mortgaged property can be sold; what matters is planning <b>how the mortgage will be closed on the day of sale</b>. The bank gives the current balance, the debt is paid on the title transfer day and the mortgage is lifted; agree the payment order in writing.</p>
<h2>4 questions before you sign</h2>
<ol>
<li><b>Is there an annotation on the record, and what is it?</b> If it must be removed, put in writing who removes it and when.</li>
<li><b>Is there a zoning or disaster note under notes?</b> If so, also check the zoning status with the municipality.</li>
<li><b>If there is a mortgage, how will it be closed?</b> Plan the bank letter, payment order and transfer day together.</li>
<li><b>Are there unpaid maintenance fees or extra payments?</b> These do not appear on the title record; get written confirmation from the complex management.</li>
</ol>
<p>If all four answers are clear, you are ready to sign. See our ${B('tapu-terimleri-sozlugu', 'glossary of title deed terms')} and our guide to ${B('ev-alirken-tapu-harci-ve-masraflar-2026', 'title deed fees and buying costs')}.</p>
<h2>Read the title record with ACC HOMES</h2>
<p>Before you buy a flat, villa or land in Antalya, let us read its title record with you. If there is an annotation, a note or a mortgage, we explain what it means and what must happen before the sale. ${WA('Message us on WhatsApp')}.</p>
<p><small>This article is general information, not legal advice. For properties with a lawsuit, seizure or injunction we recommend consulting a lawyer.</small></p>
<h2>Sources</h2>
${SRC(S_WT, S_KLV)}`,
      faq: [
        ['What is tapu takyidatı?', 'All annotations (şerh), notes (beyan) and mortgages registered on a property in Turkey. They appear in the current title record, not on the title deed.'],
        ['How do I get the title record?', 'The owner downloads it as a PDF from Web Tapu, or authorises the buyer to view the property there. It can also be obtained from the land registry office.'],
        ['Can I buy a property with an annotation?', 'It depends on the annotation. A lease does not prevent a sale; a seizure or injunction must be removed first. Clarify each annotation before the sale.'],
        ['Can a mortgaged property be sold?', 'Yes. The debt is paid and the mortgage lifted on the transfer day; the bank letter and payment order should be planned in advance.'],
        ['Do unpaid maintenance fees appear on the title record?', 'No. Confirm them in writing with the complex management.'],
      ],
    },
    ru: {
      title: 'Обременения в тапу: как читать шерхи, беяны и ипотеку',
      seo: 'Обременения в тапу: шерх, беян, ипотека — как проверить',
      desc: 'Как проверить запись в тапу перед покупкой в Анталии: где получить выписку, что означают шерхи, беяны и ипотека, и 4 вопроса перед подписанием.',
      html: `
<p>Тапу (свидетельство о праве собственности) показывает, кому принадлежит объект, его участок и назначение. Но главное для покупателя в нём не написано. Все <b>шерхи (отметки), беяны (пометки) и залоги</b> на объекте называются <b>«тапу такйидаты»</b>, и они видны только в <b>актуальной выписке из реестра</b>.</p>
<p>Проверка этой выписки — один из важнейших шагов перед покупкой квартиры, виллы или участка в Анталии. В этом гиде — где получить выписку, что означают три её раздела и четыре вопроса перед подписанием.</p>
<h2>Коротко</h2>
<ul>
<li><b>Тапу такйидаты:</b> все шерхи, беяны и залоги (ипотека) на объекте.</li>
<li><b>Где видны:</b> не в тапу, а в актуальной выписке. Собственник может скачать её в PDF в системе Web Tapu.</li>
<li><b>Шерхи:</b> права и ограничения: обещание продажи, аренда, судебный иск, обеспечительная мера, арест, семейное жильё.</li>
<li><b>Беяны:</b> информационные пометки: план управления, аварийное здание, зона бедствия, реновация, охранная зона.</li>
<li><b>Залоги:</b> обеспечение долга: ипотека банка, жилищный кредит, залог в пользу частного лица или продавца.</li>
</ul>
<h2>Где получить выписку</h2>
<p>Актуальная выписка берётся в системе <b>Web Tapu</b> Генерального управления кадастра (TKGM). Собственник входит в систему и скачивает <b>выписку из реестра</b> в PDF. В ней указаны аресты, ипотеки, шерхи, беяны и сервитуты.</p>
<p>Покупатель не может получить её сам. Есть два пути:</p>
<ul>
<li><b>Попросите у продавца свежий PDF.</b> Дата — сегодня или вчера; старая выписка не покажет арест, наложенный позже.</li>
<li><b>Попросите доступ.</b> Через Web Tapu собственник может дать покупателю или агентству право просмотра объекта.</li>
</ul>
<p>Для иностранных собственников в Web Tapu есть отдельный портал. Документ на турецком языке; мы объясняем выписку иностранным покупателям на их языке.</p>
<h2>1. Шерхи: права и ограничения</h2>
<p>Шерх делает право или ограничение на объект действительным в отношении всех. Если он есть, выясните, что это и как он будет снят до сделки.</p>
${TB(['Шерх', 'Что это значит для покупателя'], [
  ['Обещание продажи', 'Объект мог быть уже обещан другому покупателю.'],
  ['Аренда', 'Право арендатора действует и против нового владельца; при покупке с арендатором изучите договор.'],
  ['Судебный иск', 'По объекту идёт судебное дело; его итог может повлиять на право собственности.'],
  ['Обеспечительная мера', 'Суд мог запретить продажу и передачу.'],
  ['Арест (haciz)', 'Наложен за долг собственника; до сделки долг погашается, арест снимается.'],
  ['Семейное жильё', 'Для продажи нужно явное согласие супруга собственника.'],
  ['Продажа по доверенности запрещена', 'Ставится по заявлению собственника; он должен лично присутствовать на сделке.'],
])}
<h2>2. Беяны: информационные пометки</h2>
<p>Беяны — сведения об объекте; сюда вносят и записи государственных органов. Беян не всегда мешает продаже, но может влиять на стоимость и использование.</p>
<ul>
<li><b>План управления:</b> общие правила комплекса; проверьте пункты о краткосрочной аренде, животных и общих зонах.</li>
<li><b>Аварийное здание, зона бедствия, зона реновации:</b> здание может попасть под снос или обновление.</li>
<li><b>Охранная зона, береговая линия:</b> дополнительные разрешения и ограничения для ремонта и строительства.</li>
<li><b>Свидетельство о регистрации постройки (yapı kayıt belgesi):</b> нарушение, зарегистрированное по строительной амнистии.</li>
<li><b>Землеустройство (статья 18):</b> участок образован или затронут перераспределением земель.</li>
</ul>
<h2>3. Залоги: обеспечение долга</h2>
<p>Если объект обеспечивает долг, ипотека видна здесь: ипотека банка, жилищный кредит, обеспечение коммерческого кредита, залог в пользу частного лица, продавца, TOKİ или кооператива, ипотека с верхним пределом, ипотечный долговой документ.</p>
<p>Объект в ипотеке можно продать; важно заранее спланировать, <b>как ипотека будет закрыта в день сделки</b>. Банк даёт актуальный остаток, долг гасится в день оформления тапу и ипотека снимается; порядок платежей зафиксируйте письменно.</p>
<h2>4 вопроса перед подписанием</h2>
<ol>
<li><b>Есть ли в выписке шерх и какой?</b> Если его нужно снять, письменно зафиксируйте, кто и когда это сделает.</li>
<li><b>Есть ли в беянах пометка о застройке или бедствии?</b> Если да, проверьте градостроительный статус в муниципалитете.</li>
<li><b>Если есть ипотека, как она будет закрыта?</b> Письмо банка, порядок платежей и день сделки планируются вместе.</li>
<li><b>Есть ли долг по взносам (аидат) или доплатам?</b> Эти долги не видны в выписке; получите письменное подтверждение от управления комплекса.</li>
</ol>
<p>Если на все четыре вопроса есть ясный ответ, можно подписывать. См. также наш ${B('tapu-terimleri-sozlugu', 'словарь терминов тапу')} и гид по ${B('ev-alirken-tapu-harci-ve-masraflar-2026', 'пошлинам и расходам при покупке')}.</p>
<h2>Проверим выписку вместе с ACC HOMES</h2>
<p>Перед покупкой квартиры, виллы или участка в Анталии давайте вместе прочитаем выписку из реестра. Если есть шерх, беян или ипотека, мы объясним, что это значит и что нужно сделать до сделки. ${WA('Напишите в WhatsApp')}.</p>
<p><small>Статья носит общий информационный характер и не является юридической консультацией. Для объектов с иском, арестом или обеспечительной мерой рекомендуем консультацию юриста.</small></p>
<h2>Источники</h2>
${SRC(S_WT, S_KLV)}`,
      faq: [
        ['Что такое тапу такйидаты?', 'Все шерхи, беяны и залоги (ипотека), зарегистрированные на объект в Турции. Они видны в актуальной выписке из реестра, а не в самом тапу.'],
        ['Как получить выписку?', 'Собственник скачивает её в PDF в Web Tapu или даёт покупателю доступ к просмотру объекта. Выписку можно получить и в управлении кадастра.'],
        ['Можно ли купить объект с шерхом?', 'Зависит от шерха. Аренда не мешает продаже; арест или обеспечительную меру нужно снять до сделки.'],
        ['Можно ли продать объект в ипотеке?', 'Да. Долг гасится, ипотека снимается в день оформления; письмо банка и порядок платежей планируются заранее.'],
        ['Видны ли в тапу долги по аидату?', 'Нет. Их нужно письменно подтвердить в управлении комплекса.'],
      ],
    },
  },
];
