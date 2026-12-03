import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Geist, Lobster } from 'next/font/google';
import { getDict } from '@/lib/lang';
import { setLangAction } from './actions';
import ShareApp from './components/ShareApp';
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

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Secret Santa',
    description: (await getDict()).description,
    robots: { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: '#0a2119',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const t = await getDict();

  return (
    <html lang={t.lang}>
      <body
        className={`${geistSans.variable} ${lobster.variable} antialiased christmas`}>
        <div className='relative z-10 flex min-h-dvh justify-center px-5 pt-8 pb-5 font-sans short:pt-5 short:pb-3'>
          <main className='flex w-full max-w-[420px] flex-col gap-7 short:gap-4'>
            <form
              action={setLangAction}
              className='flex justify-end gap-1 text-xs font-semibold'>
              {(['sk', 'en'] as const).map(l => (
                <button
                  key={l}
                  name='lang'
                  value={l}
                  aria-pressed={l === t.lang}
                  className={`rounded-full px-3 py-1 uppercase tracking-widest ${l === t.lang ? 'bg-cream/15 text-cream' : 'text-cream/50 hover:text-cream'}`}>
                  {l}
                </button>
              ))}
            </form>
            <header className='-mt-5 flex flex-col items-center gap-2'>
              <p className='text-xs font-semibold uppercase tracking-[0.3em] text-gold'>
                {t.eyebrow}
              </p>
              <Link href='/'>
                <h1 className='font-display text-6xl text-cream drop-shadow-[0_3px_0_rgba(0,0,0,0.3)] short:text-5xl'>
                  Secret Santa
                </h1>
              </Link>
            </header>
            {children}
            <footer className='mt-auto flex flex-col items-center gap-2 pt-4'>
              <ShareApp t={t} />
              <div className='flex justify-center gap-2 text-xs text-cream/40'>
                <span>{t.footerMade}</span>
                <span aria-hidden>·</span>
                <a href='https://osif.digital' className='hover:text-cream'>
                  osif.digital
                </a>
                <span aria-hidden>·</span>
                <a
                  href='https://github.com/brano-osif/secret-santa'
                  className='hover:text-cream'>
                  {t.footerSource}
                </a>
              </div>
            </footer>
          </main>
        </div>
      </body>
    </html>
  );
}
