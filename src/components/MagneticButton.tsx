import React, { useMemo, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
};

export function MagneticButton({ children, className, onClick, ariaLabel }: Props) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.6 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * 0.12);
    y.set(dy * 0.12);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const classes = useMemo(
    () =>
      [
        "relative inline-flex items-center justify-center rounded-2xl px-4 py-3 text-sm font-semibold",
        "select-none outline-none transition-shadow",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.14)_inset,0_18px_60px_rgba(0,0,0,0.35)]",
        "hover:shadow-[0_0_0_1px_rgba(255,255,255,0.18)_inset,0_26px_90px_rgba(0,0,0,0.5)]",
        "active:shadow-[0_0_0_1px_rgba(255,255,255,0.16)_inset,0_16px_55px_rgba(0,0,0,0.45)]",
        className ?? "",
      ].join(" "),
    [className]
  );

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.98 }}
      className={classes}
    >
      <span className="absolute inset-0 rounded-2xl bg-[radial-gradient(120%_120%_at_30%_10%,rgba(0,201,255,0.24),rgba(146,254,157,0.10)_45%,rgba(123,31,162,0.06)_100%)]" />
      <span className="absolute inset-0 rounded-2xl opacity-0 transition-opacity hover:opacity-100 bg-[radial-gradient(110%_140%_at_80%_20%,rgba(255,255,255,0.22),rgba(255,255,255,0)_55%)]" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

