import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, FlaskConical, Layers, Rocket, Target, Gauge } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { ModelVisual } from "@/components/model-visuals";
import { modelSpecs } from "@/components/models";
import { models } from "@/data/models";

export const dynamicParams = false;

export function generateStaticParams() {
  return models.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = models.find((x) => x.slug === slug);
  if (!m) return {};
  return {
    title: `${m.name}: model card`,
    description: m.summary,
    alternates: { canonical: `/models/${m.slug}` },
    openGraph: { title: `${m.name} — Engr Abu Kowsar`, description: m.summary },
    twitter: { card: "summary_large_image", title: m.name, description: m.summary },
  };
}

function SectionTitle({ icon: Icon, children }: { icon: typeof Layers; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 font-display text-3xl md:text-4xl text-foreground">
      <span className="grid place-items-center w-10 h-10 rounded-full bg-accent/10 text-accent">
        <Icon className="w-5 h-5" />
      </span>
      {children}
    </h2>
  );
}

export default async function ModelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = models.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const m = models[index];
  const other = models[(index + 1) % models.length];

  return (
    <>
      <Header />
      <main className="bg-background">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div aria-hidden className="absolute inset-0 grid-paper [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-16 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <Link href="/#models" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors">
                <ArrowLeft className="w-4 h-4" /> All models
              </Link>
              <p className="eyebrow mt-6">Model card · {m.kind} · Powers {m.powers}</p>
              <h1 className="mt-3 text-5xl md:text-7xl leading-[0.98] text-foreground">{m.name}</h1>
              <p className="mt-3 text-xl text-accent" lang="bn">{m.nameBn}</p>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{m.intro}</p>
            </div>
            <div className="lg:col-span-6">
              <ModelVisual slug={m.slug} className="shadow-2xl shadow-primary/25" />
            </div>
          </div>

          {/* Metrics strip */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pb-14">
            <div className={`grid grid-cols-2 ${m.metrics.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"} gap-px rounded-2xl overflow-hidden border border-border bg-border`}>
              {m.metrics.map((s) => (
                <div key={s.label} className="p-6 bg-card">
                  <p className="font-display text-5xl text-foreground">{s.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-12 gap-14">
          {/* Spec rail */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 rounded-2xl border border-border bg-card p-6">
              <p className="eyebrow">Spec sheet</p>
              <dl className="mt-5 space-y-5">
                {modelSpecs.map(({ key, label, icon: Icon }) => (
                  <div key={key}>
                    <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      <Icon className="w-4 h-4 text-accent" /> {label}
                    </dt>
                    <dd className="mt-1.5 text-foreground leading-snug">{m[key]}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 pt-5 border-t border-border flex flex-wrap gap-2">
                {m.tags.map((t) => (
                  <span key={t} className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">{t}</span>
                ))}
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-16">
            <section>
              <SectionTitle icon={Layers}>Key features</SectionTitle>
              <ul className="mt-7 grid sm:grid-cols-2 gap-4">
                {m.features.map((f, k) => (
                  <li key={f} className="rounded-2xl border border-border bg-card p-5">
                    <span className="font-mono text-xs text-accent">{String(k + 1).padStart(2, "0")}</span>
                    <p className="mt-2 text-foreground leading-relaxed">{f}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <SectionTitle icon={FlaskConical}>Methodology</SectionTitle>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{m.methodology}</p>
            </section>

            <section>
              <SectionTitle icon={Gauge}>Performance</SectionTitle>
              <ul className="mt-6 space-y-3">
                {m.results.map((r) => (
                  <li key={r} className="flex gap-3 text-foreground leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" /> {r}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl bg-primary text-primary-foreground p-8 md:p-10">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] opacity-80">
                <Target className="w-4 h-4" /> Use case
              </p>
              <p className="mt-3 font-display text-3xl md:text-4xl leading-tight">{m.useCase}</p>
            </section>

            <section>
              <SectionTitle icon={Rocket}>What&apos;s next</SectionTitle>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{m.next}</p>
            </section>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border">
              <Link
                href={`/models/${other.slug}`}
                className="group flex-1 rounded-2xl border border-border bg-card p-5 hover:border-accent/60 transition-colors"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Next model</p>
                <p className="mt-1 font-display text-2xl text-foreground group-hover:text-accent transition-colors inline-flex items-center gap-2">
                  {other.name} <ArrowRight className="w-5 h-5" />
                </p>
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 h-auto sm:w-64 px-6 py-5 rounded-2xl bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors"
              >
                Discuss a model for your team <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
