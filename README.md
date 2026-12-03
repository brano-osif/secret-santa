# Secret Santa

A small Secret Santa app in Slovak. Someone creates a group with 3 to 15 names and gets one link to share. Everyone opens the link, taps their own name and sees who they buy a present for. Nobody, including the organiser, sees anyone else's pair.

Live at https://osif.digital/secret-santa

## How it works

- **Pairs are made once, when the group is created.** The names are shuffled and each person gives to the next one in the shuffled order, so nobody gets themselves and everyone gives and receives exactly once.
- **Claiming a name** happens in a Firebase transaction, so two people can't take the same name. The claimer gets a 4-digit code and an httpOnly cookie for that group.
- **On another device** you enter your name and code. Each name allows 10 wrong codes per day, so guessing a code during the 30-day life of a group has about a 3% chance, and deliberately locking someone out lasts a day at most. On a shared device, "Not you?" forgets the previous person after a confirmation. A device holds one claim per group at a time, so a stale tab can't overwrite a result. Taking someone else's name is not prevented; it shows up as their name being taken.
- **Guards against abuse:** a Cloudflare Turnstile check when creating a group, at most 5 groups per IP per day (IPs are stored as an HMAC with a server secret), groups expire after 30 days and a daily cron deletes them, and pages are `noindex`.

## Stack

Next.js 16 (App Router, server actions) on Vercel, Firebase Realtime Database through the Admin SDK. Served under `/secret-santa` on osif.digital via a Cloudflare Pages function that forwards to the Vercel deployment.

## Environment

| Variable | What |
| --- | --- |
| `FIREBASE_DATABASE_URL` | Realtime Database URL |
| `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | Service account (private key with `\n` escaped) |
| `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile. Without them, development uses Cloudflare's always-pass test keys and production refuses to create groups |
| `SANTA_PROXY_SECRET` | Shared with the Cloudflare function, so the forwarded client IP can be trusted. Also the HMAC key for stored IPs |
| `CRON_SECRET` | Protects `/api/cleanup`. Vercel sends it automatically for its cron |

Database rules should deny all client access. Only the server, through the Admin SDK, reads and writes.

## Run locally

```bash
npm i
npm run dev
```

Open http://localhost:3000/secret-santa
