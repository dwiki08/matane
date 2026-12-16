import { APP_BRAND } from '@/lib/brand';
import { islandOf } from './open-webcams';
import { operatorForUrl } from './operators';
import type { CctvCamera } from './types';

const SHINOBI_SERVERS = [
  { prefix: 's1', origin: 'https://shinobi.garutkab.go.id', apiKey: 'DiDBfpnNM5aXISsEM5ZD4nrdEC8tav' },
  { prefix: 's2', origin: 'https://shinobi2.garutkab.go.id', apiKey: '98I6Eeck02WmADcx62PRKi5mA56ekC' },
] as const;

const FETCH_TIMEOUT_MS = 12_000;
const CACHE_TTL_MS = 5 * 60 * 1000;

interface ShinobiMonitor {
  mid?: string;
  name?: string;
  status?: string;
  streams?: string[];
  details?: {
    geolocation?: string;
  };
}

function parseGeolocation(raw?: string): { lat: number; lng: number } | null {
  if (!raw) return null;
  const parts = raw.split(',').map((s) => Number(s.trim()));
  if (parts.length < 2 || !Number.isFinite(parts[0]) || !Number.isFinite(parts[1])) return null;
  if (parts[0] === 0 && parts[1] === 0) return null;
  return { lat: parts[0], lng: parts[1] };
}

let cached: CctvCamera[] | null = null;
let cacheTs = 0;

/**
 * Fetch active public Garut CCTV streams from Diskominfo Garut's Shinobi servers
 * (`shinobi.garutkab.go.id` & `shinobi2.garutkab.go.id`, cached 5 minutes in memory).
 */
export async function fetchGarutCameras(): Promise<CctvCamera[]> {
  if (cached && Date.now() - cacheTs < CACHE_TTL_MS) return cached;

  try {
    const signal = AbortSignal.timeout(FETCH_TIMEOUT_MS);
    const results = await Promise.all(
      SHINOBI_SERVERS.map(async (srv) => {
        try {
          const res = await fetch(`${srv.origin}/${srv.apiKey}/monitor/garut`, {
            signal,
            cache: 'no-store',
            headers: { 'User-Agent': APP_BRAND.userAgent },
          });
          if (!res.ok) return [] as { srv: typeof srv; mon: ShinobiMonitor }[];
          const monitors = (await res.json()) as ShinobiMonitor[];
          if (!Array.isArray(monitors)) return [];
          return monitors.map((mon) => ({ srv, mon }));
        } catch {
          return [];
        }
      }),
    );

    const seen = new Set<string>();
    const cameras: CctvCamera[] = [];

    for (const { srv, mon } of results.flat()) {
      if (mon.status !== 'Watching' || !mon.mid) continue;
      const geo = parseGeolocation(mon.details?.geolocation);
      if (!geo) continue;

      const streamPath = mon.streams?.[0] ?? `/${srv.apiKey}/mp4/garut/${encodeURIComponent(mon.mid)}/s.mp4`;
      const streamUrl = streamPath.startsWith('http') ? streamPath : `${srv.origin}${streamPath}`;
      if (seen.has(streamUrl)) continue;

      const op = operatorForUrl(streamUrl);
      if (!op) continue;
      seen.add(streamUrl);

      cameras.push({
        id: `grt-${srv.prefix}-${mon.mid}`,
        lat: geo.lat,
        lng: geo.lng,
        name: (mon.name || mon.mid).trim(),
        city: 'Garut',
        country: 'Indonesia',
        island: islandOf(geo.lat, geo.lng),
        stream_url: streamUrl,
        stream_type: op.transport,
        source: op.name,
        operator: op.id,
        corridor: 'cctv-garut',
        corridor_label: 'Garut CCTV (Diskominfo)',
      });
    }

    if (cameras.length > 0) {
      cached = cameras;
      cacheTs = Date.now();
    }
    return cameras.length > 0 ? cameras : (cached ?? []);
  } catch {
    return cached ?? [];
  }
}
