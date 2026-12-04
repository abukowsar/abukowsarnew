import { ogSize, renderShareCard } from "@/lib/og";

export const alt = "Résumé of Engr Abu Kowsar";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderShareCard({
    eyebrow: "Résumé · PMP · PMI-ACP",
    lead: "12+ years turning plans into",
    highlight: "shipped",
    tail: "outcomes.",
    footnote: "abukowsar.site/resume",
    visual: "resume",
  });
}
