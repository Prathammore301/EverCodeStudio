"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { HeroDashboard } from "./HeroDashboard";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Ambient glows */}
      <div
        className="absolute top-20 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none opacity-[0.18]"
        style={{
          background: "radial-gradient(circle, #00D4FF 0%, #2563EB 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute top-40 -right-40 w-[500px] h-[500px] rounded-full pointer-events-none opacity-[0.13]"
        style={{
          background: "radial-gradient(circle, #F97316 0%, #EC4899 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ── Left ── */}
          <div className="flex flex-col gap-7">
            {/* Badge */}
            <motion.div {...fadeUp(0.1)} className="flex">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm"
                style={{
                  background: "rgba(37,99,235,0.08)",
                  border: "1px solid rgba(37,99,235,0.18)",
                }}
              >
                <Sparkles size={14} style={{ color: "#7C3AED" }} />
                <span
                  className="font-medium"
                  style={{
                    background: "linear-gradient(90deg, #2563EB, #7C3AED)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Premium Digital Agency
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...fadeUp(0.2)}
              className="text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight text-[#0D0E15]"
              style={{ fontWeight: 800 }}
            >
              We Build{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Digital
              </span>
              <br />
              Products That{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #F97316 0%, #EC4899 50%, #7C3AED 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Matter
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              {...fadeUp(0.3)}
              className="text-lg text-[#0D0E15]/55 max-w-xl leading-relaxed"
            >
              From enterprise ERP systems to stunning brands — Evercode Studio
              delivers pixel-perfect engineering and creative work that grows
              real businesses.
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-4 items-center">
              <Link href={ROUTES.portfolio} className="inline-block focus:outline-none">
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl px-7 py-3.5 text-base font-semibold text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)",
                    boxShadow:
                      "0 8px 32px rgba(124,58,237,0.35), 0 1px 0 rgba(255,255,255,0.2) inset",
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
                  <span className="relative z-10">Explore Our Work</span>
                  <ArrowRight
                    size={16}
                    className="relative z-10 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </motion.span>
              </Link>

              <Link href={ROUTES.contact} className="inline-block focus:outline-none">
                <motion.span
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(0,0,0,0.04)" }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-base font-medium text-[#0D0E15] transition-colors duration-200"
                  style={{ border: "1.5px solid rgba(13,14,21,0.14)" }}
                >
                  <span>Book a Call</span>
                  <ArrowRight
                    size={16}
                    className="opacity-50 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </motion.span>
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div {...fadeUp(0.5)} className="flex items-center gap-4 pt-2">
              <div className="flex -space-x-2">
                {["#00D4FF", "#2563EB", "#7C3AED", "#EC4899"].map((c, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-[#F8F9FA] flex items-center justify-center text-white text-xs font-bold"
                    style={{ background: c, zIndex: 4 - i }}
                  >
                    {["A", "B", "C", "D"][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#F97316">
                      <path d="M6 0.5l1.545 3.13 3.455.502-2.5 2.437.59 3.44L6 8.385l-3.09 1.624.59-3.44L1 4.132l3.455-.502z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-[#0D0E15]/48">
                  Trusted by startups & growing brands worldwide
                </p>
              </div>
            </motion.div>
          </div>

          {/* ── Right: Premium dashboard preview ── */}
          <div className="relative">
            <HeroDashboard />
          </div>
        </div>
      </div>
    </section>
  );
}
