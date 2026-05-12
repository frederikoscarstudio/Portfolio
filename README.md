# Frederik Oscar Studio

Et minimalistisk Next.js website inspireret af nordisk designtradition.

## Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (forberedt — kan udvides)
- **Lenis** (smooth scrolling)
- **next/font** (Fraunces + Inter Tight + JetBrains Mono)

## Kom i gang

```bash
npm install
npm run dev
```

Åbn http://localhost:3000

## Build

```bash
npm run build
npm run start
```

## Struktur

```
app/                  Sider (App Router)
  ├ page.tsx          Forside m. hero
  ├ work/             Alle projekter (grid)
  ├ projects/         Liste + dynamiske [slug] sider
  ├ about/            Studio + manifest + tidslinje
  ├ contact/          Kontaktform
  ├ layout.tsx        Root layout, fonts, header/footer
  └ globals.css       Tailwind + custom styles

components/           UI komponenter
  ├ Header.tsx        Fast nav m. mobil-overlay
  ├ Footer.tsx        Footer
  ├ Hero.tsx          Fullscreen hero
  ├ ProjectGrid.tsx   Vekslende / grid projekt-layout
  ├ Marquee.tsx       Uendelig løbende tekst
  ├ Reveal.tsx        Scroll-reveal wrapper
  ├ SmoothScroll.tsx  Lenis init
  └ Cursor.tsx        Custom cursor

lib/projects.ts       Central data for projekter
```

## Deployment til Vercel

1. Push til GitHub
2. Importér repo på https://vercel.com/new
3. Vercel detekterer automatisk Next.js — tryk Deploy
4. Custom domæne tilføjes under Settings → Domains

## Tilpasning

- **Indhold**: Redigér `lib/projects.ts` for at ændre projekter.
- **Farver**: Justeres i `tailwind.config.ts` under `colors`.
- **Fonte**: Skiftes i `app/layout.tsx`.
- **Hero billede**: `components/Hero.tsx`.

## Kontaktformular

Formular i `app/contact/page.tsx` simulerer indsendelse. Til produktion: tilkobl
fx [Resend](https://resend.com), [Formspree](https://formspree.io/) eller egen
API route under `app/api/contact/route.ts`.

## Licens

© Frederik Oscar Studio
