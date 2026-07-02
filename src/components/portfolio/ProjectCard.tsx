"use client";

import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { MockupDisplay } from "./BrowserMockup";
import type { Project } from "@/data/portfolio";

const CATEGORY_LABELS: Record<string, string> = {
  erp: "ERP & Enterprise",
  web: "Web & E-Commerce",
  branding: "Branding & Logos",
  video: "Video & Social Media",
};

function MetricBadge({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div
      className="flex flex-col items-center px-4 py-3 rounded-xl min-w-[80px]"
      style={{
        background: `${accent}09`,
        border: `1px solid ${accent}20`,
      }}
    >
      <span
        className="text-lg font-bold leading-none"
        style={{ color: accent }}
      >
        {value}
      </span>
      <span className="text-[10px] text-[#0D0E15]/45 mt-1 leading-tight text-center whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

function TagPill({ tag }: { tag: string }) {
  return (
    <span
      className="px-2.5 py-1 rounded-full text-xs font-medium"
      style={{
        background: "rgba(13,14,21,0.05)",
        color: "rgba(13,14,21,0.55)",
        border: "1px solid rgba(13,14,21,0.07)",
      }}
    >
      {tag}
    </span>
  );
}

/* ─── Featured (full-width split) ─── */
export function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-2xl overflow-hidden"
      style={{
        background: "#ffffff",
        border: "1px solid rgba(0,0,0,0.06)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.05)",
      }}
    >
      {/* Gradient hover border */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${project.accentColor}15, ${project.accentColor2}10)`,
          border: `1.5px solid ${project.accentColor}30`,
        }}
      />

      <div className={`grid lg:grid-cols-2 gap-0 ${isEven ? "" : "lg:grid-flow-col-dense"}`}>
        {/* Text side */}
        <div className={`flex flex-col justify-between p-8 lg:p-12 gap-8 ${isEven ? "" : "lg:col-start-2"}`}>
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: `${project.accentColor}12`,
                      color: project.accentColor,
                      border: `1px solid ${project.accentColor}25`,
                    }}
                  >
                    {CATEGORY_LABELS[project.category]}
                  </span>
                  <span className="text-xs text-[#0D0E15]/35">{project.year}</span>
                </div>
                <h2
                  className="text-2xl lg:text-3xl text-[#0D0E15] leading-tight"
                  style={{ fontWeight: 700 }}
                >
                  {project.title}
                </h2>
                <p
                  className="text-sm font-medium"
                  style={{ color: project.accentColor }}
                >
                  {project.tagline}
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-[#0D0E15]/60 leading-relaxed text-sm">
              {project.description}
            </p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => <TagPill key={t} tag={t} />)}
            </div>

            {/* Metrics */}
            <div className="flex flex-wrap gap-3">
              {project.metrics.map((m) => (
                <MetricBadge
                  key={m.label}
                  label={m.label}
                  value={m.value}
                  accent={project.accentColor}
                />
              ))}
            </div>

            {/* Results */}
            <div
              className="p-4 rounded-xl"
              style={{
                background: `${project.accentColor}07`,
                border: `1px solid ${project.accentColor}18`,
              }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: project.accentColor }}>
                Results
              </p>
              <p className="text-sm text-[#0D0E15]/65 leading-relaxed">{project.results}</p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex gap-3">
            <button
              className="group/btn relative inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-white overflow-hidden transition-all duration-200"
              style={{
                background: `linear-gradient(135deg, ${project.accentColor}, ${project.accentColor2})`,
                boxShadow: `0 6px 24px ${project.accentColor}35`,
              }}
            >
              <span>View Case Study</span>
              <ArrowUpRight size={15} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
            </button>
            <button
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#0D0E15]/60 hover:text-[#0D0E15] transition-colors duration-200"
              style={{ border: "1px solid rgba(13,14,21,0.1)" }}
            >
              <ExternalLink size={14} />
              <span>Live Site</span>
            </button>
          </div>
        </div>

        {/* Mockup side */}
        <div
          className={`relative min-h-[320px] lg:min-h-[440px] overflow-hidden ${isEven ? "" : "lg:col-start-1"}`}
          style={{
            background: `linear-gradient(145deg, ${project.accentColor}08, ${project.accentColor2}06)`,
            borderLeft: isEven ? `1px solid rgba(0,0,0,0.04)` : "none",
            borderRight: !isEven ? `1px solid rgba(0,0,0,0.04)` : "none",
          }}
        >
          {/* Glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at 50% 50%, ${project.accentColor}15 0%, transparent 65%)`,
            }}
          />
          <div className="absolute inset-6 lg:inset-10">
            <MockupDisplay project={project} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ─── Standard card (grid) ─── */
export function StandardCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group relative flex flex-col rounded-2xl overflow-hidden"
      style={{
        background: "#ffffff",
        border: "1px solid rgba(0,0,0,0.06)",
        boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
      }}
    >
      {/* Hover border glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{ border: `1.5px solid ${project.accentColor}35` }}
      />

      {/* Mockup area */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{
          height: project.mockupType === "video" ? 200 : 200,
          background: `linear-gradient(145deg, ${project.accentColor}0a, ${project.accentColor2}07)`,
          borderBottom: "1px solid rgba(0,0,0,0.04)",
        }}
      >
        {/* Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 50% 40%, ${project.accentColor}20 0%, transparent 65%)`,
          }}
        />
        <div className="absolute inset-4 lg:inset-6">
          <MockupDisplay project={project} />
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Category + year */}
        <div className="flex items-center justify-between">
          <span
            className="px-2.5 py-1 rounded-full text-xs font-medium"
            style={{
              background: `${project.accentColor}10`,
              color: project.accentColor,
              border: `1px solid ${project.accentColor}22`,
            }}
          >
            {CATEGORY_LABELS[project.category]}
          </span>
          <span className="text-xs text-[#0D0E15]/35">{project.year}</span>
        </div>

        {/* Title */}
        <div>
          <h3 className="font-semibold text-[#0D0E15] leading-snug mb-1">
            {project.title}
          </h3>
          <p className="text-xs font-medium" style={{ color: project.accentColor }}>
            {project.tagline}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm text-[#0D0E15]/55 leading-relaxed">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((t) => <TagPill key={t} tag={t} />)}
        </div>

        {/* Metrics */}
        <div className="flex gap-2 flex-wrap">
          {project.metrics.map((m) => (
            <MetricBadge key={m.label} label={m.label} value={m.value} accent={project.accentColor} />
          ))}
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* CTA */}
        <button
          className="group/btn w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all duration-200"
          style={{
            background: `${project.accentColor}0d`,
            color: project.accentColor,
            border: `1px solid ${project.accentColor}22`,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = `linear-gradient(135deg, ${project.accentColor}, ${project.accentColor2})`;
            (e.currentTarget as HTMLElement).style.color = "#ffffff";
            (e.currentTarget as HTMLElement).style.boxShadow = `0 6px 20px ${project.accentColor}30`;
            (e.currentTarget as HTMLElement).style.border = "1px solid transparent";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = `${project.accentColor}0d`;
            (e.currentTarget as HTMLElement).style.color = project.accentColor;
            (e.currentTarget as HTMLElement).style.boxShadow = "none";
            (e.currentTarget as HTMLElement).style.border = `1px solid ${project.accentColor}22`;
          }}
        >
          View Case Study
          <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
        </button>
      </div>
    </motion.article>
  );
}

/* ─── Wide card (branding full-width but shorter) ─── */
export function WideCard({ project, index }: { project: Project; index: number }) {
  const [, , accent, accent2] = project.mockupPalette;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative rounded-2xl overflow-hidden grid md:grid-cols-5 gap-0"
      style={{
        background: "#ffffff",
        border: "1px solid rgba(0,0,0,0.06)",
        boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
        minHeight: 280,
      }}
    >
      {/* Hover border */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{ border: `1.5px solid ${project.accentColor}30` }}
      />

      {/* Visual — 3 cols */}
      <div
        className="md:col-span-3 relative min-h-[240px] overflow-hidden"
        style={{
          background: `linear-gradient(145deg, ${project.mockupPalette[0]}, ${project.mockupPalette[1]})`,
          borderRight: "1px solid rgba(0,0,0,0.04)",
        }}
      >
        {/* Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 40% 50%, ${accent}35 0%, transparent 65%)`,
          }}
        />

        {/* Brand presentation mockup */}
        <div className="absolute inset-0 flex items-center justify-center gap-8 px-10">
          {/* Logo card */}
          <div
            className="rounded-2xl p-6 flex flex-col items-center gap-4 shadow-2xl"
            style={{
              background: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.12)",
              width: 120,
            }}
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
            >
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M7 7h14v3.5H7zM7 12.25h10.5v3.5H7zM7 17.5h7v3.5H7z" fill="white" fillOpacity="0.9" />
              </svg>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <div className="rounded-full" style={{ width: 56, height: 5, background: `${accent}80` }} />
              <div className="rounded-full" style={{ width: 40, height: 3, background: `${accent2}60` }} />
            </div>
          </div>

          {/* Color palette + type */}
          <div className="flex flex-col gap-4">
            <div className="flex gap-2">
              {[accent, accent2, project.mockupPalette[0], project.mockupPalette[3] || "#ffffff"].map((c, i) => (
                <div
                  key={i}
                  className="rounded-lg"
                  style={{
                    width: 28,
                    height: 28,
                    background: c,
                    border: "2px solid rgba(255,255,255,0.15)",
                    boxShadow: `0 4px 12px ${c}40`,
                  }}
                />
              ))}
            </div>
            <div className="flex flex-col gap-2">
              {["Aa", "Bb", "Cc"].map((letter, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span
                    className="text-white font-bold"
                    style={{ fontSize: 14 - i * 3, opacity: 0.8 }}
                  >
                    {letter}
                  </span>
                  <div
                    className="rounded-full"
                    style={{
                      flex: 1,
                      height: 3,
                      background: "rgba(255,255,255,0.2)",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Corner label */}
        <div
          className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-medium"
          style={{
            background: "rgba(255,255,255,0.12)",
            backdropFilter: "blur(8px)",
            color: "rgba(255,255,255,0.8)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          Brand Identity
        </div>
      </div>

      {/* Info — 2 cols */}
      <div className="md:col-span-2 flex flex-col justify-between p-7 gap-5">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span
              className="px-2.5 py-1 rounded-full text-xs font-medium"
              style={{
                background: `${project.accentColor}10`,
                color: project.accentColor,
                border: `1px solid ${project.accentColor}22`,
              }}
            >
              Branding & Logos
            </span>
            <span className="text-xs text-[#0D0E15]/35">{project.year}</span>
          </div>

          <div>
            <h3 className="font-bold text-[#0D0E15] text-lg leading-tight mb-1">
              {project.title}
            </h3>
            <p className="text-sm" style={{ color: project.accentColor }}>
              {project.tagline}
            </p>
          </div>

          <p className="text-sm text-[#0D0E15]/55 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => <TagPill key={t} tag={t} />)}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex gap-2 flex-wrap">
            {project.metrics.map((m) => (
              <MetricBadge key={m.label} label={m.label} value={m.value} accent={project.accentColor} />
            ))}
          </div>
          <button
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-white transition-all duration-200"
            style={{
              background: `linear-gradient(135deg, ${project.accentColor}, ${project.accentColor2})`,
              boxShadow: `0 4px 16px ${project.accentColor}30`,
            }}
          >
            View Case Study
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/* ─── Video card ─── */
export function VideoCard({ project, index }: { project: Project; index: number }) {
  const [bg, bg2, accent, accent2] = project.mockupPalette;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.07, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="group relative flex flex-col rounded-2xl overflow-hidden"
      style={{
        background: "#ffffff",
        border: "1px solid rgba(0,0,0,0.06)",
        boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
      }}
    >
      {/* Video thumbnail */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{
          height: 220,
          background: `linear-gradient(145deg, ${bg} 0%, ${bg2} 100%)`,
        }}
      >
        {/* Purple-orange glow effect */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 30% 70%, ${accent}40 0%, transparent 55%), radial-gradient(ellipse at 70% 30%, ${accent2}30 0%, transparent 55%)`,
          }}
        />

        {/* Film grain */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Scan lines */}
        {[15, 35, 55, 75, 95].map((y) => (
          <div
            key={y}
            className="absolute w-full"
            style={{ top: `${y}%`, height: "1px", background: "rgba(255,255,255,0.03)" }}
          />
        ))}

        {/* Category badge */}
        <div
          className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5"
          style={{
            background: "rgba(0,0,0,0.45)",
            backdropFilter: "blur(8px)",
            color: "rgba(255,255,255,0.85)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: accent }}
          />
          Video & Motion
        </div>

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="relative w-14 h-14 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            style={{
              background: `linear-gradient(135deg, ${accent}, ${accent2})`,
              boxShadow: `0 0 0 8px ${accent}20, 0 0 40px ${accent}45, 0 0 80px ${accent2}25`,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="white">
              <path d="M6 4l10 5-10 5z" />
            </svg>
          </div>
        </div>

        {/* Duration */}
        <div
          className="absolute bottom-4 right-4 px-2.5 py-1 rounded-lg text-xs font-medium"
          style={{
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(4px)",
            color: "rgba(255,255,255,0.9)",
          }}
        >
          2:34
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col p-6 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-[#0D0E15]/35">{project.client}</span>
            <span className="text-[#0D0E15]/20">·</span>
            <span className="text-xs text-[#0D0E15]/35">{project.year}</span>
          </div>
          <h3 className="font-semibold text-[#0D0E15] leading-snug mb-1">
            {project.title}
          </h3>
          <p className="text-xs font-medium" style={{ color: accent }}>
            {project.tagline}
          </p>
        </div>

        <p className="text-sm text-[#0D0E15]/55 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => <TagPill key={t} tag={t} />)}
        </div>

        <div className="flex gap-2 flex-wrap">
          {project.metrics.map((m) => (
            <MetricBadge key={m.label} label={m.label} value={m.value} accent={accent} />
          ))}
        </div>

        <button
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-white"
          style={{
            background: `linear-gradient(135deg, ${accent}, ${accent2})`,
            boxShadow: `0 4px 16px ${accent}30`,
          }}
        >
          View Case Study
          <ArrowUpRight size={14} />
        </button>
      </div>
    </motion.article>
  );
}
