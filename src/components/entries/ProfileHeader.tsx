import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { profile } from "@/content/profile";

/** Compact identity header used on entry pages. */
export default function ProfileHeader() {
  return (
    <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:gap-7 sm:text-left">
      <Image
        src={profile.headshot}
        alt={`Portrait of ${profile.name}`}
        width={112}
        height={112}
        className="h-24 w-24 rounded-full border-4 border-white object-cover object-top shadow-lift sm:h-28 sm:w-28"
      />
      <div>
        <p className="text-2xl font-semibold tracking-[-0.035em]">{profile.name}</p>
        <p className="mt-1 max-w-md text-[13px] leading-5 text-zinc-500">{profile.intro.split(". ")[0]}.</p>
        <ul className="mt-3 flex items-center justify-center gap-4 text-[12px] text-zinc-500 sm:justify-start">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900">
                {s.label} ↗
              </a>
            </li>
          ))}
          <li>
            <Link href="/contact" className="inline-flex items-center gap-1 hover:text-zinc-900">
              <Mail size={13} /> Contact
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
