"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  QUESTIONS,
  TOTAL_QUESTIONS,
  scoreAptitude,
  type Answers,
  type AptitudeResult,
} from "@/lib/aptitude";
import { getField } from "@/lib/fields";
import { salaryRange, DEMAND_META, cn } from "@/lib/utils";

type Phase = "intro" | "quiz" | "results";

const STORAGE_KEY = "ce-aptitude-answers";

export function AptitudeTest() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<AptitudeResult | null>(null);
  // Prevents a rapid double-tap on a single-select option from scheduling two
  // advances (which would skip a question or overrun the end).
  const [locked, setLocked] = useState(false);

  // A previously completed test, restored from the device for quick revisits.
  const [savedAnswers, setSavedAnswers] = useState<Answers | null>(null);

  // Unlock whenever we land on a new question.
  useEffect(() => setLocked(false), [step]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.answers && Object.keys(parsed.answers).length > 0) {
          setSavedAnswers(parsed.answers as Answers);
        }
      }
    } catch {
      /* ignore unavailable / corrupt storage */
    }
  }, []);

  const question = QUESTIONS[step];
  const progress = phase === "results" ? 100 : (step / TOTAL_QUESTIONS) * 100;

  const selected = answers[question?.id] ?? [];

  const choose = (idx: number) => {
    const q = question;
    if (!q) return;
    if (q.multi) {
      setAnswers((prev) => {
        const cur = prev[q.id] ?? [];
        const next = cur.includes(idx) ? cur.filter((i) => i !== idx) : [...cur, idx];
        return { ...prev, [q.id]: next };
      });
      return;
    }
    // Single-select: record, lock, then auto-advance for a snappy feel.
    if (locked) return;
    setLocked(true);
    const nextAnswers = { ...answers, [q.id]: [idx] };
    setAnswers(nextAnswers);
    window.setTimeout(() => advance(nextAnswers), 260);
  };

  const advance = (current: Answers) => {
    if (step >= TOTAL_QUESTIONS - 1) {
      finish(current);
    } else {
      setStep((s) => Math.min(s + 1, TOTAL_QUESTIONS - 1));
    }
  };

  const finish = (current: Answers) => {
    setResult(scoreAptitude(current));
    setPhase("results");
    setSavedAnswers(current);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers: current, at: Date.now() }));
    } catch {
      /* ignore unavailable storage */
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const viewSaved = () => {
    if (!savedAnswers) return;
    setAnswers(savedAnswers);
    setResult(scoreAptitude(savedAnswers));
    setPhase("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
    setResult(null);
    setPhase("intro");
  };

  const answeredCount = Object.values(answers).filter((a) => a.length > 0).length;

  if (phase === "intro") {
    return <Intro onStart={() => setPhase("quiz")} hasSaved={!!savedAnswers} onViewSaved={viewSaved} />;
  }

  if (phase === "results" && result) {
    return <Results result={result} onRestart={restart} answered={answeredCount} />;
  }

  if (!question) return null;

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-xs font-medium text-ink-soft">
          <span className="uppercase tracking-[0.18em]">{question.section}</span>
          <span>
            {step + 1} / {TOTAL_QUESTIONS}
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent via-accent-cyan to-accent-green"
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <h2 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
            {question.prompt}
          </h2>
          {question.helper && (
            <p className="mt-2 text-sm text-ink-soft">{question.helper}</p>
          )}

          <div className="mt-6 grid gap-2.5">
            {question.options.map((opt, idx) => {
              const active = selected.includes(idx);
              return (
                <button
                  key={opt.label}
                  data-testid="apt-option"
                  onClick={() => choose(idx)}
                  className={cn(
                    "group flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200",
                    active
                      ? "border-accent/60 bg-accent/15 shadow-[0_0_0_1px_rgba(124,108,255,0.4)]"
                      : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/8",
                  )}
                >
                  {opt.emoji && (
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/8 text-lg transition-transform group-hover:scale-110">
                      {opt.emoji}
                    </span>
                  )}
                  <span className={cn("flex-1 text-sm font-medium", active ? "text-ink" : "text-ink-soft")}>
                    {opt.label}
                  </span>
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition",
                      active ? "border-accent bg-accent text-bg" : "border-white/20 text-transparent",
                    )}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12l5 5L20 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="mt-7 flex items-center justify-between">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="text-sm font-medium text-ink-faint transition hover:text-ink disabled:opacity-30"
        >
          ← Back
        </button>

        {question.multi ? (
          <button
            data-testid="apt-next"
            onClick={() => advance(answers)}
            disabled={selected.length === 0}
            className="btn btn-primary px-6 py-2.5 disabled:opacity-40"
          >
            {step === TOTAL_QUESTIONS - 1 ? "See my results" : "Next"}
          </button>
        ) : (
          <span className="text-xs text-ink-faint">Tap an option to continue</span>
        )}
      </div>
    </div>
  );
}

function Intro({
  onStart,
  hasSaved,
  onViewSaved,
}: {
  onStart: () => void;
  hasSaved: boolean;
  onViewSaved: () => void;
}) {
  const features = [
    { icon: "🧭", title: "15 quick questions", text: "Takes about 3 minutes — no sign-up." },
    { icon: "🧠", title: "Six work-style traits", text: "Discover your unique strengths profile." },
    { icon: "🎯", title: "Matched to real careers", text: "Scored against every career in our library." },
    { icon: "🔒", title: "100% private", text: "Runs on your device. Nothing is stored or sent." },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass mx-auto max-w-2xl rounded-4xl p-8 text-center sm:p-12"
    >
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-cyan text-3xl shadow-lg">
        🎯
      </span>
      <h2 className="mt-6 font-display text-3xl font-bold sm:text-4xl">
        Find the careers <span className="text-gradient">built for you</span>
      </h2>
      <p className="mx-auto mt-4 max-w-md text-ink-soft">
        Answer a few honest questions about what you love and how you think. We&apos;ll reveal your
        strengths, your ideal stream, and the careers that fit you best.
      </p>

      <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
        {features.map((f) => (
          <div key={f.title} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <span className="text-2xl">{f.icon}</span>
            <div>
              <p className="text-sm font-semibold text-ink">{f.title}</p>
              <p className="mt-0.5 text-xs text-ink-soft">{f.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <button data-testid="apt-start" onClick={onStart} className="btn btn-primary px-8 py-3.5 text-base">
          {hasSaved ? "Retake the test →" : "Start the test →"}
        </button>
        {hasSaved && (
          <button
            data-testid="apt-view-saved"
            onClick={onViewSaved}
            className="text-sm font-medium text-accent-cyan underline-offset-4 transition hover:underline"
          >
            View your last results
          </button>
        )}
      </div>
    </motion.div>
  );
}

function Results({
  result,
  onRestart,
  answered,
}: {
  result: AptitudeResult;
  onRestart: () => void;
  answered: number;
}) {
  const top = result.matches[0];
  const topField = top ? getField(top.career.field) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-3xl"
      data-testid="apt-results"
    >
      {/* Headline */}
      <div className="text-center">
        <span className="eyebrow mx-auto">Your results are in</span>
        <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
          You&apos;re {/^[AEIOU]/i.test(result.topTraits[0]?.label ?? "") ? "an" : "a"}{" "}
          <span className="text-gradient">
            {result.topTraits.map((t) => t.label).join(" · ")}
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-ink-soft">
          Based on {answered} answers, here&apos;s your personalised career profile — strengths,
          stream and your strongest matches.
        </p>
      </div>

      {/* Trait profile */}
      <div className="glass mt-8 rounded-3xl p-6 sm:p-8">
        <h3 className="font-display text-lg font-bold">Your strengths profile</h3>
        <div className="mt-5 space-y-3.5">
          {result.traitScores.map((t, i) => (
            <div key={t.trait.id}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 font-medium text-ink">
                  <span>{t.trait.icon}</span>
                  {t.trait.label}
                </span>
                <span className="text-ink-faint">{t.value}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: t.trait.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${t.value}%` }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-ink-soft">
          <span className="font-semibold text-ink">{result.topTraits[0]?.label}:</span>{" "}
          {result.topTraits[0]?.blurb}
        </p>
      </div>

      {/* Stream recommendation */}
      <div className="glass mt-5 overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">
              Recommended stream
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-ink">{result.stream.label}</p>
            <p className="mt-1.5 max-w-md text-sm text-ink-soft">{result.stream.blurb}</p>
          </div>
        </div>
        <div className="mt-5 space-y-2.5">
          {result.streps.map((s) => (
            <div key={s.key} className="flex items-center gap-3">
              <span className="w-32 shrink-0 text-xs font-medium text-ink-soft">{s.label}</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/8">
                <motion.div
                  className={cn(
                    "h-full rounded-full",
                    s.key === result.stream.key
                      ? "bg-gradient-to-r from-accent to-accent-cyan"
                      : "bg-white/25",
                  )}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(4, s.value)}%` }}
                  transition={{ duration: 0.6 }}
                />
              </div>
              <span className="w-8 shrink-0 text-right text-xs text-ink-faint">{s.value}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top match highlight */}
      {top && topField && (
        <Link href={`/career/${top.career.slug}`} className="group mt-5 block">
          <div className="card relative overflow-hidden p-6 sm:p-8">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-25 blur-3xl transition-opacity group-hover:opacity-45"
              style={{ background: `radial-gradient(circle, ${topField.accent}, transparent 70%)` }}
            />
            <div className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent-cyan">
              <span>★ Your top match</span>
            </div>
            <div className="relative mt-3 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink">{top.career.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{top.career.tagline}</p>
                <p className="mt-3 text-sm text-ink-soft">
                  <span className="text-accent-green">Why it fits: </span>
                  {top.reasons.join(", ")}.
                </p>
              </div>
              <MatchRing value={top.match} color={topField.accent} />
            </div>
          </div>
        </Link>
      )}

      {/* Other matches */}
      <h3 className="mt-8 font-display text-xl font-bold">More careers that fit you</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {result.matches.slice(1).map((m, i) => {
          const field = getField(m.career.field);
          const demand = DEMAND_META[m.career.demand];
          return (
            <motion.div
              key={m.career.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.05 }}
            >
              <Link href={`/career/${m.career.slug}`} className="card group flex h-full items-start gap-3 p-4">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl"
                  style={{ background: `${field.accent}1f`, border: `1px solid ${field.accent}33` }}
                >
                  {field.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-semibold text-ink">{m.career.title}</p>
                    <span className="shrink-0 text-sm font-bold" style={{ color: field.accent }}>
                      {m.match}%
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-ink-faint">
                    {field.name} · {salaryRange(m.career.salary.mid.min, m.career.salary.mid.max)}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-soft">
                    <span style={{ color: demand.color }}>Why: </span>
                    {m.reasons.join(", ")}.
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Top fields + actions */}
      {result.topFields.length > 0 && (
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="text-sm text-ink-soft">Your strongest fields:</span>
          {result.topFields.map((f) => (
            <span key={f.name} className="chip">
              <span>{f.icon}</span> {f.name}
            </span>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button onClick={onRestart} className="btn btn-ghost px-6 py-3">
          ↻ Retake the test
        </button>
        <Link href="/careers" className="btn btn-primary px-6 py-3">
          Explore all careers →
        </Link>
      </div>
      <p className="mt-6 text-center text-xs text-ink-faint">
        This test is a starting point for exploration, not a verdict. Your interests will grow — keep
        exploring, and revisit it any time.
      </p>
    </motion.div>
  );
}

function MatchRing({ value, color }: { value: number; color: string }) {
  const r = 30;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
      <svg width="80" height="80" viewBox="0 0 80 80" className="-rotate-90">
        <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
        <motion.circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-display text-lg font-bold text-ink">{value}%</span>
        <span className="text-[10px] text-ink-faint">match</span>
      </div>
    </div>
  );
}
