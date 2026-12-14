// Sitenin genel bilgileri.
export const site = {
  name: 'Yelda Kekeme',
  title: 'Yelda Kekeme — İstanbul Yemek & Restoran Fotoğrafçısı',
  description:
    'İstanbul merkezli yemek, restoran ve hospitality fotoğrafçısı Yelda Kekeme. Restoranlar, oteller ve markalar için menü, mekan ve kampanya çekimleri.',
  role: 'Yemek & Restoran Fotoğrafçısı',
  city: 'İstanbul',
  email: 'yeldakekeme@gmail.com',
  whatsapp: '905347244365', // ülke koduyla, boşluksuz
  phoneDisplay: '+90 534 724 43 65',
  instagram: 'https://www.instagram.com/yeldakekeme/',
  behance: 'https://www.behance.net/yeldakekeme',
  locale: 'tr_TR',

  // ---- Entegrasyonlar (boş bırakılan özellik sitede devre dışı kalır) ----
  // İletişim formu: https://web3forms.com → yeldakekeme@gmail.com ile "Create Access Key".
  // Anahtar e-postayla gelir; herkese açık olabilir, buraya yapıştırmak yeterli.
  web3formsKey: '',
  // Google Analytics 4 ölçüm kimliği, ör. 'G-XXXXXXXXXX'. Ziyaretçi onay verirse yüklenir (KVKK).
  gaMeasurementId: '',
  // Google Search Console → HTML etiketi yöntemi → content="..." değeri
  googleSiteVerification: '',
  // Görsel seçimleri: proje slug'ı → o projenin kapak görseli kullanılır
  heroProject: 'ume-istanbul',
  // Ana sayfa açılış şeridinde önce gelecek projeler (kalanı proje sırasından tamamlanır, toplam 18)
  heroProjects: ['ume-istanbul', 'parle-yalikavak', 'birdcage33-hotel'],
  aboutProject: 'livia',
};

export const categories = {
  'yemek-restoran': 'Yemek & Restoran',
  hospitality: 'Hospitality & Otel',
  'urun-marka': 'Ürün & Marka',
  mekan: 'Mekan & İç Mekan',
  'model-portre': 'Model & Portre',
} as const;

export const whatsappLink = (text = 'Merhaba Yelda, bir çekim için bilgi almak istiyorum.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
