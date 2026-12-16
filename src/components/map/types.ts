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

export interface MapTelemetry {
  cursor: LngLat | null;
  zoom: number;
}

/** Lightweight pub/sub channel so high-frequency map telemetry updates only StatusBar. */
export interface MapTelemetryChannel {
  getSnapshot: () => MapTelemetry;
  subscribe: (listener: () => void) => () => void;
  setCursor: (cursor: LngLat | null) => void;
  setZoom: (zoom: number) => void;
}

export function createMapTelemetryChannel(initialZoom: number): MapTelemetryChannel {
  let state: MapTelemetry = { cursor: null, zoom: initialZoom };
  const listeners = new Set<() => void>();
  const emit = () => {
    for (const l of listeners) l();
  };
  return {
    getSnapshot: () => state,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    setCursor: (cursor) => {
      state = { ...state, cursor };
      emit();
    },
    setZoom: (zoom) => {
      if (Math.abs(state.zoom - zoom) < 0.05) return;
      state = { ...state, zoom };
      emit();
    },
  };
}
