import { ogSize, renderShareCard } from "@/lib/og";

export const alt = "Books and training modules by Engr Abu Kowsar";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderShareCard({
    eyebrow: "Books & training modules",
    lead: "Practical guides for people who",
    highlight: "deliver.",
    tail: "",
    footnote: "abukowsar.site/books",
    visual: "book",
  });
}
