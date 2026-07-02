import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowUpRight, Layers } from "lucide-react";
import { FilterBar } from "./FilterBar";
import { FeaturedCard, StandardCard, WideCard, VideoCard } from "./ProjectCard";
import { PROJECTS, type Category } from "./projects";

interface PortfolioPageProps {
  onBack: () => void;
}

function PortfolioHero({ onBack }: { onBack: () => void }) {
  return (
    <div className="relative pt-28 pb-14 px-6 overflow-hidden">
      {/* Ambient glows */}
      <div
        className="absolute top-0 left-1/4 w-[500px] h-[300px] rounded-full pointer-events-none opacity-15"
        style={{
          background: "radial-gradient(ellipse, #7C3AED, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute top-8 right-1/4 w-[400px] h-[240px] rounded-full pointer-events-none opacity-12"
        style={{
          background: "radial-gradient(ellipse, #00D4FF, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="container mx-auto max-w-7xl">
        {/* Back nav */}
        <motion.button
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onBack}
          className="group inline-flex items-center gap-2 mb-10 text-sm text-[#0D0E15]/50 hover:text-[#0D0E15] transition-colors duration-200"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-0.5 transition-transform duration-200"
          />
          Back to Home
        </motion.button>

        <div className="grid lg:grid-cols-2 gap-10 items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="flex items-center gap-3 mb-6"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, rgba(0,212,255,0.12), rgba(124,58,237,0.12))",
                  border: "1px solid rgba(124,58,237,0.2)",
                }}
              >
                <Layers size={18} style={{ color: "#7C3AED" }} />
              </div>
              <span
                className="text-sm font-medium uppercase tracking-widest"
                style={{
                  background: "linear-gradient(90deg, #7C3AED, #EC4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Our Portfolio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl lg:text-6xl text-[#0D0E15] leading-[1.05] mb-6"
              style={{ fontWeight: 800 }}
            >
              Work That{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Speaks
              </span>
              <br />
              for Itself
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="text-lg text-[#0D0E15]/55 leading-relaxed max-w-xl"
            >
              From complex enterprise platforms to iconic brand identities —
              here's what happens when great strategy meets exceptional execution.
            </motion.p>
          </div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="grid grid-cols-3 gap-4"
          >
            {[
              { value: "120+", label: "Projects\nDelivered", color: "#00D4FF" },
              { value: "50+", label: "Happy\nClients", color: "#7C3AED" },
              { value: "98%", label: "Client\nSatisfaction", color: "#F97316" },
            ].map(({ value, label, color }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center p-5 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(0,0,0,0.06)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <span
                  className="text-3xl font-bold leading-none mb-2"
                  style={{ color }}
                >
                  {value}
                </span>
                <span className="text-xs text-[#0D0E15]/45 leading-tight whitespace-pre-line">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ category }: { category: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-4">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{
          background: "rgba(124,58,237,0.08)",
          border: "1px solid rgba(124,58,237,0.15)",
        }}
      >
        <Layers size={24} style={{ color: "#7C3AED" }} />
      </div>
      <h3 className="font-semibold text-[#0D0E15]">No projects in this category yet</h3>
      <p className="text-sm text-[#0D0E15]/45">
        Check back soon — we're always adding new case studies.
      </p>
    </div>
  );
}

function ProjectGrid({ projects }: { projects: typeof PROJECTS }) {
  if (projects.length === 0) return <EmptyState category="this" />;

  const items = projects.map((p) => p);

  const rendered: React.ReactElement[] = [];
  let cardIdx = 0;

  for (let i = 0; i < items.length; ) {
    const project = items[i];

    if (project.cardSize === "featured") {
      rendered.push(
        <FeaturedCard key={project.id} project={project} index={cardIdx} />
      );
      i++;
      cardIdx++;
      continue;
    }

    if (project.cardSize === "wide") {
      rendered.push(
        <WideCard key={project.id} project={project} index={cardIdx} />
      );
      i++;
      cardIdx++;
      continue;
    }

    if (project.cardSize === "video") {
      // Try to pair with next video or standard
      const nextItem = items[i + 1];
      if (nextItem && nextItem.cardSize !== "featured" && nextItem.cardSize !== "wide") {
        const NextCard = nextItem.cardSize === "video" ? VideoCard : StandardCard;
        rendered.push(
          <div key={`pair-${project.id}`} className="grid md:grid-cols-2 gap-6">
            <VideoCard project={project} index={cardIdx} />
            <NextCard project={nextItem} index={cardIdx + 1} />
          </div>
        );
        i += 2;
        cardIdx += 2;
      } else {
        rendered.push(<VideoCard key={project.id} project={project} index={cardIdx} />);
        i++;
        cardIdx++;
      }
      continue;
    }

    // Standard: try to pair two in a grid
    const nextItem = items[i + 1];
    if (nextItem && nextItem.cardSize === "standard") {
      rendered.push(
        <div key={`pair-${project.id}`} className="grid md:grid-cols-2 gap-6">
          <StandardCard project={project} index={cardIdx} />
          <StandardCard project={nextItem} index={cardIdx + 1} />
        </div>
      );
      i += 2;
      cardIdx += 2;
    } else {
      rendered.push(<StandardCard key={project.id} project={project} index={cardIdx} />);
      i++;
      cardIdx++;
    }
  }

  return <div className="flex flex-col gap-6">{rendered}</div>;
}

function PortfolioCTA({ onBack }: { onBack: () => void }) {
  return (
    <div className="py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative rounded-2xl overflow-hidden text-center"
          style={{
            background: "linear-gradient(145deg, #f8f9ff 0%, #f5f0ff 50%, #fff5fb 100%)",
            border: "1px solid rgba(0,0,0,0.06)",
            padding: "60px 40px",
          }}
        >
          {/* Grid */}
          <div
            className="absolute inset-0 opacity-25 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(124,58,237,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.12) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          {/* Glows */}
          <div
            className="absolute top-0 left-1/3 w-64 h-32 pointer-events-none opacity-20"
            style={{ background: "radial-gradient(ellipse, #00D4FF, transparent 70%)", filter: "blur(30px)" }}
          />
          <div
            className="absolute bottom-0 right-1/3 w-64 h-32 pointer-events-none opacity-15"
            style={{ background: "radial-gradient(ellipse, #F97316, transparent 70%)", filter: "blur(30px)" }}
          />

          <div className="relative z-10">
            <p
              className="text-sm font-medium uppercase tracking-widest mb-4"
              style={{
                background: "linear-gradient(90deg, #7C3AED, #EC4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Start Your Project
            </p>
            <h2 className="text-4xl font-bold text-[#0D0E15] mb-4">
              Let's Build Your Next
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #00D4FF, #2563EB, #7C3AED, #EC4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Success Story
              </span>
            </h2>
            <p className="text-[#0D0E15]/55 mb-8 max-w-lg mx-auto leading-relaxed">
              Ready to join our portfolio of high-impact digital products?
              Book a free discovery call and let's talk.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-medium text-white"
                style={{
                  background: "linear-gradient(135deg, #00D4FF, #2563EB, #7C3AED, #EC4899)",
                  boxShadow: "0 8px 28px rgba(124,58,237,0.35)",
                }}
              >
                Start a Project
                <ArrowUpRight size={15} />
              </button>
              <button
                onClick={onBack}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-medium text-[#0D0E15]/70 hover:text-[#0D0E15] transition-colors"
                style={{ border: "1px solid rgba(13,14,21,0.12)" }}
              >
                <ArrowLeft size={15} />
                Back to Home
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function PortfolioPage({ onBack }: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered = useMemo(() => {
    if (activeCategory === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen" style={{ background: "#ffffff", color: "#0D0E15" }}>
      {/* Hero */}
      <PortfolioHero onBack={onBack} />

      {/* Divider */}
      <div style={{ height: 1, background: "rgba(0,0,0,0.05)" }} />

      {/* Filter bar */}
      <div className="pt-6 pb-2">
        <FilterBar active={activeCategory} onChange={setActiveCategory} />
      </div>

      {/* Projects */}
      <div className="px-6 pb-6 pt-4">
        <div className="container mx-auto max-w-7xl">
          {/* Count row */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-between mb-8"
          >
            <p className="text-sm text-[#0D0E15]/45">
              <span className="font-semibold text-[#0D0E15]">{filtered.length}</span>{" "}
              project{filtered.length !== 1 ? "s" : ""}{" "}
              {activeCategory !== "all" ? "in this category" : "total"}
            </p>
            <div
              className="h-px flex-1 mx-6"
              style={{
                background: "linear-gradient(90deg, rgba(0,0,0,0.06), transparent)",
              }}
            />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectGrid projects={filtered} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom divider */}
      <div style={{ height: 1, background: "rgba(0,0,0,0.05)", margin: "0 24px" }} />

      {/* CTA */}
      <PortfolioCTA onBack={onBack} />
    </div>
  );
}
