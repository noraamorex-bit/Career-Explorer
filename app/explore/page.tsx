import type { Metadata } from "next";
import { CareerUniverse } from "@/components/universe/CareerUniverse";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Career Universe",
  description:
    "Explore an interactive, living map of 17 career fields and the paths inside them. Zoom, pan and discover.",
};

export default function ExplorePage() {
  return (
    <div className="pt-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mx-auto">The Career Universe</span>
          <h1 className="section-title mt-5">
            A living map of
            <span className="text-gradient"> every path.</span>
          </h1>
          <p className="mt-4 text-lg text-ink-soft">
            Each glowing node is a field. Tap one to reveal the careers orbiting it, then dive into
            any that spark your curiosity.
          </p>
        </Reveal>

        <div className="mt-10">
          <CareerUniverse />
        </div>
      </div>
    </div>
  );
}
