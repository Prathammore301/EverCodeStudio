import { useState, useEffect } from "react";
import { motion, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import logo from "../../imports/evercode-logo.png";

const navLinks = [
  { label: "Services",  href: "services"  },
  { label: "Work",      href: "portfolio" },
  { label: "About",     href: "#about"    },
  { label: "Contact",   href: "contact"   },
];

interface NavbarProps {
  onNavigatePortfolio?: () => void;
  onNavigateServices?:  () => void;
  onNavigateContact?:   () => void;
}

export function Navbar({ onNavigatePortfolio, onNavigateServices, onNavigateContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => scrollY.on("change", (v) => setIsScrolled(v > 20)), [scrollY]);

  function handleLinkClick(href: string, e: React.MouseEvent) {
    if (href === "portfolio") { e.preventDefault(); onNavigatePortfolio?.(); }
    if (href === "services")  { e.preventDefault(); onNavigateServices?.();  }
    if (href === "contact")   { e.preventDefault(); onNavigateContact?.();   }
  }

  const isInternalHref = (href: string) => ["portfolio","services","contact"].includes(href);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-6xl rounded-2xl transition-all duration-500"
      style={{
        background: isScrolled ? "rgba(248,249,250,0.84)" : "rgba(248,249,250,0.66)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(0,0,0,0.06)",
        boxShadow: isScrolled
          ? "0 8px 40px rgba(0,0,0,0.10), 0 1px 0 rgba(255,255,255,0.8) inset"
          : "0 2px 20px rgba(0,0,0,0.05)",
      }}
    >
      <div className="flex items-center justify-between px-5 py-3">
        <a href="#" className="flex-shrink-0">
          <img src={logo} alt="Evercode Studio" className="h-9 w-auto" />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={isInternalHref(link.href) ? "#" : link.href}
              onClick={(e) => handleLinkClick(link.href, e)}
              className="relative px-4 py-2 text-sm text-[#0D0E15]/70 hover:text-[#0D0E15] transition-colors duration-200 rounded-lg hover:bg-black/5 group cursor-pointer"
            >
              {link.label}
              <span className="absolute bottom-1 left-4 right-4 h-px bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#EC4899] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => onNavigateContact?.()}
            className="relative px-5 py-2.5 text-sm font-medium text-white rounded-xl overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)",
              boxShadow: "0 4px 20px rgba(124,58,237,0.35)",
            }}
          >
            <span className="relative z-10">Let's Build</span>
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(135deg, #00D4FF 0%, #2563EB 25%, #7C3AED 55%, #F97316 100%)" }}
            />
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2 rounded-lg hover:bg-black/5" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-black/5 px-5 py-4 flex flex-col gap-2"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={isInternalHref(link.href) ? "#" : link.href}
              onClick={(e) => { setMobileOpen(false); handleLinkClick(link.href, e); }}
              className="px-3 py-2 text-sm text-[#0D0E15]/70 hover:text-[#0D0E15] rounded-lg hover:bg-black/5 transition-colors cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => { setMobileOpen(false); onNavigateContact?.(); }}
            className="mt-2 px-5 py-2.5 text-sm font-medium text-white rounded-xl text-center"
            style={{ background: "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)" }}
          >
            Let's Build
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
}
