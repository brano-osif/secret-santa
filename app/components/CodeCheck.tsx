'use client';

import { useActionState } from 'react';
import { checkCode } from '../actions';
import { Dict } from '@/lib/i18n';

type Props = { t: Dict; room: string; names: string[] };

export default function CodeCheck({ t, room, names }: Props) {
  const [state, formAction, pending] = useActionState(checkCode, {
    error: null,
  });

  return (
    <details className='card group px-5 py-4 text-left'>
      <summary className='flex items-center justify-between gap-3 text-cream/80'>
        {t.otherDevice}
        <span className='text-gold transition-transform group-open:rotate-45'>
          +
        </span>
      </summary>
      <form action={formAction} className='mt-4 flex flex-col gap-3'>
        <input type='hidden' name='room' value={room} />
        <select
          name='name'
          required
          defaultValue=''
          aria-label={t.yourName}
          className='field h-12'>
          <option value='' disabled>
            {t.pickName}
          </option>
          {names.map(name => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <div className='flex gap-3'>
          <input
            name='code'
            required
            inputMode='numeric'
            autoComplete='off'
            pattern='[0-9]{4}'
            maxLength={4}
            placeholder={t.code}
            aria-label={t.yourCode}
            className='field w-full min-w-0 text-center tracking-[0.4em] placeholder:tracking-normal'
          />
          <button type='submit' disabled={pending} className='btn-primary'>
            {pending ? '…' : t.show}
          </button>
        </div>
        {state.error && (
          <p role='alert' className='text-sm text-red-300'>
            {state.error}
          </p>
        )}
      </form>
    </details>
  );
}
