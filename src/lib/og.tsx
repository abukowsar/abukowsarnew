import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const NAVY = "#1f2a4d";
const INK = "#141a2e";
const CREAM = "#f6f2ea";
const AMBER = "#e08a3c";
const MUTED = "#aeb5c9";

const asset = (p: string) => readFile(join(process.cwd(), "src/assets", p));

async function dataUrl(p: string, mime: string) {
  return `data:${mime};base64,${(await asset(p)).toString("base64")}`;
}

type Visual = "portrait" | "book" | "resume";

export async function renderShareCard({
  eyebrow,
  lead,
  highlight,
  tail,
  footnote,
  visual = "portrait",
}: {
  eyebrow: string;
  lead: string;
  highlight: string;
  tail: string;
  footnote: string;
  visual?: Visual;
}) {
  const [serif, serifItalic] = await Promise.all([
    asset("fonts/InstrumentSerif-Regular.ttf"),
    asset("fonts/InstrumentSerif-Italic.ttf"),
  ]);
  const portrait = await dataUrl("images/about.png", "image/png");
  const book = visual === "book" ? await dataUrl("images/blog/book/book1.jpg", "image/jpeg") : null;

  const mono = { fontFamily: "monospace", letterSpacing: 4, textTransform: "uppercase" as const };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: `linear-gradient(135deg, ${NAVY} 0%, ${INK} 100%)`,
          color: CREAM,
          position: "relative",
          fontFamily: "Instrument Serif",
        }}
      >
        {/* grid paper */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to right, rgba(246,242,234,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(246,242,234,.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* amber glow */}
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -200,
            width: 640,
            height: 640,
            borderRadius: 640,
            background: "radial-gradient(circle, rgba(224,138,60,.35) 0%, rgba(224,138,60,0) 65%)",
            display: "flex",
          }}
        />

        {/* Left: copy */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 56px 72px", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 20, color: AMBER, ...mono }}>
            <div style={{ width: 14, height: 14, background: AMBER, transform: "rotate(45deg)", display: "flex" }} />
            {eyebrow}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 84, lineHeight: 1.0, letterSpacing: -1.5 }}>
            {[
              ...lead.split(" ").map((w) => ({ w, hi: false })),
              ...highlight.split(" ").map((w) => ({ w, hi: true })),
              ...tail.split(" ").map((w) => ({ w, hi: false })),
            ]
              .filter((t) => t.w)
              .map((t, i) => (
                <span
                  key={i}
                  style={{ marginRight: 20, ...(t.hi ? { fontStyle: "italic", color: AMBER } : {}) }}
                >
                  {t.w}
                </span>
              ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {/* logo mark */}
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: NAVY,
                border: "2px solid rgba(246,242,234,.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                fontSize: 34,
              }}
            >
              AK
              <div style={{ position: "absolute", right: 6, bottom: 8, width: 13, height: 13, background: AMBER, transform: "rotate(45deg)", display: "flex" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 36, lineHeight: 1 }}>Engr Abu Kowsar</div>
              <div style={{ fontSize: 16, color: MUTED, marginTop: 8, ...mono, letterSpacing: 3 }}>{footnote}</div>
            </div>
          </div>
        </div>

        {/* Right: visual */}
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center", position: "relative" }}>
          {visual === "book" && book ? (
            <div style={{ display: "flex", position: "relative" }}>
              <div style={{ position: "absolute", left: -70, top: 40, width: 220, height: 310, background: AMBER, borderRadius: 8, transform: "rotate(-9deg)", display: "flex" }} />
              <div style={{ position: "absolute", left: 90, top: 30, width: 220, height: 310, background: CREAM, borderRadius: 8, transform: "rotate(8deg)", display: "flex" }} />
              <img src={book} width={260} height={341} style={{ borderRadius: 8, boxShadow: "0 30px 60px rgba(0,0,0,.5)" }} />
            </div>
          ) : visual === "resume" ? (
            <div style={{ display: "flex", flexDirection: "column", width: 300, height: 410, background: "#fffdf9", borderRadius: 10, transform: "rotate(4deg)", boxShadow: "0 30px 60px rgba(0,0,0,.5)", overflow: "hidden" }}>
              <div style={{ display: "flex", flexDirection: "column", background: NAVY, padding: "22px 22px 18px", borderBottom: `4px solid ${AMBER}` }}>
                <div style={{ fontSize: 12, color: AMBER, ...mono, letterSpacing: 2 }}>PMP · PMI-ACP</div>
                <div style={{ fontSize: 28, marginTop: 6 }}>Engr Abu Kowsar</div>
              </div>
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", padding: "0 22px", marginTop: i === 0 ? 20 : 14, gap: 6 }}>
                  <div style={{ width: i % 3 === 0 ? 120 : 200, height: 8, borderRadius: 4, background: i % 3 === 0 ? AMBER : "#d8d3c8", display: "flex" }} />
                  <div style={{ width: 160 + ((i * 37) % 80), height: 6, borderRadius: 3, background: "#e7e2d8", display: "flex" }} />
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: "flex", position: "relative" }}>
              <div
                style={{
                  display: "flex",
                  width: 330,
                  height: 420,
                  borderRadius: "165px 165px 28px 28px",
                  overflow: "hidden",
                  background: "#ffffff",
                  border: "3px solid rgba(246,242,234,.25)",
                }}
              >
                <img src={portrait} width={330} height={420} style={{ objectFit: "cover", objectPosition: "top" }} />
              </div>
              <div
                style={{
                  position: "absolute",
                  right: -36,
                  top: 18,
                  display: "flex",
                  flexDirection: "column",
                  background: AMBER,
                  color: INK,
                  padding: "12px 20px",
                  borderRadius: 16,
                  transform: "rotate(6deg)",
                }}
              >
                <div style={{ fontSize: 12, ...mono, letterSpacing: 2 }}>Certified</div>
                <div style={{ fontSize: 40, lineHeight: 1 }}>PMP</div>
              </div>
            </div>
          )}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
      ],
    },
  );
}
