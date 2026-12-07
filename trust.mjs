// Footer güven satırı (05.12.2026): Taşınmaz Ticareti Yetki Belgesi No ve Google puanı — 4 site ortak.
export const YETKI_NO = '0705041';
const G = 'https://www.google.com/maps/search/?api=1&query=ACC+HOMES+International+Real+Estate+Antalya';
const T = {
  tr: ['Taşınmaz Ticareti Yetki Belgesi No', 'Google', '490+ yorum'],
  en: ['Real Estate Trade Authorisation Certificate No', 'Google', '490+ reviews'],
  ru: ['Лицензия на сделки с недвижимостью (Yetki Belgesi) №', 'Google', '490+ отзывов'],
};
export const trustLine = (lang) => { const t = T[lang] || T.en; const r = lang === 'en' ? '4.9' : '4,9'; return `<span class="ftrust">${t[0]}: <b>${YETKI_NO}</b> · <a href="${G}" target="_blank" rel="noopener">${t[1]} ${r} ★ (${t[2]})</a></span>`; };
