import { Hero } from "@/components/landing/Hero";
import { FieldsShowcase } from "@/components/landing/FieldsShowcase";
import { Features } from "@/components/landing/Features";
import { AptitudeTeaser } from "@/components/landing/AptitudeTeaser";
import { RoadmapTeaser } from "@/components/landing/RoadmapTeaser";
import { PopularCareers } from "@/components/landing/PopularCareers";
import { FinalCTA } from "@/components/landing/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FieldsShowcase />
      <Features />
      <AptitudeTeaser />
      <RoadmapTeaser />
      <PopularCareers />
      <FinalCTA />
    </>
  );
}
