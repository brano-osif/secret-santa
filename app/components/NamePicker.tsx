'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { claimNameAction } from '../actions';
import { Dict, fmt } from '@/lib/i18n';

type Props = { t: Dict; room: string; names: string[]; taken: string[] };

export default function NamePicker({ t, room, names, taken }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const confirmRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (selected)
      confirmRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
  }, [selected]);
  const [state, formAction, pending] = useActionState(claimNameAction, {
    error: null,
  });

  if (selected) {
    return (
      <form
        ref={confirmRef}
        action={formAction}
        className='card reveal flex flex-col items-center gap-5 px-6 py-8'>
        <input type='hidden' name='room' value={room} />
        <input type='hidden' name='name' value={selected} />
        <p className='text-cream/70'>{t.confirmQuestion}</p>
        <p className='font-display text-6xl text-gold'>{selected}</p>
        <p className='max-w-xs text-sm text-cream/60'>{t.confirmNote}</p>
        <div className='flex w-full flex-col gap-3 pt-2'>
          <button type='submit' disabled={pending} className='btn-primary'>
            {pending ? t.drawing : fmt(t.confirmYes, { name: selected })}
          </button>
          <button
            type='button'
            onClick={() => setSelected(null)}
            className='btn-ghost'>
            {t.back}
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

  const drawnCount = taken.length;

  return (
    <section className='flex flex-col gap-5'>
      <div className='flex flex-col gap-2'>
        <div className='flex justify-between text-sm text-cream/60'>
          <span>{t.drawn}</span>
          <span>
            {fmt(t.progress, { done: drawnCount, total: names.length })}
          </span>
        </div>
        <div className='h-1.5 overflow-hidden rounded-full bg-cream/10'>
          <div
            className='h-full rounded-full bg-gold transition-all'
            style={{ width: `${(drawnCount / names.length) * 100}%` }}
          />
        </div>
      </div>

      {drawnCount === names.length && (
        <p className='card px-6 py-5 text-lg'>{t.allDrawn}</p>
      )}

      <ul className='grid grid-cols-2 gap-3'>
        {names.map(name => (
          <li key={name}>
            {taken.includes(name) ? (
              <div
                className='tag-taken'
                aria-label={fmt(t.takenLabel, { name })}>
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
