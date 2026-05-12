'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=2800&auto=format&fit=crop"
          alt="Frederik Oscar Studio — stilleben"
          fill
          priority
          sizes="100vw"
          className={`object-cover transition-transform duration-[2000ms] ease-expo-out ${
            mounted ? 'scale-100' : 'scale-110'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bone/20 via-transparent to-bone/40" />
      </div>

      {/* Centered content */}
      <div className="relative z-10 flex min-h-screen flex-col justify-between px-6 md:px-10 pt-32 pb-12">
        <div className="flex-1 flex flex-col justify-center items-center text-center">
          <p
            className={`font-mono text-xs tracking-[0.3em] uppercase text-ink/70 mb-6 transition-all duration-1000 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            Studio · Est. 2019 · Aarhus
          </p>
          <h1
            className={`font-display text-mega tracking-tightest leading-[0.85] transition-all duration-[1200ms] ease-expo-out ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '500ms' }}
          >
            <span className="italic font-light">Frederik</span>
            <br />
            <span className="font-medium">Oscar</span>
          </h1>
          <p
            className={`mt-8 max-w-md text-sm md:text-base leading-relaxed text-ink/75 transition-all duration-1000 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
            style={{ transitionDelay: '900ms' }}
          >
            Et kreativt studio for visuel identitet, rumlige installationer og
            kunstneriske projekter — med base i Aarhus.
          </p>
        </div>

        {/* Bottom meta — scroll cue */}
        <div
          className={`flex items-end justify-between text-xs font-mono uppercase tracking-[0.25em] text-ink/60 transition-opacity duration-1000 ${
            mounted ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '1200ms' }}
        >
          <span>Selected Work · 2019 — 2026</span>
          <span className="hidden md:flex items-center gap-2">
            Scroll
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M7 1V13M7 13L1 7M7 13L13 7"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          </span>
          <span>{new Date().getFullYear()}</span>
        </div>
      </div>
    </section>
  );
}
