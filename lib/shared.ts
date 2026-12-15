// Safe to import from both server and browser code. Edit your store settings here.
export type Product = {
  id: number; name: string; brand: string; colour: string; price: number; was: number;
  style: string; pop: number; image_url: string | null; condition: string; stock: Record<string, number>;
};

export const STORE = {
  name: 'Sole Dpt.',
  whatsapp: '2348121173432', // international format, no plus sign
  hero: '/hero.png',         // homepage banner in /public
};

// Delivery fees in naira. Replace with your courier's real rates. Used by checkout, the server and the Delivery page.
export const FEES: Record<string, number> = { Lagos: 3500, FCT: 4500, Rivers: 4500, other: 6000 };

export const STYLES: Record<string, string> = {
  essentials: 'Everyday Essentials', streetwear: 'Streetwear', running: 'Running & Performance',
  minimalist: 'Minimalist Sneakers', retro: 'Retro Classics', statement: 'Statement Sneakers',
};
export const BRANDS = ['Nike', 'Adidas', 'New Balance', 'Puma', 'Asics', 'Converse', 'Reebok', 'Vans', 'Air Jordan'];
export const STATES = 'Abia,Adamawa,Akwa Ibom,Anambra,Bauchi,Bayelsa,Benue,Borno,Cross River,Delta,Ebonyi,Edo,Ekiti,Enugu,FCT,Gombe,Imo,Jigawa,Kaduna,Kano,Katsina,Kebbi,Kogi,Kwara,Lagos,Nasarawa,Niger,Ogun,Ondo,Osun,Oyo,Plateau,Rivers,Sokoto,Taraba,Yobe,Zamfara'.split(',');

export const naira = (n: number) => '₦' + n.toLocaleString('en-NG');
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const productHref = (p: Pick<Product, 'id' | 'brand' | 'name' | 'colour'>) =>
  `/product/${slugify(`${p.brand} ${p.name} ${p.colour}`)}-${p.id}`;
export const sizesOf = (p: Pick<Product, 'stock'>) =>
  Object.entries(p.stock).filter(([, q]) => q > 0).map(([s]) => Number(s)).sort((a, b) => a - b);
export const discount = (p: Pick<Product, 'price' | 'was'>) => (p.was > p.price ? Math.round(100 - (p.price / p.was) * 100) : 0);
export const wa = (text: string) => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;
