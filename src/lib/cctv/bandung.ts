import { APP_BRAND } from '@/lib/brand';
import { islandOf } from './open-webcams';
import { operatorForUrl } from './operators';
import type { CctvCamera } from './types';

const ATCS_ORIGIN = 'https://atcs-dishub.bandung.go.id';
const PELINDUNG_API = 'https://pelindung.bandung.go.id:8443/api/cek';
const PELINDUNG_REFERER = 'https://pelindung.bandung.go.id/';
const FETCH_TIMEOUT_MS = 12_000;
const CACHE_TTL_MS = 5 * 60 * 1000;

interface AtcsLocation {
  id_lokasi?: string | number;
  nama_lokasi?: string;
  lat_lokasi?: string | number;
  lon_lokasi?: string | number;
}

interface AtcsCameraInfo {
  name?: string;
  desc?: string;
  src?: string;
}

interface PelindungRow {
  id?: string;
  cctv_name?: string;
  lat?: string | number;
  lng?: string | number;
  stream_cctv?: string;
}

function isValidIndonesiaCoords(lat: number, lng: number): boolean {
  return Number.isFinite(lat) && Number.isFinite(lng) && lat <= 6 && lat >= -12 && lng >= 95 && lng <= 142;
}

let cachedAtcs: CctvCamera[] | null = null;
let atcsCacheTs = 0;

/**
 * Fetch live ATCS Dishub Kota Bandung CCTV streams from
 * `atcs-dishub.bandung.go.id` (cached 5 minutes in memory).
 */
export async function fetchAtcsBandungCameras(): Promise<CctvCamera[]> {
  if (cachedAtcs && Date.now() - atcsCacheTs < CACHE_TTL_MS) return cachedAtcs;

  try {
    const signal = AbortSignal.timeout(FETCH_TIMEOUT_MS);
    const baseHeaders = {
      'User-Agent': APP_BRAND.userAgent,
      'X-Requested-With': 'XMLHttpRequest',
      Referer: `${ATCS_ORIGIN}/`,
    };

    const locRes = await fetch(`${ATCS_ORIGIN}/ajax/lokasi`, {
      method: 'POST',
      signal,
      cache: 'no-store',
      headers: baseHeaders,
    });
    if (!locRes.ok) return cachedAtcs ?? [];

    const locations = (await locRes.json()) as AtcsLocation[];
    if (!Array.isArray(locations)) return cachedAtcs ?? [];

    const perLocation = await Promise.all(
      locations.map(async (loc): Promise<CctvCamera[]> => {
        const locId = loc.id_lokasi;
        const lat = Number(loc.lat_lokasi);
        const lng = Number(loc.lon_lokasi);
        if (locId == null || !isValidIndonesiaCoords(lat, lng)) return [];

        const listRes = await fetch(`${ATCS_ORIGIN}/ajax/cctv-list`, {
          method: 'POST',
          signal,
          cache: 'no-store',
          headers: { ...baseHeaders, 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `id=${encodeURIComponent(String(locId))}`,
        });
        if (!listRes.ok) return [];

        const html = await listRes.text();
        const camIds = [...new Set([...html.matchAll(/showStreamingModal\((\d+)\)/g)].map((m) => m[1]))];
        const locName = (loc.nama_lokasi ?? '').trim();

        const infos = await Promise.all(
          camIds.map(async (camId): Promise<CctvCamera | null> => {
            const infoRes = await fetch(`${ATCS_ORIGIN}/ajax/cctv-info`, {
              method: 'POST',
              signal,
              cache: 'no-store',
              headers: { ...baseHeaders, 'Content-Type': 'application/x-www-form-urlencoded' },
              body: `id=${encodeURIComponent(camId)}`,
            });
            if (!infoRes.ok) return null;

            const info = (await infoRes.json()) as AtcsCameraInfo;
            const url = info.src?.trim();
            if (!url || !url.includes('.m3u8')) return null;

            const op = operatorForUrl(url);
            if (!op) return null;

            const camName = (info.name || locName || 'ATCS Bandung').trim();
            const label = locName && !camName.toLowerCase().includes(locName.toLowerCase()) ? `${locName} — ${camName}` : camName;

            return {
              id: `bdg-atcs-${camId}`,
              lat,
              lng,
              name: label,
              city: 'Bandung',
              country: 'Indonesia',
              island: islandOf(lat, lng),
              stream_url: url,
              stream_type: op.transport,
              source: op.name,
              operator: op.id,
              corridor: 'atcs-bandung',
              corridor_label: 'ATCS Dishub Kota Bandung',
            };
          }),
        );

        return infos.filter((c): c is CctvCamera => c !== null);
      }),
    );

    const seen = new Set<string>();
    const cameras: CctvCamera[] = [];
    for (const cam of perLocation.flat()) {
      if (seen.has(cam.stream_url)) continue;
      seen.add(cam.stream_url);
      cameras.push(cam);
    }

    cachedAtcs = cameras;
    atcsCacheTs = Date.now();
    return cameras;
  } catch {
    return cachedAtcs ?? [];
  }
}

let cachedPelindung: CctvCamera[] | null = null;
let pelindungCacheTs = 0;

/**
 * Fetch public Bandung city CCTV streams from Diskominfo Pelindung
 * (`pelindung.bandung.go.id`, cached 5 minutes in memory).
 */
export async function fetchPelindungBandungCameras(): Promise<CctvCamera[]> {
  if (cachedPelindung && Date.now() - pelindungCacheTs < CACHE_TTL_MS) return cachedPelindung;

  try {
    const res = await fetch(PELINDUNG_API, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: 'no-store',
      headers: {
        'User-Agent': APP_BRAND.userAgent,
        Referer: PELINDUNG_REFERER,
      },
    });
    if (!res.ok) return cachedPelindung ?? [];

    const rows = (await res.json()) as PelindungRow[];
    if (!Array.isArray(rows)) return cachedPelindung ?? [];

    const seen = new Set<string>();
    const cameras: CctvCamera[] = [];

    for (const row of rows) {
      const url = row.stream_cctv?.trim();
      if (!url || !url.includes('.m3u8') || seen.has(url)) continue;

      const lat = Number(row.lat);
      const lng = Number(row.lng);
      if (!isValidIndonesiaCoords(lat, lng)) continue;

      const op = operatorForUrl(url);
      if (!op) continue;
      seen.add(url);

      const idSuffix = (row.id || String(cameras.length + 1)).slice(0, 8);
      cameras.push({
        id: `bdg-pld-${idSuffix}`,
        lat,
        lng,
        name: (row.cctv_name || 'Bandung CCTV').trim(),
        city: 'Bandung',
        country: 'Indonesia',
        island: islandOf(lat, lng),
        stream_url: url,
        stream_type: op.transport,
        source: op.name,
        operator: op.id,
        corridor: 'pelindung-bandung',
        corridor_label: 'Bandung City CCTV (Pelindung)',
      });
    }

    cachedPelindung = cameras;
    pelindungCacheTs = Date.now();
    return cameras;
  } catch {
    return cachedPelindung ?? [];
  }
}

/** Fetch all Bandung municipal CCTV cameras (ATCS Dishub + Diskominfo Pelindung). */
export async function fetchBandungCameras(): Promise<CctvCamera[]> {
  const [atcs, pelindung] = await Promise.all([fetchAtcsBandungCameras(), fetchPelindungBandungCameras()]);
  return [...atcs, ...pelindung];
}
