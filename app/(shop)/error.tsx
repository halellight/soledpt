'use client';
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <section><h1>The store couldn’t load</h1><p>Check your connection and try again.</p><button className="main" onClick={reset}>Try again</button></section>;
}
