import Link from "next/link";
import type { Product } from "../data/products";
import { formatPrice } from "../data/products";
import { ProductArtwork } from "./ProductArtwork";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="product-card" href={"/products/" + product.id}>
      <div className="card-image"><ProductArtwork product={product} /></div>
      <div className="card-info">
        <span className="eyebrow">{product.category}</span>
        <div className="card-title"><h3>{product.name}</h3><span className="card-arrow" aria-hidden="true">↗</span></div>
        <span className="price">{formatPrice(product.price)}</span>
      </div>
    </Link>
  );
}
