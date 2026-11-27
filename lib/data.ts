export const profile = {
  name: "Manan Patel",
  role: "Software Engineer",
  tagline: "Full-Stack & AI Engineer",
  focus: "Python · Node.js · React · TypeScript · RAG · LangGraph",
  location: "Ahmedabad, Gujarat, India",
  email: "manan.js.dev@gmail.com",
  phone: "+91 95370 31679",
  linkedin: "linkedin.com/in/manan-patel-dev",
  github: "github.com/manan-js-dev",
  githubUrl: "https://github.com/manan-js-dev",
  linkedinUrl: "https://linkedin.com/in/manan-patel-dev",
  resumeUrl: "/Manan_27_11_2026.pdf",
  summary:
    "Software Engineer with 5+ years of experience building full-stack applications and AI-powered solutions with Python, Node.js, React, TypeScript, RAG, and LangGraph.",
  summaryLong:
    "I build full-stack software and AI-powered applications, working across Python, Node.js, React, and TypeScript. My work spans backend systems, modern web experiences, and AI workflows using retrieval-augmented generation (RAG) and LangGraph.",
  summaryLonger:
    "My experience includes an automated payroll and intelligent invoice verification system, the REACH Media digital signage platform, and the BAIT real-estate application. I also build personal projects including AI Chef, a university bus transport management system, Alap, and Milanam.",
};

export const stats = [
  { value: "5+", label: "years of experience" },
  { value: "6", label: "core technologies" },
  { value: "3", label: "featured professional projects" },
  { value: "4", label: "personal projects" },
];

export const skills = [
  { category: "Languages & Frameworks", items: ["Python", "Node.js", "React", "TypeScript"] },
  { category: "AI Engineering", items: ["RAG", "LangGraph"] },
];

export const expertise = [
  {
    title: "AI Engineering",
    tag: "01",
    description:
      "AI-powered application development using retrieval-augmented generation (RAG) and LangGraph.",
  },
  {
    title: "Backend Development",
    tag: "02",
    description:
      "Backend application development with Python and Node.js, from core workflows to integrated services.",
  },
  {
    title: "Full-Stack Development",
    tag: "03",
    description:
      "Building end-to-end web applications with React and TypeScript.",
  },
  {
    title: "Product Engineering",
    tag: "04",
    description:
      "Turning real-world needs into useful software, from payroll and invoice workflows to digital signage and real estate.",
  },
];

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  highlights: string[];
  size: "lg" | "md";
  accent: "amber" | "teal" | "ink";
  resource?: {
    label: string;
    url: string;
  };
};

export const projects: Project[] = [
  {
    id: "payroll-invoice",
    name: "Automated Payroll & Intelligent Invoice Verification System",
    category: "Payroll Automation & Intelligent Invoice Verification",
    description:
      "A multi-step invoice verification workflow that checks extracted invoice fields against purchase orders, validates discrepancies, and learns from verified historical invoices to reduce repetitive manual reviews.",
    stack: [
      "Python",
      "LangGraph",
      "RAG",
      "LLM",
      "OCR",
      "Node.js",
      "TypeScript",
      "REST APIs",
    ],
    highlights: [
      "Cross-checks OCR-extracted invoice fields against corresponding purchase orders",
      "Runs 36 automated validation test cases to detect discrepancies",
      "Uses RAG memory to index verified invoices and learn from similar historical records for high-confidence auto-approval",
    ],
    size: "lg",
    accent: "amber",
  },
  {
    id: "reach",
    name: "REACH Media",
    category: "BrightSign Digital Signage Platform",
    description:
      "A digital signage platform for BrightSign, including a migration from a legacy PHP codebase to a modern TypeScript stack.",
    stack: ["TypeScript", "Node.js", "Jest", "IndexedDB", "REST APIs"],
    highlights: [
      "Migrated the legacy PHP platform to TypeScript",
      '"Proof of Play" offline tracking with IndexedDB',
      "Added Jest coverage alongside the migration",
    ],
    size: "md",
    accent: "teal",
  },
  {
    id: "bait",
    name: "BAIT",
    category: "AI-Powered Real Estate Platform",
    description:
      "An OpenAI-driven chatbot that handles property inquiries in natural language, plus live video tours and real-time agent–client chat.",
    stack: ["Next.js", "Node.js", "MongoDB", "OpenAI", "Agora", "Firebase"],
    highlights: [
      "Lifted user engagement on inquiry flows by 40%",
      "Live video tours via Agora SDK",
      "Real-time chat with presence & persistence via Firebase",
    ],
    size: "lg",
    accent: "amber",
  },
  {
    id: "ai-chef",
    name: "AI Chef",
    category: "Ingredient-Based Recipe & Video Assistant",
    description:
      "An AI-powered culinary application that turns available household ingredients into tailored recipes with structured, step-by-step cooking instructions, then finds relevant cooking tutorials.",
    stack: ["AI / LLM", "Node.js", "React.js", "YouTube API", "REST APIs"],
    highlights: [
      "Generates recipes and structured cooking instructions from ingredients users have on hand",
      "Retrieves and embeds matching step-by-step video tutorials through YouTube search",
    ],
    size: "md",
    accent: "ink",
  },
  {
    id: "university-bus",
    name: "University Bus Transport Management System",
    category: "Admin Web Panel & Student Mobile App",
    description:
      "Digitizes an offline university bus operation with a centralized online admin panel and student mobile app, replacing manual, paper-based workflows.",
    stack: ["Admin Web Panel", "Mobile App", "Node.js", "Database", "REST APIs"],
    highlights: [
      "Provides real-time route management, pass verification, and schedule tracking",
      "Supports both university administrators and students through a unified platform",
    ],
    size: "md",
    accent: "teal",
    resource: {
      label: "View system images",
      url: "https://drive.google.com/file/d/17LYRWAgoge2t3n7xDJktLGOgDXaWmnHW/view?usp=sharing",
    },
  },
];

export const experience = [
  {
    role: "Software Engineer",
    org: "ByPeople Technologies, Ahmedabad, Gujarat",
    period: "Jun 2023 — May 2026",
    points: [
      "Contributed to an automated payroll and intelligent invoice verification system.",
      "Worked on the REACH Media / BrightSign digital signage platform and the BAIT real-estate application.",
      "Built full-stack and AI-powered applications using Python, Node.js, React, TypeScript, RAG, and LangGraph.",
    ],
  },
  {
    role: "Software Development Intern",
    org: "ByPeople Technologies, Ahmedabad, Gujarat",
    period: "Jan 2023 — Jun 2023",
    points: [
      "Completed a 6-month program in core Java, OOP, and advanced JavaScript on live client modules from week one.",
      "Converted to a full-time role based on consistent project ownership and collaboration with senior engineers.",
    ],
  },
];

export const education = [
  {
    degree: "M.Sc. Computer Application & Information Technology",
    org: "Ganpat University, Mehsana, Gujarat",
    period: "Apr 2023 — Apr 2025",
    detail: "CGPA: 8.34 / 10",
  },
  {
    degree: "B.Sc. Computer Application & Information Technology",
    org: "Ganpat University, Mehsana, Gujarat",
    period: "Jul 2020 — Mar 2023",
    detail: "CGPA: 9.52 / 10 · Gold Medalist, Academic Excellence (Year 1 & 2)",
  },
];

export const competencies = [
  "Designing AI-powered solutions with RAG and LangGraph",
  "Building backend applications with Python and Node.js",
  "Developing user-facing applications with React and TypeScript",
  "Turning business workflows into practical software systems",
  "Working across professional and personal end-to-end projects",
];

export const techStack = [
  "Python",
  "RAG",
  "LangGraph",
  "TypeScript",
  "Node.js",
  "React",
];

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export type LiveProject = {
  id: string;
  name: string;
  nativeName: string;
  tagline: string;
  description: string;
  liveUrl: string;
  githubUrl: string;
  stack: string[];
  highlights: string[];
  note?: string;
  videoType: "youtube" | "hosted";
  videoSrc: string;
  videoThumbnail: string;
  demoAccounts?: { label: string; email: string; password: string }[];
};

export const liveProjects: LiveProject[] = [
  {
    id: "milanam",
    name: "Milanam",
    nativeName: "मिलनम्",
    tagline:
      "A full-stack video meeting platform schedule, invite, and meet.",
    description:
      "A Zoom/Google Meet–style app built from scratch with Next.js, MongoDB, NextAuth, and Agora's real-time video SDK supporting both scheduled meetings with calendar invites and instant no-account meetings via a shareable join code.",
    liveUrl: "https://milanam-khaki.vercel.app/",
    githubUrl: "https://github.com/manan-js-dev", // TODO: swap for the exact repo URL once public
    stack: [
      "Next.js 15",
      "MongoDB",
      "NextAuth",
      "Agora RTC SDK",
      "Tailwind CSS v4",
      "react-big-calendar",
    ],
    highlights: [
      "Full calendar scheduling with email invites, plus instant no-account meetings via a 6-character join code",
      "Real-time video via Agora RTC multi-participant grid, graceful camera/mic fallback",
      "Server-issued, time-boxed Agora tokens the video API credential never reaches the browser",
      "Google OAuth + credentials auth via NextAuth, with host/participant checks enforced server-side on every route",
    ],
    note: "Live demo caps calls at 2 minutes and wipes data every 12 hours a deliberate public-demo safeguard, not a limit of the underlying code.",
    videoType: "youtube",
    videoSrc: "ZszcnXerssU",
    videoThumbnail: "https://img.youtube.com/vi/ZszcnXerssU/hqdefault.jpg",
  },
  {
    id: "alap",
    name: "Alap",
    nativeName: "अलाप",
    tagline:
      "A real-time chat app with one-to-one DMs, group rooms, and live notifications.",
    description:
      "A full-stack, production-ready chat application with a WhatsApp inspired UI one-to-one messaging, group chats, typing indicators, and real-time push notifications, backed by a two-database architecture.",
    liveUrl: "https://alap-kohl.vercel.app",
    githubUrl: "https://github.com/manan-js-dev/Alap",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Socket.io",
      "Firebase RTDB",
      "Node.js/Express",
      "MongoDB",
      "JWT",
    ],
    highlights: [
      "Two-database architecture: MongoDB for structured data, Firebase RTDB for low-latency real-time delivery",
      "Group chats with admin roles, plus 1:1 DMs via email-based connection requests",
      "Browser push notifications and unread badges that persist across reloads",
      "CI/CD via GitHub Actions, 22 Jest/Supertest tests at 85% coverage, auto-deploy to Render + Vercel on every push",
    ],
    videoType: "youtube",
    videoSrc: "FoMzzvvX-vA",
    videoThumbnail: "https://img.youtube.com/vi/FoMzzvvX-vA/hqdefault.jpg",
    demoAccounts: [
      { label: "Demo Alex", email: "demo1@alap.com", password: "demo123456" },
      { label: "Demo Sara", email: "demo2@alap.com", password: "demo123456" },
    ],
  },
];