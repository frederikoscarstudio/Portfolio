import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-10">
      <div className="text-center">
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-ink/55 mb-6">
          404 — siden findes ikke
        </p>
        <h1 className="font-display text-huge tracking-tightest leading-[0.9]">
          <span className="italic font-light">Forsvundet.</span>
        </h1>
        <Link
          href="/"
          className="inline-block mt-12 link-underline text-sm tracking-wide"
        >
          ← Tilbage til forsiden
        </Link>
      </div>
    </section>
  );
}
