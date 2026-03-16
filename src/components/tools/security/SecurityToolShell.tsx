import Image from "next/image";
import Link from "next/link";

type SecurityToolShellProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export default function SecurityToolShell({
  title,
  description,
  children,
}: Readonly<SecurityToolShellProps>) {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="relative isolate border-b border-[var(--border)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top_left,_rgba(255,141,76,0.28),_transparent_42%),linear-gradient(180deg,_rgba(255,248,236,0.98),_rgba(255,255,255,0.92))]" />
        <div className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-12">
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
                  Functional security tools with dedicated URLs.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link
                href="/tools/security"
                className="rounded-full border border-[var(--border)] bg-white/70 px-4 py-2 text-sm font-medium backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
              >
                Security Tools
              </Link>
              <Link
                href="/tools"
                className="rounded-full border border-[var(--border)] bg-white/70 px-4 py-2 text-sm font-medium backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
              >
                All Tools
              </Link>
            </div>
          </header>

          <div className="mt-14 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Security Tool
            </p>
            <h1 className="mt-4 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--soft)]">
              {description}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 sm:px-10 lg:px-12">
        {children}
      </section>
    </main>
  );
}
