import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getRoom, Room } from '@/lib/secretSanta';
import { readClaim } from '@/lib/claimCookie';
import { Dict, fmt, formatNumber } from '@/lib/i18n';
import { getDict } from '@/lib/lang';
import NamePicker from '../../components/NamePicker';
import CodeCheck from '../../components/CodeCheck';
import ShareLink from '../../components/ShareLink';
import ForgetClaim from '../../components/ForgetClaim';

export default async function RoomPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ new?: string }>;
}) {
  const { id } = await params;
  const room = await getRoom(id);
  if (!room) notFound();
  const myClaim = await readClaim(id, room);
  const isNew = (await searchParams).new === '1';
  const t = await getDict();

  return (
    <>
      {isNew && <ShareLink t={t} />}
      {myClaim ? (
        <Result t={t} roomId={id} budget={room.budget} {...myClaim} />
      ) : (
        <Draw t={t} id={id} room={room} />
      )}
      <Link href='/' className='btn-ghost mt-4 self-center text-sm'>
        {t.createOwn}
      </Link>
    </>
  );
}

function Result({
  t,
  roomId,
  budget,
  name,
  code,
  recipient,
}: {
  t: Dict;
  roomId: string;
  budget?: number;
  name: string;
  code: string;
  recipient: string;
}) {
  return (
    <section className='flex flex-col gap-6'>
      <div className='card reveal flex flex-col items-center gap-2 px-6 py-10'>
        <p className='text-cream/70'>{fmt(t.hello, { name })}</p>
        <p className='text-cream/70'>{t.buyingFor}</p>
        <p className='font-display text-6xl break-words text-gold'>
          {recipient}
        </p>
        {budget ? (
          <p className='mt-3 rounded-full bg-gold/15 px-4 py-1.5 text-base font-semibold text-gold'>
            {fmt(t.budgetShown, { amount: formatNumber(t.lang, budget) })}
          </p>
        ) : null}
        <p className='pt-4 text-sm text-cream/60'>{t.secret}</p>
      </div>
      <div className='flex flex-col items-center gap-3'>
        <p className='text-xs font-semibold uppercase tracking-[0.3em] text-cream/60'>
          {t.yourCode}
        </p>
        <div className='flex gap-2'>
          {code.split('').map((digit, i) => (
            <span key={i} className='code-digit'>
              {digit}
            </span>
          ))}
        </div>
        <p className='max-w-xs pt-1 text-sm text-cream/60'>{t.screenshot}</p>
      </div>
      <ForgetClaim t={t} roomId={roomId} name={name} code={code} />
    </section>
  );
}

function Draw({ t, id, room }: { t: Dict; id: string; room: Room }) {
  const taken = room.names.filter(n => Object.hasOwn(room.claims, n));

  return (
    <>
      <p className='text-base text-balance text-cream/80'>{t.roomIntro}</p>
      <NamePicker t={t} room={id} names={room.names} taken={taken} />
      {taken.length > 0 && <CodeCheck t={t} room={id} names={taken} />}
    </>
  );
}
