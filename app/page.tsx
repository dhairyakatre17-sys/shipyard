import { products } from "./data/products";
import { ProductCard } from "./components/ProductCard";
import { Hero } from "./components/Hero";

export default function Home() {
  return <main className="shell home-main"><Hero />
    <section id="catalog" className="catalog" aria-labelledby="catalog-title">
      <div className="section-heading"><div><span className="eyebrow">THE CATALOG</span><h2 id="catalog-title">The collection</h2></div><span className="item-count">{String(products.length).padStart(2, "0")} items</span></div>
      <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
    </section>
  </main>;
}
