import Link from 'next/link';
import { getDict } from '@/lib/lang';

export default async function NotFound() {
  const t = await getDict();

  return (
    <section className='card flex flex-col items-center gap-4 px-6 py-8'>
      <p className='font-display text-3xl text-gold'>{t.notFoundTitle}</p>
      <p className='text-sm text-cream/70'>{t.notFoundText}</p>
      <Link href='/' className='btn-primary'>
        {t.newGroup}
      </Link>
    </section>
  );
}
