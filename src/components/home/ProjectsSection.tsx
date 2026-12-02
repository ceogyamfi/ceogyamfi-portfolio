import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Section from "./Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import ProjectCard from "@/components/entries/ProjectCard";
import { formatPartialDate, getEntriesByKind } from "@/lib/content";

export default function ProjectsSection() {
  const all = getEntriesByKind("project");
  const active = all.filter((e) => !e.archived);
  const archived = all.filter((e) => e.archived);

  return (
    <Section id="projects">
      <SectionHeading
        index="02"
        eyebrow="Projects"
        title={["Things I’ve built.", "Some on my own, some with a team."]}
        description="AI agents, platforms, and apps — each with the story of how it came together."
        action={
          <ButtonLink href="/archive?type=project" variant="ghost">
            All projects ↗
          </ButtonLink>
        }
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {active.map((entry) => (
          <ProjectCard key={entry.slug} entry={entry} />
        ))}
      </div>

      {archived.length > 0 && (
        <div className="mt-5 flex flex-col gap-3 rounded-[20px] border border-dashed border-zinc-300 px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
          <Eyebrow className="shrink-0">Archived · unfinished</Eyebrow>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {archived.map((e) => (
              <li key={e.slug}>
                <Link
                  href={`/archive/${e.slug}`}
                  className="group inline-flex items-center gap-1.5 text-[13px] text-zinc-600 hover:text-zinc-900"
                >
                  <span className="font-medium">{e.title}</span>
                  {e.start && <span className="font-mono text-[11px] text-zinc-400">{formatPartialDate(e.start)}</span>}
                  <ArrowUpRight size={13} className="text-zinc-400 group-hover:text-blue-600" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
