import type { Metadata } from "next";
import { Suspense } from "react";
import { CareersBrowser } from "@/components/careers/CareersBrowser";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Explore Careers",
  description:
    "Search and filter dozens of careers by interest, subject, field, salary and demand.",
};

export default function CareersPage() {
  return (
    <div className="pt-28">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Browse everything</span>
          <h1 className="section-title mt-5">
            Find the career
            <span className="text-gradient"> that fits you.</span>
          </h1>
          <p className="mt-4 text-lg text-ink-soft">
            Filter by what you love, the subjects you enjoy, salary, demand and more.
          </p>
        </Reveal>

        <div className="mt-10">
          <Suspense fallback={<div className="h-40" />}>
            <CareersBrowser />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
