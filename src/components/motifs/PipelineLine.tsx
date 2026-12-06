'use client';

import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

// source, bronze, silver, gold, warehouse: sempre as cores das camadas.
const COLORS = ['var(--text-2)', 'var(--bronze)', 'var(--silver)', 'var(--gold)', 'var(--blue)'];
const DOTS = 3;
const DURATION_S = 10;

/** Linha fina do pipeline com nós por camada e pontos cyan andando devagar. */
export function PipelineLine({ labels, className }: { labels: string[]; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const pos = (i: number) => `${(i / (labels.length - 1)) * 100}%`;
  return (
    <div role="img" aria-label={labels.join(' → ')} className={`px-10 font-mono text-xs text-text-2 ${className ?? ''}`}>
      <div className="relative h-3">
        <div className="absolute inset-x-0 top-1/2 h-px bg-muted/70" />
        {!reduced && Array.from({ length: DOTS }, (_, i) => (
          <span
            key={i}
            data-flow-dot
            className="flow-dot absolute inset-0"
            style={{ animationDuration: `${DURATION_S}s`, animationDelay: `${-(DURATION_S / DOTS) * i}s` }}
          >
            <span className="absolute left-0 top-1/2 size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan" />
          </span>
        ))}
        {labels.map((l, i) => (
          <span
            key={l}
            className="absolute top-1/2 size-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] bg-bg"
            style={{ left: pos(i), borderColor: COLORS[i % COLORS.length] }}
          />
        ))}
      </div>
      <div className="relative mt-1.5 h-4" aria-hidden="true">
        {labels.map((l, i) => (
          <span key={l} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: pos(i) }}>{l}</span>
        ))}
      </div>
    </div>
  );
}
