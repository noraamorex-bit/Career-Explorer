import type { Metadata } from "next";
import { CompareView } from "@/components/compare/CompareView";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Compare Careers",
  description:
    "Compare careers side by side — salary, difficulty, demand, work-life balance and years of study.",
};

export default function ComparePage() {
  return (
    <div className="pt-28">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Decide with data</span>
          <h1 className="section-title mt-5">
            Compare careers
            <span className="text-gradient"> side by side.</span>
          </h1>
          <p className="mt-4 text-lg text-ink-soft">
            Weigh salary, demand, difficulty and balance to see which path really fits you.
          </p>
        </Reveal>
        <CompareView />
      </div>
    </div>
  );
}
