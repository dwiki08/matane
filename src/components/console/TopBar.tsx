'use client';

import { motion } from 'motion/react';
import { LayoutGrid } from 'lucide-react';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { RadarMark } from '@/components/ui/RadarMark';
import { useClock } from '@/hooks/useClock';
import { APP_BRAND } from '@/lib/brand';
import { formatDateWib, formatTimeWib } from '@/lib/format';

interface Metric {
  label: string;
  value: number;
}

interface TopBarProps {
  metrics: Metric[];
  pinnedCount: number;
  onOpenWall: () => void;
}

export function TopBar({ metrics, pinnedCount, onOpenWall }: TopBarProps) {
  const now = useClock();

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className="glass pointer-events-auto relative flex h-14 items-center gap-5 rounded-md px-3"
    >
      <div className="brackets absolute inset-0 opacity-50" aria-hidden />

      {/* Brand */}
      <div className="flex items-center gap-2.5">
        <RadarMark />
        <div className="leading-none">
          <div className="animate-flicker font-mono text-[15px] font-semibold tracking-[0.32em] text-fg">
            {APP_BRAND.prefix} <span className="text-accent">{APP_BRAND.suffix}</span>
          </div>
          <div className="label mt-1 text-[8.5px]">{APP_BRAND.tagline}</div>
        </div>
      </div>

      <div className="h-8 w-px bg-line" />

      {/* Metrics */}
      <div className="flex items-center gap-6">
        {metrics.map((m) => (
          <div key={m.label} className="leading-none">
            <div className="label text-[8.5px]">{m.label}</div>
            <AnimatedNumber value={m.value} className="mt-1 block font-mono text-lg font-medium tabular-nums" />
          </div>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-4">
        <button
          onClick={onOpenWall}
          className="group flex items-center gap-2 rounded border border-line-strong px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-accent uppercase transition hover:bg-accent-soft"
          title="Open video wall (W)"
        >
          <LayoutGrid size={13} className="transition group-hover:rotate-90" />
          Wall
          <span className="rounded-sm bg-accent/15 px-1 tabular-nums">{pinnedCount}/4</span>
        </button>

        <div className="flex items-center gap-2 rounded border border-ok/30 bg-ok/5 px-2 py-1">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
          </span>
          <span className="font-mono text-[9px] tracking-[0.2em] text-ok uppercase">Relay online</span>
        </div>

        <div className="text-right leading-none">
          <div className="font-mono text-lg tabular-nums text-fg">{now ? formatTimeWib(now) : '--:--:--'}</div>
          <div className="label mt-1 text-[8.5px]">{now ? formatDateWib(now) : '—'} · WIB</div>
        </div>
      </div>
    </motion.header>
  );
}
