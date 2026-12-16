'use client';

import { useCallback, useState } from 'react';
import type { Island } from '@/lib/cctv/types';

/** UI filter state (fully specified version of `CameraFilter`). */
export interface ConsoleFilter {
  query: string;
  operators: string[];
  corridors: string[];
  islands: Island[];
}

const EMPTY: ConsoleFilter = { query: '', operators: [], corridors: [], islands: [] };

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

export function useConsoleFilter() {
  const [filter, setFilter] = useState<ConsoleFilter>(EMPTY);

  const setQuery = useCallback((query: string) => setFilter((f) => ({ ...f, query })), []);
  const toggleOperator = useCallback((id: string) => setFilter((f) => ({ ...f, operators: toggle(f.operators, id) })), []);
  const toggleCorridor = useCallback((key: string) => setFilter((f) => ({ ...f, corridors: toggle(f.corridors, key) })), []);
  const toggleIsland = useCallback((isl: Island) => setFilter((f) => ({ ...f, islands: toggle(f.islands, isl) })), []);
  const reset = useCallback(() => setFilter(EMPTY), []);

  return { filter, setQuery, toggleOperator, toggleCorridor, toggleIsland, reset };
}
