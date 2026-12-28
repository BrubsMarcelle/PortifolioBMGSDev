/**
 * Conhecimento do assistente do portfólio (sem IA).
 * Quem responde é a Layka, a shih tzu da Bruna, falando da "humana" dela.
 *
 * Para mudar uma resposta, edite o texto em `ASSISTANT_TOPICS`.
 * Para o assistente reconhecer uma pergunta nova, acrescente palavras em `keywords`
 * (sem acento e em minúsculas; elas são comparadas com a pergunta normalizada).
 */

export interface AssistantTopic {
  id: string;
  keywords: string[];
  answer: string;
}

export interface TechSkill {
  /** Nome mostrado na resposta. */
  label: string;
  /** Como a tecnologia costuma aparecer em perguntas e descrições de vaga. */
  aliases: string[];
  /** Está no currículo dela? */
  has: boolean;
  /** Observação curta, mostrada quando a pessoa pergunta dessa tecnologia. */
  note?: string;
  /** Para o que ela não tem: a experiência mais próxima que ela tem. */
  similar?: string;
}

export const ASSISTANT_CONTACT =
  'LinkedIn: linkedin.com/in/bruna-marcelle-gregorio-silva-900b72224\n' +
  'E-mail: brubsmarcelle2022@gmail.com\n' +
  'WhatsApp: (11) 96588-9796';

export const ASSISTANT_GREETING =
  'Au au! Eu sou a Layka, a shih tzu da Bruna e assistente oficial deste portfólio. ' +
  'Pode me perguntar sobre a carreira, as skills e os projetos da minha humana. ' +
  'Se quiser saber se ela combina com uma vaga, cole a descrição aqui que eu dou uma farejada.';

export const ASSISTANT_FALLBACK =
  'Essa eu não sei responder (sou só uma shih tzu!). Melhor falar direto com a Bruna:\n' +
  ASSISTANT_CONTACT;

/** Perguntas prontas. Depois de cada resposta, o chat mostra as que ainda não foram feitas. */
export const ASSISTANT_SUGGESTIONS = [
  'Quais tecnologias ela usa no dia a dia?',
  'Qual projeto ela mais se orgulha?',
  'Conta sobre o sistema de check-in gamificado.',
  'Ela serve para uma vaga de Angular pleno?',
  'Qual a formação dela?',
  'Ela trabalha remoto?',
  'Como posso falar com ela?',
];

export const ASSISTANT_TOPICS: AssistantTopic[] = [
  {
    id: 'layka',
    keywords: [
      'layka',
      'quem e voce',
      'quem e vc',
      'cachorro',
      'cachorra',
      'cachorrinha',
      'shih tzu',
      'shitzu',
      'pet',
      'robo',
      'bot',
    ],
    answer:
      'Eu sou a Layka, a shih tzu da Bruna! Fico ao lado dela enquanto ela programa e hoje também cuido deste chat. ' +
      'Não sou uma IA: as minhas respostas foram escritas a partir do currículo dela.',
  },
  {
    id: 'saudacao',
    keywords: ['oi', 'ola', 'bom dia', 'boa tarde', 'boa noite', 'hello', 'hi'],
    answer:
      'Oi! Pode me perguntar sobre tecnologias, experiência, formação, projetos ou contato da Bruna. ' +
      'Também dá para colar a descrição de uma vaga que eu comparo com o currículo dela.',
  },
  {
    id: 'tecnologias',
    keywords: [
      'tecnologia',
      'tecnologias',
      'stack',
      'skills',
      'skill',
      'habilidades',
      'linguagem',
      'linguagens',
      'ferramentas',
      'dia a dia',
      'framework',
      'frameworks',
    ],
    answer:
      'No dia a dia a minha humana trabalha com Angular e TypeScript no front-end, e Python (FastAPI) e C#/.NET no back-end. ' +
      'Ela também tem experiência com React, RxJS, SQL Server, PostgreSQL, MongoDB, Supabase, Git, Azure DevOps e Docker, ' +
      'além de microfrontends com single-spa.',
  },
  {
    id: 'experiencia',
    keywords: [
      'experiencia',
      'carreira',
      'trajetoria',
      'quanto tempo',
      'anos',
      'dm',
      'trabalhou',
      'empresa',
      'cargo',
      'historico',
    ],
    answer:
      'A Bruna tem mais de 4 anos em desenvolvimento, dentro de 7 anos na DM (mai/2019 a dez/2026), uma empresa do ramo financeiro. ' +
      'Ela começou no atendimento ao cliente (SAC), virou assistente de desenvolvimento em 2022 ' +
      'e desenvolvedora (Desenvolvedora de Software I) em 2025. Eu acompanhei tudo de pertinho!',
  },
  {
    id: 'backoffice',
    keywords: [
      'backoffice',
      'back office',
      'orgulho',
      'orgulha',
      'destaque',
      'conquista',
      'principal entrega',
      'mais se orgulha',
      'bff',
      'tma',
    ],
    answer:
      'O que ela mais se orgulha é o backoffice do atendimento. A Bruna percebeu que os atendentes consultavam uma aplicação legada lenta ' +
      'e ainda precisavam de uma segunda plataforma, o que deixava o tempo médio de atendimento (TMA) alto, ' +
      'e propôs unificar tudo numa tela só. Ela participou desde o início: refinamentos, acompanhamento de UX, ' +
      'front-end em Angular e integração com o BFF em Python (FastAPI), numa arquitetura de microsserviços ' +
      'com microfrontends em single-spa.',
  },
  {
    id: 'checkin',
    keywords: [
      'check-in',
      'checkin',
      'check in',
      'gamificado',
      'gamificacao',
      'squad',
      'cognitivo',
      'ranking',
    ],
    answer:
      'É um sistema de check-ins diários para engajar uma equipe: pontos por check-in, bônus por sequência de dias ' +
      'e ranking semanal (eu queria um ranking de petiscos, mas tudo bem). O back-end é em Python com FastAPI, MongoDB, ' +
      'autenticação JWT, Swagger e Docker; o front-end é em Angular com TypeScript e RxJS.\n' +
      'github.com/BrubsMarcelle/squad-atendimentos-treinamento-cognitivo',
  },
  {
    id: 'design-system',
    keywords: ['design system', 'designsystem', 'componentes'],
    answer:
      'É o design system da Bruna em Angular, com componentes reutilizáveis (botão, modal, alerta, select, dropdown, ' +
      'slider, upload, paginação e outros) e uma página de vitrine.\n' +
      'github.com/BrubsMarcelle/design-system-bmgsdev',
  },
  {
    id: 'portfolio',
    keywords: [
      'portfolio',
      'este site',
      'esse site',
      'site',
      'assistente',
      'chatbot',
      'chat',
      'ia',
    ],
    answer:
      'Este portfólio é feito em Angular e roda numa VPS com Docker e Coolify, tudo configurado pela Bruna. ' +
      'E eu não sou uma IA: sou a Layka, e as minhas respostas foram escritas a partir do currículo dela. ' +
      'A comparação com vagas é feita pelas tecnologias citadas no texto.',
  },
  {
    id: 'projetos',
    keywords: ['projeto', 'projetos', 'github', 'repositorio', 'portifolio', 'codigo'],
    answer:
      'Os projetos em destaque da minha humana:\n' +
      '• Sistema de check-in gamificado (FastAPI, MongoDB, Angular)\n' +
      '• design-system-bmgsdev (Angular)\n' +
      '• API de estudos para pessoas neurodivergentes (em construção)\n' +
      '• Este portfólio\n' +
      'Todos estão em github.com/BrubsMarcelle',
  },
  {
    id: 'formacao',
    keywords: [
      'formacao',
      'faculdade',
      'graduacao',
      'graduada',
      'formada',
      'pos',
      'pos-graduacao',
      'estudou',
      'curso',
    ],
    answer:
      'A Bruna é formada em Ciência da Computação (out/2021 a nov/2025) e está fazendo pós-graduação em ' +
      'Desenvolvimento Full Stack (jan/2026 a jan/2027), ambas na Descomplica Faculdade Digital.',
  },
  {
    id: 'ingles',
    keywords: ['ingles', 'english', 'idioma', 'idiomas', 'lingua'],
    answer:
      'Português nativo e inglês básico, em estudo. (Eu só entendo "senta" e "petisco", em qualquer idioma.)',
  },
  {
    id: 'modalidade',
    keywords: [
      'remoto',
      'remota',
      'presencial',
      'hibrido',
      'hibrida',
      'modalidade',
      'home office',
      'mudar',
      'cidade',
      'mora',
    ],
    answer:
      'A Bruna mora em São José dos Campos (SP) e prefere trabalho remoto. Eu aprovo: assim ela fica pertinho de mim.',
  },
  {
    id: 'pcd',
    keywords: [
      'pcd',
      'deficiencia',
      'tea',
      'autismo',
      'autista',
      'afirmativa',
      'afirmativas',
      'inclusao',
    ],
    answer:
      'Sim, a Bruna é pessoa com TEA e pode concorrer a vagas PCD, além das vagas de ampla concorrência.',
  },
  {
    id: 'disponibilidade',
    keywords: [
      'disponivel',
      'disponibilidade',
      'comecar',
      'inicio',
      'trabalhando',
      'empregada',
      'procurando',
      'oportunidade',
      'oportunidades',
    ],
    answer:
      'A Bruna saiu da DM em dezembro de 2026 e está disponível para novas oportunidades. ' +
      'Para conversar sobre uma vaga:\n' +
      ASSISTANT_CONTACT,
  },
  {
    id: 'nivel',
    keywords: ['nivel', 'senioridade', 'junior', 'jr', 'pleno', 'senior'],
    answer:
      'Hoje a Bruna é desenvolvedora júnior (último cargo: Desenvolvedora de Software I), com mais de 4 anos em desenvolvimento. ' +
      'Se quiser, cole a descrição da vaga que eu comparo com o currículo dela.',
  },
  {
    id: 'curriculo',
    keywords: ['curriculo', 'cv', 'pdf', 'resume'],
    answer:
      'O currículo da Bruna em PDF está no botão "Baixar currículo", no topo e na parte de contato desta página.',
  },
  {
    id: 'contato',
    keywords: [
      'contato',
      'falar',
      'conversar',
      'email',
      'e-mail',
      'whatsapp',
      'telefone',
      'linkedin',
      'chamar',
      'entrevista',
    ],
    answer: 'A Bruna prefere contato por WhatsApp ou e-mail:\n' + ASSISTANT_CONTACT,
  },
  {
    id: 'hobbies',
    keywords: [
      'hobby',
      'hobbies',
      'fora do codigo',
      'jogos',
      'joga',
      'lol',
      'league',
      'musica',
      'tempo livre',
    ],
    answer:
      'Fora do código a Bruna é fissurada pelo universo, ouve K/DA e joga ARAM, ARAM Desordem e TFT (League of Legends). ' +
      'E, claro, faz carinho em mim nos intervalos.',
  },
];

export const TECH_SKILLS: TechSkill[] = [
  // O que está no currículo
  {
    label: 'Angular',
    aliases: ['angular', 'angularjs'],
    has: true,
    note: 'é o foco dela no front-end.',
  },
  { label: 'TypeScript', aliases: ['typescript', 'ts'], has: true },
  { label: 'JavaScript', aliases: ['javascript', 'js', 'es6'], has: true },
  {
    label: 'React',
    aliases: ['react', 'reactjs', 'react.js'],
    has: true,
    note: 'já trabalhou com React, mas o foco mais recente é Angular.',
  },
  { label: 'RxJS', aliases: ['rxjs'], has: true },
  { label: 'HTML', aliases: ['html', 'html5'], has: true },
  { label: 'CSS / SCSS', aliases: ['css', 'css3', 'scss', 'sass'], has: true },
  { label: 'Python', aliases: ['python'], has: true },
  { label: 'FastAPI', aliases: ['fastapi'], has: true },
  {
    label: 'C#',
    aliases: ['c#', 'csharp', 'c sharp'],
    has: true,
    note: 'usou no back-end; o foco recente foi mais Angular e Python.',
  },
  {
    label: '.NET',
    aliases: ['.net', 'dotnet', 'asp.net', 'asp.net core', '.net core', 'net core'],
    has: true,
    note: 'usou no back-end; o foco recente foi mais Angular e Python, e ela está aprofundando o .NET.',
  },
  { label: 'Entity Framework', aliases: ['entity framework', 'ef core'], has: true },
  { label: 'SQL Server', aliases: ['sql server', 'mssql'], has: true },
  { label: 'SQL', aliases: ['sql'], has: true },
  { label: 'PostgreSQL', aliases: ['postgresql', 'postgres'], has: true },
  { label: 'MongoDB', aliases: ['mongodb', 'mongo'], has: true },
  { label: 'Supabase', aliases: ['supabase'], has: true },
  { label: 'APIs REST', aliases: ['rest', 'api rest', 'apis rest', 'restful'], has: true },
  {
    label: 'Microfrontends',
    aliases: [
      'microfrontend',
      'microfrontends',
      'micro frontend',
      'micro frontends',
      'single-spa',
      'single spa',
    ],
    has: true,
  },
  { label: 'Git', aliases: ['git', 'github', 'gitlab'], has: true },
  { label: 'Azure DevOps', aliases: ['azure devops'], has: true },
  { label: 'Docker', aliases: ['docker'], has: true },
  {
    label: 'Testes',
    aliases: ['testes', 'testes unitarios', 'unit test', 'unit tests', 'tdd'],
    has: true,
  },
  { label: 'Scrum / Kanban', aliases: ['scrum', 'kanban', 'agil', 'ageis', 'agile'], has: true },
  { label: 'Figma', aliases: ['figma'], has: true },
  {
    label: 'Arquitetura limpa',
    aliases: ['clean architecture', 'arquitetura limpa', 'solid'],
    has: true,
  },
  {
    label: 'Chatbots (Zenvia, Blip)',
    aliases: ['zenvia', 'blip', 'chatbot', 'chatbots'],
    has: true,
  },

  // O que não aparece no currículo
  { label: 'Java', aliases: ['java', 'spring', 'spring boot'], has: false, similar: 'C#/.NET' },
  { label: 'Kotlin', aliases: ['kotlin'], has: false, similar: 'C#/.NET' },
  { label: 'Go', aliases: ['golang'], has: false },
  { label: 'PHP', aliases: ['php', 'laravel'], has: false },
  { label: 'Ruby', aliases: ['ruby', 'rails'], has: false },
  {
    label: 'Node.js',
    aliases: ['node', 'nodejs', 'node.js', 'nestjs', 'express'],
    has: false,
    similar: 'JavaScript/TypeScript',
  },
  {
    label: 'Vue',
    aliases: ['vue', 'vuejs', 'vue.js', 'nuxt'],
    has: false,
    similar: 'Angular e React',
  },
  { label: 'Next.js', aliases: ['next.js', 'nextjs'], has: false, similar: 'React' },
  { label: 'React Native', aliases: ['react native'], has: false, similar: 'React' },
  { label: 'Flutter', aliases: ['flutter', 'dart'], has: false },
  { label: 'Swift / iOS', aliases: ['swift', 'ios'], has: false },
  { label: 'Django / Flask', aliases: ['django', 'flask'], has: false, similar: 'FastAPI' },
  { label: 'Kubernetes', aliases: ['kubernetes', 'k8s'], has: false },
  { label: 'AWS', aliases: ['aws', 'amazon web services'], has: false, similar: 'Docker' },
  { label: 'Google Cloud', aliases: ['gcp', 'google cloud'], has: false, similar: 'Docker' },
  {
    label: 'Azure (cloud)',
    aliases: ['azure'],
    has: false,
    note: 'ela usou Azure DevOps, mas não aparece experiência com a nuvem Azure.',
  },
  { label: 'Terraform', aliases: ['terraform'], has: false },
  { label: 'Kafka', aliases: ['kafka'], has: false },
  {
    label: 'RabbitMQ',
    aliases: ['rabbitmq', 'rabbit mq'],
    has: false,
    note: 'conhece o conceito pelo time em que trabalhou, mas não atuou diretamente.',
  },
  { label: 'Redis', aliases: ['redis'], has: false },
  { label: 'GraphQL', aliases: ['graphql'], has: false },
  { label: 'MySQL', aliases: ['mysql'], has: false, similar: 'SQL Server e PostgreSQL' },
  { label: 'Oracle', aliases: ['oracle'], has: false, similar: 'SQL Server e PostgreSQL' },
  { label: 'Tailwind', aliases: ['tailwind', 'tailwindcss'], has: false, similar: 'CSS / SCSS' },
  {
    label: 'Cypress / Playwright',
    aliases: ['cypress', 'playwright', 'selenium'],
    has: false,
    similar: 'testes unitários e integrados',
  },
];
