import ProjectPage, { generateMetadata } from './page';

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

test('página de projeto tem título, descrição e URL próprios (revisão final)', async () => {
  const m = await generateMetadata(params('retail-pipelines'));
  expect(m.title).toBe('Modernizing data pipelines end to end — Caio Caminha');
  expect(m.description).toMatch(/\S/);
  expect(m.alternates?.canonical).toBe('/projects/retail-pipelines');
  expect(m.openGraph).toMatchObject({ title: m.title, description: m.description, url: '/projects/retail-pipelines' });
  // O openGraph do filho substitui o da raiz: sem isto a página sai sem og:image.
  expect(m.openGraph).toMatchObject({ images: [{ url: '/opengraph-image', width: 1200, height: 630 }] });
});

test('slug inexistente responde 404 (revisão final)', async () => {
  await expect(ProjectPage(params('silent-inflation'))).rejects.toMatchObject({ digest: expect.stringContaining('404') });
});
