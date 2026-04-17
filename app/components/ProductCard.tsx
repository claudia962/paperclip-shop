"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Product } from "@/app/data/products";
import { useCart } from "@/app/context/CartContext";

type Props = {
  product: Product;
  index: number;
};

export default function ProductCard({ product, index }: Props) {
  const { addToCart } = useCart();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink/5">
        <Image
          src={`https://picsum.photos/seed/${product.imageSeed}/800/1000`}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-xl leading-tight">{product.name}</h3>
          <p className="font-serif text-lg text-ink">
            ${product.price.toFixed(2)}
          </p>
        </div>
        <p className="mt-1 text-xs text-ink/50">{product.details}</p>
        <p className="mt-3 font-serif italic text-ink/70">{product.tagline}</p>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="mt-6 w-full border border-ink/80 py-3 text-[11px] uppercase tracking-[0.3em] text-ink transition-colors hover:bg-ink hover:text-canvas"
        >
          Add to Cart
        </button>
      </div>
    </motion.article>
  );
}
