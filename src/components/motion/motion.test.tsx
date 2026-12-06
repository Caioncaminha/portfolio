import { render, screen } from '@testing-library/react';
import { setReducedMotion } from '@/test/media';
import { FadeIn } from '@/components/motion/FadeIn';
import { CountUp } from '@/components/motion/CountUp';
import { SmoothScroll } from '@/components/motion/SmoothScroll';

test('movimento reduzido: FadeIn e CountUp mostram o final de imediato', () => {
  setReducedMotion(true);
  render(<FadeIn><p>oi</p></FadeIn>); render(<CountUp text="~2.8 bn" />);
  expect(screen.getByText('oi')).toBeVisible();
  expect(screen.getByText('~2.8 bn')).toBeInTheDocument();
});

test('CountUp sem número mostra o texto como está', () => {
  render(<CountUp text="n/a" />);
  expect(screen.getByText('n/a')).toBeInTheDocument();
});

test('CountUp animando: leitor de tela recebe o valor final e o número que conta fica oculto', () => {
  // Elemento ainda fora da tela: o observer nunca dispara.
  vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} });
  const { container } = render(<CountUp text="~2,8 bi" />);
  expect(screen.getByText('~2,8 bi')).toHaveClass('sr-only');
  expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent('~0,0 bi');
  vi.unstubAllGlobals();
});

test('SmoothScroll com movimento reduzido não liga o Lenis', () => {
  setReducedMotion(true);
  render(<SmoothScroll><p>conteúdo</p></SmoothScroll>);
  expect(screen.getByText('conteúdo')).toBeInTheDocument();
  expect(document.documentElement).not.toHaveClass('lenis');
});
