import { act, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { setReducedMotion } from '@/test/media';
import { RunGrid } from '@/components/motifs/RunGrid';
import { PipelineLine } from '@/components/motifs/PipelineLine';
import { NowRunning } from '@/components/motifs/NowRunning';
import { getDict } from '@/lib/content';
import conteudo from '../../../content.json';
import type { RawContent } from '@/types/content';

const LABELS = ['source', 'bronze', 'silver', 'gold', 'warehouse'];

test('RunGrid: 20 execuções × 5 tasks, as 19 primeiras success e a última rodando', () => {
  const { container } = render(<RunGrid caption="dag runs · last 20" />);
  expect(container.querySelectorAll('.cell')).toHaveLength(100);
  expect(container.querySelectorAll('[data-state="success"]')).toHaveLength(95);
  expect(container.querySelectorAll('[data-state="running"]')).toHaveLength(5);
  expect(container.querySelectorAll('.pulse')).toHaveLength(5);
  expect(screen.getByText('dag runs · last 20')).toBeInTheDocument();
  expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
});

test('RunGrid com movimento reduzido não pulsa', () => {
  setReducedMotion(true);
  const { container } = render(<RunGrid caption="x" />);
  expect(container.querySelectorAll('[data-state="running"]')).toHaveLength(5);
  expect(container.querySelectorAll('.pulse')).toHaveLength(0);
});

test('PipelineLine mostra os 5 rótulos e 3 pontos andando', () => {
  const { container } = render(<PipelineLine labels={LABELS} />);
  for (const l of LABELS) expect(screen.getByText(l)).toBeInTheDocument();
  expect(container.querySelectorAll('[data-flow-dot]')).toHaveLength(3);
});

test('PipelineLine com movimento reduzido não tem pontos', () => {
  setReducedMotion(true);
  const { container } = render(<PipelineLine labels={LABELS} />);
  expect(container.querySelectorAll('[data-flow-dot]')).toHaveLength(0);
  expect(screen.getByText('warehouse')).toBeInTheDocument();
});

test('NowRunning: --:-- no servidor, hora de São Paulo depois de montar', () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-12-01T06:14:00Z'));
  expect(renderToString(<NowRunning label="now running" />)).toContain('--:--');
  render(<NowRunning label="now running" />);
  expect(screen.getByText('♪ 03:14 BRT · now running')).toBeInTheDocument();
  vi.useRealTimers();
});

test('NowRunning atualiza a cada 30 s', () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-12-01T06:14:00Z'));
  render(<NowRunning label="now running" />);
  act(() => { vi.setSystemTime(new Date('2026-12-01T06:15:10Z')); vi.advanceTimersByTime(30_000); });
  expect(screen.getByText('♪ 03:15 BRT · now running')).toBeInTheDocument();
  vi.useRealTimers();
});

test('ui.runGrid existe nos dois idiomas', () => {
  expect(getDict(conteudo as RawContent, 'en').ui.runGrid).toBe('dag runs · last 20');
  expect(getDict(conteudo as RawContent, 'pt').ui.runGrid).toBe('dag runs · últimas 20');
});
