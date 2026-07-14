"use client";

import { motion, useReducedMotion } from "motion/react";
import { glassSurface } from "@/constants/polish";

interface DeviceFrameProps {
  children: React.ReactNode;
  url?: string;
  accent?: string;
  tilt?: boolean;
  className?: string;
}

export function DeviceFrame({
  children,
  url = "app.evercodestudio.com",
  accent = "#2563EB",
  tilt = true,
  className = "",
}: DeviceFrameProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`group relative w-full ${className}`}
      whileHover={
        reduceMotion || !tilt
          ? undefined
          : { rotateX: 2, rotateY: -2, scale: 1.02, transition: { duration: 0.35 } }
      }
      style={{ transformPerspective: 1200, transformStyle: "preserve-3d" }}
    >
      <div
        className="relative overflow-hidden rounded-xl"
        style={glassSurface({ accent, elevated: true, opacity: 0.9 })}
      >
        <div className="glass-inner-highlight rounded-xl" aria-hidden />
        <div
          className="flex items-center gap-1.5 px-2.5 py-2"
          style={{
            background: "linear-gradient(180deg, #f1f5f9 0%, #e8ecf0 100%)",
            borderBottom: "1px solid rgba(13,14,21,0.06)",
          }}
        >
          {["#ff5f57", "#ffbd2e", "#28c840"].map((c) => (
            <div key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />
          ))}
          <div
            className="mx-1 flex flex-1 items-center gap-1.5 rounded-md px-2 py-1"
            style={{ background: "rgba(255,255,255,0.75)", border: "1px solid rgba(13,14,21,0.06)" }}
          >
            <div className="h-1.5 w-1.5 rounded-full" style={{ background: "#22C55E" }} />
            <span className="truncate text-[8px] text-[#0D0E15]/45">{url}</span>
          </div>
          <div
            className="h-4 w-4 rounded-md"
            style={{ background: `${accent}12`, border: `1px solid ${accent}20` }}
          />
        </div>
        <div className="relative overflow-hidden" style={{ background: "#f8fafc" }}>
          {children}
        </div>
      </div>
      <div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `linear-gradient(135deg, ${accent}14, transparent 60%)` }}
      />
    </motion.div>
  );
}
