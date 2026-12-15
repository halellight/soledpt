import Link from 'next/link';
import { slugify } from '@/lib/shared';
import CartLink from './CartLink';

const NAV_BRANDS = ['Nike', 'Adidas', 'New Balance', 'Air Jordan', 'Asics'];

export default function Header() {
  return (
    <>
      {/* <div className="bar">Affordable sneakers for you · Nationwide delivery across Nigeria</div> */}
      <header>
        <div className="top">
          <Link className="logo" href="/">SOLE DPT.</Link>
          <nav aria-label="Main navigation">
            <Link href="/new">New Arrivals</Link>
            <Link href="/shop">Shop All</Link>
            {NAV_BRANDS.map((b) => <Link key={b} href={`/brand/${slugify(b)}`}>{b}</Link>)}
            <Link href="/sale" className="nav-sale">Sale</Link>
          </nav>
          <div className="tools">
            <form action="/search" className="search">
              <input name="q" type="search" placeholder="Search…" aria-label="Search sneakers" />
            </form>
            <Link href="/wishlist">Wishlist</Link>
            <CartLink />
          </div>
        </div>
      </header>
    </>
  );
}
