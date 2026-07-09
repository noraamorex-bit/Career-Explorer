"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { recommendCareers, extractInterests, findCareersByName, type Recommendation } from "@/lib/search";
import { getField } from "@/lib/fields";
import { salaryRange, difficultyLabel, balanceLabel, DEMAND_META } from "@/lib/utils";
import type { Career } from "@/lib/types";

interface Message {
  id: number;
  role: "user" | "assistant";
  text: string;
  recs?: Recommendation[];
  compare?: Career[];
}

const PROMPTS = [
  "I love commerce and want to earn well.",
  "I'm good with numbers and business.",
  "I love maths but dislike biology.",
  "I want a stable government job.",
  "I like helping people and psychology.",
  "I'm into coding and AI.",
  "I want to work in space.",
  "I enjoy design and storytelling.",
];

let idc = 1;

export function Assistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      text: "Hi! I'm your Career Guide 🧭 Tell me what you enjoy — subjects, activities, dreams, or the kind of life you want — and I'll suggest careers that fit you and explain why. From commerce and finance to science and the arts, I've got you covered. You can also ask me to compare two careers or explain one. Try a prompt below, or just type freely.",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || thinking) return;
    const userMsg: Message = { id: idc++, role: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setThinking(true);

    setTimeout(() => {
      const reply = respond(text);
      setMessages((m) => [...m, { id: idc++, role: "assistant", ...reply }]);
      setThinking(false);
    }, 650);
  };

  const conversationStarted = messages.length > 1;

  return (
    <div className="glass mt-8 flex h-[70vh] min-h-[520px] flex-col overflow-hidden rounded-3xl">
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
        <AnimatePresence>
          {thinking && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Avatar />
              <div className="glass flex items-center gap-1.5 rounded-2xl rounded-tl-sm px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-2 w-2 rounded-full bg-ink-soft"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Prompt chips */}
      {!conversationStarted && (
        <div className="flex flex-wrap gap-2 px-4 pb-3 sm:px-6">
          {PROMPTS.map((p) => (
            <button
              key={p}
              onClick={() => send(p)}
              className="chip text-left transition hover:border-white/30 hover:text-ink"
            >
              {p}
            </button>
          ))}
        </div>
      )}
      {conversationStarted && (
        <div className="flex flex-wrap items-center gap-2 px-4 pb-3 sm:px-6">
          {["Compare Doctor and Lawyer", "Tell me about Actuary", "Something high-paying", "Something creative"].map(
            (p) => (
              <button
                key={p}
                onClick={() => send(p)}
                className="chip text-left transition hover:border-white/30 hover:text-ink"
              >
                {p}
              </button>
            ),
          )}
          <Link
            href="/aptitude"
            className="chip text-left text-accent-cyan transition hover:border-white/30"
          >
            🎯 Take the full aptitude test →
          </Link>
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-white/10 p-3 sm:p-4"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tell me what you love…"
          className="flex-1 bg-transparent px-3 text-ink outline-none placeholder:text-ink-faint"
        />
        <button
          type="submit"
          disabled={!input.trim() || thinking}
          className="btn btn-primary shrink-0 px-4 py-2.5 disabled:opacity-40"
          aria-label="Send"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
    </div>
  );
}

function humanList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

type Reply = { text: string; recs?: Recommendation[]; compare?: Career[] };

/** Routes a message to the right intent: compare, detail, or recommend. */
function respond(text: string): Reply {
  const lower = text.toLowerCase();
  const named = findCareersByName(text, 3);
  const wantsCompare = /\b(compare|versus|vs|differ|difference|better)\b/.test(lower);
  const wantsDetail = /\b(tell me|about|what is|whats|explain|details?|snapshot|overview)\b/.test(lower);

  if (named.length >= 2 && (wantsCompare || / or /.test(` ${lower} `))) {
    const picks = named.slice(0, 3);
    return {
      text: `Here's how ${humanList(picks.map((c) => c.title))} stack up side by side:`,
      compare: picks,
    };
  }
  if (named.length >= 1 && (wantsDetail || tokenCount(text) <= 3)) {
    return {
      text: `Here's a quick snapshot of ${named[0].title}. Tap it for the full roadmap, colleges and exams:`,
      compare: [named[0]],
    };
  }

  const recs = recommendCareers(text, 4);
  return { text: buildIntro(text, recs), recs };
}

function tokenCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function buildIntro(message: string, recs: Recommendation[]): string {
  if (recs.length === 0) return "Here are some paths worth exploring:";
  if (recs[0].score === 0)
    return "I couldn't pin down a specific interest just yet, but here are some popular, future-proof careers to explore. Tell me a subject or activity you love and I'll get more precise:";

  const { likes } = extractInterests(message);
  const named = Array.from(likes).slice(0, 3);
  if (named.length) {
    return `Great — I can tell you're drawn to ${humanList(named)}. Here are ${recs.length} careers that fit, with why each one could be right for you:`;
  }
  return "Based on what you told me, here are careers that could be a great fit — with a quick reason for each:";
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-2 ${isUser ? "flex-row-reverse" : ""}`}
    >
      {!isUser && <Avatar />}
      <div className={`max-w-[85%] ${isUser ? "items-end" : ""}`}>
        <div
          className={
            isUser
              ? "rounded-2xl rounded-tr-sm bg-gradient-to-br from-accent to-accent-cyan px-4 py-3 text-sm font-medium text-bg"
              : "glass rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed text-ink"
          }
        >
          {message.text}
        </div>

        {message.compare && message.compare.length > 0 && (
          <div
            className={`mt-3 grid gap-2 ${message.compare.length > 1 ? "sm:grid-cols-2" : ""}`}
          >
            {message.compare.map((c, i) => (
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.1 }}
              >
                <CompareCard career={c} />
              </motion.div>
            ))}
          </div>
        )}

        {message.recs && message.recs.length > 0 && (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {message.recs.map((r, i) => {
              const field = getField(r.career.field);
              return (
                <motion.div
                  key={r.career.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.1 }}
                >
                  <Link
                    href={`/career/${r.career.slug}`}
                    className="card group block h-full p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg"
                        style={{ background: `${field.accent}22` }}
                      >
                        {field.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-ink">{r.career.title}</p>
                        <p className="truncate text-xs text-ink-faint">
                          {salaryRange(r.career.salary.mid.min, r.career.salary.mid.max)} · {field.name}
                        </p>
                      </div>
                      {r.match > 0 && (
                        <span
                          className="shrink-0 rounded-full px-2 py-0.5 text-xs font-bold"
                          style={{ background: `${field.accent}1f`, color: field.accent }}
                        >
                          {r.match}%
                        </span>
                      )}
                    </div>
                    {r.reasons.length > 0 && (
                      <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                        <span className="text-accent-green">Why: </span>
                        {r.reasons.join(", ")}.
                      </p>
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function CompareCard({ career }: { career: Career }) {
  const field = getField(career.field);
  const demand = DEMAND_META[career.demand];
  const rows: { label: string; value: string; color?: string }[] = [
    { label: "Salary (mid)", value: salaryRange(career.salary.mid.min, career.salary.mid.max) },
    { label: "Demand", value: career.demand, color: demand.color },
    { label: "Difficulty", value: difficultyLabel(career.difficulty) },
    { label: "Balance", value: balanceLabel(career.workLifeBalance) },
    { label: "Stream", value: career.recommendedStream },
    { label: "Study", value: `${career.yearsOfStudy} yr${career.yearsOfStudy === 1 ? "" : "s"}` },
  ];
  return (
    <Link href={`/career/${career.slug}`} className="card group block h-full p-4">
      <div className="flex items-center gap-2">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg"
          style={{ background: `${field.accent}22` }}
        >
          {field.icon}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-ink">{career.title}</p>
          <p className="truncate text-xs text-ink-faint">{field.name}</p>
        </div>
      </div>
      <dl className="mt-3 space-y-1.5">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-3 text-xs">
            <dt className="text-ink-faint">{r.label}</dt>
            <dd className="font-medium text-ink" style={r.color ? { color: r.color } : undefined}>
              {r.value}
            </dd>
          </div>
        ))}
      </dl>
      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-cyan">
        View full path →
      </span>
    </Link>
  );
}

function Avatar() {
  return (
    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-cyan text-sm">
      🧭
    </span>
  );
}
