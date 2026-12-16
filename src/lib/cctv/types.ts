/** How a camera's live feed is delivered to the browser. */
export type CctvStreamType = 'hls' | 'iframe' | 'mp4';

/** Coarse geographic groupings used for filtering. */
export const ISLANDS = ['Java', 'Sumatra', 'Bali', 'Kalimantan'] as const;
export type Island = (typeof ISLANDS)[number];

/**
 * Public camera model. Matches the contract in
 * `docs/INDONESIA-CCTV-API-REFERENCE.md` (§4.1), extended with corridor and
 * operator identifiers so the UI can group and color cameras.
 */
export interface CctvCamera {
  id: string;
  lat: number;
  lng: number;
  name: string;
  city: string;
  country: 'Indonesia';
  island: Island;
  stream_url: string;
  stream_type: CctvStreamType;
  /** Operator display name, e.g. "Jasa Marga". */
  source: string;
  /** Operator registry key (see `operators.ts`). */
  operator: string;
  /** Corridor group key, e.g. `jtc`. */
  corridor: string;
  corridor_label: string;
}

/** Aggregated corridor metadata derived from the catalog. */
export interface CorridorSummary {
  key: string;
  label: string;
  count: number;
  /** [west, south, east, north] */
  bounds: [number, number, number, number];
}

/** Aggregated operator metadata derived from the catalog. */
export interface OperatorSummary {
  id: string;
  name: string;
  color: string;
  count: number;
}

/** Filter criteria shared by the API route and the client UI. */
export interface CameraFilter {
  query?: string;
  operators?: readonly string[];
  corridors?: readonly string[];
  islands?: readonly Island[];
  /** [west, south, east, north] */
  bbox?: readonly [number, number, number, number];
}
