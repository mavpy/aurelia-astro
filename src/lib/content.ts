import { getCollection } from 'astro:content';

type Name = 'services' | 'dentists' | 'posts';

/** Collection entries in CMS order. */
export async function ordered<C extends Name>(name: C) {
  const entries = await getCollection(name);
  return entries.sort((a, b) => a.data.order - b.data.order);
}
