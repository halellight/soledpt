import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ListPage from '@/components/ListPage';
import { getProducts, Query } from '@/lib/catalog';
import { STYLES } from '@/lib/shared';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Query> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const name = STYLES[(await params).slug];
  return name ? { title: name, description: `${name} at Sole Dpt. Every pair under ₦100,000.` } : {};
}
export default async function Page({ params, searchParams }: Props) {
  const { slug } = await params;
  if (!STYLES[slug]) notFound();
  const all = await getProducts();
  return <ListPage title={STYLES[slug]} products={all.filter((p) => p.style === slug)} query={await searchParams} />;
}
