"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, MessageSquare } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { POLISH, primaryButtonShadow } from "@/constants/polish";

export function CTASection() {
  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden"
          style={{ padding: "3px", background: "linear-gradient(135deg, #00D4FF, #2563EB, #7C3AED, #EC4899, #F97316)" }}
        >
          <div
            className="relative rounded-[22px] p-12 lg:p-20 overflow-hidden"
            style={{ background: "linear-gradient(145deg, #fafbff 0%, #f5f0ff 40%, #fff5f8 70%, #fffaf0 100%)" }}
          >
            {/* Grid */}
            <div
              className="absolute inset-0 opacity-[0.18] pointer-events-none"
              style={{
                backgroundImage: "linear-gradient(rgba(124,58,237,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.15) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            {/* Glows */}
            <div
              className="absolute top-0 left-1/4 w-96 h-48 opacity-22 pointer-events-none"
              style={{ background: "radial-gradient(ellipse, #00D4FF, transparent 70%)", filter: "blur(40px)" }}
            />
            <div
              className="absolute bottom-0 right-1/4 w-96 h-48 opacity-18 pointer-events-none"
              style={{ background: "radial-gradient(ellipse, #F97316, transparent 70%)", filter: "blur(40px)" }}
            />

            <div className="relative z-10 flex flex-col items-center text-center gap-8">
              {/* Badge */}
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm"
                style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)" }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: "linear-gradient(135deg, #00D4FF, #7C3AED)" }}
                />
                <span
                  style={{
                    background: "linear-gradient(90deg, #7C3AED, #EC4899)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                  className="font-medium"
                >
                  Available for new software projects
                </span>
              </div>

              <h2 className={`${POLISH.type.sectionTitle} text-[#0D0E15] max-w-3xl`} style={{ fontWeight: 800 }}>
                Ready to Scope Your
                <br />
                <span
                  style={{
                    background: "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Next Build?
                </span>
              </h2>

              <p className={`prose-width ${POLISH.type.sectionSubtitle} max-w-xl`}>
                Tell us about your ERP, SaaS, POS, or web application requirements.
                We respond within 24 hours with clear next steps.
              </p>

              <div className="flex flex-wrap gap-4 justify-center">
                <Link href={ROUTES.contact} className={`inline-block ${POLISH.focusRing} rounded-xl`}>
                  <motion.span
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl px-8 py-4 text-base font-semibold text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)",
                      boxShadow: primaryButtonShadow(),
                    }}
                  >
                    <motion.div
                      className="pointer-events-none absolute inset-0"
                      initial={{ x: "-100%", opacity: 0 }}
                      whileHover={{ x: "100%", opacity: 1 }}
                      transition={{ duration: 0.45 }}
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)",
                        width: "60%",
                      }}
                    />
                    <span className="relative z-10">Start Your Project</span>
                    <ArrowRight
                      size={POLISH.icon.md}
                      className="relative z-10 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </motion.span>
                </Link>

                <Link href={ROUTES.contact} className={`inline-block ${POLISH.focusRing} rounded-xl`}>
                  <motion.span
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2.5 rounded-xl px-8 py-4 text-base font-medium text-[#0D0E15] transition-all duration-200"
                    style={{
                      border: "1.5px solid rgba(255,255,255,0.92)",
                      background: "rgba(255,255,255,0.62)",
                      backdropFilter: "blur(16px)",
                      WebkitBackdropFilter: "blur(16px)",
                      boxShadow: "0 4px 20px rgba(13,14,21,0.05), 0 1px 0 rgba(255,255,255,0.95) inset",
                    }}
                  >
                    <MessageSquare size={POLISH.icon.md} className="opacity-60" />
                    <span>Book a Discovery Call</span>
                  </motion.span>
                </Link>
              </div>

              {/* Trust strip */}
              <div className="flex flex-wrap gap-8 justify-center text-sm text-[#0D0E15]/42 mt-2">
                {[
                  { dot: "#00D4FF", text: "hello@evercodestudio.com" },
                  { dot: "#7C3AED", text: "Free 30-min consultation" },
                  { dot: "#F97316", text: "Response within 24h" },
                ].map(({ dot, text }) => (
                  <div key={text} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: dot }} />
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
