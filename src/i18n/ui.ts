/* =========================================================================
   UI + editorial copy, per locale. Language-neutral facts (name, email,
   URLs, dates, tech names) stay in src/lib/site.ts and the content
   collections. PT-BR and ES strings are pending native review — see README.
   The Industrial Operations Platform case study stays English-only for V1;
   `caseNotice` is shown on the PT/ES routes.
   ========================================================================= */

const en = {
  nav: { work: 'Work', experience: 'Experience', expertise: 'Expertise', contact: 'Contact', portfolio: 'Portfolio' },
  a11y: {
    theme: 'Switch color theme',
    themeLabel: 'Theme',
    home: 'home',
    skip: 'Skip to content',
    primaryNav: 'Primary',
    footerNav: 'Footer',
    changeLanguage: 'Change language',
    newTab: '(opens in a new tab)',
  },
  header: { resume: 'Resume' },
  meta: {
    titleSuffix: 'Java · Spring Boot · Distributed Systems',
    description:
      'Senior software engineer, backend-focused: Java, Spring Boot, microservices and event-driven integrations with RabbitMQ, PostgreSQL and AWS, with React, Angular and TypeScript on the front end. More than 5 years in production enterprise systems and hands-on AI-assisted development with Claude Code, Codex and AI agents. Based in Blumenau, Brazil, working with international teams.',
  },
  role: 'Senior Full Stack Engineer · Backend-focused',
  hero: {
    title: 'Engineering reliable software for real-world operations.',
    sub: 'More than 5 years building production enterprise systems. Backend first: Java and Spring Boot microservices, REST APIs and event-driven integrations with RabbitMQ, PostgreSQL and AWS. Full-stack delivery with React, Angular and TypeScript, and hands-on AI-assisted development with Claude Code, Codex and AI agents.',
    ctaWork: 'View selected work',
    ctaContact: 'Get in touch',
    resume: 'Resume (PDF)',
    availability:
      'Open to full-time remote senior backend and full stack roles with international teams.',
    location:
      'Based in Blumenau, Santa Catarina, Brazil · UTC−3 · Working remotely with international teams',
    stats: "More than 5 years of professional software engineering · Enterprise and regulated domains · English-speaking, distributed teams · End-to-end delivery",
  },
  work: {
    label: 'Selected Work',
    heading: 'Systems built and owned end to end.',
    intro:
      'A few projects that show how I work — from the operational problem to the running system. Selected, not exhaustive.',
    readCase: 'Read the full case study →',
    caseInEnglish: '(in English)',
    note: 'The current industrial client is not named, and its operational, financial and infrastructure detail is omitted.',
  },
  experience: {
    label: 'Experience',
    heading: "Where I've done this.",
    downloadResume: 'Download resume',
    items: [{"role":"Independent Software Engineer (Contractor)","company":"Industrial manufacturing client","dates":"Mar 2026 – Present","line":"Sole engineer, from requirements to production."},{"role":"Software Developer IV","company":"Senior Sistemas","dates":"Sep 2025 – Jul 2026","line":"Product team at one of Brazil’s largest ERP vendors."},{"role":"Full-Stack Engineer (Trainee → Senior Development Analyst)","company":"Cast Group","dates":"Aug 2021 – Sep 2025","line":"IT consultancy: enterprise and public-sector delivery."}],
  },
  expertise: {
    label: 'Expertise',
    heading: 'What I bring to a system.',
    intro: 'Grouped by capability. Filled marker: core, used daily. Hollow: working knowledge.',
    groups: [{"name":"Backend & Distributed Systems","core":5,"items":["Java","Spring Boot","REST APIs","Microservices","RabbitMQ","Event-driven architecture","Node.js","Quarkus","SOAP / WSDL","JWT / RBAC"]},{"name":"Data","core":2,"items":["PostgreSQL","SQL","Spring Data JPA / Hibernate","Flyway","MongoDB","SQLite"]},{"name":"Full-Stack","core":3,"items":["React","Angular","TypeScript","Next.js","Vue.js","React Native / Expo","RxJS"]},{"name":"Cloud & Delivery","core":4,"items":["AWS","Docker","CI/CD","Git","Jenkins","GitLab","Azure DevOps","Red Hat OpenShift","Elasticsearch / Logstash / Kibana"]},{"name":"Engineering Practice","core":4,"items":["JUnit / Mockito","Code review","System design","Agile / Scrum","OpenAPI / Swagger","Release planning","Jira"]},{"name":"AI-Assisted Engineering","core":3,"items":["Claude Code","Codex","AI agents","MCP (Model Context Protocol)","Claude skills","Prompt engineering","Local LLMs (llama.cpp)","Retrieval over embeddings"]}],
    showAll: "Show all",
    showLess: "Show less",
  },
  contact: {
    heading: "Let's talk.",
    emailMe: 'Get in touch',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    resume: 'Resume (PDF)',
    copy: 'Copy',
    copied: 'Copied',
    factLocation: 'Location',
    factLanguages: 'Languages',
    languagesValue: 'Portuguese (native) · English (advanced, C1)',
  },
  footer: {
    email: 'Email',
    legal: '· Based in Blumenau, Brazil (UTC−3) · Built with Astro',
    backToTop: 'Back to top',
  },
  sys: {
    signal: 'Signal',
    hero: {
      tags: ["Java · Spring Boot","AWS · Distributed systems","Event-driven · RabbitMQ","React · TypeScript","Claude Code · AI agents","Open to international roles"],
      tagsLabel: 'Profile at a glance',
    },
    peak: {
      label: 'System view',
      heading: 'How I think about a system.',
      intro: 'A generic architecture: the shape of the platforms I build. No client data, only structure.',
      diagramLabel: 'Architecture diagram: clients, REST API, event bus, domain services and database, with events flowing between them.',
      nodes: { client: 'Web · Mobile', api: 'REST API · Spring Boot', bus: 'Event bus · RabbitMQ', services: 'Domain services', db: 'PostgreSQL', obs: 'Observability' },
      steps: [
        'People use web and mobile clients.',
        'A REST API validates input and owns the rules.',
        'State changes become events on a bus.',
        'Independent services react to those events.',
        'Data is persisted, observed and kept evolvable.',
      ],
    },
    cases: [{"tag":"Industrial manufacturing client · Mar 2026 – present","title":"Factory Operations Platform: from inventory to production","summary":"Sole engineer, end to end, on-premise: materials, moulds and production moved out of spreadsheets, labels and memory.","status":[{"label":"In production","text":"Warehouse management; multi-sector operations, 3D warehouse view and audit trail; machine monitoring on a pilot injection molding machine. 2,400+ automated tests."},{"label":"In progress","text":"Production hardening: HTTPS, security, deployment."},{"label":"Planned","text":"Full fleet (38 machines registered), MQTT, two-way ERP integration, OEE / MTBF / MTTR."}],"stack":"Java · Spring Boot · PostgreSQL · Docker · Node.js · SQLite · React Native / Expo · JWT","href":true},{"tag":"Senior Sistemas · GED / SIGN · digital signatures","title":"Document & Signature Platform","summary":"12 components (5 Angular front ends, 7 Spring Boot services): REST APIs on PostgreSQL, AWS S3 storage, PDF stamping, bulk import, RabbitMQ integrations.","status":[{"label":"Result","text":"Features delivered end to end, releases without breaking changes across services, log traceability with Kibana and Logstash."}],"stack":"Java · Spring Boot · Angular · PostgreSQL · RabbitMQ · AWS S3"},{"tag":"Cast Group · enterprise & public-sector delivery","title":"Multi-client Engineering","summary":"Full-stack delivery for Studio Z (e-commerce restocking with SAP and SOAP / WSDL, Red Hat OpenShift), Bosch (one team of 12 across Brazil, Mexico and the U.S., in English), TJMG, Usiminas and Prodemge.","status":[{"label":"Result","text":"Optimized SQL that significantly reduced database response time; drafting cut from days to minutes (TJMG); 4 legacy JSF systems moved to Quarkus."}],"stack":"Java · Spring Boot · Quarkus · Node.js · React · Angular · Vue.js · SQL"}],
    map: { core: 'Core', working: 'Working', legend: 'Filled: core. Hollow: working knowledge.' },
    pf: { label: 'Catalog', heading: 'Every system, at a glance.', intro: 'The same projects as the carousel above, grouped by category. Open any of them in your browser; the data is fictional.', open: 'Open live demo', sky: 'Constellation of projects: each dot is one system, grouped by category.', hint: 'Tap a dot to jump to that project' },
    contactReply: 'I reply within 48 business hours.',
    resumeLang: 'PDF · EN',
  },
  caseNotice: 'This case study is currently available in English only.',
  notFound: {
    title: 'Page not found',
    body: "That page doesn't exist or has moved.",
    home: 'Back to home',
  },
};

export type Dict = typeof en;

const pt: Dict = {
  nav: { work: 'Trabalhos', experience: 'Experiência', expertise: 'Especialidades', contact: 'Contato', portfolio: 'Portfólio' },
  a11y: {
    theme: 'Alternar tema de cores',
    themeLabel: 'Tema',
    home: 'início',
    skip: 'Pular para o conteúdo',
    primaryNav: 'Principal',
    footerNav: 'Rodapé',
    changeLanguage: 'Mudar idioma',
    newTab: '(abre em uma nova aba)',
  },
  header: { resume: 'Currículo' },
  meta: {
    titleSuffix: 'Java · Spring Boot · Sistemas Distribuídos',
    description:
      'Engenheiro de software sênior com foco em backend: Java, Spring Boot, microsserviços e integrações orientadas a eventos com RabbitMQ, PostgreSQL e AWS, com React, Angular e TypeScript no front-end. Mais de 5 anos em sistemas corporativos em produção e desenvolvimento assistido por IA no dia a dia, com Claude Code, Codex e agentes de IA. Em Blumenau, Brasil, trabalhando com times internacionais.',
  },
  role: 'Engenheiro Full Stack Sênior · Foco em backend',
  hero: {
    title: 'Software confiável para operações do mundo real.',
    sub: 'Mais de 5 anos construindo sistemas corporativos em produção. Backend primeiro: microsserviços Java e Spring Boot, APIs REST e integrações orientadas a eventos com RabbitMQ, PostgreSQL e AWS. Entrega full-stack com React, Angular e TypeScript, e desenvolvimento assistido por IA com Claude Code, Codex e agentes de IA.',
    ctaWork: 'Ver trabalhos selecionados',
    ctaContact: 'Fale comigo',
    resume: 'Currículo (PDF)',
    availability:
      'Aberto a vagas remotas em tempo integral como engenheiro sênior backend ou full stack em times internacionais.',
    location:
      'Em Blumenau, Santa Catarina, Brasil · UTC−3 · Trabalhando remotamente com times internacionais',
    stats: "Mais de 5 anos de engenharia de software profissional · Ambientes corporativos e regulados · Times distribuídos em inglês · Entrega de ponta a ponta",
  },
  work: {
    label: 'Trabalhos Selecionados',
    heading: 'Sistemas construídos e mantidos de ponta a ponta.',
    intro:
      'Alguns projetos que mostram como eu trabalho — do problema operacional ao sistema em produção. Uma seleção, não uma lista completa.',
    readCase: 'Ler o estudo de caso completo →',
    caseInEnglish: '(em inglês)',
    note: 'O cliente industrial atual não é identificado, e os detalhes operacionais, financeiros e de infraestrutura dele são omitidos.',
  },
  experience: {
    label: 'Experiência',
    heading: 'Onde eu fiz isso.',
    downloadResume: 'Baixar currículo',
    items: [{"role":"Engenheiro de Software Independente (Contractor)","company":"Cliente de manufatura industrial","dates":"Mar 2026 – Atual","line":"Único engenheiro, dos requisitos à produção."},{"role":"Software Developer IV","company":"Senior Sistemas","dates":"Set 2025 – Jul 2026","line":"Time de produto em uma das maiores fornecedoras de ERP do Brasil."},{"role":"Full-Stack Engineer (Trainee → Analista de Desenvolvimento Sênior)","company":"Cast Group","dates":"Ago 2021 – Set 2025","line":"Consultoria de TI: entregas corporativas e para o setor público."}],
  },
  expertise: {
    label: 'Especialidades',
    heading: 'O que eu trago para um sistema.',
    intro: 'Agrupado por competência. Marcador cheio: domínio principal, uso diário. Vazio: conhecimento de trabalho.',
    groups: [{"name":"Backend e Sistemas Distribuídos","core":5,"items":["Java","Spring Boot","REST APIs","Microservices","RabbitMQ","Arquitetura orientada a eventos","Node.js","Quarkus","SOAP / WSDL","JWT / RBAC"]},{"name":"Dados","core":2,"items":["PostgreSQL","SQL","Spring Data JPA / Hibernate","Flyway","MongoDB","SQLite"]},{"name":"Full-Stack","core":3,"items":["React","Angular","TypeScript","Next.js","Vue.js","React Native / Expo","RxJS"]},{"name":"Nuvem e Entrega","core":4,"items":["AWS","Docker","CI/CD","Git","Jenkins","GitLab","Azure DevOps","Red Hat OpenShift","Elasticsearch / Logstash / Kibana"]},{"name":"Prática de Engenharia","core":4,"items":["JUnit / Mockito","Code review","Design de sistemas","Agile / Scrum","OpenAPI / Swagger","Planejamento de releases","Jira"]},{"name":"Engenharia Assistida por IA","core":3,"items":["Claude Code","Codex","Agentes de IA","MCP (Model Context Protocol)","Skills do Claude","Engenharia de prompt","LLMs locais (llama.cpp)","Busca por embeddings"]}],
    showAll: "Mostrar tudo",
    showLess: "Mostrar menos",
  },
  contact: {
    heading: 'Vamos conversar.',
    emailMe: 'Fale comigo',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    resume: 'Currículo (PDF)',
    copy: 'Copiar',
    copied: 'Copiado',
    factLocation: 'Localização',
    factLanguages: 'Idiomas',
    languagesValue: 'Português (nativo) · Inglês (avançado, C1)',
  },
  footer: {
    email: 'E-mail',
    legal: '· Em Blumenau, Brasil (UTC−3) · Feito com Astro',
    backToTop: 'Voltar ao topo',
  },
  sys: {
    signal: 'Sinal',
    hero: {
      tags: ["Java · Spring Boot","AWS · Sistemas distribuídos","Orientado a eventos · RabbitMQ","React · TypeScript","Claude Code · agentes de IA","Aberto a vagas internacionais"],
      tagsLabel: 'Perfil resumido',
    },
    peak: {
      label: 'Visão de sistema',
      heading: 'Como eu penso um sistema.',
      intro: 'Uma arquitetura genérica: o formato das plataformas que construo. Nenhum dado de cliente, só estrutura.',
      diagramLabel: 'Diagrama de arquitetura: clientes, API REST, barramento de eventos, serviços de domínio e banco de dados, com eventos fluindo entre eles.',
      nodes: { client: 'Web · Mobile', api: 'API REST · Spring Boot', bus: 'Barramento · RabbitMQ', services: 'Serviços de domínio', db: 'PostgreSQL', obs: 'Observabilidade' },
      steps: [
        'Pessoas usam clientes web e mobile.',
        'Uma API REST valida a entrada e guarda as regras.',
        'Mudanças de estado viram eventos no barramento.',
        'Serviços independentes reagem a esses eventos.',
        'Os dados são persistidos, observados e mantidos evolutivos.',
      ],
    },
    cases: [{"tag":"Cliente de manufatura industrial · mar 2026 – atual","title":"Factory Operations: do estoque à produção","summary":"Único engenheiro, de ponta a ponta, on-premise: materiais, moldes e produção saíram de planilhas, etiquetas e memória.","status":[{"label":"Em produção","text":"Gestão de armazém; operações multissetor, visão 3D do armazém e trilha de auditoria; monitoramento em uma injetora piloto. Mais de 2.400 testes automatizados."},{"label":"Em andamento","text":"Endurecimento para produção: HTTPS, segurança, implantação."},{"label":"Planejado","text":"Frota completa (38 máquinas cadastradas), MQTT, integração bidirecional com o ERP, OEE / MTBF / MTTR."}],"stack":"Java · Spring Boot · PostgreSQL · Docker · Node.js · SQLite · React Native / Expo · JWT","href":true},{"tag":"Senior Sistemas · GED / SIGN · assinaturas digitais","title":"Plataforma de Documentos e Assinatura","summary":"12 componentes (5 front-ends Angular, 7 serviços Spring Boot): APIs REST em PostgreSQL, armazenamento no AWS S3, carimbo em PDF, importação em massa, integrações RabbitMQ.","status":[{"label":"Resultado","text":"Funcionalidades entregues de ponta a ponta, releases sem quebras entre serviços, rastreabilidade de logs com Kibana e Logstash."}],"stack":"Java · Spring Boot · Angular · PostgreSQL · RabbitMQ · AWS S3"},{"tag":"Cast Group · entregas corporativas e setor público","title":"Engenharia para Vários Clientes","summary":"Entrega full-stack para Studio Z (reposição de e-commerce com SAP e SOAP / WSDL, Red Hat OpenShift), Bosch (um time de 12 entre Brasil, México e EUA, em inglês), TJMG, Usiminas e Prodemge.","status":[{"label":"Resultado","text":"SQL otimizado com redução significativa do tempo de resposta do banco; redação reduzida de dias para minutos (TJMG); 4 sistemas legados JSF migrados para Quarkus."}],"stack":"Java · Spring Boot · Quarkus · Node.js · React · Angular · Vue.js · SQL"}],
    map: { core: 'Principal', working: 'Trabalho', legend: 'Cheio: principal. Vazio: conhecimento de trabalho.' },
    pf: { label: 'Catálogo', heading: 'Todos os sistemas, de relance.', intro: 'Os mesmos projetos do carrossel acima, agrupados por categoria. Abra qualquer um no navegador; os dados são fictícios.', open: 'Abrir demo ao vivo', sky: 'Constelação de projetos: cada ponto é um sistema, agrupado por categoria.', hint: 'Toque em um ponto para ir ao projeto' },
    contactReply: 'Respondo em até 48 horas úteis.',
    resumeLang: 'PDF · PT',
  },
  caseNotice: 'Este estudo de caso está disponível apenas em inglês no momento.',
  notFound: {
    title: 'Página não encontrada',
    body: 'Essa página não existe ou foi movida.',
    home: 'Voltar para o início',
  },
};

const es: Dict = {
  nav: { work: 'Trabajos', experience: 'Experiencia', expertise: 'Especialidades', contact: 'Contacto', portfolio: 'Portafolio' },
  a11y: {
    theme: 'Cambiar tema de color',
    themeLabel: 'Tema',
    home: 'inicio',
    skip: 'Saltar al contenido',
    primaryNav: 'Principal',
    footerNav: 'Pie de página',
    changeLanguage: 'Cambiar idioma',
    newTab: '(se abre en una pestaña nueva)',
  },
  header: { resume: 'CV' },
  meta: {
    titleSuffix: 'Java · Spring Boot · Sistemas Distribuidos',
    description:
      'Ingeniero de software senior con foco en backend: Java, Spring Boot, microservicios e integraciones orientadas a eventos con RabbitMQ, PostgreSQL y AWS, con React, Angular y TypeScript en el front-end. Más de 5 años en sistemas corporativos en producción y desarrollo asistido por IA en el día a día, con Claude Code, Codex y agentes de IA. En Blumenau, Brasil, trabajando con equipos internacionales.',
  },
  role: 'Ingeniero Full Stack Senior · Enfocado en backend',
  hero: {
    title: 'Software confiable para operaciones del mundo real.',
    sub: 'Más de 5 años construyendo sistemas corporativos en producción. Backend primero: microservicios Java y Spring Boot, APIs REST e integraciones orientadas a eventos con RabbitMQ, PostgreSQL y AWS. Entrega full-stack con React, Angular y TypeScript, y desarrollo asistido por IA con Claude Code, Codex y agentes de IA.',
    ctaWork: 'Ver trabajos seleccionados',
    ctaContact: 'Hablemos',
    resume: 'CV (PDF)',
    availability:
      'Abierto a puestos remotos a tiempo completo como ingeniero senior backend o full stack en equipos internacionales.',
    location:
      'En Blumenau, Santa Catarina, Brasil · UTC−3 · Trabajando en remoto con equipos internacionales',
    stats: "Más de 5 años de ingeniería de software profesional · Entornos corporativos y regulados · Equipos distribuidos en inglés · Entrega de extremo a extremo",
  },
  work: {
    label: 'Trabajos Seleccionados',
    heading: 'Sistemas construidos y mantenidos de extremo a extremo.',
    intro:
      'Algunos proyectos que muestran cómo trabajo — del problema operativo al sistema en producción. Una selección, no una lista exhaustiva.',
    readCase: 'Leer el caso completo →',
    caseInEnglish: '(en inglés)',
    note: 'El cliente industrial actual no se identifica, y sus detalles operativos, financieros y de infraestructura se omiten.',
  },
  experience: {
    label: 'Experiencia',
    heading: 'Dónde lo he hecho.',
    downloadResume: 'Descargar CV',
    items: [{"role":"Ingeniero de Software Independiente (Contractor)","company":"Cliente de manufactura industrial","dates":"Mar 2026 – Actualidad","line":"Único ingeniero, de los requisitos a producción."},{"role":"Software Developer IV","company":"Senior Sistemas","dates":"Sep 2025 – Jul 2026","line":"Equipo de producto en uno de los mayores proveedores de ERP de Brasil."},{"role":"Full-Stack Engineer (Trainee → Analista de Desarrollo Sénior)","company":"Cast Group","dates":"Ago 2021 – Sep 2025","line":"Consultora de TI: entregas corporativas y para el sector público."}],
  },
  expertise: {
    label: 'Especialidades',
    heading: 'Lo que aporto a un sistema.',
    intro: 'Agrupado por competencia. Marcador lleno: dominio principal, uso diario. Vacío: conocimiento de trabajo.',
    groups: [{"name":"Backend y Sistemas Distribuidos","core":5,"items":["Java","Spring Boot","REST APIs","Microservices","RabbitMQ","Arquitectura orientada a eventos","Node.js","Quarkus","SOAP / WSDL","JWT / RBAC"]},{"name":"Datos","core":2,"items":["PostgreSQL","SQL","Spring Data JPA / Hibernate","Flyway","MongoDB","SQLite"]},{"name":"Full-Stack","core":3,"items":["React","Angular","TypeScript","Next.js","Vue.js","React Native / Expo","RxJS"]},{"name":"Nube y Entrega","core":4,"items":["AWS","Docker","CI/CD","Git","Jenkins","GitLab","Azure DevOps","Red Hat OpenShift","Elasticsearch / Logstash / Kibana"]},{"name":"Práctica de Ingeniería","core":4,"items":["JUnit / Mockito","Code review","Diseño de sistemas","Agile / Scrum","OpenAPI / Swagger","Planificación de releases","Jira"]},{"name":"Ingeniería Asistida por IA","core":3,"items":["Claude Code","Codex","Agentes de IA","MCP (Model Context Protocol)","Skills de Claude","Ingeniería de prompts","LLMs locales (llama.cpp)","Búsqueda por embeddings"]}],
    showAll: "Mostrar todo",
    showLess: "Mostrar menos",
  },
  contact: {
    heading: 'Hablemos.',
    emailMe: 'Hablemos',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    resume: 'CV (PDF)',
    copy: 'Copiar',
    copied: 'Copiado',
    factLocation: 'Ubicación',
    factLanguages: 'Idiomas',
    languagesValue: 'Portugués (nativo) · Inglés (avanzado, C1)',
  },
  footer: {
    email: 'Correo',
    legal: '· En Blumenau, Brasil (UTC−3) · Hecho con Astro',
    backToTop: 'Volver arriba',
  },
  sys: {
    signal: 'Señal',
    hero: {
      tags: ["Java · Spring Boot","AWS · Sistemas distribuidos","Orientado a eventos · RabbitMQ","React · TypeScript","Claude Code · agentes de IA","Abierto a puestos internacionales"],
      tagsLabel: 'Perfil de un vistazo',
    },
    peak: {
      label: 'Vista de sistema',
      heading: 'Cómo pienso un sistema.',
      intro: 'Una arquitectura genérica: la forma de las plataformas que construyo. Sin datos de clientes, solo estructura.',
      diagramLabel: 'Diagrama de arquitectura: clientes, API REST, bus de eventos, servicios de dominio y base de datos, con eventos fluyendo entre ellos.',
      nodes: { client: 'Web · Mobile', api: 'API REST · Spring Boot', bus: 'Bus de eventos · RabbitMQ', services: 'Servicios de dominio', db: 'PostgreSQL', obs: 'Observabilidad' },
      steps: [
        'Las personas usan clientes web y mobile.',
        'Una API REST valida la entrada y custodia las reglas.',
        'Los cambios de estado se vuelven eventos en un bus.',
        'Servicios independientes reaccionan a esos eventos.',
        'Los datos se persisten, se observan y se mantienen evolutivos.',
      ],
    },
    cases: [{"tag":"Cliente de manufactura industrial · mar 2026 – actualidad","title":"Factory Operations: del inventario a la producción","summary":"Único ingeniero, de extremo a extremo, on-premise: materiales, moldes y producción salieron de planillas, etiquetas y memoria.","status":[{"label":"En producción","text":"Gestión de almacén; operaciones multisector, vista 3D del almacén y registro de auditoría; monitoreo en una inyectora piloto. Más de 2.400 pruebas automatizadas."},{"label":"En curso","text":"Endurecimiento para producción: HTTPS, seguridad, despliegue."},{"label":"Planificado","text":"Flota completa (38 máquinas registradas), MQTT, integración bidireccional con el ERP, OEE / MTBF / MTTR."}],"stack":"Java · Spring Boot · PostgreSQL · Docker · Node.js · SQLite · React Native / Expo · JWT","href":true},{"tag":"Senior Sistemas · GED / SIGN · firmas digitales","title":"Plataforma de Documentos y Firma","summary":"12 componentes (5 front-ends Angular, 7 servicios Spring Boot): APIs REST sobre PostgreSQL, almacenamiento en AWS S3, sellado de PDF, importación masiva, integraciones RabbitMQ.","status":[{"label":"Resultado","text":"Funcionalidades entregadas de extremo a extremo, releases sin rupturas entre servicios, trazabilidad de logs con Kibana y Logstash."}],"stack":"Java · Spring Boot · Angular · PostgreSQL · RabbitMQ · AWS S3"},{"tag":"Cast Group · entregas corporativas y sector público","title":"Ingeniería para Varios Clientes","summary":"Entrega full-stack para Studio Z (reposición de e-commerce con SAP y SOAP / WSDL, Red Hat OpenShift), Bosch (un equipo de 12 entre Brasil, México y EE. UU., en inglés), TJMG, Usiminas y Prodemge.","status":[{"label":"Resultado","text":"SQL optimizado con reducción significativa del tiempo de respuesta de la base de datos; redacción reducida de días a minutos (TJMG); 4 sistemas heredados JSF migrados a Quarkus."}],"stack":"Java · Spring Boot · Quarkus · Node.js · React · Angular · Vue.js · SQL"}],
    map: { core: 'Principal', working: 'Trabajo', legend: 'Lleno: principal. Vacío: conocimiento de trabajo.' },
    pf: { label: 'Catálogo', heading: 'Todos los sistemas, de un vistazo.', intro: 'Los mismos proyectos del carrusel de arriba, agrupados por categoría. Abre cualquiera en el navegador; los datos son ficticios.', open: 'Abrir demo en vivo', sky: 'Constelación de proyectos: cada punto es un sistema, agrupado por categoría.', hint: 'Toca un punto para ir al proyecto' },
    contactReply: 'Respondo en un máximo de 48 horas hábiles.',
    resumeLang: 'PDF · EN',
  },
  caseNotice: 'Este caso de estudio está disponible solo en inglés por ahora.',
  notFound: {
    title: 'Página no encontrada',
    body: 'Esa página no existe o se ha movido.',
    home: 'Volver al inicio',
  },
};

export type Lang = 'en' | 'pt' | 'es';

export const ui: Record<Lang, Dict> = { en, pt, es };
