import { Hero } from "@/components/landing/Hero";
import { FieldsShowcase } from "@/components/landing/FieldsShowcase";
import { Features } from "@/components/landing/Features";
import { RoadmapTeaser } from "@/components/landing/RoadmapTeaser";
import { PopularCareers } from "@/components/landing/PopularCareers";
import { FinalCTA } from "@/components/landing/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FieldsShowcase />
      <Features />
      <RoadmapTeaser />
      <PopularCareers />
      <FinalCTA />
    </>
  );
}
