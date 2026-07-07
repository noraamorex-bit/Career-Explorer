import type { DemandLevel } from "./types";

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Format an INR-lakh figure into a readable label (₹8L, ₹1.2Cr). */
export function formatLakh(value: number): string {
  if (value >= 100) {
    const cr = value / 100;
    return `₹${cr % 1 === 0 ? cr : cr.toFixed(1)}Cr`;
  }
  return `₹${value % 1 === 0 ? value : value.toFixed(1)}L`;
}

export function salaryRange(min: number, max: number): string {
  return `${formatLakh(min)} – ${formatLakh(max)}`;
}

export const DEMAND_META: Record<DemandLevel, { color: string; value: number; label: string }> = {
  Emerging: { color: "#ffb454", value: 55, label: "Emerging" },
  Steady: { color: "#3ce0e0", value: 68, label: "Steady" },
  High: { color: "#7c6cff", value: 84, label: "High" },
  Explosive: { color: "#4ade80", value: 97, label: "Explosive" },
};

export function difficultyLabel(d: number): string {
  return ["", "Accessible", "Moderate", "Challenging", "Demanding", "Elite"][d] ?? "Moderate";
}

export function balanceLabel(b: number): string {
  return ["", "Intense", "Busy", "Balanced", "Comfortable", "Very flexible"][b] ?? "Balanced";
}

export function slugToTitle(slug: string): string {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
