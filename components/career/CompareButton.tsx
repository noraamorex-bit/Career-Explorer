"use client";

import Link from "next/link";
import { useCompare } from "@/lib/useCompare";
import { cn } from "@/lib/utils";

export function CompareButton({ slug }: { slug: string }) {
  const { has, toggle, ready, full } = useCompare();
  const active = has(slug);

  return (
    <button
      onClick={() => toggle(slug)}
      disabled={!active && full}
      className={cn(
        "btn",
        active ? "btn-primary" : "btn-ghost",
        !active && full && "cursor-not-allowed opacity-50",
      )}
      suppressHydrationWarning
    >
      {ready && active ? (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Added to Compare
        </>
      ) : (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          Compare
        </>
      )}
    </button>
  );
}

/** Floating tray that appears when careers are staged for comparison. */
export function CompareTray() {
  const { slugs, clear, ready } = useCompare();
  if (!ready || slugs.length === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <div className="glass flex items-center gap-3 rounded-full py-2 pl-4 pr-2 shadow-2xl">
        <span className="text-sm text-ink-soft">
          <span className="font-semibold text-ink">{slugs.length}</span> selected
        </span>
        <button onClick={clear} className="text-xs text-ink-faint underline hover:text-ink">
          Clear
        </button>
        <Link href="/compare" className="btn btn-primary py-2 text-sm">
          Compare now
        </Link>
      </div>
    </div>
  );
}
