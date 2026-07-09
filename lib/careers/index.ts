import type { Career, FieldId } from "../types";
import { TECH_CAREERS } from "./tech";
import { SCIENCE_CAREERS } from "./science";
import { SCIENCE2_CAREERS } from "./science2";
import { BUSINESS_CAREERS } from "./business";
import { COMMERCE_CAREERS } from "./commerce";
import { HUMANITIES_CAREERS } from "./humanities";
import { CREATIVE_CAREERS } from "./creative";
import { MODERN_CAREERS } from "./modern";

export const CAREERS: Career[] = [
  ...TECH_CAREERS,
  ...SCIENCE_CAREERS,
  ...SCIENCE2_CAREERS,
  ...BUSINESS_CAREERS,
  ...COMMERCE_CAREERS,
  ...HUMANITIES_CAREERS,
  ...CREATIVE_CAREERS,
  ...MODERN_CAREERS,
].sort((a, b) => a.title.localeCompare(b.title));

const CAREER_MAP: Record<string, Career> = CAREERS.reduce(
  (acc, c) => {
    acc[c.slug] = c;
    return acc;
  },
  {} as Record<string, Career>,
);

export function getCareer(slug: string): Career | undefined {
  return CAREER_MAP[slug];
}

export function getCareersByField(field: FieldId): Career[] {
  return CAREERS.filter((c) => c.field === field);
}

export function relatedCareers(career: Career, limit = 4): Career[] {
  const scored = CAREERS.filter((c) => c.slug !== career.slug).map((c) => {
    let score = 0;
    if (c.field === career.field) score += 5;
    score += c.interests.filter((i) => career.interests.includes(i)).length * 2;
    score += c.categories.filter((cat) => career.categories.includes(cat)).length;
    return { career: c, score };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.career);
}

/** Every unique interest tag across the dataset, for search & filters. */
export const ALL_INTERESTS: string[] = Array.from(
  new Set(CAREERS.flatMap((c) => c.interests)),
).sort();

export const ALL_SKILLS: string[] = Array.from(
  new Set(CAREERS.flatMap((c) => c.skills)),
).sort();

export const ALL_INDUSTRIES: string[] = Array.from(
  new Set(CAREERS.flatMap((c) => c.industries)),
).sort();
