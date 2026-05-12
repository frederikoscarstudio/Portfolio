import ProjectGrid from '@/components/ProjectGrid';
import Reveal from '@/components/Reveal';

export const metadata = {
  title: 'Work — Frederik Oscar Studio',
};

export default function WorkPage() {
  return (
    <>
      {/* Hero / titel */}
      <section className="px-6 md:px-10 pt-40 md:pt-56 pb-16 md:pb-24">
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          <Reveal className="col-span-12 md:col-span-2">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-ink/60">
              (01) Work
            </p>
          </Reveal>
          <Reveal
            delay={120}
            className="col-span-12 md:col-span-10 md:col-start-3"
          >
            <h1 className="font-display text-huge tracking-tightest leading-[0.9]">
              <span className="italic font-light">Selected</span>{' '}
              <span className="font-medium">work</span>
            </h1>
          </Reveal>
          <Reveal
            delay={240}
            className="col-span-12 md:col-span-6 md:col-start-7 mt-8 md:mt-12"
          >
            <p className="text-ink/70 text-lg leading-relaxed">
              Et arkiv over arbejder skabt mellem 2019 og 2026. Identitet,
              installation, editorial og rumlige fortællinger — for danske og
              internationale kunder.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-10 py-16 md:py-24">
        <ProjectGrid layout="grid" />
      </section>
    </>
  );
}
