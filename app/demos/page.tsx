import Link from "next/link";
import { DEMOS } from "@/lib/demos";

export const metadata = { title: "Four design directions", robots: { index: false } };

export default function DemoIndex() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Four directions</h1>
      <p className="mt-3 text-muted">
        Each one is centred, has a photo pane, and takes its idea from a real object in security work. Use the bar at
        the bottom of any demo to try your own photo; it stays in this browser tab.
      </p>
      <ol className="mt-12 grid gap-4 text-left sm:grid-cols-2">
        {DEMOS.map((d, i) => (
          <li key={d.slug}>
            <Link
              href={`/demos/${d.slug}/`}
              className="block h-full rounded-xl border border-line-2 bg-surface p-6 transition hover:border-accent"
            >
              <span className="font-mono text-sm text-accent">Demo {i + 1}</span>
              <span className="mt-1 block text-2xl font-semibold">{d.name}</span>
              <span className="mt-2 block text-muted">{d.blurb}</span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
