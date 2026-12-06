import { existsSync } from 'node:fs';
import { join } from 'node:path';
import conteudo from '../../content.json';
import type { RawContent } from '@/types/content';

const tracks = (conteudo as RawContent).audio.tracks;

test('audio.tracks tem 3 a 5 faixas CC0 com crédito', () => {
  expect(tracks.length).toBeGreaterThanOrEqual(3);
  expect(tracks.length).toBeLessThanOrEqual(5);
  for (const t of tracks) {
    expect(t.license).toBe('CC0');
    expect(t.artist).toBe('HoliznaCC0');
    expect(t.creditUrl).toMatch(/^https:\/\/freemusicarchive\.org\/music\/holiznacc0\//);
  }
});

test('cada src de faixa existe em public/', () => {
  for (const t of tracks) {
    expect(t.src).toMatch(/^\/audio\/[a-z0-9-]+\.mp3$/);
    expect(existsSync(join(process.cwd(), 'public', t.src))).toBe(true);
  }
});
