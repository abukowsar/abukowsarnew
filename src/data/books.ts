import type { StaticImageData } from "next/image";
import childCyberSafety from "@/assets/images/blog/book/book1.jpg";
import aiAgentsMadeSimple from "@/assets/images/blog/book/ai-agents-made-simple.webp";

export type CoverTheme = "navy" | "amber" | "cream" | "ink";
export type CoverMotif = "gantt" | "network" | "sprint" | "transform" | "shield" | "spark" | "family";

export interface Book {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  format: string;
  theme: CoverTheme;
  motif: CoverMotif;
  /** Use a real cover image instead of the generated design */
  coverImage?: StaticImageData;
  /** Read-online flip book: page images rendered by scripts/render-book.mjs into /public/books/<slug> */
  reader?: BookReader;
}

export interface BookReader {
  pages: number;
  /** Pixel size of each page image */
  width: number;
  height: number;
  language: string;
  /** Jump list: label and 1-based page number */
  contents: { label: string; page: number }[];
}

export const pageImage = (slug: string, page: number) => `/books/${slug}/${String(page).padStart(2, "0")}.webp`;

export const books: Book[] = [
  {
    slug: "ai-agents-made-simple",
    title: "AI Agents, Made Simple",
    subtitle: "এআই এজেন্ট সহজ পাঠ · A bilingual Bangla–English guide",
    category: "Technology",
    description:
      "From the agent loop to production in 18 illustrated two-page chapters: tool calling, context engineering, memory, verification, multi-agent patterns, MCP and A2A, coding and research agents, and a launch checklist. Every idea comes with an everyday Bangladeshi example, a table and short code.",
    format: "Bilingual guide · Read online",
    theme: "ink",
    motif: "network",
    coverImage: aiAgentsMadeSimple,
    reader: {
      pages: 42,
      width: 1100,
      height: 1557,
      language: "Bangla & English",
      contents: [
        { label: "Cover", page: 1 },
        { label: "About this book", page: 2 },
        { label: "Contents", page: 3 },
        { label: "01 · What an agent is (and isn't)", page: 4 },
        { label: "02 · The agent loop", page: 6 },
        { label: "03 · Tool calling mechanics", page: 8 },
        { label: "04 · Designing tools for agents", page: 10 },
        { label: "05 · Context engineering", page: 12 },
        { label: "06 · Planning & task decomposition", page: 14 },
        { label: "07 · Reflection & verification", page: 16 },
        { label: "08 · Memory", page: 18 },
        { label: "09 · State, checkpoints & durable execution", page: 20 },
        { label: "10 · Prompt chaining & routing", page: 22 },
        { label: "11 · Parallelisation & orchestrator-workers", page: 24 },
        { label: "12 · Evaluator-optimizer", page: 26 },
        { label: "13 · Multi-agent architectures", page: 28 },
        { label: "14 · Agent-to-agent communication", page: 30 },
        { label: "15 · Coding agents", page: 32 },
        { label: "16 · Computer-use & browser agents", page: 34 },
        { label: "17 · Research agents & agentic RAG", page: 36 },
        { label: "18 · The framework landscape", page: 38 },
        { label: "Launch checklist", page: 40 },
        { label: "Glossary", page: 41 },
        { label: "Back cover", page: 42 },
      ],
    },
  },
  {
    slug: "child-cyber-safety",
    title: "Book of Child Cyber Safety",
    subtitle: "Training Module",
    category: "Cyber Safety",
    description:
      "A practical training module for parents, teachers and young people on staying safe online: recognising risks, protecting personal information and responding to cyberbullying.",
    format: "Training module",
    theme: "navy",
    motif: "family",
    coverImage: childCyberSafety,
  },
  {
    slug: "project-management-excellence",
    title: "Project Management Excellence",
    subtitle: "A Comprehensive Guide to Modern PM Practice",
    category: "Project Management",
    description:
      "Proven methodologies, real-world case studies and practical frameworks covering traditional and agile approaches, risk management, stakeholder engagement and leadership.",
    format: "Guide",
    theme: "navy",
    motif: "gantt",
  },
  {
    slug: "ai-integration-in-business",
    title: "AI Integration in Business",
    subtitle: "Transforming Organisations with Artificial Intelligence",
    category: "Technology",
    description:
      "Strategies for bringing AI into business processes, from automation to decision support: finding opportunities, managing implementation and measuring ROI.",
    format: "Guide",
    theme: "amber",
    motif: "network",
  },
  {
    slug: "agile-leadership-handbook",
    title: "Agile Leadership Handbook",
    subtitle: "Leading Teams in the Digital Age",
    category: "Leadership",
    description:
      "Agile leadership skills for complex projects and high-performing teams: servant leadership, team dynamics and change management.",
    format: "Handbook",
    theme: "cream",
    motif: "sprint",
  },
  {
    slug: "digital-transformation-guide",
    title: "Digital Transformation Guide",
    subtitle: "Strategies for Modern Organisations",
    category: "Digital Strategy",
    description:
      "Frameworks, case studies and implementation strategies for building digital capabilities and driving organisational change.",
    format: "Guide",
    theme: "ink",
    motif: "transform",
  },
  {
    slug: "cybersecurity-for-managers",
    title: "Cybersecurity for Managers",
    subtitle: "Protecting Digital Assets in the Modern Era",
    category: "Security",
    description:
      "Essential security knowledge for leaders and project managers: risk assessment, security frameworks, incident response and security-aware culture.",
    format: "Guide",
    theme: "navy",
    motif: "shield",
  },
  {
    slug: "innovation-management",
    title: "Innovation Management",
    subtitle: "Driving Growth Through Creative Solutions",
    category: "Innovation",
    description:
      "How to foster innovation, manage creative processes and turn ideas into successful products and services, with frameworks for strategy and culture.",
    format: "Guide",
    theme: "amber",
    motif: "spark",
  },
];

export const bookCategories = ["All", ...Array.from(new Set(books.map((b) => b.category)))];
