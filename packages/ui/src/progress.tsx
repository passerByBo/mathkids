import * as React from 'react';
import { cn } from './lib/cn';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 0..1 之间的进度 */
  value: number;
}

export function Progress({ value, className, ...props }: ProgressProps) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div
      className={cn('w-full h-4 bg-pink-100 rounded-full overflow-hidden', className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      {...props}
    >
      <div
        className="h-full bg-pink-400 transition-all"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
