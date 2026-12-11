// Her proje görseli için küçük bulanık önizleme (LQIP) üretir → src/data/lqip.json
// Anahtar: dosya adı uzantısız (ör. "em-sherif-01"). import-behance sonunda otomatik çalışır.
import sharp from 'sharp';
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';

const OUT = 'src/data/lqip.json';
const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {};
const out = {};
const roots = ['src/assets/projects', 'src/assets/site'];
for (const root of roots) {
  if (!existsSync(root)) continue;
  const dirs = root.endsWith('projects') ? readdirSync(root).filter((d) => !d.startsWith('.')).map((d) => `${root}/${d}`) : [root];
  for (const dir of dirs) {
    for (const f of readdirSync(dir).filter((x) => /\.(webp|jpe?g|png)$/i.test(x))) {
      const key = f.replace(/\.[^.]+$/, '');
      if (prev[key]) { out[key] = prev[key]; continue; }
      const buf = await sharp(`${dir}/${f}`).resize(16, 16, { fit: 'inside' }).modulate({ saturation: 1.2 }).webp({ quality: 50 }).toBuffer();
      out[key] = `data:image/webp;base64,${buf.toString('base64')}`;
    }
  }
}
writeFileSync(OUT, JSON.stringify(out));
console.log(`LQIP: ${Object.keys(out).length} görsel`);
