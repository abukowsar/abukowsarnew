import Link from "next/link";
import { ArrowUpRight, Cpu, Database, Gauge, Target } from "lucide-react";
import { ModelVisual } from "./model-visuals";
import { models } from "@/data/models";
import { cn } from "@/lib/utils";

export const modelSpecs = [
  { key: "architecture", label: "Architecture", icon: Cpu },
  { key: "trainingData", label: "Training data", icon: Database },
  { key: "performance", label: "Performance", icon: Gauge },
  { key: "useCase", label: "Use case", icon: Target },
] as const;

export default function Models() {
  return (
    <section id="models" className="relative py-28 px-4 sm:px-6 bg-background overflow-hidden">
      <div aria-hidden className="absolute inset-0 grid-paper opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">04 — Models</p>
            <h2 className="text-5xl md:text-6xl text-foreground leading-[1.02]">
              Language models built for <em className="text-accent">Bangla</em>
            </h2>
          </div>
          <p className="lg:col-span-5 text-lg text-muted-foreground leading-relaxed">
            Machine learning models I&apos;ve built and deployed, from architecture and training
            data to real-world performance and the platforms they power.
          </p>
        </div>

        <div className="space-y-20">
          {models.map((m, idx) => (
            <article key={m.slug} className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className={cn("lg:col-span-6", idx % 2 && "lg:order-2")}>
                <ModelVisual slug={m.slug} className="shadow-2xl shadow-primary/20" />
              </div>

              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[11px] tracking-[0.18em] uppercase px-3 py-1 rounded-full border border-accent/40 text-accent">
                    {m.kind}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                    Model {String(idx + 1).padStart(2, "0")} · Powers {m.powers}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-4xl md:text-5xl leading-[1.02] text-foreground">{m.name}</h3>
                <p className="mt-2 text-lg text-accent" lang="bn">{m.nameBn}</p>
                <p className="mt-4 text-muted-foreground leading-relaxed">{m.summary}</p>

                {/* model card spec sheet */}
                <dl className="mt-6 rounded-2xl border border-border bg-card divide-y divide-border">
                  {modelSpecs.map(({ key, label, icon: Icon }) => (
                    <div key={key} className="grid grid-cols-[auto_1fr] sm:grid-cols-[150px_1fr] gap-x-4 gap-y-1 px-5 py-3.5">
                      <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                        <Icon className="w-4 h-4 text-accent" /> {label}
                      </dt>
                      <dd className="col-span-2 sm:col-span-1 text-sm text-foreground">{m[key]}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <div className="flex flex-wrap gap-2">
                    {m.tags.map((t) => (
                      <span key={t} className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">{t}</span>
                    ))}
                  </div>
                  <Link
                    href={`/models/${m.slug}`}
                    className="ml-auto inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Read the model card <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
