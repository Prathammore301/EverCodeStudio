"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { BackToHomeLink } from "@/components/common/BackToHomeLink";
import { MockupDisplay } from "./BrowserMockup";
import { ROUTES } from "@/constants/routes";
import { POLISH, glassSurface } from "@/constants/polish";
import type { Project } from "@/data/portfolio";

const CATEGORY_LABELS: Record<string, string> = {
  erp: "ERP Systems",
  pos: "POS & Operations",
  web: "Web & E-Commerce",
};

const CLIENT_LABELS: Record<string, string> = {
  confidential: "Confidential Client",
  "private-enterprise": "Private Enterprise Client",
  internal: "Internal Product",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-[#0D0E15] sm:text-xl" style={{ fontWeight: 700 }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export function CaseStudyPage({ project }: { project: Project }) {
  const isInternal = project.clientType === "internal";

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-black/[0.06]">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(rgba(13,14,21,0.032) 1px, transparent 1px),
              linear-gradient(90deg, rgba(13,14,21,0.032) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-5 py-10 sm:px-6 sm:py-14">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <BackToHomeLink />
            <Link
              href={ROUTES.portfolio}
              className="inline-flex items-center gap-1.5 text-sm text-[#0D0E15]/50 transition-colors hover:text-[#0D0E15]"
            >
              <ArrowLeft size={14} />
              Back to Portfolio
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3 py-1 text-xs font-medium"
                style={{
                  background: `${project.accentColor}12`,
                  color: project.accentColor,
                  border: `1px solid ${project.accentColor}25`,
                }}
              >
                {CATEGORY_LABELS[project.category]}
              </span>
              <span
                className="rounded-full px-3 py-1 text-xs font-medium"
                style={{
                  background: isInternal ? "#EC489912" : "rgba(13,14,21,0.05)",
                  color: isInternal ? "#EC4899" : "rgba(13,14,21,0.55)",
                  border: isInternal ? "1px solid #EC489925" : "1px solid rgba(13,14,21,0.08)",
                }}
              >
                {project.status}
              </span>
              <span className="text-xs text-[#0D0E15]/35">{project.year}</span>
            </div>

            <h1
              className="mb-2 text-3xl leading-tight text-[#0D0E15] sm:text-4xl lg:text-5xl"
              style={{ fontWeight: 800 }}
            >
              {project.title}
            </h1>
            <p className="mb-1 text-sm font-medium" style={{ color: project.accentColor }}>
              {project.tagline}
            </p>
            <p className="text-sm text-[#0D0E15]/45">
              {CLIENT_LABELS[project.clientType]}
              {isInternal && " · Developed by Evercode Studio"}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Preview */}
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative overflow-hidden rounded-2xl"
          style={{
            height: 320,
            background: `linear-gradient(145deg, ${project.accentColor}08, ${project.accentColor2}06)`,
            border: "1px solid rgba(13,14,21,0.06)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 50% 50%, ${project.accentColor}15 0%, transparent 65%)`,
            }}
          />
          <div className="absolute inset-8 sm:inset-12">
            <MockupDisplay project={project} />
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-5xl px-5 pb-16 sm:px-6 sm:pb-24">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          <div className="flex flex-col gap-10 lg:col-span-2">
            <Section title="Project Overview">
              <p className="text-[#0D0E15]/65 leading-relaxed">{project.description}</p>
            </Section>

            <Section title="Business Challenge">
              <p className="text-[#0D0E15]/65 leading-relaxed">{project.problem}</p>
            </Section>

            <Section title="Solution Delivered">
              <p className="text-[#0D0E15]/65 leading-relaxed">{project.solution}</p>
            </Section>

            <Section title="Key Features">
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <div
                      className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded"
                      style={{
                        background: `${project.accentColor}14`,
                        border: `1px solid ${project.accentColor}25`,
                      }}
                    >
                      <Check size={9} style={{ color: project.accentColor }} strokeWidth={2.5} />
                    </div>
                    <span className="text-sm text-[#0D0E15]/60">{f}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Project Modules">
              <div className="grid gap-4 sm:grid-cols-3">
                {project.gallery.map((item) => (
                  <div
                    key={item.label}
                    className="overflow-hidden rounded-xl"
                    style={{
                      border: `1px solid ${project.accentColor}18`,
                      background: `linear-gradient(145deg, ${project.accentColor}08, ${project.accentColor2}05)`,
                    }}
                  >
                    <div
                      className="flex h-24 items-center justify-center px-4"
                      style={{
                        borderBottom: `1px solid ${project.accentColor}12`,
                        background: `linear-gradient(135deg, ${project.accentColor}12, transparent)`,
                      }}
                    >
                      <span
                        className="rounded-full px-3 py-1 text-xs font-semibold"
                        style={{
                          background: `${project.accentColor}14`,
                          color: project.accentColor,
                          border: `1px solid ${project.accentColor}22`,
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                    <p className="px-3 py-3 text-xs leading-relaxed text-[#0D0E15]/55">{item.caption}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Outcome">
              <div
                className="rounded-xl p-5"
                style={{
                  background: `${project.accentColor}07`,
                  border: `1px solid ${project.accentColor}18`,
                }}
              >
                <p className="text-[#0D0E15]/65 leading-relaxed">{project.results}</p>
              </div>
            </Section>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            <div
              className="relative rounded-2xl p-6 overflow-hidden"
              style={glassSurface({ accent: project.accentColor, elevated: true, opacity: 0.86 })}
            >
              <div className="glass-inner-highlight rounded-2xl" aria-hidden />
              <h3 className="mb-4 text-sm font-bold text-[#0D0E15]">Project Details</h3>
              <dl className="flex flex-col gap-3 text-sm">
                <div>
                  <dt className="text-[#0D0E15]/40 text-xs uppercase tracking-wider">Industry</dt>
                  <dd className="mt-0.5 text-[#0D0E15]/70">{project.industry}</dd>
                </div>
                <div>
                  <dt className="text-[#0D0E15]/40 text-xs uppercase tracking-wider">Status</dt>
                  <dd className="mt-0.5 text-[#0D0E15]/70">{project.status}</dd>
                </div>
                <div>
                  <dt className="text-[#0D0E15]/40 text-xs uppercase tracking-wider">Modules</dt>
                  <dd className="mt-1 flex flex-wrap gap-1">
                    {project.modules.map((m) => (
                      <span
                        key={m}
                        className="rounded-full px-2 py-0.5 text-[11px]"
                        style={{
                          background: `${project.accentColor}10`,
                          color: project.accentColor,
                          border: `1px solid ${project.accentColor}20`,
                        }}
                      >
                        {m}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#0D0E15]/40 text-xs uppercase tracking-wider">Technology</dt>
                  <dd className="mt-1 flex flex-wrap gap-1">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full px-2 py-0.5 text-[11px]"
                        style={{
                          background: "rgba(13,14,21,0.05)",
                          color: "rgba(13,14,21,0.55)",
                          border: "1px solid rgba(13,14,21,0.07)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#0D0E15]/40 text-xs uppercase tracking-wider">Services</dt>
                  <dd className="mt-1 flex flex-col gap-1">
                    {project.servicesProvided.map((s) => (
                      <span key={s} className="text-[#0D0E15]/60 text-xs">{s}</span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-2">
                <Link
                  href={ROUTES.contact}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02] ${POLISH.focusRing}`}
                  style={{
                    background: `linear-gradient(135deg, ${project.accentColor}, ${project.accentColor2})`,
                    boxShadow: `0 6px 24px ${project.accentColor}30`,
                  }}
                >
                  Start a Similar Project
                  <ArrowUpRight size={14} />
                </Link>
                <Link
                  href={ROUTES.portfolio}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 px-5 py-3 text-sm font-medium text-[#0D0E15]/60 transition-colors hover:text-[#0D0E15] ${POLISH.focusRing}`}
                >
                  View All Projects
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl px-3 py-3 text-center"
                  style={{
                    background: `${project.accentColor}08`,
                    border: `1px solid ${project.accentColor}18`,
                  }}
                >
                  <p className="text-base font-bold" style={{ color: project.accentColor }}>
                    {m.value}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#0D0E15]/45">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
