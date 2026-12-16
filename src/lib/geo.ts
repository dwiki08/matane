const EARTH_RADIUS_KM = 6371;

const toRad = (deg: number) => (deg * Math.PI) / 180;

/** Great-circle distance in kilometres. */
export function haversineKm(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

/** The `limit` nearest items to an origin point (excluding the origin itself by id). */
export function nearest<T extends { id: string; lat: number; lng: number }>(
  origin: T,
  items: readonly T[],
  limit: number,
): { item: T; km: number }[] {
  return items
    .filter((it) => it.id !== origin.id)
    .map((item) => ({ item, km: haversineKm(origin.lat, origin.lng, item.lat, item.lng) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, limit);
}
