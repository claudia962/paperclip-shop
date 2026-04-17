"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/app/context/CartContext";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postcode: "",
  });

  const shipping = items.length > 0 ? 9.0 : 0;
  const total = subtotal + shipping;

  const onChange = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <section className="mx-auto flex min-h-[80vh] max-w-3xl items-center justify-center px-6 py-24 md:px-10">
        <AnimatePresence>
          <motion.div
            key="confirmed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-600/10 text-emerald-700"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-10 w-10"
              >
                <path d="M5 12.5l4 4L19 7" />
              </svg>
            </motion.div>

            <h1 className="mt-8 font-serif text-4xl md:text-5xl">
              Order Confirmed.
            </h1>
            <p className="mt-5 max-w-md text-ink/60">
              Thank you. A quiet confirmation has been sent to your inbox. Your
              order will be dispatched from Melbourne within two working days.
            </p>

            <Link
              href="/"
              className="mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-ink underline-offset-4 hover:underline"
            >
              Return Home
            </Link>
          </motion.div>
        </AnimatePresence>
      </section>
    );
  }

  return (
    <section>
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <header className="mb-14 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.4em] text-ink/50">
            Checkout
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
            A final moment of consideration.
          </h1>
        </header>

        <div className="grid gap-14 md:grid-cols-5 md:gap-16">
          <form onSubmit={onSubmit} className="md:col-span-3">
            <fieldset className="space-y-6">
              <legend className="mb-6 text-[11px] uppercase tracking-[0.3em] text-ink/60">
                Contact
              </legend>

              <Field
                label="Full name"
                id="name"
                value={form.name}
                onChange={onChange("name")}
                autoComplete="name"
                required
              />
              <Field
                label="Email"
                id="email"
                type="email"
                value={form.email}
                onChange={onChange("email")}
                autoComplete="email"
                required
              />
            </fieldset>

            <fieldset className="mt-12 space-y-6">
              <legend className="mb-6 text-[11px] uppercase tracking-[0.3em] text-ink/60">
                Shipping Address
              </legend>

              <Field
                label="Address"
                id="address"
                value={form.address}
                onChange={onChange("address")}
                autoComplete="street-address"
                required
              />
              <div className="grid grid-cols-2 gap-6">
                <Field
                  label="City"
                  id="city"
                  value={form.city}
                  onChange={onChange("city")}
                  autoComplete="address-level2"
                  required
                />
                <Field
                  label="Postcode"
                  id="postcode"
                  value={form.postcode}
                  onChange={onChange("postcode")}
                  autoComplete="postal-code"
                  required
                />
              </div>
            </fieldset>

            <button
              type="submit"
              disabled={items.length === 0}
              className="mt-14 w-full bg-brass px-8 py-5 text-xs uppercase tracking-[0.3em] text-canvas transition-colors hover:bg-brass-dark disabled:cursor-not-allowed disabled:bg-ink/20"
            >
              Place Order
            </button>
            {items.length === 0 && (
              <p className="mt-4 text-center text-xs text-ink/50">
                Your cart is empty.{" "}
                <Link href="/" className="underline underline-offset-2">
                  Return to the collection
                </Link>
                .
              </p>
            )}
          </form>

          <aside className="md:col-span-2">
            <div className="sticky top-24 bg-ink/[0.03] p-8">
              <h2 className="text-[11px] uppercase tracking-[0.3em] text-ink/60">
                Order Summary
              </h2>

              <ul className="mt-6 space-y-5 border-b border-ink/10 pb-6">
                {items.length === 0 ? (
                  <li className="text-sm text-ink/50">No items.</li>
                ) : (
                  items.map((item) => (
                    <li key={item.id} className="flex items-start gap-4">
                      <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden bg-ink/5">
                        <Image
                          src={`https://picsum.photos/seed/${item.imageSeed}/200/200`}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-serif text-base leading-tight">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-ink/50">
                          Qty {item.quantity}
                        </p>
                      </div>
                      <p className="font-serif text-sm">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </li>
                  ))
                )}
              </ul>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between text-ink/70">
                  <dt>Subtotal</dt>
                  <dd>${subtotal.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between text-ink/70">
                  <dt>Shipping</dt>
                  <dd>${shipping.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between border-t border-ink/10 pt-3 font-serif text-lg text-ink">
                  <dt>Total</dt>
                  <dd>${total.toFixed(2)}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  type = "text",
  value,
  onChange,
  autoComplete,
  required,
}: {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[11px] uppercase tracking-[0.25em] text-ink/60"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required={required}
        className="mt-2 w-full border-0 border-b border-ink/20 bg-transparent px-0 py-3 text-base text-ink outline-none transition-colors focus:border-brass"
      />
    </div>
  );
}
