"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="shell state-panel" role="alert">
    <span className="eyebrow">SOMETHING WENT WRONG</span>
    <h1>Let us try again.</h1>
    <p>We couldn’t load this page. Try again, or head back to the catalog.</p>
    <div className="state-actions"><button className="state-button" onClick={reset}>Try again</button><Link className="back-link" href="/">Back to catalog</Link></div>
  </main>;
}
