import { cn } from "@/lib/utils";

/** Full-width home page band with a hairline divider above it. */
export default function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("border-t border-zinc-200 py-20 sm:py-24", className)}>
      {children}
    </section>
  );
}
