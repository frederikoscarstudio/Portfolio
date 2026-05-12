import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/lib/projects';
import Reveal from '@/components/Reveal';

export const metadata = {
  title: 'Projects — Frederik Oscar Studio',
};

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-6 md:px-10 pt-40 md:pt-56 pb-12">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-ink/60 mb-6">
            (02) Projects
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="font-display text-huge tracking-tightest leading-[0.9]">
            <span className="font-medium">Projects</span>
            <span className="italic font-light text-ink/40"> & co.</span>
          </h1>
        </Reveal>
      </section>

      {/* Liste — store linjer som screenshot */}
      <section className="px-6 md:px-10 py-16 md:py-24 border-t border-ink/15">
        <ul>
          {projects.map((p, i) => (
            <li
              key={p.slug}
              className="group border-b border-ink/15 last:border-0"
            >
              <Link
                href={`/projects/${p.slug}`}
                className="relative flex items-baseline justify-between gap-6 py-6 md:py-10"
              >
                {/* Index */}
                <span className="font-mono text-xs text-ink/50 w-8 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Titel — bliver outline ved hover */}
                <span className="flex-1 font-display text-4xl md:text-7xl lg:text-8xl tracking-tightest leading-[0.95] transition-all duration-500 group-hover:outline-text">
                  {p.title}
                </span>

                {/* Hover preview billede */}
                <div className="hidden md:block absolute right-32 top-1/2 -translate-y-1/2 w-[280px] h-[180px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <Image
                    src={p.cover}
                    alt=""
                    fill
                    sizes="280px"
                    className="object-cover"
                  />
                </div>

                {/* Year */}
                <span className="font-mono text-xs text-ink/50 shrink-0">
                  {p.year}
                </span>

                {/* Pil */}
                <span className="text-xl text-ink/40 group-hover:text-ink transition-colors duration-300 shrink-0">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
