"use client";

import React, { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionStyle,
} from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  QrCode,
  Repeat,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import {
  CASE_STUDIES,
  FEATURED_SIDE_PROJECT,
  ProjectCaseStudy,
} from "@/data/portfolio";

type VisualMode = "system" | "brand";

/**
 * Renders a project's brand emblem with tailored framing and fit so
 * transparent PNGs and full-bleed marks look crisp on dark surfaces.
 */
function BrandEmblem({
  project,
  sizeClass = "h-12 w-12",
  roundedClass = "rounded-xl",
  paddingClass = "p-1.5",
}: {
  project: ProjectCaseStudy;
  sizeClass?: string;
  roundedClass?: string;
  paddingClass?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden border border-white/15 shadow-lg ${sizeClass} ${roundedClass} ${project.brandBg} ${
        project.brandFit === "contain" ? paddingClass : ""
      }`}
    >
      <img
        src={project.brandLogo}
        alt={`${project.title} brand logo`}
        className={`h-full w-full ${
          project.brandFit === "contain" ? "object-contain" : "object-cover"
        }`}
        loading="lazy"
      />
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10" />
    </div>
  );
}

function CaseStudyCard({
  project,
  index,
  mode,
  isHighlighted,
  onToggleMode,
  onSelect,
}: {
  project: ProjectCaseStudy;
  index: number;
  mode: VisualMode;
  isHighlighted: boolean;
  onToggleMode: (id: string) => void;
  onSelect: (project: ProjectCaseStudy) => void;
}) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  // 60fps spring-damped 3D tilt & parallax values
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const tiltX = useSpring(useTransform(rawY, [-0.5, 0.5], [7, -7]), springConfig);
  const tiltY = useSpring(useTransform(rawX, [-0.5, 0.5], [-8, 8]), springConfig);
  const badgeX = useSpring(useTransform(rawX, [-0.5, 0.5], [-10, 10]), springConfig);
  const badgeY = useSpring(useTransform(rawY, [-0.5, 0.5], [-8, 8]), springConfig);
  const spotlightScale = useSpring(useMotionValue(1), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setMousePos({ x: nx * 100, y: ny * 100 });
    rawX.set(nx - 0.5);
    rawY.set(ny - 0.5);
    spotlightScale.set(1.04);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    spotlightScale.set(1);
  };

  return (
    <motion.article
      id={`project-card-${project.id}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      style={
        {
          "--mouse-x": `${mousePos.x}%`,
          "--mouse-y": `${mousePos.y}%`,
        } as MotionStyle
      }
      className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border bg-white/[0.025] p-5 backdrop-blur-xl transition-all duration-500 hover:border-white/25 hover:bg-white/[0.045] focus:outline-none focus:ring-2 focus:ring-white/25 sm:p-7 ${
        isHighlighted
          ? "border-[#ff6b2c]/60 shadow-[0_0_45px_-12px_rgba(255,107,44,0.35)]"
          : "border-white/[0.08]"
      }`}
    >
      {/* Pointer-following subtle glow */}
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Accent top gradient */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${project.accent} opacity-40 transition-opacity duration-500 group-hover:opacity-80`}
      />

      {/* Interactive 3D Perspective Stage */}
      <div className="relative mb-6 aspect-[16/9] w-full [perspective:1000px]">
        <motion.div
          style={{
            rotateX: tiltX,
            rotateY: tiltY,
            transformStyle: "preserve-3d",
          }}
          className="relative h-full w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0e0e10]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {mode === "system" ? (
              <motion.div
                key="system-view"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <img
                  src={project.image}
                  alt={`${project.title} visual preview`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e10]/95 via-[#0e0e10]/20 to-transparent" />

                {/* Floating 3D Parallax Brand Medallion */}
                <motion.div
                  style={{ x: badgeX, y: badgeY }}
                  className="absolute bottom-3.5 left-4 z-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/70 p-2 pr-3.5 backdrop-blur-xl transition-colors duration-300 group-hover:border-white/30"
                >
                  <BrandEmblem
                    project={project}
                    sizeClass="h-11 w-11 sm:h-12 sm:w-12"
                    roundedClass="rounded-xl"
                    paddingClass="p-1.5"
                  />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#ff6b2c]">
                      Identity
                    </p>
                    <p className="text-xs font-semibold text-white">
                      {project.title}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="brand-view"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#09090b]"
              >
                {/* Studio grid + radial cursor spotlight */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.22) 1px, transparent 0)",
                    backgroundSize: "22px 22px",
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(320px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 107, 44, 0.2), transparent 65%)`,
                  }}
                />
                {/* Orbital Studio Rings */}
                <div className="pointer-events-none absolute h-44 w-44 rounded-full border border-white/[0.08] transition-transform duration-700 group-hover:scale-110" />
                <div className="pointer-events-none absolute h-60 w-60 rounded-full border border-white/[0.04] transition-transform duration-700 group-hover:scale-105" />

                {/* Floating Centered Hero Logo */}
                <motion.div
                  style={{ x: badgeX, y: badgeY, scale: spotlightScale }}
                  className="relative z-10 flex flex-col items-center gap-2.5"
                >
                  <BrandEmblem
                    project={project}
                    sizeClass="h-28 w-28 sm:h-32 sm:w-32"
                    roundedClass="rounded-3xl"
                    paddingClass="p-4"
                  />
                  <span className="rounded-full border border-white/10 bg-black/70 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-300 backdrop-blur-md">
                    {project.title} · {project.impactMetric}
                  </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Top Left Badges */}
          <div className="absolute left-4 top-4 z-20 flex items-center gap-2">
            <span className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] tracking-wider text-zinc-200">
              {project.index}
            </span>
            <span className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] text-[#ff6b2c]">
              {project.impactMetric}
            </span>
          </div>

          {/* Interactive Stage Flip Pill */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMode(project.id);
            }}
            aria-label={`Switch ${project.title} visual between 3D system and brand spotlight`}
            className="glass-pill absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-200 transition hover:border-white/35 hover:bg-white/15 hover:text-white"
          >
            <Repeat className="h-3 w-3 text-[#ff6b2c]" />
            <span>{mode === "system" ? "Brand View" : "3D System"}</span>
          </button>

          {/* Bottom Right Open Indicator */}
          <div className="absolute bottom-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:border-white/30">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs text-zinc-400">
          <span className="font-mono uppercase tracking-wider text-zinc-400">
            {project.role}
          </span>
          <span className="font-mono text-zinc-500">{project.period}</span>
        </div>

        <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-[26px]">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-zinc-300">
          {project.subtitle}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
          {project.summary}
        </p>

        {/* Stack Tags */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300 transition-colors group-hover:border-white/15"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Direct Links Bar */}
        <div
          className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-4"
          onClick={(e) => e.stopPropagation()}
        >
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              {link.kind === "github" && <Github className="h-3.5 w-3.5" />}
              {link.kind === "store" && <Smartphone className="h-3.5 w-3.5" />}
              {link.kind === "live" && <ExternalLink className="h-3.5 w-3.5" />}
              <span>{link.label}</span>
            </a>
          ))}
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="ml-auto font-mono text-[11px] uppercase tracking-wider text-zinc-400 transition hover:text-white"
          >
            Case Study →
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null);
  const [modalMode, setModalMode] = useState<VisualMode>("system");
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [cardModes, setCardModes] = useState<Record<string, VisualMode>>({
    staysync: "system",
    "admissions-ai": "system",
    bandiwala: "system",
    "notes-to-quiz": "system",
  });

  const allBrandMode = CASE_STUDIES.every(
    (study) => cardModes[study.id] === "brand"
  );

  const toggleCardMode = (id: string) => {
    setCardModes((prev) => ({
      ...prev,
      [id]: prev[id] === "brand" ? "system" : "brand",
    }));
  };

  const toggleAllModes = () => {
    const next: VisualMode = allBrandMode ? "system" : "brand";
    setCardModes(
      Object.fromEntries(CASE_STUDIES.map((study) => [study.id, next]))
    );
  };

  const handleDockClick = (project: ProjectCaseStudy) => {
    setHighlightedId(project.id);
    setCardModes((prev) => ({
      ...prev,
      [project.id]: prev[project.id] === "brand" ? "system" : "brand",
    }));
    const el = document.getElementById(`project-card-${project.id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const openModal = (project: ProjectCaseStudy) => {
    setModalMode(cardModes[project.id] ?? "system");
    setSelected(project);
  };

  return (
    <section
      id="work"
      className="relative z-20 border-t border-white/[0.06] bg-[#121212] px-6 py-24 sm:py-32 md:px-14 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.26em] text-[#ff6b2c]">
              <Layers className="h-3.5 w-3.5" />
              <span>Selected Case Studies</span>
            </div>
            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
              Production Work.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Shipped web, mobile, and RAG-powered AI platforms running in live
            campus and consumer environments. Select any brand emblem or card to
            flip perspectives.
          </p>
        </motion.div>

        {/* Interactive Brand Identity Dock */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="glass-panel mb-10 rounded-3xl p-4 sm:p-5"
        >
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
              <Sparkles className="h-3.5 w-3.5 text-[#ff6b2c]" />
              <span>Interactive Brand Dock · Click to Flip Card Preview</span>
            </div>
            <button
              type="button"
              onClick={toggleAllModes}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[11px] text-zinc-200 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <Repeat className="h-3 w-3 text-[#ff6b2c]" />
              <span>
                {allBrandMode ? "Show All 3D Systems" : "Spotlight All Logos"}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {CASE_STUDIES.map((project) => {
              const isBrandActive = cardModes[project.id] === "brand";
              const isFocused = highlightedId === project.id;
              return (
                <motion.button
                  key={project.id}
                  type="button"
                  whileHover={{ y: -3, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onMouseEnter={() => setHighlightedId(project.id)}
                  onMouseLeave={() => setHighlightedId(null)}
                  onClick={() => handleDockClick(project)}
                  className={`group relative flex items-center gap-3.5 rounded-2xl border p-3 text-left transition-colors ${
                    isBrandActive || isFocused
                      ? "border-[#ff6b2c]/50 bg-white/[0.06]"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.045]"
                  }`}
                >
                  <BrandEmblem
                    project={project}
                    sizeClass="h-12 w-12 shrink-0 sm:h-14 sm:w-14"
                    roundedClass="rounded-xl"
                    paddingClass="p-1.5"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[10px] text-zinc-500">
                        {project.index}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          isBrandActive ? "bg-[#ff6b2c]" : "bg-zinc-600"
                        }`}
                      />
                    </div>
                    <p className="truncate text-sm font-semibold text-white">
                      {project.title}
                    </p>
                    <p className="truncate font-mono text-[10px] text-zinc-400">
                      {project.impactMetric}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* 2x2 Glassmorphism Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {CASE_STUDIES.map((project, idx) => (
            <CaseStudyCard
              key={project.id}
              project={project}
              index={idx}
              mode={cardModes[project.id] ?? "system"}
              isHighlighted={highlightedId === project.id}
              onToggleMode={toggleCardMode}
              onSelect={openModal}
            />
          ))}
        </div>

        {/* Highlight Strip for VNR Keys */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="glass-panel mt-8 flex flex-col justify-between gap-6 rounded-3xl p-6 transition-colors duration-300 hover:border-white/20 sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[#ff6b2c]">
              <QrCode className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-zinc-500">05</span>
                <h3 className="text-xl font-semibold text-white">
                  {FEATURED_SIDE_PROJECT.title}
                </h3>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                  RBAC + QR Auth
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-zinc-300">
                {FEATURED_SIDE_PROJECT.subtitle}
              </p>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                {FEATURED_SIDE_PROJECT.summary}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex flex-wrap gap-1.5 lg:justify-end">
              {FEATURED_SIDE_PROJECT.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
            <a
              href={FEATURED_SIDE_PROJECT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/15"
            >
              <Github className="h-3.5 w-3.5" />
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#161618]/95 p-6 shadow-2xl backdrop-blur-2xl sm:p-8"
            >
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => setSelected(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-zinc-300 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-5 flex flex-wrap items-center gap-2.5 pr-10">
                <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs text-zinc-300">
                  {selected.index} · {selected.period}
                </span>
                <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-1 font-mono text-xs text-[#ff6b2c]">
                  {selected.impactMetric}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <BrandEmblem
                  project={selected}
                  sizeClass="h-14 w-14 shrink-0"
                  roundedClass="rounded-2xl"
                  paddingClass="p-2"
                />
                <div>
                  <h3 className="text-3xl font-semibold tracking-tight text-white">
                    {selected.title}
                  </h3>
                  <p className="mt-0.5 text-base text-zinc-300">
                    {selected.subtitle}
                  </p>
                </div>
              </div>

              <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#09090b]">
                {modalMode === "system" ? (
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="aspect-[16/9] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/9] w-full items-center justify-center bg-[#09090b]">
                    <BrandEmblem
                      project={selected}
                      sizeClass="h-36 w-36"
                      roundedClass="rounded-3xl"
                      paddingClass="p-4"
                    />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setModalMode((m) => (m === "system" ? "brand" : "system"))
                  }
                  className="glass-pill absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-200 transition hover:border-white/35 hover:bg-white/15"
                >
                  <Repeat className="h-3 w-3 text-[#ff6b2c]" />
                  <span>
                    {modalMode === "system" ? "Brand View" : "3D System"}
                  </span>
                </button>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                {selected.summary}
              </p>

              <div className="mt-6">
                <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {selected.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff6b2c]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                {selected.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white px-4 py-2 text-xs font-semibold text-[#121212] transition hover:bg-zinc-200"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
