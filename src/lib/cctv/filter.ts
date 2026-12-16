import type { CameraFilter, CctvCamera } from './types';

/** Pure camera filter shared by the `/api/cameras` route and the client UI. */
export function filterCameras(cameras: readonly CctvCamera[], filter: CameraFilter): CctvCamera[] {
  const q = filter.query?.trim().toLowerCase();
  const ops = filter.operators?.length ? new Set(filter.operators) : null;
  const cors = filter.corridors?.length ? new Set(filter.corridors) : null;
  const isl = filter.islands?.length ? new Set(filter.islands) : null;
  const bbox = filter.bbox;

  return cameras.filter((c) => {
    if (ops && !ops.has(c.operator)) return false;
    if (cors && !cors.has(c.corridor)) return false;
    if (isl && !isl.has(c.island)) return false;
    if (bbox) {
      const [w, s, e, n] = bbox;
      if (c.lng < w || c.lng > e || c.lat < s || c.lat > n) return false;
    }
    if (q) {
      const hay = `${c.id} ${c.name} ${c.city} ${c.corridor_label} ${c.source}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
