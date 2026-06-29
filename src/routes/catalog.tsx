import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Search } from "lucide-react";

export const Route = createFileRoute("/catalog")({
  head: () => ({
    meta: [
      { title: "Kepler Catalog · ExoDetect" },
      { name: "description", content: "Browse Kepler Objects of Interest — confirmed planets, candidates, and false positives." },
      { property: "og:title", content: "Kepler Catalog · ExoDetect" },
      { property: "og:description", content: "Searchable, filterable KOI database." },
    ],
  }),
  component: CatalogPage,
});

type Status = "CONFIRMED" | "CANDIDATE" | "FALSE POSITIVE";

const ROWS: { koi: string; name: string; period: number; depth: number; radius: number; status: Status }[] = [
  { koi: "KOI-7016.01", name: "Kepler-452 b", period: 384.84, depth: 200, radius: 1.63, status: "CONFIRMED" },
  { koi: "KOI-0701.04", name: "Kepler-62 f",  period: 267.29, depth: 410, radius: 1.41, status: "CONFIRMED" },
  { koi: "KOI-4878.01", name: "Kepler-1638 b", period: 259.34, depth: 380, radius: 1.87, status: "CONFIRMED" },
  { koi: "KOI-0571.05", name: "Kepler-186 f", period: 129.94, depth: 254, radius: 1.17, status: "CONFIRMED" },
  { koi: "KOI-2124.01", name: "Kepler-1229 b", period: 86.83, depth: 720, radius: 1.4,  status: "CONFIRMED" },
  { koi: "KOI-0438.02", name: "Kepler-155 c", period: 52.66, depth: 480, radius: 1.87, status: "CONFIRMED" },
  { koi: "KOI-3010.01", name: "—",            period: 60.87, depth: 540, radius: 2.10, status: "CANDIDATE" },
  { koi: "KOI-2842.02", name: "—",            period: 12.16, depth: 320, radius: 1.55, status: "CANDIDATE" },
  { koi: "KOI-5856.01", name: "—",            period: 1.82,  depth: 95,  radius: 0.88, status: "FALSE POSITIVE" },
  { koi: "KOI-1843.03", name: "—",            period: 4.19,  depth: 110, radius: 1.10, status: "FALSE POSITIVE" },
  { koi: "KOI-2306.01", name: "—",            period: 23.45, depth: 880, radius: 2.95, status: "CANDIDATE" },
  { koi: "KOI-0087.01", name: "Kepler-22 b",  period: 289.86, depth: 492, radius: 2.38, status: "CONFIRMED" },
  { koi: "KOI-1925.01", name: "Kepler-442 b", period: 112.31, depth: 305, radius: 1.34, status: "CONFIRMED" },
  { koi: "KOI-5202.01", name: "—",            period: 9.07,  depth: 145, radius: 1.02, status: "FALSE POSITIVE" },
  { koi: "KOI-2418.01", name: "Kepler-1229 c", period: 86.42, depth: 590, radius: 1.48, status: "CANDIDATE" },
  { koi: "KOI-3284.01", name: "Kepler-438 b", period: 35.23, depth: 270, radius: 1.12, status: "CONFIRMED" },
  { koi: "KOI-4742.01", name: "—",            period: 112.05, depth: 670, radius: 2.20, status: "CANDIDATE" },
  { koi: "KOI-0805.01", name: "—",            period: 0.49,  depth: 85,  radius: 1.10, status: "FALSE POSITIVE" },
  { koi: "KOI-5475.01", name: "Kepler-1652 b", period: 38.10, depth: 412, radius: 1.60, status: "CONFIRMED" },
  { koi: "KOI-2762.01", name: "—",            period: 17.30, depth: 360, radius: 1.78, status: "CANDIDATE" },
];

const STATUS_COLOR: Record<Status, string> = {
  CONFIRMED: "#2DFFB0",
  CANDIDATE: "#FFC857",
  "FALSE POSITIVE": "#FF5C7A",
};

function CatalogPage() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"ALL" | Status>("ALL");
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ROWS.filter((r) => {
      if (filter !== "ALL" && r.status !== filter) return false;
      if (!needle) return true;
      return r.koi.toLowerCase().includes(needle) || r.name.toLowerCase().includes(needle);
    });
  }, [q, filter]);

  const filters: ("ALL" | Status)[] = ["ALL", "CONFIRMED", "CANDIDATE", "FALSE POSITIVE"];

  return (
    <AppShell>
      <div className="mb-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan-hud">▸ Kepler Archive</div>
        <h1 className="mt-2 font-display text-3xl font-black tracking-tight">OBJECT CATALOG</h1>
      </div>

      <div className="glass-panel hud-corners p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2 rounded-md border border-cyan-hud/30 bg-[#02060E]/60 px-3 py-2">
            <Search className="h-4 w-4 text-cyan-hud" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search KOI ID or Kepler name…"
              className="flex-1 bg-transparent font-mono text-sm focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="rounded-md border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition"
                style={{
                  borderColor: filter === f ? (f === "ALL" ? "#00E5FF" : STATUS_COLOR[f as Status]) : "rgba(0,229,255,0.2)",
                  color: filter === f ? (f === "ALL" ? "#00E5FF" : STATUS_COLOR[f as Status]) : "rgba(220,235,255,0.65)",
                  background: filter === f ? (f === "ALL" ? "rgba(0,229,255,0.1)" : STATUS_COLOR[f as Status] + "1a") : "transparent",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px] border-separate border-spacing-0 font-mono text-xs">
            <thead>
              <tr className="text-left text-[10px] uppercase tracking-[0.2em] text-cyan-hud">
                <th className="border-b border-cyan-hud/20 py-2 pr-4">KOI ID</th>
                <th className="border-b border-cyan-hud/20 py-2 pr-4">Kepler Name</th>
                <th className="border-b border-cyan-hud/20 py-2 pr-4">Period (d)</th>
                <th className="border-b border-cyan-hud/20 py-2 pr-4">Depth (ppm)</th>
                <th className="border-b border-cyan-hud/20 py-2 pr-4">Radius (R⊕)</th>
                <th className="border-b border-cyan-hud/20 py-2 pr-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.koi} className="text-foreground/85 transition hover:bg-cyan-hud/5">
                  <td className="border-b border-cyan-hud/10 py-2.5 pr-4 text-cyan-hud">{r.koi}</td>
                  <td className="border-b border-cyan-hud/10 py-2.5 pr-4">{r.name}</td>
                  <td className="border-b border-cyan-hud/10 py-2.5 pr-4">{r.period.toFixed(2)}</td>
                  <td className="border-b border-cyan-hud/10 py-2.5 pr-4">{r.depth.toLocaleString()}</td>
                  <td className="border-b border-cyan-hud/10 py-2.5 pr-4">{r.radius.toFixed(2)}</td>
                  <td className="border-b border-cyan-hud/10 py-2.5 pr-4">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[9px] uppercase tracking-[0.15em]"
                      style={{
                        color: STATUS_COLOR[r.status],
                        background: STATUS_COLOR[r.status] + "1a",
                        border: `1px solid ${STATUS_COLOR[r.status]}55`,
                      }}
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-muted-foreground">No matching objects.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Showing {filtered.length} of {ROWS.length} objects
        </div>
      </div>
    </AppShell>
  );
}