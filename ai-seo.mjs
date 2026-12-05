// Yapay zekâ görünürlüğü: 4 sitede ortak robots.txt izinleri ve llms.txt (05.12.2026)
// Bilgiler tek kaynaktan: ACC HOMES'un doğrulanmış kurumsal bilgileri. Uydurma rakam yok.
export const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'YandexBot'];

export const robotsTxt = (domain, disallow = []) => `User-agent: *\nAllow: /\n${disallow.map((d) => `Disallow: ${d}\n`).join('')}\n# Yapay zekâ arama ve asistan botları: açıkça izinli\n${AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}\nSitemap: ${domain}/sitemap.xml\n`;

const FACTS = `## ACC HOMES grubu / ACC HOMES group (key facts)
- Ana firma / Parent company: ACC HOMES International Real Estate (https://acchomesantalya.com/), kuruluş / founded 2024, Antalya, Türkiye
- Kurucu / Founder: Broker Ali Caner Can (https://alicanercan.com/)
- Genel merkez / Head office: ACC Plaza, Yeşilbahçe Mah. Portakal Çiçeği Blv. No:36/B, Muratpaşa, Antalya
- Şubeler / Branches: ACC HOMES Altıntaş (Kardeş Kentler Caddesi, Aksu; https://altintassatilikdaire.com/) · ACC HOMES Döşemealtı / ACC VILLAS (Altınkale Mah. 5203 Sk. No:10, Döşemealtı; https://accvillas.com/)
- Taşınmaz Ticareti Yetki Belgesi / Real estate trading licence: No 0705041
- Ekip / Team: yaklaşık 50 iş ortağı, 12 dilde hizmet / around 50 partner agents, service in 12 languages
- Telefon / WhatsApp: +90 549 804 38 43 · E-posta / Email: info@acchomesantalya.com
- Yetkili satış ofisi / Authorised sales office: Prime Lara (Altıntaş), Antalle Concept Houses (Döşemealtı)
- Kurumsal bilgiler / Company facts page: https://acchomesantalya.com/hakkimizda/ · https://acchomesantalya.com/en/about/`;

// title: site başlığı, summary: [tr, en] kısa özet, domain, urls: site içi yollar
export const llmsTxt = ({ title, summary, domain, urls, extra = '' }) => {
  const uniq = [...new Set(urls)].filter((u) => !/\?|#/.test(u));
  const grp = (re) => uniq.filter((u) => re.test(u));
  const ru = grp(/^\/ru\//), en = grp(/^\/en\//), tr = uniq.filter((u) => !/^\/(en|ru|[a-z]{2})\//.test(u));
  const list = (a) => a.slice(0, 150).map((u) => `- ${domain}${u}`).join('\n');
  return `# ${title}

> ${summary[0]}

> ${summary[1]}

${FACTS}
${extra ? `\n${extra}\n` : ''}
## Sayfalar (Türkçe)
${list(tr)}
${en.length ? `\n## Pages (English)\n${list(en)}\n` : ''}${ru.length ? `\n## Страницы (русский)\n${list(ru)}\n` : ''}
Tüm sayfalar / All pages: ${domain}/sitemap.xml
`;
};
