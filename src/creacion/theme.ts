export const STAGE_W = 1280;
export const STAGE_H = 720;

export const C = {
  navy: "#0A1733",
  night: "#071427",
  night2: "#0E2A4E",
  ink: "#101828",
  white: "#FFFFFF",
  cream: "#FFF6E3",
  sand: "#FFD98A",
  gold: "#FFC53D",
  goldDeep: "#C97A00",
  coral: "#FF6B6B",
  pink: "#FF9CC0",
  lime: "#8BE05A",
  green: "#3FA34D",
  greenDark: "#237A45",
  teal: "#31D6C4",
  sky: "#54C8FF",
  blue: "#2D8CF0",
  purple: "#8A6CFF",
  brown: "#8C5A32",
} as const;

export const FONT = {
  display: "Fredoka",
  body: "Nunito",
  chunky: "Baloo2",
} as const;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** ruido determinista (no usar Math.random: cada frame debe ser igual) */
export const rnd = (i: number, seed = 1) => {
  const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const pick = <T,>(arr: readonly T[], i: number, seed = 1): T =>
  arr[Math.floor(rnd(i, seed) * arr.length) % arr.length];
