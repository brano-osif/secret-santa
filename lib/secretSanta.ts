import { createHmac, randomBytes, randomInt } from 'crypto';
import type { Reference } from 'firebase-admin/database';
import { db } from './firebaseAdmin';
import type { Dict } from './i18n';
import {
  CODE_LENGTH,
  MAX_BUDGET,
  MAX_NAME_LENGTH,
  MAX_NAMES,
  MAX_WRONG_CODES_PER_DAY,
  MIN_NAMES,
  ROOM_LIFETIME_DAYS,
  ROOMS_PER_IP_PER_DAY,
} from './limits';

export type Room = {
  names: string[];
  assignments: Record<string, string>;
  claims: Record<string, string>;
  expiresAt: number;
  budget?: number;
};

const DAY_MS = 24 * 60 * 60 * 1000;
const ROOM_ID_PATTERN = /^[\w-]{11}$/;
const FIREBASE_FORBIDDEN_KEY_CHARS = /[.#$/[\]\u0000-\u001F\u007F]/;

const rooms = db.ref('/rooms');
const codeAttempts = db.ref('/codeAttempts');
const limits = db.ref('/limits');

function today() {
  return new Date().toISOString().slice(0, 10);
}

function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function giftLoop(names: string[]): Record<string, string> {
  const order = shuffle(names);
  return Object.fromEntries(
    order.map((giver, i) => [giver, order[(i + 1) % order.length]]),
  );
}

function newRoomId() {
  return randomBytes(8).toString('base64url');
}

function newCode() {
  return randomInt(10 ** CODE_LENGTH)
    .toString()
    .padStart(CODE_LENGTH, '0');
}

function ipHashKey() {
  const secret = process.env.SANTA_PROXY_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === 'production')
    throw new Error('SANTA_PROXY_SECRET is required in production');
  return 'local';
}

function hashIp(ip: string) {
  return createHmac('sha256', ipHashKey())
    .update(ip)
    .digest('hex')
    .slice(0, 32);
}

export function cleanNames(raw: string[]): string[] | keyof Dict {
  const names = raw.map(n => n.trim().replace(/\s+/g, ' ')).filter(Boolean);
  if (names.length < MIN_NAMES) return 'errorMinNames';
  if (names.length > MAX_NAMES) return 'errorMaxNames';
  if (names.some(n => n.length > MAX_NAME_LENGTH)) return 'errorNameLength';
  if (names.some(n => FIREBASE_FORBIDDEN_KEY_CHARS.test(n)))
    return 'errorBadChars';
  if (new Set(names.map(n => n.toLowerCase())).size !== names.length)
    return 'errorDuplicate';
  return names;
}

export async function allowRoomCreation(ip: string): Promise<boolean> {
  const { committed } = await limits
    .child(today())
    .child(hashIp(ip))
    .transaction(count =>
      (count ?? 0) >= ROOMS_PER_IP_PER_DAY ? undefined : (count ?? 0) + 1,
    );
  return committed;
}

export function cleanBudget(raw: string): number | null | 'errorBudget' {
  const text = raw.trim();
  if (!text) return null;
  const budget = Number(text);
  if (!Number.isInteger(budget) || budget < 1 || budget > MAX_BUDGET)
    return 'errorBudget';
  return budget;
}

export async function createRoom(
  names: string[],
  budget: number | null,
): Promise<string> {
  const id = newRoomId();
  await rooms.child(id).set({
    names,
    assignments: giftLoop(names),
    expiresAt: Date.now() + ROOM_LIFETIME_DAYS * DAY_MS,
    ...(budget ? { budget } : {}),
  });
  return id;
}

export async function getRoom(id: string): Promise<Room | null> {
  if (!ROOM_ID_PATTERN.test(id)) return null;
  const room = (await rooms.child(id).get()).val();
  if (!room || room.expiresAt < Date.now()) return null;
  return { ...room, claims: room.claims ?? {} };
}

function isClaimedWith(room: Room, name: string, code: string) {
  return Object.hasOwn(room.claims, name) && room.claims[name] === code;
}

export function recipientFor(
  room: Room,
  name: string,
  code: string,
): string | null {
  if (!isClaimedWith(room, name, code)) return null;
  return room.assignments[name] ?? null;
}

async function takeAttempt(counter: Reference): Promise<boolean> {
  const { committed } = await counter.transaction(count =>
    (count ?? 0) >= MAX_WRONG_CODES_PER_DAY ? undefined : (count ?? 0) + 1,
  );
  return committed;
}

async function giveAttemptBack(counter: Reference) {
  await counter.transaction(count => Math.max((count ?? 1) - 1, 0));
}

export async function checkCode(
  id: string,
  name: string,
  code: string,
): Promise<'ok' | 'wrong' | 'locked'> {
  const room = await getRoom(id);
  if (!room || !Object.hasOwn(room.claims, name)) return 'wrong';
  const wrongCodes = codeAttempts.child(id).child(name).child(today());
  if (!(await takeAttempt(wrongCodes))) return 'locked';
  if (!isClaimedWith(room, name, code)) return 'wrong';
  await giveAttemptBack(wrongCodes);
  return 'ok';
}

export async function claim(id: string, name: string): Promise<string | null> {
  const room = await getRoom(id);
  if (!room || !room.names.includes(name)) return null;
  const code = newCode();
  const { committed } = await rooms
    .child(id)
    .child('claims')
    .child(name)
    .transaction(existing => (existing ? undefined : code));
  return committed ? code : null;
}

async function deleteExpiredRooms(): Promise<number> {
  const expired = await rooms.orderByChild('expiresAt').endAt(Date.now()).get();
  const removals: Record<string, null> = {};
  expired.forEach(room => {
    removals[`rooms/${room.key}`] = null;
    removals[`codeAttempts/${room.key}`] = null;
  });
  await db.ref().update(removals);
  return expired.numChildren();
}

async function deleteOldRateLimits() {
  const days = Object.keys((await limits.get()).val() ?? {});
  const current = today();
  await Promise.all(
    days.filter(day => day < current).map(day => limits.child(day).remove()),
  );
}

export async function deleteExpired(): Promise<number> {
  const deleted = await deleteExpiredRooms();
  await deleteOldRateLimits();
  return deleted;
}
