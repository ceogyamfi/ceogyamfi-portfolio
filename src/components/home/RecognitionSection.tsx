import { ArrowUpRight, Check } from "lucide-react";
import Section from "./Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import EntryLink from "@/components/entries/EntryLink";
import Eyebrow from "@/components/ui/Eyebrow";
import { entryHref, formatRange, getEntriesByKind } from "@/lib/content";

export default function RecognitionSection() {
  const awards = getEntriesByKind("award");
  const press = getEntriesByKind("press");

  return (
    <Section id="recognition">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <SectionHeading
            index="03"
            eyebrow="Recognition"
            title={["Awards, honors,", "and press."]}
          />
          <p className="mt-6 max-w-md text-sm leading-7 text-zinc-500">
            Scholarships, programs, and awards along the way — including being the first-ever
            winners of the Ramsey Family Innovation Award.
          </p>

          <div className="mt-10">
            <Eyebrow>As seen in</Eyebrow>
            <ul className="mt-4 space-y-3">
              {press.map((p) => (
                <li key={p.slug}>
                  <EntryLink
                    entry={p}
                    className="card-interactive group flex items-start justify-between gap-4 rounded-2xl border border-zinc-200 bg-white px-5 py-4"
                  >
                    <span>
                      <span className="block text-[12px] font-medium text-teal-700">{p.org}</span>
                      <span className="mt-1 block text-[13px] leading-5 text-zinc-700">{p.title}</span>
                    </span>
                    <ArrowUpRight size={15} className="mt-0.5 shrink-0 text-zinc-400 group-hover:text-blue-600" aria-hidden />
                  </EntryLink>
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink href="/archive?type=award" variant="ghost" className="mt-6">
            All recognition ↗
          </ButtonLink>
        </div>

        <ol className="divide-y divide-zinc-100 self-start rounded-[22px] border border-zinc-200 bg-white px-6 py-2">
          {awards.map((a, i) => {
            const linked = !!entryHref(a);
            const meta = [a.org, formatRange(a)].filter(Boolean).join(" · ");
            return (
              <li key={a.slug}>
                <EntryLink entry={a} className="group flex items-start gap-4 py-4">
                  <span className="w-5 pt-0.5 font-mono text-[11px] text-zinc-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span
                      className={`block text-[14px] font-medium text-zinc-900 ${linked ? "group-hover:text-blue-600" : ""}`}
                    >
                      {a.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-zinc-500">{meta}</span>
                  </span>
                  {linked ? (
                    <ArrowUpRight size={15} className="mt-0.5 text-zinc-400 group-hover:text-blue-600" aria-hidden />
                  ) : (
                    <Check size={15} className="mt-0.5 text-teal-600" aria-hidden />
                  )}
                </EntryLink>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
