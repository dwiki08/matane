'use client';

import { useClock } from '@/hooks/useClock';
import { formatLat, formatLng, formatTimeWib } from '@/lib/format';
import type { CctvCamera } from '@/lib/cctv/types';
import type { StreamStatus } from './StreamPlayer';

const STATUS_STYLE: Record<StreamStatus, { text: string; color: string }> = {
  connecting: { text: 'SYNC', color: 'var(--color-warn)' },
  live: { text: 'LIVE', color: 'var(--color-alert)' },
  error: { text: 'LOST', color: 'var(--color-dim)' },
};

/** Surveillance-style overlay drawn over a live feed. */
export function StreamHud({ camera, status, compact = false }: { camera: CctvCamera; status: StreamStatus; compact?: boolean }) {
  const now = useClock();
  const s = STATUS_STYLE[status];

  return (
    <div className="pointer-events-none absolute inset-0 font-mono text-[10px] text-white/85">
      <div className="scanlines absolute inset-0 opacity-70" />
      <div className="brackets absolute inset-2 opacity-80" style={{ ['--s' as string]: '14px' }} />

      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-sm bg-black/50 px-1.5 py-0.5 tracking-[0.2em]">
        <span className={`h-1.5 w-1.5 rounded-full ${status === 'live' ? 'animate-blink' : ''}`} style={{ background: s.color }} />
        <span style={{ color: s.color }}>{s.text}</span>
      </div>

      <div className="absolute right-3 top-3 rounded-sm bg-black/50 px-1.5 py-0.5 tracking-widest tabular-nums">
        {now ? formatTimeWib(now) : '--:--:--'} WIB
      </div>

      {!compact && (
        <>
          <div className="absolute bottom-3 left-3 rounded-sm bg-black/50 px-1.5 py-0.5 tracking-wider">
            {camera.id.toUpperCase()}
          </div>
          <div className="absolute bottom-3 right-3 rounded-sm bg-black/50 px-1.5 py-0.5 tabular-nums tracking-wider">
            {formatLat(camera.lat)} {formatLng(camera.lng)}
          </div>
          {/* Center crosshair */}
          <svg className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 opacity-40" viewBox="0 0 24 24" stroke="white" strokeWidth="1" fill="none">
            <path d="M12 2v6M12 16v6M2 12h6M16 12h6" />
          </svg>
        </>
      )}
    </div>
  );
}
