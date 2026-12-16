import { operatorForUrl } from './operators';
import type { CctvCamera, Island } from './types';

const GEOJSON_URL = 'https://raw.githubusercontent.com/willytop8/Live-Environment-Streams/main/streams.geojson';
const FETCH_TIMEOUT_MS = 12_000;
const CACHE_TTL_MS = 5 * 60 * 1000;

interface GeoJsonFeature {
  geometry?: { coordinates?: number[] };
  properties?: {
    name?: string;
    display_name?: string;
    url?: string;
    url_type?: string;
    country_code?: string;
    source_family?: string;
    coordinates_quality?: string;
    status?: string;
    city?: string;
  };
}

const CITY_BY_SOURCE: Record<string, { city: string; corridorLabel: string }> = {
  'atcs-denpasar': { city: 'Denpasar', corridorLabel: 'Denpasar City ATCS' },
  'cctv-jogjakota': { city: 'Yogyakarta', corridorLabel: 'Yogyakarta City CCTV' },
  'atcs-pekanbaru': { city: 'Pekanbaru', corridorLabel: 'Pekanbaru City ATCS' },
  'atcs-cianjur': { city: 'Cianjur', corridorLabel: 'Cianjur City ATCS' },
  'cctv-magelang': { city: 'Magelang', corridorLabel: 'Magelang City CCTV' },
  'cctv-wonosobo': { city: 'Wonosobo', corridorLabel: 'Wonosobo Regency CCTV' },
  'atcs-bandung': { city: 'Bandung', corridorLabel: 'Bandung City ATCS' },
  'cctv-salatiga': { city: 'Salatiga', corridorLabel: 'Salatiga City CCTV' },
  'atcs-palembang': { city: 'Palembang', corridorLabel: 'Palembang City ATCS' },
  'cctv-kebumen': { city: 'Kebumen', corridorLabel: 'Kebumen Regency CCTV' },
  'cctv-cirebon': { city: 'Cirebon', corridorLabel: 'Cirebon City CCTV' },
  'atcs-tasikmalaya': { city: 'Tasikmalaya', corridorLabel: 'Tasikmalaya City ATCS' },
  'cctv-padang': { city: 'Padang', corridorLabel: 'Padang City CCTV' },
};

/** Classify an Indonesian coordinate into Java, Sumatra, Bali, or Kalimantan. */
export function islandOf(lat: number, lng: number): Island {
  if (lat > -5.0 && lng >= 108.5 && lng <= 119.5) return 'Kalimantan';
  if (lng >= 114.4) return 'Bali';
  if (lng < 105.9 || lat > -5.85) return 'Sumatra';
  return 'Java';
}

function stableId(prefix: string, url: string): string {
  // Compact, deterministic FNV-1a 32-bit hash for stable camera IDs.
  let h = 2166136261;
  for (let i = 0; i < url.length; i++) {
    h ^= url.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `${prefix}-${(h >>> 0).toString(36)}`;
}

function featureToCamera(feature: GeoJsonFeature): CctvCamera | null {
  const p = feature.properties;
  const coords = feature.geometry?.coordinates;
  if (!p || !coords || coords.length < 2) return null;
  if (p.country_code !== 'ID' || p.status !== 'active' || p.url_type !== 'hls') return null;
  if (p.coordinates_quality === 'country_centroid') return null;

  const [lng, lat] = coords;
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || !p.url) return null;

  const op = operatorForUrl(p.url);
  if (!op) return null;

  const sf = p.source_family || op.id;
  const meta = CITY_BY_SOURCE[sf];
  const rawName = (p.name || p.display_name || op.name).trim();

  return {
    id: stableId(op.id, p.url),
    lat,
    lng,
    name: rawName,
    city: p.city || meta?.city || op.name,
    country: 'Indonesia',
    island: islandOf(lat, lng),
    stream_url: p.url,
    stream_type: op.transport,
    source: op.name,
    operator: op.id,
    corridor: sf,
    corridor_label: meta?.corridorLabel ?? op.name,
  };
}

let cached: CctvCamera[] | null = null;
let cacheTs = 0;

/**
 * Fetch active Indonesian municipal/ATCS HLS cameras from the public
 * Live-Environment-Streams GeoJSON feed (cached 5 minutes in memory).
 */
export async function fetchIndonesiaCityCameras(): Promise<CctvCamera[]> {
  if (cached && Date.now() - cacheTs < CACHE_TTL_MS) return cached;

  try {
    const res = await fetch(GEOJSON_URL, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: 'no-store',
    });
    if (!res.ok) return cached ?? [];

    const data = (await res.json()) as { features?: GeoJsonFeature[] };
    const seen = new Set<string>();
    const cameras: CctvCamera[] = [];

    for (const feature of data.features ?? []) {
      const cam = featureToCamera(feature);
      if (!cam || seen.has(cam.stream_url)) continue;
      seen.add(cam.stream_url);
      cameras.push(cam);
    }

    cached = cameras;
    cacheTs = Date.now();
    return cameras;
  } catch {
    return cached ?? [];
  }
}
