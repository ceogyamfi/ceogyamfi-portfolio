import Link from "next/link";
import Container from "@/components/ui/Container";
import { profile } from "@/content/profile";

const links = [
  { href: "/archive", label: "Archive" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  ...profile.socials,
];

export default function Footer() {
  return (
    <footer className="mt-24 print:hidden">
      <Container>
        <div className="flex flex-col gap-6 border-t border-zinc-200 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-lg font-semibold tracking-[-0.03em]">
              {profile.name}
              <span className="h-1.5 w-1.5 rounded-full bg-teal-600" aria-hidden />
            </p>
            <p className="mt-1 text-[13px] text-zinc-500">
              Data, products, and stories — a running record of the work.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-zinc-600">
            {links.map(({ href, label }) => (
              <li key={label}>
                {href.startsWith("http") ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900">
                    {label}
                  </a>
                ) : (
                  <Link href={href} className="hover:text-zinc-900">
                    {label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
        <p className="pb-8 font-mono text-[10px] text-zinc-400">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </Container>
    </footer>
  );
}
