import Link from "next/link";
import { FIELDS } from "@/lib/fields";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-cyan text-sm font-bold text-bg">
                CE
              </span>
              <span className="font-display text-lg font-bold">Career Explorer</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              The future of career discovery for students in Grades 6–12. Explore, don&apos;t just
              read.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              <li>
                <Link href="/aptitude" className="transition hover:text-ink">
                  Aptitude Test
                </Link>
              </li>
              <li>
                <Link href="/explore" className="transition hover:text-ink">
                  Career Universe
                </Link>
              </li>
              <li>
                <Link href="/careers" className="transition hover:text-ink">
                  All Careers
                </Link>
              </li>
              <li>
                <Link href="/compare" className="transition hover:text-ink">
                  Compare Careers
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="transition hover:text-ink">
                  AI Assistant
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink">Popular Fields</h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-ink-soft">
              {FIELDS.slice(0, 8).map((f) => (
                <li key={f.id}>
                  <Link
                    href={`/careers?field=${f.id}`}
                    className="transition hover:text-ink"
                  >
                    {f.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-ink-faint sm:flex-row">
          <p>© {new Date().getFullYear()} Career Explorer. Built for curious minds.</p>
          <p>Data compiled for educational guidance — verify specifics before major decisions.</p>
        </div>
      </div>
    </footer>
  );
}
