"use client";
import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";

interface RadarData {
  label: string;
  value: number;
  color: string;
}

const DATA: RadarData[] = [
  { label: "Machine Learning", value: 90, color: "#6366f1" },
  { label: "Computer Vision", value: 85, color: "#8b5cf6" },
  { label: "Deep Learning", value: 82, color: "#06b6d4" },
  { label: "Frontend Dev", value: 84, color: "#10b981" },
  { label: "App Dev", value: 80, color: "#f59e0b" },
  { label: "Data Analytics", value: 86, color: "#f97316" },
];

export default function RadarChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ref, inView] = useInView(0.3);
  const animProgress = useRef(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!inView) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = canvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const maxR = size * 0.38;
    const sides = DATA.length;

    const getPoint = (index: number, value: number, progress: number) => {
      const angle = (Math.PI * 2 * index) / sides - Math.PI / 2;
      const r = maxR * (value / 100) * progress;
      return {
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle),
      };
    };

    const draw = (progress: number) => {
      ctx.clearRect(0, 0, size, size);

      // Background grid rings
      for (let ring = 1; ring <= 5; ring++) {
        const r = (maxR * ring) / 5;
        ctx.beginPath();
        for (let i = 0; i < sides; i++) {
          const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
          const x = cx + r * Math.cos(angle);
          const y = cy + r * Math.sin(angle);
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = "rgba(99, 102, 241, 0.12)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Spokes
      for (let i = 0; i < sides; i++) {
        const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + maxR * Math.cos(angle), cy + maxR * Math.sin(angle));
        ctx.strokeStyle = "rgba(99, 102, 241, 0.15)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Data polygon
      ctx.beginPath();
      DATA.forEach((d, i) => {
        const pt = getPoint(i, d.value, progress);
        i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
      });
      ctx.closePath();

      // Gradient fill
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
      grad.addColorStop(0, "rgba(99, 102, 241, 0.35)");
      grad.addColorStop(1, "rgba(139, 92, 246, 0.1)");
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = "#6366f1";
      ctx.lineWidth = 2;
      ctx.shadowColor = "#6366f1";
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Data points
      DATA.forEach((d, i) => {
        const pt = getPoint(i, d.value, progress);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.shadowColor = d.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Labels
      if (progress > 0.7) {
        const labelAlpha = Math.min((progress - 0.7) / 0.3, 1);
        ctx.globalAlpha = labelAlpha;
        DATA.forEach((d, i) => {
          const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
          const r = maxR + 28;
          const x = cx + r * Math.cos(angle);
          const y = cy + r * Math.sin(angle);
          ctx.fillStyle = "#94a3b8";
          ctx.font = "11px Inter, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(d.label, x, y);
        });
        ctx.globalAlpha = 1;
      }
    };

    const animate = () => {
      animProgress.current = Math.min(animProgress.current + 0.018, 1);
      draw(animProgress.current);
      if (animProgress.current < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [inView]);

  return (
    <div ref={ref} className="flex items-center justify-center">
      <canvas
        ref={canvasRef}
        width={340}
        height={340}
        className="max-w-full"
        style={{ filter: "drop-shadow(0 0 20px rgba(99,102,241,0.3))" }}
      />
    </div>
  );
}