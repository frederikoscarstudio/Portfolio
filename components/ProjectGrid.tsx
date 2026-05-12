'use client';

import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/projects';
import Reveal from './Reveal';

type Props = {
  limit?: number;
  layout?: 'alternating' | 'grid';
};

export default function ProjectGrid({ limit, layout = 'alternating' }: Props) {
  const list = limit ? projects.slice(0, limit) : projects;

  if (layout === 'grid') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 md:gap-y-24">
        {list.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 120}>
            <Link
              href={`/projects/${p.slug}`}
              className="hover-zoom group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-cream">
                <Image
                  src={p.cover}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="hover-zoom-img object-cover"
                />
              </div>
              <div className="mt-5 flex items-start justify-between">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink/60">{p.subtitle}</p>
                </div>
                <span className="font-mono text-xs text-ink/50 mt-1">
                  {p.year}
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    );
  }

  // Alternating layout — vekslende offset
  return (
    <div className="flex flex-col gap-24 md:gap-40">
      {list.map((p, i) => {
        const odd = i % 2 === 1;
        return (
          <Reveal key={p.slug}>
            <div
              className={`grid grid-cols-12 gap-4 md:gap-8 items-end ${
                odd ? '' : ''
              }`}
            >
              <Link
                href={`/projects/${p.slug}`}
                className={`hover-zoom group block col-span-12 ${
                  odd
                    ? 'md:col-span-7 md:col-start-6'
                    : 'md:col-span-7 md:col-start-1'
                }`}
              >
                <div className="relative aspect-[4/3] md:aspect-[5/4] overflow-hidden bg-cream">
                  <Image
                    src={p.cover}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="hover-zoom-img object-cover"
                  />
                </div>
              </Link>
              <div
                className={`col-span-12 ${
                  odd
                    ? 'md:col-span-4 md:col-start-1 md:row-start-1'
                    : 'md:col-span-4 md:col-start-9'
                } pb-2`}
              >
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink/55 mb-3">
                  {String(i + 1).padStart(2, '0')} / {p.category}
                </p>
                <h3 className="font-display text-3xl md:text-5xl tracking-tightest leading-[0.95]">
                  {p.title}
                </h3>
                <p className="mt-4 text-sm md:text-base text-ink/70 leading-relaxed max-w-md">
                  {p.description}
                </p>
                <div className="mt-6 flex items-center gap-6 text-xs font-mono text-ink/55">
                  <span>{p.location}</span>
                  <span>{p.year}</span>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="link-underline ml-auto md:ml-0 text-ink"
                  >
                    Se projekt →
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
