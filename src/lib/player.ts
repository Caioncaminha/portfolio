export type PlayerState = { open: boolean; playing: boolean; track: number; volume: number; muted: boolean };

export type PlayerAction =
  | { type: 'toggleOpen' }
  | { type: 'close' }
  | { type: 'play' }
  | { type: 'pause' }
  | { type: 'next'; total: number }
  | { type: 'setVolume'; volume: number }
  | { type: 'toggleMute' };

type Prefs = { volume: number; muted: boolean };

const KEY = 'lofi-prefs';

export function initialPlayerState(prefs?: Prefs | null): PlayerState {
  return { open: false, playing: false, track: 0, volume: prefs?.volume ?? 0.5, muted: prefs?.muted ?? false };
}

export function playerReducer(s: PlayerState, a: PlayerAction): PlayerState {
  switch (a.type) {
    case 'toggleOpen': return { ...s, open: !s.open };
    case 'close': return { ...s, open: false };
    case 'play': return { ...s, playing: true };
    case 'pause': return { ...s, playing: false };
    case 'next': return { ...s, track: a.total > 0 ? (s.track + 1) % a.total : 0 };
    case 'setVolume': return { ...s, volume: Math.min(1, Math.max(0, a.volume)) };
    case 'toggleMute': return { ...s, muted: !s.muted };
  }
}

/** Volume e mudo salvos. O estado "tocando" nunca é salvo: recarregar volta em silêncio. */
export function loadPrefs(storage: Storage): Prefs | null {
  try {
    const p = JSON.parse(storage.getItem(KEY) ?? 'null');
    if (typeof p?.volume !== 'number' || typeof p?.muted !== 'boolean') return null;
    return { volume: Math.min(1, Math.max(0, p.volume)), muted: p.muted };
  } catch {
    return null;
  }
}

export function savePrefs(storage: Storage, p: Prefs): void {
  storage.setItem(KEY, JSON.stringify({ volume: p.volume, muted: p.muted }));
}
