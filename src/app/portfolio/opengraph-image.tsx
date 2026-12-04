import { ogSize, renderShareCard } from "@/lib/og";

export const alt = "Project portfolio of Engr Abu Kowsar";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderShareCard({
    eyebrow: "Project portfolio · 2023–26",
    lead: "12 national platforms",
    highlight: "led",
    tail: "to launch.",
    footnote: "GovTech · Cyber safety · AI · EdTech",
    visual: "portrait",
  });
}
