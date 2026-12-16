import https from 'node:https';
import { Readable } from 'node:stream';
import { NextResponse } from 'next/server';
import { APP_BRAND } from '@/lib/brand';
import { isHlsProxyHost, operatorForUrl } from '@/lib/cctv/operators';
import { toHlsProxyUrl } from '@/lib/cctv/hls';
import { SOLO_HOST, startSoloStream } from '@/lib/cctv/solo';

/**
 * Same-origin HLS proxy for Indonesian CCTV feeds.
 *
 * - Enforces the operator host allowlist (also on every redirect hop).
 * - Sends a Referer matching the upstream origin (several feeds 403 without it).
 * - Persists upstream cookies per `origin + directory` across redirects and
 *   sub-requests (required by MediaMTX hosts like `apps.ptbtu.com:8078`).
 * - Rewrites `.m3u8` playlists so nested playlists, segments and keys are
 *   fetched through this endpoint too.
 */

const UPSTREAM_TIMEOUT_MS = 12_000;
const MAX_REDIRECTS = 3;
const MAX_COOKIE_SCOPES = 256;
const USER_AGENT = APP_BRAND.userAgent;

/**
 * Allowlisted public CCTV hosts whose servers send an incomplete/newer
 * intermediate TLS chain that Node's bundled OpenSSL store cannot verify.
 */
const RELAXED_TLS_HOSTS = new Set([
  'apps.ptbtu.com',
  'streaming-cct.co.id',
  'www.tjt-info.co.id',
  'paspro-streaming.co.id',
  'cijagolive.app-intracs.co.id',
  'cctv.wikaserangpanimbang.com',
]);

/** Lightweight in-memory cookie jar keyed by `${origin}${dirPath}` or `${origin}` for bootstrapped sessions. */
const cookieJar = new Map<string, Map<string, string>>();

function scopeKey(url: URL): string {
  const dir = url.pathname.slice(0, url.pathname.lastIndexOf('/') + 1);
  return `${url.origin}${dir}`;
}

function getCookies(url: URL): string | undefined {
  const merged = new Map<string, string>();
  for (const key of [url.origin, scopeKey(url)]) {
    const bag = cookieJar.get(key);
    if (!bag) continue;
    for (const [k, v] of bag) merged.set(k, v);
  }
  if (merged.size === 0) return undefined;
  return Array.from(merged.entries())
    .map(([k, v]) => `${k}=${v}`)
    .join('; ');
}

function storeCookies(url: URL, setCookies: readonly string[], originWide = false): void {
  if (setCookies.length === 0) return;
  const key = originWide ? url.origin : scopeKey(url);
  let bag = cookieJar.get(key);
  if (!bag) {
    if (cookieJar.size >= MAX_COOKIE_SCOPES) {
      const oldest = cookieJar.keys().next().value;
      if (oldest) cookieJar.delete(oldest);
    }
    bag = new Map();
    cookieJar.set(key, bag);
  }
  for (const header of setCookies) {
    const pair = header.split(';', 1)[0]?.trim();
    const eq = pair?.indexOf('=') ?? -1;
    if (pair && eq > 0) {
      bag.set(pair.slice(0, eq).trim(), pair.slice(eq + 1).trim());
    }
  }
}

async function bootstrapSession(bootstrapUrl: string, signal: AbortSignal): Promise<void> {
  const u = new URL(bootstrapUrl);
  if (!isAllowed(u)) return;
  const res = await fetchOne(u, { 'User-Agent': USER_AGENT }, signal);
  storeCookies(u, res.setCookies, true);
}

function json(body: object, status: number) {
  return NextResponse.json(body, { status });
}

function isAllowed(url: URL): boolean {
  return (url.protocol === 'https:' || url.protocol === 'http:') && isHlsProxyHost(url.hostname);
}

function resolveAbsolute(ref: string, base: URL): string | null {
  try {
    return new URL(ref, base).toString();
  } catch {
    return null;
  }
}

function rewritePlaylist(text: string, base: URL): string {
  return text
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return line;
      if (trimmed.startsWith('#')) {
        return line.replace(/URI="([^"]+)"/gi, (match, uri: string) => {
          const abs = resolveAbsolute(uri, base);
          return abs ? `URI="${toHlsProxyUrl(abs)}"` : match;
        });
      }
      const abs = resolveAbsolute(trimmed, base);
      return abs ? toHlsProxyUrl(abs) : line;
    })
    .join('\n');
}

interface UpstreamResponse {
  status: number;
  contentType: string;
  location: string | null;
  setCookies: string[];
  text: () => Promise<string>;
  body: BodyInit | null;
}

function fetchRelaxedTls(url: URL, headers: Record<string, string>, signal: AbortSignal): Promise<UpstreamResponse> {
  return new Promise((resolve, reject) => {
    const req = https.request(
      url,
      { method: 'GET', headers, rejectUnauthorized: false, signal },
      (res) => {
        const rawSetCookie = res.headers['set-cookie'];
        const setCookies = Array.isArray(rawSetCookie) ? rawSetCookie : rawSetCookie ? [rawSetCookie] : [];
        const status = res.statusCode ?? 502;
        const contentType = String(res.headers['content-type'] ?? '');
        const location = typeof res.headers.location === 'string' ? res.headers.location : null;
        resolve({
          status,
          contentType,
          location,
          setCookies,
          text: () =>
            new Promise<string>((resText, rejText) => {
              const chunks: Buffer[] = [];
              res.on('data', (c: Buffer) => chunks.push(c));
              res.on('end', () => resText(Buffer.concat(chunks).toString('utf8')));
              res.on('error', rejText);
            }),
          body: Readable.toWeb(res) as ReadableStream,
        });
      },
    );
    req.on('error', reject);
    req.end();
  });
}

async function fetchOne(url: URL, headers: Record<string, string>, signal: AbortSignal): Promise<UpstreamResponse> {
  if (url.protocol === 'https:' && RELAXED_TLS_HOSTS.has(url.hostname)) {
    return fetchRelaxedTls(url, headers, signal);
  }
  const res = await fetch(url, { redirect: 'manual', signal, cache: 'no-store', headers });
  return {
    status: res.status,
    contentType: res.headers.get('content-type') ?? '',
    location: res.headers.get('location'),
    setCookies: res.headers.getSetCookie?.() ?? [],
    text: () => res.text(),
    body: res.body,
  };
}

/** Fetch with manual redirect handling so every hop is allowlist-checked and carries cookies. */
async function fetchAllowlisted(start: URL, signal: AbortSignal): Promise<{ res: UpstreamResponse; url: URL }> {
  const op = operatorForUrl(start.toString());
  if (op?.sessionBootstrapUrl && !cookieJar.has(start.origin)) {
    await bootstrapSession(op.sessionBootstrapUrl, signal);
  }

  let url = start;
  let refreshedSession = false;
  let startedSolo = false;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const hopOp = operatorForUrl(url.toString());
    const headers: Record<string, string> = {
      'User-Agent': USER_AGENT,
      Referer: hopOp?.referer ?? `${url.protocol}//${url.host}/`,
    };
    const cookie = getCookies(url);
    if (cookie) headers.Cookie = cookie;

    const res = await fetchOne(url, headers, signal);
    storeCookies(url, res.setCookies);

    if (res.status === 404 && url.hostname === SOLO_HOST && !startedSolo) {
      const soloId = url.searchParams.get('cctv_id');
      if (soloId) {
        startedSolo = true;
        const activated = await startSoloStream(soloId, signal);
        if (activated) {
          const next = new URL(activated);
          if (isAllowed(next)) {
            url = next;
            continue;
          }
        }
      }
    }

    if (res.status === 403 && hopOp?.sessionBootstrapUrl && !refreshedSession) {
      refreshedSession = true;
      await bootstrapSession(hopOp.sessionBootstrapUrl, signal);
      continue;
    }

    if (res.status >= 300 && res.status < 400 && res.location) {
      const next = new URL(res.location, url);
      if (!isAllowed(next)) throw new RedirectBlockedError();
      url = next;
      continue;
    }
    return { res, url };
  }
  throw new Error('too many redirects');
}

class RedirectBlockedError extends Error {}

export async function GET(req: Request) {
  const raw = new URL(req.url).searchParams.get('url');
  if (!raw) return json({ error: 'missing url' }, 400);

  let upstream: URL;
  try {
    upstream = new URL(raw);
  } catch {
    return json({ error: 'invalid url' }, 400);
  }
  if (!isAllowed(upstream)) return json({ error: 'domain not allowed' }, 403);

  try {
    const { res, url } = await fetchAllowlisted(upstream, AbortSignal.timeout(UPSTREAM_TIMEOUT_MS));
    if (res.status < 200 || res.status >= 300) {
      return json({ error: 'upstream_error', status: res.status }, 502);
    }

    const isPlaylist = /\.m3u8(\?|$)/i.test(url.pathname + url.search) || /mpegurl/i.test(res.contentType);

    if (isPlaylist) {
      const text = await res.text();
      if (!text.trimStart().startsWith('#EXTM3U')) {
        return json({ error: 'empty_playlist' }, 502);
      }
      return new NextResponse(rewritePlaylist(text, url), {
        headers: {
          'Content-Type': 'application/vnd.apple.mpegurl',
          'Cache-Control': 'no-cache, no-store, must-revalidate',
        },
      });
    }

    return new NextResponse(res.body, {
      headers: {
        'Content-Type': res.contentType || 'video/mp2t',
        'Cache-Control': 'public, max-age=5',
      },
    });
  } catch (err) {
    if (err instanceof RedirectBlockedError) return json({ error: 'redirect not allowed' }, 403);
    const name = err instanceof Error ? err.name : '';
    if (name === 'TimeoutError' || name === 'AbortError') return json({ error: 'timeout' }, 504);
    return json({ error: 'upstream_failed' }, 502);
  }
}
