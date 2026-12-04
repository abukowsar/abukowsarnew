import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Linkedin, MapPin } from "lucide-react";
import portrait from "@/assets/images/about.png";
import { projects } from "@/data/projects";

const board = projects.slice(0, 4);

const statusDot: Record<string, string> = {
  Live: "bg-emerald-500",
  Completed: "bg-sky-500",
  "In Progress": "bg-amber-500",
};

const highlights = [
  { value: "12+", label: "Years leading delivery" },
  { value: `${projects.length}+`, label: "Platforms shipped" },
  { value: "30%", label: "Fewer delivery delays" },
  { value: "20%", label: "Higher satisfaction" },
];

const marqueeItems = [
  "ICT Division",
  "ICTD Lab GIS",
  "Cyber Response",
  "Nirapod Digital",
  "DDI Expo 2026",
  "BEAR Summit 2025",
  "Tarunner Utshob",
  "Khoj-BD",
  "Bangla AI",
  "STEM + AI",
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Backdrop */}
      <div aria-hidden className="absolute inset-0 grid-paper [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div aria-hidden className="absolute -top-40 right-[-10%] w-[640px] h-[640px] pointer-events-none" style={{ background: "radial-gradient(closest-side, color-mix(in oklch, var(--accent) 24%, transparent), transparent)" }} />
      <div aria-hidden className="absolute top-60 -left-40 w-[520px] h-[520px] pointer-events-none" style={{ background: "radial-gradient(closest-side, color-mix(in oklch, var(--primary) 14%, transparent), transparent)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-12 gap-14 items-center">
        {/* Copy */}
        <div className="lg:col-span-7">
          <div className="rise flex flex-wrap items-center gap-3 mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for consulting &amp; part-time PM
            </span>
            <span className="eyebrow">PMP · PMI-ACP</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-[5.25rem] leading-[0.98] text-foreground">
            I turn ambitious ideas into{" "}
            <em className="text-accent">delivered</em> digital platforms.
          </h1>

          <p className="rise mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl" style={{ animationDelay: "160ms" }}>
            I&apos;m <strong className="text-foreground font-semibold">Engr Abu Kowsar</strong>, a
            Technical Project Manager leading national-scale GovTech, cyber-safety, AI and
            EdTech programmes in Bangladesh, from charter to go-live.
          </p>

          <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 h-12 px-6 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              Explore my projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-border bg-card font-semibold hover:border-accent hover:text-accent transition-colors"
            >
              <Download className="w-4 h-4" /> Résumé
            </a>
            <a
              href="https://www.linkedin.com/in/abukowsar/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-border bg-card hover:border-accent hover:text-accent transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          <dl className="rise mt-14 grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-border bg-border" style={{ animationDelay: "320ms" }}>
            {highlights.map((h) => (
              <div key={h.label} className="bg-card px-5 py-5">
                <dt className="sr-only">{h.label}</dt>
                <dd className="font-display text-4xl text-foreground">{h.value}</dd>
                <p className="mt-1 text-xs text-muted-foreground leading-snug">{h.label}</p>
              </div>
            ))}
          </dl>
        </div>

        {/* Portrait + delivery board */}
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative aspect-[4/5] rounded-t-[999px] rounded-b-3xl overflow-hidden border border-border bg-white shadow-2xl shadow-primary/10">
              <Image
                src={portrait}
                alt="Engr Abu Kowsar"
                fill
                priority
                sizes="(min-width: 1024px) 384px, 80vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-primary/60 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <div>
                  <p className="font-display text-2xl leading-none">Engr Abu Kowsar</p>
                  <p className="text-xs opacity-90 mt-1">Technical Project Manager</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs opacity-90">
                  <MapPin className="w-3 h-3" /> Dhaka
                </span>
              </div>
            </div>

            {/* Delivery board */}
            <div className="rise absolute left-2 sm:-left-20 -bottom-14 w-[min(300px,calc(100%-1rem))] rounded-2xl border border-border bg-card/95 backdrop-blur-xl shadow-2xl p-4" style={{ animationDelay: "400ms" }}>
              <div className="flex items-center justify-between mb-3">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Delivery board
                </p>
                <span className="font-mono text-[11px] text-accent">2025–26</span>
              </div>
              <ul className="space-y-2.5">
                {board.map((p) => (
                  <li key={p.title} className="flex items-center gap-3">
                    <span className={`h-2 w-2 rounded-full shrink-0 ${statusDot[p.status]}`} />
                    <span className="text-sm text-foreground truncate flex-1">{p.title}</span>
                    <span className="text-[11px] text-muted-foreground shrink-0">{p.status}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cert badge */}
            <div className="absolute -top-4 -right-2 sm:-right-8 rotate-6 rounded-2xl bg-accent text-accent-foreground px-4 py-3 shadow-xl">
              <p className="font-mono text-[10px] uppercase tracking-widest opacity-80">Certified</p>
              <p className="font-display text-2xl leading-none mt-0.5">PMP</p>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee of programmes */}
      <div className="relative border-y border-border bg-card/60 py-5 overflow-hidden">
        <div className="flex w-max marquee">
          {[...marqueeItems, ...marqueeItems].map((m, i) => (
            <span key={i} className="flex items-center gap-8 px-8 font-display text-2xl text-muted-foreground whitespace-nowrap">
              {m}
              <span className="text-accent text-base">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
