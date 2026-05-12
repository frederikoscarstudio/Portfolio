import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, getProject } from '@/lib/projects';
import Reveal from '@/components/Reveal';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props) {
  const project = getProject(params.slug);
  if (!project) return { title: 'Projekt ikke fundet' };
  return {
    title: `${project.title} — Frederik Oscar Studio`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: Props) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      {/* Hero — fullscreen billede */}
      <section className="relative h-screen w-full overflow-hidden">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/20" />
        <div className="absolute inset-x-0 bottom-0 px-6 md:px-10 pb-12 md:pb-20 text-bone">
          <p className="font-mono text-xs tracking-[0.25em] uppercase mb-4 opacity-80">
            {project.category} · {project.year}
          </p>
          <h1 className="font-display text-huge tracking-tightest leading-[0.9] max-w-5xl">
            {project.title}
          </h1>
        </div>
      </section>

      {/* Beskrivelse */}
      <section className="px-6 md:px-10 py-24 md:py-40">
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          <Reveal className="col-span-12 md:col-span-5">
            <h2 className="font-display text-4xl md:text-5xl tracking-tightest leading-[1.05]">
              {project.subtitle}
            </h2>
          </Reveal>
          <Reveal
            delay={120}
            className="col-span-12 md:col-span-6 md:col-start-7 space-y-6 text-ink/80 leading-relaxed"
          >
            <p className="text-lg md:text-xl">{project.description}</p>
            <p>{project.details}</p>

            {/* Meta */}
            <dl className="mt-12 grid grid-cols-2 gap-y-4 border-t border-ink/15 pt-8 text-sm">
              <dt className="font-mono text-xs uppercase tracking-[0.2em] text-ink/55">
                Location
              </dt>
              <dd>{project.location}</dd>
              <dt className="font-mono text-xs uppercase tracking-[0.2em] text-ink/55">
                Year
              </dt>
              <dd>{project.year}</dd>
              <dt className="font-mono text-xs uppercase tracking-[0.2em] text-ink/55">
                Category
              </dt>
              <dd>{project.category}</dd>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Galleri */}
      <section className="px-6 md:px-10 pb-32 md:pb-48 space-y-6 md:space-y-10">
        {project.images.map((src, i) => (
          <Reveal key={i}>
            <div
              className={`relative ${
                i % 2 === 0
                  ? 'aspect-[16/10]'
                  : 'aspect-[4/5] md:max-w-[70%] md:mx-auto'
              } overflow-hidden bg-cream`}
            >
              <Image
                src={src}
                alt={`${project.title} — ${i + 1}`}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        ))}
      </section>

      {/* Next projekt */}
      <section className="border-t border-ink/15 px-6 md:px-10 py-24 md:py-32">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-ink/60 mb-6">
            Næste projekt
          </p>
          <Link
            href={`/projects/${next.slug}`}
            className="group block"
          >
            <h3 className="font-display text-5xl md:text-8xl tracking-tightest leading-[0.95] transition-all duration-500 group-hover:outline-text">
              {next.title} →
            </h3>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
