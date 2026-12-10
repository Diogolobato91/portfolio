export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  highlight: string;
  status: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
  current?: boolean;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  details?: string;
}

export const PROFILE = {
  name: "DIOGO LOBATO",
  handle: "diogo.lobato",
  role: "Desenvolvedor Fullstack, Agentes de IA & Design",
  location: "Belém, PA — Brasil",
  email: "diogof.lobato@gmail.com",
  phoneDisplay: "(91) 9 8939-4288",
  whatsappUrl: "https://wa.me/5591989394288",
  instagram: "https://instagram.com/diogo.lobato91",
  instagramHandle: "@diogo.lobato91",
  github: "https://github.com/Diogolobato91",
  linkedin: "https://www.linkedin.com/in/diogo-ferreira-95ba22236/",
  bio: "Formado em Análise e Desenvolvimento de Sistemas (UNAMA) e graduando em Ciência da Computação. Construo aplicações web, integrações com APIs e fluxos com agentes de codificação (MCP, RAG e automações), unindo engenharia de software, suporte de TI e design gráfico.",
};

export const METRICS = [
  { value: "2+", label: "Anos em Tech & Design" },
  { value: "3+", label: "Projetos em Produção" },
  { value: "400+", label: "Contribuições GitHub" },
  { value: "2", label: "Graduações (ADS & CC)" },
];

export const TECH_STACK = [
  {
    category: "IA, Agentes & Automação",
    items: [
      { name: "Agentes de Código", code: "AI" },
      { name: "Criação de Agentes", code: "AG" },
      { name: "MCP", code: "MCP" },
      { name: "RAG", code: "RAG" },
      { name: "Skills & Workflows", code: "SK" },
    ],
  },
  {
    category: "Frontend & Linguagens",
    items: [
      { name: "TypeScript", code: "TS" },
      { name: "JavaScript", code: "JS" },
      { name: "React", code: "RE" },
      { name: "TanStack Start", code: "TK" },
      { name: "Vite / Tailwind", code: "VT" },
    ],
  },
  {
    category: "Backend, APIs & Dados",
    items: [
      { name: "Node.js", code: "ND" },
      { name: "Integração de APIs", code: "API" },
      { name: "PostgreSQL / SQL", code: "PG" },
      { name: "Python", code: "PY" },
      { name: "Git & GitHub", code: "GT" },
    ],
  },
  {
    category: "Design & Suporte TI",
    items: [
      { name: "Photoshop", code: "Ps" },
      { name: "Illustrator", code: "Ai" },
      { name: "Premiere", code: "Pr" },
      { name: "CorelDraw", code: "CD" },
      { name: "Suporte TI", code: "TI" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "credenciamento-seminario-cbmpa",
    name: "credenciamento-seminario-cbmpa",
    subtitle: "Sistema de Check-in — Seminário 2026 (CBMPA / DGSCI)",
    description:
      "Sistema web de credenciamento e check-in em tempo real para o Seminário de Segurança Contra Incêndio e Emergências 2026 no Auditório IGEPPS (Belém/PA). Busca instantânea por nome, registro de presença pela equipe e relatórios em PDF.",
    stack: ["React 19", "TypeScript", "TanStack Start", "Tailwind CSS", "jsPDF"],
    repoUrl: "https://github.com/Diogolobato91/credenciamento-seminario-cbmpa",
    highlight: "Evento Real • +300 participantes",
    status: "Público",
  },
  {
    id: "juliane-vet",
    name: "juliane-vet",
    subtitle: "Dra. Juliane Santos — Veterinária Domiciliar",
    description:
      "Landing page responsiva e orientada à conversão desenvolvida com design system próprio, carregamento otimizado e links contextualizados para agendamento direto via WhatsApp.",
    stack: ["React", "Vite", "Tailwind CSS", "Lucide"],
    repoUrl: "https://github.com/Diogolobato91/juliane-vet",
    liveUrl: "https://juliane-vet.vercel.app",
    highlight: "Em Produção • Vercel",
    status: "Público",
  },
  {
    id: "efm-black-friday",
    name: "efm-black-friday",
    subtitle: "EFM Languages — Campanha Black Friday",
    description:
      "Landing page de campanha com comparativo interativo de planos (Inglês e Espanhol), configuração declarativa em JSON, acessibilidade por teclado e suíte de 16 testes unitários.",
    stack: ["JavaScript", "Vite", "CSS3", "Node Test", "Playwright"],
    repoUrl: "https://github.com/Diogolobato91/efm-black-friday",
    liveUrl: "https://efm-black-friday.netlify.app/",
    highlight: "Em Produção • Netlify",
    status: "Público",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Desenvolvedor & Design Gráfico",
    company: "Corpo de Bombeiros Militar do Pará (DGSCI)",
    period: "Atual",
    description:
      "Desenvolvimento de sistemas internos, integrações com APIs, automações com agentes de IA e criação de materiais gráficos e institucionais para o DGSCI.",
    tags: ["React", "TypeScript", "APIs", "Agentes IA", "Design Institucional"],
    current: true,
  },
  {
    role: "Estágio em Suporte de TI & Desenvolvimento",
    company: "English For Me (EFM)",
    period: "Atual",
    description:
      "Atendimento e suporte técnico aos usuários, manutenção de sistemas, criação de landing pages e automação de fluxos internos.",
    tags: ["Suporte TI", "Desenvolvimento Web", "Manutenção"],
    current: true,
  },
  {
    role: "Social Media & Design Gráfico",
    company: "Radisson Hotel Maiorana Belém",
    period: "1 ano",
    description:
      "Criação de campanhas visuais, conteúdo para redes sociais e identidade visual alinhada ao padrão internacional da rede.",
    tags: ["Design Gráfico", "Social Media", "Photoshop", "Illustrator"],
  },
  {
    role: "Assistente de Marketing & Jovem Aprendiz",
    company: "Grupo Roma (Roma FM / Roma News)",
    period: "3 anos e 8 meses",
    description:
      "Início aos 17 anos no marketing do grupo, atuando em campanhas, ações promocionais, foto, vídeo e peças gráficas de alta demanda.",
    tags: ["Marketing", "Campanhas", "Vídeo", "Direção Visual"],
  },
];

export const EDUCATION = [
  {
    degree: "Bacharelado em Ciência da Computação",
    institution: "UNAMA — Universidade da Amazônia",
    status: "Cursando",
  },
  {
    degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    institution: "UNAMA — Universidade da Amazônia",
    status: "Concluído",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  { title: "Python", issuer: "Santander Open Academy" },
  { title: "HTML, CSS e JavaScript", issuer: "Fundação Bradesco" },
  { title: "Banco de Dados 1: Fundamentos", issuer: "Instituto Federal do Rio Grande do Sul (IFRS)" },
  { title: "Elaboração de Projetos", issuer: "SENAI" },
  { title: "Assistente Administrativo", issuer: "SENAI" },
  {
    title: "Informática Avançada",
    issuer: "Cedaspy",
    details: "Photoshop, Illustrator, CorelDraw, Marketing, Pacote Office e Manutenção",
  },
];
