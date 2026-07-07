"use client";

import { motion } from "framer-motion";

/** A labelled progress meter. value is 0–100. */
export function Meter({
  label,
  value,
  color = "#7c6cff",
  caption,
}: {
  label: string;
  value: number;
  color?: string;
  caption?: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium text-ink">{label}</span>
        {caption && <span className="text-xs text-ink-faint">{caption}</span>}
      </div>
      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/8">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
          initial={{ width: 0 }}
          whileInView={{ width: `${Math.max(0, Math.min(100, value))}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </div>
    </div>
  );
}

/** Rating shown as dots (e.g. difficulty 1–5). */
export function DotRating({
  value,
  max = 5,
  color = "#7c6cff",
}: {
  value: number;
  max?: number;
  color?: string;
}) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: max }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, type: "spring", stiffness: 400, damping: 20 }}
          className="h-2.5 w-2.5 rounded-full"
          style={{ background: i < value ? color : "rgba(255,255,255,0.12)" }}
        />
      ))}
    </div>
  );
}

/** Circular gauge, value 0–100. */
export function Gauge({
  value,
  label,
  color = "#4ade80",
  size = 120,
}: {
  value: number;
  label: string;
  color?: string;
  size?: number;
}) {
  const r = size / 2 - 10;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
          style={{ filter: `drop-shadow(0 0 6px ${color}88)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-2xl font-bold text-ink">{Math.round(value)}</span>
        <span className="text-[10px] uppercase tracking-wider text-ink-faint">{label}</span>
      </div>
    </div>
  );
}

interface SalaryDatum {
  label: string;
  min: number;
  max: number;
}

/** Grouped salary bars scaled to a shared max. */
export function SalaryBars({ data, color = "#4ade80" }: { data: SalaryDatum[]; color?: string }) {
  const peak = Math.max(...data.map((d) => d.max));
  return (
    <div className="space-y-4">
      {data.map((d) => (
        <div key={d.label}>
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-ink-soft">{d.label}</span>
            <span className="font-semibold text-ink">
              ₹{d.min}L – ₹{d.max >= 100 ? `${(d.max / 100).toFixed(1)}Cr` : `${d.max}L`}
            </span>
          </div>
          <div className="relative mt-2 h-3 w-full overflow-hidden rounded-full bg-white/8">
            <motion.div
              className="absolute h-full rounded-full"
              style={{
                left: `${(d.min / peak) * 100}%`,
                background: `linear-gradient(90deg, ${color}66, ${color})`,
              }}
              initial={{ width: 0 }}
              whileInView={{ width: `${((d.max - d.min) / peak) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
