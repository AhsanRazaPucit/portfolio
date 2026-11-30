import { navLinks, profile, socials } from "@/lib/data";
import { Icon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-10 md:flex-row md:justify-between">
        <a href="#top" className="flex items-center gap-2 font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent-violet to-accent-pink text-sm font-bold text-white">
            {profile.initials}
          </span>
          <span className="text-white/90">{profile.name}</span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline text-sm text-white/55 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-white/55 transition-colors hover:text-white"
            >
              <Icon name={s.icon} className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-white/5 py-5 text-center text-sm text-white/35">
        © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
