import type { Metadata } from 'next';
import { Fraunces, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import Cursor from '@/components/Cursor';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Frederik Oscar Studio — Aarhus',
  description:
    'Frederik Oscar Studio er et kreativt designstudio i Aarhus, der arbejder med visuel identitet, rumlige installationer og kunstneriske projekter.',
  openGraph: {
    title: 'Frederik Oscar Studio',
    description: 'Kreativt designstudio i Aarhus.',
    type: 'website',
    locale: 'da_DK',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="da"
      className={`${fraunces.variable} ${interTight.variable} ${jetbrains.variable}`}
    >
      <body className="bg-bone text-ink antialiased">
        <SmoothScroll />
        <Cursor />
        <Header />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
