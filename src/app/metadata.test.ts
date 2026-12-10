import raw from '../../content.json';

vi.mock('next/font/google', () => ({
  IBM_Plex_Sans: () => ({ variable: 'font-plex' }),
  JetBrains_Mono: () => ({ variable: 'font-jbm' }),
}));

test('metadata: título, descrição = headline EN, metadataBase e Open Graph', async () => {
  const { metadata } = await import('./layout');
  expect(metadata.title).toBe('Caio Caminha — Data Engineer');
  expect(metadata.description).toBe(raw.hero.headline.en);
  expect(String(metadata.metadataBase)).toBe('https://caiocaminha.vercel.app/');
  expect(metadata.openGraph).toMatchObject({ title: 'Caio Caminha — Data Engineer', description: raw.hero.headline.en, url: '/' });
  expect(metadata.twitter).toMatchObject({ card: 'summary_large_image' });
});

test('opengraph-image: 1200×630 PNG com texto alternativo', async () => {
  const og = await import('./opengraph-image');
  expect(og.size).toEqual({ width: 1200, height: 630 });
  expect(og.contentType).toBe('image/png');
  expect(og.alt).toMatch(/Caio Nascimento Caminha/);
  expect(typeof og.default).toBe('function');
});
