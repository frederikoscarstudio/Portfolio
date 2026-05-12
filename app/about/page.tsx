import Image from 'next/image';
import Reveal from '@/components/Reveal';

export const metadata = {
  title: 'About — Frederik Oscar Studio',
};

const values = [
  {
    title: 'Håndværk',
    body: 'Vi tror på langsom omhu og materialeforståelse — selv når deadline er stram.',
  },
  {
    title: 'Konsekvens',
    body: 'Hvert valg fra typografi til pigment skal kunne forsvares som del af helheden.',
  },
  {
    title: 'Stilhed',
    body: 'Det bedste design taler sjældent højt. Vi giver plads til pause og luft.',
  },
  {
    title: 'Materiale',
    body: 'Genbrug, lokal indkøb og taktilitet er ikke et tema — det er udgangspunktet.',
  },
];

const timeline = [
  { year: '2019', text: 'Studiet grundlægges i Aarhus.' },
  { year: '2021', text: 'Første installation for Northside Festival.' },
  { year: '2023', text: 'Permanent arbejde for Plan B, Aarhus.' },
  { year: '2024', text: 'Kulturmødet Mors og udvidet team.' },
  { year: '2026', text: 'Studiet flytter til Exners Plads.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-6 md:px-10 pt-40 md:pt-56 pb-16 md:pb-24">
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          <Reveal className="col-span-12 md:col-span-2">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-ink/60">
              (03) About
            </p>
          </Reveal>
          <Reveal
            delay={120}
            className="col-span-12 md:col-span-10 md:col-start-3"
          >
            <h1 className="font-display text-huge tracking-tightest leading-[0.9]">
              <span className="italic font-light">Et studio</span>
              <br />
              <span className="font-medium">i Aarhus.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Manifest */}
      <section className="px-6 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          <Reveal className="col-span-12 md:col-span-6 md:col-start-4 space-y-6 text-lg md:text-xl leading-relaxed text-ink/85">
            <p>
              Frederik Oscar Studio er et lille, uafhængigt designstudio
              grundlagt i 2019. Vi arbejder i krydsfeltet mellem visuel
              identitet, rumlig fortælling og kunstnerisk projektledelse — for
              kulturelle institutioner, mindre virksomheder og enkeltkunstnere.
            </p>
            <p className="text-ink/65">
              Vi er drevet af nysgerrighed frem for skala. Hvert projekt
              begynder med en samtale, et materiale og et spørgsmål om, hvad
              værket egentlig skal sige — før vi tegner én linje.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Stort billede */}
      <section className="py-12 md:py-24">
        <Reveal>
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=2800&auto=format&fit=crop"
              alt="Studiet"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Værdier */}
      <section className="px-6 md:px-10 py-24 md:py-40">
        <Reveal className="mb-16 md:mb-24">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-ink/60 mb-4">
            Værdier
          </p>
          <h2 className="font-display text-5xl md:text-7xl tracking-tightest leading-none">
            Sådan tænker vi
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-16 md:gap-y-20">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={(i % 2) * 120}>
              <div className="border-t border-ink/15 pt-6">
                <p className="font-mono text-xs text-ink/50 mb-3">
                  0{i + 1}
                </p>
                <h3 className="font-display text-3xl md:text-4xl tracking-tight mb-3">
                  {v.title}
                </h3>
                <p className="text-ink/70 leading-relaxed">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 md:px-10 py-24 md:py-40 bg-cream">
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          <Reveal className="col-span-12 md:col-span-3">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-ink/60 mb-4">
              Tidslinje
            </p>
            <h2 className="font-display text-4xl md:text-5xl tracking-tightest leading-none">
              I korte træk
            </h2>
          </Reveal>

          <div className="col-span-12 md:col-span-8 md:col-start-5">
            <ul>
              {timeline.map((t, i) => (
                <Reveal key={t.year} delay={i * 80}>
                  <li className="grid grid-cols-12 gap-4 py-6 border-b border-ink/15 last:border-0">
                    <span className="col-span-3 md:col-span-2 font-mono text-sm text-ink/55">
                      {t.year}
                    </span>
                    <span className="col-span-9 md:col-span-10 text-lg md:text-xl text-ink/85">
                      {t.text}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
