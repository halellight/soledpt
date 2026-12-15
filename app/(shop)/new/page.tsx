import type { Metadata } from 'next';
import ListPage from '@/components/ListPage';
import { getProducts, Query } from '@/lib/catalog';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'New arrivals', description: 'The latest pairs to land at Sole Dpt.' };

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  const all = await getProducts();
  return <ListPage title="New arrivals" products={[...all].reverse().slice(0, 8)} query={await searchParams} />;
}
