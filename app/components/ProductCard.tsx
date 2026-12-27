import Link from "next/link";
import type { Product } from "../data/products";
import { formatPrice } from "../data/products";
import { ProductImage } from "./ProductImage";

export function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  return <Link className="product-card" href={"/products/" + product.id}>
    <ProductImage product={product} featured={featured} />
    <div className="card-info">
      <span className="eyebrow">{product.category}</span>
      <div className="card-title"><h3>{product.name}</h3><span className="card-arrow" aria-hidden="true">↗</span></div>
      <span className="price">{formatPrice(product.price)}</span>
    </div>
  </Link>;
}
