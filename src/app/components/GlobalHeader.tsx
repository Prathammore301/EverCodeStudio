import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import logo from "../../imports/evercode-logo.png";

export type Page = "home" | "services" | "portfolio" | "whoWeAre" | "contact";

const NAV_LINKS: { label: string; page: Page }[] = [
  { label: "Home",        page: "home"      },
  { label: "Services",    page: "services"  },
  { label: "Portfolio",   page: "portfolio" },
  { label: "Who We Are",  page: "whoWeAre"  },
  { label: "Contact",     page: "contact"   },
];

interface GlobalHeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function GlobalHeader({ currentPage, onNavigate }: GlobalHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const prevScrollY = useRef(0);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (y) => {
      const going = y > prevScrollY.current ? "down" : "up";
      setScrolled(y > 24);
      // Hide after 120px scrolled down; reveal immediately going up
      if (going === "down" && y > 120) setHidden(true);
      else if (going === "up") setHidden(false);
      prevScrollY.current = y;
    });
  }, [scrollY]);

  // Close mobile on route change
  useEffect(() => { setMobileOpen(false); }, [currentPage]);

  function nav(page: Page) {
    onNavigate(page);
    setMobileOpen(false);
  }

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
      className="fixed top-0 left-0 right-0 z-[100]"
      style={{ paddingTop: 12, paddingBottom: 0 }}
    >
      {/* Pill container */}
      <div className="mx-auto px-4" style={{ maxWidth: 1152 }}>
        <motion.div
          animate={{
            background: scrolled
              ? "rgba(255,255,255,0.88)"
              : "rgba(255,255,255,0.72)",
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
            // Subtle top reflection line
            outline: "1px solid rgba(0,0,0,0.045)",
            outlineOffset: -1,
          }}
        >
          {/* Mirror-glass inner reflection */}
          <div
            className="absolute inset-x-0 top-0 h-px rounded-t-2xl pointer-events-none"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)" }}
          />

          {/* Logo */}
          <button
            onClick={() => nav("home")}
            className="flex-shrink-0 focus:outline-none"
            aria-label="Evercode Studio — Home"
          >
            <img src={logo} alt="Evercode Studio" className="h-8 w-auto" />
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5" role="navigation">
            {NAV_LINKS.map((link) => {
              const active = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  onClick={() => nav(link.page)}
                  className="relative px-4 py-2 rounded-xl text-sm transition-colors duration-200 focus:outline-none"
                  style={{
                    color: active ? "#0D0E15" : "rgba(13,14,21,0.55)",
                    fontWeight: active ? 600 : 400,
                  }}
                  onMouseEnter={(e) => {
                    if (!active) (e.currentTarget as HTMLElement).style.color = "#0D0E15";
                    if (!active) (e.currentTarget as HTMLElement).style.background = "rgba(0,0,0,0.04)";
                  }}
                  onMouseLeave={(e) => {
                    if (!active) (e.currentTarget as HTMLElement).style.color = "rgba(13,14,21,0.55)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  {link.label}

                  {/* Active gradient indicator */}
                  {active && (
                    <motion.div
                      layoutId="nav-active-indicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                      style={{
                        background: "linear-gradient(90deg, #00D4FF, #2563EB, #7C3AED, #EC4899)",
                      }}
                      transition={{ type: "spring", stiffness: 420, damping: 38 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* CTA button */}
          <div className="hidden md:block">
            <motion.button
              onClick={() => nav("contact")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="relative overflow-hidden px-5 py-2.5 rounded-xl text-sm font-semibold text-white focus:outline-none"
              style={{
                background: "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)",
                boxShadow: "0 4px 18px rgba(124,58,237,0.35), 0 1px 0 rgba(255,255,255,0.15) inset",
              }}
            >
              {/* Shimmer sweep */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ x: "-100%", opacity: 0 }}
                whileHover={{ x: "100%", opacity: 1 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)",
                  width: "60%",
                }}
              />
              <span className="relative z-10">Let's Build</span>
            </motion.button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors hover:bg-black/5 focus:outline-none"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </motion.div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 rounded-2xl overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.95)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid rgba(255,255,255,0.7)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
              }}
            >
              <div className="flex flex-col p-2 gap-0.5">
                {NAV_LINKS.map((link) => {
                  const active = currentPage === link.page;
                  return (
                    <button
                      key={link.page}
                      onClick={() => nav(link.page)}
                      className="flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-colors text-left"
                      style={{
                        background: active ? "rgba(124,58,237,0.07)" : "transparent",
                        color: active ? "#7C3AED" : "rgba(13,14,21,0.7)",
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      {link.label}
                      {active && (
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
                        />
                      )}
                    </button>
                  );
                })}
                <div className="px-2 pt-1 pb-1">
                  <button
                    onClick={() => nav("contact")}
                    className="w-full py-3 rounded-xl text-sm font-semibold text-white"
                    style={{
                      background: "linear-gradient(135deg, #00D4FF, #2563EB, #7C3AED, #EC4899)",
                      boxShadow: "0 4px 16px rgba(124,58,237,0.3)",
                    }}
                  >
                    Let's Build
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
