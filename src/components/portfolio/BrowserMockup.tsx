"use client";

import { motion } from "motion/react";
import { glassSurface } from "@/constants/polish";
import { ProjectMockupScreen } from "./ProjectMockup";
import type { Project } from "@/data/portfolio";

export function MockupDisplay({ project }: { project: Project; size?: "full" | "contained" }) {
  return (
    <motion.div
      className="relative h-full w-full"
      whileHover={{ scale: 1.015, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        className="absolute inset-0 overflow-hidden rounded-xl"
        style={{
          ...glassSurface({ elevated: true, opacity: 0.92 }),
          boxShadow: "0 20px 56px rgba(13,14,21,0.1), 0 1px 0 rgba(255,255,255,0.98) inset",
        }}
      >
        <div className="glass-inner-highlight rounded-xl" aria-hidden />
        <div className="relative h-full overflow-hidden" style={{ minHeight: 140 }}>
          <ProjectMockupScreen project={project} />
        </div>
      </div>
    </motion.div>
  );
}
