import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "ghost" | "outline";

const variants: Record<Variant, string> = {
  primary: "bg-blue-500 text-white hover:bg-blue-600 px-5 py-3.5",
  dark: "bg-zinc-900 text-white hover:bg-zinc-700 px-4 py-2.5",
  outline: "border border-zinc-200 bg-white text-zinc-900 hover:border-zinc-300 hover:bg-zinc-50 px-5 py-3.5",
  ghost: "text-zinc-900 hover:text-blue-600 px-0 py-2",
};

/** Link styled as a button. External URLs open in a new tab automatically. */
export default function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[10px] text-[13px] font-medium transition-colors duration-150",
    variants[variant],
    className
  );
  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
