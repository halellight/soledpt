import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import AddToCart from '@/components/AddToCart';
import { Section } from '@/components/Grid';
import Photo from '@/components/Photo';
import RecentlyViewed from '@/components/RecentlyViewed';
import { getProduct, getProducts } from '@/lib/catalog';
import { discount, naira, productHref, slugify, sizesOf } from '@/lib/shared';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };

// URLs look like /product/nike-dunk-low-panda-white-12. The number on the end is the product id.
const idOf = (slug: string) => Number(/-(\d+)$/.exec(slug)?.[1]);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct(idOf((await params).slug));
  if (!p) return {};
  const title = `${p.brand} ${p.name}, ${p.colour}`;
  const description = `${title} for ${naira(p.price)}. ${p.condition}. Delivered nationwide from Sole Dpt.`;
  return {
    title, description, alternates: { canonical: productHref(p) },
    openGraph: { title, description, images: p.image_url ? [p.image_url] : undefined },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = await getProduct(idOf(slug));
  if (!p) notFound();
  if (slug !== productHref(p).split('/')[2]) permanentRedirect(productHref(p)); // old or mistyped slug: send to the real URL

  const all = await getProducts();
  const related = all.filter((x) => x.id !== p.id && (x.style === p.style || x.brand === p.brand)).slice(0, 4);
  const sizes = sizesOf(p), d = discount(p), title = `${p.brand} ${p.name}`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'Product', name: title, color: p.colour, brand: { '@type': 'Brand', name: p.brand },
    description: `${title} in ${p.colour}. ${p.condition}.`, image: p.image_url ? [p.image_url] : undefined,
    offers: { '@type': 'Offer', priceCurrency: 'NGN', price: p.price, availability: `https://schema.org/${sizes.length ? 'InStock' : 'OutOfStock'}` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href={`/brand/${slugify(p.brand)}`}>{p.brand}</Link> / {p.name}
      </nav>
      <div className="pdp">
        <Photo src={p.image_url} label={`${title}, ${p.colour}`} />
        <div>
          <h1 style={{ fontSize: '2rem' }}>{title}</h1>
          <p>{p.colour}. <b>{naira(p.price)}</b> {d > 0 && <><s className="mute">{naira(p.was)}</s> <span className="sale">-{d}%</span></>}</p>
          <AddToCart id={p.id} title={`${title} (${p.colour})`} sizes={sizes} />
          <p className="mute">Condition: {p.condition}</p>
          <p className="mute">Delivery: <Link href="/delivery"><u>rates and times</u></Link>. Returns: <Link href="/returns"><u>policy</u></Link>.</p>
        </div>
      </div>
      <Section title="Related pairs" products={related} />
      <RecentlyViewed currentId={p.id} />
    </>
  );
}
