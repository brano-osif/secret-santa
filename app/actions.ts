'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  allowRoomCreation,
  checkCode as checkRoomCode,
  claim,
  cleanNames,
  createRoom as createRoomRecord,
} from '@/lib/secretSanta';
import { fmt } from '@/lib/i18n';
import { getDict } from '@/lib/lang';
import { MAX_NAME_LENGTH, MAX_NAMES, MIN_NAMES } from '@/lib/limits';

export type FormState = { error?: string | null };

const TURNSTILE_TEST_SECRET = '1x0000000000000000000000000000000AA';

async function clientIp() {
  const h = await headers();
  const secret = process.env.SANTA_PROXY_SECRET;
  if (secret && h.get('x-santa-proxy-secret') === secret)
    return h.get('x-santa-client-ip') ?? 'unknown';
  return h.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
}

async function isHuman(token: string, ip: string) {
  const secret =
    process.env.TURNSTILE_SECRET_KEY ??
    (process.env.NODE_ENV === 'production' ? '' : TURNSTILE_TEST_SECRET);
  if (!secret || !token) return false;
  try {
    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      },
    );
    return res.ok && (await res.json()).success === true;
  } catch {
    return false;
  }
}

export async function createRoom(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const t = await getDict();
  const names = cleanNames(formData.getAll('names').map(String));
  if (typeof names === 'string')
    return {
      error: fmt(t[names], {
        min: MIN_NAMES,
        max: MAX_NAMES,
        length: MAX_NAME_LENGTH,
      }),
    };
  const ip = await clientIp();
  const token = String(formData.get('cf-turnstile-response') ?? '');
  if (!(await isHuman(token, ip))) return { error: t.errorHuman };
  if (!(await allowRoomCreation(ip))) return { error: t.errorTooMany };
  const id = await createRoomRecord(names);
  redirect(`/room/${id}?new=1`);
}

async function remember(id: string, name: string, code: string) {
  (await cookies()).set(`santa_${id}`, JSON.stringify({ name, code }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/secret-santa',
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function claimName(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const id = String(formData.get('room') ?? '');
  const name = String(formData.get('name') ?? '');
  const code = await claim(id, name);
  if (!code) return { error: fmt((await getDict()).errorTaken, { name }) };
  await remember(id, name, code);
  redirect(`/room/${id}`);
}

export async function checkCode(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const id = String(formData.get('room') ?? '');
  const name = String(formData.get('name') ?? '');
  const code = String(formData.get('code') ?? '').trim();
  const result = await checkRoomCode(id, name, code);
  const t = await getDict();
  if (result === 'locked') return { error: t.errorLocked };
  if (result === 'wrong') return { error: t.errorWrongCode };
  await remember(id, name, code);
  redirect(`/room/${id}`);
}

export async function setLang(formData: FormData) {
  const lang = formData.get('lang') === 'en' ? 'en' : 'sk';
  (await cookies()).set('santa_lang', lang, {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/secret-santa',
    maxAge: 60 * 60 * 24 * 365,
  });
}
