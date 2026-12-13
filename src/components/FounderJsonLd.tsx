import React from "react";
import {
  CASE_STUDIES,
  FOUNDER_FAQS,
  PORTRAIT_GALLERY,
  PROFILE,
} from "@/data/portfolio";
import { SITE_URL } from "@/lib/seo";

export default function FounderJsonLd() {
  const imageObjects = PORTRAIT_GALLERY.map((img, idx) => ({
    "@type": "ImageObject",
    "@id":
      idx === 0
        ? `${SITE_URL}/#primaryimage`
        : `${SITE_URL}/#portrait-${idx + 1}`,
    url: `${SITE_URL}${img.src}`,
    contentUrl: `${SITE_URL}${img.src}`,
    width: img.width,
    height: img.height,
    caption: img.caption,
    representativeOfPage: idx === 0,
  }));

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      ...imageObjects,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Karthik Gurram — Founder of StaySync",
        alternateName: [
          "Karthik Gurram Portfolio",
          "Karthik Gurram StaySync",
        ],
        description:
          "Official portfolio and Knowledge Graph profile of Karthik Gurram, Founder of StaySync and Full-Stack & AI Systems Engineer.",
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
        about: {
          "@id": `${SITE_URL}/#person`,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.name,
        givenName: "Karthik",
        familyName: "Gurram",
        alternateName: [
          "Karthik Gurram StaySync",
          "Founder of StaySync",
          PROFILE.handle,
        ],
        jobTitle: "Founder of StaySync",
        description:
          "Karthik Gurram is an Indian software engineer and entrepreneur who is the Founder of StaySync, a hostel management platform serving 4,000+ students across VNRVJIET and VJIM hostels on Web, Android, and iOS. He also led engineering at BandiWala (3,000+ users), built RAG AI systems, contributed to Google Summer of Code (GSoC), and won 4 hackathons.",
        url: SITE_URL,
        mainEntityOfPage: [PROFILE.staysyncAboutUrl, SITE_URL],
        subjectOf: {
          "@type": "AboutPage",
          name: "About StaySync & Founder Karthik Gurram",
          url: PROFILE.staysyncAboutUrl,
          isPartOf: {
            "@id": `${SITE_URL}/#staysync`,
          },
        },
        image: imageObjects.map((img) => ({
          "@id": img["@id"],
        })),
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        nationality: {
          "@type": "Country",
          name: "India",
        },
        homeLocation: {
          "@type": "Place",
          name: "Hyderabad, India",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Hyderabad",
            addressRegion: "Telangana",
            addressCountry: "IN",
          },
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "VNR Vignana Jyothi Institute of Engineering & Technology",
          },
          {
            "@type": "EducationalOrganization",
            name: "Narayana Junior College",
          },
        ],
        hasOccupation: [
          {
            "@type": "Role",
            roleName: "Founder",
            startDate: "2025-07",
            memberOf: {
              "@id": `${SITE_URL}/#staysync`,
            },
          },
          {
            "@type": "Occupation",
            name: "Full-Stack & AI Systems Engineer",
            occupationLocation: {
              "@type": "City",
              name: "Hyderabad",
            },
          },
        ],
        founder: {
          "@id": `${SITE_URL}/#staysync`,
        },
        owns: {
          "@id": `${SITE_URL}/#staysync`,
        },
        worksFor: {
          "@id": `${SITE_URL}/#staysync`,
        },
        award: [
          "4x Hackathon Winner",
          "Google Summer of Code (GSoC) Contributor",
          "LeetCode Knight Badge",
          "CodeChef 3-Star",
        ],
        sameAs: [
          PROFILE.staysyncAboutUrl,
          PROFILE.staysyncUrl,
          PROFILE.github,
          PROFILE.linkedin,
          "https://admissions-chatbot.staysync.io",
          "https://play.google.com/store/apps/details?id=io.staysync.hostels",
          "https://apps.apple.com/app/staysync-hostels",
        ],
        knowsAbout: [
          "StaySync",
          "Hostel Management Software",
          "Full-Stack Web Development",
          "Next.js",
          "TypeScript",
          "React",
          "Node.js",
          "Retrieval-Augmented Generation (RAG)",
          "FastAPI",
          "OpenAI",
          "Pinecone",
          "PostgreSQL",
          "MongoDB",
          "Docker",
          "AWS",
        ],
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#staysync`,
        name: "StaySync",
        url: PROFILE.staysyncUrl,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/logo-staysync.jpg`,
          width: 1024,
          height: 1024,
        },
        image: `${SITE_URL}/images/logo-staysync.jpg`,
        mainEntityOfPage: PROFILE.staysyncAboutUrl,
        foundingDate: "2025",
        foundingLocation: {
          "@type": "Place",
          name: "Hyderabad, India",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Hyderabad",
            addressRegion: "Telangana",
            addressCountry: "IN",
          },
        },
        founder: {
          "@id": `${SITE_URL}/#person`,
        },
        description:
          "StaySync is a hostel management platform founded by Karthik Gurram, serving 4,000+ students across VNRVJIET and VJIM hostels on Web, Google Play, and Apple App Store.",
        sameAs: [
          PROFILE.staysyncUrl,
          PROFILE.staysyncAboutUrl,
          "https://admissions-chatbot.staysync.io",
          "https://play.google.com/store/apps/details?id=io.staysync.hostels",
          "https://apps.apple.com/app/staysync-hostels",
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#staysync-app`,
        name: "StaySync Hostels",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, Android, iOS",
        url: PROFILE.staysyncUrl,
        sameAs: [
          PROFILE.staysyncAboutUrl,
          "https://play.google.com/store/apps/details?id=io.staysync.hostels",
          "https://apps.apple.com/app/staysync-hostels",
        ],
        author: {
          "@id": `${SITE_URL}/#person`,
        },
        publisher: {
          "@id": `${SITE_URL}/#staysync`,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Karthik Gurram — Founder of StaySync | Full-Stack & AI Engineer",
        description:
          "Karthik Gurram is the Founder of StaySync (4,000+ hostel residents across VNRVJIET & VJIM), Project Lead at BandiWala (3,000+ users), AI/RAG Engineer, GSoC contributor, and 4x Hackathon winner.",
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#person`,
        },
        mainEntity: {
          "@id": `${SITE_URL}/#person`,
        },
        primaryImageOfPage: {
          "@id": `${SITE_URL}/#primaryimage`,
        },
        significantLink: [
          PROFILE.staysyncUrl,
          PROFILE.staysyncAboutUrl,
          PROFILE.github,
          PROFILE.linkedin,
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Selected Case Studies by Karthik Gurram",
        itemListElement: CASE_STUDIES.map((study, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "SoftwareApplication",
            name: study.title,
            description: study.summary,
            applicationCategory: "WebApplication",
            operatingSystem: "Web",
            url: study.links[0]?.href ?? SITE_URL,
            creator: {
              "@id": `${SITE_URL}/#person`,
            },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FOUNDER_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
