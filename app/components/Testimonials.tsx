import FadeInSection from "./FadeInSection";

const testimonials = [
  {
    quote:
      "I did not know I was allowed to feel this way about office stationery. And yet, here we are.",
    name: "Amelia H.",
    role: "Architect, Copenhagen",
  },
  {
    quote:
      "The Executive has outlasted two employers and one marriage. Worth every cent.",
    name: "Julian R.",
    role: "Private Counsel, London",
  },
  {
    quote:
      "I bought The Standard in 1994. It still closes with the same precise click. Nothing else I own has kept its promise.",
    name: "Sofia N.",
    role: "Curator, Melbourne",
  },
];

function Stars() {
  return (
    <div
      className="flex gap-1 text-brass"
      aria-label="Five out of five stars"
      role="img"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <path d="M12 2.5l2.9 6.3 6.9.7-5.2 4.7 1.6 6.8L12 17.8l-6.2 3.2 1.6-6.8L2.2 9.5l6.9-.7L12 2.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="border-t border-ink/10">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <FadeInSection as="header" className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.4em] text-ink/50">
            In their words
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
            A devoted, quiet following.
          </h2>
        </FadeInSection>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {testimonials.map((t, i) => (
            <FadeInSection
              key={t.name}
              as="article"
              delay={i * 0.08}
              className="flex flex-col border-t border-ink/15 pt-8"
            >
              <Stars />
              <blockquote className="mt-5 font-serif text-xl leading-relaxed text-ink/85">
                “{t.quote}”
              </blockquote>
              <footer className="mt-6 text-xs uppercase tracking-[0.25em] text-ink/60">
                <span className="text-ink">{t.name}</span>
                <span className="mx-2 text-ink/30">·</span>
                {t.role}
              </footer>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
