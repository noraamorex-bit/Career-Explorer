"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CAREERS } from "@/lib/careers";
import { FIELDS } from "@/lib/fields";
import { searchCareers } from "@/lib/search";
import type { CategoryTag, DemandLevel } from "@/lib/types";
import { CareerCard } from "@/components/ui/CareerCard";
import { cn } from "@/lib/utils";

const CATEGORIES: CategoryTag[] = [
  "Technology",
  "Science",
  "Business",
  "Commerce",
  "Creative",
  "Healthcare",
  "Humanities",
  "Government",
  "Research",
];

const DEMANDS: DemandLevel[] = ["Explosive", "High", "Steady", "Emerging"];

type SortKey = "relevance" | "salary" | "demand" | "az";

const DEMAND_RANK: Record<DemandLevel, number> = {
  Explosive: 4,
  High: 3,
  Steady: 2,
  Emerging: 1,
};

export function CareersBrowser() {
  const params = useSearchParams();
  const initialField = params.get("field");

  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<Set<CategoryTag>>(new Set());
  const [demands, setDemands] = useState<Set<DemandLevel>>(new Set());
  const [fields, setFields] = useState<Set<string>>(
    initialField ? new Set([initialField]) : new Set(),
  );
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("relevance");

  const toggle = <T,>(set: Set<T>, value: T, setter: (s: Set<T>) => void) => {
    const next = new Set(set);
    next.has(value) ? next.delete(value) : next.add(value);
    setter(next);
  };

  const results = useMemo(() => {
    let list = query.trim() ? searchCareers(query, 100) : [...CAREERS];

    if (fields.size) list = list.filter((c) => fields.has(c.field));
    if (categories.size)
      list = list.filter((c) => c.categories.some((cat) => categories.has(cat)));
    if (demands.size) list = list.filter((c) => demands.has(c.demand));
    if (remoteOnly) list = list.filter((c) => c.remoteFriendly);

    if (sort === "salary") list.sort((a, b) => b.salary.senior.max - a.salary.senior.max);
    else if (sort === "demand")
      list.sort((a, b) => DEMAND_RANK[b.demand] - DEMAND_RANK[a.demand]);
    else if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));

    return list;
  }, [query, fields, categories, demands, remoteOnly, sort]);

  const activeCount =
    categories.size + demands.size + fields.size + (remoteOnly ? 1 : 0);

  const clearAll = () => {
    setCategories(new Set());
    setDemands(new Set());
    setFields(new Set());
    setRemoteOnly(false);
    setQuery("");
  };

  return (
    <div>
      {/* Search + sort */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="glass flex flex-1 items-center gap-3 rounded-2xl px-4 py-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-ink-faint">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="m20 20-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, interest, subject or skill…"
            className="w-full bg-transparent text-ink outline-none placeholder:text-ink-faint"
          />
          {query && (
            <button onClick={() => setQuery("")} className="text-ink-faint hover:text-ink">
              ✕
            </button>
          )}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="glass rounded-2xl px-4 py-3 text-sm text-ink outline-none"
          aria-label="Sort careers"
        >
          <option value="relevance">Sort: Featured</option>
          <option value="salary">Highest salary</option>
          <option value="demand">Most in-demand</option>
          <option value="az">A–Z</option>
        </select>
      </div>

      {/* Field filter row */}
      <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
        {FIELDS.map((f) => (
          <button
            key={f.id}
            onClick={() => toggle(fields, f.id, setFields)}
            className={cn(
              "chip shrink-0 whitespace-nowrap transition",
              fields.has(f.id)
                ? "border-white/30 bg-white/15 text-ink"
                : "hover:border-white/20 hover:text-ink",
            )}
          >
            <span>{f.icon}</span>
            {f.name}
          </button>
        ))}
      </div>

      {/* Category + demand + remote */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {CATEGORIES.map((c) => (
          <FilterPill key={c} active={categories.has(c)} onClick={() => toggle(categories, c, setCategories)}>
            {c}
          </FilterPill>
        ))}
        <span className="mx-1 h-4 w-px bg-white/10" />
        {DEMANDS.map((d) => (
          <FilterPill key={d} active={demands.has(d)} onClick={() => toggle(demands, d, setDemands)}>
            {d}
          </FilterPill>
        ))}
        <span className="mx-1 h-4 w-px bg-white/10" />
        <FilterPill active={remoteOnly} onClick={() => setRemoteOnly((v) => !v)}>
          🌍 Remote-friendly
        </FilterPill>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-sm text-ink-soft">
          <span className="font-semibold text-ink">{results.length}</span> career
          {results.length === 1 ? "" : "s"}
          {activeCount > 0 && " matched"}
        </p>
        {activeCount > 0 && (
          <button onClick={clearAll} className="text-sm text-ink-faint underline transition hover:text-ink">
            Clear filters
          </button>
        )}
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-lg font-semibold text-ink">No careers match those filters.</p>
          <p className="mt-2 text-sm text-ink-soft">Try removing a filter or searching differently.</p>
          <button onClick={clearAll} className="btn btn-ghost mt-6">
            Reset everything
          </button>
        </div>
      ) : (
        <motion.div layout className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {results.map((c, i) => (
              <motion.div
                key={c.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <CareerCard career={c} index={Math.min(i, 8)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

function FilterPill({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
        active
          ? "border-accent/50 bg-accent/20 text-ink"
          : "border-white/10 bg-white/5 text-ink-soft hover:border-white/20 hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}
