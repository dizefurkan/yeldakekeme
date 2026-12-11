// data/behance.json + data/clients.mjs  →  src/content/projects/<slug>.md
// Metin alanları (summary, hikâye) daha önce elle düzenlendiyse KORUNUR:
// mevcut dosyada "summary" TODO değilse ve gövde TODO değilse onlar aynen kalır.
// Kullanım: node scripts/import-behance.mjs
import { readFileSync, writeFileSync, existsSync, readdirSync, unlinkSync, mkdirSync, rmSync } from 'node:fs';
import sharp from 'sharp';
import { clients } from '../data/clients.mjs';

const data = JSON.parse(readFileSync('data/behance.json', 'utf8'));
const byId = new Map(data.projects.map((p) => [p.id, p]));
const MAX_IMAGES = 16; // tek sayfada gösterilecek en fazla görsel (kapak dahil)
const MAX_EDGE = 2000; // sitede kullanılan kopyaların uzun kenarı
const ORIG = 'data/behance-originals';
// İsteğe bağlı elle seçim: data/clients.mjs içinde `pick: [[projeId, sıra], ...]` verilirse o görseller kullanılır.
const label = {
  'yemek-restoran': 'yemek ve restoran',
  hospitality: 'hospitality',
  'urun-marka': 'ürün ve marka',
  mekan: 'mekan ve iç mekan',
  'model-portre': 'portre',
};
const q = (s) => JSON.stringify(s);

// "Retoucher; by Fatih Özkan" / "Chef; Buğra Özdemir & Cemre Kirazlı" → künye
function credits(projects) {
  const out = [{ role: 'Fotoğraf', name: 'Yelda Kekeme' }];
  for (const p of projects) {
    const m = (p.desc || '').match(/^(.*?);\s*(?:by\s*;?\s*)?(.+)$/i);
    if (!m) continue;
    let role = m[1].replace(/by$/i, '').trim();
    role = role.replace(/^Ürün Retoucher.*/i, 'Ürün rötuş').replace(/^Retoucher.*/i, 'Rötuş').replace(/^Asistan/i, 'Asistan').replace(/^Chef/i, 'Şef');
    const name = m[2].replace(/^by\s*/i, '').trim();
    if (!out.some((c) => c.role === role && c.name === name)) out.push({ role, name });
  }
  return out;
}

// Galeri ritmi: yatay → full; dikeyler ikili; tek kalan dikey → offset
function layout(images) {
  const res = [];
  let run = [];
  const flush = () => {
    run.forEach((im, i) => res.push({ ...im, layout: run.length % 2 === 1 && i === run.length - 1 ? 'offset' : 'half' }));
    run = [];
  };
  for (const im of images) {
    if (im.ratio >= 1.2) { flush(); res.push({ ...im, layout: 'full' }); } else run.push(im);
  }
  flush();
  return res;
}

const written = new Set();
for (const c of clients) {
  const projects = c.ids.map((id) => byId.get(id)).filter(Boolean).sort((a, b) => b.date.localeCompare(a.date));
  const images = projects.flatMap((p) =>
    p.i.map((code, n) => ({ id: p.id, n: n + 1, ratio: Number(code.split('@')[1]) || 0.67 })),
  );
  const picked = c.pick
    ? c.pick.map(([id, n]) => images.find((im) => im.id === id && im.n === n)).filter(Boolean)
    : images.slice(0, MAX_IMAGES);
  // Kapak: clients.mjs'te `cover: [projeId, sıra]` verildiyse o, yoksa ilk yatay kare
  let cover = c.cover ? images.find((im) => im.id === c.cover[0] && im.n === c.cover[1]) : null;
  if (cover && !picked.includes(cover)) picked.splice(picked.length - 1, 1, cover);
  cover ??= picked.find((im) => im.ratio >= 1.2) ?? picked[0];
  // Seçilen görselleri SEO dostu isimlerle src/assets/projects/<slug>/ altına kopyala
  const outDir = `src/assets/projects/${c.slug}`;
  mkdirSync(outDir, { recursive: true });
  // Kaynak eşlemesi aynıysa ve dosya varsa yeniden kodlama (tekrar çalıştırmalar hızlı olsun)
  const mapFile = `${outDir}/.sources.json`;
  const prevMap = existsSync(mapFile) ? JSON.parse(readFileSync(mapFile, 'utf8')) : {};
  const map = {};
  const ordered = [cover, ...picked.filter((im) => im !== cover)];
  for (const [k, im] of ordered.entries()) {
    im.file = `${c.slug}-${String(k + 1).padStart(2, '0')}.webp`;
    const src = `${ORIG}/${im.id}/${String(im.n).padStart(2, '0')}.jpg`;
    map[im.file] = src;
    if (prevMap[im.file] === src && existsSync(`${outDir}/${im.file}`)) continue;
    if (!existsSync(src)) throw new Error(`Eksik orijinal: ${src} — önce npm run fetch-behance`);
    await sharp(src).resize(MAX_EDGE, MAX_EDGE, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 }).toFile(`${outDir}/${im.file}`);
    writeFileSync(mapFile, JSON.stringify({ ...prevMap, ...map }, null, 1));
  }
  // Artık kullanılmayan görselleri kaldır
  for (const f of readdirSync(outDir)) if (!f.startsWith('.') && !map[f]) unlinkSync(`${outDir}/${f}`);
  writeFileSync(mapFile, JSON.stringify(map, null, 1));
  const path = (im) => `../../assets/projects/${c.slug}/${im.file}`;
  const gallery = layout(ordered.slice(1));
  const catLabel = label[c.category];
  const years = [...new Set(projects.map((p) => p.date.slice(0, 4)))].sort();
  const yearText = years.length > 1 ? `${years[0]}–${years.at(-1)}` : years[0];
  const tags = [...new Set(projects.flatMap((p) => p.tags))].slice(0, 10);

  const file = `src/content/projects/${c.slug}.md`;
  written.add(file);
  // Elle yazılmış metinleri koru
  // Varsayılan özet gerçek bilgilerden kurulur; Yelda'nın hikâyesiyle değiştirilecek.
  let summary = `${c.title} için ${yearText} ${years.length > 1 ? 'yılları arasında' : 'yılında'} yapılan ${catLabel} çekimlerinden bir seçki.`;
  let body = `TODO: ${c.title} projesinin hikâyesi — mekan/marka kimdi, brief neydi, çekimde ışık, styling ve atmosfer nasıl kuruldu, görseller nerede kullanıldı.\n`;
  let altOverrides = new Map();
  if (existsSync(file)) {
    const old = readFileSync(file, 'utf8');
    const s = old.match(/^summary: (.*)$/m)?.[1];
    if (s && !s.includes('TODO') && !s.includes('çekimlerinden bir seçki')) summary = JSON.parse(s);
    const b = old.split(/^---$/m).slice(2).join('---').trim();
    if (b && !b.startsWith('TODO')) body = b + '\n';
  }

  const fm = [
    '---',
    `# Behance'ten otomatik üretildi (scripts/import-behance.mjs). Konum ve müşteri bilgisi teyit edilmeli.`,
    `title: ${q(c.title)}`,
    `client: ${q(c.client)}`,
    `location: ${q(c.location)}`,
    `year: ${Number(years.at(-1))}`,
    `date: ${projects[0].date}`,
    `category: ${c.category}`,
    `featured: ${!!c.featured}`,
    `order: ${c.order}`,
    `draft: ${!!c.draft}`,
    `summary: ${q(summary)}`,
    `cover: ${path(cover)}`,
    `coverAlt: ${q(`${c.title}${c.location !== 'TODO' ? `, ${c.location}` : ''} — ${catLabel} fotoğraf çekimi`)}`,
    `gallery:`,
    ...gallery.flatMap((im, i) => [
      `  - src: ${path(im)}`,
      `    alt: ${q(`${c.title} ${catLabel} fotoğrafı ${i + 2}`)}`,
      `    layout: ${im.layout}`,
    ]),
    `credits:`,
    ...credits(projects).flatMap((cr) => [`  - role: ${q(cr.role)}`, `    name: ${q(cr.name)}`]),
    `tags: ${q(tags)}`,
    `behance:`,
    ...projects.map((p) => `  - https://www.behance.net/gallery/${p.id}/${p.slug}`),
    '---',
    '',
    body,
  ].join('\n');
  writeFileSync(file, fm);
}

// Artık listede olmayan proje dosyalarını ve görsel klasörlerini kaldır
const slugs = new Set(clients.map((c) => c.slug));
for (const d of readdirSync('src/assets/projects')) if (!slugs.has(d)) rmSync(`src/assets/projects/${d}`, { recursive: true, force: true });
for (const f of readdirSync('src/content/projects')) {
  const full = `src/content/projects/${f}`;
  if (f.endsWith('.md') && !written.has(full)) { unlinkSync(full); console.log('silindi:', full); }
}
console.log(`${written.size} proje sayfası yazıldı.`);
