# Yelda Kekeme — Portfolio / CV Sitesi Planı

## 1. Hedef
- Restoran, otel, marka ve ajansların **"İstanbul yemek fotoğrafçısı / restoran fotoğraf çekimi"** gibi aramalarda Yelda'yı bulması.
- İşleri **proje bazlı hikâyeler** (case study) olarak sergilemek: müşteri → brief → yaklaşım → sonuç.
- Galeri gibi sade, şık, yavaş ve özenli bir deneyim. Fotoğraf her zaman ön planda, arayüz geri planda.
- Her sayfadan tek tıkla iletişim (WhatsApp + form + e-posta).

## 2. Mevcut içerik (Behance'ten tespit edilen)
Parle Yalıkavak · Parle Restaurant · Kandilli Borsa Restaurant · Masa Restaurant · Hilton Arlo Restoran · Maryam · (+ diğerleri)
Konum: İstanbul. Uzmanlık: yemek / restoran / hospitality + model/portre.

> Görseller Behance'ten çekilmeyecek (sıkıştırılmış, düşük çözünürlük). Yelda'dan **orijinal yüksek çözünürlüklü export'lar** istenecek.

## 3. Bilgi mimarisi
```
/                    Ana sayfa: tam ekran hero, seçili işler, hizmetler, müşteri logoları, kısa hakkımda, CTA
/isler               Tüm projeler (filtre: Yemek & Restoran · Hospitality · Model & Portre)
/isler/[slug]        Proje hikâyesi (case study)
/hizmetler/[slug]    SEO landing sayfaları:
                       - restoran-fotograf-cekimi
                       - menu-ve-urun-fotografi
                       - otel-ve-hospitality-fotografciligi
                       - model-ve-portre-cekimi
/hakkimda            CV: biyografi, yaklaşım, deneyim, müşteriler, ekipman, basın
/iletisim            Form + WhatsApp + Instagram + e-posta
/en/...              İngilizce sürüm (yabancı markalar, oteller için)
```

## 4. Proje sayfası şablonu (hikâyeleştirme)
1. Kapak görseli (tam ekran) + proje adı + mekan/şehir + yıl
2. Kısa giriş (2–3 cümle: mekan kimdi, ne istendi)
3. Görsel akış: büyük/tekil, ikili grid, detay kırpımlar, ritimli yerleşim
4. "Yaklaşım" notu: ışık, styling, atmosfer
5. Künye: müşteri, ajans, stylist, şef, kullanım alanı (menü, sosyal medya, web)
6. Sonraki proje geçişi + "Benzer bir çekim için iletişime geçin" CTA

İçerik modeli (her proje için bir MDX/Markdown dosyası):
`title, slug, client, location, year, category, cover, gallery[], summary, approach, credits, seoTitle, seoDescription`

## 5. Teknoloji
- **Astro**: statik çıktı, hızlı, SEO için ideal; content collections ile proje yönetimi; build sırasında görsel optimizasyonu (AVIF/WebP, responsive srcset).
- **GSAP + ScrollTrigger** (artık tamamen ücretsiz) + **Lenis** (yumuşak kaydırma).
- Hareket dili: clip-path ile görsel açılışları, yavaş parallax, sayfa geçişleri (View Transitions), "Görüntüle" imleci, yatay kayan seçili işler bandı. `prefers-reduced-motion` desteği.
- Tipografi: zarif bir serif başlık (ör. Cormorant / Fraunces / Editorial New tarzı) + nötr grotesk gövde (ör. Inter / Neue Montreal tarzı). Kesin seçim marka aşamasında.
- Renk: şimdilik nötr (kırık beyaz zemin, koyu antrasit metin). Asıl palet sonra.
- Form: Cloudflare Worker / Formspree / Web3Forms.

## 6. SEO & pazarlama
- Anahtar kelime kümeleri:
  - TR: istanbul yemek fotoğrafçısı, restoran fotoğraf çekimi, menü fotoğraf çekimi, bodrum restoran fotoğrafçısı, otel fotoğrafçısı istanbul, ürün/yemek stilistliği
  - EN: food photographer istanbul, restaurant photography istanbul, hospitality photographer turkey
- Her hizmet sayfası: gerçek projelerden örnekler + süreç + SSS + CTA.
- Yapısal veri (schema.org): `Person`, `ProfessionalService` (LocalBusiness), `CreativeWork`/`ImageObject` (projeler), `FAQPage`, `BreadcrumbList`.
- Görsel SEO: anlamlı dosya adları (`parle-yalikavak-restoran-fotograf-cekimi-01.avif`), açıklayıcı alt metinler, image sitemap.
- Teknik: sitemap.xml, robots.txt, canonical, hreflang (tr/en), OG/Twitter görselleri, Core Web Vitals yeşil.
- Off-site: Google Business Profile, Behance/Instagram → site linki, müşterilerden (restoranlar) künye/backlink rica etmek.
- Ölçüm: Google Search Console + gizlilik dostu analytics (Plausible / Cloudflare Web Analytics).

## 7. Hosting
- **Vercel**. Astro statik çıktı verdiği için adapter gerekmiyor; GitHub reposu bağlanınca her push otomatik deploy olur, her PR için preview linki oluşur.
- Geliştirme sürecinde Hobby plan yeterli. Site yayına girip ticari kullanılmaya başlayınca **Pro plana** geçilecek (Hobby ticari kullanıma izin vermiyor).
- Domain Vercel'e bağlanacak (DNS: A/CNAME veya nameserver), SSL otomatik.
- Vercel Web Analytics / Speed Insights ölçüm için kullanılabilir.
- Görseller build sırasında Astro ile optimize edilecek (Vercel Image Optimization kotasına bağımlı kalmamak için).

## 8. Marka (sonraki aşama)
- Wordmark logo ("YELDA KEKEME" veya "YK" monogram), favicon seti, OG şablonu.
- Renk paleti, fotoğraflardaki tonlardan türetilecek.

## 9. Yol haritası
| Faz | İş | Çıktı |
|---|---|---|
| 0 | İçerik toplama | Orijinal görseller, proje listesi, bio, müşteri listesi, iletişim bilgileri |
| 1 | İskelet | Astro kurulumu, içerik modeli, sayfa şablonları, geçici tipografi |
| 2 | Galeri & hareket | Ana sayfa, proje listesi, proje sayfası, GSAP/Lenis animasyonları |
| 3 | SEO içerikleri | Hizmet sayfaları, metinler, schema, sitemap, EN sürüm |
| 4 | Marka | Logo, favicon, renk paleti, OG görselleri |
| 5 | Yayın | Vercel Pro'ya geçiş, domain bağlama, Search Console, Google Business Profile |

## 10. Yelda'dan istenecekler
- [ ] Her proje için 8–20 orijinal görsel (uzun kenar ≥ 3000px, JPG)
- [ ] Proje bilgileri: müşteri, mekan, yıl, ekip/künye, kısa hikâye
- [ ] Bio, eğitim/deneyim, müşteri listesi, varsa basın
- [ ] Portre fotoğrafı
- [ ] İletişim: e-posta, WhatsApp, Instagram
- [ ] Domain tercihi (ör. yeldakekeme.com)
