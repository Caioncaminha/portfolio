'use client';

import { useEffect, useRef, useState } from 'react';
import { parseMetric, type ParsedMetric } from '@/lib/metric';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

const DURATION_MS = 1200;

function frame(m: ParsedMetric, v: number, sep: string) {
  return m.prefix + v.toFixed(m.decimals).replace('.', sep) + m.suffix;
}

/** Conta de 0 ao valor de `text` ao entrar na tela. O leitor de tela recebe só o valor final. */
export function CountUp({ text, className }: { text: string; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const m = parseMetric(text);
  const sep = /\d,\d/.test(text) ? ',' : '.';
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<string | null>(m ? frame(m, 0, sep) : null);

  useEffect(() => {
    const el = ref.current;
    if (reduced || !m || !el) return;
    if (typeof IntersectionObserver === 'undefined') { setShown(null); return; }
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / DURATION_MS);
        if (p >= 1) { setShown(null); return; }
        setShown(frame(m, m.value * (1 - (1 - p) ** 3), sep));
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, text]);

  if (reduced || !m || shown === null) return <span className={`tabular-nums ${className ?? ''}`}>{text}</span>;
  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
