"use client";

import { CAREERS } from "@/lib/careers";
import { CareerCard } from "@/components/ui/CareerCard";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";

export function PopularCareers() {
  const featured = [...CAREERS]
    .filter((c) => c.demand === "Explosive" || c.demand === "High")
    .slice(0, 8);

  return (
    <section className="relative py-24">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <span className="eyebrow">Trending now</span>
            <h2 className="section-title mt-5">
              Careers students
              <br />
              <span className="text-gradient">can&apos;t stop exploring.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/careers" className="btn btn-ghost">
              View all careers
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((c, i) => (
            <CareerCard key={c.slug} career={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
