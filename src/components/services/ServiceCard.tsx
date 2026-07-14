"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { Check, ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "./ServiceIcons";
import { ServiceMockup } from "./ServiceMockup";
import { ROUTES } from "@/constants/routes";
import { POLISH, glassSurface, glassHoverShadow } from "@/constants/polish";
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

/* ────────────────────────────────────────────
   Main ServiceCard
─────────────────────────────────────────── */
export function ServiceCard({
  service,
  index,
  section: _section,
}: {
  service: ServiceItem;
  index: number;
  section: "dev" | "creative";
}) {
  const [hovered, setHovered] = useState(false);
  const delay = (index % 4) * 0.07;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.58, delay, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6, transition: { duration: 0.22 } }}
      className="group relative flex flex-col overflow-hidden rounded-2xl"
      style={{
        ...glassSurface({ accent: service.accent, elevated: hovered, opacity: hovered ? 0.9 : 0.82 }),
        boxShadow: hovered ? glassHoverShadow(service.accent) : glassSurface({ accent: service.accent }).boxShadow,
        transition: "box-shadow 0.35s ease, transform 0.35s ease",
      }}
    >
      <div className="glass-inner-highlight rounded-2xl" aria-hidden />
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
        <p className={`${POLISH.type.body}`}>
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
        <Link href={ROUTES.contact} className={`mt-1 w-full ${POLISH.focusRing}`}>
          <span
            className="group/btn flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium transition-all duration-250"
            style={{
              background: hovered
                ? `linear-gradient(135deg, ${service.accent}, ${service.accent2})`
                : `${service.accent}0d`,
              color: hovered ? "#ffffff" : service.accent,
              border: hovered ? "1px solid transparent" : `1px solid ${service.accent}22`,
              boxShadow: hovered ? `0 6px 20px ${service.accent}30` : "none",
            }}
          >
            Get Started
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            />
          </span>
        </Link>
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

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative overflow-hidden rounded-2xl"
      style={{
        ...glassSurface({ accent: service.accent, elevated: hovered, opacity: hovered ? 0.9 : 0.84 }),
        boxShadow: hovered ? glassHoverShadow(service.accent) : glassSurface({ accent: service.accent }).boxShadow,
        transition: "box-shadow 0.35s ease",
      }}
    >
      <div className="glass-inner-highlight rounded-2xl" aria-hidden />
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

          <p className={`${POLISH.type.body}`}>{service.description}</p>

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
            <Link
              href={ROUTES.contact}
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium text-white ${POLISH.focusRing}`}
              style={{
                background: `linear-gradient(135deg, ${service.accent}, ${service.accent2})`,
                boxShadow: `0 6px 24px ${service.accent}35`,
              }}
            >
              Get Started
              <ArrowUpRight size={14} />
            </Link>
            <Link
              href={ROUTES.portfolio}
              className={`inline-flex items-center gap-2 rounded-xl border border-black/10 px-5 py-3 text-sm font-medium text-[#0D0E15]/60 transition-colors hover:text-[#0D0E15] ${POLISH.focusRing}`}
            >
              See Case Studies
            </Link>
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
