import { site } from './site';

export const personSchema = (base: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': new URL('/#person', base).href,
  name: site.name,
  jobTitle: site.role,
  image: new URL('/yelda-kekeme.jpg', base).href,
  url: base.href,
  email: `mailto:${site.email}`,
  sameAs: [site.instagram, site.behance],
  address: { '@type': 'PostalAddress', addressLocality: 'İstanbul', addressCountry: 'TR' },
});

export const businessSchema = (base: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': new URL('/#business', base).href,
  name: `${site.name} Photography`,
  description: site.description,
  url: base.href,
  image: new URL('/og-default.jpg', base).href,
  email: site.email,
  areaServed: ['İstanbul', 'Bodrum', 'Türkiye'],
  address: { '@type': 'PostalAddress', addressLocality: 'İstanbul', addressCountry: 'TR' },
  founder: { '@id': new URL('/#person', base).href },
  sameAs: [site.instagram, site.behance],
  knowsAbout: ['Yemek fotoğrafçılığı', 'Restoran fotoğrafçılığı', 'Hospitality fotoğrafçılığı', 'Portre fotoğrafçılığı'],
});

export const breadcrumbSchema = (base: URL, items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem', position: i + 1, name: it.name, item: new URL(it.path, base).href,
  })),
});
