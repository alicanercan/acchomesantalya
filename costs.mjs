// Alım masrafı sabitleri — tüm siteler (tools.mjs + ana site hesaplayıcısı). Caner talimatı 05.12.2026:
// döner sermaye 2026 güncel 6.681 TL; DASK ortalama 2.000–5.000 TL; tercüman 10.000 TL (isteğe bağlı);
// ekspertiz GABİM 2026 asgari ücret, konut ve ofis: 250 m²'ye kadar 17.622 TL, 251–500 m² 20.217 TL (isteğe bağlı, "en az").
export const COST = { ds: 6681, dask: [2000, 5000], tr: 10000, ex: [[250, 17622], [500, 20217]] };
