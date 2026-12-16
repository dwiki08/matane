'use client';

import { motion } from 'motion/react';
import { Maximize2, X } from 'lucide-react';
import { StreamHud } from '@/components/stream/StreamHud';
import { StreamPlayer } from '@/components/stream/StreamPlayer';
import { operatorById } from '@/lib/cctv/operators';
import type { CctvCamera } from '@/lib/cctv/types';

export const WALL_CAPACITY = 4;

interface VideoWallProps {
  cameras: readonly CctvCamera[];
  onClose: () => void;
  onUnpin: (id: string) => void;
  onFocus: (id: string) => void;
}

/** Full-screen 2×2 grid of pinned live feeds. */
export function VideoWall({ cameras, onClose, onUnpin, onFocus }: VideoWallProps) {
  const slots = Array.from({ length: WALL_CAPACITY }, (_, i) => cameras[i] ?? null);

  return (
    <motion.div
      className="pointer-events-auto absolute inset-0 z-40 flex flex-col bg-void/90 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="label text-accent">
          Video Wall · {cameras.length}/{WALL_CAPACITY} channels
        </div>
        <button onClick={onClose} className="flex items-center gap-1 rounded border border-line-strong px-2.5 py-1 font-mono text-[10px] tracking-widest text-accent uppercase hover:bg-accent-soft">
          <X size={12} /> Close
        </button>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-3">
        {slots.map((cam, i) => (
          <motion.div
            key={cam?.id ?? `empty-${i}`}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="glass relative overflow-hidden rounded-md"
          >
            {cam ? (
              <>
                <StreamPlayer camera={cam} overlay={(s) => <StreamHud camera={cam} status={s} compact />} />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/90 to-transparent px-3 pb-2 pt-6">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: operatorById(cam.operator)?.color }} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[12px] text-fg">{cam.name}</div>
                    <div className="truncate font-mono text-[10px] text-dim">
                      CH-{i + 1} · {cam.corridor_label}
                    </div>
                  </div>
                  <button onClick={() => onFocus(cam.id)} title="Locate on map" className="rounded p-1 text-dim hover:text-accent">
                    <Maximize2 size={13} />
                  </button>
                  <button onClick={() => onUnpin(cam.id)} title="Unpin" className="rounded p-1 text-dim hover:text-alert">
                    <X size={13} />
                  </button>
                </div>
              </>
            ) : (
              <div className="grid-bg flex h-full flex-col items-center justify-center gap-1">
                <div className="label">CH-{i + 1} · No signal</div>
                <div className="font-mono text-[10px] text-dim/70">Pin a camera to assign this channel</div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
