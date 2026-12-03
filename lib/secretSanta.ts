import { createHash, randomBytes, randomInt } from 'crypto';
import { db } from './firebaseAdmin';
import { MAX_NAME_LENGTH, MAX_NAMES, MIN_NAMES } from './limits';

const ROOM_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const ROOMS_PER_DAY = 5;
const MAX_WRONG_CODES = 10;

export type Room = {
  names: string[];
  assignments: Record<string, string>;
  claims: Record<string, string>;
  expiresAt: number;
};

const rooms = db.ref('/rooms');

function makeChain(names: string[]): Record<string, string> {
  const s = [...names];
  for (let i = s.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [s[i], s[j]] = [s[j], s[i]];
  }
  return Object.fromEntries(s.map((n, i) => [n, s[(i + 1) % s.length]]));
}

export function cleanNames(raw: string[]): string[] | string {
  const names = raw.map(n => n.trim().replace(/\s+/g, ' ')).filter(Boolean);
  if (names.length < MIN_NAMES) return `Zadaj aspoň ${MIN_NAMES} mená.`;
  if (names.length > MAX_NAMES) return `Najviac ${MAX_NAMES} mien.`;
  if (names.some(n => n.length > MAX_NAME_LENGTH))
    return `Meno môže mať najviac ${MAX_NAME_LENGTH} znakov.`;
  if (names.some(n => /[.#$/[\]\u0000-\u001F\u007F]/.test(n)))
    return 'Mená nesmú obsahovať znaky . # $ / [ ]';
  if (new Set(names.map(n => n.toLowerCase())).size !== names.length)
    return 'Každé meno musí byť iné.';
  return names;
}

function hashKey(value: string) {
  return createHash('sha256').update(value).digest('hex').slice(0, 32);
}

export async function allowRoomCreation(ip: string): Promise<boolean> {
  const day = new Date().toISOString().slice(0, 10);
  const { committed } = await db
    .ref(`/limits/${day}/${hashKey(ip)}`)
    .transaction(n => ((n ?? 0) >= ROOMS_PER_DAY ? undefined : (n ?? 0) + 1));
  return committed;
}

export async function createRoom(names: string[]): Promise<string> {
  const id = randomBytes(8).toString('base64url');
  await rooms.child(id).set({
    names,
    assignments: makeChain(names),
    expiresAt: Date.now() + ROOM_TTL_MS,
  });
  return id;
}

export async function getRoom(id: string): Promise<Room | null> {
  if (!/^[\w-]{11}$/.test(id)) return null;
  const room = (await rooms.child(id).get()).val();
  if (!room || room.expiresAt < Date.now()) return null;
  return { ...room, claims: room.claims ?? {} };
}

export async function getRecipient(
  id: string,
  name: string,
  code: string,
): Promise<string | null> {
  const room = await getRoom(id);
  if (!room || !code || !Object.hasOwn(room.claims, name)) return null;
  if (room.claims[name] !== code) return null;
  return room.assignments[name] ?? null;
}

export async function checkCode(
  id: string,
  name: string,
  code: string,
): Promise<'ok' | 'wrong' | 'locked'> {
  const room = await getRoom(id);
  if (!room || !Object.hasOwn(room.claims, name)) return 'wrong';
  const attempts = rooms.child(id).child('wrongCodes').child(name);
  const { committed } = await attempts.transaction(n =>
    (n ?? 0) >= MAX_WRONG_CODES ? undefined : (n ?? 0) + 1,
  );
  if (!committed) return 'locked';
  if (room.claims[name] !== code) return 'wrong';
  await attempts.transaction(n => Math.max((n ?? 1) - 1, 0));
  return 'ok';
}

export async function claim(id: string, name: string): Promise<string | null> {
  const room = await getRoom(id);
  if (!room || !room.names.includes(name)) return null;
  const code = randomInt(10000).toString().padStart(4, '0');
  const { committed } = await rooms
    .child(id)
    .child('claims')
    .child(name)
    .transaction(curr => (curr ? undefined : code));
  return committed ? code : null;
}

export async function deleteExpired(): Promise<number> {
  const old = await rooms.orderByChild('expiresAt').endAt(Date.now()).get();
  const updates: Record<string, null> = {};
  old.forEach(r => {
    updates[r.key!] = null;
  });
  const today = new Date().toISOString().slice(0, 10);
  const limits = (await db.ref('/limits').get()).val() ?? {};
  const staleLimits = Object.keys(limits).filter(day => day < today);
  await rooms.update(updates);
  await Promise.all(staleLimits.map(day => db.ref(`/limits/${day}`).remove()));
  return Object.keys(updates).length;
}
