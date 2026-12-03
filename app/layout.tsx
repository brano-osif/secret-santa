import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Geist, Lobster } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin', 'latin-ext'],
});

const lobster = Lobster({
  variable: '--font-lobster',
  weight: '400',
  subsets: ['latin', 'latin-ext'],
});

export const metadata: Metadata = {
  title: 'Secret Santa',
  description: 'Vytvor skupinu, pošli odkaz kamarátom a každý si vylosuje, komu kupuje darček.',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#0a2119',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='sk'>
      <body
        className={`${geistSans.variable} ${lobster.variable} antialiased christmas`}>
        <div className='flex min-h-screen justify-center px-5 py-14 font-sans'>
          <main className='flex w-full max-w-[420px] flex-col gap-8'>
            <header className='flex flex-col items-center gap-2'>
              <p className='text-xs font-semibold uppercase tracking-[0.3em] text-gold'>
                Vianoce 2026
              </p>
              <Link href='/'>
                <h1 className='font-display text-6xl text-cream drop-shadow-[0_3px_0_rgba(0,0,0,0.3)]'>
                  Secret Santa
                </h1>
              </Link>
            </header>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
