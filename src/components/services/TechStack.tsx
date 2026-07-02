"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { TECH_STACK } from "@/data/services";

/* ── Inline SVG logos ── */
function ReactLogo({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill="none">
      <circle cx="12" cy="12" r="2.4" fill={color} />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke={color} strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke={color} strokeWidth="1.4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke={color} strokeWidth="1.4" transform="rotate(120 12 12)" />
    </svg>
  );
}

function NextjsLogo({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill={color}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5V7.5l7 9H11z" />
    </svg>
  );
}

function NodejsLogo({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill={color}>
      <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18L20 8.5v7L12 19.82 4 15.5v-7L12 4.18zM12 7l-5 2.5V14l5 2.5 5-2.5V9.5L12 7z" />
    </svg>
  );
}

function LaravelLogo({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill="none">
      <path d="M22.5 6.5L17 4 11 7l1.5 1.5L17 6l4.5 2L22 19l-5 3-10-5V5.5L3 4v13l9 5 10-6V6.5z" fill={color} fillOpacity="0.85" />
      <path d="M7 8l5 2.5V18L7 15.5V8z" fill={color} fillOpacity="0.55" />
    </svg>
  );
}

function ShopifyLogo({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill={color}>
      <path d="M16 4.5c-.1 0-1.4-.1-1.4-.1L13 3.2C12.8 3 12.5 3 12.4 3l-.7 2.2L10 5.4c-.4.1-.5.5-.3.8l.7.7-.5 1.5C9.5 9 10 9.5 10.5 9.5h.3L10.2 11H7.5L6 8.5C5.8 8.1 5.3 8 5 8.2l-1 .7V20l9 2 5-2V5.5c-.2-.5-.7-.8-1.2-.8-.3 0-.6.1-.8.3V4.5z" />
    </svg>
  );
}

function WordPressLogo({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill={color}>
      <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2zm-1 14.5l-3-8.5h1.5l2 5.5 2-5.5H15l-3 8.5h-1zm-5-7.8C6.4 9.3 7 10.6 7 12c0 1.5-.6 2.8-1.6 3.7L4.5 12l.9-3.3zM12 21c-1.4 0-2.7-.3-3.9-.9l3.9-11 3.9 11c-1.2.6-2.5.9-3.9.9zm5.5-5.7C17 14.1 17 12.8 17 12c0-1.4.5-2.7 1.4-3.7L19.5 12l-2 3.3z" />
    </svg>
  );
}

function FigmaLogo({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill="none">
      <rect x="6" y="2" width="6" height="6" rx="3" fill={color} fillOpacity="0.7" />
      <rect x="12" y="2" width="6" height="6" rx="3" fill={color} />
      <rect x="6" y="8" width="6" height="6" rx="3" fill={color} fillOpacity="0.85" />
      <rect x="6" y="14" width="6" height="6" rx="3" fill={color} fillOpacity="0.6" />
      <circle cx="15" cy="11" r="3" fill={color} fillOpacity="0.55" />
    </svg>
  );
}

function GitHubLogo({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill={color}>
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48v-1.69c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85.004 1.7.115 2.5.337 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.86v2.75c0 .27.16.58.67.48C19.14 20.16 22 16.42 22 12c0-5.52-4.48-10-10-10z" />
    </svg>
  );
}

type LogoKey = "react" | "nextjs" | "nodejs" | "laravel" | "shopify" | "wordpress" | "figma" | "github";

const LOGO_COMPONENTS: Record<LogoKey, React.ComponentType<{ color: string }>> = {
  react: ReactLogo,
  nextjs: NextjsLogo,
  nodejs: NodejsLogo,
  laravel: LaravelLogo,
  shopify: ShopifyLogo,
  wordpress: WordPressLogo,
  figma: FigmaLogo,
  github: GitHubLogo,
};

import React from "react";

function TechCard({ name, color, icon }: { name: string; color: string; icon: LogoKey }) {
  const [hovered, setHovered] = useState(false);
  const Logo = LOGO_COMPONENTS[icon];
  const displayColor = hovered ? color : "#9CA3AF";

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6, scale: 1.04 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col items-center gap-3 p-6 rounded-2xl cursor-default"
      style={{
        background: hovered
          ? `${color}09`
          : "rgba(255,255,255,0.7)",
        border: hovered
          ? `1px solid ${color}28`
          : "1px solid rgba(0,0,0,0.06)",
        boxShadow: hovered
          ? `0 8px 32px ${color}18, 0 2px 8px rgba(0,0,0,0.04)`
          : "0 1px 8px rgba(0,0,0,0.03)",
        transition: "background 0.25s, border 0.25s, box-shadow 0.25s",
      }}
    >
      {/* Glow behind icon when hovered */}
      {hovered && (
        <div
          className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${color}35 0%, transparent 70%)`,
            filter: "blur(8px)",
          }}
        />
      )}

      <div
        className="relative transition-all duration-300"
        style={{ filter: hovered ? `drop-shadow(0 0 8px ${color}60)` : "none" }}
      >
        <Logo color={displayColor} />
      </div>

      <span
        className="text-sm font-medium transition-colors duration-250"
        style={{ color: hovered ? "#0D0E15" : "#9CA3AF" }}
      >
        {name}
      </span>
    </motion.div>
  );
}

export function TechStack() {
  return (
    <section className="py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Crosshair accent row */}
        <div className="relative mb-16">
          {/* Horizontal rule */}
          <div
            className="absolute top-1/2 left-0 right-0 h-px pointer-events-none"
            style={{ background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.07), transparent)" }}
          />
          {/* Crosshairs at thirds */}
          {[0, 50, 100].map((pos) => (
            <div
              key={pos}
              className="absolute top-1/2 -translate-y-1/2"
              style={{ left: `${pos}%`, transform: `translateX(-50%) translateY(-50%)` }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <line x1="7" y1="0" x2="7" y2="14" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
                <line x1="0" y1="7" x2="14" y2="7" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
                <circle cx="7" cy="7" r="1.5" fill="rgba(124,58,237,0.3)" />
              </svg>
            </div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center relative z-10 bg-white inline-block mx-auto px-8 left-1/2 -translate-x-1/2"
            style={{ position: "relative" }}
          >
            <p
              className="text-sm font-medium uppercase tracking-widest mb-3"
              style={{
                background: "linear-gradient(90deg, #00D4FF, #2563EB, #7C3AED)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Our Tech Stack
            </p>
            <h2
              className="text-4xl lg:text-5xl text-[#0D0E15]"
              style={{ fontWeight: 700 }}
            >
              Built With the Best Tools
            </h2>
            <p className="text-lg text-[#0D0E15]/50 mt-4 max-w-xl mx-auto">
              We work with the most trusted technologies — hover each to see the full colour.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {TECH_STACK.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <TechCard name={tech.name} color={tech.color} icon={tech.icon as LogoKey} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
