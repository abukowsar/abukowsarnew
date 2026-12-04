import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Stethoscope,
  Cpu,
  Sparkles,
  Landmark,
} from "lucide-react";

const services = [
  {
    icon: BriefcaseBusiness,
    title: "Fractional Project Management",
    description:
      "Part-time remote PM for startups and SMBs: sprint planning, backlog health, team coordination and stakeholder reporting.",
    meta: "Hourly or fixed milestone",
  },
  {
    icon: Stethoscope,
    title: "Project Audits & Rescue",
    description:
      "Health checks, risk assessment and recovery roadmaps that get troubled projects back on schedule and budget.",
    meta: "1–6 week engagements",
  },
  {
    icon: Landmark,
    title: "GovTech & Digital Transformation",
    description:
      "Planning and delivering public-sector platforms, interoperability (X-Road) and citizen services at national scale.",
    meta: "Programme or advisory",
  },
  {
    icon: Sparkles,
    title: "AI & GenAI Integration",
    description:
      "Applying AI to automate workflows, sharpen reporting and accelerate decisions, from use-case discovery to rollout.",
    meta: "Hourly or fixed milestone",
  },
  {
    icon: GraduationCap,
    title: "Workshops & Training",
    description:
      "Onsite or remote workshops on Scrum, Jira, stakeholder communication and PM best practice for teams and leaders.",
    meta: "Per session / per day",
  },
  {
    icon: Cpu,
    title: "Prototyping & DFM",
    description:
      "Hardware and IoT product delivery with 3D printing, CNC and scalable Design-for-Manufacturing guidance.",
    meta: "Hourly or fixed milestone",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">01 — Services</p>
            <h2 className="text-5xl md:text-6xl text-foreground leading-[1.02]">
              How I can help your <em className="text-accent">team deliver</em>
            </h2>
          </div>
          <p className="lg:col-span-5 text-lg text-muted-foreground leading-relaxed">
            Flexible, senior project leadership without the full-time overhead, tailored to
            startups, NGOs, enterprises and government programmes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {services.map(({ icon: Icon, title, description, meta }, i) => (
            <article
              key={title}
              className="group relative p-8 lg:p-10 border-r border-b border-border bg-card/40 hover:bg-card transition-colors"
            >
              <div className="flex items-start justify-between mb-10">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-3xl text-foreground mb-3 leading-tight">{title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">{description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{meta}</span>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
          >
            Book a free consultation <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center h-12 px-7 rounded-full border border-border bg-card font-semibold hover:border-accent hover:text-accent transition-colors"
          >
            See delivered work
          </Link>
        </div>
      </div>
    </section>
  );
}
