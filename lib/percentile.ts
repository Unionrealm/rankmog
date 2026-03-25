/**
 * Normal distribution percentile calculations using Z-score.
 * Uses a polynomial approximation of the error function (erf).
 */

// Abramowitz & Stegun approximation for erf
function erf(x: number): number {
  const sign = x >= 0 ? 1 : -1;
  x = Math.abs(x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const t = 1 / (1 + p * x);
  const y = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return sign * y;
}

/** Compute Z-score */
export function zScore(value: number, mean: number, sd: number): number {
  if (sd === 0) return 0;
  return (value - mean) / sd;
}

/** Convert Z-score to percentile (0–100) */
export function percentileFromZ(z: number): number {
  const pct = 0.5 * (1 + erf(z / Math.sqrt(2)));
  return Math.min(100, Math.max(0, pct * 100));
}

/** Calculate percentile from a raw value given mean and SD */
export function calcPercentile(value: number, mean: number, sd: number): number {
  const z = zScore(value, mean, sd);
  return percentileFromZ(z);
}

/** For inversely-scored metrics (lower is better, e.g. body fat), invert the percentile */
export function calcPercentileInverted(value: number, mean: number, sd: number): number {
  return 100 - calcPercentile(value, mean, sd);
}

/** Get percentile tier label and color */
export function getPercentileTier(percentile: number): {
  label: string;
  color: string;
  bgColor: string;
} {
  if (percentile >= 90) return { label: "ELITE", color: "#00d4ff", bgColor: "rgba(0,212,255,0.1)" };
  if (percentile >= 70) return { label: "ABOVE AVG", color: "#00ff88", bgColor: "rgba(0,255,136,0.1)" };
  if (percentile >= 40) return { label: "AVERAGE", color: "#ffd700", bgColor: "rgba(255,215,0,0.1)" };
  if (percentile >= 20) return { label: "BELOW AVG", color: "#ff8c00", bgColor: "rgba(255,140,0,0.1)" };
  return { label: "LOW", color: "#ff2d2d", bgColor: "rgba(255,45,45,0.1)" };
}

/** Format percentile as "Top X%" or "Bottom X%" string */
export function formatPercentile(percentile: number): string {
  const rounded = Math.round(percentile * 10) / 10;
  if (rounded >= 50) {
    return `Top ${Math.round((100 - rounded) * 10) / 10}%`;
  }
  return `Bottom ${rounded}%`;
}
