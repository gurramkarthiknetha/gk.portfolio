"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  GraduationCap,
  MapPin,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function ExperienceAndAbout() {
  return (
    <div className="relative z-20 bg-[#121212]">
      {/* Experience Section */}
      <section
        id="experience"
        className="border-t border-white/[0.06] px-6 py-24 sm:py-28 md:px-14 lg:px-24"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.26em] text-[#ff6b2c]">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Experience Timeline</span>
              </div>
              <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Built in Production.
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Engineering internships and technical leadership shipping real
              web, mobile, and LLM systems to thousands of active users.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="glass-panel flex flex-col justify-between rounded-3xl p-6 transition-colors duration-300 hover:border-white/20 sm:p-7"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
                      {exp.period}
                    </span>
                    <span className="font-mono text-[11px] text-[#ff6b2c]">
                      {exp.metric}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-300">
                    {exp.company} ·{" "}
                    <span className="text-zinc-500">{exp.location}</span>
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/[0.07] pt-4">
                  {exp.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-300 transition hover:border-white/25 hover:text-white"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About, Portrait, Skills & Achievements */}
      <section
        id="about"
        className="border-t border-white/[0.06] px-6 py-24 sm:py-28 md:px-14 lg:px-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Portrait Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-5"
            >
              <div className="glass-panel relative overflow-hidden rounded-3xl p-4">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#121212]">
                  <img
                    src="/images/karthik-about-portrait.jpg"
                    alt={`${PROFILE.name} portrait`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-85" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-base font-semibold text-white">
                        {PROFILE.name}
                      </p>
                      <p className="flex items-center gap-1 text-xs text-zinc-400">
                        <MapPin className="h-3 w-3 text-[#ff6b2c]" />
                        <span>{PROFILE.location}</span>
                      </p>
                    </div>
                    <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      AVAILABLE 2026
                    </span>
                  </div>
                </div>
              </div>

              {/* Education Cards */}
              <div className="mt-6 space-y-3">
                {PROFILE.education.map((edu) => (
                  <div
                    key={edu.school}
                    className="glass-panel flex items-start justify-between gap-4 rounded-2xl p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300">
                        <GraduationCap className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">
                          {edu.school}
                        </p>
                        <p className="text-xs text-zinc-400">{edu.degree}</p>
                        <p className="mt-1 font-mono text-[11px] text-zinc-500">
                          {edu.period}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#ff6b2c]">
                      {edu.score}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Bio, Achievements & Skills Column */}
            <div className="space-y-8 lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.26em] text-[#ff6b2c]">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>About &amp; Stack</span>
                </div>
                <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Precision Engineering Meets Craft.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-zinc-300">
                  {PROFILE.summary}
                </p>

                {/* Semantic Founder Entity Summary (mirrors Knowledge Graph facts) */}
                <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Role
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-white">
                      {PROFILE.roleTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Company Profile
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#ff6b2c]">
                      <a
                        href={PROFILE.staysyncAboutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <span>staysync.io/about</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Education
                    </dt>
                    <dd className="mt-0.5 text-sm text-zinc-300">
                      VNRVJIET · B.Tech CSE (AI &amp; DS)
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Based In
                    </dt>
                    <dd className="mt-0.5 text-sm text-zinc-300">
                      {PROFILE.location}
                    </dd>
                  </div>
                </dl>
              </motion.div>

              {/* Achievements Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ACHIEVEMENTS.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="glass-panel rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                        {item.label}
                      </span>
                      <Award className="h-4 w-4 text-[#ff6b2c]" />
                    </div>
                    <p className="mt-2 text-2xl font-semibold tracking-tight text-white">
                      {item.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {item.detail}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Technical Skills */}
              <div className="glass-panel rounded-3xl p-6 sm:p-7">
                <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
                  Technical Arsenal
                </h3>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.category}>
                      <p className="mb-2.5 text-xs font-medium text-zinc-300">
                        {group.category}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
