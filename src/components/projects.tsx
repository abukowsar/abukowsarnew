"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Briefcase, Users, Workflow } from "lucide-react";
import ImageLightbox from "./image-lightbox";
import { projects } from "@/data/projects";

export default function Projects() {
  const [lightbox, setLightbox] = useState({ isOpen: false, imageSrc: "", imageAlt: "" });

  const featured = projects.filter((p) => p.featured);
  const sectors = new Set(projects.map((p) => p.category)).size;

  return (
    <>
      <section id="projects" className="py-28 px-4 sm:px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 mb-12 items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5">03 — Selected work</p>
              <h2 className="text-5xl md:text-6xl text-foreground leading-[1.02]">
                Recent platforms I&apos;ve <em className="text-accent">led to launch</em>
              </h2>
            </div>
            <p className="lg:col-span-5 text-lg text-muted-foreground leading-relaxed">
              National-scale GovTech, cyber-safety, AI and EdTech platforms, led from
              initiation to go-live with a focus on impact and governance.
            </p>
          </div>

          {/* Portfolio at a glance */}
          <div className="grid grid-cols-3 gap-px rounded-2xl overflow-hidden border border-border bg-border mb-14">
            {[
              { value: `${projects.length}+`, label: "Projects led" },
              { value: `${sectors}`, label: "Sectors" },
              { value: "2023–26", label: "Recent delivery" },
            ].map((s) => (
              <div key={s.label} className="p-5 bg-card">
                <p className="font-display text-4xl text-foreground">{s.value}</p>
                <p className="text-xs md:text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {featured.map((project) => (
              <article
                key={project.title}
                className="group bg-card border border-border rounded-3xl overflow-hidden hover:border-accent/50 transition-all hover:shadow-2xl hover:shadow-primary/10 flex flex-col"
              >
                <button
                  type="button"
                  className="relative h-56 overflow-hidden cursor-zoom-in"
                  onClick={() =>
                    setLightbox({ isOpen: true, imageSrc: project.image.src, imageAlt: project.title })
                  }
                  aria-label={`Enlarge screenshot of ${project.title}`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-background/90 text-foreground rounded-full text-xs font-medium">
                    {project.category}
                  </span>
                  <span className="absolute top-4 right-4 px-3 py-1 bg-foreground/85 text-background rounded-full text-xs font-mono">
                    {project.status} · {project.year}
                  </span>
                </button>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-3xl leading-tight text-foreground mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{project.summary}</p>

                  <dl className="grid gap-2 text-sm mb-5">
                    <div className="flex gap-2">
                      <Briefcase className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <dt className="sr-only">Role</dt>
                      <dd><span className="font-medium text-foreground">Role:</span> <span className="text-muted-foreground">{project.role}</span></dd>
                    </div>
                    <div className="flex gap-2">
                      <Workflow className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <dt className="sr-only">Approach</dt>
                      <dd><span className="font-medium text-foreground">Approach:</span> <span className="text-muted-foreground">{project.methodology}</span></dd>
                    </div>
                    <div className="flex gap-2">
                      <Users className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <dt className="sr-only">Stakeholders</dt>
                      <dd><span className="font-medium text-foreground">Stakeholders:</span> <span className="text-muted-foreground">{project.stakeholders}</span></dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 h-12 px-7 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors"
            >
              View All {projects.length} Projects
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
      <ImageLightbox
        isOpen={lightbox.isOpen}
        imageSrc={lightbox.imageSrc}
        imageAlt={lightbox.imageAlt}
        onClose={() => setLightbox((s) => ({ ...s, isOpen: false }))}
      />
    </>
  );
}
