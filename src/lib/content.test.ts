import raw from '../../content.json';
import { getDict } from './content';
import type { RawContent } from '@/types/content';

const conteudo = raw as unknown as RawContent;

test('todo LocalizedField tem en e pt preenchidos', () => {
  const vazios: string[] = [];
  const andar = (o: unknown, caminho: string) => {
    if (o && typeof o === 'object') {
      const ks = Object.keys(o);
      if (ks.length === 2 && ks.includes('en') && ks.includes('pt')) {
        for (const l of ['en', 'pt']) {
          const v = (o as Record<string, unknown>)[l];
          if (typeof v === 'string' ? !v.trim() : !(v as unknown[])?.length) vazios.push(`${caminho}.${l}`);
        }
      } else for (const k of ks) andar((o as Record<string, unknown>)[k], `${caminho}.${k}`);
    }
  };
  andar(conteudo, 'content');
  expect(vazios).toEqual([]);
});

test.each(['en', 'pt'] as const)('getDict(%s) traz as chaves novas', (l) => {
  const d = getDict(conteudo, l);
  expect(d.hero.headline).toBeTruthy();
  expect(d.impact.items).toHaveLength(6);
  expect(d.projects.items.map((p) => p.slug)).toEqual(['retail-pipelines', 'silent-inflation', 'change-detection', 'unentel-catalog', 'caminho-livre', 'passa-a-bola']);
  expect(d.audio.tracks).toBeInstanceOf(Array);
});

test('sem primos e sem off-hours (ajuste do Caio, 2026-12-05)', () => {
  const texto = JSON.stringify(conteudo);
  expect(texto).not.toMatch(/offHours|starsArePrimes|prime/i);
  expect(Object.keys(conteudo.nav)).toEqual(['work', 'howIBuild', 'experience', 'contact']);
});

test('impact = os 6 números do README, na mesma ordem', () => {
  expect(getDict(conteudo, 'en').impact.items.map((i) => i.value)).toEqual(['25 bn+', '130 M+', '~2.8 bn', '97%+', '< 30 min', '1.7 bn+']);
});
