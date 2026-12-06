'use client';

import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

// Linhas = tasks do DAG, nas cores das camadas (como o banner do README).
const TASKS = ['var(--text-2)', 'var(--bronze)', 'var(--silver)', 'var(--gold)', 'var(--blue)'];
const RUNS = 20;
const STEP = 18.75;
const SIDE = 12.5;

/** Grade de execuções no estilo da Grid view do Airflow: 19 concluídas, a última rodando. */
export function RunGrid({ caption, className }: { caption: string; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const w = (RUNS - 1) * STEP + SIDE;
  const h = (TASKS.length - 1) * STEP + SIDE;
  return (
    <figure className={className}>
      <svg viewBox={`-1 -1 ${w + 2} ${h + 2}`} className="block w-full h-auto" aria-hidden="true">
        {Array.from({ length: RUNS }, (_, c) =>
          TASKS.map((color, r) => {
            const running = c === RUNS - 1;
            return (
              <rect
                key={`${c}-${r}`}
                className={`cell${running && !reduced ? ' pulse' : ''}`}
                data-state={running ? 'running' : 'success'}
                x={c * STEP}
                y={r * STEP}
                width={SIDE}
                height={SIDE}
                rx={2.5}
                style={running
                  ? { fill: 'var(--cyan)', stroke: 'var(--cyan)', fillOpacity: 0.15, animationDelay: `${r * 0.8}s` }
                  : { fill: color, stroke: 'var(--green)', strokeWidth: 1.25, fillOpacity: 0.45 }}
              />
            );
          }),
        )}
      </svg>
      <figcaption className="mt-2 font-mono text-xs text-text-2">{caption}</figcaption>
    </figure>
  );
}
