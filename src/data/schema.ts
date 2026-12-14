import { site } from './site';
import { link, file } from './url';

export const personSchema = (base: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': new URL(link('/#person'), base).href,
  name: site.name,
  jobTitle: site.role,
  image: new URL(file('/yelda-kekeme.jpg'), base).href,
  url: new URL(link('/'), base).href,
  email: `mailto:${site.email}`,
  telephone: `+${site.whatsapp}`,
  sameAs: [site.instagram, site.behance],
  address: { '@type': 'PostalAddress', addressLocality: 'İstanbul', addressCountry: 'TR' },
});

export const businessSchema = (base: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': new URL(link('/#business'), base).href,
  name: `${site.name} Photography`,
  description: site.description,
  url: new URL(link('/'), base).href,
  image: new URL(file('/og-default.jpg'), base).href,
  email: site.email,
  telephone: `+${site.whatsapp}`,
  areaServed: ['İstanbul', 'Bodrum', 'Türkiye'],
  address: { '@type': 'PostalAddress', addressLocality: 'İstanbul', addressCountry: 'TR' },
  founder: { '@id': new URL(link('/#person'), base).href },
  sameAs: [site.instagram, site.behance],
  knowsAbout: ['Yemek fotoğrafçılığı', 'Restoran fotoğrafçılığı', 'Hospitality fotoğrafçılığı', 'Portre fotoğrafçılığı'],
});

export const breadcrumbSchema = (base: URL, items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem', position: i + 1, name: it.name, item: new URL(link(it.path), base).href,
  })),
});
