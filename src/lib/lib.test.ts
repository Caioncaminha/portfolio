import { horaBrt } from '@/lib/clock';
import { parseMetric } from '@/lib/metric';

test('horaBrt', () => {
  expect(horaBrt(new Date('2026-12-01T06:14:00Z'))).toBe('03:14');
  expect(horaBrt(new Date('2026-12-01T02:59:00Z'))).toBe('23:59');
});

test('horaBrt à meia-noite é 00:00, não 24:00', () => {
  expect(horaBrt(new Date('2026-12-01T03:00:00Z'))).toBe('00:00');
});

test.each([
  ['25 bn+', { prefix: '', value: 25, decimals: 0, suffix: ' bn+' }],
  ['~2.8 bn', { prefix: '~', value: 2.8, decimals: 1, suffix: ' bn' }],
  ['< 30 min', { prefix: '< ', value: 30, decimals: 0, suffix: ' min' }],
  ['97%+', { prefix: '', value: 97, decimals: 0, suffix: '%+' }],
  ['130 M+', { prefix: '', value: 130, decimals: 0, suffix: ' M+' }],
  ['6', { prefix: '', value: 6, decimals: 0, suffix: '' }],
  ['~2,8 bi', { prefix: '~', value: 2.8, decimals: 1, suffix: ' bi' }],
  ['1,7 bi+', { prefix: '', value: 1.7, decimals: 1, suffix: ' bi+' }],
])('parseMetric(%s)', (s, r) => expect(parseMetric(s)).toEqual(r));

test('parseMetric sem número', () => expect(parseMetric('n/a')).toBeNull());
