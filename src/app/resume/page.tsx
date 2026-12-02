import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PrintButton from "@/components/resume/PrintButton";
import { profile } from "@/content/profile";
import type { Entry } from "@/content/types";
import { formatRange, getEntriesByKind } from "@/lib/content";

export const metadata: Metadata = {
  title: "Résumé",
  description: `${profile.name}'s résumé — always up to date with the rest of the site.`,
};

function siteHost() {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  if (!url || url.includes("localhost")) return null;
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 print:mt-3.5">
      <h2 className="break-after-avoid border-b border-zinc-300 pb-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-700">
        {title}
      </h2>
      <div className="mt-3 space-y-4 print:mt-2 print:space-y-3">{children}</div>
    </section>
  );
}

function ResumeItem({ entry, heading }: { entry: Entry; heading?: string }) {
  const range = formatRange(entry);
  return (
    <div className="break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-[13px] font-semibold text-zinc-900">{heading ?? entry.org ?? entry.title}</h3>
        <p className="text-[11px] text-zinc-600">{entry.location}</p>
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <p className="text-[12px] italic text-zinc-700">{heading ? entry.role : entry.title}</p>
        {range && <p className="text-[11px] italic text-zinc-600">{range}</p>}
      </div>
      {(entry.resumeHighlights ?? entry.highlights) && (
        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11.5px] leading-[1.5] text-zinc-800 marker:text-zinc-400">
          {(entry.resumeHighlights ?? entry.highlights)!.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ResumePage() {
  const work = getEntriesByKind("work");
  // Featured projects, skipping ones already covered under a job (e.g. PlanogramIQ).
  const workOrgs = new Set(work.map((w) => w.org));
  const projects = getEntriesByKind("project").filter(
    (p) => p.featured && !p.archived && p.highlights && !(p.org && workOrgs.has(p.org))
  );
  // Games get a single summary line each to keep the résumé to two pages.
  const games = getEntriesByKind("game")
    .filter((g) => g.featured && !g.archived)
    .map((g) => ({ ...g, resumeHighlights: [g.summary] }));
  const certs = getEntriesByKind("certification");
  const awards = getEntriesByKind("award");
  // "Director of Marketing, RIT AI Club" for leadership roles; just the name otherwise.
  const activities = getEntriesByKind("involvement").map((e) =>
    (e.group === "leadership" || e.group === "program") && e.org ? `${e.title}, ${e.org}` : e.title
  );
  const { education } = profile;
  const host = siteHost();

  const contact = [
    profile.location,
    ...profile.socials.map((s) => s.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")),
    host,
  ].filter(Boolean) as string[];

  return (
    <div className="px-4 pb-8 pt-10 sm:px-6 print:p-0">
      <div className="mx-auto flex max-w-[816px] items-center justify-between print:hidden">
        <Link href="/" className="inline-flex items-center gap-2 text-[13px] text-zinc-500 hover:text-zinc-900">
          <ArrowLeft size={14} /> Home
        </Link>
        <PrintButton />
      </div>

      <article className="mx-auto mt-6 max-w-[816px] rounded-[20px] border border-zinc-200 bg-white px-8 py-10 shadow-card sm:px-14 sm:py-12 print:mt-0 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
        <header className="text-center">
          <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-zinc-900">{profile.name}</h1>
          <p className="mt-1 text-[12px] text-zinc-600">
            {contact.map((c, i) => (
              <span key={c}>
                {i > 0 && <span className="px-1.5 text-zinc-300">|</span>}
                {c}
              </span>
            ))}
          </p>
        </header>

        <ResumeSection title="Summary">
          <p className="text-[11.5px] leading-[1.6] text-zinc-800">{profile.summary}</p>
        </ResumeSection>

        <ResumeSection title="Professional experience">
          {work.map((e) => (
            <ResumeItem key={e.slug} entry={e} />
          ))}
        </ResumeSection>

        {projects.length + games.length > 0 && (
          <ResumeSection title="Projects">
            {[...projects, ...games].map((e) => (
              <ResumeItem
                key={e.slug}
                entry={{
                  ...e,
                  location: e.kind === "game" ? "Roblox" : (e.links?.[0]?.label ?? e.location),
                  role: e.org,
                }}
                heading={e.title}
              />
            ))}
          </ResumeSection>
        )}

        <ResumeSection title="Skills">
          <dl className="space-y-1 text-[11.5px] leading-[1.5] text-zinc-800">
            {profile.skills.map((g) => (
              <div key={g.label}>
                <dt className="inline font-semibold">{g.label}: </dt>
                <dd className="inline">{g.items.join(", ")}</dd>
              </div>
            ))}
            <div>
              <dt className="inline font-semibold">Certifications: </dt>
              <dd className="inline">
                {certs
                  .map((c) => `${c.org === "Microsoft" ? "Microsoft " : ""}${c.title}${c.status ? ` (${c.status})` : ""}`)
                  .join("; ")}
              </dd>
            </div>
          </dl>
        </ResumeSection>

        <ResumeSection title="Education">
          <div className="break-inside-avoid">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-[13px] font-semibold text-zinc-900">{education.school}</h3>
              <p className="text-[11px] text-zinc-600">{education.location}</p>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <p className="text-[12px] italic text-zinc-700">
                {education.degree} | {education.detail}
              </p>
              <p className="text-[11px] italic text-zinc-600">{education.graduated}</p>
            </div>
            <dl className="mt-1.5 space-y-1 text-[11.5px] leading-[1.5] text-zinc-800">
              <div>
                <dt className="inline font-semibold">Awards &amp; Scholarships: </dt>
                <dd className="inline">{awards.map((a) => a.title).join("; ")}</dd>
              </div>
              <div>
                <dt className="inline font-semibold">Activities: </dt>
                <dd className="inline">
                  {activities.join("; ")}
                </dd>
              </div>
            </dl>
          </div>
        </ResumeSection>
      </article>

      <p className="mx-auto mt-4 max-w-[816px] text-center text-[12px] text-zinc-500 print:hidden">
        Generated from the same content as the rest of this site, so it’s always current.
      </p>
    </div>
  );
}
