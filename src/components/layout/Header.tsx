import Link from "next/link";
import { AccountLink } from "@/components/layout/AccountLink";
import { JoinLink } from "@/components/layout/JoinLink";
import { BrandMark } from "@/components/layout/BrandMark";
import { SiteOnly } from "@/components/layout/AppRoute";
import { storeHome } from "@/lib/data/protocols";

/** Peptides and Labs lead; everything else follows. Supplements lives under Protocols. */
const links = [
  { href: "/peptides", label: "Peptides" },
  { href: "/labs", label: "Labs" },
  { href: "/ai", label: "Aevum AI" },
];

const navLink = "text-[0.85rem] font-medium text-mute no-underline hover:text-ink";
const navLead = "text-[0.85rem] font-semibold text-ink no-underline hover:text-pine";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-sheet focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-x-4 px-4 py-2.5 sm:px-6 md:py-4">
        <BrandMark />
        <SiteOnly>
          <Link
            href="/peptides"
            className="btn-primary !hidden !min-h-10 !px-5 !py-2 md:!inline-flex"
          >
            Browse peptides
          </Link>
        </SiteOnly>
        <nav
          aria-label="Primary"
          className="hidden w-full flex-wrap items-center gap-x-5 gap-y-1 md:flex lg:w-auto lg:gap-x-8"
        >
          {links.slice(0, 2).map((link) => (
            <Link key={link.href} href={link.href} className={navLead}>
              {link.label}
              {link.href === "/labs" ? (
                <span className="ml-1.5 rounded-full bg-pine/10 px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-pine">
                  Soon
                </span>
              ) : null}
            </Link>
          ))}
          <div className="group relative">
            <Link href="/peptides" className={navLink} aria-haspopup="true">
              Protocols
            </Link>
            <div className="invisible absolute left-0 top-full z-50 pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="min-w-52 rounded-2xl border border-rule bg-sheet p-2 shadow-lg">
                <Link href="/peptides" className="block rounded-xl px-3 py-2.5 text-sm text-ink no-underline hover:bg-panel">
                  All peptides
                </Link>
                <Link href="/calculator" className="block rounded-xl px-3 py-2.5 text-sm text-ink no-underline hover:bg-panel">
                  Vial calculator
                </Link>
                <Link href="/stacks" className="block rounded-xl px-3 py-2.5 text-sm text-ink no-underline hover:bg-panel">
                  Stacks
                </Link>
                <Link href="/supplements" className="block rounded-xl px-3 py-2.5 text-sm text-ink no-underline hover:bg-panel">
                  Supplements
                </Link>
                <a href={storeHome} target="_blank" rel="noopener" className="mt-1 block rounded-xl border-t border-rule px-3 py-2.5 text-sm font-medium text-pine-deep no-underline hover:bg-panel">
                  Shop at NovaEvum ↗
                </a>
              </div>
            </div>
          </div>
          {links.slice(2).map((link) => (
            <Link key={link.href} href={link.href} className={navLink}>
              {link.label}
            </Link>
          ))}
          <JoinLink
            className={navLink}
            accentClassName="inline-flex h-9 items-center rounded-full border border-rule bg-sheet px-4 text-[0.85rem] font-medium text-ink no-underline shadow-sm transition-colors hover:border-pine hover:text-pine-deep"
          />
          <AccountLink className={navLink} />
        </nav>
      </div>
    </header>
  );
}
