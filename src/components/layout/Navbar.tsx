"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { profile } from "@/content/profile";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/archive", label: "Archive" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="px-4 pt-4 sm:px-6 sm:pt-6">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-site items-center justify-between rounded-[20px] border border-zinc-200 bg-white pl-2.5 pr-2.5 sm:h-16 sm:pl-4"
      >
        <Link href="/" className="flex items-center gap-2.5 rounded-full">
          <Image
            src={profile.headshot}
            alt=""
            width={34}
            height={34}
            className="h-[34px] w-[34px] rounded-full object-cover object-top"
            priority
          />
          <span className="hidden text-[15px] font-semibold tracking-[-0.02em] text-zinc-900 min-[400px]:inline">
            {profile.name}
          </span>
        </Link>

        <ul className="flex items-center gap-0.5 sm:gap-2">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-2.5 py-2 text-[13px] transition-colors sm:px-3",
                    active ? "text-zinc-900" : "text-zinc-600 hover:text-zinc-900"
                  )}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-[14px] bg-zinc-900 px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-zinc-700 md:inline-flex"
        >
          Résumé <ArrowUpRight size={14} />
        </a>
      </nav>
    </header>
  );
}
