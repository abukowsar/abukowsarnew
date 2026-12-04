import type { Metadata } from "next";

const title = "Writing & News";
const description =
  "Notes and updates from Engr Abu Kowsar on GovTech, AI fact-checking, cyber safety and project delivery in Bangladesh.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/news" },
  openGraph: { title: `${title} — Engr Abu Kowsar`, description, url: "/news" },
  twitter: { card: "summary_large_image", title: `${title} — Engr Abu Kowsar`, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
