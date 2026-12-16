import { islandOf } from './open-webcams';
import { operatorForUrl } from './operators';
import type { CctvCamera } from './types';

const PAGE_URL = 'https://cctv.malangkota.go.id/sebaran-cctv';
const API_URL = 'https://cctv.malangkota.go.id/api/v2/get-cameras';
const STREAM_BASE = 'https://cctv.malangkota.go.id/cctv-stream/streams';
const FETCH_TIMEOUT_MS = 12_000;
const CACHE_TTL_MS = 5 * 60 * 1000;

interface MalangCameraRow {
  id?: string;
  name?: string;
  stream_id?: string;
  latitude?: string | number;
  longitude?: string | number;
  status?: string | number;
}

interface MalangApiResponse {
  msg_detail?: { list_data?: MalangCameraRow[] };
}

let cached: CctvCamera[] | null = null;
let cacheTs = 0;

/**
 * Fetch active public Malang city CCTV cameras from `cctv.malangkota.go.id`
 * (cached 5 minutes in memory).
 */
export async function fetchMalangCameras(): Promise<CctvCamera[]> {
  if (cached && Date.now() - cacheTs < CACHE_TTL_MS) return cached;

  try {
    const signal = AbortSignal.timeout(FETCH_TIMEOUT_MS);
    const bootstrap = await fetch(PAGE_URL, {
      signal,
      cache: 'no-store',
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    const cookies = (bootstrap.headers.getSetCookie?.() ?? [])
      .map((c) => c.split(';', 1)[0]?.trim())
      .filter(Boolean)
      .join('; ');

    const body = new FormData();
    body.set('m_kecamatan_id', '99');

    const res = await fetch(API_URL, {
      method: 'POST',
      body,
      signal,
      cache: 'no-store',
      headers: {
        'User-Agent': 'Mozilla/5.0',
        Referer: PAGE_URL,
        'X-Requested-With': 'XMLHttpRequest',
        ...(cookies ? { Cookie: cookies } : {}),
      },
    });
    if (!res.ok) return cached ?? [];

    const data = (await res.json()) as MalangApiResponse;
    const rows = data.msg_detail?.list_data ?? [];
    const seen = new Set<string>();
    const cameras: CctvCamera[] = [];

    for (const row of rows) {
      if (String(row.status) !== '1' || !row.stream_id) continue;
      const lat = Number(row.latitude);
      const lng = Number(row.longitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;

      const streamUrl = `${STREAM_BASE}/${row.stream_id}.m3u8`;
      if (seen.has(streamUrl)) continue;
      const op = operatorForUrl(streamUrl);
      if (!op) continue;
      seen.add(streamUrl);

      cameras.push({
        id: `mlg-${row.stream_id.slice(-8)}`,
        lat,
        lng,
        name: (row.name || 'Malang CCTV').trim(),
        city: 'Malang',
        country: 'Indonesia',
        island: islandOf(lat, lng),
        stream_url: streamUrl,
        stream_type: op.transport,
        source: op.name,
        operator: op.id,
        corridor: 'cctv-malang',
        corridor_label: 'Malang City CCTV',
      });
    }

    cached = cameras;
    cacheTs = Date.now();
    return cameras;
  } catch {
    return cached ?? [];
  }
}
