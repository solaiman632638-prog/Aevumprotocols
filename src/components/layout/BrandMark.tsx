import Link from "next/link";

type Props = {
  href?: string;
  className?: string;
  /** Light mark for dark backgrounds (the footer). */
  inverted?: boolean;
};

/**
 * Crossbar-less A + “evum”, with Performance under it — the site mark.
 * Aevum Biolabs is the blood-testing product, not the global brand lockup.
 */
export function BrandMark({ href = "/", className = "", inverted = false }: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex flex-col items-start leading-none ${inverted ? "text-white" : "text-ink"} no-underline ${className}`}
      aria-label="Aevum Performance home"
    >
      <span className="flex items-baseline text-lg font-light uppercase tracking-[0.22em] sm:text-xl sm:tracking-[0.28em]">
        <svg
          aria-hidden
          viewBox="0 0 10 10"
          className="mr-[0.28em] h-[0.7em] w-[0.72em] self-center overflow-visible"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinejoin="miter"
        >
          <path d="M0.4 10 L5 0.3 L9.6 10" />
        </svg>
        <span aria-hidden>evum</span>
      </span>
      <span className={`mt-1 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.18em] ${inverted ? "text-emerald-300" : "text-pine"} sm:text-[0.65rem] sm:tracking-[0.22em]`}>
        Performance
      </span>
    </Link>
  );
}
