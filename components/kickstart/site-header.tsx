import Link from "next/link";
import { Dots } from "@/components/Dots";

const nav = [
  { href: "/kickstart/start", label: "Get set up" },
  { href: "/kickstart/build", label: "Start building" },
  { href: "/kickstart/help", label: "Help" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* The Workpool dots go home to workpool.app; the name goes to the start of the class. */}
        <div className="flex items-center gap-2.5">
          <Link href="/" aria-label="Workpool home" className="flex rounded-full transition hover:opacity-80">
            <Dots size="0.875rem" />
          </Link>
          <Link href="/kickstart" className="font-display text-lg font-semibold tracking-tight">
            Kickstart
          </Link>
        </div>
        <nav className="flex items-center gap-1 text-sm">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-full px-3.5 py-2 text-ink-soft transition hover:bg-paper-2 hover:text-ink"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
