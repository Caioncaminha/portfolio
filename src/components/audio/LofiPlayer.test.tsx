import { render, screen, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LofiPlayer } from '@/components/audio/LofiPlayer';
import type { Track } from '@/types/content';

const t: Track[] = [
  { title: 'Um', artist: 'A', src: '/audio/um.mp3', license: 'CC0' },
  { title: 'Dois', artist: 'B', src: '/audio/dois.mp3', license: 'CC0' },
];
const l = { player: 'Lo-fi player', play: 'Play', pause: 'Pause', next: 'Next track', volume: 'Volume', mute: 'Mute', unmute: 'Unmute' };

let play: ReturnType<typeof vi.fn>;
let pause: ReturnType<typeof vi.fn>;
beforeEach(() => {
  play = vi.fn().mockResolvedValue(undefined);
  pause = vi.fn();
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(play as never);
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(pause as never);
});
afterEach(() => vi.restoreAllMocks());

const audio = () => document.querySelector('audio')!;

test('não toca sozinho', () => {
  render(<LofiPlayer tracks={t} labels={l} />);
  expect(play).not.toHaveBeenCalled();
  expect(audio()).toHaveAttribute('preload', 'none');
  expect(document.querySelectorAll('audio')).toHaveLength(1);
});

test('play toca e vira pause', async () => {
  const user = userEvent.setup();
  render(<LofiPlayer tracks={t} labels={l} />);
  await user.click(screen.getByRole('button', { name: l.player }));
  await user.click(screen.getByRole('button', { name: l.play }));
  expect(play).toHaveBeenCalledTimes(1);
  expect(await screen.findByRole('button', { name: l.pause })).toBeInTheDocument();
});

test('play bloqueado volta para pausado', async () => {
  play.mockRejectedValueOnce(new DOMException('blocked', 'NotAllowedError'));
  const user = userEvent.setup();
  render(<LofiPlayer tracks={t} labels={l} />);
  await user.click(screen.getByRole('button', { name: l.player }));
  await user.click(screen.getByRole('button', { name: l.play }));
  expect(await screen.findByRole('button', { name: l.play })).toBeInTheDocument();
});

test('próxima faixa durante o carregamento continua tocando (AbortError do play anterior)', async () => {
  let rejeitar!: (e: unknown) => void;
  play.mockImplementationOnce(() => new Promise((_, r) => { rejeitar = r; }));
  const user = userEvent.setup();
  render(<LofiPlayer tracks={t} labels={l} />);
  await user.click(screen.getByRole('button', { name: l.player }));
  await user.click(screen.getByRole('button', { name: l.play }));
  await user.click(screen.getByRole('button', { name: l.next }));
  await act(async () => rejeitar(new DOMException('interrupted by a new load request', 'AbortError')));
  expect(screen.getByRole('button', { name: l.pause })).toBeInTheDocument();
});

test('erro no áudio volta para pausado', async () => {
  const user = userEvent.setup();
  render(<LofiPlayer tracks={t} labels={l} />);
  await user.click(screen.getByRole('button', { name: l.player }));
  await user.click(screen.getByRole('button', { name: l.play }));
  await screen.findByRole('button', { name: l.pause });
  fireEvent.error(audio());
  expect(await screen.findByRole('button', { name: l.play })).toBeInTheDocument();
});

test('Esc fecha e devolve o foco', async () => {
  const user = userEvent.setup();
  render(<LofiPlayer tracks={t} labels={l} />);
  const trigger = screen.getByRole('button', { name: l.player });
  trigger.focus();
  await user.keyboard('{Enter}');
  expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await user.keyboard('{Escape}');
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  expect(trigger).toHaveFocus();
});

test('clique fora fecha', async () => {
  const user = userEvent.setup();
  render(<div><p>fora</p><LofiPlayer tracks={t} labels={l} /></div>);
  const trigger = screen.getByRole('button', { name: l.player });
  await user.click(trigger);
  expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await user.click(screen.getByText('fora'));
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

test('volume e mudo persistem, tocando não', async () => {
  const user = userEvent.setup();
  const { unmount } = render(<LofiPlayer tracks={t} labels={l} />);
  await user.click(screen.getByRole('button', { name: l.player }));
  fireEvent.change(screen.getByRole('slider', { name: l.volume }), { target: { value: '0.2' } });
  await user.click(screen.getByRole('button', { name: l.mute }));
  await user.click(screen.getByRole('button', { name: l.play }));
  unmount();
  play.mockClear();
  render(<LofiPlayer tracks={t} labels={l} />);
  expect(play).not.toHaveBeenCalled();
  expect(audio().volume).toBeCloseTo(0.2);
  expect(audio().muted).toBe(true);
  await user.click(screen.getByRole('button', { name: l.player }));
  expect(screen.getByRole('slider', { name: l.volume })).toHaveValue('0.2');
  expect(screen.getByRole('button', { name: l.unmute })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: l.play })).toBeInTheDocument();
});

test('próxima troca o src e dá a volta', async () => {
  const user = userEvent.setup();
  render(<LofiPlayer tracks={t} labels={l} />);
  expect(audio().getAttribute('src')).toBe(t[0].src);
  await user.click(screen.getByRole('button', { name: l.player }));
  await user.click(screen.getByRole('button', { name: l.next }));
  expect(audio().getAttribute('src')).toBe(t[1].src);
  await user.click(screen.getByRole('button', { name: l.next }));
  expect(audio().getAttribute('src')).toBe(t[0].src);
});

test('ended passa para a próxima e continua tocando', async () => {
  const user = userEvent.setup();
  render(<LofiPlayer tracks={t} labels={l} />);
  await user.click(screen.getByRole('button', { name: l.player }));
  await user.click(screen.getByRole('button', { name: l.play }));
  await screen.findByRole('button', { name: l.pause });
  fireEvent.ended(audio());
  expect(audio().getAttribute('src')).toBe(t[1].src);
  await vi.waitFor(() => expect(play).toHaveBeenCalledTimes(2));
  expect(screen.getByRole('button', { name: l.pause })).toBeInTheDocument();
});

test('sem faixas não renderiza', () => {
  const { container } = render(<LofiPlayer tracks={[]} labels={l} />);
  expect(container).toBeEmptyDOMElement();
});
