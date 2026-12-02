import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Entry } from "@/content/types";
import { formatPartialDate } from "@/lib/content";
import EntryLink from "./EntryLink";
import KindIcon from "./KindIcon";
import Tag from "@/components/ui/Tag";

/** Card with a preview panel: screenshot, else headline metric, else icon. */
export default function ProjectCard({ entry }: { entry: Entry }) {
  const metric = entry.metrics?.[0];
  const label = [entry.org, entry.start && formatPartialDate(entry.start).split(" ").pop()]
    .filter(Boolean)
    .join(" · ");

  return (
    <EntryLink
      entry={entry}
      className="card-interactive group flex flex-col rounded-[20px] border border-zinc-200 bg-white p-3 shadow-card"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] border border-zinc-100 bg-zinc-50">
        {entry.image ? (
          <Image
            src={entry.image}
            alt={`${entry.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top"
          />
        ) : metric ? (
          <div className="flex h-full flex-col justify-end p-5">
            <p className="text-[32px] font-semibold leading-none tracking-heading text-teal-700">
              {metric.value}
            </p>
            <p className="mt-2 text-xs text-zinc-500">{metric.label}</p>
          </div>
        ) : (
          <div className="flex h-full items-center justify-center">
            <KindIcon kind={entry.kind} />
          </div>
        )}
        {(entry.archived || entry.status || entry.end === "present") && (
          <Tag
            tone={entry.archived ? "neutral" : "teal"}
            className="absolute right-3 top-3 border border-white/60 shadow-sm"
          >
            {entry.archived ? "Archived" : (entry.status ?? "Active")}
          </Tag>
        )}
      </div>
      <div className="flex flex-1 flex-col px-2.5 pb-2 pt-5">
        {label && <p className="font-mono text-[10px] uppercase tracking-label text-zinc-500">{label}</p>}
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-[-0.025em] text-zinc-900">
          {entry.title}
        </h3>
        <p className="mt-2 flex-1 text-[13px] leading-6 text-zinc-500">{entry.summary}</p>
        <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-[13px] font-medium text-zinc-900">
          <span className="group-hover:text-blue-600">Read more</span>
          <ArrowUpRight size={15} className="text-zinc-500 group-hover:text-blue-600" aria-hidden />
        </div>
      </div>
    </EntryLink>
  );
}
