import Image from "next/image";
import { sitePath } from "../lib/site-path";

export function Hero() {
  return <section className="hero">
    <div className="hero-copy"><span className="hero-kicker"><i /> FIELD SUPPLY / 001</span><h1>Gear for the<br/>waterline.</h1><p>Purposeful essentials for days on the water and wherever the shore takes you.</p><a className="hero-link" href="#catalog">Explore the catalog <span aria-hidden="true">↓</span></a></div>
    <Image className="hero-art" src={sitePath("/hero-coast.svg")} alt="" width={560} height={300} loading="eager" />
  </section>;
}
