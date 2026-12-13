import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Karthik Gurram — Founder of StaySync",
    short_name: "Karthik Gurram",
    description:
      "Portfolio of Karthik Gurram, Founder of StaySync (4,000+ users), Full-Stack Engineer, and AI/RAG Systems Builder.",
    start_url: "/",
    display: "standalone",
    background_color: "#121212",
    theme_color: "#121212",
    icons: [
      {
        src: "/images/karthik-about-portrait.jpg",
        sizes: "1024x1024",
        type: "image/jpeg",
      },
    ],
  };
}
