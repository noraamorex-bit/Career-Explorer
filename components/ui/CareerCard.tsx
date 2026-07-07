"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Career } from "@/lib/types";
import { getField } from "@/lib/fields";
import { salaryRange, DEMAND_META } from "@/lib/utils";

export function CareerCard({ career, index = 0 }: { career: Career; index?: number }) {
  const field = getField(career.field);
  const demand = DEMAND_META[career.demand];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3), ease: [0.2, 0.8, 0.2, 1] }}
    >
      <Link href={`/career/${career.slug}`} className="group block h-full">
        <div className="card relative h-full overflow-hidden p-5">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
            style={{ background: `radial-gradient(circle, ${field.accent}, transparent 70%)` }}
          />
          <div className="relative flex items-start justify-between gap-3">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl transition-transform duration-500 group-hover:scale-110"
              style={{ background: `${field.accent}1f`, border: `1px solid ${field.accent}33` }}
            >
              {field.icon}
            </span>
            <span
              className="chip"
              style={{ borderColor: `${demand.color}44`, color: demand.color }}
            >
              {career.demand}
            </span>
          </div>

          <h3 className="relative mt-4 font-display text-lg font-bold leading-tight text-ink">
            {career.title}
          </h3>
          <p className="relative mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-soft">
            {career.tagline}
          </p>

          <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
            <span className="text-ink-faint">{field.name}</span>
            <span className="font-semibold text-ink">
              {salaryRange(career.salary.mid.min, career.salary.mid.max)}
            </span>
          </div>

          <span
            className="absolute bottom-4 right-4 flex h-8 w-8 translate-x-2 items-center justify-center rounded-full bg-white/5 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14m0 0-5-5m5 5-5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
