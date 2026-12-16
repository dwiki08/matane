import { APP_BRAND } from '@/lib/brand';
import { islandOf } from './open-webcams';
import { operatorForUrl } from './operators';
import type { CctvCamera } from './types';

const ENDPOINT = 'https://jakcctv.jakarta.go.id/publik/data';
const FETCH_TIMEOUT_MS = 12_000;
const CACHE_TTL_MS = 15 * 60 * 1000;

/** Approximate anchor coordinates for Jakarta municipalities and major corridors. */
const LANDMARK_COORDS: readonly [RegExp, [number, number], string][] = [
  [/GERBANG\s+PEMUDA|SENAYAN|GBK|ASIA\s+AFRIKA/i, [-6.2185, 106.8015], 'Jakarta Pusat'],
  [/GATOT\s+SUBROTO|SEMANGGI|POLDA/i, [-6.2245, 106.8155], 'Jakarta Selatan'],
  [/SUDIRMAN|BUNDARAN\s+HI|THAMRIN/i, [-6.195, 106.823], 'Jakarta Pusat'],
  [/MONAS|MERDEKA|ISTANA|GAMBIR/i, [-6.1754, 106.8272], 'Jakarta Pusat'],
  [/KUNINGAN|RASUNA\s+SAID|CASABLANCA/i, [-6.224, 106.833], 'Jakarta Selatan'],
  [/BLOK\s+M|KEMANG|ANTASARI|TB\s+SIMATUPANG/i, [-6.256, 106.808], 'Jakarta Selatan'],
  [/ANCOL|PRIOK|PLUIT|PIK|KELAPA\s+GADING/i, [-6.135, 106.85], 'Jakarta Utara'],
  [/GROGOL|TOMANG|SLIPI|PURI|CENGKARENG/i, [-6.173, 106.785], 'Jakarta Barat'],
  [/CAWANG|MATRAMAN|JATINEGARA|PULO\s+GADUNG|TMII/i, [-6.23, 106.885], 'Jakarta Timur'],
  [/\bJKP\b/i, [-6.1865, 106.834], 'Jakarta Pusat'],
  [/\bJKS\b/i, [-6.2615, 106.8106], 'Jakarta Selatan'],
  [/\bJKB\b/i, [-6.1683, 106.7588], 'Jakarta Barat'],
  [/\bJKT\b/i, [-6.225, 106.9004], 'Jakarta Timur'],
  [/\bJKU\b/i, [-6.1384, 106.8639], 'Jakarta Utara'],
];

function anchorFor(title: string, index: number): { lat: number; lng: number; city: string } {
  let base: [number, number] = [-6.2, 106.82];
  let city = 'Jakarta';
  for (const [re, coords, label] of LANDMARK_COORDS) {
    if (re.test(title)) {
      base = coords;
      city = label;
      break;
    }
  }
  const angle = index * 2.399963229728653;
  const radius = 0.0008 + 0.004 * Math.sqrt((index % 12) + 1) * 0.35;
  return {
    lat: +(base[0] + radius * Math.sin(angle)).toFixed(5),
    lng: +(base[1] + radius * Math.cos(angle)).toFixed(5),
    city,
  };
}

interface JakCctvPage {
  cards?: string;
  count?: string;
}

function parseCards(html: string): { title: string; badge: string; url: string }[] {
  const out: { title: string; badge: string; url: string }[] = [];
  const re = /<iframe[^>]+src="([^"]+)"[\s\S]*?<div class="title">([\s\S]*?)<\/div>[\s\S]*?<span class="badge">([\s\S]*?)<\/span>/gi;
  for (const m of html.matchAll(re)) {
    const url = m[1].trim();
    const title = m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    const badge = m[3].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (url && title) out.push({ title, badge, url });
  }
  return out;
}

let cached: CctvCamera[] | null = null;
let cacheTs = 0;

/**
 * Fetch public DKI Jakarta CCTV embeds from JakCCTV
 * (`jakcctv.jakarta.go.id/publik`, cached 15 minutes in memory).
 */
export async function fetchJakCctvCameras(): Promise<CctvCamera[]> {
  if (cached && Date.now() - cacheTs < CACHE_TTL_MS) return cached;

  try {
    const headers = { 'User-Agent': APP_BRAND.userAgent, Referer: 'https://jakcctv.jakarta.go.id/publik' };
    const firstRes = await fetch(`${ENDPOINT}?q=&page=1`, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: 'no-store',
      headers,
    });
    if (!firstRes.ok) return cached ?? [];

    const firstPage = (await firstRes.json()) as JakCctvPage;
    const totalPagesMatch = firstPage.count?.match(/Hal\.\s*\d+\/(\d+)/i);
    const totalPages = Math.min(15, Math.max(1, Number(totalPagesMatch?.[1] ?? 1)));

    const restPages = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map(async (p): Promise<JakCctvPage | null> => {
        try {
          const r = await fetch(`${ENDPOINT}?q=&page=${p}`, {
            signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
            cache: 'no-store',
            headers,
          });
          return r.ok ? ((await r.json()) as JakCctvPage) : null;
        } catch {
          return null;
        }
      }),
    );

    const allCards = [firstPage, ...restPages].flatMap((p) => (p?.cards ? parseCards(p.cards) : []));
    const seen = new Set<string>();
    const cameras: CctvCamera[] = [];

    for (const card of allCards) {
      if (seen.has(card.url)) continue;
      const op = operatorForUrl(card.url);
      if (!op) continue;
      seen.add(card.url);

      const { lat, lng, city } = anchorFor(card.title, cameras.length);
      const name = card.badge ? `${card.title} (${card.badge})` : card.title;

      cameras.push({
        id: `jak-${cameras.length + 1}`,
        lat,
        lng,
        name,
        city,
        country: 'Indonesia',
        island: islandOf(lat, lng),
        stream_url: card.url,
        stream_type: op.transport,
        source: op.name,
        operator: op.id,
        corridor: 'jakcctv',
        corridor_label: 'Jakarta Public CCTV (JakCCTV)',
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
