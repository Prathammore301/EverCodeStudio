"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Search, Lightbulb, Layers, Code2, CheckCircle, Rocket, HeartHandshake } from "lucide-react";
import { POLISH, glassSurface } from "@/constants/polish";

const steps = [
  {
    step: "01",
    Icon: Search,
    title: "Discover",
    description:
      "We review your workflows, data sources, and business goals. Every project starts with clarity on what the software must solve.",
    color: "#00D4FF",
    color2: "#2563EB",
  },
  {
    step: "02",
    Icon: Lightbulb,
    title: "Strategy",
    description:
      "We define scope, architecture, timeline, and delivery milestones before development begins — so expectations stay aligned.",
    color: "#2563EB",
    color2: "#7C3AED",
  },
  {
    step: "03",
    Icon: Layers,
    title: "Architecture",
    description:
      "System design, database structure, API contracts, and technical specifications are documented before code is written.",
    color: "#7C3AED",
    color2: "#EC4899",
  },
  {
    step: "04",
    Icon: Code2,
    title: "Development",
    description:
      "Production code with documentation, code reviews, and staging environments — built for maintainability, not shortcuts.",
    color: "#EC4899",
    color2: "#F97316",
  },
  {
    step: "05",
    Icon: CheckCircle,
    title: "Testing",
    description:
      "Rigorous QA across devices, browsers, and edge cases. We test until we're confident — then test again.",
    color: "#F97316",
    color2: "#FBBF24",
  },
  {
    step: "06",
    Icon: Rocket,
    title: "Launch",
    description:
      "Zero-downtime deployment with performance monitoring, analytics setup, and real-time observation from day one.",
    color: "#FBBF24",
    color2: "#22C55E",
  },
  {
    step: "07",
    Icon: HeartHandshake,
    title: "Support",
    description:
      "We stay with you post-launch — bug fixes, feature iterations, and ongoing optimisation as your business grows.",
    color: "#22C55E",
    color2: "#00D4FF",
  },
];

function StepCard({ step, index }: { step: (typeof steps)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5, transition: { duration: 0.22 } }}
      className="group relative flex flex-col gap-4 p-6 rounded-2xl"
      style={glassSurface({ accent: step.color, opacity: 0.82 })}
    >
      <div className="glass-inner-highlight rounded-2xl" aria-hidden />
      {/* Hover border */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-350 pointer-events-none"
        style={{ border: `1.5px solid ${step.color}30` }}
      />

      {/* Top: icon + step number */}
      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-250 group-hover:scale-110"
          style={{
            background: `linear-gradient(135deg, ${step.color}18, ${step.color2}12)`,
            border: `1px solid ${step.color}28`,
          }}
        >
          <step.Icon size={POLISH.icon.lg} style={{ color: step.color }} />
        </div>
        <span
          className="text-4xl font-black tracking-tighter opacity-[0.09] group-hover:opacity-[0.14] transition-opacity duration-300"
          style={{ color: step.color, lineHeight: 1 }}
        >
          {step.step}
        </span>
      </div>

      {/* Content */}
      <div>
        <h3
          className="font-semibold text-[#0D0E15] mb-2 leading-snug"
          style={{ fontSize: "0.9375rem" }}
        >
          {step.title}
        </h3>
        <p className="text-sm text-[#0D0E15]/55 leading-relaxed">
          {step.description}
        </p>
      </div>

      {/* Bottom accent bar */}
      <div
        className="absolute bottom-0 left-5 right-5 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
        style={{ background: `linear-gradient(90deg, ${step.color}, ${step.color2})` }}
      />
    </motion.div>
  );
}

export function Process() {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p
            className={`mb-4 ${POLISH.type.label}`}
            style={{
              background: "linear-gradient(90deg, #F97316, #EC4899, #7C3AED)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            How We Work
          </p>
          <h2 className={`${POLISH.type.sectionTitle} text-[#0D0E15] mb-5`} style={{ fontWeight: 800 }}>
            A Process Built for Delivery
          </h2>
          <p className={`prose-width mx-auto ${POLISH.type.sectionSubtitle}`}>
            Seven phases from discovery through launch and support — structured for software projects with clear scope and accountability.
          </p>
        </motion.div>

        {/* Connector rail — desktop only */}
        <div className="relative">
          <div
            className="absolute top-11 left-[8%] right-[8%] h-px hidden lg:block pointer-events-none"
            style={{
              background: "linear-gradient(90deg, #00D4FF, #2563EB, #7C3AED, #EC4899, #F97316, #FBBF24, #22C55E)",
              opacity: 0.22,
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {steps.slice(0, 4).map((s, i) => (
              <StepCard key={s.step} step={s} index={i} />
            ))}
          </div>
          {/* Bottom row — 3 centred */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:w-[75%] lg:mx-auto">
            {steps.slice(4).map((s, i) => (
              <StepCard key={s.step} step={s} index={i + 4} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
