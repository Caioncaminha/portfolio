import { act, render, renderHook, screen } from '@testing-library/react';
import { DagRailView } from '@/components/rail/DagRail';
import { useDagProgress } from '@/hooks/use-dag-progress';

const IDS = ['home', 'impact', 'work', 'how-i-build', 'experience', 'contact'];
const LABELS = ['hero', 'impact', 'work', 'how_i_build', 'experience', 'contact'];

test('DagRail com ativo work marca aria-current="step" só no nó work', () => {
  render(<DagRailView ids={IDS} labels={LABELS} ativo="work" vistos={new Set(['home', 'impact', 'work'])} />);
  const links = screen.getAllByRole('link');
  expect(links.map((a) => a.getAttribute('href'))).toEqual(IDS.map((id) => `#${id}`));
  expect(links.filter((a) => a.getAttribute('aria-current') === 'step').map((a) => a.textContent)).toEqual(['work']);
  expect(screen.getByRole('link', { name: 'hero' }).querySelector('[data-state]')).toHaveAttribute('data-state', 'success');
  expect(screen.getByRole('link', { name: 'contact' }).querySelector('[data-state]')).toHaveAttribute('data-state', 'pending');
});

test('useDagProgress acumula as seções que já foram ativas e termina a run no fim da página', () => {
  let callback: IntersectionObserverCallback = () => {};
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  document.body.innerHTML = IDS.map((id) => `<section id="${id}"></section>`).join('');
  const ver = (id: string) =>
    act(() => callback([{ isIntersecting: true, target: document.getElementById(id)! } as unknown as IntersectionObserverEntry], {} as IntersectionObserver));

  const { result } = renderHook(() => useDagProgress(IDS));
  expect(result.current.ativo).toBe('');
  ver('home');
  ver('impact');
  expect(result.current.ativo).toBe('impact');
  expect([...result.current.vistos]).toEqual(['home', 'impact']);

  Object.defineProperty(document.documentElement, 'scrollHeight', { value: 1000, configurable: true });
  Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true });
  Object.defineProperty(window, 'scrollY', { value: 200, configurable: true });
  act(() => window.dispatchEvent(new Event('scroll')));
  expect(result.current.ativo).toBe('');
  expect([...result.current.vistos]).toEqual(['home', 'impact']);
  vi.unstubAllGlobals();
});
