/**
 * Map lab flags → educational peptide worksheet candidates from the register.
 * Not a clinical order. A licensed practitioner still reviews before anything
 * is run; amounts stay the published worksheet figures on each peptide page.
 */

export type LabFlag = {
  marker: string;
  status: "low" | "watch" | "high" | "in-range";
  detail: string;
};

export type PeptidePrescription = {
  slug: string;
  name: string;
  reason: string;
  worksheet: string;
  fromMarkers: string[];
};

const CATALOG: {
  markers: string[];
  statuses: LabFlag["status"][];
  slug: string;
  name: string;
  reason: string;
  worksheet: string;
}[] = [
  {
    markers: ["hs-CRP", "Creatine kinase"],
    statuses: ["watch", "high"],
    slug: "bpc-157",
    name: "BPC-157",
    reason: "Inflammation / soft-tissue recovery models when CRP or CK is elevated.",
    worksheet: "250–500 mcg daily · see protocol sheet",
  },
  {
    markers: ["hs-CRP", "Creatine kinase"],
    statuses: ["watch", "high"],
    slug: "tb-500",
    name: "TB-500",
    reason: "Tissue-repair fragment often paired with BPC-157 in recovery blocks.",
    worksheet: "2 mg twice weekly · see protocol sheet",
  },
  {
    markers: ["hs-CRP"],
    statuses: ["watch", "high"],
    slug: "kpv",
    name: "KPV",
    reason: "Anti-inflammatory α-MSH fragment when systemic inflammation is flagged.",
    worksheet: "See KPV worksheet",
  },
  {
    markers: ["IGF-1"],
    statuses: ["low", "watch"],
    slug: "tesamorelin",
    name: "Tesamorelin",
    reason: "GHRH analog researched for the GH / IGF-1 axis when IGF-1 sits low.",
    worksheet: "1–2 mg evening · see protocol sheet",
  },
  {
    markers: ["IGF-1"],
    statuses: ["low", "watch"],
    slug: "ipamorelin",
    name: "Ipamorelin",
    reason: "Selective GH secretagogue often stacked with a GHRH analog.",
    worksheet: "200–300 mcg · see protocol sheet",
  },
  {
    markers: ["Glucose", "HbA1c", "Insulin"],
    statuses: ["watch", "high"],
    slug: "tirzepatide",
    name: "Tirzepatide",
    reason: "Approved dual GIP/GLP-1 agonist when metabolic markers need attention.",
    worksheet: "Labelled weekly titration · clinician-directed",
  },
  {
    markers: ["Glucose", "HbA1c", "Insulin"],
    statuses: ["watch", "high"],
    slug: "retatrutide",
    name: "Retatrutide",
    reason: "Investigational triple agonist in metabolic / body-composition research.",
    worksheet: "Trial-range worksheet · see register",
  },
  {
    markers: ["Cortisol"],
    statuses: ["high", "watch"],
    slug: "dsip",
    name: "DSIP",
    reason: "Sleep / HPA-axis research peptide when cortisol stress tone is high.",
    worksheet: "100–300 mcg evening · see protocol sheet",
  },
  {
    markers: ["Cortisol"],
    statuses: ["high", "watch"],
    slug: "selank",
    name: "Selank",
    reason: "Anxiolytic / GABA-tone research when stress markers dominate.",
    worksheet: "Nasal worksheet · see protocol sheet",
  },
  {
    markers: ["Ferritin", "Vitamin D", "B12"],
    statuses: ["low"],
    slug: "mots-c",
    name: "MOTS-c",
    reason: "Metabolic / mitochondrial research when nutrient flags and training load collide — supplements first for the deficiency itself.",
    worksheet: "5–10 mg · see protocol sheet",
  },
  {
    markers: ["ALT", "eGFR"],
    statuses: ["watch", "high", "low"],
    slug: "glutathione",
    name: "Glutathione",
    reason: "Antioxidant / detox support models when organ markers need attention — confirm with your practitioner.",
    worksheet: "See glutathione worksheet",
  },
];

/** Sample athlete panel used on the Labs marketing page. */
export const sampleLabFlags: LabFlag[] = [
  { marker: "IGF-1", status: "watch", detail: "182 ng/mL · lower half of range" },
  { marker: "hs-CRP", status: "watch", detail: "2.4 mg/L · inflammation watch" },
  { marker: "Vitamin D", status: "low", detail: "48 nmol/L · low" },
  { marker: "HbA1c", status: "in-range", detail: "5.2% · in range" },
  { marker: "Ferritin", status: "in-range", detail: "96 µg/L · in range" },
  { marker: "Creatine kinase", status: "high", detail: "Training load outrunning recovery" },
  { marker: "Cortisol", status: "watch", detail: "Evening tone elevated" },
];

/**
 * Pick unique peptide worksheets that match out-of-range flags.
 * In-range markers never drive a peptide candidate.
 */
export function prescribeFromLabs(flags: LabFlag[]): PeptidePrescription[] {
  const active = flags.filter((flag) => flag.status !== "in-range");
  const out: PeptidePrescription[] = [];
  const seen = new Set<string>();

  for (const rule of CATALOG) {
    if (seen.has(rule.slug)) continue;
    const hits = active.filter(
      (flag) =>
        rule.markers.some((marker) => marker.toLowerCase() === flag.marker.toLowerCase()) &&
        rule.statuses.includes(flag.status),
    );
    if (hits.length === 0) continue;
    seen.add(rule.slug);
    out.push({
      slug: rule.slug,
      name: rule.name,
      reason: rule.reason,
      worksheet: rule.worksheet,
      fromMarkers: hits.map((hit) => hit.marker),
    });
  }

  return out;
}
