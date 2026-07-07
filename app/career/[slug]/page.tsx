import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CAREERS, getCareer, relatedCareers } from "@/lib/careers";
import { getField } from "@/lib/fields";
import {
  salaryRange,
  DEMAND_META,
  difficultyLabel,
  balanceLabel,
} from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { Roadmap } from "@/components/career/Roadmap";
import { FAQAccordion } from "@/components/career/FAQAccordion";
import { CompareButton } from "@/components/career/CompareButton";
import { Meter, DotRating, Gauge, SalaryBars } from "@/components/ui/Charts";
import {
  Section,
  TagList,
  BulletCards,
  InfoCards,
  StatTile,
} from "@/components/career/Blocks";
import { CareerCard } from "@/components/ui/CareerCard";

export function generateStaticParams() {
  return CAREERS.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const career = getCareer(params.slug);
  if (!career) return { title: "Career not found" };
  return {
    title: career.title,
    description: career.overview,
    openGraph: { title: career.title, description: career.tagline },
  };
}

export default function CareerPage({ params }: { params: { slug: string } }) {
  const career = getCareer(params.slug);
  if (!career) notFound();

  const field = getField(career.field);
  const accent = field.accent;
  const demand = DEMAND_META[career.demand];
  const related = relatedCareers(career, 4);

  return (
    <article className="pt-28">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 -top-40 h-96 opacity-30 blur-3xl"
          style={{
            background: `radial-gradient(50% 60% at 50% 0%, ${field.gradient[0]}, transparent 70%)`,
          }}
        />
        <div className="container-page relative">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <Link href="/careers" className="text-ink-faint transition hover:text-ink">
                Careers
              </Link>
              <span className="text-ink-faint">/</span>
              <Link
                href={`/careers?field=${field.id}`}
                className="transition hover:text-ink"
                style={{ color: accent }}
              >
                {field.name}
              </Link>
            </div>

            <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl"
                    style={{ background: `${accent}1f`, border: `1px solid ${accent}33` }}
                  >
                    {field.icon}
                  </span>
                  <span className="chip" style={{ borderColor: `${demand.color}44`, color: demand.color }}>
                    {career.demand} demand
                  </span>
                  {career.remoteFriendly && <span className="chip">🌍 Remote-friendly</span>}
                </div>
                <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {career.title}
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-ink-soft">{career.overview}</p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <CompareButton slug={career.slug} />
                  <Link href="/explore" className="btn btn-ghost">
                    Back to Universe
                  </Link>
                </div>
              </div>

              {/* Quick stats card */}
              <div className="card w-full shrink-0 p-5 md:w-72">
                <p className="text-xs uppercase tracking-wider text-ink-faint">Mid-career salary</p>
                <p className="mt-1 font-display text-2xl font-bold" style={{ color: accent }}>
                  {salaryRange(career.salary.mid.min, career.salary.mid.max)}
                </p>
                <div className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm">
                  <Row label="Recommended stream" value={career.recommendedStream} />
                  <Row label="Years of study" value={career.yearsOfStudy === 0 ? "Flexible" : `${career.yearsOfStudy} yrs`} />
                  <Row label="Difficulty" value={difficultyLabel(career.difficulty)} />
                  <Row label="Work–life balance" value={balanceLabel(career.workLifeBalance)} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      <div className="container-page">
        {/* Quick facts */}
        <Section eyebrow="At a glance" title="The essentials">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatTile label="Field" value={field.name} accent={accent} />
            <StatTile label="Stream after 10th" value={career.recommendedStream} accent={accent} />
            <StatTile label="Demand" value={career.demand} sub="future outlook" accent={demand.color} />
            <StatTile
              label="Entry salary"
              value={salaryRange(career.salary.entry.min, career.salary.entry.max)}
              accent={accent}
            />
          </div>
        </Section>

        {/* What they do */}
        <Section eyebrow="The day-to-day" title="What they actually do">
          <BulletCards items={career.whatTheyDo} accent={accent} />
        </Section>

        {/* Skills & subjects */}
        <Section eyebrow="Get ready" title="Skills & subjects to focus on">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-5">
              <h3 className="font-display text-base font-bold text-ink">Core skills</h3>
              <div className="mt-4">
                <TagList items={career.skills} accent={accent} />
              </div>
            </div>
            <div className="card p-5">
              <h3 className="font-display text-base font-bold text-ink">School subjects</h3>
              <div className="mt-4">
                <TagList items={career.subjects} accent="#3ce0e0" />
              </div>
            </div>
          </div>
        </Section>

        {/* Roadmap */}
        <Section eyebrow="Your journey" title="Roadmap from Grade 6">
          <Roadmap stages={career.roadmap} />
        </Section>

        {/* Money & outlook */}
        <Section eyebrow="Money & outlook" title="Salary, demand & difficulty">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="card p-6">
              <h3 className="font-display text-base font-bold text-ink">Salary progression</h3>
              <p className="mt-1 text-xs text-ink-faint">Approximate annual pay in India (₹). Varies by city, company & skill.</p>
              <div className="mt-5">
                <SalaryBars
                  data={[career.salary.entry, career.salary.mid, career.salary.senior]}
                  color={accent}
                />
              </div>
            </div>
            <div className="card flex flex-col items-center justify-center gap-6 p-6">
              <Gauge value={demand.value} label="Demand" color={demand.color} />
              <div className="w-full space-y-4">
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-ink-soft">Difficulty</span>
                    <span className="text-ink">{difficultyLabel(career.difficulty)}</span>
                  </div>
                  <DotRating value={career.difficulty} color="#ff8f6b" />
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-ink-soft">Work–life balance</span>
                    <span className="text-ink">{balanceLabel(career.workLifeBalance)}</span>
                  </div>
                  <DotRating value={career.workLifeBalance} color="#4ade80" />
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Industries & environment */}
        <Section eyebrow="Where you'll work" title="Industries & work environment">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-4 font-display text-base font-bold text-ink">Industries hiring</h3>
              <TagList items={career.industries} accent={accent} />
            </div>
            <div>
              <h3 className="mb-4 font-display text-base font-bold text-ink">Work environment</h3>
              <div className="space-y-2">
                {career.workEnvironment.map((w) => (
                  <div key={w} className="flex items-center gap-2 text-sm text-ink-soft">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                    {w}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Education */}
        <Section eyebrow="After Class 12" title="Higher education & top colleges">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-4 font-display text-base font-bold text-ink">Degrees & paths</h3>
              <InfoCardsWrap items={career.higherEducation} icon="🎓" accent={accent} />
            </div>
            <div>
              <h3 className="mb-4 font-display text-base font-bold text-ink">Top colleges</h3>
              <InfoCardsWrap items={career.topColleges} icon="🏛️" accent="#3ce0e0" />
            </div>
          </div>
        </Section>

        {/* Exams & certs */}
        <Section eyebrow="Prove yourself" title="Entrance exams & certifications">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-4 font-display text-base font-bold text-ink">Entrance exams</h3>
              <TagList items={career.entranceExams} accent="#ffb454" />
            </div>
            <div>
              <h3 className="mb-4 font-display text-base font-bold text-ink">Certifications</h3>
              <TagList items={career.certifications} accent="#ff5fa2" />
            </div>
          </div>
        </Section>

        {/* Build now */}
        <Section eyebrow="Start today" title="Competitions & projects to build now">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-4 font-display text-base font-bold text-ink">🏆 Competitions</h3>
              <InfoCardsWrap items={career.competitions} icon="🏆" accent="#ffb454" />
            </div>
            <div>
              <h3 className="mb-4 font-display text-base font-bold text-ink">🛠️ Project ideas</h3>
              <InfoCardsWrap items={career.projects} icon="🛠️" accent="#4ade80" />
            </div>
          </div>
        </Section>

        {/* Famous people */}
        <Section eyebrow="Inspiration" title="Famous people in this field">
          <div className="grid gap-4 sm:grid-cols-2">
            {career.famousPeople.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <div className="card flex items-center gap-4 p-5">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-lg font-bold"
                    style={{ background: `${accent}22`, color: accent }}
                  >
                    {p.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{p.name}</p>
                    <p className="text-sm text-ink-soft">{p.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* FAQs */}
        <Section eyebrow="Good to know" title="Frequently asked questions">
          <FAQAccordion faqs={career.faqs} />
        </Section>

        {/* Related */}
        <Section eyebrow="Keep exploring" title="Related careers">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((c, i) => (
              <CareerCard key={c.slug} career={c} index={i} />
            ))}
          </div>
        </Section>
      </div>
    </article>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-ink-faint">{label}</span>
      <span className="text-right font-medium text-ink">{value}</span>
    </div>
  );
}

/** Small server wrapper so InfoCards animate item-by-item. */
function InfoCardsWrap({ items, icon, accent }: { items: string[]; icon: string; accent: string }) {
  return <InfoCards items={items} icon={icon} accent={accent} />;
}
