// Stub de matchMedia controlável nos testes (jsdom não implementa).
let reducedMotion = false;
let colorScheme: 'light' | 'dark' = 'dark';

export function setReducedMotion(v: boolean) { reducedMotion = v; }
export function setColorScheme(v: 'light' | 'dark') { colorScheme = v; }
export function resetMedia() { reducedMotion = false; colorScheme = 'dark'; }

function matches(query: string): boolean {
  if (query.includes('prefers-reduced-motion')) return query.includes('reduce') ? reducedMotion : !reducedMotion;
  if (query.includes('prefers-color-scheme')) return query.includes(colorScheme);
  return false;
}

export function installMatchMedia() {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches: matches(query), media: query, onchange: null,
      addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {},
      dispatchEvent() { return false; },
    }),
  });
}
