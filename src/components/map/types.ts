/** Imperative camera instruction for the map, keyed by `nonce` so repeats re-trigger. */
export type FocusRequest =
  | { kind: 'point'; lng: number; lat: number; zoom?: number; nonce: number }
  | { kind: 'bounds'; bounds: readonly [number, number, number, number]; nonce: number };

export interface MapPadding {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface LngLat {
  lng: number;
  lat: number;
}
