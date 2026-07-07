import type { Career } from "./types";
import { CAREERS } from "./careers";

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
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
  reasons: string[];
}

const INTEREST_KEYWORDS: Record<string, string[]> = {
  maths: ["math", "maths", "mathematics", "numbers", "calculus", "algebra"],
  coding: ["coding", "code", "programming", "software", "developer", "computers"],
  ai: ["ai", "artificial intelligence", "machine learning", "ml", "robots ai"],
  space: ["space", "rockets", "astronomy", "stars", "universe", "planets", "cosmos"],
  biology: ["biology", "bio", "living things", "medicine", "body", "genes"],
  "helping people": ["help people", "helping", "care", "serve", "social", "impact"],
  "problem solving": ["problem solving", "puzzles", "solve", "logic", "challenges"],
  design: ["design", "designing", "ux", "ui", "aesthetic", "visual"],
  art: ["art", "drawing", "painting", "creative", "creativity", "aesthetic"],
  business: ["business", "startup", "company", "entrepreneur", "money", "management"],
  money: ["money", "finance", "rich", "high paying", "high-paying", "salary", "wealth"],
  storytelling: ["story", "stories", "storytelling", "writing", "film", "movies"],
  sports: ["sports", "athlete", "fitness", "games physical", "football", "cricket"],
  "human behaviour": ["psychology", "mind", "behaviour", "behavior", "emotions", "people"],
  justice: ["law", "justice", "legal", "rights", "debate", "argue"],
  "public service": ["government", "public service", "ias", "ips", "administration", "policy"],
  environment: ["environment", "climate", "nature", "planet", "sustainability", "green"],
  games: ["games", "gaming", "video games", "game"],
  technology: ["technology", "tech", "gadgets", "innovation"],
  teaching: ["teaching", "teach", "mentor", "educate", "education"],
  "building things": ["build", "building", "make things", "create", "hands-on", "engineering"],
  data: ["data", "statistics", "analytics", "insights"],
  physics: ["physics", "forces", "mechanics"],
};

const DISLIKE_MARKERS = ["dislike", "don't like", "dont like", "hate", "not into", "avoid", "no ", "without"];

function extractInterests(message: string): { likes: Set<string>; dislikes: Set<string> } {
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
  const { likes, dislikes } = extractInterests(message);
  const wantsHighPay = /high[- ]?pay|well[- ]?paid|lot of money|rich|highest salary/.test(
    message.toLowerCase(),
  );
  const wantsRemote = /remote|work from home|from anywhere/.test(message.toLowerCase());
  const wantsCreative = /creative|creativity|artistic/.test(message.toLowerCase());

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
      if (c.interests.includes(dislike)) {
        score -= 12;
      }
    }
    if (wantsHighPay && c.salary.senior.max >= 90) {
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
        reasons: ["a popular, future-proof path worth exploring"],
      }));
  }

  return filtered.slice(0, limit);
}
