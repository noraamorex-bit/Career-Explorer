"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCTA() {
  return (
    <section className="relative py-24">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-16 text-center sm:px-12 sm:py-24">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background:
                  "radial-gradient(60% 80% at 50% 0%, rgba(124,108,255,0.4), transparent 70%), radial-gradient(50% 60% at 80% 100%, rgba(60,224,224,0.3), transparent 70%)",
              }}
              aria-hidden
            />
            <motion.div
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full opacity-50 blur-[80px]"
              style={{ background: "conic-gradient(from 0deg, #7c6cff, #3ce0e0, #ff5fa2, #7c6cff)" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              aria-hidden
            />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                Your future is waiting to be <span className="text-gradient">discovered.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-lg text-ink-soft">
                Step into the Career Universe and start exploring the paths that could become
                your life&apos;s work.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/explore" className="btn btn-primary group">
                  Enter the Universe
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
                    <path d="M5 12h14m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <Link href="/careers" className="btn btn-ghost">
                  Browse all careers
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
