import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Offline",
  description: "You're offline — reconnect to keep exploring careers.",
};

export default function OfflinePage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 pt-28">
      <div className="glass max-w-md rounded-4xl p-10 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-cyan text-3xl">
          🧭
        </span>
        <h1 className="mt-6 font-display text-2xl font-bold">You&apos;re offline</h1>
        <p className="mt-3 text-ink-soft">
          Career Explorer needs a connection to load fresh pages. Any pages you&apos;ve already
          visited will still work — check your network and try again.
        </p>
        <Link href="/" className="btn btn-primary mt-7 px-6 py-3">
          Try the home page
        </Link>
      </div>
    </div>
  );
}
