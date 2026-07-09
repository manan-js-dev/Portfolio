export const profile = {
  name: "Manan Patel",
  role: "Software Engineer",
  tagline: "Full-Stack Web Developer",
  focus: "Node.js · React.js · Next.js · TypeScript",
  location: "Ahmedabad, Gujarat, India",
  email: "manan.js.dev@gmail.com",
  phone: "+91 95370 31679",
  linkedin: "linkedin.com/in/manan-patel-dev",
  linkedinUrl: "https://linkedin.com/in/manan-patel-dev",
  summary:
    "Results-driven JavaScript developer with 3+ years of experience building scalable backend systems, RESTful APIs, and AI-powered web applications. I migrate legacy codebases to modern TypeScript stacks, tune databases for speed, and wire up AI, real-time, and messaging services that real users depend on.",
  summaryLong:
    "I work across the stack with JavaScript (ES6+), TypeScript, Node.js, Express.js, React.js, Next.js, MongoDB, and MySQL — with a track record of migrating legacy codebases to modern TypeScript stacks, optimizing database performance, and integrating AI services (OpenAI), real-time communication (Agora, Firebase), and messaging platforms (Twilio, SendGrid). Comfortable across the SDLC and Agile/Scrum teams, with Git-based workflows, code reviews, and Jest-driven testing baked into how I ship.",
};

export const stats = [
  { value: "3+", label: "years shipping production code" },
  { value: "40%", label: "engagement lift from an AI assistant" },
  { value: "30%", label: "faster API response times" },
  { value: "4", label: "production platforms shipped" },
];

export const skills = [
  { label: "JavaScript / TypeScript", value: 95 },
  { label: "React.js / Next.js", value: 92 },
  { label: "Node.js / Express.js", value: 90 },
  { label: "MongoDB / MySQL", value: 85 },
  { label: "REST API Design & JWT Auth", value: 90 },
  { label: "Testing (Jest) & Debugging", value: 82 },
];

export const expertise = [
  {
    title: "Backend Engineering",
    tag: "01",
    description:
      "RESTful APIs in Node.js & Express.js with JWT auth, role-based access control, and microservice-minded architecture.",
  },
  {
    title: "Frontend Engineering",
    tag: "02",
    description:
      "React.js and Next.js interfaces with Redux, reusable component libraries, and responsive, production-grade UI.",
  },
  {
    title: "Database Performance",
    tag: "03",
    description:
      "MongoDB aggregation & indexing, MySQL query tuning and stored procedures — schemas designed to stay fast under load.",
  },
  {
    title: "AI & Real-Time Integrations",
    tag: "04",
    description:
      "OpenAI-driven assistants, Agora video calling, Firebase real-time chat, Twilio SMS, and SendGrid email pipelines.",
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
};

export const projects: Project[] = [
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
    id: "reach",
    name: "REACH Media",
    category: "BrightSign Digital Signage Platform",
    description:
      "Migrated a legacy PHP codebase to a modern TypeScript stack, improving type safety, maintainability, and developer velocity.",
    stack: ["TypeScript", "Node.js", "Jest", "IndexedDB", "REST APIs"],
    highlights: [
      "Full legacy PHP → TypeScript migration",
      "\"Proof of Play\" offline tracking module on IndexedDB",
      "Jest coverage added in lockstep with the rewrite",
    ],
    size: "md",
    accent: "teal",
  },
  {
    id: "vehya",
    name: "Vehya.com",
    category: "Automotive SaaS Platform",
    description:
      "Back-office automation for an automotive SaaS product — reporting, notifications, and database performance work.",
    stack: ["Node.js", "Express.js", "MySQL", "Twilio", "SendGrid"],
    highlights: [
      "Automated Excel reporting + SMS/email notifications",
      "30% gain in back-office operational efficiency",
      "Query & indexing rework cut API response times",
    ],
    size: "md",
    accent: "ink",
  },
  {
    id: "bypt",
    name: "BYPT Hub",
    category: "Internal Task Management System",
    description:
      "A responsive internal tool with a reusable component library and an end-to-end task management workflow.",
    stack: ["React.js", "Node.js", "MongoDB", "REST APIs"],
    highlights: [
      "Reusable React component library across the platform",
      "End-to-end task workflow with live status updates",
      "State management for cross-team visibility",
    ],
    size: "md",
    accent: "amber",
  },
];

export const experience = [
  {
    role: "Software Engineer",
    org: "ByPeople Technologies, Ahmedabad, Gujarat",
    period: "Jun 2023 — Present",
    points: [
      "Integrated OpenAI's GPT APIs into a Node.js/Next.js real-estate app, lifting inquiry-flow engagement 40%.",
      "Redesigned MongoDB/MySQL schemas and hot-path queries, cutting API response time ~30% across production endpoints.",
      "Migrated a legacy PHP digital-signage platform to TypeScript/Node.js with Jest coverage to prevent regressions.",
      "Built secure REST APIs with JWT auth and role-based access control for production web apps.",
      "Shipped Agora video calling and Firebase real-time chat for virtual property tours and agent–client messaging.",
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
  "Strong problem-solving, debugging & analytical thinking",
  "Quick learner — adapts fast to new stacks and tools",
  "Disciplined about clean code, API design & architecture",
  "Effective cross-functional collaboration & communication",
  "End-to-end feature ownership, requirements to deployment",
  "Comfortable in Agile/Scrum and remote-first teams",
];

export const techStack = [
  "JavaScript", "TypeScript", "Node.js", "Express.js", "React.js", "Next.js",
  "Redux", "MongoDB", "MySQL", "Jest", "OpenAI", "Firebase", "Agora SDK",
  "Twilio", "SendGrid", "Git",
];

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
