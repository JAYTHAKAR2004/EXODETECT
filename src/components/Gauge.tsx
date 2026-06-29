interface Props { value: number; size?: number; label?: string; color?: string }

export function Gauge({ value, size = 220, label, color = "#00E5FF" }: Props) {
  const pct = Math.max(0, Math.min(1, value));
  const r = size / 2 - 16;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct);
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(0,229,255,0.12)" strokeWidth="10" fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ filter: `drop-shadow(0 0 12px ${color})`, transition: "stroke-dashoffset 1.2s ease, stroke 0.4s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-display text-4xl font-bold" style={{ color, textShadow: `0 0 18px ${color}` }}>
          {Math.round(pct * 100)}%
        </div>
        {label && (
          <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            {label}
          </div>
        )}
      </div>
    </div>
  );
}