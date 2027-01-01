// ACC VILLAS "Antalya’da Hayalinizdeki Villa" anketi (01.01.2027, Caner’in kurgusu).
// Dallanmalı sorular; sayaçta toplam soru sayısı gösterilmez (yalnız ilerleme çubuğu) — Dr. Villa’daki 23→20 sayaç hatası bizde olmasın diye.
// Cevaplar /form.php → panel Site formları (form: villa-anket). Ad/telefon isteğe bağlı; sonuçta portföyden 3 eşleşme gösterilir.
export const ANKET_PATH = { tr: '/hayalindeki-villa/', en: '/en/dream-villa/', ru: '/ru/villa-mechty/' };

const L = (tr, en, ru) => ({ tr, en, ru });
// [değer, etiket] ; panel için değer Türkçe etiketten okunur
const Q = [
  { id: 'amac', q: L('Villayı ne için istiyorsunuz?', 'What do you want the villa for?', 'Для чего вам вилла?'), o: [
    ['surekli', L('Sürekli oturmak için', 'To live in all year', 'Для постоянного проживания')],
    ['yazlik', L('Yazlık ya da ikinci ev', 'Summer or second home', 'Летний или второй дом')],
    ['kira', L('Kiraya verip gelir elde etmek için', 'To rent out for income', 'Сдавать в аренду и получать доход')],
    ['yatirim', L('Yatırım ya da vatandaşlık için', 'Investment or citizenship', 'Инвестиции или гражданство')]] },
  { id: 'yasam', q: L('Şu an nerede yaşıyorsunuz?', 'Where do you live now?', 'Где вы сейчас живёте?'), o: [
    ['antalya', L('Antalya', 'Antalya', 'Анталия')],
    ['tr', L('Türkiye’nin başka bir şehri', 'Another city in Türkiye', 'Другой город Турции')],
    ['yd', L('Yurt dışı', 'Abroad', 'За границей')]] },
  { id: 'zaman', q: L('Ne zaman almayı düşünüyorsunuz?', 'When are you planning to buy?', 'Когда планируете покупку?'), o: [
    ['aktif', L('Aktif olarak arıyorum', 'I’m actively looking', 'Активно ищу')],
    ['1yil', L('1 yıl içinde', 'Within 1 year', 'В течение года')],
    ['2yil', L('1–2 yıl içinde', 'Within 1–2 years', 'В течение 1–2 лет')],
    ['satarsam', L('Mevcut evimi satarsam', 'If I sell my current home', 'Если продам текущее жильё')]] },
  { id: 'butce', q: L('Bütçeniz nedir?', 'What is your budget?', 'Каков ваш бюджет?'), budget: true, o: [
    [[10, 15]], [[15, 20]], [[20, 25]], [[25, 30]], [[30, 40]], [[40, 50]], [[50, 75]], [[75, 100]], [[100, 0]]] },
  { id: 'bolge', q: L('Hangi bölgede olsun?', 'Which area?', 'В каком районе?'), many: true, hint: L('Birden fazla seçebilirsiniz.', 'You can pick more than one.', 'Можно выбрать несколько.'), o: [
    ['dosemealti', L('Döşemealtı', 'Döşemealtı', 'Дёшемеалты')],
    ['konyaalti', L('Konyaaltı', 'Konyaaltı', 'Коньяалты')],
    ['kepez-duaci', L('Kepez – Duacı', 'Kepez – Duacı', 'Кепез – Дуаджи')],
    ['lara', L('Muratpaşa – Lara', 'Muratpaşa – Lara', 'Муратпаша – Лара')],
    ['kemer', L('Kemer', 'Kemer', 'Кемер')],
    ['kas-kalkan', L('Kaş – Kalkan', 'Kaş – Kalkan', 'Каш – Калкан')],
    ['belek-kadriye', L('Belek – Kadriye', 'Belek – Kadriye', 'Белек – Кадрие')],
    ['kemeragzi', L('Kemerağzı', 'Kemerağzı', 'Кемерагзы')],
    ['manavgat', L('Manavgat', 'Manavgat', 'Манавгат')],
    ['alanya', L('Alanya', 'Alanya', 'Аланья')],
    ['karar', L('Henüz karar vermedim', 'Not decided yet', 'Пока не решил')]] },
  { id: 'deniz', q: L('Denize ne kadar yakın olsun?', 'How close to the sea?', 'Насколько близко к морю?'), o: [
    ['yurume', L('Yürüme mesafesinde', 'Within walking distance', 'В пешей доступности')],
    ['arac', L('Araçla 10–15 dakika yeterli', '10–15 minutes by car is fine', '10–15 минут на машине')],
    ['fark', L('Fark etmez, sessizlik ve doğa önceliğim', 'Doesn’t matter, I prefer calm and nature', 'Неважно, главное тишина и природа')]] },
  { id: 'manzara', q: L('Nasıl bir manzara istersiniz?', 'Which view would you like?', 'Какой вид вы хотите?'), o: [
    ['deniz', L('Deniz manzarası', 'Sea view', 'Вид на море')],
    ['dag', L('Dağ ve Toroslar', 'Mountains', 'Горы')],
    ['doga', L('Doğa ve orman', 'Nature and forest', 'Природа и лес')],
    ['fark', L('Fark etmez', 'No preference', 'Неважно')]] },
  { id: 'yapi', q: L('Site içinde mi, müstakil mi?', 'Gated community or standalone?', 'В комплексе или отдельно?'), o: [
    ['site', L('Site içinde, güvenlikli', 'In a gated community', 'В охраняемом комплексе')],
    ['mustakil', L('Kendi parselinde müstakil', 'Detached on its own plot', 'Отдельно на своём участке')],
    ['ikiz', L('İkiz villa da olabilir', 'Semi-detached is fine too', 'Подойдёт и таунхаус на 2 семьи')]] },
  { id: 'arsa', q: L('Arsa ne kadar büyük olsun?', 'How large should the plot be?', 'Какой площади участок?'), o: [
    ['250-500', L('250–500 m²', '250–500 m²', '250–500 м²')], ['500-750', L('500–750 m²', '500–750 m²', '500–750 м²')],
    ['750-1000', L('750–1.000 m²', '750–1,000 m²', '750–1000 м²')], ['1000+', L('1.000 m² ve üzeri', '1,000 m² or more', 'от 1000 м²')]] },
  { id: 'kat', q: L('Kaç katlı olsun?', 'How many storeys?', 'Сколько этажей?'), o: [
    ['tek', L('Tek kat', 'Single storey', 'Одноэтажная')], ['dubleks', L('Dubleks (2 kat)', 'Duplex (2 floors)', 'Дуплекс (2 этажа)')], ['tripleks', L('Tripleks (3 kat)', 'Triplex (3 floors)', 'Триплекс (3 этажа)')]] },
  { id: 'asansor', q: L('Asansör istiyor musunuz?', 'Do you want a lift?', 'Нужен ли лифт?'), show: (a) => a.kat && a.kat !== 'tek', o: [
    ['evet', L('Evet, asansör olsun', 'Yes, a lift', 'Да, лифт')],
    ['bosluk', L('Asansör boşluğu bırakılsın yeter', 'Just leave space for one', 'Достаточно шахты под лифт')],
    ['hayir', L('Gerek yok', 'Not needed', 'Не нужен')]] },
  { id: 'oda', q: L('Kaç yatak odası olsun?', 'How many bedrooms?', 'Сколько спален?'), hint: L('Salon hariç.', 'Excluding the living room.', 'Без учёта гостиной.'), o: [
    ['3', L('3 oda', '3 bedrooms', '3 спальни')], ['4', L('4 oda', '4 bedrooms', '4 спальни')], ['5', L('5 oda', '5 bedrooms', '5 спален')], ['6', L('6 oda', '6 bedrooms', '6 спален')], ['7+', L('7 oda ve üzeri', '7 or more', '7 и более')]] },
  { id: 'giris', q: L('Giriş katında yatak odası olsun mu?', 'A bedroom on the ground floor?', 'Спальня на первом этаже?'), hint: L('Yaşlı ebeveyn ya da misafir için önemli.', 'Useful for older parents or guests.', 'Удобно для пожилых родителей или гостей.'), o: [
    ['0', L('Gerek yok', 'Not needed', 'Не нужна')], ['1', L('1 oda', '1 room', '1 комната')], ['2', L('2 oda', '2 rooms', '2 комнаты')], ['3+', L('3 oda ve üzeri', '3 or more', '3 и более')]] },
  { id: 'otopark', q: L('Otopark nasıl olsun?', 'What kind of parking?', 'Какая парковка?'), o: [
    ['kapali2', L('Kapalı garaj, 2 ve üzeri araç', 'Covered garage, 2+ cars', 'Крытый гараж на 2+ машины')],
    ['kapali1', L('Kapalı garaj, 1 araç', 'Covered garage, 1 car', 'Крытый гараж на 1 машину')],
    ['carport', L('Üstü kapalı otopark (carport)', 'Carport', 'Навес для машины')],
    ['acik', L('Açık otopark yeterli', 'Open parking is fine', 'Открытой парковки достаточно')]] },
  { id: 'havuz', q: L('Havuz olsun mu?', 'Should it have a pool?', 'Нужен ли бассейн?'), o: [
    ['ozel', L('Özel açık havuz', 'Private outdoor pool', 'Частный открытый бассейн')],
    ['isitmali', L('Isıtmalı havuz', 'Heated pool', 'Бассейн с подогревом')],
    ['site', L('Site havuzu yeterli', 'A shared pool is enough', 'Достаточно общего бассейна')],
    ['yok', L('Gerek yok', 'Not needed', 'Не нужен')]] },
  { id: 'tarz', q: L('Hangi tarz?', 'Which style?', 'Какой стиль?'), o: [
    ['modern', L('Modern', 'Modern', 'Современный')], ['akdeniz', L('Akdeniz, taş ve ahşap', 'Mediterranean, stone and wood', 'Средиземноморский, камень и дерево')], ['klasik', L('Klasik', 'Classic', 'Классический')], ['fark', L('Fark etmez', 'No preference', 'Неважно')]] },
  { id: 'ekstra', q: L('Hangisine daha fazla öderdiniz?', 'What would you pay more for?', 'За что вы готовы доплатить?'), many: true, hint: L('Birden fazla seçebilirsiniz.', 'Pick as many as you like.', 'Можно выбрать несколько.'), o: [
    ['yalitim', L('Isı ve ses yalıtımı', 'Thermal and sound insulation', 'Тепло- и звукоизоляция')],
    ['teras', L('Gölgelikli teras ve pergola', 'Shaded terrace and pergola', 'Терраса с навесом и перголой')],
    ['yerden', L('Yerden ısıtma', 'Underfloor heating', 'Тёплый пол')],
    ['gunes', L('Güneş paneli', 'Solar panels', 'Солнечные панели')],
    ['deprem', L('Depreme dayanıklılık ve zemin raporu', 'Earthquake resistance and soil report', 'Сейсмостойкость и отчёт о грунте')],
    ['akilli', L('Akıllı ev sistemi', 'Smart home system', 'Умный дом')],
    ['bodrum', L('Bodrum, sinema ya da oyun odası', 'Basement, cinema or games room', 'Цокольный этаж, кинозал или игровая')]] },
  { id: 'teslim', q: L('Teslim ve ödeme nasıl olsun?', 'Delivery and payment?', 'Сроки и оплата?'), o: [
    ['hemen', L('Hemen taşınmak istiyorum, bitmiş villa', 'I want to move in now, a finished villa', 'Хочу заехать сразу, готовая вилла')],
    ['1yil', L('1 yıl içinde teslim olabilir', 'Delivery within a year is fine', 'Сдача в течение года подойдёт')],
    ['taksit', L('Projeden taksitli alabilirim', 'I can buy off-plan with instalments', 'Могу купить на этапе строительства в рассрочку')],
    ['sart', L('Şartlara bağlı: indirim ya da banka teminatı', 'Depends: discount or bank guarantee', 'Зависит от условий: скидка или банковская гарантия')]] },
  { id: 'vade', q: L('Taksitte hangi yapı size uyar?', 'Which instalment plan suits you?', 'Какая рассрочка вам подходит?'), show: (a) => a.teslim === 'taksit', o: [
    ['12', L('%30–50 peşin, 12 ay vade', '30–50% down, 12 months', '30–50% взнос, 12 месяцев')],
    ['24', L('%30–50 peşin, 24 ay vade', '30–50% down, 24 months', '30–50% взнос, 24 месяца')],
    ['36', L('36 ay ve üzeri vade', '36 months or longer', '36 месяцев и более')]] },
  { id: 'kisa', q: L('Kısa dönem kira izni önemli mi?', 'Is a short-term rental permit important?', 'Важно ли разрешение на краткосрочную аренду?'), show: (a) => ['kira', 'yatirim'].includes(a.amac), o: [
    ['sart', L('Evet, şart', 'Yes, essential', 'Да, обязательно')], ['iyi', L('Olursa iyi olur', 'Nice to have', 'Было бы хорошо')], ['hayir', L('Gerek yok', 'Not needed', 'Не нужно')]] },
  { id: 'yonetim', q: L('Villa yönetimini bize bırakmak ister misiniz?', 'Would you like us to manage the villa?', 'Хотите передать нам управление виллой?'), hint: L('Kiracı, bakım ve havuz işleri.', 'Tenants, maintenance and pool care.', 'Арендаторы, обслуживание, бассейн.'), show: (a) => ['kira', 'yatirim'].includes(a.amac) || a.yasam === 'yd', o: [
    ['evet', L('Evet', 'Yes', 'Да')], ['belki', L('Belki, bilgi almak isterim', 'Maybe, I’d like details', 'Возможно, хочу узнать подробнее')], ['hayir', L('Hayır', 'No', 'Нет')]] },
  { id: 'oturum', q: L('Oturum izni ya da vatandaşlık düşünüyor musunuz?', 'Are you considering residency or citizenship?', 'Рассматриваете ВНЖ или гражданство?'), show: (a) => a.yasam === 'yd', o: [
    ['oturum', L('Oturum izni', 'Residence permit', 'ВНЖ')], ['vatandas', L('Vatandaşlık', 'Citizenship', 'Гражданство')], ['hicbiri', L('İkisi de değil', 'Neither', 'Ни то, ни другое')]] },
];

// anket bölgesi → site bölge anahtarları (eşleştirme için)
const REGMAP = { dosemealti: ['dosemealti'], konyaalti: ['konyaalti'], 'kepez-duaci': ['kepez-duaci'], lara: ['lara-kundu', 'muratpasa'], kemer: ['kemer'], 'kas-kalkan': ['kas-kalkan'], 'belek-kadriye': ['serik-belek'], kemeragzi: ['lara-kundu', 'altintas-aksu'], manavgat: ['manavgat-side'], alanya: ['alanya'] };

const UI = {
  tr: { title: 'Antalya’da Hayalinizdeki Villa Anketi | ACC VILLAS', desc: 'Antalya’da nasıl bir villa istediğinizi 3–4 dakikada anlatın: bölge, bütçe, oda, havuz, asansör, teslim. Cevaplarınıza uyan villaları hemen gösterelim.', eye: 'ACC VILLAS · 3–4 dakika', h1: 'Antalya’da hayalinizdeki villayı birlikte tarif edelim', lead: 'Antalya’da villa projesi hazırlayan müteahhitlerle çalışıyoruz. Cevaplarınızı toplu olarak onlarla paylaşıyoruz; yeni villalar alıcıların istediği gibi yapılsın. Sonunda size uyan villaları hemen gösteriyoruz.', ticks: ['Kısa sorular, çoğu tek dokunuş', 'İsim vermeden de katılabilirsiniz', 'Sonunda size uyan villalar'], start: 'Ankete başlayın', step: 'Soru', next: 'İleri', back: 'Geri', skip: 'Bu soruyu atla', lastE: 'Son adım', lastH: 'Eklemek istediğiniz bir şey var mı?', note: 'Notunuz (isteğe bağlı)', noteP: 'Hayalinizdeki villayı bir cümleyle anlatın', contactH: 'Uygun villa çıktığında size haber verelim mi?', contactP: 'Ad ve telefon bırakırsanız, anlattığınıza uyan bir villa ya da yeni proje çıktığında bölge uzmanımız sizi arar. Boş bırakırsanız anket isimsiz gönderilir.', name: 'Ad Soyad', phone: 'Telefon / WhatsApp', consent: 'Ad ve telefonumun, uygun villa ve projeler hakkında benimle iletişim kurulması amacıyla işlenmesini kabul ediyorum.', kvkk: 'Aydınlatma metni', sendAnon: 'İsimsiz gönder', send: 'Gönder', doneH: 'Teşekkürler, cevaplarınız bize ulaştı', doneP: 'Cevaplarınıza en çok uyan villalar:', none: 'Şu an tüm kriterlere uyan bir villa portföyümüzde görünmüyor. Bölge uzmanımız yeni ve yayına çıkmamış villaları sizin için tarayabilir.', call: 'Bölge uzmanımız sizi arasın', all: 'Tüm villalar', waTxt: 'Merhaba, ACC VILLAS hayalindeki villa anketini doldurdum.', under: '', over: 've üzeri', mil: 'milyon ₺', popT: 'Hayalinizdeki villayı anlatın', popS: '3–4 dakikalık anket · isim vermeden katılabilirsiniz', popB: 'Ankete katılın', later: 'Şimdi değil', err: 'Bağlantı sorunu oldu, lütfen tekrar deneyin.' },
  en: { title: 'Your Dream Villa in Antalya: Survey | ACC VILLAS', desc: 'Tell us in 3–4 minutes what kind of villa you want in Antalya: area, budget, bedrooms, pool, lift, delivery. We show matching villas straight away.', eye: 'ACC VILLAS · 3–4 minutes', h1: 'Let’s describe your dream villa in Antalya together', lead: 'We work with developers planning new villa projects in Antalya. We share the answers with them in aggregate, so new villas are built the way buyers want. At the end we show the villas that match you.', ticks: ['Short questions, most a single tap', 'You can take part anonymously', 'Matching villas at the end'], start: 'Start the survey', step: 'Question', next: 'Next', back: 'Back', skip: 'Skip this question', lastE: 'Last step', lastH: 'Anything you’d like to add?', note: 'Your note (optional)', noteP: 'Describe your dream villa in one sentence', contactH: 'Shall we let you know when we find it?', contactP: 'Leave your name and phone and our area specialist will call when a villa or new project matches what you described. Leave it empty to submit anonymously.', name: 'Full name', phone: 'Phone / WhatsApp (with country code)', consent: 'I agree that my name and phone are processed so that ACC VILLAS can contact me about suitable villas and projects.', kvkk: 'Privacy notice', sendAnon: 'Submit anonymously', send: 'Submit', doneH: 'Thank you, we have received your answers', doneP: 'The villas that best match your answers:', none: 'No villa in our current portfolio matches every criterion. Our area specialist can look through new and unlisted villas for you.', call: 'Have an area specialist call me', all: 'All villas', waTxt: 'Hello, I filled in the ACC VILLAS dream villa survey.', over: 'or more', mil: 'million ₺', popT: 'Describe your dream villa', popS: '3–4 minute survey · you can take part anonymously', popB: 'Take the survey', later: 'Not now', err: 'Connection problem, please try again.' },
  ru: { title: 'Вилла вашей мечты в Анталии: опрос | ACC VILLAS', desc: 'Расскажите за 3–4 минуты, какую виллу вы хотите в Анталии: район, бюджет, спальни, бассейн, лифт, сроки. Сразу покажем подходящие виллы.', eye: 'ACC VILLAS · 3–4 минуты', h1: 'Опишем вместе виллу вашей мечты в Анталии', lead: 'Мы работаем с застройщиками, которые готовят новые проекты вилл в Анталии. Ответы передаём им в обобщённом виде, чтобы новые виллы строились так, как хотят покупатели. В конце покажем подходящие вам виллы.', ticks: ['Короткие вопросы, большинство в одно касание', 'Можно участвовать анонимно', 'В конце — подходящие виллы'], start: 'Начать опрос', step: 'Вопрос', next: 'Далее', back: 'Назад', skip: 'Пропустить вопрос', lastE: 'Последний шаг', lastH: 'Хотите что-то добавить?', note: 'Комментарий (необязательно)', noteP: 'Опишите виллу мечты одним предложением', contactH: 'Сообщить вам, когда найдём подходящую?', contactP: 'Оставьте имя и телефон — специалист по району позвонит, когда появится вилла или новый проект под ваш запрос. Если оставить пустым, ответы уйдут анонимно.', name: 'Имя и фамилия', phone: 'Телефон / WhatsApp (с кодом страны)', consent: 'Я согласен на обработку имени и телефона, чтобы ACC VILLAS связалась со мной по подходящим виллам и проектам.', kvkk: 'Политика конфиденциальности', sendAnon: 'Отправить анонимно', send: 'Отправить', doneH: 'Спасибо, ваши ответы получены', doneP: 'Виллы, которые лучше всего подходят под ваши ответы:', none: 'Сейчас в портфеле нет виллы, подходящей по всем критериям. Специалист по району может подобрать новые и ещё не опубликованные виллы.', call: 'Пусть специалист мне позвонит', all: 'Все виллы', waTxt: 'Здравствуйте, я заполнил опрос ACC VILLAS о вилле мечты.', over: 'и более', mil: 'млн ₺', popT: 'Опишите виллу мечты', popS: 'Опрос на 3–4 минуты · можно анонимно', popB: 'Пройти опрос', later: 'Не сейчас', err: 'Ошибка соединения, попробуйте ещё раз.' },
};

const j = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

// Bütçe etiketi (TL; yanında yaklaşık USD)
function budgetOpts(lang, usd) {
  const u = UI[lang]; const k = (n) => (usd ? Math.round((n * 1e6) / usd / 1e4) * 10 : 0);
  return Q.find((q) => q.budget).o.map(([[a, b]]) => {
    const v = b ? `${a}-${b}` : `${a}+`;
    const lbl = b ? `${a}–${b} ${u.mil}` : `${a} ${u.mil} ${u.over}`;
    const ap = usd && lang !== 'tr' ? ` <small>≈ $${b ? `${k(a)}–${k(b)}K` : `${k(a)}K+`}</small>` : '';
    return [v, lbl, ap];
  });
}

export function anketBody(lang, { villas, sites, kvkk, phoneWa, listUrl, usd }) {
  const u = UI[lang];
  const qs = Q.map((q) => ({ id: q.id, q: q.q[lang], h: q.hint ? q.hint[lang] : '', m: !!q.many, o: q.budget ? budgetOpts(lang, usd).map(([v, l, ap], i) => [v, l + ap, budgetOpts('tr', 0)[i][1]]) : q.o.map(([v, l]) => [v, l[lang], l.tr]), tr: q.q.tr }));
  const show = Object.fromEntries(Q.filter((q) => q.show).map((q) => [q.id, q.show.toString()]));
  return `<section class="anket" data-anket>
<div class="ak-intro" data-s="intro"><div class="wrap narrow"><p class="eyebrow dark">${u.eye}</p><h1>${u.h1}</h1><p class="lead">${u.lead}</p><ul class="ak-ticks">${u.ticks.map((t) => `<li>${t}</li>`).join('')}</ul><button class="btn" type="button" data-go>${u.start} →</button></div></div>
<div class="ak-q" data-s="q" hidden><div class="ak-bar"><i data-bar></i></div><div class="wrap narrow"><p class="ak-n" data-n></p><h2 data-qt></h2><p class="ak-h" data-qh></p><div class="ak-o" data-o></div><button class="ak-skip" type="button" data-skip>${u.skip}</button><div class="ak-nav"><button class="btn ghost dark" type="button" data-back aria-label="${u.back}">←</button><button class="btn" type="button" data-next disabled>${u.next} →</button></div></div></div>
<div class="ak-last" data-s="last" hidden><div class="ak-bar"><i style="width:100%"></i></div><div class="wrap narrow"><p class="ak-n">${u.lastE}</p><h2>${u.lastH}</h2><label class="ak-l">${u.note}<textarea rows="3" data-f="not" placeholder="${u.noteP}"></textarea></label><div class="ak-box"><h3>${u.contactH}</h3><p>${u.contactP}</p><label class="ak-l">${u.name}<input data-f="ad" autocomplete="name"></label><label class="ak-l">${u.phone}<input data-f="telefon" type="tel" autocomplete="tel" placeholder="${lang === 'tr' ? '05xx xxx xx xx' : '+44 7700 900123'}"></label><label class="chk"><input type="checkbox" data-f="kvkk"> <span>${u.consent} <a href="${kvkk}" target="_blank" rel="noopener">${u.kvkk}</a></span></label></div><p class="ak-err" data-err hidden></p><div class="ak-nav"><button class="btn ghost dark" type="button" data-back aria-label="${u.back}">←</button><button class="btn" type="button" data-send>${u.sendAnon}</button></div></div></div>
<div class="ak-done" data-s="done" hidden><div class="wrap"><h2>${u.doneH}</h2><p class="lead" data-dp>${u.doneP}</p><div class="grid g3" data-res></div><p class="ak-none" data-none hidden>${u.none}</p><p class="acts"><a class="btn" data-wa href="https://wa.me/${phoneWa}" target="_blank" rel="noopener">${u.call}</a><a class="btn ghost dark" href="${listUrl}">${u.all}</a></p></div></div>
</section>
<style>.anket{background:var(--bg2);min-height:70vh}.anket .narrow{max-width:720px}.ak-intro{padding:56px 0}.ak-intro h1{font-size:clamp(30px,5vw,46px);line-height:1.15;margin:0 0 16px}.ak-ticks{list-style:none;padding:0;margin:20px 0 28px}.ak-ticks li{padding-left:26px;position:relative;margin:8px 0}.ak-ticks li:before{content:'✓';position:absolute;left:0;color:var(--gold);font-weight:700}
.ak-bar{height:4px;background:var(--line)}.ak-bar i{display:block;height:100%;background:var(--gold);width:0;transition:width .25s}.ak-q .wrap,.ak-last .wrap{padding:36px 20px 110px}.ak-n{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--mut);margin:0 0 8px}.anket h2{font-size:clamp(24px,4vw,34px);line-height:1.2;margin:0 0 8px}.ak-h{color:var(--mut);margin:0 0 18px}.ak-o{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin:18px 0}.ak-o button{display:flex;gap:12px;align-items:center;text-align:left;background:#fff;border:1px solid var(--line);border-radius:8px;padding:15px 16px;font:inherit;color:var(--ink);cursor:pointer}.ak-o button:before{content:'';flex:0 0 18px;height:18px;border:1.5px solid #c9c4ba;border-radius:50%}.ak-o.m button:before{border-radius:4px}.ak-o button[aria-pressed=true]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}.ak-o button[aria-pressed=true]:before{background:var(--ink);border-color:var(--ink);box-shadow:inset 0 0 0 3px #fff}.ak-o small{color:var(--mut);font-size:13px}
.ak-skip{background:none;border:0;color:var(--mut);text-decoration:underline;cursor:pointer;font:inherit;display:block;margin:6px auto 22px}.ak-nav{display:flex;gap:10px}.ak-nav [data-next],.ak-nav [data-send]{flex:1}.ak-nav .btn[disabled]{opacity:.35;cursor:default}.ak-l{display:block;font-weight:600;margin:14px 0}.ak-l input,.ak-l textarea{display:block;width:100%;margin-top:6px;padding:12px;border:1px solid var(--line);border-radius:6px;font:inherit;box-sizing:border-box;background:#fff}.ak-box{background:#fff;border:1px solid var(--line);border-radius:10px;padding:18px 20px;margin:22px 0}.ak-box h3{margin:0 0 6px}.ak-box p{margin:0 0 6px;color:var(--mut)}.ak-err{color:var(--red)}.ak-done .wrap{padding:48px 20px}.ak-none{margin:10px 0 24px}</style>
<script>(function(){var Q=${j(qs)},S=${j(show)},V=${j(villas)},ST=${j(sites)},RM=${j(REGMAP)},U=${j({ step: u.step, send: u.send, anon: u.sendAnon, err: u.err, wa: u.waTxt })},LANG='${lang}';
var sh={};for(var k in S){sh[k]=eval('('+S[k]+')')}
var R=document.querySelector('[data-anket]'),A={},hist=[],i=-1,$=function(s){return R.querySelector(s)};
function vis(q){return !sh[q.id]||sh[q.id](A)}
function scr(n){['intro','q','last','done'].forEach(function(s){R.querySelector('[data-s='+s+']').hidden=s!==n});window.scrollTo({top:R.offsetTop-70,behavior:'smooth'})}
function nxt(from){for(var j=from+1;j<Q.length;j++)if(vis(Q[j]))return j;return -1}
function render(){var q=Q[i],sel=A[q.id],m=q.m;$('[data-n]').textContent=U.step+' '+(hist.length+1);$('[data-qt]').textContent=q.q;$('[data-qh]').textContent=q.h||'';$('[data-qh]').hidden=!q.h;var o=$('[data-o]');o.className='ak-o'+(m?' m':'');o.innerHTML='';
q.o.forEach(function(x){var b=document.createElement('button');b.type='button';b.innerHTML=x[1];var on=m?(sel||[]).indexOf(x[0])>-1:sel===x[0];b.setAttribute('aria-pressed',on);b.onclick=function(){if(m){var a=(A[q.id]||[]).slice(),p=a.indexOf(x[0]);p>-1?a.splice(p,1):a.push(x[0]);A[q.id]=a}else{A[q.id]=x[0]}render();if(!m)setTimeout(go,180)};o.appendChild(b)});
$('[data-next]').disabled=m?!(sel&&sel.length):!sel;var done=hist.length,left=0;for(var j=i+1;j<Q.length;j++)if(vis(Q[j]))left++;$('[data-bar]').style.width=Math.round(100*done/(done+left+1))+'%'}
function go(){var n=nxt(i);if(i>-1)hist.push(i);if(n<0){i=Q.length;scr('last');return}i=n;scr('q');render()}
R.querySelector('[data-go]').onclick=go;$('[data-next]').onclick=go;$('[data-skip]').onclick=function(){delete A[Q[i].id];go()};
R.querySelectorAll('[data-back]').forEach(function(b){b.onclick=function(){if(!hist.length){scr('intro');i=-1;return}i=hist.pop();scr('q');render()}});
var f=function(n){return R.querySelector('[data-f='+n+']')};['ad','telefon'].forEach(function(n){f(n).oninput=function(){$('[data-send]').textContent=(f('ad').value.trim()||f('telefon').value.trim())?U.send:U.anon}});
function lbl(q,v,tr){var x=q.o.filter(function(o){return o[0]===v})[0];return x?(tr?x[2]:x[1].replace(/<small>.*<\\/small>/,'').trim()):v}
function match(){var regs=[];(A.bolge||[]).forEach(function(b){(RM[b]||[]).forEach(function(r){regs.push(r)})});var bb=A.butce?A.butce.split(/[-+]/).map(Number):null,lo=bb?bb[0]*1e6:0,hi=bb&&bb[1]?bb[1]*1e6:9e12,od=parseInt(A.oda)||0;
return V.map(function(v){var s=0;if(regs.length){if(regs.indexOf(v.r)>-1)s+=4;else s-=3}if(bb&&v.p){if(v.p>=lo&&v.p<=hi)s+=4;else if(v.p>=lo*.8&&v.p<=hi*1.15)s+=1;else s-=3}if(od&&v.b>=od)s+=1;if(A.havuz&&A.havuz!=='yok'&&A.havuz!=='site'&&v.h)s+=1;if(A.yapi==='site'&&v.s)s+=1;if(A.yapi==='mustakil'&&!v.s)s+=1;return [s,v]}).filter(function(x){return x[0]>=3}).sort(function(a,b){return b[0]-a[0]}).slice(0,3).map(function(x){return x[1]})}
$('[data-send]').onclick=function(){var ad=f('ad').value.trim(),tel=f('telefon').value.trim(),ok=f('kvkk').checked,e=$('[data-err]');e.hidden=true;if((ad||tel)&&!ok){e.textContent='${u.consent.replace(/'/g, '’')}';e.hidden=false;f('kvkk').focus();return}
var fd=new URLSearchParams();fd.append('form-name','villa-anket');fd.append('_next',location.pathname);fd.append('dil',LANG);fd.append('site','accvillas.com');var sum=[];
Q.forEach(function(q){var v=A[q.id];if(v==null||(v.length===0))return;var t=Array.isArray(v)?v.map(function(x){return lbl(q,x,1)}).join(', '):lbl(q,v,1);fd.append(q.id,t);sum.push(q.tr+' '+t)});
var nt=f('not').value.trim();if(ad)fd.append('ad',ad);if(tel)fd.append('telefon',tel);if(ok)fd.append('kvkk_onay','evet');fd.append('mesaj','Hayalindeki villa anketi'+(nt?'\\nNot: '+nt:'')+'\\n'+sum.join('\\n'));
var b=this;b.disabled=true;fetch('/form.php',{method:'POST',body:fd,redirect:'manual',credentials:'same-origin'}).then(function(){finish(sum)},function(){b.disabled=false;e.textContent=U.err;e.hidden=false})};
function finish(sum){try{localStorage.setItem('accv_anket','done')}catch(_){}var m=match(),box=$('[data-res]');box.innerHTML=m.map(function(v){return '<a class="card" href="'+v.u+'"><div class="ph"><img src="'+v.f+'" alt="" loading="lazy" referrerpolicy="no-referrer"></div><div class="cb"><p class="loc">'+v.l+'</p><h3>'+v.t+'</h3><p class="specs">'+v.x+'</p><p class="pr">'+v.pr+'</p></div></a>'}).join('');
if(!m.length){$('[data-dp]').hidden=true;$('[data-none]').hidden=false;var rs=[];(A.bolge||[]).forEach(function(b){(RM[b]||[]).forEach(function(r){rs.push(r)})});var ps=ST.filter(function(s){return rs.indexOf(s.r)>-1}).slice(0,6);if(ps.length)$('[data-none]').insertAdjacentHTML('afterend','<p class="mh">'+ps.map(function(s){return '<a href="'+s.u+'">'+s.n+'</a>'}).join(' · ')+'</p>')}
var w=$('[data-wa]');w.href=w.href.split('?')[0]+'?text='+encodeURIComponent(U.wa+'\\n'+sum.slice(0,8).join('\\n'));scr('done');if(window.gtag)gtag('event','anket_tamam',{dil:LANG})}
})();</script>`;
}

// Sitenin diğer sayfalarında alttan açılan davet (25 sn ya da sayfanın %55’i; “Şimdi değil” 14 gün hatırlanır)
export function anketPop(lang, canon) {
  const u = UI[lang]; if (Object.values(ANKET_PATH).includes(canon)) return '';
  return `<div class="akpop" data-akpop hidden role="dialog" aria-label="${u.popT}"><button class="akx" type="button" data-akx aria-label="×">×</button><p class="akt">${u.popT}</p><p class="aks">${u.popS}</p><a class="btn" href="${ANKET_PATH[lang]}">${u.popB} →</a><button class="akl" type="button" data-akx>${u.later}</button></div>
<style>.akpop{position:fixed;left:50%;bottom:76px;transform:translateX(-50%);width:min(440px,calc(100% - 24px));background:#fff;border-top:4px solid var(--gold);border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.22);padding:18px 20px 12px;z-index:60;text-align:left}.akpop .akt{font-size:21px;font-weight:700;margin:0 34px 4px 0;line-height:1.25}.akpop .aks{color:var(--mut);margin:0 0 14px;font-size:14px}.akpop .btn{display:block;text-align:center}.akx{position:absolute;right:12px;top:10px;width:32px;height:32px;border-radius:50%;border:1px solid var(--line);background:#fff;font-size:20px;line-height:1;cursor:pointer}.akl{display:block;margin:8px auto 0;background:none;border:0;color:var(--mut);text-decoration:underline;cursor:pointer;font:inherit;font-size:14px}</style>
<script>(function(){try{var s=localStorage.getItem('accv_anket');if(s==='done'||(s&&+s>Date.now()))return}catch(_){}var p=document.querySelector('[data-akpop]'),t=0;function op(){if(t)return;try{if(!localStorage.getItem('acc_consent')){setTimeout(op,4000);return}}catch(_){}t=1;p.hidden=false;window.gtag&&gtag('event','anket_pop',{dil:'${lang}'})}setTimeout(op,25000);addEventListener('scroll',function(){if(scrollY>(document.body.scrollHeight-innerHeight)*.55)op()},{passive:true});p.querySelectorAll('[data-akx]').forEach(function(b){b.onclick=function(){p.hidden=true;try{localStorage.setItem('accv_anket',String(Date.now()+14*864e5))}catch(_){}}})})();</script>`;
}

export const ANKET_UI = UI;
