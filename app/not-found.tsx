import Link from "next/link";

export default function NotFound() {
  return <main className="shell missing">
    <span className="eyebrow">404 / PAGE NOT FOUND</span>
    <h1>Page not found.</h1>
    <p>This page or product is unavailable. Explore the catalog to find another item.</p>
    <Link className="back-link" href="/#catalog">← Back to catalog</Link>
  </main>;
}
