import Section from "./Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import ProjectCard from "@/components/entries/ProjectCard";
import { getEntriesByKind } from "@/lib/content";

export default function GamesSection() {
  const games = getEntriesByKind("game");
  if (games.length === 0) return null;

  return (
    <Section id="games">
      <SectionHeading
        index="03"
        eyebrow="Game development"
        title={["Games people play.", "Designed, built, and shipped on Roblox."]}
        description="Puzzle mechanics, co-op modes, daily challenges, and in-game shops — live and playable."
        action={
          <ButtonLink href="/archive?type=game" variant="ghost">
            All games ↗
          </ButtonLink>
        }
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {games.map((entry) => (
          <ProjectCard key={entry.slug} entry={entry} />
        ))}
      </div>
    </Section>
  );
}
