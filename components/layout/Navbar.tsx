"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SearchModal } from "@/components/search/SearchModal";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/aptitude", label: "Aptitude Test" },
  { href: "/explore", label: "Universe" },
  { href: "/careers", label: "Careers" },
  { href: "/compare", label: "Compare" },
  { href: "/assistant", label: "AI Assistant" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <div className="container-page">
          <div
            className={cn(
              "flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5",
              scrolled ? "glass shadow-lg" : "border border-transparent",
            )}
          >
            <Link href="/" className="group flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center">
                <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent to-accent-cyan opacity-90 transition group-hover:scale-110" />
                <span className="relative text-sm font-bold text-bg">CE</span>
              </span>
              <span className="font-display text-lg font-bold tracking-tight">
                Career<span className="text-ink-soft">Explorer</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {LINKS.map((l) => {
                const activeLink = pathname === l.href || pathname.startsWith(l.href + "/");
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      activeLink ? "text-ink" : "text-ink-soft hover:text-ink",
                    )}
                  >
                    {activeLink && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-white/10"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative">{l.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-ink-soft transition hover:border-white/20 hover:text-ink"
                aria-label="Search careers"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                  <path d="m20 20-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span className="hidden lg:inline">Search</span>
                <kbd className="hidden rounded border border-white/10 px-1.5 text-[10px] lg:inline">
                  ⌘K
                </kbd>
              </button>

              <button
                onClick={() => setMenuOpen((m) => !m)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 md:hidden"
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                <div className="relative h-4 w-5">
                  <span
                    className={cn(
                      "absolute left-0 top-1 h-0.5 w-5 bg-ink transition-all duration-300",
                      menuOpen && "top-2 rotate-45",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 top-3 h-0.5 w-5 bg-ink transition-all duration-300",
                      menuOpen && "top-2 -rotate-45",
                    )}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="container-page mt-2 md:hidden"
            >
              <div className="glass flex flex-col gap-1 rounded-3xl p-3">
                {LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="rounded-2xl px-4 py-3 text-base font-medium text-ink-soft transition hover:bg-white/5 hover:text-ink"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
