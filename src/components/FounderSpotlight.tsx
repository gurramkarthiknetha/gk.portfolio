"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  ChevronDown,
  Globe,
  HelpCircle,
  Rocket,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { FOUNDER_FAQS, FOUNDER_SPOTLIGHT } from "@/data/portfolio";

export default function FounderSpotlight() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="relative z-20 border-t border-white/[0.06] bg-[#121212] px-6 py-24 sm:py-28 md:px-14 lg:px-24"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* StaySync Founder Story Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-panel relative overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:p-14"
        >
          {/* Ambient Crimson & Orange Glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-rose-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#ff6b2c]/12 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Narrative */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#ff6b2c]">
                <Rocket className="h-3.5 w-3.5" />
                <span>{FOUNDER_SPOTLIGHT.badge}</span>
              </div>

              <h2
                id="founder-heading"
                className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
              >
                {FOUNDER_SPOTLIGHT.headline}
              </h2>

              <p className="mt-4 text-base font-medium leading-relaxed text-zinc-200 sm:text-lg">
                {FOUNDER_SPOTLIGHT.subheadline}
              </p>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {FOUNDER_SPOTLIGHT.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Metrics Strip */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-7 sm:grid-cols-4">
                {FOUNDER_SPOTLIGHT.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-zinc-400">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right StaySync Ecosystem Links */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="rounded-3xl border border-white/[0.08] bg-black/35 p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
                    StaySync Ecosystem
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    IN PRODUCTION
                  </span>
                </div>

                <div className="space-y-3">
                  {FOUNDER_SPOTLIGHT.platforms.map((platform) => (
                    <a
                      key={platform.name}
                      href={platform.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 transition hover:border-white/25 hover:bg-white/[0.06]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#ff6b2c]">
                          {platform.detail === "staysync.io" && (
                            <Globe className="h-4 w-4" />
                          )}
                          {platform.detail === "staysync.io/about" && (
                            <BookOpen className="h-4 w-4" />
                          )}
                          {(platform.detail === "io.staysync.hostels" ||
                            platform.detail === "staysync-hostels") && (
                            <Smartphone className="h-4 w-4" />
                          )}
                          {platform.detail ===
                            "admissions-chatbot.staysync.io" && (
                            <Sparkles className="h-4 w-4" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">
                            {platform.name}
                          </p>
                          <p className="font-mono text-[11px] text-zinc-400">
                            {platform.tag} · {platform.detail}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 text-xs text-zinc-300">
                <div className="flex items-center gap-2.5">
                  <Building2 className="h-4 w-4 text-[#ff6b2c]" />
                  <span>Live at VNRVJIET Hostels &amp; VJIM Hostels</span>
                </div>
                <a
                  href="https://staysync.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] font-semibold text-[#ff6b2c] hover:underline"
                >
                  staysync.io →
                </a>
              </div>
            </div>
          </div>

          {/* 3 Founder Engineering Pillars */}
          <div className="relative z-10 mt-10 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 md:grid-cols-3">
            {FOUNDER_SPOTLIGHT.leadershipPillars.map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
              >
                <span className="font-mono text-xs font-semibold text-[#ff6b2c]">
                  #{pillar.num}
                </span>
                <h3 className="mt-2 text-base font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Semantic Founder FAQ Section (great for visitors + rich Google FAQ snippets) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.26em] text-[#ff6b2c]">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Founder FAQ</span>
            </div>
            <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Quick Answers.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Overview of StaySync, technical architecture, and how to connect
              with Karthik Gurram for product collaborations or engineering roles.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FOUNDER_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="glass-panel overflow-hidden rounded-2xl transition-colors hover:border-white/20"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="text-sm font-medium text-white sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#ff6b2c] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <motion.div
                    initial={false}
                    animate={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    aria-hidden={!isOpen}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-white/[0.06] px-5 pb-5 pt-3 text-sm leading-relaxed text-zinc-300 sm:px-6">
                      {faq.answer}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
