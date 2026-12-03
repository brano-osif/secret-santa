'use client';

import { KeyboardEvent, useActionState, useState } from 'react';
import { createRoomAction } from '../actions';
import { Dict, fmt } from '@/lib/i18n';
import TurnstileWidget from './TurnstileWidget';

type Props = { t: Dict; min: number; max: number; maxLength: number };

export default function CreateForm({ t, min, max, maxLength }: Props) {
  const [names, setNames] = useState<string[]>(Array(min).fill(''));
  const [budget, setBudget] = useState('');
  const [state, formAction, pending] = useActionState(createRoomAction, {
    error: null,
  });

  function setNameAt(index: number, value: string) {
    setNames(prev => prev.map((name, i) => (i === index ? value : name)));
  }

  function moveToNextField(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
    event.preventDefault();
    const form = event.currentTarget.form;
    if (!form) return;
    const fields = [
      ...form.querySelectorAll<HTMLInputElement>(
        'input[name=participant], input[name=budget]',
      ),
    ];
    fields[fields.indexOf(event.currentTarget) + 1]?.focus();
  }

  function removeNameAt(index: number) {
    setNames(prev => prev.filter((_, i) => i !== index));
  }

  return (
    <form action={formAction} className='flex flex-col gap-3'>
      <ul className='flex flex-col gap-2'>
        {names.map((value, i) => (
          <li key={i} className='flex gap-2'>
            <input
              name='participant'
              value={value}
              onChange={e => setNameAt(i, e.target.value)}
              onKeyDown={moveToNextField}
              enterKeyHint='next'
              autoCapitalize='words'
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
      <div className='relative'>
        <input
          name='budget'
          value={budget}
          onChange={e => setBudget(e.target.value.replace(/\D/g, ''))}
          inputMode='numeric'
          autoComplete='off'
          maxLength={5}
          placeholder={t.budgetLabel}
          aria-label={t.budgetLabel}
          className='field w-full pr-10'
        />
        <span
          aria-hidden
          className='pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-cream/50'>
          €
        </span>
      </div>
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
