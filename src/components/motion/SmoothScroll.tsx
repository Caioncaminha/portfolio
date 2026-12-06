'use client';

import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <>{children}</>;
  return <ReactLenis root options={{ anchors: true }}>{children}</ReactLenis>;
}
