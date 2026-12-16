'use client';

import { useEffect, useState } from 'react';

/** Current time, ticking every second. `null` until mounted (avoids hydration mismatch). */
export function useClock(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}
