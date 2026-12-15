import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'About Sole Dpt.', description: 'Sole Dpt. is the sneaker department for people who care how they dress and what they spend.' };
export default function Page() {
  return <section className="prose"><h1>About Sole Dpt.</h1><p>Sole Dpt. is the sneaker department for people who care how they dress and what they spend. Our mission is to make good style reachable. Our vision is to be Nigeria’s most trusted name in everyday sneaker culture.</p></section>;
}
