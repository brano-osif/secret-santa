'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import { copyText } from '@/lib/copyText';
import { Dict } from '@/lib/i18n';

const neverChanges = () => () => {};

export default function ShareLink({ t }: { t: Dict }) {
  const roomUrl = useSyncExternalStore(
    neverChanges,
    () => window.location.origin + window.location.pathname,
    () => '',
  );
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const urlRef = useRef<HTMLParagraphElement>(null);

  async function copy() {
    if (await copyText(roomUrl)) {
      setCopied(true);
      return;
    }
    setCopyFailed(true);
    if (urlRef.current)
      window.getSelection()?.selectAllChildren(urlRef.current);
  }

  return (
    <section className='card reveal flex flex-col gap-4 px-5 py-6'>
      <p className='font-display text-3xl text-gold'>{t.shareTitle}</p>
      <p className='text-sm text-cream/70'>{t.shareText}</p>
      <p className='text-sm font-semibold text-gold'>{t.shareWarning}</p>
      <p ref={urlRef} className='field break-all text-left text-sm select-all'>
        {roomUrl}
      </p>
      {copyFailed && (
        <p role='alert' className='text-sm text-gold'>
          {t.copyManually}
        </p>
      )}
      <button type='button' onClick={copy} className='btn-primary'>
        {copied ? t.copied : t.copy}
      </button>
    </section>
  );
}
