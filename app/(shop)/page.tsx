import Link from 'next/link';
import { Section } from '@/components/Grid';
import Photo from '@/components/Photo';
import { getProducts } from '@/lib/catalog';
import { BRANDS, STORE, STYLES, slugify, wa } from '@/lib/shared';
import HampersSection from '@/components/HampersSection';

// inside your home page JSX


export const dynamic = 'force-dynamic';

export default async function Home() {
  const all = await getProducts();
  const newest = [...all].reverse();
  const best = [...all].sort((a, b) => b.pop - a.pop).slice(0, 4);
  const under50 = all.filter((p) => p.price < 50000).slice(0, 8);
  const under100 = all.filter((p) => p.price >= 50000).slice(0, 8);

  return (
    <>
      <section className={`hero${STORE.hero ? '' : ' hero-solo'}`}>
        {STORE.hero && (
          <>
            <img className="hero-bg" src={STORE.hero} alt="" fetchPriority="high" />
            <div className="hero-overlay" aria-hidden="true" />
          </>
        )}
        <div className="hero-copy">
          {/* <span className="eyebrow">Curated under ₦100K</span> */}
          <h1>Your next pair is here.</h1>
          {/* <p className="mute hero-sub">Fresh sneakers at everyday prices. Always under ₦100,000, delivered nationwide.</p> */}
          <div className="hero-actions">
            <Link className="btn main" href="/shop">Shop sneakers</Link>
            <Link className="btn" href="/new">New arrivals</Link>
          </div>
        </div>
      </section>


      <Section title="New arrivals" products={newest.slice(0, 8)} row href="/new" />
      <Section title="Best sellers" products={best} href="/shop?sort=pop" />

      <section>
        <div className="sec-head">
          <h2>Shop by brand</h2>
          <Link href="/shop" className="sec-link">All brands →</Link>
        </div>
        <div className="tiles">
          {BRANDS.slice(0, 8).map((b) => (
            <Link key={b} href={`/brand/${slugify(b)}`}>
              <span>{b}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <HampersSection />

      <Section title="Under ₦50K" products={under50} row href="/shop?max=50000" />
      <Section title="Under ₦100K" products={under100} row href="/shop?max=99999" />

      <section className="camp">
        <span className="eyebrow">December Sale</span>
        <h2>Detty December, sorted.</h2>
        <p>Get yours while stock still lasts.</p>
        <Link className="btn camp-btn" href="/sale">Shop the sale</Link>
      </section>

      <section>
        <div className="sec-head">
          <h2>Shop by style</h2>
        </div>
        <div className="tiles">
          {Object.entries(STYLES).map(([k, v]) => (
            <Link key={k} href={`/style/${k}`}>
              <span>{v}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="ethos">
        <div>
          <h2>Not sure of the best shoe to get? Just ask</h2>
          {/* <p className="mute prose">That’s why nothing in the Department costs more than ₦99,999—curated pairs, real stock, and transparent nationwide delivery.</p> */}
        </div>
        <a className="btn main" target="_blank" rel="noopener" href={wa('Hi Sole Dpt., please tell me when new pairs drop.')}>
          Join our WhatsApp community
        </a>
      </section>
    </>
  );
}
