import React from "react";
import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import FounderSpotlight from "@/components/FounderSpotlight";
import FounderJsonLd from "@/components/FounderJsonLd";
import ExperienceAndAbout from "@/components/ExperienceAndAbout";
import Footer from "@/components/Footer";
import { getSequenceFrames } from "@/lib/sequence";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const frames = getSequenceFrames();

  return (
    <main className="relative min-h-screen bg-[#121212] text-[#f5f5f7]">
      <FounderJsonLd />

      {/* Subtle film grain */}
      <div className="noise-overlay pointer-events-none fixed inset-0 z-30 opacity-[0.025]" />

      <Navbar />

      {/* 500vh Scrollytelling Hero: Sticky HTML5 Canvas + Z-10 Parallax Overlay */}
      <ScrollyCanvas frames={frames}>
        <Overlay />
      </ScrollyCanvas>

      {/* Post-scroll Case Studies, StaySync Founder Story & Portfolio Sections */}
      <Projects />
      <FounderSpotlight />
      <ExperienceAndAbout />
      <Footer />
    </main>
  );
}
