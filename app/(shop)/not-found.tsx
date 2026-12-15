import Link from 'next/link';
export default function NotFound() {
  return <section><h1>We couldn’t find that page</h1><p>The pair or page may have been removed. <Link href="/shop"><u>Shop all sneakers</u></Link></p></section>;
}
