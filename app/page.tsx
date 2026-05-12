import Hero from '@/components/Hero';
import ProjectGrid from '@/components/ProjectGrid';
import Marquee from '@/components/Marquee';
import Reveal from '@/components/Reveal';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Intro statement */}
      <section className="px-6 md:px-10 py-32 md:py-48">
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          <Reveal className="col-span-12 md:col-span-2">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-ink/60">
              (Intro)
            </p>
          </Reveal>
          <Reveal
            delay={120}
            className="col-span-12 md:col-span-9 md:col-start-4"
          >
            <p className="font-display text-3xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-ink/90">
              Vi bygger visuelle universer for mærker, institutioner og
              kunstnere — fra stille editorial til store rumlige installationer.
              <span className="text-ink/40">
                {' '}Et studio rodfæstet i nordisk håndværk og åbent for det
                uventede.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Marquee */}
      <section aria-hidden className="py-8 border-y border-ink/10">
        <Marquee
          items={[
            'Identity',
            'Installation',
            'Editorial',
            'Curation',
            'Spatial',
            'Print',
          ]}
        />
      </section>

      {/* Selected work */}
      <section className="px-6 md:px-10 py-24 md:py-40">
        <Reveal className="mb-16 md:mb-24">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-ink/60 mb-3">
                Selected Work
              </p>
              <h2 className="font-display text-4xl md:text-6xl tracking-tightest leading-none">
                Et udvalg
              </h2>
            </div>
            <Link
              href="/work"
              className="link-underline text-sm hidden md:inline-block pb-2"
            >
              Se alle →
            </Link>
          </div>
        </Reveal>

        <ProjectGrid limit={4} layout="alternating" />

        <Reveal className="mt-20 text-center md:hidden">
          <Link href="/work" className="link-underline text-sm">
            Se alle projekter →
          </Link>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-10 py-32 md:py-48 bg-ink text-bone grain">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-bone/60 mb-8">
              Lad os arbejde sammen
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="font-display text-huge tracking-tightest leading-[0.9]">
              <span className="italic font-light">Næste</span>{' '}
              <span className="font-medium">projekt?</span>
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <Link
              href="/contact"
              className="inline-block mt-12 border border-bone/40 px-8 py-4 text-sm tracking-[0.2em] uppercase hover:bg-bone hover:text-ink transition-colors duration-500"
            >
              Kontakt studiet
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
