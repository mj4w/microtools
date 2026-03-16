"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { allTools, toolCategories } from "@/data/tools/catalog";

export default function ToolsDirectory() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const visibleCategories = toolCategories
    .map((category) => ({
      ...category,
      tools: normalizedQuery
        ? category.tools.filter((tool) => {
            const searchable = allTools.find((item) => item.id === tool.id);
            return searchable?.searchText.includes(normalizedQuery);
          })
        : category.tools,
    }))
    .filter((category) => category.tools.length > 0);

  const liveCount = allTools.filter((tool) => tool.status === "live").length;

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="relative isolate border-b border-[var(--border)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(circle_at_top_left,_rgba(255,141,76,0.28),_transparent_40%),linear-gradient(180deg,_rgba(255,248,236,0.98),_rgba(255,255,255,0.92))]" />
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
          <header className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image
                src="/micro-tools-logo.svg"
                alt="micro-tools logo"
                width={52}
                height={52}
                className="h-13 w-13 rounded-2xl"
              />
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.4em] text-[var(--muted)]">
                  Micro-Tools
                </p>
                <p className="mt-2 text-sm text-[var(--soft)]">
                  Categorized tool library with a cleaner project structure.
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="rounded-full border border-[var(--border)] bg-white/70 px-4 py-2 text-sm font-medium backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
            >
              Back Home
            </Link>
          </header>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_22rem]">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                Tools Directory
              </p>
              <h1 className="mt-4 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">
                Browse micro tools by category.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--soft)]">
                Text tools, security helpers, image utilities, developer tools,
                and service-based tools all live here in one searchable page.
              </p>
            </div>

            <div className="grid gap-4 rounded-[2rem] border border-[var(--border)] bg-white/85 p-5 shadow-[0_24px_55px_rgba(15,23,42,0.08)]">
              <div>
                <p className="text-sm text-[var(--soft)]">Categories</p>
                <p className="mt-2 text-3xl font-semibold tracking-[-0.05em]">
                  {toolCategories.length}
                </p>
              </div>
              <div>
                <p className="text-sm text-[var(--soft)]">Total tools</p>
                <p className="mt-2 text-3xl font-semibold tracking-[-0.05em]">
                  {allTools.length}
                </p>
              </div>
              <div>
                <p className="text-sm text-[var(--soft)]">Live now</p>
                <p className="mt-2 text-3xl font-semibold tracking-[-0.05em]">
                  {liveCount}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-[2rem] border border-[var(--border)] bg-white/85 p-4 shadow-[0_24px_55px_rgba(15,23,42,0.08)] sm:p-5">
            <label className="block">
              <span className="mb-3 block font-mono text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                Search Tools
              </span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search JSON formatter, UUID generator, image resizer..."
                className="w-full rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] px-5 py-4 text-base outline-none transition placeholder:text-[var(--soft)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(239,125,50,0.12)]"
              />
            </label>
            <p className="mt-3 text-sm text-[var(--soft)]">
              {visibleCategories.reduce((total, category) => total + category.tools.length, 0)}{" "}
              tool
              {visibleCategories.reduce((total, category) => total + category.tools.length, 0) === 1
                ? ""
                : "s"}{" "}
              found
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-12">
        {visibleCategories.length === 0 ? (
          <div className="rounded-[2rem] border border-[var(--border)] bg-white p-8 text-center shadow-[0_20px_45px_rgba(15,23,42,0.06)]">
            <h2 className="text-2xl font-semibold tracking-[-0.04em]">
              No matching tools
            </h2>
            <p className="mt-3 text-[var(--soft)]">
              Try a broader search like `text`, `json`, `image`, or `generator`.
            </p>
          </div>
        ) : (
          <div className="grid gap-8">
            {visibleCategories.map((category) => (
              <section
                key={category.id}
                className="rounded-[2rem] border border-[var(--border)] bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.06)] sm:p-8"
              >
                <div className="flex flex-col gap-3 border-b border-[var(--border)] pb-5 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                      {category.id.replaceAll("-", " ")}
                    </p>
                    {category.href ? (
                      <Link
                        href={category.href}
                        className="mt-3 inline-block text-3xl font-semibold tracking-[-0.05em] transition hover:text-[var(--muted)]"
                      >
                        {category.name}
                      </Link>
                    ) : (
                      <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em]">
                        {category.name}
                      </h2>
                    )}
                  </div>
                  <p className="max-w-2xl text-sm leading-7 text-[var(--soft)] sm:text-base">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {category.tools.map((tool) => (
                    tool.href ? (
                      <Link
                        key={tool.id}
                        href={tool.href}
                        className="block rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-5 transition hover:-translate-y-0.5 hover:bg-white"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <h3 className="text-xl font-semibold tracking-[-0.04em]">
                            {tool.name}
                          </h3>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] ${
                              tool.status === "live"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-amber-100 text-amber-700"
                            }`}
                          >
                            {tool.status}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-7 text-[var(--soft)] sm:text-base">
                          {tool.description}
                        </p>
                        <div className="mt-5 inline-flex text-sm font-medium text-[var(--foreground)] transition hover:text-[var(--muted)]">
                          Open tool
                        </div>
                      </Link>
                    ) : (
                      <article
                        key={tool.id}
                        className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-5 transition hover:-translate-y-0.5 hover:bg-white"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <h3 className="text-xl font-semibold tracking-[-0.04em]">
                            {tool.name}
                          </h3>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] ${
                              tool.status === "live"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-amber-100 text-amber-700"
                            }`}
                          >
                            {tool.status}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-7 text-[var(--soft)] sm:text-base">
                          {tool.description}
                        </p>
                      </article>
                    )
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
