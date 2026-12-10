import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  FolderGit2,
  Github,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Terminal,
} from "lucide-react";
import { CircularBadge } from "./components/CircularBadge";
import { CrossedMarquee } from "./components/CrossedMarquee";
import { Navbar } from "./components/Navbar";
import { Reveal } from "./components/Reveal";
import { ScrollProgress } from "./components/ScrollProgress";
import { TerminalCard } from "./components/TerminalCard";
import {
  CERTIFICATES,
  EDUCATION,
  EXPERIENCES,
  METRICS,
  PROFILE,
  PROJECTS,
  TECH_STACK,
} from "./data/portfolio";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#141414] text-[#F4F4F2]">
      <ScrollProgress />
      <Navbar />

      <main className="flex-1">
        {/* HERO — Dark + Faixas Cruzadas + Terminal */}
        <section id="inicio" className="relative bg-[#141414] bg-grain pt-4 pb-16 sm:pb-24 overflow-hidden">
          <CrossedMarquee variant="hero" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-7 space-y-6" y={18}>
              <p className="font-mono-code text-xs tracking-widest uppercase text-zinc-400">
                <span className="text-[#00FF00]">00 //</span> {PROFILE.location}
              </p>

              <div className="relative inline-block">
                <p className="font-mono-code text-sm sm:text-base text-zinc-400 mb-2">
                  const developer =
                </p>
                <div className="relative inline-block pr-10 sm:pr-14">
                  <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[0.95] text-balance">
                    <span className="relative inline-block">
                      <span className="relative z-10">DIOGO</span>
                      <CircularBadge
                        idSuffix="hero"
                        className="z-0 absolute -top-6 -right-11 sm:-top-7 sm:-right-13 w-16 h-16 sm:w-24 sm:h-24"
                      />
                    </span>
                    <br />
                    <span className="relative z-10 text-[#00FF00]">LOBATO</span>
                  </h1>
                </div>
              </div>

              <p className="font-mono-code text-xs sm:text-sm text-zinc-400">
                // {PROFILE.role}
              </p>

              <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-xl text-pretty">
                Construo aplicações web, integrações com APIs e fluxos com{" "}
                <span className="text-white font-medium">agentes de IA (MCP e RAG)</span> —
                unindo engenharia de software, suporte técnico e direção visual.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projetos"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#00FF00] text-[#141414] font-mono-code text-sm font-bold hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_24px_rgba(0,255,0,0.35)]"
                >
                  <Terminal className="w-4 h-4" />
                  <span>$ ver --projetos</span>
                </a>
                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/20 text-white font-mono-code text-sm hover:border-[#00FF00] hover:text-[#00FF00] active:scale-[0.98] transition-all"
                >
                  <span>$ contato --email</span>
                </a>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delayMs={120} y={24}>
              <TerminalCard />
            </Reveal>
          </div>

          {/* Métricas rápidas */}
          <Reveal className="max-w-6xl mx-auto px-4 sm:px-6 mt-14 sm:mt-20" delayMs={180}>
            <div className="grid grid-cols-2 md:grid-cols-4 border border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10 bg-[#181818]/80 rounded-xl overflow-hidden">
              {METRICS.map((item) => (
                <div
                  key={item.label}
                  className="p-6 text-center transition-colors hover:bg-white/[0.03]"
                >
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#00FF00] tabular-nums">
                    {item.value}
                  </div>
                  <div className="font-mono-code text-xs text-zinc-400 mt-1.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* SOBRE MIM + RETRATO (Papel Off-White inspirado no portfolio-antigo) */}
        <section id="sobre" className="bg-paper-grain text-[#141414] py-16 sm:py-24 border-t border-black/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Foto estilizada com contorno verde neon */}
              <Reveal className="lg:col-span-5 flex justify-center" y={28}>
                <div className="relative max-w-xs sm:max-w-sm w-full group">
                  <div className="absolute -inset-2 rounded-2xl border-2 border-[#00FF00] translate-x-2 translate-y-2 pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 group-hover:translate-y-3" />
                  <div className="relative rounded-2xl overflow-hidden border-2 border-[#141414] bg-[#F4F4F2] shadow-xl">
                    <img
                      src="/diogo-portrait.jpg"
                      alt="Retrato estilizado de Diogo Lobato"
                      className="w-full aspect-square object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="absolute -bottom-3 left-4 px-3 py-1 rounded bg-[#141414] text-[#00FF00] font-mono-code text-[11px] font-bold tracking-wider uppercase shadow">
                    Belém / PA • 2026
                  </span>
                </div>
              </Reveal>

              {/* Dados e Bio */}
              <Reveal className="lg:col-span-7 space-y-6" delayMs={100} y={24}>
                <div>
                  <span className="font-mono-code text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-[#00FF00] text-[#141414]">
                    Sobre Mim
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141414] mt-3 text-balance">
                    DIOGO LOBATO
                  </h2>
                </div>

                <p className="text-zinc-700 text-base sm:text-lg leading-relaxed text-pretty">
                  {PROFILE.bio}
                </p>

                {/* Formação */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="p-4 rounded-xl bg-white border border-black/10 shadow-sm hover:border-[#141414] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <GraduationCap className="w-4 h-4 text-[#141414]" />
                        <span className="font-mono-code text-[11px] font-bold px-2 py-0.5 rounded bg-[#00FF00]/25 text-[#141414]">
                          {edu.status}
                        </span>
                      </div>
                      <h3 className="font-semibold text-sm text-[#141414]">
                        {edu.degree}
                      </h3>
                      <p className="text-xs text-zinc-600 mt-0.5">{edu.institution}</p>
                    </div>
                  ))}
                </div>

                {/* Contatos diretos */}
                <div className="pt-2 flex flex-wrap gap-3 font-mono-code text-xs">
                  <a
                    href={PROFILE.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#141414] text-white hover:bg-[#00FF00] hover:text-[#141414] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>{PROFILE.instagramHandle}</span>
                  </a>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#141414] text-white hover:bg-[#00FF00] hover:text-[#141414] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{PROFILE.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#141414] text-white hover:bg-[#00FF00] hover:text-[#141414] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{PROFILE.email}</span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <CrossedMarquee />

        {/* 01. TECH STACK — Dark */}
        <section id="stack" className="bg-[#141414] bg-grain py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="flex items-center gap-3 mb-10">
                <span className="font-mono-code text-sm font-bold text-[#00FF00]">01.</span>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white text-balance">
                  Stack, Agentes de IA &amp; Design
                </h2>
                <div className="h-px flex-1 bg-white/10" />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {TECH_STACK.map((group, idx) => (
                <Reveal key={group.category} delayMs={idx * 75} y={20}>
                  <div className="h-full rounded-xl border border-white/10 bg-[#1B1B1B] p-5 hover:border-[#00FF00]/60 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="w-2 h-2 rounded-full bg-[#00FF00]" />
                      <h3 className="font-mono-code text-xs font-bold uppercase tracking-wider text-zinc-300">
                        {group.category}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <span
                          key={tech.name}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#141414] border border-white/10 text-xs text-zinc-200"
                        >
                          <span className="font-mono-code text-[10px] font-bold px-1 py-0.5 rounded bg-[#00FF00]/15 text-[#00FF00]">
                            {tech.code}
                          </span>
                          <span>{tech.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 02. PROJETOS EM DESTAQUE — Dark */}
        <section id="projetos" className="bg-[#141414] pb-16 sm:pb-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="flex items-center gap-3 mb-10">
                <span className="font-mono-code text-sm font-bold text-[#00FF00]">02.</span>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white text-balance">
                  Projetos em Destaque
                </h2>
                <div className="h-px flex-1 bg-white/10" />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROJECTS.map((project, idx) => (
                <Reveal key={project.id} delayMs={idx * 80} y={24}>
                  <article className="h-full flex flex-col justify-between rounded-xl border border-white/10 bg-[#1B1B1B] p-6 hover:border-[#00FF00] transition-all duration-300 hover:-translate-y-1.5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="inline-flex items-center gap-2 font-mono-code text-xs text-[#00FF00]">
                          <FolderGit2 className="w-4 h-4" />
                          <span>{project.highlight}</span>
                        </div>
                        <span className="font-mono-code text-[10px] px-2 py-0.5 rounded border border-white/15 text-zinc-400">
                          {project.status}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white leading-snug">
                        {project.subtitle}
                      </h3>
                      <p className="font-mono-code text-xs text-zinc-500 mt-1">
                        {project.name}
                      </p>

                      <p className="text-sm text-zinc-300 leading-relaxed mt-4 text-pretty">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-white/10 space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-[#141414] text-zinc-300 border border-white/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 font-mono-code text-xs">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#00FF00] transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Código</span>
                        </a>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#00FF00] text-[#141414] font-bold hover:brightness-110 transition-all ml-auto"
                          >
                            <span>Acessar site</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-8 text-center" delayMs={150}>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 bg-[#1B1B1B] font-mono-code text-xs text-zinc-300 hover:border-[#00FF00] hover:text-[#00FF00] transition-colors"
              >
                <Code2 className="w-4 h-4" />
                <span>$ gh repo list Diogolobato91</span>
              </a>
            </Reveal>
          </div>
        </section>

        {/* 03. EXPERIÊNCIA & CERTIFICADOS — Paper Off-White */}
        <section id="experiencia" className="bg-paper-grain text-[#141414] py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
            {/* Experiência */}
            <div>
              <Reveal>
                <div className="flex items-center gap-3 mb-10">
                  <span className="font-mono-code text-sm font-bold px-2 py-0.5 rounded bg-[#00FF00] text-[#141414]">
                    03.
                  </span>
                  <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#141414] text-balance">
                    Experiência Profissional
                  </h2>
                  <div className="h-px flex-1 bg-black/15" />
                </div>
              </Reveal>

              <div className="space-y-4">
                {EXPERIENCES.map((exp, idx) => (
                  <Reveal key={`${exp.company}-${exp.role}`} delayMs={idx * 70} y={20}>
                    <div className="rounded-xl bg-white border border-black/10 p-6 shadow-sm hover:border-[#141414] transition-all duration-300 hover:-translate-y-0.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5">
                          <Briefcase className="w-4 h-4 text-[#141414] shrink-0" />
                          <h3 className="font-display text-lg font-bold text-[#141414]">
                            {exp.role}{" "}
                            <span className="font-sans font-medium text-zinc-600">
                              @ {exp.company}
                            </span>
                          </h3>
                        </div>
                        <span
                          className={`font-mono-code text-xs px-2.5 py-1 rounded self-start sm:self-auto ${
                            exp.current
                              ? "bg-[#00FF00] text-[#141414] font-bold"
                              : "bg-zinc-100 text-zinc-700"
                          }`}
                        >
                          {exp.period}
                        </span>
                      </div>

                      <p className="text-sm text-zinc-700 leading-relaxed max-w-3xl text-pretty">
                        {exp.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-code text-[11px] px-2.5 py-0.5 rounded bg-[#F4F4F2] border border-black/10 text-zinc-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Certificados */}
            <div>
              <Reveal>
                <div className="flex items-center gap-3 mb-8">
                  <Award className="w-5 h-5 text-[#141414]" />
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#141414]">
                    Certificados &amp; Qualificações
                  </h3>
                  <div className="h-px flex-1 bg-black/15" />
                </div>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CERTIFICATES.map((cert, idx) => (
                  <Reveal key={cert.title} delayMs={idx * 55} y={16}>
                    <div className="h-full rounded-xl bg-white border border-black/10 p-4 shadow-sm hover:border-[#141414] transition-colors">
                      <h4 className="font-bold text-sm text-[#141414]">{cert.title}</h4>
                      <p className="font-mono-code text-xs text-zinc-600 mt-1">
                        {cert.issuer}
                      </p>
                      {cert.details && (
                        <p className="text-xs text-zinc-500 mt-2">{cert.details}</p>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CrossedMarquee />

        {/* 04. CONTATO + OBRIGADO — Dark */}
        <section id="contato" className="bg-[#141414] bg-grain py-16 sm:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <Reveal y={24}>
              <div className="rounded-2xl border border-white/15 bg-[#101010] overflow-hidden neon-shadow">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#181818]">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <span className="w-3 h-3 rounded-full bg-[#00FF00]" />
                  </div>
                  <span className="font-mono-code text-xs text-zinc-400">contact</span>
                </div>

                <div className="p-8 sm:p-10 space-y-5">
                  <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white text-balance">
                    <span className="text-[#00FF00]">&gt;</span> Vamos construir algo juntos
                  </h2>
                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed text-pretty">
                    Tem um projeto web, integração com IA/APIs ou vaga em desenvolvimento / TI?
                    Fale comigo direto pelo e-mail, WhatsApp ou LinkedIn.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#00FF00] text-[#141414] font-mono-code text-sm font-bold hover:brightness-110 transition-all"
                    >
                      <Mail className="w-4 h-4" />
                      <span>$ send --email</span>
                    </a>
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/20 text-white font-mono-code text-sm hover:border-[#00FF00] hover:text-[#00FF00] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/20 text-white font-mono-code text-sm hover:border-[#00FF00] hover:text-[#00FF00] transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Fechamento estilo portfólio antigo */}
            <Reveal className="mt-16 text-center space-y-4" delayMs={100}>
              <div className="relative inline-block">
                <span className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
                  <span className="relative z-10">OBRIGAD</span>
                  <span className="relative inline-block">
                    <span className="relative z-10">O</span>
                    <CircularBadge
                      idSuffix="footer"
                      className="z-0 absolute -top-6 -right-9 sm:-top-7 sm:-right-12 w-16 h-16 sm:w-24 sm:h-24"
                    />
                  </span>
                </span>
              </div>
              <p className="font-mono-code text-xs text-zinc-500">
                &gt;_ diogo.lobato • Belém/PA • 2026
              </p>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
