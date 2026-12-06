// Paletas Tokyo Night (escura) e Tokyo Night Day escurecida (clara). Fonte: design, seção 6.
// `muted` é só decoração; todo token de texto passa 4,5:1 sobre bg, bgDeep e surface (tokens.test.ts).
export type Cor =
  | 'bg' | 'bgDeep' | 'surface' | 'border' | 'text' | 'text2' | 'muted'
  | 'blue' | 'cyan' | 'purple' | 'green' | 'bronze' | 'silver' | 'gold';
export type Paleta = Record<Cor, string>;

export const dark: Paleta = {
  bg: '#1a1b26', bgDeep: '#16161e', surface: '#24283b', border: '#292e42', text: '#c0caf5',
  text2: '#8f99c5', muted: '#565f89', blue: '#7aa2f7', cyan: '#7dcfff', purple: '#bb9af7',
  green: '#9ece6a', bronze: '#ff9e64', silver: '#a9b1d6', gold: '#e0af68',
};

export const light: Paleta = {
  bg: '#e1e2e7', bgDeep: '#d0d5e3', surface: '#eceef3', border: '#c4c8da', text: '#233d7a',
  text2: '#495992', muted: '#848cb5', blue: '#1359b7', cyan: '#006485', purple: '#761bec',
  green: '#4b6431', bronze: '#8d4900', silver: '#52596e', gold: '#715832',
};

function luminancia(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Razão de contraste WCAG 2.x entre duas cores #rrggbb. */
export function contraste(a: string, b: string): number {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
