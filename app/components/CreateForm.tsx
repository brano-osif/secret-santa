'use client';

import Script from 'next/script';
import { useActionState, useEffect, useRef, useState } from 'react';
import { createRoom } from '../actions';
import { Dict, fmt } from '@/lib/i18n';

const SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '1x00000000000000000000AA';

type Props = { t: Dict; min: number; max: number; maxLength: number };

type Turnstile = {
  render: (el: HTMLElement, options: object) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

export default function CreateForm({ t, min, max, maxLength }: Props) {
  const [names, setNames] = useState<string[]>(Array(min).fill(''));
  const [state, formAction, pending] = useActionState(createRoom, {
    error: null,
  });

  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [scriptReady, setScriptReady] = useState(
    () => typeof window !== 'undefined' && !!window.turnstile,
  );

  useEffect(() => {
    if (!scriptReady || !widgetRef.current || !window.turnstile) return;
    const ts = window.turnstile;
    const id = ts.render(widgetRef.current, {
      sitekey: SITE_KEY,
      theme: 'dark',
      language: t.lang,
    });
    widgetId.current = id;
    return () => ts.remove(id);
  }, [scriptReady, t.lang]);

  useEffect(() => {
    if (state.error && widgetId.current)
      window.turnstile?.reset(widgetId.current);
  }, [state]);

  function setName(i: number, value: string) {
    setNames(prev => prev.map((n, j) => (j === i ? value : n)));
  }

  return (
    <form action={formAction} className='flex flex-col gap-4'>
      <Script
        src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
        strategy='afterInteractive'
        onReady={() => setScriptReady(true)}
      />
      <ul className='flex flex-col gap-2'>
        {names.map((value, i) => (
          <li key={i} className='flex gap-2'>
            <input
              name='names'
              value={value}
              onChange={e => setName(i, e.target.value)}
              maxLength={maxLength}
              placeholder={fmt(t.namePlaceholder, { n: i + 1 })}
              aria-label={fmt(t.namePlaceholder, { n: i + 1 })}
              autoComplete='off'
              className='field w-full min-w-0'
            />
            {names.length > min && (
              <button
                type='button'
                onClick={() => setNames(prev => prev.filter((_, j) => j !== i))}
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
      <div ref={widgetRef} className='flex min-h-[65px] justify-center' />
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
