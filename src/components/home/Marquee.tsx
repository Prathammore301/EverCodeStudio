"use client";

import { motion } from "motion/react";

const CAPABILITIES = [
  { label: "Enterprise ERP", color: "#00D4FF" },
  { label: "SaaS Platforms", color: "#2563EB" },
  { label: "Restaurant POS", color: "#EC4899" },
  { label: "Business Websites", color: "#7C3AED" },
  { label: "Shopify Stores", color: "#22C55E" },
  { label: "API Integrations", color: "#F97316" },
  { label: "Custom Software", color: "#7C3AED" },
  { label: "Cloud Deployment", color: "#00D4FF" },
];

function CapabilityPill({ label, color }: { label: string; color: string }) {
  return (
    <div className="flex flex-shrink-0 items-center gap-2.5 px-6 py-3">
      <span
        className="h-2 w-2 flex-shrink-0 rounded-full"
        style={{ background: color, boxShadow: `0 0 8px ${color}55` }}
        aria-hidden="true"
      />
      <span className="text-sm font-medium whitespace-nowrap text-[#0D0E15]/58">{label}</span>
    </div>
  );
}

function Dot() {
  return (
    <div
      className="h-1 w-1 flex-shrink-0 rounded-full"
      style={{
        background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(0,212,255,0.3))",
      }}
      aria-hidden="true"
    />
  );
}

export function Marquee() {
  const doubled = [...CAPABILITIES, ...CAPABILITIES];

  return (
    <section className="section-padding-compact overflow-hidden" aria-label="Services we build">
      <div className="container mx-auto mb-8 max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm leading-relaxed tracking-[-0.01em] text-[#0D0E15]/42"
        >
          Engineering ERP, SaaS, POS, and web systems for businesses in India and worldwide.
        </motion.p>
      </div>

      <div className="relative">
        <div
          className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-28"
          style={{ background: "linear-gradient(to right, #F8F9FA, transparent)" }}
        />
        <div
          className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-28"
          style={{ background: "linear-gradient(to left, #F8F9FA, transparent)" }}
        />

        <div className="flex overflow-hidden">
          <motion.div
            className="flex items-center"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          >
            {doubled.map((item, i) => (
              <div key={`${item.label}-${i}`} className="flex items-center">
                <CapabilityPill label={item.label} color={item.color} />
                {i < doubled.length - 1 && <Dot />}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
