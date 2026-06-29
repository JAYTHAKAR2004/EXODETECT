import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Satellite, Radar, ScanLine, Database, LogOut } from "lucide-react";

export function Navbar() {
  const [now, setNow] = useState(() => new Date());
  const navigate = useNavigate();
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const utc = now.toISOString().substring(11, 19) + " UTC";
  const operator = typeof window !== "undefined" ? localStorage.getItem("exo_operator") ?? "OPERATOR" : "OPERATOR";

  const tabs = [
    { to: "/home", label: "Mission Control", icon: Radar },
    { to: "/detect", label: "Detect", icon: ScanLine },
    { to: "/catalog", label: "Catalog", icon: Database },
  ] as const;

  return (
    <header className="sticky top-0 z-30 border-b border-cyan-hud/20 bg-[#02060E]/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-3">
        <Link to="/home" className="flex items-center gap-2.5">
          <span className="relative inline-flex h-9 w-9 items-center justify-center">
            <span className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-cyan-hud/60" />
            <Satellite className="h-4 w-4 text-cyan-hud" />
          </span>
          <span className="font-display text-lg font-bold tracking-[0.3em] neon-text">EXODETECT</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {tabs.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              activeProps={{ className: "bg-cyan-hud/10 text-cyan-hud border-cyan-hud/40" }}
              inactiveProps={{ className: "text-muted-foreground border-transparent hover:text-cyan-hud" }}
              className="flex items-center gap-2 rounded-md border px-3 py-1.5 font-display text-xs uppercase tracking-[0.18em] transition"
            >
              <t.icon className="h-3.5 w-3.5" />
              {t.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <div className="hidden items-center gap-2 font-mono text-xs text-cyan-hud sm:flex">
            <span className="inline-block h-2 w-2 animate-pulse-dot rounded-full bg-[#2DFFB0] text-[#2DFFB0]" />
            {utc}
          </div>
          <div className="hidden text-right md:block">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Operator</div>
            <div className="font-display text-xs tracking-widest text-foreground">{operator}</div>
          </div>
          <div className="grid h-9 w-9 place-items-center rounded-full border border-cyan-hud/40 bg-cyan-hud/10 font-display text-xs text-cyan-hud">
            {operator.slice(0, 2).toUpperCase()}
          </div>
          <button
            onClick={() => {
              localStorage.removeItem("exo_operator");
              navigate({ to: "/" });
            }}
            className="text-muted-foreground transition hover:text-[#FF5C7A]"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}