import Link from "next/link";
import type { Entry } from "@/content/types";
import { entryHref } from "@/lib/content";

/**
 * Wraps children in a link to the entry's page (or its external link).
 * Renders a plain element when the entry has nowhere to go.
 */
export default function EntryLink({
  entry,
  className,
  children,
}: {
  entry: Entry;
  className?: string;
  children: React.ReactNode;
}) {
  const target = entryHref(entry);
  if (!target) return <div className={className}>{children}</div>;
  if (target.external) {
    return (
      <a href={target.href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={target.href} className={className}>
      {children}
    </Link>
  );
}
