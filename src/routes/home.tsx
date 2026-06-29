import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { LightCurve } from "@/components/LightCurve";
import { Star, CheckCircle2, Activity, Target, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/home")({
  head: () => ({
    meta: [
      { title: "Mission Control · ExoDetect" },
      { name: "description", content: "Live exoplanet detection mission console — stats, light curves, and recent classifications." },
      { property: "og:title", content: "Mission Control · ExoDetect" },
      { property: "og:description", content: "Detecting worlds beyond our Sun." },
    ],
  }),
  component: HomePage,
});

const STATS = [
  { label: "Stars Tracked", value: "9,564", icon: Star, color: "#00E5FF" },
  { label: "Confirmed Planets", value: "2,293", icon: CheckCircle2, color: "#2DFFB0" },
  { label: "Model Accuracy", value: "92.1%", icon: Target, color: "#FFC857" },
  { label: "Recall", value: "0.87", icon: Activity, color: "#1B6FE0" },
];

const RECENT = [
  { id: "KOI-7016.01", name: "Kepler-452 b", verdict: "CONFIRMED", color: "#2DFFB0", period: "384.84d" },
  { id: "KOI-4878.01", name: "Kepler-1638 b", verdict: "CONFIRMED", color: "#2DFFB0", period: "259.34d" },
  { id: "KOI-3010.01", name: "—", verdict: "CANDIDATE", color: "#FFC857", period: "60.87d" },
  { id: "KOI-2842.02", name: "—", verdict: "CANDIDATE", color: "#FFC857", period: "12.16d" },
  { id: "KOI-1843.03", name: "—", verdict: "FALSE POSITIVE", color: "#FF5C7A", period: "4.19d" },
  { id: "KOI-0701.04", name: "Kepler-62 f", verdict: "CONFIRMED", color: "#2DFFB0", period: "267.29d" },
  { id: "KOI-5856.01", name: "—", verdict: "FALSE POSITIVE", color: "#FF5C7A", period: "1.82d" },
];

function HomePage() {
  return (
    <AppShell>
      <section className="relative overflow-hidden glass-panel hud-corners p-8 sm:p-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan-hud">
          ▸ Mission Status · Operational
        </div>
        <h1 className="mt-3 font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">
          DETECTING WORLDS <br />
          <span className="neon-text">BEYOND OUR SUN</span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          A real-time AI console that classifies Kepler transit signals using an ensemble model trained
          on thousands of confirmed and false-positive observations.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/detect" className="neon-btn inline-flex items-center gap-2">
            Open Detector <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/catalog"
            className="rounded-md border border-cyan-hud/30 px-5 py-2.5 font-display text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:border-cyan-hud hover:text-cyan-hud"
          >
            Browse Catalog
          </Link>
        </div>
      </section>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="glass-panel relative overflow-hidden p-5">
            <span className="absolute left-0 top-0 h-full w-1" style={{ background: s.color, boxShadow: `0 0 18px ${s.color}` }} />
            <div className="flex items-center justify-between">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{s.label}</div>
              <s.icon className="h-4 w-4" style={{ color: s.color }} />
            </div>
            <div className="mt-3 font-display text-3xl font-bold" style={{ color: s.color, textShadow: `0 0 14px ${s.color}55` }}>
              {s.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="glass-panel hud-corners lg:col-span-2 p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-hud">▸ Live Telemetry</div>
              <h3 className="font-display text-xl font-bold">KOI-7016 · Light Curve</h3>
            </div>
            <span className="rounded-full border border-cyan-hud/30 bg-cyan-hud/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan-hud">
              LIVE
            </span>
          </div>
          <div className="overflow-hidden rounded-md border border-cyan-hud/20">
            <LightCurve width={760} height={260} depth={1800} duration={5} />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3 font-mono text-[11px] text-muted-foreground">
            <div><span className="text-cyan-hud">FLUX:</span> 0.9982 ± 0.0004</div>
            <div><span className="text-cyan-hud">DEPTH:</span> 1,800 ppm</div>
            <div><span className="text-cyan-hud">PERIOD:</span> 384.84 d</div>
          </div>
        </div>

        <div className="glass-panel p-5">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-hud">▸ Recent Detections</div>
          <ul className="divide-y divide-cyan-hud/10">
            {RECENT.map((r) => (
              <li key={r.id} className="flex items-center justify-between py-2.5">
                <div>
                  <div className="font-mono text-xs text-foreground">{r.id}</div>
                  <div className="font-display text-[10px] uppercase tracking-widest text-muted-foreground">
                    {r.name} · {r.period}
                  </div>
                </div>
                <span
                  className="rounded-full px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.15em]"
                  style={{
                    color: r.color,
                    background: `${r.color}1a`,
                    border: `1px solid ${r.color}55`,
                  }}
                >
                  {r.verdict}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppShell>
  );
}