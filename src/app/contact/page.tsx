import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name}.`,
};

export default function ContactPage() {
  return (
    <Container className="pt-12 sm:pt-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-display sm:text-[56px]">
            Let’s talk.
            <br />
            <span className="text-zinc-500">I read every message.</span>
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-zinc-500">
            Have a role, a project, or a question? Send a note and I’ll get back to you. I’m{" "}
            {profile.location.toLowerCase()}.
          </p>
          <ul className="mt-8 flex gap-5 text-[13px] text-zinc-600">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-zinc-900"
                >
                  {s.label} <ArrowUpRight size={13} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[22px] border border-zinc-200 bg-white p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </Container>
  );
}
