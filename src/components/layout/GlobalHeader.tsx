"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { BRAND_GRADIENT, BRAND_GRADIENT_H, CONTENT_MAX_WIDTH } from "@/constants/brand";
import { POLISH } from "@/constants/polish";
import { PRIMARY_NAV_LINKS } from "@/constants/navigation";
import { ROUTES, getRouteKeyFromPathname } from "@/constants/routes";
import { EvercodeLogo } from "@/components/common/EvercodeLogo";

export function GlobalHeader() {
  const pathname = usePathname();
  const currentPage = getRouteKeyFromPathname(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const prevScrollY = useRef(0);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (y) => {
      const going = y > prevScrollY.current ? "down" : "up";
      setScrolled(y > 24);
      if (going === "down" && y > 120) setHidden(true);
      else if (going === "up") setHidden(false);
      prevScrollY.current = y;
    });
  }, [scrollY]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
      className="fixed top-0 right-0 left-0 z-[100]"
      style={{ paddingTop: 12, paddingBottom: 0 }}
    >
      <div className="mx-auto px-4" style={{ maxWidth: CONTENT_MAX_WIDTH }}>
        <motion.div
          animate={{
            background: scrolled ? "rgba(255,255,255,0.88)" : "rgba(255,255,255,0.72)",
            boxShadow: scrolled
              ? "0 2px 0 rgba(255,255,255,0.9) inset, 0 8px 48px rgba(0,0,0,0.10), 0 1px 2px rgba(0,0,0,0.05)"
              : "0 1px 0 rgba(255,255,255,0.8) inset, 0 2px 24px rgba(0,0,0,0.06)",
          }}
          transition={{ duration: 0.3 }}
          className="relative flex items-center justify-between rounded-2xl px-5 py-2.5"
          style={{
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.65)",
            outline: "1px solid rgba(0,0,0,0.045)",
            outlineOffset: -1,
          }}
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)",
            }}
          />

          <Link
            href={ROUTES.home}
            className={`flex-shrink-0 ${POLISH.focusRing} rounded-xl`}
            aria-label="Evercode Studio — Home"
          >
            <EvercodeLogo height={32} />
          </Link>

          <nav className="hidden items-center gap-0.5 md:flex" role="navigation" aria-label="Main">
            {PRIMARY_NAV_LINKS.map((link) => {
              const active = currentPage === link.route;
              return (
                <Link
                  key={link.route}
                  href={ROUTES[link.route]}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-xl px-4 py-2 text-sm transition-colors duration-200 ${POLISH.focusRing}`}
                  style={{
                    color: active ? "#0D0E15" : "rgba(13,14,21,0.55)",
                    fontWeight: active ? 600 : 400,
                  }}
                  onMouseEnter={(e) => {
                    if (!active) (e.currentTarget as HTMLElement).style.color = "#0D0E15";
                    if (!active)
                      (e.currentTarget as HTMLElement).style.background = "rgba(0,0,0,0.04)";
                  }}
                  onMouseLeave={(e) => {
                    if (!active)
                      (e.currentTarget as HTMLElement).style.color = "rgba(13,14,21,0.55)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  {link.label}
                  {active && (
                    <motion.div
                      layoutId="nav-active-indicator"
                      className="absolute right-3 bottom-0 left-3 h-0.5 rounded-full"
                      style={{ background: BRAND_GRADIENT_H }}
                      transition={{ type: "spring", stiffness: 420, damping: 38 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Link href={ROUTES.contact} className={`inline-block ${POLISH.focusRing}`}>
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="relative block overflow-hidden rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                style={{
                  background: BRAND_GRADIENT,
                  boxShadow:
                    "0 4px 18px rgba(124,58,237,0.35), 0 1px 0 rgba(255,255,255,0.15) inset",
                }}
              >
                <motion.div
                  className="pointer-events-none absolute inset-0"
                  initial={{ x: "-100%", opacity: 0 }}
                  whileHover={{ x: "100%", opacity: 1 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)",
                    width: "60%",
                  }}
                />
                <span className="relative z-10">Let&apos;s Build</span>
              </motion.span>
            </Link>
          </div>

          <button
            className="rounded-lg p-2 transition-colors hover:bg-black/5 focus:outline-none md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </motion.div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 overflow-hidden rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.95)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid rgba(255,255,255,0.7)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
              }}
            >
              <div className="flex flex-col gap-0.5 p-2">
                {PRIMARY_NAV_LINKS.map((link) => {
                  const active = currentPage === link.route;
                  return (
                    <Link
                      key={link.route}
                      href={ROUTES[link.route]}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition-colors"
                      style={{
                        background: active ? "rgba(124,58,237,0.07)" : "transparent",
                        color: active ? "#7C3AED" : "rgba(13,14,21,0.7)",
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      {link.label}
                      {active && (
                        <div
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
                        />
                      )}
                    </Link>
                  );
                })}
                <div className="px-2 pt-1 pb-1">
                  <Link
                    href={ROUTES.contact}
                    onClick={() => setMobileOpen(false)}
                    className="block w-full rounded-xl py-3 text-center text-sm font-semibold text-white"
                    style={{
                      background: "linear-gradient(135deg, #00D4FF, #2563EB, #7C3AED, #EC4899)",
                      boxShadow: "0 4px 16px rgba(124,58,237,0.3)",
                    }}
                  >
                    Let&apos;s Build
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
