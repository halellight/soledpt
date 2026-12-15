import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ListPage from '@/components/ListPage';
import { getProducts, Query } from '@/lib/catalog';
import { BRANDS, slugify } from '@/lib/shared';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Query> };

async function find(slug: string) {
  const all = await getProducts();
  const brand = [...BRANDS, ...all.map((p) => p.brand)].find((b) => slugify(b) === slug);
  return { brand, products: all.filter((p) => slugify(p.brand) === slug) };
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand } = await find((await params).slug);
  return brand ? { title: `${brand} sneakers`, description: `Shop ${brand} sneakers under ₦100,000 at Sole Dpt.` } : {};
}
export default async function Page({ params, searchParams }: Props) {
  const { brand, products } = await find((await params).slug);
  if (!brand) notFound();
  return <ListPage title={brand} products={products} query={await searchParams} />;
}
