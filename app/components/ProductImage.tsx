import Image from "next/image";
import type { Product } from "../data/products";

export function ProductImage({ product, detail = false, eager = false }: { product: Product; detail?: boolean; eager?: boolean }) {
  return <div className={detail ? "detail-art photo-frame" : "card-image photo-frame"}>
    <Image
      src={product.image}
      alt={product.imageAlt}
      fill
      preload={detail}
      loading={eager ? "eager" : undefined}
      sizes={detail ? "(max-width: 700px) 100vw, 55vw" : "(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"}
      className="product-photo"
    />
  </div>;
}
