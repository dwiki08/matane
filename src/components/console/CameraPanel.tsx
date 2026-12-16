'use client';

import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, Pin, PinOff, X } from 'lucide-react';
import { useMemo } from 'react';
import { Panel } from '@/components/ui/Panel';
import { StreamHud } from '@/components/stream/StreamHud';
import { StreamPlayer, type StreamStatus } from '@/components/stream/StreamPlayer';
import { formatLat, formatLng } from '@/lib/format';
import { nearest } from '@/lib/geo';
import { operatorById } from '@/lib/cctv/operators';
import type { CctvCamera } from '@/lib/cctv/types';

interface CameraPanelProps {
  camera: CctvCamera;
  allCameras: readonly CctvCamera[];
  pinned: boolean;
  canPin: boolean;
  fullscreen: boolean;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
  onTogglePin: () => void;
  onOpenFullscreen: () => void;
  onSelect: (id: string) => void;
  onStreamStatus: (camera: CctvCamera, status: StreamStatus, detail?: string) => void;
}

const NEARBY_LIMIT = 5;

export function CameraPanel({
  camera,
  allCameras,
  pinned,
  canPin,
  fullscreen,
  onClose,
  onStep,
  onTogglePin,
  onOpenFullscreen,
  onSelect,
  onStreamStatus,
}: CameraPanelProps) {
  const op = operatorById(camera.operator);
  const color = op?.color ?? 'var(--color-accent)';
  const nearby = useMemo(() => nearest(camera, allCameras, NEARBY_LIMIT), [camera, allCameras]);

  const fields: [string, string][] = [
    ['Latitude', formatLat(camera.lat, 5)],
    ['Longitude', formatLng(camera.lng, 5)],
    ['City', camera.city],
    ['Island', camera.island],
    ['Transport', camera.stream_type.toUpperCase()],
    ['Operator', camera.source],
  ];

  return (
    <Panel
      initial={{ x: 60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 60, opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-auto max-h-full"
      title={
        <>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
          Target Lock · <span className="text-fg/70">{camera.id}</span>
        </>
      }
      actions={
        <div className="flex items-center gap-1">
          <IconButton label="Previous ([)" onClick={() => onStep(-1)}>
            <ChevronLeft size={14} />
          </IconButton>
          <IconButton label="Next (])" onClick={() => onStep(1)}>
            <ChevronRight size={14} />
          </IconButton>
          <IconButton label="Close (Esc)" onClick={onClose}>
            <X size={14} />
          </IconButton>
        </div>
      }
    >
      <div className="scroll-thin min-h-0 overflow-y-auto">
        {/* Title */}
        <motion.div key={camera.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="px-3 pb-3 pt-3">
          <h2 className="text-[15px] leading-snug font-medium text-fg">{camera.name}</h2>
          <p className="mt-0.5 font-mono text-[10.5px] text-dim">{camera.corridor_label}</p>
        </motion.div>

        {/* Feed */}
        <div className="relative mx-3 aspect-video overflow-hidden rounded border border-line">
          {fullscreen ? (
            <div className="grid-bg flex h-full w-full flex-col items-center justify-center gap-1.5 bg-black/80">
              <Maximize2 size={16} className="text-accent" />
              <div className="label text-accent">Expanded view active</div>
            </div>
          ) : (
            <StreamPlayer
              key={camera.id}
              camera={camera}
              onStatus={(s, d) => onStreamStatus(camera, s, d)}
              overlay={(s) => <StreamHud camera={camera} status={s} />}
            />
          )}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-3 gap-1.5 px-3 pt-3">
          <ActionButton onClick={onTogglePin} disabled={!pinned && !canPin} active={pinned}>
            {pinned ? <PinOff size={12} /> : <Pin size={12} />} {pinned ? 'Unpin' : 'Pin'}
          </ActionButton>
          <ActionButton onClick={onOpenFullscreen} active={fullscreen}>
            <Maximize2 size={12} /> Fullscreen
          </ActionButton>
          <ActionButton href={camera.stream_url}>
            <ExternalLink size={12} /> Source
          </ActionButton>
        </div>

        {/* Metadata */}
        <dl className="grid grid-cols-2 gap-px p-3">
          {fields.map(([k, v], i) => (
            <motion.div
              key={k}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.04 }}
              className="bg-white/[0.02] px-2.5 py-2"
            >
              <dt className="label text-[8.5px]">{k}</dt>
              <dd className="mt-0.5 truncate font-mono text-[11.5px] text-fg/90">{v}</dd>
            </motion.div>
          ))}
        </dl>

        {/* Nearby */}
        <div className="px-3 pb-3">
          <div className="label mb-1.5">Nearest feeds</div>
          <ul className="divide-y divide-line rounded border border-line">
            {nearby.map(({ item, km }) => (
              <li key={item.id}>
                <button
                  onClick={() => onSelect(item.id)}
                  className="flex w-full items-center gap-2 px-2.5 py-1.5 text-left transition hover:bg-accent-soft"
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: operatorById(item.operator)?.color }} />
                  <span className="min-w-0 flex-1 truncate text-[11.5px] text-fg/85">{item.name}</span>
                  <span className="font-mono text-[10px] text-dim tabular-nums">{km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Panel>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} title={label} aria-label={label} className="rounded p-1 text-dim transition hover:bg-white/5 hover:text-accent">
      {children}
    </button>
  );
}

const actionClass =
  'flex items-center justify-center gap-1.5 rounded border px-2 py-1.5 font-mono text-[10px] tracking-[0.15em] uppercase transition disabled:cursor-not-allowed disabled:opacity-30';

function ActionButton({
  children,
  onClick,
  href,
  disabled,
  active,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
  active?: boolean;
}) {
  const tone = active ? 'border-accent/60 bg-accent-soft text-accent' : 'border-line text-fg/80 hover:border-accent/40 hover:text-accent';
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={`${actionClass} ${tone}`}>
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} disabled={disabled} className={`${actionClass} ${tone}`}>
      {children}
    </button>
  );
}
