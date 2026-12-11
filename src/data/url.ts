// Site bir alt yolda da (ör. kullanıcı.github.io/yeldakekeme/) çalışabilsin diye
// tüm iç linkler ve mutlak adresler buradan üretilir. BASE_URL astro.config'teki `base`tır.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, ''); // '' veya '/yeldakekeme'

/** Sayfa linki: '/isler/em-sherif' → '/yeldakekeme/isler/em-sherif/' */
export function link(path: string): string {
  const [p, hash] = path.split('#');
  const withSlash = p === '' || p.endsWith('/') ? p || '/' : `${p}/`;
  return `${BASE}${withSlash}${hash !== undefined ? `#${hash}` : ''}`;
}

/** public/ altındaki dosya: '/og-default.jpg' → '/yeldakekeme/og-default.jpg' */
export const file = (path: string) => `${BASE}${path}`;

/** Mutlak adres (canonical, schema.org, OG) */
export const absolute = (pathWithBase: string, site: URL | string) => new URL(pathWithBase, site).href;

/** Aktif menü tespiti için base'i ayıkla */
export const stripBase = (pathname: string) => (BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname);
