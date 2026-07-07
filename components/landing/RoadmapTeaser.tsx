"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  { stage: "Grade 6–8", title: "Spark curiosity", accent: "#7c6cff" },
  { stage: "Grade 9–10", title: "Start doing", accent: "#5b8cff" },
  { stage: "After Class 10", title: "Choose your stream", accent: "#3ce0e0" },
  { stage: "Class 11–12", title: "Go deep", accent: "#4ade80" },
  { stage: "Entrance Exams", title: "Earn your seat", accent: "#ffb454" },
  { stage: "College", title: "Specialise", accent: "#ff8f6b" },
  { stage: "First Job", title: "Enter the field", accent: "#ff5fa2" },
];

export function RoadmapTeaser() {
  return (
    <section className="relative py-24">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow">Your journey, mapped</span>
          <h2 className="section-title mt-5">
            From a classroom in Grade 6
            <br />
            <span className="text-gradient">to your dream career.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Every career comes with a clear, animated roadmap. You&apos;ll always know the next
            step — which subjects to pick, which exams matter, and what to build along the way.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-ink-soft">
            {[
              "Personalised guidance for each grade",
              "Stream selection made simple",
              "Real exams, colleges and certifications",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-green/20 text-accent-green">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-accent-cyan to-accent-pink opacity-40" />
          <div className="space-y-3">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.stage}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass flex items-center gap-4 rounded-2xl p-3.5"
              >
                <span
                  className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-bg"
                  style={{ background: s.accent }}
                >
                  {i + 1}
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-ink-faint">{s.stage}</p>
                  <p className="font-semibold text-ink">{s.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
