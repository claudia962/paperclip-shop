"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToProducts = () => {
    const el = document.getElementById("products");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto flex min-h-[88vh] max-w-7xl flex-col items-center justify-center px-6 py-24 text-center md:px-10">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] uppercase tracking-[0.4em] text-ink/50"
        >
          Melbourne — Est. 1987
        </motion.p>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 font-serif text-[20vw] leading-[0.9] tracking-tight text-ink md:text-[14rem]"
        >
          CLIP<span className="text-brass">.</span>
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-xl font-serif text-xl italic text-ink/75 md:text-2xl"
        >
          Engineered for precision. Crafted for permanence.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <button
            type="button"
            onClick={scrollToProducts}
            className="group inline-flex items-center gap-3 bg-brass px-10 py-4 text-xs uppercase tracking-[0.3em] text-canvas transition-colors hover:bg-brass-dark"
          >
            Shop Now
            <span
              aria-hidden
              className="inline-block transition-transform group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
