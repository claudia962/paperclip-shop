import FadeInSection from "@/app/components/FadeInSection";
import Image from "next/image";

export const metadata = {
  title: "About — CLIP.",
  description:
    "Founded in Melbourne, 1987. CLIP believes the paperclip is the world's most underappreciated object.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="mx-auto max-w-5xl px-6 py-28 md:px-10 md:py-40">
          <FadeInSection>
            <p className="text-[11px] uppercase tracking-[0.4em] text-ink/50">
              Our Story
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
              A small object, <br />
              considered at length.
            </h1>
          </FadeInSection>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-5 md:px-10 md:py-32">
          <FadeInSection className="md:col-span-3">
            <div className="space-y-6 font-serif text-lg leading-relaxed text-ink/85 md:text-xl">
              <p>
                CLIP was founded in Melbourne in 1987, in a one-room workshop
                above a tailor on Flinders Lane, by a draughtsman named Henri
                Aurelle who had grown tired of paperclips that did not behave.
              </p>
              <p>
                We believe the paperclip is the world&apos;s most
                underappreciated object — a single piece of wire asked to do
                the quiet, impossible work of holding things together without
                ever drawing attention to itself.
              </p>
              <p>
                Nearly four decades later, we still make each clip from drawn
                wire, to tolerances you will never see and a finish you will
                never think about. That is, we believe, the point.
              </p>
              <p>
                Our objects are sold in a handful of stationers, a few galleries,
                and here. We have no plans to expand.
              </p>
            </div>
          </FadeInSection>

          <FadeInSection className="md:col-span-2" delay={0.1}>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink/5">
              <Image
                src="https://picsum.photos/seed/clip-atelier-melbourne/800/1000"
                alt="CLIP atelier, Melbourne"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.25em] text-ink/50">
              The atelier — Flinders Lane, 1987
            </p>
          </FadeInSection>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-ink text-canvas">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-3 md:px-10 md:py-28">
          <FadeInSection>
            <p className="text-[11px] uppercase tracking-[0.4em] text-brass">
              Principle
            </p>
            <h3 className="mt-4 font-serif text-2xl md:text-3xl">Restraint</h3>
            <p className="mt-4 text-sm leading-relaxed text-canvas/70">
              We make one kind of object in four considered variations. We have
              refused every request to make a fifth.
            </p>
          </FadeInSection>
          <FadeInSection delay={0.08}>
            <p className="text-[11px] uppercase tracking-[0.4em] text-brass">
              Material
            </p>
            <h3 className="mt-4 font-serif text-2xl md:text-3xl">Honest metal</h3>
            <p className="mt-4 text-sm leading-relaxed text-canvas/70">
              Brass, steel, silver, gold. Nothing plated to deceive. Nothing
              plastic. Nothing you will need to replace.
            </p>
          </FadeInSection>
          <FadeInSection delay={0.16}>
            <p className="text-[11px] uppercase tracking-[0.4em] text-brass">
              Time
            </p>
            <h3 className="mt-4 font-serif text-2xl md:text-3xl">Patience</h3>
            <p className="mt-4 text-sm leading-relaxed text-canvas/70">
              A good paperclip is the work of a moment. A great one is the work
              of forty years of noticing.
            </p>
          </FadeInSection>
        </div>
      </section>
    </>
  );
}
