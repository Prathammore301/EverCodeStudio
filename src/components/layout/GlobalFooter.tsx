"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUp, Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { FOOTER_NAV_COLUMNS } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import { SOCIAL_LINKS } from "@/constants/social";
import { POLISH, glassSurface } from "@/constants/polish";
import { EvercodeLogo } from "@/components/common/EvercodeLogo";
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
      className={`flex h-10 w-10 items-center justify-center rounded-xl ${POLISH.focusRing}`}
      style={glassSurface({ accent: "#7C3AED", opacity: 0.75 })}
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
        className="group flex items-center gap-1 text-sm text-[#0D0E15]/52 transition-colors duration-200 hover:text-[#0D0E15] focus-premium"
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
        className="text-left text-sm text-[#0D0E15]/52 transition-colors duration-200 hover:text-[#0D0E15] focus-premium"
      >
        {item.label}
      </Link>
    );
  }

  return null;
}

export function GlobalFooter() {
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

      <div className="relative z-10 container mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-12 pt-16 pb-12 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:pt-[4.5rem]">
          <div className="flex flex-col gap-6">
            <EvercodeLogo height={40} />

            <p className="max-w-xs text-sm leading-[1.65] text-[#0D0E15]/52">
              {siteConfig.tagline}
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
                      <Icon size={POLISH.icon.sm} strokeWidth={POLISH.icon.stroke} style={{ color: "#7C3AED" }} />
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
                      <Icon size={POLISH.icon.sm} strokeWidth={POLISH.icon.stroke} style={{ color: "#7C3AED" }} />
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
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`group relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl text-[11px] font-bold focus-premium ${POLISH.focusRing}`}
                  style={glassSurface({ opacity: 0.7 })}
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
                Start a Project
              </p>
              <p className="max-w-xs text-sm leading-relaxed text-[#0D0E15]/48">
                Share your requirements and we&apos;ll respond within one business day.
              </p>
              <Link
                href={ROUTES.contact}
                className={`inline-flex w-fit items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white ${POLISH.focusRing}`}
                style={{
                  background: "linear-gradient(135deg, #2563EB, #7C3AED)",
                  boxShadow: "0 4px 14px rgba(124,58,237,0.3)",
                }}
              >
                Contact Us
              </Link>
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

        <div className="flex flex-col items-center justify-between gap-4 py-7 sm:flex-row sm:py-8">
          <p className="text-xs leading-relaxed text-[#0D0E15]/38">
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
