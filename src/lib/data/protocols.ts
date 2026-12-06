import { categories, type Protocol } from "@/lib/types";
import { applyPepipedia } from "@/lib/data/pepipedia";

const fixtures: Protocol[] = [
  {
    slug: "bpc-157",
    name: "BPC-157",
    synonyms: ["Body protection compound-157", "PL 14736"],
    category: "healing-recovery",
    summary:
      "A pentadecapeptide fragment studied for tissue repair. This worksheet reconstitutes a 10 mg vial and uses the daily amounts most often cited in preclinical work.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 250,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "Add 2 mL bacteriostatic water down the glass wall. Swirl until the cake is gone. That yields 5 mg/mL, or 50 mcg per insulin unit.",
    schedule: "Once daily, same time each day. Split morning/evening if the daily amount is above 500 mcg.",
    cycle: "2–6 weeks of daily use, then a pause at least as long as the run.",
    doses: [
      { label: "Common research range", amount: "250 mcg", frequency: "Once daily", notes: "5 units from a 2 mL reconstitution" },
      { label: "Upper cited range", amount: "500 mcg", frequency: "Once daily or split", notes: "10 units from a 2 mL reconstitution" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C, protected from light",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "Do not shake the vial. Rolling between the palms is enough.",
      "If the solution clouds or particles remain after swirling, discard it.",
      "This is a reconstitution worksheet, not a treatment plan.",
    ],
    related: ["tb-500", "wolverine-stack", "kpv", "deadpool-blend"],
  },
  {
    slug: "tb-500",
    name: "TB-500",
    synonyms: ["Thymosin beta-4 fragment", "Ac-LKKTETQ"],
    category: "healing-recovery",
    summary:
      "A synthetic fragment of thymosin beta-4 used in recovery research. Loading is typically twice weekly, then a thinner weekly hold.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 2000,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into a 10 mg vial gives 5 mg/mL. A 2 mg draw is 40 units on a U-100 syringe.",
    schedule: "Twice weekly for 4 weeks (loading), then once weekly.",
    cycle: "4-week load, 4–6 week maintenance, then stop and reassess.",
    doses: [
      { label: "Loading", amount: "2.0–2.5 mg", frequency: "Twice weekly", notes: "40–50 units from a 2 mL reconstitution" },
      { label: "Maintenance", amount: "2.0 mg", frequency: "Once weekly", notes: "40 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "Amounts are milligrams, not micrograms — a 2 mg draw is eight times a 250 mcg BPC-157 draw.",
      "Often paired with BPC-157 rather than run alone. See Wolverine Stack if both are in one vial.",
    ],
    related: ["bpc-157", "wolverine-stack", "deadpool-blend"],
  },
  {
    slug: "wolverine-stack",
    name: "Wolverine Stack",
    synonyms: ["BPC-157 + TB-500"],
    category: "healing-recovery",
    summary:
      "One 10 mg vial filled 5 mg BPC-157 and 5 mg TB-500. The worksheet treats the vial as a single solution; each millilitre contains both peptides.",
    vialMg: 10,
    vialLabel: "5 mg + 5 mg",
    typicalWaterMl: 2,
    doseMcg: 500,
    route: "Subcutaneous",
    form: "blend",
    reconstitution:
      "2 mL bacteriostatic water yields 5 mg/mL total peptide (2.5 mg/mL of each). A 0.1 mL (10 unit) draw is 250 mcg of each.",
    schedule: "Once daily during a recovery block.",
    cycle: "4–8 weeks, then a break.",
    doses: [
      { label: "Daily research draw", amount: "250 mcg each", frequency: "Once daily", notes: "10 units from a 2 mL reconstitution" },
      { label: "Higher daily draw", amount: "500 mcg each", frequency: "Once daily", notes: "20 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "You cannot dose the two peptides independently from this vial.",
      "If you need a TB-500-heavy load, use separate vials and the single-compound worksheets.",
    ],
    related: ["bpc-157", "tb-500", "klow", "deadpool-blend"],
  },
  {
    slug: "kpv",
    name: "KPV",
    synonyms: ["α-MSH 11-13"],
    category: "healing-recovery",
    summary:
      "A tripeptide C-terminal fragment of α-MSH studied for inflammatory signalling. Typical research amounts are in the low hundreds of micrograms.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 250,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 10 mg gives 5 mg/mL, 50 mcg/unit. A 250 mcg amount is 5 units.",
    schedule: "Once daily.",
    cycle: "2–4 weeks.",
    doses: [
      { label: "Common range", amount: "200–250 mcg", frequency: "Once daily" },
      { label: "Upper cited range", amount: "500 mcg", frequency: "Once daily" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "Also a component of KLOW. Do not stack a full KPV vial on top of KLOW without accounting for the overlap.",
    ],
    related: ["klow", "bpc-157"],
  },
  {
    slug: "thymosin-alpha-1",
    name: "Thymosin Alpha-1",
    synonyms: ["Tα1", "Thymalfasin"],
    category: "healing-recovery",
    summary:
      "A 28-residue thymic peptide used in immune-modulation research. Worksheets usually run twice weekly rather than daily.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 1600,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water yields 5 mg/mL. A 1.6 mg draw is 32 units.",
    schedule: "Twice weekly, at least 72 hours apart.",
    cycle: "4–8 weeks.",
    doses: [
      { label: "Common research amount", amount: "1.5–1.6 mg", frequency: "Twice weekly", notes: "30–32 units from a 2 mL reconstitution" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "Do not confuse with TB-500 (thymosin beta-4 fragment). The two are different molecules and different amounts.",
    ],
    related: ["tb-500"],
  },
  {
    slug: "tesamorelin",
    name: "Tesamorelin",
    synonyms: ["GHRH analog"],
    category: "growth-hormone",
    summary:
      "A stabilized GHRH analog. Research protocols are daily, usually in the evening, at milligram rather than microgram amounts.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 2000,
    route: "Subcutaneous, abdomen",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 10 mg gives 5 mg/mL. A 1 mg amount is 20 units; 2 mg is 40 units.",
    schedule: "Once daily. Evening dosing is common practice; the label sets no time.",
    cycle: "8–12 weeks, then reassess. Not typically pulsed like Ipamorelin.",
    doses: [
      { label: "Label dose (Egrifta)", amount: "2 mg", frequency: "Once daily", notes: "40 units from a 2 mL reconstitution" },
      { label: "Lighter amount", amount: "1 mg", frequency: "Once daily", notes: "20 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 14–28 days",
    notes: [
      "Sometimes paired with a secretagogue (Ipamorelin) rather than another GHRH analog.",
      "GHRH analogs are not interchangeable milligram-for-milligram with CJC-1295.",
    ],
    related: ["ipamorelin", "cjc-1295"],
  },
  {
    slug: "ipamorelin",
    name: "Ipamorelin",
    synonyms: ["GHRP analog"],
    category: "growth-hormone",
    summary:
      "A selective ghrelin-receptor secretagogue. Research amounts are in the low hundreds of micrograms, one to three times a day.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 200,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water yields 5 mg/mL, 50 mcg/unit. A 200 mcg pulse is 4 units.",
    schedule: "1–3 pulses daily, often evening and/or morning, away from a carbohydrate-heavy meal.",
    cycle: "8–12 weeks.",
    doses: [
      { label: "Single pulse", amount: "200 mcg", frequency: "1–2× daily", notes: "4 units from a 2 mL reconstitution" },
      { label: "Upper pulse", amount: "300 mcg", frequency: "1–3× daily", notes: "6 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "If you are using the CJC-1295 / Ipamorelin blend, use that worksheet instead of this one.",
    ],
    related: ["cjc-1295", "cjc-1295-no-dac", "tesamorelin"],
  },
  {
    slug: "cjc-1295",
    name: "CJC-1295 / Ipamorelin Blend",
    synonyms: ["CJC/Ipa", "CJC-1295 no DAC + Ipamorelin"],
    category: "growth-hormone",
    summary:
      "5 mg CJC-1295 (no DAC) and 5 mg Ipamorelin in one vial. Each draw delivers both. This is not the DAC (long-acting) analog.",
    vialMg: 10,
    vialLabel: "5 mg + 5 mg",
    typicalWaterMl: 2,
    doseMcg: 200,
    route: "Subcutaneous",
    form: "blend",
    reconstitution:
      "2 mL bacteriostatic water yields 2.5 mg/mL of each peptide. A 100 mcg-of-each pulse is 4 units; 200 mcg of each is 8 units.",
    schedule: "1–2 pulses daily, often evening. No-DAC CJC is short-acting, so it is pulsed, not weekly.",
    cycle: "8–12 weeks.",
    doses: [
      { label: "Standard pulse", amount: "100 mcg each", frequency: "1–2× daily", notes: "4 units from a 2 mL reconstitution" },
      { label: "Higher pulse", amount: "200 mcg each", frequency: "1–2× daily", notes: "8 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "You cannot change the CJC:Ipamorelin ratio from this vial.",
      "Do not also run a separate Ipamorelin vial on the same days unless you intend to raise only the secretagogue.",
    ],
    related: ["ipamorelin", "tesamorelin", "cjc-1295-no-dac"],
  },
  {
    slug: "kisspeptin-10",
    name: "Kisspeptin-10",
    synonyms: ["Kp-10", "Metastin 45-54"],
    category: "growth-hormone",
    summary:
      "A decapeptide ligand of GPR54 used in reproductive-axis research. Amounts are pulsed, not taken as a daily replacement hormone.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 100,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 10 mg gives 5 mg/mL, 50 mcg/unit. A 100 mcg pulse is 2 units.",
    schedule: "A few times per week, not necessarily daily.",
    cycle: "Short research blocks of 2–4 weeks.",
    doses: [
      { label: "Common pulse", amount: "100 mcg", frequency: "Several times weekly", notes: "2 units from a 2 mL reconstitution" },
      { label: "Upper cited pulse", amount: "200 mcg", frequency: "Several times weekly", notes: "4 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 14–28 days",
    notes: [
      "This worksheet is not a fertility protocol and does not replace endocrine care.",
    ],
    related: ["ipamorelin"],
  },
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    synonyms: ["Copper tripeptide-1"],
    category: "skin-hair-aesthetics",
    summary:
      "A copper-binding tripeptide studied for skin remodelling. It is also used topically; this sheet is for the injectable lyophilized vial.",
    vialMg: 50,
    typicalWaterMl: 5,
    doseMcg: 1000,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "5 mL bacteriostatic water into a 50 mg vial gives 10 mg/mL. A 1 mg amount is 10 units; 2 mg is 20 units.",
    schedule: "Once daily or five days on, two off.",
    cycle: "30-day blocks with about 2 weeks off; 8–12 weeks in total.",
    doses: [
      { label: "Common subcutaneous amount", amount: "1.0–2.0 mg", frequency: "Once daily", notes: "10–20 units at 10 mg/mL" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days. Solution is blue-green; that is the copper complex, not contamination.",
    notes: [
      "KLOW already contains 50 mg GHK-Cu per 80 mg vial. Do not double it blindly.",
      "NovaEvum also stocks 100 mg vials — at 5 mL water that is 20 mg/mL, so halve the unit draws vs the 50 mg sheet.",
      "Discard if the blue colour is gone or the solution precipitates.",
    ],
    related: ["klow", "ahk-cu"],
  },
  {
    slug: "klow",
    name: "KLOW",
    synonyms: ["GHK-Cu + KPV + TB-500 + BPC-157"],
    category: "skin-hair-aesthetics",
    summary:
      "An 80 mg four-peptide fill: 50 mg GHK-Cu, 10 mg KPV, 10 mg TB-500, 10 mg BPC-157. Every draw contains all four in that ratio.",
    vialMg: 80,
    vialLabel: "80 mg blend",
    typicalWaterMl: 4,
    doseMcg: 2000,
    route: "Subcutaneous",
    form: "blend",
    reconstitution:
      "4 mL bacteriostatic water yields 20 mg/mL total. A 0.1 mL (10 unit) draw is 2 mg total peptide: 1.25 mg GHK-Cu and 0.25 mg of each of the other three.",
    schedule: "Once daily, or 5 days on and 2 off.",
    cycle: "8–12 weeks, then 4–8 weeks off.",
    doses: [
      { label: "Daily research draw", amount: "2 mg total", frequency: "Once daily", notes: "10 units from a 4 mL reconstitution" },
      { label: "Smaller daily draw", amount: "1 mg total", frequency: "Once daily", notes: "5 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "The certificate of analysis is the record of the actual fill. This worksheet uses the labelled split.",
      "Do not add extra BPC-157, TB-500, KPV, or GHK-Cu on top without subtracting what KLOW already contributes.",
    ],
    related: ["ghk-cu", "kpv", "bpc-157", "tb-500"],
  },
  {
    slug: "pt-141",
    name: "PT-141",
    synonyms: ["Bremelanotide"],
    category: "skin-hair-aesthetics",
    summary:
      "A melanocortin receptor agonist studied for sexual function. It is used as needed, not as a daily peptide.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 1750,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water yields 5 mg/mL. The 1.75 mg label dose is 35 units.",
    schedule: "As needed, at least 45 minutes before activity. No more than one dose in 24 hours.",
    cycle: "No more than 8 doses a month. Stop after 8 weeks if there is no benefit.",
    doses: [
      { label: "Label dose (Vyleesi)", amount: "1.75 mg", frequency: "As needed, max 1 per 24 h, 8 per month", notes: "35 units from a 2 mL reconstitution" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "Nausea and flushing are common. Blood pressure rises for a few hours after each dose; do not use with uncontrolled hypertension or heart disease.",
      "Do not stack with Melanotan II. Both act on melanocortin receptors.",
      "This is not a substitute for medical evaluation of sexual or cardiovascular symptoms.",
    ],
    related: ["melanotan-2"],
  },
  {
    slug: "retatrutide",
    name: "Retatrutide",
    synonyms: ["LY3437943", "triple agonist"],
    category: "glp-1-metabolic",
    summary:
      "A GIP/GLP-1/glucagon triple agonist. Research worksheets titrate weekly. This is a reconstitution and titration table, not a prescription.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 2000,
    route: "Subcutaneous, once weekly",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 10 mg gives 5 mg/mL. A 2 mg weekly amount is 40 units; 4 mg is 80 units.",
    schedule: "Once weekly, same day, abdomen or thigh. Titrate slowly.",
    cycle: "Titration over months. Do not jump to a top-end amount in week one.",
    doses: [
      { label: "Start", amount: "2 mg", frequency: "Weekly", notes: "40 units at 5 mg/mL" },
      { label: "Step", amount: "4 mg", frequency: "Weekly", notes: "80 units at 5 mg/mL" },
      { label: "Later steps", amount: "6, 9, then 12 mg", frequency: "Weekly, 4 weeks each", notes: "Past 1 mL at 5 mg/mL. Mix stronger (less water) or use a larger vial: 30 mg in 3 mL is 10 mg/mL, so 9 mg is 90 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "Gastrointestinal effects scale with the size of the jump, not just the absolute amount.",
      "NovaEvum stocks 10, 30, and 50 mg vials. Past about 1 mL at 5 mg/mL, mix a larger vial stronger rather than drawing multiple syringes.",
      "This compound is an investigational metabolic agonist. The worksheet does not diagnose, treat, or replace a clinician.",
    ],
    related: ["tirzepatide"],
  },
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    synonyms: ["LY3298176", "dual GIP/GLP-1 agonist"],
    category: "glp-1-metabolic",
    summary:
      "A dual GIP/GLP-1 receptor agonist. Research titration is weekly. Match water volume so the weekly draw stays readable on a U-100 syringe.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 2500,
    route: "Subcutaneous, once weekly",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 10 mg gives 5 mg/mL. 2.5 mg is 50 units; 5 mg is 100 units (1 mL).",
    schedule: "Once weekly. Stay at each step long enough to see tolerability before moving.",
    cycle: "Stepwise titration. There is no short 'cycle' in the recovery-peptide sense.",
    doses: [
      { label: "Start", amount: "2.5 mg", frequency: "Weekly", notes: "50 units at 5 mg/mL" },
      { label: "Step", amount: "5 mg", frequency: "Weekly", notes: "100 units — full 1 mL at this reconstitution" },
      { label: "Later steps", amount: "7.5–15 mg", frequency: "Weekly, +2.5 mg every 4 weeks", notes: "Past 1 mL at 5 mg/mL. Mix stronger (less water) or use a larger vial: 30 mg in 2 mL is 15 mg/mL, so 15 mg is 100 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "If a weekly amount needs more than 1 mL, use less water or a larger vial mixed stronger. More water makes the draw bigger, not smaller.",
      "Not a substitute for licensed metabolic care.",
    ],
    related: ["retatrutide"],
  },
  {
    slug: "nad-plus",
    name: "NAD+",
    synonyms: ["Nicotinamide adenine dinucleotide"],
    category: "longevity-cellular",
    summary:
      "The oxidized cofactor, not a peptide, but reconstituted the same way from a lyophilized vial. Research subcutaneous amounts are tens to low hundreds of milligrams.",
    vialMg: 1000,
    typicalWaterMl: 5,
    doseMcg: 20000,
    route: "Subcutaneous (slow) or as specified by the protocol under study",
    form: "lyophilized",
    reconstitution:
      "5 mL bacteriostatic water into 1000 mg gives 200 mg/mL. A 20 mg amount is 10 units; 100 mg is 50 units. A 10 mL fill (100 mg/mL) stings less but doubles every draw.",
    schedule: "3 times weekly (e.g. Mon/Wed/Fri), not daily.",
    cycle: "4–6 weeks, then assess.",
    doses: [
      { label: "Week 1", amount: "20 mg", frequency: "3× weekly", notes: "10 units at 200 mg/mL" },
      { label: "Week 2", amount: "50 mg", frequency: "3× weekly", notes: "25 units" },
      { label: "Week 3 on", amount: "100 mg", frequency: "3× weekly", notes: "50 units, if well tolerated" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C, protected from light",
    storageReconstituted: "2–8 °C, protected from light, use within 14–28 days",
    notes: [
      "Subcutaneous NAD+ can sting. A slower push and a more dilute reconstitution are the usual adjustments.",
      "This is not IV clinic protocol and does not describe infusion.",
      "Also a component of MitoPrime. Do not stack a full NAD+ vial on top of MitoPrime without subtracting the overlap.",
    ],
    related: ["mots-c", "mitoprime"],
  },
  {
    slug: "mots-c",
    name: "MOTS-c",
    synonyms: ["Mitochondrial ORF of the 12S rRNA type-c"],
    category: "longevity-cellular",
    summary:
      "A 16-residue mitochondrial-derived peptide studied for metabolic stress responses. Typical research use is a few times per week, or a smaller daily amount.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 5000,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water yields 5 mg/mL. A 5 mg amount is 100 units (1 mL), half the vial. A 1 mg daily amount is 20 units.",
    schedule: "2–3 times weekly.",
    cycle: "4–8 weeks, then a break of similar length.",
    doses: [
      { label: "Common research amount", amount: "5 mg", frequency: "2–3× weekly", notes: "100 units at 5 mg/mL" },
      { label: "Lower daily option", amount: "1 mg", frequency: "Once daily", notes: "20 units at 5 mg/mL" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "Filed here under cellular health, not GLP-1. It is not an incretin analog.",
    ],
    related: ["nad-plus", "mitoprime", "ss-31"],
  },
  {
    slug: "glutathione",
    name: "Glutathione",
    synonyms: ["GSH", "L-glutathione"],
    category: "longevity-cellular",
    summary:
      "A tripeptide thiol used in redox research. Reconstitute immediately before a session if the protocol calls for fresh solution.",
    vialMg: 1200,
    typicalWaterMl: 5,
    doseMcg: 200000,
    route: "Subcutaneous or as specified by the protocol under study",
    form: "lyophilized",
    reconstitution:
      "The catalog fill is 1200 mg. 5 mL bacteriostatic water yields 240 mg/mL. A 200 mg amount is 0.83 mL (83 units); 600 mg is 2.5 mL.",
    schedule: "2–3 times weekly.",
    cycle: "4–8 weeks, then once weekly to maintain.",
    doses: [
      { label: "Lower research amount", amount: "200 mg", frequency: "Several times weekly", notes: "83 units at 240 mg/mL" },
      { label: "Upper cited amount", amount: "600 mg", frequency: "Several times weekly", notes: "2.5 mL at 240 mg/mL: split across sites if needed" },
    ],
    storageLyophilized: "−20 °C, protected from light",
    storageReconstituted: "Use promptly; thiols oxidize. Do not keep reconstituted GSH for weeks the way you would BPC-157.",
    notes: [
      "The gamma-glutamyl bond is not a standard alpha-peptide sequence. Do not write it as ECG.",
      "Discoloration after reconstitution means the thiol has oxidized — discard.",
    ],
    related: ["nad-plus"],
  },
  {
    slug: "5-amino-1mq",
    name: "5-Amino-1MQ",
    synonyms: ["5-amino-1-methylquinolinium", "NNMT inhibitor"],
    category: "glp-1-metabolic",
    summary:
      "A small-molecule NNMT inhibitor, a quinolinium salt rather than a peptide. Cell and mouse work only; there are no human trials.",
    vialMg: 50,
    typicalWaterMl: 4,
    doseMcg: 2500,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "4 mL bacteriostatic water into 50 mg gives 12.5 mg/mL. A 2.5 mg amount is 20 units; 5 mg is 40 units. The cake may be orange rather than white.",
    schedule: "Once daily.",
    cycle: "4–8 week blocks, ideally during a calorie deficit.",
    doses: [
      { label: "First week", amount: "2.5 mg", frequency: "Once daily", notes: "20 units at 12.5 mg/mL" },
      { label: "Common research amount", amount: "5 mg", frequency: "Once daily", notes: "40 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "It can sting going in. Inject slowly.",
      "Oral capsules use far higher amounts because of poor absorption; this sheet is for the injectable vial.",
      "No human safety data.",
    ],
    related: ["mots-c", "nad-plus", "mitoprime"],
  },
  {
    slug: "semax",
    name: "Semax",
    synonyms: ["ACTH 4-10 analog"],
    category: "brain-cognitive",
    summary:
      "A heptapeptide ACTH analog used in cognitive research. NovaEvum lists an atomizer presentation; this sheet covers both reconstitution and nasal use.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 300,
    route: "Intranasal",
    form: "intranasal",
    reconstitution:
      "If reconstituting a lyophilized 10 mg vial for a spray: 2 mL bacteriostatic water or sterile saline gives 5 mg/mL. A 300 mcg amount is 0.06 mL.",
    schedule: "Once or twice daily on working days, not necessarily at night.",
    cycle: "Short courses of 5–14 days, then a break.",
    doses: [
      { label: "Common nasal range", amount: "200–300 mcg", frequency: "1–2× daily" },
      { label: "Upper cited range", amount: "600 mcg", frequency: "Split across the day" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 14–28 days. Keep the atomizer clean and upright.",
    notes: [
      "Nasal peptides are not interchangeable with subcutaneous reconstitution math if the spray delivers a fixed volume per actuation — count actuations, then check concentration.",
    ],
    related: ["selank", "adamax"],
  },
  {
    slug: "selank",
    name: "Selank",
    synonyms: ["Tuftsin analog"],
    category: "brain-cognitive",
    summary:
      "A tuftsin-derived heptapeptide studied for anxiolytic and nootropic effects. Usually nasal, often paired with Semax rather than stacked subcutaneously.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 300,
    route: "Intranasal",
    form: "intranasal",
    reconstitution:
      "2 mL into 10 mg gives 5 mg/mL. Match the spray's microlitres per actuation to this concentration before counting sprays as 'a dose'.",
    schedule: "1–2 times daily.",
    cycle: "Short courses of 1–2 weeks.",
    doses: [
      { label: "Common nasal range", amount: "250–500 mcg", frequency: "1–2× daily" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 14–28 days",
    notes: [
      "Semax and Selank are often alternated or used in the same block; they are not substitutes for each other.",
    ],
    related: ["semax", "dsip", "adamax"],
  },
  {
    slug: "dsip",
    name: "DSIP",
    synonyms: ["Delta sleep-inducing peptide"],
    category: "brain-cognitive",
    summary:
      "A nonapeptide studied in sleep research. Amounts are small and usually evening-only.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 100,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water yields 5 mg/mL, 50 mcg/unit. A 100 mcg evening amount is 2 units — easy to overshoot. Use a finer syringe if you have one.",
    schedule: "Evening, 30–60 minutes before intended sleep.",
    cycle: "1–2 weeks to assess, not an indefinite nightly peptide.",
    doses: [
      { label: "Common research amount", amount: "100 mcg", frequency: "Evening", notes: "2 units from a 2 mL reconstitution" },
      { label: "Upper cited amount", amount: "300 mcg", frequency: "Evening", notes: "6 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "Two units is a small draw. If 2 mL makes the amount unreadable, use 1 mL water instead (100 mcg = 1 unit at 10 mg/mL) only if you can measure 1 unit accurately.",
    ],
    related: ["selank"],
  },
  {
    slug: "melanotan-2",
    name: "Melanotan II",
    synonyms: ["MT-2", "MT2"],
    category: "skin-hair-aesthetics",
    summary:
      "A synthetic α-MSH analog studied for melanocortin-driven pigmentation. Loading is daily and small; maintenance is a few times per week with UV exposure still doing the tanning work.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 250,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 10 mg gives 5 mg/mL. A 0.25 mg start is 5 units; 0.5 mg is 10 units.",
    schedule: "Evening during loading (nausea peaks 2–4 hours after). Then 2–3 times weekly for maintenance.",
    cycle: "1–2 week load, then occasional maintenance. Not an indefinite daily peptide.",
    doses: [
      { label: "Loading start", amount: "0.25 mg", frequency: "Once daily, 1–2 weeks", notes: "5 units from a 2 mL reconstitution" },
      { label: "Loading upper", amount: "0.5 mg", frequency: "Once daily", notes: "10 units" },
      { label: "Maintenance", amount: "0.5–1 mg", frequency: "2–3× weekly", notes: "10–20 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "Nausea and facial flushing are common early. Start low and dose at night.",
      "Do not stack with PT-141. Both hit melanocortin receptors.",
      "This worksheet is reconstitution math, not a tanning prescription.",
    ],
    related: ["pt-141", "ghk-cu"],
  },
  {
    slug: "ahk-cu",
    name: "AHK-Cu",
    synonyms: ["Copper tripeptide AHK", "Ala-His-Lys-Cu"],
    category: "skin-hair-aesthetics",
    summary:
      "A copper-binding tripeptide modeled on GHK-Cu and studied for skin and hair follicle research. This sheet is for the injectable lyophilized vial.",
    vialMg: 50,
    typicalWaterMl: 5,
    doseMcg: 1000,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "5 mL bacteriostatic water into a 50 mg vial gives 10 mg/mL. A 1 mg amount is 10 units; 2 mg is 20 units. The 100 mg vial at the same water is twice as concentrated — halve the draw.",
    schedule: "Once daily, or five days on and two off.",
    cycle: "30-day blocks with about 2 weeks off; 8–12 weeks in total.",
    doses: [
      { label: "Common subcutaneous amount", amount: "1.0–2.0 mg", frequency: "Once daily", notes: "10–20 units at 10 mg/mL" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days. Solution may tint from the copper complex.",
    notes: [
      "Related to GHK-Cu but not interchangeable milligram-for-milligram without a reason.",
      "NovaEvum stocks 50 mg and 100 mg vials.",
    ],
    related: ["ghk-cu", "klow"],
  },
  {
    slug: "cartalax",
    name: "Cartalax",
    synonyms: ["AED", "Ala-Glu-Asp", "Cartilax"],
    category: "healing-recovery",
    summary:
      "A Khavinson-series tripeptide studied for cartilage research. Worksheets usually run short daily courses rather than indefinite use.",
    vialMg: 20,
    typicalWaterMl: 2,
    doseMcg: 1000,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 20 mg gives 10 mg/mL. A 1 mg amount is 10 units; 2 mg is 20 units.",
    schedule: "Once daily during a course.",
    cycle: "10–20 day courses, then a break. Also a component of Deadpool Blend.",
    doses: [
      { label: "Common research amount", amount: "1–2 mg", frequency: "Once daily", notes: "10–20 units from a 2 mL reconstitution" },
    ],
    storageLyophilized: "−20 °C, protected from light",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "If you are using Deadpool Blend, use that worksheet instead of stacking a separate Cartalax vial on the same days.",
    ],
    related: ["deadpool-blend", "bpc-157", "tb-500"],
  },
  {
    slug: "deadpool-blend",
    name: "Deadpool Blend",
    synonyms: ["Cartalax + TB-500 + BPC-157"],
    category: "healing-recovery",
    summary:
      "One 30 mg vial filled 10 mg Cartalax, 10 mg TB-500, and 10 mg BPC-157. Every draw contains all three in that ratio.",
    vialMg: 30,
    vialLabel: "10 + 10 + 10 mg",
    typicalWaterMl: 3,
    doseMcg: 1500,
    route: "Subcutaneous",
    form: "blend",
    reconstitution:
      "3 mL bacteriostatic water yields 10 mg/mL total (3.33 mg/mL of each). A 0.15 mL (15 unit) draw is 0.5 mg of each peptide.",
    schedule: "Once daily during a recovery block.",
    cycle: "4–8 weeks, then a break.",
    doses: [
      { label: "Daily research draw", amount: "0.5 mg each", frequency: "Once daily", notes: "15 units from a 3 mL reconstitution" },
      { label: "Higher daily draw", amount: "1 mg each", frequency: "Once daily", notes: "30 units" },
    ],
    storageLyophilized: "−20 °C, protected from light",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "You cannot change the Cartalax:TB-500:BPC-157 ratio from this vial.",
      "Do not also run separate Cartalax, TB-500, or BPC-157 vials on the same days unless you intend to raise only those components.",
    ],
    related: ["cartalax", "tb-500", "bpc-157", "wolverine-stack"],
  },
  {
    slug: "vip",
    name: "VIP",
    synonyms: ["Vasoactive intestinal peptide", "Aviptadil"],
    category: "healing-recovery",
    summary:
      "A 28-residue neuropeptide of the secretin/glucagon family studied at VPAC receptors. Research subcutaneous amounts are typically in the tens to low hundreds of micrograms.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 50,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 10 mg gives 5 mg/mL, 50 mcg/unit. A 50 mcg amount is 1 unit — easy to overshoot. Prefer 1 mL water (10 mg/mL) if you need finer control, then 50 mcg is 0.5 units.",
    schedule: "As specified by the protocol under study; often once daily or a few times weekly.",
    cycle: "Short research blocks of 2–4 weeks, then reassess.",
    doses: [
      { label: "Lower research amount", amount: "50 mcg", frequency: "Once daily", notes: "1 unit at 5 mg/mL" },
      { label: "Upper cited range", amount: "100–200 mcg", frequency: "Once daily", notes: "2–4 units at 5 mg/mL" },
    ],
    storageLyophilized: "−20 °C, protected from light",
    storageReconstituted: "2–8 °C, use within 14–28 days",
    notes: [
      "Small microgram draws. Use a finer syringe if 1 unit is hard to read.",
      "This is not an inhalation or IV clinic protocol.",
    ],
    related: ["ara-290", "thymosin-alpha-1"],
  },
  {
    slug: "ara-290",
    name: "ARA-290",
    synonyms: ["Cibinetide", "pHBSP"],
    category: "healing-recovery",
    summary:
      "An 11-residue EPO-derived peptide designed for tissue-protection research without stimulating red-cell production. Phase 2 neuropathy work used milligram subcutaneous amounts.",
    vialMg: 16,
    typicalWaterMl: 2,
    doseMcg: 4000,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 16 mg gives 8 mg/mL. A 4 mg amount is 50 units; 2 mg is 25 units.",
    schedule: "Once daily in the cited research schedules.",
    cycle: "4–12 week research blocks matching the protocol under study.",
    doses: [
      { label: "Common research amount", amount: "4 mg", frequency: "Once daily", notes: "50 units from a 2 mL reconstitution" },
      { label: "Lower amount", amount: "2 mg", frequency: "Once daily", notes: "25 units" },
    ],
    storageLyophilized: "−20 °C, protected from light",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "Not erythropoietin and not intended to raise hematocrit the way EPO does.",
      "This worksheet is reconstitution math from cited trial ranges, not a neuropathy prescription.",
    ],
    related: ["vip", "bpc-157"],
  },
  {
    slug: "cjc-1295-no-dac",
    name: "CJC-1295 (no DAC)",
    synonyms: ["Mod GRF 1-29", "CJC no DAC"],
    category: "growth-hormone",
    summary:
      "Short-acting GHRH analog without the Drug Affinity Complex. Pulsed, not weekly. Often paired with Ipamorelin rather than run alone.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 100,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 10 mg gives 5 mg/mL, 50 mcg/unit. A 100 mcg pulse is 2 units; 200 mcg is 4 units. A 5 mg vial at 2 mL is half that concentration — double the draw.",
    schedule: "1–2 pulses daily on an empty stomach, often evening and/or morning.",
    cycle: "8–12 weeks, commonly 5 days on and 2 off.",
    doses: [
      { label: "Standard pulse", amount: "100 mcg", frequency: "1–2× daily", notes: "2 units from a 2 mL reconstitution of 10 mg" },
      { label: "Higher pulse", amount: "200 mcg", frequency: "1–2× daily", notes: "4 units" },
    ],
    storageLyophilized: "Refrigerated, 2–8 °C",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "This is not the DAC (long-acting) analog and not the CJC/Ipamorelin blend vial.",
      "NovaEvum stocks 5 mg and 10 mg vials. If you already have the blend, use that worksheet instead.",
    ],
    related: ["ipamorelin", "cjc-1295", "tesamorelin"],
  },
  {
    slug: "mitoprime",
    name: "MitoPrime",
    synonyms: ["NAD+ + MOTS-c + 5-Amino-1MQ"],
    category: "longevity-cellular",
    summary:
      "One 120 mg vial filled 100 mg NAD+, 10 mg MOTS-c, and 10 mg 5-Amino-1MQ. Every draw contains all three in that ratio.",
    vialMg: 120,
    vialLabel: "100 + 10 + 10 mg",
    typicalWaterMl: 5,
    doseMcg: 24000,
    route: "Subcutaneous (slow)",
    form: "blend",
    reconstitution:
      "5 mL bacteriostatic water yields 24 mg/mL total (20 mg/mL NAD+, 2 mg/mL MOTS-c, 2 mg/mL 5-Amino-1MQ). A 1 mL (100 unit) draw is 20 mg NAD+ and 2 mg of each of the others.",
    schedule: "3 times weekly, matching the NAD+ worksheet cadence.",
    cycle: "4–6 weeks, then assess.",
    doses: [
      { label: "Week 1 draw", amount: "24 mg total (20 mg NAD+)", frequency: "3× weekly", notes: "100 units at 24 mg/mL" },
      { label: "Smaller draw", amount: "12 mg total (10 mg NAD+)", frequency: "3× weekly", notes: "50 units" },
    ],
    storageLyophilized: "−20 °C, protected from light",
    storageReconstituted: "2–8 °C, protected from light, use within 14–28 days",
    notes: [
      "You cannot dose the three components independently from this vial.",
      "Do not also run separate NAD+, MOTS-c, or 5-Amino-1MQ vials on the same days without subtracting the overlap.",
    ],
    related: ["nad-plus", "mots-c", "5-amino-1mq"],
  },
  {
    slug: "ss-31",
    name: "SS-31",
    synonyms: ["Elamipretide", "MTP-131", "Bendavia"],
    category: "longevity-cellular",
    summary:
      "A mitochondria-targeted tetrapeptide that binds cardiolipin. Research worksheets usually land in the mid-milligram range a few times per week.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 5000,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 10 mg gives 5 mg/mL. A 5 mg amount is 100 units (1 mL). The 50 mg vial at 3 mL is 16.7 mg/mL, so 5 mg is 30 units.",
    schedule: "2–3 times weekly (some protocols daily).",
    cycle: "4–6 week blocks.",
    doses: [
      { label: "Common research amount", amount: "5 mg", frequency: "2–3× weekly", notes: "100 units from a 2 mL reconstitution of 10 mg" },
      { label: "Upper cited amount", amount: "10 mg", frequency: "2–3× weekly", notes: "Full 2 mL at this reconstitution, or use the 50 mg vial mixed stronger" },
    ],
    storageLyophilized: "−20 °C, protected from light",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "Injection-site welts are reported. Bac water with 0.9% sodium chloride helps some people; plain bac water also works.",
      "NovaEvum stocks 10 mg and 50 mg vials.",
    ],
    related: ["mots-c", "nad-plus", "mitoprime"],
  },
  {
    slug: "adamax",
    name: "Adamax",
    synonyms: ["Modified Semax analog"],
    category: "brain-cognitive",
    summary:
      "Sold as a modified Semax analog with an atomizer option. There is no peer-reviewed literature under this name, so this sheet is reconstitution math only — amounts follow the Semax nasal range as a starting frame, not evidence of equivalence.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 300,
    route: "Intranasal",
    form: "intranasal",
    reconstitution:
      "If reconstituting a lyophilized 10 mg vial for a spray: 2 mL bacteriostatic water or sterile saline gives 5 mg/mL. A 300 mcg amount is 0.06 mL.",
    schedule: "Once or twice daily on working days.",
    cycle: "Short courses of 5–14 days, then a break.",
    doses: [
      { label: "Common nasal range", amount: "200–300 mcg", frequency: "1–2× daily" },
      { label: "Upper cited Semax-style range", amount: "600 mcg", frequency: "Split across the day" },
    ],
    storageLyophilized: "−20 °C, protected from light",
    storageReconstituted: "2–8 °C, use within 14–28 days. Keep the atomizer clean and upright.",
    notes: [
      "No published structure or trials under the name Adamax as of the catalog note. Do not treat Semax literature as proof for this molecule.",
      "Count spray actuations against concentration before assuming one spray equals 300 mcg.",
    ],
    related: ["semax", "selank"],
  },
  {
    slug: "pinealon",
    name: "Pinealon",
    synonyms: ["Glu-Asp-Arg", "EDR"],
    category: "brain-cognitive",
    summary:
      "A Khavinson-series tripeptide studied for cognitive and neuroprotection research. Run as short daily courses, not continuous use.",
    vialMg: 20,
    typicalWaterMl: 2,
    doseMcg: 1000,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 20 mg gives 10 mg/mL. A 1 mg amount is 10 units; 1.5 mg is 15 units.",
    schedule: "Once daily during a course.",
    cycle: "10–20 day courses, repeatable a few times per year.",
    doses: [
      { label: "Common research amount", amount: "1–1.5 mg", frequency: "Once daily", notes: "10–15 units from a 2 mL reconstitution" },
    ],
    storageLyophilized: "−20 °C, protected from light",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "A bioregulator peptide — course-based, not an indefinite daily cognitive stack.",
    ],
    related: ["epitalon", "semax"],
  },
  {
    slug: "epitalon",
    name: "Epitalon",
    synonyms: ["Epithalon", "Ala-Glu-Asp-Gly"],
    category: "longevity-cellular",
    summary:
      "A tetrapeptide bioregulator studied for pineal and longevity research. Classic worksheets are short daily courses repeated only a few times a year.",
    vialMg: 10,
    typicalWaterMl: 2,
    doseMcg: 5000,
    route: "Subcutaneous",
    form: "lyophilized",
    reconstitution:
      "2 mL bacteriostatic water into 10 mg gives 5 mg/mL. A 5 mg amount is 100 units (1 mL). The 50 mg vial at 2 mL is 25 mg/mL, so 5 mg is 20 units.",
    schedule: "Once daily during the course.",
    cycle: "10–20 consecutive days, then a long break. Typically 1–2 courses per year.",
    doses: [
      { label: "Common research amount", amount: "5 mg", frequency: "Once daily for 10–20 days", notes: "100 units from a 2 mL reconstitution of 10 mg" },
      { label: "Upper cited amount", amount: "10 mg", frequency: "Once daily for 10–20 days", notes: "Full 2 mL at this reconstitution, or use the 50 mg vial" },
    ],
    storageLyophilized: "−20 °C, protected from light",
    storageReconstituted: "2–8 °C, use within 28 days",
    notes: [
      "NovaEvum stocks 10 mg and 50 mg vials.",
      "Not a continuous daily longevity peptide — the break is part of the classic course design.",
    ],
    related: ["pinealon", "ss-31"],
  },
];

export const stacks = [
  {
    slug: "wolverine",
    name: "Wolverine",
    compounds: ["bpc-157", "tb-500"],
    intent: "Recovery block using both tissue-repair peptides, either as separate vials or the 5 mg + 5 mg fill.",
    schedule:
      "If separate: BPC-157 daily at 250–500 mcg, TB-500 2 mg twice weekly for 4 weeks then weekly. If blended: one daily draw from the Wolverine worksheet.",
    notes: [
      "Do not run the blend vial and extra BPC-157 or TB-500 without subtracting the overlap.",
    ],
  },
  {
    slug: "klow-aesthetic",
    name: "KLOW",
    compounds: ["klow"],
    intent: "Single-vial skin and recovery blend. Four peptides, one ratio, one daily draw.",
    schedule: "Reconstitute the 80 mg vial with 4 mL and use the KLOW worksheet. Eight to twelve weeks, then 4–8 weeks off.",
    notes: [
      "Adding GHK-Cu, KPV, BPC-157, or TB-500 on the same days doubles those components.",
    ],
  },
  {
    slug: "ghrh-ghrp",
    name: "GHRH + secretagogue",
    compounds: ["cjc-1295", "ipamorelin", "tesamorelin"],
    intent: "Evening growth-hormone axis work. Prefer the CJC/Ipa blend, or Tesamorelin plus a separate Ipamorelin pulse — not all three.",
    schedule:
      "Blend: 100–200 mcg of each, 1–2× daily. Tesamorelin path: 1–2 mg Tesamorelin evening plus 200 mcg Ipamorelin if used.",
    notes: [
      "Two GHRH analogs at once (Tesamorelin and CJC) is not this stack.",
    ],
  },
  {
    slug: "nasal-pair",
    name: "Semax + Selank",
    compounds: ["semax", "selank"],
    intent: "Daytime cognitive pair, nasal, short blocks.",
    schedule: "Semax morning, Selank late afternoon or both split. One to two weeks, then a break.",
    notes: [
      "Count spray actuations against concentration. Do not assume one spray equals 300 mcg.",
    ],
  },
] as const;

export const protocols: Protocol[] = fixtures.map(applyPepipedia);

const bySlug = new Map(protocols.map((protocol) => [protocol.slug, protocol]));

export function getProtocol(slug: string): Protocol | undefined {
  return bySlug.get(slug);
}

export function protocolsByCategory(slug: string): Protocol[] {
  return protocols.filter((protocol) => protocol.category === slug);
}

export function categoryName(slug: string): string {
  return categories.find((category) => category.slug === slug)?.name ?? slug;
}

export const storeHome = "https://www.novaevum.ca";

/** NovaEvum product page. Store slugs match worksheet slugs one-to-one. */
export function storeUrl(slug: string): string {
  return `${storeHome}/shop/${slug}`;
}
