import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-5">
      <div className="text-center">
        <p className="font-display text-7xl font-extrabold text-gradient">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold">This path doesn&apos;t exist yet</h1>
        <p className="mt-3 text-ink-soft">But there are plenty of others waiting to be explored.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/explore" className="btn btn-primary">
            Enter the Universe
          </Link>
          <Link href="/careers" className="btn btn-ghost">
            Browse careers
          </Link>
        </div>
      </div>
    </div>
  );
}
