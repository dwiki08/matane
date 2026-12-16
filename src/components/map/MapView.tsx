'use client';

import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useEffect, useRef, useState } from 'react';
import { operatorById } from '@/lib/cctv/operators';
import type { CctvCamera } from '@/lib/cctv/types';
import { BASEMAP_STYLE_URL, INITIAL_VIEW, MAX_BOUNDS, applyIntelTheme } from './mapStyle';
import type { FocusRequest, LngLat, MapPadding } from './types';

// maplibre 6 is ESM-only and needs its worker URL set once per bundle.
maplibregl.setWorkerUrl(new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).toString());

const SOURCE_ID = 'cams';
const ACCENT = '#22d3ee';
const FALLBACK_COLOR = '#94a3b8';

interface MapViewProps {
  cameras: readonly CctvCamera[];
  selected: CctvCamera | null;
  focus: FocusRequest | null;
  padding: MapPadding;
  onSelect: (id: string) => void;
  onCursor: (pos: LngLat | null) => void;
  onZoom: (zoom: number) => void;
}

function toFeatureCollection(cameras: readonly CctvCamera[]): GeoJSON.FeatureCollection<GeoJSON.Point> {
  return {
    type: 'FeatureCollection',
    features: cameras.map((c) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [c.lng, c.lat] },
      properties: {
        id: c.id,
        name: c.name,
        corridor: c.corridor_label,
        source: c.source,
        color: operatorById(c.operator)?.color ?? FALLBACK_COLOR,
      },
    })),
  };
}

function addCameraLayers(map: maplibregl.Map) {
  map.addSource(SOURCE_ID, {
    type: 'geojson',
    data: { type: 'FeatureCollection', features: [] },
    cluster: true,
    clusterRadius: 42,
    clusterMaxZoom: 11,
  });

  const clusterSize: maplibregl.ExpressionSpecification = ['step', ['get', 'point_count'], 13, 10, 17, 40, 22, 100, 28];

  map.addLayer({
    id: 'cluster-halo',
    type: 'circle',
    source: SOURCE_ID,
    filter: ['has', 'point_count'],
    paint: {
      'circle-color': ACCENT,
      'circle-radius': ['*', clusterSize, 1.9],
      'circle-opacity': 0.08,
      'circle-blur': 0.6,
    },
  });
  map.addLayer({
    id: 'cluster-core',
    type: 'circle',
    source: SOURCE_ID,
    filter: ['has', 'point_count'],
    paint: {
      'circle-color': '#062a33',
      'circle-radius': clusterSize,
      'circle-stroke-color': ACCENT,
      'circle-stroke-width': 1.2,
      'circle-opacity': 0.9,
    },
  });
  map.addLayer({
    id: 'cluster-count',
    type: 'symbol',
    source: SOURCE_ID,
    filter: ['has', 'point_count'],
    layout: {
      'text-field': ['get', 'point_count_abbreviated'],
      'text-font': ['Montserrat SemiBold', 'Open Sans Bold', 'Noto Sans Regular'],
      'text-size': 11,
      'text-allow-overlap': true,
    },
    paint: { 'text-color': '#cffafe' },
  });
  map.addLayer({
    id: 'cam-glow',
    type: 'circle',
    source: SOURCE_ID,
    filter: ['!', ['has', 'point_count']],
    paint: {
      'circle-color': ['get', 'color'],
      'circle-radius': 10,
      'circle-opacity': 0.18,
      'circle-blur': 0.8,
    },
  });
  map.addLayer({
    id: 'cam-point',
    type: 'circle',
    source: SOURCE_ID,
    filter: ['!', ['has', 'point_count']],
    paint: {
      'circle-color': ['get', 'color'],
      'circle-radius': ['interpolate', ['linear'], ['zoom'], 6, 3, 12, 5, 16, 7],
      'circle-stroke-color': '#03060a',
      'circle-stroke-width': 1,
    },
  });
}

function hoverContent(props: Record<string, string>): HTMLElement {
  const root = document.createElement('div');
  root.className = 'font-mono text-[11px] leading-tight';
  const head = document.createElement('div');
  head.className = 'flex items-center gap-1.5 text-[9px] tracking-[0.16em] uppercase';
  head.style.color = props.color;
  head.textContent = `● ${props.source} · ${props.id}`;
  const name = document.createElement('div');
  name.className = 'mt-1 font-sans text-[12px] font-medium text-fg';
  name.textContent = props.name;
  const sub = document.createElement('div');
  sub.className = 'mt-0.5 text-dim';
  sub.textContent = props.corridor;
  root.append(head, name, sub);
  return root;
}

function createTargetElement(color: string): HTMLElement {
  const el = document.createElement('div');
  el.className = 'target-marker';
  el.style.setProperty('--marker-color', color);
  el.innerHTML = `
    <span class="ring"></span><span class="ring"></span><span class="ring"></span>
    <svg class="reticle" viewBox="0 0 34 34" fill="none" stroke="${color}" stroke-width="1.2">
      <path d="M17 1v6M17 27v6M1 17h6M27 17h6"/><circle cx="17" cy="17" r="11" stroke-dasharray="4 5"/>
    </svg>
    <span class="core"></span>`;
  return el;
}

export default function MapView({ cameras, selected, focus, padding, onSelect, onCursor, onZoom }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);
  const [ready, setReady] = useState(false);

  // Keep latest callbacks/padding in refs so map listeners register only once.
  const handlers = useRef({ onSelect, onCursor, onZoom, padding });
  useEffect(() => {
    handlers.current = { onSelect, onCursor, onZoom, padding };
  });

  // ── Init ──
  useEffect(() => {
    if (!containerRef.current) return;
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: BASEMAP_STYLE_URL,
      center: INITIAL_VIEW.center,
      zoom: INITIAL_VIEW.zoom,
      minZoom: 3.5,
      maxZoom: 17,
      maxBounds: MAX_BOUNDS,
      renderWorldCopies: false,
      attributionControl: { compact: true },
      dragRotate: false,
      pitchWithRotate: false,
    });
    map.touchZoomRotate.disableRotation();
    mapRef.current = map;

    const popup = new maplibregl.Popup({ closeButton: false, closeOnClick: false, offset: 12, className: 'hud-popup' });

    map.on('load', () => {
      applyIntelTheme(map);
      addCameraLayers(map);
      setReady(true);
    });

    map.on('mouseenter', 'cam-point', (e) => {
      map.getCanvas().style.cursor = 'pointer';
      const f = e.features?.[0];
      if (!f) return;
      const [lng, lat] = (f.geometry as GeoJSON.Point).coordinates;
      popup.setLngLat([lng, lat]).setDOMContent(hoverContent(f.properties as Record<string, string>)).addTo(map);
    });
    map.on('mouseleave', 'cam-point', () => {
      map.getCanvas().style.cursor = '';
      popup.remove();
    });
    map.on('click', 'cam-point', (e) => {
      const id = e.features?.[0]?.properties?.id;
      if (typeof id === 'string') handlers.current.onSelect(id);
    });

    map.on('mouseenter', 'cluster-core', () => (map.getCanvas().style.cursor = 'pointer'));
    map.on('mouseleave', 'cluster-core', () => (map.getCanvas().style.cursor = ''));
    map.on('click', 'cluster-core', async (e) => {
      const f = e.features?.[0];
      if (!f) return;
      const src = map.getSource(SOURCE_ID) as maplibregl.GeoJSONSource;
      const zoom = await src.getClusterExpansionZoom(f.properties.cluster_id as number);
      map.easeTo({
        center: (f.geometry as GeoJSON.Point).coordinates as [number, number],
        zoom: zoom + 0.3,
        duration: 700,
        padding: handlers.current.padding,
      });
    });

    map.on('mousemove', (e) => handlers.current.onCursor({ lng: e.lngLat.lng, lat: e.lngLat.lat }));
    map.on('mouseout', () => handlers.current.onCursor(null));
    map.on('zoom', () => handlers.current.onZoom(map.getZoom()));

    return () => {
      popup.remove();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // ── Breathing glow on camera points ──
  useEffect(() => {
    if (!ready) return;
    const map = mapRef.current!;
    let raf = 0;
    let last = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last < 50) return;
      last = t;
      const phase = (Math.sin(t / 520) + 1) / 2;
      map.setPaintProperty('cam-glow', 'circle-radius', 8 + phase * 7);
      map.setPaintProperty('cam-glow', 'circle-opacity', 0.28 - phase * 0.18);
      map.setPaintProperty('cluster-halo', 'circle-opacity', 0.05 + phase * 0.09);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [ready]);

  // ── Data ──
  useEffect(() => {
    if (!ready) return;
    (mapRef.current!.getSource(SOURCE_ID) as maplibregl.GeoJSONSource).setData(toFeatureCollection(cameras));
  }, [cameras, ready]);

  // ── Selected target marker ──
  useEffect(() => {
    markerRef.current?.remove();
    markerRef.current = null;
    if (!selected || !mapRef.current) return;
    const color = operatorById(selected.operator)?.color ?? ACCENT;
    markerRef.current = new maplibregl.Marker({ element: createTargetElement(color) })
      .setLngLat([selected.lng, selected.lat])
      .addTo(mapRef.current);
  }, [selected]);

  // ── Focus requests ──
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focus) return;
    const pad = handlers.current.padding;
    if (focus.kind === 'point') {
      map.flyTo({
        center: [focus.lng, focus.lat],
        zoom: Math.max(map.getZoom(), focus.zoom ?? 13),
        padding: pad,
        speed: 1.4,
        curve: 1.5,
        essential: true,
      });
    } else {
      const [w, s, e, n] = focus.bounds;
      map.fitBounds(
        [
          [w, s],
          [e, n],
        ],
        { padding: { top: pad.top + 40, bottom: pad.bottom + 40, left: pad.left + 40, right: pad.right + 40 }, maxZoom: 13, duration: 1400 },
      );
    }
  }, [focus]);

  return (
    <div className="absolute inset-0">
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
}
