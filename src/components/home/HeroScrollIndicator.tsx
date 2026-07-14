"use client";

import { motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";

export function HeroScrollIndicator() {
  const reduceMotion = useReducedMotion();

  function handleScroll() {
    const next = document.getElementById("what-we-build");
    next?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <motion.div
      className="mt-8 flex justify-center sm:mt-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.9 }}
    >
      <button
        type="button"
        onClick={handleScroll}
        className="group flex flex-col items-center gap-1.5 rounded-lg px-3 py-2 text-[#0D0E15]/40 transition-colors hover:text-[#0D0E15]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        aria-label="Scroll to explore more content"
      >
        <span className="text-[10px] font-medium tracking-[0.2em] uppercase">Explore</span>
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="opacity-70 transition-opacity group-hover:opacity-100" />
        </motion.span>
      </button>
    </motion.div>
  );
}
