'use client';

import { useEffect, useReducer, useRef } from 'react';
import { LuMusic, LuPause, LuPlay, LuSkipForward, LuVolume2, LuVolumeX } from 'react-icons/lu';
import { initialPlayerState, loadPrefs, playerReducer, savePrefs } from '@/lib/player';
import type { Track } from '@/types/content';

export type PlayerLabels = {
  player: string; play: string; pause: string; next: string; volume: string; mute: string; unmute: string;
};

const iconButton =
  'inline-flex size-9 items-center justify-center rounded-md text-text transition-colors hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-blue';

export function LofiPlayer({ tracks, labels }: { tracks: Track[]; labels: PlayerLabels }) {
  if (tracks.length === 0) return null;
  return <Player tracks={tracks} labels={labels} />;
}

function Player({ tracks, labels }: { tracks: Track[]; labels: PlayerLabels }) {
  const [s, dispatch] = useReducer(playerReducer, null, () =>
    initialPlayerState(typeof window === 'undefined' ? null : loadPrefs(localStorage)),
  );
  const audio = useRef<HTMLAudioElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const current = tracks[s.track % tracks.length];

  // Toca só depois de um clique; play() rejeitado (autoplay bloqueado, arquivo ruim) volta para pausado.
  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    if (!s.playing) { el.pause(); return; }
    // AbortError = o play() anterior foi interrompido pela troca de faixa; o novo play() segue valendo.
    el.play()?.catch((e) => { if (e?.name !== 'AbortError') dispatch({ type: 'pause' }); });
  }, [s.playing, s.track]);

  useEffect(() => {
    const el = audio.current;
    if (el) { el.volume = s.volume; el.muted = s.muted; }
    savePrefs(localStorage, { volume: s.volume, muted: s.muted });
  }, [s.volume, s.muted]);

  useEffect(() => {
    if (!s.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      dispatch({ type: 'close' });
      trigger.current?.focus();
    };
    const onPointer = (e: PointerEvent | MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) dispatch({ type: 'close' });
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, [s.open]);

  return (
    <div ref={box} className="relative flex items-center gap-2">
      <audio
        ref={audio}
        src={current.src}
        preload="none"
        onEnded={() => dispatch({ type: 'next', total: tracks.length })}
        onError={() => dispatch({ type: 'pause' })}
      />
      {s.playing && (
        <span className="hidden max-w-[14ch] truncate font-mono text-xs text-text-2 lg:inline">{current.title}</span>
      )}
      <button
        ref={trigger}
        type="button"
        onClick={() => dispatch({ type: 'toggleOpen' })}
        aria-expanded={s.open}
        aria-controls="lofi-panel"
        aria-label={labels.player}
        className={`${iconButton} ${s.playing ? 'text-cyan' : ''}`}
      >
        <LuMusic aria-hidden="true" className="size-[18px]" />
      </button>
      {s.open && (
        <div
          id="lofi-panel"
          role="group"
          aria-label={labels.player}
          className="absolute right-0 top-full z-50 mt-2 w-64 rounded-lg border border-border bg-surface p-3 shadow-lg shadow-black/20"
        >
          <p className="truncate text-sm text-text">{current.title}</p>
          <p className="truncate font-mono text-xs text-text-2">{current.artist}</p>
          <div className="mt-3 flex items-center gap-1">
            <button
              type="button"
              onClick={() => dispatch({ type: s.playing ? 'pause' : 'play' })}
              aria-label={s.playing ? labels.pause : labels.play}
              className={iconButton}
            >
              {s.playing ? <LuPause aria-hidden="true" /> : <LuPlay aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => dispatch({ type: 'next', total: tracks.length })} aria-label={labels.next} className={iconButton}>
              <LuSkipForward aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => dispatch({ type: 'toggleMute' })}
              aria-label={s.muted ? labels.unmute : labels.mute}
              className={iconButton}
            >
              {s.muted ? <LuVolumeX aria-hidden="true" /> : <LuVolume2 aria-hidden="true" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={s.volume}
              onChange={(e) => dispatch({ type: 'setVolume', volume: Number(e.target.value) })}
              aria-label={labels.volume}
              className="ml-1 w-full accent-[var(--blue)]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
