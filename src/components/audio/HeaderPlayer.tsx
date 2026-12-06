'use client';

import { useLanguage } from '@/context/language-context';
import { LofiPlayer } from '@/components/audio/LofiPlayer';

/** Liga o player ao conteúdo (faixas) e aos rótulos do idioma atual. */
export function HeaderPlayer() {
  const { raw, dict } = useLanguage();
  const u = dict.ui;
  return (
    <LofiPlayer
      tracks={raw.audio.tracks}
      labels={{ player: u.player, play: u.play, pause: u.pause, next: u.next, volume: u.volume, mute: u.mute, unmute: u.unmute }}
    />
  );
}
