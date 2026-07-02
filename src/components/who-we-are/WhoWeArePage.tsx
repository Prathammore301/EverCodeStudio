"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Target, Zap, Heart, Shield } from "lucide-react";
import { ROUTES } from "@/constants/routes";

const values = [
  { Icon: Target,  title: "Precision",    color: "#00D4FF", color2: "#2563EB",
    text: "We obsess over details. Every pixel, every line of code, every decision is intentional — never accidental." },
  { Icon: Zap,     title: "Speed",        color: "#7C3AED", color2: "#EC4899",
    text: "We move fast without cutting corners. Lean sprints, rapid prototypes, and on-time deliveries every time." },
  { Icon: Heart,   title: "Partnership",  color: "#EC4899", color2: "#F97316",
    text: "We treat every project as if it's our own business. Your success is genuinely our success." },
  { Icon: Shield,  title: "Integrity",    color: "#F97316", color2: "#FBBF24",
    text: "Transparent communication, honest pricing, and no lock-in contracts. We earn trust through action." },
];

const team = [
  { name: "Evercode Team",     role: "Founders & Leads",         initials: "EC", color: "#00D4FF", color2: "#2563EB" },
  { name: "Engineering",       role: "Full-Stack & Mobile",      initials: "EG", color: "#7C3AED", color2: "#EC4899" },
  { name: "Design",            role: "UI/UX & Brand",            initials: "DS", color: "#EC4899", color2: "#F97316" },
  { name: "Creative",          role: "Video & Motion",           initials: "CR", color: "#F97316", color2: "#FBBF24" },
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
      {/* Subtle grid */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: "linear-gradient(rgba(13,14,21,0.026) 1px, transparent 1px), linear-gradient(90deg, rgba(13,14,21,0.026) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10">
        {/* ── Hero ── */}
        <section className="pt-36 pb-20 px-6 relative overflow-hidden">
          {/* Glows */}
          <div className="absolute top-20 left-0 w-[500px] h-[400px] pointer-events-none opacity-12"
            style={{ background: "radial-gradient(ellipse, #7C3AED, transparent 65%)", filter: "blur(70px)" }} />
          <div className="absolute top-32 right-0 w-[400px] h-[300px] pointer-events-none opacity-10"
            style={{ background: "radial-gradient(ellipse, #00D4FF, transparent 65%)", filter: "blur(70px)" }} />

          <div className="container mx-auto max-w-7xl">
            <motion.div {...fadeUp(0.1)} className="flex flex-col gap-6 max-w-3xl">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium w-fit"
                style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.18)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }} />
                <span style={{ background: "linear-gradient(90deg, #7C3AED, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
                  className="font-semibold">
                  Our Story
                </span>
              </div>

              <h1
                className="text-5xl lg:text-7xl text-[#0D0E15] leading-[1.04] tracking-tight"
                style={{ fontWeight: 800 }}
              >
                We Are{" "}
                <span style={{
                  background: "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>
                  Evercode Studio
                </span>
              </h1>

              <p className="text-xl text-[#0D0E15]/55 leading-relaxed max-w-2xl">
                A boutique digital studio of builders, designers, and strategists who believe
                that great software and great design aren't separate disciplines — they're the same craft.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Divider */}
        <div className="px-6"><div className="mx-auto max-w-7xl h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.07), transparent)" }} /></div>

        {/* ── Mission ── */}
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div {...fadeUp(0.1)} className="flex flex-col gap-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em]"
                style={{ background: "linear-gradient(90deg, #00D4FF, #2563EB)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Our Mission
              </p>
              <h2 className="text-4xl lg:text-5xl text-[#0D0E15] leading-tight tracking-tight" style={{ fontWeight: 800 }}>
                Building Solutions.
                <br />
                <span style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Designing Brands.
                </span>
                <br />
                Growing Businesses.
              </h2>
              <p className="text-[#0D0E15]/55 leading-relaxed text-base">
                We started Evercode Studio with a simple belief: small and mid-sized businesses deserve
                the same quality of digital work as Fortune 500 companies — without the Fortune 500 price tag or process overhead.
              </p>
              <p className="text-[#0D0E15]/55 leading-relaxed text-base">
                Every project we take on is treated as a partnership. We embed ourselves in your goals,
                challenge assumptions, and deliver work we're genuinely proud of.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div {...fadeUp(0.2)} className="grid grid-cols-2 gap-4">
              {[
                { value: "15+", label: "Projects Delivered", color: "#00D4FF" },
                { value: "8+",  label: "Happy Clients",      color: "#7C3AED" },
                { value: "3+",  label: "Years Experience",   color: "#EC4899" },
                { value: "100%", label: "Custom Solutions",  color: "#F97316" },
              ].map(({ value, label, color }) => (
                <div
                  key={label}
                  className="flex flex-col gap-3 p-6 rounded-2xl"
                  style={{ background: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.06)" }}
                >
                  <span className="text-4xl font-black tracking-tighter leading-none" style={{ color }}>{value}</span>
                  <span className="text-sm text-[#0D0E15]/50">{label}</span>
                  <div className="h-0.5 w-8 rounded-full" style={{ background: color }} />
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Divider */}
        <div className="px-6"><div className="mx-auto max-w-7xl h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.07), transparent)" }} /></div>

        {/* ── Values ── */}
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-7xl">
            <motion.div {...fadeUp(0)} className="text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-4"
                style={{ background: "linear-gradient(90deg, #EC4899, #F97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                What Drives Us
              </p>
              <h2 className="text-4xl lg:text-5xl text-[#0D0E15] tracking-tight" style={{ fontWeight: 800 }}>Our Core Values</h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  {...fadeUp(i * 0.08)}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="group relative p-6 rounded-2xl flex flex-col gap-4"
                  style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-250 group-hover:scale-110"
                    style={{ background: `linear-gradient(135deg, ${v.color}15, ${v.color2}10)`, border: `1px solid ${v.color}22` }}
                  >
                    <v.Icon size={22} style={{ color: v.color }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0D0E15] mb-2">{v.title}</h3>
                    <p className="text-sm text-[#0D0E15]/55 leading-relaxed">{v.text}</p>
                  </div>
                  <div className="absolute bottom-0 left-5 right-5 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
                    style={{ background: `linear-gradient(90deg, ${v.color}, ${v.color2})` }} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="px-6"><div className="mx-auto max-w-7xl h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.07), transparent)" }} /></div>

        {/* ── Team ── */}
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-7xl">
            <motion.div {...fadeUp(0)} className="text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-4"
                style={{ background: "linear-gradient(90deg, #2563EB, #7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                The Team
              </p>
              <h2 className="text-4xl lg:text-5xl text-[#0D0E15] tracking-tight" style={{ fontWeight: 800 }}>Built by Specialists</h2>
              <p className="text-[#0D0E15]/50 mt-4 max-w-xl mx-auto leading-relaxed">
                Evercode Studio is a compact team of specialists — no juniors, no filler. Every person on your project is a craftsperson in their field.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  {...fadeUp(i * 0.09)}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="group flex flex-col items-center text-center gap-4 p-7 rounded-2xl"
                  style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-lg font-black text-white transition-transform duration-250 group-hover:scale-105"
                    style={{ background: `linear-gradient(135deg, ${member.color}, ${member.color2})`, boxShadow: `0 6px 24px ${member.color}30` }}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-[#0D0E15]">{member.name}</p>
                    <p className="text-sm text-[#0D0E15]/48 mt-0.5">{member.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-16 px-6 pb-24">
          <div className="container mx-auto max-w-3xl text-center">
            <motion.div {...fadeUp(0)} className="flex flex-col items-center gap-6">
              <h2 className="text-4xl text-[#0D0E15] tracking-tight" style={{ fontWeight: 800 }}>
                Work With Us
              </h2>
              <p className="text-[#0D0E15]/55 leading-relaxed max-w-md">
                Got a project in mind? We'd love to hear about it. Reach out and let's see if we're a good fit.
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
