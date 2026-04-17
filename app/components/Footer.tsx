import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-canvas">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="font-serif text-3xl tracking-[0.2em] text-ink"
            >
              CLIP<span className="text-brass">.</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/60">
              A Melbourne atelier devoted to the paperclip. Engineered for
              precision. Crafted for permanence.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.3em] text-ink/50">
              Explore
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-ink/80">
              <li>
                <Link href="/about" className="hover:text-ink">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-ink">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-ink">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-ink">
                  Shipping
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.3em] text-ink/50">
              Atelier
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-ink/80">
              <li>42 Collins Street</li>
              <li>Melbourne VIC 3000</li>
              <li>Australia</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-ink/10 pt-8 text-xs text-ink/50 md:flex-row md:items-center">
          <p>© 2026 CLIP. All rights reserved.</p>
          <p className="tracking-[0.2em] uppercase">
            Designed in Melbourne · Made to last
          </p>
        </div>
      </div>
    </footer>
  );
}
