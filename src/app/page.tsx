import Link from "next/link";
import { Faq } from "@/components/home/Faq";
import { GoalExplorer, type Goal } from "@/components/home/GoalExplorer";
import { Hero } from "@/components/home/Hero";
import { PhoneFrame } from "@/components/home/PhoneFrame";
import { Reveal } from "@/components/home/Reveal";
import { Ticker } from "@/components/home/Ticker";
import { Wearables } from "@/components/home/Wearables";
import { compoundRows, counts } from "@/lib/data/compounds";
import { prescribeFromLabs, sampleLabFlags } from "@/lib/labs/prescriptions";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6";
const display = "font-display font-medium tracking-[-0.035em]";
const sectionHeading = `${display} text-[1.85rem] leading-[1.08] sm:text-5xl lg:text-6xl`;
const band = "py-12 sm:py-24 lg:py-28";

const sampleRx = prescribeFromLabs(sampleLabFlags).slice(0, 4);

const pillars = [
  {
    href: "/peptides",
    eyebrow: "Available now",
    title: "Peptide register",
    body: `${counts.total} compounds with protocols, published dosing where it exists, and plain evidence tiers.`,
    cta: "Browse peptides",
    points: ["Evidence-ranked", "Worksheet amounts", "Interaction flags"],
  },
  {
    href: "/labs",
    eyebrow: "Coming soon",
    title: "Aevum Biolabs",
    body: "One performance blood panel. Flags become educational peptide worksheets — reviewed by a licensed practitioner.",
    cta: "Join the waitlist",
    points: ["100+ markers planned", "Peptides from your results", "Retest every 3–6 months"],
  },
];

const steps = [
  {
    title: "Browse the register",
    body: "Every peptide ranked by human evidence — not by popularity.",
  },
  {
    title: "Run a protocol",
    body: "Goals and risk shape an educational worksheet from the catalog.",
  },
  {
    title: "Log every pin",
    body: "Sites, side effects, and training in thirty seconds.",
  },
  {
    title: "Add Labs when it opens",
    body: "Bloodwork maps to peptide worksheets. Practitioner review first.",
  },
];

const tiers = [
  { name: "Best evidenced", body: "Approved human dosing and a trial base.", colour: "bg-recovery" },
  { name: "Reasonable evidence", body: "Human trials, with hazards worth weighing.", colour: "bg-sleep" },
  { name: "Limited evidence", body: "Widely used, mostly animal data.", colour: "bg-strain" },
  { name: "Most uncertain", body: "Known hazards, little known.", colour: "bg-warn" },
];

const faqs = [
  {
    q: "What can I use today vs what’s coming?",
    a: "The peptide register, protocols, calculator, Today log, training, and Aevum AI are live. Aevum Biolabs — blood testing that maps to peptide worksheets — is on the waitlist.",
  },
  {
    q: "Does Aevum tell me how much to take?",
    a: "Aevum shows what is published in the research for each compound, and says plainly when no established human dosing exists. Recommendations are educational worksheets — not medical prescriptions.",
  },
  {
    q: "How will Labs prescribe peptides?",
    a: "Out-of-range markers map to educational worksheets in the register. A licensed practitioner reviews before anything is run. It is not an automatic clinic order.",
  },
  {
    q: "How is the evidence ranked?",
    a: "Every compound sits in one of four tiers, from best evidenced to most uncertain, based on how much human evidence stands behind it and what hazards are known.",
  },
  {
    q: "I compete in tested sport. Is that a problem?",
    a: "Most of these compounds are on the WADA Prohibited List. Check the list for your sport before you run anything.",
  },
];

const goalPicks: { key: string; label: string; blurb: string; slugs: string[] }[] = [
  {
    key: "recovery",
    label: "Recovery & repair",
    blurb: "Tendons, ligaments, and soft tissue. The most asked-about corner of the register, and mostly animal data.",
    slugs: ["bpc-157", "tb-500", "ghk-cu", "kpv"],
  },
  {
    key: "strength",
    label: "Strength & lean mass",
    blurb: "Growth hormone secretagogues and releasing hormones. Two are approved drugs; the rest are research chemicals.",
    slugs: ["tesamorelin", "sermorelin", "ipamorelin", "cjc-1295"],
  },
  {
    key: "engine",
    label: "Engine & endurance",
    blurb: "Mitochondria and exercise mimetics. Striking results in mice, very little in people.",
    slugs: ["mots-c", "slu-pp-332", "ss-31", "aicar"],
  },
  {
    key: "sleep",
    label: "Sleep & regeneration",
    blurb: "Where recovery actually happens. Sleep and circadian peptides, with thin human evidence behind most.",
    slugs: ["dsip", "epitalon", "pinealon", "mk-677"],
  },
  {
    key: "focus",
    label: "Focus & composure",
    blurb: "Nootropic peptides for the mental side of competing. Studied mostly in Russia, rarely replicated elsewhere.",
    slugs: ["semax", "selank", "n-acetyl-semax-amidate", "cerebrolysin"],
  },
  {
    key: "weight",
    label: "Making weight",
    blurb: "Body composition for weight-class and aesthetic athletes. The best-evidenced compounds in the register.",
    slugs: ["tirzepatide", "semaglutide", "retatrutide", "aod-9604"],
  },
];

const rowsBySlug = new Map(compoundRows.map((row) => [row.slug, row]));

const goals: Goal[] = goalPicks.map(({ slugs, ...goal }) => ({
  ...goal,
  compounds: slugs.flatMap((slug) => {
    const row = rowsBySlug.get(slug);
    return row
      ? [{ slug: row.slug, name: row.name, status: row.status, statusLabel: row.statusLabel, score: row.score, primaryUse: row.primaryUse }]
      : [];
  }),
}));

export default function HomePage() {
  const names = goals.flatMap((goal) => goal.compounds.map((compound) => compound.name.replace(/\s*\(.*\)\s*$/, "")));

  return (
    <div>
      <Hero compounds={counts.total} />

      <Ticker names={names} />

      {/* Two lead products */}
      <section className={`${wrap} ${band}`} aria-labelledby="pillars-heading">
        <Reveal>
          <p className="eyebrow">What Aevum is for</p>
          <h2 id="pillars-heading" className={`mt-3 max-w-2xl ${sectionHeading}`}>
            Peptides today. Labs when you need the bloodwork.
          </h2>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-2">
          {pillars.map((pillar, index) => (
            <li key={pillar.href}>
              <Reveal delay={index * 80} className="h-full">
                <Link
                  href={pillar.href}
                  className="group flex h-full flex-col rounded-3xl border border-rule bg-sheet p-6 no-underline transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(20,32,27,0.35)] sm:p-8"
                >
                  <p className="eyebrow">{pillar.eyebrow}</p>
                  <h3 className="mt-4 text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 flex-1 text-mute">{pillar.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {pillar.points.map((point) => (
                      <li
                        key={point}
                        className="rounded-full border border-rule bg-paper px-3 py-1 text-xs text-mute"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-pine group-hover:gap-3">
                    {pillar.cta}
                    <span aria-hidden>→</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Peptides deep dive */}
      <section id="peptides" className={`scroll-mt-28 bg-sheet ${band}`} aria-labelledby="peptides-heading">
        <div className={wrap}>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow">Peptides</p>
              <h2 id="peptides-heading" className={`mt-3 ${sectionHeading}`}>
                Every claim, sourced.
              </h2>
              <p className="mt-4 max-w-md text-base text-mute sm:text-lg">
                {counts.total} compounds with protocols and published dosing where
                it exists. Four plain tiers — popular does not mean safe.
              </p>
              <ul className="mt-8 space-y-4">
                {tiers.map((tier) => (
                  <li key={tier.name} className="flex items-start gap-4">
                    <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${tier.colour}`} />
                    <p>
                      {tier.name}
                      <span className="text-mute"> · {tier.body}</span>
                    </p>
                  </li>
                ))}
              </ul>
              <Link href="/peptides" className="btn-primary mt-8 w-full sm:w-auto">
                Open the register
              </Link>
            </Reveal>
            <Reveal delay={120}>
              <PhoneFrame label="Sample register entry">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-pine">Register</p>
                <p className="mt-3 text-2xl font-medium tracking-tight">BPC-157</p>
                <span className="mt-3 inline-flex rounded-full bg-strain/15 px-3 py-1 text-xs text-strain">
                  Limited evidence
                </span>
                <dl className="mt-6 divide-y divide-rule text-sm">
                  {[
                    ["Evidence", "Preclinical-heavy"],
                    ["Worksheet", "250–500 mcg"],
                    ["Route", "Subcutaneous"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 py-2.5">
                      <dt className="text-mute">{k}</dt>
                      <dd className="text-right font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </PhoneFrame>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="goals" className={`${wrap} scroll-mt-28 ${band}`} aria-labelledby="goals-heading">
        <Reveal>
          <p className="eyebrow">Peptides by goal</p>
          <h2 id="goals-heading" className={`mt-4 ${sectionHeading}`}>
            Start with your goal.
          </h2>
        </Reveal>
        <GoalExplorer goals={goals} />
        <p className="mt-8 max-w-2xl text-sm text-dim">
          Evidence, not prescriptions. Competing in tested sport? Most of these
          are on the WADA Prohibited List.
        </p>
      </section>

      {/* Labs coming soon — second main focus */}
      <section id="labs" className="scroll-mt-28 border-t border-rule bg-sheet" aria-labelledby="labs-heading">
        <div className={`${wrap} grid items-center gap-10 ${band} lg:grid-cols-2`}>
          <Reveal>
            <p className="eyebrow">Aevum Biolabs · Coming soon</p>
            <h2 id="labs-heading" className={`mt-3 ${sectionHeading}`}>
              Peptides prescribed from your bloodwork.
            </h2>
            <p className="mt-4 max-w-md text-base text-mute sm:text-lg">
              One performance panel. Out-of-range markers map to educational
              worksheets in the register. A licensed practitioner reviews before
              anything is run.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-mute">
              {[
                "Hormones, recovery, metabolic, heart, thyroid, nutrients",
                "Demo matching already live on the Labs page",
                "Heart-rate and training sit beside your results",
              ].map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pine" />
                  {line}
                </li>
              ))}
            </ul>
            <Link href="/labs" className="btn-primary mt-8 w-full sm:w-auto">
              Join the Labs waitlist
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-3xl border border-rule bg-paper p-5 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-pine">
                Sample flags → worksheets
              </p>
              <ul className="mt-5 space-y-3">
                {sampleRx.map((rx) => (
                  <li key={rx.slug}>
                    <Link
                      href={`/peptides/${rx.slug}`}
                      className="block rounded-2xl border border-rule bg-sheet px-4 py-3 no-underline hover:border-pine/40"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-medium text-ink">{rx.name}</span>
                        <span className="font-mono text-[0.65rem] text-mute">
                          via {rx.fromMarkers.join(", ")}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-mute">{rx.worksheet}</p>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-dim">
                Demo athlete flags from {sampleLabFlags.filter((f) => f.status !== "in-range").length}{" "}
                markers. Educational only — not a prescription.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="how" className={`scroll-mt-28 ${band}`}>
        <div className={wrap}>
          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2 className={`mt-4 max-w-2xl ${sectionHeading}`}>
              Register first. Labs when you&apos;re ready.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 80} className="h-full">
                  <div className="h-full rounded-3xl border border-rule bg-sheet p-6">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pine text-sm font-semibold text-on-accent">
                      {index + 1}
                    </span>
                    <h3 className="mt-6 text-xl font-medium tracking-tight">{step.title}</h3>
                    <p className="mt-3 text-sm text-mute">{step.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Wearables wrap={wrap} heading={sectionHeading} />

      <section className={`${wrap} ${band}`} aria-labelledby="faq-heading">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-heading" className={`mt-4 ${sectionHeading}`}>
              Good to know.
            </h2>
          </Reveal>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <section className={`${wrap} pb-16 sm:pb-24`}>
        <Reveal>
          <div className="stage overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:rounded-[2.5rem] sm:px-12 sm:py-20">
            <h2 className={`${display} text-4xl leading-[1.05] sm:text-6xl`}>
              Peptides. Labs. Evidence.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-lg text-mute">
              Start with the register today. Be first in line when Biolabs opens.
            </p>
            <div className="mt-8 grid w-full max-w-sm gap-3 sm:mx-auto sm:mt-10 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center">
              <Link href="/peptides" className="btn-primary w-full sm:w-auto">
                Browse peptides
              </Link>
              <Link href="/labs" className="btn-secondary w-full sm:w-auto">
                Labs waitlist
              </Link>
            </div>
          </div>
        </Reveal>
        <p className="mt-8 text-center text-sm text-dim">
          Educational only. Not medical advice.{" "}
          <Link href="/disclaimer" className="underline decoration-rule underline-offset-4">
            Full disclaimer
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
