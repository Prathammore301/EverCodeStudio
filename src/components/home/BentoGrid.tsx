"use client";

import { motion } from "motion/react";
import {
  Database,
  Code2,
  Globe,
  ShoppingBag,
  FileCode,
  Palette,
  Figma,
  PenTool,
  Image,
  Video,
} from "lucide-react";

const services = [
  {
    Icon: Database,
    title: "ERP Development",
    description:
      "Custom enterprise resource planning systems that unify your operations, finance, inventory, and HR into one intelligent platform built to scale.",
    iconColor: "#00D4FF",
    bgColor: "rgba(0, 212, 255, 0.07)",
    borderColor: "rgba(0, 212, 255, 0.2)",
    tag: "Enterprise",
    span: "lg:col-span-2",
  },
  {
    Icon: Code2,
    title: "Custom Software",
    description:
      "Bespoke web and mobile applications engineered from first principles — from lean MVPs to complex production-grade platforms.",
    iconColor: "#7C3AED",
    bgColor: "rgba(124, 58, 237, 0.07)",
    borderColor: "rgba(124, 58, 237, 0.2)",
    tag: "Dev",
    span: "",
  },
  {
    Icon: Globe,
    title: "Web Development",
    description:
      "Fast, accessible, SEO-optimised websites and web apps built with React, Next.js and the modern stack — scored 95+ on Core Web Vitals.",
    iconColor: "#2563EB",
    bgColor: "rgba(37, 99, 235, 0.07)",
    borderColor: "rgba(37, 99, 235, 0.2)",
    tag: "Web",
    span: "",
  },
  {
    Icon: ShoppingBag,
    title: "Shopify Development",
    description:
      "High-converting Shopify 2.0 stores — custom themes, private apps, subscription flows, and checkout extensions that drive revenue.",
    iconColor: "#22C55E",
    bgColor: "rgba(34, 197, 94, 0.07)",
    borderColor: "rgba(34, 197, 94, 0.22)",
    tag: "eCommerce",
    span: "",
  },
  {
    Icon: FileCode,
    title: "WordPress Development",
    description:
      "Custom themes, Gutenberg blocks, and WooCommerce stores that are performant, secure, and effortless for editors to manage.",
    iconColor: "#2563EB",
    bgColor: "rgba(37, 99, 235, 0.06)",
    borderColor: "rgba(37, 99, 235, 0.18)",
    tag: "CMS",
    span: "",
  },
  {
    Icon: Palette,
    title: "UI/UX Design",
    description:
      "Research-driven product design — user flows, wireframes, interactive Figma prototypes, and complete design systems.",
    iconColor: "#EC4899",
    bgColor: "rgba(236, 72, 153, 0.07)",
    borderColor: "rgba(236, 72, 153, 0.2)",
    tag: "Design",
    span: "",
  },
  {
    Icon: Figma,
    title: "Brand Identity",
    description:
      "Strategy-first brand systems — positioning, visual identity, colour, typography, tone of voice, and comprehensive brand guidelines.",
    iconColor: "#7C3AED",
    bgColor: "rgba(124, 58, 237, 0.07)",
    borderColor: "rgba(124, 58, 237, 0.2)",
    tag: "Brand",
    span: "",
  },
  {
    Icon: PenTool,
    title: "Logo Design",
    description:
      "Iconic logo marks crafted with intent — primary, wordmark, monogram, and animated SVG variants for every context.",
    iconColor: "#F97316",
    bgColor: "rgba(249, 115, 22, 0.07)",
    borderColor: "rgba(249, 115, 22, 0.2)",
    tag: "Identity",
    span: "",
  },
  {
    Icon: Image,
    title: "Social Media Design",
    description:
      "Consistent, scroll-stopping content — branded templates, reel covers, carousels, and animated stories that grow your audience.",
    iconColor: "#EC4899",
    bgColor: "rgba(236, 72, 153, 0.07)",
    borderColor: "rgba(236, 72, 153, 0.2)",
    tag: "Social",
    span: "",
  },
  {
    Icon: Video,
    title: "Video Editing",
    description:
      "Brand films, product demos, social reels, and motion graphics — colour-graded and sound-designed to perfection.",
    iconColor: "#F97316",
    bgColor: "rgba(249, 115, 22, 0.07)",
    borderColor: "rgba(249, 115, 22, 0.2)",
    tag: "Motion",
    span: "lg:col-span-2",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const { Icon } = service;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay: index * 0.055,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -5, transition: { duration: 0.22 } }}
      className={`group relative rounded-2xl p-6 flex flex-col gap-4 overflow-hidden ${service.span}`}
      style={{
        background: service.bgColor,
        border: `1px solid ${service.borderColor}`,
        boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
      }}
    >
      {/* Hover shimmer */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(ellipse at 50% -10%, ${service.bgColor.replace("0.07", "0.22")} 0%, transparent 65%)`,
        }}
      />
      {/* Hover border glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none rounded-2xl"
        style={{ border: `1.5px solid ${service.borderColor.replace("0.2", "0.4")}` }}
      />

      {/* Top row: icon + tag */}
      <div className="flex items-start justify-between gap-3">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
          style={{
            background: service.bgColor.replace("0.07", "0.16"),
            border: `1px solid ${service.borderColor}`,
          }}
        >
          <Icon size={20} style={{ color: service.iconColor }} />
        </div>

        <span
          className="px-2.5 py-1 rounded-full text-xs font-medium flex-shrink-0"
          style={{
            background: service.bgColor.replace("0.07", "0.14"),
            border: `1px solid ${service.borderColor}`,
            color: service.iconColor,
          }}
        >
          {service.tag}
        </span>
      </div>

      {/* Text */}
      <div className="flex flex-col gap-2">
        <h3 className="font-semibold text-[#0D0E15] leading-snug">{service.title}</h3>
        <p className="text-sm text-[#0D0E15]/55 leading-relaxed">{service.description}</p>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${service.borderColor.replace("0.2","0.5")}, transparent)`,
        }}
      />
    </motion.div>
  );
}

export function BentoGrid() {
  return (
    <section id="services" className="py-24 px-6">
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
            className="text-xs font-semibold mb-4 uppercase tracking-[0.18em]"
            style={{
              background: "linear-gradient(90deg, #00D4FF, #2563EB, #7C3AED)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            What We Do
          </p>
          <h2
            className="text-4xl lg:text-5xl text-[#0D0E15] mb-5 tracking-tight"
            style={{ fontWeight: 800 }}
          >
            Full-Spectrum Digital Services
          </h2>
          <p className="text-lg text-[#0D0E15]/50 max-w-2xl mx-auto leading-relaxed">
            Everything you need to build, launch, and grow your digital presence — under one roof.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
