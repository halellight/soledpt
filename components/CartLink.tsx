'use client';
import Link from 'next/link';
import { useStore } from './StoreProvider';

export default function CartLink() {
  const { count } = useStore();
  return <Link href="/cart">Cart ({count})</Link>;
}
