"use client";

import { motion, useReducedMotion } from "motion/react";
import { ENGINEERING_GRID } from "@/constants/brand";

interface HeroBackgroundProps {
  mouseX?: number;
  mouseY?: number;
}

export function HeroBackground({ mouseX = 0.5, mouseY = 0.5 }: HeroBackgroundProps) {
  const reduceMotion = useReducedMotion();
  const parallax = reduceMotion ? 0 : 1;
  const px = (mouseX - 0.5) * parallax;
  const py = (mouseY - 0.5) * parallax;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Mesh gradients with parallax */}
      <motion.div
        className="absolute -top-32 left-1/2 h-[560px] w-[920px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,212,255,0.16) 0%, rgba(37,99,235,0.09) 42%, transparent 74%)",
          filter: "blur(52px)",
          x: px * 28,
          y: py * 18,
        }}
        animate={reduceMotion ? undefined : { scale: [1, 1.05, 1], opacity: [0.32, 0.42, 0.32] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-20 -left-28 h-[440px] w-[440px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.13) 0%, transparent 72%)",
          filter: "blur(58px)",
          x: px * -20,
          y: py * 14,
        }}
        animate={reduceMotion ? undefined : { x: [px * -20, px * -20 + 18, px * -20], y: [py * 14, py * 14 - 12, py * 14] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-36 -right-24 h-[400px] w-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(236,72,153,0.09) 0%, rgba(249,115,22,0.05) 50%, transparent 72%)",
          filter: "blur(54px)",
          x: px * 22,
          y: py * -10,
        }}
        animate={reduceMotion ? undefined : { x: [px * 22, px * 22 - 16, px * 22], y: [py * -10, py * -10 + 10, py * -10] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />

      {/* Radial center glow */}
      <div
        className="absolute left-1/2 top-[58%] h-[480px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60"
        style={{
          background: "radial-gradient(ellipse, rgba(37,99,235,0.06) 0%, transparent 68%)",
          transform: `translate(calc(-50% + ${px * 12}px), calc(-50% + ${py * 8}px))`,
        }}
      />

      {/* Engineering grid */}
      <div
        className="absolute inset-0 opacity-90"
        style={{
          backgroundImage: ENGINEERING_GRID.backgroundImage,
          backgroundSize: ENGINEERING_GRID.backgroundSize,
          maskImage: "linear-gradient(to bottom, black 0%, black 62%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 62%, transparent 100%)",
          transform: `translate(${px * 6}px, ${py * 4}px)`,
        }}
      />

      {/* Ambient lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        style={{ transform: `translate(${px * 8}px, ${py * 5}px)` }}
      >
        <defs>
          <linearGradient id="hero-line-v2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#2563EB" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </linearGradient>
        </defs>
        {["M 80 400 L 420 340", "M 1120 360 L 780 340", "M 600 100 L 600 260", "M 160 640 L 500 500", "M 1040 620 L 700 500"].map(
          (d, i) => (
            <motion.path
              key={d}
              d={d}
              stroke="url(#hero-line-v2)"
              strokeWidth="1"
              fill="none"
              strokeDasharray="4 10"
              animate={reduceMotion ? { opacity: 0.35 } : { opacity: [0.15, 0.4, 0.15], strokeDashoffset: [0, -20] }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { opacity: { duration: 7, repeat: Infinity, delay: i * 0.5 }, strokeDashoffset: { duration: 4, repeat: Infinity, ease: "linear", delay: i * 0.3 } }
              }
            />
          ),
        )}
      </svg>

      {/* Particles */}
      <div className="absolute inset-0" style={{ transform: `translate(${px * 10}px, ${py * 6}px)` }}>
        {Array.from({ length: 22 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: i % 4 === 0 ? 3 : 2,
              height: i % 4 === 0 ? 3 : 2,
              left: `${6 + (i * 13) % 88}%`,
              top: `${10 + (i * 19) % 75}%`,
              background: i % 3 === 0 ? "#00D4FF" : i % 3 === 1 ? "#7C3AED" : "#2563EB",
            }}
            animate={
              reduceMotion
                ? { opacity: 0.2 }
                : { y: [0, -10 - (i % 3) * 3, 0], opacity: [0.12, 0.32, 0.12] }
            }
            transition={{ duration: 4 + (i % 6), repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
          />
        ))}
      </div>

      {/* Glass reflection */}
      <motion.div
        className="absolute inset-x-0 top-0 h-52"
        style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.7) 0%, transparent 100%)" }}
        animate={reduceMotion ? undefined : { opacity: [0.18, 0.32, 0.18] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Bottom fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-48"
        style={{ background: "linear-gradient(to bottom, transparent, #F8F9FA)" }}
      />
    </div>
  );
}
