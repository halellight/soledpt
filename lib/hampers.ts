import { naira } from '@/lib/shared';

// Flip to false after the season to hide the whole section.
export const HAMPERS_LIVE = true;

export type Hamper = {
  slug: string;
  name: string;
  price: number;
  image: string; // path inside /public
  blurb: string;
  items: string[];
  note?: string;
};

// Ordered cheapest to most expensive.
export const HAMPERS: Hamper[] = [
  {
    slug: 'little-cheer-gift-bag',
    name: 'Little Cheer Gift Bag',
    price: 25000,
    image: 'images/giftbag-1.jpg',
    blurb: 'Snacks, a candle and cosy socks in a ready-to-gift bag.',
    items: [
      'Gift bag with tissue paper and card',
      'Pringles (large can)',
      'Cadbury Dairy Milk bar',
      'Oreo or Digestive biscuits',
      'Sparkling grape juice (non-alcoholic)',
      'Small scented candle',
      'Pair of socks',
    ],
  },
  {
    slug: 'the-detty-hamper',
    name: 'The Detty Hamper',
    price: 42000,
    image: 'images/hamper-1.jpg',
    blurb: 'Chocolates, cookies, a candle and a mug. A proper gift without the stress.',
    items: [
      'Hamper box with ribbon',
      'Ferrero Rocher (8 pieces)',
      'Pringles (large can)',
      'Sparkling grape juice (non-alcoholic)',
      'Cookie tin',
      'Scented candle',
      'Ceramic mug',
    ],
  },
  {
    slug: 'the-big-boss-hamper',
    name: 'The Big Boss Hamper',
    price: 58000,
    image: 'images/hamper-2.jpg',
    blurb: 'Our biggest box: chocolates, wine, cookies and a candle.',
    items: [
      'Premium hamper box with ribbon and card',
      'Ferrero Rocher (16 pieces)',
      'Bottle of wine',
      'Cookie tin',
      'Toblerone',
      'Pringles (large can)',
      'Large scented candle',
      'Ceramic mug',
    ],
    note: 'No alcohol? We’ll swap the wine for two bottles of sparkling juice.',
  },
];

// Set NEXT_PUBLIC_WHATSAPP_NUMBER in Vercel, digits only, with country code (e.g. 234XXXXXXXXXX).
export function orderLink(h: Hamper): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '';
  const text =
    `Hi Sole Dpt., I’d like to order the ${h.name} (${naira(h.price)}).\n` +
    `Delivery location: `;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
