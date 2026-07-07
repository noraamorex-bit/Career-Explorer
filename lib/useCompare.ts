"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "ce-compare";
const MAX = 4;
const EVENT = "ce-compare-change";

function read(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function write(slugs: string[]) {
  localStorage.setItem(KEY, JSON.stringify(slugs));
  window.dispatchEvent(new CustomEvent(EVENT));
}

/** Small cross-component store for the compare tray, backed by localStorage. */
export function useCompare() {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSlugs(read());
    setReady(true);
    const sync = () => setSlugs(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const has = useCallback((slug: string) => slugs.includes(slug), [slugs]);

  const toggle = useCallback((slug: string) => {
    const current = read();
    if (current.includes(slug)) {
      write(current.filter((s) => s !== slug));
    } else if (current.length < MAX) {
      write([...current, slug]);
    }
  }, []);

  const add = useCallback((slug: string) => {
    const current = read();
    if (!current.includes(slug) && current.length < MAX) write([...current, slug]);
  }, []);

  const remove = useCallback((slug: string) => {
    write(read().filter((s) => s !== slug));
  }, []);

  const clear = useCallback(() => write([]), []);

  return { slugs, ready, has, toggle, add, remove, clear, max: MAX, full: slugs.length >= MAX };
}
