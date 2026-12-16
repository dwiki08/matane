'use client';

import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ExternalLink, Minimize2, Pin, PinOff } from 'lucide-react';
import { StreamHud } from '@/components/stream/StreamHud';
import { StreamPlayer, type StreamStatus } from '@/components/stream/StreamPlayer';
import { operatorById } from '@/lib/cctv/operators';
import type { CctvCamera } from '@/lib/cctv/types';

interface CameraFullscreenProps {
  camera: CctvCamera;
  pinned: boolean;
  canPin: boolean;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
  onTogglePin: () => void;
  onStreamStatus: (camera: CctvCamera, status: StreamStatus, detail?: string) => void;
}

/** Expanded full-viewport box view for a single live camera feed. */
export function CameraFullscreen({
  camera,
  pinned,
  canPin,
  onClose,
  onStep,
  onTogglePin,
  onStreamStatus,
}: CameraFullscreenProps) {
  const op = operatorById(camera.operator);
  const color = op?.color ?? 'var(--color-accent)';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${camera.name} fullscreen view`}
      className="pointer-events-auto absolute inset-0 z-40 flex items-center justify-center bg-void/90 p-5 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="glass relative flex h-full max-h-[90vh] w-full max-w-[1440px] flex-col overflow-hidden rounded-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="brackets absolute inset-0 opacity-60" aria-hidden />

        {/* Header */}
        <div className="relative flex shrink-0 items-center justify-between gap-4 border-b border-line px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
            <div className="min-w-0">
              <div className="truncate text-[14px] font-medium text-fg">{camera.name}</div>
              <div className="truncate font-mono text-[10px] tracking-[0.12em] text-dim uppercase">
                {camera.id} · {camera.corridor_label} · {camera.city}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              onClick={() => onStep(-1)}
              title="Previous ([)"
              aria-label="Previous camera"
              className="rounded border border-line p-1.5 text-dim transition hover:border-accent/40 hover:text-accent"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={() => onStep(1)}
              title="Next (])"
              aria-label="Next camera"
              className="rounded border border-line p-1.5 text-dim transition hover:border-accent/40 hover:text-accent"
            >
              <ChevronRight size={14} />
            </button>
            <button
              onClick={onTogglePin}
              disabled={!pinned && !canPin}
              className={`flex items-center gap-1.5 rounded border px-2.5 py-1.5 font-mono text-[10px] tracking-[0.15em] uppercase transition disabled:cursor-not-allowed disabled:opacity-30 ${
                pinned
                  ? 'border-accent/60 bg-accent-soft text-accent'
                  : 'border-line text-fg/80 hover:border-accent/40 hover:text-accent'
              }`}
            >
              {pinned ? <PinOff size={12} /> : <Pin size={12} />} {pinned ? 'Unpin' : 'Pin'}
            </button>
            <a
              href={camera.stream_url}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-1.5 rounded border border-line px-2.5 py-1.5 font-mono text-[10px] tracking-[0.15em] text-fg/80 uppercase transition hover:border-accent/40 hover:text-accent"
            >
              <ExternalLink size={12} /> Source
            </a>
            <button
              onClick={onClose}
              title="Exit fullscreen (Esc)"
              className="flex items-center gap-1.5 rounded border border-line-strong px-2.5 py-1.5 font-mono text-[10px] tracking-[0.15em] text-accent uppercase transition hover:bg-accent-soft"
            >
              <Minimize2 size={12} /> Close
            </button>
          </div>
        </div>

        {/* Feed */}
        <div className="relative min-h-0 flex-1 bg-black">
          <StreamPlayer
            key={camera.id}
            camera={camera}
            fit="contain"
            onStatus={(s, d) => onStreamStatus(camera, s, d)}
            overlay={(s) => <StreamHud camera={camera} status={s} />}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
