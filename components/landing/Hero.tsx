"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FIELDS } from "@/lib/fields";

const FLOATERS = [
  { id: "ai", top: "12%", left: "8%", delay: 0, size: 1 },
  { id: "space", top: "22%", left: "82%", delay: 0.6, size: 1.15 },
  { id: "medicine", top: "62%", left: "6%", delay: 1.1, size: 0.95 },
  { id: "design", top: "70%", left: "84%", delay: 0.3, size: 1.05 },
  { id: "finance", top: "40%", left: "90%", delay: 0.9, size: 0.85 },
  { id: "engineering", top: "82%", left: "40%", delay: 1.4, size: 0.9 },
] as const;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-24">
      {/* Floating field orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {FLOATERS.map((f) => {
          const field = FIELDS.find((x) => x.id === f.id)!;
          return (
            <motion.div
              key={f.id}
              className="absolute hidden md:block"
              style={{ top: f.top, left: f.left }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: f.size }}
              transition={{ delay: 0.4 + f.delay * 0.25, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <motion.div
                animate={reduce ? undefined : { y: [0, -16, 0] }}
                transition={{ duration: 5 + f.delay, repeat: Infinity, ease: "easeInOut" }}
              >
                <div
                  className="glass flex h-16 w-16 items-center justify-center rounded-2xl text-2xl shadow-xl"
                  style={{ boxShadow: `0 20px 60px -20px ${field.accent}88` }}
                >
                  {field.icon}
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Central glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[100px]"
        style={{
          background:
            "conic-gradient(from 180deg, #7c6cff, #3ce0e0, #ff5fa2, #ffb454, #7c6cff)",
        }}
        aria-hidden
      />

      <div className="container-page relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <span className="eyebrow mx-auto">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-green" />
            For students in Grades 6–12
          </span>
        </motion.div>

        <motion.h1
          className="mx-auto mt-6 max-w-4xl font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
        >
          Don&apos;t read about careers.
          <br />
          <span className="text-gradient">Explore</span> them.
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
        >
          Travel through an interactive universe of careers. Discover paths you never
          knew existed, follow visual roadmaps, and find the one that fits you.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Link href="/aptitude" className="btn btn-primary group w-full sm:w-auto">
            Take the Aptitude Test
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
              <path d="M5 12h14m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/explore" className="btn btn-ghost w-full sm:w-auto">
            Enter the Universe
          </Link>
        </motion.div>

        <motion.div
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-ink-faint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          <Stat value="17" label="Career fields" />
          <span className="hidden h-4 w-px bg-white/10 sm:block" />
          <Stat value="40+" label="Detailed careers" />
          <span className="hidden h-4 w-px bg-white/10 sm:block" />
          <Stat value="G6–12" label="Roadmaps" />
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        aria-hidden
      >
        <div className="flex h-9 w-6 items-start justify-center rounded-full border border-white/15 p-1.5">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-ink-soft"
            animate={reduce ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className="font-display text-lg font-bold text-ink">{value}</span>
      <span>{label}</span>
    </span>
  );
}
