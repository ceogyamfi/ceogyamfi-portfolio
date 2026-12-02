import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, Check, MapPin, User } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Tag from "@/components/ui/Tag";
import ButtonLink from "@/components/ui/Button";
import ProfileHeader from "@/components/entries/ProfileHeader";
import EntryRow from "@/components/entries/EntryRow";
import { renderMDX } from "@/lib/mdx";
import {
  formatRange,
  getEntriesByKind,
  getEntriesWithPages,
  getEntry,
  getVideoEmbedUrl,
  hasPage,
  KIND_LABELS,
} from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getEntriesWithPages().map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const entry = getEntry(params.slug);
  if (!entry) return {};
  return {
    title: entry.org && entry.kind === "work" ? `${entry.title} at ${entry.org}` : entry.title,
    description: entry.summary,
    openGraph: entry.image ? { images: [{ url: entry.image }] } : undefined,
  };
}

export default async function EntryPage({ params }: { params: { slug: string } }) {
  const entry = getEntry(params.slug);
  if (!entry || !hasPage(entry)) notFound();

  const content = entry.body ? await renderMDX(entry.body) : null;
  const embed = entry.video ? getVideoEmbedUrl(entry.video) : null;
  const range = formatRange(entry);
  const kindLabel = KIND_LABELS[entry.kind];
  const more = getEntriesByKind(entry.kind)
    .filter((e) => e.slug !== entry.slug)
    .slice(0, 3);

  const meta = [
    entry.role && { icon: User, text: entry.role },
    range && { icon: Calendar, text: range },
    entry.location && { icon: MapPin, text: entry.location },
  ].filter(Boolean) as { icon: typeof User; text: string }[];

  return (
    <div className="bg-[linear-gradient(to_bottom,#f4f4f5_0,#fafafa_320px)]">
      <Container className="max-w-[1024px] pt-12 sm:pt-16">
        <ProfileHeader />

        <div className="mt-12 flex items-center justify-between text-[13px] text-zinc-500">
          <Link href="/archive" className="inline-flex items-center gap-2 hover:text-zinc-900">
            <ArrowLeft size={14} /> Archive
          </Link>
          <Link href={`/archive?type=${entry.kind}`} className="hover:text-zinc-900">
            All {kindLabel.plural.toLowerCase()}
          </Link>
        </div>

        <article className="mt-4 rounded-[24px] border border-zinc-200 bg-white px-6 py-10 sm:px-12 sm:py-14">
          <Eyebrow>
            <span className="text-teal-700">{kindLabel.singular}</span>
            {entry.org && <> / {entry.org}</>}
          </Eyebrow>
          <h1 className="mt-4 text-[34px] font-semibold leading-[1.08] tracking-display sm:text-[48px]">
            {entry.title}
          </h1>

          {(meta.length > 0 || entry.status || entry.archived) && (
            <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-zinc-500">
              {meta.map(({ icon: Icon, text }) => (
                <li key={text} className="inline-flex items-center gap-1.5">
                  <Icon size={14} strokeWidth={1.75} aria-hidden /> {text}
                </li>
              ))}
              {entry.archived && (
                <li>
                  <Tag>Archived · unfinished</Tag>
                </li>
              )}
              {entry.status && (
                <li>
                  <Tag tone="teal">{entry.status}</Tag>
                </li>
              )}
            </ul>
          )}

          <p className="mt-8 max-w-2xl text-[17px] leading-8 text-zinc-700">{entry.summary}</p>

          {entry.metrics && (
            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 sm:grid-cols-3">
              {entry.metrics.map((m) => (
                <div key={m.label} className="bg-zinc-50 p-5">
                  <dt className="sr-only">{m.label}</dt>
                  <dd>
                    <span className="block text-[26px] font-semibold leading-none tracking-heading text-teal-700">
                      {m.value}
                    </span>
                    <span className="mt-2 block text-xs text-zinc-500">{m.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {embed && (
            <div className="mt-10">
              <Eyebrow>Watch</Eyebrow>
              <div className="mt-3 aspect-video overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
                <iframe
                  src={embed}
                  title={`${entry.title} video`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {entry.image && (
            <div
              className={`relative mt-10 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 ${entry.kind === "game" ? "aspect-[16/9]" : "aspect-[16/10]"}`}
            >
              <Image
                src={entry.image}
                alt={`${entry.title} screenshot`}
                fill
                sizes="(min-width: 1024px) 900px, 100vw"
                className="object-cover object-top"
              />
            </div>
          )}

          {entry.gallery && entry.gallery.length > 0 && (
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {entry.gallery.map((src, i) => (
                <li
                  key={src}
                  className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50"
                >
                  <Image
                    src={src}
                    alt={`${entry.title} screenshot ${i + 2}`}
                    fill
                    sizes="(min-width: 1024px) 450px, 100vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          )}

          {entry.highlights && (
            <section className="mt-12">
              <Eyebrow>Highlights</Eyebrow>
              <ul className="mt-4 space-y-4">
                {entry.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] leading-7 text-zinc-700">
                    <Check size={17} className="mt-1.5 shrink-0 text-teal-600" aria-hidden />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {content && (
            <div className="prose prose-zinc mt-12 max-w-none prose-headings:font-semibold prose-headings:tracking-[-0.03em] prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline">
              {content}
            </div>
          )}

          {(entry.tags?.length || entry.links?.length) && (
            <footer className="mt-12 flex flex-col gap-6 border-t border-zinc-100 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <ul className="flex flex-wrap gap-1.5">
                {entry.tags?.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                {entry.links?.map((l, i) => (
                  <ButtonLink key={l.href} href={l.href} variant={i === 0 ? "primary" : "outline"}>
                    {l.label} <ArrowUpRight size={14} />
                  </ButtonLink>
                ))}
              </div>
            </footer>
          )}
        </article>

        {more.length > 0 && (
          <section className="mt-16">
            <Eyebrow>More {kindLabel.plural.toLowerCase()}</Eyebrow>
            <div className="mt-4 divide-y divide-zinc-100 overflow-hidden rounded-[22px] border border-zinc-200 bg-white">
              {more.map((e) => (
                <EntryRow key={e.slug} entry={e} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
