import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Youtube,
} from "lucide-react";
import Logo from "./logo";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

const socialLinks = [
  { label: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/abukowsar/" },
  { label: "Facebook", icon: Facebook, url: "https://www.facebook.com/engabukowsar" },
  { label: "Instagram", icon: Instagram, url: "https://www.instagram.com/engabukowsar/" },
  { label: "X", icon: XIcon, url: "https://x.com/abukowsar" },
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
              <li>
                <a
                  href="https://wa.me/8801710278760"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp: (+88) 01710 27 87 60"
                  className="flex items-center gap-3 hover:text-accent transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-accent" /> (+88) 01710 27 87 60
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
