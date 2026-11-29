import { cn } from "@/lib/utils";

/** Small mono uppercase label, e.g. "01 / EXPERIENCE". */
export default function Eyebrow({
  index,
  children,
  className,
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-[10px] uppercase leading-4 tracking-label text-zinc-500 sm:text-[11px]",
        className
      )}
    >
      {index && <span>{index} / </span>}
      {children}
    </p>
  );
}
