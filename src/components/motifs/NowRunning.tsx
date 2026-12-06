'use client';

import { useEffect, useState } from 'react';
import { horaBrt } from '@/lib/clock';

/** Selo "♪ HH:MM BRT · label" com a hora real de São Paulo. "--:--" até montar (sem erro de hidratação). */
export function NowRunning({ label, className }: { label: string; className?: string }) {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const tick = () => setTime(horaBrt(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return <span className={`font-mono text-xs text-text-2 ${className ?? ''}`}>{`♪ ${time} BRT · ${label}`}</span>;
}
