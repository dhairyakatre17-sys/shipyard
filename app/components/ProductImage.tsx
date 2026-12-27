import Image from "next/image";
import type { Product } from "../data/products";
import { sitePath } from "../lib/site-path";

export function ProductImage({ product, detail = false, featured = false }: { product: Product; detail?: boolean; featured?: boolean }) {
  return <div className={detail ? "detail-art photo-frame" : "card-image photo-frame"}>
    <Image
      src={sitePath(product.image)}
      alt={product.imageAlt}
      fill
      preload={detail || featured}
      fetchPriority={detail || featured ? "high" : undefined}
      sizes={detail ? "(max-width: 700px) 100vw, 55vw" : "(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"}
      className="product-photo"
    />
  </div>;
}
