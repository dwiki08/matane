import { fetchBandungCameras } from './bandung';
import { fetchBanjarmasinCameras } from './banjarmasin';
import { BINAMARGA_TOL_CAMERAS } from './binamarga-tol';
import { CORRIDOR_GROUPS } from './catalog-data';
import { fetchGarutCameras } from './garut';
import { fetchGresikCameras } from './gresik';
import { fetchJakCctvCameras } from './jakcctv';
import { fetchJogjakotaCameras } from './jogjakota';
import { fetchJogjaprovCameras } from './jogjaprov';
import { fetchMalangCameras } from './malang';
import { fetchIndonesiaCityCameras, islandOf } from './open-webcams';
import { STREAM_OPERATORS, operatorForUrl } from './operators';
import { fetchSemarangCameras } from './semarang';
import { fetchSoloCameras } from './solo';
import type { CctvCamera, CorridorSummary, OperatorSummary } from './types';

/**
 * Normalized Indonesian camera catalog (static highway/bridge/Jakarta feeds
 * merged with live municipal/ATCS feeds) plus derived aggregates.
 */

function buildStaticCameras(): CctvCamera[] {
  const cameras: CctvCamera[] = [];
  for (const group of CORRIDOR_GROUPS) {
    for (const cam of group.cameras) {
      const op = operatorForUrl(cam.stream_url);
      if (!op) {
        throw new Error(`Camera ${cam.id} uses an unregistered stream host: ${cam.stream_url}`);
      }
      cameras.push({
        id: cam.id,
        lat: cam.lat,
        lng: cam.lng,
        name: cam.name,
        city: cam.city,
        country: 'Indonesia',
        island: islandOf(cam.lat, cam.lng),
        stream_url: cam.stream_url,
        stream_type: op.transport,
        source: op.name,
        operator: op.id,
        corridor: group.key,
        corridor_label: group.label,
      });
    }
  }
  return cameras;
}

export const STATIC_CAMERAS: readonly CctvCamera[] = buildStaticCameras();

function summarizeCorridors(cameras: readonly CctvCamera[]): CorridorSummary[] {
  const grouped = new Map<string, { label: string; members: CctvCamera[] }>();
  for (const cam of cameras) {
    let entry = grouped.get(cam.corridor);
    if (!entry) {
      entry = { label: cam.corridor_label, members: [] };
      grouped.set(cam.corridor, entry);
    }
    entry.members.push(cam);
  }
  return Array.from(grouped.entries())
    .map(([key, { label, members }]) => {
      const lngs = members.map((c) => c.lng);
      const lats = members.map((c) => c.lat);
      const bounds: [number, number, number, number] = [
        Math.min(...lngs),
        Math.min(...lats),
        Math.max(...lngs),
        Math.max(...lats),
      ];
      return { key, label, count: members.length, bounds };
    })
    .sort((a, b) => b.count - a.count);
}

function summarizeOperators(cameras: readonly CctvCamera[]): OperatorSummary[] {
  const counts = new Map<string, number>();
  for (const cam of cameras) counts.set(cam.operator, (counts.get(cam.operator) ?? 0) + 1);
  return STREAM_OPERATORS.map((op) => ({
    id: op.id,
    name: op.name,
    color: op.color,
    count: counts.get(op.id) ?? 0,
  }))
    .filter((op) => op.count > 0)
    .sort((a, b) => b.count - a.count);
}

export interface CatalogSnapshot {
  cameras: readonly CctvCamera[];
  operators: readonly OperatorSummary[];
  corridors: readonly CorridorSummary[];
}

/** Merge live municipal/ATCS feeds with the static highway/bridge catalog. */
export async function getCatalogSnapshot(): Promise<CatalogSnapshot> {
  const [
    jogjakotaCameras,
    jogjaprovCameras,
    bandungCameras,
    soloCameras,
    gresikCameras,
    garutCameras,
    jakCctvCameras,
    semarangCameras,
    malangCameras,
    banjarmasinCameras,
    cityCameras,
  ] = await Promise.all([
    fetchJogjakotaCameras(),
    fetchJogjaprovCameras(),
    fetchBandungCameras(),
    fetchSoloCameras(),
    fetchGresikCameras(),
    fetchGarutCameras(),
    fetchJakCctvCameras(),
    fetchSemarangCameras(),
    fetchMalangCameras(),
    fetchBanjarmasinCameras(),
    fetchIndonesiaCityCameras(),
  ]);
  const seenUrls = new Set<string>();
  const seenIds = new Set<string>();
  const cameras: CctvCamera[] = [];
  for (const cam of [
    ...jogjakotaCameras,
    ...jogjaprovCameras,
    ...bandungCameras,
    ...soloCameras,
    ...gresikCameras,
    ...garutCameras,
    ...jakCctvCameras,
    ...semarangCameras,
    ...malangCameras,
    ...banjarmasinCameras,
    ...cityCameras,
    ...BINAMARGA_TOL_CAMERAS,
    ...STATIC_CAMERAS,
  ]) {
    if (seenUrls.has(cam.stream_url) || seenIds.has(cam.id)) continue;
    seenUrls.add(cam.stream_url);
    seenIds.add(cam.id);
    cameras.push(cam);
  }
  return {
    cameras,
    operators: summarizeOperators(cameras),
    corridors: summarizeCorridors(cameras),
  };
}
