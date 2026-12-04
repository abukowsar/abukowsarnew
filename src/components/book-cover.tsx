import Image from "next/image";
import type { Book, CoverMotif, CoverTheme } from "@/data/books";
import { cn } from "@/lib/utils";

const themes: Record<CoverTheme, { bg: string; fg: string; sub: string; line: string; mark: string }> = {
  navy: { bg: "#1f2a4d", fg: "#f6f2ea", sub: "#c9cfdf", line: "rgba(246,242,234,.22)", mark: "#e08a3c" },
  amber: { bg: "#d97a2b", fg: "#1a2140", sub: "#3b2a1a", line: "rgba(26,33,64,.25)", mark: "#1f2a4d" },
  cream: { bg: "#f1ebdf", fg: "#1f2a4d", sub: "#5a6178", line: "rgba(31,42,77,.18)", mark: "#d97a2b" },
  ink: { bg: "#11162a", fg: "#f6f2ea", sub: "#a9b0c6", line: "rgba(246,242,234,.18)", mark: "#f0a050" },
};

/** Round so server and client render identical SVG attributes */
const r2 = (n: number) => Math.round(n * 100) / 100;

function Motif({ motif, line, mark }: { motif: CoverMotif; line: string; mark: string }) {
  const common = { fill: "none", stroke: line, strokeWidth: 1.5, strokeLinecap: "round" as const };
  switch (motif) {
    case "gantt":
      return (
        <svg viewBox="0 0 160 90" className="w-full">
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={8} x2={152} y1={10 + i * 17} y2={10 + i * 17} {...common} strokeOpacity={0.5} />
          ))}
          <rect x="10" y="5" width="46" height="9" rx="4.5" fill={line} />
          <rect x="40" y="22" width="58" height="9" rx="4.5" fill={line} />
          <rect x="70" y="39" width="40" height="9" rx="4.5" fill={mark} />
          <rect x="96" y="56" width="44" height="9" rx="4.5" fill={line} />
          <rect x="140" y="70" width="10" height="10" rx="1.5" transform="rotate(45 145 75)" fill={mark} />
        </svg>
      );
    case "network": {
      const nodes = [
        [20, 20], [20, 45], [20, 70], [80, 12], [80, 34], [80, 56], [80, 78], [140, 30], [140, 60],
      ];
      const edges = [
        [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [0, 5], [2, 4], [3, 7], [4, 7], [5, 8], [6, 8], [4, 8], [5, 7],
      ];
      return (
        <svg viewBox="0 0 160 90" className="w-full">
          {edges.map(([a, b], i) => (
            <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} {...common} />
          ))}
          {nodes.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 4 || i === 7 ? 5 : 3.5} fill={i === 4 || i === 7 ? mark : line} />
          ))}
        </svg>
      );
    }
    case "sprint":
      return (
        <svg viewBox="0 0 160 90" className="w-full">
          <circle cx="80" cy="45" r="34" {...common} />
          <circle cx="80" cy="45" r="22" {...common} strokeDasharray="3 5" />
          <path d="M80 11 a34 34 0 0 1 32 22" fill="none" stroke={mark} strokeWidth="3" strokeLinecap="round" />
          <path d="M108 28 l5 6 -8 1" fill="none" stroke={mark} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="80" cy="45" r="5" fill={mark} />
        </svg>
      );
    case "transform":
      return (
        <svg viewBox="0 0 160 90" className="w-full">
          {Array.from({ length: 6 }).map((_, c) =>
            Array.from({ length: 4 }).map((_, r) => {
              const t = c / 5;
              const size = 6 + t * 8;
              return (
                <rect
                  key={`${c}-${r}`}
                  x={14 + c * 24 - size / 2}
                  y={16 + r * 20 - size / 2}
                  width={size}
                  height={size}
                  rx={c > 3 ? size / 2 : 1.5}
                  fill={c === 5 && r === 1 ? mark : line}
                />
              );
            }),
          )}
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 160 90" className="w-full">
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M80 ${8 + i * 9} l${30 - i * 9} ${10 - i * 2} v${22 - i * 6} c0 ${18 - i * 4} -${16 - i * 5} ${28 - i * 7} -${30 - i * 9} ${34 - i * 9} c-${14 - i * 4} -${6 - i * 1} -${30 - i * 9} -${16 - i * 4} -${30 - i * 9} -${34 - i * 9} v-${22 - i * 6} z`}
              {...common}
            />
          ))}
          <path d="M70 46 l7 7 14 -15" fill="none" stroke={mark} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 160 90" className="w-full">
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={r2(80 + Math.cos(a) * 16)}
                y1={r2(45 + Math.sin(a) * 16)}
                x2={r2(80 + Math.cos(a) * (i % 2 ? 30 : 40))}
                y2={r2(45 + Math.sin(a) * (i % 2 ? 30 : 40))}
                {...common}
                strokeWidth={2}
              />
            );
          })}
          <circle cx="80" cy="45" r="10" fill={mark} />
        </svg>
      );
    default:
      return null;
  }
}

export default function BookCover({
  book,
  className,
  sizes = "240px",
}: {
  book: Book;
  className?: string;
  sizes?: string;
}) {
  const base = cn(
    "relative aspect-[2/3] w-full overflow-hidden rounded-r-lg rounded-l-sm shadow-[0_20px_40px_-18px_rgba(17,22,42,.55)]",
    className,
  );
  const spine = (
    <span
      aria-hidden
      className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/30 via-white/10 to-transparent"
    />
  );

  if (book.coverImage) {
    return (
      <div className={base}>
        <Image src={book.coverImage} alt={`${book.title} cover`} fill sizes={sizes} className="object-cover" />
        {spine}
      </div>
    );
  }

  const t = themes[book.theme];
  return (
    <div
      className={cn(base, "@container")}
      style={{ background: t.bg, color: t.fg }}
      role="img"
      aria-label={`${book.title} cover`}
    >
      <div className="absolute inset-0 flex flex-col p-[9%] pl-[12%]">
        <div className="flex items-center justify-between font-mono uppercase tracking-[0.18em] text-[clamp(6px,4.2cqw,10px)]" style={{ color: t.sub }}>
          <span>{book.category}</span>
          <span>AK</span>
        </div>
        <div className="my-auto py-[8%]">
          <Motif motif={book.motif} line={t.line} mark={t.mark} />
        </div>
        <h3 className="font-display leading-[0.95] text-[clamp(14px,12cqw,34px)]" style={{ color: t.fg }}>
          {book.title}
        </h3>
        <p className="mt-[5%] leading-snug text-[clamp(7px,4.6cqw,12px)]" style={{ color: t.sub }}>
          {book.subtitle}
        </p>
        <div className="mt-[8%] pt-[5%] flex items-center justify-between border-t text-[clamp(7px,4.4cqw,11px)]" style={{ borderColor: t.line }}>
          <span className="font-semibold tracking-wide">Engr Abu Kowsar</span>
          <span className="inline-block w-[0.7em] h-[0.7em] rotate-45 rounded-[1px]" style={{ background: t.mark }} />
        </div>
      </div>
      {spine}
    </div>
  );
}
