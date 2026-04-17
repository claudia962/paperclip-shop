"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

export default function Navbar() {
  const { itemCount, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-10">
        <Link
          href="/"
          className="font-serif text-2xl tracking-[0.2em] text-ink md:text-3xl"
        >
          CLIP<span className="text-brass">.</span>
        </Link>

        <nav className="hidden items-center gap-10 text-xs uppercase tracking-[0.25em] text-ink/70 md:flex">
          <Link href="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <Link href="/about" className="transition-colors hover:text-ink">
            About
          </Link>
        </nav>

        <button
          type="button"
          onClick={openCart}
          aria-label={`Open cart (${itemCount} ${
            itemCount === 1 ? "item" : "items"
          })`}
          className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M6 7h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z" />
            <path d="M9 7V5a3 3 0 1 1 6 0v2" />
          </svg>
          {itemCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-brass px-1 text-[10px] font-medium text-canvas">
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
