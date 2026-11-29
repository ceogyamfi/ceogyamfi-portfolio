import { cn } from "@/lib/utils";
import Eyebrow from "./Eyebrow";

/** Numbered eyebrow + two-tone heading (first line dark, second line grey). */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  as: Tag = "h2",
  className,
}: {
  index?: string;
  eyebrow: string;
  title: readonly [string, string?];
  description?: React.ReactNode;
  action?: React.ReactNode;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <Tag className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-heading text-zinc-900 sm:text-[38px]">
          {title[0]}
          {title[1] && (
            <>
              <br />
              <span className="text-zinc-500">{title[1]}</span>
            </>
          )}
        </Tag>
      </div>
      {(description || action) && (
        <div className="max-w-xs space-y-3 text-sm leading-6 text-zinc-500 md:text-right">
          {description && <div>{description}</div>}
          {action}
        </div>
      )}
    </div>
  );
}
