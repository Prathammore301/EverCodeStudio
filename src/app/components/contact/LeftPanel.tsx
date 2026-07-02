import { motion } from "motion/react";
import { Mail, MapPin, Globe } from "lucide-react";
import { CONTACT_INFO, SOCIAL_LINKS, HOURS } from "./contactData";
import { HeroDashboard } from "../HeroDashboard";

/* (Hero3D removed — HeroDashboard is now used instead) */

const PARTICLES = [
  { size: 4,  x: 12, y: 18, dur: 4.2, delay: 0,    xRange: 8,  yRange: 12 },
  { size: 6,  x: 78, y: 25, dur: 5.5, delay: 0.8,  xRange: 10, yRange: 8  },
  { size: 3,  x: 55, y: 70, dur: 3.8, delay: 1.2,  xRange: 6,  yRange: 10 },
  { size: 5,  x: 88, y: 60, dur: 6.1, delay: 0.3,  xRange: 12, yRange: 6  },
  { size: 2,  x: 22, y: 82, dur: 4.7, delay: 1.7,  xRange: 7,  yRange: 9  },
  { size: 4,  x: 65, y: 15, dur: 5.2, delay: 0.6,  xRange: 9,  yRange: 11 },
  { size: 3,  x: 40, y: 88, dur: 3.5, delay: 2.1,  xRange: 5,  yRange: 7  },
  { size: 6,  x: 94, y: 42, dur: 7.0, delay: 1.0,  xRange: 8,  yRange: 13 },
  { size: 2,  x: 8,  y: 55, dur: 4.0, delay: 2.5,  xRange: 6,  yRange: 8  },
  { size: 5,  x: 50, y: 50, dur: 6.5, delay: 0.4,  xRange: 14, yRange: 14 },
  { size: 3,  x: 30, y: 35, dur: 5.0, delay: 1.4,  xRange: 8,  yRange: 10 },
  { size: 4,  x: 72, y: 78, dur: 4.4, delay: 0.9,  xRange: 7,  yRange: 7  },
];

const COLORS = [
  "rgba(0,212,255,0.85)",
  "rgba(124,58,237,0.85)",
  "rgba(236,72,153,0.80)",
  "rgba(249,115,22,0.80)",
  "rgba(37,99,235,0.85)",
  "rgba(251,191,36,0.80)",
];

// No AI references — replaced with real Evercode services
const GLASS_CARDS = [
  {
    x: 8,  y: 12, w: 124, label: "React + Next.js",
    sub: "Frontend Stack",   color: "#00D4FF",
    delay: 0,   dur: 5,
  },
  {
    x: 60, y: 54, w: 116, label: "Node.js + DB",
    sub: "Backend Stack",    color: "#7C3AED",
    delay: 1.2, dur: 6,
  },
  {
    x: 5,  y: 67, w: 108, label: "Shopify & WP",
    sub: "eCommerce & CMS",  color: "#EC4899",
    delay: 0.7, dur: 4.5,
  },
];

function Hero3D({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-2xl ${className}`}>
      {/* Deep background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(145deg, #0a0f1e 0%, #0d1228 35%, #130d28 65%, #1a0d1f 100%)",
        }}
      />

      {/* Fine technical grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,212,255,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,0.4) 1px, transparent 1px)
          `,
          backgroundSize: "28px 28px",
          mask: "radial-gradient(ellipse at 50% 50%, black 30%, transparent 80%)",
        }}
      />

      {/* Secondary grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(124,58,237,0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124,58,237,0.6) 1px, transparent 1px)
          `,
          backgroundSize: "56px 56px",
        }}
      />

      {/* Ambient blur blobs */}
      <motion.div
        animate={{ x: [-20, 20, -20], y: [-10, 15, -10], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-12 -top-12 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,212,255,0.25) 0%, transparent 65%)", filter: "blur(32px)" }}
      />
      <motion.div
        animate={{ x: [15, -15, 15], y: [10, -12, 10], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute -right-12 -bottom-8 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.22) 0%, transparent 65%)", filter: "blur(32px)" }}
      />
      <motion.div
        animate={{ x: [-8, 12, -8], y: [8, -10, 8] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 left-1/3 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 65%)", filter: "blur(24px)" }}
      />

      {/* Orbit ring 1 — slow outer */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          style={{ width: 220, height: 110 }}
        >
          <svg width="220" height="110" viewBox="0 0 220 110" fill="none">
            <ellipse cx="110" cy="55" rx="108" ry="52" stroke="rgba(0,212,255,0.2)" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="218" cy="55" r="4" fill="rgba(0,212,255,0.9)">
              <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="218" cy="55" r="8" fill="rgba(0,212,255,0.2)" />
          </svg>
        </motion.div>
      </div>

      {/* Orbit ring 2 — medium */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          style={{ width: 160, height: 80 }}
        >
          <svg width="160" height="80" viewBox="0 0 160 80" fill="none">
            <ellipse cx="80" cy="40" rx="78" ry="37" stroke="rgba(124,58,237,0.25)" strokeWidth="1" strokeDasharray="3 5" />
            <circle cx="158" cy="40" r="3.5" fill="rgba(124,58,237,0.9)">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="158" cy="40" r="7" fill="rgba(124,58,237,0.18)" />
          </svg>
        </motion.div>
      </div>

      {/* Orbit ring 3 — fast inner */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          style={{ width: 100, height: 50 }}
        >
          <svg width="100" height="50" viewBox="0 0 100 50" fill="none">
            <ellipse cx="50" cy="25" rx="48" ry="22" stroke="rgba(236,72,153,0.3)" strokeWidth="1" strokeDasharray="2 4" />
            <circle cx="98" cy="25" r="3" fill="rgba(236,72,153,0.95)">
              <animate attributeName="opacity" values="0.6;1;0.6" dur="1.2s" repeatCount="indefinite" />
            </circle>
          </svg>
        </motion.div>
      </div>

      {/* Central core */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative">
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.15, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -inset-8 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(0,212,255,0.3), transparent 70%)" }}
          />
          <motion.div
            animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0.08, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.6 }}
            className="absolute -inset-16 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(124,58,237,0.2), transparent 70%)" }}
          />
          <div
            className="relative w-12 h-12 rounded-full"
            style={{
              background: "radial-gradient(circle at 35% 32%, rgba(255,255,255,0.6), rgba(0,212,255,0.8) 40%, rgba(124,58,237,0.6) 75%, rgba(236,72,153,0.4))",
              boxShadow: "0 0 24px rgba(0,212,255,0.6), 0 0 48px rgba(124,58,237,0.35), 0 0 80px rgba(236,72,153,0.2)",
            }}
          >
            <div
              className="absolute top-1 left-2 w-3 h-2 rounded-full"
              style={{ background: "rgba(255,255,255,0.7)", filter: "blur(1px)" }}
            />
          </div>
        </div>
      </div>

      {/* Floating particles */}
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: COLORS[i % COLORS.length],
            boxShadow: `0 0 ${p.size * 3}px ${COLORS[i % COLORS.length]}`,
          }}
          animate={{
            x: [-p.xRange / 2, p.xRange / 2, -p.xRange / 2],
            y: [-p.yRange / 2, p.yRange / 2, -p.yRange / 2],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
        />
      ))}

      {/* Light sweep */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ x: ["-100%", "200%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 5 }}
        style={{ background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.06) 52%, transparent 62%)" }}
      />

      {/* Floating glass service cards */}
      {GLASS_CARDS.map((card, i) => (
        <motion.div
          key={i}
          className="absolute rounded-xl overflow-hidden pointer-events-none"
          style={{
            left: `${card.x}%`,
            top: `${card.y}%`,
            width: card.w,
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
            padding: "10px 12px",
          }}
          animate={{
            y: [-6, 6, -6],
            rotate: [-(i % 2 === 0 ? 1 : -1), (i % 2 === 0 ? 1 : -1), -(i % 2 === 0 ? 1 : -1)],
          }}
          transition={{ duration: card.dur, repeat: Infinity, ease: "easeInOut", delay: card.delay }}
        >
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ background: card.color }} />
            <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 10, fontWeight: 600 }}>{card.label}</span>
          </div>
          <div style={{ color: "rgba(255,255,255,0.42)", fontSize: 9 }}>{card.sub}</div>
        </motion.div>
      ))}

      {/* Bottom fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
        style={{ background: "linear-gradient(to top, rgba(13,14,21,0.5), transparent)" }}
      />

      {/* Labels */}
      <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-3 pointer-events-none">
        <div
          className="px-3 py-1.5 rounded-full text-xs font-medium"
          style={{
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.14)",
            color: "rgba(255,255,255,0.65)",
          }}
        >
          Spline 3D Interactive Scene
        </div>
        <div
          className="px-2.5 py-1 rounded-full text-[10px] font-semibold"
          style={{ background: "rgba(0,212,255,0.15)", border: "1px solid rgba(0,212,255,0.3)", color: "#00D4FF" }}
        >
          WebGL · 60fps
        </div>
      </div>

      {/* Corner decorations */}
      <div
        className="absolute top-3 right-3 w-6 h-6 pointer-events-none opacity-40 flex items-center justify-center"
        style={{ border: "1px solid rgba(0,212,255,0.5)", borderRadius: 4 }}
      >
        <div className="w-1 h-1 rounded-full" style={{ background: "#00D4FF" }} />
      </div>
      <div
        className="absolute top-3 left-3 w-6 h-6 pointer-events-none opacity-30"
        style={{ border: "1px solid rgba(124,58,237,0.5)", borderRadius: 4 }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
   SOCIAL BUTTON
───────────────────────────────────────────── */
function SocialBtn({ id, label, letters, color }: { id: string; label: string; letters: string; color: string }) {
  return (
    <motion.a
      href="#"
      whileHover={{ y: -3, scale: 1.1 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.16 }}
      aria-label={label}
      title={label}
      className="group relative w-10 h-10 rounded-xl flex items-center justify-center text-[11px] font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 overflow-hidden"
      style={{ background: "rgba(255,255,255,0.7)", border: "1px solid rgba(0,0,0,0.07)", boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}
    >
      <span className="absolute transition-all duration-200 group-hover:opacity-0 group-hover:scale-75" style={{ color: "rgba(13,14,21,0.42)" }}>
        {letters}
      </span>
      <span className="absolute opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 font-bold" style={{ color }}>
        {letters}
      </span>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ background: `${color}10` }} />
    </motion.a>
  );
}

/* ─────────────────────────────────────────────
   CONTACT ROW
───────────────────────────────────────────── */
function ContactRow({ icon, label, value, href }: { icon: string; label: string; value: string; href: string | null }) {
  const IconComp = icon === "mail" ? Mail : icon === "globe" ? Globe : MapPin;
  const content = (
    <div className="flex items-start gap-3.5 group">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:scale-105"
        style={{
          background: "linear-gradient(135deg, rgba(0,212,255,0.1), rgba(124,58,237,0.08))",
          border: "1px solid rgba(124,58,237,0.15)",
          boxShadow: "0 2px 8px rgba(124,58,237,0.08)",
        }}
      >
        <IconComp size={15} style={{ color: "#7C3AED" }} />
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0D0E15]/35 mb-0.5">{label}</span>
        <span className="text-sm leading-snug truncate transition-colors duration-150" style={{ color: href ? "#2563EB" : "rgba(13,14,21,0.72)" }}>
          {value}
        </span>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-xl">{content}</a>
  ) : <div>{content}</div>;
}

/* ─────────────────────────────────────────────
   LEFT PANEL
   Uses h-full + flex-col so the 3D scene
   can flex-grow to match the form's height.
───────────────────────────────────────────── */
export function LeftPanel({ onBack: _ }: { onBack: () => void }) {
  return (
    <div className="flex flex-col gap-6 h-full">

      {/* ── Heading block ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-4 flex-shrink-0"
      >
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium w-fit"
          style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)" }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "linear-gradient(135deg, #00D4FF, #7C3AED)", animation: "pulse 2s infinite" }}
          />
          <span
            className="font-semibold"
            style={{ background: "linear-gradient(90deg, #7C3AED, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
          >
            Available for new projects
          </span>
        </div>

        <h1
          className="text-[2.1rem] xl:text-[2.4rem] 2xl:text-[2.6rem] text-[#0D0E15] leading-[1.07] tracking-tight"
          style={{ fontWeight: 800 }}
        >
          Let's Build{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Something
          </span>
          <br />
          Exceptional
        </h1>

        <p className="text-sm text-[#0D0E15]/55 leading-relaxed" style={{ maxWidth: 340 }}>
          Tell us about your project and we'll respond within 24 hours with a
          personalised strategy and detailed quote.
        </p>
      </motion.div>

      {/* ── Software dashboard showcase — flex-1 fills remaining height ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1"
        style={{ minHeight: "clamp(240px, 28vh, 420px)" }}
      >
        <HeroDashboard />
      </motion.div>

      {/* ── Contact info ── */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.28 }}
        className="flex flex-col gap-3 flex-shrink-0"
      >
        {CONTACT_INFO.map((c) => (
          <ContactRow key={c.id} icon={c.icon} label={c.label} value={c.value} href={c.href} />
        ))}
      </motion.div>

      {/* ── Business hours ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="rounded-2xl overflow-hidden flex-shrink-0"
        style={{
          background: "linear-gradient(135deg, rgba(0,212,255,0.04), rgba(124,58,237,0.04))",
          border: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div className="px-4 py-2.5" style={{ borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0D0E15]/40">Business Hours</p>
        </div>
        <div className="px-4 py-3 flex flex-col gap-2">
          {HOURS.map((h) => (
            <div key={h.day} className="flex items-center justify-between gap-4">
              <span className="text-sm text-[#0D0E15]/60">{h.day}</span>
              <span className="text-xs font-semibold" style={{ color: h.active ? "#7C3AED" : "rgba(13,14,21,0.28)" }}>
                {h.time}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Social links ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.42 }}
        className="flex flex-col gap-3 flex-shrink-0"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0D0E15]/35">Find Us Online</p>
        <div className="flex gap-2 flex-wrap">
          {SOCIAL_LINKS.map((s) => (
            <SocialBtn key={s.id} id={s.id} label={s.label} letters={s.letters} color={s.color} />
          ))}
        </div>
      </motion.div>

    </div>
  );
}
