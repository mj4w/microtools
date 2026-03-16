import Image from "next/image";
import Link from "next/link";
import { allTools, toolCategories } from "@/data/tools/catalog";

const stats = [
  { value: `${toolCategories.length}`, label: "organized categories" },
  { value: `${allTools.length}`, label: "planned and live tools" },
  {
    value: `${allTools.filter((tool) => tool.status === "live").length}`,
    label: "working tools available now",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <section className="relative isolate mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 sm:px-10 lg:px-12">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[radial-gradient(circle_at_top_left,_rgba(255,141,76,0.34),_transparent_42%),radial-gradient(circle_at_top_right,_rgba(34,197,94,0.18),_transparent_34%),linear-gradient(180deg,_rgba(255,248,236,0.98),_rgba(255,255,255,0.92))]" />
        <div className="pointer-events-none absolute inset-x-6 bottom-10 -z-10 h-72 rounded-full bg-[radial-gradient(circle,_rgba(17,24,39,0.1),_transparent_65%)] blur-3xl" />

        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Image
              src="/micro-tools-logo.svg"
              alt="micro-tools logo"
              width={52}
              height={52}
              priority
              className="h-13 w-13 rounded-2xl"
            />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.4em] text-[var(--muted)]">
                Micro-Tools
              </p>
              <p className="mt-2 text-sm text-[var(--soft)]">
                Categorized online tools for text, web, images, security, and more.
              </p>
            </div>
          </div>
          <Link
            href="/tools"
            className="rounded-full border border-[var(--border)] bg-white/70 px-4 py-2 text-sm font-medium text-[var(--foreground)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
          >
            Explore Tools
          </Link>
        </header>

        <div className="grid flex-1 items-center gap-14 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
          <section className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/80 px-3 py-1 text-sm text-[var(--soft)] shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              Browse by category instead of hunting through one long list
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div>
              </div>
            </div>

            <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-balance sm:text-6xl lg:text-7xl">
              One home for practical micro tools.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--soft)] sm:text-xl">
              Open `micro-tools` to find text tools, developer utilities,
              security helpers, image converters, random generators, and online
              service tools in a clean categorized directory.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/tools"
                className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-medium text-[var(--background)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(15,23,42,0.2)]"
              >
                Open Tools Directory
              </Link>
              <a
                href="#request-tool"
                className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-white/70 px-6 py-3 text-sm font-medium text-[var(--foreground)] transition hover:-translate-y-0.5 hover:bg-white"
              >
                Request A Tool
              </a>
            </div>

            <dl className="mt-12 grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[1.75rem] border border-[var(--border)] bg-white/75 p-5 shadow-[0_18px_45px_rgba(15,23,42,0.06)] backdrop-blur"
                >
                  <dt className="text-sm leading-6 text-[var(--soft)]">
                    {stat.label}
                  </dt>
                  <dd className="mt-3 text-3xl font-semibold tracking-[-0.05em]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <aside className="relative">
            <div className="absolute -left-4 top-8 hidden h-24 w-24 rounded-full bg-[var(--accent)]/20 blur-2xl sm:block" />
            <div className="absolute -right-6 bottom-8 hidden h-28 w-28 rounded-full bg-emerald-300/30 blur-2xl sm:block" />
            <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(247,243,235,0.9))] p-6 shadow-[0_30px_80px_rgba(15,23,42,0.12)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                    Category Snapshot
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">
                    Built around clear sections
                  </h2>
                </div>
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-300" />
                  <span className="h-3 w-3 rounded-full bg-amber-300" />
                  <span className="h-3 w-3 rounded-full bg-emerald-300" />
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {toolCategories.slice(0, 4).map((category) => (
                  <div
                    key={category.id}
                    className="rounded-[1.5rem] border border-[var(--border)] bg-white/90 p-4 transition hover:translate-x-1 hover:border-[var(--foreground)]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-lg font-medium">{category.name}</p>
                        <p className="mt-2 text-sm leading-6 text-[var(--soft)]">
                          {category.description}
                        </p>
                      </div>
                      <span className="rounded-full bg-[var(--panel)] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[var(--soft)]">
                        {category.tools.length} tools
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section
        id="categories"
        className="mx-auto max-w-7xl px-6 pb-10 sm:px-10 lg:px-12"
      >
        <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Categories
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
              Browse tools the way people actually look for them.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[var(--soft)] sm:text-base">
            The homepage now mirrors the site structure, with clear sections for
            text, security, images, developer workflows, utilities, and online services.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {toolCategories.map((category) => (
            <article
              key={category.id}
              className="rounded-[1.75rem] border border-[var(--border)] bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(15,23,42,0.12)]"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface)] text-sm font-mono uppercase">
                  {category.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <span className="rounded-full bg-[var(--panel)] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[var(--soft)]">
                  {category.tools.length} tools
                </span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.04em]">
                {category.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--soft)] sm:text-base">
                {category.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {category.tools.slice(0, 3).map((tool) => (
                  <span
                    key={tool.id}
                    className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--soft)]"
                  >
                    {tool.name}
                  </span>
                ))}
              </div>
              {category.href ? (
                <Link
                  href={category.href}
                  className="mt-6 inline-flex text-sm font-medium text-[var(--foreground)] transition hover:text-[var(--muted)]"
                >
                  Open category
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section
        id="why"
        className="mx-auto max-w-7xl px-6 py-18 sm:px-10 lg:px-12"
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-[2rem] border border-[var(--border)] bg-[var(--panel)] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Clear structure
            </p>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em]">
              Tools grouped by purpose
            </h3>
            <p className="mt-3 text-sm leading-7 text-[var(--soft)] sm:text-base">
              The homepage and tools page now share the same category model, so
              the site feels consistent instead of improvised.
            </p>
          </article>

          <article className="rounded-[2rem] border border-[var(--border)] bg-[var(--panel)] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Fast access
            </p>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em]">
              Search first, click less
            </h3>
            <p className="mt-3 text-sm leading-7 text-[var(--soft)] sm:text-base">
              People can jump straight into the directory and search by tool
              name, category, or use case.
            </p>
          </article>

          <article className="rounded-[2rem] border border-[var(--border)] bg-[var(--panel)] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Ready to scale
            </p>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em]">
              Built for more tool pages
            </h3>
            <p className="mt-3 text-sm leading-7 text-[var(--soft)] sm:text-base">
              The catalog data can now drive dedicated routes later without
              reworking the homepage structure again.
            </p>
          </article>
        </div>
      </section>

      <section
        id="request-tool"
        className="mx-auto max-w-7xl px-6 py-6 sm:px-10 lg:px-12"
      >
        <div className="grid gap-6 rounded-[2rem] border border-[var(--border)] bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.06)] sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Request Form
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
              Request the next micro tool.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--soft)] sm:text-base">
              If you want a new utility added in the future, send the tool name,
              what it should do, and any details that would make it useful.
            </p>
            <p className="mt-4 text-sm text-[var(--soft)]">
              Contact:{" "}
              <a
                href="mailto:devmarcel30@gmail.com"
                className="font-medium text-[var(--foreground)] underline underline-offset-4"
              >
                devmarcel30@gmail.com
              </a>
            </p>
          </div>

          <form
            action="mailto:devmarcel30@gmail.com"
            method="post"
            encType="text/plain"
            className="grid gap-4"
          >
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Your name</span>
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="w-full rounded-[1rem] border border-[var(--border)] bg-[var(--panel)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Requested tool</span>
              <input
                type="text"
                name="tool"
                placeholder="Example: PDF merger or SVG optimizer"
                className="w-full rounded-[1rem] border border-[var(--border)] bg-[var(--panel)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium">What should it do?</span>
              <textarea
                name="details"
                rows={6}
                placeholder="Explain the use case, expected inputs, outputs, and any specific behavior."
                className="w-full rounded-[1rem] border border-[var(--border)] bg-[var(--panel)] px-4 py-3 text-sm leading-7 outline-none transition focus:border-[var(--accent)]"
              />
            </label>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-6 text-[var(--soft)]">
                Submitting opens your email app with the request details.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-medium text-[var(--background)] transition hover:-translate-y-0.5"
              >
                Send Request
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-6 text-sm text-[var(--soft)] sm:flex-row sm:items-center sm:justify-between">
          <p>Built by Marcel Aribal.</p>
          <p>
            Credit: micro-tools by Marcel Aribal •{" "}
            <a
              href="mailto:devmarcel30@gmail.com"
              className="font-medium text-[var(--foreground)] underline underline-offset-4"
            >
              devmarcel30@gmail.com
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
