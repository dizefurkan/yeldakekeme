# yeldakekeme.com

Yelda Kekeme — yemek, restoran ve hospitality fotoğrafçısı portfolyo sitesi.
Astro + GSAP (ScrollTrigger, SplitText) + Lenis · Vercel.

## Komutlar
```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # dist/
npm run preview
```

## İçerik: Behance'ten içe aktarma
```bash
npm run fetch-behance    # data/behance.json'daki tüm görselleri data/behance-originals/ altına indirir (yalnızca yerel, git'e girmez)
npm run import-behance   # data/clients.mjs'e göre src/content/projects/*.md ve src/assets/projects/<slug>/*.webp üretir
```
- **Gruplama, kategori, konum, öne çıkanlar:** `data/clients.mjs`
- **Kapak seçmek:** ilgili satıra `cover: [behanceProjeId, sıra]` ekle
- **Görselleri elle seçmek:** `pick: [[projeId, sıra], ...]` (verilmezse en yeni 16 kare)
- Görseller uzun kenar 2000px WebP olarak kopyalanır; değişmeyenler tekrar kodlanmaz.
- `summary` ve hikâye metni elle yazıldıysa import sırasında korunur.
- Ana sayfa kapağı / hakkımda görseli: `src/data/site.ts` → `heroProject`, `aboutProject`
- Hizmet sayfası kapakları: `src/data/services.ts` → `image`

## Yapı
- `src/data/site.ts` — isim, iletişim bilgileri, menü
- `src/data/services.ts` — hizmet (SEO landing) sayfaları ve SSS
- `src/data/schema.ts` — schema.org yapısal verisi
- `src/scripts/motion.ts` — tüm animasyonlar (`data-split`, `data-reveal-img`, `data-fade`, `data-parallax`, `data-hscroll`)
- `docs/PLAN.md` — proje planı

## Açık kalanlar
`grep -rn TODO src data/clients.mjs` — e-posta/WhatsApp, SSS cevapları, iki projenin konumu.
