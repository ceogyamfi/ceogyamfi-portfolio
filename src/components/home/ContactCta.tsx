import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import { profile } from "@/content/profile";

export default function ContactCta() {
  const linkedin = profile.socials.find((s) => s.label === "LinkedIn");
  return (
    <Section className="border-t-0 pb-0 pt-4 sm:pb-0 sm:pt-4">
      <div className="flex flex-col gap-8 rounded-[22px] border border-zinc-200 bg-white p-8 sm:p-10 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Let’s talk"
          title={["Have a role, a project,", "or a question?"]}
        />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href="/contact">
            Get in touch <ArrowUpRight size={15} />
          </ButtonLink>
          {linkedin && (
            <ButtonLink href={linkedin.href} variant="ghost">
              Connect on LinkedIn <ArrowUpRight size={15} />
            </ButtonLink>
          )}
        </div>
      </div>
    </Section>
  );
}
