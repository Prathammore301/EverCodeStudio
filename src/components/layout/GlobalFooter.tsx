"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUp, Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { FOOTER_NAV_COLUMNS } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import { SOCIAL_LINKS } from "@/constants/social";
import type { FooterNavItem } from "@/constants/navigation";

const CONTACT_ITEMS = [
  { Icon: Mail, label: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { Icon: Phone, label: siteConfig.phone, href: siteConfig.phoneHref },
  { Icon: MapPin, label: siteConfig.location, href: null },
] as const;

function BackToTop() {
  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="flex h-10 w-10 items-center justify-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
      style={{
        background: "linear-gradient(135deg, rgba(0,212,255,0.1), rgba(124,58,237,0.1))",
        border: "1px solid rgba(124,58,237,0.2)",
      }}
      aria-label="Back to top"
    >
      <ArrowUp size={16} style={{ color: "#7C3AED" }} />
    </motion.button>
  );
}

function FooterNavLink({ item }: { item: FooterNavItem }) {
  if (item.href) {
    return (
      <Link
        href={item.href}
        className="group flex items-center gap-1 text-sm text-[#0D0E15]/52 transition-colors duration-150 hover:text-[#0D0E15] focus:outline-none focus-visible:underline"
      >
        {item.label}
        <ExternalLink size={10} className="opacity-0 transition-opacity group-hover:opacity-40" />
      </Link>
    );
  }

  if (item.route) {
    return (
      <Link
        href={ROUTES[item.route]}
        className="text-left text-sm text-[#0D0E15]/52 transition-colors duration-150 hover:text-[#0D0E15] focus:outline-none focus-visible:underline"
      >
        {item.label}
      </Link>
    );
  }

  return null;
}

export function GlobalFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  }

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "#ffffff", borderTop: "1px solid rgba(13,14,21,0.07)" }}
    >
      <div className="relative h-px overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          style={{
            background:
              "linear-gradient(90deg, #00D4FF, #2563EB, #7C3AED, #EC4899, #F97316, #FBBF24, #00D4FF)",
            backgroundSize: "200% 100%",
          }}
        />
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[800px] -translate-x-1/2"
        style={{
          background: "radial-gradient(ellipse at 50% 100%, rgba(124,58,237,0.05) 0%, transparent 70%)",
          filter: "blur(32px)",
        }}
      />

      <div className="relative z-10 container mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 pt-14 pb-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div className="flex flex-col gap-6">
            <img
              src="/images/evercode-logo.png"
              alt="Evercode Studio"
              className="h-11 w-auto object-contain"
              style={{ maxWidth: 200 }}
            />

            <p className="max-w-xs text-sm leading-relaxed text-[#0D0E15]/50">
              {siteConfig.tagline} Your trusted digital partner, worldwide.
            </p>

            <div className="flex flex-col gap-3">
              {CONTACT_ITEMS.map(({ Icon, label, href }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    className="group flex items-center gap-2.5 focus:outline-none"
                  >
                    <div
                      className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-110"
                      style={{
                        background: "rgba(124,58,237,0.08)",
                        border: "1px solid rgba(124,58,237,0.15)",
                      }}
                    >
                      <Icon size={13} style={{ color: "#7C3AED" }} />
                    </div>
                    <span className="text-sm text-[#0D0E15]/60 transition-colors duration-150 group-hover:text-[#2563EB]">
                      {label}
                    </span>
                  </a>
                ) : (
                  <div key={label} className="flex items-center gap-2.5">
                    <div
                      className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg"
                      style={{
                        background: "rgba(124,58,237,0.08)",
                        border: "1px solid rgba(124,58,237,0.15)",
                      }}
                    >
                      <Icon size={13} style={{ color: "#7C3AED" }} />
                    </div>
                    <span className="text-sm text-[#0D0E15]/60">{label}</span>
                  </div>
                ),
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((s) => (
                <motion.a
                  key={s.id}
                  href={s.href}
                  aria-label={s.label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl text-[11px] font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                  style={{
                    background: "rgba(13,14,21,0.045)",
                    border: "1px solid rgba(13,14,21,0.08)",
                    color: "rgba(13,14,21,0.45)",
                  }}
                >
                  <span className="absolute transition-all duration-200 group-hover:scale-50 group-hover:opacity-0">
                    {s.letters}
                  </span>
                  <span
                    className="absolute scale-50 font-bold opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100"
                    style={{ color: s.color }}
                  >
                    {s.letters}
                  </span>
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    style={{ background: `${s.color}10` }}
                  />
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold tracking-widest text-[#0D0E15]/38 uppercase">
                Stay Updated
              </p>
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "#22C55E" }}
                  role="status"
                >
                  <div
                    className="flex h-5 w-5 items-center justify-center rounded-full"
                    style={{ background: "rgba(34,197,94,0.12)" }}
                  >
                    <span style={{ fontSize: 10 }}>✓</span>
                  </div>
                  You&apos;re subscribed!
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    aria-label="Newsletter email"
                    className="min-w-0 flex-1 rounded-xl px-3.5 py-2.5 text-sm text-[#0D0E15] placeholder:text-[#0D0E15]/32 focus:outline-none"
                    style={{
                      border: "1.5px solid rgba(0,0,0,0.1)",
                      background: "rgba(0,0,0,0.02)",
                    }}
                  />
                  <button
                    type="submit"
                    className="flex-shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                    style={{
                      background: "linear-gradient(135deg, #2563EB, #7C3AED)",
                      boxShadow: "0 4px 14px rgba(124,58,237,0.3)",
                    }}
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_NAV_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h4 className="text-[10px] font-semibold tracking-[0.16em] text-[#0D0E15]/38 uppercase">
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <FooterNavLink item={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(124,58,237,0.2), rgba(0,212,255,0.15), rgba(236,72,153,0.15), transparent)",
          }}
        />

        <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-[#0D0E15]/35">
            © {new Date().getFullYear()} {siteConfig.copyright} · {siteConfig.location}
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-xs text-[#0D0E15]/35">
              <span>Built with</span>
              <span
                className="font-medium"
                style={{
                  background: "linear-gradient(90deg, #EC4899, #F97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                &nbsp;passion
              </span>
              <span>&nbsp;in India</span>
            </div>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
