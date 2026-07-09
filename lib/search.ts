import type { Career } from "./types";
import { CAREERS } from "./careers";

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

/** Normalised core of a career title, e.g. "Doctor (Physician)" → "doctor". */
function coreName(c: Career): string {
  return c.title
    .toLowerCase()
    .replace(/\(.*?\)/g, " ")
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Finds careers explicitly named in a free-text message, in the order they
 * appear. Used by the assistant to answer "tell me about X" and "compare X and
 * Y" without any external API. Matching favours whole, distinctive names to
 * avoid false positives.
 */
export function findCareersByName(message: string, limit = 3): Career[] {
  const text = ` ${message.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ")} `;
  const hits: { career: Career; at: number }[] = [];

  for (const c of CAREERS) {
    const core = coreName(c);
    const slugWords = c.slug.replace(/-/g, " ");
    const candidates = new Set<string>([core, slugWords]);
    const first = core.split(" ")[0];
    // A distinctive leading word (e.g. "journalist", "actuary") is enough.
    if (first.length >= 5) candidates.add(first);

    let at = -1;
    for (const cand of candidates) {
      const idx = text.indexOf(` ${cand} `);
      if (idx >= 0 && (at === -1 || idx < at)) at = idx;
    }
    if (at >= 0) hits.push({ career: c, at });
  }

  return hits
    .sort((a, b) => a.at - b.at)
    .slice(0, limit)
    .map((h) => h.career);
}

/** Field weight per career, cached for speed. */
function haystack(c: Career): string {
  return [
    c.title,
    c.tagline,
    c.field,
    c.overview,
    c.interests.join(" "),
    c.skills.join(" "),
    c.subjects.join(" "),
    c.industries.join(" "),
    c.categories.join(" "),
    c.recommendedStream,
  ]
    .join(" ")
    .toLowerCase();
}

/** Live search used by the search bar. Returns ranked careers. */
export function searchCareers(query: string, limit = 8): Career[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tokens = tokenize(q);
  if (tokens.length === 0) return [];

  const scored = CAREERS.map((c) => {
    const title = c.title.toLowerCase();
    const hay = haystack(c);
    let score = 0;

    if (title.startsWith(q)) score += 40;
    if (title.includes(q)) score += 20;

    for (const t of tokens) {
      if (title.includes(t)) score += 8;
      if (c.interests.some((i) => i.includes(t))) score += 6;
      if (c.skills.some((s) => s.toLowerCase().includes(t))) score += 4;
      if (c.subjects.some((s) => s.toLowerCase().includes(t))) score += 4;
      if (c.industries.some((i) => i.toLowerCase().includes(t))) score += 3;
      if (c.field.includes(t)) score += 4;
      if (hay.includes(t)) score += 1;
    }
    return { career: c, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.career);
}

/**
 * A lightweight, on-device "AI" recommender. It reads a natural-language
 * message, detects likes/dislikes and interests, and ranks careers with a
 * transparent explanation. No external API needed — fast and private.
 */
export interface Recommendation {
  career: Career;
  score: number;
  /** 0–100 relevance score for display. */
  match: number;
  reasons: string[];
}

const INTEREST_KEYWORDS: Record<string, string[]> = {
  maths: ["math", "maths", "mathematics", "numbers", "calculus", "algebra"],
  coding: ["coding", "code", "programming", "software", "developer", "computers"],
  ai: ["ai", "artificial intelligence", "machine learning", "ml", "robots ai"],
  space: ["space", "rockets", "astronomy", "stars", "universe", "planets", "cosmos"],
  biology: ["biology", "bio", "living things", "body", "genes", "cells"],
  chemistry: ["chemistry", "chemicals", "reactions", "molecules"],
  healthcare: ["medicine", "healthcare", "health", "doctor", "hospital", "patients", "nursing"],
  "helping people": ["help people", "helping", "serve", "social", "impact", "support"],
  care: ["caring", "care for", "look after", "compassion", "nurture"],
  "problem solving": ["problem solving", "puzzles", "solve", "logic", "challenges"],
  design: ["design", "designing", "ux", "ui", "aesthetic", "visual"],
  art: ["art", "drawing", "painting", "sketch", "illustration"],
  creativity: ["creative", "creativity", "imagination", "original"],
  business: ["business", "startup", "company", "entrepreneur", "management", "commerce"],
  commerce: ["commerce", "commercial", "trade", "accounts", "accounting", "accountancy"],
  money: ["money", "finance", "financial", "rich", "high paying", "high-paying", "salary", "wealth", "banking"],
  markets: ["markets", "stock", "stocks", "shares", "trading", "investing", "investment"],
  economics: ["economics", "economy", "inflation", "gdp", "macro", "microeconomics"],
  strategy: ["strategy", "strategic", "planning ahead", "consulting"],
  leadership: ["leadership", "lead", "leader", "manage people", "in charge"],
  planning: ["planning", "organise", "organize", "organised", "coordinate", "logistics"],
  logistics: ["logistics", "supply chain", "operations", "shipping", "warehouse"],
  risk: ["risk", "risky", "bold", "gamble", "high stakes"],
  communication: ["communication", "talking", "speaking", "presenting", "convince", "persuade"],
  storytelling: ["story", "stories", "storytelling", "writing", "film", "movies", "media"],
  hospitality: ["hospitality", "hotels", "hotel", "guests", "hosting", "events"],
  travel: ["travel", "travelling", "tourism", "explore places"],
  sports: ["sports", "athlete", "fitness", "football", "cricket", "gym"],
  fitness: ["fitness", "nutrition", "diet", "healthy", "wellness"],
  "human behaviour": ["psychology", "mind", "behaviour", "behavior", "emotions"],
  justice: ["justice", "legal", "rights", "debate", "argue", "argument"],
  law: ["law", "lawyer", "advocate", "court", "constitution", "compliance"],
  governance: ["governance", "corporate law", "company law", "regulation", "policy"],
  "public service": ["public service", "ias", "ips", "administration", "civil service", "government job"],
  "current affairs": ["current affairs", "news", "politics", "elections"],
  environment: ["environment", "climate", "nature", "planet", "sustainability", "green"],
  investigation: ["investigation", "forensic", "detective", "evidence", "crime"],
  games: ["games", "gaming", "video games", "game"],
  technology: ["technology", "tech", "gadgets", "innovation"],
  teaching: ["teaching", "teach", "mentor", "educate", "education"],
  "building things": ["build", "building", "make things", "hands-on", "engineering", "construct"],
  data: ["data", "statistics", "analytics", "insights", "spreadsheets"],
  research: ["research", "discover", "experiments", "lab", "scientist"],
  physics: ["physics", "forces", "mechanics"],
};

/** Detects when a student names a preferred stream, boosting that stream. */
const STREAM_KEYWORDS: { stream: Career["recommendedStream"]; words: string[] }[] = [
  { stream: "Commerce", words: ["commerce", "commerce stream", "business studies", "accountancy"] },
  { stream: "Science (PCM)", words: ["pcm", "physics chemistry maths", "engineering stream"] },
  { stream: "Science (PCB)", words: ["pcb", "biology stream", "medical stream", "neet"] },
  { stream: "Humanities", words: ["humanities", "arts stream", "history", "political science"] },
];

const DISLIKE_MARKERS = ["dislike", "don't like", "dont like", "hate", "not into", "avoid", "no ", "without"];

export function extractInterests(message: string): { likes: Set<string>; dislikes: Set<string> } {
  const text = ` ${message.toLowerCase()} `;
  const likes = new Set<string>();
  const dislikes = new Set<string>();

  // Split into clauses so "I love maths but dislike biology" is handled.
  const clauses = text.split(/\bbut\b|,|\.|;/);

  for (const clause of clauses) {
    const negated = DISLIKE_MARKERS.some((m) => clause.includes(m));
    for (const [interest, keywords] of Object.entries(INTEREST_KEYWORDS)) {
      if (keywords.some((k) => clause.includes(k))) {
        if (negated) dislikes.add(interest);
        else likes.add(interest);
      }
    }
  }
  return { likes, dislikes };
}

export function recommendCareers(message: string, limit = 4): Recommendation[] {
  const text = message.toLowerCase();
  const { likes, dislikes } = extractInterests(message);
  const wantsHighPay = /high[- ]?pay|well[- ]?paid|lot of money|rich|highest salary|earn a lot/.test(text);
  const wantsRemote = /remote|work from home|from anywhere/.test(text);
  const wantsCreative = /creative|creativity|artistic/.test(text);
  const wantsStable = /stable|secure|stability|safe job|government job|steady/.test(text);
  const wantsBalance = /work[- ]?life|balance|free time|not too stressful|relaxed/.test(text);

  const preferredStreams = new Set(
    STREAM_KEYWORDS.filter((s) => s.words.some((w) => text.includes(w))).map((s) => s.stream),
  );

  const recs = CAREERS.map((c) => {
    const reasons: string[] = [];
    let score = 0;

    for (const like of likes) {
      if (c.interests.includes(like)) {
        score += 10;
        reasons.push(`matches your interest in ${like}`);
      }
    }
    for (const dislike of dislikes) {
      if (c.interests.includes(dislike)) score -= 12;
    }
    if (preferredStreams.has(c.recommendedStream)) {
      score += 7;
      reasons.push(`fits the ${c.recommendedStream} stream`);
    }
    if (wantsHighPay && c.salary.senior.max >= 80) {
      score += 6;
      reasons.push("strong earning potential");
    }
    if (wantsRemote && c.remoteFriendly) {
      score += 5;
      reasons.push("remote-friendly");
    }
    if (wantsCreative && c.categories.includes("Creative")) {
      score += 5;
      reasons.push("creative work");
    }
    if (wantsStable && (c.demand === "Steady" || c.demand === "High") && c.workLifeBalance >= 3) {
      score += 4;
      reasons.push("stable and secure");
    }
    if (wantsBalance && c.workLifeBalance >= 4) {
      score += 4;
      reasons.push("good work-life balance");
    }

    // Small nudge for high-demand careers when relevance is otherwise tied.
    if (c.demand === "Explosive") score += 1;

    return { career: c, score, reasons: Array.from(new Set(reasons)).slice(0, 3) };
  });

  const filtered = recs.filter((r) => r.score > 0).sort((a, b) => b.score - a.score);

  // Graceful fallback: if nothing matched, surface popular high-demand careers.
  if (filtered.length === 0) {
    return CAREERS.filter((c) => c.demand === "Explosive" || c.demand === "High")
      .slice(0, limit)
      .map((career) => ({
        career,
        score: 0,
        match: 0,
        reasons: ["a popular, future-proof path worth exploring"],
      }));
  }

  const top = filtered.slice(0, limit);
  const maxScore = Math.max(1, top[0].score);
  return top.map((r) => ({
    ...r,
    match: Math.round(55 + (r.score / maxScore) * 44), // 55–99 for matched careers
  }));
}
