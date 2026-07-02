"use client";

import { motion } from "motion/react";

const PLACEHOLDER_CLIENTS = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  label: "Client Logo",
}));

function ClientLogoPlaceholder({ index }: { index: number }) {
  const opacity = 0.28 + (index % 3) * 0.06;

  return (
    <div className="flex flex-shrink-0 items-center gap-3 px-7 py-3">
      <div
        className="flex h-8 w-20 flex-shrink-0 items-center justify-center rounded-lg"
        style={{
          background: `rgba(13,14,21,${opacity * 0.08})`,
          border: `1px solid rgba(13,14,21,${opacity * 0.12})`,
        }}
        aria-hidden="true"
      >
        <div
          className="h-2.5 w-12 rounded-sm"
          style={{ background: `rgba(13,14,21,${opacity})` }}
        />
      </div>
      <span className="text-sm font-medium whitespace-nowrap text-[#0D0E15]/32">
        Client Logo
      </span>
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
    />
  );
}

export function Marquee() {
  const doubled = [...PLACEHOLDER_CLIENTS, ...PLACEHOLDER_CLIENTS];

  return (
    <section className="overflow-hidden py-14">
      <div className="container mx-auto mb-8 max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm tracking-wide text-[#0D0E15]/38"
        >
          Trusted by startups, local businesses, and growing brands worldwide.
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
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          >
            {doubled.map((client, i) => (
              <div key={`${client.id}-${i}`} className="flex items-center">
                <ClientLogoPlaceholder index={i} />
                {i < doubled.length - 1 && <Dot />}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
