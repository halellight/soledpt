import type { MetadataRoute } from 'next';
import { getProducts } from '@/lib/catalog';
import { productHref } from '@/lib/shared';

export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL ?? 'http://localhost:3000';
  const pages = ['', '/shop', '/new', '/sale', '/about', '/contact', '/faqs', '/delivery', '/returns'].map((p) => ({ url: base + p }));
  const products = await getProducts().catch(() => []);
  return [...pages, ...products.map((p) => ({ url: base + productHref(p) }))];
}
