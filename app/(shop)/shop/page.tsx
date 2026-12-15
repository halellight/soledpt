import type { Metadata } from 'next';
import ListPage from '@/components/ListPage';
import { getProducts, Query } from '@/lib/catalog';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Shop all sneakers', description: 'Every sneaker in the Sole Dpt. department, all under ₦100,000.' };

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  const all = await getProducts();
  return <ListPage title="Shop all sneakers" products={all} query={await searchParams} />;
}
