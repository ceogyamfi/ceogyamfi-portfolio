import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import ButtonLink from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import { profile } from "@/content/profile";

export default function Hero() {
  return (
    <section className="grid items-center gap-14 pb-10 pt-10 sm:pb-16 sm:pt-16 lg:grid-cols-[400px_1fr] lg:gap-20 lg:pt-20">
      {/* Photo card with floating status pill */}
      <div className="relative mx-auto w-full max-w-[340px] lg:max-w-none">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-zinc-200 shadow-lift">
          <Image
            src={profile.headshot}
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 400px, 340px"
            className="object-cover object-top"
          />
        </div>
        <div className="absolute inset-x-3 -bottom-5 flex items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-3.5 text-center text-[11px] sm:inset-x-4 sm:gap-2.5 sm:px-4 sm:text-[12px] text-zinc-800 shadow-float">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-40 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-600" />
          </span>
          {profile.status}
        </div>
      </div>

      {/* Intro */}
      <div className="text-center lg:text-left">
        <Eyebrow>{profile.eyebrow}</Eyebrow>
        <h1 className="mt-5 text-[38px] font-semibold leading-[1.05] tracking-display text-zinc-900 sm:text-[58px]">
          {profile.headline[0]}
          <br />
          <span className="text-zinc-500">{profile.headline[1]}</span>
        </h1>
        <p className="mx-auto mt-7 max-w-[470px] text-[16px] leading-[1.85] text-zinc-600 lg:mx-0">
          {profile.intro}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
          <ButtonLink href="#experience">
            See my work <ArrowDown size={15} />
          </ButtonLink>
          <ButtonLink href={profile.resumeUrl} variant="ghost">
            View résumé <ArrowRight size={15} />
          </ButtonLink>
        </div>
        <ul className="mt-8 flex items-center justify-center gap-5 text-[12px] text-zinc-500 lg:justify-start">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 hover:text-zinc-900"
              >
                {s.label} <ArrowUpRight size={11} />
              </a>
            </li>
          ))}
          <li>
            <Link href="/contact" aria-label="Contact" className="inline-flex hover:text-zinc-900">
              <Mail size={16} strokeWidth={1.75} />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
