import { Clapperboard } from "lucide-react";
import Section from "./Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import Tag from "@/components/ui/Tag";
import { formatRange, getEntriesByKind, getVideoEmbedUrl, hasPage } from "@/lib/content";

export default function FilmSection() {
  const [film] = getEntriesByKind("film");
  if (!film) return null;
  const embed = film.video ? getVideoEmbedUrl(film.video) : null;

  const details = [
    { label: "Title", value: film.title },
    { label: "Role", value: film.role },
    { label: "Format", value: film.format },
    { label: "Released", value: formatRange(film) },
  ].filter((d) => d.value);

  return (
    <Section id="film">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <div className="overflow-hidden rounded-[22px] border border-zinc-200 bg-white">
            {embed ? (
              <div className="aspect-video">
                <iframe
                  src={embed}
                  title={`${film.title} trailer`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-100 to-zinc-50">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-600">
                  <Clapperboard size={24} strokeWidth={1.5} aria-hidden />
                </span>
                <p className="font-mono text-[10px] uppercase tracking-label text-zinc-500">
                  Trailer &amp; stills coming soon
                </p>
              </div>
            )}
            <p className="border-t border-zinc-100 px-5 py-3.5 text-center text-xs text-zinc-500">
              {embed ? `${film.title} — full film` : "Every project is a story. This one was told on camera."}
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            index="05"
            eyebrow="Film & creative"
            title={["On camera.", "A different kind of story."]}
          />
          <p className="mt-6 max-w-md text-[15px] leading-7 text-zinc-600">{film.summary}</p>
          <dl className="mt-8 max-w-md divide-y divide-zinc-200 border-y border-zinc-200">
            {details.map((d) => (
              <div key={d.label} className="flex justify-between py-3 text-[13px]">
                <dt className="text-zinc-500">{d.label}</dt>
                <dd className="font-medium text-zinc-900">{d.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex items-center gap-4">
            {film.status && <Tag tone="teal">{film.status}</Tag>}
            {hasPage(film) && (
              <ButtonLink href={`/archive/${film.slug}`} variant="ghost">
                Film page ↗
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
