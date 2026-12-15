import type { Metadata } from 'next';
import ListPage from '@/components/ListPage';
import { getProducts, Query, search } from '@/lib/catalog';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Search', robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  const q = await searchParams;
  const text = (Array.isArray(q.q) ? q.q[0] : q.q) ?? '';
  const found = text ? search(await getProducts(), text) : [];
  return <ListPage title={text ? `Results for “${text}”` : 'Search'} products={found} query={q} />;
}
