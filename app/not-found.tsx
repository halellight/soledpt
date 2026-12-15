import Link from 'next/link';
export default function NotFound() {
  return <main><section><h1>Page not found</h1><p>That link doesn’t lead anywhere. <Link href="/"><u>Back to Sole Dpt.</u></Link></p></section></main>;
}
