"use client";

import { motion } from "framer-motion";
import type { RoadmapStage } from "@/lib/types";

const ACCENTS = [
  "#7c6cff",
  "#6a7cff",
  "#5b8cff",
  "#3ce0e0",
  "#4ade80",
  "#a6e05a",
  "#ffb454",
  "#ff8f6b",
  "#ff5fa2",
  "#c96cff",
];

export function Roadmap({ stages }: { stages: RoadmapStage[] }) {
  return (
    <div className="relative pl-2">
      {/* Vertical spine */}
      <div className="absolute bottom-4 left-[22px] top-4 w-0.5 bg-gradient-to-b from-accent via-accent-cyan to-accent-pink opacity-40" />

      <div className="space-y-3">
        {stages.map((s, i) => {
          const color = ACCENTS[i % ACCENTS.length];
          return (
            <motion.div
              key={s.stage}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.35) }}
              className="relative flex items-stretch gap-4"
            >
              <div className="relative z-10 flex w-10 shrink-0 justify-center pt-4">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-bg"
                  style={{ background: color, boxShadow: `0 0 22px -4px ${color}` }}
                >
                  {i + 1}
                </span>
              </div>
              <div className="card flex-1 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color }}>
                  {s.stage}
                </p>
                <h4 className="mt-1 font-display text-base font-bold text-ink">{s.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.detail}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
