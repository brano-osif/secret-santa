import { cookies, headers } from 'next/headers';
import { Dict, dictionaries, Lang } from './i18n';

async function getLang(): Promise<Lang> {
  const saved = (await cookies()).get('santa_lang')?.value;
  if (saved === 'sk' || saved === 'en') return saved;
  const accept = (await headers()).get('accept-language') ?? '';
  return /(^|,)\s*(sk|cs)\b/i.test(accept) ? 'sk' : 'en';
}

export async function getDict(): Promise<Dict> {
  return dictionaries[await getLang()];
}
