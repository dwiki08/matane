'use client';

import { AnimatePresence, motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { memo, useState, type Ref } from 'react';
import { Panel } from '@/components/ui/Panel';
import { operatorById } from '@/lib/cctv/operators';
import type { CctvCamera, CorridorSummary, Island, OperatorSummary } from '@/lib/cctv/types';
import type { ConsoleFilter } from './useConsoleFilter';

type Tab = 'feeds' | 'operators' | 'corridors';
const TABS: { id: Tab; label: string }[] = [
  { id: 'feeds', label: 'Feeds' },
  { id: 'operators', label: 'Operators' },
  { id: 'corridors', label: 'Corridors' },
];

const FEED_PAGE_SIZE = 80;

interface FilterPanelProps {
  searchRef: Ref<HTMLInputElement>;
  filter: ConsoleFilter;
  results: readonly CctvCamera[];
  operators: readonly OperatorSummary[];
  corridors: readonly CorridorSummary[];
  islands: readonly Island[];
  selectedId: string | null;
  onQuery: (q: string) => void;
  onToggleOperator: (id: string) => void;
  onToggleIsland: (island: Island) => void;
  onFocusCorridor: (c: CorridorSummary) => void;
  onToggleCorridor: (key: string) => void;
  onReset: () => void;
  onSelect: (id: string) => void;
}

export const FilterPanel = memo(function FilterPanel(props: FilterPanelProps) {
  const { searchRef, filter, results, operators, corridors, islands, selectedId } = props;
  const [tab, setTab] = useState<Tab>('feeds');
  const [visibleLimit, setVisibleLimit] = useState(FEED_PAGE_SIZE);
  const [prevResults, setPrevResults] = useState(results);
  if (prevResults !== results) {
    setPrevResults(results);
    setVisibleLimit(FEED_PAGE_SIZE);
  }
  const activeCount = filter.operators.length + filter.corridors.length + filter.islands.length + (filter.query ? 1 : 0);
  const maxOp = Math.max(1, ...operators.map((o) => o.count));

  const onListScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (tab !== 'feeds' || visibleLimit >= results.length) return;
    const el = e.currentTarget;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 240) {
      setVisibleLimit((n) => Math.min(results.length, n + FEED_PAGE_SIZE));
    }
  };

  return (
    <Panel
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
      className="pointer-events-auto h-full"
      title={
        <>
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_6px_rgb(34_211_238)]" /> Target Index
        </>
      }
      actions={
        activeCount > 0 && (
          <button onClick={props.onReset} className="label flex items-center gap-1 text-warn transition hover:text-fg">
            <X size={11} /> Clear {activeCount}
          </button>
        )
      }
    >
      {/* Search */}
      <div className="space-y-2 border-b border-line p-3">
        <label className="flex items-center gap-2 rounded border border-line bg-black/30 px-2.5 py-1.5 transition focus-within:border-accent/60 focus-within:shadow-[0_0_0_3px_rgb(34_211_238/0.08)]">
          <Search size={13} className="text-dim" />
          <input
            ref={searchRef}
            value={filter.query}
            onChange={(e) => props.onQuery(e.target.value)}
            placeholder="Search camera, city, corridor…"
            className="w-full bg-transparent font-mono text-[12px] text-fg outline-none placeholder:text-dim/70"
          />
          <kbd className="rounded border border-line px-1 font-mono text-[9px] text-dim">/</kbd>
        </label>

        <div className="grid grid-cols-2 gap-1.5">
          {islands.map((isl) => {
            const on = filter.islands.includes(isl);
            return (
              <button
                key={isl}
                onClick={() => props.onToggleIsland(isl)}
                className={`rounded border px-2 py-1 font-mono text-[10px] tracking-[0.18em] uppercase transition ${
                  on ? 'border-accent/60 bg-accent-soft text-accent' : 'border-line text-dim hover:text-fg'
                }`}
              >
                {isl}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabs */}
      <div className="relative flex border-b border-line">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`relative flex-1 py-2 font-mono text-[10px] tracking-[0.18em] uppercase transition ${
              tab === t.id ? 'text-accent' : 'text-dim hover:text-fg'
            }`}
          >
            {t.label}
            {t.id === 'feeds' && <span className="ml-1 text-fg/60 tabular-nums">{results.length}</span>}
            {tab === t.id && (
              <motion.span layoutId="tab-underline" className="absolute inset-x-3 -bottom-px h-px bg-accent shadow-[0_0_8px_rgb(34_211_238)]" />
            )}
          </button>
        ))}
      </div>

      <div onScroll={onListScroll} className="scroll-thin relative min-h-0 flex-1 overflow-y-auto">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {tab === 'feeds' && (
              <FeedList
                results={results}
                visibleLimit={visibleLimit}
                selectedId={selectedId}
                onSelect={props.onSelect}
                onShowMore={() => setVisibleLimit((n) => Math.min(results.length, n + FEED_PAGE_SIZE))}
              />
            )}

            {tab === 'operators' && (
              <ul className="space-y-1 p-2">
                {operators.map((op, i) => {
                  const on = filter.operators.includes(op.id);
                  const dimmed = filter.operators.length > 0 && !on;
                  return (
                    <li key={op.id}>
                      <button
                        onClick={() => props.onToggleOperator(op.id)}
                        className={`w-full rounded px-2 py-1.5 text-left transition hover:bg-white/[0.03] ${on ? 'bg-white/[0.04]' : ''} ${dimmed ? 'opacity-40' : ''}`}
                      >
                        <div className="flex items-center justify-between text-[12px]">
                          <span className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full" style={{ background: op.color, boxShadow: `0 0 8px ${op.color}` }} />
                            {op.name}
                          </span>
                          <span className="font-mono text-[11px] text-dim tabular-nums">{op.count}</span>
                        </div>
                        <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-white/5">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: op.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${(op.count / maxOp) * 100}%` }}
                            transition={{ duration: 0.9, delay: 0.04 * i, ease: [0.16, 1, 0.3, 1] }}
                          />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {tab === 'corridors' && (
              <ul className="p-2">
                {corridors.map((c) => {
                  const on = filter.corridors.includes(c.key);
                  return (
                    <li
                      key={c.key}
                      className={`group flex items-center gap-2 rounded px-2 py-1.5 transition hover:bg-white/[0.03] ${on ? 'bg-accent-soft' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => props.onToggleCorridor(c.key)}
                        className="h-3 w-3 accent-cyan-400"
                        aria-label={`Filter ${c.label}`}
                      />
                      <button onClick={() => props.onFocusCorridor(c)} className="flex flex-1 items-center justify-between text-left">
                        <span className={`text-[12px] ${on ? 'text-accent' : 'text-fg/90'}`}>{c.label}</span>
                        <span className="font-mono text-[10px] text-dim tabular-nums group-hover:text-accent">{c.count} ⌖</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </Panel>
  );
});

function FeedList({
  results,
  visibleLimit,
  selectedId,
  onSelect,
  onShowMore,
}: {
  results: readonly CctvCamera[];
  visibleLimit: number;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onShowMore: () => void;
}) {
  if (results.length === 0) {
    return <div className="label p-6 text-center">No feeds match filter</div>;
  }
  const visible = results.slice(0, visibleLimit);
  const remaining = results.length - visible.length;
  return (
    <ul className="py-1">
      {visible.map((cam) => {
        const color = operatorById(cam.operator)?.color;
        const active = cam.id === selectedId;
        return (
          <li key={cam.id}>
            <button
              onClick={() => onSelect(cam.id)}
              className={`relative flex w-full items-start gap-2.5 px-3 py-2 text-left transition hover:bg-white/[0.03] ${active ? 'bg-accent-soft' : ''}`}
            >
              {active && <span className="absolute inset-y-1 left-0 w-0.5 bg-accent shadow-[0_0_8px_rgb(34_211_238)]" />}
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-[12px] ${active ? 'text-accent' : 'text-fg/90'}`}>{cam.name}</span>
                <span className="block truncate font-mono text-[10px] text-dim">
                  {cam.city} · {cam.corridor_label}
                </span>
              </span>
              <span className="mt-0.5 font-mono text-[9px] text-dim/70 uppercase">{cam.stream_type}</span>
            </button>
          </li>
        );
      })}
      {remaining > 0 && (
        <li className="px-3 py-2">
          <button
            onClick={onShowMore}
            className="w-full rounded border border-line py-1.5 font-mono text-[10px] tracking-[0.15em] text-dim uppercase transition hover:border-accent/40 hover:text-accent"
          >
            Load more ({remaining} remaining)
          </button>
        </li>
      )}
    </ul>
  );
}
