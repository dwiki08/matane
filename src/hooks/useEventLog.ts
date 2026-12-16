'use client';

import { useCallback, useRef, useState } from 'react';

export type LogLevel = 'info' | 'ok' | 'warn' | 'alert';

export interface LogEntry {
  id: number;
  at: Date;
  level: LogLevel;
  tag: string;
  message: string;
}

const MAX_ENTRIES = 60;

/** Append-only, capped activity log for the console. */
export function useEventLog() {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const seq = useRef(0);

  const log = useCallback((level: LogLevel, tag: string, message: string) => {
    const entry: LogEntry = { id: ++seq.current, at: new Date(), level, tag, message };
    setEntries((prev) => [entry, ...prev].slice(0, MAX_ENTRIES));
  }, []);

  return { entries, log };
}

export type LogFn = ReturnType<typeof useEventLog>['log'];
