import FadeInSection from "./FadeInSection";

const values = [
  {
    title: "Precision Engineered",
    body: "Tolerances measured in hundredths of a millimetre. Every bend, held.",
  },
  {
    title: "Sustainably Sourced",
    body: "Reclaimed brass and recycled steel, drawn within 200km of our atelier.",
  },
  {
    title: "Lifetime Guarantee",
    body: "If it fails, we replace it. It will not fail. We have tried.",
  },
];

export default function Values() {
  return (
    <section className="border-t border-ink/10 bg-ink text-canvas">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-28">
        <div className="grid gap-12 md:grid-cols-3 md:gap-16">
          {values.map((v, i) => (
            <FadeInSection key={v.title} as="article" delay={i * 0.08}>
              <p className="text-[11px] uppercase tracking-[0.4em] text-brass">
                0{i + 1}
              </p>
              <h3 className="mt-4 font-serif text-2xl md:text-3xl">
                {v.title}
              </h3>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-canvas/70">
                {v.body}
              </p>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
