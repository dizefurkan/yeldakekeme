// SEO landing sayfaları. Metinler taslak; Yelda'nın sesiyle yeniden yazılacak.
export type Service = {
  slug: string;
  title: string; // sayfa başlığı (H1)
  short: string; // menü/kart etiketi
  teaser: string; // ana sayfadaki tek cümlelik özet
  seoTitle: string;
  seoDescription: string;
  intro: string;
  includes: string[];
  categories: string[]; // ilgili proje kategorileri
  image: string; // kapak görseli alınacak proje slug'ı
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'restoran-fotograf-cekimi',
    teaser: 'Tabaktan mekana, servisten şefe; restoranın atmosferini anlatan çekimler.',
    image: 'yeni-lokanta',
    title: 'Restoran Fotoğraf Çekimi',
    short: 'Restoran',
    seoTitle: 'Restoran Fotoğraf Çekimi İstanbul — Yelda Kekeme',
    seoDescription:
      'İstanbul ve Bodrum’da restoranlar için yemek, mekan ve atmosfer çekimleri. Menü, web sitesi ve sosyal medya için kullanıma hazır fotoğraflar.',
    intro:
      'Bir restoranın fotoğrafı yalnızca tabağı değil; ışığı, masayı, mekanın ritmini ve misafirin hissettiğini anlatır. Çekimleri mekanın kendi hikâyesinden yola çıkarak planlıyorum.',
    includes: ['Ön görüşme ve çekim planı', 'Yemek, içecek ve detay kareleri', 'Mekan ve atmosfer çekimleri', 'Renk düzenleme ve rötuş', 'Web ve sosyal medya için optimize teslim'],
    categories: ['yemek-restoran'],
    faq: [
      { q: 'Bir çekim ne kadar sürer?', a: 'TODO: Ortalama süre ve kaç tabak/mekan karesi çıktığı.' },
      { q: 'Fotoğraflar ne zaman teslim edilir?', a: 'TODO: Teslim süresi.' },
      { q: 'İstanbul dışında çekim yapıyor musunuz?', a: 'TODO: Bodrum ve diğer şehirler için koşullar.' },
    ],
  },
  {
    slug: 'menu-ve-urun-fotografi',
    teaser: 'Menüler, dijital menüler ve ürün katalogları için tutarlı ışıkla seri çekimler.',
    image: 'fami',
    title: 'Menü ve Ürün Fotoğrafçılığı',
    short: 'Menü & Ürün',
    seoTitle: 'Menü Fotoğraf Çekimi ve Yemek Fotoğrafçılığı — Yelda Kekeme',
    seoDescription:
      'Menüler, dijital menüler, paket servis platformları ve ürün katalogları için tutarlı ışıkla çekilmiş yemek ve ürün fotoğrafları.',
    intro:
      'Menü fotoğrafları bir seri olarak çalışmalı: aynı ışık, aynı açı dili, aynı renk. Tüm menünün birlikte, bütünlüklü görünmesi için çekimleri sistemli kuruyorum.',
    includes: ['Menü kurgusu ve kadraj planı', 'Tutarlı ışık ve arka plan', 'Dijital menü ve platform formatları', 'Baskı için yüksek çözünürlük'],
    categories: ['urun-marka', 'yemek-restoran'],
    faq: [{ q: 'Kaç ürün çekilebilir?', a: 'TODO' }],
  },
  {
    slug: 'otel-ve-hospitality-fotografciligi',
    teaser: 'Oteller ve beach club’lar için restoran, bar, havuz ve yaşam alanı kareleri.',
    image: 'birdcage33-hotel',
    title: 'Otel ve Hospitality Fotoğrafçılığı',
    short: 'Hospitality',
    seoTitle: 'Otel ve Hospitality Fotoğrafçısı İstanbul — Yelda Kekeme',
    seoDescription:
      'Oteller, beach club’lar ve hospitality markaları için restoran, bar, yaşam alanı ve deneyim çekimleri.',
    intro:
      'Otel ve hospitality çekimlerinde amaç, misafirin orada olmayı istemesini sağlamak. Yemekten mekana, detaydan insana uzanan bir görsel dil kuruyorum.',
    includes: ['Restoran ve bar çekimleri', 'Mekan ve detay kareleri', 'Yaşam tarzı (lifestyle) kareleri', 'Kampanya ve sezon açılışı içerikleri'],
    categories: ['hospitality', 'mekan'],
    faq: [{ q: 'Model ve stilist ayarlanabiliyor mu?', a: 'TODO' }],
  },
  {
    slug: 'model-ve-portre-cekimi',
    teaser: 'Şefler, ekipler ve markalar için doğal ışıkta editoryal portreler.',
    image: 'bekir-tas',
    title: 'Model ve Portre Çekimi',
    short: 'Model & Portre',
    seoTitle: 'Model ve Portre Fotoğraf Çekimi İstanbul — Yelda Kekeme',
    seoDescription:
      'Markalar, şefler ve kreatif ekipler için editoryal portre ve model çekimleri.',
    intro:
      'Portrede doğal ışığı ve sade bir kadrajı seviyorum; kişinin kendisi gibi göründüğü kareler. Şef portrelerinden marka kampanyalarına kadar.',
    includes: ['Editoryal portre', 'Şef ve ekip portreleri', 'Marka ve kampanya model çekimleri'],
    categories: ['model-portre'],
    faq: [{ q: 'Stüdyo mu, mekanda mı?', a: 'TODO' }],
  },
];
