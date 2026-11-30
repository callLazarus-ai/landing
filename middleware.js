// Password gate for the whole site, using Vercel Routing Middleware.
//
// The password lives in Vercel, not in this file:
//   Project > Settings > Environment Variables > SITE_PASSWORD
// Visitors get the browser's sign-in box. Any username works; only the
// password is checked. If SITE_PASSWORD is not set, nobody gets in.

const REALM = 'Lazarus preview';

function safeEqual(a, b) {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) diff |= (a.charCodeAt(i) | 0) ^ (b.charCodeAt(i) | 0);
  return diff === 0;
}

function passwordFrom(header) {
  if (!header || !header.startsWith('Basic ')) return null;
  try {
    const bin = atob(header.slice(6).trim());
    const text = new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
    return text.slice(text.indexOf(':') + 1);
  } catch {
    return null;
  }
}

export default function middleware(request) {
  const expected = process.env.SITE_PASSWORD;
  const given = passwordFrom(request.headers.get('authorization'));

  // Returning nothing lets the request through to the site.
  if (expected && given !== null && safeEqual(given, expected)) return;

  return new Response(expected ? 'Password required.' : 'This site is not open yet.', {
    status: 401,
    headers: {
      'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
      'Cache-Control': 'no-store',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
