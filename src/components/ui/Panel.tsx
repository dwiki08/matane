'use client';

import { motion, type HTMLMotionProps } from 'motion/react';
import type { ReactNode } from 'react';

interface PanelProps extends Omit<HTMLMotionProps<'section'>, 'title'> {
  title?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}

/** Glass HUD panel with corner brackets and an optional header row. */
export function Panel({ title, actions, children, className = '', ...rest }: PanelProps) {
  return (
    <motion.section className={`glass relative flex flex-col overflow-hidden rounded-md ${className}`} {...rest}>
      <div className="brackets absolute inset-0 opacity-60" aria-hidden />
      {(title || actions) && (
        <header className="flex items-center justify-between border-b border-line px-3 py-2">
          <div className="label flex items-center gap-2 text-accent/80">{title}</div>
          {actions}
        </header>
      )}
      {children}
    </motion.section>
  );
}
