import type { Metadata } from 'next';
import ListPage from '@/components/ListPage';
import { getProducts, Query } from '@/lib/catalog';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Sale', description: 'Marked-down sneakers at Sole Dpt., while sizes last.' };

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  const all = await getProducts();
  return <ListPage title="Sale" products={all.filter((p) => p.was > p.price)} query={await searchParams} />;
}
