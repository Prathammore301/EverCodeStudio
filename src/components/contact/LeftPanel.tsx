"use client";

import { motion } from "motion/react";
import { Mail, MapPin, Globe, Phone } from "lucide-react";
import { CONTACT_INFO, HOURS } from "@/data/contact";
import { SOCIAL_LINKS } from "@/constants/social";
import { HeroDashboard } from "@/components/home/HeroDashboard";
import { POLISH } from "@/constants/polish";

function SocialBtn({ href, label, letters, color }: { href: string; label: string; letters: string; color: string }) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      whileHover={{ y: -3, scale: 1.1 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.16 }}
      aria-label={label}
      title={label}
      className={`group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl text-[11px] font-bold ${POLISH.focusRing}`}
      style={{ background: "rgba(255,255,255,0.7)", border: "1px solid rgba(0,0,0,0.07)", boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}
    >
      <span className="absolute transition-all duration-200 group-hover:scale-75 group-hover:opacity-0" style={{ color: "rgba(13,14,21,0.42)" }}>
        {letters}
      </span>
      <span className="absolute scale-75 font-bold opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100" style={{ color }}>
        {letters}
      </span>
      <div className="absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100" style={{ background: `${color}10` }} />
    </motion.a>
  );
}

function ContactRow({ icon, label, value, href }: { icon: string; label: string; value: string; href: string | null }) {
  const IconComp = icon === "mail" ? Mail : icon === "globe" ? Globe : icon === "phone" ? Phone : MapPin;
  const content = (
    <div className="group flex items-start gap-3.5">
      <div
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl transition-all duration-200 group-hover:scale-105"
        style={{
          background: "linear-gradient(135deg, rgba(0,212,255,0.1), rgba(124,58,237,0.08))",
          border: "1px solid rgba(124,58,237,0.15)",
          boxShadow: "0 2px 8px rgba(124,58,237,0.08)",
        }}
      >
        <IconComp size={15} style={{ color: "#7C3AED" }} />
      </div>
      <div className="flex min-w-0 flex-col">
        <span className="mb-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0D0E15]/35">{label}</span>
        <span className="truncate text-sm leading-snug transition-colors duration-150" style={{ color: href ? "#2563EB" : "rgba(13,14,21,0.72)" }}>
          {value}
        </span>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className={`${POLISH.focusRing} rounded-xl`}>{content}</a>
  ) : <div>{content}</div>;
}

export function LeftPanel() {
  return (
    <div className="flex h-full flex-col gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-shrink-0 flex-col gap-4"
      >
        <div
          className="inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium"
          style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)" }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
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
          className="text-[2.1rem] leading-[1.07] tracking-tight text-[#0D0E15] xl:text-[2.4rem] 2xl:text-[2.6rem]"
          style={{ fontWeight: 800 }}
        >
          Let&apos;s Build{" "}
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

        <p className="text-sm leading-relaxed text-[#0D0E15]/55" style={{ maxWidth: 340 }}>
          Tell us about your project. We review every brief personally and respond within one business day.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1"
        style={{ minHeight: "clamp(240px, 28vh, 420px)" }}
      >
        <HeroDashboard />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.28 }}
        className="flex flex-shrink-0 flex-col gap-3"
      >
        {CONTACT_INFO.map((c) => (
          <ContactRow key={c.id} icon={c.icon} label={c.label} value={c.value} href={c.href} />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="flex-shrink-0 overflow-hidden rounded-2xl"
        style={{
          background: "linear-gradient(135deg, rgba(0,212,255,0.04), rgba(124,58,237,0.04))",
          border: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div className="px-4 py-2.5" style={{ borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0D0E15]/40">Business Hours</p>
        </div>
        <div className="flex flex-col gap-2 px-4 py-3">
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

      {SOCIAL_LINKS.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.42 }}
          className="flex flex-shrink-0 flex-col gap-3"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0D0E15]/35">Find Us Online</p>
          <div className="flex flex-wrap gap-2">
            {SOCIAL_LINKS.map((s) => (
              <SocialBtn key={s.id} href={s.href} label={s.label} letters={s.letters} color={s.color} />
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
