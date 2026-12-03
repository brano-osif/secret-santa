import { MAX_NAMES, MAX_NAME_LENGTH, MIN_NAMES } from '@/lib/limits';
import CreateForm from './components/CreateForm';

export default function Home() {
  return (
    <>
      <p className='text-lg text-balance text-cream/80'>
        Napíš mená všetkých v skupine. Dostaneš jeden odkaz, ktorý im pošleš,
        a každý si vylosuje, komu kupuje darček.
      </p>
      <CreateForm min={MIN_NAMES} max={MAX_NAMES} maxLength={MAX_NAME_LENGTH} />
    </>
  );
}
