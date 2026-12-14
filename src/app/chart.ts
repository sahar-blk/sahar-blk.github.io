/** Bougie du graphique décoratif du haut de page, en coordonnées SVG. */
export interface Candle {
  x: number;
  bodyY: number;
  bodyH: number;
  high: number;
  low: number;
  up: boolean;
}

export interface Chart {
  width: number;
  height: number;
  candleWidth: number;
  candles: Candle[];
  grid: number[];
}

const round = (value: number) => Math.round(value * 10) / 10;

/**
 * Graphique en chandeliers purement décoratif (aucune donnée réelle), calculé à partir d'une graine fixe :
 * le même dessin à chaque visite, avec une tendance haussière.
 */
export function makeChart(count = 96, width = 1440, height = 170, seed = 2508): Chart {
  let state = seed >>> 0;
  const random = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const series: { open: number; close: number; high: number; low: number }[] = [];
  let price = 100;
  for (let i = 0; i < count; i++) {
    const open = price;
    const close = open + (random() - 0.42) * 7;
    series.push({
      open,
      close,
      high: Math.max(open, close) + random() * 3,
      low: Math.min(open, close) - random() * 3,
    });
    price = close;
  }

  const min = Math.min(...series.map((candle) => candle.low));
  const max = Math.max(...series.map((candle) => candle.high));
  const padding = 12;
  const y = (value: number) => height - padding - ((value - min) / (max - min)) * (height - padding * 2);
  const step = width / count;

  return {
    width,
    height,
    candleWidth: round(step * 0.6),
    candles: series.map((candle, index) => {
      const top = y(Math.max(candle.open, candle.close));
      const bottom = y(Math.min(candle.open, candle.close));
      return {
        x: round(step * index + step / 2),
        bodyY: round(top),
        bodyH: round(Math.max(bottom - top, 1.5)),
        high: round(y(candle.high)),
        low: round(y(candle.low)),
        up: candle.close >= candle.open,
      };
    }),
    grid: [0.25, 0.5, 0.75].map((fraction) => round(height * fraction)),
  };
}
