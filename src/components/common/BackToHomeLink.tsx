"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@/constants/routes";

interface BackToHomeLinkProps {
  className?: string;
}

export function BackToHomeLink({ className = "group mb-12 inline-flex items-center gap-2 text-sm text-[#0D0E15]/50 transition-colors duration-200 hover:text-[#0D0E15]" }: BackToHomeLinkProps) {
  return (
    <Link href={ROUTES.home} className={`focus:outline-none ${className}`}>
      <motion.span
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="inline-flex items-center gap-2"
      >
        <ArrowLeft
          size={15}
          className="transition-transform duration-200 group-hover:-translate-x-0.5"
        />
        Back to Home
      </motion.span>
    </Link>
  );
}
