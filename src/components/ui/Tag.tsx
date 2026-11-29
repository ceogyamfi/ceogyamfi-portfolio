import { cn } from "@/lib/utils";

export default function Tag({
  tone = "neutral",
  className,
  children,
}: {
  tone?: "neutral" | "teal" | "blue";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium leading-none",
        tone === "neutral" && "bg-zinc-100 text-zinc-600",
        tone === "teal" && "bg-teal-50 text-teal-700",
        tone === "blue" && "bg-blue-50 text-blue-700",
        className
      )}
    >
      {children}
    </span>
  );
}
