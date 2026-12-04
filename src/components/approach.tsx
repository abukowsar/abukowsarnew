import {
  ClipboardList,
  Compass,
  Gauge,
  Flag,
  Rocket,
  ShieldCheck,
  MessagesSquare,
  LineChart,
  CheckCircle2,
} from "lucide-react";

const phases = [
  {
    icon: Compass,
    phase: "01",
    title: "Initiate",
    points: ["Business case & objectives", "Stakeholder mapping", "Project charter"],
  },
  {
    icon: ClipboardList,
    phase: "02",
    title: "Plan",
    points: ["Scope, WBS & roadmap", "Budget & resource plan", "Risk register"],
  },
  {
    icon: Rocket,
    phase: "03",
    title: "Execute",
    points: ["Sprint planning & backlog", "Vendor & team coordination", "Quality assurance"],
  },
  {
    icon: Gauge,
    phase: "04",
    title: "Monitor & Control",
    points: ["KPI & burndown tracking", "Change control", "Status reporting"],
  },
  {
    icon: Flag,
    phase: "05",
    title: "Close & Sustain",
    points: ["UAT & go-live", "Handover & training", "Lessons learned"],
  },
];

const pillars = [
  {
    icon: ShieldCheck,
    title: "Governance & Risk",
    text: "Clear decision rights, RAID logs and early escalation keep public-sector projects compliant and on track.",
  },
  {
    icon: MessagesSquare,
    title: "Stakeholder Alignment",
    text: "Regular steering updates for ministries, vendors and end users so everyone shares one picture of progress.",
  },
  {
    icon: LineChart,
    title: "Data-Driven Delivery",
    text: "Dashboards for velocity, budget and milestones turn status meetings into decisions.",
  },
];

const toolkit = [
  "PMP / PMBOK",
  "PMI-ACP",
  "Scrum & Kanban",
  "Hybrid Delivery",
  "Lean Six Sigma",
  "Jira & Confluence",
  "MS Project",
  "Power BI",
  "Risk & RAID Logs",
  "Change Management",
  "X-Road Interoperability",
  "GenAI for PMO",
];

export default function Approach() {
  return (
    <section id="approach" className="dark py-28 px-4 sm:px-6 bg-background text-foreground relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 grid-paper opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none" style={{ background: "radial-gradient(closest-side, color-mix(in oklch, var(--accent) 16%, transparent), transparent)" }} />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">02 — Approach</p>
            <h2 className="text-5xl md:text-6xl text-foreground leading-[1.02]">
              A framework built for <em className="text-accent">predictable</em> delivery
            </h2>
          </div>
          <p className="lg:col-span-5 text-lg text-muted-foreground leading-relaxed">
            PMI-aligned and Agile-ready: a structured lifecycle that takes ideas to
            national-scale platforms on time, on budget and with stakeholders on board.
          </p>
        </div>

        {/* Lifecycle */}
        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
          {phases.map(({ icon: Icon, phase, title, points }, i) => (
            <li
              key={title}
              className="relative p-6 rounded-2xl bg-card border border-border/60 hover:border-primary/40 hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-mono text-sm text-accent">{phase}</span>
              </div>
              <h3 className="font-display text-2xl text-foreground mb-3">{title}</h3>
              <ul className="space-y-2">
                {points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    {p}
                  </li>
                ))}
              </ul>
              {i < phases.length - 1 && (
                <span
                  aria-hidden
                  className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border"
                />
              )}
            </li>
          ))}
        </ol>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {pillars.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="p-8 rounded-2xl bg-gradient-to-br from-primary/5 via-card to-card border border-border/60"
            >
              <Icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-display text-2xl text-foreground mb-2">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        {/* Toolkit */}
        <div className="text-center">
          <h3 className="eyebrow mb-6">
            Methods, Certifications & Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {toolkit.map((t) => (
              <span
                key={t}
                className="px-4 py-2 rounded-full border border-border bg-card text-sm font-medium text-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
