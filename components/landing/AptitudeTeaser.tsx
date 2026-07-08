"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { TRAITS } from "@/lib/aptitude";

export function AptitudeTeaser() {
  return (
    <section className="relative py-24">
      <div className="container-page">
        <div className="glass relative overflow-hidden rounded-4xl p-8 sm:p-12 lg:p-14">
          {/* ambient glow */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-30 blur-[90px]"
            style={{ background: "radial-gradient(circle, #7c6cff, transparent 70%)" }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full opacity-25 blur-[90px]"
            style={{ background: "radial-gradient(circle, #3ce0e0, transparent 70%)" }}
            aria-hidden
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-cyan" />
                New · Career Aptitude Test
              </span>
              <h2 className="section-title mt-5">
                Not sure where to start?
                <br />
                <span className="text-gradient">Let the test decide.</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                Answer 15 quick questions and discover your work-style strengths, your ideal stream,
                and the careers matched to you — scored against our entire library. Private, instant
                and free.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="/aptitude" className="btn btn-primary group">
                  Start the test
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
                    <path d="M5 12h14m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <span className="flex items-center gap-2 text-sm text-ink-faint">
                  <span className="text-accent-green">●</span> ~3 minutes · no sign-up
                </span>
              </div>
            </Reveal>

            {/* Trait cards preview */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {TRAITS.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: i * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center"
                >
                  <span
                    className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl text-xl"
                    style={{ background: `${t.color}1f`, border: `1px solid ${t.color}44` }}
                  >
                    {t.icon}
                  </span>
                  <p className="mt-2.5 text-sm font-semibold text-ink">{t.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
