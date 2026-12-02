import Link from "next/link";
import { ArrowRight, ArrowUpRight, Briefcase, Clapperboard, Layers, Archive } from "lucide-react";
import { entries } from "@/content/entries";
import Eyebrow from "@/components/ui/Eyebrow";
import Tag from "@/components/ui/Tag";
import { countsByKind, getEntry } from "@/lib/content";
import { profile } from "@/content/profile";

const routes = [
  { icon: Briefcase, title: "I’m hiring", hint: "See experience and results", href: "#experience" },
  { icon: Layers, title: "I want to see what you’ve built", hint: "Projects and games", href: "#projects" },
  { icon: Clapperboard, title: "I’m here for the film", hint: "Film & creative work", href: "#film" },
  { icon: Archive, title: "I want the full record", hint: "Open the archive", href: "/archive" },
];

export default function Highlights() {
  const featured = getEntry(profile.featured.slug);
  const counts = countsByKind();
  const stats = [
    { value: counts.work, label: "Roles" },
    {
      value: entries.filter((e) => (e.kind === "project" || e.kind === "game") && !e.archived).length,
      label: "Projects & games shipped",
    },
    { value: counts.award, label: "Awards & honors" },
    { value: counts.involvement, label: "Campus & community" },
  ];

  return (
    <section className="grid gap-6 pt-10 lg:grid-cols-[1.55fr_1fr]">
      {/* Featured story */}
      {featured && (
        <Link
          href={`/archive/${featured.slug}`}
          className="card-interactive group flex flex-col overflow-hidden rounded-[22px] border border-zinc-200 bg-white"
        >
          <div className="relative flex min-h-[240px] flex-1 flex-col justify-end bg-gradient-to-br from-zinc-50 via-white to-teal-50/60 p-7 sm:p-9">
            <Tag className="absolute left-5 top-5 border border-zinc-200 bg-white text-zinc-700">
              Featured · Award-winning
            </Tag>
            <p className="text-[44px] font-semibold leading-none tracking-display text-teal-700 sm:text-[64px]">
              {featured.metrics?.[0].value}
            </p>
            <p className="mt-3 text-sm text-zinc-500">{featured.metrics?.[0].label}</p>
          </div>
          <div className="flex flex-col border-t border-zinc-100 p-7 sm:p-9">
            <Eyebrow>
              <span className="text-teal-700">Featured</span> / {featured.org}
            </Eyebrow>
            <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-heading sm:text-[36px]">
              {featured.title}
              <br />
              <span className="text-zinc-500">{profile.featured.tagline}</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-500">{featured.summary}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-blue-600">
              Read the story <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      )}

      <div className="flex flex-col gap-6">
        {/* Visitor router */}
        <div className="rounded-[22px] border border-zinc-200 bg-white p-6">
          <Eyebrow>A good place to start</Eyebrow>
          <h2 className="mt-3 text-[22px] font-semibold tracking-[-0.03em]">What brings you here?</h2>
          <ul className="mt-4 divide-y divide-zinc-100">
            {routes.map(({ icon: Icon, title, hint, href }) => (
              <li key={href}>
                <Link href={href} className="group flex items-center gap-4 py-4">
                  <Icon size={18} strokeWidth={1.6} className="shrink-0 text-zinc-500" aria-hidden />
                  <span className="flex-1">
                    <span className="block text-[13px] font-medium text-zinc-900 group-hover:text-blue-600">
                      {title}
                    </span>
                    <span className="block text-xs text-zinc-500">{hint}</span>
                  </span>
                  <ArrowUpRight size={15} className="text-zinc-400 group-hover:text-blue-600" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* At a glance */}
        <div className="rounded-[22px] border border-zinc-200 bg-zinc-100/70 p-6">
          <Eyebrow>At a glance</Eyebrow>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-[28px] font-semibold leading-none tracking-heading text-zinc-900">
                    {s.value}
                  </span>
                  <span className="mt-1.5 block text-xs text-zinc-500">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
