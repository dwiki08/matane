'use client';

import dynamic from 'next/dynamic';
import { AnimatePresence } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createMapTelemetryChannel, type FocusRequest, type MapPadding } from '@/components/map/types';
import type { StreamStatus } from '@/components/stream/StreamPlayer';
import { useEventLog } from '@/hooks/useEventLog';
import { filterCameras } from '@/lib/cctv/filter';
import { ISLANDS, type CctvCamera, type CorridorSummary, type OperatorSummary } from '@/lib/cctv/types';
import { BootSequence } from './BootSequence';
import { CameraFullscreen } from './CameraFullscreen';
import { CameraPanel } from './CameraPanel';
import { FilterPanel } from './FilterPanel';
import { StatusBar } from './StatusBar';
import { TopBar } from './TopBar';
import { useConsoleFilter } from './useConsoleFilter';
import { VideoWall, WALL_CAPACITY } from './VideoWall';

const MapView = dynamic(() => import('@/components/map/MapView'), { ssr: false });

const FILTER_LOG_DEBOUNCE_MS = 600;

/** Floating panel geometry (px). Map padding is derived from it so focus stays centered in the free area. */
const LAYOUT = { gap: 12, leftWidth: 324, rightWidth: 416, topBar: 56, statusBar: 44 };
const PANEL_INSETS = {
  top: LAYOUT.gap * 2 + LAYOUT.topBar,
  bottom: LAYOUT.gap * 2 + LAYOUT.statusBar,
  left: LAYOUT.gap * 2 + LAYOUT.leftWidth,
  rightOpen: LAYOUT.gap * 2 + LAYOUT.rightWidth,
  rightClosed: LAYOUT.gap * 2,
};

interface ConsoleProps {
  cameras: readonly CctvCamera[];
  operators: readonly OperatorSummary[];
  corridors: readonly CorridorSummary[];
}

/** Root client container: owns console state and wires map, panels and overlays together. */
export function Console({ cameras, operators, corridors }: ConsoleProps) {
  const [booted, setBooted] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string[]>([]);
  const [wallOpen, setWallOpen] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [focus, setFocus] = useState<FocusRequest | null>(null);
  const [telemetry] = useState(() => createMapTelemetryChannel(4.3));
  const searchRef = useRef<HTMLInputElement>(null);
  const nonce = useRef(0);

  const { entries, log } = useEventLog();
  const { filter, setQuery, toggleOperator, toggleCorridor, toggleIsland, reset } = useConsoleFilter();

  const byId = useMemo(() => new Map(cameras.map((c) => [c.id, c])), [cameras]);
  const filtered = useMemo(() => filterCameras(cameras, filter), [cameras, filter]);
  const selected = selectedId ? (byId.get(selectedId) ?? null) : null;
  const pinnedCameras = useMemo(() => pinned.map((id) => byId.get(id)).filter((c): c is CctvCamera => !!c), [pinned, byId]);

  const padding: MapPadding = {
    top: PANEL_INSETS.top,
    bottom: PANEL_INSETS.bottom,
    left: PANEL_INSETS.left,
    right: selected ? PANEL_INSETS.rightOpen : PANEL_INSETS.rightClosed,
  };

  const bootLines = useMemo(
    () => [
      'Establishing secure uplink',
      `Loading camera catalog · ${cameras.length} feeds`,
      `Resolving operators · ${operators.length} networks`,
      `Indexing corridors · ${corridors.length} sectors`,
      'Interpolating KM markers to WGS84',
      'Starting HLS relay',
      'Geo-lock: Republic of Indonesia',
    ],
    [cameras.length, operators.length, corridors.length],
  );

  // ── Actions ──
  const select = useCallback(
    (id: string) => {
      const cam = byId.get(id);
      if (!cam) return;
      setSelectedId(id);
      setFocus({ kind: 'point', lng: cam.lng, lat: cam.lat, zoom: 13, nonce: ++nonce.current });
      log('info', 'LOCK', `${cam.id} · ${cam.name}`);
    },
    [byId, log],
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      if (filtered.length === 0) return;
      const idx = filtered.findIndex((c) => c.id === selectedId);
      const next = idx === -1 ? 0 : (idx + dir + filtered.length) % filtered.length;
      select(filtered[next].id);
    },
    [filtered, selectedId, select],
  );

  const togglePin = useCallback(
    (id: string) => {
      setPinned((prev) => {
        if (prev.includes(id)) {
          log('warn', 'WALL', `${id} unpinned`);
          return prev.filter((p) => p !== id);
        }
        if (prev.length >= WALL_CAPACITY) return prev;
        log('ok', 'WALL', `${id} assigned to CH-${prev.length + 1}`);
        return [...prev, id];
      });
    },
    [log],
  );

  const focusCorridor = useCallback(
    (c: CorridorSummary) => {
      setFocus({ kind: 'bounds', bounds: c.bounds, nonce: ++nonce.current });
      log('info', 'SECTOR', `${c.label} · ${c.count} feeds`);
    },
    [log],
  );

  const onStreamStatus = useCallback(
    (cam: CctvCamera, status: StreamStatus, detail?: string) => {
      if (status === 'live') log('ok', 'FEED', `${cam.id} signal acquired`);
      if (status === 'error') log('alert', 'LOST', `${cam.id} ${detail ?? 'unreachable'}`);
    },
    [log],
  );

  // ── Side effects ──
  const onBootDone = useCallback(() => {
    setBooted(true);
    log('ok', 'SYS', `Catalog online · ${cameras.length} feeds across ${corridors.length} corridors`);
  }, [cameras.length, corridors.length, log]);

  // Log filter outcome once the user stops changing it.
  const firstFilter = useRef(true);
  useEffect(() => {
    if (firstFilter.current) {
      firstFilter.current = false;
      return;
    }
    const id = setTimeout(() => log('info', 'FILTER', `${filtered.length} feeds match`), FILTER_LOG_DEBOUNCE_MS);
    return () => clearTimeout(id);
  }, [filtered.length, filter, log]);

  // Keyboard shortcuts.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
      if (e.key === 'Escape') {
        if (typing) (e.target as HTMLElement).blur();
        else if (fullscreenOpen) setFullscreenOpen(false);
        else if (wallOpen) setWallOpen(false);
        else setSelectedId(null);
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === '/') {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === ']') step(1);
      else if (e.key === '[') step(-1);
      else if (e.key.toLowerCase() === 'w') setWallOpen((v) => !v);
      else if (e.key.toLowerCase() === 'f' && selectedId && !wallOpen) setFullscreenOpen((v) => !v);
      else if (e.key.toLowerCase() === 'p' && selectedId) togglePin(selectedId);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step, togglePin, selectedId, wallOpen, fullscreenOpen]);

  const metrics = [
    { label: 'Total feeds', value: cameras.length },
    { label: 'In scope', value: filtered.length },
    { label: 'Operators', value: operators.length },
    { label: 'Corridors', value: corridors.length },
  ];

  return (
    <main className="grid-bg relative h-full w-full overflow-hidden bg-void">
      <MapView
        cameras={filtered}
        selected={selected}
        focus={focus}
        padding={padding}
        onSelect={select}
        onCursor={telemetry.setCursor}
        onZoom={telemetry.setZoom}
      />

      {/* Atmosphere */}
      <div className="vignette absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-scan absolute inset-x-0 top-0 h-full" style={{ animationDuration: '9s' }}>
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-accent/[0.05]" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-accent/20" />
        </div>
      </div>

      {booted && (
        <div className="pointer-events-none absolute inset-0 flex flex-col gap-3 p-3">
          <TopBar metrics={metrics} pinnedCount={pinned.length} onOpenWall={() => setWallOpen(true)} />

          <div className="relative flex min-h-0 flex-1 justify-between gap-3">
            <div className="shrink-0" style={{ width: LAYOUT.leftWidth }}>
              <FilterPanel
                searchRef={searchRef}
                filter={filter}
                results={filtered}
                operators={operators}
                corridors={corridors}
                islands={ISLANDS}
                selectedId={selectedId}
                onQuery={setQuery}
                onToggleOperator={toggleOperator}
                onToggleIsland={toggleIsland}
                onToggleCorridor={toggleCorridor}
                onFocusCorridor={focusCorridor}
                onReset={reset}
                onSelect={select}
              />
            </div>

            <div className="flex shrink-0 flex-col items-end" style={{ width: LAYOUT.rightWidth }}>
              <AnimatePresence mode="popLayout">
                {selected && (
                  <CameraPanel
                    key="camera-panel"
                    camera={selected}
                    allCameras={cameras}
                    pinned={pinned.includes(selected.id)}
                    canPin={pinned.length < WALL_CAPACITY}
                    fullscreen={fullscreenOpen}
                    onClose={() => {
                      setFullscreenOpen(false);
                      setSelectedId(null);
                    }}
                    onStep={step}
                    onTogglePin={() => togglePin(selected.id)}
                    onOpenFullscreen={() => setFullscreenOpen(true)}
                    onSelect={select}
                    onStreamStatus={onStreamStatus}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>

          <StatusBar entries={entries} telemetry={telemetry} />
        </div>
      )}

      <AnimatePresence>
        {fullscreenOpen && selected && !wallOpen && (
          <CameraFullscreen
            camera={selected}
            pinned={pinned.includes(selected.id)}
            canPin={pinned.length < WALL_CAPACITY}
            onClose={() => setFullscreenOpen(false)}
            onStep={step}
            onTogglePin={() => togglePin(selected.id)}
            onStreamStatus={onStreamStatus}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {wallOpen && (
          <VideoWall
            cameras={pinnedCameras}
            onClose={() => setWallOpen(false)}
            onUnpin={togglePin}
            onFocus={(id) => {
              setWallOpen(false);
              select(id);
            }}
          />
        )}
      </AnimatePresence>

      {!booted && <BootSequence lines={bootLines} onDone={onBootDone} />}
    </main>
  );
}
