import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getProduct, products } from "../../data/products";
import { ProductImage } from "../../components/ProductImage";
import { ReviewsLoader } from "../../components/ReviewsLoader";

type ProductPageProps = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProduct((await params).id);
  return product
    ? { title: product.name, description: product.description }
    : { title: "Product not found", description: "This product could not be found." };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = getProduct((await params).id);
  if (!product) notFound();
  return <main className="shell detail-main">
    <Link className="back-link" href="/#catalog">← Back to catalog</Link>
    <article className="detail">
      <ProductImage product={product} detail />
      <div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1>
        <p className="detail-price">{formatPrice(product.price)}</p><p className="description">{product.description}</p>
        <dl><div><dt>Color</dt><dd>{product.color}</dd></div><div><dt>Collection</dt><dd>Field Supply</dd></div></dl>
      </div>
    </article>
    <ReviewsLoader productId={product.id} />
  </main>;
}
