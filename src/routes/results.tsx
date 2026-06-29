import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Gauge } from "@/components/Gauge";
import { LightCurve } from "@/components/LightCurve";
import { FIELDS, PRESETS, predict, verdictColor, type FeatureInput, type PredictionResult } from "@/lib/predict";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Detection Report · ExoDetect" },
      { name: "description", content: "Full classification report — confidence gauge, transit light curve, and model metrics." },
      { property: "og:title", content: "Detection Report · ExoDetect" },
      { property: "og:description", content: "Detailed AI exoplanet classification breakdown." },
    ],
  }),
  component: ResultsPage,
});

const METRICS = [
  { label: "Accuracy", value: "0.921" },
  { label: "ROC-AUC", value: "0.890" },
  { label: "Recall", value: "0.872" },
  { label: "Trees", value: "500" },
];

function ResultsPage() {
  const [data, setData] = useState<{ input: FeatureInput; result: PredictionResult } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("exo_last");
      if (raw) {
        const parsed = JSON.parse(raw);
        setData({ input: parsed.input, result: parsed.result });
        return;
      }
    } catch { /* noop */ }
    const input = PRESETS["Kepler-22b"];
    setData({ input, result: predict(input) });
  }, []);

  if (!data) return <AppShell><div className="p-10 text-center text-muted-foreground">Loading report…</div></AppShell>;
  const { input, result } = data;
  const color = verdictColor(result.verdict);

  return (
    <AppShell>
      <div className="mb-6 flex items-end justify-between flex-wrap gap-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan-hud">▸ Detection Report</div>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight">CLASSIFICATION ARCHIVE</h1>
        </div>
        <Link to="/detect" className="rounded-md border border-cyan-hud/30 px-4 py-2 font-display text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:border-cyan-hud hover:text-cyan-hud">
          ◂ New Detection
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="glass-panel hud-corners p-6 lg:col-span-1 flex flex-col items-center">
          <Gauge value={result.probability} size={240} color={color} label="Confidence" />
          <div
            className="mt-5 rounded-md border px-6 py-2 font-display text-xl font-bold tracking-[0.3em]"
            style={{ color, borderColor: color + "88", background: color + "1a", textShadow: `0 0 14px ${color}` }}
          >
            {result.verdict}
          </div>
          <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Verdict · Model v1.0
          </div>
        </div>

        <div className="glass-panel p-6 lg:col-span-2">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-hud">▸ Input Parameters</div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FIELDS.map((f) => (
              <div key={f.key} className="rounded-md border border-cyan-hud/15 bg-[#02060E]/40 p-3">
                <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  {f.label} {f.unit && <span className="text-cyan-hud/60">[{f.unit}]</span>}
                </div>
                <div className="mt-1 font-mono text-base text-foreground">
                  {Number(input[f.key]).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 glass-panel hud-corners p-6">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-hud">▸ Reconstructed Light Curve</div>
            <h3 className="mt-1 font-display text-xl font-bold">Normalized Stellar Flux vs Time</h3>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Depth {input.depth} ppm · Duration {input.duration} h
          </div>
        </div>
        <div className="overflow-hidden rounded-md border border-cyan-hud/20">
          <LightCurve width={1100} height={280} depth={input.depth} duration={input.duration} showLabel />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {METRICS.map((m) => (
          <div key={m.label} className="glass-panel relative overflow-hidden p-5">
            <span className="absolute left-0 top-0 h-full w-1 bg-cyan-hud" style={{ boxShadow: "0 0 14px #00E5FF" }} />
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{m.label}</div>
            <div className="mt-2 font-display text-3xl font-bold neon-text">{m.value}</div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}