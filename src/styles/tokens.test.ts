import fs from 'node:fs';
import { dark, light, contraste } from './tokens';

test.each(['dark', 'light'] as const)('textos legíveis no tema %s', (t) => {
  const p = t === 'dark' ? dark : light;
  for (const k of ['text', 'text2', 'blue', 'cyan', 'purple', 'green', 'bronze', 'silver', 'gold'] as const)
    for (const f of ['bg', 'bgDeep', 'surface'] as const)
      expect(contraste(p[k], p[f]), `${k}/${f}`).toBeGreaterThanOrEqual(4.5);
});

test('globals.css igual aos tokens', () => {
  const css = fs.readFileSync('src/app/globals.css', 'utf8');
  const bloco = (sel: string) => css.slice(css.indexOf(sel), css.indexOf('}', css.indexOf(sel)));
  const kebab = (k: string) => '--' + k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()).replace('text2', 'text-2');
  for (const [k, v] of Object.entries(dark)) expect(bloco(':root, .dark')).toContain(`${kebab(k)}: ${v}`);
  for (const [k, v] of Object.entries(light)) expect(bloco('.light')).toContain(`${kebab(k)}: ${v}`);
});
