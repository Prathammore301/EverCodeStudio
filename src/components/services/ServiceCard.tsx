"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "./ServiceIcons";
import { ServiceMockup } from "./ServiceMockup";
import type { ServiceItem } from "@/data/services";

/* Small crosshair accent */
function Crosshair({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={`absolute pointer-events-none opacity-25 ${className}`}
    >
      <line x1="8" y1="0" x2="8" y2="16" stroke="#0D0E15" strokeWidth="1" />
      <line x1="0" y1="8" x2="16" y2="8" stroke="#0D0E15" strokeWidth="1" />
      <circle cx="8" cy="8" r="2" fill="#7C3AED" fillOpacity="0.5" />
    </svg>
  );
}

/* Code-inspired block for dev cards */
function CodeBlock({ accent, accent2 }: { accent: string; accent2: string }) {
  const lines = [
    { tokens: [{ c: accent, t: "const" }, { c: "#0D0E15", t: " build" }, { c: "#9CA3AF", t: " = async () => {" }] },
    { tokens: [{ c: accent2, t: "  await" }, { c: "#0D0E15", t: " deploy" }, { c: "#9CA3AF", t: "({" }] },
    { tokens: [{ c: "#9CA3AF", t: "    scale: " }, { c: accent, t: '"infinite"' }, { c: "#9CA3AF", t: "," }] },
    { tokens: [{ c: "#9CA3AF", t: "    secure: " }, { c: accent2, t: "true" }, { c: "#9CA3AF", t: "," }] },
    { tokens: [{ c: "#9CA3AF", t: "  });" }] },
    { tokens: [{ c: "#9CA3AF", t: "};" }] },
  ];

  return (
    <div
      className="rounded-xl p-4 font-mono text-xs leading-relaxed overflow-hidden"
      style={{
        background: "rgba(13,14,21,0.03)",
        border: "1px solid rgba(13,14,21,0.07)",
      }}
    >
      {/* Window chrome */}
      <div className="flex gap-1.5 mb-3">
        {["#FF5F57", "#FFBD2E", "#28C840"].map((c) => (
          <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c, opacity: 0.7 }} />
        ))}
      </div>
      {lines.map((line, li) => (
        <div key={li} className="flex">
          <span className="mr-3 text-[10px]" style={{ color: "rgba(0,0,0,0.2)", minWidth: 12 }}>
            {li + 1}
          </span>
          {line.tokens.map((tok, ti) => (
            <span key={ti} style={{ color: tok.c }}>{tok.t}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

/* Architecture / flow diagram block */
function FlowDiagram({ accent, accent2 }: { accent: string; accent2: string }) {
  const nodes = [
    { label: "Client", x: 10, y: 50 },
    { label: "API", x: 43, y: 20 },
    { label: "DB", x: 43, y: 80 },
    { label: "Output", x: 76, y: 50 },
  ];

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        background: "rgba(13,14,21,0.02)",
        border: "1px solid rgba(13,14,21,0.06)",
        padding: "14px",
      }}
    >
      <svg width="100%" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id={`flow-g-${accent.replace("#","")}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={accent} />
            <stop offset="100%" stopColor={accent2} />
          </linearGradient>
          <marker id={`arrow-${accent.replace("#","")}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill={accent2} fillOpacity="0.5" />
          </marker>
        </defs>

        {/* Edges */}
        <line x1="34" y1="50" x2="70" y2="22" stroke={accent} strokeWidth="1.2" strokeOpacity="0.4"
          strokeDasharray="3 2" markerEnd={`url(#arrow-${accent.replace("#","")})`} />
        <line x1="34" y1="50" x2="70" y2="78" stroke={accent2} strokeWidth="1.2" strokeOpacity="0.4"
          strokeDasharray="3 2" />
        <line x1="90" y1="22" x2="125" y2="48" stroke={accent} strokeWidth="1.2" strokeOpacity="0.4" />
        <line x1="90" y1="78" x2="125" y2="52" stroke={accent2} strokeWidth="1.2" strokeOpacity="0.4" />

        {/* Nodes */}
        {nodes.map((n) => (
          <g key={n.label} transform={`translate(${n.x * 2}, ${n.y})`}>
            <rect x="-14" y="-10" width="28" height="20" rx="5"
              fill={`url(#flow-g-${accent.replace("#","")})`} fillOpacity="0.15"
              stroke={accent} strokeWidth="1" strokeOpacity="0.5" />
            <text x="0" y="5" textAnchor="middle" fontSize="8" fill="#0D0E15" fontFamily="monospace" fillOpacity="0.75">
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* Abstract creative swatch block */
function CreativeSwatch({ accent, accent2, iconType }: { accent: string; accent2: string; iconType: string }) {
  if (iconType === "brand") {
    return (
      <div className="grid grid-cols-4 gap-2 p-3 rounded-xl"
        style={{ background: "rgba(13,14,21,0.02)", border: "1px solid rgba(13,14,21,0.05)" }}>
        {[accent, accent2, `${accent}60`, "#F8F9FA", "#0D0E15", `${accent2}40`, "#FFFFFF", "#E5E7EB"].map((c, i) => (
          <div key={i} className="aspect-square rounded-lg" style={{ background: c, border: "1px solid rgba(0,0,0,0.07)" }} />
        ))}
      </div>
    );
  }
  if (iconType === "uiux") {
    return (
      <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(13,14,21,0.06)", background: "rgba(255,255,255,0.8)" }}>
        <div className="flex h-7" style={{ background: "rgba(13,14,21,0.03)", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-1 px-3">
            {["#FF5F57","#FFBD2E","#28C840"].map(c => <div key={c} className="w-2 h-2 rounded-full" style={{ background: c, opacity: 0.7 }} />)}
          </div>
        </div>
        <div className="p-3 grid grid-cols-3 gap-2">
          <div className="col-span-1 flex flex-col gap-1.5">
            {[accent, accent2, "rgba(13,14,21,0.1)"].map((c, i) => (
              <div key={i} className="rounded" style={{ height: 18, background: c, opacity: i === 2 ? 1 : 0.25 }} />
            ))}
          </div>
          <div className="col-span-2 rounded-lg" style={{ background: `${accent}12`, border: `1px solid ${accent}20` }} />
        </div>
      </div>
    );
  }
  if (iconType === "motion" || iconType === "video") {
    return (
      <div className="rounded-xl flex items-center justify-center" style={{
        height: 72, background: `linear-gradient(135deg, ${accent}12, ${accent2}08)`,
        border: "1px solid rgba(13,14,21,0.06)"
      }}>
        <div className="flex items-end gap-1 h-10">
          {[40, 70, 55, 90, 65, 80, 50, 95, 60, 75].map((h, i) => (
            <div key={i} className="w-2.5 rounded-t"
              style={{ height: `${h}%`, background: i % 2 === 0 ? accent : accent2, opacity: 0.6 }} />
          ))}
        </div>
      </div>
    );
  }
  // Default logo / poster / social
  return (
    <div className="rounded-xl overflow-hidden flex items-center justify-center gap-4 p-4"
      style={{ background: `linear-gradient(135deg, ${accent}08, ${accent2}06)`, border: "1px solid rgba(13,14,21,0.05)" }}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${accent}30, ${accent2}20)`, border: `1px solid ${accent}25` }}>
        <div className="w-4 h-4 rounded" style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }} />
      </div>
      <div className="flex flex-col gap-1.5 flex-1">
        <div className="rounded-full" style={{ height: 5, background: `${accent}50` }} />
        <div className="rounded-full" style={{ height: 4, width: "70%", background: `${accent2}35` }} />
        <div className="rounded-full" style={{ height: 3, width: "50%", background: "rgba(13,14,21,0.1)" }} />
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────
   Main ServiceCard
─────────────────────────────────────────── */
export function ServiceCard({
  service,
  index,
  section,
}: {
  service: ServiceItem;
  index: number;
  section: "dev" | "creative";
}) {
  const [hovered, setHovered] = useState(false);

  const isEven = index % 2 === 0;
  const delay = (index % 4) * 0.07;

  const isDev = section === "dev";

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.58, delay, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6, transition: { duration: 0.22 } }}
      className="group relative flex flex-col rounded-2xl overflow-hidden"
      style={{
        background: "#ffffff",
        border: `1px solid ${hovered ? service.accent + "28" : "rgba(0,0,0,0.06)"}`,
        boxShadow: hovered
          ? `0 12px 48px ${service.accent}14, 0 4px 16px rgba(0,0,0,0.06)`
          : "0 2px 12px rgba(0,0,0,0.04)",
        transition: "border 0.3s, box-shadow 0.3s",
      }}
    >
      {/* Corner crosshairs */}
      <Crosshair className="top-2 left-2" />
      <Crosshair className="top-2 right-2" />

      {/* Top gradient strip */}
      <div
        className="h-px w-full"
        style={{
          background: hovered
            ? `linear-gradient(90deg, transparent, ${service.accent}, ${service.accent2}, transparent)`
            : `linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)`,
          transition: "background 0.4s",
        }}
      />

      <div className="flex flex-col gap-5 p-6 flex-1">
        {/* Icon + header */}
        <div className="flex items-start gap-4">
          <motion.div
            animate={hovered ? { scale: 1.08, rotate: 2 } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex-shrink-0"
          >
            <ServiceIcon
              type={service.iconType}
              accent={service.accent}
              accent2={service.accent2}
              size={52}
            />
          </motion.div>

          <div className="flex-1 min-w-0">
            <h3
              className="font-bold text-[#0D0E15] leading-snug mb-1"
              style={{ fontSize: "1rem" }}
            >
              {service.title}
            </h3>
            <p
              className="text-xs font-medium"
              style={{ color: service.accent }}
            >
              {service.tagline}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-[#0D0E15]/58 leading-relaxed">
          {service.description}
        </p>

        {/* Realistic service mockup visual */}
        <div className="overflow-hidden rounded-xl">
          <ServiceMockup
            type={service.iconType as Parameters<typeof ServiceMockup>[0]["type"]}
            accent={service.accent}
            accent2={service.accent2}
          />
        </div>

        {/* Key features */}
        <ul className="flex flex-col gap-2 flex-1">
          {service.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5">
              <div
                className="mt-0.5 w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
                style={{
                  background: `${service.accent}14`,
                  border: `1px solid ${service.accent}25`,
                }}
              >
                <Check size={9} style={{ color: service.accent }} strokeWidth={2.5} />
              </div>
              <span className="text-xs text-[#0D0E15]/60 leading-relaxed">{feat}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          className="group/btn mt-1 w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all duration-250"
          style={{
            background: hovered
              ? `linear-gradient(135deg, ${service.accent}, ${service.accent2})`
              : `${service.accent}0d`,
            color: hovered ? "#ffffff" : service.accent,
            border: hovered ? "1px solid transparent" : `1px solid ${service.accent}22`,
            boxShadow: hovered ? `0 6px 20px ${service.accent}30` : "none",
            transition: "all 0.25s",
          }}
        >
          Learn More
          <ArrowUpRight
            size={14}
            className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200"
          />
        </button>
      </div>

      {/* Bottom gradient bar */}
      <div
        className="h-0.5 w-full"
        style={{
          background: hovered
            ? `linear-gradient(90deg, ${service.accent}, ${service.accent2})`
            : "transparent",
          transition: "background 0.4s",
        }}
      />
    </motion.article>
  );
}

/* Featured service — spans full width, horizontal layout */
export function FeaturedServiceCard({ service }: { service: ServiceItem }) {
  const [hovered, setHovered] = useState(false);
  const isDev = ["erp", "software", "web", "shopify", "wordpress", "api"].includes(service.iconType);

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative rounded-2xl overflow-hidden"
      style={{
        background: "#ffffff",
        border: `1px solid ${hovered ? service.accent + "30" : "rgba(0,0,0,0.07)"}`,
        boxShadow: hovered
          ? `0 20px 64px ${service.accent}16, 0 4px 20px rgba(0,0,0,0.05)`
          : "0 4px 20px rgba(0,0,0,0.05)",
        transition: "border 0.3s, box-shadow 0.3s",
      }}
    >
      {/* Crosshairs at corners */}
      <Crosshair className="top-3 left-3" />
      <Crosshair className="top-3 right-3" />
      <Crosshair className="bottom-3 left-3" />
      <Crosshair className="bottom-3 right-3" />

      {/* Top gradient accent */}
      <div
        className="h-px"
        style={{
          background: hovered
            ? `linear-gradient(90deg, transparent, ${service.accent}, ${service.accent2}, transparent)`
            : `linear-gradient(90deg, transparent, ${service.accent}40, ${service.accent2}40, transparent)`,
          transition: "background 0.4s",
        }}
      />

      <div className="grid md:grid-cols-2 gap-0">
        {/* Left: content */}
        <div className="flex flex-col gap-6 p-8 lg:p-10">
          <div className="flex items-center gap-2">
            <span
              className="px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: `${service.accent}12`,
                color: service.accent,
                border: `1px solid ${service.accent}25`,
              }}
            >
              Featured Service
            </span>
          </div>

          <div className="flex items-start gap-5">
            <motion.div
              animate={hovered ? { scale: 1.1, rotate: 3 } : { scale: 1, rotate: 0 }}
              transition={{ duration: 0.35 }}
            >
              <ServiceIcon
                type={service.iconType}
                accent={service.accent}
                accent2={service.accent2}
                size={64}
              />
            </motion.div>
            <div>
              <h3
                className="text-2xl text-[#0D0E15] leading-tight mb-1"
                style={{ fontWeight: 800 }}
              >
                {service.title}
              </h3>
              <p className="text-sm font-medium" style={{ color: service.accent }}>
                {service.tagline}
              </p>
            </div>
          </div>

          <p className="text-[#0D0E15]/58 leading-relaxed">{service.description}</p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {service.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <div
                  className="mt-0.5 w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
                  style={{ background: `${service.accent}14`, border: `1px solid ${service.accent}22` }}
                >
                  <Check size={9} style={{ color: service.accent }} strokeWidth={2.5} />
                </div>
                <span className="text-sm text-[#0D0E15]/60">{feat}</span>
              </li>
            ))}
          </ul>

          <div className="flex gap-3 pt-2">
            <button
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-white"
              style={{
                background: `linear-gradient(135deg, ${service.accent}, ${service.accent2})`,
                boxShadow: `0 6px 24px ${service.accent}35`,
              }}
            >
              Get Started
              <ArrowUpRight size={14} />
            </button>
            <button
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#0D0E15]/60 hover:text-[#0D0E15] transition-colors"
              style={{ border: "1px solid rgba(13,14,21,0.1)" }}
            >
              See Case Studies
            </button>
          </div>
        </div>

        {/* Right: visual */}
        <div
          className="relative min-h-[280px] flex items-center justify-center overflow-hidden"
          style={{
            background: `linear-gradient(145deg, ${service.accent}07, ${service.accent2}05)`,
            borderLeft: "1px solid rgba(0,0,0,0.05)",
          }}
        >
          {/* Ambient glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at 50% 50%, ${service.accent}18 0%, transparent 65%)`,
            }}
          />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(${service.accent}20 1px, transparent 1px),
                linear-gradient(90deg, ${service.accent}20 1px, transparent 1px)
              `,
              backgroundSize: "32px 32px",
            }}
          />

          <div className="relative z-10 w-full px-6 py-6">
            <ServiceMockup
              type={service.iconType as Parameters<typeof ServiceMockup>[0]["type"]}
              accent={service.accent}
              accent2={service.accent2}
            />
          </div>

          {/* Crosshairs inside visual panel */}
          <Crosshair className="top-4 right-4 opacity-15" />
          <Crosshair className="bottom-4 left-4 opacity-15" />
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="h-0.5"
        style={{
          background: hovered
            ? `linear-gradient(90deg, ${service.accent}, ${service.accent2})`
            : "transparent",
          transition: "background 0.4s",
        }}
      />
    </motion.article>
  );
}
