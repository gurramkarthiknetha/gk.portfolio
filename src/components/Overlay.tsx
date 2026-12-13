"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useScrollyScroll } from "./ScrollyCanvas";

const HERO_PILLARS = [
  { num: "#01", label: "Full-Stack Engineering" },
  { num: "#02", label: "AI & RAG Systems" },
  { num: "#03", label: "Web & Mobile Scale" },
  { num: "#04", label: "Interactive Motion" },
];

export default function Overlay() {
  const scrolly = useScrollyScroll();
  const { scrollYProgress: fallbackProgress } = useScroll();
  const progress = scrolly?.smoothProgress ?? fallbackProgress;

  // Overlapping opacity curves so there is NEVER a plain/empty gap anywhere from 0% -> 100%
  // Section 1 (0% – 28%): Folioblox-style split hero
  const sec1Opacity = useTransform(progress, [0, 0.18, 0.28], [1, 1, 0]);
  const sec1Y = useTransform(progress, [0, 0.28], [0, -55]);

  // Section 2 (22% – 60%): Left aligned — "I build digital experiences."
  const sec2Opacity = useTransform(progress, [0.20, 0.30, 0.50, 0.60], [0, 1, 1, 0]);
  const sec2Y = useTransform(progress, [0.20, 0.32, 0.60], [50, 0, -55]);

  // Section 3 (52% – 86%): Right aligned — "Bridging design and engineering."
  const sec3Opacity = useTransform(progress, [0.50, 0.60, 0.78, 0.88], [0, 1, 1, 0]);
  const sec3Y = useTransform(progress, [0.50, 0.62, 0.88], [50, 0, -55]);

  // Section 4 (80% – 100%): Center/Left Finale bridge into Projects — never plain at bottom of 500vh!
  const sec4Opacity = useTransform(progress, [0.78, 0.88, 1], [0, 1, 1]);
  const sec4Y = useTransform(progress, [0.78, 0.90, 1], [45, 0, 0]);

  const railHeight = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 mx-auto flex max-w-[1400px] items-center justify-center px-6 md:px-12 lg:px-16">
      {/* Right-edge scroll progress rail */}
      <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex">
        <span className="font-mono text-[10px] tracking-[0.22em] text-zinc-500">
          00
        </span>
        <div className="relative h-28 w-[2px] overflow-hidden rounded-full bg-white/15">
          <motion.div
            style={{ height: railHeight }}
            className="w-full rounded-full bg-gradient-to-b from-[#ff6b2c] via-rose-500 to-fuchsia-500"
          />
        </div>
        <span className="font-mono text-[10px] tracking-[0.22em] text-zinc-500">
          01
        </span>
      </div>

      {/* SECTION 1 (0% scroll) — Split Hero Layout */}
      <motion.div
        style={{ opacity: sec1Opacity, y: sec1Y }}
        className="absolute inset-0 flex flex-col justify-center px-6 pb-20 pt-20 md:px-12 lg:px-16"
      >
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Left Headline */}
          <div className="md:col-span-5">
            <p className="mb-3 text-sm font-medium tracking-wide text-[#ff6b2c] sm:text-base">
              Hey, I&apos;m Karthik Gurram · Founder of StaySync
            </p>
            <h1 className="text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
              Creative
              <span className="block">Developer</span>
            </h1>
          </div>

          {/* Center breathing room for Portrait */}
          <div className="hidden md:col-span-3 md:block" />

          {/* Right Editorial Statement */}
          <div className="md:col-span-4 md:text-right">
            <h2 className="text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl lg:text-[2rem]">
              Great engineering
              <span className="block">should feel invisible.</span>
            </h2>
            <p className="mt-3 ml-auto max-w-xs text-xs leading-relaxed text-zinc-300 sm:text-sm">
              Founder of StaySync (4,000+ students) &amp; AI systems builder
              shipping scalable products from campus to cloud.
            </p>
          </div>
        </div>
      </motion.div>

      {/* SECTION 2 (30% scroll) — Left Aligned */}
      <motion.div
        style={{ opacity: sec2Opacity, y: sec2Y }}
        className="absolute left-6 right-6 max-w-xl pb-16 md:left-12 lg:left-16"
      >
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.26em] text-[#ff6b2c]">
          #02 / Craft &amp; Velocity
        </p>
        <h2 className="text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-6xl md:text-7xl">
          I build digital{" "}
          <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            experiences.
          </span>
        </h2>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-200 sm:text-lg">
          StaySync serving 4,000+ hostel residents across web &amp; mobile and
          BandiWala powering 3,000+ users—crafted for speed and clarity.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {["Next.js 14", "TypeScript", "Framer Motion", "4,000+ StaySync Users"].map(
            (chip) => (
              <span
                key={chip}
                className="glass-pill rounded-full px-3.5 py-1 font-mono text-[11px] text-zinc-200"
              >
                {chip}
              </span>
            )
          )}
        </div>
      </motion.div>

      {/* SECTION 3 (60% scroll) — Right Aligned */}
      <motion.div
        style={{ opacity: sec3Opacity, y: sec3Y }}
        className="absolute left-6 right-6 ml-auto max-w-xl pb-16 text-left md:left-auto md:right-12 md:text-right lg:right-16"
      >
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.26em] text-rose-400">
          #03 / Systems &amp; AI
        </p>
        <h2 className="text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-6xl md:text-7xl">
          Bridging design{" "}
          <span className="bg-gradient-to-r from-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            and engineering.
          </span>
        </h2>
        <p className="mt-5 ml-auto max-w-md text-sm leading-relaxed text-zinc-200 sm:text-lg">
          Architecting FastAPI + Pinecone RAG pipelines indexing 1,200+ records,
          modular REST APIs, and 4× Hackathon-winning prototypes.
        </p>
        <div className="mt-6 flex flex-wrap justify-start gap-2 md:justify-end">
          {["RAG & OpenAI", "FastAPI + Pinecone", "GSoC Contributor", "4× Hackathon Winner"].map(
            (chip) => (
              <span
                key={chip}
                className="glass-pill rounded-full px-3.5 py-1 font-mono text-[11px] text-zinc-200"
              >
                {chip}
              </span>
            )
          )}
        </div>
      </motion.div>

      {/* SECTION 4 (85%–100% scroll) — Smooth Finale Bridge into Case Studies */}
      <motion.div
        style={{ opacity: sec4Opacity, y: sec4Y }}
        className="absolute left-6 right-6 max-w-2xl pb-16 md:left-12 lg:left-16"
      >
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.26em] text-[#ff6b2c]">
          #04 / Selected Case Studies
        </p>
        <h2 className="text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-6xl md:text-7xl">
          Shipped to{" "}
          <span className="bg-gradient-to-r from-[#ff6b2c] via-rose-400 to-fuchsia-400 bg-clip-text text-transparent">
            7,000+ users.
          </span>
        </h2>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-200 sm:text-lg">
          Scroll into production case studies across StaySync, VNRVJIET
          Admissions AI, BandiWala, and Notes-to-Quiz AI.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/90">
          <span>Explore Selected Work</span>
          <ArrowDownRight className="h-4 w-4 text-[#ff6b2c]" />
        </div>
      </motion.div>

      {/* Persistent Bottom 4-Column Numbered Strip (anchors the entire hero cleanly) */}
      <div className="absolute inset-x-0 bottom-0 px-6 pb-6 md:px-12 md:pb-8 lg:px-16">
        <div className="border-t border-white/15 pt-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-6">
            {HERO_PILLARS.map((item) => (
              <div key={item.num} className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#ff6b2c]">
                  {item.num}
                </span>
                <span className="text-xs font-medium text-zinc-100 sm:text-sm">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
