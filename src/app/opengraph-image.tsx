import { ogSize, renderShareCard } from "@/lib/og";

export const alt = "Engr Abu Kowsar — Technical Project Manager (PMP, PMI-ACP)";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderShareCard({
    eyebrow: "PMP · PMI-ACP · Project Manager",
    lead: "I turn ambitious ideas into",
    highlight: "delivered",
    tail: "digital platforms.",
    footnote: "abukowsar.site",
    visual: "portrait",
  });
}
