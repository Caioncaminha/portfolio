import { render, screen, waitFor } from '@testing-library/react';
import { LanguageProvider } from '@/context/language-context';
import { Footer } from '@/components/layout/Footer';

function renderIn(lang: 'en' | 'pt') {
  localStorage.setItem('language', lang);
  return render(<LanguageProvider><Footer /></LanguageProvider>);
}

test('rodapé credita a música com link para o artista', () => {
  renderIn('en');
  expect(screen.getByText(/Music:/)).toHaveTextContent('Music: HoliznaCC0 (CC0)');
  expect(screen.getByRole('link', { name: 'HoliznaCC0' })).toHaveAttribute('href', 'https://freemusicarchive.org/music/holiznacc0/');
});

test('rodapé em português diz Música', async () => {
  renderIn('pt');
  await waitFor(() => expect(screen.getByText(/Música:/)).toBeInTheDocument());
});

test('rodapé termina a linha do pipeline em DAG run · success', () => {
  renderIn('en');
  expect(screen.getByText('DAG run · success')).toBeInTheDocument();
});
