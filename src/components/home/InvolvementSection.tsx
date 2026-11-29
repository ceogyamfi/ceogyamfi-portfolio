import Section from "./Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Eyebrow from "@/components/ui/Eyebrow";
import { formatRange, getEntriesByKind, GROUP_LABELS } from "@/lib/content";

export default function InvolvementSection() {
  const all = getEntriesByKind("involvement");
  const campus = all.filter((e) => e.group === "campus");
  const leadership = all.filter((e) => e.group === "leadership");
  const orgs = all.filter((e) => e.group === "organization");

  return (
    <Section id="involvement">
      <SectionHeading
        index="05"
        eyebrow="Involvement"
        title={["Campus and community.", "Showing up for people."]}
        description="Years of supporting students at RIT, plus the communities that shaped me."
      />
      <div className="mt-12 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-[22px] border border-zinc-200 bg-white p-6">
          <Eyebrow>{GROUP_LABELS.campus}</Eyebrow>
          <ul className="mt-3 divide-y divide-zinc-100">
            {campus.map((e) => (
              <li key={e.slug} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-[14px] font-medium text-zinc-900">{e.title}</h3>
                  <p className="font-mono text-[11px] text-zinc-500">{formatRange(e)}</p>
                </div>
                <p className="mt-1 text-[13px] leading-6 text-zinc-500">{e.summary}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-5">
          <div className="rounded-[22px] border border-zinc-200 bg-white p-6">
            <Eyebrow>{GROUP_LABELS.leadership}</Eyebrow>
            <ul className="mt-3 divide-y divide-zinc-100">
              {leadership.map((e) => (
                <li key={e.slug} className="py-4">
                  <h3 className="text-[14px] font-medium text-zinc-900">{e.title}</h3>
                  <p className="text-[13px] text-zinc-500">
                    {[e.org, formatRange(e)].filter(Boolean).join(" · ")}
                  </p>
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
