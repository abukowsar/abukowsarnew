"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PageFlip } from "page-flip";
import { ChevronLeft, ChevronRight, ChevronsLeft, Maximize2, Minimize2 } from "lucide-react";
import { pageImage, type BookReader } from "@/data/books";
import { cn } from "@/lib/utils";

/** Pages either side of the open spread whose images are fetched ahead of time */
const PRELOAD = 4;

/**
 * Read-only page-turning reader. Pages are shown as CSS backgrounds (no <img>, no PDF link)
 * and the context menu and dragging are disabled, so there is no download or "save image" path.
 */
export default function FlipBook({ slug, title, reader }: { slug: string; title: string; reader: BookReader }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<PageFlip | null>(null);
  /** Inner image layer of each page (page-flip overwrites the page element's own inline style) */
  const pagesRef = useRef<HTMLDivElement[]>([]);
  const [page, setPage] = useState(0); // 0-based index of the left/only visible page
  const [portrait, setPortrait] = useState(false);
  const [ready, setReady] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const loadAround = useCallback(
    (index: number) => {
      pagesRef.current.forEach((el, i) => {
        if (Math.abs(i - index) <= PRELOAD && !el.dataset.loaded) {
          el.style.backgroundImage = `url("${pageImage(slug, i + 1)}")`;
          el.dataset.loaded = "1";
        }
      });
    },
    [slug],
  );

  useEffect(() => {
    const host = bookRef.current;
    if (!host) return;
    let cancelled = false;
    let flip: PageFlip | null = null;

    // page-flip moves its nodes around, so the pages are built here rather than rendered by React
    const pages = Array.from({ length: reader.pages }, (_, i) => {
      const el = document.createElement("div");
      el.className = "flipbook-page";
      if (i === 0 || i === reader.pages - 1) el.dataset.density = "hard";
      el.setAttribute("role", "img");
      el.setAttribute("aria-label", `${title}, page ${i + 1} of ${reader.pages}`);
      const img = document.createElement("div");
      img.style.cssText = "position:absolute;inset:0;background-size:100% 100%;background-repeat:no-repeat;pointer-events:none";
      el.appendChild(img);
      host.appendChild(el);
      return el;
    });
    pagesRef.current = pages.map((p) => p.firstElementChild as HTMLDivElement);
    loadAround(0);

    import("page-flip").then(({ PageFlip }) => {
      if (cancelled) return;
      flip = new PageFlip(host, {
        width: 550,
        height: Math.round((550 * reader.height) / reader.width),
        size: "stretch",
        minWidth: 260,
        maxWidth: 1100,
        minHeight: Math.round((260 * reader.height) / reader.width),
        maxHeight: Math.round((1100 * reader.height) / reader.width),
        showCover: true,
        usePortrait: true,
        drawShadow: true,
        maxShadowOpacity: 0.45,
        flippingTime: 750,
        mobileScrollSupport: true,
      });
      flip.loadFromHTML(pages);
      flip.on("flip", (e) => {
        const i = Number(e.data);
        setPage(i);
        loadAround(i);
      });
      flip.on("changeOrientation", (e) => setPortrait(e.data === "portrait"));
      setPortrait(flip.getOrientation() === "portrait");
      flipRef.current = flip;
      setReady(true);
    });

    return () => {
      cancelled = true;
      flipRef.current = null;
      flip?.destroy();
      host.innerHTML = "";
    };
  }, [reader, title, loadAround]);

  const goTo = useCallback(
    (index: number) => {
      loadAround(index);
      flipRef.current?.flip(index);
    },
    [loadAround],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input, select, textarea")) return;
      if (e.key === "ArrowRight") flipRef.current?.flipNext();
      if (e.key === "ArrowLeft") flipRef.current?.flipPrev();
    };
    const onFs = () => setFullscreen(document.fullscreenElement === frameRef.current);
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else frameRef.current?.requestFullscreen?.();
  };

  // Human-readable position: "1", "2–3", … "42"
  const first = page + 1;
  const spread = !portrait && page > 0 && page < reader.pages - 1;
  const label = spread ? `${first}–${Math.min(first + 1, reader.pages)}` : `${first}`;
  const atStart = page === 0;
  const atEnd = page >= reader.pages - 1;
  const current = [...reader.contents].reverse().find((c) => c.page <= first + (spread ? 1 : 0));

  const btn =
    "inline-flex items-center justify-center h-10 w-10 rounded-full border border-white/15 text-white/90 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors";

  return (
    <div
      ref={frameRef}
      className={cn(
        "flipbook relative rounded-2xl bg-[#0c1a15] text-white overflow-hidden select-none",
        fullscreen && "rounded-none flex flex-col justify-center",
      )}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(70% 60% at 50% 40%, rgba(22,133,95,.35), transparent 70%)" }}
      />

      <div className={cn("relative mx-auto px-3 sm:px-8 pt-8 pb-4", fullscreen ? "w-full max-w-[min(100vw,calc((100vh-110px)*1.413))]" : "max-w-6xl")}>
        {!ready && (
          <div className="absolute inset-0 grid place-items-center text-sm text-white/60">Opening the book…</div>
        )}
        {/* The book element's className must stay static: page-flip adds its own classes to it */}
        <div
          className={cn("mx-auto transition-opacity duration-500", ready ? "opacity-100" : "opacity-0")}
          // Keep an open spread within one screen height on laptops
          style={fullscreen ? undefined : { maxWidth: `min(100%, calc((100svh - 190px) * ${((2 * reader.width) / reader.height).toFixed(3)}))` }}
        >
          <div ref={bookRef} className="mx-auto" />
        </div>
      </div>

      <div className="relative flex flex-wrap items-center justify-center gap-3 px-4 pb-6 pt-2">
        <button type="button" className={btn} onClick={() => goTo(0)} disabled={atStart} aria-label="Back to cover">
          <ChevronsLeft className="w-4 h-4" />
        </button>
        <button type="button" className={btn} onClick={() => flipRef.current?.flipPrev()} disabled={atStart} aria-label="Previous page">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="min-w-[7.5rem] text-center font-mono text-xs tracking-wider text-white/80" aria-live="polite">
          Page {label} / {reader.pages}
        </span>
        <button type="button" className={btn} onClick={() => flipRef.current?.flipNext()} disabled={atEnd} aria-label="Next page">
          <ChevronRight className="w-5 h-5" />
        </button>
        <label className="sr-only" htmlFor="flipbook-contents">Jump to chapter</label>
        <select
          id="flipbook-contents"
          className="h-10 max-w-[15rem] rounded-full border border-white/15 bg-transparent px-4 text-sm text-white/90 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#e7c77a]/60 [&>option]:text-black"
          value={current?.page ?? 1}
          onChange={(e) => goTo(Number(e.target.value) - 1)}
        >
          {reader.contents.map((c) => (
            <option key={c.page} value={c.page}>
              {c.label}
            </option>
          ))}
        </select>
        <button type="button" className={btn} onClick={toggleFullscreen} aria-label={fullscreen ? "Exit full screen" : "Full screen"}>
          {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
