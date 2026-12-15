// Usage: put photos in ./images, fill in ./products.csv, then run: npm run import
// Safe to re-run: a row with the same name + brand + colour is updated, not duplicated.
import { createClient } from '@supabase/supabase-js';
import { readFileSync, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const STYLES = ['essentials', 'streetwear', 'running', 'minimalist', 'retro', 'statement'];
const TYPES = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((x) => x.trim()));
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] ?? '').trim()])));
}

if (!existsSync('products.csv')) { console.error('Create products.csv first (copy products.example.csv).'); process.exit(1); }
const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
let ok = 0;

for (const [n, r] of parseCsv(readFileSync('products.csv', 'utf8')).entries()) {
  const label = `Row ${n + 2} (${r.brand} ${r.name})`;
  const price = Number(r.price), was = Number(r.was || 0);
  if (!r.name || !r.brand || !r.colour || !r.condition) { console.error(`${label}: name, brand, colour and condition are required`); continue; }
  if (!Number.isInteger(price) || price < 1 || price > 99999) { console.error(`${label}: price must be a whole number from 1 to 99999`); continue; }
  if (was && was <= price) { console.error(`${label}: "was" must be higher than price (or 0)`); continue; }
  if (!STYLES.includes(r.style)) { console.error(`${label}: style must be one of ${STYLES.join(', ')}`); continue; }
  const stock = {};
  for (const part of r.sizes.split('|').filter(Boolean)) {
    const [size, qty] = part.split(':').map((x) => x.trim());
    if (!/^\d{2}$/.test(size) || !Number.isInteger(Number(qty)) || Number(qty) < 0) { console.error(`${label}: bad sizes "${r.sizes}" (use 42:2|43:1)`); continue; }
    stock[size] = Number(qty);
  }
  let image_url = null;
  if (r.image) {
    const file = join('images', r.image), type = TYPES[extname(r.image).toLowerCase()];
    if (!existsSync(file) || !type) { console.error(`${label}: image "${r.image}" not found in ./images or not jpg/png/webp`); continue; }
    const path = `${Date.now()}-${r.image.replace(/[^\w.-]/g, '_')}`;
    const up = await db.storage.from('products').upload(path, readFileSync(file), { contentType: type });
    if (up.error) { console.error(`${label}: upload failed: ${up.error.message}`); continue; }
    image_url = db.storage.from('products').getPublicUrl(path).data.publicUrl;
  }
  const row = { name: r.name, brand: r.brand, colour: r.colour, price, was, style: r.style, condition: r.condition, stock, pop: 50, ...(image_url && { image_url }) };
  const { data: found } = await db.from('products').select('id').eq('name', r.name).eq('brand', r.brand).eq('colour', r.colour).maybeSingle();
  const { error } = found ? await db.from('products').update(row).eq('id', found.id) : await db.from('products').insert(row);
  if (error) console.error(`${label}: ${error.message}`); else { ok++; console.log(`${found ? 'Updated' : 'Added'}: ${r.brand} ${r.name}`); }
}
console.log(`Done. ${ok} product(s) saved.`);
