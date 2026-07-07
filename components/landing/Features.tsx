"use client";

import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

const FEATURES = [
  {
    title: "Career Universe",
    desc: "An interactive, living map of interconnected fields. Zoom, pan and drift between careers.",
    href: "/explore",
    icon: "🌌",
    accent: "#7c6cff",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    title: "Visual Roadmaps",
    desc: "See the exact path from Grade 6 to your first job — no guesswork.",
    href: "/careers",
    icon: "🗺️",
    accent: "#3ce0e0",
    span: "",
  },
  {
    title: "AI Assistant",
    desc: "Tell it what you love. Get careers that fit — with reasons why.",
    href: "/assistant",
    icon: "🧭",
    accent: "#ff5fa2",
    span: "",
  },
  {
    title: "Compare Careers",
    desc: "Salary, difficulty, work-life balance and demand — side by side.",
    href: "/compare",
    icon: "⚖️",
    accent: "#ffb454",
    span: "lg:col-span-2",
  },
];

export function Features() {
  return (
    <section className="relative py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mx-auto">Built to explore</span>
          <h2 className="section-title mt-5">
            Everything you need to
            <br />
            <span className="text-gradient">find your direction.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08} className={f.span}>
              <Link
                href={f.href}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 p-6 transition-all duration-500 hover:border-white/20"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{ background: f.accent }}
                />
                <div className="relative">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl"
                    style={{ background: `${f.accent}1f`, border: `1px solid ${f.accent}33` }}
                  >
                    {f.icon}
                  </span>
                </div>
                <div className="relative mt-6">
                  <h3 className="font-display text-xl font-bold text-ink">{f.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">{f.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-faint transition-colors group-hover:text-ink">
                    Open
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
                      <path d="M5 12h14m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
