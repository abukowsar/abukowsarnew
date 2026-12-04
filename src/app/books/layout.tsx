import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Books & Training Modules",
  alternates: { canonical: "/books" },
  description: "Guides and training modules on project management, cyber safety, AI, leadership and digital transformation.",
  openGraph: { title: "Books & Training Modules — Engr Abu Kowsar", description: "Guides and training modules on project management, cyber safety, AI, leadership and digital transformation." },
  twitter: { card: "summary_large_image", title: "Books & Training Modules — Engr Abu Kowsar", description: "Guides and training modules on project management, cyber safety, AI, leadership and digital transformation." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
