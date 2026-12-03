'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  allowRoomCreation,
  checkCode,
  claim,
  cleanBudget,
  cleanNames,
  createRoom,
} from '@/lib/secretSanta';
import {
  cookieOptions,
  forgetClaim,
  readClaim,
  rememberClaim,
} from '@/lib/claimCookie';
import { fmt, formatNumber } from '@/lib/i18n';
import { getDict } from '@/lib/lang';
import {
  MAX_BUDGET,
  MAX_NAME_LENGTH,
  MAX_NAMES,
  MIN_NAMES,
} from '@/lib/limits';

export type FormState = { error?: string | null };

const TURNSTILE_TEST_SECRET = '1x0000000000000000000000000000000AA';
async function clientIp() {
  const h = await headers();
  const proxySecret = process.env.SANTA_PROXY_SECRET;
  if (proxySecret && h.get('x-santa-proxy-secret') === proxySecret)
    return h.get('x-santa-client-ip') || 'unknown';
  return h.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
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

export async function createRoomAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const t = await getDict();
  const names = cleanNames(formData.getAll('participant').map(String));
  if (typeof names === 'string') {
    const limits = { min: MIN_NAMES, max: MAX_NAMES, length: MAX_NAME_LENGTH };
    return { error: fmt(t[names], limits) };
  }
  const budget = cleanBudget(String(formData.get('budget') ?? ''));
  if (budget === 'errorBudget')
    return {
      error: fmt(t.errorBudget, { max: formatNumber(t.lang, MAX_BUDGET) }),
    };
  const ip = await clientIp();
  const token = String(formData.get('cf-turnstile-response') ?? '');
  if (!(await isHuman(token, ip))) return { error: t.errorHuman };
  if (!(await allowRoomCreation(ip))) return { error: t.errorTooMany };
  const roomId = await createRoom(names, budget);
  redirect(`/room/${roomId}?new=1`);
}

export async function claimNameAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const roomId = String(formData.get('room') ?? '');
  const name = String(formData.get('name') ?? '');
  const t = await getDict();
  if (await readClaim(roomId)) return { error: t.errorAlreadyDrawn };
  const code = await claim(roomId, name);
  if (!code) return { error: fmt(t.errorTaken, { name }) };
  await rememberClaim(roomId, name, code);
  redirect(`/room/${roomId}`);
}

export async function checkCodeAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const roomId = String(formData.get('room') ?? '');
  const name = String(formData.get('name') ?? '');
  const code = String(formData.get('code') ?? '').trim();
  const result = await checkCode(roomId, name, code);
  const t = await getDict();
  if (result === 'locked') return { error: t.errorLocked };
  if (result === 'wrong') return { error: t.errorWrongCode };
  await rememberClaim(roomId, name, code);
  redirect(`/room/${roomId}`);
}

export async function setLangAction(formData: FormData) {
  const lang = formData.get('lang') === 'en' ? 'en' : 'sk';
  (await cookies()).set('santa_lang', lang, cookieOptions(365));
}

export async function forgetClaimAction(formData: FormData) {
  await forgetClaim(String(formData.get('room') ?? ''));
}
