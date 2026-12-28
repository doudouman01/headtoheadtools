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
    pt: SectorTranslations;
    de: SectorTranslations;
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
      pt: {
        name: "Restaurantes",
        tagline: "PDV, pedidos online e software de gestão",
        description: "Compare os melhores sistemas de ponto de venda, plataformas de pedidos online e software de gestão para restaurantes de todos os tipos.",
      },
      de: {
        name: "Restaurants",
        tagline: "Kassensysteme, Online-Bestellungen und Verwaltungssoftware",
        description: "Vergleichen Sie die besten Kassensysteme, Online-Bestellplattformen und Verwaltungssoftware für Restaurants aller Art.",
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
      pt: {
        name: "Salões e Spas",
        tagline: "Reservas, agenda e gestão de salões",
        description: "Compare sistemas de reservas, software de agenda e plataformas de gestão integral para salões de beleza e spas.",
      },
      de: {
        name: "Salons & Spas",
        tagline: "Buchung, Terminplanung und Salonverwaltung",
        description: "Vergleichen Sie Buchungssysteme, Terminplanungssoftware und Verwaltungsplattformen für Schönheitssalons und Spas.",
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
      pt: {
        name: "Coaches e Terapeutas",
        tagline: "CRM, agenda e gestão de consultórios",
        description: "Compare plataformas CRM, ferramentas de gestão de clientes e software para coaches, terapeutas e profissionais de bem-estar.",
      },
      de: {
        name: "Coaches & Therapeuten",
        tagline: "CRM, Terminplanung und Praxisverwaltung",
        description: "Vergleichen Sie CRM-Plattformen, Kundenverwaltungstools und Software für Coaches, Therapeuten und Wellness-Profis.",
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
      pt: {
        name: "Imobiliário",
        tagline: "CRM, captação de leads e ferramentas IA para corretores",
        description: "Compare sistemas CRM, ferramentas de captação de leads e plataformas com IA para corretores e agentes imobiliários.",
      },
      de: {
        name: "Immobilien",
        tagline: "CRM, Lead-Generierung und KI-Tools für Makler",
        description: "Vergleichen Sie CRM-Systeme, Lead-Generierungstools und KI-Plattformen für Immobilienmakler und -unternehmen.",
      },
    },
  },
  {
    slug: "financial-advisors",
    name: "Financial Advisors",
    tagline: "CRM, portfolio management & compliance tools",
    description:
      "Compare CRM platforms, financial planning software, and compliance tools built for financial advisors, RIAs, and wealth managers.",
    icon: "📊",
    color: "bg-sky-50 border-sky-200 text-sky-800",
    tools: [
      "Wealthbox",
      "Redtail CRM",
      "Salesforce FSC",
      "Monday CRM",
      "HubSpot",
      "Zoho CRM",
      "QuickBooks",
      "FreshBooks",
    ],
    translations: {
      es: {
        name: "Asesores Financieros",
        tagline: "CRM, gestion de carteras y herramientas de cumplimiento",
        description: "Compara plataformas CRM, software de planificacion financiera y herramientas de cumplimiento para asesores financieros.",
      },
      fr: {
        name: "Conseillers Financiers",
        tagline: "CRM, gestion de portefeuille et outils de conformite",
        description: "Comparez les plateformes CRM, logiciels de planification financiere et outils de conformite pour conseillers financiers.",
      },
      pt: {
        name: "Consultores Financeiros",
        tagline: "CRM, gestao de carteiras e ferramentas de conformidade",
        description: "Compare plataformas CRM, software de planejamento financeiro e ferramentas de conformidade para consultores financeiros.",
      },
      de: {
        name: "Finanzberater",
        tagline: "CRM, Portfoliomanagement und Compliance-Tools",
        description: "Vergleichen Sie CRM-Plattformen, Finanzplanungssoftware und Compliance-Tools fuer Finanzberater.",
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
      pt: {
        name: "Freelancers",
        tagline: "Faturamento, contabilidade e gestão de negócios",
        description: "Compare ferramentas de faturamento, contabilidade e gestão de negócios projetadas para freelancers e empreendedores independentes.",
      },
      de: {
        name: "Freiberufler",
        tagline: "Rechnungsstellung, Buchhaltung und Geschäftsverwaltung",
        description: "Vergleichen Sie Rechnungs-, Buchhaltungs- und Geschäftsverwaltungstools für Freiberufler und Solopreneure.",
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
      pt: {
        name: "Dentistas",
        tagline: "Gestão de consultórios e comunicação com pacientes",
        description: "Compare software de gestão para consultórios odontológicos, ferramentas de agenda e plataformas de comunicação com pacientes.",
      },
      de: {
        name: "Zahnärzte",
        tagline: "Praxisverwaltung und Patientenkommunikation",
        description: "Vergleichen Sie Praxisverwaltungssoftware, Terminplanungstools und Kommunikationsplattformen für Zahnarztpraxen.",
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
      pt: {
        name: "Fotógrafos",
        tagline: "CRM, galerias e gestão de clientes",
        description: "Compare plataformas CRM, ferramentas de entrega de galerias e software de gestão para fotógrafos profissionais.",
      },
      de: {
        name: "Fotografen",
        tagline: "CRM, Galerien und Kundenverwaltung",
        description: "Vergleichen Sie CRM-Plattformen, Galerie-Tools und Verwaltungssoftware für professionelle Fotografen.",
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
      pt: {
        name: "Fitness e Academias",
        tagline: "Assinaturas, horários e reserva de aulas",
        description: "Compare software de gestão de academias, sistemas de reservas e plataformas de assinaturas para estúdios fitness e personal trainers.",
      },
      de: {
        name: "Fitness & Fitnessstudios",
        tagline: "Mitgliedschaften, Terminplanung und Kursbuchung",
        description: "Vergleichen Sie Fitnessstudio-Verwaltungssoftware, Kursbuchungssysteme und Mitgliedschaftsplattformen für Studios und Trainer.",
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
      pt: {
        name: "Ferramentas E-commerce",
        tagline: "Email marketing, avaliações e ferramentas de conversão",
        description: "Compare as melhores plataformas de email marketing, ferramentas de avaliações e software de conversão para lojas online.",
      },
      de: {
        name: "E-Commerce Tools",
        tagline: "E-Mail-Marketing, Bewertungen und Conversion-Tools",
        description: "Vergleichen Sie die besten E-Mail-Marketing-Plattformen, Bewertungstools und Conversion-Software für Online-Shops.",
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
      pt: {
        name: "Email Marketing",
        tagline: "Automação, campanhas e ferramentas de newsletter",
        description: "Compare as melhores plataformas de email marketing, ferramentas de automação e software de newsletters para todo tipo de negócio.",
      },
      de: {
        name: "E-Mail-Marketing",
        tagline: "Automatisierung, Kampagnen und Newsletter-Tools",
        description: "Vergleichen Sie die besten E-Mail-Marketing-Plattformen, Automatisierungstools und Newsletter-Software für jede Art von Unternehmen.",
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
      pt: {
        name: "Gestão de Projetos",
        tagline: "Acompanhamento de tarefas, colaboração e fluxos de trabalho",
        description: "Compare as melhores plataformas de gestão de projetos e colaboração. Encontre a ferramenta ideal para sua equipe e orçamento.",
      },
      de: {
        name: "Projektmanagement",
        tagline: "Aufgabenverfolgung, Zusammenarbeit und Workflows",
        description: "Vergleichen Sie die besten Projektmanagement- und Kollaborationsplattformen. Finden Sie das richtige Tool für Ihr Team und Budget.",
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
      pt: {
        name: "Contabilidade",
        tagline: "Contabilidade, faturamento e gestão financeira",
        description: "Compare software de contabilidade e faturamento para pequenas empresas, freelancers e empresas em crescimento.",
      },
      de: {
        name: "Buchhaltung",
        tagline: "Buchführung, Rechnungsstellung und Finanzverwaltung",
        description: "Vergleichen Sie Buchhaltungs- und Rechnungssoftware für kleine Unternehmen, Freiberufler und wachsende Firmen.",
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
      pt: {
        name: "Plataformas de Cursos Online",
        tagline: "Criação de cursos, LMS e sites de assinatura",
        description: "Compare plataformas de cursos online, sistemas LMS e criadores de sites de assinatura para seu negócio de conteúdo digital.",
      },
      de: {
        name: "Online-Kursplattformen",
        tagline: "Kurserstellung, LMS und Mitgliederseiten",
        description: "Vergleichen Sie Online-Kursplattformen, Lernmanagementsysteme und Mitgliederseiten-Builder für Ihr digitales Bildungsgeschäft.",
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
      pt: {
        name: "CRM e Vendas",
        tagline: "Funis de vendas, gestão de leads e automação",
        description: "Compare plataformas CRM e de automação de vendas para empresas de todos os tamanhos. Gerencie leads e feche mais vendas.",
      },
      de: {
        name: "CRM & Vertrieb",
        tagline: "Vertriebspipelines, Lead-Management und Automatisierung",
        description: "Vergleichen Sie CRM- und Vertriebsautomatisierungsplattformen für Unternehmen jeder Größe. Verwalten Sie Leads und schließen Sie mehr Deals ab.",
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
      pt: {
        name: "Software Jurídico",
        tagline: "Gestão de escritórios, faturamento e acompanhamento de casos",
        description: "Compare software de gestão de escritórios de advocacia, plataformas de faturamento e ferramentas de acompanhamento de processos.",
      },
      de: {
        name: "Rechts-Software",
        tagline: "Kanzleiverwaltung, Abrechnung und Fallverfolgung",
        description: "Vergleichen Sie Kanzleiverwaltungssoftware, Abrechnungsplattformen und Fallverfolgungstools für Anwaltskanzleien.",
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
      pt: {
        name: "Serviços de Campo",
        tagline: "HVAC, encanamento, elétrica e ferramentas para prestadores",
        description: "Compare software de gestão de serviços de campo para HVAC, encanamento, elétrica e outros ofícios. Agende, despache e fature.",
      },
      de: {
        name: "Außendienst & Handwerk",
        tagline: "HLK, Sanitär, Elektrik und Handwerker-Tools",
        description: "Vergleichen Sie Außendienst-Management-Software für HLK, Sanitär, Elektrik und andere Handwerksbetriebe.",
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
      pt: {
        name: "Gestão de Propriedades",
        tagline: "Ferramentas para proprietários, gestão de inquilinos e contabilidade",
        description: "Compare software de gestão de propriedades para proprietários e investidores. Cobre aluguéis, filtre inquilinos e gerencie tudo.",
      },
      de: {
        name: "Hausverwaltung",
        tagline: "Vermieter-Tools, Mieterverwaltung und Buchhaltung",
        description: "Vergleichen Sie Hausverwaltungssoftware für Vermieter und Immobilieninvestoren. Mieten einziehen, Mieter prüfen und Portfolio verwalten.",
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
      pt: {
        name: "Criadores de Sites",
        tagline: "Criação de sites, CMS e hospedagem web",
        description: "Compare criadores de sites, sistemas de gestão de conteúdo e provedores de hospedagem. Crie seu site sem precisar programar.",
      },
      de: {
        name: "Website-Baukasten",
        tagline: "Website-Erstellung, CMS und Webhosting",
        description: "Vergleichen Sie Website-Baukästen, Content-Management-Systeme und Webhosting-Anbieter. Erstellen Sie Ihre Website ohne Programmierkenntnisse.",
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
      pt: {
        name: "Suporte e Help Desk",
        tagline: "Suporte ao cliente, tickets e chat ao vivo",
        description: "Compare plataformas de help desk e suporte ao cliente. Gerencie tickets, chat ao vivo e bases de conhecimento em um só painel.",
      },
      de: {
        name: "Helpdesk & Support",
        tagline: "Kundensupport, Ticketing und Live-Chat",
        description: "Vergleichen Sie Helpdesk- und Kundensupport-Plattformen. Verwalten Sie Tickets, Live-Chat und Wissensdatenbanken in einem Dashboard.",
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
      pt: {
        name: "RH e Folha de Pagamento",
        tagline: "Gestão de RH, folha de pagamento e integração de funcionários",
        description: "Compare software de RH e folha de pagamento para pequenas e médias empresas. Gerencie contratação, folha, benefícios e conformidade.",
      },
      de: {
        name: "HR & Gehaltsabrechnung",
        tagline: "HR-Management, Gehaltsabrechnung und Mitarbeiter-Onboarding",
        description: "Vergleichen Sie HR- und Gehaltsabrechnungssoftware für kleine und mittlere Unternehmen. Verwalten Sie Einstellung, Gehalt, Sozialleistungen und Compliance.",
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
      pt: {
        name: "Ferramentas IA e SEO",
        tagline: "Redação com IA, analytics SEO e otimização de conteúdo",
        description: "Compare os melhores assistentes de redação com IA, plataformas de analytics SEO e ferramentas de otimização de conteúdo.",
      },
      de: {
        name: "KI & SEO Tools",
        tagline: "KI-Texterstellung, SEO-Analyse und Content-Optimierung",
        description: "Vergleichen Sie die besten KI-Schreibassistenten, SEO-Analyse-Plattformen und Content-Optimierungstools.",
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
      pt: {
        name: "Gestão de Redes Sociais",
        tagline: "Agendamento, analytics e publicação em redes sociais",
        description: "Compare as melhores ferramentas de gestão de redes sociais para agendar, analisar e publicar conteúdo de forma eficiente.",
      },
      de: {
        name: "Social-Media-Management",
        tagline: "Planung, Analyse und Social-Media-Veröffentlichung",
        description: "Vergleichen Sie die besten Social-Media-Management-Tools für Planung, Analyse und effiziente Veröffentlichung Ihrer Inhalte.",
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
      pt: {
        name: "Agendamento de Consultas",
        tagline: "Reservas online, calendários e agenda de clientes",
        description: "Compare software de agendamento de consultas para consultores, negócios de serviços e equipes. Automatize reservas e reduza faltas.",
      },
      de: {
        name: "Terminplanung",
        tagline: "Online-Buchung, Kalender und Kundenterminplanung",
        description: "Vergleichen Sie Terminplanungssoftware für Berater, Dienstleistungsunternehmen und Teams. Automatisieren Sie Buchungen und reduzieren Sie No-Shows.",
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
      pt: {
        name: "Vídeo e Podcast",
        tagline: "Gravação, edição e produção de vídeo com IA",
        description: "Compare ferramentas de edição de vídeo, gravação de podcasts e produção com IA para criadores de conteúdo e empresas.",
      },
      de: {
        name: "Video & Podcast",
        tagline: "Aufnahme, Bearbeitung und KI-Videoproduktion",
        description: "Vergleichen Sie Videobearbeitungs-, Podcast-Aufnahme- und KI-Videoproduktionstools für Creator und Unternehmen.",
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
      pt: {
        name: "Cibersegurança e VPN",
        tagline: "Segurança, VPN, antivírus e gestão de senhas",
        description: "Compare software de cibersegurança, serviços VPN e soluções antivírus para indivíduos e empresas. Proteja seus dados e privacidade.",
      },
      de: {
        name: "Cybersicherheit & VPN",
        tagline: "Sicherheit, VPN, Antivirus und Passwortverwaltung",
        description: "Vergleichen Sie Cybersicherheitssoftware, VPN-Dienste und Antiviruslösungen für Privatpersonen und Unternehmen.",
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
      pt: {
        name: "Automação de Fluxos",
        tagline: "Automação no-code, integrações e RPA",
        description: "Compare plataformas de automação no-code, ferramentas de integração e soluções RPA. Conecte seus apps e automatize tarefas.",
      },
      de: {
        name: "Workflow-Automatisierung",
        tagline: "No-Code-Automatisierung, Integrationen und RPA",
        description: "Vergleichen Sie No-Code-Automatisierungsplattformen, Integrationstools und RPA-Lösungen. Verbinden Sie Ihre Apps und automatisieren Sie Aufgaben.",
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
      pt: {
        name: "Gestão de Estoque",
        tagline: "Controle de estoque, armazenagem e gestão de pedidos",
        description: "Compare software de gestão de estoque para varejo, atacado e e-commerce. Controle estoque e sincronize todos os seus canais.",
      },
      de: {
        name: "Bestandsmanagement",
        tagline: "Bestandsverfolgung, Lagerhaltung und Auftragsverwaltung",
        description: "Vergleichen Sie Bestandsmanagement-Software für Einzelhandel, Großhandel und E-Commerce. Verfolgen Sie Bestände und synchronisieren Sie alle Vertriebskanäle.",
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
      pt: {
        name: "Ferramentas de Design",
        tagline: "Design gráfico, UI/UX e colaboração criativa",
        description: "Compare ferramentas de design gráfico, UI/UX e colaboração criativa para designers, profissionais de marketing e equipes.",
      },
      de: {
        name: "Design-Tools",
        tagline: "Grafikdesign, UI/UX und kreative Zusammenarbeit",
        description: "Vergleichen Sie Grafikdesign-, UI/UX- und kreative Kollaborationstools für Designer, Marketer und Teams.",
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
      pt: {
        name: "Assinatura Eletrônica",
        tagline: "Assinaturas eletrônicas, contratos e fluxos de documentos",
        description: "Compare plataformas de assinatura eletrônica e ferramentas de fluxo de documentos. Envie contratos e colete assinaturas de forma legal e rápida.",
      },
      de: {
        name: "E-Signatur & Dokumente",
        tagline: "Elektronische Signaturen, Verträge und Dokumenten-Workflows",
        description: "Vergleichen Sie E-Signatur-Plattformen und Dokumenten-Workflow-Tools. Versenden Sie Verträge und sammeln Sie Unterschriften schnell und rechtsverbindlich.",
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
      pt: {
        name: "LMS e Treinamento Corporativo",
        tagline: "Treinamento de funcionários, conformidade e plataformas de aprendizado",
        description: "Compare sistemas LMS e plataformas de treinamento corporativo. Integre funcionários, ofereça formação e acompanhe o progresso.",
      },
      de: {
        name: "LMS & Weiterbildung",
        tagline: "Mitarbeiterschulung, Compliance und Lernplattformen",
        description: "Vergleichen Sie Lernmanagementsysteme und Unternehmensschulungsplattformen. Schulen Sie Mitarbeiter und verfolgen Sie den Fortschritt.",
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
      pt: {
        name: "Telemedicina e Prática",
        tagline: "Telemedicina, PEP e ferramentas para consultórios de saúde mental",
        description: "Compare plataformas de telessaúde, sistemas PEP e software de gestão para terapeutas, conselheiros e profissionais de saúde.",
      },
      de: {
        name: "Telemedizin",
        tagline: "Telemedizin, EPA und Tools für psychische Gesundheitspraxen",
        description: "Vergleichen Sie Telemedizin-Plattformen, EPA-Systeme und Praxisverwaltungssoftware für Therapeuten und Gesundheitsfachkräfte.",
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
      pt: {
        name: "Gerenciadores de Senhas",
        tagline: "Cofres de senhas, segurança de equipes e compartilhamento de credenciais",
        description: "Compare gerenciadores de senhas para indivíduos, famílias e equipes. Armazene credenciais com segurança e proteja suas contas.",
      },
      de: {
        name: "Passwort-Manager",
        tagline: "Passwort-Tresore, Team-Sicherheit und Zugangsdaten-Sharing",
        description: "Vergleichen Sie Passwort-Manager für Einzelpersonen, Familien und Teams. Speichern Sie Zugangsdaten sicher und schützen Sie Ihre Konten.",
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
      pt: {
        name: "Armazenamento na Nuvem",
        tagline: "Armazenamento de arquivos, compartilhamento e colaboração em equipe",
        description: "Compare plataformas de armazenamento na nuvem para indivíduos e equipes. Armazene, sincronize e compartilhe arquivos com segurança.",
      },
      de: {
        name: "Cloud-Speicher",
        tagline: "Dateispeicherung, Freigabe und Team-Zusammenarbeit",
        description: "Vergleichen Sie Cloud-Speicher- und Dateifreigabe-Plattformen für Einzelpersonen und Teams. Speichern, synchronisieren und teilen Sie Dateien sicher.",
      },
    },
  },
  {
    slug: "entrepreneurs",
    name: "Entrepreneurs & Solopreneurs",
    tagline: "Funnels, courses, CRM & all-in-one platforms",
    description:
      "Compare all-in-one business platforms, funnel builders, course creators, and project management tools for entrepreneurs and solopreneurs. Find the right stack to launch and grow your online business.",
    icon: "\uD83D\uDE80",
    color: "bg-amber-50 border-amber-200 text-amber-800",
    tools: [
      "ClickFunnels",
      "Systeme.io",
      "Kajabi",
      "Monday.com",
      "Notion",
      "WordPress",
      "AWeber",
      "Dubsado",
    ],
    translations: {
      es: {
        name: "Emprendedores y Solopreneurs",
        tagline: "Embudos, cursos, CRM y plataformas todo-en-uno",
        description:
          "Compara plataformas todo-en-uno, creadores de embudos, plataformas de cursos y herramientas de gestion de proyectos para emprendedores y solopreneurs.",
      },
      fr: {
        name: "Entrepreneurs et Solopreneurs",
        tagline: "Tunnels de vente, cours, CRM et plateformes tout-en-un",
        description:
          "Comparez les plateformes tout-en-un, createurs de tunnels, plateformes de cours et outils de gestion de projet pour entrepreneurs et solopreneurs.",
      },
      pt: {
        name: "Empreendedores e Solopreneurs",
        tagline: "Funis, cursos, CRM e plataformas tudo-em-um",
        description:
          "Compare plataformas tudo-em-um, criadores de funis, plataformas de cursos e ferramentas de gestao de projetos para empreendedores e solopreneurs.",
      },
      de: {
        name: "Unternehmer und Solopreneure",
        tagline: "Funnels, Kurse, CRM und All-in-One-Plattformen",
        description:
          "Vergleichen Sie All-in-One-Plattformen, Funnel-Builder, Kursplattformen und Projektmanagement-Tools fuer Unternehmer und Solopreneure.",
      },
    },
  },
  {
    slug: "healthcare",
    name: "Healthcare Professionals",
    tagline: "Scheduling, clinical tools, dictation & decision support",
    description:
      "Compare medical scheduling platforms, clinical decision support tools, voice dictation software, and practice management solutions for healthcare professionals.",
    icon: "\u2695\uFE0F",
    color: "bg-emerald-50 border-emerald-200 text-emerald-800",
    tools: [
      "Doctolib",
      "Maiia",
      "Zocdoc",
      "Dragon Medical One",
      "UpToDate",
      "DynaMed",
      "Weda",
      "Monday.com",
    ],
    translations: {
      es: {
        name: "Profesionales de Salud",
        tagline: "Citas, herramientas clinicas, dictado y soporte de decision",
        description:
          "Compara plataformas de citas medicas, herramientas de decision clinica, software de dictado y soluciones de gestion para profesionales de salud.",
      },
      fr: {
        name: "Professionnels de Sante",
        tagline: "Prise de RDV, outils cliniques, dictee et aide a la decision",
        description:
          "Comparez les plateformes de prise de RDV, outils d'aide a la decision clinique, logiciels de dictee et solutions de gestion pour professionnels de sante.",
      },
      pt: {
        name: "Profissionais de Saude",
        tagline: "Agendamento, ferramentas clinicas, ditado e suporte a decisao",
        description:
          "Compare plataformas de agendamento medico, ferramentas de decisao clinica, softwares de ditado e solucoes de gestao para profissionais de saude.",
      },
      de: {
        name: "Gesundheitsfachkraefte",
        tagline: "Terminplanung, klinische Tools, Diktat und Entscheidungshilfe",
        description:
          "Vergleichen Sie medizinische Terminplattformen, klinische Entscheidungshilfen, Diktiersoftware und Praxismanagement fuer Gesundheitsfachkraefte.",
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
  const t = sector.translations[locale as "es" | "fr" | "pt" | "de"];
  if (!t) return { ...sector };
  return { ...sector, name: t.name, tagline: t.tagline, description: t.description };
}
