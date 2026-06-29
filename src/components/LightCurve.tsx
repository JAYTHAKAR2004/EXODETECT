interface Props {
  width?: number;
  height?: number;
  depth?: number; // ppm
  duration?: number; // hrs
  showLabel?: boolean;
  className?: string;
}

export function LightCurve({ width = 600, height = 220, depth = 1500, duration = 4, showLabel = true, className }: Props) {
  const N = 220;
  const baseline = height * 0.35;
  const dipDepth = Math.min(height * 0.55, (depth / 30000) * height * 0.7 + 30);
  const dipHalf = Math.max(8, (duration / 12) * (N * 0.15));
  const center = N / 2;

  let seed = 42;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const points: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    const x = (i / (N - 1)) * width;
    const dist = Math.abs(i - center);
    let y = baseline + (rand() - 0.5) * 6;
    if (dist < dipHalf) {
      const t = 1 - dist / dipHalf;
      y += dipDepth * Math.pow(t, 1.4);
    }
    points.push([x, y]);
  }
  const path = points.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(" ");
  const zoneX1 = ((center - dipHalf) / N) * width;
  const zoneX2 = ((center + dipHalf) / N) * width;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} preserveAspectRatio="none">
      <defs>
        <linearGradient id="lc-grid" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#00E5FF" stopOpacity="0.08" />
          <stop offset="1" stopColor="#00E5FF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="url(#lc-grid)" />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1="0" x2={width} y1={(height / 6) * i} y2={(height / 6) * i} stroke="#00E5FF" strokeOpacity="0.07" />
      ))}
      {/* Transit zone */}
      <rect x={zoneX1} y="0" width={zoneX2 - zoneX1} height={height} fill="#FF5C7A" fillOpacity="0.12" />
      <line x1={zoneX1} x2={zoneX1} y1="0" y2={height} stroke="#FF5C7A" strokeOpacity="0.7" strokeDasharray="4 4" />
      <line x1={zoneX2} x2={zoneX2} y1="0" y2={height} stroke="#FF5C7A" strokeOpacity="0.7" strokeDasharray="4 4" />
      {/* Flux line */}
      <path d={path} fill="none" stroke="#00E5FF" strokeWidth="1.8" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 6px rgba(0,229,255,0.6))" }} />
      {showLabel && (
        <g>
          <rect x={(zoneX1 + zoneX2) / 2 - 40} y="8" width="80" height="20" rx="4" fill="#02060E" stroke="#FF5C7A" strokeOpacity="0.7" />
          <text x={(zoneX1 + zoneX2) / 2} y="22" textAnchor="middle" fill="#FF5C7A" fontSize="11" fontFamily="JetBrains Mono, monospace">
            TRANSIT DIP
          </text>
        </g>
      )}
    </svg>
  );
}