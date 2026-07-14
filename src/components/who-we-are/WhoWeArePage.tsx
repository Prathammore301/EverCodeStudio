"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Target, Zap, Heart, Shield } from "lucide-react";
import { ROUTES } from "@/constants/routes";

const values = [
  {
    Icon: Target,
    title: "Precision",
    color: "#00D4FF",
    color2: "#2563EB",
    text: "Requirements, architecture, and implementation are handled with care. We build software that teams can rely on after launch.",
  },
  {
    Icon: Zap,
    title: "Delivery",
    color: "#7C3AED",
    color2: "#EC4899",
    text: "Clear milestones, regular updates, and practical communication keep projects moving without unnecessary process overhead.",
  },
  {
    Icon: Heart,
    title: "Partnership",
    color: "#EC4899",
    color2: "#F97316",
    text: "We work as an extension of your team — focused on outcomes, maintainability, and software that supports real business operations.",
  },
  {
    Icon: Shield,
    title: "Integrity",
    color: "#F97316",
    color2: "#FBBF24",
    text: "Honest scoping, transparent pricing, and straightforward recommendations. If something is not the right fit, we say so early.",
  },
];

const capabilities = [
  {
    name: "Full-Stack Engineering",
    role: "React, Next.js, Node.js & databases",
    initials: "FS",
    color: "#00D4FF",
    color2: "#2563EB",
  },
  {
    name: "ERP & Business Systems",
    role: "Operations, finance & inventory platforms",
    initials: "ERP",
    color: "#7C3AED",
    color2: "#EC4899",
  },
  {
    name: "Product & UI Engineering",
    role: "Web apps, dashboards & client portals",
    initials: "UI",
    color: "#2563EB",
    color2: "#00D4FF",
  },
  {
    name: "Delivery & Support",
    role: "Deployment, QA & post-launch care",
    initials: "DL",
    color: "#F97316",
    color2: "#FBBF24",
  },
];

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 } as const,
    viewport: { once: true as const },
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
  };
}

export function WhoWeArePage() {
  return (
    <div className="min-h-screen" style={{ background: "#ffffff", color: "#0D0E15" }}>
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(13,14,21,0.026) 1px, transparent 1px), linear-gradient(90deg, rgba(13,14,21,0.026) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10">
        <section className="relative overflow-hidden px-6 pt-36 pb-20">
          <div
            className="pointer-events-none absolute top-20 left-0 h-[400px] w-[500px] opacity-12"
            style={{
              background: "radial-gradient(ellipse, #7C3AED, transparent 65%)",
              filter: "blur(70px)",
            }}
          />
          <div
            className="pointer-events-none absolute top-32 right-0 h-[300px] w-[400px] opacity-10"
            style={{
              background: "radial-gradient(ellipse, #00D4FF, transparent 65%)",
              filter: "blur(70px)",
            }}
          />

          <div className="container mx-auto max-w-7xl">
            <motion.div {...fadeUp(0.1)} className="flex max-w-3xl flex-col gap-6">
              <div
                className="inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium"
                style={{
                  background: "rgba(124,58,237,0.08)",
                  border: "1px solid rgba(124,58,237,0.18)",
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
                />
                <span
                  style={{
                    background: "linear-gradient(90deg, #7C3AED, #EC4899)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                  className="font-semibold"
                >
                  About Evercode Studio
                </span>
              </div>

              <h1
                className="text-5xl leading-[1.04] tracking-tight text-[#0D0E15] lg:text-7xl"
                style={{ fontWeight: 800 }}
              >
                We Are{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Evercode Studio
                </span>
              </h1>

              <p className="max-w-2xl text-xl leading-relaxed text-[#0D0E15]/55">
                A software engineering studio focused on ERP systems, SaaS platforms, POS solutions,
                and business applications. We build software that reduces manual work and supports long-term growth.
              </p>
            </motion.div>
          </div>
        </section>

        <div className="px-6">
          <div
            className="mx-auto h-px max-w-7xl"
            style={{ background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.07), transparent)" }}
          />
        </div>

        <section className="px-6 py-20">
          <div className="container mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <motion.div {...fadeUp(0.1)} className="flex flex-col gap-6">
              <p
                className="text-xs font-semibold tracking-[0.18em] uppercase"
                style={{
                  background: "linear-gradient(90deg, #00D4FF, #2563EB)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Our Mission
              </p>
              <h2
                className="text-4xl leading-tight tracking-tight text-[#0D0E15] lg:text-5xl"
                style={{ fontWeight: 800 }}
              >
                Reliable Software for
                <br />
                <span
                  style={{
                    background: "linear-gradient(135deg, #7C3AED, #EC4899)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Growing Businesses
                </span>
              </h2>
              <p className="text-base leading-relaxed text-[#0D0E15]/55">
                Evercode Studio builds custom business software that helps companies streamline
                operations, reduce manual work, and scale with confidence.
              </p>
              <p className="text-base leading-relaxed text-[#0D0E15]/55">
                We specialize in ERP systems, SaaS platforms, POS solutions, websites, and business
                applications engineered for long-term growth. Our focus is delivering reliable,
                maintainable, and scalable software tailored to each client&apos;s business.
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className="grid grid-cols-2 gap-4">
              {[
                { value: "9+", label: "Projects Delivered", color: "#00D4FF" },
                { value: "4", label: "Business Solutions", color: "#7C3AED" },
                { value: "100%", label: "Custom Development", color: "#EC4899" },
                { value: "24h", label: "Average Initial Response", color: "#F97316" },
              ].map(({ value, label, color }) => (
                <div
                  key={label}
                  className="flex flex-col gap-3 rounded-2xl p-6"
                  style={{ background: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.06)" }}
                >
                  <span className="text-4xl leading-none font-black tracking-tighter" style={{ color }}>
                    {value}
                  </span>
                  <span className="text-sm text-[#0D0E15]/50">{label}</span>
                  <div className="h-0.5 w-8 rounded-full" style={{ background: color }} />
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <div className="px-6">
          <div
            className="mx-auto h-px max-w-7xl"
            style={{ background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.07), transparent)" }}
          />
        </div>

        <section className="px-6 py-20">
          <div className="container mx-auto max-w-7xl">
            <motion.div {...fadeUp(0)} className="mb-14 text-center">
              <p
                className="mb-4 text-xs font-semibold tracking-[0.18em] uppercase"
                style={{
                  background: "linear-gradient(90deg, #EC4899, #F97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                How We Work
              </p>
              <h2 className="text-4xl tracking-tight text-[#0D0E15] lg:text-5xl" style={{ fontWeight: 800 }}>
                Our Core Values
              </h2>
            </motion.div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  {...fadeUp(i * 0.08)}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="group relative flex flex-col gap-4 rounded-2xl p-6"
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.06)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  }}
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-250 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${v.color}15, ${v.color2}10)`,
                      border: `1px solid ${v.color}22`,
                    }}
                  >
                    <v.Icon size={22} style={{ color: v.color }} />
                  </div>
                  <div>
                    <h3 className="mb-2 font-bold text-[#0D0E15]">{v.title}</h3>
                    <p className="text-sm leading-relaxed text-[#0D0E15]/55">{v.text}</p>
                  </div>
                  <div
                    className="absolute right-5 bottom-0 left-5 h-0.5 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: `linear-gradient(90deg, ${v.color}, ${v.color2})` }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <div className="px-6">
          <div
            className="mx-auto h-px max-w-7xl"
            style={{ background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.07), transparent)" }}
          />
        </div>

        <section className="px-6 py-20">
          <div className="container mx-auto max-w-7xl">
            <motion.div {...fadeUp(0)} className="mb-14 text-center">
              <p
                className="mb-4 text-xs font-semibold tracking-[0.18em] uppercase"
                style={{
                  background: "linear-gradient(90deg, #2563EB, #7C3AED)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                The Team
              </p>
              <h2 className="text-4xl tracking-tight text-[#0D0E15] lg:text-5xl" style={{ fontWeight: 800 }}>
                How We Deliver
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-[#0D0E15]/50">
                A focused engineering studio covering architecture, development, deployment, and ongoing support.
              </p>
            </motion.div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((member, i) => (
                <motion.div
                  key={member.name}
                  {...fadeUp(i * 0.09)}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="group flex flex-col items-center gap-4 rounded-2xl p-7 text-center"
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.06)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  }}
                >
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl text-lg font-black text-white transition-transform duration-250 group-hover:scale-105"
                    style={{
                      background: `linear-gradient(135deg, ${member.color}, ${member.color2})`,
                      boxShadow: `0 6px 24px ${member.color}30`,
                    }}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-[#0D0E15]">{member.name}</p>
                    <p className="mt-0.5 text-sm text-[#0D0E15]/48">{member.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pt-16 pb-24">
          <div className="container mx-auto max-w-3xl text-center">
            <motion.div {...fadeUp(0)} className="flex flex-col items-center gap-6">
              <h2 className="text-4xl tracking-tight text-[#0D0E15]" style={{ fontWeight: 800 }}>
                Discuss Your Software Requirements
              </h2>
              <p className="max-w-md leading-relaxed text-[#0D0E15]/55">
                Share your project scope and we will respond within 24 hours with practical next steps.
              </p>
              <Link href={ROUTES.contact} className="inline-block focus:outline-none">
                <motion.span
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white"
                  style={{
                    background: "linear-gradient(135deg, #00D4FF, #2563EB, #7C3AED, #EC4899)",
                    boxShadow: "0 8px 32px rgba(124,58,237,0.35)",
                  }}
                >
                  Start a Conversation
                  <ArrowUpRight size={17} />
                </motion.span>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
