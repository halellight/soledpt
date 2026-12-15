import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'FAQs', description: 'Answers about authenticity, sizes, payment and delivery at Sole Dpt.' };
export default function Page() {
  return <section className="prose"><h1>FAQs</h1><><h3>Are the sneakers original?</h3><p>Every listing states its condition (for example, brand new with box) so you know exactly what you are buying.</p><h3>What sizes do you carry?</h3><p>Sizes vary by pair. Only sizes currently in stock are shown on each product.</p><h3>How do I pay?</h3><p>Securely online with Paystack (card, bank transfer or USSD). Your order is confirmed as soon as payment goes through. Questions? Message us on WhatsApp.</p></></section>;
}
