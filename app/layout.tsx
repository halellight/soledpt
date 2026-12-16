import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'https://soledpt.vercel.app'),
  title: { default: 'Sole Dpt. | Sneakers under ₦100K', template: '%s | Sole Dpt.' },
  description: 'Affordable sneakers for you.',
  icons: { icon: '/favicon.ico' },
  openGraph: {
    siteName: 'Sole Dpt.',
    type: 'website',
    locale: 'en_NG',
    images: [{ url: '/og.png', alt: 'Sole Dpt. — Sneakers under ₦100K' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og.png'],
  },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
