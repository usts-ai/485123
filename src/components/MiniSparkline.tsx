import React, { useMemo } from "react";
import { motion } from "framer-motion";

type Props = {
  values: number[];
  className?: string;
  stroke?: string;
};

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}

export function MiniSparkline({ values, className, stroke }: Props) {
  const d = useMemo(() => {
    const w = 120;
    const h = 40;
    const pad = 6;
    const vmin = Math.min(...values);
    const vmax = Math.max(...values);
    const dx = (w - pad * 2) / Math.max(1, values.length - 1);
    const range = Math.max(1e-6, vmax - vmin);
    const pts = values.map((v, i) => {
      const x = pad + i * dx;
      const y = pad + (1 - (v - vmin) / range) * (h - pad * 2);
      return [x, clamp(y, pad, h - pad)];
    });
    return pts
      .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`)
      .join(" ");
  }, [values]);

  const c = stroke ?? "#00C9FF";

  return (
    <svg
      className={["h-10 w-[120px]", className ?? ""].join(" ")}
      viewBox="0 0 120 40"
      fill="none"
      role="img"
      aria-label="Graphique miniature"
    >
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor={c} stopOpacity="0.95" />
          <stop offset="1" stopColor="#92FE9D" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="area" x1="0" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor={c} stopOpacity="0.22" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M 6 32 L 114 32" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
      <motion.path
        d={d}
        stroke="url(#spark)"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d={`${d} L 114 40 L 6 40 Z`}
        fill="url(#area)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, delay: 0.15 }}
      />
    </svg>
  );
}

