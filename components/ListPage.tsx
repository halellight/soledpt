import { Suspense } from 'react';
import { applyFilters, Query } from '@/lib/catalog';
import { Product, sizesOf } from '@/lib/shared';
import Filters from './Filters';
import { Grid } from './Grid';

// A product listing with working filters. Filter choices live in the URL, so filtered pages can be shared.
export default function ListPage({ title, products, query, intro }: { title: string; products: Product[]; query: Query; intro?: string }) {
  const uniq = <T,>(a: T[]) => [...new Set(a)];
  const filtered = applyFilters(products, query);
  return (
    <section className="list-page">
      <div className="list-head">
        <h1>{title}</h1>
        {intro && <p className="mute prose">{intro}</p>}
      </div>
      <Suspense>
        <Filters
          brands={uniq(products.map((p) => p.brand)).sort()}
          colours={uniq(products.map((p) => p.colour)).sort()}
          sizes={uniq(products.flatMap(sizesOf)).sort((a, b) => a - b)}
          count={filtered.length}
        />
      </Suspense>
      <Grid products={filtered} />
    </section>
  );
}
