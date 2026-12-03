import Link from 'next/link';

export default function NotFound() {
  return (
    <section className='card flex flex-col items-center gap-4 px-6 py-8'>
      <p className='font-display text-3xl text-gold'>Skupina neexistuje</p>
      <p className='text-sm text-cream/70'>
        Odkaz je nesprávny alebo skupina už vypršala. Skupiny sa mažú po 30
        dňoch.
      </p>
      <Link href='/' className='btn-primary'>
        Vytvoriť novú skupinu
      </Link>
    </section>
  );
}
