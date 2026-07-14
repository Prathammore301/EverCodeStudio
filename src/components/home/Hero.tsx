"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { BRAND_GRADIENT } from "@/constants/brand";
import { POLISH, glassSurface, primaryButtonShadow } from "@/constants/polish";
import { HeroBackground } from "./HeroBackground";
import { HeroScrollIndicator } from "./HeroScrollIndicator";

const HeroSoftwareVisualization = dynamic(
  () => import("./HeroSoftwareVisualization").then((m) => m.HeroSoftwareVisualization),
  {
    ssr: false,
    loading: () => <div className="mt-10 h-[300px] w-full sm:mt-12 sm:h-[400px]" aria-hidden />,
  },
);

const TRUST_ITEMS = [
  "Custom Software",
  "ERP Systems",
  "SaaS Products",
  "POS Solutions",
  "Built in India",
] as const;

const TECH_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Laravel",
  "Node.js",
  "Shopify",
  "Docker",
  "PostgreSQL",
  "GitHub",
  "Vercel",
] as const;

const fadeUp = (delay = 0, reduceMotion: boolean | null) => ({
  initial: { opacity: 0, y: reduceMotion ? 0 : 20, filter: reduceMotion ? "none" : "blur(3px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : delay, ease: POLISH.ease },
});

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }, []);

  const parallaxX = (mouse.x - 0.5) * 2;
  const parallaxY = (mouse.y - 0.5) * 2;

  return (
    <section
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[92px] pb-10 sm:pt-[8.5rem] sm:pb-14"
      aria-labelledby="hero-heading"
      onMouseMove={handleMouseMove}
    >
      <HeroBackground mouseX={mouse.x} mouseY={mouse.y} />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-5 text-center sm:px-6">
        {/* Badge */}
        <motion.div {...fadeUp(0.04, reduceMotion)} className="flex justify-center">
          <div
            className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-full px-4 py-2 text-sm"
            style={glassSurface({ opacity: 0.82, elevated: true })}
          >
            <div className="glass-inner-highlight rounded-full" aria-hidden />
            <span className="relative h-1.5 w-1.5 rounded-full bg-[#22C55E]" aria-hidden />
            <span className="relative font-medium tracking-[-0.01em] text-[#0D0E15]/72">
              Enterprise Software Engineering
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          id="hero-heading"
          {...fadeUp(0.1, reduceMotion)}
          className={`mt-6 max-w-4xl text-balance text-[#0D0E15] sm:mt-7 ${POLISH.type.display}`}
          style={{ fontWeight: 800 }}
        >
          Software That Simplifies
          <br />
          <span
            style={{
              background: BRAND_GRADIENT,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Business.
          </span>
        </motion.h1>

        {/* Supporting copy */}
        <motion.p
          {...fadeUp(0.18, reduceMotion)}
          className={`prose-width mt-6 sm:mt-7 ${POLISH.type.sectionSubtitle}`}
        >
          We design and build custom ERP systems, SaaS platforms, restaurant POS solutions, business
          applications and high-performance websites that help businesses operate smarter, grow faster
          and scale with confidence.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.26, reduceMotion)}
          className="mt-8 flex w-full max-w-md flex-col gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3.5"
        >
          <Link href={ROUTES.contact} className={`w-full sm:w-auto ${POLISH.focusRing}`}>
            <motion.span
              whileHover={reduceMotion ? undefined : { scale: 1.025, y: -1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.975 }}
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-7 py-3.5 text-[15px] font-semibold tracking-[-0.01em] text-white sm:inline-flex sm:px-8 sm:py-4"
              style={{
                background: BRAND_GRADIENT,
                boxShadow: primaryButtonShadow(),
              }}
              onHoverStart={(e) => {
                if (!reduceMotion) (e.target as HTMLElement).style.boxShadow = primaryButtonShadow("hover");
              }}
              onHoverEnd={(e) => {
                (e.target as HTMLElement).style.boxShadow = primaryButtonShadow();
              }}
            >
              {!reduceMotion && (
                <motion.div
                  className="pointer-events-none absolute inset-0"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.55, ease: "easeInOut" }}
                  style={{
                    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)",
                    width: "50%",
                  }}
                />
              )}
              <span className="relative z-10">Start Your Project</span>
              <ArrowRight
                size={POLISH.icon.md}
                strokeWidth={POLISH.icon.stroke}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              />
            </motion.span>
          </Link>

          <Link href={ROUTES.portfolio} className={`w-full sm:w-auto ${POLISH.focusRing}`}>
            <motion.span
              whileHover={reduceMotion ? undefined : { scale: 1.015, y: -1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.985 }}
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-[#0D0E15] sm:inline-flex sm:px-8 sm:py-4"
              style={glassSurface({ opacity: 0.68 })}
            >
              <div className="glass-inner-highlight rounded-xl" aria-hidden />
              <span className="relative">Explore Our Work</span>
              <ArrowRight
                size={POLISH.icon.md}
                strokeWidth={POLISH.icon.stroke}
                className="relative opacity-40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-70"
                aria-hidden
              />
            </motion.span>
          </Link>
        </motion.div>

        {/* Trust row */}
        <motion.div
          {...fadeUp(0.34, reduceMotion)}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 sm:mt-8 sm:gap-x-6"
        >
          {TRUST_ITEMS.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 text-[13px] tracking-[-0.01em] text-[#0D0E15]/52 sm:text-sm"
            >
              <Check size={POLISH.icon.sm} className="text-[#22C55E]" strokeWidth={2.5} aria-hidden />
              {item}
            </span>
          ))}
        </motion.div>

        {/* Business trust */}
        <motion.p
          {...fadeUp(0.4, reduceMotion)}
          className={`prose-width-narrow mt-6 ${POLISH.type.bodyMuted}`}
        >
          Trusted by businesses across India and worldwide for custom ERP, SaaS, POS, and web systems.
        </motion.p>

        {/* Tech pills */}
        <motion.div
          {...fadeUp(0.46, reduceMotion)}
          className="mt-5 flex max-w-3xl flex-wrap items-center justify-center gap-2 sm:mt-6"
        >
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="relative overflow-hidden rounded-full px-3 py-1.5 text-[11px] font-medium tracking-[-0.01em] text-[#0D0E15]/58 sm:text-xs"
              style={glassSurface({ opacity: 0.72 })}
            >
              <div className="glass-inner-highlight rounded-full" aria-hidden />
              <span className="relative">{tech}</span>
            </span>
          ))}
        </motion.div>

        {/* Ecosystem */}
        <HeroSoftwareVisualization parallaxX={parallaxX} parallaxY={parallaxY} />

        <HeroScrollIndicator />
      </div>
    </section>
  );
}
