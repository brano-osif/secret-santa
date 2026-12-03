'use client';

import { useActionState, useState } from 'react';
import { claimName } from '../actions';

type Props = { room: string; names: string[]; taken: string[] };

export default function NamePicker({ room, names, taken }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [state, formAction, pending] = useActionState(claimName, {
    error: null,
  });

  if (selected) {
    return (
      <form
        action={formAction}
        className='card reveal flex flex-col items-center gap-5 px-6 py-8'>
        <input type='hidden' name='room' value={room} />
        <input type='hidden' name='name' value={selected} />
        <p className='text-cream/70'>Si to naozaj ty?</p>
        <p className='font-display text-6xl text-gold'>
          {selected}
        </p>
        <p className='max-w-xs text-sm text-cream/60'>
          Losovať sa dá iba raz. Výsledok si zapamätá toto zariadenie.
        </p>
        <div className='flex w-full flex-col gap-3 pt-2'>
          <button type='submit' disabled={pending} className='btn-primary'>
            {pending ? 'Losujem…' : `Áno, som ${selected}`}
          </button>
          <button
            type='button'
            onClick={() => setSelected(null)}
            className='btn-ghost'>
            Nie, späť
          </button>
        </div>
        {state.error && (
          <p role='alert' className='text-sm text-red-300'>
            {state.error}
          </p>
        )}
      </form>
    );
  }

  const done = taken.length;

  return (
    <section className='flex flex-col gap-5'>
      <div className='flex flex-col gap-2'>
        <div className='flex justify-between text-sm text-cream/60'>
          <span>Už losovali</span>
          <span>
            {done} z {names.length}
          </span>
        </div>
        <div className='h-1.5 overflow-hidden rounded-full bg-cream/10'>
          <div
            className='h-full rounded-full bg-gold transition-all'
            style={{ width: `${(done / names.length) * 100}%` }}
          />
        </div>
      </div>

      {done === names.length && (
        <p className='card px-6 py-5 text-lg'>Všetci už majú vylosované 🎄</p>
      )}

      <ul className='grid grid-cols-2 gap-3'>
        {names.map(name => (
          <li key={name}>
            {taken.includes(name) ? (
              <div className='tag-taken' aria-label={`${name}, už má vylosované`}>
                <span>{name}</span>✓
              </div>
            ) : (
              <button
                type='button'
                onClick={() => setSelected(name)}
                className='tag'>
                {name}
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
