"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
  } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            key="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-canvas shadow-2xl"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="font-serif text-2xl">Your Cart</h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-xl">Your cart is empty.</p>
                  <p className="mt-2 max-w-xs text-sm text-ink/60">
                    Begin with a single, considered object.
                  </p>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-ink underline-offset-4 hover:underline"
                  >
                    Continue browsing
                  </button>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-4 border-b border-ink/10 pb-6 last:border-b-0"
                    >
                      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded bg-ink/5">
                        <Image
                          src={`https://picsum.photos/seed/${item.imageSeed}/200/200`}
                          alt={item.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-serif text-lg leading-tight">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 text-xs text-ink/60">
                              {item.description}
                            </p>
                          </div>
                          <p className="font-serif text-base">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="flex items-center border border-ink/15">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="h-8 w-8 text-sm text-ink/70 hover:bg-ink/5"
                            >
                              −
                            </button>
                            <span className="w-8 text-center text-sm">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="h-8 w-8 text-sm text-ink/70 hover:bg-ink/5"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="text-[11px] uppercase tracking-[0.2em] text-ink/50 hover:text-ink"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-ink/10 bg-canvas px-6 py-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.25em] text-ink/60">
                    Subtotal
                  </span>
                  <span className="font-serif text-xl">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <p className="mb-5 text-xs text-ink/50">
                  Shipping and taxes calculated at checkout.
                </p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="inline-flex w-full items-center justify-center bg-brass px-6 py-4 text-xs uppercase tracking-[0.3em] text-canvas transition-colors hover:bg-brass-dark"
                >
                  Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
