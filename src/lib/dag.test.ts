import { estadoTasks } from '@/lib/dag';

test('ativo é running, vistos são success, o resto é pending', () => {
  expect(estadoTasks(['a', 'b', 'c'], 'b', new Set(['a', 'b']))).toEqual(['success', 'running', 'pending']);
});

test('sem ativo e sem vistos, tudo pending', () => {
  expect(estadoTasks(['a', 'b', 'c'], '', new Set())).toEqual(['pending', 'pending', 'pending']);
});

test('fim da run: sem ativo e tudo visto, tudo success', () => {
  expect(estadoTasks(['a', 'b'], '', new Set(['a', 'b']))).toEqual(['success', 'success']);
});
