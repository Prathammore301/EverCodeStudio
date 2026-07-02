import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUp, Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import logo from "../../imports/evercode-logo.png";

type Page = "home" | "services" | "portfolio" | "whoWeAre" | "contact";

interface GlobalFooterProps {
  onNavigate?: (page: Page) => void;
}

const SOCIAL = [
  { letters: "X",  label: "X / Twitter", href: "#", color: "#000000" },
  { letters: "in", label: "LinkedIn",     href: "#", color: "#0A66C2" },
  { letters: "dr", label: "Dribbble",     href: "#", color: "#EA4C89" },
  { letters: "gh", label: "GitHub",       href: "#", color: "#181717" },
  { letters: "ig", label: "Instagram",    href: "#", color: "#E1306C" },
];

const NAV_COLS: { title: string; items: { label: string; page?: Page; href?: string }[] }[] = [
  {
    title: "Company",
    items: [
      { label: "Home",        page: "home"      },
      { label: "Who We Are",  page: "whoWeAre"  },
      { label: "Portfolio",   page: "portfolio" },
      { label: "Contact",     page: "contact"   },
    ],
  },
  {
    title: "Development",
    items: [
      { label: "ERP Development",   page: "services" },
      { label: "Custom Software",   page: "services" },
      { label: "Web Development",   page: "services" },
      { label: "Shopify Dev",       page: "services" },
      { label: "WordPress Dev",     page: "services" },
      { label: "API Integration",   page: "services" },
    ],
  },
  {
    title: "Creative",
    items: [
      { label: "Brand Identity",     page: "services" },
      { label: "UI/UX Design",       page: "services" },
      { label: "Logo Design",        page: "services" },
      { label: "Social Media Design",page: "services" },
      { label: "Video Editing",      page: "services" },
      { label: "Motion Graphics",    page: "services" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy",    href: "#" },
      { label: "Terms & Conditions",href: "#" },
      { label: "Cookie Policy",     href: "#" },
    ],
  },
];

const CONTACT_ITEMS = [
  { Icon: Mail,    label: "hello@evercodestudio.com", href: "mailto:hello@evercodestudio.com" },
  { Icon: Phone,   label: "+91 90169 56789",           href: "tel:+919016956789"              },
  { Icon: MapPin,  label: "Vadodara, Gujarat, India",  href: null                             },
];

function BackToTop() {
  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="w-10 h-10 rounded-xl flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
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

export function GlobalFooter({ onNavigate }: GlobalFooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  }

  function handleNav(item: { label: string; page?: Page; href?: string }) {
    if (item.page) onNavigate?.(item.page);
  }

  return (
    <footer className="relative overflow-hidden" style={{ background: "#ffffff", borderTop: "1px solid rgba(13,14,21,0.07)" }}>
      {/* Animated gradient divider at very top */}
      <div className="relative h-px overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          style={{
            background: "linear-gradient(90deg, #00D4FF, #2563EB, #7C3AED, #EC4899, #F97316, #FBBF24, #00D4FF)",
            backgroundSize: "200% 100%",
          }}
        />
      </div>

      {/* Subtle background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 100%, rgba(124,58,237,0.05) 0%, transparent 70%)",
          filter: "blur(32px)",
        }}
      />

      <div className="relative z-10 container mx-auto max-w-7xl px-6">

        {/* ── Top section ── */}
        <div className="pt-14 pb-12 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-20">

          {/* Brand + newsletter */}
          <div className="flex flex-col gap-6">
            <img src={logo} alt="Evercode Studio" className="h-11 w-auto object-contain" style={{ maxWidth: 200 }} />

            <p className="text-sm text-[#0D0E15]/50 leading-relaxed max-w-xs">
              Building solutions. Designing brands. Growing businesses.
              Your trusted digital partner, worldwide.
            </p>

            {/* Contact items */}
            <div className="flex flex-col gap-3">
              {CONTACT_ITEMS.map(({ Icon, label, href }) => (
                href ? (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-2.5 group focus:outline-none"
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                      style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.15)" }}
                    >
                      <Icon size={13} style={{ color: "#7C3AED" }} />
                    </div>
                    <span className="text-sm text-[#0D0E15]/60 group-hover:text-[#2563EB] transition-colors duration-150">{label}</span>
                  </a>
                ) : (
                  <div key={label} className="flex items-center gap-2.5">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.15)" }}
                    >
                      <Icon size={13} style={{ color: "#7C3AED" }} />
                    </div>
                    <span className="text-sm text-[#0D0E15]/60">{label}</span>
                  </div>
                )
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-2 flex-wrap">
              {SOCIAL.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative w-9 h-9 rounded-xl flex items-center justify-center text-[11px] font-bold overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                  style={{
                    background: "rgba(13,14,21,0.045)",
                    border: "1px solid rgba(13,14,21,0.08)",
                    color: "rgba(13,14,21,0.45)",
                  }}
                >
                  <span className="absolute transition-all duration-200 group-hover:opacity-0 group-hover:scale-50">{s.letters}</span>
                  <span className="absolute opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 font-bold" style={{ color: s.color }}>{s.letters}</span>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ background: `${s.color}10` }} />
                </motion.a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0D0E15]/38">Stay Updated</p>
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "#22C55E" }}
                >
                  <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "rgba(34,197,94,0.12)" }}>
                    <span style={{ fontSize: 10 }}>✓</span>
                  </div>
                  You're subscribed!
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    aria-label="Newsletter email"
                    className="flex-1 px-3.5 py-2.5 rounded-xl text-sm text-[#0D0E15] placeholder:text-[#0D0E15]/32 focus:outline-none min-w-0"
                    style={{
                      border: "1.5px solid rgba(0,0,0,0.1)",
                      background: "rgba(0,0,0,0.02)",
                    }}
                  />
                  <button
                    type="submit"
                    className="flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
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

          {/* Nav columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {NAV_COLS.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0D0E15]/38">
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="flex items-center gap-1 text-sm text-[#0D0E15]/52 hover:text-[#0D0E15] transition-colors duration-150 focus:outline-none focus-visible:underline group"
                        >
                          {item.label}
                          <ExternalLink size={10} className="opacity-0 group-hover:opacity-40 transition-opacity" />
                        </a>
                      ) : (
                        <button
                          onClick={() => handleNav(item)}
                          className="text-sm text-left text-[#0D0E15]/52 hover:text-[#0D0E15] transition-colors duration-150 focus:outline-none focus-visible:underline"
                        >
                          {item.label}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Gradient divider */}
        <div
          className="h-px w-full"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.2), rgba(0,212,255,0.15), rgba(236,72,153,0.15), transparent)",
          }}
        />

        {/* ── Bottom bar ── */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#0D0E15]/35">
            © {new Date().getFullYear()} Evercode Studio. All rights reserved. · Vadodara, Gujarat, India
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
