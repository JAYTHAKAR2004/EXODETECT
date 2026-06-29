import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Starfield } from "./Starfield";
import { Chatbot } from "./Chatbot";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen text-foreground">
      <Starfield />
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
      <footer className="border-t border-cyan-hud/15 py-6 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        Team Tech Boost · ISRO BAH 2026 · ExoDetect v1.0
      </footer>
      <Chatbot />
    </div>
  );
}