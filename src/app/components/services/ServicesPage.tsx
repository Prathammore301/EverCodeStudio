import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Code2, Palette } from "lucide-react";
import { ServiceCard, FeaturedServiceCard } from "./ServiceCard";
import { TechStack } from "./TechStack";
import { DEV_SERVICES, CREATIVE_SERVICES } from "./serviceData";

/* ── Helpers ─────────────────────────────── */

function Crosshair({
  className = "",
  size = 20,
  opacity = 0.18,
}: {
  className?: string;
  size?: number;
  opacity?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      className={`absolute pointer-events-none ${className}`}
      style={{ opacity }}
    >
      <line x1="10" y1="0" x2="10" y2="20" stroke="#0D0E15" strokeWidth="1" />
      <line x1="0" y1="10" x2="20" y2="10" stroke="#0D0E15" strokeWidth="1" />
      <circle cx="10" cy="10" r="2.5" fill="#7C3AED" fillOpacity="0.4" />
    </svg>
  );
}

function SectionDivider({ label, accent, accent2 }: { label: string; accent: string; accent2: string }) {
  return (
    <div className="relative flex items-center gap-6 my-12">
      <div className="flex-1 h-px" style={{ background: "rgba(0,0,0,0.07)" }} />
      <div
        className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest"
        style={{
          background: `${accent}09`,
          border: `1px solid ${accent}22`,
          color: accent,
        }}
      >
        <div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
        />
        {label}
      </div>
      <div className="flex-1 h-px" style={{ background: "rgba(0,0,0,0.07)" }} />
      {/* Crosshairs at ends */}
      <Crosshair className="left-0 top-1/2 -translate-y-1/2" size={16} opacity={0.15} />
      <Crosshair className="right-0 top-1/2 -translate-y-1/2" size={16} opacity={0.15} />
    </div>
  );
}

/* ── Hero ────────────────────────────────── */
function ServicesHero({ onBack }: { onBack: () => void }) {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(13,14,21,0.032) 1px, transparent 1px),
            linear-gradient(90deg, rgba(13,14,21,0.032) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />
      {/* Crosshair accents */}
      <Crosshair className="top-32 left-12" size={24} opacity={0.1} />
      <Crosshair className="top-40 right-24" size={20} opacity={0.1} />
      <Crosshair className="bottom-12 left-1/3" size={18} opacity={0.08} />

      {/* Ambient glows */}
      <div
        className="absolute top-10 left-1/4 w-[500px] h-[300px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(37,99,235,0.12), transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute top-20 right-1/4 w-[400px] h-[250px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(124,58,237,0.10), transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Back nav */}
        <motion.button
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onBack}
          className="group inline-flex items-center gap-2 mb-12 text-sm text-[#0D0E15]/50 hover:text-[#0D0E15] transition-colors duration-200"
        >
          <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform duration-200" />
          Back to Home
        </motion.button>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="flex flex-col gap-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="flex items-center gap-3"
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, rgba(0,212,255,0.12), rgba(124,58,237,0.1))",
                  border: "1px solid rgba(124,58,237,0.18)",
                }}
              >
                <Code2 size={17} style={{ color: "#7C3AED" }} />
              </div>
              <span
                className="text-sm font-medium uppercase tracking-widest"
                style={{
                  background: "linear-gradient(90deg, #00D4FF, #2563EB, #7C3AED)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                What We Build &amp; Create
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl lg:text-6xl xl:text-7xl text-[#0D0E15] leading-[1.04]"
              style={{ fontWeight: 800 }}
            >
              Full-Spectrum{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00D4FF 0%, #2563EB 40%, #7C3AED 75%, #EC4899 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Digital
              </span>
              <br />
              Services
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="text-lg text-[#0D0E15]/55 max-w-xl leading-relaxed"
            >
              From custom ERP systems and enterprise software to iconic
              brand identities and motion graphics — everything under one roof,
              executed to an uncompromising standard.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#dev-section"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-white"
                style={{
                  background: "linear-gradient(135deg, #00D4FF, #2563EB, #7C3AED)",
                  boxShadow: "0 6px 24px rgba(124,58,237,0.32)",
                }}
              >
                <Code2 size={15} />
                Development Services
              </a>
              <a
                href="#creative-section"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-white"
                style={{
                  background: "linear-gradient(135deg, #7C3AED, #EC4899, #F97316)",
                  boxShadow: "0 6px 24px rgba(236,72,153,0.28)",
                }}
              >
                <Palette size={15} />
                Creative Services
              </a>
            </motion.div>
          </div>

          {/* Metrics panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { label: "Services Offered", value: "14", color: "#00D4FF", color2: "#2563EB" },
              { label: "Years Experience", value: "5+", color: "#7C3AED", color2: "#EC4899" },
              { label: "Industries Served", value: "12+", color: "#F97316", color2: "#FBBF24" },
              { label: "Projects Shipped", value: "120+", color: "#EC4899", color2: "#7C3AED" },
            ].map(({ label, value, color, color2 }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28 + i * 0.07 }}
                className="flex flex-col gap-3 p-6 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.85)",
                  border: "1px solid rgba(0,0,0,0.06)",
                  backdropFilter: "blur(8px)",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                }}
              >
                <span
                  className="text-4xl font-bold leading-none"
                  style={{
                    background: `linear-gradient(135deg, ${color}, ${color2})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {value}
                </span>
                <span className="text-sm text-[#0D0E15]/50 leading-tight">{label}</span>
                <div
                  className="h-0.5 rounded-full w-8"
                  style={{ background: `linear-gradient(90deg, ${color}, ${color2})` }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── Section header ──────────────────────── */
function SectionHeader({
  badge,
  title,
  titleAccent,
  subtitle,
  accent,
  accent2,
  icon: Icon,
}: {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  accent: string;
  accent2: string;
  icon: React.ComponentType<{ size: number; style?: React.CSSProperties }>;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-14"
    >
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-5"
        style={{
          background: `${accent}09`,
          border: `1px solid ${accent}20`,
        }}>
        <Icon size={15} style={{ color: accent }} />
        <span className="font-medium uppercase tracking-widest text-xs" style={{ color: accent }}>
          {badge}
        </span>
      </div>

      <h2
        className="text-4xl lg:text-5xl text-[#0D0E15] mb-5"
        style={{ fontWeight: 800 }}
      >
        {title}{" "}
        <span
          style={{
            background: `linear-gradient(135deg, ${accent}, ${accent2})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {titleAccent}
        </span>
      </h2>

      <p className="text-lg text-[#0D0E15]/50 max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    </motion.div>
  );
}

/* ── CTA ─────────────────────────────────── */
function ServicesCTA({ onBack }: { onBack: () => void }) {
  return (
    <section className="py-24 px-6">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl overflow-hidden"
          style={{ padding: "3px", background: "linear-gradient(135deg, #00D4FF, #2563EB, #7C3AED, #EC4899, #F97316)" }}
        >
          <div
            className="relative rounded-[21px] px-10 lg:px-20 py-16 overflow-hidden text-center"
            style={{ background: "linear-gradient(145deg, #fafbff 0%, #f5f0ff 45%, #fff5fb 80%, #fffaf2 100%)" }}
          >
            {/* Grid overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage: "linear-gradient(rgba(124,58,237,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.15) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            {/* Crosshairs */}
            <Crosshair className="top-4 left-4" size={22} opacity={0.15} />
            <Crosshair className="top-4 right-4" size={22} opacity={0.15} />
            <Crosshair className="bottom-4 left-4" size={22} opacity={0.15} />
            <Crosshair className="bottom-4 right-4" size={22} opacity={0.15} />
            {/* Glows */}
            <div className="absolute top-0 left-1/3 w-80 h-40 pointer-events-none opacity-20"
              style={{ background: "radial-gradient(ellipse, #00D4FF, transparent 70%)", filter: "blur(40px)" }} />
            <div className="absolute bottom-0 right-1/3 w-80 h-40 pointer-events-none opacity-15"
              style={{ background: "radial-gradient(ellipse, #F97316, transparent 70%)", filter: "blur(40px)" }} />

            <div className="relative z-10 flex flex-col items-center gap-7">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: "linear-gradient(135deg, #00D4FF, #7C3AED)" }}
                />
                <span
                  className="text-sm font-medium"
                  style={{
                    background: "linear-gradient(90deg, #7C3AED, #EC4899)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Available for new projects
                </span>
              </div>

              <h2 className="text-4xl lg:text-5xl text-[#0D0E15] leading-tight" style={{ fontWeight: 800 }}>
                Ready to Start Your{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Next Project?
                </span>
              </h2>

              <p className="text-lg text-[#0D0E15]/55 max-w-xl leading-relaxed">
                Let's discuss your requirements and build something exceptional together.
                Free 30-minute discovery call — no commitment.
              </p>

              <div className="flex flex-wrap gap-4 justify-center">
                <button
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-base font-medium text-white"
                  style={{
                    background: "linear-gradient(135deg, #00D4FF, #2563EB, #7C3AED, #EC4899)",
                    boxShadow: "0 8px 32px rgba(124,58,237,0.38)",
                  }}
                >
                  Book a Discovery Call
                  <ArrowUpRight size={17} />
                </button>
                <button
                  onClick={onBack}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-base font-medium text-[#0D0E15]/65 hover:text-[#0D0E15] transition-colors"
                  style={{ border: "1.5px solid rgba(13,14,21,0.12)", background: "rgba(255,255,255,0.6)" }}
                >
                  <ArrowLeft size={15} />
                  Back to Home
                </button>
              </div>

              {/* Trust row */}
              <div className="flex flex-wrap gap-6 justify-center text-sm text-[#0D0E15]/40 pt-2">
                {["Free consultation", "Response within 24h", "No lock-in contracts"].map((item, i) => (
                  <div key={item} className="flex items-center gap-2">
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: ["#00D4FF", "#7C3AED", "#F97316"][i] }}
                    />
                    {item}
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

/* ── Page ────────────────────────────────── */
interface ServicesPageProps {
  onBack: () => void;
}

export function ServicesPage({ onBack }: ServicesPageProps) {
  const devFeatured = DEV_SERVICES.filter((s) => s.featured);
  const devRegular = DEV_SERVICES.filter((s) => !s.featured);
  const creativeFeatured = CREATIVE_SERVICES.filter((s) => s.featured);
  const creativeRegular = CREATIVE_SERVICES.filter((s) => !s.featured);

  return (
    <div className="min-h-screen" style={{ background: "#ffffff", color: "#0D0E15" }}>
      {/* Hero */}
      <ServicesHero onBack={onBack} />

      {/* Thin divider */}
      <div style={{ height: 1, background: "rgba(0,0,0,0.05)", margin: "0 24px" }} />

      {/* ── Development & Engineering ── */}
      <section id="dev-section" className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <SectionHeader
            badge="Development & Engineering"
            title="We Build Systems That"
            titleAccent="Scale"
            subtitle="From custom ERP platforms to enterprise-grade web applications — precision-engineered software that solves real business problems and grows with you."
            accent="#2563EB"
            accent2="#00D4FF"
            icon={Code2}
          />

          {/* Featured ERP card */}
          {devFeatured.slice(0, 1).map((svc) => (
            <div key={svc.id} className="mb-6">
              <FeaturedServiceCard service={svc} />
            </div>
          ))}

          <SectionDivider label="More Dev Services" accent="#2563EB" accent2="#00D4FF" />

          {/* Regular dev grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {devRegular.map((svc, i) => (
              <ServiceCard key={svc.id} service={svc} index={i} section="dev" />
            ))}
          </div>

          {/* Additional featured dev cards (if any) */}
          {devFeatured.slice(1).map((svc) => (
            <div key={svc.id} className="mt-6">
              <FeaturedServiceCard service={svc} />
            </div>
          ))}
        </div>
      </section>

      {/* Section divider */}
      <div className="px-6">
        <div
          className="mx-auto max-w-7xl h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.2), rgba(236,72,153,0.2), transparent)" }}
        />
      </div>

      {/* ── Creative & Digital Solutions ── */}
      <section id="creative-section" className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <SectionHeader
            badge="Creative & Digital Solutions"
            title="We Design Brands That"
            titleAccent="Resonate"
            subtitle="Iconic identities, motion graphics, and content ecosystems — creative work that makes your brand unforgettable across every touchpoint."
            accent="#7C3AED"
            accent2="#EC4899"
            icon={Palette}
          />

          {/* Featured brand identity card */}
          {creativeFeatured.slice(0, 1).map((svc) => (
            <div key={svc.id} className="mb-6">
              <FeaturedServiceCard service={svc} />
            </div>
          ))}

          <SectionDivider label="More Creative Services" accent="#7C3AED" accent2="#EC4899" />

          {/* Regular creative grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {creativeRegular.map((svc, i) => (
              <ServiceCard key={svc.id} service={svc} index={i} section="creative" />
            ))}
          </div>

          {/* Featured motion card */}
          {creativeFeatured.slice(1).map((svc) => (
            <div key={svc.id} className="mt-6">
              <FeaturedServiceCard service={svc} />
            </div>
          ))}
        </div>
      </section>

      {/* Section divider */}
      <div className="px-6">
        <div
          className="mx-auto max-w-7xl h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.2), rgba(37,99,235,0.2), transparent)" }}
        />
      </div>

      {/* Tech stack */}
      <TechStack />

      {/* Section divider */}
      <div className="px-6">
        <div
          className="mx-auto max-w-7xl h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.07), transparent)" }}
        />
      </div>

      {/* CTA */}
      <ServicesCTA onBack={onBack} />
    </div>
  );
}
