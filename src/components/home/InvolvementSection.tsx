import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Eyebrow from "@/components/ui/Eyebrow";
import EntryLink from "@/components/entries/EntryLink";
import type { Entry } from "@/content/types";
import { entryHref, formatRange, getEntriesByKind, GROUP_LABELS } from "@/lib/content";

/** Compact linked row: title + date, then a secondary line. */
function InvolvementRow({ entry, detail }: { entry: Entry; detail: string }) {
  const linked = !!entryHref(entry);
  return (
    <EntryLink entry={entry} className="group block py-4">
      <div className="flex items-baseline justify-between gap-x-4">
        <h3 className={`text-[14px] font-medium text-zinc-900 ${linked ? "group-hover:text-blue-600" : ""}`}>
          {entry.title}
        </h3>
        <span className="flex shrink-0 items-center gap-2">
          <span className="font-mono text-[11px] text-zinc-500">{formatRange(entry)}</span>
          {linked && (
            <ArrowUpRight size={14} className="text-zinc-400 group-hover:text-blue-600" aria-hidden />
          )}
        </span>
      </div>
      {detail && <p className="mt-1 text-[13px] leading-6 text-zinc-500">{detail}</p>}
    </EntryLink>
  );
}

export default function InvolvementSection() {
  const all = getEntriesByKind("involvement");
  const campus = all.filter((e) => e.group === "campus");
  const leadership = all.filter((e) => e.group === "leadership");
  const programs = all.filter((e) => e.group === "program");
  const orgs = all.filter((e) => e.group === "organization");

  return (
    <Section id="involvement">
      <SectionHeading
        index="05"
        eyebrow="Involvement"
        title={["Campus and community.", "Showing up for people."]}
        description="Years of supporting students at RIT, plus the programs and communities that shaped me."
      />
      <div className="mt-12 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-[22px] border border-zinc-200 bg-white p-6">
          <Eyebrow>{GROUP_LABELS.campus}</Eyebrow>
          <ul className="mt-3 divide-y divide-zinc-100">
            {campus.map((e) => (
              <li key={e.slug}>
                <InvolvementRow entry={e} detail={e.summary} />
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-5">
          {programs.length > 0 && (
            <div className="rounded-[22px] border border-zinc-200 bg-white p-6">
              <Eyebrow>{GROUP_LABELS.program}</Eyebrow>
              <ul className="mt-3 divide-y divide-zinc-100">
                {programs.map((e) => (
                  <li key={e.slug}>
                    <InvolvementRow entry={e} detail={e.org ?? ""} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-[22px] border border-zinc-200 bg-white p-6">
            <Eyebrow>{GROUP_LABELS.leadership}</Eyebrow>
            <ul className="mt-3 divide-y divide-zinc-100">
              {leadership.map((e) => (
                <li key={e.slug}>
                  <InvolvementRow entry={e} detail={e.org ?? ""} />
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[22px] border border-zinc-200 bg-zinc-100/70 p-6">
            <Eyebrow>{GROUP_LABELS.organization}</Eyebrow>
            <ul className="mt-4 flex flex-wrap gap-2">
              {orgs.map((e) => (
                <li
                  key={e.slug}
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-[12px] font-medium text-zinc-700"
                >
                  {e.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
