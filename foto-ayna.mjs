// Panel fotoğraf aynası (02.12.2026): Supabase "portfoy-foto" görselleri, ziyaretçiye Supabase'den değil sitenin kendi sunucusundan verilir.
// Sebep: Supabase ücretsiz planında "Cached Egress" kotası (5 GB/ay) aşıldı; sitelerde her görüntüleme bu kotadan düşüyordu.
// Derleme sırasında görsel bir kez indirilir (CI'da actions/cache ile .foto-cache klasöründe saklanır), dist/img/pf/ altına kopyalanır.
// İndirilemeyen görsel orijinal Supabase adresinde kalır (site kırılmaz).
import fs from 'node:fs';
import path from 'node:path';

const RE = /^https:\/\/vqsocwdfmvpgdpxkcubz\.supabase\.co\/storage\/v1\/object\/public\/portfoy-foto\/(.+)$/;
const nameOf = (u) => { const m = String(u).match(RE); return m ? decodeURIComponent(m[1]).replace(/[^a-zA-Z0-9._-]/g, '-') : null; };

export async function fotoAyna(urls, { cacheDir, domain }) {
  const ok = new Map();
  const list = [...new Set((urls || []).filter((u) => RE.test(String(u))))];
  let yeni = 0, hata = 0;
  try { fs.mkdirSync(cacheDir, { recursive: true }); } catch {}
  const work = async (u) => {
    const n = nameOf(u); const f = path.join(cacheDir, n);
    if (!(fs.existsSync(f) && fs.statSync(f).size > 0)) {
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const b = Buffer.from(await r.arrayBuffer());
        if (!b.length) throw new Error('boş');
        fs.writeFileSync(f, b); yeni++;
      } catch { hata++; return; }
    }
    ok.set(u, n);
  };
  for (let i = 0; i < list.length; i += 6) await Promise.all(list.slice(i, i + 6).map(work));
  if (list.length) console.log(`Foto aynası: ${list.length} panel görseli, ${ok.size} sitede, ${yeni} yeni indirildi, ${hata} hata (orijinal adres kalır)`);
  return {
    url: (u) => (ok.has(u) ? `${domain}/img/pf/${ok.get(u)}` : u),
    copyTo(out) {
      if (!ok.size) return;
      const d = path.join(out, 'img', 'pf'); fs.mkdirSync(d, { recursive: true });
      for (const n of new Set(ok.values())) fs.copyFileSync(path.join(cacheDir, n), path.join(d, n));
      // Panel hangi görselin aynada olduğunu bu listeden bilir; aynada olanların küçük resmi Supabase yerine buradan üretilir (08.12.2026)
      fs.writeFileSync(path.join(d, 'liste.json'), JSON.stringify([...new Set(ok.values())]));
      // Panel (acchomes-panel.netlify.app) bu görselleri servis çalışanından CORS ile okur
      fs.writeFileSync(path.join(d, '.htaccess'), '<IfModule mod_headers.c>\nHeader set Access-Control-Allow-Origin "*"\nHeader set Cache-Control "public, max-age=31536000, immutable"\n</IfModule>\n');
    },
  };
}
