import { APP_BRAND } from '@/lib/brand';
import { islandOf } from './open-webcams';
import { operatorForUrl } from './operators';
import type { CctvCamera } from './types';

export const SOLO_HOST = 'ccroom-dishub.surakarta.go.id';
const ORIGIN = `https://${SOLO_HOST}`;
const PAGE_URL = `${ORIGIN}/index.php/cctv`;
const START_STREAM_URL = `${ORIGIN}/api/cctv/start-stream`;
const FETCH_TIMEOUT_MS = 12_000;
const CACHE_TTL_MS = 5 * 60 * 1000;

/** Surakarta city center — cameras are distributed in a gentle golden-angle spiral so pins stay distinct. */
const SOLO_CENTER_LAT = -7.5665;
const SOLO_CENTER_LNG = 110.8245;

function spiralCoords(index: number, total: number): { lat: number; lng: number } {
  const angle = index * 2.399963229728653; // golden angle
  const radius = 0.002 + 0.024 * Math.sqrt((index + 1) / Math.max(1, total));
  return {
    lat: +(SOLO_CENTER_LAT + radius * Math.sin(angle) * 0.85).toFixed(5),
    lng: +(SOLO_CENTER_LNG + radius * Math.cos(angle)).toFixed(5),
  };
}

let cached: CctvCamera[] | null = null;
let cacheTs = 0;

/**
 * Fetch public Surakarta (Solo) CCTV catalog from Pantaulin Dishub Surakarta
 * (`ccroom-dishub.surakarta.go.id`, cached 5 minutes in memory).
 */
export async function fetchSoloCameras(): Promise<CctvCamera[]> {
  if (cached && Date.now() - cacheTs < CACHE_TTL_MS) return cached;

  try {
    const res = await fetch(PAGE_URL, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: 'no-store',
      headers: { 'User-Agent': APP_BRAND.userAgent },
    });
    if (!res.ok) return cached ?? [];

    const html = await res.text();
    const matches = [...html.matchAll(/data-id="(\d+)"[^>]*data-name="([^"]+)"/g)];
    const seen = new Set<string>();
    const cameras: CctvCamera[] = [];

    for (let i = 0; i < matches.length; i++) {
      const id = matches[i][1];
      const name = matches[i][2].trim();
      if (!name || seen.has(id)) continue;
      seen.add(id);

      const streamUrl = `${ORIGIN}/stream/${encodeURIComponent(name)}/playlist.m3u8?cctv_id=${id}`;
      const op = operatorForUrl(streamUrl);
      if (!op) continue;

      const { lat, lng } = spiralCoords(cameras.length, matches.length);
      cameras.push({
        id: `slo-${id}`,
        lat,
        lng,
        name,
        city: 'Surakarta',
        country: 'Indonesia',
        island: islandOf(lat, lng),
        stream_url: streamUrl,
        stream_type: op.transport,
        source: op.name,
        operator: op.id,
        corridor: 'cctv-solo',
        corridor_label: 'Surakarta City CCTV (Pantaulin)',
      });
    }

    cached = cameras;
    cacheTs = Date.now();
    return cameras;
  } catch {
    return cached ?? [];
  }
}

/**
 * Request on-demand HLS stream activation on Pantaulin Dishub Surakarta
 * and return the activated playlist URL if ready.
 */
export async function startSoloStream(cctvId: string, signal: AbortSignal): Promise<string | null> {
  try {
    const page = await fetch(PAGE_URL, {
      signal,
      cache: 'no-store',
      headers: { 'User-Agent': APP_BRAND.userAgent },
    });
    if (!page.ok) return null;

    const cookies = (page.headers.getSetCookie?.() ?? [])
      .map((c) => c.split(';', 1)[0]?.trim())
      .filter(Boolean)
      .join('; ');
    const html = await page.text();
    const csrf = html.match(/name="csrf-token"\s+content="([^"]+)"/)?.[1] ?? '';

    const res = await fetch(START_STREAM_URL, {
      method: 'POST',
      signal,
      cache: 'no-store',
      headers: {
        'User-Agent': APP_BRAND.userAgent,
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Referer: PAGE_URL,
        ...(csrf ? { 'X-CSRF-TOKEN': csrf } : {}),
        ...(cookies ? { Cookie: cookies } : {}),
      },
      body: JSON.stringify({ id: Number(cctvId) }),
    });
    if (!res.ok) return null;

    const data = (await res.json()) as { playlist_url?: string };
    return typeof data.playlist_url === 'string' && data.playlist_url.includes('.m3u8') ? data.playlist_url : null;
  } catch {
    return null;
  }
}
