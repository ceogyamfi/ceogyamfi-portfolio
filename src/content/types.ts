/**
 * The content model for the whole site.
 *
 * Every accomplishment — a job, award, project, film role, certification,
 * campus role, press mention — is one `Entry`. Add an entry to
 * `src/content/entries.ts` and it shows up on the home page, in the archive,
 * and (if it has `highlights` or `body`) on its own page automatically.
 */

export type EntryKind =
  | "work"
  | "project"
  | "game"
  | "award"
  | "press"
  | "film"
  | "certification"
  | "involvement";

/** Sub-grouping for `involvement` entries. */
export type InvolvementGroup = "campus" | "leadership" | "program" | "organization";

export interface EntryLink {
  label: string;
  href: string;
}

export interface EntryMetric {
  value: string;
  label: string;
}

export interface Entry {
  /** URL-safe id; the entry's page lives at /archive/<slug>. */
  slug: string;
  kind: EntryKind;
  title: string;
  /** Company, school, publication, or issuer. */
  org?: string;
  /** Your role, when it differs from the title (e.g. "Actor"). */
  role?: string;
  location?: string;
  /** "YYYY-MM" or "YYYY". Omit when the date is unknown. */
  start?: string;
  /** "YYYY-MM", "YYYY", or "present". Omit for single-date items. */
  end?: string;
  /** One or two sentences, shown on cards and lists. */
  summary: string;
  /** Bullet points — the talking points. Shown on the entry's page. */
  highlights?: string[];
  /** Tighter bullets for the printable résumé; falls back to `highlights`. */
  resumeHighlights?: string[];
  /** Headline numbers, shown as stat chips. */
  metrics?: EntryMetric[];
  /** Optional long-form story in Markdown/MDX. */
  body?: string;
  tags?: string[];
  links?: EntryLink[];
  /** Path under /public, e.g. "/briefd.png". Used on cards and the entry page. */
  image?: string;
  /** More images shown as a gallery on the entry page. */
  gallery?: string[];
  /** YouTube, Google Drive, or Loom URL; embedded on the entry's page. */
  video?: string;
  /** Medium or format, e.g. "Short film". Shown in the film section. */
  format?: string;
  /** Short status badge, e.g. "In progress". */
  status?: string;
  /** Surfaces the entry in the home page highlights. */
  featured?: boolean;
  /** Unfinished / shelved work: kept on record, but shown apart from active work. */
  archived?: boolean;
  group?: InvolvementGroup;
}
