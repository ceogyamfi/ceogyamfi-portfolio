import { entries } from "@/content/entries";
import type { Entry, EntryKind, InvolvementGroup } from "@/content/types";

export const KIND_LABELS: Record<EntryKind, { singular: string; plural: string }> = {
  work: { singular: "Experience", plural: "Experience" },
  project: { singular: "Project", plural: "Projects" },
  game: { singular: "Game", plural: "Games" },
  award: { singular: "Award", plural: "Awards" },
  press: { singular: "Press", plural: "Press" },
  film: { singular: "Film", plural: "Film & creative" },
  certification: { singular: "Certification", plural: "Certifications" },
  involvement: { singular: "Involvement", plural: "Involvement" },
};

/** Order used for archive filters. */
export const KIND_ORDER: EntryKind[] = [
  "work",
  "project",
  "game",
  "award",
  "press",
  "film",
  "certification",
  "involvement",
];

export const GROUP_LABELS: Record<InvolvementGroup, string> = {
  campus: "Campus roles",
  leadership: "Leadership",
  program: "Programs & cohorts",
  organization: "Organizations",
};

export function isEntryKind(value: string | undefined): value is EntryKind {
  return !!value && (KIND_ORDER as string[]).includes(value);
}

/** Sort key: current roles first, then most recent end/start date, undated last. */
function sortKey(e: Entry): string {
  if (e.end === "present") return "9999";
  return e.end ?? e.start ?? "0000";
}

export function sortEntries(list: Entry[]): Entry[] {
  return [...list].sort((a, b) => {
    const k = sortKey(b).localeCompare(sortKey(a));
    if (k !== 0) return k;
    return (b.start ?? "").localeCompare(a.start ?? "");
  });
}

export function getAllEntries(): Entry[] {
  return sortEntries(entries);
}

export function getEntriesByKind(kind: EntryKind): Entry[] {
  return sortEntries(entries.filter((e) => e.kind === kind));
}

export function getFeaturedEntries(): Entry[] {
  return sortEntries(entries.filter((e) => e.featured));
}

export function getEntry(slug: string): Entry | undefined {
  return entries.find((e) => e.slug === slug);
}

/** An entry gets its own page when there's something to say beyond the summary. */
export function hasPage(e: Entry): boolean {
  return !!(e.body || e.highlights?.length || e.video);
}

export function getEntriesWithPages(): Entry[] {
  return entries.filter(hasPage);
}

/** Where a card should link: its own page, else its first external link. */
export function entryHref(e: Entry): { href: string; external: boolean } | null {
  if (hasPage(e)) return { href: `/archive/${e.slug}`, external: false };
  const link = e.links?.[0];
  if (!link) return null;
  return { href: link.href, external: /^https?:/.test(link.href) };
}

export function countsByKind(): Record<EntryKind, number> {
  const counts = Object.fromEntries(KIND_ORDER.map((k) => [k, 0])) as Record<EntryKind, number>;
  for (const e of entries) counts[e.kind]++;
  return counts;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatPartialDate(value: string): string {
  if (value === "present") return "Present";
  const [year, month] = value.split("-");
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

/** "May 2026 – Aug 2026", "Aug 2026 – Present", "Jan 2025", or "" when undated. */
export function formatRange(e: Pick<Entry, "start" | "end">): string {
  if (!e.start) return "";
  const start = formatPartialDate(e.start);
  if (!e.end) return start;
  return `${start} – ${formatPartialDate(e.end)}`;
}

/** Group entries by the year they started; undated entries go last under "Ongoing". */
export function groupByYear(list: Entry[]): { year: string; entries: Entry[] }[] {
  const groups = new Map<string, Entry[]>();
  for (const e of sortEntries(list)) {
    const year = e.end === "present" ? "Now" : (e.start?.slice(0, 4) ?? "Undated");
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year)!.push(e);
  }
  const order = (y: string) => (y === "Now" ? 10000 : y === "Undated" ? -1 : Number(y));
  return Array.from(groups.entries())
    .sort((a, b) => order(b[0]) - order(a[0]))
    .map(([year, list]) => ({ year, entries: list }));
}

/** Converts a YouTube, Google Drive, or Loom URL into an embeddable URL. */
export function getVideoEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com") || u.hostname.includes("youtu.be")) {
      const id = u.searchParams.get("v") ?? u.pathname.split("/").pop();
      const t = u.searchParams.get("t")?.replace(/s$/, "");
      return `https://www.youtube-nocookie.com/embed/${id}${t ? `?start=${t}` : ""}`;
    }
    if (u.hostname === "drive.google.com") {
      const id = u.pathname.match(/\/file\/d\/([^/]+)/)?.[1];
      return id ? `https://drive.google.com/file/d/${id}/preview` : null;
    }
    if (u.hostname.includes("loom.com")) {
      return `https://www.loom.com/embed/${u.pathname.split("/").pop()}`;
    }
    return null;
  } catch {
    return null;
  }
}
