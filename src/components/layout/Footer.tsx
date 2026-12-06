import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";
import { storeHome } from "@/lib/data/protocols";

export function Footer() {
  return (
    <footer className="relative z-10 mt-auto border-t border-rule bg-sheet">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div className="max-w-xl">
          <BrandMark className="mb-4" />
          <p className="text-sm text-mute">
            Educational health and research information. Not medical advice.
            Research compounds are not for human use.{" "}
            <Link href="/disclaimer" className="text-pine-deep underline decoration-rule underline-offset-2">
              Full disclaimer
            </Link>
            .
          </p>
          <p className="mt-3 text-sm text-mute">
            Vials and reconstitution supplies from{" "}
            <a href={storeHome} target="_blank" rel="noopener" className="font-medium text-pine-deep underline decoration-rule underline-offset-2">
              NovaEvum, our peptide store
            </a>
            .
          </p>
        </div>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-mute">
          <a href={storeHome} target="_blank" rel="noopener" className="text-mute no-underline hover:text-ink">Shop NovaEvum</a>
          <Link href="/labs" className="text-mute no-underline hover:text-ink">Labs</Link>
          <Link href="/privacy" className="text-mute no-underline hover:text-ink">Privacy</Link>
          <Link href="/terms" className="text-mute no-underline hover:text-ink">Terms</Link>
          <Link href="/account" className="text-mute no-underline hover:text-ink">Account</Link>
        </nav>
      </div>
    </footer>
  );
}
