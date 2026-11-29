import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import EntryRow from "@/components/entries/EntryRow";
import { cn } from "@/lib/utils";
import { profile } from "@/content/profile";
import {
  countsByKind,
  getAllEntries,
  groupByYear,
  isEntryKind,
  KIND_LABELS,
  KIND_ORDER,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Archive",
  description: `Everything ${profile.name} has done — experience, projects, awards, press, film, certifications, and involvement.`,
};

export default function ArchivePage({ searchParams }: { searchParams: { type?: string } }) {
  const active = isEntryKind(searchParams.type) ? searchParams.type : undefined;
  const all = getAllEntries();
  const counts = countsByKind();
  const groups = groupByYear(active ? all.filter((e) => e.kind === active) : all);

  const filters = [
    { key: undefined, label: "All", count: all.length },
    ...KIND_ORDER.filter((k) => counts[k] > 0).map((k) => ({
      key: k,
      label: KIND_LABELS[k].plural,
      count: counts[k],
    })),
  ];

  return (
    <Container className="pt-12 sm:pt-16">
      <Link href="/" className="inline-flex items-center gap-2 text-[13px] text-zinc-500 hover:text-zinc-900">
        <ArrowLeft size={14} /> Home
      </Link>

      <header className="mt-8 flex items-center justify-between gap-10">
        <div className="max-w-2xl">
          <Eyebrow>The full record</Eyebrow>
          <h1 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-display sm:text-[56px]">
            Everything I’ve done.
            <br />
            <span className="text-zinc-500">In one place.</span>
          </h1>
          <p className="mt-6 text-[15px] leading-7 text-zinc-500">
            Every role, project, award, credential, and community I’ve been part of — newest first.
            Open any entry for the story behind it.
          </p>
        </div>
        <Image
          src={profile.headshot}
          alt=""
          width={168}
          height={168}
          className="hidden h-40 w-40 shrink-0 rounded-full border-4 border-white object-cover object-top shadow-lift md:block"
        />
      </header>

      <nav aria-label="Filter by type" className="mt-12">
        <ul className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const isActive = f.key === active;
            return (
              <li key={f.label}>
                <Link
                  href={f.key ? `/archive?type=${f.key}` : "/archive"}
                  aria-current={isActive ? "page" : undefined}
                  scroll={false}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] transition-colors",
                    isActive
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300"
                  )}
                >
                  {f.label}
                  <span className={cn("font-mono text-[11px]", isActive ? "text-zinc-400" : "text-zinc-400")}>
                    {f.count}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-10 space-y-10">
        {groups.map(({ year, entries }) => (
          <section key={year} className="grid gap-4 lg:grid-cols-[120px_1fr] lg:gap-8">
            <h2 className="font-mono text-[13px] text-zinc-500 lg:pt-6">{year}</h2>
            <div className="divide-y divide-zinc-100 overflow-hidden rounded-[22px] border border-zinc-200 bg-white">
              {entries.map((entry) => (
                <EntryRow key={entry.slug} entry={entry} showKind showSummary={false} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
