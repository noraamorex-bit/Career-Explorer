"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FIELDS } from "@/lib/fields";
import { Reveal } from "@/components/ui/Reveal";

export function FieldsShowcase() {
  return (
    <section className="relative py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mx-auto">The Universe</span>
          <h2 className="section-title mt-5">
            Seventeen worlds,
            <br />
            <span className="text-gradient">infinite paths.</span>
          </h2>
          <p className="mt-5 text-lg text-ink-soft">
            Every field is a galaxy of careers. Tap into any of them and start exploring
            what lies inside.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {FIELDS.map((field, i) => (
            <motion.div
              key={field.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.4) }}
            >
              <Link
                href={`/careers?field=${field.id}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 p-5 transition-all duration-500 hover:border-white/20"
              >
                <div
                  className="absolute inset-0 opacity-[0.12] transition-opacity duration-500 group-hover:opacity-25"
                  style={{
                    background: `linear-gradient(140deg, ${field.gradient[0]}, ${field.gradient[1]})`,
                  }}
                />
                <div
                  className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
                  style={{ background: field.accent }}
                />
                <span className="relative text-3xl">{field.icon}</span>
                <h3 className="relative mt-4 font-display text-base font-bold text-ink">
                  {field.name}
                </h3>
                <p className="relative mt-1 line-clamp-2 text-xs leading-relaxed text-ink-soft">
                  {field.tagline}
                </p>
                <span className="relative mt-3 flex items-center gap-1 text-xs font-medium text-ink-faint transition-colors group-hover:text-ink">
                  Explore
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-0.5">
                    <path d="M5 12h14m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
