"use client";

import { motion, useReducedMotion } from "motion/react";
import { Database, Code2, UtensilsCrossed, Globe, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { POLISH, glassSurface } from "@/constants/polish";

interface BuildCard {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  accent: string;
  accent2: string;
  preview: React.ReactNode;
}

function ERPPreview({ accent, accent2 }: { accent: string; accent2: string }) {
  return (
    <div className="overflow-hidden rounded-xl" style={{ border: "1px solid rgba(13,14,21,0.06)", background: "#f8fafc" }}>
      <div className="flex gap-1 px-2 py-1.5" style={{ background: "#eef1f5", borderBottom: "1px solid rgba(13,14,21,0.05)" }}>
        {["#ff5f57", "#ffbd2e", "#28c840"].map((c) => (
          <div key={c} className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
        ))}
      </div>
      <div className="flex p-2 gap-2">
        <div className="w-8 flex-shrink-0 space-y-1">
          {[accent, accent2, "#7C3AED"].map((c, i) => (
            <div key={i} className="h-1.5 rounded" style={{ background: i === 0 ? c : `${c}30`, opacity: i === 0 ? 1 : 0.6 }} />
          ))}
        </div>
        <div className="flex-1 space-y-1.5">
          <div className="grid grid-cols-3 gap-1">
            {[accent, accent2, "#22C55E"].map((c) => (
              <div key={c} className="rounded p-1" style={{ background: `${c}10`, border: `1px solid ${c}18` }}>
                <div className="mb-0.5 h-1 w-2/3 rounded" style={{ background: `${c}40` }} />
                <div className="h-2 w-full rounded" style={{ background: `${c}25` }} />
              </div>
            ))}
          </div>
          <div className="flex h-6 items-end gap-0.5">
            {[40, 65, 50, 80, 55, 72].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 3 ? accent : `${accent}35` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AppPreview({ accent, accent2 }: { accent: string; accent2: string }) {
  return (
    <div className="overflow-hidden rounded-xl p-2" style={{ border: "1px solid rgba(13,14,21,0.06)", background: "#fff" }}>
      <div className="mb-2 flex items-center justify-between">
        <div className="h-1.5 w-12 rounded" style={{ background: accent }} />
        <div className="rounded-full px-2 py-0.5 text-[8px] font-semibold" style={{ background: `${accent2}12`, color: accent2 }}>3 active</div>
      </div>
      {["Vendor review", "Client onboarding", "Q3 report"].map((t, i) => (
        <div key={t} className="mb-1 flex items-center justify-between rounded-lg px-2 py-1.5 last:mb-0" style={{ background: "rgba(13,14,21,0.02)" }}>
          <span className="text-[9px] text-[#0D0E15]/70">{t}</span>
          <span className="rounded px-1.5 py-0.5 text-[7px] font-bold" style={{ background: `${[accent, "#F97316", "#22C55E"][i]}15`, color: [accent, "#F97316", "#22C55E"][i] }}>
            {["In Progress", "Pending", "Done"][i]}
          </span>
        </div>
      ))}
    </div>
  );
}

function POSPreview({ accent, accent2 }: { accent: string; accent2: string }) {
  return (
    <div className="overflow-hidden rounded-xl p-2" style={{ border: "1px solid rgba(13,14,21,0.06)", background: "#fafbfc" }}>
      <div className="mb-1.5 grid grid-cols-4 gap-0.5">
        {["T1", "T2", "T3", "T4"].map((t, i) => (
          <div key={t} className="rounded py-1 text-center text-[8px] font-bold" style={{ background: i < 2 ? `${accent}15` : "#fff", color: i < 2 ? accent : "rgba(13,14,21,0.4)", border: `1px solid ${accent}20` }}>{t}</div>
        ))}
      </div>
      <div className="rounded-lg p-1.5" style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.05)" }}>
        {[["Item A", "₹240"], ["Item B", "₹180"]].map(([item, price]) => (
          <div key={item as string} className="flex justify-between text-[8px] py-0.5">
            <span>{item}</span><span style={{ color: accent, fontWeight: 600 }}>{price}</span>
          </div>
        ))}
        <div className="mt-1 flex justify-between border-t pt-1 text-[9px] font-bold" style={{ borderColor: "rgba(13,14,21,0.06)" }}>
          <span>Total</span><span style={{ color: accent2 }}>₹420</span>
        </div>
      </div>
    </div>
  );
}

function WebsitePreview({ accent, accent2 }: { accent: string; accent2: string }) {
  return (
    <div className="overflow-hidden rounded-xl" style={{ border: "1px solid rgba(13,14,21,0.06)", background: "#fff" }}>
      <div className="flex gap-1 px-2 py-1" style={{ background: "#eef1f5" }}>
        {["#ff5f57", "#ffbd2e", "#28c840"].map((c) => <div key={c} className="h-1 w-1 rounded-full" style={{ background: c }} />)}
      </div>
      <div className="p-2">
        <div className="mb-1.5 h-1.5 w-10 rounded" style={{ background: accent }} />
        <div className="mb-1.5 rounded-lg p-2" style={{ background: `linear-gradient(135deg,${accent}12,${accent2}08)` }}>
          <div className="mb-1 h-2 w-4/5 rounded" style={{ background: "rgba(13,14,21,0.1)" }} />
          <div className="h-1.5 w-3/5 rounded" style={{ background: "rgba(13,14,21,0.05)" }} />
        </div>
        <div className="grid grid-cols-3 gap-1">
          {[accent, accent2, "#F97316"].map((c) => (
            <div key={c} className="rounded p-1" style={{ background: `${c}10` }}>
              <div className="mb-0.5 h-4 rounded" style={{ background: `${c}22` }} />
              <div className="h-1 w-2/3 rounded" style={{ background: "rgba(13,14,21,0.06)" }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const CARDS: BuildCard[] = [
  {
    icon: Database,
    title: "Enterprise ERP",
    description: "Manage operations, inventory, HR, finance and reporting from one platform.",
    features: ["Multi-module architecture", "Role-based access", "Real-time dashboards", "Branch management"],
    accent: "#00D4FF",
    accent2: "#2563EB",
    preview: <ERPPreview accent="#00D4FF" accent2="#2563EB" />,
  },
  {
    icon: Code2,
    title: "Business Applications",
    description: "Custom software tailored to your workflow.",
    features: ["Workflow automation", "Admin panels", "API integrations", "Scalable architecture"],
    accent: "#7C3AED",
    accent2: "#2563EB",
    preview: <AppPreview accent="#7C3AED" accent2="#2563EB" />,
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant POS",
    description: "Billing, inventory, kitchen orders and analytics.",
    features: ["Table billing", "Kitchen display", "GST invoicing", "Daily reports"],
    accent: "#EC4899",
    accent2: "#F97316",
    preview: <POSPreview accent="#EC4899" accent2="#F97316" />,
  },
  {
    icon: Globe,
    title: "Business Websites",
    description: "High-performance websites built for growth.",
    features: ["Responsive design", "SEO structure", "Fast load times", "Lead capture forms"],
    accent: "#2563EB",
    accent2: "#7C3AED",
    preview: <WebsitePreview accent="#2563EB" accent2="#7C3AED" />,
  },
];

function BuildCardItem({ card, index }: { card: BuildCard; index: number }) {
  const reduceMotion = useReducedMotion();
  const Icon = card.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={reduceMotion ? undefined : POLISH.hoverLift}
      className="group relative flex flex-col overflow-hidden rounded-2xl"
      style={glassSurface({ accent: card.accent, opacity: 0.84 })}
    >
      <div className="glass-inner-highlight rounded-2xl" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-400 group-hover:opacity-100"
        style={{
          background: `linear-gradient(135deg, ${card.accent}06, ${card.accent2}04)`,
          boxShadow: `inset 0 0 0 1px ${card.accent}18`,
        }}
      />

      <div className="relative flex flex-col gap-5 p-6 sm:gap-6 sm:p-7">
        <div className="flex items-start gap-4">
          <motion.div
            className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
            style={{
              background: `linear-gradient(135deg, ${card.accent}15, ${card.accent2}10)`,
              border: `1px solid ${card.accent}25`,
              boxShadow: `0 8px 24px ${card.accent}12`,
            }}
          >
            <Icon size={POLISH.icon.xl} strokeWidth={POLISH.icon.stroke} style={{ color: card.accent }} aria-hidden />
          </motion.div>
          <div>
            <h3 className="text-lg font-bold tracking-[-0.02em] text-[#0D0E15] sm:text-xl" style={{ fontWeight: 700 }}>
              {card.title}
            </h3>
            <p className={`mt-1.5 ${POLISH.type.body}`}>{card.description}</p>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-2">
          {card.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Check size={POLISH.icon.sm} className="mt-0.5 flex-shrink-0 text-[#22C55E]" strokeWidth={2.5} aria-hidden />
              <span className="text-xs text-[#0D0E15]/55">{f}</span>
            </li>
          ))}
        </ul>

        <motion.div
          className="overflow-hidden rounded-xl transition-transform duration-400 group-hover:scale-[1.015]"
          style={{ boxShadow: "0 8px 28px rgba(13,14,21,0.06)" }}
        >
          {card.preview}
        </motion.div>
      </div>

      <div
        className="h-0.5 w-full scale-x-0 transition-transform duration-400 group-hover:scale-x-100"
        style={{ background: `linear-gradient(90deg, ${card.accent}, ${card.accent2})`, transformOrigin: "left" }}
      />
    </motion.article>
  );
}

export function WhatWeBuild() {
  return (
    <section
      id="what-we-build"
      className="section-padding relative overflow-hidden bg-[#F8F9FA]"
      aria-labelledby="what-we-build-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(rgba(13,14,21,0.024) 1px, transparent 1px),
            linear-gradient(90deg, rgba(13,14,21,0.024) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 text-center sm:mb-14"
        >
          <h2
            id="what-we-build-heading"
            className={`text-balance ${POLISH.type.sectionTitle} text-[#0D0E15]`}
            style={{ fontWeight: 800 }}
          >
            What We Build
          </h2>
          <p className={`prose-width mx-auto mt-4 ${POLISH.type.sectionSubtitle}`}>
            Software engineered around real business operations.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:gap-7">
          {CARDS.map((card, i) => (
            <BuildCardItem key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
