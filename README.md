# Sole Dpt.

A Next.js (App Router) shop with a real URL for every page, Supabase for products and orders, and Paystack for payment.

## Pages
| URL | What it is |
|---|---|
| `/` | Home |
| `/shop`, `/new`, `/sale` | Listings with filters (filters live in the URL, so they can be shared) |
| `/product/nike-dunk-low-panda-white-12` | One page per pair. The number on the end is the product id; a wrong slug redirects to the correct URL |
| `/brand/nike`, `/style/retro` | Brand and style listings |
| `/search?q=dunk` | Search |
| `/cart`, `/checkout`, `/wishlist` | Shopping |
| `/order/success`, `/order/failed` | Where Paystack sends customers back |
| `/about`, `/contact`, `/faqs`, `/delivery`, `/returns` | Info pages |
| `/admin` | Your orders dashboard (password protected) |
| `/sitemap.xml`, `/robots.txt` | Generated automatically for Google |

Each product page has its own title, description, share image and Google product data, so links look good on WhatsApp and can appear in search.

## Where things live
- `lib/shared.ts` holds your settings: WhatsApp number, delivery fees, brands and styles. Edit this one file.
- `app/(shop)/` holds the store pages. `components/` holds the shared pieces. `app/api/` holds checkout, Paystack and admin.

## Run it in VS Code
1. Install Node.js (LTS, v20.6 or newer). Open this folder in VS Code, then open Terminal.
2. Create a Supabase project. In its SQL Editor run `supabase/schema.sql`, then `supabase/storage.sql`.
3. Copy `.env.example` to `.env.local` and fill in your Supabase URL, secret key, Paystack TEST secret key, and an ADMIN_PASSWORD.
4. `npm install`, then `npm run dev`, then open http://localhost:3000

## Add your products
1. Put your own photos in `images/`.
2. Copy `products.example.csv` to `products.csv` and add a row per pair. `sizes` looks like `42:2|43:1`. `price` is whole naira, max 99999. `was` is the old price for a sale, or 0.
3. Run `npm run import`. Re-running updates existing rows instead of duplicating them.

You can also edit the `products` table in Supabase directly. Set `active` to false to hide a pair. Pages refresh within about 30 seconds of a change.

## Manage orders
Open `/admin`, enter your ADMIN_PASSWORD, and you'll see paid orders with customer details, a WhatsApp link and buttons to mark shipped, delivered or refunded. Only ship orders marked PAID. `paid_check_stock` means paid but short of stock: restock or refund.

## Before going live
- Deploy to Vercel, add the same environment variables there, and set SITE_URL to your domain.
- In Paystack, set the webhook URL to https://YOUR-DOMAIN/api/paystack/webhook (it can't reach localhost).
- Complete Paystack business activation, then switch to the live secret key.
- Set real delivery fees in `lib/shared.ts` (one place now).
- Finalise the returns policy and add a privacy notice (you collect personal data).
- Place a test order end to end, including a failed payment.
