import { APP_BRAND } from '@/lib/brand';
import { islandOf } from './open-webcams';
import { operatorForUrl } from './operators';
import type { CctvCamera } from './types';

const PAGE_URL = 'https://cctv.jogjakota.go.id/';
const API_URL = 'https://cctv.jogjakota.go.id/home/getdata';
const FETCH_TIMEOUT_MS = 12_000;
const CACHE_TTL_MS = 5 * 60 * 1000;

interface JogjakotaRow {
  cctv_id?: string | number;
  cctv_title?: string;
  cctv_link?: string;
  cctv_latitude?: string | number;
  cctv_longitude?: string | number;
  cctv_status?: string | number;
}

let cached: CctvCamera[] | null = null;
let cacheTs = 0;

/**
 * Fetch active public Yogyakarta city CCTV streams from
 * `cctv.jogjakota.go.id` (cached 5 minutes in memory).
 */
export async function fetchJogjakotaCameras(): Promise<CctvCamera[]> {
  if (cached && Date.now() - cacheTs < CACHE_TTL_MS) return cached;

  try {
    const res = await fetch(API_URL, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: 'no-store',
      headers: {
        'User-Agent': APP_BRAND.userAgent,
        'X-Requested-With': 'XMLHttpRequest',
        Referer: PAGE_URL,
      },
    });
    if (!res.ok) return cached ?? [];

    const rows = (await res.json()) as JogjakotaRow[];
    if (!Array.isArray(rows)) return cached ?? [];

    const seen = new Set<string>();
    const cameras: CctvCamera[] = [];

    for (const row of rows) {
      // Status: 0 = public, 1 = private, 2 = maintenance
      if (String(row.cctv_status ?? '0') !== '0') continue;
      const url = row.cctv_link?.trim();
      if (!url || !url.includes('.m3u8') || seen.has(url)) continue;

      const lat = Number(row.cctv_latitude);
      const lng = Number(row.cctv_longitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || (lat === 0 && lng === 0)) continue;

      const op = operatorForUrl(url);
      if (!op) continue;
      seen.add(url);

      cameras.push({
        id: `jgk-${row.cctv_id ?? cameras.length + 1}`,
        lat,
        lng,
        name: (row.cctv_title || 'Yogyakarta CCTV').trim(),
        city: 'Yogyakarta',
        country: 'Indonesia',
        island: islandOf(lat, lng),
        stream_url: url,
        stream_type: op.transport,
        source: op.name,
        operator: op.id,
        corridor: 'cctv-jogjakota',
        corridor_label: 'Yogyakarta City CCTV',
      });
    }

    cached = cameras;
    cacheTs = Date.now();
    return cameras;
  } catch {
    return cached ?? [];
  }
}
