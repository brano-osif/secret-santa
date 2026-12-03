'use client';

import { useActionState, useState } from 'react';
import { checkCodeAction } from '../actions';
import { Dict } from '@/lib/i18n';
import { CODE_LENGTH } from '@/lib/limits';

type Props = { t: Dict; room: string; names: string[] };

export default function CodeCheck({ t, room, names }: Props) {
  const [state, formAction, pending] = useActionState(checkCodeAction, {
    error: null,
  });
  const [name, setName] = useState('');
  const [code, setCode] = useState('');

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
          value={name}
          onChange={e => setName(e.target.value)}
          aria-label={t.yourName}
          className='field h-12'>
          <option value='' disabled>
            {t.pickName}
          </option>
          {names.map(option => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <div className='flex gap-3'>
          <input
            name='code'
            required
            value={code}
            onChange={e => setCode(e.target.value)}
            inputMode='numeric'
            autoComplete='off'
            pattern={`[0-9]{${CODE_LENGTH}}`}
            maxLength={CODE_LENGTH}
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
