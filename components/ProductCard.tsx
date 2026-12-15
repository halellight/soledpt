import Link from 'next/link';
import { discount, naira, Product, productHref, sizesOf } from '@/lib/shared';
import Photo from './Photo';
import QuickAdd from './QuickAdd';

export default function ProductCard({ p }: { p: Product }) {
  const d = discount(p);
  const href = productHref(p);
  return (
    <article className="card">
      <div className="card-media">
        <Link href={href} className="card-img">
          <Photo src={p.image_url} label={`${p.brand} ${p.name}, ${p.colour}`} />
        </Link>
        {d > 0 && <span className="badge">-{d}%</span>}
        <QuickAdd id={p.id} sizes={sizesOf(p)} />
      </div>
      <div className="card-body">
        <Link href={href} className="card-info">
          <span className="card-brand">{p.brand}</span>
          <h3>{p.name}</h3>
          <span className="card-colour mute">{p.colour}</span>
        </Link>
        <div className="card-price">
          <span>{naira(p.price)}</span>
          {d > 0 && <s className="mute">{naira(p.was)}</s>}
        </div>
      </div>
    </article>
  );
}
