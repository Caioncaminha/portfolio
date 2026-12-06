import { initialPlayerState, playerReducer, loadPrefs, savePrefs, type PlayerState } from '@/lib/player';

const s0: PlayerState = initialPlayerState();

test('estado inicial: fechado, pausado, faixa 0, volume 0.5, sem mudo', () => {
  expect(s0).toEqual({ open: false, playing: false, track: 0, volume: 0.5, muted: false });
  expect(initialPlayerState({ volume: 0.2, muted: true })).toMatchObject({ volume: 0.2, muted: true, playing: false });
});

test('next avança e na última faixa volta à 0', () => {
  expect(playerReducer(s0, { type: 'next', total: 3 }).track).toBe(1);
  expect(playerReducer({ ...s0, track: 2 }, { type: 'next', total: 3 }).track).toBe(0);
});

test('setVolume limita a [0, 1]', () => {
  expect(playerReducer(s0, { type: 'setVolume', volume: 1.7 }).volume).toBe(1);
  expect(playerReducer(s0, { type: 'setVolume', volume: -0.3 }).volume).toBe(0);
  expect(playerReducer(s0, { type: 'setVolume', volume: 0.35 }).volume).toBe(0.35);
});

test('toggleMute alterna; play/pause; toggleOpen/close', () => {
  const m = playerReducer(s0, { type: 'toggleMute' });
  expect(m.muted).toBe(true);
  expect(playerReducer(m, { type: 'toggleMute' }).muted).toBe(false);
  expect(playerReducer(s0, { type: 'play' }).playing).toBe(true);
  expect(playerReducer({ ...s0, playing: true }, { type: 'pause' }).playing).toBe(false);
  expect(playerReducer(s0, { type: 'toggleOpen' }).open).toBe(true);
  expect(playerReducer({ ...s0, open: true }, { type: 'close' }).open).toBe(false);
});

test('loadPrefs: JSON inválido ou valores fora do formato → null', () => {
  localStorage.setItem('lofi-prefs', '{oops');
  expect(loadPrefs(localStorage)).toBeNull();
  localStorage.setItem('lofi-prefs', JSON.stringify({ volume: 'alto', muted: false }));
  expect(loadPrefs(localStorage)).toBeNull();
  localStorage.removeItem('lofi-prefs');
  expect(loadPrefs(localStorage)).toBeNull();
});

test('savePrefs grava só volume e mudo, nunca playing', () => {
  savePrefs(localStorage, { ...s0, playing: true, volume: 0.3, muted: true } as never);
  expect(JSON.parse(localStorage.getItem('lofi-prefs')!)).toEqual({ volume: 0.3, muted: true });
  expect(loadPrefs(localStorage)).toEqual({ volume: 0.3, muted: true });
});
