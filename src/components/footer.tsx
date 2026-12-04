import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Twitter,
  Youtube,
} from "lucide-react";
import Logo from "./logo";

const socialLinks = [
  { label: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/abukowsar/" },
  { label: "Facebook", icon: Facebook, url: "https://www.facebook.com/engabukowsar" },
  { label: "Instagram", icon: Instagram, url: "https://www.instagram.com/engabukowsar/" },
  { label: "X (Twitter)", icon: Twitter, url: "https://x.com/abukowsar" },
  { label: "YouTube", icon: Youtube, url: "https://www.youtube.com/channel/UCKNcf0Bz0ZhaLS-qGLSEpUw" },
];

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Services", href: "/#services" },
      { label: "Approach", href: "/#approach" },
      { label: "Projects", href: "/portfolio" },
      { label: "Awards", href: "/#awards" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Writing", href: "/#blog" },
      { label: "Books", href: "/books" },
      { label: "News", href: "/news" },
      { label: "Résumé", href: "/resume" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="dark bg-background text-foreground relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 grid-paper opacity-40" />
      <div aria-hidden className="absolute -bottom-40 -right-20 w-[600px] h-[400px] pointer-events-none" style={{ background: "radial-gradient(closest-side, color-mix(in oklch, var(--accent) 16%, transparent), transparent)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Closing CTA */}
        <div className="py-20 border-b border-border grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-5">Have a project in mind?</p>
            <p className="font-display text-5xl md:text-7xl leading-[0.98]">
              Let&apos;s deliver something <em className="text-accent">that matters.</em>
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-3 h-14 px-8 rounded-full bg-accent text-accent-foreground font-semibold text-lg hover:opacity-90 transition-opacity"
            >
              Start a conversation
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Links */}
        <div className="py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo className="mb-6" />
            <p className="text-muted-foreground max-w-sm leading-relaxed mb-6">
              Technical Project Manager (PMP, PMI-ACP). Available for consulting,
              fractional project management and training.
            </p>
            <div className="flex gap-2">
              {socialLinks.map(({ label, icon: Icon, url }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h5 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-5">
                {col.title}
              </h5>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-foreground/90 hover:text-accent transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-3">
            <h5 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-5">
              Contact
            </h5>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:abu.kowsar@doict.gov.bd" className="flex items-center gap-3 hover:text-accent transition-colors">
                  <Mail className="w-4 h-4 text-accent" /> abu.kowsar@doict.gov.bd
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-4 h-4 text-accent" /> Dhaka, Bangladesh
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Clock className="w-4 h-4 text-accent" /> Replies within 24 hours
              </li>
            </ul>
          </div>
        </div>

        <div className="py-6 border-t border-border flex flex-col md:flex-row justify-between gap-3 text-sm text-muted-foreground">
          <p>© {year} Engr Abu Kowsar. All rights reserved.</p>
          <p className="font-mono text-xs">www.abukowsar.site</p>
        </div>
      </div>
    </footer>
  );
}
