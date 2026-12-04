import { cn } from "@/lib/utils";

/**
 * Brand mark: a navy tile with a serif "AK" monogram and an amber
 * milestone diamond, a nod to project milestones on a Gantt chart.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={cn("w-10 h-10 shrink-0", className)}
    >
      <rect width="48" height="48" rx="12" fill="#1f2a4d" />
      {/* timeline rule */}
      <path d="M9 37.5h30" stroke="#f3efe6" strokeOpacity=".28" strokeWidth="1.5" strokeLinecap="round" />
      <text
        x="22"
        y="31"
        textAnchor="middle"
        fontFamily="'Instrument Serif', Georgia, serif"
        fontSize="25"
        fill="#f6f2ea"
        letterSpacing="-1"
      >
        AK
      </text>
      {/* milestone diamond */}
      <rect x="34.5" y="33" width="9" height="9" rx="1.5" transform="rotate(45 39 37.5)" fill="#d97a2b" />
    </svg>
  );
}

export default function Logo({
  className,
  showTagline = true,
}: {
  className?: string;
  showTagline?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.6rem] tracking-tight text-foreground">
          <span className="text-accent">Engr</span> Abu Kowsar
        </span>
        {showTagline && (
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
            Project Manager · PMP
          </span>
        )}
      </span>
    </span>
  );
}
