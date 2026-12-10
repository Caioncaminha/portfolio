import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SiteThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/context/language-context';
import { SiteHeader } from '@/components/layout/SiteHeader';

let caminho: string | null = null;
vi.mock('next/navigation', async (original) => ({
  ...(await original<typeof import('next/navigation')>()),
  usePathname: () => caminho,
}));
afterEach(() => { caminho = null; });
// No Vitest o next/link resolve para o Link do pages router, que não navega sem roteador;
// o dublê marca quais links do cabeçalho são next/link (navegação no cliente no app router).
vi.mock('next/link', () => ({
  default: ({ href, ...p }: { href: string } & React.ComponentProps<'a'>) => <a data-next-link="" href={href} {...p} />,
}));

function renderHeader(playerSlot?: React.ReactNode) {
  return render(
    <SiteThemeProvider>
      <LanguageProvider>
        <SiteHeader playerSlot={playerSlot} />
      </LanguageProvider>
    </SiteThemeProvider>,
  );
}

test('links das 4 seções e nome apontando para #home', () => {
  renderHeader();
  const nav = screen.getByRole('navigation', { name: 'Primary' });
  expect(within(nav).getAllByRole('link').map((a) => a.getAttribute('href')))
    .toEqual(['#work', '#how-i-build', '#experience', '#contact']);
  expect(screen.getByRole('link', { name: 'Caio Caminha' })).toHaveAttribute('href', '#home');
});

test('menu mobile abre com tema e idioma, e Esc fecha devolvendo o foco', async () => {
  renderHeader();
  const user = userEvent.setup();
  const botao = screen.getByRole('button', { name: 'Open menu' });
  expect(botao).toHaveAttribute('aria-expanded', 'false');
  await user.click(botao);
  const menu = screen.getByRole('navigation', { name: 'Mobile' });
  expect(within(menu).getAllByRole('link')).toHaveLength(4);
  await waitFor(() => expect(within(menu).getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument());
  expect(within(menu).getByRole('button', { name: 'Language: EN' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Open menu' })).toHaveFocus();
});

test('clicar num link do menu mobile fecha o menu', async () => {
  renderHeader();
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Open menu' }));
  await user.click(within(screen.getByRole('navigation', { name: 'Mobile' })).getByRole('link', { name: 'Work' }));
  expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument();
});

test('trocar o idioma troca os rótulos', async () => {
  renderHeader();
  const user = userEvent.setup();
  await user.click(screen.getAllByRole('button', { name: 'Language: EN' })[0]);
  const nav = screen.getByRole('navigation', { name: 'Primary' });
  expect(within(nav).getByRole('link', { name: 'Trabalhos' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Abrir menu' })).toBeInTheDocument();
});

test('playerSlot aparece no cabeçalho', () => {
  renderHeader(<button type="button">player</button>);
  expect(screen.getAllByRole('button', { name: 'player' }).length).toBeGreaterThan(0);
});

test('fora da home, links do cabeçalho são next/link: navegação no cliente, a música não para (revisão final)', () => {
  caminho = '/projects/retail-pipelines';
  renderHeader();
  const links = [...within(screen.getByRole('navigation', { name: 'Primary' })).getAllByRole('link'), screen.getByRole('link', { name: 'Caio Caminha' })];
  expect(links.map((a) => a.getAttribute('href'))).toEqual(['/#work', '/#how-i-build', '/#experience', '/#contact', '/#home']);
  for (const a of links) expect(a).toHaveAttribute('data-next-link');
});
