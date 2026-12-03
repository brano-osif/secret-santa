'use client';

import { useSyncExternalStore, useState } from 'react';

const noop = () => () => {};

export default function ShareLink() {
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
      <p className='font-display text-3xl text-gold'>Skupina je hotová!</p>
      <p className='text-sm text-cream/70'>
        Pošli tento odkaz všetkým v skupine. Každý si vylosuje sám a nikto,
        ani ty, neuvidí cudzie dvojice. Skupina sa po 30 dňoch zmaže.
      </p>
      <p className='field break-all text-left text-sm select-all'>{url}</p>
      <button type='button' onClick={copy} className='btn-primary'>
        {copied ? 'Skopírované ✓' : 'Skopírovať odkaz'}
      </button>
    </section>
  );
}
