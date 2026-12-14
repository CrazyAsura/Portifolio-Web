export type Locale = 'pt' | 'en';

export const locales: Locale[] = ['pt', 'en'];

export const messages = {
  pt: {
    nav: {
      label: 'Navegação principal',
      projects: 'Projetos',
      testimonials: 'Comentários',
      about: 'Sobre',
      contact: 'Contato',
      switchTo: 'Switch to English',
    },
    dock: {
      label: 'Atalhos e aparência',
      home: 'Início',
      projects: 'Projetos',
      testimonials: 'Comentários',
      about: 'Sobre',
      contact: 'Contatos',
      light: 'Ativar tema claro',
      dark: 'Ativar tema escuro',
    },
    hero: {
      role: 'Desenvolvedor Software Engineer',
      intro: (
        <>
          Do primeiro detalhe da interface
          <br /> à estrutura que faz tudo funcionar.
        </>
      ),
      explore: 'Explorar projetos',
      talk: 'Vamos conversar',
      motto: 'CÓDIGO COM INTENÇÃO. DESIGN COM CLAREZA.',
      portrait: 'Retrato de Leon Mendonça Trindade',
      caption: 'ENTRE LÓGICA E CRIATIVIDADE',
      nextStep: 'Construindo o próximo passo.',
      portfolio: 'PORTFÓLIO / 01',
      continue: 'Continue explorando',
      modalSubtitle: 'Desenvolvedor Software Engineer',
      availability: 'Disponível para novos projetos',
      status: 'Status e disponibilidade',
      systems: 'Software Engineer · AI & Systems',
      principles: 'Clean Arch · SDD · TDD',
    },
    video: {
      eyebrow: 'Apresentação em vídeo',
      headingA: 'Prazer, eu sou',
      headingB: 'o Leon.',
      description: 'Em menos de dois minutos: minha trajetória, como eu trabalho e o que já construí.',
      label: 'Vídeo de apresentação de Leon Mendonça Trindade',
      note: '',
      player: {
        play: 'Reproduzir',
        pause: 'Pausar',
        mute: 'Silenciar',
        unmute: 'Ativar som',
        volume: 'Volume',
        seek: 'Linha do tempo do vídeo',
        settings: 'Configurações do vídeo',
        speed: 'Velocidade',
        quality: 'Qualidade',
        auto: 'Automática',
        normal: 'Normal',
        fullscreen: 'Tela cheia',
        exitFullscreen: 'Sair da tela cheia',
      },
    },
    projects: {
      eyebrow: 'Trabalhos selecionados',
      heading: (
        <>
          Ideias que viraram
          <br />
          <span className="serif-accent">experiência.</span>
        </>
      ),
      description: (
        <>
          Produtos, interfaces e sistemas.
          <br />
          Uma seleção do que venho construindo.
        </>
      ),
      featured: 'Projeto em destaque',
      exploreProject: 'Acessar projeto',
      showMore: 'Conheça mais projetos',
      showLess: 'Mostrar menos projetos',
      visit: (title: string) => `Visitar ${title} (abre em nova aba)`,
      zoom: (title: string) => `Ampliar imagem de ${title}`,
      imageAlt: (title: string) => `Interface do projeto ${title}`,
      titles: {
        '1': 'PSG Senac Sergipe',
        '2': 'Portfólio Matheus Mendonça',
        '3': 'Rede de Talentos Senac',
      } as Record<string, string>,
      categories: {
        '1': 'Educação & Institucional',
        '2': 'Identidade Digital & Acadêmico',
        '3': 'Empregabilidade & Institucional',
      } as Record<string, string>,
      details: {
        '1': 'Portal do Programa Senac de Gratuidade em Sergipe, reunindo cursos disponíveis, diretrizes, editais e resultados. Participei de todo o ciclo do projeto, desde as reuniões de levantamento de requisitos com os stakeholders até a implantação.',
        '3': 'Plataforma Rede de Talentos do Senac Sergipe, que conecta egressos dos cursos do Senac às empresas com vagas abertas, reunindo cadastro de currículos, divulgação de vagas e acompanhamento das inscrições. Participei de todo o ciclo do projeto, desde as reuniões de levantamento de requisitos com os stakeholders até a implantação.',
        '2': 'Portfólio acadêmico e curricular desenvolvido para estudante de Psicologia, estruturado para apresentar vivências em estágio clínico supervisionado, inclusão escolar e trajetória formativa com leitura clara em qualquer tela.',
      } as Record<string, string>,
    },
    testimonials: {
      eyebrow: 'Comentários',
      heading: (
        <>
          Quem recebeu
          <br />
          <span className="serif-accent">o resultado.</span>
        </>
      ),
      description: 'Retorno direto de quem acompanhou a entrega do projeto.',
      starsLabel: (rating: number) => `${rating} de 5 estrelas`,
      showMore: 'Ver mais comentários',
      showLess: 'Mostrar menos comentários',
    },
    about: {
      eyebrow: 'Sobre mim',
      headingA: 'Atenção ao detalhe.',
      headingB: 'Visão do todo.',
      paragraphs: [
        'Sou Leon, Software Engineer. Trabalho da interface à modelagem de dados aplicando Spec-Driven Development (SDD), Clean Architecture e TDD — especificando contratos, regras e critérios de aceite antes de escrever a primeira linha.',
        'Atuo no desenvolvimento de chatbots conversacionais, agentes autônomos e criação de agentes e plugins customizados com LangChain, LangGraph, CrewAI, LlamaIndex e AgentScope, integrando ferramentas, memória e fluxos multiagente.',
        'Tenho experiência prática em deploy local e em nuvem: configuro desde ambientes locais containerizados e serviços on-premise até pipelines, domínios, variáveis seguras e operação em produção na nuvem.',
      ],
      stats: ['Estudo intensivo', 'Projetos criados', 'Inglês avançado'],
      deployTitle: 'Prática · Deploy Local & em Nuvem',
      deployDetail:
        'Execução de ambientes locais containerizados (Docker, bancos e serviços self-hosted) e publicação em nuvem (Vercel e infraestrutura cloud) com DNS/SSL, variáveis de ambiente e verificação ponta a ponta.',
      education: 'Formação / Senac',
      educationDetail: (
        <>
          Informática Básica · Lógica de Programação
          <br />
          Programador Web · Programador Full Stack
        </>
      ),
      categories: [
        'IA, Agentes & Chatbots',
        'Deploy Local & em Nuvem',
        'Frontend & Mobile',
        'Backend & Integrações',
        'Bancos de dados',
        'Design & Diagramas',
      ],
      aiSkills: [
        'Spec-Driven Development (SDD)',
        'Agentes de IA',
        'Chatbots',
        'Criação de Agentes & Plugins',
        'LangChain',
        'LangGraph',
        'CrewAI',
        'LlamaIndex',
        'AgentScope',
      ],
      deploySkills: [
        'Deploy Local / On-Premise',
        'Deploy em Nuvem',
        'Docker',
        'Vercel',
      ],
    },
    contact: {
      eyebrow: 'Próxima conversa',
      headingA: 'Tem algo',
      headingB: 'em mente?',
      description: 'Um projeto, uma oportunidade ou uma boa ideia. Vamos conversar sobre o próximo passo.',
      copy: (label: string) => `Copiar ${label}`,
      copied: 'Copiado',
    },
    footer: {
      backToTop: 'DE VOLTA AO TOPO',
      top: 'Voltar para o topo da página',
    },
    imageModal: {
      dialog: 'Visualização ampliada da imagem',
      close: 'Fechar visualização ampliada',
      zoomIn: 'Ampliar imagem',
      zoomOut: 'Reduzir imagem',
      escape: 'ESC PARA FECHAR',
    },
  },
  en: {
    nav: {
      label: 'Main navigation',
      projects: 'Projects',
      testimonials: 'Reviews',
      about: 'About',
      contact: 'Contact',
      switchTo: 'Mudar para Português',
    },
    dock: {
      label: 'Shortcuts and appearance',
      home: 'Home',
      projects: 'Projects',
      testimonials: 'Reviews',
      about: 'About',
      contact: 'Contact',
      light: 'Switch to light theme',
      dark: 'Switch to dark theme',
    },
    hero: {
      role: 'Software Engineer',
      intro: (
        <>
          From the smallest interface detail
          <br /> to the structure that makes it work.
        </>
      ),
      explore: 'Explore projects',
      talk: "Let's talk",
      motto: 'CODE WITH INTENT. DESIGN WITH CLARITY.',
      portrait: 'Portrait of Leon Mendonça Trindade',
      caption: 'BETWEEN LOGIC AND CREATIVITY',
      nextStep: 'Building what comes next.',
      portfolio: 'PORTFOLIO / 01',
      continue: 'Keep exploring',
      modalSubtitle: 'Software Engineer',
      availability: 'Available for new projects',
      status: 'Availability and status',
      systems: 'Software Engineer · AI & Systems',
      principles: 'Clean Arch · SDD · TDD',
    },
    video: {
      eyebrow: 'Video introduction',
      headingA: "Nice to meet you, I'm",
      headingB: 'Leon.',
      description: 'In under two minutes: my journey, how I work and what I have built.',
      label: 'Introduction video of Leon Mendonça Trindade',
      note: 'Narrated by an AI clone of my own voice',
      player: {
        play: 'Play',
        pause: 'Pause',
        mute: 'Mute',
        unmute: 'Unmute',
        volume: 'Volume',
        seek: 'Video timeline',
        settings: 'Video settings',
        speed: 'Speed',
        quality: 'Quality',
        auto: 'Auto',
        normal: 'Normal',
        fullscreen: 'Full screen',
        exitFullscreen: 'Exit full screen',
      },
    },
    projects: {
      eyebrow: 'Selected work',
      heading: (
        <>
          Ideas turned into
          <br />
          <span className="serif-accent">experiences.</span>
        </>
      ),
      description: (
        <>
          Products, interfaces, and systems.
          <br />
          A selection of what I have been building.
        </>
      ),
      featured: 'Featured project',
      exploreProject: 'Open project',
      showMore: 'Explore more projects',
      showLess: 'Show fewer projects',
      visit: (title: string) => `Visit ${title} (opens in a new tab)`,
      zoom: (title: string) => `Enlarge image of ${title}`,
      imageAlt: (title: string) => `Interface for the ${title} project`,
      titles: {
        '1': 'PSG Senac Sergipe',
        '2': 'Matheus Mendonça Portfolio',
        '3': 'Senac Talent Network',
      } as Record<string, string>,
      categories: {
        '1': 'Education & Institutional',
        '2': 'Digital Identity & Academic',
        '3': 'Employability & Institutional',
      } as Record<string, string>,
      details: {
        '1': "Portal for Senac Sergipe's Free Education Program (PSG), bringing together available courses, guidelines, public notices, and results. I took part in the full project lifecycle, from requirements-gathering meetings with stakeholders through deployment.",
        '3': "Senac Sergipe's Talent Network (Rede de Talentos), a platform that connects graduates of Senac courses with companies that have open positions, bringing together résumé registration, job postings, and application tracking. I took part in the full project lifecycle, from requirements-gathering meetings with stakeholders through deployment.",
        '2': 'Academic and curriculum portfolio built for a Psychology student, structured to present supervised clinical internship experience, school inclusion work, and academic background clearly on every screen.',
      } as Record<string, string>,
    },
    testimonials: {
      eyebrow: 'Client feedback',
      heading: (
        <>
          From those who
          <br />
          <span className="serif-accent">received the work.</span>
        </>
      ),
      description: 'Direct feedback from people behind delivered projects.',
      starsLabel: (rating: number) => `${rating} out of 5 stars`,
      showMore: 'See more comments',
      showLess: 'Show fewer comments',
    },
    about: {
      eyebrow: 'About me',
      headingA: 'Attention to detail.',
      headingB: 'The bigger picture.',
      paragraphs: [
        "I'm Leon, a Software Engineer. I work from interfaces to data modeling using Spec-Driven Development (SDD), Clean Architecture, and TDD — specifying contracts, rules, and acceptance criteria before writing the first line.",
        'I engineer conversational chatbots, autonomous agents, and custom agents and plugins with LangChain, LangGraph, CrewAI, LlamaIndex, and AgentScope, connecting tools, memory, and multi-agent workflows.',
        'I have hands-on experience with both local and cloud deployments: configuring containerized local setups and on-premise services through to cloud production releases, domains, secure variables, and runtime operations.',
      ],
      stats: ['Focused study', 'Projects built', 'Advanced English'],
      deployTitle: 'Hands-on · Local & Cloud Deployment',
      deployDetail:
        'Running containerized local environments (Docker, databases, and self-hosted services) and cloud production releases (Vercel and cloud infrastructure) with DNS/SSL setup, environment configuration, and end-to-end verification.',
      education: 'Education / Senac',
      educationDetail: (
        <>
          Computer Fundamentals · Programming Logic
          <br />
          Web Developer · Full Stack Developer
        </>
      ),
      categories: [
        'AI, Agents & Chatbots',
        'Local & Cloud Deployment',
        'Frontend & Mobile',
        'Backend & Integrations',
        'Databases',
        'Design & Diagrams',
      ],
      aiSkills: [
        'Spec-Driven Development (SDD)',
        'AI Agents',
        'Chatbots',
        'Agent & Plugin Creation',
        'LangChain',
        'LangGraph',
        'CrewAI',
        'LlamaIndex',
        'AgentScope',
      ],
      deploySkills: [
        'Local / On-Premise Deploy',
        'Cloud Deployment',
        'Docker',
        'Vercel',
      ],
    },
    contact: {
      eyebrow: 'Start a conversation',
      headingA: 'Have something',
      headingB: 'in mind?',
      description: "A project, an opportunity, or a good idea. Let's talk about the next step.",
      copy: (label: string) => `Copy ${label}`,
      copied: 'Copied',
    },
    footer: {
      backToTop: 'BACK TO TOP',
      top: 'Back to the top of the page',
    },
    imageModal: {
      dialog: 'Enlarged image view',
      close: 'Close enlarged view',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      escape: 'ESC TO CLOSE',
    },
  },
} as const;

export function getMessages(locale: Locale) {
  return messages[locale];
}
