"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CAREERS, getCareer } from "@/lib/careers";
import { getField } from "@/lib/fields";
import { useCompare } from "@/lib/useCompare";
import {
  salaryRange,
  DEMAND_META,
  difficultyLabel,
  balanceLabel,
} from "@/lib/utils";
import type { Career } from "@/lib/types";

const SERIES = ["#7c6cff", "#3ce0e0", "#ff5fa2", "#ffb454"];

export function CompareView() {
  const { slugs, ready, remove, add, clear, full } = useCompare();
  const [pickerOpen, setPickerOpen] = useState(false);

  const careers = useMemo(
    () => slugs.map((s) => getCareer(s)).filter((c): c is Career => Boolean(c)),
    [slugs],
  );

  if (!ready) return <div className="h-64" />;

  if (careers.length === 0) {
    return (
      <div className="glass mt-8 rounded-3xl p-10 text-center sm:p-16">
        <span className="text-5xl">⚖️</span>
        <h2 className="mt-5 font-display text-2xl font-bold">Nothing to compare yet</h2>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">
          Add careers to compare their salary, difficulty, demand and more side by side.
        </p>
        <button onClick={() => setPickerOpen(true)} className="btn btn-primary mt-6">
          + Add careers
        </button>
        <CareerPicker
          open={pickerOpen}
          onClose={() => setPickerOpen(false)}
          onPick={add}
          selected={slugs}
          full={full}
        />
      </div>
    );
  }

  const metrics: { label: string; get: (c: Career) => number; format: (c: Career) => string; higherBetter: boolean }[] = [
    {
      label: "Senior salary potential",
      get: (c) => c.salary.senior.max,
      format: (c) => salaryRange(c.salary.senior.min, c.salary.senior.max),
      higherBetter: true,
    },
    {
      label: "Future demand",
      get: (c) => DEMAND_META[c.demand].value,
      format: (c) => c.demand,
      higherBetter: true,
    },
    {
      label: "Work–life balance",
      get: (c) => c.workLifeBalance * 20,
      format: (c) => balanceLabel(c.workLifeBalance),
      higherBetter: true,
    },
    {
      label: "Ease (lower difficulty)",
      get: (c) => (6 - c.difficulty) * 20,
      format: (c) => difficultyLabel(c.difficulty),
      higherBetter: true,
    },
    {
      label: "Quick to start (less study)",
      get: (c) => Math.max(0, 100 - c.yearsOfStudy * 12),
      format: (c) => (c.yearsOfStudy === 0 ? "Flexible" : `${c.yearsOfStudy} yrs study`),
      higherBetter: true,
    },
  ];

  return (
    <div className="mt-8">
      {/* Career column headers */}
      <div className="flex flex-wrap items-center gap-3">
        {careers.map((c, i) => {
          const field = getField(c.field);
          return (
            <motion.div
              key={c.slug}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass flex items-center gap-2 rounded-full py-1.5 pl-2 pr-3"
            >
              <span className="h-3 w-3 rounded-full" style={{ background: SERIES[i] }} />
              <span className="text-lg">{field.icon}</span>
              <Link href={`/career/${c.slug}`} className="text-sm font-semibold hover:underline">
                {c.title}
              </Link>
              <button onClick={() => remove(c.slug)} className="ml-1 text-ink-faint hover:text-ink" aria-label={`Remove ${c.title}`}>
                ✕
              </button>
            </motion.div>
          );
        })}
        {careers.length < 4 && (
          <button onClick={() => setPickerOpen(true)} className="chip transition hover:border-white/30 hover:text-ink">
            + Add career
          </button>
        )}
        <button onClick={clear} className="ml-auto text-sm text-ink-faint underline hover:text-ink">
          Clear all
        </button>
      </div>

      {/* Metric comparison bars */}
      <div className="mt-8 space-y-6">
        {metrics.map((m) => {
          const peak = Math.max(...careers.map((c) => m.get(c)), 1);
          const bestIdx = careers.reduce(
            (best, c, idx) => (m.get(c) > m.get(careers[best]) ? idx : best),
            0,
          );
          return (
            <div key={m.label} className="card p-5">
              <p className="text-sm font-semibold text-ink">{m.label}</p>
              <div className="mt-4 space-y-3">
                {careers.map((c, i) => (
                  <div key={c.slug} className="flex items-center gap-3">
                    <span className="w-28 shrink-0 truncate text-xs text-ink-soft sm:w-40">{c.title}</span>
                    <div className="relative h-6 flex-1 overflow-hidden rounded-full bg-white/8">
                      <motion.div
                        className="flex h-full items-center justify-end rounded-full pr-2"
                        style={{ background: `linear-gradient(90deg, ${SERIES[i]}55, ${SERIES[i]})` }}
                        initial={{ width: 0 }}
                        animate={{ width: `${(m.get(c) / peak) * 100}%` }}
                        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                      >
                        {i === bestIdx && <span className="text-[10px]">⭐</span>}
                      </motion.div>
                    </div>
                    <span className="w-24 shrink-0 text-right text-xs font-medium text-ink sm:w-28">
                      {m.format(c)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail table */}
      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[560px] border-separate border-spacing-y-2 text-sm">
          <thead>
            <tr>
              <th className="w-40 px-3 text-left text-xs uppercase tracking-wider text-ink-faint">Attribute</th>
              {careers.map((c, i) => (
                <th key={c.slug} className="px-3 text-left">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: SERIES[i] }} />
                    <span className="font-semibold text-ink">{c.title}</span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <TableRow label="Field" careers={careers} render={(c) => getField(c.field).name} />
            <TableRow label="Stream after 10th" careers={careers} render={(c) => c.recommendedStream} />
            <TableRow label="Entry salary" careers={careers} render={(c) => salaryRange(c.salary.entry.min, c.salary.entry.max)} />
            <TableRow label="Years of study" careers={careers} render={(c) => (c.yearsOfStudy === 0 ? "Flexible" : `${c.yearsOfStudy} yrs`)} />
            <TableRow label="Remote-friendly" careers={careers} render={(c) => (c.remoteFriendly ? "Yes" : "No")} />
            <TableRow label="Top skills" careers={careers} render={(c) => c.skills.slice(0, 3).join(", ")} />
          </tbody>
        </table>
      </div>

      <CareerPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onPick={add}
        selected={slugs}
        full={full}
      />
    </div>
  );
}

function TableRow({
  label,
  careers,
  render,
}: {
  label: string;
  careers: Career[];
  render: (c: Career) => string;
}) {
  return (
    <tr>
      <td className="rounded-l-xl bg-white/5 px-3 py-3 text-xs uppercase tracking-wider text-ink-faint">
        {label}
      </td>
      {careers.map((c, i) => (
        <td
          key={c.slug}
          className={`bg-white/5 px-3 py-3 text-ink ${i === careers.length - 1 ? "rounded-r-xl" : ""}`}
        >
          {render(c)}
        </td>
      ))}
    </tr>
  );
}

function CareerPicker({
  open,
  onClose,
  onPick,
  selected,
  full,
}: {
  open: boolean;
  onClose: () => void;
  onPick: (slug: string) => void;
  selected: string[];
  full: boolean;
}) {
  const [q, setQ] = useState("");
  const list = CAREERS.filter(
    (c) => !selected.includes(c.slug) && c.title.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
          <motion.div
            className="glass relative w-full max-w-lg overflow-hidden rounded-3xl text-left"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
          >
            <div className="border-b border-white/10 p-4">
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search a career to add…"
                className="w-full bg-transparent text-lg outline-none placeholder:text-ink-faint"
              />
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {full ? (
                <p className="p-6 text-center text-sm text-ink-soft">You can compare up to 4 careers. Remove one to add another.</p>
              ) : (
                list.map((c) => {
                  const field = getField(c.field);
                  return (
                    <button
                      key={c.slug}
                      onClick={() => {
                        onPick(c.slug);
                        onClose();
                      }}
                      className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition hover:bg-white/10"
                    >
                      <span className="text-lg">{field.icon}</span>
                      <span className="font-medium text-ink">{c.title}</span>
                      <span className="ml-auto text-xs text-ink-faint">{field.name}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
