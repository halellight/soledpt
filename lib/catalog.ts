import { unstable_cache } from 'next/cache';
import { db } from './server';
import { Product, sizesOf, slugify } from './shared';

// Products are cached for 30 seconds so pages are fast. Checkout always re-checks stock and price in the database.
export const getProducts = unstable_cache(
  async () => {
    const { data, error } = await db().from('products').select('*').eq('active', true).order('id');
    if (error) throw error;
    return (data ?? []) as Product[];
  },
  ['products'],
  { revalidate: 30 },
);

export async function getProduct(id: number) {
  return (await getProducts()).find((p) => p.id === id);
}

export type Query = Record<string, string | string[] | undefined>;
const one = (q: Query, k: string) => { const v = q[k]; return Array.isArray(v) ? v[0] : v; };

export function applyFilters(list: Product[], q: Query) {
  const brand = one(q, 'brand'), colour = one(q, 'colour'), sort = one(q, 'sort');
  const size = Number(one(q, 'size')) || 0, max = Number(one(q, 'max')) || 0;
  const out = list.filter((p) => (!brand || p.brand === brand) && (!colour || p.colour === colour)
    && (!size || sizesOf(p).includes(size)) && (!max || p.price <= max));
  if (sort === 'low') out.sort((a, b) => a.price - b.price);
  else if (sort === 'high') out.sort((a, b) => b.price - a.price);
  else if (sort === 'pop') out.sort((a, b) => b.pop - a.pop);
  return out;
}

export function search(list: Product[], text: string) {
  const words = slugify(text).split('-').filter(Boolean);
  return list.filter((p) => words.every((w) => slugify(`${p.brand} ${p.name} ${p.colour}`).includes(w)));
}
