import type { Metadata } from 'next';
import Link from 'next/link';
import { wa } from '@/lib/shared';

export const metadata: Metadata = { title: 'Payment not confirmed', robots: { index: false } };
export default function Page() {
  return (
    <section className="prose">
      <h1>Payment not confirmed</h1>
      <p>If you were charged, <a href={wa('Hi Sole Dpt., my payment was charged but my order did not confirm.')} target="_blank" rel="noopener"><u>message us on WhatsApp</u></a> before trying again.</p>
      <Link className="btn" href="/cart">Back to cart</Link>
    </section>
  );
}
