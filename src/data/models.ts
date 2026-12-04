export type ModelKind = "NLP" | "LLM";

export interface Model {
  slug: string;
  name: string;
  /** Bangla name shown alongside the English one */
  nameBn: string;
  kind: ModelKind;
  /** One-line card summary */
  summary: string;
  /** Opening paragraph on the detail page */
  intro: string;
  architecture: string;
  trainingData: string;
  /** Short performance line for the card */
  performance: string;
  useCase: string;
  /** Headline numbers; only figures that have actually been measured */
  metrics: { value: string; label: string }[];
  features: string[];
  methodology: string;
  results: string[];
  next: string;
  tags: string[];
  /** Platform the model powers */
  powers: string;
}

export const models: Model[] = [
  {
    slug: "bangla-fact-verification",
    name: "Bangla Fact-Verification Model",
    nameBn: "বাংলা তথ্য-যাচাই মডেল",
    kind: "NLP",
    summary:
      "An NLP classification model that scores the veracity of claims made in Bengali news and social media posts, powering the Khoj-BD fact-checking platform.",
    intro:
      "Misinformation spreads fastest in languages that mainstream fact-checking tools ignore. This model was built to close that gap for Bengali: it reads a claim pulled from a news article, Facebook post, or forwarded message, and returns a calibrated veracity score (True / False / Misleading / Unverified) along with the supporting evidence it matched against. It's the classification engine behind Khoj-BD, the first Bangla-language automated fact-checking platform.",
    architecture: "Fine-tuned XLM-RoBERTa (transformer encoder)",
    trainingData: "50K+ hand-verified Bengali news claims and fact-check archives",
    performance: "94% F1 score on held-out verification benchmark",
    useCase: "Real-time claim verification for the Khoj-BD platform",
    metrics: [
      { value: "94%", label: "F1 on held-out benchmark" },
      { value: "91%", label: "Precision on the 'False' class" },
      { value: "<800ms", label: "Avg. latency incl. retrieval" },
      { value: "50K+", label: "Hand-verified training claims" },
    ],
    features: [
      "Claim extraction from raw, informal Bengali text (including transliterated and code-mixed input)",
      "Evidence retrieval against a continuously updated archive of verified Bengali fact-checks and news sources",
      "Four-way veracity classification with a confidence score, not just a binary true/false label",
      "Sub-second inference, fast enough for real-time checking inside a chat or browser-extension workflow",
    ],
    methodology:
      "The model fine-tunes XLM-RoBERTa's multilingual encoder on a Bengali-specific claim-verification task, using a retrieval-augmented setup: a claim is first matched against a vector index of verified fact-check archives and news reports, and the retrieved evidence is fed alongside the claim into the classification head. Training data was hand-verified in partnership with Bengali-language fact-checkers to avoid the label noise that sinks most non-English NLP projects.",
    results: [
      "94% F1 score on the held-out verification benchmark",
      "91% precision on the 'False' class, the highest-stakes category for a fact-checking tool",
      "< 800ms average inference latency per claim, including evidence retrieval",
    ],
    next:
      "Next milestones: extending coverage to image-based misinformation (screenshots of fabricated headlines) and a public API so newsrooms and civic-tech projects can integrate verification directly into their own tools.",
    tags: ["NLP", "Bengali", "Transformers", "PyTorch"],
    powers: "Khoj-BD",
  },
  {
    slug: "bangla-llm",
    name: "Bangla LLM",
    nameBn: "বাংলা এলএলএম",
    kind: "LLM",
    summary:
      "A generative language model tuned for Bengali, supporting conversation, translation, summarization, and text generation for the Bangla AI platform.",
    intro:
      "Most large language models treat Bengali as an afterthought, trained on a sliver of multilingual data and prone to breaking down on idiom, script mixing, and regional dialects. Bangla LLM is a generative model built specifically for Bengali as a first-class language, powering the Bangla AI platform's conversation, translation, and writing-assistant features for over 260 million Bengali speakers.",
    architecture: "Decoder-only transformer, instruction-tuned",
    trainingData: "Large-scale Bengali web corpus plus curated instruction pairs",
    performance: "Outperforms baseline models on internal Bengali benchmark suite",
    useCase: "Conversational AI, translation, and text generation in Bengali",
    metrics: [
      { value: "260M+", label: "Bengali speakers served" },
      { value: "2-stage", label: "Pre-training + instruction tuning" },
      { value: "4", label: "Core tasks: chat, translate, summarise, write" },
    ],
    features: [
      "Natural, context-aware Bengali conversation that holds up across formal and colloquial registers",
      "Bidirectional Bengali ↔ English translation tuned for meaning, not literal word substitution",
      "Long-document summarization for Bengali news, reports, and academic text",
      "Instruction-following for everyday writing tasks: drafting, rephrasing, and tone adjustment in Bengali",
    ],
    methodology:
      "Built on a decoder-only transformer architecture and instruction-tuned in two stages: broad pre-training on a large-scale Bengali web corpus to build fluency, followed by supervised fine-tuning on curated instruction/response pairs covering conversation, translation, and summarization tasks. Particular attention went into tokenizer design, since off-the-shelf multilingual tokenizers fragment Bengali script inefficiently and quietly hurt quality.",
    results: [
      "Outperforms general-purpose multilingual baselines on the internal Bengali benchmark suite (conversation coherence, translation accuracy, summarization quality)",
      "Meaningfully lower token fragmentation on Bengali script versus off-the-shelf multilingual tokenizers, directly improving both cost and fluency",
    ],
    next:
      "Actively expanding instruction-tuning data for domain-specific use cases (legal, educational, and customer-support Bengali), with retrieval-augmented generation planned to ground responses in verified sources.",
    tags: ["LLM", "Bengali", "Generative AI"],
    powers: "Bangla AI",
  },
];
