'use client';

import { animate } from 'motion/react';
import { useEffect, useRef } from 'react';

/** Counter that tweens to its new value (writes to the DOM directly, no re-renders). */
export function AnimatedNumber({ value, duration = 0.9, className }: { value: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(0);

  useEffect(() => {
    const controls = animate(prev.current, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v).toLocaleString('en-US');
      },
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      0
    </span>
  );
}
