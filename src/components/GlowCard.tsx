import React from "react";
import { motion } from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export function GlowCard({ children, className, delay }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: delay ?? 0 }}
      className={[
        "group relative overflow-hidden rounded-3xl",
        "bg-white/[0.06] backdrop-blur-xl",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset,0_22px_80px_rgba(0,0,0,0.45)]",
        "hover:shadow-[0_0_0_1px_rgba(255,255,255,0.14)_inset,0_28px_110px_rgba(0,0,0,0.55)]",
        "transition-shadow",
        className ?? "",
      ].join(" ")}
    >
      <div className="pointer-events-none absolute -inset-24 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(closest-side,rgba(0,201,255,0.28),rgba(146,254,157,0.10),rgba(0,0,0,0))]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.25] bg-[linear-gradient(115deg,rgba(255,255,255,0.14),rgba(255,255,255,0)_35%,rgba(255,255,255,0.10)_70%,rgba(255,255,255,0)_100%)]" />
      <div className="relative z-10 p-5 sm:p-6">{children}</div>
    </motion.div>
  );
}

