import { profile, socials } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col items-start justify-between gap-4 py-8 md:flex-row md:items-center">
        <p className="font-mono text-[13px] text-paper-faint">
          © {new Date().getFullYear()} {profile.name} — built with Next.js
        </p>
        <div className="flex items-center gap-6 text-[13px]">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ulink text-paper-dim hover:text-paper"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
