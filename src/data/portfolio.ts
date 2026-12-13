export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  role: string;
  period: string;
  impactMetric: string;
  summary: string;
  highlights: string[];
  stack: string[];
  image: string;
  brandLogo: string;
  brandBg: string;
  brandFit: "cover" | "contain";
  accent: string;
  links: {
    label: string;
    href: string;
    kind: "live" | "github" | "store";
  }[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  metric: string;
  bullets: string[];
  links: { label: string; href: string }[];
}

export interface FounderFAQItem {
  question: string;
  answer: string;
}

export const PROFILE = {
  name: "Karthik Gurram",
  handle: "gurramkarthiknetha",
  roleTitle: "Founder of StaySync",
  tagline: "Founder of StaySync · Full-Stack & AI Systems Engineer",
  location: "Hyderabad, India",
  email: "gurramkarthik2006@gmail.com",
  phone: "+91 8688660055",
  github: "https://github.com/gurramkarthiknetha",
  linkedin: "https://linkedin.com/in/gurramkarthiknetha",
  staysyncUrl: "https://staysync.io",
  staysyncAboutUrl: "https://staysync.io/about",
  portrait: "/images/karthik-about-portrait.jpg",
  studioPortrait: "/images/karthik-view-front.jpg",
  summary:
    "Founder of StaySync and Computer Science undergraduate (CSE — AI & Data Science, CGPA 8.2) at VNRVJIET. Built and scaled StaySync to serve 4,000+ hostel residents across VNRVJIET and VJIM hostels, led BandiWala for 3,000+ consumer users, contributed to GSoC open-source repositories, and won 4 hackathons.",
  education: [
    {
      school: "VNR Vignana Jyothi Institute of Engineering & Technology",
      degree: "B.Tech — CSE (Artificial Intelligence & Data Science)",
      period: "Aug 2023 – May 2027",
      score: "CGPA 8.2",
      location: "Hyderabad, India",
    },
    {
      school: "Narayana Junior College",
      degree: "Intermediate (MPC)",
      period: "2021 – 2023",
      score: "96.4%",
      location: "Hyderabad, India",
    },
  ],
};

export const FOUNDER_SPOTLIGHT = {
  badge: "Founder Story · StaySync",
  headline: "Turning fragmented hostel operations into one unified OS.",
  subheadline:
    "As Founder of StaySync, I architected, shipped, and scaled a cross-platform hostel ecosystem now trusted by 4,000+ students across VNRVJIET and VJIM hostels.",
  story: [
    "Campus hostels run on scattered spreadsheets, WhatsApp broadcasts, and manual registers. I founded StaySync to replace that friction with a single real-time platform connecting students, wardens, and campus administrators across Web, Google Play, and the Apple App Store.",
    "Beyond core hostel operations, I expanded the StaySync ecosystem with a RAG-powered Admissions AI Assistant indexing 1,200+ EAPCET cutoff records and institutional documents—giving incoming students instant, verified guidance.",
  ],
  metrics: [
    { value: "4,000+", label: "Active Student Users" },
    { value: "2", label: "Live Campus Customers (VNRVJIET & VJIM)" },
    { value: "3", label: "Platforms (Web · Android · iOS)" },
    { value: "1,200+", label: "EAPCET Records Indexed in AI" },
  ],
  platforms: [
    {
      name: "StaySync Web Platform",
      tag: "Live Production",
      detail: "staysync.io",
      href: "https://staysync.io",
    },
    {
      name: "About StaySync & Founder",
      tag: "Company & Founder Story",
      detail: "staysync.io/about",
      href: "https://staysync.io/about",
    },
    {
      name: "StaySync Android App",
      tag: "Google Play",
      detail: "io.staysync.hostels",
      href: "https://play.google.com/store/apps/details?id=io.staysync.hostels",
    },
    {
      name: "StaySync iOS App",
      tag: "Apple App Store",
      detail: "staysync-hostels",
      href: "https://apps.apple.com/app/staysync-hostels",
    },
    {
      name: "Admissions RAG Chatbot",
      tag: "AI Ecosystem",
      detail: "admissions-chatbot.staysync.io",
      href: "https://admissions-chatbot.staysync.io",
    },
  ],
  leadershipPillars: [
    {
      num: "01",
      title: "0-to-1 Product Execution",
      description:
        "Owned requirements discovery with hostel customers, REST API architecture, production deployments, and continuous feedback-driven releases.",
    },
    {
      num: "02",
      title: "Applied AI & Retrieval Systems",
      description:
        "Built production RAG pipelines with Python, FastAPI, OpenAI, Pinecone, and Firestore validated directly against live student queries.",
    },
    {
      num: "03",
      title: "Community & Mentorship",
      description:
        "Taught MERN stack engineering classes to juniors, organized campus hackathons with the VJ Startup Club, and contributed to Google Summer of Code (GSoC).",
    },
  ],
};

export const PORTRAIT_GALLERY = [
  {
    src: "/images/karthik-about-portrait.jpg",
    width: 1024,
    height: 1024,
    caption: "Karthik Gurram — Founder of StaySync",
  },
  {
    src: "/images/karthik-view-front.jpg",
    width: 1152,
    height: 864,
    caption: "Karthik Gurram — Studio Front Portrait",
  },
  {
    src: "/images/karthik-hero-profile.jpg",
    width: 1024,
    height: 768,
    caption: "Karthik Gurram — Full-Stack & AI Engineer",
  },
  {
    src: "/images/karthik-view-left.jpg",
    width: 1024,
    height: 768,
    caption: "Karthik Gurram — Studio Left Profile",
  },
  {
    src: "/images/karthik-view-right.jpg",
    width: 1152,
    height: 864,
    caption: "Karthik Gurram — Studio Right Profile",
  },
] as const;

export const FOUNDER_FAQS: FounderFAQItem[] = [
  {
    question: "Who is the founder of StaySync?",
    answer:
      "Karthik Gurram is the Founder of StaySync and a Computer Science (AI & Data Science) engineer based in Hyderabad, India. StaySync (staysync.io) is a production hostel management platform serving 4,000+ students across VNRVJIET and VJIM hostels on Web, Android (Google Play), and iOS (App Store). More about StaySync and its founder is documented at staysync.io/about.",
  },
  {
    question: "What is StaySync and what technology powers it?",
    answer:
      "StaySync is an end-to-end hostel and campus living OS connecting students, wardens, and administrators via Web, Google Play, and Apple App Store. It runs on modular REST APIs, role-based access control, and scalable databases alongside an integrated RAG admissions assistant built with Python, FastAPI, OpenAI, Pinecone, and Firebase Firestore.",
  },
  {
    question: "Where did Karthik Gurram study and what are his achievements?",
    answer:
      "Karthik Gurram is pursuing his B.Tech in Computer Science & Engineering (Artificial Intelligence & Data Science) at VNR Vignana Jyothi Institute of Engineering & Technology (VNRVJIET) in Hyderabad (2023–2027, CGPA 8.2), after completing Intermediate (MPC, 96.4%) at Narayana Junior College. He is a 4× Hackathon Winner, Google Summer of Code (GSoC) contributor, LeetCode Knight, and CodeChef 3★ programmer.",
  },
  {
    question: "What other products has Karthik Gurram led and how can teams connect?",
    answer:
      "Alongside founding StaySync, Karthik served as Project Lead Developer at BandiWala Food Tech Pvt. Ltd. (3,000+ consumer users), built VNR Keys (QR-based RBAC access control), and created Notes-to-Quiz AI. You can connect via gurramkarthik2006@gmail.com, LinkedIn (/in/gurramkarthiknetha), karthik.staysync.io, or staysync.io/about.",
  },
];

export const CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: "staysync",
    index: "01",
    title: "StaySync",
    subtitle: "Founder · Full-Stack Hostel & Campus Living OS",
    role: "Founder & Software Engineer",
    period: "Jul 2025 – Dec 2025",
    impactMetric: "4,000+ Active Students",
    summary:
      "Founded and scaled a production web and mobile hostel management platform serving VNRVJIET and VJIM hostels with secure REST APIs, modular backend services, and rapid feature iteration from student feedback.",
    highlights: [
      "Founded and shipped end-to-end web & cross-platform mobile apps deployed on both Google Play Store and Apple App Store.",
      "Designed modular REST APIs with role-based access and resolved critical production deployment bottlenecks.",
      "Translated direct resident & warden feedback loops into shipped releases across two live campuses.",
    ],
    stack: ["Next.js", "React", "Node.js", "REST APIs", "PostgreSQL", "Docker"],
    image: "/images/project-staysync.jpg",
    brandLogo: "/images/logo-staysync.jpg",
    brandBg: "bg-black",
    brandFit: "cover",
    accent: "from-emerald-400/20 via-teal-500/10 to-transparent",
    links: [
      { label: "staysync.io", href: "https://staysync.io", kind: "live" },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=io.staysync.hostels",
        kind: "store",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/app/staysync-hostels",
        kind: "store",
      },
    ],
  },
  {
    id: "admissions-ai",
    index: "02",
    title: "VNRVJIET Admissions AI",
    subtitle: "RAG-Powered Institutional Intelligence",
    role: "AI Engineer Intern",
    period: "Jan 2025 – Jun 2025",
    impactMetric: "1,200+ Indexed Records",
    summary:
      "Architected and deployed a Retrieval-Augmented Generation (RAG) admissions assistant grounded in 1,200+ cleaned EAPCET cutoff records and institutional knowledge documents.",
    highlights: [
      "Built an automated ingestion pipeline to normalize, chunk, embed, and index 1,200+ EAPCET cutoff datasets.",
      "Orchestrated low-latency semantic retrieval with Pinecone, OpenAI embeddings, FastAPI, and Firebase Firestore.",
      "Validated accuracy and latency against real prospective student queries in live production.",
    ],
    stack: ["Python", "FastAPI", "OpenAI", "Pinecone", "RAG", "Firestore"],
    image: "/images/project-admissions.jpg",
    brandLogo: "/images/logo-vnrvjiet.png",
    brandBg: "bg-[#171310]",
    brandFit: "contain",
    accent: "from-violet-400/20 via-cyan-500/10 to-transparent",
    links: [
      {
        label: "Live Chatbot",
        href: "https://admissions-chatbot.staysync.io",
        kind: "live",
      },
    ],
  },
  {
    id: "bandiwala",
    index: "03",
    title: "BandiWala",
    subtitle: "Consumer Food-Tech Commerce Platform",
    role: "Project Lead Developer",
    period: "Mar 2025 – Jul 2025",
    impactMetric: "3,000+ Consumer Users",
    summary:
      "Led full-stack architecture and delivery for BandiWala Food Tech's consumer web and mobile storefront, turning business workflows into resilient APIs and responsive UI.",
    highlights: [
      "Directed end-to-end engineering across web storefront, mobile client, and backend service integrations.",
      "Owned release cadence, Git version control workflows, and production stability for 3,000+ users.",
      "Shipped live consumer platform across web and Google Play Store.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "AWS"],
    image: "/images/project-bandiwala.jpg",
    brandLogo: "/images/logo-bandiwala.png",
    brandBg: "bg-[#19150d]",
    brandFit: "contain",
    accent: "from-amber-400/20 via-orange-500/10 to-transparent",
    links: [
      { label: "bandiwala.co.in", href: "https://bandiwala.co.in", kind: "live" },
      {
        label: "GitHub",
        href: "https://github.com/gurramkarthiknetha/bandiwala-web",
        kind: "github",
      },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.bandiwala.user",
        kind: "store",
      },
    ],
  },
  {
    id: "notes-to-quiz",
    index: "04",
    title: "Notes-to-Quiz AI",
    subtitle: "Automated PDF & Knowledge Assessment Engine",
    role: "Creator & Full-Stack Lead",
    period: "Personal Project",
    impactMetric: "AI Parsing + RBAC",
    summary:
      "An AI-powered interactive learning platform converting uploaded PDF documents and lecture notes into gamified quizzes and proctored online assessments.",
    highlights: [
      "Engineered PDF parsing and LLM generation pipelines turning dense study notes into structured assessments.",
      "Implemented JWT authentication, role-based access control (RBAC), and personalized student dashboards.",
      "Added gamified rewards, timed exam modes, and instant feedback analytics.",
    ],
    stack: ["React.js", "Node.js", "MongoDB", "REST APIs", "PDF Parsing", "RBAC"],
    image: "/images/project-quiz.jpg",
    brandLogo: "/images/logo-quiz.jpg",
    brandBg: "bg-[#8f1820]",
    brandFit: "cover",
    accent: "from-sky-400/20 via-indigo-500/10 to-transparent",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/gurramkarthiknetha",
        kind: "github",
      },
    ],
  },
];

export const FEATURED_SIDE_PROJECT = {
  title: "VNR Keys",
  subtitle: "QR-Driven Campus Key & Access Control System",
  summary:
    "Responsive access-management platform eliminating manual key logs with instant QR code check-in/out, secure authentication, and granular role-based permissions.",
  stack: ["React.js", "Node.js", "MongoDB", "QR Code Scanning", "RBAC", "REST APIs"],
  github: "https://github.com/gurramkarthiknetha",
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "StaySync",
    role: "Founder & Software Engineering Intern",
    period: "Jul 2025 – Dec 2025",
    location: "Hyderabad, India",
    metric: "4,000+ users · Web + iOS + Android",
    bullets: [
      "Founded and built a hostel management platform (web + mobile) used by 4,000+ students across VNRVJIET and VJIM hostels.",
      "Designed modular backend services and resolved production integration and deployment issues.",
      "Owned product loops from customer feedback and requirements through to production release.",
    ],
    links: [
      { label: "staysync.io", href: "https://staysync.io" },
      { label: "staysync.io/about", href: "https://staysync.io/about" },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=io.staysync.hostels",
      },
    ],
  },
  {
    company: "VNRVJIET",
    role: "AI Engineer Intern",
    period: "Jan 2025 – Jun 2025",
    location: "Hyderabad, India",
    metric: "RAG Pipeline · 1,200+ records",
    bullets: [
      "Built and deployed a RAG-based admissions chatbot using Python, FastAPI, OpenAI, Pinecone, and Firestore.",
      "Created a data pipeline to clean, embed, and index 1,200+ EAPCET cutoff records and institutional docs.",
      "Developed REST APIs linking vector retrieval, LLM inference, and databases, tested with live student queries.",
    ],
    links: [
      {
        label: "admissions-chatbot.staysync.io",
        href: "https://admissions-chatbot.staysync.io",
      },
    ],
  },
  {
    company: "BandiWala Food Tech Pvt. Ltd.",
    role: "Project Lead Developer",
    period: "Mar 2025 – Jul 2025",
    location: "Hyderabad, India",
    metric: "3,000+ users · Full-stack lead",
    bullets: [
      "Led full-stack development of a consumer web and mobile platform serving 3,000+ users.",
      "Translated business requirements into scalable backend APIs and clean frontend components.",
      "Managed release pipelines, Git workflows, and continuous production updates.",
    ],
    links: [
      { label: "bandiwala.co.in", href: "https://bandiwala.co.in" },
      {
        label: "bandiwala-web",
        href: "https://github.com/gurramkarthiknetha/bandiwala-web",
      },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C++", "Java"],
  },
  {
    category: "Frontend & Motion",
    items: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "HTML5 Canvas"],
  },
  {
    category: "Backend & AI",
    items: ["Node.js", "FastAPI", "REST APIs", "RAG", "OpenAI", "Pinecone"],
  },
  {
    category: "Data & Infrastructure",
    items: ["PostgreSQL", "MongoDB", "Redis", "SQL", "Docker", "AWS", "Git"],
  },
];

export const ACHIEVEMENTS = [
  {
    label: "StaySync Scale",
    value: "4,000+",
    detail: "Active hostel residents served across VNRVJIET & VJIM hostels (7,000+ total users incl. BandiWala)",
  },
  {
    label: "Hackathons",
    value: "4× Winner",
    detail: "Built and shipped working full-stack & AI prototypes under tight deadlines",
  },
  {
    label: "Open Source & Community",
    value: "GSoC + VJ Club",
    detail: "GSoC contributor · Taught MERN stack classes to juniors · Organized VJ Startup Club hackathon",
  },
  {
    label: "Competitive Coding",
    value: "Knight / 3★",
    detail: "LeetCode Knight Badge · CodeChef 3★ · Codeforces Pupil",
  },
];
