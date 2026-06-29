export interface FeatureInput {
  period: number;     // days
  depth: number;      // ppm
  duration: number;   // hrs
  impact: number;
  radius: number;     // earth radii
  teq: number;        // K
  insol: number;
  steff: number;      // K
}

export type Verdict = "CONFIRMED" | "CANDIDATE" | "FALSE POSITIVE";

export interface PredictionResult {
  probability: number;
  verdict: Verdict;
  contributions: { name: string; value: number }[];
}

function bell(x: number, lo: number, hi: number): number {
  if (x <= 0) return 0;
  if (x < lo) return Math.max(0, x / lo);
  if (x > hi) return Math.max(0, 1 - (x - hi) / (hi * 2));
  return 1;
}

export function predict(f: FeatureInput): PredictionResult {
  const depthScore = bell(f.depth, 200, 15000);
  const periodScore = bell(f.period, 1, 400);
  const impactScore = Math.max(0, 1 - Math.max(0, f.impact) / 0.9);
  const radiusScore = f.radius > 0 && f.radius < 16 ? 1 - Math.min(1, f.radius / 25) : 0.1;
  const durationScore = bell(f.duration, 0.8, 14);
  const teqScore = bell(f.teq, 100, 2500);
  const insolScore = bell(f.insol, 0.05, 2200);
  const steffScore = bell(f.steff, 3500, 7500);

  const weighted =
    depthScore * 0.22 +
    periodScore * 0.18 +
    impactScore * 0.18 +
    radiusScore * 0.14 +
    durationScore * 0.1 +
    teqScore * 0.06 +
    insolScore * 0.06 +
    steffScore * 0.06;

  const probability = Math.max(0, Math.min(1, weighted));
  const verdict: Verdict =
    probability >= 0.7 ? "CONFIRMED" : probability >= 0.4 ? "CANDIDATE" : "FALSE POSITIVE";

  const contributions = [
    { name: "Transit Depth", value: depthScore },
    { name: "Orbital Period", value: periodScore },
    { name: "Impact Parameter", value: impactScore },
    { name: "Planet Radius", value: radiusScore },
    { name: "Transit Duration", value: durationScore },
    { name: "Equilibrium Temp", value: teqScore },
    { name: "Insolation Flux", value: insolScore },
    { name: "Stellar Temp", value: steffScore },
  ].sort((a, b) => b.value - a.value);

  return { probability, verdict, contributions };
}

export const PRESETS: Record<string, FeatureInput> = {
  "Kepler-22b": { period: 289.86, depth: 492, duration: 7.4, impact: 0.16, radius: 2.38, teq: 262, insol: 1.1, steff: 5518 },
  "Hot Jupiter": { period: 1.7, depth: 21000, duration: 2.1, impact: 0.4, radius: 15, teq: 2100, insol: 2400, steff: 6100 },
  "False Positive": { period: 0.49, depth: 85, duration: 1.2, impact: 0.95, radius: 1.1, teq: 1900, insol: 1200, steff: 5800 },
};

export const FIELDS: { key: keyof FeatureInput; label: string; unit?: string; step?: number }[] = [
  { key: "period", label: "Orbital Period", unit: "days", step: 0.01 },
  { key: "depth", label: "Transit Depth", unit: "ppm", step: 1 },
  { key: "duration", label: "Transit Duration", unit: "hrs", step: 0.1 },
  { key: "impact", label: "Impact Parameter", step: 0.01 },
  { key: "radius", label: "Planet Radius", unit: "R⊕", step: 0.01 },
  { key: "teq", label: "Equilibrium Temp", unit: "K", step: 1 },
  { key: "insol", label: "Insolation Flux", step: 0.1 },
  { key: "steff", label: "Stellar Temp", unit: "K", step: 1 },
];

export function verdictColor(v: Verdict): string {
  if (v === "CONFIRMED") return "#2DFFB0";
  if (v === "CANDIDATE") return "#FFC857";
  return "#FF5C7A";
}