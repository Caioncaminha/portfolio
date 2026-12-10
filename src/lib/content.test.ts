import raw from '../../content.json';
import { getDict } from './content';
import type { RawContent } from '@/types/content';

const conteudo = raw as unknown as RawContent;

function camposVazios(raiz: unknown): string[] {
  const vazios: string[] = [];
  const andar = (o: unknown, caminho: string) => {
    if (o && typeof o === 'object') {
      const ks = Object.keys(o);
      if (ks.includes('en') || ks.includes('pt')) {
        for (const l of ['en', 'pt']) {
          const v = (o as Record<string, unknown>)[l];
          if (typeof v === 'string' ? !v.trim() : !(v as unknown[])?.length) vazios.push(`${caminho}.${l}`);
        }
      } else for (const k of ks) andar((o as Record<string, unknown>)[k], `${caminho}.${k}`);
    }
  };
  andar(raiz, 'content');
  return vazios;
}

test('todo LocalizedField tem en e pt preenchidos', () => {
  expect(camposVazios(conteudo)).toEqual([]);
});

test('campo com idioma ausente ou vazio é acusado (revisão final)', () => {
  const quebrado = { hero: { badge: { en: 'x' } }, ui: { player: { en: 'y', pt: '' } }, lista: { pt: ['a'] } };
  expect(camposVazios(quebrado)).toEqual(['content.hero.badge.pt', 'content.ui.player.pt', 'content.lista.en']);
});

test.each(['en', 'pt'] as const)('getDict(%s) traz as chaves novas', (l) => {
  const d = getDict(conteudo, l);
  expect(d.hero.headline).toBeTruthy();
  expect(d.impact.items).toHaveLength(6);
  expect(d.projects.items.map((p) => p.slug)).toEqual(['retail-pipelines', 'change-detection', 'unentel-catalog', 'caminho-livre', 'passa-a-bola']);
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

test('regras de texto do Caio (2026-12-09): em um, sem sublinhado, negrito com moderação, sem lista X, Y e Z', () => {
  const texto = JSON.stringify(conteudo);
  expect(texto).not.toMatch(/silent-inflation|governed|governad/i);
  expect(texto).not.toMatch(/__[^_"]+__/);
  const pts: string[] = [];
  const andar = (o: unknown) => {
    if (o && typeof o === 'object') {
      const r = o as Record<string, unknown>;
      if ('pt' in r) [r.pt].flat().forEach((v) => typeof v === 'string' && pts.push(v));
      Object.values(r).forEach(andar);
    }
  };
  andar(conteudo);
  expect(pts.filter((t) => /(?<![\p{L}\p{N}_])numa?(?![\p{L}\p{N}_])/iu.test(t))).toEqual([]);
  for (const l of ['en', 'pt'] as const) {
    const d = getDict(conteudo, l);
    const negritos = d.experience.jobs.flatMap((j) => j.description.match(/\*\*.*?\*\*/g) ?? []);
    expect(negritos.filter((b) => !b.endsWith(':**'))).toEqual([]);
    for (const slug of ['unentel-catalog', 'passa-a-bola']) {
      const p = d.projects.items.find((x) => x.slug === slug)!;
      expect(p.fullDescription.join('\n').match(/\*\*.*?\*\*/g) ?? []).toHaveLength(1);
    }
  }
  expect(getDict(conteudo, 'en').howIBuild.intro).not.toMatch(/Replay-safe runs/);
  expect(getDict(conteudo, 'pt').howIBuild.intro).not.toMatch(/rodar de novo sem risco/);
});
