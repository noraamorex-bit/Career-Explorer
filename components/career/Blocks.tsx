import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 py-10">
      <Reveal>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      </Reveal>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function TagList({
  items,
  accent = "#7c6cff",
}: {
  items: string[];
  accent?: string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border px-3.5 py-1.5 text-sm font-medium text-ink-soft"
          style={{ borderColor: `${accent}33`, background: `${accent}12` }}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function BulletCards({ items, accent }: { items: string[]; accent: string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item, i) => (
        <Reveal key={item} delay={i * 0.05}>
          <div className="card flex h-full items-start gap-3 p-4">
            <span
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
              style={{ background: `${accent}22`, color: accent }}
            >
              {i + 1}
            </span>
            <p className="text-sm leading-relaxed text-ink-soft">{item}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function InfoCards({
  items,
  icon,
  accent,
}: {
  items: string[];
  icon: string;
  accent: string;
}) {
  return (
    <div className="grid gap-3">
      {items.map((item, i) => (
        <Reveal key={item} delay={Math.min(i * 0.04, 0.3)}>
          <div className="card flex h-full items-center gap-3 p-4">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg"
              style={{ background: `${accent}18` }}
            >
              {icon}
            </span>
            <p className="text-sm font-medium text-ink">{item}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function StatTile({
  label,
  value,
  sub,
  accent = "#7c6cff",
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: string;
}) {
  return (
    <div className="card p-4">
      <p className="text-xs uppercase tracking-wider text-ink-faint">{label}</p>
      <p className="mt-1.5 font-display text-xl font-bold" style={{ color: accent }}>
        {value}
      </p>
      {sub && <p className="mt-0.5 text-xs text-ink-soft">{sub}</p>}
    </div>
  );
}
