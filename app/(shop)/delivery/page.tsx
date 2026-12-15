import type { Metadata } from 'next';
import { FEES, naira } from '@/lib/shared';

export const metadata: Metadata = { title: 'Shipping and delivery', description: 'Delivery rates and times across Nigeria.' };
export default function Page() {
  return (
    <section className="prose">
      <h1>Shipping and delivery</h1>
      <p>We deliver nationwide.</p>
      <p>Lagos: {naira(FEES.Lagos)}, 1 to 3 working days.<br />
        Abuja and Port Harcourt (FCT, Rivers): {naira(FEES.FCT)}, 2 to 4 working days.<br />
        Other states: {naira(FEES.other)}, 3 to 7 working days.</p>
    </section>
  );
}
