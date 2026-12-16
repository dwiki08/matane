import { APP_BRAND } from '@/lib/brand';
import { islandOf } from './open-webcams';
import { operatorForUrl } from './operators';
import type { CctvCamera } from './types';

const ORIGIN = 'https://cctvkanjeng.gresikkab.go.id';
const MARKERS_URL = `${ORIGIN}/api/v1/public/markers?kind=cctv`;
const FETCH_TIMEOUT_MS = 12_000;
const CACHE_TTL_MS = 5 * 60 * 1000;

interface GresikMarker {
  marker_id?: string;
  name?: string;
  latitude?: number | string;
  longitude?: number | string;
  cctv_online?: number;
}

interface GresikLocationDetail {
  location?: {
    id?: string;
    name?: string;
    latitude?: number | string;
    longitude?: number | string;
  };
  cctv?: Array<{
    id?: string;
    name?: string;
    status?: string;
    hls_url?: string | null;
  }>;
}

let cached: CctvCamera[] | null = null;
let cacheTs = 0;

/**
 * Fetch active public Gresik CCTV streams from CCTV Kanjeng
 * (`cctvkanjeng.gresikkab.go.id`, cached 5 minutes in memory).
 */
export async function fetchGresikCameras(): Promise<CctvCamera[]> {
  if (cached && Date.now() - cacheTs < CACHE_TTL_MS) return cached;

  try {
    const signal = AbortSignal.timeout(FETCH_TIMEOUT_MS);
    const headers = { 'User-Agent': APP_BRAND.userAgent, Referer: `${ORIGIN}/` };

    const res = await fetch(MARKERS_URL, { signal, cache: 'no-store', headers });
    if (!res.ok) return cached ?? [];

    const payload = (await res.json()) as { markers?: GresikMarker[] };
    const onlineMarkers = (payload.markers ?? []).filter((m) => m.marker_id && (m.cctv_online ?? 0) > 0);

    const details = await Promise.all(
      onlineMarkers.map(async (m): Promise<GresikLocationDetail | null> => {
        try {
          const r = await fetch(`${ORIGIN}/api/v1/public/locations/${encodeURIComponent(m.marker_id!)}`, {
            signal,
            cache: 'no-store',
            headers,
          });
          if (!r.ok) return null;
          return (await r.json()) as GresikLocationDetail;
        } catch {
          return null;
        }
      }),
    );

    const seen = new Set<string>();
    const cameras: CctvCamera[] = [];

    for (const detail of details) {
      const loc = detail?.location;
      if (!loc) continue;
      const lat = Number(loc.latitude);
      const lng = Number(loc.longitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || (lat === 0 && lng === 0)) continue;

      for (const cam of detail.cctv ?? []) {
        if (cam.status !== 'online' || !cam.hls_url) continue;
        const streamUrl = cam.hls_url.startsWith('http') ? cam.hls_url : `${ORIGIN}${cam.hls_url}`;
        if (!streamUrl.includes('.m3u8') || seen.has(streamUrl)) continue;

        const op = operatorForUrl(streamUrl);
        if (!op) continue;
        seen.add(streamUrl);

        const idSuffix = (cam.id || String(cameras.length + 1)).slice(0, 8);
        cameras.push({
          id: `grs-${idSuffix}`,
          lat,
          lng,
          name: (cam.name || loc.name || 'Gresik CCTV').trim(),
          city: 'Gresik',
          country: 'Indonesia',
          island: islandOf(lat, lng),
          stream_url: streamUrl,
          stream_type: op.transport,
          source: op.name,
          operator: op.id,
          corridor: 'cctv-gresik',
          corridor_label: 'Gresik CCTV (Kanjeng)',
        });
      }
    }

    cached = cameras;
    cacheTs = Date.now();
    return cameras;
  } catch {
    return cached ?? [];
  }
}
