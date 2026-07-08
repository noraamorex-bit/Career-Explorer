import type { Metadata } from "next";
import { AptitudeTest } from "@/components/aptitude/AptitudeTest";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Career Aptitude Test",
  description:
    "A detailed, 15-question career aptitude test that reveals your work-style strengths, ideal stream and best-matched careers — instant, private and free.",
};

export default function AptitudePage() {
  return (
    <div className="pt-28 pb-24">
      <div className="container-page">
        <Reveal className="mb-10 text-center">
          <span className="eyebrow mx-auto">Career Aptitude Test</span>
          <h1 className="section-title mt-5">
            Discover the careers
            <span className="text-gradient"> that fit you.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">
            A detailed aptitude test built for Grades 6–12. Understand your strengths, find your
            stream, and get matched to real careers — in just a few minutes.
          </p>
        </Reveal>
        <AptitudeTest />
      </div>
    </div>
  );
}
