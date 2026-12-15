import type { Metadata } from 'next';
import { STORE, wa } from '@/lib/shared';

export const metadata: Metadata = { title: 'Contact us', description: 'Chat with Sole Dpt. on WhatsApp.' };
export default function Page() {
  return (
    <section className="prose">
      <h1>Contact us</h1>
      <p><a className="btn main" target="_blank" rel="noopener" href={wa('Hi Sole Dpt., I need help with an order.')}>Chat on WhatsApp</a></p>
      <p>WhatsApp: +{STORE.whatsapp.replace(/^234/, '234 ')}</p>
      <p className="mute">We reply during business hours, Monday to Saturday.</p>
    </section>
  );
}
