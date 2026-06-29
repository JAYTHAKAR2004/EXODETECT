import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Gauge } from "@/components/Gauge";
import { FIELDS, PRESETS, predict, verdictColor, type FeatureInput, type PredictionResult } from "@/lib/predict";
import { Zap, Sparkles } from "lucide-react";

export const Route = createFileRoute("/detect")({
  head: () => ({
    meta: [
      { title: "Detect · ExoDetect" },
      { name: "description", content: "Classify a Kepler transit signal as Confirmed, Candidate, or False Positive in real time." },
      { property: "og:title", content: "Detect · ExoDetect" },
      { property: "og:description", content: "AI exoplanet classifier — enter transit features, get a verdict." },
    ],
  }),
  component: DetectPage,
});

const EMPTY: FeatureInput = { period: 0, depth: 0, duration: 0, impact: 0, radius: 0, teq: 0, insol: 0, steff: 0 };

function DetectPage() {
  const [form, setForm] = useState<FeatureInput>(PRESETS["Kepler-22b"]);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const nav = useNavigate();

  const set = (k: keyof FeatureInput, v: string) =>
    setForm((f) => ({ ...f, [k]: Number(v) || 0 }));

  const classify = () => {
    const r = predict(form);
    setResult(r);
    localStorage.setItem("exo_last", JSON.stringify({ input: form, result: r, at: Date.now() }));
  };

  const goReport = () => {
    if (!result) classify();
    nav({ to: "/results" });
  };

  return (
    <AppShell>
      <div className="mb-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan-hud">▸ Detection Console</div>
        <h1 className="mt-2 font-display text-3xl font-black tracking-tight">CLASSIFY A SIGNAL</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Form */}
        <div className="glass-panel hud-corners p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-hud">▸ Transit Features</div>
            <button onClick={() => setForm(EMPTY)} className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground hover:text-cyan-hud">
              Reset
            </button>
          </div>
          <div className="mb-5 flex flex-wrap gap-2">
            {Object.keys(PRESETS).map((name) => (
              <button
                key={name}
                onClick={() => setForm(PRESETS[name])}
                className="flex items-center gap-1.5 rounded-md border border-cyan-hud/30 bg-cyan-hud/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-cyan-hud transition hover:bg-cyan-hud/15"
              >
                <Sparkles className="h-3 w-3" />
                {name}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <label key={f.key} className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {f.label} {f.unit ? `(${f.unit})` : ""}
                </span>
                <input
                  type="number"
                  step={f.step}
                  value={Number.isFinite(form[f.key]) ? form[f.key] : 0}
                  onChange={(e) => set(f.key, e.target.value)}
                  className="mt-1 w-full rounded-md border border-cyan-hud/25 bg-[#02060E]/60 px-3 py-2 font-mono text-sm text-foreground focus:border-cyan-hud focus:outline-none"
                />
              </label>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <button onClick={classify} className="neon-btn inline-flex items-center gap-2">
              <Zap className="h-4 w-4" /> Classify Signal
            </button>
            <button
              onClick={goReport}
              className="rounded-md border border-cyan-hud/30 px-5 py-2.5 font-display text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:border-cyan-hud hover:text-cyan-hud"
            >
              View Full Report ▸
            </button>
          </div>
        </div>

        {/* Result */}
        <div className="glass-panel hud-corners p-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-hud">▸ Inference Output</div>
          {result ? (
            <>
              <div className="mt-4 flex flex-col items-center">
                <Gauge value={result.probability} color={verdictColor(result.verdict)} label="Confidence" />
                <div
                  className="mt-4 rounded-md border px-6 py-2 font-display text-xl font-bold tracking-[0.3em]"
                  style={{
                    color: verdictColor(result.verdict),
                    borderColor: verdictColor(result.verdict) + "88",
                    background: verdictColor(result.verdict) + "1a",
                    textShadow: `0 0 14px ${verdictColor(result.verdict)}`,
                  }}
                >
                  {result.verdict}
                </div>
              </div>
              <div className="mt-6">
                <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-hud">
                  ▸ Feature Importance
                </div>
                <ul className="space-y-2">
                  {result.contributions.map((c) => (
                    <li key={c.name}>
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="text-foreground/80">{c.name}</span>
                        <span className="text-cyan-hud">{Math.round(c.value * 100)}%</span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-cyan-hud/10">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.max(2, c.value * 100)}%`,
                            background: "linear-gradient(90deg, #00E5FF, #1B6FE0)",
                            boxShadow: "0 0 10px rgba(0,229,255,0.5)",
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <div className="mt-10 flex flex-col items-center text-center">
              <div className="relative grid h-32 w-32 place-items-center">
                <span className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-cyan-hud/50" />
                <span className="absolute inset-4 animate-spin-slow rounded-full border border-cyan-hud/20" style={{ animationDirection: "reverse" }} />
                <Zap className="h-8 w-8 text-cyan-hud" />
              </div>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                Awaiting signal · Enter parameters and classify
              </p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}