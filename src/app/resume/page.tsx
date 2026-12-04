import type { Metadata } from "next";
import Link from "next/link";
import { resume } from "@/data/resume";
import { models } from "@/data/models";
import Image from "next/image";
import portrait from "@/assets/images/about.png";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Résumé of Engr Abu Kowsar, PMP & PMI-ACP certified Technical Project Manager with 12+ years delivering national IT and AI programmes in Bangladesh.",
  alternates: { canonical: "/resume" },
  openGraph: { title: "Résumé — Engr Abu Kowsar", url: "/resume" },
};

const NAVY = "#1f2a4d";
const AMBER = "#c8691f";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className={styles.sectionTitle}>
      <span className={styles.diamond} />
      {children}
    </h2>
  );
}

function Row({ title, sub, year }: { title: string; sub?: string; year: string }) {
  return (
    <li className={styles.row}>
      <div>
        <p className={styles.rowTitle}>{title}</p>
        {sub && <p className={styles.rowSub}>{sub}</p>}
      </div>
      <span className={styles.year}>{year}</span>
    </li>
  );
}

export default function ResumePage() {
  const r = resume;
  return (
    <div className={styles.screen}>
      <div className={styles.toolbar}>
        <Link href="/" className={styles.toolbarLink}>← abukowsar.site</Link>
        <a href="/resume.pdf" download="Abu-Kowsar-Resume.pdf" className={styles.toolbarBtn}>
          Download PDF
        </a>
      </div>

      {/* ---------- Page 1 ---------- */}
      <article className={styles.sheet}>
        <header className={styles.header} style={{ background: NAVY }}>
          <div className={styles.headerTop}>
            <div>
              <p className={styles.eyebrow} style={{ color: "#f0a050" }}>{r.credentials}</p>
              <h1 className={styles.name}>{r.name}</h1>
              <p className={styles.title}>{r.title}</p>
            </div>
            <div className={styles.photo}>
              <Image src={portrait} alt={`${r.name}, portrait`} fill sizes="120px" priority className={styles.photoImg} />
            </div>
          </div>
          <ul className={styles.contact}>
            {r.contact.map((c) => (
              <li key={c.label}>
                <span className={styles.contactLabel}>{c.label}</span>
                {c.href ? <a href={c.href}>{c.value}</a> : <span>{c.value}</span>}
              </li>
            ))}
          </ul>
        </header>

        <div className={styles.body}>
          <p className={styles.summary}>{r.summary}</p>

          <dl className={styles.metrics}>
            {r.metrics.map((m) => (
              <div key={m.label}>
                <dd className={styles.metricValue} style={{ color: NAVY }}>{m.value}</dd>
                <dt className={styles.metricLabel}>{m.label}</dt>
              </div>
            ))}
          </dl>

          <div className={styles.columns}>
            <main>
              <SectionTitle>Professional experience</SectionTitle>
              <ol className={styles.timeline}>
                {r.experience.map((e) => (
                  <li key={e.org + e.role} className={styles.job}>
                    <div className={styles.jobHead}>
                      <p className={styles.role}>{e.role}</p>
                      <span className={styles.year}>{e.period}</span>
                    </div>
                    <p className={styles.org} style={{ color: AMBER }}>{e.org}</p>
                    <ul className={styles.points}>
                      {e.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </main>

            <aside>
              <SectionTitle>Certifications</SectionTitle>
              <ul className={styles.list}>
                {r.certifications.map((c) => (
                  <Row key={c.name} title={c.name} sub={c.issuer} year={c.year} />
                ))}
              </ul>

              <SectionTitle>Education</SectionTitle>
              <ul className={styles.list}>
                {r.education.map((e) => (
                  <Row key={e.degree} title={e.degree} sub={e.school} year={e.year} />
                ))}
              </ul>

            </aside>
          </div>
        </div>
        <footer className={styles.pageFoot}>
          <span>{r.name} · Résumé</span>
          <span>1 / 2</span>
        </footer>
      </article>

      {/* ---------- Page 2 ---------- */}
      <article className={styles.sheet}>
        <div className={styles.body} style={{ paddingTop: "14mm" }}>
          <div className={styles.columns}>
            <main>
              <SectionTitle>Recent programmes (2024–2026)</SectionTitle>
              <ul className={styles.list}>
                {r.recentProgrammes.map((p) => (
                  <Row key={p.name} title={p.name} sub={p.note} year={p.year} />
                ))}
              </ul>

              <SectionTitle>Key projects</SectionTitle>
              <p className={styles.note}>
                100+ projects delivered using Lean, Agile, Scrum and hybrid methods, including:
              </p>
              <ul className={styles.list}>
                {r.keyProjects.map((p) => (
                  <Row key={p.name} title={p.name} sub={p.stack} year="" />
                ))}
              </ul>

              <SectionTitle>Publications</SectionTitle>
              <ul className={styles.list}>
                {r.publications.map((p) => (
                  <Row key={p.title} title={p.title} sub={p.venue} year={p.year} />
                ))}
              </ul>

              <SectionTitle>Models</SectionTitle>
              <ul className={styles.list}>
                {models.map((m) => (
                  <Row
                    key={m.slug}
                    title={m.name}
                    sub={`${m.architecture} · ${m.performance} · Powers ${m.powers}`}
                    year={m.kind}
                  />
                ))}
              </ul>
            </main>

            <aside>
              <SectionTitle>Skills</SectionTitle>
              <ul className={styles.skills}>
                {r.skills.map((s) => (
                  <li key={s.group}>
                    <span className={styles.skillGroup}>{s.group}</span>
                    <span>{s.items}</span>
                  </li>
                ))}
              </ul>

              <SectionTitle>Awards &amp; recognition</SectionTitle>
              <ul className={styles.list}>
                {r.awards.map((a) => (
                  <Row key={a.title} title={a.title} sub={a.by} year={a.year} />
                ))}
              </ul>

              <SectionTitle>Talks &amp; training</SectionTitle>
              <ul className={styles.list}>
                {r.presentations.map((p) => (
                  <Row key={p.title} title={p.title} sub={p.by} year={p.year} />
                ))}
              </ul>
            </aside>
          </div>
        </div>
        <footer className={styles.pageFoot}>
          <span>www.abukowsar.site</span>
          <span>2 / 2</span>
        </footer>
      </article>
    </div>
  );
}
