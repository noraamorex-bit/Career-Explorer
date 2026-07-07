/**
 * Core domain types for Career Explorer.
 * The data is intentionally structured so new careers and fields can be
 * added without touching UI code.
 */

export type Stream =
  | "Science (PCM)"
  | "Science (PCB)"
  | "Science (PCMB)"
  | "Commerce"
  | "Humanities"
  | "Any Stream"
  | "Vocational";

export type DemandLevel = "Emerging" | "Steady" | "High" | "Explosive";

export type FieldId =
  | "engineering"
  | "medicine"
  | "business"
  | "law"
  | "design"
  | "ai"
  | "space"
  | "finance"
  | "psychology"
  | "architecture"
  | "sports"
  | "research"
  | "government"
  | "education"
  | "media"
  | "entrepreneurship"
  | "environment";

export interface Field {
  id: FieldId;
  name: string;
  tagline: string;
  /** Two-stop gradient used across the field's visual identity. */
  gradient: [string, string];
  accent: string;
  icon: string;
  /** Loose semantic links to related fields, drives the universe graph. */
  related: FieldId[];
}

export interface RoadmapStage {
  stage: string;
  title: string;
  detail: string;
}

export interface SalaryBand {
  label: string;
  /** Annual figures in INR lakhs (₹ L) for consistency across comparisons. */
  min: number;
  max: number;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface Career {
  slug: string;
  title: string;
  field: FieldId;
  /** One-line hook shown on cards. */
  tagline: string;
  /** 2–3 sentence overview. */
  overview: string;
  /** Bullet points: what they actually do day to day. */
  whatTheyDo: string[];
  skills: string[];
  /** School subjects to focus on. */
  subjects: string[];
  recommendedStream: Stream;
  /** Interest tags used for search, filters and the AI assistant. */
  interests: string[];
  categories: CategoryTag[];
  demand: DemandLevel;
  remoteFriendly: boolean;
  /** 1 (accessible) – 5 (extremely demanding). */
  difficulty: number;
  /** Typical years of higher study after Class 12. */
  yearsOfStudy: number;
  /** 1 (intense) – 5 (very balanced). */
  workLifeBalance: number;
  salary: {
    entry: SalaryBand;
    mid: SalaryBand;
    senior: SalaryBand;
  };
  industries: string[];
  workEnvironment: string[];
  higherEducation: string[];
  topColleges: string[];
  entranceExams: string[];
  certifications: string[];
  competitions: string[];
  projects: string[];
  famousPeople: { name: string; note: string }[];
  roadmap: RoadmapStage[];
  faqs: FAQ[];
}

export type CategoryTag =
  | "Science"
  | "Commerce"
  | "Humanities"
  | "Creative"
  | "Technology"
  | "Government"
  | "Business"
  | "Healthcare"
  | "Research";
