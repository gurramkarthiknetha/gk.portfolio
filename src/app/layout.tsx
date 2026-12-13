import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Karthik Gurram — Founder of StaySync | Full-Stack & AI Engineer",
    template: "%s | Karthik Gurram — StaySync Founder",
  },
  description:
    "Karthik Gurram is the Founder of StaySync (4,000+ hostel residents across VNRVJIET & VJIM), Project Lead at BandiWala (3,000+ users), AI/RAG Engineer, GSoC contributor, and 4x Hackathon winner.",
  keywords: [
    "Karthik Gurram",
    "Karthik Gurram Founder of StaySync",
    "Founder of StaySync",
    "StaySync Founder",
    "StaySync",
    "karthik.staysync.io",
    "Karthik Gurram staysync.io",
    "staysync.io",
    "staysync.io/about",
    "StaySync Hostels",
    "Karthik Gurram Portfolio",
    "Karthik Gurram VNRVJIET",
    "Full-Stack Developer Hyderabad",
    "AI Engineer RAG Pinecone FastAPI",
    "BandiWala Project Lead",
    "GSoC Contributor",
    "Next.js Creative Developer",
  ],
  authors: [
    { name: "Karthik Gurram", url: SITE_URL },
    { name: "StaySync", url: "https://staysync.io/about" },
  ],
  creator: "Karthik Gurram",
  publisher: "Karthik Gurram",
  referrer: "origin-when-cross-origin",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Karthik Gurram — Founder of StaySync",
    title: "Karthik Gurram — Founder of StaySync | Full-Stack & AI Engineer",
    description:
      "Founder of StaySync serving 4,000+ students across Web, iOS & Android. Building RAG AI pipelines, consumer platforms, and high-craft digital products.",
    firstName: "Karthik",
    lastName: "Gurram",
    username: "gurramkarthiknetha",
    images: [
      {
        url: "/images/karthik-about-portrait.jpg",
        width: 1024,
        height: 1024,
        alt: "Karthik Gurram — Founder of StaySync",
      },
      {
        url: "/images/karthik-view-front.jpg",
        width: 1152,
        height: 864,
        alt: "Karthik Gurram — Studio Front Portrait",
      },
      {
        url: "/images/karthik-hero-profile.jpg",
        width: 1024,
        height: 768,
        alt: "Karthik Gurram Studio Profile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karthik Gurram — Founder of StaySync | Full-Stack & AI Engineer",
    description:
      "Founder of StaySync (4,000+ users across VNRVJIET & VJIM hostels), AI Engineer, GSoC contributor & 4x Hackathon winner.",
    images: ["/images/karthik-about-portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "h8ULLHECQfYQefDmhH8YhFmHqg6HkyPVJ2Cxt517GMY",
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#121212",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-[#121212] text-[#f5f5f7] antialiased selection:bg-white/20">
        {children}
      </body>
    </html>
  );
}
