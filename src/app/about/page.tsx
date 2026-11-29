import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: `A bit about who ${profile.name} is — background, education, and skills.`,
};

export default function AboutPage() {
  const { education } = profile;
  return (
    <Container className="pt-12 sm:pt-16">
      <section className="grid items-start gap-12 lg:grid-cols-[1fr_360px] lg:gap-20">
        <div>
          <Eyebrow>About me</Eyebrow>
          <h1 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-display sm:text-[56px]">
            The person
            <br />
            <span className="text-zinc-500">behind the work.</span>
          </h1>
          <div className="mt-8 max-w-2xl space-y-5 text-[16px] leading-8 text-zinc-600">
            {profile.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href="/archive">
              See everything I’ve done <ArrowUpRight size={15} />
            </ButtonLink>
            <ButtonLink href={profile.resumeUrl} variant="ghost">
              Download résumé <ArrowUpRight size={15} />
            </ButtonLink>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-[22px] bg-zinc-200 shadow-lift lg:max-w-none">
          <Image
            src={profile.headshot}
            alt={`Portrait of ${profile.name}`}
            fill
            sizes="(min-width: 1024px) 360px, 340px"
            className="object-cover object-top"
          />
        </div>
      </section>

      <section className="mt-24 border-t border-zinc-200 pt-20">
        <SectionHeading index="01" eyebrow="Education" title={["Where I studied.", "What I focused on."]} />
        <div className="mt-10 flex flex-col gap-5 rounded-[22px] border border-zinc-200 bg-white p-6 sm:flex-row sm:p-8">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600">
            <GraduationCap size={19} strokeWidth={1.75} aria-hidden />
          </span>
          <div className="flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-lg font-semibold tracking-[-0.025em]">{education.school}</h3>
              <p className="font-mono text-[11px] text-zinc-500">
                {education.location} · {education.graduated}
              </p>
            </div>
            <p className="mt-1 text-sm text-zinc-500">
              {education.degree} · {education.detail}
            </p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-label text-zinc-500">
              Relevant coursework
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {education.coursework.map((c) => (
                <li key={c} className="rounded-lg bg-zinc-100 px-2.5 py-1.5 text-[12px] text-zinc-700">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-24 border-t border-zinc-200 pt-20">
        <SectionHeading index="02" eyebrow="Skills & tools" title={["What I work with.", "Day to day."]} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {profile.skills.map((group) => (
            <div key={group.label} className="rounded-[22px] border border-zinc-200 bg-white p-6">
              <h3 className="text-[15px] font-semibold tracking-[-0.02em]">{group.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item} className="rounded-md bg-zinc-100 px-2 py-1 text-[12px] text-zinc-700">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24 border-t border-zinc-200 pt-20">
        <SectionHeading index="03" eyebrow="Interests" title={["What I care about.", "Where I’m headed."]} />
        <ul className="mt-10 flex flex-wrap gap-2">
          {profile.interests.map((i) => (
            <li
              key={i}
              className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-[13px] text-zinc-700"
            >
              {i}
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
