import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import SectionHeading from "@/components/ui/SectionHeading";
import KindIcon from "@/components/entries/KindIcon";
import Tag from "@/components/ui/Tag";
import { formatRange, getEntriesByKind } from "@/lib/content";

export default function CertificationsSection() {
  const certs = getEntriesByKind("certification");
  return (
    <Section id="certifications">
      <SectionHeading
        index="07"
        eyebrow="Certifications"
        title={["Always learning.", "Credentials, earned and in progress."]}
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((c) => {
          const verify = c.links?.[0];
          return (
            <div key={c.slug} className="flex flex-col rounded-[20px] border border-zinc-200 bg-white p-6">
              <div className="flex items-start justify-between">
                <KindIcon kind="certification" />
                <Tag tone={c.status ? "blue" : "teal"}>{c.status ?? "Completed"}</Tag>
              </div>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-label text-zinc-500">
                {[c.org, formatRange(c)].filter(Boolean).join(" · ")}
              </p>
              <h3 className="mt-2 text-lg font-semibold tracking-[-0.025em]">{c.title}</h3>
              <p className="mt-2 flex-1 text-[13px] leading-6 text-zinc-500">{c.summary}</p>
              {verify && (
                <a
                  href={verify.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 border-t border-zinc-100 pt-4 text-[13px] font-medium hover:text-blue-600"
                >
                  {verify.label} <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
