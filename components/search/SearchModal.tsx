"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { searchCareers } from "@/lib/search";
import { CAREERS } from "@/lib/careers";
import { getField } from "@/lib/fields";

const SUGGESTIONS = ["Space", "Coding", "High-paying", "Creative", "Helping people", "AI"];

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    if (!query.trim()) return CAREERS.slice(0, 6);
    return searchCareers(query, 8);
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(a + 1, results.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
      }
      if (e.key === "Enter" && results[active]) {
        router.push(`/career/${results[active].slug}`);
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, results, active, onClose, router]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-label="Search careers"
            className="glass relative w-full max-w-2xl overflow-hidden rounded-3xl shadow-2xl"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <SearchIcon />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search careers, interests, subjects…"
                className="w-full bg-transparent text-lg text-ink outline-none placeholder:text-ink-faint"
                aria-label="Search"
              />
              <kbd className="hidden rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-ink-faint sm:block">
                ESC
              </kbd>
            </div>

            {!query.trim() && (
              <div className="flex flex-wrap gap-2 px-5 py-3">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="chip transition hover:border-white/30 hover:text-ink"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-ink-faint">
                  No careers found. Try another word — or ask the{" "}
                  <Link href="/assistant" onClick={onClose} className="text-accent underline">
                    AI assistant
                  </Link>
                  .
                </div>
              ) : (
                results.map((c, i) => {
                  const field = getField(c.field);
                  return (
                    <Link
                      key={c.slug}
                      href={`/career/${c.slug}`}
                      onClick={onClose}
                      onMouseEnter={() => setActive(i)}
                      className={`flex items-center gap-3 rounded-2xl px-3 py-3 transition ${
                        active === i ? "bg-white/10" : "hover:bg-white/5"
                      }`}
                    >
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg"
                        style={{ background: `${field.accent}22` }}
                      >
                        {field.icon}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-semibold text-ink">{c.title}</span>
                        <span className="block truncate text-xs text-ink-faint">{c.tagline}</span>
                      </span>
                      <span className="ml-auto hidden shrink-0 text-xs text-ink-faint sm:block">
                        {field.name}
                      </span>
                    </Link>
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

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0 text-ink-faint">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="m20 20-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
