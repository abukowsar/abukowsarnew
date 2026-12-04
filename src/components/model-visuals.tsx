"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

const LABELS = ["True", "False", "Misleading", "Unverified"] as const;
const LABEL_BN = ["সত্য", "মিথ্যা", "বিভ্রান্তিকর", "অযাচাইকৃত"];
const LABEL_COLOR = ["#2f9e6b", "#d9534f", "#e08a3c", "#8a93a8"];

/** Example claims for the walkthrough. Scores are illustrative, not model output. */
const CLAIMS = [
  {
    claim: "গরম পানিতে লেবু মিশিয়ে খেলে ক্যান্সার সেরে যায়",
    en: "Drinking lemon in hot water cures cancer",
    evidence: ["Fact-check archive · health claim", "Medical reporting · no clinical basis"],
    scores: [0.04, 0.89, 0.05, 0.02],
  },
  {
    claim: "পদ্মা সেতু ২০২২ সালে যান চলাচলের জন্য খুলে দেওয়া হয়",
    en: "Padma Bridge opened to traffic in 2022",
    evidence: ["News report · June 2022", "Official announcement · opening"],
    scores: [0.93, 0.02, 0.03, 0.02],
  },
  {
    claim: "নতুন নোট এলেই পুরনো সব নোট সঙ্গে সঙ্গে বাতিল হয়ে যাবে",
    en: "All old notes become invalid the moment new notes arrive",
    evidence: ["Fact-check archive · currency rumour", "Central bank notice · phased change"],
    scores: [0.07, 0.18, 0.7, 0.05],
  },
];

/** Claim → evidence → classifier → four-way verdict, cycling through example claims */
export function VerifyDemo({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [stage, setStage] = useState(3); // 0 claim, 1 evidence, 2 classify, 3 verdict

  useEffect(() => {
    if (reduced) {
      setStage(3);
      return;
    }
    setStage(0);
    const t = [
      setTimeout(() => setStage(1), 900),
      setTimeout(() => setStage(2), 2000),
      setTimeout(() => setStage(3), 2800),
      setTimeout(() => setI((n) => (n + 1) % CLAIMS.length), 6800),
    ];
    return () => t.forEach(clearTimeout);
  }, [i, reduced]);

  const c = CLAIMS[i];
  const top = c.scores.indexOf(Math.max(...c.scores));
  const steps = ["Claim", "Retrieve", "XLM-R", "Verdict"];

  return (
    <div className={cn("relative rounded-3xl bg-[#0f1530] text-[#eef0f7] p-6 sm:p-7 overflow-hidden", className)}>
      <div aria-hidden className="absolute -top-24 -right-24 w-72 h-72 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(224,138,60,.22), transparent)" }} />

      {/* pipeline */}
      <ol className="relative flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em]">
        {steps.map((s, n) => (
          <li key={s} className="flex items-center gap-1.5">
            <span className={cn("px-2.5 py-1 rounded-full border transition-colors duration-500", stage >= n ? "border-[#e08a3c] text-[#f3b47a] bg-[#e08a3c]/10" : "border-white/15 text-white/40")}>
              {s}
            </span>
            {n < steps.length - 1 && <span className={cn("h-px w-3 sm:w-5 transition-colors duration-500", stage > n ? "bg-[#e08a3c]" : "bg-white/15")} />}
          </li>
        ))}
      </ol>

      {/* claim */}
      <div className="relative mt-6 rounded-2xl bg-white/[0.06] border border-white/10 p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">Incoming claim</p>
        <p key={i} className="mt-2 text-lg leading-snug animate-in fade-in duration-700" lang="bn">“{c.claim}”</p>
        <p className="mt-1 text-xs text-white/50">{c.en}</p>
      </div>

      {/* evidence */}
      <div className="relative mt-3 grid grid-cols-2 gap-2">
        {c.evidence.map((e, n) => (
          <div
            key={e}
            className={cn("rounded-xl border border-dashed px-3 py-2 text-[11px] leading-snug transition-all duration-500", stage >= 1 ? "border-[#6f8cff]/60 text-[#c9d3ff] opacity-100 translate-y-0" : "border-white/10 text-white/30 opacity-40 translate-y-1")}
            style={{ transitionDelay: `${n * 180}ms` }}
          >
            <span className="font-mono text-[#8ea2ff]">↳ match {n + 1}</span>
            <br />
            {e}
          </div>
        ))}
      </div>

      {/* verdict bars */}
      <div className="relative mt-5 space-y-2">
        {LABELS.map((l, n) => {
          const v = stage >= 3 ? c.scores[n] : 0;
          return (
            <div key={l} className="grid grid-cols-[minmax(0,150px)_1fr_40px] items-center gap-3 text-xs">
              <span className={cn("truncate transition-colors", stage >= 3 && n === top ? "text-white font-semibold" : "text-white/55")}>
                {l} <span lang="bn" className="text-white/40">· {LABEL_BN[n]}</span>
              </span>
              <span className="h-2 rounded-full bg-white/10 overflow-hidden">
                <span className="block h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: `${v * 100}%`, background: LABEL_COLOR[n] }} />
              </span>
              <span className="font-mono text-right text-white/70">{stage >= 3 ? v.toFixed(2) : "--"}</span>
            </div>
          );
        })}
      </div>

      <div className="relative mt-5 flex items-center justify-between gap-3">
        <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold transition-opacity duration-500", stage >= 3 ? "opacity-100" : "opacity-0")} style={{ background: `${LABEL_COLOR[top]}22`, color: LABEL_COLOR[top] }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: LABEL_COLOR[top] }} />
          Verdict: {LABELS[top]}
        </span>
        <span className="text-[10px] text-white/40">Illustrative walkthrough, not live output</span>
      </div>
    </div>
  );
}

const PROMPT = "Summarise in Bangla: Bangla AI helps people write, translate and get answers in their own language.";
const REPLY = "বাংলা এআই মানুষকে নিজের ভাষায় লিখতে, অনুবাদ করতে এবং প্রশ্নের উত্তর পেতে সাহায্য করে।";
/** Illustrative split of one word by a generic multilingual tokenizer vs a Bengali-aware one */
const GENERIC = ["ব", "া", "ং", "ল", "া", "দ", "ে", "শ"];
const TUNED = ["বাংলা", "দেশ"];

/** Bengali reply streaming in word by word, plus a tokenizer comparison */
export function TokenStreamDemo({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const words = REPLY.split(" ");
  const [n, setN] = useState(words.length);

  useEffect(() => {
    if (reduced) {
      setN(words.length);
      return;
    }
    setN(0);
    let k = 0;
    const id = setInterval(() => {
      k += 1;
      if (k <= words.length) setN(k);
      else if (k > words.length + 12) {
        k = 0;
        setN(0);
      }
    }, 260);
    return () => clearInterval(id);
  }, [reduced, words.length]);

  return (
    <div className={cn("relative rounded-3xl bg-[#0f1530] text-[#eef0f7] p-6 sm:p-7 overflow-hidden", className)}>
      <div aria-hidden className="absolute -bottom-28 -left-20 w-80 h-80 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(111,140,255,.22), transparent)" }} />

      <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
        <span>bangla-llm · chat</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2f9e6b] animate-pulse" /> generating
        </span>
      </div>

      <div className="relative mt-5 ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#e08a3c]/15 border border-[#e08a3c]/30 px-4 py-3 text-sm text-[#f6d9bd]">
        {PROMPT}
      </div>

      <div className="relative mt-3 max-w-[92%] rounded-2xl rounded-bl-sm bg-white/[0.06] border border-white/10 px-4 py-3 min-h-[92px]">
        <p className="text-lg leading-relaxed" lang="bn" aria-label={REPLY}>
          {words.slice(0, n).map((w, k) => (
            <span key={k} className="animate-in fade-in duration-300">
              {w}{" "}
            </span>
          ))}
          {n < words.length && <span className="inline-block w-2 h-5 align-middle bg-[#8ea2ff] animate-pulse" />}
        </p>
      </div>

      <div className="relative mt-6 rounded-2xl border border-white/10 p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">Tokenizing “বাংলাদেশ”</p>
        <div className="mt-3 grid gap-3 text-xs">
          <div>
            <p className="text-white/55 mb-1.5">Generic multilingual tokenizer</p>
            <div className="flex flex-wrap gap-1">
              {GENERIC.map((t, k) => (
                <span key={k} lang="bn" className="px-2 py-1 rounded-md bg-white/10 text-white/75 font-mono">{t}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-white/55 mb-1.5">Bengali-aware tokenizer</p>
            <div className="flex flex-wrap gap-1">
              {TUNED.map((t, k) => (
                <span key={k} lang="bn" className="px-3 py-1 rounded-md bg-[#6f8cff]/25 text-[#dfe5ff] font-mono">{t}</span>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-3 text-[10px] text-white/40">Illustrative: fewer pieces per word means lower cost and more fluent output.</p>
      </div>
    </div>
  );
}

export function ModelVisual({ slug, className }: { slug: string; className?: string }) {
  return slug === "bangla-llm" ? <TokenStreamDemo className={className} /> : <VerifyDemo className={className} />;
}
