import { Github, Linkedin } from "lucide-react";
import { PROFILE } from "../data/portfolio";

const NAV_LINKS = [
  { label: "~/inicio", href: "#inicio" },
  { label: "~/sobre", href: "#sobre" },
  { label: "~/stack", href: "#stack" },
  { label: "~/projetos", href: "#projetos" },
  { label: "~/experiencia", href: "#experiencia" },
  { label: "~/contato", href: "#contato" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#141414]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#inicio"
          className="font-mono-code text-sm sm:text-base font-bold text-white flex items-center gap-2 hover:text-[#00FF00] transition-colors"
        >
          <span className="text-[#00FF00]">&gt;_</span>
          <span>{PROFILE.handle}</span>
        </a>

        <nav className="hidden md:flex items-center gap-1 font-mono-code text-xs">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-md text-zinc-300 hover:text-[#141414] hover:bg-[#00FF00] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg border border-white/15 text-zinc-300 hover:border-[#00FF00] hover:text-[#00FF00] transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg border border-white/15 text-zinc-300 hover:border-[#00FF00] hover:text-[#00FF00] transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
