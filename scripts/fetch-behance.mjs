// Behance'teki tüm proje görsellerini en yüksek çözünürlükte indirir.
// Kullanım:  node scripts/fetch-behance.mjs            (hepsi)
//            node scripts/fetch-behance.mjs 249942133  (tek proje)
// Kaynak: data/behance.json  →  Hedef: data/behance-originals/<projeId>/<nn>.jpg
// Var olan dosyalar atlanır; script yarıda kalırsa tekrar çalıştırmak yeterli.
import { readFileSync, mkdirSync, existsSync, writeFileSync, statSync } from 'node:fs';
import sharp from 'sharp';

// Repo boyutunu makul tutmak için: uzun kenar en fazla 2400px, kaliteli JPEG.
const MAX_EDGE = 2400;

const data = JSON.parse(readFileSync('data/behance.json', 'utf8'));
const only = process.argv[2];
const CDN = 'https://mir-s3-cdn-cf.behance.net/project_modules/';
// Büyükten küçüğe denenecek boyutlar
const SIZES = ['max_3840', '2800_opt_1', 'fs', 'max_1200', 'max_3840_webp', '2800_webp', 'fs_webp', 'max_1200_webp'];
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

const fileName = (id, code) => {
  const [main] = code.split('@');
  const [prefix, hash, ext] = main.split('.');
  return `${prefix}${id}.${hash}.${ext || 'jpg'}`;
};

async function download(id, code, out) {
  if (existsSync(out) && statSync(out).size > 10_000) return 'skip';
  const name = fileName(id, code);
  for (const size of SIZES) {
    try {
      const res = await fetch(CDN + size + '/' + name, { headers: { 'User-Agent': UA, Referer: 'https://www.behance.net/' } });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 10_000) continue;
      const jpg = await sharp(buf).rotate().resize(MAX_EDGE, MAX_EDGE, { fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 84, mozjpeg: true }).toBuffer();
      writeFileSync(out, jpg);
      return size;
    } catch {}
  }
  return 'FAIL';
}

const jobs = [];
for (const p of data.projects) {
  if (only && String(p.id) !== only) continue;
  const dir = `data/behance-originals/${p.id}`;
  mkdirSync(dir, { recursive: true });
  p.i.forEach((code, n) => jobs.push({ id: p.id, code, out: `${dir}/${String(n + 1).padStart(2, '0')}.jpg` }));
}

let done = 0, failed = [];
const stats = {};
async function worker() {
  while (jobs.length) {
    const j = jobs.shift();
    const r = await download(j.id, j.code, j.out);
    stats[r] = (stats[r] || 0) + 1;
    if (r === 'FAIL') failed.push(j.out);
    if (++done % 50 === 0) console.log(`${done} görsel işlendi…`);
  }
}
const total = jobs.length;
console.log(`${data.projects.length} proje, ${total} görsel indirilecek.`);
await Promise.all(Array.from({ length: 8 }, worker));
console.log('Bitti:', stats);
if (failed.length) console.log('İndirilemeyenler:\n' + failed.join('\n'));
