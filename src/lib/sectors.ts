export interface SectorTranslations {
  name: string;
  tagline: string;
  description: string;
}

export interface Sector {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  tools: string[];
  translations: {
    es: SectorTranslations;
    fr: SectorTranslations;
  };
}

export const sectors: Sector[] = [
  {
    slug: "restaurants",
    name: "Restaurants",
    tagline: "POS, ordering & management software",
    description:
      "Compare the best point-of-sale systems, online ordering platforms, and restaurant management software. From food trucks to multi-location chains, find the right tools for your operation.",
    icon: "🍽️",
    color: "bg-orange-50 border-orange-200 text-orange-800",
    tools: [
      "Toast",
      "Square for Restaurants",
      "Clover",
      "TouchBistro",
      "Lightspeed Restaurant",
      "SpotOn",
      "Revel",
      "Aloha",
    ],
    translations: {
      es: {
        name: "Restaurantes",
        tagline: "TPV, pedidos en línea y software de gestión",
        description: "Compara los mejores sistemas de punto de venta, plataformas de pedidos en línea y software de gestión para restaurantes de todo tipo.",
      },
      fr: {
        name: "Restaurants",
        tagline: "Caisses, commandes en ligne et logiciels de gestion",
        description: "Comparez les meilleurs systèmes de caisse, plateformes de commande en ligne et logiciels de gestion pour restaurants.",
      },
    },
  },
  {
    slug: "salons",
    name: "Salons & Spas",
    tagline: "Booking, scheduling & salon management",
    description:
      "Compare booking systems, scheduling software, and all-in-one salon management platforms. Whether you run a solo chair or a multi-location salon, find the perfect fit.",
    icon: "💇",
    color: "bg-pink-50 border-pink-200 text-pink-800",
    tools: [
      "Vagaro",
      "Fresha",
      "Booksy",
      "GlossGenius",
      "Boulevard",
      "Mangomint",
      "Square Appointments",
      "Zenoti",
    ],
    translations: {
      es: {
        name: "Salones y Spas",
        tagline: "Reservas, agenda y gestión de salones",
        description: "Compara sistemas de reservas, software de agenda y plataformas de gestión integral para salones de belleza y spas.",
      },
      fr: {
        name: "Salons et Spas",
        tagline: "Réservations, planification et gestion de salons",
        description: "Comparez les systèmes de réservation, logiciels de planification et plateformes de gestion pour salons de beauté et spas.",
      },
    },
  },
  {
    slug: "coaches",
    name: "Coaches & Therapists",
    tagline: "CRM, scheduling & practice management",
    description:
      "Compare CRM platforms, client management tools, and practice software built for coaches, therapists, and wellness professionals. Manage clients, invoices, and scheduling in one place.",
    icon: "🧠",
    color: "bg-purple-50 border-purple-200 text-purple-800",
    tools: [
      "HoneyBook",
      "Dubsado",
      "Practice Better",
      "SimplePractice",
      "Paperbell",
      "CoachAccountable",
      "Bonsai",
      "Plutio",
    ],
    translations: {
      es: {
        name: "Coaches y Terapeutas",
        tagline: "CRM, agenda y gestión de consultas",
        description: "Compara plataformas CRM, herramientas de gestión de clientes y software para coaches, terapeutas y profesionales del bienestar.",
      },
      fr: {
        name: "Coachs et Thérapeutes",
        tagline: "CRM, agenda et gestion de cabinet",
        description: "Comparez les plateformes CRM, outils de gestion client et logiciels pour coachs, thérapeutes et professionnels du bien-être.",
      },
    },
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    tagline: "CRM, lead gen & AI tools for agents",
    description:
      "Compare CRM systems, lead generation tools, and AI-powered platforms built for real estate agents and brokers. Close more deals with the right technology stack.",
    icon: "🏠",
    color: "bg-emerald-50 border-emerald-200 text-emerald-800",
    tools: [
      "Follow Up Boss",
      "kvCORE",
      "LionDesk",
      "Wise Agent",
      "Real Geeks",
      "Sierra Interactive",
      "Chime",
      "Lofty",
    ],
    translations: {
      es: {
        name: "Bienes Raíces",
        tagline: "CRM, captación de leads y herramientas IA para agentes",
        description: "Compara sistemas CRM, herramientas de captación de leads y plataformas con IA para agentes y corredores de bienes raíces.",
      },
      fr: {
        name: "Immobilier",
        tagline: "CRM, génération de leads et outils IA pour agents",
        description: "Comparez les systèmes CRM, outils de génération de leads et plateformes IA pour agents et courtiers immobiliers.",
      },
    },
  },
  {
    slug: "freelancers",
    name: "Freelancers",
    tagline: "Invoicing, accounting & business management",
    description:
      "Compare invoicing, accounting, and business management tools built for freelancers and solopreneurs. From time tracking to tax prep, find the tools that let you focus on your craft.",
    icon: "💼",
    color: "bg-blue-50 border-blue-200 text-blue-800",
    tools: [
      "FreshBooks",
      "Wave",
      "Bonsai",
      "AND.CO",
      "Honeybook",
      "QuickBooks Self-Employed",
      "Xero",
      "Harpoon",
    ],
    translations: {
      es: {
        name: "Freelancers",
        tagline: "Facturación, contabilidad y gestión de negocios",
        description: "Compara herramientas de facturación, contabilidad y gestión de negocios diseñadas para freelancers y emprendedores independientes.",
      },
      fr: {
        name: "Freelances",
        tagline: "Facturation, comptabilité et gestion d'activité",
        description: "Comparez les outils de facturation, comptabilité et gestion d'activité conçus pour les freelances et travailleurs indépendants.",
      },
    },
  },
  {
    slug: "dentists",
    name: "Dentists",
    tagline: "Practice management & patient communication",
    description:
      "Compare dental practice management software, patient scheduling tools, and communication platforms. Find the right system for your clinic, from solo practice to multi-location groups.",
    icon: "🦷",
    color: "bg-cyan-50 border-cyan-200 text-cyan-800",
    tools: [
      "Dentrix",
      "Open Dental",
      "CareStack",
      "Curve Dental",
      "Eaglesoft",
      "tab32",
      "Dentally",
      "Planet DDS",
    ],
    translations: {
      es: {
        name: "Dentistas",
        tagline: "Gestión de consultas y comunicación con pacientes",
        description: "Compara software de gestión para consultorios dentales, herramientas de agenda y plataformas de comunicación con pacientes.",
      },
      fr: {
        name: "Dentistes",
        tagline: "Gestion de cabinet et communication patients",
        description: "Comparez les logiciels de gestion de cabinet dentaire, outils de planification et plateformes de communication avec les patients.",
      },
    },
  },
  {
    slug: "photographers",
    name: "Photographers",
    tagline: "CRM, galleries & client management",
    description:
      "Compare CRM platforms, gallery delivery tools, and business management software built for professional photographers. Manage bookings, deliver galleries, and get paid faster.",
    icon: "📸",
    color: "bg-amber-50 border-amber-200 text-amber-800",
    tools: [
      "Pic-Time",
      "ShootProof",
      "Pixieset",
      "SmugMug",
      "CloudSpot",
      "HoneyBook",
      "Dubsado",
      "Studio Ninja",
      "Lightroom",
      "Capture One",
      "Aftershoot",
      "Imagen",
      "Sprout Studio",
      "Pixellu",
    ],
    translations: {
      es: {
        name: "Fotógrafos",
        tagline: "CRM, galerías y gestión de clientes",
        description: "Compara plataformas CRM, herramientas de entrega de galerías y software de gestión para fotógrafos profesionales.",
      },
      fr: {
        name: "Photographes",
        tagline: "CRM, galeries et gestion clients",
        description: "Comparez les plateformes CRM, outils de livraison de galeries et logiciels de gestion pour photographes professionnels.",
      },
    },
  },
  {
    slug: "fitness",
    name: "Fitness & Gyms",
    tagline: "Membership, scheduling & class booking",
    description:
      "Compare gym management software, class booking systems, and membership platforms for fitness studios, personal trainers, and gym owners. Automate bookings and grow your member base.",
    icon: "🏋️",
    color: "bg-red-50 border-red-200 text-red-800",
    tools: [
      "Mindbody",
      "Gymdesk",
      "Zen Planner",
      "Glofox",
      "WellnessLiving",
      "TeamUp",
      "PushPress",
      "Exercise.com",
    ],
    translations: {
      es: {
        name: "Fitness y Gimnasios",
        tagline: "Membresías, horarios y reservas de clases",
        description: "Compara software de gestión de gimnasios, sistemas de reservas y plataformas de membresías para estudios fitness y entrenadores.",
      },
      fr: {
        name: "Fitness et Salles de Sport",
        tagline: "Abonnements, planification et réservation de cours",
        description: "Comparez les logiciels de gestion de salles de sport, systèmes de réservation et plateformes d'abonnements pour studios fitness.",
      },
    },
  },
  {
    slug: "ecommerce",
    name: "E-commerce Tools",
    tagline: "Email marketing, reviews & conversion tools",
    description:
      "Compare the best email marketing platforms, review tools, and conversion optimization software for e-commerce stores. Boost sales with the right tech stack for your online shop.",
    icon: "🛒",
    color: "bg-violet-50 border-violet-200 text-violet-800",
    tools: [
      "Klaviyo",
      "Omnisend",
      "Mailchimp",
      "Yotpo",
      "Judge.me",
      "Stamped.io",
      "Privy",
      "Drip",
    ],
    translations: {
      es: {
        name: "Herramientas E-commerce",
        tagline: "Email marketing, reseñas y herramientas de conversión",
        description: "Compara las mejores plataformas de email marketing, herramientas de reseñas y software de conversión para tiendas en línea.",
      },
      fr: {
        name: "Outils E-commerce",
        tagline: "Email marketing, avis clients et outils de conversion",
        description: "Comparez les meilleures plateformes d'email marketing, outils d'avis et logiciels de conversion pour boutiques en ligne.",
      },
    },
  },
  {
    slug: "email-marketing",
    name: "Email Marketing",
    tagline: "Automation, campaigns & newsletter tools",
    description:
      "Compare the best email marketing platforms, automation tools, and newsletter software. From solo creators to enterprise teams, find the right platform to grow your audience and revenue.",
    icon: "📧",
    color: "bg-indigo-50 border-indigo-200 text-indigo-800",
    tools: [
      "ActiveCampaign",
      "Mailchimp",
      "GetResponse",
      "AWeber",
      "Kit",
      "Constant Contact",
      "Moosend",
      "MailerLite",
    ],
    translations: {
      es: {
        name: "Email Marketing",
        tagline: "Automatización, campañas y herramientas de newsletter",
        description: "Compara las mejores plataformas de email marketing, herramientas de automatización y software de newsletters para todo tipo de negocio.",
      },
      fr: {
        name: "Email Marketing",
        tagline: "Automatisation, campagnes et outils de newsletter",
        description: "Comparez les meilleures plateformes d'email marketing, outils d'automatisation et logiciels de newsletter pour tout type d'activité.",
      },
    },
  },
  {
    slug: "project-management",
    name: "Project Management",
    tagline: "Task tracking, collaboration & workflows",
    description:
      "Compare the top project management and collaboration platforms. Whether you manage a startup team or an enterprise department, find the tool that fits your workflow and budget.",
    icon: "📋",
    color: "bg-sky-50 border-sky-200 text-sky-800",
    tools: [
      "ClickUp",
      "Asana",
      "Monday.com",
      "Notion",
      "Wrike",
      "Trello",
      "Basecamp",
      "Smartsheet",
    ],
    translations: {
      es: {
        name: "Gestión de Proyectos",
        tagline: "Seguimiento de tareas, colaboración y flujos de trabajo",
        description: "Compara las mejores plataformas de gestión de proyectos y colaboración. Encuentra la herramienta ideal para tu equipo y presupuesto.",
      },
      fr: {
        name: "Gestion de Projets",
        tagline: "Suivi des tâches, collaboration et workflows",
        description: "Comparez les meilleures plateformes de gestion de projets et de collaboration. Trouvez l'outil adapté à votre équipe et budget.",
      },
    },
  },
  {
    slug: "accounting",
    name: "Accounting",
    tagline: "Bookkeeping, invoicing & financial management",
    description:
      "Compare accounting and bookkeeping software for small businesses, freelancers, and growing companies. Manage invoices, expenses, payroll, and taxes in one place.",
    icon: "📊",
    color: "bg-green-50 border-green-200 text-green-800",
    tools: [
      "QuickBooks",
      "Xero",
      "FreshBooks",
      "Wave",
      "Zoho Books",
      "Sage",
      "Kashoo",
      "ZipBooks",
    ],
    translations: {
      es: {
        name: "Contabilidad",
        tagline: "Contabilidad, facturación y gestión financiera",
        description: "Compara software de contabilidad y facturación para pequeñas empresas, freelancers y empresas en crecimiento.",
      },
      fr: {
        name: "Comptabilité",
        tagline: "Comptabilité, facturation et gestion financière",
        description: "Comparez les logiciels de comptabilité et facturation pour petites entreprises, freelances et entreprises en croissance.",
      },
    },
  },
  {
    slug: "online-courses",
    name: "Online Course Platforms",
    tagline: "Course creation, LMS & membership sites",
    description:
      "Compare online course platforms, learning management systems, and membership site builders. Launch, sell, and scale your digital courses with the right platform for your content business.",
    icon: "🎓",
    color: "bg-yellow-50 border-yellow-200 text-yellow-800",
    tools: [
      "Teachable",
      "Thinkific",
      "Kajabi",
      "Podia",
      "LearnWorlds",
      "Udemy",
      "Skillshare",
      "Mighty Networks",
    ],
    translations: {
      es: {
        name: "Plataformas de Cursos en Línea",
        tagline: "Creación de cursos, LMS y sitios de membresía",
        description: "Compara plataformas de cursos en línea, sistemas LMS y creadores de sitios de membresía para tu negocio de contenido digital.",
      },
      fr: {
        name: "Plateformes de Cours en Ligne",
        tagline: "Création de cours, LMS et sites d'abonnement",
        description: "Comparez les plateformes de cours en ligne, systèmes LMS et créateurs de sites d'abonnement pour votre activité de formation.",
      },
    },
  },
  {
    slug: "crm",
    name: "CRM & Sales",
    tagline: "Sales pipelines, lead management & automation",
    description:
      "Compare CRM and sales automation platforms for businesses of all sizes. Manage leads, track deals, automate follow-ups, and close more sales with the right CRM system.",
    icon: "🤝",
    color: "bg-rose-50 border-rose-200 text-rose-800",
    tools: [
      "HubSpot",
      "Salesforce",
      "Pipedrive",
      "Zoho CRM",
      "Freshsales",
      "GoHighLevel",
      "Close",
      "Copper",
    ],
    translations: {
      es: {
        name: "CRM y Ventas",
        tagline: "Embudos de ventas, gestión de leads y automatización",
        description: "Compara plataformas CRM y de automatización de ventas para empresas de todos los tamaños. Gestiona leads y cierra más ventas.",
      },
      fr: {
        name: "CRM et Ventes",
        tagline: "Pipelines de vente, gestion de leads et automatisation",
        description: "Comparez les plateformes CRM et d'automatisation des ventes pour entreprises de toutes tailles. Gérez vos leads et concluez plus.",
      },
    },
  },
  {
    slug: "legal",
    name: "Legal Software",
    tagline: "Practice management, billing & case tracking",
    description:
      "Compare legal practice management software, billing platforms, and case tracking tools for law firms. Streamline your firm's operations, from client intake to trust accounting.",
    icon: "⚖️",
    color: "bg-slate-50 border-slate-200 text-slate-800",
    tools: [
      "Clio",
      "PracticePanther",
      "MyCase",
      "Rocket Matter",
      "CosmoLex",
      "Smokeball",
      "Filevine",
      "Actionstep",
    ],
    translations: {
      es: {
        name: "Software Legal",
        tagline: "Gestión de despachos, facturación y seguimiento de casos",
        description: "Compara software de gestión de despachos jurídicos, plataformas de facturación y herramientas de seguimiento de casos para abogados.",
      },
      fr: {
        name: "Logiciels Juridiques",
        tagline: "Gestion de cabinet, facturation et suivi de dossiers",
        description: "Comparez les logiciels de gestion de cabinet d'avocats, plateformes de facturation et outils de suivi de dossiers juridiques.",
      },
    },
  },
  {
    slug: "field-service",
    name: "Field Service & Trades",
    tagline: "HVAC, plumbing, electrical & contractor tools",
    description:
      "Compare field service management software for HVAC, plumbing, electrical, and other trade businesses. Schedule jobs, dispatch crews, invoice clients, and grow your contracting business.",
    icon: "🔧",
    color: "bg-stone-50 border-stone-200 text-stone-800",
    tools: [
      "Housecall Pro",
      "Jobber",
      "ServiceTitan",
      "FieldEdge",
      "Service Fusion",
      "Workiz",
      "FieldPulse",
      "Kickserv",
    ],
    translations: {
      es: {
        name: "Servicios de Campo y Oficios",
        tagline: "HVAC, plomería, electricidad y herramientas para contratistas",
        description: "Compara software de gestión de servicios de campo para HVAC, plomería, electricidad y otros oficios. Agenda, despacha y factura.",
      },
      fr: {
        name: "Services Terrain et Métiers",
        tagline: "CVC, plomberie, électricité et outils pour artisans",
        description: "Comparez les logiciels de gestion de services terrain pour CVC, plomberie, électricité et autres métiers du bâtiment.",
      },
    },
  },
  {
    slug: "property-management",
    name: "Property Management",
    tagline: "Landlord tools, tenant management & accounting",
    description:
      "Compare property management software for landlords, property managers, and real estate investors. Collect rent, screen tenants, track maintenance, and manage your portfolio efficiently.",
    icon: "🏢",
    color: "bg-teal-50 border-teal-200 text-teal-800",
    tools: [
      "Buildium",
      "AppFolio",
      "DoorLoop",
      "TurboTenant",
      "Rent Manager",
      "TenantCloud",
      "Rentec Direct",
      "Hemlane",
    ],
    translations: {
      es: {
        name: "Administración de Propiedades",
        tagline: "Herramientas para propietarios, gestión de inquilinos y contabilidad",
        description: "Compara software de administración de propiedades para propietarios e inversionistas. Cobra rentas, filtra inquilinos y gestiona todo.",
      },
      fr: {
        name: "Gestion Immobilière",
        tagline: "Outils propriétaires, gestion locataires et comptabilité",
        description: "Comparez les logiciels de gestion immobilière pour propriétaires et investisseurs. Encaissez les loyers et gérez votre portefeuille.",
      },
    },
  },
  {
    slug: "website-builders",
    name: "Website Builders & Hosting",
    tagline: "Website creation, CMS & web hosting",
    description:
      "Compare website builders, content management systems, and web hosting providers. Build, launch, and scale your website with the right platform — no coding required.",
    icon: "🌐",
    color: "bg-fuchsia-50 border-fuchsia-200 text-fuchsia-800",
    tools: [
      "Webflow",
      "Squarespace",
      "Wix",
      "WordPress",
      "Shopify",
      "Kinsta",
      "SiteGround",
      "Hostinger",
    ],
    translations: {
      es: {
        name: "Creadores de Sitios Web y Hosting",
        tagline: "Creación de sitios web, CMS y alojamiento web",
        description: "Compara creadores de sitios web, sistemas de gestión de contenido y proveedores de hosting. Crea tu sitio sin necesidad de código.",
      },
      fr: {
        name: "Créateurs de Sites Web et Hébergement",
        tagline: "Création de sites, CMS et hébergement web",
        description: "Comparez les créateurs de sites web, systèmes de gestion de contenu et hébergeurs. Lancez votre site sans écrire de code.",
      },
    },
  },
  {
    slug: "helpdesk",
    name: "Helpdesk & Support",
    tagline: "Customer support, ticketing & live chat",
    description:
      "Compare helpdesk and customer support platforms for businesses of all sizes. Manage tickets, live chat, knowledge bases, and customer satisfaction — all from one dashboard.",
    icon: "🎧",
    color: "bg-lime-50 border-lime-200 text-lime-800",
    tools: [
      "Zendesk",
      "Freshdesk",
      "Intercom",
      "HelpScout",
      "LiveChat",
      "Tidio",
      "Zoho Desk",
      "Kayako",
    ],
    translations: {
      es: {
        name: "Mesa de Ayuda y Soporte",
        tagline: "Soporte al cliente, tickets y chat en vivo",
        description: "Compara plataformas de mesa de ayuda y soporte al cliente. Gestiona tickets, chat en vivo y bases de conocimiento desde un solo panel.",
      },
      fr: {
        name: "Helpdesk et Support",
        tagline: "Support client, tickets et chat en direct",
        description: "Comparez les plateformes de helpdesk et support client. Gérez tickets, chat en direct et bases de connaissances depuis un tableau de bord.",
      },
    },
  },
  {
    slug: "hr-payroll",
    name: "HR & Payroll",
    tagline: "HR management, payroll & employee onboarding",
    description:
      "Compare HR and payroll software for small and mid-size businesses. Handle hiring, onboarding, payroll, benefits, and compliance — so you can focus on growing your team.",
    icon: "👥",
    color: "bg-orange-50 border-orange-200 text-orange-700",
    tools: [
      "Gusto",
      "BambooHR",
      "Rippling",
      "ADP",
      "Deel",
      "Remote",
      "Paychex",
      "Justworks",
    ],
    translations: {
      es: {
        name: "Recursos Humanos y Nómina",
        tagline: "Gestión de RR.HH., nómina e incorporación de empleados",
        description: "Compara software de RR.HH. y nómina para pequeñas y medianas empresas. Gestiona contratación, nómina, beneficios y cumplimiento.",
      },
      fr: {
        name: "RH et Paie",
        tagline: "Gestion RH, paie et intégration des employés",
        description: "Comparez les logiciels RH et paie pour PME. Gérez le recrutement, la paie, les avantages sociaux et la conformité réglementaire.",
      },
    },
  },
  {
    slug: "ai-seo-tools",
    name: "AI & SEO Tools",
    tagline: "AI writing, SEO analytics & content optimization",
    description:
      "Compare the best AI writing assistants, SEO analytics platforms, and content optimization tools. Boost your rankings, create better content, and outsmart the competition.",
    icon: "🤖",
    color: "bg-blue-50 border-blue-200 text-blue-700",
    tools: [
      "Semrush",
      "Ahrefs",
      "Jasper",
      "SurferSEO",
      "SE Ranking",
      "Moz",
      "Clearscope",
      "Frase",
    ],
    translations: {
      es: {
        name: "Herramientas IA y SEO",
        tagline: "Redacción IA, analítica SEO y optimización de contenido",
        description: "Compara los mejores asistentes de redacción IA, plataformas de analítica SEO y herramientas de optimización de contenido.",
      },
      fr: {
        name: "Outils IA et SEO",
        tagline: "Rédaction IA, analytics SEO et optimisation de contenu",
        description: "Comparez les meilleurs assistants de rédaction IA, plateformes d'analytics SEO et outils d'optimisation de contenu.",
      },
    },
  },
  {
    slug: "social-media",
    name: "Social Media Management",
    tagline: "Scheduling, analytics & social publishing",
    description:
      "Compare the best social media management tools for scheduling, analytics, and publishing. Whether you manage one brand or dozens, find the platform that saves time and grows your audience.",
    icon: "📱",
    color: "bg-pink-50 border-pink-200 text-pink-700",
    tools: [
      "Buffer",
      "Hootsuite",
      "Sprout Social",
      "Later",
      "Agorapulse",
      "SocialBee",
      "Sendible",
      "Loomly",
    ],
    translations: {
      es: {
        name: "Gestión de Redes Sociales",
        tagline: "Programación, analítica y publicación en redes",
        description: "Compara las mejores herramientas de gestión de redes sociales para programar, analizar y publicar contenido de forma eficiente.",
      },
      fr: {
        name: "Gestion des Réseaux Sociaux",
        tagline: "Planification, analytics et publication sur les réseaux",
        description: "Comparez les meilleurs outils de gestion des réseaux sociaux pour planifier, analyser et publier efficacement votre contenu.",
      },
    },
  },
  {
    slug: "scheduling",
    name: "Appointment Scheduling",
    tagline: "Online booking, calendars & client scheduling",
    description:
      "Compare appointment scheduling software for consultants, service businesses, and teams. Automate bookings, reduce no-shows, and let clients self-schedule with the right tool.",
    icon: "📅",
    color: "bg-sky-50 border-sky-200 text-sky-700",
    tools: [
      "Calendly",
      "Acuity Scheduling",
      "Cal.com",
      "SimplyBook.me",
      "Setmore",
      "Square Appointments",
      "Doodle",
      "YouCanBookMe",
    ],
    translations: {
      es: {
        name: "Programación de Citas",
        tagline: "Reservas en línea, calendarios y agenda de clientes",
        description: "Compara software de programación de citas para consultores, negocios de servicios y equipos. Automatiza reservas y reduce ausencias.",
      },
      fr: {
        name: "Prise de Rendez-vous",
        tagline: "Réservation en ligne, calendriers et planification clients",
        description: "Comparez les logiciels de prise de rendez-vous pour consultants, entreprises de services et équipes. Automatisez vos réservations.",
      },
    },
  },
  {
    slug: "video-podcast",
    name: "Video & Podcast Tools",
    tagline: "Recording, editing & AI video production",
    description:
      "Compare video editing, podcast recording, and AI video production tools for creators and businesses. Record, edit, and publish professional content faster with the right platform.",
    icon: "🎬",
    color: "bg-red-50 border-red-200 text-red-700",
    tools: [
      "Descript",
      "Riverside",
      "CapCut",
      "InVideo",
      "Opus Clip",
      "Synthesia",
      "HeyGen",
      "Podbean",
    ],
    translations: {
      es: {
        name: "Herramientas de Video y Podcast",
        tagline: "Grabación, edición y producción de video con IA",
        description: "Compara herramientas de edición de video, grabación de podcasts y producción con IA para creadores de contenido y empresas.",
      },
      fr: {
        name: "Outils Vidéo et Podcast",
        tagline: "Enregistrement, montage et production vidéo IA",
        description: "Comparez les outils de montage vidéo, d'enregistrement de podcasts et de production IA pour créateurs et entreprises.",
      },
    },
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity & VPN",
    tagline: "Security, VPN, antivirus & password management",
    description:
      "Compare cybersecurity software, VPN services, and antivirus solutions for individuals and businesses. Protect your data, privacy, and devices with the right security stack.",
    icon: "🔒",
    color: "bg-gray-50 border-gray-200 text-gray-700",
    tools: [
      "NordVPN",
      "Surfshark",
      "1Password",
      "Bitwarden",
      "Norton",
      "Malwarebytes",
      "Dashlane",
      "ExpressVPN",
    ],
    translations: {
      es: {
        name: "Ciberseguridad y VPN",
        tagline: "Seguridad, VPN, antivirus y gestión de contraseñas",
        description: "Compara software de ciberseguridad, servicios VPN y soluciones antivirus para individuos y empresas. Protege tus datos y privacidad.",
      },
      fr: {
        name: "Cybersécurité et VPN",
        tagline: "Sécurité, VPN, antivirus et gestion de mots de passe",
        description: "Comparez les logiciels de cybersécurité, services VPN et solutions antivirus pour particuliers et entreprises.",
      },
    },
  },
  {
    slug: "automation",
    name: "Workflow Automation",
    tagline: "No-code automation, integrations & RPA",
    description:
      "Compare no-code automation platforms, integration tools, and RPA solutions. Connect your apps, automate repetitive tasks, and build workflows without writing a single line of code.",
    icon: "⚡",
    color: "bg-amber-50 border-amber-200 text-amber-700",
    tools: [
      "Zapier",
      "Make",
      "n8n",
      "Pabbly Connect",
      "Workato",
      "Power Automate",
      "Tray.io",
      "Integrately",
    ],
    translations: {
      es: {
        name: "Automatización de Flujos de Trabajo",
        tagline: "Automatización sin código, integraciones y RPA",
        description: "Compara plataformas de automatización sin código, herramientas de integración y soluciones RPA. Conecta tus apps y automatiza tareas.",
      },
      fr: {
        name: "Automatisation des Workflows",
        tagline: "Automatisation no-code, intégrations et RPA",
        description: "Comparez les plateformes d'automatisation no-code, outils d'intégration et solutions RPA. Connectez vos apps et automatisez vos tâches.",
      },
    },
  },
  {
    slug: "inventory",
    name: "Inventory Management",
    tagline: "Stock tracking, warehousing & order management",
    description:
      "Compare inventory management software for retail, wholesale, and e-commerce businesses. Track stock, manage warehouses, automate reordering, and sync across all your sales channels.",
    icon: "📦",
    color: "bg-stone-50 border-stone-200 text-stone-700",
    tools: [
      "Cin7",
      "Zoho Inventory",
      "inFlow",
      "Sortly",
      "Katana",
      "Fishbowl",
      "Square for Retail",
      "Lightspeed",
    ],
    translations: {
      es: {
        name: "Gestión de Inventario",
        tagline: "Control de stock, almacén y gestión de pedidos",
        description: "Compara software de gestión de inventario para comercio minorista, mayorista y e-commerce. Controla stock y sincroniza tus canales.",
      },
      fr: {
        name: "Gestion des Stocks",
        tagline: "Suivi de stock, entreposage et gestion des commandes",
        description: "Comparez les logiciels de gestion des stocks pour le commerce de détail, le gros et l'e-commerce. Synchronisez tous vos canaux.",
      },
    },
  },
  {
    slug: "design-tools",
    name: "Design & Creative Tools",
    tagline: "Graphic design, UI/UX & creative collaboration",
    description:
      "Compare graphic design, UI/UX, and creative collaboration tools for designers, marketers, and teams. Create stunning visuals, prototypes, and brand assets with the right platform.",
    icon: "🎨",
    color: "bg-violet-50 border-violet-200 text-violet-700",
    tools: [
      "Canva",
      "Figma",
      "Adobe Creative Cloud",
      "Visme",
      "Piktochart",
      "Snappa",
      "Crello",
      "Lucidpress",
    ],
    translations: {
      es: {
        name: "Herramientas de Diseño y Creatividad",
        tagline: "Diseño gráfico, UI/UX y colaboración creativa",
        description: "Compara herramientas de diseño gráfico, UI/UX y colaboración creativa para diseñadores, marketers y equipos de trabajo.",
      },
      fr: {
        name: "Outils de Design et Création",
        tagline: "Design graphique, UI/UX et collaboration créative",
        description: "Comparez les outils de design graphique, UI/UX et collaboration créative pour designers, marketeurs et équipes.",
      },
    },
  },
  {
    slug: "esignature",
    name: "E-Signature & Documents",
    tagline: "Electronic signatures, contracts & document workflows",
    description:
      "Compare e-signature platforms and document workflow tools for businesses. Send contracts, collect signatures, and automate document processes — faster and legally binding.",
    icon: "✍️",
    color: "bg-indigo-50 border-indigo-200 text-indigo-700",
    tools: [
      "DocuSign",
      "PandaDoc",
      "HelloSign",
      "SignNow",
      "Adobe Sign",
      "Jotform Sign",
      "SignRequest",
      "eSignly",
    ],
    translations: {
      es: {
        name: "Firma Electrónica y Documentos",
        tagline: "Firmas electrónicas, contratos y flujos de documentos",
        description: "Compara plataformas de firma electrónica y herramientas de flujo de documentos. Envía contratos y recoge firmas de forma legal y rápida.",
      },
      fr: {
        name: "Signature Électronique et Documents",
        tagline: "Signatures électroniques, contrats et workflows documentaires",
        description: "Comparez les plateformes de signature électronique et outils de gestion documentaire. Envoyez contrats et collectez des signatures.",
      },
    },
  },
  {
    slug: "lms-training",
    name: "LMS & Corporate Training",
    tagline: "Employee training, compliance & learning platforms",
    description:
      "Compare learning management systems and corporate training platforms. Onboard employees, deliver compliance training, and track progress with the right LMS for your organization.",
    icon: "🏫",
    color: "bg-emerald-50 border-emerald-200 text-emerald-700",
    tools: [
      "TalentLMS",
      "Docebo",
      "360Learning",
      "Absorb LMS",
      "LearnUpon",
      "iSpring",
      "Litmos",
      "Cornerstone",
    ],
    translations: {
      es: {
        name: "LMS y Capacitación Corporativa",
        tagline: "Capacitación de empleados, cumplimiento y plataformas de aprendizaje",
        description: "Compara sistemas LMS y plataformas de capacitación corporativa. Integra empleados, ofrece formación y mide el progreso.",
      },
      fr: {
        name: "LMS et Formation Entreprise",
        tagline: "Formation employés, conformité et plateformes d'apprentissage",
        description: "Comparez les systèmes LMS et plateformes de formation en entreprise. Intégrez, formez vos employés et suivez leur progression.",
      },
    },
  },
  {
    slug: "telehealth",
    name: "Telehealth & Practice",
    tagline: "Telemedicine, EHR & mental health practice tools",
    description:
      "Compare telehealth platforms, EHR systems, and practice management tools for therapists, counselors, and healthcare providers. Deliver virtual care and manage your practice efficiently.",
    icon: "🩺",
    color: "bg-cyan-50 border-cyan-200 text-cyan-700",
    tools: [
      "SimplePractice",
      "Doxy.me",
      "TheraNest",
      "TherapyNotes",
      "Mend",
      "Jane App",
      "Healthie",
      "Carepatron",
    ],
    translations: {
      es: {
        name: "Telesalud y Consultas",
        tagline: "Telemedicina, HCE y herramientas para consultas de salud mental",
        description: "Compara plataformas de telesalud, sistemas HCE y software de gestión para terapeutas, consejeros y profesionales de la salud.",
      },
      fr: {
        name: "Télésanté et Cabinet",
        tagline: "Télémédecine, DSE et outils pour cabinets de santé mentale",
        description: "Comparez les plateformes de télésanté, systèmes DSE et logiciels de gestion pour thérapeutes et professionnels de santé.",
      },
    },
  },
  {
    slug: "password-managers",
    name: "Password Managers",
    tagline: "Password vaults, team security & credential sharing",
    description:
      "Compare password managers for individuals, families, and business teams. Store credentials securely, share passwords safely, and protect your accounts from breaches.",
    icon: "🔑",
    color: "bg-zinc-50 border-zinc-200 text-zinc-700",
    tools: [
      "1Password",
      "LastPass",
      "Bitwarden",
      "Dashlane",
      "NordPass",
      "Keeper",
      "RoboForm",
      "Enpass",
    ],
    translations: {
      es: {
        name: "Gestores de Contraseñas",
        tagline: "Bóvedas de contraseñas, seguridad de equipos y uso compartido",
        description: "Compara gestores de contraseñas para individuos, familias y equipos. Almacena credenciales de forma segura y protege tus cuentas.",
      },
      fr: {
        name: "Gestionnaires de Mots de Passe",
        tagline: "Coffres-forts, sécurité d'équipe et partage d'identifiants",
        description: "Comparez les gestionnaires de mots de passe pour particuliers, familles et équipes. Stockez vos identifiants en toute sécurité.",
      },
    },
  },
  {
    slug: "cloud-storage",
    name: "Cloud Storage",
    tagline: "File storage, sharing & team collaboration",
    description:
      "Compare cloud storage and file sharing platforms for individuals and teams. Store, sync, and share files securely across devices with the right cloud storage provider.",
    icon: "☁️",
    color: "bg-blue-50 border-blue-200 text-blue-700",
    tools: [
      "Google Drive",
      "Dropbox",
      "OneDrive",
      "pCloud",
      "Sync.com",
      "MEGA",
      "iDrive",
      "Tresorit",
    ],
    translations: {
      es: {
        name: "Almacenamiento en la Nube",
        tagline: "Almacenamiento de archivos, uso compartido y colaboración",
        description: "Compara plataformas de almacenamiento en la nube para individuos y equipos. Almacena, sincroniza y comparte archivos de forma segura.",
      },
      fr: {
        name: "Stockage Cloud",
        tagline: "Stockage de fichiers, partage et collaboration d'équipe",
        description: "Comparez les plateformes de stockage cloud pour particuliers et équipes. Stockez, synchronisez et partagez vos fichiers en sécurité.",
      },
    },
  },
];

export function getSector(slug: string): Sector | undefined {
  return sectors.find((s) => s.slug === slug);
}

export function getSectorLocalized(
  slug: string,
  locale: string
): (Sector & SectorTranslations) | undefined {
  const sector = sectors.find((s) => s.slug === slug);
  if (!sector) return undefined;
  if (locale === "en") return { ...sector };
  const t = sector.translations[locale as "es" | "fr"];
  if (!t) return { ...sector };
  return { ...sector, name: t.name, tagline: t.tagline, description: t.description };
}
