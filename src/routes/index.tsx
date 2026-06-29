import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Satellite, KeyRound, User } from "lucide-react";
import { Starfield } from "@/components/Starfield";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ExoDetect · Mission Login" },
      { name: "description", content: "AI-powered exoplanet detection from transit light curves. Team Tech Boost · ISRO BAH 2026." },
      { property: "og:title", content: "ExoDetect · Mission Login" },
      { property: "og:description", content: "Classify Kepler signals as Confirmed, Candidate or False Positive." },
    ],
  }),
  component: LoginPage,
});

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass-panel hud-corners px-5 py-4">
      <div className="font-display text-3xl font-bold neon-text">{value}</div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</div>
    </div>
  );
}

function LoginPage() {
  const [op, setOp] = useState("");
  const [key, setKey] = useState("");
  const nav = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    void key;
    const operator = op.trim() || "COMMANDER";
    localStorage.setItem("exo_operator", operator);
    nav({ to: "/home" });
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <Starfield density={240} />
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 py-12 lg:grid-cols-2">
        <form onSubmit={submit} className="glass-panel hud-corners relative mx-auto w-full max-w-md p-8">
          <div className="mx-auto mb-6 flex flex-col items-center">
            <div className="relative grid h-20 w-20 place-items-center">
              <span className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-cyan-hud/70" />
              <span className="absolute inset-2 animate-spin-slow rounded-full border border-cyan-hud/30" style={{ animationDirection: "reverse" }} />
              <Satellite className="h-7 w-7 text-cyan-hud" style={{ filter: "drop-shadow(0 0 10px #00E5FF)" }} />
            </div>
            <h1 className="mt-4 font-display text-3xl font-black tracking-[0.4em] neon-text">EXODETECT</h1>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Mission Control · Authentication
            </div>
          </div>

          <label className="mb-3 block">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-hud">Operator ID</span>
            <div className="mt-1 flex items-center gap-2 rounded-md border border-cyan-hud/30 bg-[#02060E]/60 px-3 py-2">
              <User className="h-4 w-4 text-cyan-hud/70" />
              <input
                value={op}
                onChange={(e) => setOp(e.target.value)}
                placeholder="e.g. CMDR-VIKRAM"
                className="flex-1 bg-transparent font-mono text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
              />
            </div>
          </label>
          <label className="mb-6 block">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-hud">Access Key</span>
            <div className="mt-1 flex items-center gap-2 rounded-md border border-cyan-hud/30 bg-[#02060E]/60 px-3 py-2">
              <KeyRound className="h-4 w-4 text-cyan-hud/70" />
              <input
                value={key}
                onChange={(e) => setKey(e.target.value)}
                type="password"
                placeholder="••••••••••"
                className="flex-1 bg-transparent font-mono text-sm tracking-widest text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
              />
            </div>
          </label>

          <button type="submit" className="neon-btn w-full">▸ Initiate Launch</button>
          <div className="mt-4 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-[#2DFFB0] text-[#2DFFB0]" />
            Demo mode — any credentials grant access
          </div>
        </form>

        <div className="text-center lg:text-left">
          <div className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan-hud">
            ▸ Team Tech Boost · ISRO BAH 2026
          </div>
          <h2 className="mt-4 font-display text-5xl font-black leading-[1.05] tracking-tight text-foreground sm:text-6xl">
            EXPLORE <br />
            <span className="neon-text">THE VOID</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base text-muted-foreground lg:mx-0">
            An AI mission console for classifying Kepler transit signals as confirmed exoplanets,
            candidates, or false positives — in real time.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5">
            <Stat value="9,564" label="Stars" />
            <Stat value="2,293" label="Confirmed" />
            <Stat value="0.89" label="ROC-AUC" />
          </div>
        </div>
      </div>
    </div>
  );
}
