# yeldakekeme.com

Yelda Kekeme — yemek, restoran ve hospitality fotoğrafçısı portfolyo sitesi.
Astro + Lenis · GitHub Pages (GitHub Actions ile otomatik yayın).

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

## Yayın (GitHub Pages)
- `main`'e her push'ta `.github/workflows/deploy.yml` build alıp GitHub Pages'e yayınlar.
- Tek seferlik: repo → **Settings → Pages → Source: GitHub Actions**.
- Özel domain yokken adres: `https://dizefurkan.github.io/yeldakekeme/` (alt yol `BASE_PATH` ile otomatik ayarlanır).
- Domain bağlamak: Settings → Pages → Custom domain. Sonraki build'de linkler kendiliğinden kök adrese geçer.
- İç linkler her zaman `src/data/url.ts` içindeki `link()` / `file()` ile yazılmalı (alt yolda çalışması için).

## Entegrasyonlar (`src/data/site.ts`)
Boş bırakılan alan sitede devre dışı kalır; doldurup push etmek yeterli.
- **İletişim formu — `web3formsKey`:** https://web3forms.com → `yeldakekeme@gmail.com` yazıp "Create Access Key". Anahtar e-postayla gelir (herkese açık olabilir). Anahtar yokken form, ziyaretçinin e-posta uygulamasında taslak açar.
- **Google Analytics — `gaMeasurementId`:** analytics.google.com → yeni GA4 mülkü → Web veri akışı → `G-XXXXXXXXXX`. GA yalnızca ziyaretçi çerez kutusunda "Kabul et" derse yüklenir (KVKK).
- **Search Console — `googleSiteVerification`:** search.google.com/search-console → URL ön eki mülkü (site adresi) → "HTML etiketi" → `content="..."` içindeki değer. Doğrulandıktan sonra `sitemap-index.xml` gönderilir.
- Gizlilik ve çerez metni: `src/pages/gizlilik.astro` (hukuki kontrol önerilir).
