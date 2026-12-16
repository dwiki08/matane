'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useSyncExternalStore } from 'react';
import type { MapTelemetryChannel } from '@/components/map/types';
import type { LogEntry, LogLevel } from '@/hooks/useEventLog';
import { formatLat, formatLng, formatTimeWib } from '@/lib/format';

const LEVEL_COLOR: Record<LogLevel, string> = {
  info: 'var(--color-accent)',
  ok: 'var(--color-ok)',
  warn: 'var(--color-warn)',
  alert: 'var(--color-alert)',
};

const VISIBLE_ENTRIES = 6;

interface StatusBarProps {
  entries: readonly LogEntry[];
  telemetry: MapTelemetryChannel;
}

/** Bottom strip: live activity log plus cursor/zoom telemetry. */
export function StatusBar({ entries, telemetry }: StatusBarProps) {
  const { cursor, zoom } = useSyncExternalStore(telemetry.subscribe, telemetry.getSnapshot, telemetry.getSnapshot);
  return (
    <motion.footer
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
      className="glass pointer-events-auto relative flex h-11 items-center gap-4 overflow-hidden rounded-md px-3"
    >
      <div className="label flex shrink-0 items-center gap-1.5 text-accent/80">
        <span className="animate-blink h-1.5 w-1.5 rounded-full bg-accent" /> Activity
      </div>
      <div className="h-5 w-px bg-line" />

      <ul className="flex min-w-0 flex-1 items-center gap-5 overflow-hidden [mask-image:linear-gradient(90deg,black_80%,transparent)]">
        <AnimatePresence initial={false}>
          {entries.slice(0, VISIBLE_ENTRIES).map((e) => (
            <motion.li
              key={e.id}
              layout
              initial={{ opacity: 0, x: -24, filter: 'blur(4px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="flex shrink-0 items-center gap-2 font-mono text-[10.5px] whitespace-nowrap"
            >
              <span className="text-dim tabular-nums">{formatTimeWib(e.at)}</span>
              <span className="rounded-sm px-1 text-[9px] tracking-[0.15em]" style={{ color: LEVEL_COLOR[e.level], background: 'rgb(255 255 255 / 0.04)' }}>
                {e.tag}
              </span>
              <span className="text-fg/80">{e.message}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <div className="h-5 w-px bg-line" />
      <div className="flex shrink-0 items-center gap-4 font-mono text-[10.5px] text-dim tabular-nums">
        <span>
          <span className="label mr-1.5 text-[8.5px]">Cursor</span>
          <span className="text-fg/80">{cursor ? `${formatLat(cursor.lat, 3)} ${formatLng(cursor.lng, 3)}` : '—'}</span>
        </span>
        <span>
          <span className="label mr-1.5 text-[8.5px]">Zoom</span>
          <span className="text-fg/80">{zoom.toFixed(1)}</span>
        </span>
      </div>
    </motion.footer>
  );
}
