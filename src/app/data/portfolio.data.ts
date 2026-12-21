export interface NavItem {
  label: string;
  href: string;
}

export interface HeaderData {
  logoPrefix: string;
  logoSuffix: string;
  logoHref: string;
  navAriaLabel: string;
  navItems: NavItem[];
}

export interface HeroData {
  eyebrow: string;
  firstName: string;
  lastName: string;
  descriptionBefore: string;
  descriptionHighlight: string;
  descriptionAfter: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  chips: string[];
  galaxyAriaLabel: string;
}

export interface AboutMetric {
  value: string;
  label: string;
  color: string;
  compactValue?: boolean;
  fullWidth?: boolean;
}

export interface AboutData {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  metrics: AboutMetric[];
}

export interface SkillCategory {
  title: string;
  borderColor: string;
  titleColor: string;
  skills: string[];
}

export interface SkillsData {
  eyebrow: string;
  title: string;
  categories: SkillCategory[];
}

export interface TimelineItem {
  period: string;
  role: string;
  description: string;
  dotColor: string;
  dateColor: string;
}

export interface TimelineData {
  eyebrow: string;
  title: string;
  items: TimelineItem[];
}

export interface ProjectItem {
  title: string;
  description: string;
  chips: string[];
  githubUrl: string;
  githubLabel: string;
  placeholderText: string;
  placeholderBg: string;
  image?: string;
}

export interface ProjectsData {
  eyebrow: string;
  title: string;
  items: ProjectItem[];
}

export interface OfflineData {
  eyebrow: string;
  titlePrefix: string;
  titleFire: string;
  titleStarter: string;
  titleSuffix: string;
  description: string;
}

export interface ContactLink {
  label: string;
  href: string;
  variant: 'primary' | 'teal' | 'violet';
  external: boolean;
}

export interface ContactData {
  eyebrow: string;
  titleBeforeQuestion: string;
  subtitle: string;
  links: ContactLink[];
  footerNote: string;
}

export interface PortfolioData {
  header: HeaderData;
  hero: HeroData;
  about: AboutData;
  skills: SkillsData;
  timeline: TimelineData;
  projects: ProjectsData;
  offline: OfflineData;
  contact: ContactData;
}

export const PORTFOLIO_DATA: PortfolioData = {
  header: {
    logoPrefix: 'BMGS',
    logoSuffix: 'dev',
    logoHref: '#inicio',
    navAriaLabel: 'Seções',
    navItems: [
      { label: 'Sobre', href: '#sobre' },
      { label: 'Skills', href: '#skills' },
      { label: 'Trajetória', href: '#trajetoria' },
      { label: 'Projetos', href: '#projetos' },
      { label: 'Contato', href: '#contato' },
    ],
  },
  hero: {
    eyebrow: '// transmissão recebida de São José dos Campos',
    firstName: 'Bruna',
    lastName: 'Marcelle',
    descriptionBefore: 'Desenvolvedora Full Stack com foco em ',
    descriptionHighlight: 'front-end',
    descriptionAfter:
      '. Construo interfaces em Angular, React e TypeScript, com back-end em C#/.NET e Python dando suporte por trás.',
    primaryCta: { label: 'Ver projetos', href: '#projetos' },
    secondaryCta: { label: 'Vamos conversar', href: '#contato' },
    chips: ['Angular', 'React', 'TypeScript', 'C# / .NET', 'Python'],
    galaxyAriaLabel:
      'Galáxia espiral com nebulosa, estrelas e um sistema planetário com planeta de anéis em tons de dourado, coral, lavanda e aurora',
  },
  about: {
    eyebrow: '01 · Sobre',
    title: 'Do atendimento ao código, sempre perto de quem usa.',
    paragraphs: [
      'Comecei no SAC da DM, onde aprendi como os processos e as regras de negócio funcionam de verdade. Hoje levo essa visão para o desenvolvimento: crio e consumo APIs REST, integro sistemas corporativos e construo telas pensando em quem vai usar.',
      'Gosto de código limpo, testes, entrega contínua e times ágeis com Scrum e Kanban.',
    ],
    metrics: [
      {
        value: '4+',
        label: 'anos em desenvolvimento de software',
        color: 'var(--accent)',
      },
      {
        value: '7',
        label: 'anos de trajetória na DM',
        color: 'var(--coral)',
      },
      {
        value: '2',
        label: 'projetos full stack autorais',
        color: 'var(--teal)',
      },
      {
        value: 'Pós',
        label: 'em Desenvolvimento Full Stack (2026–2027)',
        color: 'var(--rose)',
        compactValue: true,
      },
      {
        value: 'Graduação',
        label: 'em Ciência da Computação (out/2021 – nov/2025)',
        color: 'var(--lavender)',
        compactValue: true,
        fullWidth: true,
      },
    ],
  },
  skills: {
    eyebrow: '02 · Constelação de skills',
    title: 'Cada estrela, uma ferramenta que eu uso.',
    categories: [
      {
        title: 'Front-end',
        borderColor: 'var(--accent)',
        titleColor: 'var(--accent)',
        skills: [
          'Angular',
          'React.js',
          'TypeScript',
          'JavaScript',
          'HTML5',
          'CSS3 / SCSS',
          'Design responsivo',
          'Figma',
        ],
      },
      {
        title: 'Back-end e integrações',
        borderColor: 'var(--coral)',
        titleColor: 'var(--coral)',
        skills: ['C#', '.NET / ASP.NET Core', 'EF Core', 'Python', 'APIs REST', 'JSON'],
      },
      {
        title: 'Dados e cloud',
        borderColor: 'var(--teal)',
        titleColor: 'var(--teal)',
        skills: ['SQL Server', 'PostgreSQL', 'Supabase', 'MongoDB', 'Modelagem relacional'],
      },
      {
        title: 'Qualidade e times',
        borderColor: 'var(--rose)',
        titleColor: 'var(--rose)',
        skills: ['Git / GitHub', 'Azure DevOps', 'Testes', 'Arquitetura limpa', 'Scrum', 'Kanban'],
      },
      {
        title: 'IA e automação',
        borderColor: 'var(--violet)',
        titleColor: 'var(--lavender)',
        skills: ['Claude Code', 'Cursor', 'Google Antigravity', 'Zenvia', 'Blip', 'Chatbots'],
      },
    ],
  },
  timeline: {
    eyebrow: '03 · Trajetória',
    title: 'Minha órbita na DM.',
    items: [
      {
        period: 'fev/2025 – dez/2026',
        role: 'Desenvolvedora de Software I',
        description:
          'Aplicações full stack com C#/.NET e Python no back-end e Angular/React no front. Criei APIs REST entre sistemas corporativos, arquitetei o portal web do SAC e construí o chatbot de atendimento com Zenvia e Blip.',
        dotColor: 'var(--accent)',
        dateColor: 'var(--accent)',
      },
      {
        period: 'abr/2022 – fev/2025',
        role: 'Assistente de Desenvolvimento I',
        description:
          'Back-end em C# com EF Core e SQL Server, interfaces responsivas com React e Angular, testes, correção de bugs e documentação técnica.',
        dotColor: 'var(--coral)',
        dateColor: 'var(--coral)',
      },
      {
        period: 'mai/2019 – abr/2022',
        role: 'Consultora de Atendimento I e II (SAC)',
        description:
          'Atendimento multicanal e demandas complexas. Foi aqui que ganhei a visão dos fluxos de negócio que hoje uso no código.',
        dotColor: 'var(--violet)',
        dateColor: 'var(--lavender)',
      },
    ],
  },
  projects: {
    eyebrow: '04 · Projetos',
    title: 'Missões lançadas.',
    items: [
      {
        title: 'PlannerFinanceiro',
        description:
          'Planejamento financeiro em monorepo: Angular no front, Python no back e PostgreSQL no Supabase. Tem autenticação, envelopes de gastos, contas recorrentes e dashboards.',
        chips: ['Angular', 'Python', 'Supabase'],
        githubUrl: 'https://github.com/BrubsMarcelle/PlannerFinanceiro',
        githubLabel: 'Código no GitHub →',
        placeholderText: 'Print do PlannerFinanceiro',
        placeholderBg: '#3A3F7A',
      },
      {
        title: 'MockUp Data API',
        description:
          'API REST com interface em Angular para gerar, transformar e simular massas de dados em JSON para testes integrados.',
        chips: ['API REST', 'Angular', 'JSON'],
        githubUrl: 'https://github.com/BrubsMarcelle/api-mockup-data',
        githubLabel: 'Código no GitHub →',
        placeholderText: 'Print do MockUp Data API',
        placeholderBg: '#2E3A5E',
      },
    ],
  },
  offline: {
    eyebrow: '05 · Fora do código',
    titlePrefix: 'Modo ',
    titleFire: 'fire',
    titleStarter: 'starter',
    titleSuffix: ': ligado.',
    description:
      'Sou fissurada pelo universo, vivo com K/DA no fone e passo as noites jogando ARAM, ARAM Desordem e TFT.',
  },
  contact: {
    eyebrow: '06 · Contato',
    titleBeforeQuestion: 'Bora construir algo que brilhe',
    subtitle: 'Prefiro contato por WhatsApp ou e-mail.',
    links: [
      {
        label: 'brubsmarcelle2022@gmail.com',
        href: 'mailto:brubsmarcelle2022@gmail.com',
        variant: 'primary',
        external: false,
      },
      {
        label: 'WhatsApp',
        href: 'https://wa.me/5511965889796',
        variant: 'teal',
        external: true,
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/bruna-marcelle-gregorio-silva-900b72224/',
        variant: 'violet',
        external: true,
      },
      {
        label: 'GitHub',
        href: 'https://github.com/BrubsMarcelle',
        variant: 'violet',
        external: true,
      },
    ],
    footerNote: 'Feito com Angular, café e poeira de estrelas · São José dos Campos, SP',
  },
};
