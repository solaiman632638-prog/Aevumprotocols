"use client";

import Link from "next/link";
import { MotionConfig, motion } from "motion/react";
import { Readiness } from "@/components/home/Readiness";

const ease = [0.16, 1, 0.3, 1] as const;

const promises = [
  "Evidence-ranked peptides",
  "Labs coming soon",
  "Protocols from your data",
];

/**
 * Dual-focus hero: the peptide register now, Biolabs next.
 */
export function Hero({ compounds }: { compounds: number }) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden border-b border-rule">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_90%_0%,rgb(31_107_87/0.1),transparent_55%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:gap-12 sm:px-6 sm:py-16 lg:min-h-[78vh] lg:grid-cols-12 lg:gap-10 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-7"
          >
            <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-rule bg-sheet px-3 py-1.5 text-xs text-mute sm:text-sm">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-pine" />
              <span className="truncate">
                {compounds} peptides · Biolabs coming soon
              </span>
            </p>
            <h1 className="mt-5 font-display text-[2.15rem] font-medium leading-[1.05] tracking-[-0.035em] text-ink sm:mt-6 sm:text-6xl lg:text-7xl">
              Peptides now.
              <br />
              <span className="text-mute">Labs next.</span>
            </h1>
            <p className="mt-4 max-w-lg text-base text-mute sm:mt-6 sm:text-lg">
              Browse the evidence-ranked register and run protocols today. Join
              the waitlist for Aevum Biolabs — bloodwork that maps to peptide
              worksheets, reviewed by a practitioner.
            </p>
            <div className="mt-6 grid gap-3 sm:mt-10 sm:flex sm:flex-wrap">
              <Link href="/peptides" className="btn-primary w-full sm:w-auto">
                Browse peptides
              </Link>
              <Link href="/labs" className="btn-secondary w-full sm:w-auto">
                Labs waitlist
              </Link>
            </div>
            <ul className="mt-6 flex flex-col gap-2 text-sm text-mute sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
              {promises.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <svg
                    aria-hidden
                    viewBox="0 0 16 16"
                    className="h-4 w-4 shrink-0 text-pine"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="M3 8.5 6.5 12 13 4.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="lg:col-span-5"
          >
            <div className="mx-auto w-full max-w-sm rounded-[1.5rem] border border-rule bg-sheet p-1.5 shadow-[0_24px_48px_-24px_rgba(20,32,27,0.35)] sm:max-w-none sm:rounded-[2rem] sm:p-2">
              <div className="overflow-hidden rounded-[1.25rem] bg-paper sm:rounded-[1.6rem]">
                <Readiness />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
