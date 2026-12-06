import { existsSync } from 'node:fs';
import { join } from 'node:path';
import conteudo from '../../content.json';
import type { RawContent } from '@/types/content';

test('todo src de diagrama existe em public/', () => {
  for (const d of (conteudo as RawContent).howIBuild.diagrams) {
    for (const src of [d.src.en, d.src.pt]) expect(existsSync(join(process.cwd(), 'public', src)), src).toBe(true);
  }
});
