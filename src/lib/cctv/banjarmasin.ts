import { islandOf } from './open-webcams';
import { operatorForUrl } from './operators';
import type { CctvCamera } from './types';

const API_URL = 'https://cctv.banjarmasinkota.go.id/api/maps/get';
const FETCH_TIMEOUT_MS = 12_000;
const CACHE_TTL_MS = 5 * 60 * 1000;

interface BjmFeature {
  properties?: {
    uuid?: string;
    name?: string;
    latitude?: string | number;
    longitude?: string | number;
    url?: string;
  };
}

interface BjmResponse {
  data?: { features?: BjmFeature[] };
}

let cached: CctvCamera[] | null = null;
let cacheTs = 0;

/**
 * Fetch active public Banjarmasin city CCTV cameras from
 * `cctv.banjarmasinkota.go.id` (cached 5 minutes in memory).
 */
export async function fetchBanjarmasinCameras(): Promise<CctvCamera[]> {
  if (cached && Date.now() - cacheTs < CACHE_TTL_MS) return cached;

  try {
    const res = await fetch(API_URL, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: 'no-store',
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    if (!res.ok) return cached ?? [];

    const data = (await res.json()) as BjmResponse;
    const features = data.data?.features ?? [];
    const seen = new Set<string>();
    const cameras: CctvCamera[] = [];

    for (const f of features) {
      const p = f.properties;
      if (!p?.url || !p.url.includes('.m3u8')) continue;
      const lat = Number(p.latitude);
      const lng = Number(p.longitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
      if (seen.has(p.url)) continue;

      const op = operatorForUrl(p.url);
      if (!op) continue;
      seen.add(p.url);

      const idSuffix = (p.uuid || String(cameras.length + 1)).slice(0, 8);
      cameras.push({
        id: `bjm-${idSuffix}`,
        lat,
        lng,
        name: (p.name || 'Banjarmasin CCTV').trim(),
        city: 'Banjarmasin',
        country: 'Indonesia',
        island: islandOf(lat, lng),
        stream_url: p.url,
        stream_type: op.transport,
        source: op.name,
        operator: op.id,
        corridor: 'cctv-banjarmasin',
        corridor_label: 'Banjarmasin City CCTV',
      });
    }

    cached = cameras;
    cacheTs = Date.now();
    return cameras;
  } catch {
    return cached ?? [];
  }
}
