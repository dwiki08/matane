import { APP_BRAND } from '@/lib/brand';
import { islandOf } from './open-webcams';
import { operatorForUrl } from './operators';
import type { CctvCamera } from './types';

const PANTAU_SEMAR_URL = 'https://pantausemar.semarangkota.go.id/';
const FETCH_TIMEOUT_MS = 12_000;
const CACHE_TTL_MS = 5 * 60 * 1000;

interface PantauLink {
  id?: number | string;
  name?: string;
  url?: string;
  status?: number;
}

interface PantauLocation {
  cctv_id?: number | string;
  owner_name?: string;
  lat?: string | number;
  lng?: string | number;
  links?: PantauLink[];
}

let cached: CctvCamera[] | null = null;
let cacheTs = 0;

/**
 * Fetch active public Semarang city CCTV streams from Pantau Semar
 * (`pantausemar.semarangkota.go.id`, cached 5 minutes in memory).
 */
export async function fetchSemarangCameras(): Promise<CctvCamera[]> {
  if (cached && Date.now() - cacheTs < CACHE_TTL_MS) return cached;

  try {
    const res = await fetch(PANTAU_SEMAR_URL, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: 'no-store',
      headers: { 'User-Agent': APP_BRAND.userAgent },
    });
    if (!res.ok) return cached ?? [];

    const html = await res.text();
    const match = html.match(/(?:var|let|const)\s+cctvs\s*=\s*(\[\{"cctv_id"[\s\S]*?\]);/);
    if (!match) return cached ?? [];

    const locations = JSON.parse(match[1]) as PantauLocation[];
    const seen = new Set<string>();
    const cameras: CctvCamera[] = [];

    for (const loc of locations) {
      const lat = Number(loc.lat);
      const lng = Number(loc.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;

      for (const link of loc.links ?? []) {
        if (!link.url || !link.url.includes('.m3u8') || link.status === 0) continue;
        if (seen.has(link.url)) continue;

        const op = operatorForUrl(link.url);
        if (!op) continue;
        seen.add(link.url);

        const label = (link.name || loc.owner_name || 'Semarang CCTV').trim();
        cameras.push({
          id: `smg-${link.id ?? cameras.length + 1}`,
          lat,
          lng,
          name: label,
          city: 'Semarang',
          country: 'Indonesia',
          island: islandOf(lat, lng),
          stream_url: link.url,
          stream_type: op.transport,
          source: op.name,
          operator: op.id,
          corridor: 'pantau-semar',
          corridor_label: 'Semarang City CCTV (Pantau Semar)',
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
