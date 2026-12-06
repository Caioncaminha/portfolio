import { render, screen, within, waitFor } from '@testing-library/react';
import { LanguageProvider } from '@/context/language-context';
import { Hero } from '@/components/sections/Hero';
import { Impact } from '@/components/sections/Impact';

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
