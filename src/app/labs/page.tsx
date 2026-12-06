import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/home/Faq";
import { Reveal } from "@/components/home/Reveal";
import { WaitlistForm } from "@/components/labs/WaitlistForm";
import { prescribeFromLabs, sampleLabFlags } from "@/lib/labs/prescriptions";

export const metadata: Metadata = {
  title: "Labs",
  description:
    "Aevum Biolabs: a blood test built for performance, reviewed by a licensed practitioner, with peptide worksheets matched to your results.",
};

const wrap = "mx-auto max-w-7xl px-4 sm:px-6";
const display = "font-display font-medium tracking-[-0.035em]";
const centeredHeading = `${display} text-center text-4xl leading-[1.05] sm:text-5xl lg:text-6xl`;
const sectionHeading = `${display} text-[2.2rem] leading-[1.05] sm:text-5xl`;
const subhead = "mx-auto mt-4 max-w-xl text-center text-lg text-mute";
const band = "py-16 sm:py-24 lg:py-28";

const prescriptions = prescribeFromLabs(sampleLabFlags);

const panels = [
  {
    title: "Metabolic health",
    markers: ["Glucose", "HbA1c", "Insulin"],
    body: "How well you handle sugar and fuel. The starting point for body composition and making weight.",
  },
  {
    title: "Recovery & inflammation",
    markers: ["hs-CRP", "Creatine kinase"],
    body: "Whether training is outpacing recovery, and how much background inflammation you carry.",
  },
  {
    title: "Growth & hormones",
    markers: ["IGF-1", "Testosterone", "Cortisol"],
    body: "The growth hormone axis and the hormones behind strength, lean mass and stress.",
  },
  {
    title: "Thyroid",
    markers: ["TSH", "Free T4"],
    body: "Energy, temperature and metabolic rate, which shape how hard you can train.",
  },
  {
    title: "Heart",
    markers: ["ApoB", "LDL", "HDL", "Triglycerides"],
    body: "Cardiovascular risk, worth knowing before and during any protocol.",
  },
  {
    title: "Nutrients & organs",
    markers: ["Ferritin", "Vitamin D", "B12", "ALT", "eGFR"],
    body: "Iron, vitamins, liver and kidney function: the basics that quietly cap performance.",
  },
];

const sample = [
  { name: "IGF-1", value: "182", unit: "ng/mL", position: 48, tone: "bg-recovery", label: "Watch" },
  { name: "hs-CRP", value: "2.4", unit: "mg/L", position: 72, tone: "bg-strain", label: "Watch" },
  { name: "Vitamin D", value: "48", unit: "nmol/L", position: 22, tone: "bg-strain", label: "Low" },
  { name: "HbA1c", value: "5.2", unit: "%", position: 40, tone: "bg-recovery", label: "In range" },
  { name: "Ferritin", value: "96", unit: "µg/L", position: 55, tone: "bg-recovery", label: "In range" },
];

const included = [
  ["Performance blood panel", "Hormones, recovery, metabolic, heart, thyroid and nutrients"],
  ["Practitioner review", "A licensed practitioner reads every result"],
  ["Peptide worksheets from your flags", "Matched to the Aevum register from out-of-range markers"],
  ["Results dashboard", "Every marker in plain words, with clear ranges"],
  ["Training and recovery tracking", "Sessions, sleep and heart-rate beside your results"],
  ["Aevum AI", "Ask questions anytime"],
  ["Retesting", "See what changed every three to six months"],
];

const faqs = [
  {
    q: "When does Aevum Biolabs open?",
    a: "We're lining up a partner lab and practitioners now. Join the waitlist and you'll get one email the day it opens.",
  },
  {
    q: "How do peptides get matched to my labs?",
    a: "Out-of-range markers map to educational worksheets in the Aevum register — for example elevated CRP toward recovery peptides, low IGF-1 toward GH-axis compounds, metabolic flags toward labelled incretins. A licensed practitioner reviews before anything is run. This is not an automatic prescription.",
  },
  {
    q: "How much will it cost?",
    a: "Pricing isn't set yet. Waitlist members will see it first.",
  },
  {
    q: "Is this a DNA test?",
    a: "No. It's a blood test. Your blood shows what's happening in your body right now and changes as you train.",
  },
  {
    q: "Who sees my results?",
    a: (
      <>
        You and the practitioner who orders your test. Results are never sold.{" "}
        <Link href="/privacy" className="text-ink underline decoration-rule underline-offset-4">
          Read the privacy policy
        </Link>
        .
      </>
    ),
  },
];

function RangeBar({ position, tone }: { position: number; tone: string }) {
  return (
    <div className="relative h-1.5 flex-1" aria-hidden>
      <div className="absolute inset-0 rounded-full bg-[linear-gradient(to_right,var(--color-strain)_0%,var(--color-recovery)_30%,var(--color-recovery)_65%,var(--color-strain)_100%)] opacity-35" />
      <span
        className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white ${tone}`}
        style={{ left: `${position}%` }}
      />
    </div>
  );
}

function PhoneMock() {
  return (
    <div className="relative mx-auto w-full max-w-[17.5rem] rounded-[2.25rem] border border-rule bg-ink p-2 shadow-[0_40px_80px_-28px_rgba(20,32,27,0.45)] sm:w-[19rem] sm:rounded-[2.75rem] sm:p-2.5">
      <div className="overflow-hidden rounded-[1.85rem] bg-sheet text-ink sm:rounded-[2.25rem]">
        <div className="flex items-center justify-between px-5 pb-1 pt-3 text-[0.65rem] font-semibold sm:px-6">
          <span>9:41</span>
          <span className="h-4 w-16 rounded-full bg-ink" />
          <span>100%</span>
        </div>
        <div className="px-4 pb-5 pt-3 sm:px-5 sm:pb-6">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-pine">
            Aevum Biolabs
          </p>
          <p className="mt-3 text-sm text-mute">Your results</p>
          <div className="mt-2 flex items-end justify-between">
            <p className="font-display text-4xl tracking-[-0.04em] sm:text-5xl">82</p>
            <p className="pb-1.5 text-right text-xs text-mute">
              Performance score
              <br />
              <span className="text-recovery">3 to improve</span>
            </p>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-1.5 text-center text-[0.65rem]">
            {[
              ["17", "In range", "text-recovery"],
              ["2", "Watch", "text-strain"],
              ["1", "Low", "text-strain"],
            ].map(([count, label, colour]) => (
              <div key={label} className="rounded-xl bg-paper py-2">
                <p className={`text-base font-semibold ${colour}`}>{count}</p>
                <p className="text-mute">{label}</p>
              </div>
            ))}
          </div>
          <ul className="mt-4 divide-y divide-rule">
            {sample.map((marker) => (
              <li key={marker.name} className="py-2.5">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-medium">{marker.name}</span>
                  <span className="tabular-nums text-mute">
                    {marker.value} {marker.unit}
                  </span>
                </div>
                <div className="mt-2">
                  <RangeBar position={marker.position} tone={marker.tone} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const miniCard = "w-full max-w-[15rem] rounded-2xl border border-rule bg-sheet p-4 shadow-sm";

const stepVisuals: React.ReactNode[] = [
  <div key="test" className={miniCard}>
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-recovery/15 text-recovery">
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <div>
        <p className="text-sm font-medium">Blood draw booked</p>
        <p className="text-xs text-mute">Partner lab · 10 minutes</p>
      </div>
    </div>
  </div>,
  <div key="understand" className={miniCard}>
    {sample.slice(0, 3).map((marker) => (
      <div key={marker.name} className="py-1.5">
        <div className="flex justify-between text-xs">
          <span>{marker.name}</span>
          <span className="text-mute">{marker.label}</span>
        </div>
        <div className="mt-1.5">
          <RangeBar position={marker.position} tone={marker.tone} />
        </div>
      </div>
    ))}
  </div>,
  <div key="plan" className={miniCard}>
    <p className="text-xs text-mute">From your flags</p>
    <p className="mt-1 text-sm font-medium">Peptide worksheet ready</p>
    <ul className="mt-3 space-y-2 text-xs">
      {prescriptions.slice(0, 3).map((item) => (
        <li key={item.slug} className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-pine" />
          {item.name}
        </li>
      ))}
    </ul>
  </div>,
  <div key="retest" className={miniCard}>
    <p className="text-xs text-mute">Vitamin D</p>
    <svg viewBox="0 0 200 70" className="mt-2 w-full" aria-hidden>
      <path d="M8 58 C 60 54, 90 36, 192 14" fill="none" stroke="var(--color-recovery)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="8" cy="58" r="4" fill="white" stroke="var(--color-strain)" strokeWidth="2.5" />
      <circle cx="100" cy="34" r="4" fill="white" stroke="var(--color-recovery)" strokeWidth="2.5" />
      <circle cx="192" cy="14" r="4" fill="var(--color-recovery)" />
    </svg>
    <div className="mt-1 flex justify-between text-[0.65rem] text-mute">
      <span>Today</span>
      <span>3 months</span>
      <span>6 months</span>
    </div>
  </div>,
];

const steps = [
  { title: "Get tested", body: "One quick blood draw at a partner lab near you, ordered by a licensed practitioner." },
  { title: "See what matters", body: "Your dashboard shows what's working, what needs attention, and where to focus first." },
  {
    title: "Get your peptide plan",
    body: "Out-of-range markers map to educational worksheets in the register. A practitioner reviews before anything is run.",
  },
  { title: "Track and retest", body: "Test again in three to six months and watch the numbers move." },
];

export default function LabsPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-rule">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_90%_0%,rgb(31_107_87/0.1),transparent_55%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-8 sm:gap-14 sm:px-6 sm:py-20 lg:min-h-[78vh] lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-6">
            <p className="eyebrow">Aevum Biolabs · Coming soon</p>
            <h1 className={`mt-4 ${display} text-[2.15rem] leading-[1.05] sm:mt-5 sm:text-6xl lg:text-7xl`}>
              Peptides prescribed from your bloodwork.
            </h1>
            <p className="mt-4 max-w-md text-base text-mute sm:mt-6 sm:text-lg">
              One performance panel. Flags become educational peptide worksheets
              from the Aevum register — reviewed by a licensed practitioner,
              never an automatic clinic order.
            </p>
            <div className="mt-6 sm:mt-8">
              <WaitlistForm id="join" tone="light" />
            </div>
          </div>
          <div className="mx-auto w-full max-w-xs lg:col-span-6 lg:max-w-none">
            <PhoneMock />
          </div>
        </div>
      </section>

      <section className={`${wrap} ${band}`} aria-labelledby="rx-heading">
        <Reveal>
          <p className="eyebrow text-center">Sample athlete · demo flags</p>
          <h2 id="rx-heading" className={`mt-4 ${centeredHeading}`}>
            From these results, this peptide plan.
          </h2>
          <p className={subhead}>
            Real matching logic on demo markers. Your live Labs membership will
            run the same map after a practitioner review.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-mute">
              Flagged markers
            </h3>
            <ul className="mt-4 divide-y divide-rule rounded-3xl border border-rule bg-sheet">
              {sampleLabFlags
                .filter((flag) => flag.status !== "in-range")
                .map((flag) => (
                  <li key={flag.marker} className="flex items-start justify-between gap-4 px-5 py-4">
                    <div>
                      <p className="font-medium">{flag.marker}</p>
                      <p className="text-sm text-mute">{flag.detail}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-strain/15 px-2.5 py-1 text-xs capitalize text-strain">
                      {flag.status}
                    </span>
                  </li>
                ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-mute">
              Peptide worksheets matched
            </h3>
            <ul className="mt-4 space-y-3">
              {prescriptions.map((rx) => (
                <li key={rx.slug}>
                  <Link
                    href={`/peptides/${rx.slug}`}
                    className="block rounded-3xl border border-rule bg-sheet p-5 no-underline transition-shadow hover:shadow-[0_20px_50px_-28px_rgba(20,32,27,0.35)]"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-xl font-medium tracking-tight text-ink">{rx.name}</p>
                      <p className="font-mono text-xs text-mute">
                        via {rx.fromMarkers.join(", ")}
                      </p>
                    </div>
                    <p className="mt-2 text-mute">{rx.reason}</p>
                    <p className="mt-3 text-sm text-pine">{rx.worksheet}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-dim">
              Educational reconstitution worksheets only. Not a prescription.
              Nutrient lows (for example Vitamin D) still start with
              supplementation and diet — peptides are never the first fix for a
              simple deficiency.
            </p>
          </div>
        </div>
      </section>

      <section className={`scroll-mt-28 bg-sheet ${band}`} aria-labelledby="how-heading">
        <div className={wrap}>
          <Reveal>
            <h2 id="how-heading" className={centeredHeading}>
              How it works
            </h2>
            <p className={subhead}>One blood draw, then a peptide plan that keeps up with you.</p>
          </Reveal>
          <ol className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 90}>
                  <div className="relative flex aspect-[4/3.4] items-center justify-center overflow-hidden rounded-3xl border border-rule bg-paper p-5">
                    <span className="absolute left-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-pine text-xs font-semibold text-on-accent">
                      {index + 1}
                    </span>
                    {stepVisuals[index]}
                  </div>
                  <h3 className="mt-5 text-xl tracking-[-0.01em]">{step.title}</h3>
                  <p className="mt-2 text-mute">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="panel-heading">
        <div className={`${wrap} ${band}`}>
          <Reveal>
            <h2 id="panel-heading" className={centeredHeading}>
              What we&apos;ll test
            </h2>
            <p className={subhead}>The markers that matter for training, across six areas of your health.</p>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
            {panels.map((panel, index) => (
              <li key={panel.title}>
                <Reveal delay={index * 70} className="h-full">
                  <div className="h-full rounded-3xl border border-rule bg-sheet p-6 sm:p-8">
                    <h3 className="text-xl tracking-[-0.01em]">{panel.title}</h3>
                    <p className="mt-3 text-mute">{panel.body}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {panel.markers.map((marker) => (
                        <li key={marker} className="rounded-full bg-panel px-3 py-1 text-sm">
                          {marker}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`bg-sheet ${band}`} aria-labelledby="included-heading">
        <div className={wrap}>
          <Reveal>
            <p className="text-center text-mute">Aevum Biolabs membership</p>
            <h2 id="included-heading" className={`mt-3 ${centeredHeading}`}>
              Everything that&apos;s included
            </h2>
          </Reveal>
          <dl className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-2xl border border-rule">
            {included.map(([name, detail], index) => (
              <div
                key={name}
                className={`grid gap-1 px-5 py-3.5 sm:grid-cols-[1fr_1.4fr] sm:gap-6 ${
                  index % 2 === 0 ? "bg-paper" : "bg-sheet"
                }`}
              >
                <dt>{name}</dt>
                <dd className="text-mute">{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-center text-sm text-mute">Pricing announced at launch.</p>
          <div className="mt-8 flex justify-center">
            <a href="#join" className="btn-primary">
              Join the waitlist
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-rule">
        <div className={`${wrap} ${band}`}>
          <Reveal>
            <h2 className={centeredHeading}>Questions</h2>
          </Reveal>
          <div className="mx-auto mt-10 max-w-3xl">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <section className={`${wrap} pb-16 sm:pb-24`}>
        <div className="stage overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:rounded-[2.5rem] sm:px-12 sm:py-20">
          <h2 className={`${sectionHeading}`}>Be first in line.</h2>
          <p className="mx-auto mt-5 max-w-md text-lg text-mute">
            Join the waitlist and we&apos;ll email you once, the day Aevum Biolabs opens.
          </p>
          <a href="#join" className="btn-primary mt-10">
            Join the waitlist
          </a>
          <p className="mt-10 text-sm text-dim">
            Educational only. Not medical advice.{" "}
            <Link href="/disclaimer" className="underline decoration-rule underline-offset-4">
              Full disclaimer
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
