'use client';

type Props = {
  items: string[];
  className?: string;
};

export default function Marquee({ items, className = '' }: Props) {
  // Duplikér så animation kan loope sømløst
  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-display text-[12vw] md:text-[8vw] tracking-tightest whitespace-nowrap px-6 md:px-12 leading-none"
            aria-hidden={i >= items.length}
          >
            {item}
            <span className="inline-block mx-6 md:mx-12 align-middle">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                className="inline-block"
                aria-hidden="true"
              >
                <circle cx="10" cy="10" r="3" fill="currentColor" />
              </svg>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
