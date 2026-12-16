import { NextResponse } from 'next/server';
import { getCatalogSnapshot } from '@/lib/cctv/catalog';
import { filterCameras } from '@/lib/cctv/filter';
import type { CameraFilter, Island } from '@/lib/cctv/types';

function list(params: URLSearchParams, key: string): string[] | undefined {
  const values = params.getAll(key).flatMap((v) => v.split(',')).map((v) => v.trim()).filter(Boolean);
  return values.length ? values : undefined;
}

function parseBbox(raw: string | null): CameraFilter['bbox'] {
  if (!raw) return undefined;
  const parts = raw.split(',').map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isFinite(n))) return undefined;
  return [parts[0], parts[1], parts[2], parts[3]];
}

/**
 * GET /api/cameras
 * Query: `q`, `operator`, `corridor`, `island` (comma-separated or repeated),
 * `bbox=west,south,east,north`.
 */
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const filter: CameraFilter = {
    query: params.get('q') ?? undefined,
    operators: list(params, 'operator'),
    corridors: list(params, 'corridor'),
    islands: list(params, 'island') as Island[] | undefined,
    bbox: parseBbox(params.get('bbox')),
  };
  const snapshot = await getCatalogSnapshot();
  const cameras = filterCameras(snapshot.cameras, filter);

  return NextResponse.json(
    {
      total: snapshot.cameras.length,
      count: cameras.length,
      operators: snapshot.operators,
      corridors: snapshot.corridors,
      cameras,
    },
    { headers: { 'Cache-Control': 'public, max-age=300' } },
  );
}
