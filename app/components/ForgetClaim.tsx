'use client';

import { useState } from 'react';
import { forgetClaimAction } from '../actions';
import { Dict, fmt } from '@/lib/i18n';

type Props = { t: Dict; roomId: string; name: string; code: string };

export default function ForgetClaim({ t, roomId, name, code }: Props) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type='button'
        onClick={() => setConfirming(true)}
        className='self-center text-sm text-cream/50 underline underline-offset-4 hover:text-cream'>
        {fmt(t.notYou, { name })}
      </button>
    );
  }

  return (
    <form
      action={forgetClaimAction}
      className='card flex flex-col items-center gap-4 px-5 py-5'>
      <input type='hidden' name='room' value={roomId} />
      <p className='text-sm text-cream/80'>
        {fmt(t.forgetWarning, { name, code })}
      </p>
      <div className='flex w-full gap-3'>
        <button type='submit' className='btn-ghost flex-1'>
          {t.forgetConfirm}
        </button>
        <button
          type='button'
          onClick={() => setConfirming(false)}
          className='btn-primary flex-1'>
          {t.forgetCancel}
        </button>
      </div>
    </form>
  );
}
