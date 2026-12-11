// Sitenin genel bilgileri. TODO işaretli alanlar Yelda'dan teyit edilecek.
export const site = {
  name: 'Yelda Kekeme',
  title: 'Yelda Kekeme — İstanbul Yemek & Restoran Fotoğrafçısı',
  description:
    'İstanbul merkezli yemek, restoran ve hospitality fotoğrafçısı Yelda Kekeme. Restoranlar, oteller ve markalar için menü, mekan ve kampanya çekimleri.',
  role: 'Yemek & Restoran Fotoğrafçısı',
  city: 'İstanbul',
  email: 'hello@yeldakekeme.com', // TODO
  whatsapp: '905000000000', // TODO: ülke koduyla, boşluksuz
  instagram: 'https://www.instagram.com/yeldakekeme/',
  behance: 'https://www.behance.net/yeldakekeme',
  locale: 'tr_TR',
  // Görsel seçimleri: proje slug'ı → o projenin kapak görseli kullanılır
  heroProject: 'ume-istanbul',
  aboutProject: 'livia',
};

export const nav = [
  { href: '/isler', label: 'İşler' },
  { href: '/hizmetler/restoran-fotograf-cekimi', label: 'Hizmetler' },
  { href: '/hakkimda', label: 'Hakkımda' },
  { href: '/iletisim', label: 'İletişim' },
];

export const categories = {
  'yemek-restoran': 'Yemek & Restoran',
  hospitality: 'Hospitality & Otel',
  'urun-marka': 'Ürün & Marka',
  mekan: 'Mekan & İç Mekan',
  'model-portre': 'Model & Portre',
} as const;

export const whatsappLink = (text = 'Merhaba Yelda, bir çekim için bilgi almak istiyorum.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
