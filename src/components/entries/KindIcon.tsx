import {
  BadgeCheck,
  Briefcase,
  Clapperboard,
  Gamepad2,
  Layers,
  Newspaper,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { EntryKind } from "@/content/types";
import { cn } from "@/lib/utils";

export const KIND_ICONS: Record<EntryKind, LucideIcon> = {
  work: Briefcase,
  project: Layers,
  game: Gamepad2,
  award: Trophy,
  press: Newspaper,
  film: Clapperboard,
  certification: BadgeCheck,
  involvement: Users,
};

/** Rounded grey tile holding the entry-kind icon. */
export default function KindIcon({
  kind,
  size = "md",
  className,
}: {
  kind: EntryKind;
  size?: "sm" | "md";
  className?: string;
}) {
  const Icon = KIND_ICONS[kind];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600",
        size === "md" ? "h-11 w-11" : "h-8 w-8 rounded-lg",
        className
      )}
      aria-hidden
    >
      <Icon size={size === "md" ? 19 : 15} strokeWidth={1.75} />
    </span>
  );
}
