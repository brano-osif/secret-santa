'use client';

import { useActionState, useState } from 'react';
import { createRoomAction } from '../actions';
import { Dict, fmt } from '@/lib/i18n';
import TurnstileWidget from './TurnstileWidget';

type Props = { t: Dict; min: number; max: number; maxLength: number };

export default function CreateForm({ t, min, max, maxLength }: Props) {
  const [names, setNames] = useState<string[]>(Array(min).fill(''));
  const [state, formAction, pending] = useActionState(createRoomAction, {
    error: null,
  });

  function setNameAt(index: number, value: string) {
    setNames(prev => prev.map((name, i) => (i === index ? value : name)));
  }

  function removeNameAt(index: number) {
    setNames(prev => prev.filter((_, i) => i !== index));
  }

  return (
    <form action={formAction} className='flex flex-col gap-4'>
      <ul className='flex flex-col gap-2'>
        {names.map((value, i) => (
          <li key={i} className='flex gap-2'>
            <input
              name='names'
              value={value}
              onChange={e => setNameAt(i, e.target.value)}
              maxLength={maxLength}
              placeholder={fmt(t.namePlaceholder, { n: i + 1 })}
              aria-label={fmt(t.namePlaceholder, { n: i + 1 })}
              autoComplete='off'
              className='field w-full min-w-0'
            />
            {names.length > min && (
              <button
                type='button'
                onClick={() => removeNameAt(i)}
                aria-label={fmt(t.removeName, { n: i + 1 })}
                className='btn-ghost w-12 shrink-0 px-0'>
                ×
              </button>
            )}
          </li>
        ))}
      </ul>
      {names.length < max && (
        <button
          type='button'
          onClick={() => setNames(prev => [...prev, ''])}
          className='btn-ghost'>
          {t.addName}
        </button>
      )}
      <TurnstileWidget lang={t.lang} resetAfter={state.error ? state : null} />
      <button type='submit' disabled={pending} className='btn-primary'>
        {pending ? t.creating : t.create}
      </button>
      {state.error && (
        <p role='alert' className='text-sm text-red-300'>
          {state.error}
        </p>
      )}
    </form>
  );
}
