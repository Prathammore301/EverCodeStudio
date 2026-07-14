"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { LeftPanel } from "./LeftPanel";
import { MultiStepForm } from "./FormSteps";
import { ROUTES } from "@/constants/routes";
import { siteConfig } from "@/config/site.config";

/* ─── Animated page background ─────────────── */
function PageBackground() {
  return (
    <>
      {/* Engineering grid */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(13,14,21,0.024) 1px, transparent 1px),
            linear-gradient(90deg, rgba(13,14,21,0.024) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />
      {/* Cyan blob top-left */}
      <motion.div
        className="fixed pointer-events-none z-0"
        style={{ top: -120, left: -100, width: 700, height: 700 }}
        animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: "radial-gradient(ellipse at 40% 40%, rgba(0,212,255,0.09) 0%, rgba(37,99,235,0.05) 45%, transparent 70%)",
            filter: "blur(48px)",
          }}
        />
      </motion.div>
      {/* Pink blob bottom-right */}
      <motion.div
        className="fixed pointer-events-none z-0"
        style={{ bottom: -120, right: -100, width: 700, height: 700 }}
        animate={{ x: [0, -25, 0], y: [0, 18, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: "radial-gradient(ellipse at 60% 60%, rgba(236,72,153,0.08) 0%, rgba(124,58,237,0.05) 40%, transparent 68%)",
            filter: "blur(48px)",
          }}
        />
      </motion.div>
      {/* Centre ambient pulse */}
      <motion.div
        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"
        style={{ width: 600, height: 400 }}
        animate={{ opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: "radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.05) 0%, transparent 70%)",
            filter: "blur(32px)",
          }}
        />
      </motion.div>
    </>
  );
}

/* ─── Crosshair accent ──────────────────────── */
function Crosshair({ className = "", size = 18, opacity = 0.13 }: { className?: string; size?: number; opacity?: number }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 18 18" fill="none"
      className={`absolute pointer-events-none select-none ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <line x1="9" y1="0" x2="9" y2="18" stroke="#0D0E15" strokeWidth="1" />
      <line x1="0" y1="9" x2="18" y2="9" stroke="#0D0E15" strokeWidth="1" />
      <circle cx="9" cy="9" r="2" fill="#7C3AED" fillOpacity="0.5" />
    </svg>
  );
}

/* ─── FAQ Section ───────────────────────────── */
const FAQS = [
  {
    q: "How long does a discovery call take?",
    a: "Usually 30 minutes. We cover your goals, timeline, and budget and leave you with a clear next step — no obligation.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes — we're based in Vadodara, India and work fully remote with clients across the globe. We adapt to your timezone.",
  },
  {
    q: "What happens after I submit this form?",
    a: "Your brief is delivered to our team at hello@evercodestudio.com. We review it personally and respond within one business day with next steps.",
  },
];

function FAQSection() {
  return (
    <section className="py-14 px-0" aria-labelledby="faq-heading">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="text-center mb-9"
      >
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.18em] mb-3"
          style={{ background: "linear-gradient(90deg, #7C3AED, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
        >
          Common Questions
        </p>
        <h2 id="faq-heading" className="text-2xl font-bold text-[#0D0E15] tracking-tight">
          Before You Reach Out
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-4">
        {FAQS.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.48, delay: i * 0.09 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="relative p-5 rounded-2xl overflow-hidden group"
            style={{
              background: "rgba(255,255,255,0.8)",
              border: "1px solid rgba(0,0,0,0.06)",
              boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
              backdropFilter: "blur(8px)",
            }}
          >
            <div
              className="absolute top-0 inset-x-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-350"
              style={{ background: `linear-gradient(90deg, transparent, ${["#00D4FF","#7C3AED","#EC4899"][i]}, transparent)` }}
            />
            <Crosshair className="top-2 left-2" size={14} opacity={0.09} />
            <div
              className="w-7 h-7 rounded-xl flex items-center justify-center mb-3 text-xs font-bold text-white"
              style={{ background: `linear-gradient(135deg, ${["#00D4FF","#7C3AED","#EC4899"][i]}, ${["#2563EB","#EC4899","#F97316"][i]})` }}
            >
              {i + 1}
            </div>
            <h4 className="font-semibold text-[#0D0E15] text-sm mb-1.5 leading-snug">{faq.q}</h4>
            <p className="text-sm text-[#0D0E15]/52 leading-relaxed">{faq.a}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─── Main page ─────────────────────────────── */
export function ContactPage() {
  return (
    <div className="min-h-screen relative" style={{ background: "#f7f8fc", color: "#0D0E15" }}>
      <PageBackground />

      <div className="relative z-10">
        {/*
          Outer wrapper:
          - Responsive horizontal padding
          - pt accounts for GlobalHeader (~72px) + breathing room
          - max-w-[1500px] fills large displays without overflow
        */}
        <div
          className="mx-auto w-full"
          style={{
            maxWidth: 1500,
            padding: "clamp(80px,8vw,100px) clamp(16px,3vw,48px) 0",
          }}
        >
          {/* ═══ Unified glassmorphism container ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-3xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.72)",
              backdropFilter: "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
              boxShadow:
                "0 1px 0 rgba(255,255,255,0.9) inset, " +
                "0 32px 96px rgba(13,14,21,0.08), " +
                "0 8px 32px rgba(13,14,21,0.04), " +
                "0 2px 8px rgba(13,14,21,0.03)",
              border: "1px solid rgba(255,255,255,0.85)",
              outline: "1px solid rgba(13,14,21,0.035)",
              outlineOffset: -1,
            }}
          >
            <div className="glass-inner-highlight rounded-3xl" aria-hidden />
            {/* Shared gradient mesh */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `
                  radial-gradient(ellipse at 15% 20%, rgba(0,212,255,0.07) 0%, transparent 50%),
                  radial-gradient(ellipse at 85% 80%, rgba(236,72,153,0.06) 0%, transparent 50%),
                  radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.04) 0%, transparent 65%)
                `,
              }}
            />

            {/* Top reflection shimmer */}
            <div
              className="absolute inset-x-0 top-0 h-px pointer-events-none"
              style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)" }}
            />

            {/* Corner crosshairs */}
            <Crosshair className="top-4 left-4" opacity={0.1} />
            <Crosshair className="top-4 right-4" opacity={0.1} />
            <Crosshair className="bottom-4 left-4" opacity={0.08} />
            <Crosshair className="bottom-4 right-4" opacity={0.08} />

            {/*
              ═══ RESPONSIVE SPLIT GRID ═══
              - < 992px  → single column (mobile/small tablet)
              - 992–1279px → equal 2-column (tablet landscape)
              - ≥ 1280px  → 5/7 weighted split (desktop)

              Both cells use `align-items: stretch` (grid default) so
              they're always the same height — no sticky, no fixed heights.
            */}
            <div
              className="grid grid-cols-1"
              style={{
                /* Inline responsive grid — avoids Tailwind breakpoint mismatch */
                display: "grid",
                gridTemplateColumns: "1fr",
              }}
            >
              {/* Override via CSS custom property for wider screens */}
              <style>{`
                @media (min-width: 992px) {
                  .ec-split-grid { grid-template-columns: 1fr 1fr !important; }
                }
                @media (min-width: 1280px) {
                  .ec-split-grid { grid-template-columns: 5fr 7fr !important; }
                }
              `}</style>
              <div
                className="ec-split-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  alignItems: "stretch",
                }}
              >
                {/* ─── LEFT: Information panel ─── */}
                <div
                  className="relative flex flex-col"
                  style={{
                    padding: "clamp(28px,4vw,52px)",
                    background: "rgba(248,249,255,0.45)",
                    borderRight: "1px solid rgba(255,255,255,0.5)",
                    /* On mobile the border-right becomes border-bottom */
                  }}
                >
                  {/* Left inner gradient mesh */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: "radial-gradient(ellipse at 30% 60%, rgba(0,212,255,0.05) 0%, transparent 65%)" }}
                  />
                  <div className="relative z-10 flex flex-col h-full">
                    <LeftPanel />
                  </div>
                </div>

                {/* ─── RIGHT: Form panel ─── */}
                <div
                  className="relative flex flex-col"
                  style={{
                    padding: "clamp(28px,4vw,52px)",
                    background: "rgba(255,255,255,0.38)",
                  }}
                >
                  {/* Right inner gradient mesh */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: "radial-gradient(ellipse at 70% 30%, rgba(124,58,237,0.04) 0%, transparent 60%)" }}
                  />

                  <div className="relative z-10 flex flex-col h-full w-full" style={{ maxWidth: 580, margin: "0 auto" }}>
                    {/* Form eyebrow */}
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.2 }}
                      className="mb-6 flex-shrink-0"
                    >
                      <div
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-4"
                        style={{ background: "rgba(0,212,255,0.07)", border: "1px solid rgba(0,212,255,0.22)" }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#00D4FF" }} />
                        <span
                          className="font-semibold"
                          style={{ background: "linear-gradient(90deg, #00D4FF, #2563EB)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
                        >
                          Project Discovery Form
                        </span>
                      </div>
                      <h2 className="text-[1.75rem] text-[#0D0E15] leading-tight mb-1.5 tracking-tight" style={{ fontWeight: 800 }}>
                        Start Your Project
                      </h2>
                      <p className="text-sm text-[#0D0E15]/48 leading-relaxed">
                        3 steps · under 3 minutes · we read every brief personally.
                      </p>
                    </motion.div>

                    {/* Form card */}
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="relative rounded-2xl overflow-hidden flex-1"
                      style={{
                        background: "rgba(255,255,255,0.88)",
                        border: "1px solid rgba(255,255,255,0.92)",
                        boxShadow: "0 8px 40px rgba(13,14,21,0.06), 0 1px 0 rgba(255,255,255,0.98) inset",
                        backdropFilter: "blur(16px)",
                        WebkitBackdropFilter: "blur(16px)",
                      }}
                    >
                      <div className="glass-inner-highlight rounded-2xl" aria-hidden />
                      {/* Gradient top stripe */}
                      <div
                        className="h-[2px] w-full flex-shrink-0"
                        style={{ background: "linear-gradient(90deg, #00D4FF, #2563EB, #7C3AED, #EC4899, #F97316)" }}
                      />
                      <div className="p-6 md:p-7">
                        <MultiStepForm />
                      </div>
                    </motion.div>

                    {/* Trust badges */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.45 }}
                      className="flex flex-wrap gap-4 justify-center mt-5 flex-shrink-0"
                    >
                      {[
                        { dot: "#00D4FF", text: "Free consultation" },
                        { dot: "#7C3AED", text: "Response in 24h" },
                        { dot: "#F97316", text: "No spam, ever" },
                      ].map(({ dot, text }) => (
                        <div key={text} className="flex items-center gap-1.5 text-xs text-[#0D0E15]/38">
                          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: dot }} />
                          {text}
                        </div>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>

          </motion.div>
          {/* end unified glass container */}

          {/* ── FAQ section (inside max-width wrapper, outside glass) ── */}
          <div
            className="mx-auto"
            style={{ maxWidth: 1100, padding: "0 clamp(0px,1vw,24px)" }}
          >
            <FAQSection />
          </div>

          {/* ── Footer strip ── */}
          <div
            className="pb-8 text-center text-[11px] text-[#0D0E15]/32"
            style={{ borderTop: "1px solid rgba(0,0,0,0.05)", paddingTop: 20 }}
          >
            <span>© {new Date().getFullYear()} {siteConfig.copyright} · {siteConfig.location} · </span>
            <Link
              href={ROUTES.privacyPolicy}
              className="hover:opacity-70 transition-opacity focus:outline-none focus-visible:underline"
              style={{ background: "linear-gradient(90deg, #7C3AED, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
            >
              Privacy Policy
            </Link>
            <span> · </span>
            <Link
              href={ROUTES.termsAndConditions}
              className="hover:opacity-70 transition-opacity focus:outline-none focus-visible:underline"
              style={{ background: "linear-gradient(90deg, #2563EB, #7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
            >
              Terms of Service
            </Link>
          </div>

        </div>
        {/* end outer wrapper */}
      </div>
    </div>
  );
}
