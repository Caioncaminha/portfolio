export type ParsedMetric = { prefix: string; value: number; decimals: number; suffix: string };

/** Separa "~2.8 bn" (ou "~2,8 bi") em prefixo, número e sufixo. Null se não houver número. */
export function parseMetric(s: string): ParsedMetric | null {
  const m = /^(\D*?)(\d+)(?:[.,](\d+))?(.*)$/.exec(s);
  if (!m) return null;
  const [, prefix, int, frac = '', suffix] = m;
  return { prefix, value: Number(frac ? `${int}.${frac}` : int), decimals: frac.length, suffix };
}
