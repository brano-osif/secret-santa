'use client';

import { useEffect, useRef, useState } from 'react';
import { copyText } from '@/lib/copyText';
import { Dict } from '@/lib/i18n';

type Status = 'idle' | 'copied' | 'failed';

function appUrl() {
  return `${window.location.origin}/secret-santa`;
}

async function openShareSheet(text: string): Promise<boolean> {
  if (!navigator.share) return false;
  try {
    await navigator.share({ title: 'Secret Santa', text, url: appUrl() });
    return true;
  } catch (error) {
    return error instanceof DOMException && error.name === 'AbortError';
  }
}

export default function ShareApp({ t }: { t: Dict }) {
  const [status, setStatus] = useState<Status>('idle');
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  async function share() {
    if (await openShareSheet(t.shareAppText)) return;
    const copied = await copyText(appUrl());
    setStatus(copied ? 'copied' : 'failed');
    clearTimeout(resetTimer.current);
    if (copied) resetTimer.current = setTimeout(() => setStatus('idle'), 2500);
  }

  return (
    <div className='flex flex-col items-center gap-1'>
      <button
        type='button'
        onClick={share}
        className='flex items-center gap-2 text-sm font-semibold text-cream/70 underline-offset-4 hover:text-cream hover:underline'>
        <svg
          aria-hidden
          viewBox='0 0 24 24'
          className='h-4 w-4'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'>
          <path d='M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6' />
        </svg>
        {status === 'copied' ? t.shareAppCopied : t.shareApp}
      </button>
      {status === 'failed' && (
        <p className='text-xs text-cream/60 select-all'>{appUrl()}</p>
      )}
    </div>
  );
}
