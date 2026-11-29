import Section from "./Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import ProjectCard from "@/components/entries/ProjectCard";
import { getEntriesByKind } from "@/lib/content";

export default function ProjectsSection() {
  const projects = getEntriesByKind("project");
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
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((entry) => (
          <ProjectCard key={entry.slug} entry={entry} />
        ))}
      </div>
    </Section>
  );
}
