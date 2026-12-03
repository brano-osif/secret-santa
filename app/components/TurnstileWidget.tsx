'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

const SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '1x00000000000000000000AA';
const SCRIPT_URL =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

type TurnstileApi = {
  render: (el: HTMLElement, options: object) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

type Props = { lang: string; resetAfter: object | null };

export default function TurnstileWidget({ lang, resetAfter }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [scriptLoaded, setScriptLoaded] = useState(
    () => typeof window !== 'undefined' && !!window.turnstile,
  );

  useEffect(() => {
    const api = window.turnstile;
    if (!scriptLoaded || !containerRef.current || !api) return;
    const id = api.render(containerRef.current, {
      sitekey: SITE_KEY,
      theme: 'dark',
      language: lang,
      appearance: 'interaction-only',
    });
    widgetId.current = id;
    return () => api.remove(id);
  }, [scriptLoaded, lang]);

  useEffect(() => {
    if (resetAfter && widgetId.current)
      window.turnstile?.reset(widgetId.current);
  }, [resetAfter]);

  return (
    <>
      <Script
        src={SCRIPT_URL}
        strategy='afterInteractive'
        onReady={() => setScriptLoaded(true)}
      />
      <div ref={containerRef} className='flex justify-center' />
    </>
  );
}
