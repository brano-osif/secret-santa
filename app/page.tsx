import { MAX_NAMES, MAX_NAME_LENGTH, MIN_NAMES } from '@/lib/limits';
import { getDict } from '@/lib/lang';
import CreateForm from './components/CreateForm';

export default async function Home() {
  const t = await getDict();

  return (
    <>
      <p className='text-base text-balance text-cream/80'>{t.createIntro}</p>
      <CreateForm
        t={t}
        min={MIN_NAMES}
        max={MAX_NAMES}
        maxLength={MAX_NAME_LENGTH}
      />
    </>
  );
}
