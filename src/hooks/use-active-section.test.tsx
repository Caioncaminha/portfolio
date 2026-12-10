import { renderHook } from '@testing-library/react';
import { useActiveSection } from '@/hooks/use-active-section';

let caminho = '/';
vi.mock('next/navigation', () => ({ usePathname: () => caminho }));

const observados: Element[][] = [];
class FakeObserver {
  alvos: Element[] = [];
  constructor() { observados.push(this.alvos); }
  observe(el: Element) { this.alvos.push(el); }
  disconnect() {}
  unobserve() {}
  takeRecords() { return []; }
}

const IDS = ['work'];

test('volta a observar as seções depois de navegar no cliente (revisão final)', () => {
  vi.stubGlobal('IntersectionObserver', FakeObserver);
  const antiga = Object.assign(document.createElement('section'), { id: 'work' });
  document.body.append(antiga);
  const { rerender } = renderHook(() => useActiveSection(IDS));
  antiga.remove();
  caminho = '/projects/retail-pipelines';
  rerender();
  caminho = '/';
  const nova = Object.assign(document.createElement('section'), { id: 'work' });
  document.body.append(nova);
  rerender();
  expect(observados.at(-1)).toHaveLength(1);
  expect(observados.at(-1)![0]).toBe(nova);
  nova.remove();
  vi.unstubAllGlobals();
});
