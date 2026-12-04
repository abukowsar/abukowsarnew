import type { StaticImageData } from "next/image";

import khojBd from "@/assets/images/projects/img-1.jpg";
import banglaAi from "@/assets/images/projects/img-13.png";
import complaintMs from "@/assets/images/projects/img-14.png";
import erp from "@/assets/images/projects/img-15.png";
import ictdLab from "@/assets/images/projects/img-16.png";
import nirapodDigital from "@/assets/images/projects/img-17.png";
import cyberResponse from "@/assets/images/projects/img-18.png";
import stemAi from "@/assets/images/projects/img-19.png";
import ddiExpo from "@/assets/images/projects/img-20.png";
import quiz from "@/assets/images/projects/img-21.png";
import bnss from "@/assets/images/projects/img-22.png";
import tarunner from "@/assets/images/projects/img-23.png";

export type ProjectCategory =
  | "AI & Data"
  | "GovTech"
  | "Cyber Safety"
  | "EdTech"
  | "Events & Programs"
  | "Enterprise";

export interface Project {
  title: string;
  summary: string;
  category: ProjectCategory;
  year: string;
  status: "Live" | "Completed" | "In Progress";
  image: StaticImageData;
  /** My role / responsibility on the project */
  role: string;
  /** How the work was run */
  methodology: string;
  /** Who the project served or was delivered with */
  stakeholders: string;
  /** Key scope items / deliverables */
  deliverables: string[];
  tech: string[];
  featured?: boolean;
  url?: string;
}

export const projects: Project[] = [
  {
    title: "ICTD Lab GIS Platform",
    summary:
      "National GIS platform to map, monitor and expand ICT digital labs in educational institutions across Bangladesh, with real-time lab data and dashboards.",
    category: "GovTech",
    year: "2025",
    status: "Live",
    image: ictdLab,
    role: "Project Manager",
    methodology: "Agile (Scrum) with phased national rollout",
    stakeholders: "ICT Division, educational institutions, field offices",
    deliverables: [
      "Geospatial data collection & visualization",
      "Lab expansion tracking",
      "Real-time monitoring dashboard",
      "Bilingual (Bangla / English) portal",
    ],
    tech: ["Next.js", "GIS", "PostgreSQL", "Dashboards"],
    featured: true,
  },
  {
    title: "ICTD Fact-Checking & Cyber Response",
    summary:
      "24/7 citizen-facing cyber security platform for reporting incidents, verifying information, tracking complaints and reaching the national helpline.",
    category: "Cyber Safety",
    year: "2025",
    status: "Live",
    image: cyberResponse,
    role: "Project Manager",
    methodology: "Agile delivery with security-first release gates",
    stakeholders: "ICT Division, law-enforcement liaisons, citizens",
    deliverables: [
      "Incident reporting & case tracking",
      "Fact-check request workflow",
      "Helpline & email integration",
      "Live monitoring & alerting",
    ],
    tech: ["Next.js", "Node.js", "Monitoring", "Dark/Light UI"],
    featured: true,
  },
  {
    title: "Nirapod Digital — Women's Online Safety",
    summary:
      "South Asia Digital Safety Initiative platform helping women report online harassment, cyberstalking and deepfakes, with legal and counselling support.",
    category: "Cyber Safety",
    year: "2025",
    status: "Live",
    image: nirapodDigital,
    role: "Project Manager",
    methodology: "Human-centred design + iterative sprints",
    stakeholders: "Survivors, legal & mental-health partners, admins",
    deliverables: [
      "Anonymous complaint submission",
      "Counselling chat & support routing",
      "Problem & solution / legal knowledge base",
      "Admin case management",
    ],
    tech: ["React", "Node.js", "Live Chat", "i18n"],
    featured: true,
  },
  {
    title: "STEM + AI Learning Platform",
    summary:
      "Project-based Bangla STEM and AI learning platform with courses, books, olympiads and pricing plans for students.",
    category: "EdTech",
    year: "2025",
    status: "Live",
    image: stemAi,
    role: "Product & Project Manager",
    methodology: "Lean MVP, then Scrum for feature growth",
    stakeholders: "Students, educators, content authors",
    deliverables: [
      "Course & book catalogue",
      "Olympiad module",
      "Subscription pricing",
      "Bilingual UI with WhatsApp support",
    ],
    tech: ["Next.js", "TypeScript", "Payments", "LMS"],
    featured: true,
  },
  {
    title: "Digital Device & Innovation Expo 2026",
    summary:
      "Event platform for the national Digital Device & Innovation Expo at Bangladesh-China Friendship Conference Center (29–31 January 2026).",
    category: "Events & Programs",
    year: "2026",
    status: "Live",
    image: ddiExpo,
    role: "Project Manager",
    methodology: "Fixed-deadline delivery with milestone planning",
    stakeholders: "ICT Division, exhibitors, speakers, visitors",
    deliverables: [
      "Registration system",
      "Speaker & schedule management",
      "Event media & promo video",
      "Contact & enquiry handling",
    ],
    tech: ["Next.js", "Registration", "CMS"],
  },
  {
    title: "Bangladesh BEAR Summit 2025 (BNSS)",
    summary:
      "Platform for the Bangladesh National Semiconductor Symposium & BEAR Summit — Biotechnology, Electronics, AI and Robotics (16–18 July 2025).",
    category: "Events & Programs",
    year: "2025",
    status: "Completed",
    image: bnss,
    role: "Project Manager",
    methodology: "Milestone-driven delivery against event timeline",
    stakeholders: "Patrons, researchers, industry, registrants",
    deliverables: [
      "Registration & paper submission",
      "Patrons & event schedule",
      "Deadline extension handling",
      "Social media integration",
    ],
    tech: ["React", "Forms", "CMS"],
  },
  {
    title: "Tarunner Utshob 2025",
    summary:
      "Youth festival platform — \"Esho Desh Bodlai, Prithibi Bodlai\" — for events, media and participant sign-in across Bangladesh.",
    category: "Events & Programs",
    year: "2025",
    status: "Completed",
    image: tarunner,
    role: "Project Manager",
    methodology: "Agile delivery with multi-stakeholder coordination",
    stakeholders: "Youth participants, organisers, media partners",
    deliverables: [
      "Event listings & registration",
      "Media gallery",
      "Participant sign-in",
      "Bangla / English content",
    ],
    tech: ["Web Platform", "CMS", "i18n"],
  },
  {
    title: "Bangla Online Quiz Platform",
    summary:
      "Popular Bangla-language platform for creating and taking quizzes on education, general knowledge and entertainment.",
    category: "EdTech",
    year: "2024",
    status: "Live",
    image: quiz,
    role: "Project Manager",
    methodology: "Scrum",
    stakeholders: "Learners, quiz creators, administrators",
    deliverables: [
      "Live quiz engine",
      "Registration & login",
      "Rules, FAQ & feedback",
      "Results & leaderboards",
    ],
    tech: ["React", "Node.js", "Realtime"],
  },
  {
    title: "AI Fact-Checking Platform (Khoj-BD)",
    summary:
      "The first AI-powered Bangla fact-checking platform, using NLP to verify news and information and fight misinformation.",
    category: "AI & Data",
    year: "2024",
    status: "Live",
    image: khojBd,
    role: "Project Manager",
    methodology: "Agile with ML experimentation cycles",
    stakeholders: "Journalists, researchers, the public",
    deliverables: [
      "Automated content analysis",
      "Source verification",
      "Real-time fact-check workflow",
    ],
    tech: ["React", "Node.js", "MongoDB", "NLP"],
  },
  {
    title: "Bangla AI — LLM Platform",
    summary:
      "Large language model platform for Bengali: text generation, translation, summarisation and conversational AI.",
    category: "AI & Data",
    year: "2024",
    status: "Live",
    image: banglaAi,
    role: "Project Manager",
    methodology: "Agile with model evaluation gates",
    stakeholders: "Citizens, developers, government services",
    deliverables: [
      "Bangla chat & generation",
      "Translation & summarisation",
      "Usage-based access",
    ],
    tech: ["Next.js", "TypeScript", "Python", "LLM"],
  },
  {
    title: "Complaint Management System",
    summary:
      "Centralised digital solution that automates complaint handling from submission to resolution with real-time tracking.",
    category: "GovTech",
    year: "2023",
    status: "Live",
    image: complaintMs,
    role: "Project Manager",
    methodology: "Hybrid (Waterfall planning, Agile build)",
    stakeholders: "Citizens, service desks, management",
    deliverables: [
      "Automated routing & priority",
      "SLA tracking",
      "Reporting dashboard",
    ],
    tech: ["React Native", "Firebase", "Redux"],
  },
  {
    title: "ERP System",
    summary:
      "Integrated enterprise resource planning covering inventory, accounting, HR and supply chain with real-time reporting.",
    category: "Enterprise",
    year: "2023",
    status: "Live",
    image: erp,
    role: "Project Manager",
    methodology: "Phased Waterfall rollout by module",
    stakeholders: "Finance, HR, operations, leadership",
    deliverables: [
      "Inventory & supply chain",
      "Financial accounting",
      "HR management",
      "Analytics & reporting",
    ],
    tech: ["React", "PostgreSQL", "Docker"],
  },
];

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];
