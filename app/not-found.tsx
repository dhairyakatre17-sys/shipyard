import Link from "next/link";
export default function NotFound() {
  return <main className="shell missing"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>Off the chart.</h1><p>That page could not be found. Head back to the catalog to explore the collection.</p><Link className="back-link" href="/#catalog">← Back to catalog</Link></main>;
}
