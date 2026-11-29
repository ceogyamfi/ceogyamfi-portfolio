import { GraduationCap } from "lucide-react";
import Section from "./Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import EntryRow from "@/components/entries/EntryRow";
import { getEntriesByKind } from "@/lib/content";
import { profile } from "@/content/profile";

export default function ExperienceSection() {
  const work = getEntriesByKind("work");
  const { education } = profile;

  return (
    <Section id="experience">
      <SectionHeading
        index="01"
        eyebrow="Experience"
        title={["Where I’ve worked.", "What I shipped."]}
        description="From enterprise BI to startup landing pages — the roles, and the results behind them."
        action={
          <ButtonLink href={profile.resumeUrl} variant="ghost">
            Download résumé ↗
          </ButtonLink>
        }
      />
      <div className="mt-12 divide-y divide-zinc-100 overflow-hidden rounded-[22px] border border-zinc-200 bg-white">
        {work.map((entry) => (
          <EntryRow key={entry.slug} entry={entry} showMetrics />
        ))}
      </div>
      <div className="mt-4 flex items-start gap-4 rounded-[22px] border border-zinc-200 bg-white px-5 py-5 sm:px-6">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600">
          <GraduationCap size={19} strokeWidth={1.75} aria-hidden />
        </span>
        <div className="flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="text-[15px] font-medium text-zinc-900">{education.school}</h3>
            <p className="font-mono text-[11px] text-zinc-500">{education.graduated}</p>
          </div>
          <p className="text-[13px] text-zinc-500">
            {education.degree} · {education.detail}
          </p>
        </div>
      </div>
    </Section>
  );
}
