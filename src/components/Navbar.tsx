"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "Home", href: "#hero-sequence" },
  { label: "Projects", href: "#work" },
  { label: "StaySync", href: "#founder" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Keep navbar transparent across the 500vh studio hero, then add frosted backing
      setScrolled(window.scrollY > window.innerHeight * 4.4);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#121212]/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-6 py-4 md:px-12 lg:px-16"
      >
        {/* Brand Wordmark */}
        <a
          href="#hero-sequence"
          className="text-lg font-bold tracking-tight text-white sm:text-xl"
        >
          Karthik<span className="text-[#ff6b2c]">.</span>
        </a>

        {/* Centered Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Signature White Pill + Orange Arrow Circle CTA */}
        <a
          href={`mailto:${PROFILE.email}`}
          className="group inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-xs font-semibold text-[#121212] shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition hover:bg-zinc-100 sm:text-[13px]"
        >
          <span>Get in touch</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ff6b2c] text-white transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </a>
      </nav>
    </motion.header>
  );
}
