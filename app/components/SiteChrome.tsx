import Link from "next/link";
import { sitePath } from "../lib/site-path";

export function Brand() {
  return <Link href="/" className="brand" aria-label="ShipYard home"><svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="10" fill="currentColor"/><path d="M18 6V24H8L18 6Z" fill="#f8f6ef"/><path d="M21 10L29 24H21Z" fill="#e39b68"/><path d="M8 28Q13 25 18 28T28 28" stroke="#f8f6ef" strokeWidth="2" fill="none"/></svg><span>ShipYard</span></Link>;
}
export function SiteHeader() {
  return <header className="site-header"><div className="shell header-inner"><Brand /><nav aria-label="Main navigation"><Link href="/#catalog">Catalog</Link><Link href="/#about">About</Link></nav></div></header>;
}
export function SiteFooter() {
  return <footer className="site-footer" id="about"><div className="shell footer-inner"><Brand /><p>Thoughtful gear for the water and beyond.</p><a className="credits-link" href={sitePath("/products/credits.txt")}>Image credits</a><span>Field Supply Collection</span></div></footer>;
}
