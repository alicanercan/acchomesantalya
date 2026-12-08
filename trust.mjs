// Footer güven satırı (05.12.2026): Taşınmaz Ticareti Yetki Belgesi No ve Google puanı — 4 site ortak.
export const YETKI_NO = '0705041';
const G = 'https://www.google.com/maps/search/?api=1&query=ACC+HOMES+International+Real+Estate+Antalya';
const T = {
  tr: ['Taşınmaz Ticareti Yetki Belgesi No', 'Google', '490+ yorum'],
  en: ['Real Estate Trade Authorisation Certificate No', 'Google', '490+ reviews'],
  ru: ['Лицензия на сделки с недвижимостью (Yetki Belgesi) №', 'Google', '490+ отзывов'],
};
// 08.12.2026: 4 sitede "Neden güvenilir?" bağlantısı (ana sitedeki güvenilir emlakçı sayfası)
const TU = { tr: ['https://acchomesantalya.com/antalya-guvenilir-emlakci/', 'Neden güvenilir?'], en: ['https://acchomesantalya.com/en/trusted-real-estate-agent-antalya/', 'Why trust us?'], ru: ['https://acchomesantalya.com/ru/nadezhnyj-rieltor-antalya/', 'Почему нам доверяют?'] };
export const trustLine = (lang) => { const t = T[lang] || T.en; const r = lang === 'en' ? '4.9' : '4,9'; const u = TU[lang]; return `<span class="ftrust">${t[0]}: <b>${YETKI_NO}</b> · <a href="${G}" target="_blank" rel="noopener">${t[1]} ${r} ★ (${t[2]})</a>${u ? ` · <a href="${u[0]}">${u[1]}</a>` : ''}</span>`; };
