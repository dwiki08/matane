'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { RadarMark } from '@/components/ui/RadarMark';
import { APP_BRAND } from '@/lib/brand';

interface BootSequenceProps {
  lines: readonly string[];
  onDone: () => void;
}

const LINE_INTERVAL_MS = 260;
const HOLD_MS = 450;

/** Terminal-style boot overlay. Click anywhere to skip. */
export function BootSequence({ lines, onDone }: BootSequenceProps) {
  const [shown, setShown] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (shown < lines.length) {
      const id = setTimeout(() => setShown((n) => n + 1), LINE_INTERVAL_MS);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => setVisible(false), HOLD_MS);
    return () => clearTimeout(id);
  }, [shown, lines.length]);

  const progress = Math.round((shown / lines.length) * 100);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          className="absolute inset-0 z-50 flex items-center justify-center bg-void"
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => setVisible(false)}
        >
          <div className="grid-bg absolute inset-0 opacity-60" />
          <div className="scanlines absolute inset-0" />
          <div className="relative w-[440px] font-mono">
            <div className="mb-6 flex items-center gap-3">
              <RadarMark size={44} />
              <div>
                <div className="text-xl font-semibold tracking-[0.35em]">
                  {APP_BRAND.prefix} <span className="text-accent">{APP_BRAND.suffix}</span>
                </div>
                <div className="label mt-1">{APP_BRAND.tagline}</div>
              </div>
            </div>

            <ul className="h-[168px] space-y-1 text-[11.5px]">
              {lines.slice(0, shown).map((line, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex gap-2">
                  <span className="text-accent">›</span>
                  <span className="text-fg/85">{line}</span>
                  <span className="ml-auto text-ok">OK</span>
                </motion.li>
              ))}
              {shown < lines.length && <li className="animate-blink text-accent">▌</li>}
            </ul>

            <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-white/5">
              <motion.div className="h-full bg-accent shadow-[0_0_10px_rgb(34_211_238)]" animate={{ width: `${progress}%` }} transition={{ ease: 'easeOut' }} />
            </div>
            <div className="label mt-2 flex justify-between">
              <span>Initializing</span>
              <span className="tabular-nums">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
