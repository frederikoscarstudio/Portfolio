import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-cream text-ink mt-32">
      <div className="px-6 md:px-10 pt-20 md:pt-32 pb-10">
        {/* Top — kæmpe studie-navn */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20 md:mb-32">
          <div className="md:col-span-7">
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tightest leading-[0.95]">
              Frederik
              <br />
              Oscar Studio
            </h2>
            <div className="mt-10 text-sm leading-relaxed text-ink/70 max-w-xs">
              <p>Exners Plads 9,</p>
              <p>8000 Aarhus C</p>
              <p className="mt-3">studio@frederikoscar.dk</p>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-9">
            <p className="font-display text-2xl md:text-3xl mb-6 tracking-tight">
              About
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/work" className="link-underline">
                  Work
                </Link>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="font-display text-2xl md:text-3xl mb-6 tracking-tight">
              Projects
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bund — copyright og kolofon */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 pt-8 border-t border-ink/10">
          <p className="text-xs tracking-wide text-ink/60">
            © {new Date().getFullYear()} Frederik Oscar Studio. All rights
            reserved.
          </p>
          <p className="text-xs tracking-wide text-ink/60 font-mono">
            Aarhus / 56.1572° N, 10.2107° E
          </p>
        </div>
      </div>
    </footer>
  );
}
