import type * as maplibregl from 'maplibre-gl';

/** Free, key-less dark vector basemap (CARTO Dark Matter). */
export const BASEMAP_STYLE_URL = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

/** Initial camera framing the Indonesian archipelago. */
export const INITIAL_VIEW = { center: [110.5, -3.2] as [number, number], zoom: 4.3 };

/** Pan limits — generous buffer around Indonesia so floating side panels never trap edges of the archipelago. */
export const MAX_BOUNDS: [[number, number], [number, number]] = [
  [60, -28],
  [170, 24],
];

type PaintProp = Parameters<maplibregl.Map['setPaintProperty']>[1];

const TINTS: { match: RegExp; prop: PaintProp; value: string | number }[] = [
  { match: /^background$/, prop: 'background-color', value: '#182332' },
  { match: /^water$/, prop: 'fill-color', value: '#0c1826' },
  { match: /^water_shadow$/, prop: 'fill-color', value: '#09131e' },
  { match: /^landuse_residential$/, prop: 'fill-color', value: '#223144' },
  { match: /^landcover|^park/, prop: 'fill-color', value: '#1b2b3a' },
  { match: /^landcover|^landuse|^park/, prop: 'fill-opacity', value: 0.5 },
  { match: /^waterway$/, prop: 'line-color', value: '#17324a' },
  { match: /^boundary_(country|state)/, prop: 'line-color', value: '#3b7488' },
  { match: /^boundary_county/, prop: 'line-color', value: '#2a4a5e' },
  { match: /^(road|bridge|tunnel)_(mot|trunk)_fill/, prop: 'line-color', value: '#3b8aa3' },
  { match: /^(road|bridge|tunnel)_(mot|trunk)_case/, prop: 'line-color', value: '#1d4456' },
  { match: /^(road|bridge|tunnel)_(pri|sec)_fill/, prop: 'line-color', value: '#314c66' },
  { match: /^(road|bridge|tunnel)_(minor|service)_fill/, prop: 'line-color', value: '#263a4f' },
];

/** Re-tint the basemap toward the console palette. Unknown layers are ignored. */
export function applyIntelTheme(map: maplibregl.Map): void {
  for (const layer of map.getStyle().layers ?? []) {
    for (const tint of TINTS) {
      if (!tint.match.test(layer.id)) continue;
      try {
        map.setPaintProperty(layer.id, tint.prop, tint.value);
      } catch {
        // Property not applicable to this layer type — skip.
      }
    }
  }
}
