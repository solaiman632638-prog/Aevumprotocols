import { getGuide, guides, type Guide } from "@/lib/data/guides";
import { getEntry, library, statusName, systemName, type LibraryEntry, type StatusSlug, type SystemSlug } from "@/lib/data/library";
import { getProtocol, protocols, storeUrl } from "@/lib/data/protocols";
import type { CategorySlug, Protocol } from "@/lib/types";

/**
 * One register for everything: research monographs, dosing protocols, and the
 * NovaEvum vial worksheets, keyed by a single slug per compound.
 */
export type CompoundRow = {
  slug: string;
  name: string;
  system: SystemSlug;
  systemLabel: string;
  status: StatusSlug;
  statusLabel: string;
  primaryUse: string;
  score?: number;
  hasProtocol: boolean;
  stocked: boolean;
  /** NovaEvum product page, when the store carries it. */
  shopUrl?: string;
  /** Extra text the search box matches. */
  keywords: string;
};

export type CompoundPage = {
  canonical: string;
  entry?: LibraryEntry;
  guide?: Guide;
  worksheet?: Protocol;
};

/** Protocol categories mapped onto the library's body systems. */
const categorySystem: Record<CategorySlug, SystemSlug> = {
  "glp-1-metabolic": "metabolic",
  "healing-recovery": "musculoskeletal",
  "growth-hormone": "metabolic",
  "skin-hair-aesthetics": "skin",
  "longevity-cellular": "metabolic",
  "brain-cognitive": "brain",
};

/** The protocol that belongs to a monograph: same slug first, then a linked one. */
function primaryGuide(slug: string): Guide | undefined {
  return getGuide(slug) ?? guides.find((guide) => guide.librarySlug === slug);
}

/** NovaEvum product page for a compound, when the store carries it. */
export function shopFor(slug: string): string | undefined {
  const worksheet = worksheetFor(slug);
  return worksheet ? storeUrl(worksheet.slug) : undefined;
}

function worksheetFor(slug: string): Protocol | undefined {
  return getProtocol(slug) ?? protocols.find((protocol) => protocol.pepipediaSlug === slug);
}

/** Protocols with no monograph of their own: blends and variants. */
const extraGuides = guides.filter((guide) => {
  if (getEntry(guide.slug)) return false;
  const claimed = guide.librarySlug ? primaryGuide(guide.librarySlug) : undefined;
  return claimed?.slug !== guide.slug;
});

const coveredSlugs = new Set([
  ...library.map((entry) => entry.slug),
  ...extraGuides.map((guide) => guide.slug),
]);

/** NovaEvum worksheets with no monograph and no dosing guide yet. */
const orphanWorksheets = protocols.filter((protocol) => !coveredSlugs.has(protocol.slug));

/** Every monograph and every protocol, one row per compound. */
export const compoundRows: CompoundRow[] = [
  ...library.map((entry) => {
    const guide = primaryGuide(entry.slug);
    return {
      slug: entry.slug,
      name: entry.name,
      system: entry.system,
      systemLabel: systemName(entry.system),
      status: entry.status,
      statusLabel: statusName(entry.status),
      primaryUse: entry.primaryUse,
      score: entry.researchScore,
      hasProtocol: Boolean(guide),
      stocked: Boolean(worksheetFor(entry.slug)),
      shopUrl: shopFor(entry.slug),
      keywords: [...entry.synonyms, entry.indication, ...entry.effects, guide?.typical ?? ""].join(" "),
    };
  }),
  ...extraGuides.map((guide) => {
    const entry = guide.librarySlug ? getEntry(guide.librarySlug) : undefined;
    return {
      slug: guide.slug,
      name: guide.name,
      system: categorySystem[guide.category],
      systemLabel: systemName(categorySystem[guide.category]),
      status: entry?.status ?? ("research" as StatusSlug),
      statusLabel: statusName(entry?.status ?? "research"),
      primaryUse: entry?.primaryUse || guide.typical,
      score: entry?.researchScore,
      hasProtocol: true,
      stocked: Boolean(worksheetFor(guide.slug)),
      shopUrl: shopFor(guide.slug),
      keywords: [...(entry?.synonyms ?? []), guide.typical, ...(entry?.effects ?? [])].join(" "),
    };
  }),
  ...orphanWorksheets.map((protocol) => ({
    slug: protocol.slug,
    name: protocol.name,
    system: categorySystem[protocol.category],
    systemLabel: systemName(categorySystem[protocol.category]),
    status: "research" as StatusSlug,
    statusLabel: statusName("research"),
    primaryUse: protocol.summary,
    score: protocol.researchScore,
    hasProtocol: false,
    stocked: true,
    shopUrl: storeUrl(protocol.slug),
    keywords: [...protocol.synonyms, protocol.summary].join(" "),
  })),
].sort((a, b) => a.name.localeCompare(b.name));

/** Every URL the section answers on, including protocol-slug aliases. */
export const compoundSlugs: string[] = [
  ...new Set([
    ...compoundRows.map((row) => row.slug),
    ...guides.map((guide) => guide.slug),
    ...protocols.map((protocol) => protocol.slug),
  ]),
];

export function compoundPage(slug: string): CompoundPage | null {
  const entry = getEntry(slug);
  if (entry) {
    return { canonical: entry.slug, entry, guide: primaryGuide(entry.slug), worksheet: worksheetFor(entry.slug) };
  }
  const guide = getGuide(slug);
  if (guide) {
    const linked = guide.librarySlug ? getEntry(guide.librarySlug) : undefined;
    const claimed = guide.librarySlug ? primaryGuide(guide.librarySlug) : undefined;
    return {
      canonical: claimed?.slug === guide.slug && linked ? linked.slug : guide.slug,
      entry: linked,
      guide,
      worksheet: worksheetFor(guide.slug),
    };
  }
  const worksheet = getProtocol(slug);
  if (!worksheet) return null;
  return { canonical: worksheet.slug, worksheet };
}

export const counts = {
  total: compoundRows.length,
  protocols: compoundRows.filter((row) => row.hasProtocol).length,
  stocked: compoundRows.filter((row) => row.stocked).length,
};
