import { cookies } from 'next/headers';
import { ROOM_LIFETIME_DAYS } from './limits';
import { getRoom, recipientFor, type Room } from './secretSanta';

const DAY_SECONDS = 24 * 60 * 60;

export function cookieOptions(days: number) {
  return {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/secret-santa',
    maxAge: days * DAY_SECONDS,
  };
}

function claimCookieName(roomId: string) {
  return `santa_${roomId}`;
}

export async function rememberClaim(
  roomId: string,
  name: string,
  code: string,
) {
  (await cookies()).set(
    claimCookieName(roomId),
    JSON.stringify({ name, code }),
    {
      ...cookieOptions(ROOM_LIFETIME_DAYS),
      httpOnly: true,
    },
  );
}

export async function forgetClaim(roomId: string) {
  (await cookies()).delete({
    name: claimCookieName(roomId),
    path: '/secret-santa',
  });
}

export async function readClaim(roomId: string, loadedRoom?: Room) {
  try {
    const raw = (await cookies()).get(claimCookieName(roomId))?.value;
    if (!raw) return null;
    const { name, code } = JSON.parse(raw);
    const room = loadedRoom ?? (await getRoom(roomId));
    if (!room) return null;
    const recipient = recipientFor(room, String(name), String(code));
    return recipient
      ? { name: String(name), code: String(code), recipient }
      : null;
  } catch {
    return null;
  }
}
