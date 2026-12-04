import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project Portfolio",
  alternates: { canonical: "/portfolio" },
  description: "12 national-scale GovTech, cyber-safety, AI and EdTech platforms led from charter to go-live.",
  openGraph: { title: "Project Portfolio — Engr Abu Kowsar", description: "12 national-scale GovTech, cyber-safety, AI and EdTech platforms led from charter to go-live." },
  twitter: { card: "summary_large_image", title: "Project Portfolio — Engr Abu Kowsar", description: "12 national-scale GovTech, cyber-safety, AI and EdTech platforms led from charter to go-live." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
