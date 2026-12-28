// Public pages exist in Indonesian (/works) and English (/en/works). The middleware strips
// the /en prefix and sets locals.lang; pages write both texts inline: t('Halo', 'Hello').
export type Lang = 'id' | 'en';

/** Only these public pages have an English version. Keep admin and API paths out: /en/... skips their login check. */
export const EN_PAGES = /^\/en(\/|\/works|\/works\/[^/]+|\/booking|\/proof\/[^/]+)?\/?$/;

export function i18n(locals: { lang?: Lang }) {
  const lang: Lang = locals.lang ?? 'id';
  return {
    lang,
    t: (id: string, en: string) => (lang === 'en' ? en : id),
    /** Internal link in the current language. */
    href: (path: string) => (lang === 'en' ? `/en${path === '/' ? '' : path.replace(/^\/(?=#)/, '')}` : path),
    /** Portfolio category names come from the admin in Indonesian. */
    group: (name = '') => (lang === 'en' ? name.replace(/\bWisuda\b/i, 'Graduation') : name)
  };
}
