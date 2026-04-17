import { products } from "@/app/data/products";
import ProductCard from "./ProductCard";
import FadeInSection from "./FadeInSection";

export default function ProductGrid() {
  return (
    <section id="products" className="border-t border-ink/10 bg-canvas">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <FadeInSection as="header" className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.4em] text-ink/50">
            The Collection
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
            Four objects. Each one, considered.
          </h2>
          <p className="mt-5 max-w-lg text-ink/60">
            Small enough to overlook. Engineered as if it could not be.
          </p>
        </FadeInSection>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
