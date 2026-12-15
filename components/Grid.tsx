import Link from 'next/link';
import type { Product } from '@/lib/shared';
import ProductCard from './ProductCard';

export function Grid({ products, row }: { products: Product[]; row?: boolean }) {
  if (!products.length) return <p className="mute">No pairs here yet. <Link href="/shop"><u>Shop all sneakers</u></Link></p>;
  return <div className={row ? 'row' : 'grid'}>{products.map((p) => <ProductCard key={p.id} p={p} />)}</div>;
}

export function Section({
  title,
  products,
  row,
  href,
  linkLabel = 'View all',
}: {
  title: string;
  products: Product[];
  row?: boolean;
  href?: string;
  linkLabel?: string;
}) {
  if (!products.length) return null;
  return (
    <section>
      <div className="sec-head">
        <h2>{title}</h2>
        {href && <Link href={href} className="sec-link">{linkLabel} →</Link>}
      </div>
      <Grid products={products} row={row} />
    </section>
  );
}
