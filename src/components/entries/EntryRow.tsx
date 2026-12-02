import { ArrowUpRight } from "lucide-react";
import type { Entry } from "@/content/types";
import { entryHref, formatRange, KIND_LABELS } from "@/lib/content";
import { cn } from "@/lib/utils";
import EntryLink from "./EntryLink";
import KindIcon from "./KindIcon";
import Tag from "@/components/ui/Tag";

/** One row in a divided list — used for experience timelines and the archive. */
export default function EntryRow({
  entry,
  showKind = false,
  showSummary = true,
  showMetrics = false,
}: {
  entry: Entry;
  showKind?: boolean;
  showSummary?: boolean;
  showMetrics?: boolean;
}) {
  const range = formatRange(entry);
  const linked = !!entryHref(entry);
  const subtitle = [entry.org, entry.role, entry.location].filter(Boolean).join(" · ");

  return (
    <EntryLink
      entry={entry}
      className={cn(
        "group grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-5 py-5 sm:grid-cols-[150px_1fr_auto] sm:px-6",
        linked && "transition-colors hover:bg-zinc-50"
      )}
    >
      <div className="col-start-1 row-start-1 flex items-center gap-2 font-mono text-[11px] leading-5 text-zinc-500 sm:block">
        {range || (entry.status ?? "—")}
        {showKind && (
          <span className="sm:mt-1.5 sm:block">
            <span className="sm:hidden"> · </span>
            {KIND_LABELS[entry.kind].singular}
          </span>
        )}
      </div>
      <div className="col-span-2 row-start-2 min-w-0 sm:col-span-1 sm:col-start-2 sm:row-start-1">
        <div className="flex items-start gap-3">
          {showKind && <KindIcon kind={entry.kind} size="sm" className="mt-0.5 hidden md:inline-flex" />}
          <div className="min-w-0">
            <h3 className="flex flex-wrap items-center gap-2 text-[15px] font-medium leading-6 tracking-[-0.01em] text-zinc-900 group-hover:text-blue-600">
              {entry.title}
              {entry.archived && <Tag>Archived</Tag>}
            </h3>
            {subtitle && <p className="text-[13px] leading-5 text-zinc-500">{subtitle}</p>}
            {showSummary && (
              <p className="mt-2 max-w-2xl text-[13px] leading-6 text-zinc-600">{entry.summary}</p>
            )}
            {showMetrics && entry.metrics && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {entry.metrics.map((m) => (
                  <Tag key={m.label} tone="teal">
                    <span className="font-semibold">{m.value}</span> {m.label}
                  </Tag>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="col-start-2 row-start-1 pt-0.5 sm:col-start-3 sm:pt-1">
        {linked && (
          <ArrowUpRight
            size={16}
            className="text-zinc-400 transition-colors group-hover:text-blue-600"
            aria-hidden
          />
        )}
      </div>
    </EntryLink>
  );
}
