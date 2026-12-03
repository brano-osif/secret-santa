import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { getRecipient, getRoom, Room } from '@/lib/secretSanta';
import NamePicker from '../../components/NamePicker';
import CodeCheck from '../../components/CodeCheck';
import ShareLink from '../../components/ShareLink';

async function me(id: string) {
  try {
    const raw = (await cookies()).get(`santa_${id}`)?.value;
    const { name, code } = JSON.parse(raw ?? '');
    const recipient = await getRecipient(id, String(name), String(code));
    return recipient ? { name, code, recipient } : null;
  } catch {
    return null;
  }
}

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
  const mine = await me(id);
  const isNew = (await searchParams).new === '1';

  return (
    <>
      {isNew && <ShareLink />}
      {mine ? <Result {...mine} /> : <Draw id={id} room={room} />}
    </>
  );
}

function Result({
  name,
  code,
  recipient,
}: {
  name: string;
  code: string;
  recipient: string;
}) {
  return (
    <section className='flex flex-col gap-6'>
      <div className='card reveal flex flex-col items-center gap-2 px-6 py-10'>
        <p className='text-cream/70'>Ahoj, {name}!</p>
        <p className='text-cream/70'>Darček kupuješ pre</p>
        <p className='font-display text-6xl break-words text-gold'>
          {recipient}
        </p>
        <p className='pt-4 text-sm text-cream/60'>
          Pššt, nikomu to nehovor 🤫
        </p>
      </div>
      <div className='flex flex-col items-center gap-3'>
        <p className='text-xs font-semibold uppercase tracking-[0.3em] text-cream/60'>
          Tvoj kód
        </p>
        <div className='flex gap-2'>
          {code.split('').map((d, i) => (
            <span key={i} className='code-digit'>
              {d}
            </span>
          ))}
        </div>
        <p className='max-w-xs pt-1 text-sm text-cream/60'>
          Sprav si screenshot. S týmto kódom si výsledok pozrieš aj na inom
          zariadení.
        </p>
      </div>
    </section>
  );
}

function Draw({ id, room }: { id: string; room: Room }) {
  const taken = room.names.filter(n => Object.hasOwn(room.claims, n));

  return (
    <>
      <p className='text-lg text-balance text-cream/80'>
        Klikni na svoje meno a vylosuj si, komu kupuješ darček.
      </p>
      <NamePicker room={id} names={room.names} taken={taken} />
      {taken.length > 0 && <CodeCheck room={id} names={taken} />}
    </>
  );
}
