import { useEffect, useRef, useState } from "react";
import { Satellite, X, Send } from "lucide-react";
import { LightCurve } from "./LightCurve";

interface Msg { from: "aria" | "user"; text: string; chart?: boolean }

function answer(qRaw: string): Msg {
  const q = qRaw.toLowerCase();
  const has = (...kw: string[]) => kw.some((k) => q.includes(k));

  if (has("hello", "hi", "hey", "namaste")) {
    return { from: "aria", text: "Greetings, operator. I am ARIA — Astrophysical Research & Inference Assistant. Ask me about exoplanets, the transit method, or how to use ExoDetect." };
  }
  if (has("transit", "light curve", "dip", "brightness"))
    return {
      from: "aria",
      text: "The transit method detects planets by measuring tiny periodic dips in a star's brightness as the planet crosses in front of it. Here's a sample light curve — the red zone marks the planet's transit:",
      chart: true,
    };
  if (has("kepler-22", "kepler 22"))
    return { from: "aria", text: "Kepler-22b is a confirmed planet ~2.4× Earth's radius orbiting a Sun-like star every ~290 days inside the habitable zone. Try the 'Kepler-22b' preset on the Detect page.", chart: true };
  if (has("hot jupiter"))
    return { from: "aria", text: "Hot Jupiters are gas giants in ultra-short orbits (<10 days). They produce deep, frequent transits — easy to detect but hostile to life.", chart: true };
  if (has("false positive"))
    return { from: "aria", text: "False positives often come from eclipsing binary stars or instrumental noise. Telltale signs: very high impact parameter (>0.9), V-shaped dips, or unrealistic radii." };
  if (has("model", "accuracy", "roc", "recall", "tree"))
    return { from: "aria", text: "ExoDetect uses an ensemble of 500 gradient-boosted trees. Validation metrics: Accuracy 0.92 · ROC-AUC 0.89 · Recall 0.87 on the Kepler KOI catalog." };
  if (has("how", "use", "start", "begin"))
    return { from: "aria", text: "1) Open the Detect page. 2) Enter the 8 transit features (or pick a preset). 3) Hit 'Classify Signal'. 4) Review the verdict, confidence gauge, and feature importances on the Results page." };
  if (has("habitable", "life"))
    return { from: "aria", text: "Habitable-zone planets receive Earth-like insolation (~0.3–1.7×) and have equilibrium temperatures roughly 180–310 K — conditions where liquid water could exist." };
  if (has("exoplanet", "planet"))
    return { from: "aria", text: "An exoplanet is any planet beyond our Solar System. NASA has confirmed 5,500+ to date, mostly via the transit method pioneered by the Kepler space telescope." };
  if (has("isro", "bah", "hackathon", "team"))
    return { from: "aria", text: "ExoDetect is built by Team Tech Boost for the ISRO Bhartiya Antariksh Hackathon 2026." };
  return { from: "aria", text: "I can help with: the transit method, exoplanet types (hot Jupiters, super-Earths), how to use ExoDetect, model metrics, and habitability. What would you like to know?" };
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "aria", text: "ARIA online. Ask me anything about exoplanets or this mission." },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 1e9, behavior: "smooth" });
  }, [msgs, open]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMsgs((m) => [...m, { from: "user", text }, answer(text)]);
    setInput("");
  };

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full border border-cyan-hud/60 bg-[#02060E]/80 backdrop-blur-md transition hover:scale-105"
        style={{ boxShadow: "0 0 30px rgba(0,229,255,0.5)" }}
        aria-label="Open ARIA chat"
      >
        <Satellite className="h-6 w-6 text-cyan-hud" />
        <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 animate-pulse-dot rounded-full bg-[#2DFFB0] text-[#2DFFB0]" />
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-40 flex h-[520px] w-[360px] max-w-[calc(100vw-2rem)] flex-col glass-panel hud-corners overflow-hidden">
          <div className="flex items-center justify-between border-b border-cyan-hud/20 px-4 py-3">
            <div className="flex items-center gap-2">
              <Satellite className="h-4 w-4 text-cyan-hud" />
              <div>
                <div className="font-display text-sm font-bold tracking-widest neon-text">ARIA</div>
                <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">Online · v1.0</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-cyan-hud">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-3 text-sm">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "user" ? "ml-auto max-w-[80%]" : "mr-auto max-w-[90%]"}>
                <div
                  className={
                    m.from === "user"
                      ? "rounded-lg border border-cyan-hud/30 bg-cyan-hud/10 px-3 py-2 text-foreground"
                      : "rounded-lg border border-blue-hud/30 bg-blue-hud/5 px-3 py-2 text-foreground/90"
                  }
                >
                  {m.text}
                  {m.chart && (
                    <div className="mt-2 overflow-hidden rounded border border-cyan-hud/20">
                      <LightCurve width={300} height={120} depth={2200} duration={3.5} showLabel />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-cyan-hud/20 p-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask ARIA…"
              className="flex-1 rounded-md border border-cyan-hud/20 bg-[#02060E]/60 px-3 py-2 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-cyan-hud focus:outline-none"
            />
            <button onClick={send} className="grid h-8 w-8 place-items-center rounded-md border border-cyan-hud/40 bg-cyan-hud/10 text-cyan-hud hover:bg-cyan-hud/20">
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}