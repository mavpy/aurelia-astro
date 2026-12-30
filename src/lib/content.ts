import { getCollection, type CollectionEntry } from 'astro:content';
import { locales } from './i18n';

type Name = 'services' | 'dentists' | 'posts';

/** Collection entries in CMS order, translated where a translation exists. Ids stay the English slugs. */
export async function ordered<C extends Name>(name: C, locale = 'en'): Promise<CollectionEntry<C>[]> {
  const entries = (await getCollection(name)) as CollectionEntry<Name>[];
  const translations = locale === 'en' ? [] : await getCollection(`${name}I18n`);
  const merged = entries.map((entry) => {
    const translation = translations.find((x) => x.id === `${locale}/${entry.id}`);
    // The translated entry carries the rendered body, so spread it over the English one
    return translation ? { ...translation, id: entry.id, data: { ...entry.data, ...translation.data } } : entry;
  });
  return merged.sort((a, b) => a.data.order - b.data.order) as CollectionEntry<C>[];
}

/** getStaticPaths entries for a detail page: every entry in every language */
export async function entryPaths(name: Name) {
  const paths = locales.map(async (locale) => {
    const entries = await ordered(name, locale);
    const lang = locale === 'en' ? undefined : locale;
    return entries.map((entry) => ({ params: { lang, slug: entry.id }, props: { entry, entries } }));
  });
  return (await Promise.all(paths)).flat();
}
