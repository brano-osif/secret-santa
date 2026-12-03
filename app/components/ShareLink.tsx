'use client';

import { useSyncExternalStore, useState } from 'react';
import { Dict } from '@/lib/i18n';

const noop = () => () => {};

export default function ShareLink({ t }: { t: Dict }) {
  const url = useSyncExternalStore(
    noop,
    () => window.location.origin + window.location.pathname,
    () => '',
  );
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
  }

  return (
    <section className='card reveal flex flex-col gap-4 px-5 py-6'>
      <p className='font-display text-3xl text-gold'>{t.shareTitle}</p>
      <p className='text-sm text-cream/70'>{t.shareText}</p>
      <p className='field break-all text-left text-sm select-all'>{url}</p>
      <button type='button' onClick={copy} className='btn-primary'>
        {copied ? t.copied : t.copy}
      </button>
    </section>
  );
}
