import { APP_BRAND } from '@/lib/brand';
import { islandOf } from './open-webcams';
import { operatorForUrl } from './operators';
import type { CctvCamera } from './types';

const API_URL = 'https://cctv.jogjaprov.go.id/api/v1/location-pins';
const FETCH_TIMEOUT_MS = 15_000;
const CACHE_TTL_MS = 5 * 60 * 1000;

interface JogjaprovPinAttributes {
  name?: string;
  alias_name?: string;
  pin_type?: string;
  group_name?: string | null;
  stream_url?: string | null;
  lat?: string | number;
  lng?: string | number;
  active?: boolean;
  disabled?: boolean;
  visible?: boolean;
  connected?: boolean;
}

interface JogjaprovPin {
  id?: string | number;
  attributes?: JogjaprovPinAttributes;
}

interface JogjaprovResponse {
  data?: JogjaprovPin[];
}

function cityFromGroup(groupName?: string | null): string {
  const g = (groupName ?? '').toLowerCase();
  if (g.includes('sleman')) return 'Sleman';
  if (g.includes('gunungkidul')) return 'Gunungkidul';
  if (g.includes('bantul')) return 'Bantul';
  if (g.includes('kulon progo')) return 'Kulon Progo';
  return 'Yogyakarta';
}

let cached: CctvCamera[] | null = null;
let cacheTs = 0;

/**
 * Fetch active public DI Yogyakarta CCTV streams from Jogja Istimewa
 * (`cctv.jogjaprov.go.id`, cached 5 minutes in memory).
 */
export async function fetchJogjaprovCameras(): Promise<CctvCamera[]> {
  if (cached && Date.now() - cacheTs < CACHE_TTL_MS) return cached;

  try {
    const res = await fetch(API_URL, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: 'no-store',
      headers: {
        'User-Agent': APP_BRAND.userAgent,
        Accept: 'application/vnd.api+json',
      },
    });
    if (!res.ok) return cached ?? [];

    const json = (await res.json()) as JogjaprovResponse;
    const pins = json.data ?? [];
    const seen = new Set<string>();
    const cameras: CctvCamera[] = [];

    for (const pin of pins) {
      const attr = pin.attributes;
      if (!attr || attr.pin_type !== 'cctv') continue;
      if (!attr.active || attr.disabled || !attr.visible || !attr.connected) continue;

      const url = attr.stream_url?.trim();
      if (!url || !url.includes('.m3u8') || seen.has(url)) continue;

      const lat = Number(attr.lat);
      const lng = Number(attr.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || (lat === 0 && lng === 0)) continue;

      const op = operatorForUrl(url);
      if (!op) continue;
      seen.add(url);

      cameras.push({
        id: `jgp-${pin.id ?? cameras.length + 1}`,
        lat,
        lng,
        name: (attr.alias_name || attr.name || 'DIY CCTV').trim(),
        city: cityFromGroup(attr.group_name),
        country: 'Indonesia',
        island: islandOf(lat, lng),
        stream_url: url,
        stream_type: op.transport,
        source: op.name,
        operator: op.id,
        corridor: 'cctv-jogjaprov',
        corridor_label: 'DI Yogyakarta CCTV (Jogja Istimewa)',
      });
    }

    cached = cameras;
    cacheTs = Date.now();
    return cameras;
  } catch {
    return cached ?? [];
  }
}
