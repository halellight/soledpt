import type { Metadata } from 'next';
import WishlistView from '@/components/WishlistView';

export const metadata: Metadata = { title: 'Your wishlist', robots: { index: false } };
export default function Page() { return <WishlistView />; }
