import { renderToString } from 'react-dom/server';
import { render, screen, within, waitFor } from '@testing-library/react';
import { LanguageProvider } from '@/context/language-context';
import { Hero } from '@/components/sections/Hero';
import { Impact } from '@/components/sections/Impact';
import { Work } from '@/components/sections/Work';
import { ProjectView } from '@/app/projects/[slug]/ProjectView';
import ProjectsPage from '@/app/projects/page';
import Home from '@/app/page';
import { HowIBuild } from '@/components/sections/HowIBuild';
import { Experience } from '@/components/sections/Experience';
import { Contact } from '@/components/sections/Contact';
import conteudo from '../../../content.json';
import type { RawContent } from '@/types/content';

function renderIn(lang: 'en' | 'pt', ui: React.ReactNode) {
  localStorage.setItem('language', lang);
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

test('Hero em inglês: nome, cargo, headline, selo e CV em inglês', () => {
  renderIn('en', <Hero />);
  expect(screen.getByRole('heading', { level: 1, name: 'Caio Caminha' })).toBeInTheDocument();
  expect(screen.getByText('Data Engineer')).toBeInTheDocument();
  expect(screen.getByText('I turn messy data into pipelines that are boring, reliable and on time.')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Download CV/ })).toHaveAttribute('href', '/cv/en_curriculo_caio_nascimento_caminha.pdf');
  expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact');
  expect(screen.getByText(/BRT · now running/)).toBeInTheDocument();
  expect(document.getElementById('home')).not.toBeNull();
});

test('Hero em português: headline, cargo e CV em português', async () => {
  renderIn('pt', <Hero />);
  await waitFor(() => expect(screen.getByText('Engenheiro de Dados')).toBeInTheDocument());
  expect(screen.getByText('Transformo dados bagunçados em pipelines chatos, confiáveis e no horário.')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Currículo/ })).toHaveAttribute('href', '/cv/pt_curriculo_caio_nascimento_caminha.pdf');
  expect(screen.getByText('prata')).toBeInTheDocument();
});

test('Impact mostra os 6 valores e rótulos', () => {
  renderIn('en', <Impact />);
  const sec = document.getElementById('impact')!;
  expect(within(sec).getByRole('heading', { level: 2, name: 'Impact' })).toBeInTheDocument();
  for (const v of ['25 bn+', '130 M+', '~2.8 bn', '97%+', '< 30 min', '1.7 bn+']) {
    expect(within(sec).getByText(v)).toBeInTheDocument();
  }
  expect(within(sec).getByText('rows landed per day')).toBeInTheDocument();
});

test('Impact em português usa os valores PT', async () => {
  renderIn('pt', <Impact />);
  await waitFor(() => expect(screen.getByText('~2,8 bi')).toBeInTheDocument());
  expect(screen.getByRole('heading', { level: 2, name: 'Impacto' })).toBeInTheDocument();
});

test('Work: 2 estudos de caso e depois os 3 projetos, cada um com link para a própria página', () => {
  renderIn('en', <Work />);
  const sec = document.getElementById('work')!;
  expect(within(sec).getByRole('heading', { level: 2, name: 'Selected work' })).toBeInTheDocument();
  const hrefs = within(sec).getAllByRole('link').map((a) => a.getAttribute('href'));
  expect(hrefs).toEqual([
    '/projects/retail-pipelines', '/projects/change-detection',
    '/projects/unentel-catalog', '/projects/caminho-livre', '/projects/passa-a-bola',
  ]);
});

test('página de retail-pipelines: org, título, 25 bn+ e ~2.8 bn, voltar para /#work', () => {
  renderIn('en', <ProjectView slug="retail-pipelines" />);
  expect(screen.getByRole('heading', { level: 1, name: 'Modernizing data pipelines end to end' })).toBeInTheDocument();
  expect(screen.getByText('Amicci')).toBeInTheDocument();
  expect(screen.getByText('25 bn+')).toBeInTheDocument();
  expect(screen.getByText('~2.8 bn')).toBeInTheDocument();
  for (const a of screen.getAllByRole('link', { name: /Back to work/ })) expect(a).toHaveAttribute('href', '/#work');
});

test('página do projeto em português usa os valores PT', async () => {
  renderIn('pt', <ProjectView slug="retail-pipelines" />);
  await waitFor(() => expect(screen.getByText('25 bi+')).toBeInTheDocument());
  expect(screen.getByText('~2,8 bi')).toBeInTheDocument();
});

test('estudo de caso silent-inflation saiu (pedido do Caio, 2026-12-09)', () => {
  renderIn('en', <ProjectView slug="silent-inflation" />);
  expect(screen.getByRole('heading', { level: 1, name: 'Project not found' })).toBeInTheDocument();
});

test('slug inexistente mostra a mensagem de não encontrado', () => {
  renderIn('en', <ProjectView slug="nao-existe" />);
  expect(screen.getByRole('heading', { level: 1, name: 'Project not found' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Back to work/ })).toHaveAttribute('href', '/#work');
});

test('/projects redireciona para /#work', () => {
  try {
    ProjectsPage();
  } catch (e) {
    expect((e as { digest?: string }).digest).toContain('/#work');
    return;
  }
  throw new Error('não redirecionou');
});

test('home tem as 6 seções na ordem dos IDs', () => {
  renderIn('en', <Home />);
  const ids = [...document.querySelectorAll('section[id]')].map((s) => s.id);
  expect(ids).toEqual(['home', 'impact', 'work', 'how-i-build', 'experience', 'contact']);
});

const diagramas = (conteudo as RawContent).howIBuild.diagrams;

test('HowIBuild em inglês mostra os 2 diagramas com src e alt em inglês', () => {
  renderIn('en', <HowIBuild />);
  const sec = document.getElementById('how-i-build')!;
  expect(within(sec).getByRole('heading', { level: 2, name: 'How I build' })).toBeInTheDocument();
  for (const d of diagramas) {
    const img = within(sec).getByAltText(d.alt.en);
    expect(decodeURIComponent(img.getAttribute('src')!)).toContain(d.src.en);
  }
  expect(within(sec).getByText('BigQuery')).toBeInTheDocument();
});

test('HowIBuild em português usa src e alt do português', async () => {
  renderIn('pt', <HowIBuild />);
  const sec = document.getElementById('how-i-build')!;
  await waitFor(() => expect(within(sec).getByAltText(diagramas[0].alt.pt)).toBeInTheDocument());
  for (const d of diagramas) {
    expect(decodeURIComponent(within(sec).getByAltText(d.alt.pt).getAttribute('src')!)).toContain(d.src.pt);
  }
});

test('Experience: resumo, cargo na Amicci, linha do tempo e formação', () => {
  renderIn('en', <Experience />);
  const sec = document.getElementById('experience')!;
  expect(within(sec).getByText(/^Data engineer in São Paulo\./)).toBeInTheDocument();
  expect(within(sec).getByRole('heading', { level: 3, name: /^Data Engineer Intern · Amicci/ })).toBeInTheDocument();
  const empresas = within(sec).getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
  expect(empresas.slice(0, 3)).toEqual([
    expect.stringContaining('Data Engineer Intern'),
    expect.stringContaining('Pre-Sales & Lead Developer'),
    expect.stringContaining('Technical Leader'),
  ]);
  expect(within(sec).getByText("Bachelor's Degree in Software Engineering")).toBeInTheDocument();
});

test('Contact: e-mail, LinkedIn, GitHub e os 2 CVs', () => {
  renderIn('en', <Contact />);
  const sec = document.getElementById('contact')!;
  expect(within(sec).getByRole('link', { name: 'caioncaminha@gmail.com' })).toHaveAttribute('href', 'mailto:caioncaminha@gmail.com');
  expect(within(sec).getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', 'https://linkedin.com/in/caionascimentocaminha');
  expect(within(sec).getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', 'https://github.com/Caioncaminha');
  expect(within(sec).getByRole('link', { name: /CV in English/ })).toHaveAttribute('href', '/cv/en_curriculo_caio_nascimento_caminha.pdf');
  expect(within(sec).getByRole('link', { name: /CV in Portuguese/ })).toHaveAttribute('href', '/cv/pt_curriculo_caio_nascimento_caminha.pdf');
});

test('Hero visível já no HTML do servidor, sem opacity:0 (revisão final)', () => {
  const html = renderToString(<LanguageProvider><Hero /></LanguageProvider>);
  expect(html).toContain('Caio Caminha');
  expect(html).not.toMatch(/(?<![-\w])opacity:\s*0(?![.\d])/);
});
