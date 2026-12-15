import type { Metadata } from 'next';
import OrderSuccess from '@/components/OrderSuccess';

export const metadata: Metadata = { title: 'Payment received', robots: { index: false } };
export default function Page() { return <OrderSuccess />; }
