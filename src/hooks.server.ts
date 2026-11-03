import { env } from '$env/dynamic/private';
import type { Handle } from '@sveltejs/kit';

const hopByHopHeaders = [
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade'
];

function cleanHeaders(source: Headers): Headers {
  const headers = new Headers(source);

  for (const name of (headers.get('connection') ?? '').split(',')) {
    if (name.trim()) {
      headers.delete(name.trim());
    }
  }

  for (const name of hopByHopHeaders) {
    headers.delete(name);
  }

  return headers;
}

export const handle: Handle = async ({ event, resolve }) => {
  const { pathname, search } = event.url;

  if (pathname !== '/api' && !pathname.startsWith('/api/')) {
    return resolve(event);
  }

  if (!env.BACKEND_URL) {
    console.error('BACKEND_URL is not configured');

    return new Response('API proxy is not configured', {
      status: 503
    });
  }

  // Fixed backend origin: the browser cannot select an arbitrary upstream.
  const target = new URL(env.BACKEND_URL);
  target.pathname = pathname;
  target.search = search;

  const headers = cleanHeaders(event.request.headers);

  headers.delete('host');
  headers.delete('content-length');
  headers.delete('forwarded');
  headers.delete('x-forwarded-for');
  headers.delete('x-real-ip');

  headers.set('x-forwarded-host', event.url.host);
  headers.set('x-forwarded-proto', event.url.protocol.slice(0, -1));
  headers.set('accept-encoding', 'identity');

  const method = event.request.method;

  const body =
    method === 'GET' || method === 'HEAD'
      ? undefined
      : await event.request.arrayBuffer();

  let upstream: Response;

  try {
    upstream = await fetch(target, {
      method,
      headers,
      body,
      redirect: 'manual',
      signal: AbortSignal.timeout(30_000)
    });
  } catch (error) {
    console.error('Go API request failed:', error);

    return new Response('Backend unavailable', {
      status: 502
    });
  }

  const responseHeaders = cleanHeaders(upstream.headers);

  responseHeaders.delete('content-length');
  responseHeaders.delete('content-encoding');

  // Preserve distinct cookies rather than joining them with commas.
  const setCookies = upstream.headers.getSetCookie();

  responseHeaders.delete('set-cookie');

  for (const cookie of setCookies) {
    responseHeaders.append('set-cookie', cookie);
  }

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders
  });
};

