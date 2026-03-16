import Link from "next/link";
import { securityToolsCategory } from "@/data/tools/catalog";

export default function SecurityToolsPage() {
  const tools = securityToolsCategory?.tools ?? [];

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="relative isolate border-b border-[var(--border)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top_left,_rgba(255,141,76,0.28),_transparent_42%),linear-gradient(180deg,_rgba(255,248,236,0.98),_rgba(255,255,255,0.92))]" />
        <div className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-12">
          <header className="flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.4em] text-[var(--muted)]">
                Micro-Tools
              </p>
              <p className="mt-2 text-sm text-[var(--soft)]">
                Dedicated routes for every security utility.
              </p>
            </div>
            <Link
              href="/tools"
              className="rounded-full border border-[var(--border)] bg-white/70 px-4 py-2 text-sm font-medium backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
            >
              All Tools
            </Link>
          </header>

          <div className="mt-14 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Security Tools
            </p>
            <h1 className="mt-4 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">
              Functional security tools with their own pages.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--soft)]">
              Open any security utility directly from its own URL under `/tools/security/...`.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 sm:px-10 lg:px-12">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.href ?? "/tools"}
              className="rounded-[1.75rem] border border-[var(--border)] bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(15,23,42,0.12)]"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface)] text-sm font-mono uppercase">
                  {tool.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-emerald-700">
                  {tool.status}
                </span>
              </div>
              <h2 className="mt-5 text-2xl font-semibold tracking-[-0.04em]">
                {tool.name}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--soft)] sm:text-base">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
