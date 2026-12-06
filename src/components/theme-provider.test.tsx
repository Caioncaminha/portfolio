import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SiteThemeProvider } from './theme-provider';
import { ThemeToggle } from './ui/theme-toggle';
import { setColorScheme } from '@/test/media';

test('primeira visita é escura mesmo com sistema claro', async () => {
  setColorScheme('light'); localStorage.clear();
  render(<SiteThemeProvider><span /></SiteThemeProvider>);
  await waitFor(() => expect(document.documentElement).toHaveClass('dark'));
});

test('alternar salva o tema claro', async () => {
  render(<SiteThemeProvider><ThemeToggle labels={{ toLight: 'Light theme', toDark: 'Dark theme' }} /></SiteThemeProvider>);
  await userEvent.click(await screen.findByRole('button', { name: 'Light theme' }));
  await waitFor(() => expect(localStorage.getItem('theme')).toBe('light'));
});
