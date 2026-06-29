import { useEffect, useRef } from "react";

export function Starfield({ density = 180 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const stars = Array.from({ length: density }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.2,
      a: Math.random(),
      s: Math.random() * 0.02 + 0.005,
      vx: (Math.random() - 0.5) * 0.05,
    }));
    let raf = 0;
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // Milky way nebula gradient
      const grad = ctx.createRadialGradient(w * 0.7, h * 0.3, 0, w * 0.7, h * 0.3, Math.max(w, h) * 0.6);
      grad.addColorStop(0, "rgba(27,111,224,0.18)");
      grad.addColorStop(0.4, "rgba(0,229,255,0.05)");
      grad.addColorStop(1, "rgba(2,6,14,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      for (const s of stars) {
        s.a += s.s;
        s.x += s.vx;
        if (s.x < 0) s.x = w;
        if (s.x > w) s.x = 0;
        const alpha = 0.4 + Math.abs(Math.sin(s.a)) * 0.6;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${200 + Math.random() * 55}, 240, 255, ${alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [density]);
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" style={{ background: "#02060E" }}>
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      {/* Glowing distant planet */}
      <div
        className="absolute animate-float-y"
        style={{
          right: "-120px",
          bottom: "-120px",
          width: 420,
          height: 420,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 35% 35%, #4FC8FF 0%, #1B6FE0 35%, #0a1a3a 70%, transparent 75%)",
          boxShadow: "0 0 120px 20px rgba(0,229,255,0.25), inset -40px -40px 80px rgba(0,0,0,0.6)",
          opacity: 0.7,
        }}
      />
    </div>
  );
}